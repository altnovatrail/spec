// The verdicts of the format's check kinds and the traps that wrong values match: a second
// implementation beside module-kit's, by which spec's CI computes the test vectors of verdicts. spec
// has no Starlark, so a predicate whose value is in notation, and a state that the predicate can
// read, get null.

import { canonicalTextOrNull } from "./canonical.mjs";
import { holdsPlaceholder } from "./templates.mjs";

export const VERDICT_KINDS = ["number", "fraction", "choice", "time", "predicate", "state"];

// A superscript or a subscript digit becomes U+FFFD, which no notation takes, so that NFKC does not
// make 7² into 72 (step 1); a unit such as cm² goes through the same step, and still matches. So
// does a vulgar fraction that a number stands right before or after, or NFKC would make 1½ into 11⁄2.
const SCRIPT_DIGIT = /[\u00B2\u00B3\u00B9\u2070-\u209F]/u;
const VULGAR_FRACTION = /[\u00BC-\u00BE\u2150-\u215F\u2189]/u;
const NUMBER_CHARACTER = /\p{N}/u;
const REPLACEMENT = "\uFFFD";
// Step 3: the hyphens, the dashes and the minus sign become "-", the slashes "/".
const DASHES = /[\u2010\u2012-\u2015\u2212]/gu;
const SLASHES = /[\u2044\u2215]/gu;
// White space is the characters with the Unicode property White_Space (step 4): JavaScript's \s
// would miss U+0085 and take U+FEFF.
const WHITE_SPACE = /\p{White_Space}+/gu;
// The text without the run of the characters of chars that ends it. A loop: a regular expression
// such as / +$/ backtracks, in time quadratic in a long run that does not end the text.
function withoutEnd(text, chars) {
  let end = text.length;
  while (end > 0 && chars.includes(text[end - 1])) end--;
  return text.slice(0, end);
}
// After step 4, white space is single spaces; trim() would also drop U+FEFF, which is none.
const trimmed = (text) => withoutEnd(text, " ").replace(/^ +/, "");
const MAX_LENGTH = 16;
const INTEGER = /^-?(0|[1-9][0-9]*)$/;
const DECIMAL = /^-?(0|[1-9][0-9]*)\.[0-9]+$/;
const COMMA_DECIMAL = /^-?(0|[1-9][0-9]*),[0-9]+$/;
const FRACTION = /^-?(0|[1-9][0-9]*) ?\/ ?[1-9][0-9]*$/;
// The one character whose full lowercase mapping is longer than its simple one, U+0130.
const SIMPLE_LOWER = new Map([["\u0130", "i"]]);

// The languages whose texts write a decimal with a comma, by the primary subtag of their tags.
const COMMA_LANGUAGES = new Set(["ru"]);

// Whether a language, a BCP 47 tag, writes the decimal comma: no language, as of a part outside a
// module, writes the point.
export const writesComma = (language) => COMMA_LANGUAGES.has((language ?? "").split("-")[0].toLowerCase());

const BLANK = { verdict: "unreadable", reason: "blank" };
const UNCHECKED = { verdict: "unchecked" };
const NOTATION = { verdict: "unreadable", reason: "notation" };
const CORRECT = { verdict: "correct" };
const NOT_YET = { verdict: "not_yet" };

// Steps 2 to 4: NFKC, the dashes and slashes, the white space.
export function normalized(text) {
  return trimmed(text.normalize("NFKC").replace(DASHES, "-").replace(SLASHES, "/").replace(WHITE_SPACE, " "));
}

// Each character to its simple lowercase mapping (UnicodeData.txt, field 13), as Go's
// unicode.ToLower: a character at a time, so that no context, such as a final sigma, counts.
export function lowercase(text) {
  let lowered = "";
  for (const char of text) lowered += SIMPLE_LOWER.get(char) ?? char.toLowerCase();
  return lowered;
}

// Step 1, before NFKC: the superscript and subscript digits, and the vulgar fractions that touch a
// number, become U+FFFD. The leak check takes the same step.
export function scriptsReplaced(text) {
  const chars = [...text];
  const touchesNumber = (at) => NUMBER_CHARACTER.test(chars[at - 1] ?? "") || NUMBER_CHARACTER.test(chars[at + 1] ?? "");
  return chars.map((char, at) => (SCRIPT_DIGIT.test(char) || (VULGAR_FRACTION.test(char) && touchesNumber(at)) ? REPLACEMENT : char)).join("");
}

// Steps 1 to 5, which a number's value and its units both go through.
function steps1To5(text) {
  return withoutEnd(normalized(scriptsReplaced(text)).replace(/^=/, ""), ".!?");
}

// The value as number, fraction, predicate and time read it, steps 1 to 7, with no units for a
// time: { text }, or { reason } when it is blank.
export function readNumber(value, units = []) {
  const text = trimmed(withoutUnit(steps1To5(value), units));
  return text === "" ? { reason: "blank" } : { text };
}

// A time as a value read is in notation: H:MM or HH:MM, the minutes two digits,
// or three that begin with no zero, so that 5:60 and 10:100 are times a trap can show.
// Anchored and with no nested repeat, so it cannot backtrack.
const TIME = /^([0-9]{1,2}):([0-9]{2}|[1-9][0-9]{2})$/;

// The hours and the minutes of a time as numbers, "h:m", so that 07:30 is 7:30; or null when the
// value, through steps 1 to 5 with white space at either end dropped, is not in the notation of a
// time. The sum of minutes is never taken: 5:60 is not 6:00.
export function timeOf(text) {
  const match = TIME.exec(text);
  return match ? `${Number(match[1])}:${Number(match[2])}` : null;
}

// A value as time reads it, steps 1 to 7 and the notation of a time: { time }, its hours and minutes
// as timeOf gives them, or { reason }, blank or notation.
function timeOfValue(value) {
  const read = readNumber(value);
  if (read.reason) return read;
  const time = timeOf(read.text);
  return time === null ? { reason: "notation" } : { time };
}

// What a unit compares by: steps 1 to 5, as the value goes through them, white space at either end
// dropped, and each character in lowercase (step 6). The comparison of two versions of a module
// compares units so too.
export const unitForm = (unit) => lowercase(trimmed(steps1To5(unit)));

// Step 6: of the units that end the text, with a space before it or none, the longest; dropped
// when something stands before it, and otherwise nothing is. Both sides compare by their
// lowercase, a character at a time.
function withoutUnit(text, units) {
  const chars = [...text];
  const lowered = lowercase(text);
  const fits = units
    .map((unit) => [...unitForm(unit)])
    .filter((unit) => unit.length > 0 && lowered.endsWith(unit.join("")))
    .sort((a, b) => b.length - a.length);
  if (!fits.length) return text;
  const before = chars.slice(0, chars.length - fits[0].length).join("");
  if (trimmed(before) === "") return text;
  return before.endsWith(" ") ? before.slice(0, -1) : before;
}

// A text in notation as a rational, { numerator, denominator } with the denominator positive, or
// null when it is not in the notation that the kind takes: number all three, fraction a simple
// fraction, predicate an integer. A value read in a language that writes the decimal comma, comma,
// may write its decimal with either; a key and a trap value are written with the point alone.
export function rationalOf(text, kind, comma = false) {
  if (text.length > MAX_LENGTH) return null;
  if (comma && COMMA_DECIMAL.test(text)) return rationalOf(text.replace(",", "."), kind);
  if (INTEGER.test(text)) return kind === "fraction" ? null : { numerator: BigInt(text), denominator: 1n };
  if (DECIMAL.test(text)) {
    if (kind !== "number") return null;
    const [whole, part] = text.split(".");
    const denominator = 10n ** BigInt(part.length);
    const magnitude = BigInt(whole.replace("-", "")) * denominator + BigInt(part);
    return { numerator: whole.startsWith("-") ? -magnitude : magnitude, denominator };
  }
  if (FRACTION.test(text)) {
    if (kind === "predicate") return null;
    const [numerator, denominator] = text.split("/").map((part) => BigInt(part.trim()));
    return { numerator, denominator };
  }
  return null;
}

export const equal = (a, b) => a.numerator * b.denominator === b.numerator * a.denominator;
export const absolute = (n) => (n < 0n ? -n : n);
export const gcd = (a, b) => (b === 0n ? a : gcd(b, a % b));

// A value as number, fraction and predicate read it, steps 1 to 7 and the notation of the kind, in a
// language that writes the decimal comma with either sign: { number }, or { reason }, blank or
// notation.
function numberOf(check, value, comma = false) {
  const read = readNumber(value, check.kind === "number" ? check.units : []);
  if (read.reason) return read;
  const number = rationalOf(read.text, check.kind, comma);
  return number ? { number } : { reason: "notation" };
}

// The verdict of an answer slot on the
// value read, a string or null — of a state, the JSON value the widget reports: { verdict } or
// { verdict: "unreadable", reason }. null for a predicate whose value is in notation, and for a
// state that Starlark can read: Starlark decides it. language is that of the texts the learner reads
// the item in.
export function slotVerdict(slot, value, language) {
  const { check } = slot;
  if (value === null) return BLANK;
  if (check.kind === "state") return readableState(value) ? null : UNCHECKED;
  if (check.kind === "choice") return choiceVerdict(value, check, check.options ?? slot.options);
  if (check.kind === "time") {
    const { time, reason } = timeOfValue(value);
    if (reason) return reason === "blank" ? BLANK : NOTATION;
    return time === timeOf(check.key) ? CORRECT : NOT_YET;
  }
  if (!["number", "fraction", "predicate"].includes(check.kind)) throw new Error(`format-check computes no verdict of the check kind ${check.kind}`);
  const { number, reason } = numberOf(check, value, writesComma(language));
  if (reason) return reason === "blank" ? BLANK : NOTATION;
  if (check.kind === "predicate") return null;
  if (!equal(number, rationalOf(check.key, check.kind))) return NOT_YET;
  if (check.kind === "fraction" && check.form === "reduced" && gcd(absolute(number.numerator), number.denominator) !== 1n) return NOT_YET;
  return CORRECT;
}

// Whether a predicate can read a state: every number in it is a whole number, which Starlark takes as
// an int. A number with a fraction has no value in Starlark that every reader gives alike.
function readableState(value) {
  if (typeof value === "number") return Number.isInteger(value);
  if (Array.isArray(value)) return value.every(readableState);
  if (value !== null && typeof value === "object") return Object.values(value).every(readableState);
  return true;
}

// What a choice compares: the text normalized and in lowercase, and with notation word, without
// the ., !, ? and spaces at its end.
export const choiceForm = (text, notation = "options") => {
  const form = lowercase(normalized(text));
  return notation === "word" ? withoutEnd(form, ".!? ") : form;
};

// One word of letters: a letter, the general category L, then letters and marks, M, as a word of
// Devanagari or Thai has its vowel signs, and nothing else.
export const isWord = (form) => /^\p{L}[\p{L}\p{M}]*$/u.test(form);

// A choice compares the value with the key and the options, all normalized and in lowercase: a value
// with nothing left is blank. With notation word, a value that is none of the options but one word of
// letters is not yet right too.
function choiceVerdict(value, { key, notation }, options) {
  const read = choiceForm(value, notation);
  if (read === "") return BLANK;
  if (read === choiceForm(key, notation)) return CORRECT;
  if (options.some((option) => choiceForm(option, notation) === read)) return NOT_YET;
  return notation === "word" && isWord(read) ? NOT_YET : NOTATION;
}

// What the check of an answer slot compares a value by, as a string, or null when the value is not
// in its notation: a choice, its normal form; a number or a fraction, its value in lowest terms; a
// time, its hours and minutes, "h:m". language is that of a value read, and none of a trap value.
export function comparableOf(slot, value, language) {
  const { check } = slot;
  if (check.kind === "choice") return choiceForm(value, check.notation);
  if (check.kind === "time") return timeOfValue(value).time ?? null;
  if (check.kind !== "number" && check.kind !== "fraction") return null;
  const { number } = numberOf(check, value, writesComma(language));
  return number ? lowestTerms(number) : null;
}

function lowestTerms({ numerator, denominator }) {
  const divisor = gcd(absolute(numerator), denominator);
  return `${numerator / divisor}/${denominator / divisor}`;
}

// What the check of an answer slot reads a value as, by which two readers' values join:
// { blank: true }, a value that the kind normalizes to nothing; { notation }, a value out of the
// kind's notation, as the kind normalizes it — steps 1 to 7, a choice in lowercase too; or
// { compared, verdict }, a value in notation: what the check compares it by — a choice its normal
// form, a number, a fraction or a predicate's integer its value in lowest terms, a time its hours
// and minutes — and its verdict, null for a predicate, whose verdict Starlark gives. Two values
// join when they read as the same and are not blank. Kept apart from comparableOf: a value out of
// notation, normalized, can spell a comparable, as 1/100000000000000 does.
export function readingOf(slot, value, language) {
  const { check } = slot;
  const verdict = slotVerdict(slot, value, language);
  if (verdict?.reason === "blank") return { blank: true };
  if (check.kind === "choice") {
    const form = choiceForm(value, check.notation);
    return verdict.reason === "notation" ? { notation: form } : { compared: form, verdict: verdict.verdict };
  }
  if (verdict?.reason === "notation") return { notation: readNumber(value, check.kind === "number" ? check.units : []).text };
  if (check.kind === "time") return { compared: comparableOf(slot, value), verdict: verdict.verdict };
  return { compared: lowestTerms(numberOf(check, value, writesComma(language)).number), verdict: verdict?.verdict ?? null };
}

// The trap that a value read in an answer slot matches: the trap of the trap value that its check
// compares it equal to, for a value that is not yet right; otherwise null.
export function trapOf(slot, value, language) {
  if (value === null || slotVerdict(slot, value, language)?.verdict !== "not_yet") return null;
  const read = comparableOf(slot, value, language);
  return (slot.check.trap_values ?? []).find((trapValue) => comparableOf(slot, trapValue.value) === read)?.trap ?? null;
}

// The rules of a task that an answer slot's check breaks by itself: task.choice-key, a key that is
// none of the options as written, or with notation word no word of letters as written, normalized
// but with its end kept; task.choice-options, two options alike once normalized with the notation,
// or with notation word an option with nothing left; task.fraction-key, a key not in lowest terms
// when the form is reduced; task.option-keys, option keys of a choice that do not name each option
// once, or give two of them one key; task.trap-values, a trap value that is not yet right, for a choice not
// an option as written, or two trap values that the check compares equal. A key or a trap value of
// a number or a fraction that holds a placeholder, outside a template, breaks task.placeholders,
// and nothing else is read: a template is checked through its instances, which hold numbers in its
// place. In an instance whose solver's results are unknown, unsolved, such a placeholder is a
// result: a trap value that holds one is passed over, and against a key that holds one no trap
// value is compared, while the others are still compared with one another.
export function slotBreaches(slot, unsolved = false) {
  const { check } = slot;
  const numeric = check.kind === "number" || check.kind === "fraction";
  const written = [check.key, ...(check.trap_values ?? []).map((trapValue) => trapValue.value)];
  if (numeric && !unsolved && written.some(holdsPlaceholder)) return ["task.placeholders"];
  const keyKnown = !(numeric && holdsPlaceholder(check.key));
  const breaches = [];
  const options = check.options ?? slot.options ?? [];
  if (check.kind === "choice") {
    if (!options.includes(check.key) || (check.notation === "word" && !isWord(choiceForm(check.key)))) breaches.push("task.choice-key");
    const forms = options.map((option) => choiceForm(option, check.notation));
    if (new Set(forms).size !== forms.length || forms.includes("")) breaches.push("task.choice-options");
    if (check.option_keys && optionKeysBroken(check.option_keys, options)) breaches.push("task.option-keys");
  }
  if (check.kind === "fraction" && check.form === "reduced") {
    const key = rationalOf(check.key, "fraction");
    if (key && gcd(absolute(key.numerator), key.denominator) !== 1n) breaches.push("task.fraction-key");
  }
  const trapValues = (check.trap_values ?? []).filter((trapValue) => !(numeric && holdsPlaceholder(trapValue.value)));
  const notYet = (trapValue) => slotVerdict(slot, trapValue.value)?.verdict === "not_yet" && (check.kind !== "choice" || options.includes(trapValue.value));
  const compared = trapValues.map((trapValue) => comparableOf(slot, trapValue.value));
  if ((keyKnown && !trapValues.every(notYet)) || new Set(compared).size !== compared.length) breaches.push("task.trap-values");
  return breaches;
}

// Whether the option keys of a choice in a task on a widget fail to name each of its options once, as
// written, and nothing else, give two options the same key, as JSON values, or give one a key with
// a number that is no integer, which no proof holds.
function optionKeysBroken(optionKeys, options) {
  const named = optionKeys.map((entry) => entry.option);
  const keys = optionKeys.map((entry) => canonicalTextOrNull(entry.key));
  return keys.includes(null) || named.length !== options.length || new Set(named).size !== named.length || !options.every((option) => named.includes(option)) || new Set(keys).size !== keys.length;
}

export function itemVerdict(verdicts) {
  if (verdicts.every((verdict) => verdict === "correct")) return "correct";
  for (const verdict of ["not_yet", "unreadable"]) if (verdicts.includes(verdict)) return verdict;
  return "unchecked";
}

// The answer slots of an item.
export const answerSlotsOf = (item) => item.answer_slots ?? [];
