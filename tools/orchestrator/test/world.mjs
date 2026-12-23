// A made-up world for xrepo, on the host of fakes.mjs: "GitHub" as folders of git repositories,
// .epics as a folder of its own, the containers of the repositories a task across repositories
// touches, and stand-ins for just, go, Vitest and tsc. Its just serves app and api as made-up HTTP
// servers on the ports the test gives, app proxying an RPC to api as app's Vite does; spec's
// origin packs its npm packages with a stand-in of its packer. None is a real repository, server
// or package.

import fs from "node:fs";
import net from "node:net";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { git } from "../../shared.mjs";
import { container, host, HOST } from "./fakes.mjs";

// The stand-in of just: writes down each recipe it ran and where, and runs it. A recipe of a gate
// passes, or does what XREPO_TEST_GATE says of "<repo>:<recipe>": "fail"; "pin", ci-lint's check of
// the pin of spec, which fails with or without a go.work; "guard", a guard of ci-test, unless
// GOFLAGS skips it; "licenses", go-licenses with no LICENSE in spec/contracts, and
// "licenses-other", with a license not allowed too; "release-licenses", ci-lint's step of that
// name on spec/contracts with no LICENSE, and "release-licenses-other", on a module go.work does
// not replace. ci-test, coverage and ci write a report of every file git tracks, each line
// hit, or missed where "<repo>:cover" is "miss". release-files writes dist/module-index.json, which
// names its arguments, the modules of modules/ and what `module-kit --version` of the PATH says,
// or fails when XREPO_TEST_MODULES_FAIL is set, or runs until SIGINT when XREPO_TEST_MODULES_SLOW is.
// The recipes of the made-up .github/pins.json, which take the release's tag and the folder of its
// files: widgets' pin-spec, its copies from spec's release at the tag spec/ is on, writes
// widget-protocol/VERSION, format/vectors.yaml and shell/messages.ts as spec/tree.txt there;
// modules' pin-widgets lays each file of widgets/withdrawn-bundles.json and modules/*/widgets/ it
// tracks from the folder, and the folder's SHA256SUMS in widgets/, or fails, writing nothing, when
// the folder lacks one. Either fails where XREPO_TEST_GATE says "fail" of it, and with "outside"
// writes a file of no path of the pins too. modules' pin-module-kit and pin-canvas lay the binary
// over the module-kit of the PATH and the generator in CANVAS_LIB, and write the tag into the
// Dockerfile; modules-check and eval-match with "tools" ask for the tools the Dockerfile pins, and
// print where they lie. app's pin-notice writes NOTICE anew, a line of each
// package of the lock file, nested too; infra's pin-api and pin-app raise the release in
// deploy/production.json, or fail where XREPO_TEST_GATE says "fail", or write nothing with "stale".
const JUST = `#!/usr/bin/env node
const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");
const { execFileSync } = require("node:child_process");
let argv = process.argv.slice(2);
if (argv[0] === "-f") argv = argv.slice(2);
const [recipe] = argv;
const repo = path.basename(process.cwd());
fs.appendFileSync(process.env.FAKE_DOCKER + "/just.jsonl", JSON.stringify({ cwd: process.cwd(), recipe, args: argv.slice(1), ai: process.env.API_DEV_APP_AI ?? null, modules: process.env.API_DEV_MODULES_DIR ?? null, goflags: process.env.GOFLAGS ?? null, allowed: process.env.ALLOWED_LICENSES ?? null }) + "\\n");
const gate = JSON.parse(process.env.XREPO_TEST_GATE || "{}");
const report = () => {
  const count = gate[repo + ":cover"] === "miss" ? 0 : 1;
  const files = execFileSync("git", ["ls-files"], { encoding: "utf8" }).split("\\n").filter(Boolean);
  const size = (f) => fs.readFileSync(f, "utf8").split("\\n").length;
  fs.mkdirSync("coverage", { recursive: true });
  const go = files.filter((f) => f.endsWith(".go")).map((f) => "github.com/altnovatrail/" + repo + "/" + f + ":1.1," + size(f) + ".10 1 " + count);
  if (go.length) fs.writeFileSync("coverage/go.out", "mode: set\\n" + go.join("\\n") + "\\n");
  const js = files.filter((f) => /\\.(ts|mjs)$/.test(f)).map((f) => "SF:" + f + "\\n" + Array.from({ length: size(f) }, (_, i) => "DA:" + (i + 1) + "," + count).join("\\n") + "\\nend_of_record");
  if (js.length) fs.writeFileSync("coverage/lcov.info", js.join("\\n") + "\\n");
};
const program = (file, body) => { fs.writeFileSync(file, "#!/usr/bin/env node\\n" + body); fs.chmodSync(file, 0o755); };
const serve = (port, handle) => { http.createServer(handle).listen(port, "127.0.0.1", () => console.log("listening on " + port)); process.on("SIGINT", () => process.exit(0)); };
if (recipe === "_install" || recipe === "_tasks-install") {
  fs.mkdirSync("node_modules/.bin", { recursive: true });
  program("node_modules/.bin/vitest", "console.log('vitest ' + JSON.stringify(process.argv.slice(2)));");
  program("node_modules/.bin/tsc", "console.log('tsc watching'); setInterval(() => {}, 1000); process.on('SIGINT', () => process.exit(0));");
  for (const name of ["spec", "contracts"]) fs.mkdirSync("node_modules/@altnovatrail/" + name, { recursive: true });
  const sum = (f) => require("node:crypto").createHash("sha256").update(fs.readFileSync(f)).digest("hex") + "  " + f;
  fs.writeFileSync("node_modules/.installed-from", ["package.json", "package-lock.json"].filter((f) => fs.existsSync(f)).map(sum).join("\\n") + "\\n");
} else if (recipe === "build") {
  fs.mkdirSync("lib", { recursive: true });
  if (fs.existsSync("tree.txt")) fs.copyFileSync("tree.txt", "lib/tree.txt");
} else if (recipe === "pin-spec" || recipe === "pin-widgets") {
  if (gate[repo + ":" + recipe] === "fail") { console.error(recipe + ": refused"); process.exit(1); }
  if (gate[repo + ":" + recipe] === "outside") fs.writeFileSync("stray.txt", "stray\\n");
  if (recipe === "pin-spec") {
    for (const file of ["widget-protocol/VERSION", "format/vectors.yaml", "shell/messages.ts"]) {
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.copyFileSync("spec/tree.txt", file);
    }
    if (gate[repo + ":" + recipe] === "remove") fs.rmSync("format", { recursive: true });
  } else {
    const [, tag, folder] = argv;
    const pinned = JSON.parse(fs.readFileSync("package.json", "utf8")).devDependencies["@altnovatrail/widgets"];
    if ("v" + pinned !== tag) { console.error("pin-widgets: package.json pins @altnovatrail/widgets " + pinned + ", not " + tag); process.exit(1); }
    const kept = execFileSync("git", ["ls-files", "--", "widgets/withdrawn-bundles.json", ":(glob)modules/*/widgets/*"], { encoding: "utf8" }).split("\\n").filter(Boolean);
    const missing = kept.map((f) => path.basename(f)).filter((n) => !fs.existsSync(path.join(folder, n)));
    if (missing.length) { console.error("pin-widgets: widgets " + tag + " holds no " + missing.join(", ") + ", which modules keeps"); process.exit(1); }
    for (const f of kept) fs.copyFileSync(path.join(folder, path.basename(f)), f);
    fs.copyFileSync(path.join(folder, "SHA256SUMS"), "widgets/SHA256SUMS");
  }
} else if (recipe === "pin-notice") {
  const lock = JSON.parse(fs.readFileSync("package-lock.json", "utf8"));
  const lines = Object.entries(lock.packages).filter(([where]) => where).map(([where, p]) => where.split("node_modules/").at(-1) + " " + p.version + " — Apache-2.0");
  fs.writeFileSync("NOTICE", [...new Set(lines)].sort().join("\\n") + "\\n");
} else if (recipe === "pin-api" || recipe === "pin-app") {
  const [, tag, folder] = argv;
  const how = gate[repo + ":" + recipe];
  if (how === "fail") { console.error(recipe + ": deploy-check refused the list"); process.exit(1); }
  const name = recipe === "pin-app" ? "app_" + tag + ".tar.gz" : "api_" + tag + "_linux_amd64";
  if (!fs.readFileSync(path.join(folder, "SHA256SUMS"), "utf8").includes("  " + name + "\\n")) { console.error(recipe + ": no " + name); process.exit(1); }
  if (how !== "stale") {
    const list = JSON.parse(fs.readFileSync("deploy/production.json", "utf8"));
    list[recipe.slice(4)] = { release: tag };
    fs.writeFileSync("deploy/production.json", JSON.stringify(list) + "\\n");
  }
} else if (recipe === "dev-app") {
  // A run on the models logs the cost of each call, as api does.
  if (process.env.API_DEV_APP_AI === "1") for (let i = 0; i < 2; i += 1) console.log(JSON.stringify({ msg: "ai call", cost_micro_usd: 1500, billed: true }));
  serve(Number(process.env.XREPO_TEST_API), (req, res) => { res.statusCode = req.url.startsWith("/novatrail.") ? 401 : 404; res.end(); });
} else if (recipe === "dev-canvas" || recipe === "dev") {
  if (process.env.XREPO_TEST_APP_FAIL) { console.log("vite: no such file"); process.exit(4); }
  serve(Number(process.env.XREPO_TEST_APP), (req, res) => {
    if (req.url.startsWith("/novatrail.")) {
      const out = http.request({ host: "127.0.0.1", port: Number(process.env.XREPO_TEST_API), method: req.method, path: req.url, headers: req.headers }, (r) => { res.statusCode = r.statusCode; r.pipe(res); });
      out.on("error", () => { res.statusCode = 502; res.end(); });
      req.pipe(out);
      return;
    }
    res.statusCode = req.url === "/" ? 200 : req.url === "/deployment.json" && fs.existsSync("deployment.local.json") ? 200 : 404;
    res.end();
  });
} else if (recipe === "release-version") {
  const versions = JSON.parse(process.env.XREPO_TEST_VERSIONS || "{}");
  console.log("version=" + (Object.hasOwn(versions, repo) ? versions[repo] : "v0.9.1"));
  console.log("released=");
} else if (recipe === "release-files" && repo === "spec") {
  const [, , dir, tag] = argv;
  fs.mkdirSync(dir, { recursive: true });
  const legal = fs.existsSync("legal/text.md") ? fs.readFileSync("legal/text.md", "utf8") : "";
  fs.writeFileSync(path.join(dir, "legal-3.tar.gz"), "spec " + tag + " legal: " + legal);
  fs.writeFileSync(path.join(dir, "deployment-1.tar.gz"), "spec " + tag + " deployment\\n");
  for (const name of ["spec", "contracts"]) {
    fs.mkdirSync(path.join(dir, "package"));
    fs.writeFileSync(path.join(dir, "package/package.json"), JSON.stringify({ name: "@altnovatrail/" + name, version: tag.slice(1) }));
    execFileSync("tar", ["-czf", path.join(dir, "altnovatrail-" + name + "-" + tag.slice(1) + ".tgz"), "-C", dir, "package"]);
    fs.rmSync(path.join(dir, "package"), { recursive: true });
  }
  console.log("release-files: " + dir);
} else if (recipe === "release-files" && repo === "widgets") {
  const [, version, previous] = argv;
  const number = version.slice(1);
  fs.rmSync("dist", { recursive: true, force: true });
  fs.mkdirSync("dist/package", { recursive: true });
  fs.writeFileSync("dist/package/package.json", JSON.stringify({ name: "@altnovatrail/widgets", version: number }));
  fs.copyFileSync("tree.txt", "dist/package/tree.txt");
  execFileSync("tar", ["-czf", "dist/altnovatrail-widgets-" + number + ".tgz", "-C", "dist", "package"]);
  fs.rmSync("dist/package", { recursive: true });
  fs.writeFileSync("dist/withdrawn-bundles.json", "widgets " + version + " after " + (previous ? fs.readFileSync(previous, "utf8").trim() : "none") + "\\n");
  for (const n of ["cards.html", "cards.bundle.json", "cards.handles.json"]) fs.writeFileSync("dist/" + n, "widgets " + version + ": " + fs.readFileSync("tree.txt", "utf8"));
  const sum = (n) => require("node:crypto").createHash("sha256").update(fs.readFileSync("dist/" + n)).digest("hex") + "  " + n;
  fs.writeFileSync("dist/SHA256SUMS", fs.readdirSync("dist").sort().map(sum).join("\\n") + "\\n");
} else if (recipe === "release-files" && (repo === "module-kit" || repo === "canvas")) {
  const [, version] = argv;
  if (repo === "module-kit" && !fs.existsSync("go.work")) { console.error("release-files: go.mod names a spec with no such format"); process.exit(1); }
  fs.rmSync("dist", { recursive: true, force: true });
  fs.mkdirSync("dist");
  if (repo === "canvas") fs.writeFileSync("dist/synthetic-module_" + version + ".mjs", "canvas " + version + ": " + fs.readFileSync("tree.txt", "utf8"));
  else for (const arch of ["amd64", "arm64"]) fs.writeFileSync("dist/module-kit_" + version + "_linux_" + arch, "#!/bin/sh\\necho 'module-kit " + version + "'\\n", { mode: 0o755 });
  if (repo === "module-kit") fs.copyFileSync("go.work", "dist/go.work");
  const sum = (n) => require("node:crypto").createHash("sha256").update(fs.readFileSync("dist/" + n)).digest("hex") + "  " + n;
  fs.writeFileSync("dist/SHA256SUMS", fs.readdirSync("dist").sort().map(sum).join("\\n") + "\\n");
} else if (recipe === "pin-module-kit" || recipe === "pin-canvas") {
  const [, tag, folder] = argv;
  const kit = recipe === "pin-module-kit";
  const dockerfile = ".devcontainer/Dockerfile";
  if (kit) {
    const to = execFileSync("sh", ["-c", "command -v module-kit"], { encoding: "utf8" }).trim();
    fs.copyFileSync(path.join(folder, "module-kit_" + tag + "_linux_amd64"), to);
    fs.chmodSync(to, 0o755);
  } else fs.copyFileSync(path.join(folder, "synthetic-module_" + tag + ".mjs"), path.join(process.env.CANVAS_LIB, "synthetic-module_" + tag + ".mjs"));
  const name = kit ? "MODULE_KIT_VERSION" : "CANVAS_VERSION";
  fs.writeFileSync(dockerfile, fs.readFileSync(dockerfile, "utf8").replace(new RegExp("^ARG " + name + "=.*$", "m"), "ARG " + name + "=" + tag));
} else if (recipe === "pin-legal") {
  const [, tag, folder] = argv;
  const archive = fs.readdirSync(folder).find((n) => /^legal-\\d+\\.tar\\.gz$/.test(n));
  if (!archive || !fs.existsSync(path.join(folder, archive + ".sigstore.json"))) { console.error("pin-legal: no legal file with its bundle in " + folder); process.exit(1); }
  const pinned = JSON.parse(fs.readFileSync("package.json", "utf8")).dependencies["@altnovatrail/spec"];
  if ("v" + pinned !== tag) { console.error("pin-legal: package.json pins @altnovatrail/spec " + pinned + ", not " + tag); process.exit(1); }
  fs.rmSync("tasks", { recursive: true, force: true });
  fs.mkdirSync("tasks/spec-" + tag, { recursive: true });
  for (const n of [archive, archive + ".sigstore.json"]) fs.copyFileSync(path.join(folder, n), path.join("tasks/spec-" + tag, n));
} else if (repo === "modules" && /^(module-kit-verify|canvas-verify|tasks-\\w+|widgets-verify|test|modules-check|eval-check|eval-match)$/.test(recipe)) {
  const how = gate[repo + ":" + recipe];
  const fail = (line) => { console.error(line); console.error("error: recipe \x60" + recipe + "\x60 failed with exit code 1"); process.exit(1); };
  const pinned = JSON.parse(fs.readFileSync("package.json", "utf8")).devDependencies["@altnovatrail/widgets"];
  if (recipe === "test") report();
  // As modules' gate of the widgets reads the release package.json pins: by the version of the package installed.
  if (how === "release") {
    const laid = "node_modules/@altnovatrail/widgets/package.json";
    const version = fs.existsSync(laid) ? JSON.parse(fs.readFileSync(laid, "utf8")).version : pinned;
    if (!fs.readFileSync("widgets/SHA256SUMS", "utf8").includes("altnovatrail-widgets-" + version + ".tgz")) fail("widgets gate: widgets/SHA256SUMS lists no altnovatrail-widgets-" + version + ".tgz: it is not the release of the widgets " + version + " that package.json pins");
  }
  if (how === "tools") {
    const pin = (name) => new RegExp("^ARG " + name + "=(.*)$", "m").exec(fs.readFileSync(".devcontainer/Dockerfile", "utf8"))[1];
    const kit = execFileSync("sh", ["-c", "command -v module-kit; module-kit --version"], { encoding: "utf8" }).trim().split("\\n");
    if (kit[1] !== "module-kit " + pin("MODULE_KIT_VERSION")) fail("_pinned-module-kit: the module-kit on the PATH says " + kit[1]);
    const generator = path.join(process.env.CANVAS_LIB, "synthetic-module_" + pin("CANVAS_VERSION") + ".mjs");
    if (!fs.existsSync(generator)) fail("_generator: " + generator + " is not there");
    console.log(kit[0] + "\\n" + generator);
  }
  if (how === "fetch-kit") fail("_fetch: https://github.com/altnovatrail/module-kit/releases/download/" + /^ARG MODULE_KIT_VERSION=(.*)$/m.exec(fs.readFileSync(".devcontainer/Dockerfile", "utf8"))[1] + "/SHA256SUMS answers 404");
  if (how === "fetch") fail("_fetch: https://github.com/altnovatrail/widgets/releases/download/v" + pinned + "/SHA256SUMS answers 404");
  if (how === "fail") fail(recipe + " failed");
  console.log("just " + recipe);
} else if (recipe === "release-files") {
  if (process.env.XREPO_TEST_MODULES_FAIL) { console.error("release-files: modules/x: refused"); process.exit(1); }
  if (process.env.XREPO_TEST_MODULES_SLOW) { process.on("SIGINT", () => process.exit(130)); setInterval(() => {}, 1000); }
  else {
  let kit = null;
  try { kit = execFileSync("module-kit", ["--version"], { encoding: "utf8" }).trim(); } catch {}
  fs.rmSync("dist", { recursive: true, force: true });
  fs.mkdirSync("dist");
  const cards = fs.readFileSync("modules/olympiad-tasks-1/widgets/cards.html", "utf8").trim();
  fs.writeFileSync("dist/module-index.json", JSON.stringify({ release: argv[1], previous: argv[2], modules: fs.readdirSync("modules"), kit, cards }));
  console.log("release-files: dist/");
  }
} else if (recipe === "_tools" || recipe === "release-verify-npm" || recipe === "release-verify") {
  console.log("just " + recipe);
} else if (recipe === "licenses-allowed") {
  console.log("MIT\\nApache-2.0");
} else if (/^(ci|ci-.+|.+-check|coverage|docs-check-repo)$/.test(recipe)) {
  const how = gate[repo + ":" + recipe];
  if (["ci-test", "coverage", "ci"].includes(recipe)) report();
  // As just, which says a recipe failed after all the recipe said.
  const fail = (...lines) => { for (const l of lines) console.error(l); console.error("error: recipe \\x60" + recipe + "\\x60 failed with exit code 1"); process.exit(1); };
  if (how === "pin") fail("ci-lint: the submodule spec/ is at abc, while go.mod requires github.com/altnovatrail/spec v0.19.4; move them to one tag together (R64 spec; R20)");
  if (how === "guard" && fs.existsSync("go.work") && !(process.env.GOFLAGS || "").includes("TestSpecVersion")) fail("--- FAIL: TestSpecVersion");
  if (how === "licenses") fail("W1121 library.go:141] contains non-Go code", "Did not find license for library 'github.com/altnovatrail/spec/contracts/novatrail/api/v1'.", "exit status 1");
  if (how === "licenses-other") fail("Did not find license for library 'github.com/altnovatrail/spec/contracts/novatrail/api/v1'.", "Not allowed license GPL-3.0 found for library github.com/x/y", "exit status 1");
  const noLicense = (m) => fail("release-licenses: " + m + " has no LICENSE, LICENSE.txt, LICENSE.md or COPYING", "error: recipe \x60release-licenses\x60 failed with exit code 1");
  if (how === "release-licenses") noLicense("github.com/altnovatrail/spec/contracts");
  if (how === "release-licenses-other") noLicense("github.com/x/y");
  if (how === "legal") {
    const held = fs.existsSync("tasks") ? fs.readdirSync("tasks").filter((d) => d.startsWith("spec-")).flatMap((d) => fs.readdirSync("tasks/" + d).map((n) => "tasks/" + d + "/" + n)) : [];
    for (const f of held.filter((f) => f.endsWith(".tar.gz"))) if (fs.readFileSync(f, "utf8").includes("bad")) fail("legal.test.ts: the texts in force are not those of " + f);
    for (const f of held.filter((f) => f.endsWith(".sigstore.json"))) if (fs.readFileSync(f, "utf8").includes("xrepo/local-release")) fail("release-verify: the bundle is no Sigstore bundle: invalid bundle");
  }
  if (how === "fail") fail(recipe + " failed");
  console.log("just " + recipe);
} else process.exit(1);
`;

// The stand-in of go: writes down its arguments and where, and fails in a folder that holds FAIL;
// go get raises go.mod's requirements to the versions named, and writes go.stray beside it in a
// folder that holds STRAY; go build -o <file> writes a program
// that says "module-kit <version>", the version of its -X main.version=.
const GO = `#!/usr/bin/env node
const fs = require("node:fs");
const args = process.argv.slice(2);
fs.appendFileSync(process.env.FAKE_DOCKER + "/go.jsonl", JSON.stringify({ cwd: process.cwd(), args, ...(process.env.GOWORK ? { gowork: process.env.GOWORK } : {}) }) + "\\n");
if (args[0] === "get") {
  let mod = fs.readFileSync("go.mod", "utf8");
  for (const a of args.slice(1)) { const [m, v] = a.split("@"); mod = mod.replace(new RegExp("(^|\\\\s)" + m.replace(/[.]/g, "\\\\.") + " v\\\\S+", "m"), "$1" + m + " " + v); }
  fs.writeFileSync("go.mod", mod);
  if (fs.existsSync("STRAY")) fs.writeFileSync("go.stray", "stray\\n");
}
if (args[0] === "build" && args.includes("-o") && !fs.existsSync("FAIL")) {
  const version = /-X main\\.version=(\\S+)/.exec(args.join(" "))?.[1] ?? "dev";
  const out = args[args.indexOf("-o") + 1];
  fs.mkdirSync(require("node:path").dirname(out), { recursive: true });
  fs.writeFileSync(out, "#!/bin/sh\\necho 'module-kit " + version + "'\\n", { mode: 0o755 });
}
console.log("go " + process.argv.slice(2).join(" "));
process.exit(fs.existsSync("FAIL") ? 3 : 0);
`;

// spec's packer, as tools/types/npm.mjs and tools/contracts/npm.mjs: an archive of a package
// folder that holds the version given and spec's tree.txt.
const packer = (name) => `import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
const [root, version, dir] = process.argv.slice(2);
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "pack-"));
fs.mkdirSync(path.join(tmp, "package"));
fs.writeFileSync(path.join(tmp, "package", "package.json"), JSON.stringify({ name: "@altnovatrail/${name}", version }));
fs.copyFileSync(path.join(root, "tree.txt"), path.join(tmp, "package", "tree.txt"));
const file = path.join(dir, "altnovatrail-${name}-" + version + ".tgz");
execFileSync("tar", ["-czf", file, "-C", tmp, "package"]);
fs.rmSync(tmp, { recursive: true });
console.log(file);
`;

// The stand-in of npm: npm install raises package.json's packages to the versions named, exactly,
// and writes them to the lock file, which keeps what else it held; npm pack archives package.json
// and lib/ as altnovatrail-<name>-<version>.tgz in --pack-destination.
const NPM = `#!/usr/bin/env node
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { execFileSync } = require("node:child_process");
const args = process.argv.slice(2);
fs.appendFileSync(process.env.FAKE_DOCKER + "/npm.jsonl", JSON.stringify({ cwd: process.cwd(), args }) + "\\n");
const manifest = JSON.parse(fs.readFileSync("package.json", "utf8"));
if (args[0] === "pack") {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "pack-"));
  fs.cpSync(".", path.join(tmp, "package"), { recursive: true, filter: (f) => f === "." || f === "package.json" || f === "lib" || f.startsWith("lib/") });
  const file = path.join(args[args.indexOf("--pack-destination") + 1], manifest.name.slice(1).replace("/", "-") + "-" + manifest.version + ".tgz");
  execFileSync("tar", ["-czf", file, "-C", tmp, "package"]);
  console.log(path.basename(file));
  process.exit(0);
}
const lock = fs.existsSync("package-lock.json") ? JSON.parse(fs.readFileSync("package-lock.json", "utf8")) : { lockfileVersion: 3, packages: {} };
for (const a of args.filter((x) => !x.startsWith("-") && x !== "install")) {
  const at = a.lastIndexOf("@");
  const [name, version] = [a.slice(0, at), a.slice(at + 1)];
  for (const k of ["dependencies", "devDependencies"]) if (manifest[k] && manifest[k][name]) manifest[k][name] = version;
  lock.packages["node_modules/" + name] = { version };
}
fs.writeFileSync("package.json", JSON.stringify(manifest));
fs.writeFileSync("package-lock.json", JSON.stringify(lock));
`;

const CODECOV = "coverage:\n  status:\n    patch:\n      default:\n        target: 90%\n";
const HERE = path.dirname(fileURLToPath(import.meta.url));
const TOOLS = path.join(HERE, "..", "..");
// spec's real patchcov, which the gate runs from the clone of spec.
const PATCHCOV = Object.fromEntries(["patchcov/main.mjs", "patchcov/patchcov.mjs", "shared.mjs"].map((f) => [`tools/${f}`, fs.readFileSync(path.join(TOOLS, f), "utf8")]));

const requires = (list) => `require (\n${list.map((m) => `\tgithub.com/altnovatrail/${m}`).join("\n")}\n)\n`;

// The origins' files: Go modules that require each other, and the packages of app, canvas and
// widgets; modules keeps files of a release of widgets, which its package.json pins, by its
// .github/pins.json, and widgets copies spec's by its own.
const ORIGINS = {
  spec: {
    "go.mod": "module github.com/altnovatrail/spec\n\ngo 1.27.4\n",
    "contracts/go.mod": "module github.com/altnovatrail/spec/contracts\n\ngo 1.27.5\n",
    "tree.txt": "first\n",
    // Reads its stdin, as the real one does: a writer of the pipe never meets a closed end.
    "tools/release/version.mjs": 'import fs from "node:fs";\nfs.readFileSync(0);\nconsole.log("version=v0.20.1");\nconsole.log("released=");\n',
    "tools/types/npm.mjs": packer("spec"),
    "tools/contracts/npm.mjs": packer("contracts"),
    // The mockup's server, as tools/mockup/serve.mjs: --port N.
    "tools/mockup/serve.mjs": 'import http from "node:http";\nhttp.createServer((q, r) => r.end("mockup")).listen(Number(process.argv[3]), "127.0.0.1");\n',
    ...PATCHCOV,
  },
  "module-kit": { "go.mod": `module github.com/altnovatrail/module-kit\n\ngo 1.27.0\n\n${requires(["spec v0.19.4", "spec/contracts v0.19.4"])}`, "CLAUDE.md": "# module-kit\n\n- `spec/` — spec at `v0.19.4`.\n- An example: `v0.19.4`.\n" },
  tutor: { "go.mod": `module github.com/altnovatrail/tutor\n\ngo 1.27.0\n\n${requires(["module-kit v0.3.16", "spec v0.19.4", "spec/contracts v0.19.4"])}` },
  // infra raises its list of the deployment on a release of api or app, by its pins.
  infra: {
    "README.md": "# infra\n",
    "deploy/production.json": '{"app":{"release":"v0.1.43"}}\n',
    ".github/pins.json": JSON.stringify({ api: { files: ["api_*_linux_amd64", "Dockerfile"], recipe: "pin-api", paths: ["deploy/production.json"] }, app: { files: ["app_*.tar.gz"], recipe: "pin-app", paths: ["deploy/production.json"] } }),
  },
  modules: {
    ".gitignore": "/dist/\n/node_modules/\n",
    "package.json": JSON.stringify({ dependencies: { "@altnovatrail/picture-kit": "0.4.3" }, devDependencies: { "@altnovatrail/widgets": "0.3.0" } }),
    "widgets/SHA256SUMS": "widgets v0.3.0\n",
    "widgets/withdrawn-bundles.json": "widgets v0.3.0\n",
    "modules/olympiad-tasks-1/widgets/cards.html": "widgets v0.3.0\n",
    ".github/pins.json": JSON.stringify({ widgets: { files: ["withdrawn-bundles.json", "*.html", "*.bundle.json", "*.handles.json"], recipe: "pin-widgets", paths: ["widgets", "modules"] } }),
    ".devcontainer/Dockerfile": "FROM x\nARG MODULE_KIT_VERSION=v0.3.0\n", "modules/olympiad-tasks-1/module.yaml": "id: x\n", "courses/olympiad-tasks.yaml": "title: x\n" },
  api: {
    "go.mod": `module github.com/altnovatrail/api\n\ngo 1.27.4\n\n${requires(["engine v0.1.8", "module-kit v0.3.16 // indirect", "spec v0.19.4", "spec/contracts v0.19.4"])}\nrequire github.com/altnovatrail/tutor v0.1.59\n`,
    "main.go": "package main\n",
    "docs/README.md": "# api\n",
  },
  app: {
    ".gitignore": "/node_modules/\n/deployment.local.json\n/coverage/\n",
    justfile: 'spec_tag := "v0.19.4"\n',
    NOTICE: "@altnovatrail/canvas 0.3.36 — Apache-2.0\n@altnovatrail/contracts 0.19.4 — Apache-2.0\n@altnovatrail/spec 0.19.0 — Apache-2.0\n@altnovatrail/spec 0.19.4 — Apache-2.0\n",
    "RUN.md": "# app\n\nspec at tag v0.19.4, `v0.19.4`; tag v0.19.40 is another; moved to spec v0.19.4 by T1, [notes](https://github.com/altnovatrail/spec/releases/tag/v0.19.4).\n",
    // canvas holds contracts 0.19.4 of its own, which keeps its line of NOTICE.
    "package-lock.json": JSON.stringify({ lockfileVersion: 3, packages: { "node_modules/@altnovatrail/canvas": { version: "0.3.36" }, "node_modules/@altnovatrail/canvas/node_modules/@altnovatrail/contracts": { version: "0.19.4" } } }),
    ".github/pins.json": JSON.stringify(Object.fromEntries(["spec", "canvas", "skill-map"].map((r) => [r, { recipe: "pin-notice", paths: ["NOTICE"] }]))),
    "parts/deployment-1.tar.gz": "spec v0.19.4\n",
    "parts/deployment-1.tar.gz.sigstore.json": "{}\n",
    "package.json": JSON.stringify({ dependencies: { "@altnovatrail/canvas": "0.3.36", "@altnovatrail/contracts": "0.19.4", "@altnovatrail/skill-map": "0.1.20" }, devDependencies: { "@altnovatrail/spec": "0.19.4" } }),
  },
  "skill-map": { ".gitignore": "/node_modules/\n/lib/\n/coverage/\n", "tree.txt": "map first\n", "package.json": JSON.stringify({ name: "@altnovatrail/skill-map", version: "0.0.0", dependencies: { "@altnovatrail/spec": "0.19.4" } }) },
  widgets: { ".gitignore": "/node_modules/\n/lib/\n/coverage/\n", "tree.txt": "widgets first\n", ".github/pins.json": JSON.stringify({ spec: { recipe: "pin-spec", paths: ["widget-protocol", "format", "shell/messages.ts"] } }), "CLAUDE.md": "# widgets\n\n- `spec/` — spec at `v0.19.4`.\n", "package.json": JSON.stringify({ name: "@altnovatrail/widgets", version: "0.0.0" }) },
  "picture-kit": { ".gitignore": "/node_modules/\n/lib/\n/coverage/\n", "tree.txt": "pictures first\n", "package.json": JSON.stringify({ name: "@altnovatrail/picture-kit", version: "0.0.0" }) },
  // .github's shared workflows, which the others call at a commit; it takes spec as its submodule.
  ".github": { ".gitmodules": '[submodule "spec"]\n\tpath = spec\n\turl = https://github.com/altnovatrail/spec.git\n', ".github/workflows/go.yml": "on:\n  workflow_call:\n" },
  canvas: { ".gitignore": "/node_modules/\n/lib/\n/coverage/\n", "tree.txt": "canvas first\n", "package.json": JSON.stringify({ name: "@altnovatrail/canvas", version: "0.0.0", dependencies: { "@altnovatrail/spec": "0.19.4" } }) },
};

export function commit(dir, message) {
  git(dir, ["add", "-A"]);
  git(dir, ["-c", "user.name=t", "-c", "user.email=t@example.com", "commit", "--quiet", "-m", message]);
  return git(dir, ["rev-parse", "HEAD"]).trim();
}

export function write(dir, files) {
  for (const [name, text] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(dir, name)), { recursive: true });
    fs.writeFileSync(path.join(dir, name), text);
  }
}

// Ports nobody listens on, for the made-up servers and the relay.
export async function freePorts(n) {
  const servers = await Promise.all(Array.from({ length: n }, () => new Promise((resolve) => {
    const s = net.createServer();
    s.listen(0, "127.0.0.1", () => resolve(s));
  })));
  const ports = servers.map((s) => s.address().port);
  await Promise.all(servers.map((s) => new Promise((resolve) => s.close(resolve))));
  return ports;
}

// The world: the host, its origins, .epics, the containers, and the overrides of main.mjs.
export async function world(t) {
  const h = host();
  t.after(h.done);
  const github = path.join(h.root, "github");
  const epics = path.join(h.root, "epics");
  for (const [repo, files] of Object.entries(ORIGINS)) {
    const dir = path.join(github, `${repo}.git`);
    fs.mkdirSync(dir, { recursive: true });
    git(dir, ["init", "--quiet", "--initial-branch=main"]);
    write(dir, { ".gitignore": "/coverage/\n", ...(repo === "infra" ? {} : { ".github/codecov.yml": CODECOV }), ...files });
    commit(dir, `${repo}: first`);
  }
  fs.writeFileSync(path.join(h.bin, "just"), JUST, { mode: 0o755 });
  fs.writeFileSync(path.join(h.bin, "go"), GO, { mode: 0o755 });
  fs.writeFileSync(path.join(h.bin, "npm"), NPM, { mode: 0o755 });
  // The module-kit that the container of modules installs by its pin.
  fs.writeFileSync(path.join(h.bin, "module-kit"), "#!/bin/sh\necho 'module-kit v0.2.9'\n", { mode: 0o755 });
  const work = (repo) => path.join(h.root, "workspaces", repo);
  h.edit((cs) => {
    for (const [i, repo] of ["api", "app", "canvas", "tutor", "module-kit", "skill-map", "modules", "widgets", "picture-kit"].entries()) {
      fs.mkdirSync(work(repo), { recursive: true });
      const mounts = [
        { Type: "bind", Source: `${HOST}/${repo}`, Destination: work(repo) },
        { Type: "volume", Name: "novatrail-claude", Destination: h.volume },
      ];
      cs.push(container(`${i}0x${repo}`, `${repo}_box`, `${HOST}/${repo}`, { running: true, mounts }));
    }
  });
  fs.writeFileSync(path.join(work("app"), "deployment.local.json"), "{}\n");
  const [api, app, relay, mockup, mockupRelay, widgets] = await freePorts(6);
  const ports = { api, app, relay, widgets, mockup, mockup_relay: mockupRelay };
  const deps = {
    ...h.deps,
    epics,
    organization: github,
    dockerProgram: path.join(h.bin, "docker"),
    env: { ...h.env, XREPO_TEST_API: String(api), XREPO_TEST_APP: String(app) },
    inherit: false,
    ports,
    interval: 50,
    standWait: 10,
    serverWait: 20,
    stopStep: 100,
  };
  const calls = (name) => {
    const file = path.join(h.root, "docker", `${name}.jsonl`);
    return fs.existsSync(file) ? fs.readFileSync(file, "utf8").split("\n").filter(Boolean).map((l) => JSON.parse(l)) : [];
  };
  return { h, github, epics, work, deps, ports, calls, origin: (repo) => path.join(github, `${repo}.git`) };
}

