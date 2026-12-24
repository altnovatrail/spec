// The stand on the made-up world of world.mjs: its servers are the stand-in of just's HTTP servers,
// run by the fake docker here, each in a session of its own, as in a container.

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import net from "node:net";
import path from "node:path";
import { git } from "../../shared.mjs";
import { main } from "../main.mjs";
import { commandsOf, groupOf, isReady, LIMIT_USD, pinnedKit, PORTS, readConfig, readPid, readStatus, restarts, runStand, spentOf, watchedOf, watchTree } from "../stand.mjs";
import { world, write } from "./world.mjs";

const pause = (ms) => new Promise((r) => setTimeout(r, ms));

async function run(w, argv) {
  w.h.out.length = 0;
  w.h.err.length = 0;
  const status = await main(argv, w.deps);
  return { status, out: w.h.out.map((l) => JSON.parse(l)), err: w.h.err.join("\n") };
}

const stateOf = (dir) => JSON.parse(fs.readFileSync(path.join(dir, ".stand", "state.json"), "utf8"));

async function until(check, ms = 20_000) {
  const end = Date.now() + ms;
  while (!check()) {
    if (Date.now() > end) throw new Error("no change in time");
    await pause(50);
  }
}

test("a server's pid file, what restarts api, what it watches, what the models spent and what stand.json may ask", (t) => {
  const dir = fs.mkdtempSync(path.join(fs.realpathSync("/tmp"), "stand-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  write(dir, { "a.pid": "12:345\n", "b.pid": "12\n", "a.status": "0\n", "b.status": "3", "c.status": "0; x\n" });
  assert.deepEqual([readStatus(path.join(dir, "a.status")), readStatus(path.join(dir, "b.status")), readStatus(path.join(dir, "c.status")), readStatus(path.join(dir, "none.status"))], [0, 3, null, null]);
  assert.deepEqual(readPid(path.join(dir, "a.pid")), { pid: 12, start: 345 });
  assert.equal(readPid(path.join(dir, "b.pid")), null);
  assert.equal(readPid(path.join(dir, "none.pid")), null);

  assert.ok(restarts("internal/server/routes.go"));
  assert.ok(restarts("migrations/0023.sql"));
  for (const file of ["docs/architecture.md", "README.md", ".git/index", "node_modules/x/y.js", "bin/api", "coverage/go.out"]) assert.ok(!restarts(file), file);
  assert.ok(!restarts("spec/admission/table.json", { submodule: true }));
  assert.ok(!restarts("dist/module-index.json"));
  assert.ok(restarts("admission/table.json"));

  const epic = path.join(dir, "e1");
  write(epic, { "api/go.work": "go 1.27\n\nuse .\n\nreplace github.com/altnovatrail/tutor => ../tutor\nreplace github.com/altnovatrail/spec/contracts => ../spec/contracts\nreplace x => ../../outside\nreplace y => ./inside\n" });
  assert.deepEqual(watchedOf(epic), [path.join(epic, "api"), path.join(epic, "tutor"), path.join(epic, "spec")]);
  assert.deepEqual(watchedOf(path.join(dir, "none")), [path.join(dir, "none", "api")]);
  // The clones of modules and module-kit, once the epic has modules.
  fs.mkdirSync(path.join(epic, "module-kit", ".git"), { recursive: true });
  assert.deepEqual(watchedOf(epic), [path.join(epic, "api"), path.join(epic, "tutor"), path.join(epic, "spec")]);
  fs.mkdirSync(path.join(epic, "modules", ".git"), { recursive: true });
  assert.deepEqual(watchedOf(epic), [path.join(epic, "api"), path.join(epic, "modules"), path.join(epic, "module-kit"), path.join(epic, "tutor"), path.join(epic, "spec")]);
  fs.mkdirSync(path.join(epic, "widgets", ".git"), { recursive: true });
  assert.deepEqual(watchedOf(epic).slice(1, 4), ["modules", "module-kit", "widgets"].map((repo) => path.join(epic, repo)));

  // The version of module-kit that modules' Dockerfile pins, of the form vX.Y.Z alone.
  write(epic, { "modules/.devcontainer/Dockerfile": "FROM x\nARG MODULE_KIT_VERSION=v0.3.0\nARG OTHER=1\n" });
  assert.equal(pinnedKit(path.join(epic, "modules")), "v0.3.0");
  write(epic, { "modules/.devcontainer/Dockerfile": "ARG MODULE_KIT_VERSION=v0.3.0; rm -rf /\n" });
  assert.throws(() => pinnedKit(path.join(epic, "modules")), /pins no ARG MODULE_KIT_VERSION=vX\.Y\.Z/);
  assert.throws(() => pinnedKit(path.join(dir, "none")), /pins no ARG MODULE_KIT_VERSION/);

  write(dir, { "api-1.log": '{"cost_micro_usd":1500000}\n{"msg":"x"}\n{"cost_micro_usd":250000,"billed":false}\n', "api-2.log": '{"cost_micro_usd":1}\n' });
  assert.equal(spentOf([path.join(dir, "api-1.log"), path.join(dir, "api-2.log"), path.join(dir, "gone.log")]), 1.750001);

  fs.mkdirSync(path.join(dir, "s"));
  fs.writeFileSync(path.join(dir, "s", "stand.json"), JSON.stringify({ ai: "yes", limit_usd: -1, ports: { app: 80, api: 9000, relay: "x" } }));
  assert.deepEqual(readConfig(path.join(dir, "s")), { ai: false, mockup: false, limit_usd: LIMIT_USD, ports: { app: PORTS.app, api: 9000, widgets: PORTS.widgets, mockup: PORTS.mockup, relay: PORTS.app, mockup_relay: PORTS.mockup } });

  assert.deepEqual(commandsOf({ ai: true }).api, ["env", "API_DEV_APP_AI=1", "just", "dev-app"]);
  assert.deepEqual(commandsOf({ ai: true, modules: "/m" }).api, ["env", "API_DEV_APP_AI=1", "API_DEV_MODULES_DIR=/m", "just", "dev-app"]);
  assert.deepEqual(commandsOf({ modules: "/m" }).api, ["env", "API_DEV_MODULES_DIR=/m", "just", "dev-app"]);
  assert.deepEqual(commandsOf().api, ["just", "dev-app"]);
  assert.deepEqual(commandsOf({ canvas: false }).app, ["just", "dev"]);
  assert.ok(isReady({ root: 200, deployment: 200, rpc: 401 }) && !isReady({ root: 200, deployment: 404, rpc: 401 }));
});

// The inotify watches this process holds.
const watches = () =>
  fs.readdirSync("/proc/self/fdinfo").reduce((sum, fd) => {
    try {
      return sum + fs.readFileSync(`/proc/self/fdinfo/${fd}`, "utf8").split("\n").filter((l) => l.startsWith("inotify")).length;
    } catch {
      return sum;
    }
  }, 0);

test("the watch of a tree sets none on what restarts nothing, and tells of the rest, a folder made since too", async (t) => {
  const dir = fs.mkdtempSync(path.join(fs.realpathSync("/tmp"), "watch-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  write(dir, { "internal/a.go": "a", "internal/spec/b.go": "b" });
  const counted = (options) => {
    const before = watches();
    const watcher = watchTree(dir, options, () => {});
    const set = watches() - before;
    watcher.close();
    return set;
  };
  const bare = counted({ submodule: true });
  assert.ok(bare > 0);
  for (const folder of ["node_modules", "internal/node_modules", "spec"]) for (let i = 0; i < 20; i++) write(dir, { [`${folder}/p${i}/index.js`]: "x" });
  assert.equal(counted({ submodule: true }), bare);
  // A clone with no submodule has a spec/ of its own, which is watched.
  assert.ok(counted({}) > bare);

  let changes = 0;
  const watcher = watchTree(dir, { submodule: true }, () => changes++);
  t.after(() => watcher.close());
  write(dir, { "node_modules/p0/index.js": "y", "node_modules/new/index.js": "x", "internal/node_modules/p0/index.js": "y", "spec/p0/index.js": "y", "README.md": "# x\n" });
  await pause(300);
  assert.equal(changes, 0);
  write(dir, { "internal/spec/b.go": "c" });
  await until(() => changes > 0);
  fs.mkdirSync(path.join(dir, "cmd"));
  await pause(300);
  changes = 0;
  write(dir, { "cmd/main.go": "package main\n" });
  await until(() => changes > 0);
});

test("serve starts the stand, ready once its probe passes through the relay; a change of Go restarts api; stop ends it all", async (t) => {
  const w = await world(t);
  await run(w, ["xrepo", "up", "e1", "api", "app", "canvas"]);
  const dir = path.join(w.epics, "e1");
  const served = await run(w, ["xrepo", "serve"]);
  t.after(() => run(w, ["xrepo", "stop"]));
  assert.equal(served.status, 0, served.err);
  const ready = served.out[0];
  assert.equal(ready.phase, "ready");
  assert.deepEqual(ready.probe, { root: 200, deployment: 200, rpc: 401 });
  assert.equal(ready.url, `http://127.0.0.1:${w.ports.relay}`);
  // The widgets' domain has a relay of its own, at the number the page names, toward app's container.
  await new Promise((resolve, reject) => {
    const socket = net.connect(w.ports.widgets, "127.0.0.1", () => {
      socket.destroy();
      resolve();
    });
    socket.on("error", reject);
  });
  assert.deepEqual(Object.keys(ready.servers).sort(), ["api", "app", "canvas"]);
  // canvas built for its package in app by the wiring, then by the stand, and app on that canvas.
  assert.deepEqual(w.calls("just").map((c) => [path.basename(c.cwd), c.recipe]).filter(([, r]) => r !== "_install"), [["canvas", "build"], ["canvas", "build"], ["api", "dev-app"], ["app", "dev-canvas"]]);
  assert.equal(w.calls("just").find((c) => c.recipe === "dev-app").ai, null);

  // The servers run in sessions of their own: one group each.
  const docker = (args) => w.h.docker(args);
  for (const name of ["api", "app", "canvas"]) assert.equal(groupOf(docker, "10xapp", readPid(path.join(dir, ".stand", `${name}.pid`))), 1, name);
  // A pid passed to another process since is not the server's.
  assert.equal(groupOf(docker, "10xapp", { ...readPid(path.join(dir, ".stand", "api.pid")), start: 1 }), 0);

  const status = (await run(w, ["xrepo", "status"])).out[0].stand;
  assert.deepEqual([status.phase, status.alive], ["ready", true]);

  // A document changes nothing; Go restarts api, once for a burst.
  fs.writeFileSync(path.join(dir, "api", "docs", "README.md"), "# changed\n");
  fs.writeFileSync(path.join(dir, "api", "main.go"), "package main\n\n// one\n");
  fs.writeFileSync(path.join(dir, "api", "main.go"), "package main\n\n// two\n");
  await until(() => stateOf(dir).restarts === 1 && stateOf(dir).phase === "ready");
  const api = stateOf(dir).servers.api;
  assert.equal(api.logs.length, 2);
  assert.notEqual(api.pid, ready.servers.api.pid);
  await pause(2500);
  assert.equal(stateOf(dir).restarts, 1);

  // A second serve stops the first before it starts.
  const again = await run(w, ["xrepo", "serve"]);
  assert.equal(again.status, 0, again.err);
  assert.notEqual(again.out[0].pid, ready.pid);

  // A connection the browser keeps open, as Vite's websocket, does not hold the stand's end.
  const kept = net.connect(w.ports.relay, "127.0.0.1");
  await new Promise((r) => kept.once("connect", r));
  kept.on("error", () => {});
  const stopped = await run(w, ["xrepo", "stop"]);
  assert.equal(stopped.status, 0, stopped.err);
  assert.deepEqual([stopped.out[0].stand, stopped.out[0].left], ["stopped", []]);
  assert.equal(stateOf(dir).phase, "stopped");
  for (const name of ["api", "app", "canvas", "stand"]) assert.ok(!fs.existsSync(path.join(dir, ".stand", `${name}.pid`)), name);
  const old = again.out[0].servers;
  for (const name of ["api", "app", "canvas"]) assert.equal(groupOf(docker, "10xapp", old[name]), 0, name);
  assert.equal((await run(w, ["xrepo", "stop"])).out[0].stand, "none");
});

test("serve refuses a stand without app's deployment configuration, a port taken, and a stand whose server stops", async (t) => {
  const w = await world(t);
  await run(w, ["xrepo", "up", "e1", "api"]);
  assert.match((await run(w, ["xrepo", "serve"])).err, /the stand needs a clone of app: xrepo up e1 app/);
  fs.rmSync(path.join(w.work("app"), "deployment.local.json"));
  await run(w, ["xrepo", "up", "e1", "app"]);
  assert.match((await run(w, ["xrepo", "serve"])).err, /app has no deployment\.local\.json/);
  fs.writeFileSync(path.join(w.epics, "e1", "app", "deployment.local.json"), "{}\n");
  // Something else listens on api's port.
  const other = net.createServer().listen(w.ports.api, "127.0.0.1");
  await new Promise((r) => other.once("listening", r));
  const r = await run(w, ["xrepo", "serve"]);
  other.close();
  assert.equal(r.status, 1);
  assert.match(r.err, new RegExp(`the stand failed: port ${w.ports.api} is taken in api's container`));
  // app's server ends at its start.
  w.deps.env.XREPO_TEST_APP_FAIL = "1";
  const failed = await run(w, ["xrepo", "serve"]);
  assert.equal(failed.status, 1);
  assert.match(failed.err, /the stand failed: app stopped before it was ready; its log is .*\/\.stand\/app-.*\.log/);
  assert.match(fs.readFileSync(/its log is (\S+\/app-\S+\.log)/.exec(failed.err)[1], "utf8"), /vite: no such file/);
  // What the failed stand started, it stopped.
  assert.ok(!fs.existsSync(path.join(w.epics, "e1", ".stand", "api.pid")));
});

test("on the models the stand counts what api's calls cost, and stops api at its limit; it serves spec's mockup when asked", async (t) => {
  const w = await world(t);
  await run(w, ["xrepo", "up", "e1", "api", "app"]);
  const dir = path.join(w.epics, "e1");
  fs.writeFileSync(path.join(dir, ".stand", "stand.json"), JSON.stringify({ ai: true, mockup: true, limit_usd: 0.002, ports: w.ports }));
  // In this process: its stop comes before the world's folder goes.
  const stand = runStand(dir, { program: w.deps.dockerProgram, env: w.deps.env, hostname: "aaaa1111", countMs: 50, step: 50 });
  try {
    await stand.ready;
    assert.equal(w.calls("just").find((c) => c.recipe === "dev-app").ai, "1");
    // The mockup runs in spec's container, from its clone, behind a relay of its own.
    assert.equal(stand.state.mockup.port, w.ports.mockup_relay);
    assert.ok(w.h.dockerCalls().some((c) => c.includes("--detach") && c.includes("bbbb2222spec") && c.includes("tools/mockup/serve.mjs")));
    const { request } = await import("../stand.mjs");
    for (let i = 0; i < 100 && (await request(w.ports.mockup_relay, "GET", "/")) !== 200; i += 1) await pause(50);
    assert.equal(await request(w.ports.mockup_relay, "GET", "/"), 200);
    await until(() => stand.state.phase === "over-limit");
    assert.equal(stand.state.spent_usd, 0.003);
    assert.match(stand.state.error, /the models spent \$0\.003 of the stand's limit of \$0\.002: api is stopped/);
    await until(() => groupOf((a) => w.h.docker(a), "00xapi", stand.state.servers.api) === 0);
  } finally {
    await stand.stop();
  }
  assert.equal(stateOf(dir).phase, "over-limit");
  assert.equal(groupOf((a) => w.h.docker(a), "bbbb2222spec", stand.state.servers.mockup), 0);
});

test("with a clone of modules, api lays its modules: release-files by the module-kit of its clone, at modules' pin, again at a change of those clones", async (t) => {
  const w = await world(t);
  await run(w, ["xrepo", "up", "e1", "api", "app", "modules", "module-kit"]);
  const dir = path.join(w.epics, "e1");
  const laid = path.join(dir, ".stand", "modules");
  const served = await run(w, ["xrepo", "serve"]);
  t.after(() => run(w, ["xrepo", "stop"]));
  assert.equal(served.status, 0, served.err);
  const built = w.calls("go").filter((c) => c.args[0] === "build");
  assert.deepEqual(built.map((c) => [path.basename(c.cwd), c.args]), [["module-kit", ["build", "-trimpath", "-ldflags", "-X main.version=v0.3.0", "-o", path.join(dir, ".stand", "bin", "module-kit"), "./cmd/module-kit"]]]);
  // release-files of the clone, --first, by that module-kit; its dist/ is api's folder.
  assert.deepEqual(JSON.parse(fs.readFileSync(path.join(laid, "module-index.json"), "utf8")), { release: "v0.0.0", previous: "", modules: ["olympiad-tasks-1"], kit: "module-kit v0.3.0", cards: "widgets v0.3.0" });
  const runs = () => w.calls("just").filter((c) => ["release-files", "dev-app"].includes(c.recipe)).map((c) => [path.basename(c.cwd), c.recipe, c.modules]);
  assert.deepEqual(runs(), [["modules", "release-files", null], ["api", "dev-app", laid]]);
  const { logs } = stateOf(dir).modules;
  assert.deepEqual(stateOf(dir).modules, { dir: laid, module_kit: "clone", widgets: "pinned", logs });
  assert.deepEqual(logs.map((l) => path.basename(l).replace(/-\d{8}T\d{6}Z/, "")), ["module-kit.log", "modules.log"]);
  assert.match(fs.readFileSync(logs[1], "utf8"), /release-files: dist\//);
  for (const name of ["module-kit", "modules"]) assert.ok(!fs.existsSync(path.join(dir, ".stand", `${name}.pid`)), name);

  // What release-files writes and the submodule change nothing; a module restarts api on modules built anew.
  fs.writeFileSync(path.join(dir, "modules", "dist", "x.tar.gz"), "x");
  fs.mkdirSync(path.join(dir, "modules", "spec"), { recursive: true });
  fs.writeFileSync(path.join(dir, "modules", "spec", "x"), "x");
  await pause(2500);
  assert.equal(stateOf(dir).restarts, 0);
  fs.writeFileSync(path.join(dir, "modules", "modules", "olympiad-tasks-1", "module.yaml"), "id: y\n");
  await until(() => stateOf(dir).restarts === 1 && stateOf(dir).phase === "ready");
  assert.deepEqual(runs(), [["modules", "release-files", null], ["api", "dev-app", laid], ["modules", "release-files", null], ["api", "dev-app", laid]]);
  // Go of api restarts api on the modules it has.
  fs.writeFileSync(path.join(dir, "api", "main.go"), "package main\n\n// one\n");
  await until(() => stateOf(dir).restarts === 2 && stateOf(dir).phase === "ready");
  assert.equal(runs().length, 5);

  // A module refused at a restart leaves api on the modules before.
  const api = stateOf(dir).servers.api;
  fs.writeFileSync(path.join(dir, "module-kit", "FAIL"), "");
  await until(() => stateOf(dir).phase === "failed");
  assert.match(stateOf(dir).error, /modules: go build of module-kit failed; its log is \S+\/\.stand\/module-kit-\S+\.log/);
  assert.equal(stateOf(dir).servers.api.pid, api.pid);
  assert.equal(groupOf((a) => w.h.docker(a), "00xapi", api), 1);
  assert.equal(runs().length, 5);

  // A module-kit that does not build fails the stand before release-files.
  await run(w, ["xrepo", "stop"]);
  const failed = await run(w, ["xrepo", "serve"]);
  assert.equal(failed.status, 1);
  assert.match(failed.err, /the stand failed: modules: go build of module-kit failed; its log is \S+\/\.stand\/module-kit-\S+\.log/);
  assert.equal(runs().length, 5);
});

test("without a clone of module-kit, release-files runs on the module-kit of modules' container; a build that fails fails the stand before api", async (t) => {
  const w = await world(t);
  await run(w, ["xrepo", "up", "e1", "api", "app", "modules"]);
  const dir = path.join(w.epics, "e1");
  const served = await run(w, ["xrepo", "serve"]);
  t.after(() => run(w, ["xrepo", "stop"]));
  assert.equal(served.status, 0, served.err);
  assert.deepEqual(w.calls("go").filter((c) => c.args[0] === "build"), []);
  assert.equal(JSON.parse(fs.readFileSync(path.join(dir, ".stand", "modules", "module-index.json"), "utf8")).kit, "module-kit v0.2.9");
  assert.equal(stateOf(dir).modules.module_kit, "pinned");
  await run(w, ["xrepo", "stop"]);

  w.deps.env.XREPO_TEST_MODULES_FAIL = "1";
  t.after(() => delete w.deps.env.XREPO_TEST_MODULES_FAIL);
  const failed = await run(w, ["xrepo", "serve"]);
  assert.equal(failed.status, 1);
  assert.match(failed.err, /the stand failed: modules: just release-files failed; its log is \S+\/\.stand\/modules-\S+\.log/);
  assert.match(fs.readFileSync(/its log is (\S+\/modules-\S+\.log)/.exec(failed.err)[1], "utf8"), /modules\/x: refused/);
  // The modules laid before stay; api did not start on them again.
  assert.equal(w.calls("just").filter((c) => c.recipe === "dev-app").length, 1);
});

test("with a clone of widgets, api's modules carry its bundles: laid in a tree of the stand's, the clone of modules left as it is, and built again at a change of widgets", async (t) => {
  const w = await world(t);
  await run(w, ["xrepo", "up", "e1", "api", "app", "modules", "widgets"]);
  const dir = path.join(w.epics, "e1");
  const clone = path.join(dir, "modules");
  write(clone, { "modules/olympiad-tasks-1/eval/case.yaml": "id: x\n" });
  const before = git(clone, ["status", "--porcelain", "--ignored"]);
  const index = () => JSON.parse(fs.readFileSync(path.join(dir, ".stand", "modules", "module-index.json"), "utf8"));
  const served = await run(w, ["xrepo", "serve"]);
  t.after(() => run(w, ["xrepo", "stop"]));
  assert.equal(served.status, 0, served.err);
  assert.equal(index().cards, "widgets v0.0.0: widgets first");
  assert.deepEqual([stateOf(dir).modules.module_kit, stateOf(dir).modules.widgets], ["pinned", "clone"]);
  const runs = () => w.calls("just").filter((c) => ["release-files", "dev-app"].includes(c.recipe)).map((c) => [path.relative(dir, c.cwd), c.recipe, ...c.args]);
  const tree = path.join(".stand", "tree", "modules");
  assert.deepEqual(runs(), [["widgets", "release-files", "v0.0.0", ""], [tree, "release-files", "v0.0.0", ""], ["api", "dev-app"]]);
  // The clone keeps the bundles of the release it pins, and the tree has no eval/.
  assert.equal(git(clone, ["status", "--porcelain", "--ignored"]), before);
  assert.equal(fs.readFileSync(path.join(clone, "modules/olympiad-tasks-1/widgets/cards.html"), "utf8"), "widgets v0.3.0\n");
  assert.ok(!fs.existsSync(path.join(dir, tree, "modules/olympiad-tasks-1/eval")));

  // What the build of widgets writes changes nothing; its sources build the modules anew.
  await pause(2500);
  assert.equal(stateOf(dir).restarts, 0);
  fs.writeFileSync(path.join(dir, "widgets", "tree.txt"), "widgets second\n");
  await until(() => stateOf(dir).restarts === 1 && stateOf(dir).phase === "ready");
  assert.equal(index().cards, "widgets v0.0.0: widgets second");

  // A file of widgets that modules keeps and the clone of widgets does not build stops the job.
  write(clone, { "modules/olympiad-tasks-1/widgets/gone.html": "old\n" });
  await until(() => stateOf(dir).phase === "failed");
  assert.match(stateOf(dir).error, /modules: just release-files failed; its log is \S+\/modules-\S+\.log/);
  assert.match(fs.readFileSync(/its log is (\S+\/modules-\S+\.log)/.exec(stateOf(dir).error)[1], "utf8"), /the clone of widgets builds no gone\.html, which modules keeps as modules\/olympiad-tasks-1\/widgets\/gone\.html/);
});

test("a stop ends the job of the modules that runs, in its container, and so does its time-out", async (t) => {
  const w = await world(t);
  await run(w, ["xrepo", "up", "e1", "api", "app", "modules"]);
  const dir = path.join(w.epics, "e1");
  fs.writeFileSync(path.join(dir, ".stand", "stand.json"), JSON.stringify({ ports: w.ports }));
  const env = { ...w.deps.env, XREPO_TEST_MODULES_SLOW: "1" };
  const options = { program: w.deps.dockerProgram, env, hostname: "aaaa1111", step: 50, wait: 5 };
  const job = path.join(dir, ".stand", "modules.pid");
  const docker = (a) => w.h.docker(a);

  const stand = runStand(dir, options);
  stand.ready.catch(() => {});
  let record;
  try {
    await until(() => (record = readPid(job)));
  } finally {
    await stand.stop();
  }
  assert.equal(stand.state.phase, "stopped");
  assert.equal(stand.state.servers.api, undefined);
  await until(() => !fs.existsSync(job));
  assert.equal(groupOf(docker, "60xmodules", record), 0);

  const late = runStand(dir, { ...options, readyMs: 300 });
  try {
    await assert.rejects(late.ready, /modules: just release-files ran past 0\.005 minutes, and is stopped; its log is \S+\/modules-\S+\.log/);
  } finally {
    await late.stop();
  }
  assert.equal(late.state.phase, "failed");
  assert.ok(!fs.existsSync(job));
  assert.equal(w.calls("just").filter((c) => c.recipe === "dev-app").length, 0);
});
