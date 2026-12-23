// The examples and test vectors of the module format, and the rules and the module layout its text
// lists.

import fs from "node:fs";
import path from "node:path";
import { markdownTree } from "../docs-check/markdown.mjs";
import { byCodeUnits } from "../shared.mjs";
import { BUNDLE_INDEX_RULES, COURSE_INDEX_RULES, INDEX_PART, INDEX_RULES, indexFormProblems, indexOf } from "./index.mjs";
import { COURSE_PART, COURSE_RULES, courseBreaches } from "./course.mjs";
import { REFERENCE_RULES, referenceBreaches } from "./references.mjs";
import { READING_LIST_FILE_RULES, READING_LIST_PART, READING_LIST_RULES, readingListBreaches } from "./readinglist.mjs";
import { MANIFEST_PART, MEDIA, MODULE_RULES, VERSION_FIELD, VERSION_RULE, exampleBreaches, fixedSetBreaches, idOf, kindsOf, widgetBreaches, widgetNumberBreaches, listFolder, listModule, mediaBreaches, placeFiles, textBreaches, versionProblem } from "./module.mjs";
import { canonicalBytes, canonicalTextOrNull, digestOf } from "./canonical.mjs";
import { differenceOf, openViewOf } from "./openview.mjs";
import { canonicalViewOf, memberOf, packageOf, tiersOf } from "./package.mjs";
import { fragmentOf, isKebabCase } from "./schemas.mjs";
import { fitsBox, hasPage, pageOf } from "./page.mjs";
import { leaksBefore, leaksIn, lessonLeaks, needlesOf } from "./leaks.mjs";
import { MAX_SIGNED, MAX_UNSIGNED, MIN_SIGNED, below, between, fraction, permutation, stateOf, streamOf } from "./random.mjs";
import { holdsPlaceholder, instanceMaker, instanceShown, numbersShown, pickOf, resultsOf, solverInputsOf, templateOf, withoutResults } from "./templates.mjs";
import { answerSlotsOf, itemVerdict, slotBreaches, slotVerdict, trapOf } from "./verdicts.mjs";
import { PACKAGE_FILES, VERSION_PART, VERSION_RULES, compareVersions, formatVersionCompare, isPackageFolder, packageFromFiles, placesOf, semverOf, shownAt } from "./versions.mjs";
import { YAML_RULES, readModuleFile } from "./yaml.mjs";
import { proofMaps } from "./scenekeys.mjs";
import { THRESHOLDS, readMarks } from "./marks.mjs";
import { judgeMarks } from "./checks.mjs";
import { landTap, targetAt } from "./taps.mjs";
import { TEXTS_RULE, TRANSLATIONS, TRANSLATIONS_RULE, skeletonOf, translatedOf, translationProblems } from "./translations.mjs";

// What an invalid example never names: it names the keyword that failed inside them instead.
const NEVER_NAMED = new Set(["$ref", "allOf", "properties", "items", "if", "then", "else"]);
const HEADER = "# error: ";
const TASK_PART = "task";
// Checked on every task read and on every instance of a template: the rules an answer slot's check
// shows by itself, task.no-leaks and the template rules. Not task.template-solver: only module-kit
// runs a solver.
const TASK_RULES = ["task.choice-key", "task.choice-options", "task.option-keys", "task.fraction-key", "task.trap-values", "task.workbook-page", "task.no-leaks", "task.template-names", "task.template-expressions", "task.placeholders", "task.template-instances", "task.instances"];
const LESSON_PART = "lesson";
// Spans a lesson and its tasks, so its cases are laid out as modules.
export const LESSON_LEAKS = "lesson.no-leaks";
// Checked on a lesson's file alone.
const LESSON_RULES = ["lesson.example-fills", "lesson.workbook-page", "lesson.scene-names", "lesson.step-places", "lesson.fork-right", "lesson.trap-wrong"];
// The scene vectors of the tasks on a widget whose answer is the widget's state, a part of a file for
// each, and the rule that ties each to its task, which spans files, so its cases are laid out as modules.
export const SCENE_VECTORS_PART = "scene-vectors";
const SCENE_VECTORS_RULE = "task.scene-vectors";
// The rules whose cases hold a task and its scene vectors, and so are laid out as modules.
export const SCENE_VECTORS_RULES = [SCENE_VECTORS_RULE, "task.state-predicate"];
// A case of one of these breaks it, and a case of any other rule breaks none of them.
const IMPLEMENTED_RULES = [...TASK_RULES, ...LESSON_RULES, LESSON_LEAKS, SCENE_VECTORS_RULE, ...READING_LIST_RULES, ...REFERENCE_RULES];

// Every rule that format-check holds a module, a course or a build to.
export const HELD_RULES = [...YAML_RULES, ...MODULE_RULES, VERSION_RULE, ...IMPLEMENTED_RULES, ...COURSE_RULES, ...INDEX_RULES, ...COURSE_INDEX_RULES, ...BUNDLE_INDEX_RULES, ...VERSION_RULES];

// The rules, from the rows of each table whose first column is headed ID, and the module layout, from
// the one table headed Path; other tables are neither, whatever their first cells look like.
// { rules: [{ id, line }], layoutRows: [{ path, part, line }] or null when no table is headed Path,
// problems: [{ line, message }] }.
export function readText(readme) {
  const rules = [];
  let layoutRows = null;
  const problems = [];
  const lines = new Map();
  const visit = (node) => {
    if (node.type !== "table") {
      for (const child of node.children ?? []) visit(child);
      return;
    }
    const [header, ...rows] = node.children;
    const heading = cellText(header.children[0]);
    if (heading === "Path") {
      if (layoutRows) problems.push({ line: node.position.start.line, message: "a second layout of a module: the text has one table headed Path" });
      else layoutRows = rows.map((row) => ({ path: cellText(row.children[0]), part: cellText(row.children[1]), line: row.position.start.line }));
      return;
    }
    if (heading !== "ID") return;
    for (const row of rows) {
      const id = cellText(row.children[0]);
      const line = row.position.start.line;
      if (!isRuleId(id)) problems.push({ line, message: `${JSON.stringify(id)}: a rule's ID is <part>.<name>, each in kebab-case` });
      else if (lines.has(id)) problems.push({ line, message: `the rule ${id} again, after line ${lines.get(id)}` });
      else {
        lines.set(id, line);
        rules.push({ id, line });
      }
    }
  };
  visit(markdownTree(readme));
  if (!layoutRows) problems.push({ line: 0, message: "the text has no layout of a module: a table whose first column is headed Path" });
  return { rules, layoutRows, problems };
}

function cellText(node) {
  if (!node) return "";
  if (node.type === "text" || node.type === "inlineCode") return node.value;
  return (node.children ?? []).map(cellText).join("").trim();
}

// <part>.<name>, each in kebab-case: skill-graph.acyclic, yaml.no-tags.
export function isRuleId(text) {
  const parts = text.split(".");
  return parts.length === 2 && parts.every(isKebabCase);
}

export function partOf(rule) {
  return rule.split(".")[0];
}

// The rules format-check checks against those the text lists, both ways: the YAML rules, the
// whole-module rules, the index rules when hasIndex — those of its courses too when hasCourses, and
// of its bundles when hasBundles —,
// the rules of a course when hasCourses and the version rules when hasVersions; and
// manifest.format-version, whose cases it tells apart by the version they name. Problems at the
// rules' lines in README.md, or at line 0.
export function compareOwnRules(rules, hasIndex = false, hasVersions = false, hasCourses = false, hasBundles = false) {
  const problems = [];
  for (const [part, own, file] of [
    ["yaml", YAML_RULES, "yaml.mjs"],
    ["module", MODULE_RULES, "module.mjs"],
    [INDEX_PART, [...INDEX_RULES, ...(hasCourses ? COURSE_INDEX_RULES : []), ...(hasBundles ? BUNDLE_INDEX_RULES : [])], "index.mjs"],
    [COURSE_PART, COURSE_RULES, "course.mjs"],
    [VERSION_PART, VERSION_RULES, "versions.mjs"],
  ]) {
    const listed = new Set(rules.filter((rule) => partOf(rule.id) === part).map((rule) => rule.id));
    // A trial format may have no module index, no course or no versions of a module, and so none of
    // their rules.
    if ((part === INDEX_PART && !hasIndex) || (part === COURSE_PART && !hasCourses) || (part === VERSION_PART && !hasVersions)) continue;
    for (const id of listed) {
      if (!own.includes(id)) problems.push({ line: rules.find((rule) => rule.id === id).line, message: `format-check does not check ${id}: tools/format-check/${file} has to` });
    }
    for (const id of own) if (!listed.has(id)) problems.push({ line: 0, message: `format-check checks ${id}, and the text does not list it` });
  }
  if (!rules.some((rule) => rule.id === VERSION_RULE)) problems.push({ line: 0, message: `format-check checks the cases of ${VERSION_RULE}, and the text does not list it` });
  return problems;
}

// An example in a file: a valid one passes its schema, an invalid one gives the error its first line
// names, and both follow the YAML rules; a manifest example names format/VERSION's version, and a
// valid module index example names it at its root and lists each entry's teaches and bundles in
// code-unit order.
// validate is its term's validator, or undefined; version is format/VERSION's, or null. Returns
// problems, each { line, message }.
export function checkExample(bytes, { kind, term, validate, version }) {
  const { value, violations, notYaml } = readModuleFile(bytes);
  const problems = yamlProblems(violations, notYaml);
  const text = new TextDecoder().decode(bytes);
  const header = expectedError(text);
  if (kind === "valid" && header) problems.push({ line: 1, message: "a valid example names no error" });
  if (kind === "invalid" && !header) problems.push({ line: 1, message: `an invalid example's first line is ${HEADER}<keyword> at <location>` });
  if (kind === "invalid" && header?.problem) problems.push({ line: 1, message: header.problem });
  if (problems.length) return problems;
  // An invalid example breaks one thing: the version too, unless the version is what it shows.
  if ((term === MANIFEST_PART || term === COURSE_PART) && !(kind === "invalid" && header.pointer === `/${VERSION_FIELD}`)) {
    const problem = versionProblem(value, version, null);
    if (problem) problems.push({ line: 0, message: problem });
  }
  if (!validate) return problems;

  const valid = validate(value);
  const errors = valid ? [] : validate.errors;
  if (kind === "valid") {
    for (const error of errors) problems.push({ line: 0, message: `does not pass its schema: ${describe(error)}` });
    if (valid && term === TASK_PART) problems.push(...taskRuleProblems(taskRuleBreaches(value, {}, validate), null));
    if (valid && term === LESSON_PART) problems.push(...taskRuleProblems(lessonRuleBreaches(value), null, LESSON_RULES));
    if (valid && term === COURSE_PART) problems.push(...taskRuleProblems(courseBreaches(value), null, COURSE_RULES));
    if (valid && term === READING_LIST_PART) problems.push(...taskRuleProblems(readingListBreaches(value), null, READING_LIST_FILE_RULES));
    if (valid && term === INDEX_PART) for (const message of indexFormProblems(value, version)) problems.push({ line: 0, message });
    return problems;
  }
  if (valid) problems.push({ line: 1, message: `passes its schema, and names ${header.keyword} at ${header.location}` });
  else if (!errors.some((error) => error.keyword === header.keyword && error.instancePath === header.pointer)) {
    problems.push({ line: 1, message: `gives no ${header.keyword} at ${header.location}; it gives ${errors.map(describe).join("; ")}` });
  }
  return problems;
}

// A case of a rule's test vectors, in a file. A case of a YAML rule breaks that rule and no other; a
// case of a part's rule follows the YAML rules and passes the part's schema, so that only the rule
// refuses it. validate is the part's validator, or undefined; version is format/VERSION's, or null.
export function checkVector(bytes, { rule, validate, version }) {
  const read = readModuleFile(bytes);
  if (partOf(rule) !== "yaml") {
    const problems = partFileProblems(read, partOf(rule), { rule, validate, version });
    if (!problems.length && validate && partOf(rule) === TASK_PART) problems.push(...taskRuleProblems(taskRuleBreaches(read.value, {}, validate), rule));
    if (!problems.length && validate && partOf(rule) === LESSON_PART && rule !== LESSON_LEAKS) problems.push(...taskRuleProblems(lessonRuleBreaches(read.value), rule, LESSON_RULES));
    if (!problems.length && validate && partOf(rule) === COURSE_PART) problems.push(...taskRuleProblems(courseBreaches(read.value), rule, COURSE_RULES));
    if (!problems.length && validate && partOf(rule) === READING_LIST_PART) problems.push(...taskRuleProblems(readingListBreaches(read.value), rule, READING_LIST_FILE_RULES));
    return problems;
  }
  const problems = read.notYaml.map(({ line, message }) => ({ line, message: `not YAML: ${message}` }));
  for (const { rule: broken, line, message } of read.violations) {
    if (broken !== rule) problems.push({ line, message: `breaks ${broken} too: ${message}` });
  }
  if (!read.notYaml.length && !read.violations.some((violation) => violation.rule === rule)) problems.push({ line: 0, message: `breaks no ${rule}` });
  return problems;
}

// A case laid out as a module: a whole-module example, or a vector of a rule that spans files. Each
// file of the case with a part follows the YAML rules and passes that part's schema; a manifest names
// the format's version; and the rules of a whole module hold, except in a vector of one of them,
// which breaks that rule and no other. A vector of a part's rule holds a file of that part. rule is
// the vector's rule, or null for an example; validatorOf(part) gives a part's validator, or
// undefined; forms holds isLocalId and isMediaPath, the forms of common's local_id and media_path. An
// example also builds its canonical view, which passes validateView when it is given. Returns
// problems, each { file, line, message }, where file is a path in the case, or "" for the case itself.
export function checkModuleCase(folder, { rule, layout, validatorOf, version, forms, validateView }) {
  const { problems, members, partsOk } = readModuleCase(folder, { rule, layout, validatorOf, version, forms });
  if (rule !== null || !validateView || problems.length || !partsOk) return problems;
  const { view, problem } = canonicalViewOf(members);
  if (problem) problems.push({ file: "", line: 0, message: `its canonical view cannot be built: ${problem}` });
  else if (!validateView(view)) for (const error of validateView.errors) problems.push({ file: "", line: 0, message: `its canonical view does not pass the schema of a canonical view: ${describe(error)}` });
  return problems;
}

// The same, and what a case holds: { problems, files, members, partsOk }. files are the files of the
// case that stand at a path of the layout, and members the value of each file of a part that passed
// its schema, under the canonical view's member for the part, by local ID for a part with <id>;
// partsOk is false when a file of a part did not pass, so that members lacks it.
function readModuleCase(folder, { rule, layout, validatorOf, version, forms }) {
  const listing = listModule(folder);
  const { rows, breaches } = placeFiles(listing, layout, forms);
  const problems = [];
  const parts = new Set();
  const members = {};
  // A task is known by the name of its file, as module.file-ids has it.
  const values = { tasks: [], lessons: [], sceneVectors: [], parts: [], partsOk: true };
  // Whole-module rules that could not be checked on this case: a vector of one is then not told
  // that it breaks no such rule.
  const unchecked = new Set(forms.isMediaPath ? [] : ["module.media"]);
  for (const [file, row] of rows) {
    if (!row?.part) continue;
    parts.add(row.part);
    const read = readModuleFile(fs.readFileSync(path.join(folder, file)));
    const validate = validatorOf(row.part);
    const fileProblems = partFileProblems(read, row.part, { rule, validate, version });
    for (const problem of fileProblems) problems.push({ file, ...problem });
    if (!validate || fileProblems.length) values.partsOk = false;
    else {
      values.parts.push({ file, part: row.part, value: read.value });
      if (row.id === null) members[memberOf(row)] = read.value;
      else (members[memberOf(row)] ??= {})[idOf(file, row)] = read.value;
      if (row.part === TASK_PART) values.tasks.push({ file, id: idOf(file, row), task: read.value });
      else if (row.part === LESSON_PART) values.lessons.push({ file, lesson: read.value });
      else if (row.part === SCENE_VECTORS_PART) values.sceneVectors.push({ file, id: idOf(file, row) });
      else values[row.part] = read.value;
    }
    // module.file-ids is read only from a file that passed its schema, so that a file the schema
    // refuses breaks that and nothing more.
    const id = read.value?.id;
    if (row.id === null) continue;
    if (!validate || fileProblems.length > 0) unchecked.add("module.file-ids");
    else if (typeof id === "string" && id !== idOf(file, row)) {
      breaches.push({ rule: "module.file-ids", file, message: `holds the id ${JSON.stringify(id)}: the file of an entry is named by its id, ${idOf(file, row)}` });
    }
  }
  const files = [...rows].filter(([, row]) => row).map(([file]) => file);
  values.media = new Set(files.filter((file) => file.startsWith(`${MEDIA}/`)).map((file) => file.slice(MEDIA.length + 1)));
  breaches.push(...mediaBreaches(folder, files, forms), ...textBreaches(folder, listing.files));
  // A fixed set is told by its manifest and its tasks, each read from a file that passed its schema.
  // So are its examples.
  if (values.partsOk) breaches.push(...fixedSetBreaches(values.manifest, values.tasks), ...exampleBreaches(values.manifest, values.tasks));
  else for (const rule of ["module.fixed-set", "module.examples"]) unchecked.add(rule);
  // The widget kinds' files and the numbers of their JSON are read from the lessons and the tasks
  // that passed their schemas, by the widget protocol's schemas and the format's.
  if (values.partsOk && forms.validateBundleFile && forms.validateHandles) breaches.push(...widgetBreaches(folder, files, kindsOf(values.lessons, values.tasks), forms));
  else unchecked.add("module.widgets");
  if (values.partsOk && forms.describedOnly) breaches.push(...widgetNumberBreaches(values.parts, forms.describedOnly));
  else unchecked.add("module.widget-numbers");
  // The translations are read against the parts that passed their schemas, each in its language.
  const translated = values.partsOk && forms.schemaContext ? readTranslations(folder, rows, values, { validatorOf, ctx: forms.schemaContext }) : null;
  if (translated) {
    breaches.push(...translated.breaches);
    problems.push(...translated.problems);
    if (Object.keys(translated.members).length) members.translations = translated.members;
  } else for (const rule of [TRANSLATIONS_RULE, TEXTS_RULE]) unchecked.add(rule);
  problems.push(...wholeModuleProblems(breaches, rule, unchecked));
  if (values.partsOk) problems.push(...moduleRuleProblems([values, ...(translated?.languages ?? [])], rule, { validateTask: values.tasks.length ? validatorOf(TASK_PART) : undefined, isListed: forms.isListed }));
  const part = rule === null ? null : partOf(rule);
  if (part !== null && part !== "yaml" && part !== "module" && !parts.has(part)) {
    problems.push({ file: "", line: 0, message: `holds no file of the part ${part}, whose rule ${rule} it is a case of` });
  }
  return { problems, files, members, partsOk: values.partsOk };
}

// A vector of packages: module/ holds a module that breaks no rule format-check checks, as a
// whole-module example does; package.yaml follows the YAML rules and passes the schema of package
// vectors, by validate; and the package built of module/ is package.yaml's — its server part, the
// listing of its device part, its inventory and its digest, whatever the order of keys. The solvers'
// results are the vector's own, in its server part's instances: spec runs no Starlark, so it takes
// them as given. Returns problems, each { file, line, message }, where file is package.yaml, or
// module/ and a path in it.
export function checkPackageVector(folder, { layout, validatorOf, version, forms, validate }) {
  const moduleFolder = path.join(folder, PACKAGE_MODULE);
  const read = readModuleCase(moduleFolder, { rule: null, layout, validatorOf, version, forms });
  const problems = read.problems.map((problem) => ({ ...problem, file: problem.file ? `${PACKAGE_MODULE}/${problem.file}` : PACKAGE_MODULE }));
  const { problems: own, value } = vectorStart(fs.readFileSync(path.join(folder, PACKAGE_FILE)), validate, "package vectors");
  problems.push(...own.map((problem) => ({ file: PACKAGE_FILE, ...problem })));
  if (problems.length || !value || !read.partsOk) return problems;
  const built = packageOf(moduleFolder, read.files, read.members, resultsGiven(read.members, value.server_part));
  if (built.problem) return [{ file: built.inResults ? PACKAGE_FILE : PACKAGE_MODULE, line: 0, message: built.problem }];
  problems.push(...solvedProblems(read.members, built.server.instances));
  for (const [field, mine, what] of [
    ["server_part", built.server, "the canonical view"],
    ["device_part", built.device, "the listing of the device part"],
    ["inventory", built.inventory, "the inventory"],
  ]) {
    const at = differenceOf(mine, value[field]);
    if (at) problems.push({ file: PACKAGE_FILE, line: 0, message: `${field} is not ${what} of the module: they differ at ${fragmentOf([field, ...at])}` });
  }
  if (built.digest !== value.digest) problems.push({ file: PACKAGE_FILE, line: 0, message: `the digest of the package is ${built.digest}, not ${value.digest}` });
  return problems;
}

// The layout of a vector of packages.
export const PACKAGE_MODULE = "module";
export const PACKAGE_FILE = "package.yaml";

// A vector of the module index: each folder of modules/ holds a module, laid out as one, that breaks
// no rule format-check checks, as a whole-module example does, and whose templates have no solver,
// since spec runs none; index.yaml follows the YAML rules and passes the schema of index vectors, by
// validate, and each index in it names the format version in VERSION — the previous one, it or an
// earlier one — and lists teaches and bundles in order; and the release's packages build the index index.yaml
// gives, whatever the order of keys, or the build is refused by its refusal and by no other rule.
// { problems, refusal }: problems, each { file, line, message }, where file is index.yaml, modules/
// or a path in it; and the rule that the case says refuses the build, if it says one.
export function checkIndexVector(folder, { layout, validatorOf, version, forms, validate }) {
  const problems = [];
  const packages = [];
  // Whether every module of the release was read and built: a vector is compared only then, as a
  // module left out could leave the index the same.
  let built = true;
  const modulesFolder = path.join(folder, INDEX_MODULES);
  for (const entry of listFolder(modulesFolder)) {
    const at = `${INDEX_MODULES}/${entry.name}`;
    if (!entry.isDirectory() || !isKebabCase(entry.name)) {
      problems.push({ file: at, line: 0, message: `${INDEX_MODULES}/ holds a folder <name>/ for each module of the release, its name in kebab-case, laid out as a module, and nothing else` });
      continue;
    }
    const pkg = builtModule(folder, at, { layout, validatorOf, version, forms }, problems, "the index");
    if (pkg) packages.push(pkg);
    else built = false;
  }
  const { problems: own, value } = vectorStart(fs.readFileSync(path.join(folder, INDEX_FILE)), validate, "index vectors");
  problems.push(...own.map((problem) => ({ file: INDEX_FILE, ...problem })));
  if (!value) return { problems };
  for (const field of ["previous", "index"]) {
    if (value[field] === undefined) continue;
    for (const message of indexFormProblems(value[field], version, field === "previous")) problems.push({ file: INDEX_FILE, line: 0, message: `${field}: ${message}` });
  }
  // A course file of the release names the format version in VERSION and breaks no rule of a course.
  for (const [at, course] of (value.courses ?? []).entries()) {
    const shown = (message) => ({ file: INDEX_FILE, line: 0, message: `courses/${at}: ${message}` });
    const problem = versionProblem(course, version, null);
    if (problem) problems.push(shown(problem));
    for (const { message } of taskRuleProblems(courseBreaches(course), null, COURSE_RULES)) problems.push(shown(message));
  }
  if (problems.length || !built) return { problems, refusal: value.refusal };
  // The form check above holds the previous index to what the build reads: valid against the index
  // schema and of no later format version. So no vector fails a release.
  if (value.withdrawn_bundles !== undefined) {
    if (!forms.validateWithdrawnBundles) return { problems, refusal: value.refusal };
    if (!forms.validateWithdrawnBundles(value.withdrawn_bundles)) {
      for (const error of forms.validateWithdrawnBundles.errors) problems.push({ file: INDEX_FILE, line: 0, message: `withdrawn_bundles does not pass withdrawn-bundles.schema.json of the widget protocol: ${describe(error)}` });
      return { problems, refusal: value.refusal };
    }
  }
  const { index, breaches, failure } = indexOf({ version, previous: value.previous, packages, courses: value.courses, release: value.release, withdrawals: value.withdrawals, withdrawnBundles: value.withdrawn_bundles });
  if (failure) return { problems: [{ file: INDEX_FILE, line: 0, message: `the release fails, as no vector does: ${failure}` }], refusal: value.refusal };
  problems.push(...refusalProblems(breaches, value.refusal, INDEX_FILE, "the build"));
  const at = breaches.length || value.refusal !== undefined ? null : differenceOf(index, value.index);
  if (at) problems.push({ file: INDEX_FILE, line: 0, message: `index is not the index that the release builds: they differ at ${fragmentOf(["index", ...at])}` });
  return { problems, refusal: value.refusal };
}

// A module of a vector of the index or of versions, at in folder: read as a whole-module example is,
// and built into its package, which has no solver, since spec runs none. The package, or null, with
// what is wrong in problems. what names the vectors.
function builtModule(folder, at, options, problems, what) {
  const moduleFolder = path.join(folder, at);
  const read = readModuleCase(moduleFolder, { rule: null, ...options });
  problems.push(...read.problems.map((problem) => ({ ...problem, file: problem.file ? `${at}/${problem.file}` : at })));
  if (read.problems.length || !read.partsOk) return null;
  const solved = Object.keys(read.members.tasks ?? {}).filter((id) => resultsOf(read.members.tasks[id]).length);
  if (solved.length) {
    problems.push({ file: at, line: 0, message: `the template ${solved.join(", ")} has a solver: spec runs none, so a module of a vector of ${what} has no solver` });
    return null;
  }
  const pkg = packageOf(moduleFolder, read.files, read.members);
  if (!pkg.problem) return pkg;
  problems.push({ file: at, line: 0, message: pkg.problem });
  return null;
}

// What a vector that names a refusal, or none, gets wrong against the rules that the computation
// breaks, breaches: with no refusal, each breach; with one, its rule unbroken and every other rule
// broken too. subject is what the rules refuse. Problems at file.
function refusalProblems(breaches, refusal, file, subject) {
  const shown = (breach) => `${breach.rule}: ${breach.message}`;
  if (refusal === undefined) return breaches.map((breach) => ({ file, line: 0, message: `${subject} is refused, and the case names no refusal: ${shown(breach)}` }));
  const problems = [];
  if (!breaches.some((breach) => breach.rule === refusal)) problems.push({ file, line: 0, message: `${subject} breaks no ${refusal}` });
  for (const breach of breaches) if (breach.rule !== refusal) problems.push({ file, line: 0, message: `breaks ${breach.rule} too: ${breach.message}` });
  return problems;
}

// The layout of a vector of the module index.
export const INDEX_MODULES = "modules";
export const INDEX_FILE = "index.yaml";

// A vector of versions of a module: module/ holds the new version, laid out as a module; published/
// holds a folder X.Y.Z for each published version of the module, at least one, named by its version —
// laid out as a module when it names the format version in VERSION, or, when it names an earlier one,
// the files of its package that every version keeps, inventory.json and server.json, read only by
// their places. Every module of the case breaks no rule format-check checks and has no solver, since
// spec runs none; every version is of module/'s module. version.yaml follows the YAML rules and passes
// the schema of version vectors, by validate, and the comparison finds the part it gives, or refuses
// the new version by its refusal and by no other rule. { problems, refusal }: problems, each { file,
// line, message }, where file is version.yaml, module/, published/ or a path in them; and the rule
// that the case says refuses the new version, if it says one.
export function checkVersionVector(folder, { layout, validatorOf, version, forms, validate }) {
  const problems = [];
  const options = { layout, validatorOf, version, forms };
  const next = builtVersion(folder, VERSION_MODULE, options, problems);
  // Whether every version was read: a vector is compared only then.
  let read = next !== null;
  const published = [];
  const publishedFolder = path.join(folder, VERSION_PUBLISHED);
  const entries = listFolder(publishedFolder);
  if (!entries.length) problems.push({ file: VERSION_PUBLISHED, line: 0, message: `${VERSION_PUBLISHED}/ holds a folder for each published version of the module, at least one` });
  for (const entry of entries) {
    const at = `${VERSION_PUBLISHED}/${entry.name}`;
    if (!entry.isDirectory() || !semverOf(entry.name)) {
      problems.push({ file: at, line: 0, message: `${VERSION_PUBLISHED}/ holds a folder X.Y.Z for each published version of the module, named by its version, and nothing else` });
      read = false;
      continue;
    }
    const asFiles = isPackageFolder(listFolder(path.join(publishedFolder, entry.name)).map((file) => file.name));
    const built = asFiles ? readPackageFolder(path.join(publishedFolder, entry.name), at, version, problems) : builtVersion(folder, at, options, problems);
    if (!built) {
      read = false;
      continue;
    }
    if (built.places.version !== entry.name) problems.push({ file: at, line: 0, message: `holds the version ${built.places.version}: a folder of ${VERSION_PUBLISHED}/ is named by the version it holds` });
    if (next && built.places.id !== next.places.id) problems.push({ file: at, line: 0, message: `is a version of ${built.places.id}, and ${VERSION_MODULE}/ of ${next.places.id}: every version of a case is of one module` });
    published.push(built);
  }
  const { problems: own, value } = vectorStart(fs.readFileSync(path.join(folder, VERSION_FILE)), validate, "version vectors");
  problems.push(...own.map((problem) => ({ file: VERSION_FILE, ...problem })));
  if (!value) return { problems };
  if (problems.length || !read) return { problems, refusal: value.refusal };
  const { part, changes, breaches } = compareVersions({ published, next });
  problems.push(...refusalProblems(breaches, value.refusal, VERSION_FILE, "the new version"));
  if (!breaches.length && value.refusal === undefined && part !== value.version_part) {
    const found = part === "none" ? "nothing but the version changes" : shownAt(changes, part);
    problems.push({ file: VERSION_FILE, line: 0, message: `the comparison finds the part ${part}, not ${value.version_part}: ${found}` });
  }
  return { problems, refusal: value.refusal };
}

// The layout of a vector of versions.
export const VERSION_MODULE = "module";
export const VERSION_PUBLISHED = "published";
export const VERSION_FILE = "version.yaml";

// A version laid out as a module, at in folder: { digest, places, view, device }, or null, with what
// is wrong in problems.
function builtVersion(folder, at, options, problems) {
  const pkg = builtModule(folder, at, options, problems, "versions");
  return pkg && { digest: pkg.digest, places: placesOf(pkg.inventory, pkg.server).places, view: pkg.server, device: pkg.device };
}

// A published version of an earlier format version, a package as files at at in folder, read by its
// places alone: { digest, places }, or null, with what is wrong in problems.
function readPackageFolder(folder, at, version, problems) {
  const files = Object.fromEntries(PACKAGE_FILES.map((name) => [name, fs.readFileSync(path.join(folder, name))]));
  const { pkg, problems: own } = packageFromFiles(files);
  if (own) {
    problems.push(...own.map((problem) => ({ file: `${at}/${problem.file}`, line: 0, message: problem.message })));
    return null;
  }
  const { places, problem } = placesOf(pkg.inventory, pkg.view);
  if (problem) {
    problems.push({ file: at, line: 0, message: problem });
    return null;
  }
  if (version !== null && formatVersionCompare(places.formatVersion, version) >= 0) {
    problems.push({ file: at, line: 0, message: `is a package of the format version ${places.formatVersion}: a published version of ${version}, which format/VERSION has, is laid out as a module, and one of a later version is none` });
    return null;
  }
  return { digest: pkg.digest, places };
}

// The results of the solvers of a module's templates as a vector's canonical view gives them: for each
// template with a solver, an object of its results on each instance, in order, or nothing when the
// view has no instances of it.
function resultsGiven(members, view) {
  const results = {};
  for (const [id, task] of Object.entries(members.tasks ?? {})) {
    const names = resultsOf(task);
    const given = view.instances?.[id];
    if (!names.length || !Array.isArray(given)) continue;
    results[id] = given.map((numbers) => Object.fromEntries(names.filter((name) => Object.hasOwn(numbers, name)).map((name) => [name, numbers[name]])));
  }
  return results;
}

// The parts of a module beside its tasks whose texts task.no-leaks searches, in one place so that
// both callers pass the same.
const leakPartsOf = (manifest, traps, techniques, solvingSteps, classes, memo) => ({ manifest, traps, techniques, solvingSteps, classes, memo });

// The implemented task rules on every instance of each template with a solver, filled with the
// results a vector of packages gives: they make the instances module-kit checks, as an attempt's
// results do in a vector of templates.
function solvedProblems(members, instances = {}) {
  const problems = [];
  const parts = leakPartsOf(members.manifest, members.traps, members.techniques, members.solving_steps, members.classes, members.memo);
  for (const [id, task] of Object.entries(members.tasks ?? {})) {
    if (!resultsOf(task).length) continue;
    const make = instanceMaker(task);
    for (const numbers of instances[id]) {
      const solved = new Map(Object.entries(numbers));
      for (const [breach, detail] of sortedBreaches(plainBreaches(make(solved), parts))) {
        problems.push({ file: PACKAGE_FILE, line: 0, message: `the instance ${instanceShown(task, solved)} of ${id}, with the results of its solver that the vector gives, ${breachShown(breach, detail, false)}` });
      }
    }
  }
  return problems;
}

// A vector of tiers: it follows the YAML rules and passes the schema of tier vectors, by validate,
// and each skill's tier is the one the format gives for its skill graph.
export function checkTierVector(bytes, { validate }) {
  const { problems, value } = vectorStart(bytes, validate, "tier vectors");
  if (!value) return problems;
  const { tiers, problem } = tiersOf(value.skill_graph);
  if (problem) return [{ line: 0, message: problem }];
  const at = differenceOf(tiers, value.skill_tiers);
  if (at) problems.push({ line: 0, message: `the tiers are not those that the format computes: they differ at ${fragmentOf(["skill_tiers", ...at])}` });
  return problems;
}

// format/page.yaml: the YAML rules and its schema, by validate. { problems, value }.
export function checkPageFile(bytes, { validate }) {
  return vectorStart(bytes, validate, "the page");
}

// format/areas.yaml: the YAML rules, its schema, by validate, and the closed list it gives: each
// code of the enum areas with its title, and each subject of the enum subjects with its fallback
// area. A key names neither twice, by the YAML rules, nor anything else, by the schema. An enum that
// is null goes unchecked. { problems, value }: value, the list, once it passes its schema, so that a
// title missing or a subject without a fallback is reported once, not again by every package.
// format/anchor-titles.yaml: it follows the YAML rules and passes its schema, by validate, and gives
// a title to each anchor skill of the shared taxonomy, whose English title is the one the taxonomy
// gives it: anchors, each { id, title }, the branches of shared-taxonomy.schema.json.
export function checkAnchorTitlesFile(bytes, { validate, anchors }) {
  const { problems, value } = vectorStart(bytes, validate, "the titles of the anchor skills");
  if (!value) return { problems, value: null };
  for (const { id, title } of anchors) {
    if (!Object.hasOwn(value.anchors, id)) problems.push({ line: 0, message: `the anchor skill ${id} has no titles: the file gives every anchor skill of the shared taxonomy its title in each language of the interface` });
    else if (value.anchors[id].title.en !== title) problems.push({ line: 0, message: `the English title of ${id} is ${JSON.stringify(value.anchors[id].title.en)}, and the shared taxonomy gives it ${JSON.stringify(title)}` });
  }
  return { problems, value };
}

// A vector of translations, part.yaml, translation.yaml and translated.yaml, the files' bytes: each
// follows the YAML rules; the part passes the schema of term, by validate, and so does the part
// that the translation gives, translated.yaml; the translation holds the part's texts at their
// places and nothing else; and the part in its language is translated.yaml, whatever the order of
// keys. ctx is as openViewOf takes it. Problems, each { file, line, message }.
export function checkTranslationVector(partBytes, translationBytes, translatedBytes, { term, validate, ctx }) {
  const problems = [];
  const read = (file, bytes, schema) => {
    const value = readModuleFile(bytes);
    const own = yamlProblems(value.violations, value.notYaml);
    if (!own.length && schema && !schema(value.value)) for (const error of schema.errors) own.push({ line: 0, message: `does not pass the schema of ${term}: ${describe(error)}` });
    problems.push(...own.map((problem) => ({ file, ...problem })));
    return own.length ? undefined : value.value;
  };
  const part = read("part.yaml", partBytes, validate);
  const translation = read("translation.yaml", translationBytes, null);
  const expected = read("translated.yaml", translatedBytes, validate);
  if (part === undefined || translation === undefined || expected === undefined || !validate) return problems;
  const skeleton = skeletonOf(part, `${term}.schema.json`, ctx);
  if (skeleton === undefined) return [{ file: "part.yaml", line: 0, message: "holds no text, and so has no translation" }];
  const wrong = translationProblems(skeleton, translation);
  if (wrong.length) return wrong.map(({ at, message }) => ({ file: "translation.yaml", line: 0, message: `${at}: ${message}` }));
  const at = differenceOf(translatedOf(part, skeleton, translation, term), expected);
  if (at) problems.push({ file: "translated.yaml", line: 0, message: `is not the part that the translation gives: they differ at ${fragmentOf(at)}` });
  return problems;
}

export function checkAreasFile(bytes, { validate, areas, subjects }) {
  const { problems, value } = vectorStart(bytes, validate, "the areas");
  if (!value) return { problems, value: null };
  for (const area of areas ?? []) if (!Object.hasOwn(value.areas, area)) problems.push({ line: 0, message: `the area ${area} has no title: the file gives every area of common.schema.json one` });
  for (const subject of subjects ?? []) if (!Object.hasOwn(value.subjects, subject)) problems.push({ line: 0, message: `the subject ${subject} has no fallback area: the file names every subject of common.schema.json once` });
  return { problems, value };
}

// format/icons.yaml: the YAML rules, its schema, by validate, and the closed list it gives: each code
// of the enums glyphs and colours drawn, and each ink with its contrast. A key names none twice, by the YAML rules, nor anything else, by
// the schema. An enum that is null goes unchecked. { problems, value }.
export function checkIconsFile(bytes, { validate, glyphs, colours }) {
  const { problems, value } = vectorStart(bytes, validate, "the icons");
  if (!value) return { problems, value: null };
  for (const glyph of glyphs ?? []) if (!Object.hasOwn(value.glyphs, glyph)) problems.push({ line: 0, message: `the glyph ${glyph} is not drawn: the file draws every glyph of common.schema.json` });
  for (const colour of colours ?? []) if (!Object.hasOwn(value.colours, colour)) problems.push({ line: 0, message: `the icon colour ${colour} is not given: the file gives every colour of common.schema.json its gradient and ink` });
  for (const [colour, { ink }] of Object.entries(value.colours)) {
    const contrast = contrastWithWhite(ink);
    if (contrast < MIN_INK_CONTRAST) problems.push({ line: 0, message: `the ink of the icon colour ${colour}, ${ink}, has a contrast of ${contrast.toFixed(2)}:1 with white: at least ${MIN_INK_CONTRAST}:1` });
  }
  return { problems, value };
}

// The least contrast of a colour's ink with white: a glyph and a dashed edge drawn in it on a white
// tile read as text does.
const MIN_INK_CONTRAST = 4.5;

// The contrast of a colour #RRGGBB with white, by the relative luminance of WCAG 2.2.
export function contrastWithWhite(colour) {
  const channel = (at) => {
    const value = Number.parseInt(colour.slice(at, at + 2), 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  };
  const luminance = 0.2126 * channel(1) + 0.7152 * channel(3) + 0.0722 * channel(5);
  return 1.05 / (luminance + 0.05);
}

// A vector of the page: the YAML rules, the schema of such vectors, by validate, and the page laid out
// of its items, or the item at whose row it has no room.
export function checkPageVector(bytes, { validate }) {
  const { problems, value } = vectorStart(bytes, validate, "page vectors");
  if (!value) return problems;
  const { page, noRoomAt } = pageOf(value.items);
  if (value.no_room_at !== undefined || noRoomAt !== undefined) {
    if (value.no_room_at !== noRoomAt) problems.push({ line: 0, message: `the page has no room at item ${noRoomAt ?? "none"}, from 0, and the vector says ${value.no_room_at ?? "none"}` });
    return problems;
  }
  const at = differenceOf({ page: page.items, bottom: page.bottom }, { page: value.page, bottom: value.bottom });
  if (at) problems.push({ line: 0, message: `the page is not the one that the format lays out: they differ at ${fragmentOf(at)}` });
  return problems;
}

// The rules of a lesson that format-check implements on its file alone, a Map from each
// that it breaks to a detail: on a worked example on a workbook, every fill of its demo names a box
// of its lines, and fills each box once (lesson.example-fills); and its lines fit the page as a
// task's do (lesson.workbook-page); and in an interactive segment, the rules of its walkthrough
// (interactiveBreaches).
export function lessonRuleBreaches(lesson) {
  const breaches = new Map();
  for (const [at, segment] of (lesson.segments ?? []).entries()) {
    if (segment.interactive) interactiveBreaches(segment.interactive, `#/segments/${at}/interactive`, breaches);
    const example = segment.worked_example;
    if (example?.canvas?.kind !== "workbook" || !Array.isArray(example.lines)) continue;
    const set = (rule, detail) => breaches.has(rule) || breaches.set(rule, `#/segments/${at}: ${detail}`);
    const boxes = example.lines.map(({ line }) => line.filter((part) => part.binding !== undefined).length);
    const filled = boxes.map((count) => new Array(count).fill(0));
    for (const part of example.demo ?? []) {
      if (!part.fill) continue;
      const { line, box } = part.fill;
      if (line > boxes.length || box > boxes[line - 1]) set("lesson.example-fills", `a fill names box ${box} of line ${line}, which the example has not`);
      else filled[line - 1][box - 1]++;
    }
    for (const [n, counts] of filled.entries()) {
      const box = counts.findIndex((count) => count !== 1);
      if (box >= 0) set("lesson.example-fills", `box ${box + 1} of line ${n + 1} is filled ${counts[box]} times, and the demo fills each box once`);
    }
    if (!hasPage()) continue;
    const noRoomAt = noRoomOf(example.lines);
    if (noRoomAt !== undefined) set("lesson.workbook-page", `line ${noRoomAt + 1} of the example has no room on the page`);
    const wide = example.lines.flatMap(({ line }) => line).find((part) => part.binding !== undefined && !fitsBox(part.value));
    if (wide) set("lesson.workbook-page", `the value ${JSON.stringify(wide.value)} is wider than its box`);
  }
  return breaches;
}

// The rules of an interactive segment at where, each breach set once into breaches: every step's view
// names a scene of the segment, and a view names every scene (lesson.scene-names); a step's words
// each have their own ID, its expected marks name each place once, a word takes mark and no other
// mark and mark stands only on a word, and with others ignored the words for a wrong mark name only
// a place it expects, or, of a single choice, a part of tap_on; no word stands among the parts that take a tap, a part of them takes the
// tap's marks alone — ✓ and ✗ for tick —, in places and in wrong, and every other place is a word
// or a part whose mark stays from an earlier step of its stage, as no stroke on a part is read and a
// part takes a tap only where its step names it; no part that takes a tap holds a mark that stays,
// as that mark is fixed; a single choice expects a ring on a part that takes its tap, and has no
// words for one left unringed, by none or by no mark on an option; after a single choice of more
// than one option, which holds the ring is the learner's, and so is what a part of tap_on holds
// that a step of a tap, no single choice, ignoring others, does not name, so a later step of its
// stage names none of them, a word of its own aside, and ignores others; the marks the program lays stand only with
// a tap of cross_out or tick, each on a part no entry of places names, once; and a step that does not ignore others
// expects every mark an earlier step of its stage expects or lays, as those marks stay for the
// stage (lesson.step-places); a fork has a right option (lesson.fork-right); and a trap marks a
// mistake, neither a right option of a fork nor the state a step expects (lesson.trap-wrong). What
// only the kind knows — its parts, moves and states — is the gate's.
function interactiveBreaches(segment, where, breaches) {
  const set = (rule, detail) => breaches.has(rule) || breaches.set(rule, detail);
  const scenes = Object.keys(segment.scenes ?? {});
  const steps = segment.walkthrough?.steps ?? [];
  const viewed = new Set();
  // The marks the earlier steps of each stage expect or lay, by place, which stay for it.
  const stays = new Map();
  // The parts of each stage whose fixed marks the learner chose, which no step can say: the options
  // of an earlier single choice of more than one, one of which holds the ring, and the parts of
  // tap_on that an earlier step of a tap ignoring others does not name.
  const chosen = new Map();
  for (const [n, step] of steps.entries()) {
    const at = `${where}/walkthrough/steps/${n}`;
    const scene = step.view?.scene;
    if (!scenes.includes(scene)) set("lesson.scene-names", `${at}/view/scene: ${JSON.stringify(scene)} is no scene of the segment`);
    viewed.add(scene);
    const words = (step.statement ?? []).map((part) => part.word).filter((word) => word !== undefined);
    const twice = words.find((word, i) => words.indexOf(word) !== i);
    if (twice !== undefined) set("lesson.step-places", `${at}/statement: the word ${JSON.stringify(twice)} has its ID twice`);
    if (step.marks) {
      const expected = step.marks.places.map((entry) => entry.place);
      const again = expected.find((place, i) => expected.indexOf(place) !== i);
      if (again !== undefined) set("lesson.step-places", `${at}/marks/places: the place ${JSON.stringify(again)} stands twice, and a place has one mark expected`);
      const isWord = (place) => words.includes(place);
      const misread = step.marks.places.find((entry) => isWord(entry.place) !== (entry.mark === "mark"));
      if (misread) set("lesson.step-places", `${at}/marks/places: ${JSON.stringify(misread.place)} expects ${misread.mark}, but a word takes mark and no other mark, and mark stands only on a word`);
      const wrongly = (step.marks.wrong ?? []).find((entry) => entry.mark !== undefined && entry.mark !== "none" && isWord(entry.place) !== (entry.mark === "mark"));
      if (wrongly) set("lesson.step-places", `${at}/marks/wrong: ${JSON.stringify(wrongly.place)} with ${wrongly.mark}, but a word takes mark and no other mark, and mark stands only on a word`);
      const tap = step.marks.tap;
      // A tap of tick puts ✓ and turns it to ✗: a part takes either.
      const tapped = tap === "tick" ? ["tick", "cross"] : [tap];
      const earlier = stays.get(step.stage) ?? new Map();
      const among = chosen.get(step.stage) ?? new Set();
      const tapOn = step.marks.tap_on ?? [];
      const takes = (place) => !isWord(place) && tapOn.includes(place);
      const option = [...step.marks.places, ...(step.marks.wrong ?? []), ...(step.marks.lays ?? []), ...tapOn.map((place) => ({ place }))].find((entry) => !isWord(entry.place) && among.has(entry.place));
      if (option) set("lesson.step-places", `${at}/marks: ${JSON.stringify(option.place)} holds a mark that the learner chose on an earlier step of the stage ${step.stage}, an option of a single choice of more than one or a part of tap_on that a step ignoring others does not name, so no later step names it`);
      if (among.size > 0 && step.marks.others !== "ignored") set("lesson.step-places", `${at}/marks/others: an earlier step of the stage ${step.stage} leaves the marks on ${JSON.stringify([...among])} to the learner, which no later step can expect, so the step ignores others`);
      // A part outside tap_on is read only for a mark that stays from an earlier step of the stage:
      // in places with that mark, in wrong only where places names it.
      const stayed = (entry, inPlaces) => earlier.has(entry.place) && (inPlaces ? earlier.get(entry.place) === entry.mark : expected.includes(entry.place));
      const part = [...step.marks.places.map((entry) => [entry, true]), ...(step.marks.wrong ?? []).map((entry) => [entry, false])].find(([entry, inPlaces]) => !isWord(entry.place) && !takes(entry.place) && !stayed(entry, inPlaces))?.[0];
      if (part) set("lesson.step-places", `${at}/marks: ${JSON.stringify(part.place)} is a part outside tap_on whose mark stays from no earlier step of the stage, and a part takes a tap only where its step names it`);
      const tappedWord = tapOn.find(isWord);
      if (tappedWord !== undefined) set("lesson.step-places", `${at}/marks/tap_on: ${JSON.stringify(tappedWord)} is a word of the statement, and a word takes no tap`);
      const untappable = step.marks.places.find((entry) => takes(entry.place) && !tapped.includes(entry.mark));
      if (untappable) set("lesson.step-places", `${at}/marks/places: ${JSON.stringify(untappable.place)} expects ${untappable.mark}, but on a step of tap ${tap} a part of tap_on takes that mark alone`);
      const untapped = (step.marks.wrong ?? []).find((entry) => takes(entry.place) && entry.mark !== undefined && entry.mark !== "none" && !tapped.includes(entry.mark));
      if (untapped) set("lesson.step-places", `${at}/marks/wrong: ${JSON.stringify(untapped.place)} with ${untapped.mark}, but on a step of tap ${tap} a part of tap_on takes that mark alone`);
      const fixed = tapOn.find((place) => earlier.has(place));
      if (fixed !== undefined) set("lesson.step-places", `${at}/marks/tap_on: an earlier step of the stage ${step.stage} expects or lays ${earlier.get(fixed)} on ${JSON.stringify(fixed)}, which stays fixed and takes no tap`);
      const options = step.marks.pick === "one" ? step.marks.places.filter((entry) => takes(entry.place) && entry.mark === "loop").map((entry) => entry.place) : [];
      if (step.marks.pick === "one") {
        if (options.length === 0) set("lesson.step-places", `${at}/marks/places: a single choice expects loop on no part of tap_on, so no ring is right`);
        // An entry with no mark on an option matches only while it lacks its ring, as none does.
        const unringed = (step.marks.wrong ?? []).find((entry) => takes(entry.place) && (entry.mark === "none" || (entry.mark === undefined && options.includes(entry.place))));
        if (unringed) set("lesson.step-places", `${at}/marks/wrong: ${JSON.stringify(unringed.place)} with ${unringed.mark ?? "no mark"}, but an option left unringed is no mistake of a single choice`);
      }
      const laid = step.marks.lays ?? [];
      if (laid.length > 0 && tap !== "cross_out" && tap !== "tick") set("lesson.step-places", `${at}/marks/lays: the program lays marks only on a step of tap of cross_out or tick, as a ring it laid and a ring tapped would be one mark`);
      const misplaced = laid.map((entry) => entry.place).find((place, i, all) => isWord(place) || expected.includes(place) || all.indexOf(place) !== i);
      if (misplaced !== undefined) set("lesson.step-places", `${at}/marks/lays: ${JSON.stringify(misplaced)} is a word, a place the step expects a mark on, or laid twice`);
      if (step.marks.others === "ignored") {
        // A ring on another option of a single choice is wrong whatever others says, so its words may stand.
        const unread = (step.marks.wrong ?? []).find((entry) => !expected.includes(entry.place) && !(step.marks.pick === "one" && (step.marks.tap_on ?? []).includes(entry.place)));
        if (unread) set("lesson.step-places", `${at}/marks/wrong: ${JSON.stringify(unread.place)} is no place the step expects a mark on, and marks on other places are ignored`);
      }
      if (step.marks.others !== "ignored") {
        const own = new Map(step.marks.places.map((entry) => [entry.place, entry.mark]));
        const dropped = [...earlier].find(([key, mark]) => own.get(key) !== mark);
        if (dropped) set("lesson.step-places", `${at}/marks/places: an earlier step of the stage ${step.stage} expects or lays ${dropped[1]} on ${JSON.stringify(dropped[0])}, which stays for the stage, and the step neither expects it nor ignores others`);
      }
      const unknown = new Set(options.length > 1 ? options : []);
      // With others ignored, a tap with no single choice leaves on a part of tap_on that places does
      // not name whatever the learner put there, or the ring it lays; a single choice that is right
      // holds no ring but on an option.
      if (step.marks.others === "ignored" && step.marks.pick !== "one") for (const place of tapOn) if (!isWord(place) && !expected.includes(place)) unknown.add(place);
      for (const entry of [...step.marks.places, ...laid]) if (!unknown.has(entry.place)) earlier.set(entry.place, entry.mark);
      stays.set(step.stage, earlier);
      chosen.set(step.stage, new Set([...among, ...unknown]));
    }
    if (step.fork && !step.fork.options.some((option) => option.right === true)) set("lesson.fork-right", `${at}/fork: no option is right`);
    const rightTrap = (step.fork?.options ?? []).findIndex((option) => option.right === true && option.trap === true);
    if (rightTrap !== -1) set("lesson.trap-wrong", `${at}/fork/options/${rightTrap}: a right option is marked a trap, and a trap marks a mistake`);
    // As JSON, so -0 equals 0, as the app compares the states.
    const asJson = (value) => JSON.parse(JSON.stringify(value) ?? "null");
    const expectedTrap = (step.state?.wrong ?? []).findIndex((entry) => entry.trap === true && differenceOf(asJson(entry.state), asJson(step.state.state)) === null);
    if (expectedTrap !== -1) set("lesson.trap-wrong", `${at}/state/wrong/${expectedTrap}: the state the step expects is marked a trap, and a trap marks a mistake`);
  }
  const unseen = scenes.find((name) => !viewed.has(name));
  if (unseen !== undefined) set("lesson.scene-names", `${where}/scenes: ${JSON.stringify(unseen)} is the scene of no step's view`);
}

// The breach of task.workbook-page by a task on a workbook, a detail, or null: its lines do not fit
// the page format/page.yaml gives. None without the file.
function pageBreach(task) {
  if (task.canvas?.kind !== "workbook" || !hasPage() || !Array.isArray(task.items)) return null;
  const noRoomAt = noRoomOf(task.items);
  return noRoomAt === undefined ? null : `#/items/${noRoomAt}: no room on the page for its row`;
}

// The line, from 0, at whose row the page of lines has no room, or undefined: one place for a task's
// items and a worked example's lines, which the page lays out alike.
const noRoomOf = (lines) => pageOf(lines).noRoomAt;

// The digest of an open view, as a sample of the eval protocol names it.
export const openViewDigestOf = (view) => digestOf(canonicalBytes(view));

// What digest.yaml of a vector of a task's open view holds: its one member, open_view_digest.
export const DIGEST_FILE = "digest.yaml";
const DIGEST_KEY = "open_view_digest";

// A vector of the open view: part.yaml, a part of term, follows the YAML rules, names
// the format's version when it is a manifest, and passes the part's schema, by its validator
// validate; open-view.yaml follows the YAML rules; and the open view of the part, built by openView
// — byName and schemaAt —, is open-view.yaml, whatever the order of keys. Of a task, digestBytes is
// digest.yaml: it follows the YAML rules, holds open_view_digest alone, and that is the digest of
// the open view. Returns problems, each { file, line, message }, where file is part.yaml,
// open-view.yaml or digest.yaml.
export function checkOpenView(partBytes, viewBytes, { term, validate, version, openView, digestBytes }) {
  const part = readModuleFile(partBytes);
  const expected = readModuleFile(viewBytes);
  const digest = digestBytes && readModuleFile(digestBytes);
  const problems = [
    ...partFileProblems(part, term, { rule: null, validate, version }).map((problem) => ({ file: "part.yaml", ...problem })),
    ...yamlProblems(expected.violations, expected.notYaml).map((problem) => ({ file: "open-view.yaml", ...problem })),
    ...(digest ? yamlProblems(digest.violations, digest.notYaml).map((problem) => ({ file: DIGEST_FILE, ...problem })) : []),
  ];
  if (problems.length || !validate) return problems;
  // The part's schema compiled, and so did every schema it reaches: every reference resolves, and
  // every subschema has a validator.
  const view = openViewOf(part.value, `${term}.schema.json`, openView);
  const at = differenceOf(view, expected.value);
  if (at) problems.push({ file: "open-view.yaml", line: 0, message: `is not the open view of part.yaml: they differ at ${fragmentOf(at)}` });
  if (digest) {
    // The digest is of the open view the part gives, whether or not open-view.yaml is it.
    const given = digest.value;
    const keys = given && typeof given === "object" && !Array.isArray(given) ? Object.keys(given) : null;
    if (canonicalTextOrNull(view) === null) {
      problems.push({ file: "part.yaml", line: 0, message: "its open view holds what the canonical text cannot write, a number that is no integer within ±(2^53 − 1): it has no digest" });
      return problems;
    }
    const computed = openViewDigestOf(view);
    if (!keys || keys.length !== 1 || keys[0] !== DIGEST_KEY) problems.push({ file: DIGEST_FILE, line: 0, message: `holds ${DIGEST_KEY} alone, the digest of the open view: ${computed}` });
    else if (given[DIGEST_KEY] !== computed) problems.push({ file: DIGEST_FILE, line: 0, message: `${DIGEST_KEY} is ${JSON.stringify(given[DIGEST_KEY])}, and the digest of the open view is ${computed}` });
  }
  return problems;
}

// A vector of verdicts: it follows the YAML rules and passes the schema of verdict vectors, by
// validate; every answer slot of its item is checked by kind, the kind of its folder, and breaks none
// of the rules of a task that its check shows by itself; each reading names every answer slot; and
// each verdict is the format's — the item's made of its answer slots', and an answer slot's computed
// from its check and the value read.
// A predicate's value in notation gets no verdict here: only module-kit runs Starlark. A vector of
// state holds the scene of its task, which no other kind's does, and its values are states, any JSON,
// where every other kind reads a string or null; a state the predicate can read gets no verdict here
// either. Returns problems, each { line, message }.
export function checkVerdictVector(bytes, { kind, validate }) {
  const { problems, value } = vectorStart(bytes, validate, "verdict vectors");
  if (!value) return problems;
  const { item, readings, scene } = value;
  const slots = answerSlotsOf(item);
  if (kind === "state" && scene === undefined) problems.push({ line: 0, message: "a vector of state holds the task's scene, which the predicate reads" });
  if (kind !== "state" && scene !== undefined) problems.push({ line: 0, message: `a vector of ${kind} holds no scene: only a predicate of state reads one` });
  slots.forEach((slot, at) => {
    if (slot.check.kind !== kind) problems.push({ line: 0, message: `answer slot ${at + 1} is checked by ${slot.check.kind}: a vector of ${kind} checks every answer slot by ${kind}` });
    else for (const rule of slotBreaches(slot)) problems.push({ line: 0, message: `answer slot ${at + 1} breaks ${rule}: the item of a vector is one that a task may hold` });
  });
  if (problems.length) return problems;
  readings.forEach((reading, at) => {
    const which = `reading ${at + 1}`;
    if (reading.answer_slots.length !== slots.length) {
      problems.push({ line: 0, message: `${which} reads ${reading.answer_slots.length} answer slots, and the item has ${slots.length}` });
      return;
    }
    reading.answer_slots.forEach((given, slot) => {
      const value = JSON.stringify(given.value);
      if (kind !== "state" && given.value !== null && typeof given.value !== "string") {
        problems.push({ line: 0, message: `${which}, answer slot ${slot + 1}: ${value} is no value read: a value of ${kind} is a string or null` });
        return;
      }
      const computed = slotVerdict(slots[slot], given.value);
      if (computed === null) {
        const read = kind === "state" ? "a state that the predicate reads" : "in the notation of a predicate";
        if (given.verdict === "unreadable") problems.push({ line: 0, message: `${which}, answer slot ${slot + 1}: ${value} is ${read}, which gives correct, not_yet or unchecked` });
      } else if (computed.verdict !== given.verdict || computed.reason !== given.reason) {
        problems.push({ line: 0, message: `${which}, answer slot ${slot + 1}: ${value} gets ${shown(computed)}, not ${shown(given)}` });
        return;
      }
      const trap = trapOf(slots[slot], given.value);
      if (trap !== (given.trap ?? null)) problems.push({ line: 0, message: `${which}, answer slot ${slot + 1}: ${value} matches ${trapShown(trap)}, not ${trapShown(given.trap)}` });
    });
    const made = itemVerdict(reading.answer_slots.map((given) => given.verdict));
    if (made !== reading.verdict) problems.push({ line: 0, message: `${which}: its answer slots make the item ${made}, not ${reading.verdict}` });
  });
  return problems;
}

function shown({ verdict, reason }) {
  return reason ? `${verdict} (${reason})` : verdict;
}

const trapShown = (trap) => (trap ? `the trap ${trap}` : "no trap");

// A test vector of the leak check: the YAML rules, the schema of leak vectors, the rules
// of a task that its answer slots' checks show by themselves, and what the leak check finds in each
// text, as a set.
export function checkLeakVector(bytes, { validate }) {
  const { problems, value } = vectorStart(bytes, validate, "leak vectors");
  if (!value) return problems;
  const { task, texts } = value;
  for (const breach of [...taskRuleBreaches(task).keys()].sort(byCodeUnits)) problems.push({ line: 0, message: `its task breaks ${breach}: the task of a vector is one that a module may hold` });
  if (problems.length) return problems;
  const needles = needlesOf(task);
  texts.forEach(({ text, leaks }, at) => {
    const found = leaksIn(text, needles);
    const same = found.length === leaks.length && found.every((leak) => leaks.includes(leak));
    if (!same) problems.push({ line: 0, message: `text ${at + 1}: the leak check finds ${leaksShown(found)} in ${JSON.stringify(text)}, not ${leaksShown(leaks)}` });
  });
  return problems;
}

// A test vector of the mapping of a scene's key: the YAML rules, the schema of such vectors, an item
// of a task on a widget — its answer slots answered anywhere or by a choice, breaking no rule that a
// check shows by itself —, and whether each proof maps to its keys.
export function checkSceneKeyVector(bytes, { validate }) {
  const { problems, value } = vectorStart(bytes, validate, "scene key vectors");
  if (!value) return problems;
  const slots = answerSlotsOf(value.item);
  slots.forEach((slot, at) => {
    if (slot.binding !== "anywhere" && slot.binding !== "choice") problems.push({ line: 0, message: `answer slot ${at + 1} is bound ${slot.binding}: a proof maps to a slot answered anywhere or by a choice` });
    for (const rule of slotBreaches(slot)) problems.push({ line: 0, message: `answer slot ${at + 1} breaks ${rule}: the item of a vector is one that a task may hold` });
    if (slot.binding === "anywhere" && slots.length > 1) problems.push({ line: 0, message: `answer slot ${at + 1} is bound anywhere beside other slots: a task on a widget holds it alone` });
    if (slot.check.kind === "choice" && !slot.check.option_keys) problems.push({ line: 0, message: `answer slot ${at + 1} is a choice with no option_keys, which a task on a widget gives each choice` });
  });
  if (problems.length) return problems;
  value.proofs.forEach(({ proof, maps }, at) => {
    const mapped = proofMaps(value.item, proof);
    if (mapped !== maps) problems.push({ line: 0, message: `proof ${at + 1}: ${JSON.stringify(proof)} ${mapped ? "maps" : "maps to nothing"}, not as the vector says` });
  });
  return problems;
}

// A vector of the reading of marks: the YAML rules, the schema of such vectors, its words each named
// once, every word it says marked one of them, and the words that its strokes mark, each once and in
// any order, as the format text reads them — the same with each threshold 1 percent higher or lower,
// so that no rounding decides the case.
export function checkMarkVector(bytes, { validate }) {
  const { problems, value } = vectorStart(bytes, validate, "mark vectors");
  if (!value) return problems;
  const seen = new Set();
  value.words.forEach((word, at) => {
    if (seen.has(word.id)) problems.push({ line: 0, message: `word ${at + 1}: ${word.id} is named twice` });
    seen.add(word.id);
  });
  for (const id of value.marked) if (!seen.has(id)) problems.push({ line: 0, message: `marked names ${id}, which is no word of the vector` });
  if (problems.length) return problems;
  const marked = readMarks(value.words, value.strokes);
  const given = new Set(value.marked);
  for (const id of marked) if (!given.has(id)) problems.push({ line: 0, message: `the strokes mark ${id}, which marked does not hold` });
  for (const id of value.marked) if (!marked.includes(id)) problems.push({ line: 0, message: `marked holds ${id}, which the strokes do not mark` });
  if (problems.length) return problems;
  const reading = JSON.stringify([...marked].sort(byCodeUnits));
  for (const [name, threshold] of Object.entries(THRESHOLDS)) {
    for (const factor of [0.99, 1.01]) {
      if (JSON.stringify(readMarks(value.words, value.strokes, { ...THRESHOLDS, [name]: threshold * factor }).sort(byCodeUnits)) !== reading) {
        problems.push({ line: 0, message: `the marks change with ${name} at ${threshold * factor}, 1 percent off ${threshold}: a case stands clear of each threshold` });
      }
    }
  }
  return problems;
}

// A vector of the check marks: its places each once among the marks that stay and the step's own,
// and the outcome it gives that of the check, its rings in any order.
export function checkCheckVector(bytes, { validate }) {
  const { problems, value } = vectorStart(bytes, validate, "check vectors");
  if (!value) return problems;
  const places = [...value.stayed, ...value.marks].map((entry) => entry.place);
  const twice = places.find((place, i) => places.indexOf(place) !== i);
  if (twice !== undefined) return [{ line: 0, message: `${twice} stands twice among stayed and marks, and a place holds one mark` }];
  const outcome = judgeMarks(value.check, value.stayed, value.marks);
  const given = { verdict: value.verdict, text: value.text, trap: value.trap, rings: value.rings && [...value.rings].sort(byCodeUnits), laid: value.laid?.map((entry) => ({ place: entry.place, mark: entry.mark })) };
  const got = { verdict: outcome.verdict, text: outcome.text, trap: outcome.trap, rings: outcome.rings && [...outcome.rings].sort(byCodeUnits), laid: outcome.laid };
  for (const key of Object.keys(got)) {
    if (JSON.stringify(given[key]) !== JSON.stringify(got[key])) problems.push({ line: 0, message: `the check gives ${key} ${JSON.stringify(got[key])}, not ${JSON.stringify(given[key])}` });
  }
  return problems;
}

// A vector of taps: its parts each named once, tap_on and lands naming its parts and lands those of
// tap_on, and each tap landing where it says by the target of the vector's scale, the same with the
// target 1 percent larger or smaller.
export function checkTapVector(bytes, { validate }) {
  const { problems, value } = vectorStart(bytes, validate, "tap vectors");
  if (!value) return problems;
  const ids = value.parts.map((part) => part.id);
  const twice = ids.find((id, i) => ids.indexOf(id) !== i);
  if (twice !== undefined) problems.push({ line: 0, message: `the part ${twice} is named twice` });
  for (const id of value.tap_on) if (!ids.includes(id)) problems.push({ line: 0, message: `tap_on names ${id}, which is no part of the vector` });
  for (const tap of value.taps) if (tap.lands !== undefined && !value.tap_on.includes(tap.lands)) problems.push({ line: 0, message: `a tap at ${JSON.stringify(tap.at)} lands on ${tap.lands}, which tap_on does not name` });
  if (problems.length) return problems;
  const target = targetAt(value.scale);
  for (const tap of value.taps) {
    const lands = landTap(value.parts, value.tap_on, tap.at, target);
    if (lands !== tap.lands) {
      problems.push({ line: 0, message: `a tap at ${JSON.stringify(tap.at)} lands on ${lands ?? "nothing"}, not ${tap.lands ?? "nothing"}` });
      continue;
    }
    for (const factor of [0.99, 1.01]) {
      if (landTap(value.parts, value.tap_on, tap.at, target * factor) !== lands) problems.push({ line: 0, message: `a tap at ${JSON.stringify(tap.at)} lands elsewhere with a target of ${Number((target * factor).toPrecision(12))}, 1 percent off ${Number(target.toPrecision(12))}: a case stands clear of it` });
    }
  }
  return problems;
}

// A vector of the generator: the YAML rules, the schema of such vectors, the state that
// its seed and names derive, and the value of each draw, in order, on the stream from its state. A
// state that its seed and names do not derive, or a draw whose arguments the functions do not take,
// ends the vector.
export function checkRandomVector(bytes, { validate }) {
  const { problems, value } = vectorStart(bytes, validate, "vectors of the generator");
  if (!value) return problems;
  for (const [text, what] of [[value.seed, "the seed"], [value.state.high, "the high word"], [value.state.low, "the low word"]]) {
    if (text !== undefined && !isUnsigned(text)) problems.push({ line: 0, message: `${what}, ${text}, is past 2^64 − 1` });
  }
  if (problems.length) return problems;
  const high = BigInt(value.state.high);
  const low = BigInt(value.state.low);
  if (value.seed !== undefined) {
    const derived = stateOf(BigInt(value.seed), value.names);
    if (derived.high !== high || derived.low !== low) return [{ line: 0, message: `the seed and the names derive the state {high: ${derived.high}, low: ${derived.low}}, not {high: ${high}, low: ${low}}` }];
  }
  const stream = streamOf(high, low);
  for (const [at, draw] of value.draws.entries()) {
    const problem = drawProblem(stream, draw);
    if (problem === null) continue;
    problems.push({ line: 0, message: `draw ${at + 1}: ${problem.message}` });
    if (problem.ends) break;
  }
  return problems;
}

// A vector of templates: the YAML rules, the schema of such vectors, the rules of
// a task on every instance of its template, the number of its instances, the numbers that its solver
// gets, and for each attempt the instance that its seed picks — its numbers, and the task it is,
// whatever the order of keys. The results of a solver are the vector's own: spec runs no Starlark, so
// it takes them as given and checks the rules of a task on the instance they make, which the schema of
// vectors holds to the task's. validateTask is the task's validator, by which each instance passes its
// schema, and openView what the open views of the template and of an instance are built with: an
// attempt names the digest of its instance's open view, as a sample of the eval protocol does.
export function checkTemplateVector(bytes, { validate, validateTask, openView }) {
  const { problems, value } = vectorStart(bytes, validate, "vectors of templates");
  if (!value) return problems;
  const { task, count, inputs, attempts } = value;
  const counted = templateOf(task);
  for (const [breach, detail] of sortedBreaches(expandedOf(task, {}, validateTask, counted).breaches)) problems.push({ line: 0, message: `its template breaks ${breach}${detail ? `, ${detail}` : ""}: the template of a vector is one that a module may hold` });
  if (problems.length) return problems;
  const { instances } = counted;
  if (instances.length !== count) return [{ line: 0, message: `the template has ${instances.length} instances, not ${count}` }];
  const results = resultsOf(task);
  if (inputs) {
    const gets = solverInputsOf(task, openViewOf(task, `${TASK_PART}.schema.json`, openView));
    if (gets.join() !== [...inputs].sort(byCodeUnits).join()) problems.push({ line: 0, message: `the solver gets ${namesShown(gets)}, not ${namesShown(inputs)}` });
  }
  const make = instanceMaker(task);
  attempts.forEach((attempt, at) => {
    const which = `attempt ${at + 1}`;
    if (!isUnsigned(attempt.seed)) {
      problems.push({ line: 0, message: `${which}: the seed, ${attempt.seed}, is past 2^64 − 1` });
      return;
    }
    const numbers = instances[pickOf(BigInt(attempt.seed), task.id, count)];
    const given = Object.entries(attempt.numbers).filter(([name]) => !results.includes(name));
    const same = given.length === numbers.size && given.every(([name, number]) => numbers.get(name) === BigInt(number));
    if (!same) {
      problems.push({ line: 0, message: `${which}: the seed picks the instance ${numbersShown(numbers)}, not ${numbersShown(new Map(given))}` });
      return;
    }
    const missing = results.filter((name) => !Object.hasOwn(attempt.numbers, name));
    if (missing.length) {
      problems.push({ line: 0, message: `${which}: the numbers give no result ${namesShown(missing)} of the solver` });
      return;
    }
    const solved = new Map([...numbers, ...results.map((name) => [name, BigInt(attempt.numbers[name])])]);
    const instance = make(solved);
    const differs = differenceOf(instance, attempt.instance);
    if (differs) {
      problems.push({ line: 0, message: `${which}: the instance is not the template with these numbers: they differ at ${fragmentOf(differs)}` });
      return;
    }
    if (results.length) {
      for (const [breach, detail] of sortedBreaches(plainBreaches(instance, {}))) problems.push({ line: 0, message: `${which}: the instance breaks ${breach}${detail ? `, ${detail}` : ""}` });
    }
    const digest = openViewDigestOf(openViewOf(instance, `${TASK_PART}.schema.json`, openView));
    if (attempt.open_view_digest !== digest) problems.push({ line: 0, message: `${which}: open_view_digest is ${JSON.stringify(attempt.open_view_digest)}, and the digest of the instance's open view is ${digest}` });
  });
  return problems;
}

const namesShown = (names) => (names.length ? names.join(", ") : "nothing");

const isUnsigned = (text) => BigInt(text) <= MAX_UNSIGNED;
const isSigned = (text) => {
  const number = BigInt(text);
  return number >= MIN_SIGNED && number <= MAX_SIGNED;
};
const ends = (message) => ({ message, ends: true });

// Each generator function that a vector may call, by its field: what is wrong with its
// arguments, or null, and its value on a stream.
const DRAWS = {
  integer: { refused: (args) => (isUnsigned(args.value) ? null : `its value, ${args.value}, is past 2^64 − 1`), value: (stream) => stream.integer() },
  below: {
    refused: (args) => (BigInt(args.bound) === 0n || !isUnsigned(args.bound) || !isUnsigned(args.value) ? `below takes a bound from 1 to 2^64 − 1, and gives an integer below it, not ${args.bound} and ${args.value}` : null),
    value: (stream, args) => below(stream, BigInt(args.bound)),
  },
  between: {
    refused: (args) => {
      const fits = isSigned(args.from) && isSigned(args.to) && isSigned(args.value) && BigInt(args.from) <= BigInt(args.to) && BigInt(args.to) - BigInt(args.from) + 1n <= MAX_SIGNED;
      return fits ? null : `between takes signed integers of 64 bits, the first not above the second and at most 2^63 − 1 integers from it to the second, not ${args.from} and ${args.to}`;
    },
    value: (stream, args) => between(stream, BigInt(args.from), BigInt(args.to)),
  },
  fraction: { refused: () => null, value: (stream) => fraction(stream) },
  // A permutation is computed only when its value lists as many integers as it orders: a count of
  // up to 2^31 − 1 would take long, and a vector cannot list one so long.
  permutation: {
    refused: (args) => (args.value.length === args.count ? null : `permutation orders ${args.count} integers, and its value lists ${args.value.length}`),
    value: (stream, args) => permutation(stream, args.count),
  },
};

// What is wrong with a draw of a vector of the generator, drawn on stream: null, or { message, ends },
// where ends is true when its arguments are out of the function's ranges and the stream cannot go on.
// A value compares as a BigInt, as a double or, for a permutation, integer by integer.
function drawProblem(stream, draw) {
  const [[fn, args]] = Object.entries(draw);
  const call = DRAWS[fn];
  if (!call) return ends(`format-check knows no function ${fn}`);
  const refused = call.refused(args);
  if (refused) return ends(refused);
  const computed = call.value(stream, args);
  const given = fn === "permutation" ? JSON.stringify(args.value) : args.value;
  const shown = fn === "permutation" ? JSON.stringify(computed) : computed;
  const same = typeof computed === "bigint" ? computed === BigInt(args.value) : shown === given;
  return same ? null : { message: `${fn} gives ${shown}, not ${given}`, ends: false };
}

// The start of a vector: the YAML rules, then the schema of such vectors. { problems, value }, with no
// value when the vector goes no further.
function vectorStart(bytes, validate, what) {
  const read = readModuleFile(bytes);
  const problems = yamlProblems(read.violations, read.notYaml);
  if (problems.length || !validate) return { problems };
  if (!validate(read.value)) return { problems: validate.errors.map((error) => ({ line: 0, message: `does not pass the schema of ${what}: ${describe(error)}` })) };
  return { problems, value: read.value };
}

// Which of the rules that format-check implements a task breaks: a Map from each to what breaks it,
// or null, with the module's other parts when it lies in one.
const taskRuleBreaches = (task, parts = {}, validateTask = undefined) => expandedOf(task, parts, validateTask).breaches;

// The same, and the tasks that a lesson naming the task searches for: { breaches, tasks }. A task
// that is no template is itself. A template breaks its own rules, and the others through its
// instances, which are its tasks: each passes the task's schema by validateTask, when it is given,
// and is checked as a task. counted is the template's instances, when they are known.
function expandedOf(task, parts, validateTask, counted = undefined) {
  if (task.template === undefined) {
    const breaches = plainBreaches(task, parts);
    // A picture path holds a placeholder only in a template.
    const pictures = [...(task.statement ?? []), ...(task.solution ?? [])].map((part) => part.picture);
    if (pictures.some(holdsPlaceholder)) breaches.set("task.placeholders", "a picture path holds a brace, and only a template's holds placeholders");
    return { breaches, tasks: [task] };
  }
  const { breaches, instances } = counted ?? templateOf(task);
  const tasks = [];
  if (!instances) return { breaches, tasks };
  const make = instanceMaker(task);
  // The results of a solver come from Starlark, which spec does not run, so an instance here lacks them.
  const unsolved = resultsOf(task).length > 0;
  const known = withoutResults(task);
  for (const numbers of instances) {
    const made = make(numbers);
    const add = (rule, detail) => {
      if (breaches.has(rule)) return;
      const on = `on the instance ${instanceShown(task, numbers)}`;
      breaches.set(rule, detail ? `${on}: ${detail}` : on);
    };
    if (validateTask && !validateTask(made)) {
      add("task.instances", describe(validateTask.errors[0]));
      continue;
    }
    const instance = unsolved ? known(made) : made;
    tasks.push(instance);
    for (const [rule, detail] of plainBreaches(instance, parts, unsolved, true)) add(rule, detail);
  }
  return { breaches, tasks };
}

// The same for a task that is no template, or for an instance, which is unsolved when the results of
// its solver are not known; task.no-leaks searches an instance's picture paths too.
function plainBreaches(task, parts, unsolved = false, instance = false) {
  const breaches = new Map((task.items ?? []).flatMap((item) => answerSlotsOf(item).flatMap((slot) => slotBreaches(slot, unsolved))).map((rule) => [rule, null]));
  if (leaksBefore(task, parts, instance)) breaches.set("task.no-leaks", null);
  const page = pageBreach(task);
  if (page) breaches.set("task.workbook-page", page);
  return breaches;
}

const sortedBreaches = (breaches) => [...breaches].sort(([a], [b]) => byCodeUnits(a, b));
const breachShown = (breach, detail, too) => `breaks ${breach}${too ? " too" : ""}${detail ? `, ${detail}` : ""}`;

// What a task's breaches are in a vector of rule — or a lesson's, with the rules of a lesson —: it
// breaks its rule, if format-check implements it, and no other that format-check implements;
// outside a vector of one, none.
function taskRuleProblems(breaches, rule, rules = TASK_RULES) {
  const own = rules.includes(rule) ? rule : null;
  const problems = sortedBreaches(breaches)
    .filter(([breach]) => breach !== own)
    .map(([breach, detail]) => ({ line: 0, message: breachShown(breach, detail, own !== null) }));
  if (own && !breaches.has(own)) problems.push({ line: 0, message: `breaks no ${own}` });
  return problems;
}

// The file of a reading list in a module.
const READING_LIST_FILE = `${READING_LIST_PART}.yaml`;

// The same for the tasks, the lessons and the reading list of a case laid out as a module, with its
// manifest, its trap catalog, its technique catalog, its class catalog, its solving steps, its memo
// and its skill graph: one of them breaks the rule of the case.
function moduleRuleProblems(views, rule, checks) {
  const own = IMPLEMENTED_RULES.includes(rule) ? rule : null;
  const files = views.flatMap((view) => moduleRuleFiles(view, checks));
  const problems = [];
  let ownBroken = false;
  for (const { file, breaches } of files) {
    if (breaches.has(own)) ownBroken = true;
    for (const [breach, detail] of sortedBreaches(breaches).filter(([breach]) => breach !== own)) problems.push({ file, line: 0, message: breachShown(breach, detail, own !== null) });
  }
  if (own && !ownBroken) problems.push({ file: "", line: 0, message: `breaks no ${own}` });
  return problems;
}

// The files of one view of a module — the module itself, or the module in the language of a
// translation, its files named by their translations — each with the rules format-check implements
// that it breaks: { file, breaches }; of the rules by which one part names what another has, those that
// the text lists, by isListed.
function moduleRuleFiles({ tasks, lessons, sceneVectors, manifest, traps, techniques, classes, memo, "solving-steps": solvingSteps, "skill-graph": skillGraph, [READING_LIST_PART]: readingList, media, fileOf = (file) => file }, { validateTask, isListed }) {
  const parts = leakPartsOf(manifest, traps, techniques, solvingSteps, classes, memo);
  const expanded = tasks.map(({ file, id, task }) => ({ file, id, ...expandedOf(task, parts, validateTask) }));
  const onState = new Set(tasks.filter(({ task }) => answeredByState(task)).map(({ id }) => id));
  const withVectors = new Set(sceneVectors.map(({ id }) => id));
  for (const { id, breaches } of expanded) {
    if (onState.has(id) && !withVectors.has(id)) breaches.set(SCENE_VECTORS_RULE, `has an answer slot bound widget and no ${SCENE_VECTORS_PART}/${id}.yaml`);
  }
  const orphans = sceneVectors.filter(({ id }) => !onState.has(id)).map(({ file, id }) => ({ file, breaches: new Map([[SCENE_VECTORS_RULE, `no task ${id} of the module has an answer slot bound widget`]]) }));
  const byId = new Map(expanded.map(({ id, tasks: theirs }) => [id, theirs]));
  const references = referenceBreaches({ manifest, skillGraph, traps, techniques, classes, memo, lessons, media, tasks: expanded.map(({ file, id, tasks: instances }, at) => ({ file, id, task: tasks[at].task, instances })) })
    .map(({ file, breaches }) => ({ file, breaches: new Map([...breaches].filter(([rule]) => isListed(rule))) }));
  const files = [
    ...expanded.map(({ file, breaches }) => ({ file, breaches })),
    ...lessons.map(({ file, lesson }) => ({ file, breaches: new Map([...lessonRuleBreaches(lesson), ...(lessonLeaks(lesson, byId, { techniques, classes }) ? [[LESSON_LEAKS, null]] : [])]) })),
    ...(readingList ? [{ file: READING_LIST_FILE, breaches: readingListBreaches(readingList, skillGraph ?? null) }] : []),
    ...orphans,
    ...references,
  ];
  return files.map(({ file, breaches }) => ({ file: fileOf(file), breaches }));
}

// The translations of a module, translations/<language>/<path>, against the module's parts that
// passed their schemas, values as readModuleCase reads them, and rows, the row of each file: what
// breaks module.translations — a folder of a language the manifest does not name, a file at no path
// of a part's file of the module that holds a text, a file of such a part missing —, the YAML
// problems of each file, what breaks module.translation-texts — a file that holds other than its
// base's texts at their places, or a part that in its language does not pass its schema —, the
// member translations of the canonical view, and each language whose files break nothing, as a view
// of the module in that language for the rules of its parts. ctx is as openViewOf takes it.
function readTranslations(folder, rows, values, { validatorOf, ctx }) {
  const breaches = [];
  const problems = [];
  const members = {};
  const named = new Set(values.manifest?.languages?.translations ?? []);
  const bases = new Map();
  for (const { file, part, value } of values.parts) {
    if (part === SCENE_VECTORS_PART) continue;
    const skeleton = skeletonOf(value, `${part}.schema.json`, ctx);
    if (skeleton !== undefined) bases.set(file, { part, value, skeleton, row: rows.get(file) });
  }
  const byLanguage = new Map([...named].map((language) => [language, new Map()]));
  // A file that breaks the YAML rules is reported for that alone, not as missing too.
  const unread = new Set();
  for (const [file, row] of rows) {
    if (!row || row.names[0] !== TRANSLATIONS) continue;
    const [, language, ...rest] = file.split("/");
    const base = rest.join("/");
    if (!rest.length) breaches.push({ rule: TRANSLATIONS_RULE, file, message: `stands outside a folder of a language: ${TRANSLATIONS}/ holds a folder for each language of the manifest's languages.translations` });
    else if (!named.has(language)) breaches.push({ rule: TRANSLATIONS_RULE, file, message: `is of the language ${language}, which the manifest's languages.translations does not name` });
    else if (!bases.has(base)) breaches.push({ rule: TRANSLATIONS_RULE, file, message: `translates ${base}, which is no file of a part of the module that holds a text` });
    else {
      const read = readModuleFile(fs.readFileSync(path.join(folder, file)));
      const own = yamlProblems(read.violations, read.notYaml);
      problems.push(...own.map((problem) => ({ file, ...problem })));
      if (own.length) unread.add(file);
      else byLanguage.get(language).set(base, read.value);
    }
  }
  const languages = [];
  for (const [language, files] of [...byLanguage].sort(([a], [b]) => byCodeUnits(a, b))) {
    const prefix = `${TRANSLATIONS}/${language}/`;
    const view = { ...values, tasks: [], lessons: [], fileOf: (file) => (file ? `${prefix}${file}` : file) };
    let whole = true;
    for (const [base, { part, value, skeleton, row }] of bases) {
      const at = `${prefix}${base}`;
      if (!files.has(base)) {
        whole = false;
        if (unread.has(at)) continue;
        breaches.push({ rule: TRANSLATIONS_RULE, file: base, message: `holds a text, and ${at} is missing: a translation gives every text of the module` });
        continue;
      }
      const given = files.get(base);
      const member = (members[language] ??= {});
      if (row.id === null) member[memberOf(row)] = given;
      else (member[memberOf(row)] ??= {})[idOf(base, row)] = given;
      const wrong = translationProblems(skeleton, given);
      for (const { at: place, message } of wrong) breaches.push({ rule: TEXTS_RULE, file: at, message: `${place}: ${message}` });
      if (wrong.length) {
        whole = false;
        continue;
      }
      const part_ = translatedOf(value, skeleton, given, part);
      const validate = validatorOf(part);
      if (validate && !validate(part_)) {
        for (const error of validate.errors) breaches.push({ rule: TEXTS_RULE, file: at, message: `in ${language}, ${base} does not pass the schema of ${part}: ${describe(error)}` });
        whole = false;
        continue;
      }
      if (part === TASK_PART) view.tasks.push({ file: base, id: idOf(base, row), task: part_ });
      else if (part === LESSON_PART) view.lessons.push({ file: base, lesson: part_ });
      else view[part] = part_;
    }
    if (!whole) continue;
    for (const task of values.tasks) if (!view.tasks.some(({ file }) => file === task.file)) view.tasks.push(task);
    for (const lesson of values.lessons) if (!view.lessons.some(({ file }) => file === lesson.file)) view.lessons.push(lesson);
    languages.push(view);
  }
  return { breaches, problems, members, languages };
}

// Whether a task's answer is the state of its widget: an answer slot of it is bound widget.
const answeredByState = (task) => (task.items ?? []).some((item) => answerSlotsOf(item).some((slot) => slot.binding === "widget"));

const leaksShown = (leaks) => (leaks.length ? leaks.map((leak) => JSON.stringify(leak)).join(", ") : "nothing");

// The rules of a whole module on the files of a case: all of them hold, but in a vector of one of
// them, which breaks that rule alone, unless it went unchecked.
function wholeModuleProblems(breaches, rule, unchecked) {
  const ownRule = rule !== null && partOf(rule) === "module" ? rule : null;
  const problems = breaches
    .filter((breach) => breach.rule !== ownRule)
    .map((breach) => ({ file: breach.file, line: 0, message: ownRule ? `breaks ${breach.rule} too: ${breach.message}` : `${breach.rule}: ${breach.message}` }));
  if (ownRule && !unchecked.has(ownRule) && !breaches.some((breach) => breach.rule === ownRule)) problems.push({ file: "", line: 0, message: `breaks no ${ownRule}` });
  return problems;
}

// A file of a part, read, in a vector of rule or, with rule null, in an example of a whole module:
// the YAML rules, the version that a manifest names, and the part's schema, by its validator
// validate, or none when it is undefined.
function partFileProblems({ value, violations, notYaml }, part, { rule, validate, version }) {
  const problems = yamlProblems(violations, notYaml);
  if (problems.length) return problems;
  const problem = part === MANIFEST_PART || part === COURSE_PART ? versionProblem(value, version, rule) : null;
  if (problem) problems.push({ line: 0, message: problem });
  if (validate && !validate(value)) for (const error of validate.errors) problems.push({ line: 0, message: `does not pass the schema of ${part}: ${describe(error)}` });
  return problems;
}

function yamlProblems(violations, notYaml) {
  return [
    ...notYaml.map(({ line, message }) => ({ line, message: `not YAML: ${message}` })),
    ...violations.map(({ rule, line, message }) => ({ line, message: `${rule}: ${message}` })),
  ];
}

// The error an invalid example names on its first line: { keyword, location, pointer }, or
// { problem } when the line is not of that form, or null when the file names none.
export function expectedError(text) {
  const first = text.split("\n", 1)[0];
  if (!first.startsWith(HEADER)) return null;
  const words = first.slice(HEADER.length).split(" ");
  const [keyword, at, location] = words;
  if (words.length !== 3 || at !== "at" || keyword === "" || !location.startsWith("#")) {
    return { problem: `the first line reads ${HEADER}<keyword> at <location>, such as "${HEADER}type at #/difficulty"` };
  }
  if (NEVER_NAMED.has(keyword)) return { problem: `${keyword} is never named: name the keyword that failed inside it` };
  let pointer;
  try {
    pointer = decodeURIComponent(location.slice(1));
  } catch {
    return { problem: `${location} is no JSON Pointer in a URI fragment` };
  }
  if (pointer !== "" && !pointer.startsWith("/")) return { problem: `${location} is no JSON Pointer in a URI fragment` };
  return { keyword, location, pointer };
}

function describe(error) {
  return `${error.keyword} at #${encodeURI(error.instancePath)}: ${error.message}`;
}
