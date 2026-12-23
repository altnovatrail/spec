// What inbox reminds a session of spec of: the monthly measurement of the
// transcripts of every repository of this machine, the quarterly check of Claude Code's
// changelog, and the quarterly reading of the child helplines. Their dates are lines of
// docs/measurements.md and docs/sources.md, which each measurement and each check move on; inbox
// prints the one whose date has come.

export const DATES = [
  { phrase: "Next measurement: by", what: "the monthly measurement of the sessions' tokens" },
  { phrase: "Next check of Claude Code's changelog: by", what: "the quarterly check of Claude Code's changelog" },
];
export const SOURCES_DATES = [
  { phrase: "Next check of the helplines: by", what: "the quarterly reading of the child helplines" },
];

// { due: [line], problems: [line] } for the text of `file` on the day `today`, a Date.
// A date comes when its day begins, in UTC.
export function dueOf(source, today, { dates = DATES, file = "docs/measurements.md", record = "measurements 1.9" } = {}) {
  const day = today.toISOString().slice(0, 10);
  const due = [];
  const problems = [];
  for (const { phrase, what } of dates) {
    const found = [...source.matchAll(new RegExp(`${phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")} (\\d{4}-\\d{2}-\\d{2})\\.`, "g"))];
    if (found.length !== 1) {
      problems.push(`inbox: ${file} should name "${phrase} YYYY-MM-DD." once, and names it ${found.length} times`);
      continue;
    }
    const date = found[0][1];
    const real = new Date(`${date}T00:00:00Z`);
    if (Number.isNaN(real.getTime()) || real.toISOString().slice(0, 10) !== date) {
      problems.push(`inbox: ${file} names "${phrase} ${date}.", and ${date} is no date`);
      continue;
    }
    if (date <= day) due.push(`due: ${what}, by ${date} (${record})`);
  }
  return { due, problems };
}
