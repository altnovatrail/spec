// The files of the widget kinds a module stands on, module.widgets, and the numbers of JSON by a
// schema the format does not hold, module.widget-numbers.

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { digestOf } from "../canonical.mjs";
import { kindsOf, widgetBreaches, widgetNumberBreaches } from "../module.mjs";

// A validator as ajv gives one: a function with its errors beside it.
const validator = (passes) => {
  const validate = (value) => {
    validate.errors = passes(value) ? null : [{ instancePath: "", message: "is refused" }];
    return !validate.errors;
  };
  return validate;
};
const FORMS = { validateBundleFile: validator((value) => typeof value.kind === "string"), validateHandles: validator((value) => Array.isArray(value.handles)) };
const BUNDLE = "<!doctype html>\n";
const interactive = (kind, major) => ({ segments: [{ interactive: { kind, scene_schema: major } }] });

function inModule(files, check) {
  const folder = fs.mkdtempSync(path.join(os.tmpdir(), "widgets-"));
  try {
    for (const [file, text] of Object.entries(files)) {
      fs.mkdirSync(path.dirname(path.join(folder, file)), { recursive: true });
      fs.writeFileSync(path.join(folder, file), text);
    }
    return check(folder, Object.keys(files));
  } finally {
    fs.rmSync(folder, { recursive: true, force: true });
  }
}

const kindFiles = (kind, bundleFile = {}) => ({
  [`widgets/${kind}.html`]: BUNDLE,
  [`widgets/${kind}.bundle.json`]: JSON.stringify({ kind, kind_version: "1.2", digest: digestOf(Buffer.from(BUNDLE)), ...bundleFile }),
  [`widgets/${kind}.handles.json`]: JSON.stringify({ handles: [] }),
});

test("the kinds of a module are those its interactive segments and its tasks on a widget name, with each use's major version and whether a step of it hides a part", () => {
  const kinds = kindsOf([{ file: "lessons/a.yaml", lesson: interactive("cards", 1) }, { file: "lessons/b.yaml", lesson: { segments: [{ task: "t" }] } }], [{ file: "tasks/t.yaml", task: { widget: { kind: "cards", scene_schema: 2 } } }, { file: "tasks/u.yaml", task: {} }]);
  assert.deepEqual([...kinds], [["cards", [{ file: "lessons/a.yaml", major: 1, hides: false }, { file: "tasks/t.yaml", major: 2, hides: false }]]]);
  const steps = [{ view: { scene: "s", moves: [] } }, { view: { scene: "s", moves: [], hidden: ["col:a"] } }];
  const hiding = { segments: [{ interactive: { kind: "cards", scene_schema: 1, walkthrough: { steps } } }] };
  assert.deepEqual([...kindsOf([{ file: "lessons/h.yaml", lesson: hiding }], [])], [["cards", [{ file: "lessons/h.yaml", major: 1, hides: true }]]]);
});

test("each kind a module stands on has its three files, a bundle's file that names it, its bundle's digest and the major version", () => {
  const breaches = (files, kinds) => inModule(files, (folder, list) => widgetBreaches(folder, list, kinds, FORMS)).map(({ file, message }) => `${file}: ${message}`);
  const cards = new Map([["cards", [{ file: "lessons/a.yaml", major: 1 }]]]);
  assert.deepEqual(breaches(kindFiles("cards"), cards), []);
  assert.deepEqual(breaches({}, new Map()), []);
  const { "widgets/cards.handles.json": _, ...noHandles } = kindFiles("cards");
  assert.deepEqual(breaches(noHandles, cards), ["lessons/a.yaml: stands on the widget kind cards, and the module holds no widgets/cards.handles.json"]);
  assert.match(breaches(kindFiles("cards", { kind: "line" }), cards)[0], /names the kind line: it is the file of the kind cards/);
  assert.match(breaches(kindFiles("cards", { digest: "sha256:" + "0".repeat(64) }), cards)[0], /names the digest sha256:0+, and widgets\/cards\.html has sha256:/);
  const hides = new Map([["cards", [{ file: "lessons/h.yaml", major: 1, hides: true }]]]);
  assert.deepEqual(breaches(kindFiles("cards", { protocol: "1.3" }), hides), []);
  assert.deepEqual(breaches(kindFiles("cards", { protocol: "1.10" }), hides), []);
  assert.deepEqual(breaches(kindFiles("cards", { protocol: "1.2" }), hides), ["lessons/h.yaml: hides a part of a scene of cards in a step's view, and its bundle speaks the widget protocol 1.2, which has no hidden: 1.3 or later has it"]);
  assert.deepEqual(breaches(kindFiles("cards", { protocol: "1.2" }), cards), []);
  assert.deepEqual(breaches(kindFiles("cards", { kind_version: "2.0" }), cards), ["lessons/a.yaml: names the scene_schema 1 of cards, and its bundle's file the version 2.0 of its scene schema"]);
  assert.match(breaches({ ...kindFiles("cards"), "widgets/cards.handles.json": "{" }, cards)[0], /cards\.handles\.json: is no JSON/);
  assert.match(breaches({ ...kindFiles("cards"), "widgets/cards.bundle.json": "{}" }, cards)[0], /cards\.bundle\.json: is not valid against bundle\.schema\.json of the widget protocol: \/ is refused/);
  assert.deepEqual(breaches({ ...kindFiles("cards"), ...kindFiles("line") }, cards).sort(), [
    "widgets/line.bundle.json: is a file of the widget kind line, which no lesson or task of the module stands on",
    "widgets/line.handles.json: is a file of the widget kind line, which no lesson or task of the module stands on",
    "widgets/line.html: is a file of the widget kind line, which no lesson or task of the module stands on",
  ]);
  assert.deepEqual(breaches({ ...kindFiles("cards"), "widgets/cards.txt": "" }, cards), ["widgets/cards.txt: is no file of a widget kind: widgets/ holds <kind>.html, <kind>.bundle.json and <kind>.handles.json"]);
});

test("a number of JSON by a schema the format does not hold is an integer that the canonical text writes", () => {
  // The values that JSON by a schema the format does not hold fills: a task's scene, here.
  const describedOnly = (value, part) => (part === "task" && value.widget ? [{ at: ["widget", "scene"], value: value.widget.scene }] : []);
  const breaches = (scene) => widgetNumberBreaches([{ file: "tasks/t.yaml", part: "task", value: { widget: { scene } } }, { file: "manifest.yaml", part: "manifest", value: { half: 0.5 } }], describedOnly).map(({ message }) => message);
  assert.deepEqual(breaches({ folds: 1, cells: [{ at: [-2, 3] }], label: "1.5" }), []);
  assert.deepEqual(breaches({ folds: 2.0 }), []);
  assert.match(breaches({ cells: [{ at: [0, 1.5] }] })[0], /^holds 1\.5 at \/widget\/scene\/cells\/0\/at\/1, in JSON by a schema the format does not hold/);
  assert.match(breaches({ big: 2 ** 53 })[0], /^holds 9007199254740992 at \/widget\/scene\/big/);
  assert.equal(breaches({ a: 0.5, b: 0.25 }).length, 1, "one breach for each value, at its first number");
});

test("JSON by a schema the format does not hold is found in a lesson and a task of spec's format, open or closed", async () => {
  const { compileSchemas, readSchema } = await import("../schemas.mjs");
  const { describedOnlyValues } = await import("../openview.mjs");
  const root = path.join(import.meta.dirname, "..", "..", "..");
  const schemas = fs.readdirSync(path.join(root, "format", "schemas")).filter((name) => name.endsWith(".schema.json")).map((name) => readSchema(root, name));
  const { schemaAt } = compileSchemas(schemas);
  const ctx = { byName: new Map(schemas.map((schema) => [schema.name, schema])), schemaAt };
  const task = {
    id: "t",
    statement: [{ text: "Paint." }],
    canvas: { kind: "handwriting_sheet" },
    widget: { kind: "cells", scene_schema: 1, scene: { cells: [1, 2] } },
    items: [{ answer_slots: [{ binding: "widget", check: { kind: "state", predicate: "True" } }] }],
    skills: { primary: ["s"] },
    band: "b",
    difficulty: 1,
  };
  assert.deepEqual(describedOnlyValues(task, "task.schema.json", ctx), [{ at: ["widget", "scene"], value: { cells: [1, 2] } }]);
  const lesson = { id: "l", title: "A lesson", skills: ["s"], segments: [{ interactive: { kind: "cards", scene_schema: 1, scenes: { first: { scene: { n: 1 }, key: 3 } }, walkthrough: { steps: [{ stage: "key", statement: [{ text: "Look." }], instruction: "Look.", lines: ["Look."], leading_question: "Where?", praise: "Yes.", view: { scene: "first" } }] } } }] };
  const found = describedOnlyValues(lesson, "lesson.schema.json", ctx).map(({ at }) => at.join("/"));
  assert.deepEqual(found.sort(), ["segments/0/interactive/scenes/first/key", "segments/0/interactive/scenes/first/scene"]);
});

test("the scene vectors are no part of the package, and their numbers are not read", () => {
  const describedOnly = (value) => [{ at: ["states"], value: value.states }];
  assert.deepEqual(widgetNumberBreaches([{ file: "scene-vectors/t.yaml", part: "scene-vectors", value: { states: [{ folds: 1.5 }] } }], describedOnly), []);
  assert.equal(widgetNumberBreaches([{ file: "lessons/l.yaml", part: "lesson", value: { states: [{ folds: 1.5 }] } }], describedOnly).length, 1);
});

test("a task's open view that the canonical text cannot write has no digest, and the vector says so", async () => {
  const { compileSchemas, readSchema } = await import("../schemas.mjs");
  const { checkOpenView } = await import("../cases.mjs");
  const root = path.join(import.meta.dirname, "..", "..", "..");
  const schemas = fs.readdirSync(path.join(root, "format", "schemas")).filter((name) => name.endsWith(".schema.json")).map((name) => readSchema(root, name));
  const { validators, schemaAt } = compileSchemas(schemas);
  const openView = { byName: new Map(schemas.map((schema) => [schema.name, schema])), schemaAt };
  const task = "id: t\nstatement:\n  - text: Fold.\ncanvas: {kind: handwriting_sheet}\nwidget: {kind: cells, scene_schema: 1, scene: {folds: 1.5}}\nitems:\n  - answer_slots:\n      - binding: widget\n        check: {kind: state, predicate: \"True\"}\nsolution:\n  - text: Fold.\nskills: {primary: [s]}\nband: b\ndifficulty: 1\n";
  const view = "id: t\nstatement:\n  - text: Fold.\ncanvas: {kind: handwriting_sheet}\nwidget: {kind: cells, scene_schema: 1, scene: {folds: 1.5}}\nitems:\n  - answer_slots:\n      - binding: widget\n";
  const problems = checkOpenView(Buffer.from(task), Buffer.from(view), { term: "task", validate: validators.get("task"), version: "0.7", openView, digestBytes: Buffer.from("open_view_digest: x\n") });
  assert.deepEqual(problems.map(({ file, message }) => `${file}: ${message}`), ["part.yaml: its open view holds what the canonical text cannot write, a number that is no integer within ±(2^53 − 1): it has no digest"]);
});
