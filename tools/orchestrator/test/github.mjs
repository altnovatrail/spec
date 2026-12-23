// A made-up GitHub for xrepo's ship, over the origins of world.mjs: gh's pull requests — opened,
// as drafts too, marked ready, checked, brought up to date and merged into the origin's main —, the runs of main, the releases
// a merge makes, and fetch's npm, Go proxy and SonarCloud. None is a real service.

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { git } from "../../shared.mjs";

const PASS = (name) => ({ __typename: "CheckRun", name, status: "COMPLETED", conclusion: "SUCCESS", detailsUrl: `https://github.com/altnovatrail/x/actions/runs/7/job/1` });
const CHECKS = ["CI / test", "codecov/patch", "SonarCloud Code Analysis"];
const ID = ["-c", "user.name=t", "-c", "user.email=t@example.com"];

// The service: `releases` names the tag a merge into each repository releases, none for a
// repository that releases nothing; `on` lets a test change a pull request as gh views it — its
// `stale`, a head GitHub names in place of the branch's; `assets` the files of a repository's
// releases, by name, which a download writes as they are and leaves out where none is named;
// `rerun` what a job rerun by gh comes to, by its run and its name — passed by default.
export function github(w, { releases = {}, on = {}, assets = {}, rerun = () => ({}) } = {}) {
  const prs = [];
  // The checks of a repository's last merged pull request, by name, where a test gives them.
  const merged = {};
  const runs = new Map();
  // The runs of GitHub Actions behind a pull request's checks, by id: their status, attempt and
  // the jobs of their latest attempt. A job no runner took ran no step and holds GitHub's
  // annotation of it.
  const actions = new Map();
  let ids = 1000;
  const jobOf = (name, { status = "completed", conclusion = "success", noRunner = false, cancelled = false } = {}) => {
    const id = ids++;
    const none = noRunner || cancelled;
    const annotations = noRunner ? [{ message: "The job was not acquired by Runner of type hosted even after multiple attempts" }] : cancelled ? [{ message: "The run was canceled by @someone." }] : [];
    return { id, name, status, conclusion: none ? "cancelled" : conclusion, steps: none ? [] : [{ name: "Run" }], check_run_url: `https://api.github.com/repos/altnovatrail/x/check-runs/${id}`, annotations };
  };
  // A run of a pull request's checks, with a job of each name and how it went.
  const action = (run, jobs, status = "completed") => {
    actions.set(String(run), { status, attempt: 1, jobs: Object.entries(jobs).map(([name, how]) => jobOf(name, how)) });
  };
  const checksOf = (...ids) =>
    ids.flatMap((run) =>
      actions.get(String(run)).jobs.map((j) => ({ __typename: "CheckRun", name: j.name, status: j.status.toUpperCase(), conclusion: j.conclusion.toUpperCase(), detailsUrl: `https://github.com/altnovatrail/x/actions/runs/${run}/job/${j.id}` })),
    );
  const mainRun = (id) => [...runs.values()].flat().find((r) => String(r.databaseId) === String(id));
  const tags = new Map();
  const calls = [];
  const repoOf = (args) => args[args.indexOf("-R") + 1].split("/")[1];
  const pr = (args) => prs.find((p) => p.number === Number(args[2]) && p.repo === repoOf(args));
  const head = (p) => git(w.origin(p.repo), ["rev-parse", p.head]).trim();
  // A link to the Actions of the made-up repository x is one of the pull request's own repository.
  const rollup = (p) => (p.checks ?? CHECKS.map(PASS)).map((c) => (c.detailsUrl?.startsWith("https://github.com/altnovatrail/x/") ? { ...c, detailsUrl: c.detailsUrl.replace("/altnovatrail/x/", `/altnovatrail/${p.repo}/`) } : c));
  const api = (endpoint) => {
    const [, , repo, ...rest] = endpoint.split("/");
    const tail = rest.join("/");
    if (tail === "actions/workflows") return { workflows: (repo === "infra" ? ["CI", "Deploy"] : ["CI", "Release"]).map((name) => ({ name })) };
    if (tail === "releases/latest") {
      const listed = tags.get(repo) ?? ["v0.0.1"];
      if (!listed.length) throw new Error("gh: Not Found (HTTP 404)");
      return { tag_name: [...listed].at(-1) };
    }
    if (tail.startsWith("releases/tags/")) {
      if (!(tags.get(repo) ?? []).includes(tail.slice("releases/tags/".length))) throw new Error("gh: Not Found (HTTP 404)");
      return { draft: false };
    }
    if (tail.startsWith("compare/")) {
      const [sha, tag] = tail.slice("compare/".length).split("...");
      try {
        const at = git(w.origin(repo), ["rev-parse", `${tag}^{commit}`]).trim();
        if (at === sha) return { status: "identical" };
        git(w.origin(repo), ["merge-base", "--is-ancestor", sha, at]);
        return { status: "ahead" };
      } catch {
        return { status: "behind" };
      }
    }
    const run = /^actions\/runs\/(\d+)(\/jobs\?per_page=100)?$/.exec(tail);
    if (run && actions.has(run[1])) {
      const a = actions.get(run[1]);
      return run[2] ? { jobs: a.jobs.map(({ annotations, ...j }) => j) } : { status: a.status, run_attempt: a.attempt };
    }
    if (run && mainRun(run[1])) {
      const r = mainRun(run[1]);
      return run[2] ? { jobs: [{ id: r.databaseId * 10, name: r.workflowName, status: r.status, conclusion: r.conclusion, steps: [{ name: "Run" }] }] } : { status: r.status, run_attempt: r.attempt };
    }
    const notes = /^check-runs\/(\d+)\/annotations$/.exec(tail);
    if (notes) return [...actions.values()].flatMap((a) => a.jobs).find((j) => String(j.id) === notes[1])?.annotations ?? [];
    if (tail.startsWith("commits/")) return { sha: git(w.origin(repo), ["rev-parse", `${tail.slice("commits/".length)}^{commit}`]).trim() };
    if (tail.startsWith("contents/go.mod?ref=")) {
      return git(w.origin(repo), ["show", `${tail.split("=")[1]}:go.mod`]);
    }
    throw new Error(`fake gh: no api ${endpoint}`);
  };
  const gh = (args) => {
    calls.push(args);
    const [what, verb] = args;
    if (what === "api") {
      const endpoint = args[args.indexOf("--") + 1];
      const answer = api(endpoint);
      return typeof answer === "string" ? answer : JSON.stringify(answer);
    }
    if (what === "pr" && verb === "list") {
      const repo = repoOf(args);
      if (args.includes("merged")) return JSON.stringify([{ number: 1, statusCheckRollup: (merged[repo] ?? CHECKS).map(PASS) }]);
      return JSON.stringify(prs.filter((p) => p.repo === repo && p.state === "OPEN" && p.head === args[args.indexOf("--head") + 1]).map((p) => ({ number: p.number, isDraft: p.isDraft })));
    }
    // Numbered by repository, as GitHub numbers them; a draft's merge state is DRAFT.
    if (what === "pr" && verb === "create") {
      const repo = repoOf(args);
      const isDraft = args.includes("--draft");
      const p = { repo, number: prs.filter((x) => x.repo === repo).length + 101, head: args[args.indexOf("--head") + 1], title: args[args.indexOf("--title") + 1], body: fs.readFileSync(args[args.indexOf("--body-file") + 1], "utf8"), state: "OPEN", isDraft, mergeState: isDraft ? "DRAFT" : "CLEAN", views: 0 };
      prs.push(p);
      return `https://github.com/altnovatrail/${repo}/pull/${p.number}\n`;
    }
    if (what === "pr" && verb === "ready") {
      const p = pr(args);
      p.isDraft = false;
      if (p.mergeState === "DRAFT") p.mergeState = "CLEAN";
      return "";
    }
    if (what === "pr" && verb === "view") {
      const p = pr(args);
      if (args.includes("mergeCommit")) return JSON.stringify({ mergeCommit: { oid: p.merge } });
      p.views += 1;
      on[p.repo]?.(p);
      return JSON.stringify({ state: p.state, mergeStateStatus: p.mergeState, headRefOid: p.stale ?? head(p), statusCheckRollup: rollup(p) });
    }
    // Closed and opened again, by the count of it.
    if (what === "pr" && verb === "close") {
      pr(args).state = "CLOSED";
      return "";
    }
    if (what === "pr" && verb === "reopen") {
      const p = pr(args);
      p.state = "OPEN";
      p.reopened = (p.reopened ?? 0) + 1;
      return "";
    }
    if (what === "pr" && verb === "update-branch") {
      const p = pr(args);
      const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "update-"));
      git(tmp, ["clone", "--quiet", "--branch", p.head, w.origin(p.repo), "c"]);
      git(path.join(tmp, "c"), [...ID, "merge", "--quiet", "--no-edit", "origin/main"]);
      git(path.join(tmp, "c"), ["push", "--quiet", "origin", p.head]);
      fs.rmSync(tmp, { recursive: true, force: true });
      p.mergeState = "CLEAN";
      return "";
    }
    if (what === "pr" && verb === "merge") {
      const p = pr(args);
      const origin = w.origin(p.repo);
      git(origin, [...ID, "merge", "--quiet", "--no-ff", "-m", `Merge pull request #${p.number}`, p.head]);
      p.merge = git(origin, ["rev-parse", "HEAD"]).trim();
      p.state = "MERGED";
      const tag = releases[p.repo];
      if (tag) {
        git(origin, ["tag", tag, p.merge]);
        tags.set(p.repo, [...(tags.get(p.repo) ?? []), tag]);
      }
      runs.set(p.merge, [{ databaseId: ids++, workflowName: "CI", status: "completed", conclusion: "success", attempt: 1 }, ...(p.repo === "infra" ? [] : [{ databaseId: ids++, workflowName: "Release", status: "completed", conclusion: "success", attempt: 1 }])]);
      return "";
    }
    // spec's release: its deployment's archive and signature, and another asset; a download writes
    // what each named file of the tag holds.
    if (what === "release" && verb === "view") return JSON.stringify({ assets: ["deployment-1.tar.gz", "deployment-1.tar.gz.sigstore.json", "SHA256SUMS"].map((name) => ({ name })) });
    if (what === "release" && verb === "download") {
      const into = args[args.indexOf("--dir") + 1];
      const own = assets[repoOf(args)];
      args.forEach((a, i) => args[i - 1] === "--pattern" && (!own || Object.hasOwn(own, a)) && fs.writeFileSync(path.join(into, a), own ? own[a] : `${repoOf(args)} ${args[2]}: ${a}\n`));
      return "";
    }
    if (what === "run" && verb === "list") {
      const list = runs.get(args[args.indexOf("--commit") + 1]) ?? [];
      const out = JSON.stringify(list);
      if (list.later) list.unshift(list.later);
      delete list.later;
      return out;
    }
    // A rerun of the failed jobs of a run, or of one job: each a new job, as `rerun` says; a run
    // of main's CI rerun green is followed by a Release of its own, as workflow_run does.
    if (what === "run" && verb === "rerun") {
      const id = args[2];
      const only = args.includes("--job") ? args[args.indexOf("--job") + 1] : null;
      if (actions.has(id)) {
        const a = actions.get(id);
        a.attempt += 1;
        a.jobs = a.jobs.map((j) => (only ? String(j.id) === only : !["success", "skipped"].includes(j.conclusion) || j.status !== "completed") ? jobOf(j.name, rerun(id, j.name)) : j);
        return "";
      }
      const r = mainRun(id);
      if (!r) throw new Error(`fake gh: no run ${id}`);
      r.attempt += 1;
      r.conclusion = rerun(id, r.workflowName).conclusion ?? "success";
      const list = [...runs.values()].find((l) => l.includes(r));
      // The Release that follows comes a list later, as GitHub makes it a little after CI ends.
      if (r.workflowName === "CI" && r.conclusion === "success" && list.some((x) => x.workflowName === "Release" && x.conclusion === "skipped")) list.later = { databaseId: ids++, workflowName: "Release", status: "completed", conclusion: "success", attempt: 1 };
      return "";
    }
    if (what === "run" && verb === "view") return "test\n--- FAIL: TestX\nFAIL\n";
    throw new Error(`fake gh: no ${args.join(" ")}`);
  };
  // SonarCloud's word on every pull request; `of`, given a pull request, may answer for it instead.
  const sonar = { total: 0, issues: [], gate: "OK", of: () => null };
  const answer = (body, ok = true) => ({ ok, json: async () => body, arrayBuffer: async () => new ArrayBuffer(0) });
  const fetched = [];
  const fetch = async (url) => {
    fetched.push(url);
    if (url.startsWith("https://registry.npmjs.org/")) return answer({ dist: { tarball: "https://registry.npmjs.org/a.tgz" } });
    if (url.startsWith("https://proxy.golang.org/")) return answer({});
    if (url.includes("/api/") && sonar.down) return answer({}, false);
    const repo = /(?:componentKeys|projectKey)=altnovatrail_([\w.-]+)/.exec(url)?.[1];
    const number = Number(/pullRequest=(\d+)/.exec(url)?.[1]);
    const p = prs.find((x) => x.repo === repo && x.number === number);
    const said = { total: sonar.total, issues: sonar.issues, gate: sonar.gate, ...(p && sonar.of(p)) };
    if (url.includes("/api/issues/search")) return answer({ total: said.total, issues: said.issues });
    if (url.includes("/api/qualitygates/")) return answer({ projectStatus: { status: said.gate } });
    return answer({}, false);
  };
  return { gh, fetch, prs, runs, tags, calls, sonar, fetched, actions, action, checksOf, assets, merged };
}
