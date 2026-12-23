// Finds citations in a block's text: register numbers (`R15`, `Т-7`, `R15–R18`), sections
// (`product 7`, `architecture 3.5, 4`, `раздел 9.4`), and numbers typed in the wrong script.
// Each citation has a scope: "foreign" for other repositories (`R37 canvas-api`,
// `canvas-api: R37, R38`, `R3 api`), whose numbers belong to another log and are not checked;
// "spec" for spec's, cited with the suffix (`R18 spec`, `concepts 9, 10 spec`); "own" for the rest.

import { CODE } from "./markdown.mjs";
import { documents, mathtrailRepositories, novatrailRepositories, otherTexts, ourTexts } from "./config.mjs";

export const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const mathtrail = mathtrailRepositories.map(escape).join("|");
const novatrail = novatrailRepositories.map(escape).join("|");

// `… canvas-api` right after a citation. A repository's name counts wherever a word ends with it,
// MathTrail's and NovaTrail's alike, though most of NovaTrail's are also English words:
// `R03 modules сравнивает граф` cites the log of modules, and `R10 engine решил` engine's. So the
// name of a repository never comes right after an own citation as a word of prose:
// `modules берут его по R07`, not `по R07 modules берут`.
const FOREIGN = `(?:${mathtrail}|${novatrail})(?![\\p{L}\\p{N}-])`;
const FOREIGN_SUFFIX = new RegExp(`^\\s+(?:${FOREIGN})`, "u");
// `… engine` after О-, П- or Т-: spec's registers wherever they are cited, which no other
// NovaTrail repository keeps, so such a name after one is a word of the phrase:
// `П-15 app показывает его всем`.
const NOVATRAIL_SUFFIX = new RegExp(`^\\s+(?:${novatrail})(?![\\p{L}\\p{N}-])`, "u");
// A path in code, then `canvas-api, раздел 4.2`: a MathTrail repository's name, a whole word, and
// a comma right before `раздел N` make it a section of that repository's document. NovaTrail's
// names are also words of prose — `в приложении app, раздел 3` — and do not count here.
const FOREIGN_BEFORE = new RegExp(`(?<![\\p{L}\\p{N}_.-])(?:${mathtrail})\\s*,\\s*$`, "u");
// `… spec` right after a citation: spec's own documents and registers.
const SPEC = "spec(?![\\p{L}\\p{N}_-])";
const SPEC_SUFFIX = new RegExp(`^\\s+${SPEC}`, "u");
// `canvas-api: R37, R38, R39` — the head of a list of MathTrail's citations.
const FOREIGN_LIST = new RegExp(`(?<![\\p{L}\\p{N}-])(?:${mathtrail}):\\s*`, "gu");
// One item of such a list: a number, a range, a section of its spec (`spec 4`, `SPEC 2`), or a
// path in code. A citation of our own documents, `privacy 5`, ends the list.
const LIST_ITEM = new RegExp(
  `(?:R\\d+(?:\\s*[–—-]\\s*R\\d+)?|[ОПТ]-\\d+(?:\\s*[–—-]\\s*[ОПТ]-\\d+)?` +
    `|(?:SPEC|spec)\\s+\\d+(?:\\.\\d+)*(?:\\s*[–—-]\\s*\\d+(?:\\.\\d+)*)?|${CODE})`,
  "uy",
);
const LIST_SEPARATOR = /(?:,\s*|\s+и\s+|\s+and\s+)/uy;

const NUMBER = /(?<![\p{L}\p{N}_-])(?:(R)(\d+)|([ОПТ])-(\d+))(?![\p{L}\p{N}])/gu;
const RANGE_DASH = /^\s*[–—-]\s*$/u;

// Sections are numbered 1–99 at every level, so `2026` in a date is never one.
const SECTION = /\d{1,2}(?:\.\d{1,2})*/;
const DOCUMENT_SECTION = new RegExp(
  `(?<![\\p{L}\\p{N}_./-])(${Object.keys(documents).join("|")})\\s+(${SECTION.source})(?![\\p{L}\\p{N}])`,
  "gu",
);
const WORD_SECTION = new RegExp(`(?<!\\p{L})(?:раздел(?:а|е|у|ом|ы|ов|ам|ами|ах)?|sections?)\\s+(${SECTION.source})(?![\\p{L}\\p{N}])`, "giu");
// One more section of the same citation: `, 4`, ` и 8`, `–7`. A number after a comma or «и»
// followed by a word is a count, not a section, and so is a range there: `product 7, 12 модулей`,
// `product 7, 10–12 модулей`. A range is an en dash without spaces, `5–7`, and the last number of
// a range that goes on from a section is a section whatever follows it:
// `measurements 1.1–1.99 records` cites 1.99.
const WORD_AFTER = `\\s+(?!(?:и|and)\\s+\\d|${FOREIGN}|${SPEC})\\p{L}`;
const SECTION_MORE = new RegExp(
  `(\\s*,\\s*|\\s+и\\s+|\\s+and\\s+)(${SECTION.source})` +
    `(?![\\p{L}\\p{N}]|[.-]\\d|${WORD_AFTER}|–${SECTION.source}${WORD_AFTER})` +
    `|(–)(${SECTION.source})(?![\\p{L}\\p{N}]|[.-]\\d)`,
  "uy",
);
// `раздел 3 лицензии`, `разделы 3 и 4 лицензии`, `section 3 of the license`,
// `sections 9–11 in SB 297`: a section of some other text. Tested on the text after the first
// number.
const MORE_SECTIONS = `(?:(?:\\s*,\\s*|\\s+(?:и|and)\\s+|–)${SECTION.source})*`;
const SECTION_OF_SOMETHING = new RegExp(
  `^${MORE_SECTIONS}\\s+(?:${[...otherTexts, "of", "in"].map(escape).join("|")})(?!\\p{L})`,
  "u",
);

// `section 15 of the module format`, `sections 3 and 4 in docs/architecture.md`: what stands after
// `of` or `in` names a text of ours, by its name or its file. Read from the end of the first number.
// A path in the text goes on neither as an address nor as a longer name.
const OF_TEXT = new RegExp(`^(${MORE_SECTIONS})\\s+(?:of|in)\\s+`, "u");
const OUR_TEXT = new RegExp(`^(?:the\\s+|(spec's)\\s+)?(?:(${Object.keys(ourTexts).map((name) => escape(name).replaceAll(" ", "\\s+")).join("|")})(?![\\p{L}\\p{N}_-])|((?:[\\p{L}\\p{N}_.-]+/)*[\\p{L}\\p{N}_-]+\\.md)(?![\\p{L}\\p{N}_/-]))`, "u");

// Cyrillic Р for R, Latin O, P, T for О, П, Т, a hyphen after R, a missing hyphen after О, П, Т.
// Each match names the register it looks like and the number.
const WRONG_SCRIPT = /(?<![\p{L}\p{N}_-])(?:(Р|R-)|([OPT])-|([ОПТ]))(\d+)(?![\p{L}\p{N}])/gu;
const LOOKS_LIKE = { O: "О-", P: "П-", T: "Т-", О: "О-", П: "П-", Т: "Т-" };

// The spans of a block covered by lists such as `canvas-api: R37, R38`.
function foreignSpans(text) {
  const spans = [];
  for (const head of text.matchAll(FOREIGN_LIST)) {
    let at = head.index + head[0].length;
    let end = at;
    for (;;) {
      LIST_ITEM.lastIndex = at;
      const item = LIST_ITEM.exec(text);
      if (!item) break;
      end = at = item.index + item[0].length;
      LIST_SEPARATOR.lastIndex = at;
      const sep = LIST_SEPARATOR.exec(text);
      if (!sep) break;
      at = sep.index + sep[0].length;
    }
    if (end > head.index + head[0].length) spans.push([head.index, end]);
  }
  return spans;
}

const inSpans = (spans, offset) => spans.some(([s, e]) => offset >= s && offset < e);

// The suffix right after a citation, with the space before it — " spec", " canvas-api" — or "".
export function suffixAfter(text, end) {
  const after = text.slice(end);
  return (FOREIGN_SUFFIX.exec(after) ?? SPEC_SUFFIX.exec(after))?.[0] ?? "";
}

// The scope a suffix right after a citation gives it.
export function scopeAfter(text, end) {
  const after = text.slice(end);
  if (FOREIGN_SUFFIX.test(after)) return "foreign";
  return SPEC_SUFFIX.test(after) ? "spec" : "own";
}

// A list of numbers takes the suffix after its last: `R02, R03 spec`, `R37 и R38 canvas-api`.
const NUMBER_LIST_SEPARATOR = /^(?:\s*,\s*|\s+и\s+|\s+and\s+)$/u;

// Register numbers in a block: [{ prefix, digits, number, start, end, scope, item }].
// A range `R15–R18` yields every number from 15 to 18, all of one item: the citation they are.
export function findNumbers(block) {
  const { text } = block;
  const spans = foreignSpans(text);
  const found = [...text.matchAll(NUMBER)].map((m) => ({
    prefix: m[1] ?? `${m[3]}-`,
    digits: m[2] ?? m[4],
    start: m.index,
    end: m.index + m[0].length,
  }));

  // Each item is a number or a range, with the scope its own suffix gives it.
  const items = [];
  for (let i = 0; i < found.length; i++) {
    const first = found[i];
    let last = first;
    const next = found[i + 1];
    if (next && next.prefix === first.prefix && RANGE_DASH.test(text.slice(first.end, next.start))) {
      last = next;
      i++;
    }
    let scope = inSpans(spans, first.start) ? "foreign" : scopeAfter(text, last.end);
    if (scope === "foreign" && first.prefix !== "R" && NOVATRAIL_SUFFIX.test(text.slice(last.end))) scope = "own";
    items.push({ first, last, scope });
  }
  // Back from the end of each list, the last item's suffix reaches the items before it.
  for (let i = items.length - 2; i >= 0; i--) {
    const [item, next] = [items[i], items[i + 1]];
    if (item.scope === "own" && next.scope !== "own" && NUMBER_LIST_SEPARATOR.test(text.slice(item.last.end, next.first.start))) {
      item.scope = next.scope;
    }
  }

  const result = [];
  for (const [item, { first, last, scope }] of items.entries()) {
    const from = Number(first.digits);
    const to = Number(last.digits);
    const width = first.digits.length;
    if (last !== first && to > from) {
      for (let n = from; n <= to; n++) {
        const isEnd = n === from || n === to;
        result.push({
          prefix: first.prefix,
          digits: n === from ? first.digits : n === to ? last.digits : String(n).padStart(width, "0"),
          number: n,
          start: n === to ? last.start : first.start,
          end: n === to ? last.end : first.end,
          scope,
          inRange: !isEnd,
          item,
        });
      }
    } else {
      result.push({ ...first, number: from, scope, item });
      if (last !== first) result.push({ ...last, number: to, scope, item });
    }
  }
  return result;
}

// The section numbers after a citation's first one: `, 4`, ` и 8`, `–7`; count is how many
// citations they are, a range one.
function sectionList(text, first, at) {
  const list = [first];
  let count = 1;
  for (;;) {
    SECTION_MORE.lastIndex = at;
    const m = SECTION_MORE.exec(text);
    if (!m) break;
    const number = m[2] ?? m[4];
    if (m[3] && /^\d+$/.test(list.at(-1)) && /^\d+$/.test(number)) {
      for (let n = Number(list.at(-1)) + 1; n < Number(number); n++) list.push(String(n));
    }
    list.push(number);
    if (!m[3]) count++;
    at = m.index + m[0].length;
  }
  return { list, count, end: at };
}

// Citations of a document's sections in a block, other repositories' left out:
// { kind: "document", name, sections, count, start, end, scope } for `product 7` and `concepts 9 spec`;
// { kind: "word", sections, count, start, end, scope } for `раздел 9.4` — the document is resolved by
// the caller;
// { kind: "text", sections, count, start, end, scope, text, url, path } for
// `section 15 of the module format`: text is the file of the text in spec; or url, the link that
// stands there; or path, the path written there.
// count is how many citations the list of sections is, a range one. With { foreign: true }, other
// repositories' are kept too, their scope "foreign".
export function findSections(block, { foreign: keepForeign = false } = {}) {
  const { text } = block;
  const spans = foreignSpans(text);
  const result = [];
  for (const m of text.matchAll(DOCUMENT_SECTION)) {
    const { list, count, end } = sectionList(text, m[2], m.index + m[0].length);
    const scope = inSpans(spans, m.index) ? "foreign" : scopeAfter(text, end);
    if (scope === "foreign" && !keepForeign) continue;
    result.push({ kind: "document", name: m[1], sections: list, count, start: m.index, end, scope });
  }
  for (const m of text.matchAll(WORD_SECTION)) {
    const after = m.index + m[0].length;
    const { list, count, end } = sectionList(text, m[1], after);
    const foreign = inSpans(spans, m.index) || FOREIGN_BEFORE.test(text.slice(0, m.index));
    const scope = foreign ? "foreign" : scopeAfter(text, end);
    const ours = !foreign && ourText(block, m[1], after);
    if (ours) {
      const whose = scopeAfter(text, ours.end);
      if (whose !== "foreign" || keepForeign) result.push({ kind: "text", start: m.index, scope: whose, ...ours });
      continue;
    }
    if ((scope === "foreign" && !keepForeign) || SECTION_OF_SOMETHING.test(text.slice(after))) continue;
    result.push({ kind: "word", sections: list, count, start: m.index, end, scope });
  }
  return result;
}

// The sections, their count and the text of ours that `of …` or `in …` names after them, `first` the
// first number and `at` the offset of its end, and where that name ends; or null. A link there says
// itself where the text is: one that leads outside the repository, or to no document, is another
// text's.
function ourText(block, first, at) {
  const of = OF_TEXT.exec(block.text.slice(at));
  if (!of) return null;
  // Cut at the last number, so that the word after it does not make it a count.
  const { list: sections, count } = sectionList(block.text.slice(0, at + of[1].length), first, at);
  const from = at + of[0].length;
  const link = block.links?.find((l) => l.start === from);
  if (link) return /^[^:]*\.md(?:#|$)/u.test(link.url) ? { sections, count, url: link.url, end: link.end } : null;
  const named = OUR_TEXT.exec(block.text.slice(from));
  if (!named) return null;
  const [all, spec, name, path] = named;
  const end = from + all.length;
  return { sections, count, ...(name ? { text: ourTexts[name.replace(/\s+/gu, " ")] } : { path }), ...(spec && { scope: "spec" }), end };
}

// [{ text, prefix, number, start }]: prefix is the register the text looks like.
export function findWrongScript(block) {
  return [...block.text.matchAll(WRONG_SCRIPT)].map((m) => ({
    text: m[0],
    prefix: m[1] ? "R" : LOOKS_LIKE[m[2] ?? m[3]],
    number: Number(m[4]),
    start: m.index,
  }));
}
