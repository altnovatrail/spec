// xrepo's ship, after the author's «да»: the pull requests of the repositories the epic
// changed, by the graph of their dependencies — each once all it depends on is released, beside
// any other that can go —, infra last, and spec first only where its release changes what the
// others read, else after infra; each merged on green checks and SonarCloud's word, as the
// orchestrator merges an executor's pull request; its release awaited — GitHub's, npm's and the Go
// proxy's —, and the dependents pinned to it before their own pull request, then gated again
// without the wiring, one gate at a time. Its state is .stand/ship.json, so that a ship stopped —
// by a red check, a conflict, the clock — goes on from where each node stopped.

import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { byCodeUnits } from "../shared.mjs";
import { STAND } from "./stand.mjs";
import { sync as syncOwn } from "./runs.mjs";
import { gate, gatedAt, GATES, push, specLinkOf, touchedOf } from "./gate.mjs";
import { matches, PINS, pinsOf, RELEASING } from "./pins.mjs";
import { checkRepo, clonesOf, containerId, docker, epicOf, git, laidOf, pinnedOf, REQUIRED, wireGo } from "./xrepo.mjs";

const OWNER = "altnovatrail";
const MODULE = "github.com/altnovatrail/";
// The npm packages each repository releases, and the repository each package comes from.
export const NPM_OF = { spec: ["@altnovatrail/spec", "@altnovatrail/contracts"], canvas: ["@altnovatrail/canvas"], "skill-map": ["@altnovatrail/skill-map"], widgets: ["@altnovatrail/widgets"], "picture-kit": ["@altnovatrail/picture-kit"] };
const REPO_OF = Object.fromEntries(Object.entries(NPM_OF).flatMap(([repo, names]) => names.map((n) => [n, repo])));
// A release's asset as a dependent names it: a file's basename, which goes into gh as a pattern.
const ASSET = /^\w[\w.-]*$/;
// A release's tag in its one form: no leading zero, no number past what JavaScript holds exactly.
const TAG = /^v(0|[1-9]\d{0,14})\.(0|[1-9]\d{0,14})\.(0|[1-9]\d{0,14})$/;
const MINUTE = 60_000;
// How long ship waits: for a release's files, for a pull request's checks, for a check posted late
// and for the runs of main to appear.
const RELEASE_MS = 45 * MINUTE;
const CHECKS_MS = 90 * MINUTE;
const LATE_MS = 10 * MINUTE;
const RUNS_MS = 10 * MINUTE;
// How long a head pushed reaches the pull request: GitHub names it a little after the push.
const HEAD_MS = 3 * MINUTE;
const MAIN_MS = 90 * MINUTE;
// How many times ship reruns a failure of one run of GitHub Actions, by its reason: a job no
// runner took, up to three times, five minutes apart — GitHub's shortage of runners lasts from
// minutes to hours, and beyond three a question to the author is better than a wait with no sign;
// a check left pending once its run has ended, and any other failure, once: a flake passes on
// the rerun, and a failure of the code fails again.
export const RERUNS = { runner: 3, stuck: 1, failure: 1 };
const RERUN_PAUSE_MS = 5 * MINUTE;
// How long a check may stay pending after its run has ended before ship takes it for stuck.
const STUCK_MS = 5 * MINUTE;
// The annotation GitHub puts on a job that no runner took (sources 6.5). A job cancelled by a
// person before it started has no step and no runner either, so neither tells the two apart.
const NO_RUNNER = /^The job was not acquired by Runner\b/;
const GREEN = ["success", "skipped", "neutral"];

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const pause = (deps) => sleep(deps.pollMs ?? MINUTE);
const gh = (deps, args) => deps.gh(args);
const json = (deps, args) => JSON.parse(gh(deps, args));

// A release's tag, written anew from its numbers: what goes into gh is never the command line's text.
function checkTag(tag) {
  const found = TAG.exec(tag);
  if (!found) throw new Error(`not a release's tag: ${tag}`);
  return `v${found.slice(1).map(Number).join(".")}`;
}

// The name as NovaTrail has it, not as the command line has it: only it goes into gh and git.
function releasingOf(asked) {
  const repo = RELEASING.find((r) => r === asked);
  if (repo === undefined) throw new Error(`not a repository of NovaTrail: ${asked}`);
  return repo;
}

const readText = (file) => {
  try {
    return fs.readFileSync(file, "utf8");
  } catch {
    return null;
  }
};

const readJson = (file) => {
  try {
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch {
    return null;
  }
};

const goMod = (clone) => {
  try {
    return fs.readFileSync(path.join(clone, "go.mod"), "utf8");
  } catch {
    return null;
  }
};

// A call of a shared workflow or action of .github, at a full SHA, with the comment that names its
// release: the workflow or action captured with what stands before it.
const CALL = /^([ \t]*(?:-[ \t]+)?uses:[ \t]*altnovatrail\/\.github\/[^@\s]+)@[0-9a-f]{40}(?:[ \t]+#.*)?$/gm;

// The workflows and actions of a clone that call those of .github, from the clone's root.
function callersOf(clone) {
  let files;
  try {
    files = fs.readdirSync(path.join(clone, ".github"), { recursive: true });
  } catch {
    return [];
  }
  return files.filter((f) => /\.ya?ml$/.test(f)).map((f) => path.join(".github", f)).filter((f) => (readText(path.join(clone, f)) ?? "").search(CALL) >= 0).sort(byCodeUnits);
}

// Each call of .github in a clone at the commit of its release tag, the comment at the tag; the
// files changed. All at once, those at an older release too, so that a repository stands on one.
function recall(deps, clone, tag) {
  const { sha } = json(deps, ["api", "--", `repos/${OWNER}/.github/commits/${tag}`]);
  if (!/^[0-9a-f]{40}$/.test(sha ?? "")) throw new Error(`GitHub names no commit of .github ${tag}`);
  return callersOf(clone).filter((file) => {
    const full = path.join(clone, file);
    const text = fs.readFileSync(full, "utf8");
    const next = text.replace(CALL, (_, call) => `${call}@${sha} # ${tag}`);
    if (next !== text) fs.writeFileSync(full, next);
    return next !== text;
  });
}

// The repositories of NovaTrail a clone depends on: by its go.mod, its package.json, its
// submodule spec, its calls of .github's workflows and, unless pins is false, its
// .github/pins.json. spec's own calls are left to Dependabot: .github depends on spec by its
// submodule, and the two would wait for each other.
export function dependsOn(dir, repo, pins = true) {
  const clone = path.join(dir, repo);
  const on = new Set();
  for (const [, module] of (goMod(clone) ?? "").matchAll(REQUIRED)) on.add(module.slice(MODULE.length).split("/")[0]);
  const manifest = readJson(path.join(clone, "package.json")) ?? {};
  for (const name of Object.keys({ ...manifest.dependencies, ...manifest.devDependencies })) if (REPO_OF[name]) on.add(REPO_OF[name]);
  if (fs.existsSync(path.join(clone, ".gitmodules")) && /path\s*=\s*spec\s*$/m.test(fs.readFileSync(path.join(clone, ".gitmodules"), "utf8"))) on.add("spec");
  if (repo !== "spec" && callersOf(clone).length) on.add(".github");
  if (pins) for (const source of Object.keys(pinsOf(clone))) on.add(source);
  on.delete(repo);
  return on;
}

// What a clone depends on as far as it can be read: a .github/pins.json against its schema leaves
// out the sources it names, and ship stops that node alone on it before anything of it runs.
function readableOf(dir, repo) {
  try {
    return dependsOn(dir, repo);
  } catch {
    return dependsOn(dir, repo, false);
  }
}

// The error of a clone's .github/pins.json, or null.
function pinsErrorOf(dir, repo) {
  try {
    pinsOf(path.join(dir, repo));
    return null;
  } catch (error) {
    return error;
  }
}

// What spec's release gives the others, by its packers: the Go module of the package spec, with the
// parts it embeds and the packages of the types, and that of the contracts; the npm packages of the
// types, with the widget protocol's files, and of the contracts, with the runtime tools/package.json
// pins; the parts' archives; LICENSE in each; and the packers' own code. A folder ends in /, a root
// file of Go code that is no test is one too. A test holds the list to the packers.
export const SPEC_RELEASED = ["LICENSE", "go.mod", "format/", "admission/", "deployment/", "legal/", "consent-age/", "export/", "widget-protocol/", "types/", "contracts/", "tools/package.json", "tools/npm-package.mjs", "tools/types/npm.mjs", "tools/types/npm/", "tools/contracts/npm.mjs", "tools/contracts/npm/", "tools/release/files.mjs"];
export const releasedBy = (file) => SPEC_RELEASED.some((p) => (p.endsWith("/") ? file.startsWith(p) : file === p)) || (/^[^/]+\.go$/.test(file) && !file.endsWith("_test.go"));

// The files the epic changed in spec, from main, that its release gives the others: none, and spec
// ships last, as no dependent needs its new release.
function specReleasedOf(dir, deps) {
  const changed = git(deps, path.join(dir, "spec"), ["diff", "--name-only", "-z", "--no-renames", "origin/main...HEAD"]).split("\0").filter(Boolean);
  return changed.filter(releasedBy);
}

// The repositories in the order of their dependencies among themselves, spec first, each other in
// the order of its name once all it depends on is before it; infra last, the deployment, or, with
// spec last, before spec, which then waits for every other and none waits for it.
export function orderOf(dir, repos, spec = "first") {
  const last = spec === "last" && repos.includes("spec");
  const left = new Set(repos.filter((r) => !last || r !== "spec"));
  const order = [];
  while (left.size) {
    const ready = [...left].filter((r) => r !== "infra" || left.size === 1).filter((r) => ![...readableOf(dir, r)].some((d) => left.has(d) && d !== r));
    if (!ready.length) throw new Error(`the repositories depend on each other in a circle: ${[...left].join(", ")}`);
    const next = ready.includes("spec") ? "spec" : ready.sort(byCodeUnits)[0];
    order.push(next);
    left.delete(next);
  }
  return last ? [...order, "spec"] : order;
}

// The Go modules a repository releases at a tag: spec's root and its contracts, another's root by
// its go.mod at the tag.
function goModulesOf(repo, tag, deps) {
  if (repo === "spec") return [`${MODULE}spec`, `${MODULE}spec/contracts`];
  let text;
  try {
    text = gh(deps, ["api", "-H", "Accept: application/vnd.github.raw", "--", `repos/${OWNER}/${repo}/contents/go.mod?ref=${tag}`]);
  } catch {
    return [];
  }
  const module = /^module\s+(\S+)/m.exec(text)?.[1];
  return module ? [module] : [];
}

// The body of an answer 200, as JSON or as true, or null: each body is read to its end and the
// timer cleared, so that neither holds the process once its work is done.
async function fetchOk(deps, url, { asJson = false } = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 60_000);
  try {
    const response = await (deps.fetch ?? fetch)(url, { signal: controller.signal });
    const body = asJson ? await response.json() : await response.arrayBuffer();
    return response.ok ? (asJson ? body : true) : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

// Waits until a release's files are where its dependents take them from: the release on GitHub, not
// a draft; each npm package's version and its archive, which comes later than the version's entry
// (the step of spec's release.yml that publishes to npm waits for the same);
// each Go module on the proxy — asked only once the tag is on GitHub, since the proxy remembers a
// module it did not find for half an hour.
export async function waitRelease(asked, named, deps) {
  checkRepo(asked);
  const tag = checkTag(named);
  const repo = releasingOf(asked);
  const deadline = deps.now().getTime() + (deps.releaseMs ?? RELEASE_MS);
  const state = { repo, tag, release: false, npm: Object.fromEntries((NPM_OF[repo] ?? []).map((n) => [n, false])), go: null };
  for (;;) {
    if (!state.release) {
      try {
        state.release = json(deps, ["api", "--", `repos/${OWNER}/${repo}/releases/tags/${tag}`]).draft === false;
      } catch {
        // not yet
      }
    }
    if (state.release && state.go === null) state.go = Object.fromEntries(goModulesOf(repo, tag, deps).map((m) => [m, false]));
    for (const name of Object.keys(state.npm).filter((n) => !state.npm[n])) {
      const tarball = (await fetchOk(deps, `https://registry.npmjs.org/${name}/${tag.slice(1)}`, { asJson: true }))?.dist?.tarball;
      state.npm[name] = Boolean(tarball && (await fetchOk(deps, tarball)));
    }
    for (const module of Object.keys(state.go ?? {}).filter((m) => !state.go[m])) {
      state.go[module] = Boolean(await fetchOk(deps, `https://proxy.golang.org/${module.replace(/[A-Z]/g, (c) => `!${c.toLowerCase()}`)}/@v/${tag}.info`));
    }
    if (state.release && state.go && Object.values(state.npm).every(Boolean) && Object.values(state.go).every(Boolean)) return state;
    if (deps.now().getTime() > deadline) throw new Error(`${repo} ${tag}: not all its files came in ${(deps.releaseMs ?? RELEASE_MS) / MINUTE} minutes: ${JSON.stringify(state)}`);
    await pause(deps);
  }
}

const inContainer = (deps, repo, clone, env, script, args = []) =>
  docker(deps, ["exec", "--user", "vscode", "--workdir", clone, ...Object.entries(env).flatMap(([k, v]) => ["--env", `${k}=${v}`]), containerId(repo, deps), "bash", "-lc", script, "bash", ...args], { timeout: 30 * MINUTE });

// The packages of names, every one by default, laid over node_modules by up, and the stamp that
// keeps _install from npm ci, gone: the next install takes the packages of the lock file.
export function unwireNpm(dir, repo, names) {
  const clone = path.join(dir, repo);
  const laid = laidOf(clone, names);
  for (const name of laid) fs.rmSync(path.join(clone, "node_modules", name), { recursive: true, force: true });
  if (laid.length) fs.rmSync(path.join(clone, "node_modules", ".installed-from"), { force: true });
  return laid.length > 0;
}

// The tag of spec a clone is on before the pin: its go.mod's, its package.json's, its justfile's
// spec_tag, or the tag of the commit its submodule's link names — not the submodule's working tree,
// which the gate moved to the clone of spec.
export function specTagOf(deps, clone, mod, named) {
  const go = mod ? /^[ \t]*(?:require[ \t]+)?github\.com\/altnovatrail\/spec[ \t]+(v\S+)/m.exec(mod)?.[1] : null;
  if (go) return go;
  if (named["@altnovatrail/spec"]) return `v${named["@altnovatrail/spec"]}`;
  const just = /^spec_tag\s*:=\s*"(v[^"]+)"/m.exec(readText(path.join(clone, "justfile")) ?? "")?.[1];
  if (just) return just;
  try {
    const link = git(deps, clone, ["ls-files", "--stage", "--", "spec"]);
    if (!link.startsWith("160000 ") || !fs.existsSync(path.join(clone, "spec", ".git"))) return null;
    return git(deps, path.join(clone, "spec"), ["tag", "--points-at", link.split(/\s+/)[1], "--list", "v*"]).split("\n").find((t) => TAG.test(t)) ?? null;
  } catch {
    return null;
  }
}

// The line with the tag before put by the new one where it names the pin: in backticks, or after the
// word «tag» and not inside a longer version. A link's address and a mention of a move keep theirs.
function retagLine(line, before, tag) {
  const parts = line.replaceAll(`\`${before}\``, `\`${tag}\``).split(`tag ${before}`);
  let out = parts[0];
  for (const next of parts.slice(1)) out += (/^(?:[\w-]|\.\d)/.test(next) ? `tag ${before}` : `tag ${tag}`) + next;
  return out;
}

// The lines of CLAUDE.md and RUN.md that name spec at the tag before, and the justfile's spec_tag,
// at the new tag.
export function retag(clone, before, tag) {
  const changed = [];
  for (const file of ["CLAUDE.md", "RUN.md"]) {
    const full = path.join(clone, file);
    const text = readText(full);
    if (text === null) continue;
    const next = text.split("\n").map((line) => (/\bspec\b/.test(line) ? retagLine(line, before, tag) : line)).join("\n");
    if (next !== text) {
      fs.writeFileSync(full, next);
      changed.push(file);
    }
  }
  const justfile = path.join(clone, "justfile");
  const text = readText(justfile);
  if (text !== null) {
    const next = text.replace(/^(spec_tag\s*:=\s*")v[^"]+(")/m, `$1${tag}$2`);
    if (next !== text) {
      fs.writeFileSync(justfile, next);
      changed.push("justfile");
    }
  }
  return changed;
}

// The files of parts/ that come from spec's release — the dependent's justfile verifies them at its
// spec_tag —, each with its signature downloaded from the new release into the epic's .stand/
// and verified there, before the pin writes anything in the clone. What to lay into parts/.
function partsOf(deps, dir, clone, dependent, tag) {
  const tracked = git(deps, clone, ["ls-files", "--", "parts"]).split("\n").filter(Boolean);
  if (!tracked.length) return [];
  const assets = json(deps, ["release", "view", tag, "-R", `${OWNER}/spec`, "--json", "assets"]).assets.map((a) => a.name);
  const taken = assets.filter((name) => !name.endsWith(".sigstore.json") && tracked.includes(`parts/${name}`));
  if (!taken.length) return [];
  const files = taken.flatMap((name) => [name, `${name}.sigstore.json`]).filter((name) => assets.includes(name));
  const staged = path.join(dir, STAND, `parts-${dependent}`);
  fs.rmSync(staged, { recursive: true, force: true });
  fs.mkdirSync(staged, { recursive: true });
  gh(deps, ["release", "download", tag, "-R", `${OWNER}/spec`, "--dir", staged, ...files.flatMap((name) => ["--pattern", name])]);
  for (const name of taken) inContainer(deps, dependent, clone, {}, 'just -f spec/justfile release-verify spec "$1" "$2"', [tag, path.join(staged, name)]);
  return files.map((name) => ({ from: path.join(staged, name), to: `parts/${name}` }));
}

const sha256Of = (file) => {
  try {
    return createHash("sha256").update(fs.readFileSync(file)).digest("hex");
  } catch {
    return null;
  }
};

// The files of a release a dependent's .github/pins.json names, in the epic's
// .stand/release-<dependent>-<repo>/, verified there before the pin writes anything in the clone:
// of a repository of the shared release, its SHA256SUMS and signature, by release-verify in the
// dependent's container, then each file named held to its sum; of spec, which signs each file,
// each with its own signature beside it, by release-verify. A name that matches no file of the
// release, or a file not as signed, is refused. The folder the dependent's recipe gets.
function releaseOf(deps, dir, clone, dependent, repo, tag, wanted) {
  const staged = path.join(dir, STAND, `release-${dependent}-${repo}`);
  fs.rmSync(staged, { recursive: true, force: true });
  fs.mkdirSync(staged, { recursive: true });
  if (!wanted.length) return staged;
  const download = (names) => gh(deps, ["release", "download", tag, "-R", `${OWNER}/${repo}`, "--dir", staged, ...names.flatMap((name) => ["--pattern", name])]);
  const verify = (file) => inContainer(deps, dependent, clone, {}, 'just -f spec/justfile release-verify "$1" "$2" "$3"', [repo, tag, file]);
  // Each file of the release, with its sum, or for spec whether its signature is beside it.
  let listed;
  if (repo === "spec") {
    const assets = json(deps, ["release", "view", tag, "-R", `${OWNER}/spec`, "--json", "assets"]).assets.map((a) => a.name);
    listed = new Map(assets.filter((name) => !name.endsWith(".sigstore.json")).map((name) => [name, assets.includes(`${name}.sigstore.json`)]));
  } else {
    // A release with no signed sums stops the pin by what it lacks: gh's words name no file it did
    // not find.
    try {
      download(["SHA256SUMS", "SHA256SUMS.sigstore.json"]);
    } catch (error) {
      if (!/no assets match/i.test(error.message)) throw error;
    }
    const absent = ["SHA256SUMS", "SHA256SUMS.sigstore.json"].filter((name) => !fs.existsSync(path.join(staged, name)));
    if (absent.length) throw new Error(`${dependent}: ${repo} ${tag} has no ${absent.join(" and no ")}, by which its ${PINS} takes the files of a release: its pins take no such release, and ship stops on it each time — a question to the author`);
    const sums = path.join(staged, "SHA256SUMS");
    verify(sums);
    listed = new Map((readText(sums) ?? "").split("\n").map((l) => /^([0-9a-f]{64}) [ *](\S+)$/.exec(l)).filter(Boolean).map((m) => [m[2], m[1]]));
  }
  const what = repo === "spec" ? `the release spec ${tag}` : `the SHA256SUMS of ${repo} ${tag}`;
  const missing = wanted.filter((file) => ![...listed.keys()].some((name) => matches(file, name)));
  if (missing.length) throw new Error(`${dependent}: ${what} lists no file named ${missing.join(", ")}, which its ${PINS} names`);
  const names = [...listed.keys()].filter((name) => wanted.some((file) => matches(file, name))).sort(byCodeUnits);
  const odd = names.filter((n) => !ASSET.test(n));
  if (odd.length) throw new Error(`${dependent}: ${odd.join(", ")} is not the name of an asset of a release`);
  if (repo === "spec") {
    const unsigned = names.filter((n) => !listed.get(n));
    if (unsigned.length) throw new Error(`${dependent}: ${unsigned.join(", ")} of spec ${tag} has no signature beside it`);
    download(names.flatMap((n) => [n, `${n}.sigstore.json`]));
    for (const n of names) verify(path.join(staged, n));
  } else {
    download(names);
    const wrong = names.filter((n) => sha256Of(path.join(staged, n)) !== listed.get(n));
    if (wrong.length) throw new Error(`${dependent}: ${wrong.join(", ")} of ${repo} ${tag} is not the file its SHA256SUMS lists`);
  }
  return staged;
}

// The files a clone has changed, untracked ones too, its submodules aside.
export function changedOf(deps, clone) {
  return git(deps, clone, ["status", "--porcelain=v1", "-z", "--no-renames", "--ignore-submodules=all", "--untracked-files=all"]).split("\0").filter(Boolean).map((entry) => entry.slice(3));
}

// One dependent pinned to a release of repo: the submodule spec, go.mod by go get without the
// workspace, package.json and its lock file by npm and release-verify-npm; for spec, the lines that
// name its tag and the files of parts/ from its release; for .github, the calls of its workflows and
// actions; by its .github/pins.json, the files of the release verified and its own recipe run on them; the
// go.work without the repository; a commit, signed off. Nothing when it pins nothing. The clone is
// clean before it, so a pin that fails takes back what it wrote in git's tree, and the stamp of the
// install, so that the next install takes the lock file again: run again, it begins anew. The
// submodule's tree stays where the pin put it, which the gate moves anyway.
function pinOne(dir, dependent, repo, tag, deps) {
  const clone = path.join(dir, dependent);
  if (git(deps, clone, ["status", "--porcelain", "--ignore-submodules=all"]).trim()) throw new Error(`${dependent} has changes not committed: commit them before the pin`);
  try {
    return pinClean(dir, clone, dependent, repo, tag, deps);
  } catch (error) {
    try {
      git(deps, clone, ["reset", "--quiet", "--hard", "HEAD"]);
      git(deps, clone, ["clean", "-fdq"]);
      fs.rmSync(path.join(clone, "node_modules", ".installed-from"), { force: true });
    } catch (undo) {
      throw new Error(`${error.message}; and the pin's writes were not taken back: ${undo.message}`);
    }
    throw error;
  }
}

function pinClean(dir, clone, dependent, repo, tag, deps) {
  const done = [];
  const mod = goMod(clone);
  const manifest = readJson(path.join(clone, "package.json")) ?? {};
  const named = { ...manifest.dependencies, ...manifest.devDependencies };
  const before = repo === "spec" ? specTagOf(deps, clone, mod, named) : null;
  if (repo === "spec" && git(deps, clone, ["ls-files", "--stage", "--", "spec"]).startsWith("160000 ")) {
    const sub = path.join(clone, "spec");
    if (!fs.existsSync(path.join(sub, ".git"))) git(deps, clone, ["submodule", "update", "--init", "--quiet", "--", "spec"]);
    git(deps, sub, ["fetch", "--quiet", "origin", `refs/tags/${tag}:refs/tags/${tag}`]);
    git(deps, sub, ["checkout", "--quiet", "--detach", tag]);
    done.push("submodule");
  }
  // Verified by the submodule at the tag; laid only once the rest of the pin is written.
  const parts = repo === "spec" && before !== tag ? partsOf(deps, dir, clone, dependent, tag) : [];
  // A dependent already at the release — a ship run again after a stop — fetches and writes nothing
  // more of it: what its recipe wrote is that of the release.
  const pinned = repo === "spec" ? before === tag : (NPM_OF[repo] ?? []).some((name) => named[name] === tag.slice(1));
  const own = pinned ? null : (pinsOf(clone)[repo] ?? null);
  const folder = own ? releaseOf(deps, dir, clone, dependent, repo, tag, own.files ?? []) : null;
  const modules = mod ? [...mod.matchAll(REQUIRED)].map((m) => m[1]).filter((m) => m.slice(MODULE.length).split("/")[0] === repo) : [];
  if (modules.length) {
    inContainer(deps, dependent, clone, { GOWORK: "off", GOFLAGS: "-mod=mod" }, 'go get "$@" && go mod tidy', [...new Set(modules)].map((m) => `${m}@${tag}`));
    done.push("go.mod");
  }
  const names = (NPM_OF[repo] ?? []).filter((name) => Object.hasOwn(named, name));
  if (names.length) {
    unwireNpm(dir, dependent, names);
    inContainer(deps, dependent, clone, {}, 'npm install --save-exact --ignore-scripts --no-audit --no-fund "$@" && just -f spec/justfile release-verify-npm package-lock.json', names.map((n) => `${n}@${tag.slice(1)}`));
    done.push("package.json");
  }
  for (const part of parts) {
    fs.mkdirSync(path.dirname(path.join(clone, part.to)), { recursive: true });
    fs.copyFileSync(part.from, path.join(clone, part.to));
  }
  if (own) {
    try {
      inContainer(deps, dependent, clone, {}, 'just "$1" "$2" "$3"', [own.recipe, tag, folder]);
    } catch (error) {
      throw new Error(`${dependent}: just ${own.recipe} ${tag} failed, and the pin wrote nothing: ${error.message}`);
    }
  }
  const retagged = [...(before && before !== tag ? retag(clone, before, tag) : []), ...(repo === ".github" ? recall(deps, clone, tag) : []), ...parts.map((p) => p.to), ...(own?.paths ?? [])];
  done.push(...retagged);
  wireGo(dir, dependent);
  if (!done.length) return null;
  // Only what the pin wrote: the gate moved the submodule's tree to the clone of spec, which no
  // pin to another repository commits.
  const files = [...(done.includes("submodule") ? ["spec"] : []), ...(done.includes("go.mod") ? ["go.mod", "go.sum"] : []), ...(done.includes("package.json") ? ["package.json", "package-lock.json"] : []), ...retagged];
  const outside = changedOf(deps, clone).filter((f) => !files.some((p) => f === p || f.startsWith(`${p}/`)));
  if (outside.length) throw new Error(`${dependent}: the pin of ${repo} ${tag} wrote ${outside.join(", ")}, outside what it commits${own ? ` and the paths its ${PINS} names` : ""}`);
  // A path the recipe removed is gone from the tree but still in the index, and its removal is
  // committed with the rest.
  git(deps, clone, ["add", "--", ...files.filter((f) => fs.existsSync(path.join(clone, f)) || git(deps, clone, ["ls-files", "--", f]).trim())]);
  if (!git(deps, clone, ["diff", "--cached", "--name-only"]).trim()) return { repo: dependent, pinned: done, commit: null };
  git(deps, clone, [...(deps.identity ?? []), "commit", "--quiet", "--signoff", "-m", `Pin ${repo} ${tag}\n\nxrepo ship: ${repo}'s release ${tag}, which this branch builds against.`]);
  return { repo: dependent, pinned: done, commit: git(deps, clone, ["rev-parse", "HEAD"]).trim() };
}

// The epic's clones that depend on repo, pinned to its release tag — by default its latest — and
// the release written to .stand/pinned.json, which the wiring leaves out from then on.
export function pin(named, asked, tag, deps, only = null) {
  checkRepo(asked);
  const { epic, dir } = epicOf(deps, named);
  const repo = releasingOf(asked);
  const release = checkTag(tag ?? json(deps, ["api", "--", `repos/${OWNER}/${repo}/releases/latest`]).tag_name);
  const file = path.join(dir, STAND, "pinned.json");
  const before = readText(file);
  // Written before the pins, as the go.work each pin writes leaves out what it names; taken back
  // where the first pin fails, so that no release stands as pinned that no dependent took. Once one
  // has committed its pin, the release stays: wired to the clone again, that dependent would build
  // against what its commit no longer names.
  fs.writeFileSync(file, `${JSON.stringify({ ...pinnedOf(dir), [repo]: release }, null, 1)}\n`);
  const pinned = [];
  try {
    const dependents = (only ?? clonesOf(dir)).filter((r) => r !== repo && dependsOn(dir, r).has(repo));
    for (const d of dependents) {
      const done = pinOne(dir, d, repo, release, deps);
      if (done) pinned.push(done);
    }
    return { epic, repo, tag: release, dependents: pinned };
  } catch (error) {
    if (!pinned.length) {
      if (before === null) fs.rmSync(file, { force: true });
      else fs.writeFileSync(file, before);
    }
    throw error;
  }
}

// A check of a pull request, by its bucket: pending, pass, fail or skipping.
export function bucketOf(check) {
  if (check.__typename === "StatusContext") return { name: check.context, bucket: check.state === "SUCCESS" ? "pass" : ["PENDING", "EXPECTED"].includes(check.state) ? "pending" : "fail", link: check.targetUrl ?? null };
  const bucket = check.status !== "COMPLETED" ? "pending" : ["SUCCESS", "NEUTRAL"].includes(check.conclusion) ? "pass" : check.conclusion === "SKIPPED" ? "skipping" : "fail";
  return { name: check.name, bucket, link: check.detailsUrl ?? null };
}

const SONAR = /sonarcloud/i;

// The checks the repository's last merged pull request had that post late: codecov/patch and
// SonarCloud's.
function lateChecks(repo, deps) {
  const [last] = json(deps, ["pr", "list", "-R", `${OWNER}/${repo}`, "--state", "merged", "--limit", "1", "--json", "number,statusCheckRollup"]);
  return (last?.statusCheckRollup ?? []).map(bucketOf).map((c) => c.name).filter((n) => n === "codecov/patch" || SONAR.test(n));
}

// SonarCloud's issues of the pull request and its quality gate, by its API: none open and OK, or why
// not. It is asked only where the last merged pull request had SonarCloud's check, so an API that
// does not answer is a stop, never a pass.
async function sonarOf(repo, number, deps) {
  const key = `${OWNER}_${repo}`;
  const found = await fetchOk(deps, `https://sonarcloud.io/api/issues/search?componentKeys=${key}&pullRequest=${number}&resolved=false`, { asJson: true });
  const quality = (await fetchOk(deps, `https://sonarcloud.io/api/qualitygates/project_status?projectKey=${key}&pullRequest=${number}`, { asJson: true }))?.projectStatus?.status ?? null;
  if (!found || !quality) throw new Stop(`${repo} #${number}: SonarCloud's API did not answer for its issues and gate: ship again`);
  return { total: found.total, issues: (found.issues ?? []).map((i) => `${i.rule} ${i.component}:${i.line ?? "-"} ${i.message}`), gate: quality };
}

// What failed, from GitHub's log of each failed job, cut to its end.
function failuresOf(repo, failed, deps) {
  return failed.map((c) => {
    const run = runsOf(repo).exec(c.link ?? "")?.[1];
    let log = null;
    if (run) {
      try {
        log = gh(deps, ["run", "view", run, "-R", `${OWNER}/${repo}`, "--log-failed"]).trimEnd().split("\n").slice(-60).join("\n");
      } catch (error) {
        log = error.message;
      }
    }
    return { check: c.name, link: c.link, log };
  });
}

class Stop extends Error {
  constructor(message, details = {}) {
    super(message);
    this.details = details;
  }
}

// The start of a link to a run of GitHub Actions of the repository, the run's number captured. A
// run of another repository is none of the pull request's: gh would look for it in the wrong one.
const runsOf = (repo) => new RegExp(`^https://github\\.com/${OWNER}/${repo.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}/actions/runs/(\\d+)`);

// A check's link to a job of GitHub Actions of the repository: its run and its job, each a number,
// or null.
function jobOf(link, repo) {
  const found = new RegExp(`${runsOf(repo).source}/job/(\\d+)(?:[/?#]|$)`).exec(link ?? "");
  return found ? { run: found[1], job: found[2] } : null;
}

// The jobs of a run's latest attempt.
const jobsOf = (repo, run, deps) => json(deps, ["api", "--", `repos/${OWNER}/${repo}/actions/runs/${run}/jobs?per_page=100`]).jobs ?? [];

// Why a run's latest attempt failed, by its jobs: "runner" where a job that did not pass ran no
// step and holds GitHub's annotation of no runner, else "failure".
function reasonOf(repo, jobs, deps) {
  for (const job of jobs.filter((j) => j.status === "completed" && !GREEN.includes(j.conclusion) && !j.steps?.length)) {
    const id = /\/check-runs\/(\d+)$/.exec(job.check_run_url ?? "")?.[1] ?? String(job.id);
    if (!/^\d+$/.test(id)) continue;
    if (json(deps, ["api", "--", `repos/${OWNER}/${repo}/check-runs/${id}/annotations`]).some((a) => NO_RUNNER.test(a.message ?? ""))) return "runner";
  }
  return "failure";
}

// Whether ship has rerun this attempt of the run already: GitHub shows the attempt before for a
// little while after the rerun.
const rerunAlready = (node, run, attempt) => node.reruns.some((r) => r.run === run && r.runAttempt === attempt);

// Each rerun of the runs named, of those not yet judged, judged so.
function settle(node, result, runs) {
  for (const r of node.reruns) if (r.result === "pending" && runs.has(r.run)) r.result = result;
}

// Each rerun not yet judged whose run has no check failed or pending, judged passed.
function settleGreen(repo, node, checks) {
  const green = new Map();
  for (const c of checks) {
    const run = jobOf(c.link, repo)?.run;
    if (run) green.set(run, (green.get(run) ?? true) && !["fail", "pending"].includes(c.bucket));
  }
  settle(node, "passed", new Set([...green].filter(([, ok]) => ok).map(([run]) => run)));
}

// The runs planned — each { run, runAttempt, reason, checks, job } — rerun once every one is
// within the limit of its reason, a job no runner took after the pause; each rerun recorded in the
// node. What this ship has rerun of each run, whatever the reason, is counted in counts, so a
// failure of the code beside a job no runner took gets no rerun more. A run read again after the
// pause and found under way, or at another attempt, is left: someone reran it. The plans beyond
// their limits, their reruns judged failed, or null; the first names the reason.
async function rerun(repo, plans, node, counts, deps, say) {
  const over = plans.filter((p) => (counts.get(p.run) ?? 0) >= RERUNS[p.reason]);
  if (over.length) {
    settle(node, "failed", new Set(over.map((p) => p.run)));
    return { reason: over[0].reason, checks: over.flatMap((p) => p.checks) };
  }
  const paused = plans.some((p) => p.reason === "runner");
  if (paused) await sleep(deps.rerunPauseMs ?? RERUN_PAUSE_MS);
  for (const p of plans) {
    if (paused) {
      const now = json(deps, ["api", "--", `repos/${OWNER}/${repo}/actions/runs/${p.run}`]);
      if (now.status !== "completed" || now.run_attempt !== p.runAttempt) continue;
    }
    try {
      gh(deps, ["run", "rerun", p.run, "-R", `${OWNER}/${repo}`, ...(p.job ? ["--job", p.job] : ["--failed"])]);
    } catch (error) {
      throw new Stop(`${repo}: GitHub refused the rerun of run ${p.run} (${p.checks.map((c) => c.name).join(", ")}): ${error.message.trim().split("\n").at(-1)} — read it, then ship again`);
    }
    counts.set(p.run, (counts.get(p.run) ?? 0) + 1);
    settle(node, "failed", new Set([p.run]));
    const entry = { check: p.checks.map((c) => c.name).join(", "), reason: p.reason, attempt: counts.get(p.run), run: p.run, runAttempt: p.runAttempt, result: "pending" };
    node.reruns.push(entry);
    say({ rerun: entry });
  }
  return null;
}

// The checks that failed written with their links and the ends of their logs; the file's path.
function writeFailures(dir, repo, number, failed, deps) {
  const failures = failuresOf(repo, failed, deps);
  const file = path.join(dir, STAND, `ship-${repo}-${number}-failed.json`);
  fs.writeFileSync(file, `${JSON.stringify(failures, null, 1)}\n`);
  return { file, failures };
}

// What to rerun of the checks of GitHub Actions, by run: each run that ended with a check failed,
// by reasonOf; else a check left pending for STUCK_MS after its run ended, by its job alone. A
// check of a run under way again, or of an attempt before the run's latest — GitHub shows it a
// little while after a rerun —, or of an attempt ship has rerun already, waits as pending.
function plansOf(repo, node, checks, stuckSince, deps) {
  const runs = new Map();
  const runOf = (id) => {
    if (!runs.has(id)) {
      const { status, run_attempt: attempt } = json(deps, ["api", "--", `repos/${OWNER}/${repo}/actions/runs/${id}`]);
      runs.set(id, { status, attempt, jobs: status === "completed" ? jobsOf(repo, id, deps) : [] });
    }
    return runs.get(id);
  };
  const plans = new Map();
  const now = deps.now().getTime();
  for (const bucket of ["fail", "pending"]) {
    for (const check of checks.filter((c) => c.bucket === bucket)) {
      const at = jobOf(check.link, repo);
      if (!at) continue;
      const run = runOf(at.run);
      const job = run.jobs.find((j) => String(j.id) === at.job);
      const before = rerunAlready(node, at.run, run.attempt);
      if (bucket === "fail") {
        if (before || !job || GREEN.includes(job.conclusion)) {
          check.bucket = "pending";
          continue;
        }
        const plan = plans.get(at.run) ?? { run: at.run, runAttempt: run.attempt, reason: reasonOf(repo, run.jobs, deps), checks: [] };
        plan.checks.push(check);
        plans.set(at.run, plan);
        check.bucket = "rerun";
      } else if (!before && job && job.status !== "completed" && !plans.has(at.run)) {
        const since = stuckSince.get(at.job) ?? now;
        stuckSince.set(at.job, since);
        if (now - since >= (deps.stuckMs ?? STUCK_MS)) plans.set(at.run, { run: at.run, runAttempt: run.attempt, reason: "stuck", checks: [check], job: at.job });
      }
    }
  }
  return [...plans.values()];
}

// A pull request closed by ship, to be opened again: node.closed says that ship is the one who
// closed it, written before the close, so that a ship ended in between opens it when it runs again.
function closeForSonar(repo, number, node, persist, deps) {
  node.closed = true;
  persist();
  try {
    gh(deps, ["pr", "close", String(number), "-R", `${OWNER}/${repo}`]);
  } catch (error) {
    throw new Stop(`${repo} #${number}: SonarCloud's check never came, and GitHub refused to close it, to be reopened: ${error.message.trim().split("\n").at(-1)} — ship again`);
  }
}

// The pull request ship closed, open again, and the head it was reopened at.
function reopen(repo, number, node, head, persist, deps, say) {
  try {
    gh(deps, ["pr", "reopen", String(number), "-R", `${OWNER}/${repo}`]);
  } catch (error) {
    throw new Stop(`${repo} #${number}: ship closed it to have SonarCloud read its head, and GitHub refused to reopen it: ${error.message.trim().split("\n").at(-1)} — ship again, which reopens it`);
  }
  node.closed = false;
  node.reopened = head;
  persist();
  say({ reopened: number });
}

// The pull request's checks until they are green and the merge can go. A check of GitHub Actions
// that failed, or was left pending once its run ended, is rerun within RERUNS; beyond them, any
// other failed check, SonarCloud's issue, a conflict or a block stops the ship; BEHIND takes main
// by GitHub's update and starts again. SonarCloud, given a push and the end of a draft at once,
// may analyse the head before and drop the new one: where its check alone or with codecov/patch
// never came, the pull request is closed and opened again, once a head, which asks it anew.
async function awaitChecks(dir, repo, number, epic, node, persist, deps, say) {
  const late = lateChecks(repo, deps);
  const window = () => deps.now().getTime() + (deps.checksMs ?? CHECKS_MS);
  let deadline = window();
  let settled = null;
  let lagging = null;
  let closed = null;
  const counts = new Map();
  const stuckSince = new Map();
  for (;;) {
    const view = json(deps, ["pr", "view", String(number), "-R", `${OWNER}/${repo}`, "--json", "state,mergeStateStatus,headRefOid,statusCheckRollup"]);
    if (view.state === "MERGED") return "merged";
    const clone = path.join(dir, repo);
    const head = git(deps, clone, ["rev-parse", "HEAD"]).trim();
    // Closed by ship, which was stopped before it opened it again, whatever the clone's head is now;
    // closed by anyone else it stays, once GitHub has had the time to name it reopened.
    if (view.state === "CLOSED") {
      if (node.closed) reopen(repo, number, node, view.headRefOid, persist, deps, say);
      else closed ??= deps.now().getTime();
      if (closed !== null && deps.now().getTime() - closed > (deps.headMs ?? HEAD_MS)) throw new Stop(`${repo} #${number}: it is closed, and not by ship: a question to the author; reopened, ship again`);
      await pause(deps);
      continue;
    }
    closed = null;
    // Open, though ship was to close it: GitHub refused, or a person has reopened it.
    if (node.closed) {
      node.closed = false;
      persist();
    }
    if (view.headRefOid !== head) {
      // The clone's head on origin is waited for until GitHub names it, up to HEAD_MS in all; any other
      // is a stop.
      git(deps, clone, ["fetch", "--quiet", "origin", epic]);
      lagging ??= deps.now().getTime();
      const pushed = git(deps, clone, ["rev-parse", `origin/${epic}`]).trim() === head;
      if (!pushed || deps.now().getTime() - lagging > (deps.headMs ?? HEAD_MS) || deps.now().getTime() > deadline) throw new Stop(`${repo} #${number}: its head ${view.headRefOid} is not the clone's ${head}: pull it, gate it, then ship`);
      await pause(deps);
      continue;
    }
    const checks = (view.statusCheckRollup ?? []).map(bucketOf);
    const plans = plansOf(repo, node, checks, stuckSince, deps);
    // A check of no job of GitHub Actions, as codecov/patch, may fail by a job that is to be
    // rerun or under way: it stops the ship only once none is.
    const failed = checks.filter((c) => c.bucket === "fail");
    if (failed.length && !plans.length && !checks.some((c) => c.bucket === "pending")) {
      // A rerun that passed in this same reading is a flake, though a check of no rerun stops the ship.
      if (node.reruns.some((r) => r.result === "pending")) {
        settleGreen(repo, node, checks);
        persist();
      }
      const { file, failures } = writeFailures(dir, repo, number, failed, deps);
      throw new Stop(`${repo} #${number}: ${failed.map((c) => c.name).join(", ")} failed; what failed is ${file}: fix and push, then ship again`, { failures });
    }
    if (plans.length) {
      const over = await rerun(repo, plans, node, counts, deps, say);
      if (over) {
        persist();
        const names = over.checks.map((c) => c.name).join(", ");
        if (over.reason === "stuck") throw new Stop(`${repo} #${number}: ${names} stayed pending after its run ended, again after a rerun of its job: a question to the author, then ship again`);
        const { file, failures } = writeFailures(dir, repo, number, over.checks, deps);
        if (over.reason === "runner") throw new Stop(`${repo} #${number}: no runner took ${names}, though ship reran it ${RERUNS.runner} times ${(deps.rerunPauseMs ?? RERUN_PAUSE_MS) / MINUTE} minutes apart; what failed is ${file}: GitHub is short of runners — a question to the author, then ship again`, { failures });
        throw new Stop(`${repo} #${number}: ${names} failed again after a rerun; what failed is ${file}: fix and push, then ship again`, { failures });
      }
      persist();
      deadline = window();
      settled = null;
      stuckSince.clear();
      await pause(deps);
      continue;
    }
    const missing = late.filter((n) => !checks.some((c) => c.name === n));
    const pending = checks.filter((c) => c.bucket === "pending");
    if (checks.length && !pending.length) {
      if (node.reruns.some((r) => r.result === "pending")) {
        settleGreen(repo, node, checks);
        persist();
      }
      settled ??= deps.now().getTime();
      if (!missing.length || deps.now().getTime() - settled > (deps.lateMs ?? LATE_MS)) {
        if (missing.some((n) => SONAR.test(n)) && node.reopened !== head) {
          closeForSonar(repo, number, node, persist, deps);
          reopen(repo, number, node, head, persist, deps, say);
          deadline = window();
          settled = null;
          await pause(deps);
          continue;
        }
        if (missing.length) throw new Stop(`${repo} #${number}: ${missing.join(", ")} never came, though its last merged pull request had them${node.reopened === head ? " and ship closed and reopened it" : ""}`);
        const sonar = late.some((n) => SONAR.test(n)) ? await sonarOf(repo, number, deps) : null;
        if (sonar && (sonar.total !== 0 || sonar.gate !== "OK")) throw new Stop(`${repo} #${number}: SonarCloud has ${sonar.total} issues, its gate ${sonar.gate}: fix them, push, then ship again`, { sonar });
        if (view.mergeStateStatus === "BEHIND") {
          gh(deps, ["pr", "update-branch", String(number), "-R", `${OWNER}/${repo}`]);
          git(deps, path.join(dir, repo), ["fetch", "--quiet", "origin", epic]);
          git(deps, path.join(dir, repo), ["merge", "--quiet", "--ff-only", `origin/${epic}`]);
          settled = null;
        } else if (view.mergeStateStatus === "DIRTY") {
          throw new Stop(`${repo} #${number}: it conflicts with main: xrepo sync, resolve, gate, push, then ship again`);
        } else if (view.mergeStateStatus === "BLOCKED") {
          throw new Stop(`${repo} #${number}: blocked with every check green: the ruleset asks for what ship does not give — a question to the author`);
        } else if (["CLEAN", "HAS_HOOKS", "UNSTABLE"].includes(view.mergeStateStatus)) {
          return { sonar };
        }
      }
    }
    // DRAFT, right after `gh pr ready`, and UNKNOWN, while GitHub works the state out, are waited
    // for as a check pending is.
    if (deps.now().getTime() > deadline) throw new Stop(view.mergeStateStatus === "DRAFT" ? `${repo} #${number}: still a draft ${(deps.checksMs ?? CHECKS_MS) / MINUTE} minutes after ship marked it ready: a question to the author` : `${repo} #${number}: its checks did not end in ${(deps.checksMs ?? CHECKS_MS) / MINUTE} minutes`);
    await pause(deps);
  }
}

// The runs of main on the merge commit: each must end green, a red one rerun within RERUNS; then
// the repository's release — its workflow Release, on the merge, after CI —, and the tag of a
// release that holds the merge, or null where Release made none: no path it releases changed.
async function awaitMain(repo, sha, node, persist, deps, say) {
  let start = deps.now().getTime();
  const workflows = json(deps, ["api", "--", `repos/${OWNER}/${repo}/actions/workflows`]).workflows.map((w) => w.name);
  const releases = workflows.includes("Release");
  const counts = new Map();
  for (;;) {
    const runs = json(deps, ["run", "list", "-R", `${OWNER}/${repo}`, "--branch", "main", "--commit", sha, "--json", "databaseId,workflowName,status,conclusion,attempt"]);
    const red = runs.filter((r) => r.status === "completed" && !GREEN.includes(r.conclusion));
    const fresh = red.filter((r) => !rerunAlready(node, String(r.databaseId), r.attempt));
    // A deployment is no failure of the infrastructure to run again unasked: a red one is a
    // question to the author.
    const deploy = fresh.find((r) => r.workflowName === "Deploy");
    if (deploy) throw new Stop(`${repo}: Deploy of main on ${sha} failed — a question to the author: ship reruns no deployment`);
    if (fresh.length) {
      const plans = fresh.map((r) => ({ run: String(r.databaseId), runAttempt: r.attempt, reason: reasonOf(repo, jobsOf(repo, r.databaseId, deps), deps), checks: [{ name: r.workflowName }] }));
      const over = await rerun(repo, plans, node, counts, deps, say);
      persist();
      if (over) throw new Stop(`${repo}: ${over.checks.map((c) => c.name).join(", ")} of main on ${sha} failed again after ship reran it — a question to the author: ship mends no main`);
      start = deps.now().getTime();
      await pause(deps);
      continue;
    }
    // A run rerun already is under way again, though GitHub may show it red a little while.
    const going = runs.filter((r) => r.status !== "completed" || red.includes(r));
    // Release follows each run of CI on main and is skipped after one that did not pass: after a
    // rerun of CI, the release is the Release that follows the rerun.
    const release = runs.find((r) => r.workflowName === "Release" && r.conclusion !== "skipped");
    // A Release skipped after a green CI that ship is not rerunning released nothing: no other
    // Release follows it.
    const skipped = runs.some((r) => r.workflowName === "Release") && runs.every((r) => r.workflowName !== "Release" || r.conclusion === "skipped");
    const rerunning = node.reruns.some((r) => r.result === "pending" && runs.some((x) => String(x.databaseId) === r.run));
    if (releases && !release && skipped && !going.length && !rerunning) return null;
    const elapsed = deps.now().getTime() - start;
    if (runs.length && !going.length && (!releases || release)) {
      if (node.reruns.some((r) => r.result === "pending")) {
        settle(node, "passed", new Set(runs.map((r) => String(r.databaseId))));
        persist();
      }
      break;
    }
    if (!runs.length && elapsed > (deps.runsMs ?? RUNS_MS)) throw new Stop(`${repo}: no run of main on ${sha} in ${(deps.runsMs ?? RUNS_MS) / MINUTE} minutes — a question to the author`);
    if (elapsed > (deps.mainMs ?? MAIN_MS)) throw new Stop(`${repo}: the runs of main on ${sha} did not end in ${(deps.mainMs ?? MAIN_MS) / MINUTE} minutes`);
    await pause(deps);
  }
  if (!releases) return null;
  const tag = json(deps, ["api", "--", `repos/${OWNER}/${repo}/releases/latest`]).tag_name;
  const status = json(deps, ["api", "--", `repos/${OWNER}/${repo}/compare/${sha}...${tag}`]).status;
  return ["identical", "ahead"].includes(status) ? tag : null;
}

// The title and description of a pull request, which the session writes before ship: the first
// line of <epic folder>/pr-<repo>.md, and the rest.
function textOf(dir, repo) {
  const file = path.join(dir, `pr-${repo}.md`);
  if (!fs.existsSync(file)) throw new Stop(`no ${file}: the title on its first line, the description after it, in English`);
  const [title, ...body] = fs.readFileSync(file, "utf8").split("\n");
  if (!title.trim()) throw new Stop(`${file} has no title on its first line`);
  return { title: title.replace(/^#\s*/, "").trim(), file, body: body.join("\n").trim() };
}

// The pull request of the epic's branch, the open one or a new one, and whether it is a draft: by
// the session's text, or by the text given where the session wrote none; a new one a draft where
// draft says so.
function pullRequestOf(dir, repo, epic, deps, given = null, draft = false) {
  const [open] = json(deps, ["pr", "list", "-R", `${OWNER}/${repo}`, "--head", epic, "--state", "open", "--json", "number,isDraft"]);
  if (open) return { number: open.number, draft: open.isDraft === true };
  const { title, body } = given && !fs.existsSync(path.join(dir, `pr-${repo}.md`)) ? given : textOf(dir, repo);
  const bodyFile = path.join(dir, STAND, `pr-${repo}-body.md`);
  fs.writeFileSync(bodyFile, `${body}\n`);
  const url = gh(deps, ["pr", "create", "-R", `${OWNER}/${repo}`, "--base", "main", "--head", epic, "--title", title, "--body-file", bodyFile, ...(draft ? ["--draft"] : [])]).trim();
  const number = Number(/\/pull\/(\d+)\s*$/.exec(url)?.[1]);
  if (!number) throw new Stop(`${repo}: gh pr create printed no pull request: ${url}`);
  return { number, draft };
}

// The states of SonarCloud's quality gate.
const SONAR_GATES = ["OK", "WARN", "ERROR", "NONE"];
// How many of SonarCloud's issues of a draft ship.json keeps, and how long each.
const EARLY_ISSUES = 50;
const ISSUE_CHARS = 500;

// SonarCloud's word on a draft at a head, held to its form, or null.
function earlyOf(raw) {
  if (!/^[0-9a-f]{40}$/.test(raw?.head ?? "") || !Number.isInteger(raw.total) || raw.total < 0) return null;
  const issues = Array.isArray(raw.issues) ? raw.issues.filter((i) => typeof i === "string").slice(0, EARLY_ISSUES).map((i) => i.slice(0, ISSUE_CHARS)) : [];
  return { head: raw.head, total: raw.total, gate: SONAR_GATES.find((g) => g === raw.gate) ?? null, issues };
}

// A node that waits for others, its branch pushed and its pull request opened as a draft, so that
// SonarCloud, which reads a draft, has its word before the node's turn: infra's text names the
// releases, and spec last waits for the bookkeeping, so neither goes early.
function openDraft(dir, epic, repo, state, deps) {
  const node = state.nodes[repo];
  deps.progress?.({ repo, push: push(epic, deps, [repo]) });
  const open = pullRequestOf(dir, repo, epic, deps, null, true);
  node.pr = open.number;
  node.draft = open.draft;
  save(shipFile(dir), state);
  deps.progress?.({ repo, draft: node.pr });
}

// SonarCloud's word on a draft, once its check has ended at the draft's head, recorded once a head:
// never a stop, as the draft builds against releases still to come. Whether it recorded one.
async function pollEarly(dir, repo, state, deps, late) {
  const node = state.nodes[repo];
  if (!late.has(repo)) late.set(repo, lateChecks(repo, deps).some((n) => SONAR.test(n)));
  if (!late.get(repo)) return false;
  const view = json(deps, ["pr", "view", String(node.pr), "-R", `${OWNER}/${repo}`, "--json", "headRefOid,statusCheckRollup"]);
  if (node.early?.head === view.headRefOid) return false;
  const check = (view.statusCheckRollup ?? []).map(bucketOf).find((c) => SONAR.test(c.name));
  if (!check || check.bucket === "pending") return false;
  const sonar = await sonarOf(repo, node.pr, deps);
  const early = earlyOf({ head: view.headRefOid, ...sonar });
  if (!early) return false;
  node.early = early;
  save(shipFile(dir), state);
  deps.progress?.({ repo, early });
  return true;
}

const shipFile = (dir) => path.join(dir, STAND, "ship.json");

const PHASES = ["gated", "pushed", "checks", "merged", "done"];

// .stand/ship.json as ship wrote it, each value held to its form, or null: its numbers, tags and
// names go into the addresses of GitHub, npm and the Go proxy, and the file may have been edited.
export function shipStateOf(raw, epic, clones) {
  const order = Array.isArray(raw?.order) ? raw.order.map((r) => clones.find((c) => c === r)) : [];
  if (!order.length || order.includes(undefined)) return null;
  const nodes = {};
  for (const repo of order) {
    const node = raw.nodes?.[repo] ?? {};
    const pr = Number(node.pr);
    const tag = /^v(\d+)\.(\d+)\.(\d+)$/.exec(node.tag ?? "");
    nodes[repo] = {
      phase: PHASES.find((p) => p === node.phase) ?? "gated",
      pinned: Array.isArray(node.pinned) ? order.filter((r) => node.pinned.includes(r)) : [],
      pr: Number.isInteger(pr) && pr > 0 ? pr : null,
      merge: /^[0-9a-f]{40}$/.test(node.merge ?? "") ? node.merge : null,
      tag: tag ? `v${Number(tag[1])}.${Number(tag[2])}.${Number(tag[3])}` : null,
      reruns: Array.isArray(node.reruns) ? node.reruns.map(rerunOf).filter(Boolean) : [],
      draft: node.draft === true,
      closed: node.closed === true,
      reopened: /^[0-9a-f]{40}$/.test(node.reopened ?? "") ? node.reopened : null,
      early: earlyOf(node.early),
    };
  }
  return { epic, order, nodes, spec: raw.spec === "last" ? "last" : "first", booked: raw.booked === true };
}

// A rerun of ship.json held to its form, or null: its run goes into gh.
function rerunOf(raw) {
  const run = String(raw?.run ?? "");
  if (!/^\d{1,20}$/.test(run) || !Object.hasOwn(RERUNS, raw.reason) || !["pending", "passed", "failed"].includes(raw.result)) return null;
  const count = (n) => (Number.isInteger(n) && n > 0 ? n : null);
  return { check: typeof raw.check === "string" ? raw.check : "", reason: raw.reason, attempt: count(raw.attempt), run, runAttempt: count(raw.runAttempt), result: raw.result };
}

// What passed on a rerun, by repository: the flakes, each a debt of its repository.
const flakesOf = (state) => state.order.flatMap((repo) => (state.nodes[repo]?.reruns ?? []).filter((r) => r.result === "passed").map((r) => ({ repo, check: r.check, reason: r.reason, attempt: r.attempt })));

const save = (file, state) => fs.writeFileSync(file, `${JSON.stringify(state, null, 1)}\n`);

// A ship done moves aside, its state as .stand/ship-<n>.json and each text as pr-<repo>-ship-<n>.md,
// n the next number free: the epic's next ship begins anew, and takes no text of this one.
function setAside(dir, state) {
  const stand = path.join(dir, STAND);
  const used = fs.readdirSync(stand).map((f) => Number(/^ship-(\d+)(?=[.-])/.exec(f)?.[1] ?? 0));
  const n = Math.max(0, ...used) + 1;
  fs.renameSync(shipFile(dir), path.join(stand, `ship-${n}.json`));
  for (const repo of state.order) {
    const text = path.join(dir, `pr-${repo}.md`);
    if (fs.existsSync(text)) fs.renameSync(text, path.join(dir, `pr-${repo}-ship-${n}.md`));
  }
  return `${STAND}/ship-${n}.json`;
}

// The pins of what a node depends on and its gate again without the wiring.
async function prepare(dir, epic, repo, state, deps, say) {
  const node = state.nodes[repo];
  const upstream = state.order.slice(0, state.order.indexOf(repo)).filter((r) => dependsOn(dir, repo).has(r));
  for (const r of upstream) {
    if (state.nodes[r].tag && !node.pinned.includes(r)) {
      say({ pin: pin(epic, r, state.nodes[r].tag, deps, [repo]).dependents });
      node.pinned.push(r);
    }
  }
  if (repo === "infra") checkDeployed(dir, state, deps);
  const wired = fs.existsSync(path.join(dir, repo, "go.work")) || laidOf(path.join(dir, repo)).length > 0;
  // The gate before ship had the submodule at the clone of spec; CI takes the commit its link names.
  const link = specLinkOf(deps, path.join(dir, repo));
  const away = Boolean(link) && link !== git(deps, path.join(dir, "spec"), ["rev-parse", "HEAD"]).trim();
  // At ship, a node builds against releases alone: what its go.work still replaces is a clone
  // the epic did not change, which CI takes from go.mod too.
  for (const f of ["go.work", "go.work.sum"]) fs.rmSync(path.join(dir, repo, f), { force: true });
  unwireNpm(dir, repo);
  if (GATES[repo] && (wired || away || node.pinned.length || !gatedAt(dir, repo, deps))) {
    const result = await (deps.gate ?? gate)(epic, [repo], deps, { atLink: true });
    say({ gate: result.pass });
    if (!result.pass && state.spec === "last" && repo !== "spec" && dependsOn(dir, repo).has("spec")) {
      throw new Stop(`${repo}: the gate without the wiring failed, on spec's release before this epic, since spec ships last: .stand/gate.json says what; if it needs this epic's spec, ship again with --spec first, while spec has not passed its gate in this ship; else fix, commit, then ship again`, { gate: result.repos[0], spec: "last" });
    }
    if (!result.pass) throw new Stop(`${repo}: the gate without the wiring failed: .stand/gate.json says what; fix, commit, then ship again`, { gate: result.repos[0] });
  }
}

// One node to its release: its pins and gate, in the queue of one — a pin's recipe, as api's
// ci-modules, loads the host as a gate does —, its pull request, its checks, the merge, main and
// the release.
async function shipOne(dir, epic, repo, state, deps, gates) {
  const node = state.nodes[repo];
  const say = (event) => deps.progress?.({ repo, ...event });
  const persist = () => save(shipFile(dir), state);
  if (node.phase === "gated") {
    await gates(() => prepare(dir, epic, repo, state, deps, say));
    say({ push: push(epic, deps, [repo]) });
    node.phase = "pushed";
    save(shipFile(dir), state);
  }
  if (node.phase === "pushed") {
    const open = pullRequestOf(dir, repo, epic, deps, repo === "infra" ? deployTextOf(state) : null);
    node.pr = open.number;
    if (open.draft) {
      gh(deps, ["pr", "ready", String(node.pr), "-R", `${OWNER}/${repo}`]);
      say({ ready: node.pr });
    }
    node.draft = false;
    node.phase = "checks";
    save(shipFile(dir), state);
    say({ pr: node.pr });
  }
  if (node.phase === "checks") {
    const checked = await awaitChecks(dir, repo, node.pr, epic, node, persist, deps, say);
    if (checked !== "merged") {
      gh(deps, ["pr", "merge", String(node.pr), "-R", `${OWNER}/${repo}`, "--merge"]);
      say({ merged: node.pr, sonar: checked.sonar });
    }
    node.merge = json(deps, ["pr", "view", String(node.pr), "-R", `${OWNER}/${repo}`, "--json", "mergeCommit"]).mergeCommit.oid;
    node.phase = "merged";
    save(shipFile(dir), state);
  }
  if (node.phase === "merged") {
    node.tag = await awaitMain(repo, node.merge, node, persist, deps, say);
    if (node.tag) say({ release: await waitRelease(repo, node.tag, deps) });
    if (repo === "spec" && deps.home && deps.specUrl) say({ orchestrator: syncOwn({ home: deps.home, url: deps.specUrl }) });
    node.phase = "done";
    save(shipFile(dir), state);
  }
}

// The releases of api and app this ship made, by repository.
const deployedOf = (state) => Object.fromEntries(["api", "app"].filter((r) => state.nodes[r]?.tag).map((r) => [r, state.nodes[r].tag]));

// The text of infra's pull request where the epic changed nothing else in it: the releases its pins
// raised.
function deployTextOf(state) {
  const named = Object.entries(deployedOf(state)).map(([r, tag]) => `${r} ${tag}`).join(", ");
  return { title: `Deploy ${named}`, body: `deploy/production.json raised to ${named} by xrepo ship, through the recipes .github/pins.json names: each file's name and sha256 from its release's verified SHA256SUMS.` };
}

// A stop unless infra's deploy/production.json, at its committed head after its pins, names each
// release of api and app this ship made: what its .github/pins.json and recipes should have raised.
function checkDeployed(dir, state, deps) {
  const released = deployedOf(state);
  let production = {};
  try {
    production = JSON.parse(git(deps, path.join(dir, "infra"), ["show", "HEAD:deploy/production.json"]));
  } catch {
    // no such file at the head: every release is still to be named
  }
  const left = Object.keys(released).filter((r) => production[r]?.release !== released[r]);
  if (left.length) throw new Stop(`infra: its deploy/production.json names not ${left.map((r) => `${r} ${released[r]}`).join(", ")} after its pins: its ${PINS} and the recipes it names raise the list — fix them, commit, then ship again`);
}

// A queue of one: each task begins once the task before it has ended, however it ended. The pins
// and gates of nodes side by side go through it: beside another's suite, the browsers' tests fail
// their time limits under the host's load.
function queueOf() {
  let tail = Promise.resolve();
  return (task) => {
    const next = tail.then(task);
    tail = next.catch(() => {});
    return next;
  };
}

// What a node waits for: each node before it in the order that it depends on; infra, the
// deployment, and spec every node before it — none, where spec is first.
function sourcesOf(dir, order, repo) {
  const before = order.slice(0, order.indexOf(repo));
  if (repo === "infra" || repo === "spec") return before;
  const on = readableOf(dir, repo);
  return before.filter((r) => on.has(r));
}

// A stop of a node by an error: any other than a Stop with its stack, as it may be a fault of ship.
const stopOf = (repo, error) => ({ repo, stopped: error?.message ?? String(error), ...(error instanceof Stop ? error.details : { stack: error?.stack ?? null }) });

// The nodes by their graph: each begins once every node it waits for is done, beside every other
// that can, and goes on from its phase. A node that stops — by a Stop or any other error — holds
// back only the nodes that wait for it; the others go on to their releases. Each stop, by its node,
// and each node held back, with the nodes it still waits for. A node held begins not at all; a node
// whose .github/pins.json is against its schema stops before anything of it runs. A node that waits
// goes as a draft first, and its SonarCloud is read while it waits.
async function shipGraph(dir, epic, state, deps, hold = null) {
  const sources = Object.fromEntries(state.order.map((r) => [r, sourcesOf(dir, state.order, r)]));
  const gates = queueOf();
  const running = new Map();
  const stops = [];
  const stopped = (repo) => stops.some((s) => s.repo === repo);
  for (const repo of state.order.filter((r) => state.nodes[r].phase !== "done")) {
    const error = pinsErrorOf(dir, repo);
    if (error) stops.push(stopOf(repo, new Stop(`${error.message}: fix it, commit, then ship again`)));
  }
  const waits = (repo) => !sources[repo].every((r) => state.nodes[r].phase === "done");
  const early = (repo) => repo !== "infra" && !(repo === "spec" && state.spec === "last") && state.nodes[repo].phase === "gated" && !stopped(repo) && waits(repo);
  for (const repo of state.order.filter((r) => early(r) && !state.nodes[r].pr)) {
    try {
      openDraft(dir, epic, repo, state, deps);
    } catch (error) {
      stops.push(stopOf(repo, error));
      save(shipFile(dir), state);
    }
  }
  const ready = (repo) => repo !== hold && state.nodes[repo].phase !== "done" && !running.has(repo) && !stopped(repo) && !waits(repo);
  // Whether a repository's pull requests have SonarCloud's check, as ship learns it.
  const late = new Map();
  let due = true;
  for (;;) {
    for (const repo of state.order.filter(ready)) {
      const going = shipOne(dir, epic, repo, state, deps, gates)
        .catch((error) => {
          stops.push(stopOf(repo, error));
          save(shipFile(dir), state);
        })
        .finally(() => running.delete(repo));
      running.set(repo, going);
    }
    if (!running.size) break;
    const drafts = state.order.filter((r) => state.nodes[r].draft && state.nodes[r].pr && !running.has(r) && early(r));
    if (!drafts.length) {
      await Promise.race(running.values());
      continue;
    }
    if (due) {
      for (const repo of drafts) {
        try {
          await pollEarly(dir, repo, state, deps, late);
        } catch {
          // GitHub or SonarCloud did not answer: the next poll asks again.
        }
      }
    }
    // The timer is cleared once the race is over, so that it holds the process no longer than
    // the graph.
    let timer;
    const tick = new Promise((resolve) => {
      timer = setTimeout(() => resolve(true), deps.pollMs ?? MINUTE);
    });
    due = (await Promise.race([...running.values(), tick])) === true;
    clearTimeout(timer);
  }
  const held = state.order.filter((r) => state.nodes[r].phase !== "done" && !stops.some((s) => s.repo === r));
  return { stops, waiting: Object.fromEntries(held.map((r) => [r, sources[r].filter((s) => state.nodes[s].phase !== "done")])) };
}

// Where spec goes in the ship: first, where the epic changed what its release gives the others, else
// last; by the session's --spec, asked, over either. A ship under way keeps its own, and --spec
// changes it only while spec has not passed its gate in it.
function placeSpec(dir, state, asked, deps) {
  if (!state.order.includes("spec")) {
    if (asked) throw new Error(`--spec ${asked}: spec is not in this ship`);
    return;
  }
  if (!asked || asked === state.spec) return;
  if (state.nodes.spec.phase !== "gated") throw new Error(`--spec ${asked}: spec is ${state.nodes.spec.phase} in this ship already, ${state.spec}`);
  state.spec = asked;
  state.booked = false;
  state.order = orderOf(dir, state.order, asked);
  state.nodes = nodesOf(state.order, state.nodes);
}

// The nodes by the order, each as it stands, a new one gated.
const nodesOf = (order, nodes = {}) => Object.fromEntries(order.map((r) => [r, nodes[r] ?? { phase: "gated", pinned: [], pr: null, merge: null, tag: null, reruns: [], draft: false, closed: false, reopened: null, early: null }]));

// The ship of the epic: the repositories it changed, by .stand/ship.json when a ship began already.
// Before the first pull request, each must have passed the gate at its head and have its text.
// spec last, after every other and infra, stops once before it, planned: the session commits the
// epic's bookkeeping in spec's clone, and the ship again gates spec at its new head and ships it, so
// that the bookkeeping goes in spec's one pull request.
export async function ship(named, deps, { spec: asked = null } = {}) {
  const { epic, dir } = epicOf(deps, named);
  const file = shipFile(dir);
  let state = shipStateOf(readJson(file), epic, clonesOf(dir));
  if (!state) {
    const touched = touchedOf(dir, deps);
    if (!touched.length) throw new Error("no clone has commits beyond main: nothing to ship");
    if (asked && !touched.includes("spec")) throw new Error(`--spec ${asked}: spec is not in this ship`);
    const released = touched.includes("spec") ? specReleasedOf(dir, deps) : [];
    const place = asked ?? (released.length ? "first" : "last");
    const order = orderOf(dir, touched, place);
    for (const repo of order) {
      if (GATES[repo] && !gatedAt(dir, repo, deps)) throw new Error(`${repo} has not passed the gate at its head: xrepo gate first`);
      textOf(dir, repo);
    }
    state = { epic, order, nodes: nodesOf(order), spec: place, booked: false };
    if (touched.includes("spec")) deps.progress?.({ repo: "spec", place, by: asked ? "--spec" : released.slice(0, 10) });
  } else {
    placeSpec(dir, state, asked, deps);
    // Ordered again by what the clones depend on now: a .github/pins.json fixed since names
    // sources that the order of the run before, which could not read it, left out.
    state.order = orderOf(dir, state.order, state.spec);
    state.nodes = nodesOf(state.order, state.nodes);
  }
  save(file, state);
  // spec last waits for every other: held until the stop for the bookkeeping is behind it.
  const last = state.spec === "last" && state.order.length > 1 && state.order.at(-1) === "spec";
  const hold = last && !state.booked ? "spec" : null;
  let { stops, waiting } = await shipGraph(dir, epic, state, deps, hold);
  // infra deploys the releases of api and app: its pins raise deploy/production.json, and infra ships
  // only once its head names each release this ship made. A ship that released either is not done
  // before infra has shipped.
  const released = deployedOf(state);
  const deployed = Object.keys(released);
  if (deployed.length && !clonesOf(dir).includes("infra")) {
    stops.push({ repo: "infra", stopped: `infra: ${deployed.map((r) => `${r} ${released[r]}`).join(", ")} reach the deployment, and the epic has no clone of infra: xrepo up ${epic} infra, then ship again` });
  } else if (!stops.length && deployed.length && !state.order.includes("infra")) {
    state.order.splice(last ? state.order.length - 1 : state.order.length, 0, "infra");
    state.nodes = nodesOf(state.order, state.nodes);
    save(file, state);
    ({ stops, waiting } = await shipGraph(dir, epic, state, deps, hold));
  }
  if (hold && !stops.length) {
    state.booked = true;
    save(file, state);
    return { epic, paused: { repo: "spec", why: "bookkeeping", next: `every other node is done: commit the epic's bookkeeping in spec's clone, then ship again, which gates spec at its new head and ships it` }, flakes: flakesOf(state), nodes: state.nodes };
  }
  save(file, state);
  if (stops.length) return { epic, stops, waiting, flakes: flakesOf(state), nodes: state.nodes };
  return { epic, shipped: true, flakes: flakesOf(state), nodes: state.nodes, record: setAside(dir, state) };
}
