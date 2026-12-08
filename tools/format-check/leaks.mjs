// The format's leak check: a second implementation beside module-kit's, by which spec's CI computes
// the test vectors of the leak check and checks task.no-leaks and lesson.no-leaks. The
// scans are loops over the characters: a regular expression over a text of any length could backtrack.

import { VERDICT_KINDS as KINDS_WITH_VERDICTS, absolute, answerSlotsOf, comparableOf, equal, lowercase, normalized, rationalOf, scriptsReplaced, timeOf } from "./verdicts.mjs";

// A character of a word: a letter, a mark or a number, the general categories L, M and N.
const WORD_CHARACTER = /[\p{L}\p{M}\p{N}]/u;
const isWordCharacter = (char) => char !== undefined && WORD_CHARACTER.test(char);
const isDigit = (char) => char !== undefined && char >= "0" && char <= "9";
// The check kinds whose keys the leak check searches for: a predicate has no key, a rubric neither.
const VERDICT_KINDS = new Set(KINDS_WITH_VERDICTS);
const KEYED_KINDS = new Set(KINDS_WITH_VERDICTS.filter((kind) => kind !== "predicate" && kind !== "state"));

// The normal form of a text, of a key of a choice and of a leak phrase: script digits replaced, NFKC,
// the dashes and slashes, the white space, and each character to its simple lowercase mapping. An
// array of characters, so that a character outside the Basic Multilingual Plane is one.
export function leakForm(text) {
  return [...lowercase(normalized(scriptsReplaced(text)))];
}

function digitsEnd(chars, at) {
  let end = at;
  while (isDigit(chars[end])) end++;
  return end;
}

const bigOf = (chars, start, end) => BigInt(chars.slice(start, end).join(""));

// The longest run of the form of a number that begins at a digit: a simple fraction, digits, an
// optional space, "/", an optional space and digits that are not all zero; a decimal, digits, "."
// and digits; or an integer. { end, numerator, denominator }.
function longestRun(chars, at) {
  const whole = digitsEnd(chars, at);
  let longest = { end: whole, numerator: bigOf(chars, at, whole), denominator: 1n };
  if (chars[whole] === "." && isDigit(chars[whole + 1])) {
    const end = digitsEnd(chars, whole + 1);
    const denominator = 10n ** BigInt(end - whole - 1);
    longest = { end, numerator: bigOf(chars, at, whole) * denominator + bigOf(chars, whole + 1, end), denominator };
  }
  let slash = whole;
  if (chars[slash] === " ") slash++;
  if (chars[slash] === "/") {
    const start = chars[slash + 1] === " " ? slash + 2 : slash + 1;
    const end = digitsEnd(chars, start);
    if (end > start && end > longest.end) {
      const denominator = bigOf(chars, start, end);
      if (denominator !== 0n) longest = { end, numerator: bigOf(chars, at, whole), denominator };
    }
  }
  return longest;
}

// The numbers of a text in its normal form, each { numerator, denominator }. At each digit the
// longest run of the form of a number is taken: it is a number when no character of a word stands
// right before it and none right after it, and either way the search goes on after the whole run,
// so that no tail of a longer token, as the 5 of x7.5, is read as a number.
export function numbersIn(chars) {
  const numbers = [];
  let at = 0;
  while (at < chars.length) {
    if (!isDigit(chars[at])) {
      at++;
      continue;
    }
    const { end, numerator, denominator } = longestRun(chars, at);
    if (!isWordCharacter(chars[at - 1]) && !isWordCharacter(chars[end])) numbers.push({ numerator, denominator });
    at = end;
  }
  return numbers;
}

// The times of a text in its normal form, each "h:m" by its hours and minutes as numbers: at each
// digit, the run of digits, ":" and digits, which is a time when it is in the notation of a time read
// — one or two digits of hours, and minutes of two digits or of three that begin with no zero — and
// no character of a word stands right before it and none right after it; either way the search goes
// on after the run, as for numbers. So 07:30 holds the time 7:30, and 17:30 and a score 7:3 do not.
export function timesIn(chars) {
  const times = [];
  let at = 0;
  while (at < chars.length) {
    if (!isDigit(chars[at])) {
      at++;
      continue;
    }
    const hours = digitsEnd(chars, at);
    if (chars[hours] !== ":" || !isDigit(chars[hours + 1])) {
      at = hours;
      continue;
    }
    const end = digitsEnd(chars, hours + 1);
    const time = timeOf(chars.slice(at, end).join(""));
    if (time !== null && !isWordCharacter(chars[at - 1]) && !isWordCharacter(chars[end])) times.push(time);
    at = end;
  }
  return times;
}

const magnitudeOf = ({ numerator, denominator }) => ({ numerator: absolute(numerator), denominator });

function standsAt(chars, form, at) {
  for (let i = 0; i < form.length; i++) if (chars[at + i] !== form[i]) return false;
  return true;
}

// Whether a phrase in its normal form — a key of a choice or a leak phrase — is found in a text's
// normal form: where it stands, with no character of a word right outside an end of it that is a
// character of a word itself. A phrase whose normal form is empty is found nowhere.
export function holdsForm(chars, form) {
  if (!form.length) return false;
  const opensWord = isWordCharacter(form[0]);
  const closesWord = isWordCharacter(form[form.length - 1]);
  for (let at = 0; at + form.length <= chars.length; at++) {
    if (!standsAt(chars, form, at)) continue;
    if (opensWord && isWordCharacter(chars[at - 1])) continue;
    if (closesWord && isWordCharacter(chars[at + form.length])) continue;
    return true;
  }
  return false;
}

// A text in its normal form, with its numbers, which every key of a number searches, and its times,
// which every key of a time searches.
function searched(text) {
  const chars = leakForm(text);
  return { chars, numbers: numbersIn(chars), times: timesIn(chars) };
}

// A needle, normalized once: a key of a number or a fraction by its magnitude, a key of a time by its
// hours and minutes, and a key of a choice or a leak phrase by its normal form. written is how the
// task writes it.
function needleOf(written, kind) {
  if (kind === "number" || kind === "fraction") return { written, magnitude: magnitudeOf(rationalOf(written, kind)) };
  if (kind === "time") return { written, time: timeOf(written) };
  return { written, form: leakForm(written) };
}

function holds(text, needle) {
  if (needle.form) return holdsForm(text.chars, needle.form);
  if (needle.time) return text.times.includes(needle.time);
  return text.numbers.some((number) => equal(magnitudeOf(number), needle.magnitude));
}

const isText = (text) => typeof text === "string";

// The texts that the learner reads in parts such as a statement's: the paragraphs, and the alt of
// the pictures.
const partTexts = (parts) => (parts ?? []).flatMap((part) => [part.text, part.alt]).filter(isText);

// The texts that the learner sees with an item: the paragraphs of the statement and the alt of its
// pictures, the item's text, the text pieces of its line, the options of its answer slots bound
// choice, and every string of the scene of the task's widget, which the widget may draw.
function ownTextsOf(task, item) {
  const line = (item.line ?? []).map((part) => part.text);
  const options = (item.answer_slots ?? []).flatMap((slot) => (slot.binding === "choice" ? slot.options : []));
  return [...partTexts(task.statement), item.text, ...line, ...options, ...stringsOf(task.widget?.scene)].filter(isText);
}

// A key of a number or a fraction is searched for only when it is in notation: a key that holds a
// placeholder, outside a template, breaks task.placeholders instead.
const isSearchable = (check) => {
  if (check.kind === "time") return timeOf(check.key) !== null;
  return (check.kind !== "number" && check.kind !== "fraction") || rationalOf(check.key, check.kind) !== null;
};

// What the leak check searches a text for: the key of every check of a number, a
// fraction, a choice or a time that the texts of its own item do not show, and every leak phrase.
export function needlesOf(task) {
  const needles = [];
  for (const item of task.items ?? []) {
    const own = ownTextsOf(task, item).map(searched);
    for (const { check } of answerSlotsOf(item)) {
      if (!KEYED_KINDS.has(check.kind) || !isSearchable(check)) continue;
      const needle = needleOf(check.key, check.kind);
      if (!own.some((text) => holds(text, needle))) needles.push(needle);
    }
  }
  for (const phrase of task.leak_phrases ?? []) needles.push(needleOf(phrase, "phrase"));
  return needles;
}

// The keys and leak phrases among the needles that the leak check finds in a text, as the task
// writes them, each once.
export function leaksIn(text, needles) {
  const target = searched(text);
  return [...new Set(needles.filter((needle) => holds(target, needle)).map((needle) => needle.written))];
}

export const leaksOf = (text, task) => leaksIn(text, needlesOf(task));

const hasVerdict = (task) => (task.items ?? []).some((item) => answerSlotsOf(item).some((slot) => VERDICT_KINDS.has(slot.check.kind)));
const trapValuesOf = (task) => (task.items ?? []).flatMap((item) => answerSlotsOf(item).flatMap((slot) => slot.check.trap_values ?? []));

// The traps that a task names: in its traps, and in the trap values of its checks.
export const trapsNamed = (task) => [...(task.traps ?? []), ...trapValuesOf(task).map((trapValue) => trapValue.trap)];

// The texts of a module that the learner can see before a task is solved, which task.no-leaks
// searches: the task's givens, unknown and leading question, the text of each trap value and the
// simpler case of each item; of an instance of a template, the path of each picture of its
// statement and its solution, whose names its numbers fill — not a task's that is no template,
// whose names the author wrote, often with the numbers of its ID; and, of the module's other
// parts when they are given, the title, description, example and picture's alt of each technique the task names,
// the title, description and signals of its class, the advice of each trap it names, the description
// and title of each solving step, the manifest's tagline and description, which the page of the
// module shows, the texts of the memo, and, for a task with an item with a verdict, the manifest's
// rung templates.
export function textsShownBefore(task, { manifest, traps, techniques, solvingSteps, classes, memo } = {}, instance = false) {
  const texts = [...(task.givens ?? []), task.unknown, task.leading_question, ...(task.items ?? []).map((item) => item.simpler_case), ...trapValuesOf(task).map((trapValue) => trapValue.text)];
  if (instance) texts.push(...[...(task.statement ?? []), ...(task.solution ?? [])].map((part) => part.picture));
  for (const id of task.techniques ?? []) texts.push(...techniqueTexts(techniques, id));
  texts.push(...classTexts(classes, task.class));
  for (const id of trapsNamed(task)) texts.push(traps?.traps?.[id]?.trap_advice);
  for (const step of solvingSteps?.steps ?? []) texts.push(step.title, step.description);
  texts.push(manifest?.tagline, ...(manifest?.description ?? []), ...explanationTexts(memo?.parts));
  if (hasVerdict(task)) texts.push(...(manifest?.rung_templates ?? []));
  return texts.filter(isText);
}

// The texts of a technique of the catalog that the learner's app shows on its card: its title,
// description and example, and the alt of its picture.
const techniqueTexts = (techniques, id) => {
  const technique = id === undefined ? undefined : techniques?.techniques?.[id];
  return [technique?.title, technique?.description, technique?.example, technique?.picture?.alt].filter(isText);
};

// The texts of a class of the catalog that the learner's app may show: its title, description and
// signals.
const classTexts = (classes, id) => {
  const found = id === undefined ? undefined : classes?.classes?.[id];
  return [found?.title, found?.description, ...(found?.signals ?? [])].filter(isText);
};

// The texts of parts as an explanation has them: the paragraphs, the alt of the pictures and the
// texts of the numbered lists.
const explanationTexts = (parts) => [...partTexts(parts), ...(parts ?? []).flatMap((part) => part.numbered_list ?? [])].filter(isText);

// The texts of a lesson's adult's card: every text of each part and the alt of its drawing.
const adultTexts = (card) =>
  card ? [card.idea, card.drawing?.text, card.drawing?.picture?.alt, ...(card.ask ?? []), ...(card.mistakes ?? []).flatMap((entry) => [entry.mistake, entry.say]), ...(card.avoid ?? []), card.game, card.praise].filter(isText) : [];

// Whether a task breaks task.no-leaks: a text that it shows before it is solved holds a key or a leak
// phrase of it. instance is true of an instance of a template.
export function leaksBefore(task, parts, instance = false) {
  const needles = needlesOf(task);
  return textsShownBefore(task, parts, instance).some((text) => leaksIn(text, needles).length > 0);
}

// The texts of a lesson, which lesson.no-leaks searches: its title; the paragraphs, the
// alt of the pictures and the texts of the numbered lists of each explanation, whose numbers the app
// draws; the paragraphs and the alt of the pictures of each worked example's statement and
// demo; the texts of each step of an interactive segment and the strings of its scenes; the texts
// of its adult's card; and, of the catalogs when they are given, the title, description and signals
// of its class and the title, description, example and picture's alt of its technique. The open view of a lesson
// reaches the learner's app whole, so a text after a task is seen before the task is solved too.
export const lessonTexts = (lesson, catalogs = {}) => [...textsBesideSteps(lesson, catalogs), ...walkthroughSteps(lesson).flatMap(({ texts }) => texts)];

function textsBesideSteps(lesson, { techniques, classes } = {}) {
  const segments = lesson.segments ?? [];
  const parts = segments.flatMap((segment) => [...(segment.explanation ?? []), ...(segment.worked_example?.statement ?? []), ...(segment.worked_example?.demo ?? [])]);
  const lists = segments.flatMap((segment) => (segment.explanation ?? []).flatMap((part) => part.numbered_list ?? []));
  return [lesson.title, ...partTexts(parts), ...lists, ...adultTexts(lesson.for_adult), ...classTexts(classes, lesson.class), ...techniqueTexts(techniques, lesson.technique)].filter(isText);
}

// The texts of a step of a walkthrough: its statement, its pieces joined as the learner reads
// them; its instruction, the buddy's lines, its leading question and praise; the words for each
// wrong mark or state and otherwise; and the text and words of each option of its fork.
export function stepTexts(step) {
  const wrong = [step.marks, step.state].flatMap((expected) => (expected ? [...(expected.wrong ?? []).map((entry) => entry.text), expected.otherwise] : []));
  const options = (step.fork?.options ?? []).flatMap((option) => [option.text, option.feedback]);
  const statement = step.statement && step.statement.map((part) => part.text).join("");
  return [statement, step.instruction, ...(step.lines ?? []), step.leading_question, step.praise, ...wrong, ...options].filter(isText);
}

// The whole numbers of a key in the form of a kind solver's proof: the key itself, or those of its list.
const keyNumbers = (key) => (Array.isArray(key) ? key : [key]).filter((value) => Number.isSafeInteger(value));

// Each step and each scene of the interactive segments of a lesson, { texts, own }: a step's texts,
// or every string of a scene, which the widget may draw; and the magnitudes of the whole numbers of
// its own key — a step's scene's and its own goal's, a scene's —, which a number in its texts may
// equal without leaking a task's key: the gate keeps every task's scene out of a walkthrough's reach.
function walkthroughSteps(lesson) {
  const own = (keys) => keys.flatMap(keyNumbers).map((value) => magnitudeOf({ numerator: BigInt(value), denominator: 1n }));
  return (lesson.segments ?? []).flatMap(({ interactive }) => [
    ...(interactive?.walkthrough?.steps ?? []).map((step) => ({ texts: stepTexts(step), own: own([interactive.scenes?.[step.view?.scene]?.key, step.state?.key]) })),
    ...Object.values(interactive?.scenes ?? {}).map((scene) => ({ texts: stringsOf(scene?.scene), own: own([scene?.key]) })),
  ]);
}

// Every string of a JSON value, its members' names left out.
const stringsOf = (value) => (typeof value === "string" ? [value] : Array.isArray(value) ? value.flatMap(stringsOf) : value !== null && typeof value === "object" ? Object.values(value).flatMap(stringsOf) : []);

// Whether a lesson breaks lesson.no-leaks: one of its texts holds a key or a leak phrase of a task
// that it names, but a number of a step's own key in that step's texts. tasks maps the local ID of
// each task of the module to the tasks that it is: the task itself, or the instances of a template;
// a task that the module does not hold is lesson.known-tasks', not this rule's. catalogs holds the
// module's techniques and classes, whose texts of the lesson's own are searched too. Each text is
// normalized once.
export function lessonLeaks(lesson, tasks, catalogs = {}) {
  const texts = textsBesideSteps(lesson, catalogs).map(searched);
  const steps = walkthroughSteps(lesson).map((step) => ({ texts: step.texts.map(searched), own: step.own }));
  // A number of a step's own key is no task's key in that step's texts.
  const ownKey = (needle, own) => needle.magnitude !== undefined && own.some((key) => equal(key, needle.magnitude));
  const inSteps = (needle) => steps.some((step) => !ownKey(needle, step.own) && step.texts.some((text) => holds(text, needle)));
  const named = new Set((lesson.segments ?? []).map((segment) => segment.task).filter((id) => tasks.has(id)));
  const lines = exampleLines(lesson);
  // The text pieces of an example's lines are searched for leak phrases, not for numbers.
  const pieces = lines.flatMap((line) => line.filter((part) => part.binding === undefined).map((part) => searched(part.text)));
  const phrase = (needle) => needle.form !== undefined && pieces.some((text) => holds(text, needle));
  return [...named].some((id) => tasks.get(id).some((task) => needlesOf(task).some((needle) => texts.some((text) => holds(text, needle)) || inSteps(needle) || phrase(needle)) || lines.some((line) => solvesLine(line, task))));
}

// The lines of the worked examples of a lesson on a workbook, each with the values of its boxes: the
// leak check searches no number in them, and finds a leak where one solves a line of a task.
const exampleLines = (lesson) => (lesson.segments ?? []).flatMap((segment) => (segment.worked_example?.canvas?.kind === "workbook" ? (segment.worked_example.lines ?? []).map(({ line }) => line) : []));

// Whether a line of a worked example solves a line of a task: the same pieces, the texts alike in
// their normal form and each value of a box as its box's check compares it equal to the key.
function solvesLine(example, task) {
  if (task.canvas?.kind !== "workbook") return false;
  return (task.items ?? []).some(({ line }) =>
    Array.isArray(line) &&
    line.length === example.length &&
    line.every((part, n) => {
      const other = example[n];
      if (part.binding === undefined) return other.binding === undefined && leakForm(part.text).join("") === leakForm(other.text).join("");
      if (other.binding === undefined) return false;
      const key = comparableOf(part, part.check.key);
      return key !== null && comparableOf(part, other.value) === key;
    }),
  );
}
