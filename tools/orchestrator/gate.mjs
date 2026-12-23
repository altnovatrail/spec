// xrepo's way to a pull request: sync merges main into the epic's branch of each clone,
// push sends the branch to GitHub, and gate runs, before any pull request, the CI of each
// repository the epic changed in that repository's own container — its recipes ci-*, the browsers
// its CI runs, spec's check of its documents, then patchcov against its codecov.yml — with spec's
// submodules at the clone of spec. ship.mjs carries the pull requests after the author's «да».

import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { DOCKER } from "../shared.mjs";
import { STAND, stamp } from "./stand.mjs";
import { GIT_ENV } from "./runs.mjs";
import { checkRepo, clonesOf, containerId, COVERED_BY_GUARDS, docker, epicOf, git, GUARDS, pinnedOf, up } from "./xrepo.mjs";

// The checks of Go's shared workflow, and of TypeScript's, whose `just ci` runs the browsers.
const GO = ["ci-lint", "ci-test", "ci-vuln", "ci-licenses"];
const TS = ["ci"];
// spec's own: the steps `toolchain.sh spec <recipe>` of its ci.yml but the release's, coverage —
// its tests, the check that each module is in a report, and ci-test, Go's profile —, and the rest
// of Go's workflow. A test holds it to ci.yml.
export const SPEC_GATE = ["docs-check", "format-check", "admission-check", "deployment-check", "legal-check", "consent-age-check", "export-check", "widget-protocol-check", "types-check", "contracts-check", "go-check", "licenses-check", "coverage", "ci-lint", "ci-vuln", "ci-licenses"];
// modules' own, with no Go: the steps `toolchain.sh run just <recipe>` of its ci.yml but the gate
// of sim's inputs.
export const MODULES_GATE = ["module-kit-verify", "canvas-verify", "tasks-lint", "tasks-test", "tasks-vuln", "tasks-licenses", "tasks-sources", "widgets-verify", "test", "modules-check", "eval-check", "eval-match"];
// The recipes of each repository's gate: its kind's, and the jobs of its ci.yml that run one recipe
// of its own. The jobs that build on several platforms, an image or a gate of sim stay with CI.
// infra has none: its CI's own recipes take the tools of OpenTofu and real releases, and its
// documents alone are checked here.
export const GATES = {
  spec: SPEC_GATE,
  ".github": GO,
  "module-kit": GO,
  "learner-model": [...GO, "ci-proto", "ci-release"],
  engine: [...GO, "ci-contracts"],
  tutor: [...GO, "ci-sample-check", "ci-canvas-check"],
  api: [...GO, "ci-modules"],
  sim: GO,
  modules: MODULES_GATE,
  canvas: TS,
  app: TS,
  "skill-map": TS,
  widgets: TS,
  "picture-kit": TS,
  infra: [],
};
// spec's check of another repository's documents, their citations and their budgets, which its CI
// runs by .github's documents.yml: from the root, by the justfile of the submodule spec.
const DOCUMENTS = "docs-check-repo";
// What a repository's gate runs: its recipes, then the check of its documents, which spec has of
// its own.
export const recipesOf = (repo) => (repo === "spec" ? GATES.spec : [...GATES[repo], DOCUMENTS]);
// How long one recipe may run: spec's coverage and app's browsers take the longest.
export const RECIPE_MS = 90 * 60_000;
const PUSH = Object.entries(GIT_ENV).filter(([k]) => k.startsWith("GIT_CONFIG_VALUE_")).flatMap(([, value]) => ["-c", `credential.helper=${value}`]);

// The clone's head, and whether it is ahead of origin/main once main is fetched: a clone the epic
// has changed. spec is one too, only when changed.
export function touchedOf(dir, deps, named = []) {
  const all = clonesOf(dir);
  for (const repo of named) if (!all.includes(repo)) throw new Error(`${repo} has no clone in ${dir}`);
  return all.filter((repo) => {
    const clone = path.join(dir, repo);
    git(deps, clone, ["fetch", "--quiet", "origin", "main"]);
    if (named.length) return named.includes(repo);
    return Number(git(deps, clone, ["rev-list", "--count", "origin/main..HEAD"]).trim()) > 0;
  });
}

const conflicts = (deps, clone) => git(deps, clone, ["diff", "--name-only", "--diff-filter=U"]).split("\n").filter(Boolean);

// main into each clone's branch by a merge commit, signed off; a conflict is left for the session to
// resolve, with its files. Once every clone has merged, the wiring is renewed.
export function sync(named, deps) {
  const { epic, dir } = epicOf(deps, named);
  const rows = clonesOf(dir).map((repo) => {
    const clone = path.join(dir, repo);
    git(deps, clone, ["fetch", "--quiet", "origin", "main"]);
    try {
      git(deps, clone, ["merge-base", "--is-ancestor", "origin/main", "HEAD"]);
      return { repo, sync: "up to date" };
    } catch {
      // main has commits the branch does not.
    }
    // A branch with no commit of its own only follows main: a merge commit would make it one the
    // epic changed.
    if (!Number(git(deps, clone, ["rev-list", "--count", "origin/main..HEAD"]).trim())) {
      git(deps, clone, ["merge", "--quiet", "--ff-only", "origin/main"]);
      return { repo, sync: "fast-forward", head: git(deps, clone, ["rev-parse", "HEAD"]).trim() };
    }
    try {
      git(deps, clone, [...(deps.identity ?? []), "merge", "--no-ff", "--signoff", "--no-edit", "origin/main"]);
      return { repo, sync: "merged", head: git(deps, clone, ["rev-parse", "HEAD"]).trim() };
    } catch (error) {
      const files = conflicts(deps, clone);
      if (!files.length) throw error;
      return { repo, sync: "conflict", files };
    }
  });
  const conflicted = rows.filter((r) => r.sync === "conflict");
  if (!conflicted.length && rows.some((r) => r.sync === "merged" || r.sync === "fast-forward")) up(epic, [], deps);
  return { epic, clones: rows, conflicts: conflicted.map((r) => r.repo) };
}

// Each clone on the epic's branch ahead of GitHub's, or not there yet, pushed with gh's credential
// helper, as the orchestrator's own git takes it. A clone on another branch stops it before any push; main is never pushed.
export function push(named, deps, only = null) {
  const { epic, dir } = epicOf(deps, named);
  const repos = only ?? clonesOf(dir);
  for (const repo of repos) {
    const branch = git(deps, path.join(dir, repo), ["branch", "--show-current"]).trim();
    if (branch !== epic) throw new Error(`${repo} is on ${branch || "a detached HEAD"}, not on the epic's branch ${epic}`);
  }
  return repos.map((repo) => {
    const clone = path.join(dir, repo);
    const remote = git(deps, clone, ["ls-remote", "--heads", "origin", epic]).trim().split(/\s+/)[0] || null;
    const head = git(deps, clone, ["rev-parse", "HEAD"]).trim();
    if (remote === head) return { repo, push: "up to date", head };
    git(deps, clone, [...PUSH, "push", "--quiet", "--set-upstream", "origin", `${epic}:${epic}`]);
    return { repo, push: remote ? "pushed" : "new", head };
  });
}

// A command in a container, its output to a log of the stand, by docker exec in the background:
// recipes of different repositories run at once. Its exit status, or "timeout". coreutils' timeout
// ends it inside the container, with all it started, since a signal to docker exec here would
// leave the recipe running there; the timer here only outlasts it.
function execTo(deps, id, workdir, env, script, args, log, timeout) {
  const program = deps.dockerProgram ?? DOCKER;
  const vars = Object.entries(env).flatMap(([k, v]) => ["--env", `${k}=${v}`]);
  const seconds = Math.max(1, Math.ceil(timeout / 1000));
  const argv = ["exec", "--user", "vscode", "--workdir", workdir, ...vars, id, "bash", "-lc", `LOG=$2; timeout --kill-after=30 ${seconds} bash -c ${shellQuote(script)} bash "$@" > "$LOG" 2>&1`, "bash", ...args];
  return new Promise((resolve) => {
    const child = spawn(program, argv, { env: deps.env ?? process.env, stdio: "ignore" });
    const timer = setTimeout(() => {
      child.kill("SIGKILL");
      resolve("timeout");
    }, timeout + 60_000);
    child.on("exit", (code) => {
      clearTimeout(timer);
      resolve(code === 124 || code === 137 ? "timeout" : code);
    });
    child.on("error", () => {
      clearTimeout(timer);
      resolve(127);
    });
  }).then((status) => ({ status, log }));
}

export const shellQuote = (text) => `'${text.replaceAll("'", "'\\''")}'`;

// A recipe's log, without what just and go run add after the recipe's own last word.
const JUST_ERROR = /^error: recipe `[^`]+` failed( on line \d+)? with exit code \d+$/i;
const logOf = (file) => {
  try {
    return fs.readFileSync(file, "utf8").trimEnd().split("\n").filter((l) => !JUST_ERROR.test(l) && !/^exit status \d+$/.test(l));
  } catch {
    return [];
  }
};

// A failure of ci-licenses under the wiring: go-licenses finds no LICENSE in a module go.work
// replaces with a clone — spec/contracts keeps spec's at the root — and nothing else. Without
// the wiring, at ship, the check runs on the modules of go.mod.
function onlyReplaced(lines, replaced) {
  // klog's warnings, as W1121 00:37:21 library.go:141], name a library too, and are no failure.
  const libraries = lines.filter((l) => /\blibrary\b/i.test(l) && !/^[IWEF]\d{4} /.test(l));
  return libraries.length > 0 && libraries.every((l) => {
    const found = /^Did not find license for library '([^']+)'\.?$/.exec(l)?.[1];
    return Boolean(found) && replaced.some((m) => found === m || found.startsWith(`${m}/`));
  });
}

// A failure of ci-lint under the wiring in its step release-licenses, which names the first module
// whose folder holds no LICENSE and stops: one go.work replaces with a clone, as spec/contracts.
// The licenses after it and the pin of spec, the steps after release-licenses, go unchecked at
// the gate; ship, with no go.work, runs them all.
const NO_LICENSE = /^release-licenses: (\S+) has no LICENSE, LICENSE\.txt, LICENSE\.md or COPYING$/;
const replacedWithoutLicense = (lines, replaced) => replaced.includes(NO_LICENSE.exec(lines.at(-1) ?? "")?.[1]);

// The modules the go.work of a tree replaces with a clone of the epic: by a path from the clone, or
// whole, as a copy of the gate as released has it.
function replacedOf(tree) {
  try {
    return [...fs.readFileSync(path.join(tree, "go.work"), "utf8").matchAll(/^[ \t]*(?:replace[ \t]+)?(\S+)[ \t]+=>[ \t]+(?:\.\.)?\//gm)].map((m) => m[1]);
  } catch {
    return [];
  }
}

// The commit a clone's link of its submodule spec names, or null where it has none.
export function specLinkOf(deps, clone) {
  const link = git(deps, clone, ["ls-files", "--stage", "--", "spec"]);
  return link.startsWith("160000 ") ? link.split(/\s+/)[1] : null;
}

// Each submodule spec of the clones at the clone of spec's HEAD, in its working tree only: the
// gate checks with spec's rules, recipes and files of the epic, and pin commits the move. Once
// spec is pinned to its release, or at ship, at the commit each clone's own link names, as its CI
// checks out.
function alignSubmodules(dir, repos, deps, atLink) {
  const head = git(deps, path.join(dir, "spec"), ["rev-parse", "HEAD"]).trim();
  const released = atLink || Boolean(pinnedOf(dir).spec);
  const aligned = [];
  for (const repo of repos.filter((r) => r !== "spec")) {
    const clone = path.join(dir, repo);
    const link = specLinkOf(deps, clone);
    if (!link) continue;
    if (!fs.existsSync(path.join(clone, "spec", ".git"))) git(deps, clone, ["submodule", "update", "--init", "--quiet", "--", "spec"]);
    const sub = path.join(clone, "spec");
    const want = released ? link : head;
    if (git(deps, sub, ["rev-parse", "HEAD"]).trim() !== want) {
      if (released) git(deps, clone, ["submodule", "update", "--quiet", "--", "spec"]);
      else {
        git(deps, sub, ["fetch", "--quiet", path.join(dir, "spec"), "HEAD"]);
        git(deps, sub, ["checkout", "--quiet", "--detach", "FETCH_HEAD"]);
      }
    }
    aligned.push(repo);
  }
  return { head, aligned };
}

// spec's list of licenses, as Go's workflow gives ALLOWED_LICENSES, from the clone of spec.
function allowedLicenses(dir, deps) {
  const out = docker(deps, ["exec", "--user", "vscode", "--workdir", path.join(dir, "spec"), containerId("spec", deps), "bash", "-lc", "just licenses-allowed"]);
  return out.split("\n").map((l) => l.trim()).filter((l) => /^[\w.+-]+$/.test(l)).join(",");
}

// Whether a guard passes a failure by: its log's last line, and any line the guard asks for beside it.
export const passedBy = (guard, lines) => guard.pattern.test(lines.at(-1) ?? "") && (!guard.seen || lines.some((l) => guard.seen.test(l)));

// The guards a repository's gate passes by: only while its tree has a go.work. A wired Go clone's
// ci-licenses is one too, by onlyReplaced.
function guardsOf(tree, repo) {
  if (!fs.existsSync(path.join(tree, "go.work"))) return null;
  return GUARDS[repo] ?? [];
}

// What patchcov says of a repository's gate by its exit status and what it measured: a coverage
// below the target is allowed only where the tests the wiring skips are those that cover the code.
export function patchcovStatus(repo, status, measured, skipped) {
  if (status === 0) return "passed";
  return measured && skipped.length && COVERED_BY_GUARDS.has(repo) ? "allowed: patchcov: the tests skipped under the wiring cover the code" : "failed";
}

// The gate of one repository: its recipes one after another in its container, then patchcov; in
// the clone, or in the copy of the gate as released, local, whose own guards it passes by too, with
// what local puts before each recipe, vars. A guard of kind "any" holds for any recipe.
async function gateOne(dir, repo, deps, { licenses, local = null }) {
  const clone = local?.copy ?? path.join(dir, repo);
  const id = containerId(repo, deps);
  const wired = guardsOf(clone, repo);
  const guards = [...(wired ?? []), ...(local?.guards ?? [])];
  const skipped = guards.filter((g) => g.kind === "test").map((g) => g.name);
  const head = git(deps, path.join(dir, repo), ["rev-parse", "HEAD"]).trim();
  const results = [];
  for (const recipe of recipesOf(repo)) {
    const env = {};
    if (GO.includes(recipe) && repo !== "spec") env.ALLOWED_LICENSES = licenses;
    if (recipe === "ci-test" && skipped.length) env.GOFLAGS = `-skip=^(${skipped.join("|")})$`;
    const log = path.join(dir, STAND, `gate-${repo}-${recipe}-${stamp(deps.now())}.log`);
    const { status } = await execTo(deps, id, clone, env, `${local?.vars ?? ""}${recipe === DOCUMENTS ? 'just -f spec/justfile "$1"' : 'just "$1"'}`, [recipe, log], log, deps.recipeMs ?? RECIPE_MS);
    const row = { recipe, status: status === 0 ? "passed" : status === "timeout" ? "timeout" : "failed", log };
    if (row.status === "failed") {
      const lines = logOf(log);
      const guard = guards.find((g) => (g.kind === recipe || g.kind === "any") && passedBy(g, lines));
      if (guard) row.status = `allowed: ${guard.name}`;
      else if (recipe === "ci-licenses" && wired && onlyReplaced(lines, replacedOf(clone))) row.status = "allowed: just ci-licenses: the modules go.work replaces";
      else if (recipe === "ci-lint" && wired && replacedWithoutLicense(lines, replacedOf(clone))) row.status = "allowed: just ci-lint: release-licenses of the modules go.work replaces";
    }
    results.push(row);
  }
  let patchcov = null;
  if (fs.existsSync(path.join(clone, ".github", "codecov.yml"))) {
    const log = path.join(dir, STAND, `gate-${repo}-patchcov-${stamp(deps.now())}.log`);
    const { status } = await execTo(deps, id, clone, {}, 'node "$1"', [path.join(dir, "spec", "tools", "patchcov", "main.mjs"), log], log, deps.recipeMs ?? RECIPE_MS);
    let measured = null;
    try {
      measured = JSON.parse(fs.readFileSync(log, "utf8").split("\n").find((l) => l.startsWith("{")) ?? "null");
    } catch {
      // no JSON: the log says why
    }
    patchcov = { status: patchcovStatus(repo, status, measured, skipped), log, ...(measured ? { coverage: measured.coverage, target: measured.target, hits: measured.hits, misses: measured.misses, partials: measured.partials, files: measured.files.filter((f) => f.misses.length || f.partials.length) } : {}) };
  }
  const passes = (r) => r.status === "passed" || r.status.startsWith("allowed");
  const pass = results.every(passes) && (patchcov === null || passes(patchcov));
  const released = local ? { copy: local.copy, released: local.released } : {};
  return { repo, head, spec: git(deps, path.join(dir, "spec"), ["rev-parse", "HEAD"]).trim(), pass, wired: Boolean(wired), skipped, ...released, recipes: results, patchcov };
}

// A repository's gate as released: its copy pinned to the upstreams' releases built here, then its
// gate there. A release that cannot be built, or a pin that fails, fails the repository's gate and
// says why; a repository with nothing to play is gated in its clone.
async function gateReleased(dir, repo, upstreams, deps, { licenses, builds }) {
  const { rehearse } = await import("./local.mjs");
  let local;
  try {
    local = rehearse(dir, repo, upstreams, deps, builds);
  } catch (error) {
    const head = git(deps, path.join(dir, repo), ["rev-parse", "HEAD"]).trim();
    return { repo, head, spec: git(deps, path.join(dir, "spec"), ["rev-parse", "HEAD"]).trim(), pass: false, wired: false, skipped: [], rehearsal: error.message, recipes: [], patchcov: null };
  }
  const result = await gateOne(dir, repo, deps, { licenses, local });
  // A copy that passed is of no more use, and its node_modules may be large; one that failed stays
  // for the session to read.
  if (local && result.pass) docker(deps, ["exec", "--user", "vscode", "--workdir", dir, containerId(repo, deps), "rm", "-rf", "--", local.copy]);
  return result;
}

// The gate: the repositories named, or those the epic changed, each clean, their submodules spec at
// the clone of spec; each repository's recipes in its own container, one repository after another:
// beside another's suite, the browsers' tests of app and canvas pass their time limits.
// Its record is .stand/gate.json, each repository's result by the head it checked. Ship's gate
// takes each submodule at its link, atLink. `place`, "first" or "last", is where the ship to come
// puts spec, by its own --spec: last, no repository is gated as pinned to spec's next release.
export async function gate(named, repos, deps, { atLink = false, place = null } = {}) {
  for (const repo of repos) checkRepo(repo);
  const { epic, dir } = epicOf(deps, named);
  const all = touchedOf(dir, deps, repos);
  if (!all.length) throw new Error("no clone has commits beyond main: nothing to gate");
  // A repository with no known gate is checked by its pull request alone, and infra but for its
  // documents.
  const unchecked = all.filter((r) => !GATES[r]?.length);
  const touched = all.filter((r) => GATES[r]);
  for (const repo of touched) {
    const changed = git(deps, path.join(dir, repo), ["status", "--porcelain", "--ignore-submodules=all"]).trim();
    if (changed) throw new Error(`${repo} has changes not committed: the gate checks commits, as CI does`);
  }
  // The gate as released, but in ship's gate, whose upstreams are released and pinned: which
  // upstreams each repository plays, among the clones the epic changed, each clean as well.
  let rehearsal = {};
  if (!atLink) {
    const changed = repos.length ? touchedOf(dir, deps) : all;
    const { rehearsalOf } = await import("./local.mjs");
    rehearsal = rehearsalOf(dir, touched, changed, deps, place);
    for (const up of new Set(Object.values(rehearsal).flat())) {
      if (git(deps, path.join(dir, up), ["status", "--porcelain", "--ignore-submodules=all"]).trim()) throw new Error(`${up} has changes not committed: its release is built here from its commits, as its release is`);
    }
  }
  const submodules = alignSubmodules(dir, clonesOf(dir), deps, atLink);
  const licenses = touched.some((r) => r !== "spec" && GATES[r]?.includes("ci-licenses")) ? allowedLicenses(dir, deps) : "";
  const results = [];
  const builds = new Map();
  for (const repo of touched) results.push(rehearsal[repo]?.length ? await gateReleased(dir, repo, rehearsal[repo], deps, { licenses, builds }) : await gateOne(dir, repo, deps, { licenses }));
  const file = path.join(dir, STAND, "gate.json");
  let record = {};
  try {
    record = JSON.parse(fs.readFileSync(file, "utf8"));
  } catch {
    // the first gate of the epic
  }
  record = { epic, spec: submodules.head, repos: { ...record.repos, ...Object.fromEntries(results.map((r) => [r.repo, { ...r, at: deps.now().toISOString() }])) } };
  fs.writeFileSync(file, `${JSON.stringify(record, null, 1)}\n`);
  return { epic, pass: results.every((r) => r.pass), submodules: submodules.aligned, repos: results, unchecked: unchecked.map((repo) => ({ repo, why: GATES[repo] ? "its documents alone are checked here: the rest of its CI is read by hand, then by its pull request" : "no gate is known: its CI is read by hand, then by its pull request" })) };
}

// Whether the last gate passed the clone at its head now, with spec's clone where it was, and each
// upstream whose release it played built from the head its clone is at.
export function gatedAt(dir, repo, deps) {
  let record;
  try {
    record = JSON.parse(fs.readFileSync(path.join(dir, STAND, "gate.json"), "utf8")).repos?.[repo];
  } catch {
    return false;
  }
  const headOf = (r) => git(deps, path.join(dir, r), ["rev-parse", "HEAD"]).trim();
  const upstreams = Object.entries(record?.released ?? {});
  return Boolean(record?.pass) && record.head === headOf(repo) && record.spec === headOf("spec") && upstreams.every(([up, r]) => fs.existsSync(path.join(dir, up, ".git")) && r?.head === headOf(up));
}
