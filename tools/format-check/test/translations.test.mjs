// The translations of a module: the texts a translation gives at the places its base's schema marks,
// the part in its language, a choice judged by the place of its key, and the titles of the anchor
// skills in each language of the interface. Read against spec's own schemas.

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { compileSchemas, readSchema } from "../schemas.mjs";
import { sameButStrings, skeletonOf, textsOf, translatedOf, translationProblems } from "../translations.mjs";
import { checkAnchorTitlesFile, checkTranslationVector } from "../cases.mjs";

const root = path.join(import.meta.dirname, "..", "..", "..");
const schemas = fs.readdirSync(path.join(root, "format", "schemas")).filter((name) => name.endsWith(".schema.json")).map((name) => readSchema(root, name));
const { validators, schemaAt } = compileSchemas(schemas);
const ctx = { byName: new Map(schemas.map((schema) => [schema.name, schema])), schemaAt };

const OF_A_TASK = { solution: [{ text: "Five pairs." }], skills: { primary: ["s"] }, band: "b", difficulty: 1 };
// A choice, a picture and a leak phrase.
const TASK = {
  id: "t",
  statement: [{ text: "Is ten even or odd?" }, { picture: "pictures/ten.png", alt: "Ten dots.", width: 100, height: 50 }],
  givens: ["Ten dots."],
  canvas: { kind: "handwriting_sheet" },
  items: [{ answer_slots: [{ binding: "choice", options: ["even", "odd"], check: { kind: "choice", key: "even", trap_values: [{ value: "odd", trap: "x", text: "Pairs." }] } }] }],
  leak_phrases: ["ten dots"],
  ...OF_A_TASK,
};
const skeleton = skeletonOf(TASK, "task.schema.json", ctx);
const RU = {
  statement: [{ text: "Десять — чётное или нечётное?" }, { alt: "Десять точек." }],
  givens: ["Десять точек."],
  items: [{ answer_slots: [{ options: ["чётное", "нечётное"], check: { trap_values: [{ text: "Пары." }] } }] }],
  solution: [{ text: "Пять пар." }],
  leak_phrases: ["десять точек"],
};
// A task of two items: units, and an item that holds no text.
const ITEMS = {
  id: "w",
  statement: [{ text: "Fill in." }],
  canvas: { kind: "handwriting_sheet" },
  items: [
    { text: "5 + 5 = ?", answer_slots: [{ binding: "zone", zone: { left: 0, top: 0, width: 400, height: 100 }, check: { kind: "number", key: "10", units: ["dot", "dots"] } }] },
    { answer_slots: [{ binding: "zone", zone: { left: 0, top: 200, width: 400, height: 100 }, check: { kind: "number", key: "4" } }] },
  ],
  ...OF_A_TASK,
};
const items = skeletonOf(ITEMS, "task.schema.json", ctx);

test("the schemas mark the texts of a part: a translation holds them at their places, {} where an element holds none", () => {
  assert.equal(validators.get("task")(TASK), true);
  assert.equal(validators.get("task")(ITEMS), true);
  assert.deepEqual(textsOf(skeleton), {
    statement: [{ text: "Is ten even or odd?" }, { alt: "Ten dots." }],
    givens: ["Ten dots."],
    items: [{ answer_slots: [{ options: ["even", "odd"], check: { trap_values: [{ text: "Pairs." }] } }] }],
    solution: [{ text: "Five pairs." }],
    leak_phrases: ["ten dots"],
  });
  assert.deepEqual(textsOf(items), {
    statement: [{ text: "Fill in." }],
    items: [{ text: "5 + 5 = ?", answer_slots: [{ check: { units: ["dot", "dots"] } }] }, {}],
    solution: [{ text: "Five pairs." }],
  });
  assert.deepEqual(translationProblems(items, textsOf(items)), []);
  const second = (element) => translationProblems(items, { ...textsOf(items), items: [{ text: "5 + 5 = ?", answer_slots: [{ check: { units: ["точек"] } }] }, element] }).map(({ at, message }) => `${at}: ${message}`);
  assert.deepEqual(second({}), []);
  assert.deepEqual(second({ text: "x" }), ["#/items/1: its base holds no text here, so the translation holds {}"]);
  assert.deepEqual(translationProblems(skeleton, textsOf(skeleton)), [], "the base's own texts are a translation of it");
  assert.deepEqual(translationProblems(skeleton, RU), []);
  assert.equal(skeletonOf({ cells: [] }, "scene-vectors.schema.json", ctx), undefined, "a part with no text has no translation");
});

test("a translation holds every text of its base and nothing else, as each mark says", () => {
  const problems = (change) => {
    const translation = structuredClone(RU);
    change(translation);
    return translationProblems(skeleton, translation).map(({ at, message }) => `${at}: ${message.split(":")[0]}`);
  };
  assert.deepEqual(problems((ru) => delete ru.givens), ["#/givens: lacks the text of its base here"]);
  assert.deepEqual(problems((ru) => (ru.difficulty = 2)), ["#/difficulty: holds what is no text of its base"]);
  assert.deepEqual(problems((ru) => (ru.givens = [])), ["#/givens: 1 text, as its base has here, each the translation of the base's at its place"]);
  assert.deepEqual(problems((ru) => ru.items.push({})), ["#/items: an array of 1 element, as its base has, each the translation of the base's at its place"]);
  assert.deepEqual(problems((ru) => (ru.statement[1].alt = "")), ["#/statement/1/alt: empty where its base is empty, and only there"]);
  assert.deepEqual(problems((ru) => (ru.statement[0].text = 3)), ["#/statement/0/text: a text, as its base has here"]);
  assert.deepEqual(problems((ru) => (ru.leak_phrases = [])), ["#/leak_phrases: the words of its language, an array of its own"]);
  // Words are each language's own, as many as it has.
  assert.deepEqual(problems((ru) => (ru.leak_phrases = ["десять точек", "десяток точек", "10 точек"])), []);
  // A picture of its own comes with its size, and the base's stands when none is given.
  assert.deepEqual(problems((ru) => (ru.statement[1].picture = "pictures/ten-ru.png")), ["#/statement/1/width: gives a picture of its own, and with it its width, as its base has", "#/statement/1/height: gives a picture of its own, and with it its height, as its base has"]);
  assert.deepEqual(problems((ru) => Object.assign(ru.statement[1], { picture: "pictures/ten-ru.png", width: 120, height: 60 })), []);
  assert.deepEqual(problems((ru) => (ru.items = {})), ["#/items: an array of 1 element, as its base has, each the translation of the base's at its place"]);
  assert.deepEqual(problems(() => {}), []);
  assert.deepEqual(translationProblems(skeleton, "text").map(({ at }) => at), ["#"]);
});

test("a scene is translated whole, the same as its base in all but its strings", () => {
  const scene = { signs: [{ id: "horns", label: "horns", values: [1, 2] }], goal: { on: true, none: null } };
  assert.equal(sameButStrings(scene, { signs: [{ id: "horns", label: "рога", values: [1, 2] }], goal: { on: true, none: null } }), true);
  assert.equal(sameButStrings(scene, { signs: [{ id: "horns", label: "рога", values: [1, 3] }], goal: { on: true, none: null } }), false);
  assert.equal(sameButStrings(scene, { signs: [{ id: "horns", label: "рога", values: [1, 2] }], goal: { on: true } }), false);
  assert.equal(sameButStrings(scene, { signs: [{ id: "horns", label: "рога", values: [1, 2], more: "x" }], goal: { on: true, none: null } }), false);
  assert.equal(sameButStrings(scene, { signs: [], goal: { on: true, none: null } }), false);
  assert.equal(sameButStrings("a", 1), false);
  assert.equal(sameButStrings({ a: 1 }, [1]), false);
  const task = { ...TASK, widget: { kind: "cards", scene_schema: 1, scene }, items: [{ answer_slots: [{ binding: "widget", check: { kind: "state", predicate: "True" } }] }] };
  assert.equal(validators.get("task")(task), true);
  const own = skeletonOf(task, "task.schema.json", ctx);
  const texts = textsOf(own);
  assert.deepEqual(texts.widget, { scene });
  texts.widget.scene = { ...scene, goal: { on: false, none: null } };
  assert.deepEqual(translationProblems(own, texts).map(({ at }) => at), ["#/widget/scene"]);
});

test("in the part in a language, a choice's key, trap values and option keys are the options at the base's places", () => {
  const translated = translatedOf(TASK, skeleton, RU, "task");
  assert.equal(validators.get("task")(translated), true);
  const [choice] = translated.items[0].answer_slots;
  assert.deepEqual(choice.options, ["чётное", "нечётное"]);
  assert.equal(choice.check.key, "чётное");
  assert.deepEqual(choice.check.trap_values, [{ value: "нечётное", trap: "x", text: "Пары." }]);
  const inItems = translatedOf(ITEMS, items, { ...textsOf(items), items: [{ text: "5 + 5 = ?", answer_slots: [{ check: { units: ["точек"] } }] }, {}] }, "task");
  assert.deepEqual(inItems.items[0].answer_slots[0].check, { kind: "number", key: "10", units: ["точек"] });
  assert.deepEqual(inItems.items[1], ITEMS.items[1], "an element with no text is the base's");
  assert.deepEqual(translated.statement[1], { picture: "pictures/ten.png", alt: "Десять точек.", width: 100, height: 50 }, "the base's picture stands");
  assert.deepEqual(TASK.items[0].answer_slots[0].check.key, "even", "the base is not changed");
  // Options on the check, and option keys.
  const keyed = {
    ...TASK,
    items: [{ answer_slots: [{ binding: "anywhere", check: { kind: "choice", key: "B", options: ["A", "B"], option_keys: [{ option: "A", key: ["a"] }, { option: "B", key: ["b"] }] } }] }],
  };
  const own = skeletonOf(keyed, "task.schema.json", ctx);
  const ru = { ...RU, items: [{ answer_slots: [{ check: { options: ["А", "Б"] } }] }] };
  assert.deepEqual(translationProblems(own, ru), []);
  const check = translatedOf(keyed, own, ru, "task").items[0].answer_slots[0].check;
  assert.equal(check.key, "Б");
  assert.deepEqual(check.option_keys, [{ option: "А", key: ["a"] }, { option: "Б", key: ["b"] }]);
  // A part of another kind moves nothing.
  assert.equal(translatedOf(TASK, skeleton, RU, "lesson").items[0].answer_slots[0].check.key, "even");
});

test("a vector of translations: the files' problems, a part with no text, and a part in its language that is not the expected one", () => {
  const yaml = (text) => Buffer.from(text);
  const part = "title: A\nsubject: mathematics\n";
  const run = (partText, translation, translated) => checkTranslationVector(yaml(partText), yaml(translation), yaml(translated), { term: "classes", validate: validators.get("classes"), ctx }).map(({ file, message }) => `${file}: ${message}`);
  const classes = "classes:\n  pairs:\n    title: Pairs\n    description: Things in twos.\n    signals: [two of each]\n";
  const ru = "classes:\n  pairs:\n    title: Пары\n    description: Вещи по две.\n    signals: [по две]\n";
  const translated = "classes:\n  pairs:\n    title: Пары\n    description: Вещи по две.\n    signals: [по две]\n";
  assert.deepEqual(run(classes, ru, translated), []);
  assert.deepEqual(run(classes, ru, translated.replace("Пары", "Двойки")), ["translated.yaml: is not the part that the translation gives: they differ at #/classes/pairs/title"]);
  assert.match(run(classes, "classes:\n  pairs:\n    title: Пары\n", translated)[0], /^translation\.yaml: #\/classes\/pairs\/description: lacks the text/);
  assert.match(run(part, ru, translated)[0], /^part\.yaml: does not pass the schema of classes/);
  assert.match(run(classes, "a: [", translated)[0], /^translation\.yaml: not YAML/);
});

test("the titles of the anchor skills: every anchor skill, its English title the taxonomy's", () => {
  const validate = validators.get("anchor-titles");
  const anchors = [{ id: "core.multiplication-table", title: "Multiplication table" }];
  const file = (en) => Buffer.from(`anchors:\n  core.multiplication-table:\n    title:\n      en: ${en}\n      ru: Таблица умножения\n`);
  assert.deepEqual(checkAnchorTitlesFile(file("Multiplication table"), { validate, anchors }).problems, []);
  assert.match(checkAnchorTitlesFile(file("Times table"), { validate, anchors }).problems[0].message, /English title of core\.multiplication-table is "Times table"/);
  assert.match(checkAnchorTitlesFile(Buffer.from("anchors: {}\n"), { validate, anchors }).problems[0].message, /core\.multiplication-table has no titles/);
  // spec's own file names every anchor skill of its taxonomy.
  const taxonomy = JSON.parse(fs.readFileSync(path.join(root, "format", "schemas", "shared-taxonomy.schema.json"), "utf8"));
  const own = taxonomy.oneOf.map(({ const: id, title }) => ({ id, title }));
  assert.ok(own.length > 0);
  assert.deepEqual(checkAnchorTitlesFile(fs.readFileSync(path.join(root, "format", "anchor-titles.yaml")), { validate, anchors: own }).problems, []);
});
