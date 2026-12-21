// The translations of a module: a file of translations/<language>/ holds, at the places of its base
// file, the texts that the schemas mark x-text, and nothing else. What a translation gives at a place
// its mark says: "text", a string, or an array of as many strings; "words", an array of its own;
// "strings", JSON by a widget kind's schema, the same as the base's but in its strings; "picture", a
// picture of its own with its size, or nothing. A second implementation beside module-kit's, by which
// spec's CI checks the translations of the examples and computes the vectors of translations.

import { applicable, elementRefs, fieldRefs } from "./openview.mjs";
import { answerSlotsOf } from "./verdicts.mjs";

// The folder that holds the translations, a folder for each language.
export const TRANSLATIONS = "translations";
export const TRANSLATION_RULES = ["module.translations", "module.translation-texts"];
export const [TRANSLATIONS_RULE, TEXTS_RULE] = TRANSLATION_RULES;

// What stands in a skeleton where an element of an array holds no text: the translation's element
// there is an empty object.
const NOTHING = Symbol("nothing");

// The places of base, a part valid against the schema of schemaName, that a translation gives: a
// skeleton with { mark, value } at each text place, an object or an array where they stand below it,
// NOTHING for an element of an array that holds none; undefined when base holds no text. ctx is as
// openViewOf takes it.
export function skeletonOf(base, schemaName, ctx) {
  const schema = ctx.byName.get(schemaName);
  return shape(base, applicable({ node: schema.json, schema, at: [] }, base, ctx), ctx);
}

function shape(value, refs, ctx) {
  if (Array.isArray(value)) {
    const elements = value.map((element, index) => shape(element, elementRefs(refs, index, element, ctx), ctx));
    return elements.every((element) => element === undefined) ? undefined : elements.map((element) => element ?? NOTHING);
  }
  if (!isObject(value)) return undefined;
  const out = {};
  for (const [key, field] of Object.entries(value)) {
    const subs = fieldRefs(refs, key);
    const mark = subs.map((ref) => (isObject(ref.node) ? ref.node["x-text"] : undefined)).find((found) => found !== undefined);
    if (mark !== undefined) out[key] = { mark, value: field };
    else {
      const inner = shape(field, subs.flatMap((ref) => applicable(ref, field, ctx)), ctx);
      if (inner !== undefined) out[key] = inner;
    }
  }
  return Object.keys(out).length ? out : undefined;
}

const isPlace = (node) => isObject(node) && typeof node.mark === "string" && "value" in node && Object.keys(node).length === 2;

// What is wrong with translation against the skeleton of its base: each { at, message }, at a JSON
// Pointer. A translation holds the texts of its base at their places, and nothing else.
export function translationProblems(skeleton, translation) {
  const problems = [];
  compare(skeleton, translation, [], problems);
  return problems;
}

function compare(skeleton, given, at, problems) {
  const where = pointerOf(at);
  const problem = (message) => problems.push({ at: where, message });
  if (skeleton === NOTHING) {
    if (!isObject(given) || Object.keys(given).length) problem("its base holds no text here, so the translation holds {}");
    return;
  }
  if (Array.isArray(skeleton)) {
    if (!Array.isArray(given) || given.length !== skeleton.length) return problem(`an array of ${counted(skeleton.length, "element")}, as its base has, each the translation of the base's at its place`);
    skeleton.forEach((element, index) => compare(element, given[index], [...at, index], problems));
    return;
  }
  if (!isObject(given)) return problem("an object, as its base has here");
  const pictures = Object.keys(skeleton).filter((key) => isPlace(skeleton[key]) && skeleton[key].mark === "picture");
  const ownPicture = pictures.some((key) => Object.hasOwn(given, key));
  for (const key of Object.keys(given)) {
    if (!Object.hasOwn(skeleton, key)) problems.push({ at: pointerOf([...at, key]), message: "holds what is no text of its base: a translation holds the base's texts alone" });
  }
  for (const [key, inner] of Object.entries(skeleton)) {
    const place = [...at, key];
    if (!isPlace(inner)) {
      if (!Object.hasOwn(given, key)) problems.push({ at: pointerOf(place), message: "lacks the texts its base holds here" });
      else compare(inner, given[key], place, problems);
      continue;
    }
    if (inner.mark === "picture") {
      if (ownPicture && !Object.hasOwn(given, key)) problems.push({ at: pointerOf(place), message: `gives a picture of its own, and with it its ${key}, as its base has` });
      continue;
    }
    if (!Object.hasOwn(given, key)) {
      problems.push({ at: pointerOf(place), message: "lacks the text of its base here" });
      continue;
    }
    const message = placeProblem(inner, given[key]);
    if (message) problems.push({ at: pointerOf(place), message });
  }
}

// What is wrong with a value a translation gives at a text place, or null.
function placeProblem({ mark, value }, given) {
  if (mark === "text") {
    if (typeof value === "string") {
      if (typeof given !== "string") return "a text, as its base has here";
      return (value === "") === (given === "") ? null : "empty where its base is empty, and only there: an empty alt says the picture only decorates";
    }
    if (Array.isArray(value)) {
      if (!Array.isArray(given) || given.length !== value.length || !given.every((text) => typeof text === "string")) return `${counted(value.length, "text")}, as its base has here, each the translation of the base's at its place`;
      return null;
    }
    return "a text place of the base that holds no text: the schema marks it wrongly";
  }
  if (mark === "words") return Array.isArray(given) && given.length > 0 && given.every((word) => typeof word === "string") ? null : "the words of its language, an array of its own";
  if (mark === "strings") return sameButStrings(value, given) ? null : "the base's value, the same in all but its strings: a translation changes the words a widget draws, never its parts, numbers or keys";
  return `x-text ${JSON.stringify(mark)}: format-check knows no such mark`;
}

// Whether given is value with nothing changed but strings: the same keys, lengths, numbers, booleans
// and nulls at the same places.
export function sameButStrings(value, given) {
  if (typeof value === "string") return typeof given === "string";
  if (Array.isArray(value)) return Array.isArray(given) && given.length === value.length && value.every((element, index) => sameButStrings(element, given[index]));
  if (isObject(value)) {
    if (!isObject(given)) return false;
    const keys = Object.keys(value);
    return keys.length === Object.keys(given).length && keys.every((key) => Object.hasOwn(given, key) && sameButStrings(value[key], given[key]));
  }
  return Object.is(value, given);
}

// The part in the language of a translation: base with the translation's texts at their places, and,
// of a task, the key, the trap values and the option keys of each choice moved to the options of the
// translation at the places of the base's options that they name. skeleton is the base's, and
// translation passed translationProblems against it.
export function translatedOf(base, skeleton, translation, part) {
  const value = overlay(base, skeleton, translation);
  if (part === "task") moveChoices(base, value);
  return value;
}

function overlay(base, skeleton, given) {
  if (skeleton === undefined || skeleton === NOTHING) return structuredClone(base);
  if (Array.isArray(skeleton)) return base.map((element, index) => overlay(element, skeleton[index], given[index]));
  const out = structuredClone(base);
  for (const [key, inner] of Object.entries(skeleton)) {
    if (!isPlace(inner)) out[key] = overlay(base[key], inner, given[key]);
    else if (Object.hasOwn(given, key)) out[key] = structuredClone(given[key]);
  }
  return out;
}

// A choice is judged by the place of its key among its options in every language: the key, a trap
// value and an option key name the option of the language at the place of the base's option.
function moveChoices(base, task) {
  for (const [itemAt, item] of (task.items ?? []).entries()) {
    const baseSlots = answerSlotsOf(base.items[itemAt]);
    for (const [slotAt, slot] of answerSlotsOf(item).entries()) {
      const check = slot.check;
      if (check?.kind !== "choice") continue;
      const baseSlot = baseSlots[slotAt];
      const was = baseSlot.binding === "choice" ? baseSlot.options : baseSlot.check.options;
      const is = slot.binding === "choice" ? slot.options : check.options;
      const moved = (option) => {
        const at = was.indexOf(option);
        return at === -1 ? option : is[at];
      };
      check.key = moved(check.key);
      for (const trap of check.trap_values ?? []) trap.value = moved(trap.value);
      for (const entry of check.option_keys ?? []) entry.option = moved(entry.option);
    }
  }
}

// The texts of base as a translation would hold them, each the base's own: what a translator starts
// from, and what the tests compare against.
export function textsOf(skeleton) {
  if (skeleton === undefined) return undefined;
  if (skeleton === NOTHING) return {};
  if (Array.isArray(skeleton)) return skeleton.map(textsOf);
  if (isPlace(skeleton)) return structuredClone(skeleton.value);
  return Object.fromEntries(Object.entries(skeleton).filter(([, inner]) => !(isPlace(inner) && inner.mark === "picture")).map(([key, inner]) => [key, textsOf(inner)]));
}

const counted = (count, noun) => `${count} ${noun}${count === 1 ? "" : "s"}`;

const pointerOf = (at) => `#${at.map((key) => `/${String(key).replaceAll("~", "~0").replaceAll("/", "~1")}`).join("")}`;

function isObject(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
