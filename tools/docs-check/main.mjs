// docs-check: the checks of the documents of spec, or of a NovaTrail repository that has spec as
// its submodule.
//
//   node tools/docs-check/main.mjs             spec itself, where this script lies
//   node tools/docs-check/main.mjs --component the repository this spec is the submodule of
//
// With --room it checks nothing and prints what stands within a fifth of its budget of size, for
// whoever plans an epic, and exits 0.
//
// The root is never a path from the command line: given to git as its working directory, such a
// path would let whoever writes the command run git in any folder.
//
// In a repository of its own, citations of spec — `architecture 3.8 spec`, `R18 spec`, `Т-15` —
// are checked against its spec/ submodule, at the tag it is pinned to, and spec/ itself is not
// checked. Prints one line per error, file:line: message, and exits 1 if there are any.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { componentProfile, specProfile, under } from "./config.mjs";
import { parseMarkdown } from "./markdown.mjs";
import { checkLinks } from "./links.mjs";
import { checkSections } from "./sections.mjs";
import { checkCitedNumbers, readRegisters } from "./registers.mjs";
import { findWrongScript, scopeAfter } from "./citations.mjs";
import { checkDiagrams } from "./mermaid.mjs";
import { checkRules, isRule, splitFrontMatter } from "./rules.mjs";
import { checkBudgets, measureBudgets, readBudgets, roomOf } from "./budgets.mjs";
import { checkComments } from "./comments.mjs";
import { checkCitations } from "./citation-rule.mjs";
import { execFileSync } from "node:child_process";
import { GIT, byCodeUnits, isMain } from "../shared.mjs";

export async function check(root, profile = specProfile) {
  const errors = [];
  const report = (file, line, message) => errors.push({ file, line, message });

  const listed = listFiles(root, profile.excluded, (reason) => report(".git", 0, `git cannot list the repository's files: ${reason}`));
  // With no files to read, every other check would only repeat that.
  if (!listed) return { errors, stats: { files: 0 } };
  const files = readMarkdown(root, listed);
  // What the documents may cite or link to, besides themselves: spec's own documents, as spec/…
  const context = new Map(files);
  const specDir = profile.spec?.dir ?? null;
  // What a pattern of a rule may match: the repository's files, and in a repository with spec as
  // its submodule, spec's too, for Claude Code matches files under spec/ as well.
  const matchable = [...listed];
  if (specDir) {
    if (fs.existsSync(path.join(specDir, "RULES.md"))) {
      const fail = (reason) => report("spec", 0, `git cannot list spec's files: ${reason}`);
      const specListed = listFiles(specDir, specProfile.excluded, fail);
      for (const [file, doc] of specListed ? readMarkdown(specDir, specListed) : []) context.set(`spec/${file}`, doc);
      for (const file of specListed ?? []) matchable.push(`spec/${file}`);
    } else {
      report("spec", 0, "spec's documents are not there: check the submodule out (git submodule update --init spec)");
    }
  }
  const locate = (resolved) =>
    specDir && (resolved === "spec" || resolved.startsWith("spec/")) ? path.join(specDir, resolved.slice("spec/".length)) : path.join(root, resolved);

  const stats = { files: files.size };
  stats.links = checkLinks(files, root, report, { context, locate });
  stats.sections = checkSections(files, context, profile, report);
  const own = readRegisters(files, profile.registers, report);
  // spec's registers are read, not checked: what is wrong in them is spec's to report.
  const spec = profile.spec ? readRegisters(context, profile.spec.registers, () => {}) : own;
  // The repository's own registers, read or not: an own number is never looked up in spec's.
  const ownPrefixes = new Set(profile.registers.map((r) => r.prefix));
  const registerOf = (prefix, scope) => (scope === "spec" || !ownPrefixes.has(prefix) ? spec : own).get(prefix);
  stats.numbers = checkCitedNumbers(files, registerOf, report, profile.citations.archives);
  // Only a number the register could hold: P-256 is a curve and T-34 a tank, not П-256 or Т-34.
  for (const [file, doc] of files) {
    for (const block of doc.blocks) {
      for (const wrong of findWrongScript(block)) {
        const scope = scopeAfter(block.text, wrong.start + wrong.text.length);
        if (scope === "foreign") continue;
        const register = registerOf(wrong.prefix, scope);
        if (!register || wrong.number < 1 || wrong.number > register.next) continue;
        report(file, block.lineAt(wrong.start), `${wrong.text}: a register number typed in the wrong script (R, О-, П-, Т-)`);
      }
    }
  }
  stats.diagrams = await checkDiagrams(files, report);
  stats.rules = checkRules(files, matchable, report);
  const budgets = readBudgets(root, profile.budgets, report);
  stats.budgets = budgets ? checkBudgets(root, files, budgets, profile, report) : 0;
  // Under the rule of citations a comment cites no decision at all, so whether its numbers name
  // entries is no longer asked.
  stats.comments = budgets?.comments && !budgets.citations ? checkComments(root, listed, (scope) => registerOf("R", scope), report) : 0;
  stats.citations = budgets?.citations ? checkCitations(root, files, context, listed, profile, report) : 0;

  errors.sort((a, b) => byCodeUnits(a.file, b.file) || a.line - b.line);
  return { errors, stats };
}

// What stands within a fifth of its budget of size, or over it, a line each; what is wrong in the
// files of budgets goes to `report`.
export function room(root, profile, report) {
  const listed = listFiles(root, profile.excluded, (reason) => report(".git", 0, `git cannot list the repository's files: ${reason}`));
  const limits = listed && readBudgets(root, profile.budgets, report);
  return limits ? roomOf(measureBudgets(root, readMarkdown(root, listed), limits, profile, report)) : [];
}

// The files of root, by their paths relative to it with forward slashes, in a stable order. A
// root with a .git of its own — a repository, the spec/ submodule, a copy that new-repo built —
// has its files listed by git, so a document not committed yet is read, and what the repository
// keeps out of git, such as tutor's samples/, is not: git does not even enter a folder it ignores.
// Only the repository's own rules count, not the user's global ones or .git/info/exclude, so the
// list is the same on every machine. If git cannot list the files, `fail` hears why, and the
// result is null. A root without a .git — a draft new-repo built, the copies of the tests — is
// walked whole. What `excluded` names is left out either way.
function listFiles(root, excluded, fail) {
  const skip = (relative) =>
    relative.split("/").some((name) => excluded.names.includes(name)) ||
    under(relative, excluded.paths);
  let files;
  if (fs.existsSync(path.join(root, ".git"))) {
    try {
      files = listedByGit(root);
    } catch (error) {
      fail(error.message.trim().split("\n").pop());
      return null;
    }
  } else {
    files = walkedTree(root, skip);
  }
  return files.filter((file) => !skip(file)).sort(byCodeUnits);
}

// The Markdown files among `listed`, parsed, by their paths, each with its `source` as read. A rule
// of .claude/rules/ has its front matter taken off first, as Claude Code does, and kept as the
// rule's `frontMatter`.
function readMarkdown(root, listed) {
  const parsed = new Map();
  for (const file of listed.filter((name) => name.endsWith(".md"))) {
    const source = fs.readFileSync(path.join(root, file), "utf8");
    if (!isRule(file)) {
      parsed.set(file, { ...parseMarkdown(source), source });
      continue;
    }
    const { yaml, body } = splitFrontMatter(source);
    parsed.set(file, { ...parseMarkdown(body), frontMatter: yaml, source });
  }
  return parsed;
}

// The files git lists in the repository at root that are files in its working tree: not a tracked
// file deleted since or a symlink. An unmerged file is listed once.
function listedByGit(root) {
  // git runs in root rather than with -C root, so the path never becomes one of its arguments; and
  // without the fsmonitor hook, which ls-files would otherwise run from the repository's config.
  const args = ["-c", "core.fsmonitor=false", "ls-files", "-z", "--cached", "--others", "--exclude-per-directory=.gitignore"];
  const listed = execFileSync(GIT, args, { cwd: root, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
  return [...new Set(listed.split("\0"))].filter((file) => file && fs.lstatSync(path.join(root, file), { throwIfNoEntry: false })?.isFile());
}

function walkedTree(root, skip) {
  const found = [];
  const walk = (dir) => {
    for (const entry of fs.readdirSync(path.join(root, dir), { withFileTypes: true })) {
      const relative = dir ? `${dir}/${entry.name}` : entry.name;
      if (skip(relative)) continue;
      if (entry.isDirectory()) walk(relative);
      else if (entry.isFile()) found.push(relative);
    }
  };
  walk("");
  return found;
}

// Whether root is a NovaTrail repository with this spec as its spec/ submodule, as git reads its
// .gitmodules — the same question new-repo-check asks.
export function isRepositoryAround(root, specRoot) {
  if (path.basename(specRoot) !== "spec" || !fs.existsSync(path.join(root, "docs", "decisions.md"))) return false;
  try {
    const listed = execFileSync(GIT, ["-C", root, "config", "--file", ".gitmodules", "--get", "submodule.spec.path"], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    });
    return listed.trim() === "spec";
  } catch {
    return false;
  }
}

if (isMain(import.meta.url)) {
  const specRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
  const args = process.argv.slice(2);
  if (new Set(args).size !== args.length || args.some((arg) => arg !== "--component" && arg !== "--room")) {
    console.error("docs-check: the only arguments are --component and --room; the root is spec itself or the repository around it");
    process.exit(2);
  }
  let root;
  let profile;
  if (args.includes("--component")) {
    root = path.dirname(specRoot);
    if (!isRepositoryAround(root, specRoot)) {
      console.error(`docs-check: --component runs from the spec/ submodule of a NovaTrail repository, and ${specRoot} is not one`);
      process.exit(2);
    }
    profile = componentProfile(specRoot);
  } else {
    root = specRoot;
    profile = specProfile;
  }
  const print = ({ file, line, message }) => console.log(`${file}:${line}: ${message}`);
  const near = args.includes("--room") ? room(root, profile, (file, line, message) => print({ file, line, message })) : null;
  const { errors, stats } = near ? { errors: [] } : await check(root, profile);
  errors.forEach(print);
  if (near) {
    for (const line of near) console.log(line);
    console.log(`docs-check --room: ${near.length} within a fifth of the limit or over it`);
  } else if (errors.length) {
    console.log(`docs-check: ${errors.length} error${errors.length === 1 ? "" : "s"}`);
    process.exitCode = 1;
  } else {
    console.log(
      `docs-check: ok — ${stats.files} files, ${stats.links} links, ${stats.sections} sections, ` +
        `${stats.numbers} numbers, ${stats.diagrams} diagrams, ${stats.rules} rules, ${stats.budgets} budgets, ${stats.comments} numbers in comments, ` +
        `${stats.citations} files by the rule of citations`,
    );
  }
}
