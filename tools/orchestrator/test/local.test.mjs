// The gate as released, through main.mjs on the made-up world of world.mjs: a repository whose
// upstream the epic changed is gated on a copy pinned to the upstream's next release, built here.

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { byCodeUnits, git } from "../../shared.mjs";
import { main } from "../main.mjs";
import { gatedAt } from "../gate.mjs";
import { localGuards, rehearsalOf, STAND_IN, TOOLS, UNREHEARSED } from "../local.mjs";
import { github } from "./github.mjs";
import { commit, world, write } from "./world.mjs";

const ID = ["-c", "user.name=t", "-c", "user.email=t@example.com"];

async function run(w, argv) {
  const { h } = w;
  h.out.length = 0;
  h.err.length = 0;
  const status = await main(argv, w.deps);
  return { status, out: h.out.map((l) => JSON.parse(l)), err: h.err.join("\n") };
}

async function epic(t, repos) {
  const w = await world(t);
  w.deps.identity = ID;
  const g = github(w);
  w.deps.gh = g.gh;
  const up = await run(w, ["xrepo", "up", "e1", ...repos]);
  assert.equal(up.status, 0, up.err);
  return { w, g, dir: path.join(w.epics, "e1") };
}

const change = (dir, repo, files, message = `${repo}: a change`) => {
  write(path.join(dir, repo), files);
  return commit(path.join(dir, repo), message);
};

const gateOf = (out, repo) => out[0].repos.find((r) => r.repo === repo);

test("modules with a clone of widgets: the clone's gate fails as modules' gate reads the release, the copy pinned to widgets' release built here passes, and the clone stays as it was", async (t) => {
  const { w, dir } = await epic(t, ["widgets", "modules"]);
  w.deps.env = { ...w.deps.env, XREPO_TEST_GATE: JSON.stringify({ "modules:tasks-test": "release", "modules:widgets-verify": "fetch" }), XREPO_TEST_VERSIONS: JSON.stringify({ widgets: "v0.3.1" }) };
  change(dir, "modules", { ".gitignore": "/dist/\n/node_modules/\n/coverage/\n", "tools/a.ts": "export const a = 1;\n" });
  // widgets not changed by the epic: nothing to play, and the package the wiring lays, 0.0.0, is no
  // release modules' gate knows.
  let gate = await run(w, ["xrepo", "gate", "modules"]);
  assert.equal(gate.status, 1);
  let modules = gateOf(gate.out, "modules");
  assert.equal(modules.copy, undefined);
  assert.match(fs.readFileSync(modules.recipes.find((r) => r.recipe === "tasks-test").log, "utf8"), /lists no altnovatrail-widgets-0\.0\.0\.tgz/);

  // The release before gives its withdrawn bundles, as the shared release hands them.
  change(dir, "widgets", { "tree.txt": "widgets second\n", "src/w.ts": "export const w = 1;\n", ".github/workflows/release.yml": "jobs:\n  release:\n    with:\n      previous-file: withdrawn-bundles.json\n" });
  const before = { package: fs.readFileSync(path.join(dir, "modules", "package.json"), "utf8"), sums: fs.readFileSync(path.join(dir, "modules", "widgets", "SHA256SUMS"), "utf8"), head: git(path.join(dir, "modules"), ["rev-parse", "HEAD"]).trim() };
  gate = await run(w, ["xrepo", "gate"]);
  assert.equal(gate.status, 0, JSON.stringify(gate.out) + gate.err);
  modules = gateOf(gate.out, "modules");
  assert.deepEqual(modules.released, { widgets: { head: git(path.join(dir, "widgets"), ["rev-parse", "HEAD"]).trim(), version: "v0.3.1" } });
  assert.equal(modules.head, before.head);
  assert.deepEqual(modules.recipes.filter((r) => r.status !== "passed").map((r) => [r.recipe, r.status]), [["widgets-verify", "allowed: a release built here, not on GitHub yet"]]);
  // widgets itself has nothing to play: spec did not change.
  assert.equal(gateOf(gate.out, "widgets").copy, undefined);
  // The release was built in widgets' container on its head's tree, with the file of the release before.
  const files = fs.readdirSync(path.join(dir, ".stand", "local", "widgets")).map((k) => path.join(dir, ".stand", "local", "widgets", k, "files"));
  assert.equal(files.length, 1);
  assert.match(fs.readFileSync(path.join(files[0], "withdrawn-bundles.json"), "utf8"), /^widgets v0\.3\.1 after widgets v0\.0\.1: withdrawn-bundles\.json$/m);
  assert.ok(fs.readFileSync(path.join(files[0], "SHA256SUMS"), "utf8").includes("altnovatrail-widgets-0.3.1.tgz"));
  // The staged files of the pin: those its pins name, the sums, and a stand-in of their signature.
  const staged = path.join(dir, ".stand", "released-modules-widgets");
  assert.deepEqual(fs.readdirSync(staged).sort(byCodeUnits), ["SHA256SUMS", "SHA256SUMS.sigstore.json", "cards.bundle.json", "cards.handles.json", "cards.html", "withdrawn-bundles.json"]);
  assert.equal(fs.readFileSync(path.join(staged, "SHA256SUMS.sigstore.json"), "utf8"), STAND_IN);
  // The copy that passed is gone; the clone has neither the pin nor its files.
  assert.ok(!fs.existsSync(path.join(dir, ".stand", "released", "modules")));
  assert.equal(fs.readFileSync(path.join(dir, "modules", "package.json"), "utf8"), before.package);
  assert.equal(fs.readFileSync(path.join(dir, "modules", "widgets", "SHA256SUMS"), "utf8"), before.sums);
  assert.equal(git(path.join(dir, "modules"), ["rev-parse", "HEAD"]).trim(), before.head);
  // gate.json keeps what was played; a commit of widgets since undoes the gate of modules.
  const record = JSON.parse(fs.readFileSync(path.join(dir, ".stand", "gate.json"), "utf8")).repos.modules;
  assert.deepEqual(record.released, modules.released);
  assert.ok(gatedAt(dir, "modules", w.deps));
  change(dir, "widgets", { "later.txt": "x\n" });
  assert.ok(!gatedAt(dir, "modules", w.deps));
  // The same head is built once: a gate again builds anew only for widgets' new head.
  gate = await run(w, ["xrepo", "gate"]);
  assert.equal(gate.status, 0, JSON.stringify(gate.out));
  assert.equal(fs.readdirSync(path.join(dir, ".stand", "local", "widgets")).length, 2);
  const versions = w.calls("just").filter((c) => c.recipe === "release-files");
  assert.equal(versions.length, 2);
  gate = await run(w, ["xrepo", "gate", "modules"]);
  assert.equal(w.calls("just").filter((c) => c.recipe === "release-files").length, 2);
});

test("modules with clones of module-kit and canvas: the copy's recipes run the tools built from the clones, laid in the gate's toolbox by modules' own pins, and the container keeps its own", async (t) => {
  const { w, dir } = await epic(t, ["module-kit", "canvas", "modules"]);
  const lib = path.join(w.h.root, "canvas-lib");
  write(lib, { "synthetic-module_v0.8.0.mjs": "installed\n" });
  w.deps.env = { ...w.deps.env, CANVAS_LIB: lib, XREPO_TEST_GATE: JSON.stringify({ "modules:modules-check": "tools", "modules:eval-match": "tools", "modules:module-kit-verify": "fetch-kit" }), XREPO_TEST_VERSIONS: JSON.stringify({ "module-kit": "v0.4.0", canvas: "v0.9.1" }) };
  const container = path.join(w.h.bin, "module-kit");
  const installed = fs.readFileSync(container, "utf8");
  change(dir, "modules", {
    ".gitignore": "/dist/\n/node_modules/\n/coverage/\n",
    "tools/a.ts": "export const a = 1;\n",
    ".devcontainer/Dockerfile": "FROM x\nARG MODULE_KIT_VERSION=v0.2.9\nARG CANVAS_VERSION=v0.8.0\n",
    ".github/pins.json": JSON.stringify({ "module-kit": { files: ["module-kit_*_linux_amd64", "module-kit_*_linux_arm64"], recipe: "pin-module-kit", paths: [".devcontainer/Dockerfile"] }, canvas: { files: ["synthetic-module_*.mjs"], recipe: "pin-canvas", paths: [".devcontainer/Dockerfile"] } }),
  });
  const toolsOf = (gate, recipe) => fs.readFileSync(gateOf(gate.out, "modules").recipes.find((r) => r.recipe === recipe).log, "utf8").trim().split("\n").slice(0, 2);
  // Neither changed by the epic: the clone is gated, on the container's tools.
  let gate = await run(w, ["xrepo", "gate", "modules"]);
  assert.deepEqual(toolsOf(gate, "modules-check"), [container, path.join(lib, "synthetic-module_v0.8.0.mjs")]);

  // canvas alone: its generator is the clone's, and module-kit the container's own, in the toolbox.
  change(dir, "canvas", { "tree.txt": "canvas second\n" });
  const box = path.join(dir, ".stand", "tools-modules");
  gate = await run(w, ["xrepo", "gate", "modules"]);
  assert.deepEqual(Object.keys(gateOf(gate.out, "modules").released), ["canvas"]);
  assert.deepEqual(toolsOf(gate, "eval-match"), [path.join(box, "bin", "module-kit"), path.join(box, "canvas", "synthetic-module_v0.9.1.mjs")]);
  assert.equal(fs.readFileSync(path.join(box, "bin", "module-kit"), "utf8"), installed);

  // Both: module-kit is built with the go.work, on the epic's spec, its paths whole.
  change(dir, "module-kit", { "kit.go": "package kit\n" });
  gate = await run(w, ["xrepo", "gate", "modules"]);
  assert.equal(gate.status, 0, JSON.stringify(gate.out));
  const modules = gateOf(gate.out, "modules");
  assert.deepEqual(Object.fromEntries(Object.entries(modules.released).map(([up, r]) => [up, r.version])), { canvas: "v0.9.1", "module-kit": "v0.4.0" });
  assert.deepEqual(toolsOf(gate, "modules-check"), [path.join(box, "bin", "module-kit"), path.join(box, "canvas", "synthetic-module_v0.9.1.mjs")]);
  assert.deepEqual(modules.recipes.filter((r) => r.status !== "passed").map((r) => [r.recipe, r.status]), [["module-kit-verify", "allowed: a release built here, not on GitHub yet"]]);
  const built = path.join(dir, ".stand", "local", "module-kit");
  assert.ok(fs.readFileSync(path.join(built, fs.readdirSync(built)[0], "files", "go.work"), "utf8").includes(`replace github.com/altnovatrail/spec => ${dir}/spec\n`));
  // The container and the clone stay on the tools pinned.
  assert.equal(fs.readFileSync(container, "utf8"), installed);
  assert.deepEqual(fs.readdirSync(lib), ["synthetic-module_v0.8.0.mjs"]);
  assert.match(fs.readFileSync(path.join(dir, "modules", ".devcontainer", "Dockerfile"), "utf8"), /MODULE_KIT_VERSION=v0\.2\.9/);
  // A commit of canvas since undoes the gate of modules.
  assert.ok(gatedAt(dir, "modules", w.deps));
  change(dir, "canvas", { "tree.txt": "canvas third\n" });
  assert.ok(!gatedAt(dir, "modules", w.deps));

  // spec with changes not committed is no spec to build module-kit's release on.
  change(dir, "module-kit", { "kit.go": "package kit // again\n" });
  write(path.join(dir, "spec"), { "tree.txt": "loose\n" });
  gate = await run(w, ["xrepo", "gate", "modules"]);
  assert.equal(gate.status, 1);
  assert.match(gateOf(gate.out, "modules").rehearsal, /^module-kit: its release is built here on spec, which has changes not committed$/);
});

test("the file of the release before: none at the first release, GitHub's 404; any other failure to read it stops the gate of the dependent and says so", async (t) => {
  const { w, g, dir } = await epic(t, ["widgets", "modules"]);
  w.deps.env = { ...w.deps.env, XREPO_TEST_GATE: JSON.stringify({ "modules:widgets-verify": "fetch" }) };
  change(dir, "modules", { ".gitignore": "/dist/\n/node_modules/\n/coverage/\n", "tools/a.ts": "export const a = 1;\n" });
  change(dir, "widgets", { "tree.txt": "widgets second\n", "src/w.ts": "export const w = 1;\n", ".github/workflows/release.yml": "jobs:\n  release:\n    with:\n      previous-file: withdrawn-bundles.json\n" });
  const gh = w.deps.gh;
  w.deps.gh = (args, ...rest) => {
    if (args.at(-1) === "repos/altnovatrail/widgets/releases/latest") throw new Error("gh: Bad Gateway (HTTP 502)");
    return gh(args, ...rest);
  };
  let gate = await run(w, ["xrepo", "gate", "modules"]);
  assert.equal(gate.status, 1);
  assert.match(gateOf(gate.out, "modules").rehearsal, /^widgets: its latest release on GitHub, whose withdrawn-bundles\.json its release takes, could not be read: gh: Bad Gateway \(HTTP 502\)$/);
  w.deps.gh = gh;
  g.tags.set("widgets", []);
  gate = await run(w, ["xrepo", "gate", "modules"]);
  assert.equal(gate.status, 0, JSON.stringify(gate.out));
  const [files] = fs.readdirSync(path.join(dir, ".stand", "local", "widgets")).map((k) => path.join(dir, ".stand", "local", "widgets", k, "files"));
  assert.equal(fs.readFileSync(path.join(files, "withdrawn-bundles.json"), "utf8"), "widgets v0.9.1 after none\n");
  assert.deepEqual(w.calls("just").find((c) => c.recipe === "release-files").args, ["v0.9.1"]);
});

test("an upstream with changes not committed stops the gate of its dependent before anything runs; one whose head is released already is not played", async (t) => {
  const { w, dir } = await epic(t, ["widgets", "modules"]);
  change(dir, "modules", { "tools/a.ts": "export const a = 1;\n" });
  change(dir, "widgets", { "tree.txt": "widgets second\n" });
  write(path.join(dir, "widgets"), { "loose.txt": "x\n" });
  let gate = await run(w, ["xrepo", "gate", "modules"]);
  assert.equal(gate.status, 1);
  assert.match(gate.err, /widgets has changes not committed: its release is built here/);
  fs.rmSync(path.join(dir, "widgets", "loose.txt"));
  w.deps.env = { ...w.deps.env, XREPO_TEST_VERSIONS: JSON.stringify({ widgets: "" }) };
  gate = await run(w, ["xrepo", "gate", "modules"]);
  assert.equal(gate.status, 0, JSON.stringify(gate.out));
  assert.equal(gateOf(gate.out, "modules").copy, undefined);
});

test("spec whose release gives the others something: canvas's pins lay spec's legal file built here, its tests read it, and its signature, a stand-in, is the one failure allowed; a bad text fails the gate and leaves the copy; a Go repository's copy keeps the guards of its go.work with the paths whole", async (t) => {
  const { w, dir } = await epic(t, ["canvas", "tutor"]);
  w.deps.env = { ...w.deps.env, XREPO_TEST_GATE: JSON.stringify({ "canvas:ci": "legal", "tutor:ci-lint": "pin", "tutor:ci-test": "guard", "tutor:ci-licenses": "licenses" }), XREPO_TEST_VERSIONS: JSON.stringify({ spec: "v0.20.1" }) };
  git(path.join(dir, "tutor"), ["-c", "protocol.file.allow=always", "submodule", "add", "--quiet", w.origin("spec"), "spec"]);
  change(dir, "tutor", { ".github/pins.json": JSON.stringify({ spec: { recipe: "pin-spec", paths: ["widget-protocol", "format", "shell/messages.ts"] } }), "tutor.go": "package tutor\n" });
  change(dir, "canvas", { ".github/pins.json": JSON.stringify({ spec: { files: ["legal-*.tar.gz"], recipe: "pin-legal", paths: ["tasks"] } }), "src/a.ts": "export const a = 1;\n" });
  change(dir, "spec", { "legal/text.md": "texts two\n" });
  let gate = await run(w, ["xrepo", "gate"]);
  assert.equal(gate.status, 0, JSON.stringify(gate.out));
  const canvas = gateOf(gate.out, "canvas");
  assert.equal(canvas.released.spec.version, "v0.20.1");
  assert.deepEqual(canvas.recipes.map((r) => [r.recipe, r.status]), [["ci", "allowed: a signature of a file built here"], ["docs-check-repo", "passed"]]);
  // spec is gated in its clone: nothing upstream of it.
  assert.equal(gateOf(gate.out, "spec").copy, undefined);
  const staged = path.join(dir, ".stand", "released-canvas-spec");
  assert.deepEqual(fs.readdirSync(staged).sort(byCodeUnits), ["legal-3.tar.gz", "legal-3.tar.gz.sigstore.json"]);
  assert.match(fs.readFileSync(path.join(staged, "legal-3.tar.gz"), "utf8"), /^spec v0\.20\.1 legal: texts two$/m);
  const tutor = gateOf(gate.out, "tutor");
  assert.equal(tutor.released.spec.version, "v0.20.1");
  assert.ok(tutor.wired);
  assert.deepEqual(tutor.recipes.filter((r) => r.status !== "passed").map((r) => [r.recipe, r.status]), [["ci-lint", "allowed: just ci-lint: the pin of spec, built here"], ["ci-licenses", "allowed: just ci-licenses: the modules go.work replaces"]]);

  // A text the tests refuse fails canvas's gate, and the copy stays for the session to read: its
  // own pin commit on the clone's head, its spec at the clone of spec tagged with the version, its
  // origin/main the clone's, its go.work as the clone's with the paths whole.
  change(dir, "spec", { "legal/text.md": "texts bad\n" });
  gate = await run(w, ["xrepo", "gate", "canvas", "tutor"]);
  assert.equal(gate.status, 1);
  const failed = gateOf(gate.out, "canvas");
  assert.deepEqual(failed.recipes.map((r) => [r.recipe, r.status]), [["ci", "failed"], ["docs-check-repo", "passed"]]);
  assert.match(fs.readFileSync(failed.recipes[0].log, "utf8"), /the texts in force are not those of tasks\/spec-v0\.20\.1\/legal-3\.tar\.gz/);
  const copy = path.join(dir, ".stand", "released", "canvas");
  assert.equal(failed.copy, copy);
  assert.equal(git(copy, ["rev-parse", "HEAD~1"]).trim(), git(path.join(dir, "canvas"), ["rev-parse", "HEAD"]).trim());
  // spec's package goes with the pin, as npm install writes it: laid, and in package.json and the
  // lock file at the version, which the recipe that names the release holds it to; the clone's stay.
  const pinnedSpec = (root) => JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8")).dependencies["@altnovatrail/spec"];
  assert.deepEqual([pinnedSpec(copy), pinnedSpec(path.join(dir, "canvas"))], ["0.20.1", "0.19.4"]);
  assert.equal(JSON.parse(fs.readFileSync(path.join(copy, "node_modules", "@altnovatrail", "spec", "package.json"), "utf8")).version, "0.20.1");
  assert.match(git(copy, ["log", "-1", "--format=%B"]), /^Pin spec v0\.20\.1, built here\n[^]*Signed-off-by: t <t@example\.com>/);
  assert.equal(git(copy, ["rev-parse", "origin/main"]).trim(), git(path.join(dir, "canvas"), ["rev-parse", "origin/main"]).trim());
  assert.ok(!fs.existsSync(path.join(copy, "go.work")));
  const tutorCopy = path.join(dir, ".stand", "released", "tutor");
  assert.ok(!fs.existsSync(tutorCopy), "tutor passed: its copy is gone");
  // The same gate on tutor alone, failing, keeps its copy to look at.
  w.deps.env = { ...w.deps.env, XREPO_TEST_GATE: JSON.stringify({ "tutor:ci-vuln": "fail" }) };
  gate = await run(w, ["xrepo", "gate", "tutor"]);
  assert.equal(gate.status, 1);
  assert.match(fs.readFileSync(path.join(tutorCopy, "go.work"), "utf8"), new RegExp(`=> ${dir.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}/spec$`, "m"));
  assert.equal(git(path.join(tutorCopy, "spec"), ["rev-parse", "HEAD"]).trim(), git(path.join(dir, "spec"), ["rev-parse", "HEAD"]).trim());
  assert.equal(git(path.join(tutorCopy, "spec"), ["describe", "--tags", "--exact-match"]).trim(), "v0.20.1");
  assert.equal(git(tutorCopy, ["ls-files", "--stage", "--", "spec"]).split(/\s+/)[1], git(path.join(dir, "spec"), ["rev-parse", "HEAD"]).trim());
});

test("a pin built here stops the gate of its repository, and says why, where the release lacks a file its pins name or the recipe fails", async (t) => {
  const { w, dir } = await epic(t, ["canvas"]);
  w.deps.env = { ...w.deps.env, XREPO_TEST_VERSIONS: JSON.stringify({ spec: "v0.20.1" }) };
  change(dir, "canvas", { ".github/pins.json": JSON.stringify({ spec: { files: ["legal-*.tar.gz", "absent.json"], recipe: "pin-legal", paths: ["tasks"] } }) });
  change(dir, "spec", { "legal/text.md": "texts two\n" });
  let gate = await run(w, ["xrepo", "gate", "canvas"]);
  assert.equal(gate.status, 1);
  let canvas = gateOf(gate.out, "canvas");
  assert.match(canvas.rehearsal, /the release spec v0\.20\.1 built here holds no file named absent\.json, which its \.github\/pins\.json names/);
  assert.equal(canvas.pass, false);
  change(dir, "canvas", { ".github/pins.json": JSON.stringify({ spec: { files: ["deployment-*.tar.gz"], recipe: "pin-legal", paths: ["tasks"] } }) });
  gate = await run(w, ["xrepo", "gate", "canvas"]);
  canvas = gateOf(gate.out, "canvas");
  assert.match(canvas.rehearsal, /canvas: just pin-legal v0\.20\.1 failed on the release built here/);
});

test("which upstreams a repository plays: spec only where its release gives something and the repository pins it by a recipe or parts/; a library by its package or pins; never an edge the copy cannot play", async (t) => {
  const { w, dir } = await epic(t, ["app", "canvas", "modules", "widgets", "api"]);
  // spec changed nothing it releases: no repository plays it.
  change(dir, "spec", { "docs/x.md": "x\n" });
  for (const repo of ["app", "canvas", "modules", "widgets", "api"]) change(dir, repo, { "x.txt": "x\n" });
  const repos = ["app", "canvas", "modules", "widgets", "api"];
  const changed = ["spec", ...repos];
  assert.deepEqual(rehearsalOf(dir, repos, changed, w.deps), { app: ["canvas"], canvas: [], modules: ["widgets"], widgets: [], api: [] });
  change(dir, "spec", { "legal/text.md": "x\n" });
  // app pins spec by NOTICE and keeps parts/; this canvas, with no pins, takes only spec's
  // packages, which the wiring lays; widgets to spec and api to modules are edges the copy does not play.
  assert.deepEqual(rehearsalOf(dir, repos, changed, w.deps), { app: ["spec", "canvas"], canvas: [], modules: ["widgets"], widgets: [], api: [] });
  // The ship's own --spec goes over what spec changed: last, none is pinned to its next release.
  assert.deepEqual(rehearsalOf(dir, ["app"], changed, w.deps, "last"), { app: ["canvas"] });
  assert.deepEqual(rehearsalOf(dir, ["app"], changed, w.deps, "first"), { app: ["spec", "canvas"] });
  assert.ok(UNREHEARSED.api.modules && UNREHEARSED.widgets.spec);
  // No tool of a toolbox comes from an edge the copy does not play.
  for (const [repo, tools] of Object.entries(TOOLS)) for (const up of tools.upstreams) assert.equal(UNREHEARSED[repo]?.[up], undefined);
  // infra, whose pins name app and api, is gated by its documents alone: no release is built for it.
  assert.equal((await run(w, ["xrepo", "up", "e1", "infra"])).status, 0);
  change(dir, "infra", { "x.txt": "x\n" });
  assert.deepEqual(rehearsalOf(dir, ["infra"], [...changed, "infra"], w.deps), { infra: [] });
  // A file of pins against its schema: the clone is gated as it is, and ship stops its node.
  change(dir, "modules", { ".github/pins.json": "{\"widgets\": {}}" });
  assert.deepEqual(rehearsalOf(dir, ["modules"], changed, w.deps), { modules: [] });
  // An upstream ship has pinned already is a release, not a clone, to the gate.
  fs.writeFileSync(path.join(dir, ".stand", "pinned.json"), JSON.stringify({ canvas: "v0.4.0" }));
  assert.deepEqual(rehearsalOf(dir, ["app"], changed, w.deps).app, ["spec"]);
});

test("the copy's guards: a stand-in's refusal, a package or a release built here not published yet, by its version alone", () => {
  const guards = localGuards({ widgets: { version: "v0.3.1" }, canvas: { version: "v0.8.3" } }, false);
  const allowed = (line) => guards.find((g) => g.pattern.test(line))?.name ?? null;
  assert.equal(allowed("release-verify: the bundle is no Sigstore bundle: invalid bundle"), "a signature of a file built here");
  assert.equal(allowed("release-verify: https://registry.npmjs.org/@altnovatrail/canvas/-/canvas-0.8.3.tgz answered HTTP 404"), "a package built here, not on npm yet");
  assert.equal(allowed("release-verify: https://registry.npmjs.org/@altnovatrail/canvas/-/canvas-0.8.2.tgz answered HTTP 404"), null);
  assert.equal(allowed("_fetch: https://github.com/altnovatrail/widgets/releases/download/v0.3.1/SHA256SUMS answers 404"), "a release built here, not on GitHub yet");
  assert.equal(allowed("_fetch: https://github.com/altnovatrail/widgets/releases/download/v0.3.0/SHA256SUMS answers 404"), null);
  assert.equal(allowed("_fetch: https://github.com/altnovatrail/module-kit/releases/download/v0.3.1/SHA256SUMS answers 404"), null);
  // Each upstream by its own version: another's version is no release built here.
  assert.equal(allowed("_fetch: https://github.com/altnovatrail/canvas/releases/download/v0.3.1/SHA256SUMS answers 404"), null);
  assert.equal(allowed("release-verify: https://registry.npmjs.org/@altnovatrail/widgets/-/widgets-0.8.3.tgz answered HTTP 404"), null);
  assert.equal(allowed("release-verify: https://registry.npmjs.org/@altnovatrail/skill-map/-/skill-map-0.8.3.tgz answered HTTP 404"), null);
  assert.ok(!guards.some((g) => g.kind === "ci-lint"));
  assert.ok(localGuards({ spec: { version: "v0.20.1" } }, true).some((g) => g.kind === "ci-lint"));
});
