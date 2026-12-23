// The rules between the parts of a module that read no text: what one part names, another has.

import { byCodeUnits } from "../shared.mjs";
import { MANIFEST } from "./module.mjs";
import { isAnchor } from "./package.mjs";
import { answerSlotsOf } from "./verdicts.mjs";

// In the order of the format text.
export const REFERENCE_RULES = [
  "manifest.dependencies", "manifest.rung-templates",
  "task.known-skills", "task.own-anchors", "task.known-band", "task.known-pictures", "task.age-categories", "task.known-class", "task.assessability",
  "traps.known-skills", "task.known-traps", "task.known-techniques", "techniques.known-pictures",
  "lesson.known-skills", "lesson.known-tasks", "lesson.task-skills", "lesson.known-pictures", "lesson.known-class", "lesson.known-technique", "lesson.age-categories", "lesson.order",
  "classes.known-techniques", "classes.known-traps", "memo.known-pictures",
];

const TRAPS = "traps.yaml";
const TECHNIQUES = "techniques.yaml";
const CLASSES = "classes.yaml";
const MEMO = "memo.yaml";

// Which of these rules the files of a module break: [{ file, breaches }], breaches a Map from each
// rule to its first breach. Every part of view passed its schema; a part the module does not have is
// undefined. tasks are { file, id, task, instances }: task as written, whose IDs a template writes
// with no placeholder, and instances the tasks it makes — a task that is no template, itself —, whose
// picture paths hold their numbers. lessons are { file, lesson }, and media the Set of the module's
// files in media/, by their paths from it.
export function referenceBreaches({ manifest, skillGraph, traps, techniques, classes, memo, tasks, lessons, media }) {
  const found = new Map();
  const report = (rule, file, at, message) => {
    if (!found.has(file)) found.set(file, new Map());
    const breaches = found.get(file);
    if (!breaches.has(rule)) breaches.set(rule, `#${at}: ${message}`);
  };
  // The entry of a catalog that a part names at a place, and each of a list of them.
  const known = (rule, file, at, id, catalog, what) => {
    if (!Object.hasOwn(catalog ?? {}, id)) report(rule, file, at, `${id} is no ${what} of the module`);
  };
  const eachKnown = (rule, file, at, ids, catalog, what) => {
    for (const [k, id] of (ids ?? []).entries()) known(rule, file, `${at}/${k}`, id, catalog, what);
  };
  const pictures = (rule, file, at, parts) => {
    for (const [k, { picture }] of (parts ?? []).entries()) {
      if (picture !== undefined && !media.has(picture)) report(rule, file, `${at}/${k}/picture`, `${picture} is no file of the module in media/`);
    }
  };
  const skills = skillGraph?.skills ?? {};
  const taught = new Set(Object.values(skills).flatMap((skill) => skill.teaches ?? []));

  manifestReferences(manifest, skills, tasks, report);
  for (const [id, trap] of Object.entries(traps?.traps ?? {})) eachKnown("traps.known-skills", TRAPS, `/traps/${id}/skills`, trap.skills, skills, "skill");
  for (const [id, technique] of Object.entries(techniques?.techniques ?? {})) {
    if (technique.picture) pictures("techniques.known-pictures", TECHNIQUES, `/techniques/${id}`, [technique.picture]);
  }
  for (const [id, entry] of Object.entries(classes?.classes ?? {})) {
    eachKnown("classes.known-techniques", CLASSES, `/classes/${id}/techniques`, entry.techniques, techniques?.techniques, "technique");
    eachKnown("classes.known-traps", CLASSES, `/classes/${id}/traps`, entry.traps, traps?.traps, "trap");
  }
  pictures("memo.known-pictures", MEMO, "/parts", memo?.parts);

  const audience = manifest?.audience?.age_categories ?? [];
  const inAudience = (rule, file, categories) => {
    const other = (categories ?? []).find((category) => !audience.includes(category));
    if (other !== undefined) report(rule, file, "/age_categories", `${other} is no age category of the manifest's audience`);
  };
  for (const { file, task, instances } of tasks) {
    for (const [at, named] of skillsNamed(task)) {
      eachKnown("task.known-skills", file, `${at}/primary`, named.primary, skills, "skill");
      for (const [k, id] of (named.supporting ?? []).entries()) {
        if (!isAnchor(id)) known("task.known-skills", file, `${at}/supporting/${k}`, id, skills, "skill");
        else if (taught.has(id)) report("task.own-anchors", file, `${at}/supporting/${k}`, `a skill of the module teaches ${id}`);
      }
    }
    for (const id of primarySkillsOf(task)) {
      if (Object.hasOwn(skills, id) && skills[id].assessability !== "verdict") report("task.assessability", file, "/items", `an item's primary skill ${id} is of the assessability ${skills[id].assessability}`);
    }
    if (!(manifest?.bands ?? []).some((band) => band.id === task.band)) report("task.known-band", file, "/band", `${task.band} is no band of the manifest`);
    inAudience("task.age-categories", file, task.age_categories);
    if (task.class !== undefined) known("task.known-class", file, "/class", task.class, classes?.classes, "class");
    eachKnown("task.known-techniques", file, "/techniques", task.techniques, techniques?.techniques, "technique");
    eachKnown("task.known-traps", file, "/traps", task.traps, traps?.traps, "trap");
    for (const [i, item] of (task.items ?? []).entries()) {
      for (const { trap } of answerSlotsOf(item).flatMap((slot) => slot.check?.trap_values ?? [])) known("task.known-traps", file, `/items/${i}`, trap, traps?.traps, "trap");
    }
    for (const instance of instances) {
      pictures("task.known-pictures", file, "/statement", instance.statement);
      pictures("task.known-pictures", file, "/solution", instance.solution);
    }
  }

  const byId = new Map(tasks.map(({ id, task }) => [id, task]));
  for (const { file, lesson } of lessons) {
    eachKnown("lesson.known-skills", file, "/skills", lesson.skills, skills, "skill");
    if (lesson.class !== undefined) known("lesson.known-class", file, "/class", lesson.class, classes?.classes, "class");
    if (lesson.technique !== undefined) known("lesson.known-technique", file, "/technique", lesson.technique, techniques?.techniques, "technique");
    inAudience("lesson.age-categories", file, lesson.age_categories);
    let suited = lesson.age_categories ?? audience;
    for (const [i, segment] of (lesson.segments ?? []).entries()) {
      const at = `/segments/${i}`;
      pictures("lesson.known-pictures", file, `${at}/explanation`, segment.explanation);
      pictures("lesson.known-pictures", file, `${at}/worked_example/statement`, segment.worked_example?.statement);
      pictures("lesson.known-pictures", file, `${at}/worked_example/demo`, segment.worked_example?.demo);
      if (segment.task === undefined) continue;
      const task = byId.get(segment.task);
      if (!task) {
        report("lesson.known-tasks", file, `${at}/task`, `${segment.task} is no task of the module`);
        continue;
      }
      if (!primarySkillsOf(task).some((id) => (lesson.skills ?? []).includes(id))) report("lesson.task-skills", file, `${at}/task`, `no item of ${segment.task} has a skill of the lesson among its primary skills`);
      suited = suited.filter((category) => (task.age_categories ?? audience).includes(category));
    }
    if (!suited.length) report("lesson.age-categories", file, "", "no age category suits the lesson and each task of the module that it names");
    const drawing = lesson.for_adult?.drawing?.picture;
    if (drawing) pictures("lesson.known-pictures", file, "/for_adult/drawing", [drawing]);
  }
  for (const file of lessonsInCycle(lessons, skills)) report("lesson.order", file, "/skills", "the lesson comes, through the lessons that it comes after, after itself");
  return [...found].map(([file, breaches]) => ({ file, breaches }));
}

// manifest.dependencies and manifest.rung-templates.
function manifestReferences(manifest, skills, tasks, report) {
  const needed = new Set(Object.values(skills).flatMap((skill) => (skill.prerequisites ?? []).filter(isAnchor)));
  const listed = manifest?.dependencies ?? [];
  const unneeded = listed.find((id) => !needed.has(id));
  if (unneeded !== undefined) report("manifest.dependencies", MANIFEST, "/dependencies", `no prerequisite of a skill of the module names ${unneeded}`);
  const left = [...needed].sort(byCodeUnits).find((id) => !listed.includes(id));
  if (left !== undefined) report("manifest.dependencies", MANIFEST, "/dependencies", `${left}, a prerequisite of a skill of the module, is not listed`);
  if (tasks.length && manifest?.rung_templates === undefined) report("manifest.rung-templates", MANIFEST, "", "the module has a task, and the manifest no rung_templates");
}

// Each place where a task names skills, [its pointer, the skills]: the task, then each item with
// skills of its own.
function skillsNamed(task) {
  const items = (task.items ?? []).map((item, i) => [`/items/${i}/skills`, item.skills]);
  return [["/skills", task.skills], ...items].filter(([, named]) => named !== undefined);
}

// The primary skills of a task's items, each item's own or else its task's.
function primarySkillsOf(task) {
  return (task.items ?? []).flatMap((item) => (item.skills ?? task.skills)?.primary ?? []);
}

// The files of the lessons that come after themselves. A lesson comes after another when a skill of
// it needs, through the prerequisites among the module's skills, a skill of the other that is not one
// of its own. Where those prerequisites run in a cycle of their own, skill-graph.acyclic is broken
// and the graph gives no order, so none.
function lessonsInCycle(lessons, skills) {
  const needs = (id) => (Object.hasOwn(skills, id) ? (skills[id].prerequisites ?? []).filter((other) => Object.hasOwn(skills, other)) : []);
  if (Object.keys(skills).some((id) => reachedFrom([id], needs).has(id))) return [];
  const after = new Map(lessons.map(({ file, lesson }) => {
    const own = lesson.skills ?? [];
    const needed = reachedFrom(own, needs);
    const others = lessons.filter((other) => other.file !== file && (other.lesson.skills ?? []).some((id) => needed.has(id) && !own.includes(id)));
    return [file, others.map((other) => other.file)];
  }));
  return [...after.keys()].filter((file) => reachedFrom([file], (from) => after.get(from)).has(file));
}

// What the edges reach from the starts in one step or more.
function reachedFrom(starts, edgesOf) {
  const reached = new Set();
  const next = [...starts];
  while (next.length) {
    for (const to of edgesOf(next.pop())) {
      if (reached.has(to)) continue;
      reached.add(to);
      next.push(to);
    }
  }
  return reached;
}
