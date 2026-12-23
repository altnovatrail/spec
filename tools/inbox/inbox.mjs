// What inbox reads and compares: the rows «For spec's registers» of table 3 of the other repositories, in
// their run/QUESTIONS.md, and table 5 of spec, run/INBOX.md, the rows spec has recorded.
// Reading GitHub goes through a gh function the caller gives, so that the tests run with no network.

import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { isTableHeading, parseMarkdown } from "../docs-check/markdown.mjs";
import { ORGANIZATION } from "../release/repositories.mjs";
import { byCodeUnits, GH } from "../shared.mjs";

// The mark a session puts on a row for spec, at the start of its question. Repositories write it
// «For spec's registers», **For spec's registers.** or «for spec’s registers», so neither its case
// nor its apostrophe counts. The same words further on — a recommendation that sends something «for
// spec's registers» later — are no mark. The words may stand after any quote, «, “, „ or ", and with
// any white space between them, a no-break space too.
//
// A repository at a tag of spec from before the English mark writes its former words, «В реестр
// spec»: they are read as long as a table 3 may hold them.
const MARK = /^[«“„"\s]*(?:for\s+spec['’]s\s+registers|в\s+реестр\s+spec)(?![\p{L}\p{N}_])/iu;
const ENGLISH_MARK = /^([«“„"\s]*)(f)or\s+spec['’]s\s+registers/iu;

// A question with the English mark put back into its former words, in the same case. The fingerprints
// of table 5 were taken of the former words, so a repository that translates the mark of a recorded
// row, and changes nothing else in it, leaves its fingerprint as it was.
const withFormerMark = (text) => text.replace(ENGLISH_MARK, (_, quotes, f) => `${quotes}${f === "F" ? "В" : "в"} реестр spec`);
const ROW = /^В(\d+)$/u;
// "В7", "В7–В10", "В7–10", with an en dash or a hyphen.
const NUMBERS = /^В(\d+)(?:\s*[–-]\s*В?(\d+))?$/u;

// The table under the heading "Table N.", as parseMarkdown gives it, or none.
function tablesUnder(doc, prefix) {
  const index = doc.headings.findIndex((h) => isTableHeading(h.text, prefix));
  return index < 0 ? [] : doc.tables.filter((table) => table.heading === index);
}

const fold = (text) => text.replace(/\s+/gu, " ").trim();

// Where table 3 of a repository is: its own file of run/.
export const QUESTIONS = "run/QUESTIONS.md";

// The rows of table 3 marked for spec: { number, text, cells, file, line }, text being the
// question's cell and cells every cell of the row, each with its white space folded, and file the
// file read, which the caller names. parseMarkdown gives a cell's plain text, so **For spec's
// registers.** reads as For spec's registers.
export function rowsForSpec(source, file) {
  const rows = [];
  for (const table of tablesUnder(parseMarkdown(source), "Table 3.")) {
    for (const row of table.rows) {
      const number = ROW.exec(row.cells[0] ?? "")?.[1];
      const text = fold(row.cells[1] ?? "");
      if (number && MARK.test(text)) rows.push({ number: Number(number), text, cells: row.cells.map(fold), file, line: row.line });
    }
  }
  return rows;
}

// The fingerprint of rows of table 3, as table 5 keeps it: the first 12 hexadecimal digits of the
// SHA-256 of their cells, in the order of their numbers — a row's cells joined by " | ", the rows
// by a line break. A change of any word of a row changes it; the row's place in the file and its
// Markdown marks do not, nor does the mark for spec in English in place of its former words.
export function fingerprintOf(rows) {
  const text = [...rows]
    .sort((a, b) => a.number - b.number)
    .map((row) => row.cells.map((cell, i) => (i === 1 ? withFormerMark(cell) : cell)).join(" | "))
    .join("\n");
  return createHash("sha256").update(text, "utf8").digest("hex").slice(0, 12);
}

const FINGERPRINT = /^[0-9a-f]{12}$/u;

// "В1–В5, В7" as the numbers it names; null when a part is not a number or a range.
export function parseNumbers(text) {
  const numbers = [];
  for (const part of text.split(/[,;]/u).map((p) => p.trim())) {
    const match = NUMBERS.exec(part);
    if (!match) return null;
    const from = Number(match[1]);
    const to = match[2] === undefined ? from : Number(match[2]);
    if (to < from) return null;
    for (let n = from; n <= to; n++) numbers.push(n);
  }
  return numbers;
}

// Table 5 of spec, in run/INBOX.md: the ledger, repository → the numbers spec has recorded, and its
// entries, one a row: { repository, list, numbers, fingerprint, line }, fingerprint being null
// while the row has none, written —. A row it cannot read is a problem, with its line; a row whose
// fingerprint is no fingerprint is one too, and counts as having none.
export const LEDGER = "run/INBOX.md";

export function ledgerOf(source, file = LEDGER) {
  const ledger = new Map();
  const entries = [];
  const problems = [];
  for (const table of tablesUnder(parseMarkdown(source), "Table 5.")) {
    for (const row of table.rows) {
      const [name = "", list = "", print = ""] = row.cells;
      const numbers = parseNumbers(list);
      if (!name || !numbers) {
        problems.push(`${file}:${row.line}: a row of table 5 names no repository or no rows В: "${row.cells.join(" | ")}"`);
        continue;
      }
      if (print !== "—" && !FINGERPRINT.test(print)) {
        problems.push(`${file}:${row.line}: the fingerprint of a row of table 5 is 12 hexadecimal digits, or — while it has none: "${print}"`);
      }
      const recorded = ledger.get(name) ?? new Set();
      for (const n of numbers) recorded.add(n);
      ledger.set(name, recorded);
      entries.push({ repository: name, list, numbers, fingerprint: FINGERPRINT.test(print) ? print : null, line: row.line });
    }
  }
  return { ledger, entries, problems };
}

// How long one call of gh may take, as tools/release/github.mjs gives git: a stalled network ends
// in a refusal that says so, rather than in a session that waits.
const TIMEOUT = 120_000;

// Runs gh with the arguments and gives its standard output, or throws with what it said.
export function runGh(args, program = GH, timeout = TIMEOUT) {
  const run = spawnSync(program, args, { encoding: "utf8", maxBuffer: 64 * 1024 * 1024, timeout });
  if (run.error) throw new Error(`${program}: ${run.error.message}`);
  if (run.status !== 0) throw new Error(`${program} ${args.join(" ")}: ${(run.stderr || run.stdout).trim() || `exit ${run.status}`}`);
  return run.stdout;
}

// One repository as GitHub holds it: the commit of main and its rows for spec, and each open pull
// request with the rows it adds. Table 3 is read from run/QUESTIONS.md at a commit, once a commit, so
// that the rows and the commit named agree; main without the file is an error, as any read that
// fails. A pull request adds the rows its head has and its merge base with main has not: one that
// leaves run/QUESTIONS.md alone adds none, however old its branch, and one cut long ago does not
// bring back the rows main has closed since. A merge base older than run/ has no such file, so what
// the pull request adds cannot be told, and the pull request is a problem: it is to be rebased.
// Lists come page by page. A pull request that cannot be read is a problem of its own, and the
// rest is read.
export function readRepository(name, gh = runGh) {
  const repo = `repos/${ORGANIZATION.name}/${name}`;
  const pages = (endpoint) => JSON.parse(gh(["api", "--paginate", "--slurp", endpoint])).flat();
  const read = new Map();
  const raw = (file, sha) => gh(["api", `${repo}/contents/${file}?ref=${sha}`, "-H", "Accept: application/vnd.github.raw"]);
  // The rows of table 3 at a commit, read once a commit: a read that failed fails again for every
  // caller, whatever it asks of the commit.
  const rowsAt = (sha) => {
    if (!read.has(sha)) {
      try {
        read.set(sha, { rows: rowsForSpec(raw(QUESTIONS, sha), QUESTIONS) });
      } catch (error) {
        read.set(sha, { error });
      }
    }
    const at = read.get(sha);
    if (at.error) throw at.error;
    return at.rows;
  };
  const sha = gh(["api", `${repo}/commits/main`, "--jq", ".sha"]).trim();
  const main = { sha, rows: rowsAt(sha) };
  const added = (pull) => {
    const changed = pages(`${repo}/pulls/${pull.number}/files?per_page=100`).map((file) => file.filename);
    if (!changed.includes(QUESTIONS)) return [];
    const base = gh(["api", `${repo}/compare/main...${pull.head.sha}`, "--jq", ".merge_base_commit.sha"]).trim();
    let before;
    try {
      before = new Set(rowsAt(base).map((row) => row.number));
    } catch (error) {
      if (/HTTP 404/u.test(error.message)) throw new Error(`its merge base ${base.slice(0, 7)} has no ${QUESTIONS}: rebase it on main`);
      throw error;
    }
    return rowsAt(pull.head.sha).filter((row) => !before.has(row.number));
  };
  const problems = [];
  const pulls = [];
  for (const pull of pages(`${repo}/pulls?state=open&per_page=100`)) {
    try {
      pulls.push({ number: pull.number, title: pull.title, sha: pull.head.sha, rows: added(pull) });
    } catch (error) {
      problems.push(`cannot read pull request #${pull.number} of ${name} — ${error.message}`);
    }
  }
  return { name, main, pulls, problems };
}

// What spec has still to take: rows on main that table 5 does not hold; rows of open pull requests
// that neither main nor table 5 holds; rows of table 5 whose rows on main no longer have the
// fingerprint it keeps, or whose fingerprint it does not keep yet — a row of table 5 with none of
// its rows on main has nothing to compare; and numbers of table 5 that neither main nor an open
// pull request holds now, which can leave the table — a row recorded from a pull request, on the
// author's word, stays while the pull request is open. A repository that table 5 names and `known`
// does not — the repositories inbox reads, whether or not they could be read — is a problem.
export function compare(repositories, ledger, known = repositories.map((r) => r.name), entries = []) {
  const fresh = [];
  const coming = [];
  const changed = [];
  const gone = [];
  const problems = [];
  const read = new Set(known);
  for (const repository of [...repositories].sort((a, b) => byCodeUnits(a.name, b.name))) {
    const recorded = ledger.get(repository.name) ?? new Set();
    const onMain = new Set(repository.main.rows.map((row) => row.number));
    const inPulls = new Set(repository.pulls.flatMap((pull) => pull.rows.map((row) => row.number)));
    for (const row of repository.main.rows) {
      if (!recorded.has(row.number)) fresh.push({ repository: repository.name, sha: repository.main.sha, ...row });
    }
    for (const pull of repository.pulls) {
      for (const row of pull.rows) {
        if (!onMain.has(row.number) && !recorded.has(row.number)) coming.push({ repository: repository.name, pull: pull.number, title: pull.title, sha: pull.sha, ...row });
      }
    }
    for (const entry of entries.filter((e) => e.repository === repository.name)) {
      const rows = repository.main.rows.filter((row) => entry.numbers.includes(row.number));
      if (rows.length === 0) continue;
      const fingerprint = fingerprintOf(rows);
      if (fingerprint !== entry.fingerprint) {
        changed.push({ repository: repository.name, list: entry.list, line: entry.line, sha: repository.main.sha, file: rows[0].file, lines: rows.map((row) => row.line), recorded: entry.fingerprint, fingerprint });
      }
    }
    for (const n of [...recorded].sort((a, b) => a - b)) {
      if (!onMain.has(n) && !inPulls.has(n)) gone.push({ repository: repository.name, number: n });
    }
  }
  for (const name of [...ledger.keys()].sort(byCodeUnits)) {
    if (!read.has(name)) problems.push(`table 5 names ${name}, which is not a NovaTrail repository inbox reads`);
  }
  return { fresh, coming, changed, gone, problems };
}

const short = (sha) => sha.slice(0, 7);
const excerpt = (text) => (text.length > 200 ? `${text.slice(0, 199)}…` : text);

// The lines inbox prints.
export function report({ fresh, coming, changed = [], gone }, count) {
  const lines = [`inbox: ${count} repositories read; ${fresh.length} new on main, ${coming.length} on the way, ${changed.length} changed since recorded, ${gone.length} to leave table 5`];
  if (fresh.length) {
    lines.push("new on main — record, or bring to the author:");
    for (const r of fresh) lines.push(`  ${r.repository} В${r.number} (${r.file}:${r.line}, main ${short(r.sha)}): ${excerpt(r.text)}`);
  }
  if (coming.length) {
    lines.push("on the way, in open pull requests — recorded only on the author's word:");
    for (const r of coming) lines.push(`  ${r.repository} В${r.number} (pull request #${r.pull} "${r.title}", ${short(r.sha)}, ${r.file}:${r.line}): ${excerpt(r.text)}`);
  }
  if (changed.length) {
    lines.push("changed on main since table 5 recorded them — read the rows again, record what is new, then write the fingerprint in table 5:");
    for (const r of changed) {
      const at = r.lines.length === 1 ? r.lines[0] : `${Math.min(...r.lines)}–${Math.max(...r.lines)}`;
      lines.push(`  ${r.repository} ${r.list} (table 5 at ${LEDGER}:${r.line}; its ${r.file}:${at}, main ${short(r.sha)}): ${r.recorded ?? "—"} → ${r.fingerprint}`);
    }
  }
  if (gone.length) {
    lines.push("in table 5, but no longer marked for spec at the source — the row can leave:");
    for (const r of gone) lines.push(`  ${r.repository} В${r.number}`);
  }
  return lines;
}
