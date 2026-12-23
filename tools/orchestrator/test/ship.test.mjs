// Each test runs xrepo's pin, wait-release and ship through main.mjs on the made-up world of
// world.mjs and the made-up GitHub of github.mjs: none is a real repository, service or release.

import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { git } from "../../shared.mjs";
import { gate } from "../gate.mjs";
import { main } from "../main.mjs";
import { bucketOf, dependsOn, orderOf, releasedBy, shipStateOf, SPEC_RELEASED, unwireNpm } from "../ship.mjs";
import { packageOf } from "../../contracts/npm.mjs";
import { treeOf } from "../../npm-package.mjs";
import { releaseFiles } from "../../release/files.mjs";
import { filesOf } from "../../types/npm.mjs";
import { github } from "./github.mjs";
import { commit, world, write } from "./world.mjs";

const ID = ["-c", "user.name=t", "-c", "user.email=t@example.com"];
const PR = (repo) => `${repo}: the epic's change\n\nWhat the change does, for the session that reads it.\n`;

async function run(w, argv) {
  const { h } = w;
  h.out.length = 0;
  h.err.length = 0;
  const status = await main(argv, w.deps);
  return { status, out: h.out.map((l) => JSON.parse(l)), err: h.err.join("\n") };
}

const read = (file) => fs.readFileSync(file, "utf8");

// The made-up pull request of a repository: each ship opens one.
const prOf = (g, repo) => g.prs.find((p) => p.repo === repo);
// The pull requests that gh opened as drafts, by repository.
const drafted = (g) => g.calls.filter((c) => c[0] === "pr" && c[1] === "create" && c.includes("--draft")).map((c) => c[c.indexOf("-R") + 1].split("/")[1]);

// app's release v0.1.44: its build, and its sums with their signature.
const APP_RELEASE = { "app_v0.1.44.tar.gz": "the build\n", SHA256SUMS: `${createHash("sha256").update("the build\n").digest("hex")}  app_v0.1.44.tar.gz\n`, "SHA256SUMS.sigstore.json": "{}\n" };

// The one stop of a ship's result, with its node and details.
function stopOf(ship) {
  const { stops } = ship.out.at(-1) ?? {};
  assert.equal(stops?.length, 1, ship.err + JSON.stringify(ship.out.at(-1)));
  return stops[0];
}

// An epic that changed spec — by default a file of the format, which its release gives the others —,
// module-kit — with spec as a submodule — and app, gated, its texts written: what ship takes.
async function changed(t, { releases = { spec: "v0.20.1", "module-kit": "v0.3.18" }, on = {}, rerun, repos = ["module-kit", "app"], assets = {}, spec = { "tree.txt": "second\n", "format/epic.md": "x\n" } } = {}) {
  const w = await world(t);
  const g = github(w, { releases, on, rerun, assets });
  Object.assign(w.deps, { identity: ID, gh: g.gh, fetch: g.fetch, pollMs: 1, specUrl: w.origin("spec") });
  const up = await run(w, ["xrepo", "up", "e1", ...repos]);
  assert.equal(up.status, 0, up.err);
  const dir = path.join(w.epics, "e1");
  const kit = path.join(dir, "module-kit");
  git(kit, ["-c", "protocol.file.allow=always", "submodule", "add", "--quiet", w.origin("spec"), "spec"]);
  write(kit, { "kit.go": "package kit\n\nvar A = 1\n" });
  commit(kit, "module-kit: the epic's change");
  write(path.join(dir, "spec"), spec);
  commit(path.join(dir, "spec"), "spec: the epic's change");
  write(path.join(dir, "app"), { "src/a.ts": "export const a = 1;\n" });
  commit(path.join(dir, "app"), "app: the epic's change");
  for (const repo of ["spec", "module-kit", "app"]) write(dir, { [`pr-${repo}.md`]: PR(repo) });
  const gate = await run(w, ["xrepo", "gate"]);
  assert.equal(gate.status, 0, JSON.stringify(gate.out));
  return { w, g, dir };
}

test("the order of the repositories: spec first, then by what each depends on, infra last; a circle is refused", async (t) => {
  const w = await world(t);
  await run(w, ["xrepo", "up", "e1", "api", "tutor", "module-kit", "app", "canvas", "infra"]);
  const dir = path.join(w.epics, "e1");
  assert.deepEqual(orderOf(dir, ["infra", "api", "tutor", "module-kit", "app", "canvas", "spec"]), ["spec", "canvas", "app", "module-kit", "tutor", "api", "infra"]);
  // spec last: after infra, as none waits for it.
  assert.deepEqual(orderOf(dir, ["infra", "api", "tutor", "module-kit", "app", "canvas", "spec"], "last"), ["canvas", "app", "module-kit", "tutor", "api", "infra", "spec"]);
  write(path.join(dir, "module-kit"), { "go.mod": "module github.com/altnovatrail/module-kit\n\nrequire github.com/altnovatrail/tutor v0.1.0\n" });
  assert.throws(() => orderOf(dir, ["tutor", "module-kit"]), /in a circle: tutor, module-kit/);
});

// An epic with clones of widgets, spec as its submodule at spec's tag v0.19.4, and of modules.
async function widgetsEpic(t, assets = {}) {
  const w = await world(t);
  git(w.origin("spec"), ["tag", "v0.19.4"]);
  const g = github(w, { assets });
  Object.assign(w.deps, { identity: ID, gh: g.gh, fetch: g.fetch, pollMs: 1 });
  assert.equal((await run(w, ["xrepo", "up", "e1", "widgets", "modules"])).status, 0);
  const dir = path.join(w.epics, "e1");
  const widgets = path.join(dir, "widgets");
  git(widgets, ["-c", "protocol.file.allow=always", "submodule", "add", "--quiet", w.origin("spec"), "spec"]);
  commit(widgets, "widgets: spec as a submodule");
  return { w, g, dir, widgets, modules: path.join(dir, "modules") };
}

test("widgets ships after spec, its submodule, and before modules, which pins its package", async (t) => {
  const { dir } = await widgetsEpic(t);
  assert.deepEqual([...dependsOn(dir, "widgets")], ["spec"]);
  assert.deepEqual([...dependsOn(dir, "modules")], ["picture-kit", "widgets"]);
  assert.deepEqual(orderOf(dir, ["modules", "widgets", "spec"]), ["spec", "widgets", "modules"]);
});

test("widgets pinned to spec runs the recipe its pins name, which copies spec's widget protocol and the format's vectors and writes the protocol's types, and commits its paths with the pin", async (t) => {
  const { w, g, dir, widgets } = await widgetsEpic(t);
  write(w.origin("spec"), { "tree.txt": "second\n" });
  commit(w.origin("spec"), "spec: v0.20.1");
  git(w.origin("spec"), ["tag", "v0.20.1"]);
  g.tags.set("spec", ["v0.20.1"]);
  const before = w.calls("just").length;
  const pin = await run(w, ["xrepo", "pin", "spec", "v0.20.1"]);
  assert.equal(pin.status, 0, pin.err);
  // Its pins name no file of the release: nothing is downloaded, and the recipe gets an empty folder.
  const folder = path.join(dir, ".stand", "release-widgets-spec");
  assert.deepEqual(w.calls("just").slice(before).filter((c) => c.cwd === widgets).map((c) => [c.recipe, ...c.args]), [["pin-spec", "v0.20.1", folder]]);
  assert.deepEqual(fs.readdirSync(folder), []);
  assert.equal(read(path.join(widgets, "widget-protocol", "VERSION")), "second\n");
  assert.equal(read(path.join(widgets, "format", "vectors.yaml")), "second\n");
  // The tag before is the one the submodule's link names: CLAUDE.md's line of spec moves with it.
  assert.equal(read(path.join(widgets, "CLAUDE.md")), "# widgets\n\n- `spec/` — spec at `v0.20.1`.\n");
  assert.deepEqual(git(widgets, ["show", "--name-only", "--format=", "HEAD"]).split("\n").filter(Boolean).sort(), ["CLAUDE.md", "format/vectors.yaml", "shell/messages.ts", "spec", "widget-protocol/VERSION"]);
  assert.equal(git(widgets, ["status", "--porcelain"]).trim(), "");  // Pinned again to the same tag, as a ship run again after a stop: no recipe runs, nothing is committed.
  const head = git(widgets, ["rev-parse", "HEAD"]).trim();
  const again = w.calls("just").length;
  const repeat = await run(w, ["xrepo", "pin", "spec", "v0.20.1"]);
  assert.equal(repeat.status, 0, repeat.err);
  assert.deepEqual(w.calls("just").slice(again).filter((c) => c.cwd === widgets).map((c) => c.recipe), []);
  assert.equal(git(widgets, ["rev-parse", "HEAD"]).trim(), head);
});

const sha256 = (text) => createHash("sha256").update(text).digest("hex");

test("a pin's recipe that writes outside its paths, or fails, stops the pin, and the clone and .stand/pinned.json are as they were; run again, the pin begins anew", async (t) => {
  const { w, g, dir, widgets } = await widgetsEpic(t);
  write(w.origin("spec"), { "tree.txt": "second\n" });
  commit(w.origin("spec"), "spec: v0.20.1");
  git(w.origin("spec"), ["tag", "v0.20.1"]);
  g.tags.set("spec", ["v0.20.1"]);
  const head = git(widgets, ["rev-parse", "HEAD"]).trim();
  // A release pinned before stays; spec's, whose pin was taken back, is not written.
  const pinned = path.join(dir, ".stand", "pinned.json");
  write(path.dirname(pinned), { "pinned.json": '{"canvas":"v0.3.36"}\n' });
  for (const [how, why] of [["outside", /widgets: the pin of spec v0\.20\.1 wrote stray\.txt, outside what it commits and the paths its \.github\/pins\.json names/], ["fail", /widgets: just pin-spec v0\.20\.1 failed, and the pin wrote nothing: [^]*pin-spec: refused/]]) {
    w.deps.env = { ...w.deps.env, XREPO_TEST_GATE: JSON.stringify({ "widgets:pin-spec": how }) };
    const pin = await run(w, ["xrepo", "pin", "spec", "v0.20.1"]);
    assert.equal(pin.status, 1);
    assert.match(pin.err, why);
    assert.equal(git(widgets, ["status", "--porcelain", "--ignore-submodules=all"]).trim(), "", how);
    assert.equal(git(widgets, ["rev-parse", "HEAD"]).trim(), head);
    assert.equal(read(path.join(widgets, "CLAUDE.md")), "# widgets\n\n- `spec/` — spec at `v0.19.4`.\n");
    assert.ok(!fs.existsSync(path.join(widgets, "widget-protocol")));
    assert.equal(read(pinned), '{"canvas":"v0.3.36"}\n');
  }
  // With no record before, none is left.
  fs.rmSync(pinned);
  assert.equal((await run(w, ["xrepo", "pin", "spec", "v0.20.1"])).status, 1);
  assert.ok(!fs.existsSync(pinned));
  w.deps.env = { ...w.deps.env, XREPO_TEST_GATE: "{}" };
  const pin = await run(w, ["xrepo", "pin", "spec", "v0.20.1"]);
  assert.equal(pin.status, 0, pin.err);
  assert.deepEqual(JSON.parse(read(pinned)), { spec: "v0.20.1" });
  assert.match(git(widgets, ["log", "-1", "--format=%s", "HEAD"]).trim(), /^Pin spec v0\.20\.1$/);
  assert.equal(read(path.join(widgets, "widget-protocol", "VERSION")), "second\n");
});

test("a pin that fails after another dependent committed its own keeps the release in .stand/pinned.json", async (t) => {
  const { w, g, dir, widgets, modules } = await widgetsEpic(t);
  git(modules, ["-c", "protocol.file.allow=always", "submodule", "add", "--quiet", w.origin("spec"), "spec"]);
  commit(modules, "modules: spec as a submodule");
  write(w.origin("spec"), { "tree.txt": "second\n" });
  commit(w.origin("spec"), "spec: v0.20.1");
  git(w.origin("spec"), ["tag", "v0.20.1"]);
  g.tags.set("spec", ["v0.20.1"]);
  w.deps.env = { ...w.deps.env, XREPO_TEST_GATE: JSON.stringify({ "widgets:pin-spec": "fail" }) };
  const pin = await run(w, ["xrepo", "pin", "spec", "v0.20.1"]);
  assert.equal(pin.status, 1);
  assert.match(pin.err, /widgets: just pin-spec v0\.20\.1 failed/);
  assert.match(git(modules, ["log", "-1", "--format=%s"]).trim(), /^Pin spec v0\.20\.1$/);
  assert.doesNotMatch(git(widgets, ["log", "-1", "--format=%s"]).trim(), /^Pin /);
  assert.deepEqual(JSON.parse(read(path.join(dir, ".stand", "pinned.json"))), { spec: "v0.20.1" });
});

test("a path its recipe removes is committed with the pin, removed", async (t) => {
  const { w, g, widgets } = await widgetsEpic(t);
  for (const tag of ["v0.20.1", "v0.20.2"]) {
    write(w.origin("spec"), { "tree.txt": tag + "\n" });
    commit(w.origin("spec"), "spec: " + tag);
    git(w.origin("spec"), ["tag", tag]);
  }
  g.tags.set("spec", ["v0.20.1", "v0.20.2"]);
  assert.equal((await run(w, ["xrepo", "pin", "spec", "v0.20.1"])).status, 0);
  assert.equal(read(path.join(widgets, "format", "vectors.yaml")), "v0.20.1\n");
  w.deps.env = { ...w.deps.env, XREPO_TEST_GATE: JSON.stringify({ "widgets:pin-spec": "remove" }) };
  const pin = await run(w, ["xrepo", "pin", "spec", "v0.20.2"]);
  assert.equal(pin.status, 0, pin.err);
  assert.equal(git(widgets, ["status", "--porcelain", "--ignore-submodules=all"]).trim(), "");
  assert.match(git(widgets, ["show", "--name-status", "--format=", "HEAD"]), /^D\tformat\/vectors\.yaml$/m);
});

test("a pin with no file of pins that writes outside what it commits stops too, and says so without naming pins", async (t) => {
  const w = await world(t);
  const g = github(w);
  Object.assign(w.deps, { identity: ID, gh: g.gh, fetch: g.fetch, pollMs: 1 });
  await run(w, ["xrepo", "up", "e1", "tutor", "module-kit"]);
  g.tags.set("module-kit", ["v0.3.18"]);
  const tutor = path.join(w.epics, "e1", "tutor");
  write(tutor, { STRAY: "go get writes go.stray here\n" });
  const head = commit(tutor, "tutor: a folder where go get strays");
  const pin = await run(w, ["xrepo", "pin", "module-kit", "v0.3.18"]);
  assert.equal(pin.status, 1);
  assert.match(pin.err, /tutor: the pin of module-kit v0\.3\.18 wrote go\.stray, outside what it commits$/m);
  assert.equal(git(tutor, ["status", "--porcelain"]).trim(), "");
  assert.equal(git(tutor, ["rev-parse", "HEAD"]).trim(), head);
  assert.match(read(path.join(tutor, "go.mod")), /module-kit v0\.3\.16/);
});

test("a pin of spec's files gets each with its own signature beside it, verified by release-verify; a name with no file or no signature stops it", async (t) => {
  const { w, g, dir, widgets } = await widgetsEpic(t);
  git(w.origin("spec"), ["tag", "v0.20.1"]);
  g.tags.set("spec", ["v0.20.1"]);
  const pins = (files) => {
    write(widgets, { ".github/pins.json": JSON.stringify({ spec: { files, recipe: "pin-spec", paths: ["widget-protocol", "format", "shell/messages.ts"] } }) });
    commit(widgets, "widgets: its pins");
  };
  pins(["deployment-*.tar.gz", "legal-?.tar.gz"]);
  assert.match((await run(w, ["xrepo", "pin", "spec", "v0.20.1"])).err, /widgets: the release spec v0\.20\.1 lists no file named legal-\?\.tar\.gz, which its \.github\/pins\.json names/);
  pins(["SHA256SUMS"]);
  assert.match((await run(w, ["xrepo", "pin", "spec", "v0.20.1"])).err, /widgets: SHA256SUMS of spec v0\.20\.1 has no signature beside it/);
  pins(["deployment-*.tar.gz"]);
  const pin = await run(w, ["xrepo", "pin", "spec", "v0.20.1"]);
  assert.equal(pin.status, 0, pin.err);
  const folder = path.join(dir, ".stand", "release-widgets-spec");
  assert.deepEqual(fs.readdirSync(folder).sort(), ["deployment-1.tar.gz", "deployment-1.tar.gz.sigstore.json"]);
  assert.equal(read(path.join(folder, "deployment-1.tar.gz")), "spec v0.20.1: deployment-1.tar.gz\n");
  assert.ok(w.calls("just").some((c) => c.recipe === "release-verify" && c.cwd === widgets && c.args.join(" ") === `spec v0.20.1 ${folder}/deployment-1.tar.gz`));
});

test("a clone's pins are held to their schema wherever they are read: at a pin, and at the order of a ship, which orders that clone by the rest of what it depends on", async (t) => {
  const { w, dir, modules } = await widgetsEpic(t);
  write(modules, { ".github/pins.json": JSON.stringify({ widgets: { recipe: "pin-widgets", paths: ["../x"] } }) });
  assert.throws(() => dependsOn(dir, "modules"), /modules: \.github\/pins\.json is not by pins\.schema\.json: widgets: paths: not a list of paths/);
  assert.deepEqual(orderOf(dir, ["modules", "widgets"]), ["widgets", "modules"]);
  write(modules, { ".github/pins.json": "{" });
  assert.throws(() => dependsOn(dir, "modules"), /modules: \.github\/pins\.json is not JSON/);
  commit(modules, "modules: pins not JSON");
  assert.match((await run(w, ["xrepo", "pin", "widgets", "v0.4.0"])).err, /modules: \.github\/pins\.json is not JSON/);
});

test("a repository its pins name comes before it in the order, as one its go.mod requires", async (t) => {
  const w = await world(t);
  await run(w, ["xrepo", "up", "e1", "api", "modules"]);
  const dir = path.join(w.epics, "e1");
  assert.deepEqual(orderOf(dir, ["modules", "api"]), ["api", "modules"]);
  write(path.join(dir, "api"), { ".github/pins.json": JSON.stringify({ modules: { files: ["module-index.json"], recipe: "pin-modules", paths: ["modules.json"] } }) });
  assert.ok(dependsOn(dir, "api").has("modules"));
  assert.deepEqual(orderOf(dir, ["modules", "api"]), ["modules", "api"]);
});

test("modules pinned to widgets gets the files its pins name, verified by their SHA256SUMS, and its recipe lays those it keeps; a name the sums lack, a file not as listed or a recipe that fails stops the pin, which writes nothing", async (t) => {
  const files = { "withdrawn-bundles.json": "withdrawn v0.4.0\n", "cards.html": "cards v0.4.0\n", "cards.bundle.json": "bundle v0.4.0\n", "cards.handles.json": "handles v0.4.0\n" };
  const sums = (of) => Object.entries(of).map(([name, text]) => `${sha256(text)}  ${name}\n`).join("");
  const assets = { widgets: { ...files, "SHA256SUMS": sums(files), "SHA256SUMS.sigstore.json": "{}\n" } };
  const { w, g, dir, modules } = await widgetsEpic(t, assets);
  g.tags.set("widgets", ["v0.4.0"]);
  const head = git(modules, ["rev-parse", "HEAD"]).trim();
  // A file whose sum differs, then one the sums leave out: refused before the pin writes anything.
  assets.widgets["cards.html"] = "cards changed\n";
  let pin = await run(w, ["xrepo", "pin", "widgets", "v0.4.0"]);
  assert.equal(pin.status, 1);
  assert.match(pin.err, /modules: cards\.html of widgets v0\.4\.0 is not the file its SHA256SUMS lists/);
  const { "withdrawn-bundles.json": _, ...rest } = files;
  assets.widgets.SHA256SUMS = sums(rest);
  pin = await run(w, ["xrepo", "pin", "widgets", "v0.4.0"]);
  assert.match(pin.err, /modules: the SHA256SUMS of widgets v0\.4\.0 lists no file named withdrawn-bundles\.json, which its \.github\/pins\.json names/);
  assert.equal(git(modules, ["status", "--porcelain"]).trim(), "");
  assert.equal(git(modules, ["rev-parse", "HEAD"]).trim(), head);
  // A file the sums list under a name that could be no asset's goes into gh as no pattern.
  assets.widgets.SHA256SUMS = sums({ ...files, "-x.html": "x\n" });
  assert.match((await run(w, ["xrepo", "pin", "widgets", "v0.4.0"])).err, /modules: -x\.html is not the name of an asset of a release/);
  // The release holds no cards.html, which a module keeps: modules' recipe refuses, and what the pin
  // wrote before it — package.json and the lock file — is taken back.
  const { "cards.html": __, ...noCards } = files;
  write(modules, { "node_modules/.installed-from": "the lock file before\n" });
  Object.assign(assets.widgets, { "bars.html": "bars v0.4.0\n", SHA256SUMS: sums({ ...noCards, "bars.html": "bars v0.4.0\n" }) });
  pin = await run(w, ["xrepo", "pin", "widgets", "v0.4.0"]);
  assert.equal(pin.status, 1);
  assert.match(pin.err, /modules: just pin-widgets v0\.4\.0 failed, and the pin wrote nothing: [^]*widgets v0\.4\.0 holds no cards\.html, which modules keeps/);
  assert.equal(git(modules, ["status", "--porcelain"]).trim(), "");
  assert.equal(git(modules, ["rev-parse", "HEAD"]).trim(), head);
  assert.equal(JSON.parse(read(path.join(modules, "package.json"))).devDependencies["@altnovatrail/widgets"], "0.3.0");
  // The packages npm installed are of the release, so the next install takes the lock file again.
  assert.ok(!fs.existsSync(path.join(modules, "node_modules", ".installed-from")));

  Object.assign(assets.widgets, files, { SHA256SUMS: sums(files) });
  pin = await run(w, ["xrepo", "pin", "widgets", "v0.4.0"]);
  assert.equal(pin.status, 0, pin.err);
  assert.deepEqual(pin.out[0].dependents.map((d) => d.repo), ["modules"]);
  assert.equal(read(path.join(modules, "widgets", "SHA256SUMS")), sums(files));
  assert.equal(read(path.join(modules, "widgets", "withdrawn-bundles.json")), files["withdrawn-bundles.json"]);
  assert.equal(read(path.join(modules, "modules", "olympiad-tasks-1", "widgets", "cards.html")), files["cards.html"]);
  // Only the files modules tracks: the release's other files stay out.
  assert.ok(!fs.existsSync(path.join(modules, "widgets", "cards.bundle.json")));
  const folder = path.join(dir, ".stand", "release-modules-widgets");
  assert.ok(w.calls("just").some((c) => c.recipe === "release-verify" && c.cwd === modules && c.args.join(" ") === `widgets v0.4.0 ${folder}/SHA256SUMS`));
  assert.deepEqual(w.calls("just").filter((c) => c.recipe === "pin-widgets").at(-1).args, ["v0.4.0", folder]);
  // The folder holds the sums, their signature and each file the pins name — bars.html of the try
  // before is gone —, not the release's others.
  assert.deepEqual(fs.readdirSync(folder).sort(), ["SHA256SUMS", "SHA256SUMS.sigstore.json", "cards.bundle.json", "cards.handles.json", "cards.html", "withdrawn-bundles.json"]);
  assert.equal(JSON.parse(read(path.join(modules, "package.json"))).devDependencies["@altnovatrail/widgets"], "0.4.0");
  assert.deepEqual(git(modules, ["show", "--name-only", "--format=", "HEAD"]).split("\n").filter(Boolean).sort(), ["modules/olympiad-tasks-1/widgets/cards.html", "package-lock.json", "package.json", "widgets/SHA256SUMS", "widgets/withdrawn-bundles.json"]);
  assert.match(git(modules, ["log", "-1", "--format=%s", "HEAD"]).trim(), /^Pin widgets v0\.4\.0$/);
});

test("a check's bucket, of a run of checks and of a status", () => {
  assert.equal(bucketOf({ __typename: "CheckRun", name: "a", status: "IN_PROGRESS" }).bucket, "pending");
  assert.equal(bucketOf({ __typename: "CheckRun", name: "a", status: "COMPLETED", conclusion: "NEUTRAL" }).bucket, "pass");
  assert.equal(bucketOf({ __typename: "CheckRun", name: "a", status: "COMPLETED", conclusion: "SKIPPED" }).bucket, "skipping");
  assert.equal(bucketOf({ __typename: "CheckRun", name: "a", status: "COMPLETED", conclusion: "CANCELLED" }).bucket, "fail");
  assert.deepEqual(bucketOf({ __typename: "StatusContext", context: "s", state: "SUCCESS", targetUrl: "u" }), { name: "s", bucket: "pass", link: "u" });
  assert.equal(bucketOf({ __typename: "StatusContext", context: "s", state: "EXPECTED" }).bucket, "pending");
  assert.equal(bucketOf({ __typename: "StatusContext", context: "s", state: "ERROR" }).bucket, "fail");
});

test("ship: spec's pull request, merged and released, then each dependent pinned to the release, gated without the wiring, merged", async (t) => {
  const { w, g, dir } = await changed(t);
  const ship = await run(w, ["xrepo", "ship"]);
  assert.equal(ship.status, 0, ship.err + JSON.stringify(ship.out.at(-1)));
  const result = ship.out.at(-1);
  assert.equal(result.shipped, true);
  assert.deepEqual(Object.entries(result.nodes).map(([r, n]) => [r, n.phase, n.tag]), [["spec", "done", "v0.20.1"], ["app", "done", null], ["module-kit", "done", "v0.3.18"]]);
  // app and module-kit, which wait for spec, went as drafts first.
  assert.deepEqual(g.prs.map((p) => [p.repo, p.state, p.title, p.isDraft]), [["app", "MERGED", "app: the epic's change", false], ["module-kit", "MERGED", "module-kit: the epic's change", false], ["spec", "MERGED", "spec: the epic's change", false]]);
  assert.match(prOf(g, "spec").body, /^What the change does/);

  // module-kit: go.mod by go get without the workspace, its submodule at the tag, CLAUDE.md's line
  // of spec; no go.work left.
  const kit = path.join(dir, "module-kit");
  assert.match(read(path.join(kit, "go.mod")), /github\.com\/altnovatrail\/spec v0\.20\.1\n\s*github\.com\/altnovatrail\/spec\/contracts v0\.20\.1/);
  assert.ok(w.calls("go").some((c) => c.args[0] === "get" && c.gowork === "off" && c.args.includes("github.com/altnovatrail/spec@v0.20.1")));
  assert.equal(git(kit, ["ls-tree", "HEAD", "spec"]).split(/\s+/)[2], git(w.origin("spec"), ["rev-parse", "v0.20.1^{commit}"]).trim());
  // Gated again at the link it commits, the release, not at the clone of spec.
  assert.equal(git(path.join(kit, "spec"), ["rev-parse", "HEAD"]).trim(), git(w.origin("spec"), ["rev-parse", "v0.20.1^{commit}"]).trim());
  assert.equal(read(path.join(kit, "CLAUDE.md")), "# module-kit\n\n- `spec/` — spec at `v0.20.1`.\n- An example: `v0.19.4`.\n");
  assert.ok(!fs.existsSync(path.join(kit, "go.work")));
  assert.match(git(kit, ["log", "-1", "--format=%s%n%b", "HEAD"]), /^Pin spec v0\.20\.1\n[^]*Signed-off-by: t/);
  // app: package.json and its lock by npm, verified; the justfile's spec_tag; spec's packages of the
  // clone gone.
  const app = path.join(dir, "app");
  const manifest = JSON.parse(read(path.join(app, "package.json")));
  assert.deepEqual([manifest.dependencies["@altnovatrail/contracts"], manifest.devDependencies["@altnovatrail/spec"], manifest.dependencies["@altnovatrail/canvas"]], ["0.20.1", "0.20.1", "0.3.36"]);
  assert.equal(read(path.join(app, "justfile")), 'spec_tag := "v0.20.1"\n');
  // NOTICE as app's own recipe of its pins writes it, by the lock file, the version canvas holds
  // nested too; the tag named in backticks or after «tag», not a link's or a move's; parts/ from
  // spec's release, verified.
  assert.equal(read(path.join(app, "NOTICE")), "@altnovatrail/canvas 0.3.36 — Apache-2.0\n@altnovatrail/contracts 0.19.4 — Apache-2.0\n@altnovatrail/contracts 0.20.1 — Apache-2.0\n@altnovatrail/spec 0.20.1 — Apache-2.0\n");
  assert.ok(w.calls("just").some((c) => c.recipe === "pin-notice" && c.cwd === app && c.args.join(" ") === `v0.20.1 ${path.join(dir, ".stand", "release-app-spec")}`));
  assert.equal(read(path.join(app, "RUN.md")), "# app\n\nspec at tag v0.20.1, `v0.20.1`; tag v0.19.40 is another; moved to spec v0.19.4 by T1, [notes](https://github.com/altnovatrail/spec/releases/tag/v0.19.4).\n");
  assert.equal(read(path.join(app, "parts", "deployment-1.tar.gz")), "spec v0.20.1: deployment-1.tar.gz\n");
  assert.equal(read(path.join(app, "parts", "deployment-1.tar.gz.sigstore.json")), "spec v0.20.1: deployment-1.tar.gz.sigstore.json\n");
  assert.ok(!fs.existsSync(path.join(app, "parts", "SHA256SUMS")));
  assert.ok(w.calls("just").some((c) => c.recipe === "release-verify" && c.cwd === app));
  assert.ok(!fs.existsSync(path.join(app, "parts", "SHA256SUMS")) && fs.existsSync(path.join(dir, ".stand", "parts-app", "deployment-1.tar.gz")));
  assert.deepEqual(git(app, ["show", "--name-only", "--format=", "HEAD"]).split("\n").filter(Boolean).sort(), ["NOTICE", "RUN.md", "justfile", "package-lock.json", "package.json", "parts/deployment-1.tar.gz", "parts/deployment-1.tar.gz.sigstore.json"].filter((p) => fs.existsSync(path.join(app, p))).sort());
  assert.ok(w.calls("npm").some((c) => c.cwd === app && c.args.includes("@altnovatrail/spec@0.20.1") && c.args.includes("--save-exact")));
  assert.ok(w.calls("just").some((c) => c.recipe === "release-verify-npm" && c.cwd === app));
  assert.ok(!fs.existsSync(path.join(app, "node_modules", "@altnovatrail", "spec", ".xrepo")));
  assert.deepEqual(JSON.parse(read(path.join(dir, ".stand", "pinned.json"))), { spec: "v0.20.1" });
  // Each dependent gated again at its pinned head.
  const record = JSON.parse(read(path.join(dir, ".stand", "gate.json")));
  assert.equal(record.repos["module-kit"].head, git(kit, ["rev-parse", "HEAD"]).trim());
  assert.equal(record.repos["module-kit"].wired, false);
  // The releases' files awaited: npm's versions and archives, the Go proxy's modules.
  for (const url of ["https://registry.npmjs.org/@altnovatrail/spec/0.20.1", "https://registry.npmjs.org/@altnovatrail/contracts/0.20.1", "https://proxy.golang.org/github.com/altnovatrail/spec/contracts/@v/v0.20.1.info", "https://proxy.golang.org/github.com/altnovatrail/module-kit/@v/v0.3.18.info"]) assert.ok(g.fetched.includes(url), url);
  // The orchestrator's own clone of spec, at spec's main after the merge.
  assert.equal(git(path.join(w.deps.home, "spec"), ["rev-parse", "HEAD"]).trim(), prOf(g, "spec").merge);
  // Each step said as it went.
  assert.ok(ship.out.some((e) => e.repo === "module-kit" && e.pin));
  // A ship done moves aside, its state and its texts, and the next begins anew: here, with
  // nothing beyond main, it has nothing to ship.
  assert.equal(result.record, ".stand/ship-1.json");
  assert.equal(JSON.parse(read(path.join(dir, ".stand", "ship-1.json"))).nodes.app.phase, "done");
  assert.ok(!fs.existsSync(path.join(dir, ".stand", "ship.json")));
  for (const repo of ["spec", "module-kit", "app"]) {
    assert.equal(read(path.join(dir, `pr-${repo}-ship-1.md`)), PR(repo));
    assert.ok(!fs.existsSync(path.join(dir, `pr-${repo}.md`)));
  }
  const again = await run(w, ["xrepo", "ship"]);
  assert.match(again.err, /nothing to ship/);
  assert.equal(g.prs.length, 3);
});

test("ship goes by the graph: nodes that wait for nothing undone go side by side, a dependent waits for its source's release, the gates one at a time; a stop holds back only those that wait for its node, and each node goes on from where it stopped", async (t) => {
  const fail = { spec: true, app: true };
  const DCO = { __typename: "StatusContext", context: "DCO", state: "FAILURE", targetUrl: "https://example.com/dco" };
  const pending = { __typename: "CheckRun", name: "CI / test", status: "IN_PROGRESS" };
  const { w, g, dir } = await changed(t, {
    repos: ["module-kit", "app", "tutor"],
    on: {
      spec: (p) => (p.checks = fail.spec ? [DCO] : undefined),
      // app's checks end only once module-kit's pull request is ready, past its draft: had ship
      // waited for app's merge before module-kit's turn, app would wait for ever, and fails after
      // many views.
      app: (p) => {
        const beside = g.prs.some((x) => x.repo === "module-kit" && !x.isDraft);
        p.checks = !beside ? [p.views > 20_000 ? { ...DCO, context: "never beside" } : pending] : fail.app ? [DCO] : undefined;
      },
    },
  });
  // tutor, which requires module-kit, changed too.
  write(path.join(dir, "tutor"), { "tutor.go": "package tutor\n" });
  commit(path.join(dir, "tutor"), "tutor: the epic's change");
  write(dir, { "pr-tutor.md": PR("tutor") });
  assert.equal((await run(w, ["xrepo", "gate", "tutor"])).status, 0);
  // The gates ship runs, and how many of them run at once.
  const gates = { running: 0, most: 0, repos: [] };
  w.deps.gate = async (...args) => {
    gates.running += 1;
    gates.most = Math.max(gates.most, gates.running);
    gates.repos.push(...args[1]);
    try {
      return await gate(...args);
    } finally {
      gates.running -= 1;
    }
  };

  // spec stops: every node waits for it, and none begins.
  let ship = await run(w, ["xrepo", "ship"]);
  assert.equal(ship.status, 1);
  assert.match(stopOf(ship).stopped, /^spec #101: DCO failed/);
  assert.equal(stopOf(ship).repo, "spec");
  assert.deepEqual(ship.out.at(-1).waiting, { app: ["spec"], "module-kit": ["spec"], tutor: ["spec", "module-kit"] });
  // Each that waits went as a draft, before spec's pull request.
  assert.deepEqual(g.prs.map((p) => [p.repo, p.isDraft]), [["app", true], ["module-kit", true], ["tutor", true], ["spec", false]]);
  // As a ship one node at a time left it: one node at work, the rest gated, their drafts kept.
  const file = JSON.parse(read(path.join(dir, ".stand", "ship.json")));
  assert.deepEqual(file.order, ["spec", "app", "module-kit", "tutor"]);
  assert.deepEqual(Object.values(file.nodes).map((n) => [n.phase, n.pr, n.draft]), [["checks", 101, false], ["gated", 101, true], ["gated", 101, true], ["gated", 101, true]]);

  // spec goes on from its checks; app and module-kit, side by side; app stops, and module-kit goes on
  // to its release, then tutor, pinned to it.
  fail.spec = false;
  ship = await run(w, ["xrepo", "ship"]);
  assert.equal(ship.status, 1);
  assert.match(stopOf(ship).stopped, /^app #101: DCO failed/);
  assert.deepEqual(ship.out.at(-1).waiting, {});
  assert.deepEqual(Object.entries(ship.out.at(-1).nodes).map(([r, n]) => [r, n.phase]), [["spec", "done"], ["app", "checks"], ["module-kit", "done"], ["tutor", "done"]]);
  const at = (match) => ship.out.findIndex(match);
  assert.ok(at((e) => e.repo === "module-kit" && e.release) < at((e) => e.repo === "tutor"));
  assert.match(read(path.join(dir, "tutor", "go.mod")), /module-kit v0\.3\.18/);
  // The gates again without the wiring, of app and module-kit side by side, one at a time, and
  // module-kit's pins after app's gate.
  assert.ok(at((e) => e.repo === "app" && "gate" in e) < at((e) => e.repo === "module-kit" && e.pin));
  assert.deepEqual(gates.repos, ["app", "module-kit", "tutor"]);
  assert.equal(gates.most, 1);

  // app goes on from its checks, with the pull request it had.
  fail.app = false;
  ship = await run(w, ["xrepo", "ship"]);
  assert.equal(ship.out.at(-1).shipped, true, ship.err + JSON.stringify(ship.out.at(-1)));
  assert.deepEqual(g.prs.map((p) => [p.repo, p.state]), [["app", "MERGED"], ["module-kit", "MERGED"], ["tutor", "MERGED"], ["spec", "MERGED"]]);
  // No draft opened twice, though ship ran three times.
  assert.deepEqual(drafted(g), ["app", "module-kit", "tutor"]);
});

test("what spec's release gives the others is what its packers build it of: the Go modules, the npm packages, the parts' archives", () => {
  const root = path.resolve(import.meta.dirname, "../../..");
  const tree = treeOf(root);
  const taken = [];
  const recording = { read: (from) => (taken.push(from), tree.read(from)), list: (folder) => (taken.push(`${folder}/`), tree.list(folder)) };
  const line = /RELEASE_LINE: "(\d+\.\d+)"/.exec(read(path.join(root, ".github", "workflows", "release.yml")))[1];
  const version = `${line}.0`;
  taken.push(...filesOf(version, recording).map((f) => f.from), ...packageOf(version, recording).files.map((f) => f.from));
  const parts = ["format", "admission", "deployment", "legal", "consent-age", "export", "widget-protocol"].map((p) => read(path.join(root, p, "VERSION"))).join("--\n");
  taken.push(...releaseFiles(line, parts, `v${version}`).map((f) => `${f.path}/`));
  // The Go module of the package spec: its Go code but the tests, outside the folders of a module of
  // their own, and what it embeds.
  const nested = git(root, ["ls-files", "*/go.mod"]).split("\n").filter(Boolean).map((m) => `${path.posix.dirname(m)}/`);
  const go = git(root, ["ls-files", "*.go"]).split("\n").filter((f) => f && !f.endsWith("_test.go") && !nested.some((n) => f.startsWith(n)));
  taken.push("go.mod", ...go, ...[...read(path.join(root, "spec.go")).matchAll(/^\/\/go:embed all:(\S+)$/gm)].map((m) => `${m[1]}/`));
  assert.ok(go.includes("spec.go") && go.some((f) => f.startsWith("types/")));
  assert.deepEqual([...new Set(taken)].filter((f) => !releasedBy(f)), []);
  // Each entry is there still.
  for (const entry of SPEC_RELEASED) assert.ok(fs.existsSync(path.join(root, entry)), entry);
  assert.ok(!releasedBy("spec_test.go") && !releasedBy("docs/decisions.md") && !releasedBy("tools/orchestrator/ship.mjs") && releasedBy("format/README.md"));
});

// An epic that changed spec only where its release gives the others nothing: spec ships last.
async function lastEpic(t, more = {}) {
  const made = await changed(t, { releases: { spec: "v0.20.1", "module-kit": "v0.3.18", app: "v0.1.44" }, repos: ["module-kit", "app", "infra"], assets: { app: APP_RELEASE }, spec: { "docs/notes.md": "the epic\n" }, ...more });
  const gates = [];
  made.w.deps.gate = async (...args) => (gates.push(...args[1]), gate(...args));
  return { ...made, gates };
}

test("spec whose release gives the others nothing ships last, after infra: none pins it, each dependent is gated again at its submodule's link; ship stops once before it, planned, and after the bookkeeping gates spec alone", async (t) => {
  const { w, g, dir, gates } = await lastEpic(t);
  const kit = path.join(dir, "module-kit");
  let ship = await run(w, ["xrepo", "ship"]);
  assert.equal(ship.status, 0, ship.err + JSON.stringify(ship.out.at(-1)));
  assert.deepEqual(ship.out[0], { repo: "spec", place: "last", by: [] });
  const paused = ship.out.at(-1);
  assert.deepEqual([paused.paused.repo, paused.paused.why, paused.stops, paused.shipped], ["spec", "bookkeeping", undefined, undefined]);
  assert.deepEqual(Object.entries(paused.nodes).map(([r, n]) => [r, n.phase]), [["app", "done"], ["module-kit", "done"], ["infra", "done"], ["spec", "gated"]]);
  assert.deepEqual(g.prs.map((p) => p.repo), ["app", "module-kit", "infra"]);
  // None waits for another: no draft, and none of spec last or of infra.
  assert.deepEqual(drafted(g), []);
  // None pinned to a release of spec: module-kit requires spec's release before, its link where it
  // was, and its gate again ran there, as its CI does.
  assert.ok(!Object.hasOwn(JSON.parse(read(path.join(dir, ".stand", "pinned.json"))), "spec"));
  assert.match(read(path.join(kit, "go.mod")), /altnovatrail\/spec v0\.19\.4/);
  // infra's gate is its documents' check.
  assert.deepEqual(gates, ["app", "module-kit", "infra"]);
  assert.equal(git(path.join(kit, "spec"), ["rev-parse", "HEAD"]).trim(), git(kit, ["ls-files", "--stage", "--", "spec"]).split(/\s+/)[1]);
  assert.notEqual(git(path.join(kit, "spec"), ["rev-parse", "HEAD"]).trim(), git(path.join(dir, "spec"), ["rev-parse", "HEAD"]).trim());

  // The bookkeeping in spec's clone, its gate, and ship again: spec alone goes, none gated again.
  write(path.join(dir, "spec"), { "RUN.md": "done\n" });
  commit(path.join(dir, "spec"), "spec: the epic's bookkeeping");
  assert.equal((await run(w, ["xrepo", "gate", "spec"])).status, 0);
  gates.length = 0;
  ship = await run(w, ["xrepo", "ship"]);
  assert.equal(ship.out.at(-1).shipped, true, ship.err + JSON.stringify(ship.out.at(-1)));
  assert.deepEqual(gates, []);
  assert.deepEqual(g.prs.map((p) => [p.repo, p.state]), [["app", "MERGED"], ["module-kit", "MERGED"], ["infra", "MERGED"], ["spec", "MERGED"]]);
  assert.equal(git(w.origin("spec"), ["show", "main:RUN.md"]), "done\n");
  assert.equal(ship.out.at(-1).nodes.spec.tag, "v0.20.1");
  // Their gates stand at spec's head before the bookkeeping, and ship asked for none at the new one.
  const record = JSON.parse(read(path.join(dir, ".stand", "gate.json")));
  for (const repo of ["app", "module-kit"]) assert.notEqual(record.repos[repo].spec, record.repos.spec.head, repo);
  assert.match(read(path.join(kit, "go.mod")), /altnovatrail\/spec v0\.19\.4/);
});

test("spec last: a commit after the stop for the bookkeeping, not gated, is gated by ship itself, spec alone", async (t) => {
  const { w, g, dir, gates } = await lastEpic(t);
  assert.equal((await run(w, ["xrepo", "ship"])).out.at(-1).paused.why, "bookkeeping");
  write(path.join(dir, "spec"), { "RUN.md": "done\n" });
  commit(path.join(dir, "spec"), "spec: the epic's bookkeeping");
  gates.length = 0;
  const ship = await run(w, ["xrepo", "ship"]);
  assert.equal(ship.out.at(-1).shipped, true, ship.err + JSON.stringify(ship.out.at(-1)));
  assert.deepEqual(gates, ["spec"]);
  assert.equal(g.prs.at(-1).repo, "spec");
});

test("spec last: a dependent whose gate fails on spec's release before stops and says so; --spec first, while spec has not passed its gate, ships spec first and pins it; --spec asked of a ship is kept", async (t) => {
  const { w, g, dir, gates } = await lastEpic(t, { repos: ["module-kit", "app"], releases: { spec: "v0.20.1", "module-kit": "v0.3.18" } });
  w.deps.env = { ...w.deps.env, XREPO_TEST_GATE: JSON.stringify({ "module-kit:ci-lint": "fail" }) };
  let ship = await run(w, ["xrepo", "ship"]);
  assert.equal(ship.status, 1);
  const stop = stopOf(ship);
  assert.equal(stop.repo, "module-kit");
  assert.equal(stop.spec, "last");
  assert.match(stop.stopped, /^module-kit: the gate without the wiring failed, on spec's release before this epic, since spec ships last: .*--spec first/);
  assert.deepEqual(ship.out.at(-1).waiting, { spec: ["module-kit"] });
  assert.deepEqual(g.prs.map((p) => p.repo), ["app"]);
  // Spec first now: it goes, module-kit waits for its release, is pinned to it and gated again.
  w.deps.env = { ...w.deps.env, XREPO_TEST_GATE: "{}" };
  gates.length = 0;
  assert.match((await run(w, ["xrepo", "ship", "--spec", "sideways"])).err, /--spec: first or last/);
  ship = await run(w, ["xrepo", "ship", "--spec", "first"]);
  assert.equal(ship.out.at(-1).shipped, true, ship.err + JSON.stringify(ship.out.at(-1)));
  // module-kit, which waits for spec now, as a draft before spec's pull request.
  assert.deepEqual(g.prs.map((p) => p.repo), ["app", "module-kit", "spec"]);
  assert.deepEqual(drafted(g), ["module-kit"]);
  assert.match(read(path.join(dir, "module-kit", "go.mod")), /altnovatrail\/spec v0\.20\.1/);
  assert.deepEqual(gates, ["module-kit"]);
  const record = JSON.parse(read(path.join(dir, ".stand", "ship-1.json")));
  assert.deepEqual([record.spec, record.order], ["first", ["spec", "app", "module-kit"]]);
});

test("--spec, asked, goes over the diff, and stays with the ship; past spec's gate it changes nothing, and a ship without spec refuses it", async (t) => {
  const { w, g, dir } = await changed(t, { on: { spec: (p) => (p.checks = [{ __typename: "StatusContext", context: "DCO", state: "FAILURE", targetUrl: "https://example.com/dco" }]) } });
  let ship = await run(w, ["xrepo", "ship", "--spec", "last"]);
  assert.deepEqual(ship.out[0], { repo: "spec", place: "last", by: "--spec" });
  assert.equal(ship.out.at(-1).paused.why, "bookkeeping");
  // Kept: ship again with no key goes on with spec last, past its stop.
  ship = await run(w, ["xrepo", "ship"]);
  assert.match(stopOf(ship).stopped, /^spec #\d+: DCO failed/);
  assert.equal(JSON.parse(read(path.join(dir, ".stand", "ship.json"))).spec, "last");
  ship = await run(w, ["xrepo", "ship", "--spec", "first"]);
  assert.match(ship.err, /--spec first: spec is checks in this ship already, last/);
  assert.deepEqual(g.prs.map((p) => p.repo), ["app", "module-kit", "spec"]);
  // An epic that did not change spec.
  const other = await world(t);
  Object.assign(other.deps, { identity: ID, gh: github(other, {}).gh, pollMs: 1 });
  await run(other, ["xrepo", "up", "e1", "app"]);
  const app = path.join(other.epics, "e1", "app");
  write(app, { "src/a.ts": "export const a = 1;\n" });
  commit(app, "app: the epic's change");
  write(path.join(other.epics, "e1"), { "pr-app.md": PR("app") });
  assert.equal((await run(other, ["xrepo", "gate"])).status, 0);
  assert.match((await run(other, ["xrepo", "ship", "--spec", "last"])).err, /--spec last: spec is not in this ship/);
});

test("ship stops on a check that failed again after a rerun, on SonarCloud's issues, on a check that never came, and goes on from where it stopped; BEHIND takes main", async (t) => {
  let fail = true;
  const { w, g, dir } = await changed(t, {
    rerun: () => (fail ? { conclusion: "failure" } : {}),
    on: {
      spec: (p) => {
        p.checks = fail ? g.checksOf(99) : undefined;
      },
      app: (p) => {
        if (p.views === 1) p.checks = [{ __typename: "CheckRun", name: "CI / test", status: "IN_PROGRESS" }];
        else if (p.views === 2) {
          p.checks = undefined;
          p.mergeState = "BEHIND";
        }
      },
    },
  });
  g.action(99, { "CI / test": { conclusion: "failure" } });
  let ship = await run(w, ["xrepo", "ship"]);
  assert.equal(ship.status, 1);
  const stopped = stopOf(ship);
  assert.match(stopped.stopped, /^spec #101: CI \/ test failed again after a rerun; what failed is .*ship-spec-101-failed\.json: fix and push/);
  assert.match(stopped.failures[0].log, /--- FAIL: TestX/);
  assert.ok(g.calls.some((c) => c[0] === "run" && c[1] === "view" && c[2] === "99" && c.includes("--log-failed")));
  assert.deepEqual(g.calls.filter((c) => c[0] === "run" && c[1] === "rerun").map((c) => c.join(" ")), ["run rerun 99 -R altnovatrail/spec --failed"]);
  const node = JSON.parse(read(path.join(dir, ".stand", "ship.json"))).nodes.spec;
  assert.equal(node.phase, "checks");
  assert.deepEqual(node.reruns, [{ check: "CI / test", reason: "failure", attempt: 1, run: "99", runAttempt: 1, result: "failed" }]);
  // A check that is no job of GitHub Actions is not rerun: it stops the ship at once.
  const status = { __typename: "StatusContext", context: "DCO", state: "FAILURE", targetUrl: "https://example.com/dco" };
  w.deps.gh = (args) => {
    const out = g.gh(args);
    return args[0] === "pr" && args[1] === "view" && !args.includes("mergeCommit") ? JSON.stringify({ ...JSON.parse(out), statusCheckRollup: [status] }) : out;
  };
  ship = await run(w, ["xrepo", "ship"]);
  assert.match(stopOf(ship).stopped, /^spec #101: DCO failed; what failed is .*: fix and push, then ship again/);
  assert.equal(g.calls.filter((c) => c[0] === "run" && c[1] === "rerun").length, 1);
  w.deps.gh = g.gh;

  fail = false;
  g.sonar.total = 1;
  g.sonar.issues = [{ rule: "javascript:S1", component: "spec:a.mjs", line: 3, message: "a smell" }];
  ship = await run(w, ["xrepo", "ship"]);
  assert.match(stopOf(ship).stopped, /SonarCloud has 1 issues/);
  assert.deepEqual(stopOf(ship).sonar.issues, ["javascript:S1 spec:a.mjs:3 a smell"]);

  g.sonar.total = 0;
  g.sonar.down = true;
  ship = await run(w, ["xrepo", "ship"]);
  assert.match(stopOf(ship).stopped, /SonarCloud's API did not answer/);
  g.sonar.down = false;
  ship = await run(w, ["xrepo", "ship"]);
  assert.equal(ship.out.at(-1).shipped, true, JSON.stringify(ship.out.at(-1)));
  // One pull request each, though ship ran three times; app's branch took main by GitHub's update.
  assert.deepEqual(g.prs.map((p) => p.repo), ["app", "module-kit", "spec"]);
  assert.ok(g.calls.some((c) => c.join(" ") === "pr update-branch 101 -R altnovatrail/app"));
});

test("ship stops on a conflict, a block, a head not the clone's, a check that never came and a red main; it refuses an epic not gated", async (t) => {
  const state = { spec: "DIRTY" };
  const { w, g, dir } = await changed(t, { rerun: () => ({ conclusion: "failure" }), on: { spec: (p) => {
    p.mergeState = state.spec;
    p.checks = state.late ? [{ __typename: "CheckRun", name: "CI / test", status: "COMPLETED", conclusion: "SUCCESS" }] : undefined;
    p.stale = state.stale ? "0".repeat(40) : undefined;
    state.stale = false;
  } } });
  let ship = await run(w, ["xrepo", "ship"]);
  assert.match(stopOf(ship).stopped, /conflicts with main: xrepo sync/);
  state.spec = "BLOCKED";
  ship = await run(w, ["xrepo", "ship"]);
  assert.match(stopOf(ship).stopped, /blocked with every check green/);
  state.spec = "CLEAN";
  state.late = true;
  w.deps.lateMs = -1;
  ship = await run(w, ["xrepo", "ship"]);
  // Closed and reopened once at this head, and no more when ship runs again.
  assert.match(stopOf(ship).stopped, /codecov\/patch, SonarCloud Code Analysis never came, though its last merged pull request had them and ship closed and reopened it$/);
  assert.equal(prOf(g, "spec").reopened, 1);
  ship = await run(w, ["xrepo", "ship"]);
  assert.match(stopOf(ship).stopped, /never came/);
  assert.equal(prOf(g, "spec").reopened, 1);
  state.late = false;
  write(path.join(dir, "spec"), { "more.txt": "x\n" });
  commit(path.join(dir, "spec"), "spec: after the pull request");
  ship = await run(w, ["xrepo", "ship"]);
  assert.match(stopOf(ship).stopped, /is not the clone's/);
  git(path.join(dir, "spec"), ["reset", "--quiet", "--hard", "HEAD~1"]);
  // A head GitHub does not name yet, though origin has it, is waited for; then main's CI red on
  // the merge, and red again after a rerun.
  state.stale = true;
  const merge = g.gh;
  w.deps.gh = (args) => {
    const out = merge(args);
    if (args[0] === "pr" && args[1] === "merge" && args.includes("altnovatrail/spec")) for (const r of g.runs.get(prOf(g, "spec").merge)) r.conclusion = "failure";
    return out;
  };
  ship = await run(w, ["xrepo", "ship"]);
  assert.match(stopOf(ship).stopped, /^spec: CI, Release of main on \S+ failed again after ship reran it — a question to the author/);
  assert.deepEqual(ship.out.at(-1).nodes.spec.reruns.map((r) => [r.check, r.reason, r.result]), [["CI", "failure", "failed"], ["Release", "failure", "failed"]]);

  const fresh = await world(t);
  Object.assign(fresh.deps, { identity: ID, gh: github(fresh).gh, pollMs: 1 });
  await run(fresh, ["xrepo", "up", "e1", "module-kit"]);
  write(path.join(fresh.epics, "e1", "module-kit"), { "a.go": "package kit\n" });
  commit(path.join(fresh.epics, "e1", "module-kit"), "module-kit: a change");
  ship = await run(fresh, ["xrepo", "ship"]);
  assert.match(ship.err, /module-kit has not passed the gate at its head/);
  await run(fresh, ["xrepo", "gate"]);
  ship = await run(fresh, ["xrepo", "ship"]);
  assert.match(ship.err, /pr-module-kit\.md/);
  git(path.join(fresh.epics, "e1", "module-kit"), ["reset", "--quiet", "--hard", "origin/main"]);
  fs.rmSync(path.join(fresh.epics, "e1", ".stand", "ship.json"), { force: true });
  ship = await run(fresh, ["xrepo", "ship"]);
  assert.match(ship.err, /nothing to ship/);
});

test("a pull request whose head SonarCloud dropped is closed and reopened, once a head, and ships once its check comes; a close or a reopening GitHub refuses is taken up by the next ship; one a person closed stays closed; codecov/patch alone missing reopens nothing", async (t) => {
  const passed = (name) => ({ __typename: "CheckRun", name, status: "COMPLETED", conclusion: "SUCCESS" });
  let missing = "SonarCloud Code Analysis";
  const { w, g, dir } = await changed(t, { on: { spec: (p) => {
    p.checks = missing && !p.reopened ? ["CI / test", ...LATE.map((c) => c.name)].filter((n) => n !== missing).map(passed) : undefined;
  } } });
  const closed = () => g.calls.filter((c) => c[0] === "pr" && c[1] === "close").length;
  w.deps.lateMs = -1;
  missing = "codecov/patch";
  let ship = await run(w, ["xrepo", "ship"]);
  assert.match(stopOf(ship).stopped, /^spec #101: codecov\/patch never came, though its last merged pull request had them$/);
  assert.equal(closed(), 0);
  missing = "SonarCloud Code Analysis";
  const refuse = (verb) => (args) => {
    if (args[0] === "pr" && args[1] === verb) throw new Error("gh: Bad Gateway (HTTP 502)");
    return g.gh(args);
  };
  // A close refused is asked again by the next ship: nothing has been reopened yet.
  w.deps.gh = refuse("close");
  ship = await run(w, ["xrepo", "ship"]);
  assert.match(stopOf(ship).stopped, /^spec #101: SonarCloud's check never came, and GitHub refused to close it, to be reopened: gh: Bad Gateway \(HTTP 502\) — ship again$/);
  w.deps.gh = refuse("reopen");
  ship = await run(w, ["xrepo", "ship"]);
  assert.match(stopOf(ship).stopped, /^spec #101: ship closed it to have SonarCloud read its head, and GitHub refused to reopen it: gh: Bad Gateway \(HTTP 502\) — ship again/);
  assert.equal(prOf(g, "spec").state, "CLOSED");
  // Reopened whatever the clone's head is since; one a person closed after that is left to them.
  write(path.join(dir, "spec"), { "later.txt": "x\n" });
  const later = commit(path.join(dir, "spec"), "spec: after the stop");
  w.deps.gh = g.gh;
  w.deps.headMs = -1;
  ship = await run(w, ["xrepo", "ship"]);
  assert.match(stopOf(ship).stopped, new RegExp(`its head [0-9a-f]+ is not the clone's ${later}`));
  assert.deepEqual([prOf(g, "spec").reopened, prOf(g, "spec").state], [1, "OPEN"]);
  git(path.join(dir, "spec"), ["reset", "--quiet", "--hard", "HEAD~1"]);
  prOf(g, "spec").state = "CLOSED";
  ship = await run(w, ["xrepo", "ship"]);
  assert.match(stopOf(ship).stopped, /^spec #101: it is closed, and not by ship: a question to the author/);
  assert.equal(prOf(g, "spec").reopened, 1);
  prOf(g, "spec").state = "OPEN";
  delete w.deps.headMs;
  ship = await run(w, ["xrepo", "ship"]);
  assert.equal(ship.out.at(-1).shipped, true, ship.err + JSON.stringify(ship.out.at(-1)));
  assert.deepEqual([closed(), prOf(g, "spec").reopened, prOf(g, "spec").state], [1, 1, "MERGED"]);
});

test("a release of .github moves each call of its workflows and actions to its commit, those at an older release too; it ships before those that call it, and after spec, whose own calls stay", async (t) => {
  const w = await world(t);
  const g = github(w);
  Object.assign(w.deps, { identity: ID, gh: g.gh, fetch: g.fetch, pollMs: 1 });
  assert.equal((await run(w, ["xrepo", "up", "e1", ".github", "tutor", "module-kit"])).status, 0);
  const dir = path.join(w.epics, "e1");
  const [old, epic, foreign] = ["4", "8", "a"].map((c) => c.repeat(40));
  const ci = (a, b) => `jobs:\n  go:\n    uses: altnovatrail/.github/.github/workflows/go.yml@${a}\n  gate:\n    steps:\n      - uses: actions/checkout@${foreign} # v7.0.1\n      - uses: altnovatrail/.github/.github/actions/toolchain@${b}\n        with:\n          stage: toolchain\n`;
  const calls = { ".github/workflows/ci.yml": ci(`${old} # v0.1.38`, `${epic} # e1, before v0.1.39`), ".github/actions/own/action.yml": `runs:\n  steps:\n    - uses: altnovatrail/.github/.github/actions/toolchain@${old}\n` };
  for (const repo of ["spec", "tutor"]) {
    write(path.join(dir, repo), calls);
    commit(path.join(dir, repo), `${repo}: calls of .github`);
  }
  assert.ok(dependsOn(dir, "tutor").has(".github"));
  assert.ok(!dependsOn(dir, "module-kit").has(".github"));
  assert.deepEqual(orderOf(dir, [".github", "tutor", "module-kit", "spec"]), ["spec", ".github", "module-kit", "tutor"]);
  git(w.origin(".github"), ["tag", "v0.1.39"]);
  const sha = git(w.origin(".github"), ["rev-parse", "v0.1.39"]).trim();
  const pin = await run(w, ["xrepo", "pin", ".github", "v0.1.39"]);
  assert.equal(pin.status, 0, pin.err);
  assert.deepEqual(pin.out[0].dependents.map((d) => [d.repo, d.pinned]), [["tutor", [".github/actions/own/action.yml", ".github/workflows/ci.yml"]]]);
  const tutor = path.join(dir, "tutor");
  assert.equal(read(path.join(tutor, ".github/workflows/ci.yml")), ci(`${sha} # v0.1.39`, `${sha} # v0.1.39`));
  assert.match(git(tutor, ["log", "-1", "--format=%s"]).trim(), /^Pin \.github v0\.1\.39$/);
  assert.equal(git(tutor, ["status", "--porcelain"]).trim(), "");
  // Pinned already, it writes nothing.
  assert.deepEqual((await run(w, ["xrepo", "pin", ".github", "v0.1.39"])).out[0].dependents, []);
});

// The checks that post late, passed: with them a pull request's rollup is whole.
const LATE = ["codecov/patch", "SonarCloud Code Analysis"].map((name) => ({ __typename: "CheckRun", name, status: "COMPLETED", conclusion: "SUCCESS" }));
const reruns = (g) => g.calls.filter((c) => c[0] === "run" && c[1] === "rerun").map((c) => c.join(" "));

test("a job no runner took is rerun up to three times, a pause before each; beyond them a stop, and a ship run again counts anew", async (t) => {
  let short = true;
  const { w, g, dir } = await changed(t, {
    rerun: (run, name) => (!short ? {} : name === "Binaries" ? { conclusion: "failure" } : { noRunner: true }),
    on: { spec: (p) => (p.checks = [...g.checksOf(50), ...LATE]) },
  });
  g.action(50, { "Binaries / darwin_arm64": { noRunner: true }, Binaries: { conclusion: "failure" } });
  w.deps.rerunPauseMs = 40;
  const started = Date.now();
  let ship = await run(w, ["xrepo", "ship"]);
  assert.ok(Date.now() - started >= 120);
  assert.equal(ship.status, 1);
  assert.match(stopOf(ship).stopped, /^spec #101: no runner took Binaries \/ darwin_arm64, Binaries, though ship reran it 3 times .*: GitHub is short of runners — a question to the author/);
  assert.deepEqual(reruns(g), Array(3).fill("run rerun 50 -R altnovatrail/spec --failed"));
  const node = JSON.parse(read(path.join(dir, ".stand", "ship.json"))).nodes.spec;
  assert.equal(node.phase, "checks");
  assert.deepEqual(node.reruns.map((r) => [r.check, r.reason, r.attempt, r.runAttempt, r.result]), [1, 2, 3].map((n) => ["Binaries / darwin_arm64, Binaries", "runner", n, n, "failed"]));
  assert.ok(ship.out.some((e) => e.repo === "spec" && e.rerun?.attempt === 3));

  // The runners back, the ship run again reruns the run anew and goes on; what passed on its
  // rerun is a flake.
  short = false;
  ship = await run(w, ["xrepo", "ship"]);
  const result = ship.out.at(-1);
  assert.equal(result.shipped, true, JSON.stringify(result));
  assert.equal(reruns(g).length, 4);
  assert.deepEqual(result.flakes, [{ repo: "spec", check: "Binaries / darwin_arm64, Binaries", reason: "runner", attempt: 1 }]);
});

test("any other failure is rerun once and, passing, named a flake; a job a person cancelled is such a failure; a check left pending after its run ended is rerun by its job; a check of the attempt before waits", async (t) => {
  let old = null;
  const { w, g } = await changed(t, {
    on: {
      spec: (p) => (p.checks = [...(p.views === 2 ? old : g.checksOf(60)), ...g.checksOf(61), ...LATE]),
      app: (p) => (p.checks = [...g.checksOf(70), ...LATE]),
    },
  });
  g.action(60, { "CI / test": { conclusion: "failure" } });
  g.action(61, { Lint: { cancelled: true } });
  g.action(70, { "DCO / sign-off": { status: "in_progress" } });
  old = g.checksOf(60);
  const stuck = g.actions.get("70").jobs[0].id;
  w.deps.stuckMs = 0;
  const ship = await run(w, ["xrepo", "ship"]);
  const result = ship.out.at(-1);
  assert.equal(result.shipped, true, JSON.stringify(result));
  // The old attempt shown once more after the rerun is no failure again: each run rerun once.
  assert.deepEqual(reruns(g), ["run rerun 60 -R altnovatrail/spec --failed", "run rerun 61 -R altnovatrail/spec --failed", `run rerun 70 -R altnovatrail/app --job ${stuck}`]);
  assert.deepEqual(result.flakes, [
    { repo: "spec", check: "CI / test", reason: "failure", attempt: 1 },
    { repo: "spec", check: "Lint", reason: "failure", attempt: 1 },
    { repo: "app", check: "DCO / sign-off", reason: "stuck", attempt: 1 },
  ]);
});

test("a check pending while its run goes on is no stuck one; one stuck again after the rerun of its job stops the ship", async (t) => {
  const { w, g } = await changed(t, {
    rerun: () => ({ status: "in_progress" }),
    on: { spec: (p) => (p.checks = [...g.checksOf(80), ...LATE]) },
  });
  g.action(80, { "CI / test": { status: "in_progress" } }, "in_progress");
  w.deps.stuckMs = 0;
  w.deps.checksMs = -1;
  let ship = await run(w, ["xrepo", "ship"]);
  assert.match(stopOf(ship).stopped, /^spec #101: its checks did not end in/);
  assert.deepEqual(reruns(g), []);
  g.actions.get("80").status = "completed";
  w.deps.checksMs = 60_000;
  ship = await run(w, ["xrepo", "ship"]);
  assert.match(stopOf(ship).stopped, /^spec #101: CI \/ test stayed pending after its run ended, again after a rerun of its job: a question to the author/);
  assert.equal(reruns(g).length, 1);
  assert.deepEqual(ship.out.at(-1).nodes.spec.reruns.map((r) => [r.reason, r.result]), [["stuck", "failed"]]);
});

test("a run counts its reruns whatever their reason: a failure of the code beside a job no runner took is rerun once in all; a check of no job waits for the rerun", async (t) => {
  const codecov = { __typename: "StatusContext", context: "codecov/patch", state: "FAILURE", targetUrl: "https://example.com/c" };
  const { w, g } = await changed(t, {
    rerun: (run, name) => (name === "lint" ? { conclusion: "failure" } : {}),
    on: { spec: (p) => (p.checks = [...g.checksOf(90), codecov, LATE[1]]) },
  });
  g.action(90, { "Binaries / darwin_arm64": { noRunner: true }, lint: { conclusion: "failure" } });
  w.deps.rerunPauseMs = 1;
  const ship = await run(w, ["xrepo", "ship"]);
  assert.match(stopOf(ship).stopped, /^spec #101: lint failed again after a rerun/);
  assert.deepEqual(reruns(g), ["run rerun 90 -R altnovatrail/spec --failed"]);
});

test("a run rerun by someone else during the pause is left to that rerun; a rerun GitHub refuses stops the ship", async (t) => {
  const { w, g } = await changed(t, { on: { spec: (p) => (p.checks = [...g.checksOf(95), ...LATE]) } });
  g.action(95, { "Binaries / darwin_arm64": { noRunner: true } });
  w.deps.rerunPauseMs = 1;
  let reads = 0;
  w.deps.gh = (args) => {
    if (args[0] === "api" && args.at(-1) === "repos/altnovatrail/spec/actions/runs/95" && ++reads === 2) {
      const a = g.actions.get("95");
      a.attempt += 1;
      a.jobs = a.jobs.map((j) => ({ ...j, id: j.id + 1, conclusion: "success", steps: [{ name: "Run" }] }));
    }
    return g.gh(args);
  };
  let ship = await run(w, ["xrepo", "ship"]);
  assert.equal(ship.out.at(-1).shipped, true, JSON.stringify(ship.out.at(-1)));
  assert.deepEqual(reruns(g), []);
  assert.deepEqual(ship.out.at(-1).flakes, []);

  const again = await changed(t, { on: { spec: (p) => (p.checks = [...again.g.checksOf(96), ...LATE]) } });
  again.g.action(96, { "CI / test": { conclusion: "failure" } });
  again.w.deps.gh = (args) => {
    if (args[0] === "run" && args[1] === "rerun") throw new Error("gh: run 96 cannot be rerun; its workflow file may be broken");
    return again.g.gh(args);
  };
  ship = await run(again.w, ["xrepo", "ship"]);
  assert.match(stopOf(ship).stopped, /^spec: GitHub refused the rerun of run 96 \(CI \/ test\): gh: run 96 cannot be rerun; its workflow file may be broken — read it, then ship again/);
});

test("a red run of main is rerun, and the release is the Release after CI's rerun, not the one skipped before it", async (t) => {
  const { w, g } = await changed(t);
  let early = false;
  w.deps.gh = (args) => {
    if (args[0] === "api" && args.at(-1) === "repos/altnovatrail/spec/releases/latest" && g.runs.get(prOf(g, "spec").merge)?.later) early = true;
    const out = g.gh(args);
    if (args[0] === "pr" && args[1] === "merge" && args.includes("altnovatrail/spec")) {
      const [ci, release] = g.runs.get(prOf(g, "spec").merge);
      ci.conclusion = "failure";
      release.conclusion = "skipped";
    }
    return out;
  };
  const ship = await run(w, ["xrepo", "ship"]);
  const result = ship.out.at(-1);
  assert.equal(result.shipped, true, JSON.stringify(result));
  assert.equal(early, false);
  assert.equal(result.nodes.spec.tag, "v0.20.1");
  assert.deepEqual(reruns(g), [`run rerun ${g.runs.get(prOf(g, "spec").merge).find((r) => r.workflowName === "CI").databaseId} -R altnovatrail/spec --failed`]);
  assert.deepEqual(result.flakes, [{ repo: "spec", check: "CI", reason: "failure", attempt: 1 }]);
});

test("a Release skipped on a green CI of main released nothing: ship goes on at once, and no dependent is pinned", async (t) => {
  const { w, g, dir } = await changed(t);
  let lists = 0;
  w.deps.gh = (args) => {
    const merge = prOf(g, "spec")?.merge;
    // Had ship waited for another Release, it would list the runs for ever: one comes after 20.
    if (args[0] === "run" && args[1] === "list" && merge && args.includes(merge) && ++lists > 20) g.runs.get(merge).find((r) => r.workflowName === "Release").conclusion = "success";
    const out = g.gh(args);
    if (args[0] === "pr" && args[1] === "merge" && args.includes("altnovatrail/spec")) g.runs.get(prOf(g, "spec").merge).find((r) => r.workflowName === "Release").conclusion = "skipped";
    return out;
  };
  const ship = await run(w, ["xrepo", "ship"]);
  const result = ship.out.at(-1);
  assert.equal(result.shipped, true, ship.err + JSON.stringify(result));
  assert.equal(result.nodes.spec.tag, null);
  assert.equal(lists, 1);
  assert.ok(!g.fetched.some((u) => u.includes("/spec/0.20.1")));
  assert.match(read(path.join(dir, "module-kit", "go.mod")), /altnovatrail\/spec v0\.19\.4/);
});

test("a rerun that passes in the reading where a check of no rerun stops the ship is named a flake", async (t) => {
  const codecov = { __typename: "StatusContext", context: "codecov/patch", state: "FAILURE", targetUrl: "https://example.com/c" };
  const { w, g, dir } = await changed(t, { on: { spec: (p) => (p.checks = [...g.checksOf(60), codecov, LATE[1]]) } });
  g.action(60, { "CI / test": { conclusion: "failure" } });
  const ship = await run(w, ["xrepo", "ship"]);
  assert.match(stopOf(ship).stopped, /^spec #101: codecov\/patch failed; what failed is/);
  assert.deepEqual(reruns(g), ["run rerun 60 -R altnovatrail/spec --failed"]);
  assert.deepEqual(ship.out.at(-1).flakes, [{ repo: "spec", check: "CI / test", reason: "failure", attempt: 1 }]);
  assert.equal(JSON.parse(read(path.join(dir, ".stand", "ship.json"))).nodes.spec.reruns[0].result, "passed");
});

test("a check's link to a run of another repository is no job of the pull request's: not rerun, and no log read of it", async (t) => {
  const { w, g } = await changed(t, {
    on: { spec: (p) => (p.checks = [{ ...g.checksOf(61)[0], detailsUrl: g.checksOf(61)[0].detailsUrl.replace("/altnovatrail/x/", "/altnovatrail/app/") }, ...LATE]) },
  });
  g.action(61, { "CI / test": { conclusion: "failure" } });
  const ship = await run(w, ["xrepo", "ship"]);
  const stop = stopOf(ship);
  assert.match(stop.stopped, /^spec #101: CI \/ test failed; what failed is/);
  assert.equal(stop.failures[0].log, null);
  assert.deepEqual(reruns(g), []);
  assert.ok(!g.calls.some((c) => c[0] === "run" && c[1] === "view"));
});

test("a clone's pins against their schema stop that node alone, before anything of it runs; those that wait for it are held, and the rest ship", async (t) => {
  const { w, g, dir } = await changed(t, { repos: ["module-kit", "app", "tutor"] });
  write(path.join(dir, "tutor"), { "tutor.go": "package tutor\n" });
  commit(path.join(dir, "tutor"), "tutor: the epic's change");
  write(dir, { "pr-tutor.md": PR("tutor") });
  assert.equal((await run(w, ["xrepo", "gate", "tutor"])).status, 0);
  write(path.join(dir, "module-kit"), { ".github/pins.json": "{" });
  const ship = await run(w, ["xrepo", "ship"]);
  assert.equal(ship.status, 1);
  const stop = stopOf(ship);
  assert.equal(stop.repo, "module-kit");
  assert.match(stop.stopped, /^module-kit: \.github\/pins\.json is not JSON: fix it, commit, then ship again$/);
  assert.equal(stop.stack, undefined);
  assert.deepEqual(ship.out.at(-1).waiting, { tutor: ["module-kit"] });
  assert.deepEqual(Object.entries(ship.out.at(-1).nodes).map(([r, n]) => [r, n.phase]), [["spec", "done"], ["app", "done"], ["module-kit", "gated"], ["tutor", "gated"]]);
  assert.equal(prOf(g, "module-kit"), undefined);
  assert.ok(!ship.out.some((e) => e.repo === "module-kit" && ("push" in e || "gate" in e || "pin" in e)));
});

test("a node that waits goes as a draft first, not infra nor the first nodes; SonarCloud's word on it is recorded, no stop; at its turn it is marked ready before its checks, and DRAFT or UNKNOWN right after is waited for", async (t) => {
  const states = [];
  const { w, g, dir } = await changed(t, {
    releases: { spec: "v0.20.1", app: "v0.1.44" },
    repos: ["module-kit", "app", "infra"],
    assets: { app: APP_RELEASE },
    on: {
      // GitHub names the draft's state a little while after `gh pr ready`.
      app: (p) => {
        if (p.isDraft) return;
        const n = states.length;
        if (n < 2) p.mergeState = ["DRAFT", "UNKNOWN"][n];
        else if (["DRAFT", "UNKNOWN"].includes(p.mergeState)) p.mergeState = "CLEAN";
        states.push(p.mergeState);
      },
    },
  });
  // SonarCloud finds an issue on app's draft, fixed by its turn.
  g.sonar.of = (p) => (p.repo === "app" && p.isDraft ? { total: 1, issues: [{ rule: "javascript:S1", component: "app:a.ts", line: 3, message: "a smell" }], gate: "ERROR" } : null);
  const ship = await run(w, ["xrepo", "ship"]);
  const result = ship.out.at(-1);
  assert.equal(result.shipped, true, ship.err + JSON.stringify(result));
  assert.deepEqual(drafted(g), ["app", "module-kit"]);
  assert.deepEqual(g.prs.map((p) => [p.repo, p.isDraft]), [["app", false], ["module-kit", false], ["spec", false], ["infra", false]]);
  const at = (line) => g.calls.findIndex((c) => c.join(" ").startsWith(line));
  assert.ok(at("pr create -R altnovatrail/app") < at("pr create -R altnovatrail/spec"));
  for (const repo of ["app", "module-kit"]) {
    assert.ok(at(`pr ready 101 -R altnovatrail/${repo}`) > 0, repo);
    assert.ok(at(`pr ready 101 -R altnovatrail/${repo}`) < at(`pr view 101 -R altnovatrail/${repo} --json state,mergeStateStatus`), repo);
  }
  assert.ok(!g.calls.some((c) => c.join(" ").startsWith("pr ready") && !["altnovatrail/app", "altnovatrail/module-kit"].includes(c[c.indexOf("-R") + 1])));
  assert.deepEqual(states.slice(0, 3), ["DRAFT", "UNKNOWN", "CLEAN"]);
  // SonarCloud's word on app's draft, at the head pushed, once, said and kept.
  const early = ship.out.filter((e) => e.repo === "app" && e.early).map((e) => e.early);
  assert.equal(early.length, 1);
  assert.deepEqual([early[0].total, early[0].gate, early[0].issues], [1, "ERROR", ["javascript:S1 app:a.ts:3 a smell"]]);
  assert.match(early[0].head, /^[0-9a-f]{40}$/);
  assert.ok(ship.out.some((e) => e.repo === "app" && e.ready === 101));
  const record = JSON.parse(read(path.join(dir, ".stand", "ship-1.json")));
  assert.deepEqual(record.nodes.app.early, early[0]);
  assert.deepEqual([record.nodes.app.draft, record.nodes.spec.early, record.nodes.infra.early], [false, null, null]);
});

test("a draft GitHub refuses stops its node alone; one still a draft when its checks' time is out stops so; a repository with no SonarCloud is not asked of its draft", async (t) => {
  const { w, g, dir } = await changed(t, { repos: ["module-kit", "app", "tutor"], on: { app: (p) => (p.mergeState = p.isDraft ? p.mergeState : "DRAFT") } });
  write(path.join(dir, "tutor"), { "tutor.go": "package tutor\n" });
  commit(path.join(dir, "tutor"), "tutor: the epic's change");
  write(dir, { "pr-tutor.md": PR("tutor") });
  assert.equal((await run(w, ["xrepo", "gate", "tutor"])).status, 0);
  g.merged["module-kit"] = ["CI / test"];
  w.deps.checksMs = -1;
  w.deps.gh = (args) => {
    if (args[0] === "pr" && args[1] === "create" && args.includes("altnovatrail/tutor")) throw new Error("gh: tutor's draft refused");
    return g.gh(args);
  };
  const ship = await run(w, ["xrepo", "ship"]);
  const { stops, waiting, nodes } = ship.out.at(-1);
  assert.deepEqual(stops.map((s) => [s.repo, s.stopped]), [
    ["tutor", "gh: tutor's draft refused"],
    ["app", `app #101: still a draft ${-1 / 60_000} minutes after ship marked it ready: a question to the author`],
  ]);
  assert.deepEqual(waiting, {});
  assert.deepEqual(Object.entries(nodes).map(([r, n]) => [r, n.phase]), [["spec", "done"], ["app", "checks"], ["module-kit", "done"], ["tutor", "gated"]]);
  assert.ok(!ship.out.some((e) => e.repo === "module-kit" && e.early));
  assert.ok(!g.fetched.some((u) => u.includes("altnovatrail_module-kit")));
  assert.ok(ship.out.some((e) => e.repo === "app" && e.early));
});

test("SonarCloud's word on a draft is kept across a ship run again and not asked again at the same head; an API that does not answer is no stop, and asked again", async (t) => {
  let fail = true;
  const DCO = { __typename: "StatusContext", context: "DCO", state: "FAILURE", targetUrl: "https://example.com/dco" };
  const { w, g, dir } = await changed(t, { on: { spec: (p) => (p.checks = fail ? [DCO] : undefined) } });
  g.sonar.down = true;
  let ship = await run(w, ["xrepo", "ship"]);
  assert.match(stopOf(ship).stopped, /^spec #101: DCO failed/);
  assert.equal(JSON.parse(read(path.join(dir, ".stand", "ship.json"))).nodes.app.early, null);
  g.sonar.down = false;
  ship = await run(w, ["xrepo", "ship"]);
  assert.match(stopOf(ship).stopped, /^spec #101: DCO failed/);
  const first = ship.out.filter((e) => e.early).map((e) => e.repo).sort();
  assert.deepEqual(first, ["app", "module-kit"]);
  const kept = JSON.parse(read(path.join(dir, ".stand", "ship.json"))).nodes.app.early;
  assert.equal(kept.head, git(w.origin("app"), ["rev-parse", "e1"]).trim());
  fail = false;
  ship = await run(w, ["xrepo", "ship"]);
  assert.equal(ship.out.at(-1).shipped, true, ship.err + JSON.stringify(ship.out.at(-1)));
  assert.deepEqual(ship.out.filter((e) => e.early), []);
  assert.deepEqual(JSON.parse(read(path.join(dir, ".stand", "ship-1.json"))).nodes.app.early, kept);
});

// The files of app's release v0.1.44 as its release carries them: the archive and its signed sums.

test("ship's last node is infra, once api or app released: its pins raise the deployment by the release's verified files, and its pull request goes with a text of its own", async (t) => {
  const { w, g, dir } = await changed(t, { releases: { spec: "v0.20.1", app: "v0.1.44" }, repos: ["module-kit", "app", "infra"], assets: { app: APP_RELEASE } });
  const ship = await run(w, ["xrepo", "ship"]);
  assert.equal(ship.out.at(-1).shipped, true, ship.err + JSON.stringify(ship.out.at(-1)));
  assert.deepEqual(g.prs.map((p) => p.repo), ["app", "module-kit", "spec", "infra"]);
  assert.equal(ship.out.at(-1).nodes.infra.tag, null);
  const infra = path.join(dir, "infra");
  const folder = path.join(dir, ".stand", "release-infra-app");
  assert.ok(w.calls("just").some((c) => c.recipe === "release-verify" && c.cwd === infra && c.args.join(" ") === `app v0.1.44 ${folder}/SHA256SUMS`));
  assert.deepEqual(w.calls("just").filter((c) => c.recipe === "pin-app").map((c) => c.args), [["v0.1.44", folder]]);
  assert.deepEqual(fs.readdirSync(folder).sort(), ["SHA256SUMS", "SHA256SUMS.sigstore.json", "app_v0.1.44.tar.gz"]);
  assert.equal(git(infra, ["show", "HEAD:deploy/production.json"]), '{"app":{"release":"v0.1.44"}}\n');
  assert.match(git(infra, ["log", "--format=%s"]), /^Pin app v0\.1\.44$/m);
  // infra's text, which the session did not write: the releases its pins raised.
  assert.equal(g.prs.at(-1).title, "Deploy app v0.1.44");
  assert.match(g.prs.at(-1).body, /^deploy\/production\.json raised to app v0\.1\.44 by xrepo ship/);
});

test("a red Deploy of infra's main is no failure ship reruns: it stops, a question to the author", async (t) => {
  const { w, g } = await changed(t, { releases: { spec: "v0.20.1", app: "v0.1.44" }, repos: ["module-kit", "app", "infra"], assets: { app: APP_RELEASE } });
  w.deps.gh = (args) => {
    const out = g.gh(args);
    const pr = g.prs.find((p) => p.repo === "infra");
    if (args[0] === "pr" && args[1] === "merge" && pr && args[2] === String(pr.number)) g.runs.get(pr.merge).push({ databaseId: 9999, workflowName: "Deploy", status: "completed", conclusion: "failure", attempt: 1 });
    return out;
  };
  const ship = await run(w, ["xrepo", "ship"]);
  assert.equal(ship.status, 1);
  assert.match(stopOf(ship).stopped, /^infra: Deploy of main on [0-9a-f]+ failed — a question to the author: ship reruns no deployment/);
  assert.deepEqual(reruns(g), []);
});

test("infra's pins that raise no list, or fail, stop the ship before its pull request; a release of app with no signed sums stops the pin and names them", async (t) => {
  const { w, g, dir } = await changed(t, { releases: { spec: "v0.20.1", app: "v0.1.44" }, repos: ["module-kit", "app", "infra"], assets: { app: { "app_v0.1.44.tar.gz": "the build\n", "app_v0.1.44.tar.gz.sigstore.json": "{}\n" } } });
  const infra = path.join(dir, "infra");
  // app's release before its release-files wrote SHA256SUMS: the pin stops, and says what it lacks.
  let ship = await run(w, ["xrepo", "ship"]);
  assert.equal(ship.status, 1);
  assert.match(stopOf(ship).stopped, /infra: app v0\.1\.44 has no SHA256SUMS and no SHA256SUMS\.sigstore\.json, by which its \.github\/pins\.json takes the files of a release: its pins take no such release, and ship stops on it each time — a question to the author/);
  assert.equal(git(infra, ["status", "--porcelain"]).trim(), "");
  assert.deepEqual(g.prs.map((p) => p.repo), ["app", "module-kit", "spec"]);
  Object.assign(g.assets.app, APP_RELEASE);
  // A recipe that writes no list: the check after the pins stops the ship.
  w.deps.env = { ...w.deps.env, XREPO_TEST_GATE: JSON.stringify({ "infra:pin-app": "stale" }) };
  ship = await run(w, ["xrepo", "ship"]);
  assert.match(stopOf(ship).stopped, /^infra: its deploy\/production\.json names not app v0\.1\.44 after its pins: its \.github\/pins\.json and the recipes it names raise the list/);
  // The node remembers the pin it made; the session fixes the list by hand, commits, and ships again.
  write(infra, { "deploy/production.json": '{"app":{"release":"v0.1.44"}}\n' });
  commit(infra, "infra: deploy app v0.1.44");
  w.deps.env = { ...w.deps.env, XREPO_TEST_GATE: "{}" };
  ship = await run(w, ["xrepo", "ship"]);
  assert.equal(ship.out.at(-1).shipped, true, ship.err + JSON.stringify(ship.out.at(-1)));
  assert.deepEqual(g.prs.map((p) => p.repo), ["app", "module-kit", "spec", "infra"]);
});

test("pin moves the dependents to a release, by default the latest; wait-release waits for its files and gives up at its time", async (t) => {
  const w = await world(t);
  const g = github(w);
  Object.assign(w.deps, { identity: ID, gh: g.gh, fetch: g.fetch, pollMs: 1 });
  await run(w, ["xrepo", "up", "e1", "tutor", "module-kit"]);
  git(w.origin("module-kit"), ["tag", "v0.3.18"]);
  g.tags.set("module-kit", ["v0.3.18"]);
  const pin = await run(w, ["xrepo", "pin", "module-kit"]);
  assert.equal(pin.status, 0, pin.err);
  assert.equal(pin.out[0].tag, "v0.3.18");
  assert.deepEqual(pin.out[0].dependents.map((d) => [d.repo, d.pinned]), [["tutor", ["go.mod"]]]);
  const tutor = path.join(w.epics, "e1", "tutor");
  assert.match(read(path.join(tutor, "go.mod")), /module-kit v0\.3\.18/);
  assert.doesNotMatch(read(path.join(tutor, "go.work")), /module-kit/);
  // A submodule spec the gate moved to the clone of spec stays out of a pin of another repository.
  git(tutor, ["-c", "protocol.file.allow=always", "submodule", "add", "--quiet", w.origin("spec"), "spec"]);
  commit(tutor, "tutor: spec as a submodule");
  const link = git(tutor, ["ls-tree", "HEAD", "spec"]).split(/\s+/)[2];
  write(path.join(tutor, "spec"), { "moved.txt": "x\n" });
  commit(path.join(tutor, "spec"), "spec: where the gate put it");
  write(tutor, { "go.mod": read(path.join(tutor, "go.mod")).replace("module-kit v0.3.18", "module-kit v0.3.17") });
  git(tutor, [...ID, "commit", "--quiet", "-m", "tutor: back to v0.3.17", "--", "go.mod"]);
  await run(w, ["xrepo", "pin", "module-kit", "v0.3.18"]);
  assert.deepEqual(git(tutor, ["show", "--name-only", "--format=", "HEAD"]).split("\n").filter(Boolean), ["go.mod"]);
  assert.equal(git(tutor, ["ls-tree", "HEAD", "spec"]).split(/\s+/)[2], link);
  // A dependent with changes not committed is refused.
  write(tutor, { "x.go": "package tutor\n" });
  assert.match((await run(w, ["xrepo", "pin", "module-kit", "v0.3.18"])).err, /tutor has changes not committed/);
  assert.match((await run(w, ["xrepo", "pin", "module-kit", "latest"])).err, /not a release's tag: latest/);

  assert.match((await run(w, ["xrepo", "pin", "kit", "v0.3.18"])).err, /not a repository of NovaTrail: kit/);
  assert.match((await run(w, ["xrepo", "wait-release", "kit", "v0.3.18"])).err, /not a repository of NovaTrail: kit/);
  // A tag in another form than its one is refused, not rewritten.
  assert.match((await run(w, ["xrepo", "wait-release", "module-kit", "v0.3.018"])).err, /not a release's tag: v0\.3\.018/);
  const waited = await run(w, ["xrepo", "wait-release", "module-kit", "v0.3.18"]);
  assert.deepEqual(waited.out[0], { repo: "module-kit", tag: "v0.3.18", release: true, npm: {}, go: { "github.com/altnovatrail/module-kit": true } });
  w.deps.releaseMs = -1;
  const late = await run(w, ["xrepo", "wait-release", "canvas", "v0.3.40"]);
  assert.equal(late.status, 1);
  assert.match(late.err, /canvas v0\.3\.40: not all its files came in/);
});

test("a release of app with no clone of infra stops the ship until infra is cloned and ships", async (t) => {
  const { w, g, dir } = await changed(t, { releases: { spec: "v0.20.1", app: "v0.1.44" }, repos: ["module-kit", "app"], assets: { app: APP_RELEASE } });
  let ship = await run(w, ["xrepo", "ship"]);
  assert.match(stopOf(ship).stopped, /^infra: app v0\.1\.44 reach the deployment, and the epic has no clone of infra: xrepo up e1 infra/);
  assert.equal(ship.status, 1);
  assert.equal((await run(w, ["xrepo", "up", "e1", "infra"])).status, 0);
  // A text the session wrote goes before infra's own.
  write(dir, { "pr-infra.md": PR("infra") });
  ship = await run(w, ["xrepo", "ship"]);
  assert.equal(g.prs.at(-1).title, "infra: the epic's change");
  assert.equal(ship.out.at(-1).shipped, true, ship.err + JSON.stringify(ship.out.at(-1)));
  assert.deepEqual(g.prs.map((p) => p.repo), ["app", "module-kit", "spec", "infra"]);
});

test("infra the epic changed itself is pinned to the releases too", async (t) => {
  const w = await world(t);
  const g = github(w, { releases: { app: "v0.1.44" }, assets: { app: APP_RELEASE } });
  Object.assign(w.deps, { identity: ID, gh: g.gh, fetch: g.fetch, pollMs: 1 });
  await run(w, ["xrepo", "up", "e1", "app", "infra"]);
  const dir = path.join(w.epics, "e1");
  write(path.join(dir, "app"), { "src/a.ts": "export const a = 1;\n" });
  commit(path.join(dir, "app"), "app: the epic's change");
  write(path.join(dir, "infra"), { "notes.txt": "the epic\n" });
  commit(path.join(dir, "infra"), "infra: the epic's change");
  for (const repo of ["app", "infra"]) write(dir, { [`pr-${repo}.md`]: PR(repo) });
  assert.equal((await run(w, ["xrepo", "gate"])).status, 0);
  const ship = await run(w, ["xrepo", "ship"]);
  assert.equal(ship.out.at(-1).shipped, true, ship.err + JSON.stringify(ship.out.at(-1)));
  assert.deepEqual(g.prs.map((p) => p.repo), ["app", "infra"]);
  // Pinned after its own change, by its own text.
  const infra = path.join(dir, "infra");
  assert.equal(git(infra, ["show", "HEAD:deploy/production.json"]), '{"app":{"release":"v0.1.44"}}\n');
  assert.equal(g.prs.at(-1).title, "infra: the epic's change");
});

test("ship.json is read back held to its form: names of clones, phases, numbers, a commit and tags", () => {
  const clones = ["app", "spec"];
  const reruns = [{ check: "CI / test", reason: "runner", attempt: 2, run: 99, runAttempt: "1", result: "passed" }, { reason: "runner", run: "99; x", result: "passed" }, { reason: "other", run: "1", result: "passed" }, { reason: "stuck", run: "1", result: "maybe" }, null];
  const node = { phase: "checks", pinned: ["spec", "../x"], pr: 211, merge: "a".repeat(40), tag: "v0.19.4", reruns, closed: "yes", reopened: "HEAD" };
  assert.deepEqual(shipStateOf({ epic: "other", order: ["spec", "app"], nodes: { spec: node, app: { phase: "rm -rf", pr: "12; x", merge: "HEAD", tag: "v1.2", closed: true, reopened: "c".repeat(40) } }, file: "/elsewhere" }, "e18", clones), {
    epic: "e18",
    order: ["spec", "app"],
    nodes: {
      spec: { phase: "checks", pinned: ["spec"], pr: 211, merge: "a".repeat(40), tag: "v0.19.4", reruns: [{ check: "CI / test", reason: "runner", attempt: 2, run: "99", runAttempt: null, result: "passed" }], draft: false, closed: false, reopened: null, early: null },
      app: { phase: "gated", pinned: [], pr: null, merge: null, tag: null, reruns: [], draft: false, closed: true, reopened: "c".repeat(40), early: null },
    },
    spec: "first",
    booked: false,
  });
  // A draft and SonarCloud's word on it: the head a commit's, the total a count, the gate one of
  // SonarCloud's, the issues strings, cut to their number and length.
  const head = "b".repeat(40);
  const issues = [...Array(60).keys()].map((n) => (n === 0 ? "x".repeat(600) : `rule ${n}`));
  const early = (raw) => shipStateOf({ order: ["app"], nodes: { app: { phase: "gated", pr: 5, draft: true, early: raw } } }, "e18", clones).nodes.app;
  const kept = early({ head, total: 2, gate: "ERROR", issues: [...issues, 7, null] });
  assert.deepEqual([kept.draft, kept.pr, kept.early.head, kept.early.total, kept.early.gate, kept.early.issues.length, kept.early.issues[0].length, kept.early.issues[1]], [true, 5, head, 2, "ERROR", 50, 500, "rule 1"]);
  assert.deepEqual(early({ head, total: 0, gate: "rm -rf", issues: "x" }).early, { head, total: 0, gate: null, issues: [] });
  for (const raw of [{ head: "HEAD", total: 0 }, { head, total: -1 }, { head, total: 1.5 }, { head }, "x", null]) assert.equal(early(raw).early, null, JSON.stringify(raw));
  assert.equal(shipStateOf({ order: ["app"], nodes: { app: { draft: "yes" } } }, "e18", clones).nodes.app.draft, false);
  // A ship with spec last, held at its stop for the bookkeeping, keeps both.
  assert.deepEqual(Object.values(shipStateOf({ order: ["app", "spec"], spec: "last", booked: true }, "e18", clones)).slice(3), ["last", true]);
  assert.deepEqual(Object.values(shipStateOf({ order: ["app", "spec"], spec: "never", booked: "yes" }, "e18", clones)).slice(3), ["first", false]);
  assert.equal(shipStateOf(null, "e18", clones), null);
  assert.equal(shipStateOf({ order: [] }, "e18", clones), null);
  assert.equal(shipStateOf({ order: ["spec", "../api"] }, "e18", clones), null);
});

test("unwireNpm takes out the packages named that the wiring laid, and the stamp of the install with them", (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "unwire-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const modules = path.join(dir, "app", "node_modules");
  for (const name of ["@altnovatrail/spec", "@altnovatrail/canvas", "@altnovatrail/skill-map"]) fs.mkdirSync(path.join(modules, name), { recursive: true });
  for (const name of ["@altnovatrail/spec", "@altnovatrail/canvas"]) fs.writeFileSync(path.join(modules, name, ".xrepo"), "abc\n");
  fs.writeFileSync(path.join(modules, ".installed-from"), "x\n");
  assert.equal(unwireNpm(dir, "app", ["@altnovatrail/canvas"]), true);
  assert.deepEqual(fs.readdirSync(path.join(modules, "@altnovatrail")).sort(), ["skill-map", "spec"]);
  assert.ok(!fs.existsSync(path.join(modules, ".installed-from")));
  // A package npm installed, with no mark, stays.
  assert.equal(unwireNpm(dir, "app"), true);
  assert.deepEqual(fs.readdirSync(path.join(modules, "@altnovatrail")), ["skill-map"]);
  assert.equal(unwireNpm(dir, "app"), false);
});
