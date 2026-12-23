// The gate as released: a repository whose upstream the epic changed is gated on a copy of its
// clone pinned to that upstream's next release, the release built here from the upstream's clone
// by its own recipe release-files — what ship's pin does once the release is out, played before
// the first pull request, so that what the pin breaks shows at the gate and not an hour into the
// ship. The clone stays as it is; the copy is .stand/released/<repo>, the upstream's files
// .stand/local/<upstream>/<key>/files.
//
// A copy is a clone of the clone, not a worktree: git does not recommend several checkouts of a
// superproject, and spec is a submodule. Its spec/ is a clone of the clone of spec, which nothing
// updates from GitHub. The files built here are not signed: a recipe that wants a signature beside
// a file finds a stand-in that no verifier takes, and the gate allows each refusal of a file built
// here by its message, in the copy alone. Go's modules stay replaced by the go.work, as in the clone.
//
// A pin that lays a tool its container installs — module-kit's CLI and canvas's generator, in
// modules — lays it in a toolbox of the gate, .stand/tools-<repo>/, which the copy's recipes meet
// before the container's own, so that a gate leaves the container on the tools its Dockerfile pins.

import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { byCodeUnits } from "../shared.mjs";
import { GATES, shellQuote, specLinkOf } from "./gate.mjs";
import { matches, PINS, pinsOf } from "./pins.mjs";
import { changedOf, dependsOn, NPM_OF, releasedBy, retag, specTagOf } from "./ship.mjs";
import { STAND, stamp } from "./stand.mjs";
import { containerId, docker, exclude, git, goWorkOf, laidOf, markOf, pinnedOf, SPEC_PIN, UNPACK } from "./xrepo.mjs";

const MINUTE = 60_000;
const BUILD_MS = 45 * MINUTE;
// What a stand-in signature holds: no verifier takes it, and its refusal reads as below.
export const STAND_IN = `${JSON.stringify({ mediaType: "xrepo/local-release", note: "built by xrepo's gate, not signed" })}\n`;
const REGISTRY = "https://registry.npmjs.org/";

// The edges a copy does not play, by the dependent and the upstream, and why: ship gates the
// dependent again once the real pin is made.
export const UNREHEARSED = {
  api: { modules: "pin-modules downloads the release of modules by its tag from GitHub itself" },
  modules: { sim: "pin-sim reads the release's tag from GitHub" },
  widgets: { spec: "pin-spec downloads the release of spec by its tag from GitHub itself" },
};

// The tools of a repository's container that a recipe of its pins lays anew, by the repository: the
// upstreams that release them; seed, which copies the container's own into the toolbox $1, where
// the user may write, so that a tool whose upstream is not played stays the pinned one; and vars,
// by which the repository's recipes, the pins' among them, take the toolbox's.
export const TOOLS = {
  modules: {
    upstreams: ["module-kit", "canvas"],
    seed: 'set -e; mkdir -p "$1/bin" "$1/canvas"; cp -- "$(command -v module-kit)" "$1/bin/module-kit"; cp -R -- "${CANVAS_LIB:-/usr/local/lib/canvas}/." "$1/canvas/"',
    vars: (box) => `export PATH=${shellQuote(path.join(box, "bin"))}:"$PATH" CANVAS_LIB=${shellQuote(path.join(box, "canvas"))}; `,
  },
};

const readJson = (file) => {
  try {
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch {
    return null;
  }
};

const inContainer = (deps, repo, workdir, script, args = [], timeout = 30 * MINUTE) =>
  docker(deps, ["exec", "--user", "vscode", "--workdir", workdir, containerId(repo, deps), "bash", "-lc", script, "bash", ...args], { timeout });

// The packages a clone's package.json names.
const namedOf = (clone) => {
  const manifest = readJson(path.join(clone, "package.json")) ?? {};
  return { ...manifest.dependencies, ...manifest.devDependencies };
};

// Whether spec's release will give the others something: only then does ship release it first and
// pin each dependent to it.
export function specReleases(dir, deps) {
  const changed = git(deps, path.join(dir, "spec"), ["diff", "--name-only", "-z", "--no-renames", "origin/main...HEAD"]).split("\0").filter(Boolean);
  return changed.some(releasedBy);
}

// The upstreams whose next release a repository's gate plays, by the repository: each clone the epic
// changed that the repository depends on and that ship will pin it to — with a gate, not pinned
// yet, spec only where its release gives the others something, or as `place`, "first" or "last",
// says for the ship to come —, by an edge a copy plays beyond what the clone's gate has: of spec, a recipe of the repository's pins or the files of parts/ — its
// submodule the gate aligns in the clone, its packages the wiring lays at the next version —; of a
// library, its npm package or a recipe of the pins.
export function rehearsalOf(dir, repos, changed, deps, place = null) {
  const pinned = pinnedOf(dir);
  const spec = changed.includes("spec") && (place ? place === "first" : specReleases(dir, deps));
  return Object.fromEntries(
    repos.map((repo) => {
      // Its documents alone are gated, as infra's, and no pin of an upstream touches them.
      if (!GATES[repo]?.length) return [repo, []];
      const clone = path.join(dir, repo);
      let on;
      let pins;
      try {
        on = dependsOn(dir, repo);
        pins = pinsOf(clone);
      } catch {
        // A .github/pins.json against its schema: the clone is gated as it is, and ship stops its node.
        return [repo, []];
      }
      const named = namedOf(clone);
      const parts = () => git(deps, clone, ["ls-files", "--", "parts"]).trim() !== "";
      const ups = changed.filter((u) => u !== repo && on.has(u) && GATES[u] && !pinned[u] && !UNREHEARSED[repo]?.[u]).filter((u) => (u === "spec" ? spec && (Boolean(pins.spec) || parts()) : Boolean(pins[u]) || (NPM_OF[u] ?? []).some((n) => Object.hasOwn(named, n))));
      return [repo, ups.sort((a, b) => (a === "spec" ? -1 : b === "spec" ? 1 : byCodeUnits(a, b)))];
    }),
  );
}

// The version the next release of a clone takes, by spec's recipe and the line of its own release
// workflow; null where its head is released already.
export function versionOf(dir, repo, deps) {
  const script = repo === "spec" ? "just release-version" : "just -f spec/justfile release-version HEAD .github/workflows/release.yml";
  const out = inContainer(deps, repo, path.join(dir, repo), script, [], 10 * MINUTE);
  return /^version=(v\d+\.\d+\.\d+)$/m.exec(out)?.[1] ?? null;
}

// The file of the release before that a library's release-files takes, as the shared release gives
// it: the one its release workflow names by previous-file.
function previousFileOf(clone) {
  try {
    return /^[ \t]*previous-file:[ \t]*["']?([\w.-]+)["']?[ \t]*$/m.exec(fs.readFileSync(path.join(clone, ".github", "workflows", "release.yml"), "utf8"))?.[1] ?? null;
  } catch {
    return null;
  }
}

// That file of the newest release on GitHub, verified as the shared release verifies it, or null
// at the first release, which GitHub tells by a 404 alone: any other failure is no first release.
function previousOf(dir, repo, name, folder, deps) {
  let tag;
  try {
    tag = JSON.parse(deps.gh(["api", "--", `repos/altnovatrail/${repo}/releases/latest`])).tag_name;
  } catch (error) {
    if (/\(HTTP 404\)/.test(error.message)) return null;
    throw new Error(`${repo}: its latest release on GitHub, whose ${name} its release takes, could not be read: ${error.message.split("\n").at(-1)}`);
  }
  fs.mkdirSync(folder, { recursive: true });
  try {
    deps.gh(["release", "download", tag, "-R", `altnovatrail/${repo}`, "--dir", folder, "--clobber", "--pattern", name, "--pattern", `${name}.sigstore.json`]);
    inContainer(deps, repo, path.join(dir, repo), 'just -f spec/justfile release-verify "$1" "$2" "$3"', [repo, tag, path.join(folder, name)]);
  } catch (error) {
    throw new Error(`${repo}: ${name} of its release ${tag}, which its next release takes, could not be downloaded and verified: ${error.message.split("\n").at(-1)}`);
  }
  return path.join(folder, name);
}

// The go.work of a Go clone with its paths whole, for a tree that lies elsewhere, or null: its
// release needs the epic's spec, which its go.mod names at a tag to come. A clone it replaces a
// module with has to be clean, as the release is built from commits.
function workOf(dir, repo, deps) {
  const work = goWorkOf(dir, repo, new Set(Object.keys(pinnedOf(dir))));
  if (!work) return null;
  const from = [...new Set([...work.matchAll(/=> \.\.\/([^/\s]+)/g)].map((m) => m[1]))];
  for (const other of from) {
    if (git(deps, path.join(dir, other), ["status", "--porcelain", "--ignore-submodules=all"]).trim()) throw new Error(`${repo}: its release is built here on ${other}, which has changes not committed`);
  }
  return { text: work.replaceAll("=> ../", `=> ${dir}/`), heads: from.map((other) => `${other}=${git(deps, path.join(dir, other), ["rev-parse", "HEAD"]).trim()}`) };
}

// The key of a clone's release built here: its head, spec's, those of the clones its go.work names,
// the packages the wiring laid in it and the version. Built once for each.
function keyOf(dir, repo, version, work, deps) {
  const clone = path.join(dir, repo);
  const laid = laidOf(clone).map((name) => `${name}=${markOf(clone, name)}`);
  const parts = [git(deps, clone, ["rev-parse", "HEAD"]).trim(), git(deps, path.join(dir, "spec"), ["rev-parse", "HEAD"]).trim(), ...(work?.heads ?? []), ...laid, version];
  return createHash("sha256").update(parts.join("\n")).digest("hex").slice(0, 16);
}

// A clone's next release built here, by its own recipe release-files: spec's from its commit, as
// its release does; another's in its container on git archive of its head with the clone's
// node_modules, the wiring's packages among them, and its go.work, as the shared release builds on
// the commit's tree.
// { version, files, head }, or null where the head is released already.
export function releaseLocal(dir, repo, deps) {
  const clone = path.join(dir, repo);
  const version = versionOf(dir, repo, deps);
  if (!version) return null;
  const head = git(deps, clone, ["rev-parse", "HEAD"]).trim();
  const work = workOf(dir, repo, deps);
  const base = path.join(dir, STAND, "local", repo, keyOf(dir, repo, version, work, deps));
  const files = path.join(base, "files");
  if (fs.existsSync(path.join(base, "done"))) return { version, files, head };
  fs.rmSync(base, { recursive: true, force: true });
  fs.mkdirSync(base, { recursive: true });
  const log = path.join(dir, STAND, `local-${repo}-${stamp(deps.now())}.log`);
  const name = repo === "spec" ? null : previousFileOf(clone);
  const previous = name ? previousOf(dir, repo, name, path.join(base, "previous"), deps) : null;
  try {
    if (repo === "spec") {
      inContainer(deps, repo, clone, 'just release-files HEAD "$1" "$2" > "$3" 2>&1', [files, version, log], BUILD_MS);
    } else {
      const tree = path.join(base, repo);
      const script = [
        "set -euo pipefail",
        'clone=$1; tree=$2; log=$3; work=$4; shift 4',
        'mkdir -p "$tree"',
        'git -c core.hooksPath=/dev/null -c core.fsmonitor=false archive --format=tar HEAD | tar -x -C "$tree"',
        '[ ! -d node_modules ] || cp -a --reflink=auto node_modules "$tree/node_modules"',
        'cd "$tree"',
        '[ -z "$work" ] || printf "%s" "$work" > go.work',
        'just release-files "$@" > "$log" 2>&1',
      ].join("\n");
      inContainer(deps, repo, clone, script, [clone, tree, log, work?.text ?? "", version, ...(previous ? [previous] : [])], BUILD_MS);
      fs.renameSync(path.join(tree, "dist"), files);
      fs.rmSync(tree, { recursive: true, force: true });
    }
  } catch (error) {
    throw new Error(`${repo}: its release ${version} could not be built here; its log is ${log}: ${error.message.split("\n").at(-1)}`);
  }
  fs.writeFileSync(path.join(base, "done"), `${version}\n`);
  return { version, files, head };
}

// The copy of a clone at its head, .stand/released/<repo>: its origin/main the clone's, from which
// patchcov counts; what git ignores in the clone — node_modules, a local configuration, the wiring's
// packages —, but the go.work and the coverage, copied by its container; the go.work written anew
// with its paths whole, as the copy lies elsewhere; its spec/ a clone of the clone of spec at its
// head, as the gate aligns the clone's.
export function copyOf(dir, repo, deps) {
  const clone = path.join(dir, repo);
  const copy = path.join(dir, STAND, "released", repo);
  if (fs.existsSync(copy)) inContainer(deps, repo, dir, 'rm -rf "$1"', [copy]);
  fs.mkdirSync(path.dirname(copy), { recursive: true });
  const head = git(deps, clone, ["rev-parse", "HEAD"]).trim();
  git(deps, dir, ["clone", "--quiet", "--local", "--no-checkout", clone, copy]);
  git(deps, copy, ["checkout", "--quiet", "--detach", head]);
  git(deps, copy, ["fetch", "--quiet", clone, "+refs/remotes/origin/main:refs/remotes/origin/main"]);
  // A clone does not take the source's info/exclude, where the wiring hides what it lays.
  const excluded = path.join(clone, ".git", "info", "exclude");
  if (fs.existsSync(excluded)) fs.copyFileSync(excluded, path.join(copy, ".git", "info", "exclude"));
  const ignored = git(deps, clone, ["ls-files", "-z", "--others", "--ignored", "--exclude-standard", "--directory"])
    .split("\0")
    .filter(Boolean)
    .map((p) => p.replace(/\/$/, ""))
    .filter((p) => !["go.work", "go.work.sum", "coverage", "spec"].includes(p));
  if (ignored.length) inContainer(deps, repo, clone, 'copy=$1; shift; for p in "$@"; do mkdir -p "$copy/$(dirname "$p")"; cp -a --reflink=auto "$p" "$copy/$p"; done', [copy, ...ignored]);
  const work = path.join(clone, "go.work");
  if (fs.existsSync(work)) {
    fs.writeFileSync(path.join(copy, "go.work"), fs.readFileSync(work, "utf8").replace(/=>([ \t]+)\.\.\//g, `=>$1${dir}/`));
    exclude(copy, ["go.work", "go.work.sum"]);
  }
  if (specLinkOf(deps, copy)) {
    fs.rmSync(path.join(copy, "spec"), { recursive: true, force: true });
    git(deps, copy, ["clone", "--quiet", "--local", "--no-checkout", path.join(dir, "spec"), "spec"]);
    git(deps, path.join(copy, "spec"), ["checkout", "--quiet", "--detach", git(deps, path.join(dir, "spec"), ["rev-parse", "HEAD"]).trim()]);
  }
  return copy;
}

// The files of a release built here that a pin of the dependent names, in .stand/released-<dependent>-<repo>/,
// as ship's pin lays those of a release: each with a stand-in beside it where the release signs
// each file — spec's —, else with the release's SHA256SUMS and a stand-in of its signature. A name
// of the pins that matches no file of the release stops the pin, as it stops ship's.
function stageLocal(dir, dependent, repo, wanted, built) {
  const staged = path.join(dir, STAND, `released-${dependent}-${repo}`);
  fs.rmSync(staged, { recursive: true, force: true });
  fs.mkdirSync(staged, { recursive: true });
  const listed = fs.readdirSync(built.files).filter((n) => !n.endsWith(".sigstore.json"));
  const missing = wanted.filter((file) => !listed.some((name) => matches(file, name)));
  if (missing.length) throw new Error(`${dependent}: the release ${repo} ${built.version} built here holds no file named ${missing.join(", ")}, which its ${PINS} names`);
  const names = listed.filter((name) => wanted.some((file) => matches(file, name)));
  if (repo !== "spec" && fs.existsSync(path.join(built.files, "SHA256SUMS"))) names.push("SHA256SUMS");
  for (const name of new Set(names)) {
    fs.copyFileSync(path.join(built.files, name), path.join(staged, name));
    if (repo === "spec" || name === "SHA256SUMS") fs.writeFileSync(path.join(staged, `${name}.sigstore.json`), STAND_IN);
  }
  return staged;
}

// A file's contents, or null where it is missing: read at once, not after a check that it exists,
// which another container writing the folder could make wrong in between.
function readOrNull(file, encoding) {
  try {
    return fs.readFileSync(file, encoding);
  } catch (error) {
    if (error.code === "ENOENT") return null;
    throw error;
  }
}

// node_modules/.installed-from with each sum of its lines, as sha256sum writes them, of the files
// now: the recipe of install then takes node_modules for installed from package.json and the lock
// file the pin wrote, and runs no npm ci, which would look for a release not yet published.
function restamp(copy) {
  const file = path.join(copy, "node_modules", ".installed-from");
  const text = readOrNull(file, "utf8");
  if (text === null) throw new Error(`${path.basename(copy)}: node_modules holds no .installed-from: its recipe of install would install anew from the registry`);
  const stamped = text.replace(/^[0-9a-f]{64}(\s+\*?)(\S+)$/gm, (line, gap, name) => {
    const bytes = readOrNull(path.join(copy, name));
    return bytes === null ? line : `${createHash("sha256").update(bytes).digest("hex")}${gap}${name}`;
  });
  fs.writeFileSync(file, stamped);
}

// A package of a release built here laid in the copy: its archive over node_modules, as
// the wiring lays one, and package.json and the lock file at its version, as npm install writes
// them, with the archive's integrity.
function layPackage(deps, copy, dependent, name, built) {
  const short = name.split("/")[1];
  const number = built.version.slice(1);
  const archive = path.join(built.files, `altnovatrail-${short}-${number}.tgz`);
  if (!fs.existsSync(archive)) throw new Error(`${dependent}: the release built here holds no ${path.basename(archive)}, the package ${name} its package.json names`);
  docker(deps, ["exec", "--user", "vscode", "--workdir", copy, containerId(dependent, deps), "bash", "-c", UNPACK, "bash", path.join(copy, "node_modules", name), archive, `local ${built.version}`]);
  const manifest = JSON.parse(fs.readFileSync(path.join(copy, "package.json"), "utf8"));
  for (const k of ["dependencies", "devDependencies"]) if (manifest[k]?.[name]) manifest[k][name] = number;
  fs.writeFileSync(path.join(copy, "package.json"), `${JSON.stringify(manifest, null, 2)}\n`);
  const lockFile = path.join(copy, "package-lock.json");
  const lock = readJson(lockFile);
  if (lock?.packages) {
    const key = `node_modules/${name}`;
    lock.packages[key] = { ...lock.packages[key], version: number, resolved: `${REGISTRY}${name}/-/${short}-${number}.tgz`, integrity: `sha512-${createHash("sha512").update(fs.readFileSync(archive)).digest("base64")}` };
    if (lock.packages[""]) for (const k of ["dependencies", "devDependencies"]) if (lock.packages[""][k]?.[name]) lock.packages[""][k][name] = number;
    fs.writeFileSync(lockFile, `${JSON.stringify(lock, null, 2)}\n`);
  }
}

// The toolbox of a dependent, seeded anew with its container's own tools, where one of the upstreams
// played releases a tool: what goes before the copy's recipes, else nothing.
function toolbox(dir, dependent, upstreams, deps) {
  const tools = TOOLS[dependent];
  if (!tools?.upstreams.some((up) => upstreams.includes(up))) return "";
  const box = path.join(dir, STAND, `tools-${dependent}`);
  fs.rmSync(box, { recursive: true, force: true });
  try {
    inContainer(deps, dependent, dir, tools.seed, [box]);
  } catch (error) {
    throw new Error(`${dependent}: the tools its container installs could not be copied to ${box}: ${error.message.split("\n").at(-1)}`);
  }
  return tools.vars(box);
}

// One upstream's release built here pinned in the copy, as ship's pin does it with the release's:
// spec's submodule at its head, tagged with the version, the files of parts/ from spec's files
// with a stand-in beside each, and the lines that name its tag; its npm packages, spec's too, as a
// repository's tests may hold package.json to the tag its recipe wrote; the recipe the copy's pins
// name, on the files built here; a commit, signed off. A change outside what the pin commits stops
// it, as it stops ship's.
function pinLocal(dir, copy, dependent, repo, built, vars, deps) {
  const tag = built.version;
  const named = namedOf(copy);
  let mod = null;
  try {
    mod = fs.readFileSync(path.join(copy, "go.mod"), "utf8");
  } catch {
    // no Go here
  }
  const files = [];
  const before = repo === "spec" ? specTagOf(deps, copy, mod, named) : null;
  if (repo === "spec" && specLinkOf(deps, copy)) {
    git(deps, path.join(copy, "spec"), ["tag", "--force", tag]);
    files.push("spec");
  }
  if (repo === "spec" && before !== tag) {
    for (const tracked of git(deps, copy, ["ls-files", "--", "parts"]).split("\n").filter((f) => f && !f.endsWith(".sigstore.json"))) {
      const from = path.join(built.files, path.basename(tracked));
      if (!fs.existsSync(from)) continue;
      fs.copyFileSync(from, path.join(copy, tracked));
      files.push(tracked);
      if (fs.existsSync(path.join(copy, `${tracked}.sigstore.json`))) {
        fs.writeFileSync(path.join(copy, `${tracked}.sigstore.json`), STAND_IN);
        files.push(`${tracked}.sigstore.json`);
      }
    }
  }
  const names = (NPM_OF[repo] ?? []).filter((n) => Object.hasOwn(named, n));
  for (const name of names) layPackage(deps, copy, dependent, name, built);
  if (names.length) {
    restamp(copy);
    files.push("package.json", "package-lock.json");
  }
  const own = pinsOf(copy)[repo] ?? null;
  if (own) {
    const folder = stageLocal(dir, dependent, repo, own.files ?? [], built);
    try {
      inContainer(deps, dependent, copy, `${vars}just "$1" "$2" "$3"`, [own.recipe, tag, folder]);
    } catch (error) {
      throw new Error(`${dependent}: just ${own.recipe} ${tag} failed on the release built here: ${error.message.split("\n").at(-1)}`);
    }
    files.push(...own.paths);
  }
  if (before && before !== tag) files.push(...retag(copy, before, tag));
  const outside = changedOf(deps, copy).filter((f) => !files.some((p) => f === p || f.startsWith(`${p}/`)));
  if (outside.length) throw new Error(`${dependent}: the pin of ${repo} ${tag} built here wrote ${outside.join(", ")}, outside what it commits${own ? ` and the paths its ${PINS} names` : ""}`);
  git(deps, copy, ["add", "--", ...[...new Set(files)].filter((f) => fs.existsSync(path.join(copy, f)) || git(deps, copy, ["ls-files", "--", f]).trim())]);
  if (!git(deps, copy, ["diff", "--cached", "--name-only"]).trim()) return null;
  git(deps, copy, [...(deps.identity ?? ["-c", "user.name=xrepo", "-c", "user.email=xrepo@localhost"]), "commit", "--quiet", "--signoff", "-m", `Pin ${repo} ${tag}, built here\n\nxrepo gate: ${repo}'s next release, built from its clone, as ship will pin it.`]);
  return git(deps, copy, ["rev-parse", "HEAD"]).trim();
}

const escape = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// The failures the copy's gate allows, by the last line a recipe's log ends with: a refusal of a
// file or package built here, which has no signature and no release on GitHub or npm yet; and,
// for a Go repository whose submodule spec moved, the check of the pin of spec, as go.mod keeps the
// tag before. Whatever a recipe runs after that refusal waits for ship's gate after the real pin.
export function localGuards(built, goRepository) {
  const pairs = Object.entries(built);
  const packages = pairs.flatMap(([repo, b]) => (NPM_OF[repo] ?? []).map((name) => `${escape(name)}/-/${escape(name.split("/")[1])}-${escape(b.version.slice(1))}`)).join("|") || "(?!)";
  const releases = pairs.map(([repo, b]) => `${escape(repo)}/releases/download/${escape(b.version)}`).join("|");
  const guards = [
    { kind: "any", name: "a signature of a file built here", why: "a stand-in lies beside each file built here, and release-verify refuses it", pattern: /^release-verify: the bundle is no Sigstore bundle: invalid bundle$/ },
    { kind: "any", name: "a package built here, not on npm yet", why: "release-verify-npm downloads the package from the registry", pattern: new RegExp(`^release-verify: ${escape(REGISTRY)}(?:${packages})\\.tgz answered HTTP 404$`) },
    { kind: "any", name: "a release built here, not on GitHub yet", why: "the recipe downloads the release's files from GitHub", pattern: new RegExp(`^_fetch: https://github\\.com/altnovatrail/(?:${releases})/\\S+ answers 404$`) },
  ];
  if (goRepository && built.spec) guards.push({ kind: "ci-lint", name: "just ci-lint: the pin of spec, built here", why: "the submodule spec is at the version built here, go.mod at the tag before", pattern: SPEC_PIN });
  return guards;
}

// The copy of a repository pinned to its upstreams' releases built here: { copy, released, guards,
// vars }, released by upstream its head and version, vars what goes before each of its recipes. An
// upstream whose head is released already is left out; none left, null.
export function rehearse(dir, repo, upstreams, deps, builds = new Map()) {
  const built = {};
  for (const up of upstreams) {
    if (!builds.has(up)) {
      try {
        builds.set(up, releaseLocal(dir, up, deps));
      } catch (error) {
        builds.set(up, error);
      }
    }
    const b = builds.get(up);
    if (b instanceof Error) throw b;
    if (b) built[up] = b;
  }
  if (!Object.keys(built).length) return null;
  const copy = copyOf(dir, repo, deps);
  const vars = toolbox(dir, repo, Object.keys(built), deps);
  for (const [up, b] of Object.entries(built)) pinLocal(dir, copy, repo, up, b, vars, deps);
  return { copy, vars, released: Object.fromEntries(Object.entries(built).map(([up, b]) => [up, { head: b.head, version: b.version }])), guards: localGuards(built, fs.existsSync(path.join(copy, "go.mod"))) };
}
