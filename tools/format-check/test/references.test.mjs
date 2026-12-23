// The rules between the parts of a module that read no text: each breach alone in a small module,
// and the rules that format-check holds against those the text of the format lists.

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { HELD_RULES, readText } from "../cases.mjs";
import { REFERENCE_RULES, referenceBreaches } from "../references.mjs";

const spec = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..", "..");

// A module whose parts name one another, and break nothing.
const module_ = () => ({
  manifest: { dependencies: ["core.addition"], bands: [{ id: "grade-3" }], audience: { age_categories: ["under_13", "13_to_17"] }, rung_templates: ["Which step?", "Read again."] },
  skillGraph: {
    skills: {
      tables: { teaches: ["core.multiplication-table"], prerequisites: ["core.addition"], assessability: "verdict" },
      division: { prerequisites: ["tables"], assessability: "verdict" },
      drawing: { assessability: "none" },
    },
  },
  traps: { traps: { "off-by-one": { skills: ["tables"] } } },
  techniques: { techniques: { table: { picture: { picture: "table.png" } } } },
  classes: { classes: { rows: { techniques: ["table"], traps: ["off-by-one"] } } },
  memo: { parts: [{ text: "Ask first." }, { picture: "memo.png" }] },
  media: new Set(["table.png", "memo.png", "row.png"]),
  tasks: [task("seven", { traps: ["off-by-one"], techniques: ["table"], class: "rows", age_categories: ["under_13"], statement: [{ text: "How many?" }, { picture: "row.png" }] })],
  lessons: [lesson("first", { class: "rows", technique: "table", segments: [{ explanation: [{ picture: "row.png" }] }, { task: "seven" }] })],
});

function task(id, fields = {}) {
  const value = { skills: { primary: ["tables"], supporting: ["drawing", "core.addition"] }, band: "grade-3", statement: [{ text: "How many?" }], solution: [{ text: "So many." }], items: [{ answer_slots: [{ binding: "anywhere", check: { kind: "number", key: "7", trap_values: [{ value: "6", trap: "off-by-one" }] } }] }], ...fields };
  return { file: `tasks/${id}.yaml`, id, task: value, instances: [value] };
}

const lesson = (id, fields = {}) => ({ file: `lessons/${id}.yaml`, lesson: { skills: ["tables"], segments: [{ explanation: [{ text: "Look." }] }], ...fields } });

// The breaches of the module after change, each `file rule`.
function broken(change = () => {}) {
  const view = module_();
  change(view);
  return referenceBreaches(view).flatMap(({ file, breaches }) => [...breaches.keys()].map((rule) => `${file} ${rule}`)).sort();
}

test("a module whose parts name what the others have breaks nothing, and neither does one of a manifest alone", () => {
  assert.deepEqual(broken(), []);
  assert.deepEqual(referenceBreaches({ manifest: {}, tasks: [], lessons: [], media: new Set() }), []);
});

test("the manifest lists the anchor skills that prerequisites name, each and no other, and rung templates beside a task", () => {
  assert.deepEqual(broken((m) => (m.manifest.dependencies = [])), ["manifest.yaml manifest.dependencies"]);
  assert.deepEqual(broken((m) => m.manifest.dependencies.push("core.division")), ["manifest.yaml manifest.dependencies"]);
  assert.deepEqual(broken((m) => delete m.manifest.rung_templates), ["manifest.yaml manifest.rung-templates"]);
  assert.deepEqual(broken((m) => {
    delete m.manifest.rung_templates;
    m.tasks = [];
    m.lessons = [];
  }), []);
});

test("the catalogs and the memo name skills, techniques, traps and pictures of the module", () => {
  assert.deepEqual(broken((m) => (m.traps.traps["off-by-one"].skills = ["fractions"])), ["traps.yaml traps.known-skills"]);
  assert.deepEqual(broken((m) => (m.classes.classes.rows.techniques = ["bar"])), ["classes.yaml classes.known-techniques"]);
  assert.deepEqual(broken((m) => (m.classes.classes.rows.traps = ["constructor"])), ["classes.yaml classes.known-traps"]);
  assert.deepEqual(broken((m) => m.media.delete("table.png")), ["techniques.yaml techniques.known-pictures"]);
  assert.deepEqual(broken((m) => m.media.delete("memo.png")), ["memo.yaml memo.known-pictures"]);
});

test("a task names skills, a band, a class, techniques, traps, age categories and pictures of the module", () => {
  const breaks = (change) => broken((m) => change(m.tasks[0].task, m)).filter((breach) => breach.startsWith("tasks/")).map((breach) => breach.split(" ")[1]);
  assert.deepEqual(breaks((t) => (t.skills.supporting = ["fractions"])), ["task.known-skills"]);
  assert.deepEqual(breaks((t) => (t.items[0].skills = { primary: ["tables", "fractions"] })), ["task.known-skills"]);
  assert.deepEqual(breaks((t) => (t.skills.supporting = ["core.multiplication-table"])), ["task.own-anchors"]);
  assert.deepEqual(breaks((t) => (t.items[0].skills = { primary: ["drawing"] })), ["task.assessability"]);
  assert.deepEqual(breaks((t) => (t.band = "grade-4")), ["task.known-band"]);
  assert.deepEqual(breaks((t) => (t.class = "columns")), ["task.known-class"]);
  assert.deepEqual(breaks((t) => (t.techniques = ["bar"])), ["task.known-techniques"]);
  assert.deepEqual(breaks((t) => (t.traps = ["guess"])), ["task.known-traps"]);
  assert.deepEqual(breaks((t) => (t.items[0].answer_slots[0].check.trap_values[0].trap = "guess")), ["task.known-traps"]);
  assert.deepEqual(breaks((t) => (t.age_categories = ["adult"])), ["task.age-categories"]);
  assert.deepEqual(breaks((t) => t.solution.push({ picture: "column.png" })), ["task.known-pictures"]);
});

test("the pictures of a template are those of its instances, each with its numbers", () => {
  const template = (m, numbers) => {
    m.tasks[0].task.statement = [{ picture: "rows-{n}.png" }];
    m.tasks[0].instances = numbers.map((n) => ({ statement: [{ picture: `rows-${n}.png` }] }));
    m.media.add("rows-2.png");
  };
  assert.deepEqual(broken((m) => template(m, [2])), []);
  assert.deepEqual(broken((m) => template(m, [2, 3])), ["tasks/seven.yaml task.known-pictures"]);
});

test("a lesson names skills, tasks, a class, a technique and pictures of the module, and tasks that train its skills", () => {
  const breaks = (change) => broken((m) => change(m.lessons[0].lesson, m)).map((breach) => breach.split(" ")[1]);
  assert.deepEqual(breaks((l) => l.skills.push("fractions")), ["lesson.known-skills"]);
  assert.deepEqual(breaks((l) => (l.segments[1].task = "eight")), ["lesson.known-tasks"]);
  assert.deepEqual(breaks((l) => (l.skills = ["drawing"])), ["lesson.task-skills"]);
  assert.deepEqual(breaks((l) => (l.class = "columns")), ["lesson.known-class"]);
  assert.deepEqual(breaks((l) => (l.technique = "bar")), ["lesson.known-technique"]);
  for (const segment of [{ explanation: [{ picture: "none.png" }] }, { worked_example: { statement: [{ picture: "none.png" }] } }, { worked_example: { demo: [{ picture: "none.png" }] } }]) {
    assert.deepEqual(breaks((l) => l.segments.push(segment)), ["lesson.known-pictures"]);
  }
  assert.deepEqual(breaks((l) => (l.for_adult = { drawing: { picture: { picture: "none.png" } } })), ["lesson.known-pictures"]);
});

test("an age category of the audience suits a lesson and each task that it names", () => {
  assert.deepEqual(broken((m) => (m.lessons[0].lesson.age_categories = ["under_13", "adult"])), ["lessons/first.yaml lesson.age-categories"]);
  assert.deepEqual(broken((m) => (m.lessons[0].lesson.age_categories = ["13_to_17"])), ["lessons/first.yaml lesson.age-categories"]);
  assert.deepEqual(broken((m) => {
    m.tasks.push(task("eight", { age_categories: ["13_to_17"] }));
    m.lessons[0].lesson.segments.push({ task: "eight" });
  }), ["lessons/first.yaml lesson.age-categories"]);
});

test("no lesson comes after itself through the lessons it comes after, and a graph with a cycle orders none", () => {
  const withLessons = (...skills) => (m) => {
    m.skillGraph.skills.sharing = { prerequisites: ["division"], assessability: "verdict" };
    m.lessons = skills.map((own, at) => lesson(`lesson-${at}`, { skills: own }));
  };
  assert.deepEqual(broken(withLessons(["tables"], ["division"], ["sharing"])), []);
  // Each needs a skill of the other: sharing needs division, and division needs tables. The third,
  // which only comes after them, is in no cycle.
  assert.deepEqual(broken(withLessons(["tables", "sharing"], ["division"])), ["lessons/lesson-0.yaml lesson.order", "lessons/lesson-1.yaml lesson.order"]);
  assert.deepEqual(broken(withLessons(["tables", "sharing"], ["tables", "division"])), []);
  assert.deepEqual(broken((m) => {
    withLessons(["tables", "sharing"], ["division"])(m);
    m.skillGraph.skills.tables.prerequisites.push("sharing");
  }), []);
});

// A rule that the text gains must be held, or be named here on purpose, with why.
test("format-check holds every rule that the text lists, but those that it names here", () => {
  const listed = readText(fs.readFileSync(path.join(spec, "format", "README.md"), "utf8")).rules.map(({ id }) => id);
  // Starlark runs in module-kit alone, and reading a predicate's names is reading Starlark.
  const starlark = ["task.predicate-expression", "task.state-predicate", "task.template-solver"];
  // Rules within one part.
  const within = ["lesson.areas", "manifest.bands", "manifest.translations", "skill-graph.acyclic", "skill-graph.known-skills", "skill-graph.own-anchors", "skill-graph.retired-ids", "task.skill-roles", "task.zones"];
  assert.deepEqual(listed.filter((id) => !HELD_RULES.includes(id)).sort(), [...starlark, ...within].sort());
  assert.deepEqual(REFERENCE_RULES.filter((id) => !listed.includes(id)), []);
});
