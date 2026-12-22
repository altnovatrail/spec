// format-check: the schemas, examples and test vectors of the module format in spec's format/,
// against the format text and against what its rules compute.
//
//   node tools/format-check/main.mjs      spec's own format/, two levels above this file
//
// Of a predicate's verdicts only blank and notation are checked: spec runs no Starlark. A rule of a
// lesson spans files, so a valid example of a lesson alone goes unchecked by it. Anything
// else in format/ is an error: what this check does not know would go unchecked, so whatever brings
// it extends the check. Prints one line per error, file:line: message, and exits 1 if there are any.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { byCodeUnits, isMain } from "../shared.mjs";
import { INDEX_FILE, INDEX_MODULES, LESSON_LEAKS, PACKAGE_FILE, PACKAGE_MODULE, VERSION_FILE, VERSION_MODULE, VERSION_PUBLISHED, checkExample, checkIndexVector, checkVersionVector, checkLeakVector, checkSceneKeyVector, checkMarkVector, checkCheckVector, checkTapVector, SCENE_VECTORS_RULES, checkModuleCase, checkOpenView, checkPackageVector, checkRandomVector, checkTemplateVector, checkTierVector, checkPageFile, checkPageVector, checkAreasFile, checkAnchorTitlesFile, checkTranslationVector, checkIconsFile, DIGEST_FILE, checkVector, checkVerdictVector, compareOwnRules, isRuleId, partOf, readText } from "./cases.mjs";
import { hasPage, usePage } from "./page.mjs";
import { useAreas } from "./package.mjs";
import { KNOWN_SKILLS } from "./readinglist.mjs";
import { REFERENCE_RULES } from "./references.mjs";
import { INDEX_PART } from "./index.mjs";
import { COURSE_PART } from "./course.mjs";
import { listFolder, readLayout } from "./module.mjs";
import { checkConventions, compileSchemas, fragmentOf, isKebabCase, isSchemaName, readSchema } from "./schemas.mjs";
import { describedOnlyValues } from "./openview.mjs";
import { VERDICT_KINDS } from "./verdicts.mjs";
import { VERSION_PART } from "./versions.mjs";

const UNKNOWN = "format-check does not know it: the task that brings it to format/ extends the check";
// The vectors of the open view: a part, and the open view it gives.
const OPEN_VIEW = "open-view";
const OPEN_VIEW_FILES = ["part.yaml", "open-view.yaml"];
// A vector of a task's open view holds digest.yaml too: the digest of the open view, as a sample of
// the eval protocol names it.
const openViewFilesOf = (term) => (term === TASK ? [...OPEN_VIEW_FILES, DIGEST_FILE] : OPEN_VIEW_FILES);
// The vectors of verdicts, and the schemas they read: theirs, and the task's, whose
// check kinds they are of.
const VERDICTS = "verdicts";
const VERDICT_VECTOR = "verdict-vector";
const TASK = "task";
// The vectors of the leak check, and their schema.
const LEAKS = "leaks";
// The vectors of the mapping of a scene's key, and their schema.
const SCENE_KEYS = "scene-keys";
const SCENE_KEY_VECTOR = "scene-key-vector";
// The vectors of the reading of marks, and their schema.
const MARKS = "marks";
const MARK_VECTOR = "mark-vector";
// The vectors of the check marks and of taps, and their schemas.
const CHECKS = "checks";
const CHECK_VECTOR = "check-vector";
const TAPS = "taps";
const TAP_VECTOR = "tap-vector";
const LEAK_VECTOR = "leak-vector";
// The vectors of the generator, and their schema.
const RANDOM = "random";
const RANDOM_VECTOR = "random-vector";
// The vectors of templates, and their schema.
const TEMPLATES = "templates";
const TEMPLATE_VECTOR = "template-vector";
// The vectors of tiers, and their schema.
const TIERS = "tiers";
const TIER_VECTOR = "tier-vector";
// The numbers and widths of the workbook's page, format/page.yaml, and its schema; and the vectors
// of the page, and theirs.
const PAGE_FILE = "format/page.yaml";
const PAGE = "page";
const PAGES = "pages";
const PAGE_VECTOR = "page-vector";
// The closed list of areas, format/areas.yaml, and its schema.
const AREAS_FILE = "format/areas.yaml";
const AREAS = "areas";
// The titles of the anchor skills in each language of the interface, format/anchor-titles.yaml, and
// its schema; and the shared taxonomy, whose anchor skills it names.
const ANCHOR_TITLES_FILE = "format/anchor-titles.yaml";
const ANCHOR_TITLES = "anchor-titles";
const SHARED_TAXONOMY = "shared-taxonomy";
// The vectors of translations: a part, its translation, and the part in the translation's language.
const TRANSLATIONS = "translations";
const TRANSLATION_FILES = ["part.yaml", "translation.yaml", "translated.yaml"];
// The closed list of icons, format/icons.yaml, and its schema.
const ICONS_FILE = "format/icons.yaml";
const ICONS = "icons";
// The vectors of packages, and their schema, and the schema of the canonical view, by
// which the canonical view of each example of a whole module is checked.
const PACKAGES = "packages";
const PACKAGE_VECTOR = "package-vector";
const CANONICAL_VIEW = "canonical-view";
// The vectors of the module index, and their schema.
const INDEXES = "indexes";
const INDEX_VECTOR = "index-vector";
// The vectors of versions of a module, and their schema.
const VERSIONS = "versions";
const VERSION_VECTOR = "version-vector";
const README = "format/README.md";
// The parts of the rules whose vectors are refusals among vectors of their own kind, not in
// vectors/rules/: the rules of the module index and of versions of a module.
const OWN_VECTORS = [INDEX_PART, VERSION_PART];
// The schema of the definitions that the parts share.
const COMMON = "common";
// The examples of a whole module, which has no schema of its own.
const MODULE = "module";

export function checkFormat(root) {
  const errors = [];
  const report = (file, line, message) => errors.push({ file, line, message });
  const files = readFiles(root, report);
  const version = readVersion(root, report);
  const schemas = readSchemas(root, files.schemas, version, report);
  readPage(root, schemas, report);
  readAreas(root, schemas, report);
  readIcons(root, schemas, report);
  readAnchorTitles(root, schemas, report);
  const { rules, layout } = readFormatText(root, schemas, report);
  // A trial format may have none of the rules by which one part names what another has, as its schemas
  // have none of the fields that they read: a module is held to those that the text lists.
  schemas.forms.isListed = (id) => rules?.some((rule) => rule.id === id) ?? false;
  checkCases(root, files, { rules, layout, version, schemas }, report);

  errors.sort((a, b) => byCodeUnits(a.file, b.file) || a.line - b.line || byCodeUnits(a.message, b.message));
  // The rules whose vectors are in vectors/rules/: all but those of the module index and of versions.
  const ruled = rules?.filter((rule) => !OWN_VECTORS.includes(partOf(rule.id))).length ?? 0;
  const stats = { schemas: files.schemas.length, examples: files.examples.length, vectors: files.vectors.length, rules: ruled, openViews: files.openViews.length, verdicts: files.verdicts.length, leaks: files.leaks.length, sceneKeys: files.sceneKeys.length, marks: files.marks.length, checks: files.checks.length, taps: files.taps.length, random: files.random.length, templates: files.templates.length, tiers: files.tiers.length, pages: files.pages.length, packages: files.packages.length, indexes: files.indexes.length, versions: files.versions.length, translations: files.translations.length };
  return { errors, stats };
}

// format/page.yaml, against its schema, which the page of every workbook and task.workbook-page take
// for this run; none, when the format has neither the file nor its schema.
function readPage(root, schemas, report) {
  usePage(null);
  const there = fs.existsSync(path.join(root, PAGE_FILE));
  if (!there) {
    if (schemas.has(PAGE)) report(PAGE_FILE, 0, "the numbers and widths of the workbook's page are missing");
    return;
  }
  if (!schemas.has(PAGE)) {
    report(PAGE_FILE, 0, `no schema ${PAGE}.schema.json for the numbers and widths of the page`);
    return;
  }
  const { problems, value } = checkPageFile(fs.readFileSync(path.join(root, PAGE_FILE)), { validate: schemas.validatorOf(PAGE) });
  for (const { line, message } of problems) report(PAGE_FILE, line, message);
  if (value) usePage(value);
}

// format/areas.yaml, against its schema and the enums area and subject of common, which gives the
// fallback area of a subject to the area of each skill in a package for this run; none, when the
// format has neither the file nor its schema.
function readAreas(root, schemas, report) {
  useAreas(null);
  if (!fs.existsSync(path.join(root, AREAS_FILE))) {
    if (schemas.has(AREAS)) report(AREAS_FILE, 0, "the closed list of areas is missing");
    return;
  }
  if (!schemas.has(AREAS)) {
    report(AREAS_FILE, 0, `no schema ${AREAS}.schema.json for the closed list of areas`);
    return;
  }
  const { area, subject } = schemas.enums;
  const { problems, value } = checkAreasFile(fs.readFileSync(path.join(root, AREAS_FILE)), { validate: schemas.validatorOf(AREAS), areas: area, subjects: subject });
  for (const { line, message } of problems) report(AREAS_FILE, line, message);
  useAreas(value);
}

// format/anchor-titles.yaml, against its schema and the anchor skills of the shared taxonomy; none,
// when the format has neither the file nor its schema.
function readAnchorTitles(root, schemas, report) {
  if (!fs.existsSync(path.join(root, ANCHOR_TITLES_FILE))) {
    if (schemas.has(ANCHOR_TITLES)) report(ANCHOR_TITLES_FILE, 0, "the titles of the anchor skills are missing");
    return;
  }
  if (!schemas.has(ANCHOR_TITLES)) {
    report(ANCHOR_TITLES_FILE, 0, `no schema ${ANCHOR_TITLES}.schema.json for the titles of the anchor skills`);
    return;
  }
  const { problems } = checkAnchorTitlesFile(fs.readFileSync(path.join(root, ANCHOR_TITLES_FILE)), { validate: schemas.validatorOf(ANCHOR_TITLES), anchors: schemas.anchors });
  for (const { line, message } of problems) report(ANCHOR_TITLES_FILE, line, message);
}

// format/icons.yaml, against its schema and the enums glyph and colour of common; none, when the format
// has neither the file nor its schema.
function readIcons(root, schemas, report) {
  if (!fs.existsSync(path.join(root, ICONS_FILE))) {
    if (schemas.has(ICONS)) report(ICONS_FILE, 0, "the closed list of icons is missing");
    return;
  }
  if (!schemas.has(ICONS)) {
    report(ICONS_FILE, 0, `no schema ${ICONS}.schema.json for the closed list of icons`);
    return;
  }
  const { glyph, colour } = schemas.enums;
  const { problems } = checkIconsFile(fs.readFileSync(path.join(root, ICONS_FILE)), { validate: schemas.validatorOf(ICONS), glyphs: glyph, colours: colour });
  for (const { line, message } of problems) report(ICONS_FILE, line, message);
}

// format/VERSION, MAJOR.MINOR and a newline, or null.
function readVersion(root, report) {
  const file = "format/VERSION";
  if (!fs.existsSync(path.join(root, file))) {
    report(file, 0, "the format's version is missing");
    return null;
  }
  const text = fs.readFileSync(path.join(root, file), "utf8");
  const version = text.endsWith("\n") ? text.slice(0, -1) : null;
  const parts = version?.split(".") ?? [];
  if (parts.length !== 2 || !parts.every((part) => part === "0" || /^[1-9][0-9]*$/.test(part))) {
    report(file, 1, "the version is MAJOR.MINOR and a newline, such as 0.1");
    return null;
  }
  return version;
}

// The schemas, checked and compiled: { has(term), validatorOf(term), forms, openView, checkKinds,
// enums, indexPinsBundles }. A term whose schema did not compile has no validator, and its files go
// unchecked, as is said once. forms holds isLocalId(name) and isMediaPath(path), the forms of
// common's local_id and media_path, by which the layout's <id> and module.media read names, or null
// when common has no such definition that compiled: then they go unchecked; describedOnly(value,
// term), the values of a part that JSON by a schema the format does not hold fills, which
// module.widget-numbers reads; the widget protocol's validators of widgetValidators; and
// isListed(id), whether the text lists a rule, once it is read. openView holds byName and schemaAt, what the open view is built
// from. checkKinds is the enum of the task's $defs/check/properties/kind, or null when it has none;
// enums the enums area, subject, glyph and colour of common, each null when it has none.
function readSchemas(root, names, version, report) {
  const schemas = names.map((name) => readSchema(root, name));
  checkConventions(schemas, version);
  const { validators, schemaAt } = compileSchemas(schemas);
  const byTerm = new Map(schemas.map((schema) => [schema.term, schema]));
  for (const schema of schemas) for (const { line, message } of schema.problems) report(schema.file, line, message);
  const unchecked = new Set();
  const common = validators.has(COMMON) ? byTerm.get(COMMON).json.$id : null;
  const definition = (name) => (common ? schemaAt(`${common}${fragmentOf(["$defs", name])}`) : undefined);
  const localId = definition("local_id");
  const mediaPath = definition("media_path");
  if (common) {
    for (const [name, found] of [["local_id", localId], ["media_path", mediaPath]]) {
      if (!found) report(byTerm.get(COMMON).file, 0, `defines no ${name}, by which the layout's <id> and module.media read names`);
    }
  }
  const kinds = byTerm.get(TASK)?.json?.$defs?.check?.properties?.kind?.enum;
  const branches = byTerm.get(SHARED_TAXONOMY)?.json?.oneOf;
  const anchors = Array.isArray(branches) ? branches.map((branch) => ({ id: branch.const, title: branch.title })) : [];
  const enumOf = (name) => {
    const values = byTerm.get(COMMON)?.json?.$defs?.[name]?.enum;
    return Array.isArray(values) ? values : null;
  };
  return {
    checkKinds: Array.isArray(kinds) ? kinds : null,
    anchors,
    // An index whose entries name the bundles they pin has the rule that refuses a withdrawn one.
    indexPinsBundles: Boolean(byTerm.get(INDEX_PART)?.json?.$defs?.entry?.properties?.bundles),
    enums: { area: enumOf("area"), subject: enumOf("subject"), glyph: enumOf("glyph"), colour: enumOf("colour") },
    forms: {
      isLocalId: localId ? (name) => localId(name) : null,
      isMediaPath: mediaPath ? (media) => mediaPath(media) : null,
      describedOnly: (value, term) => describedOnlyValues(value, `${term}.schema.json`, { byName: new Map(schemas.map((schema) => [schema.name, schema])), schemaAt }),
      // What the walks of a part by its schemas read: the open view, and the text places of a translation.
      schemaContext: { byName: new Map(schemas.map((schema) => [schema.name, schema])), schemaAt },
      ...widgetValidators(root, report),
    },
    openView: { byName: new Map(schemas.map((schema) => [schema.name, schema])), schemaAt },
    has: (term) => byTerm.has(term),
    validatorOf: (term) => {
      if (validators.has(term)) return validators.get(term);
      if (byTerm.has(term) && !unchecked.has(term)) {
        unchecked.add(term);
        report(byTerm.get(term).file, 0, "its examples and vectors go unchecked until its errors are fixed");
      }
      return undefined;
    },
  };
}

// The widget protocol's schemas that the format reads a module's and an index's widget files by, from
// widget-protocol/ beside format/: { validateBundleFile, validateHandles, validateWithdrawnBundles },
// each undefined, and reported, when its schema is not there or does not compile, so that what it
// checks goes unchecked; widget-protocol-check says what is wrong with the schema.
const WIDGET_PROTOCOL = { folder: "widget-protocol", prefix: "https://altnovatrail.github.io/spec/widget-protocol/", open: false, camelCase: ["handles.schema.json"] };
const WIDGET_SCHEMAS = { validateBundleFile: "bundle", validateHandles: "handles", validateWithdrawnBundles: "withdrawn-bundles" };

function widgetValidators(root, report) {
  const folder = path.join(root, WIDGET_PROTOCOL.folder, "schemas");
  if (!fs.existsSync(folder)) {
    report(WIDGET_PROTOCOL.folder, 0, "the widget protocol's schemas are not there: module.widgets and the withdrawn bundles of the index vectors go unchecked");
    return {};
  }
  const names = fs.readdirSync(folder).filter((name) => name.endsWith(".schema.json")).sort(byCodeUnits);
  const { validators } = compileSchemas(names.map((name) => readSchema(root, name, WIDGET_PROTOCOL)));
  for (const term of Object.values(WIDGET_SCHEMAS)) {
    if (!validators.has(term)) report(`${WIDGET_PROTOCOL.folder}/schemas/${term}.schema.json`, 0, "is not there or does not compile: what format-check reads by it goes unchecked, and widget-protocol-check says why");
  }
  return Object.fromEntries(Object.entries(WIDGET_SCHEMAS).map(([key, term]) => [key, validators.get(term)]));
}

// The rules and the layout of a module that the text lists: rules null when there is no text to
// list them, and layout null when the text has none or it has errors.
function readFormatText(root, schemas, report) {
  if (!fs.existsSync(path.join(root, README))) {
    report(README, 0, "the text of the format is missing");
    return { rules: null, layout: null };
  }
  const text = readText(fs.readFileSync(path.join(root, README), "utf8"));
  for (const { line, message } of [...text.problems, ...compareOwnRules(text.rules, schemas.has(INDEX_PART), schemas.has(VERSION_VECTOR), schemas.has(COURSE_PART), schemas.indexPinsBundles)]) report(README, line, message);
  if (!text.layoutRows) return { rules: text.rules, layout: null };
  const { layout, problems } = readLayout(text.layoutRows);
  for (const { line, message } of problems) report(README, line, message);
  const missing = layout.filter((row) => row.part !== null && !schemas.has(row.part));
  for (const row of missing) report(README, row.line, `the layout names the part ${row.part}, and there is no schemas/${row.part}.schema.json`);
  return { rules: text.rules, layout: problems.length === 0 && missing.length === 0 ? layout : null };
}

// The examples and the test vectors, each against its schema and the rules it shows or breaks, and
// the rules of the text against the folders of their vectors.
function checkCases(root, files, { rules, layout, version, schemas }, report) {
  const schemaOf = (term, file, what) => {
    if (!schemas.has(term)) report(file, 0, `no schema ${term}.schema.json for ${what}`);
    return schemas.validatorOf(term);
  };
  let waiting = false;
  const waitForLayout = () => {
    if (rules && !waiting) {
      waiting = true;
      report(README, 0, "the cases laid out as a module go unchecked until the layout of a module is fixed");
    }
  };
  const validateView = schemas.has(CANONICAL_VIEW) ? schemas.validatorOf(CANONICAL_VIEW) : undefined;
  const checkFolder = (file, rule) => {
    if (!layout) return waitForLayout();
    for (const problem of checkModuleCase(path.join(root, file), { rule, layout, validatorOf: schemas.validatorOf, version, forms: schemas.forms, validateView })) {
      report(problem.file ? `${file}/${problem.file}` : file, problem.line, problem.message);
    }
  };

  for (const { file, term, kind, folder } of files.examples) {
    if (folder) {
      checkFolder(file, null);
      continue;
    }
    const validate = schemaOf(term, file, "the examples of this term");
    for (const { line, message } of checkExample(fs.readFileSync(path.join(root, file)), { kind, term, validate, version })) report(file, line, message);
  }
  if (rules) checkRuleFolders(files, rules, report);
  for (const { file, rule, folder } of files.vectors) {
    if (folder) {
      checkFolder(file, rule);
      continue;
    }
    const part = partOf(rule);
    const validate = part === "yaml" ? undefined : schemaOf(part, file, "the vectors of this part's rule");
    for (const { line, message } of checkVector(fs.readFileSync(path.join(root, file)), { rule, validate, version })) report(file, line, message);
  }
  for (const { file, term } of files.openViews) {
    if (!layout) {
      waitForLayout();
      continue;
    }
    if (!layout.some((row) => row.part === term)) {
      report(file, 0, `${term} is no part of the layout of a module: a vector of the open view is of a part`);
      continue;
    }
    const read = (name) => fs.readFileSync(path.join(root, file, name));
    const digestBytes = openViewFilesOf(term).includes(DIGEST_FILE) ? read(DIGEST_FILE) : undefined;
    for (const problem of checkOpenView(read("part.yaml"), read("open-view.yaml"), { term, validate: schemas.validatorOf(term), version, openView: schemas.openView, digestBytes })) {
      report(`${file}/${problem.file}`, problem.line, problem.message);
    }
  }
  checkVerdicts(root, files, schemas, report);
  checkLeaks(root, files, schemas, report);
  checkSceneKeys(root, files, schemas, report);
  checkMarks(root, files, schemas, report);
  checkChecks(root, files, schemas, report);
  checkTaps(root, files, schemas, report);
  checkRandom(root, files, schemas, report);
  checkTemplates(root, files, schemas, report);
  checkTiers(root, files, schemas, report);
  checkPages(root, files, schemas, report);
  checkPackages(root, files, { layout, version, schemas }, report, waitForLayout);
  checkTranslations(root, files, { layout, schemas }, report, waitForLayout);
  for (const kind of REFUSAL_VECTORS) checkRefusalVectors(root, files, { rules, layout, version, schemas }, report, waitForLayout, kind);
}

// The vectors whose cases are refusals by rules of their own: of the module index, by the index
// built of each release, and of versions of a module, by the comparison of versions. Each case against the rules of a whole module, the schema of such vectors and what its
// check computes; and each rule of the kind that the text lists with a refusal among them, and each
// refusal with its rule in the text.
const REFUSAL_VECTORS = [
  { files: "indexes", folder: INDEXES, part: INDEX_PART, schema: INDEX_VECTOR, file: INDEX_FILE, what: "the module index", check: checkIndexVector },
  { files: "versions", folder: VERSIONS, part: VERSION_PART, schema: VERSION_VECTOR, file: VERSION_FILE, what: "versions of a module", check: checkVersionVector },
];

function checkRefusalVectors(root, files, { rules, layout, version, schemas }, report, waitForLayout, kind) {
  const cases = files[kind.files];
  const listed = (rules ?? []).filter((rule) => partOf(rule.id) === kind.part);
  const refused = new Set();
  if (cases.length) {
    if (!schemas.has(kind.schema)) report(`format/vectors/${kind.folder}`, 0, `no schema ${kind.schema}.schema.json for the vectors of ${kind.what}`);
    else if (!layout) waitForLayout();
    else {
      const validate = schemas.validatorOf(kind.schema);
      for (const { file } of cases) {
        const { problems, refusal } = kind.check(path.join(root, file), { layout, validatorOf: schemas.validatorOf, version, forms: schemas.forms, validate });
        for (const problem of problems) report(`${file}/${problem.file}`, problem.line, problem.message);
        if (refusal === undefined) continue;
        refused.add(refusal);
        if (rules && !listed.some((rule) => rule.id === refusal)) report(`${file}/${kind.file}`, 0, `format/README.md lists no rule ${refusal}`);
      }
    }
  }
  if (!cases.length || (schemas.has(kind.schema) && layout)) {
    for (const rule of listed) if (!refused.has(rule.id)) report(README, rule.line, `${rule.id} has no refusal among the vectors of ${kind.what} in format/vectors/${kind.folder}/`);
  }
}

function checkTiers(root, files, schemas, report) {
  if (!files.tiers.length) return;
  if (!schemas.has(TIER_VECTOR)) {
    report(`format/vectors/${TIERS}`, 0, `no schema ${TIER_VECTOR}.schema.json for the vectors of tiers`);
    return;
  }
  const validate = schemas.validatorOf(TIER_VECTOR);
  for (const { file } of files.tiers) {
    for (const { line, message } of checkTierVector(fs.readFileSync(path.join(root, file)), { validate })) report(file, line, message);
  }
}

// The vectors of the page against the page that format/page.yaml lays out.
function checkPages(root, files, schemas, report) {
  if (!files.pages.length) return;
  if (!schemas.has(PAGE_VECTOR)) {
    report(`format/vectors/${PAGES}`, 0, `no schema ${PAGE_VECTOR}.schema.json for the vectors of the page`);
    return;
  }
  if (!hasPage()) {
    report(`format/vectors/${PAGES}`, 0, "the vectors of the page are laid out by format/page.yaml, which this run has not");
    return;
  }
  const validate = schemas.validatorOf(PAGE_VECTOR);
  for (const { file } of files.pages) {
    for (const { line, message } of checkPageVector(fs.readFileSync(path.join(root, file)), { validate })) report(file, line, message);
  }
}

// The vectors of translations: each of a part of the layout of a module, against what its
// translation gives.
function checkTranslations(root, files, { layout, schemas }, report, waitForLayout) {
  if (!files.translations.length) return;
  if (!layout) return waitForLayout();
  for (const { file, term } of files.translations) {
    if (!layout.some((row) => row.part === term)) {
      report(file, 0, `${term} is no part of the layout of a module: a vector of translations is of a part`);
      continue;
    }
    const [part, translation, translated] = TRANSLATION_FILES.map((name) => fs.readFileSync(path.join(root, file, name)));
    for (const problem of checkTranslationVector(part, translation, translated, { term, validate: schemas.validatorOf(term), ctx: schemas.forms.schemaContext })) {
      report(`${file}/${problem.file}`, problem.line, problem.message);
    }
  }
}

// The vectors of packages: each case's module against the rules of a whole module too.
function checkPackages(root, files, { layout, version, schemas }, report, waitForLayout) {
  if (!files.packages.length) return;
  if (!schemas.has(PACKAGE_VECTOR)) {
    report(`format/vectors/${PACKAGES}`, 0, `no schema ${PACKAGE_VECTOR}.schema.json for the vectors of packages`);
    return;
  }
  if (!layout) return waitForLayout();
  const validate = schemas.validatorOf(PACKAGE_VECTOR);
  for (const { file } of files.packages) {
    for (const problem of checkPackageVector(path.join(root, file), { layout, validatorOf: schemas.validatorOf, version, forms: schemas.forms, validate })) {
      report(`${file}/${problem.file}`, problem.line, problem.message);
    }
  }
}

function checkLeaks(root, files, schemas, report) {
  if (!files.leaks.length) return;
  if (!schemas.has(LEAK_VECTOR)) {
    report(`format/vectors/${LEAKS}`, 0, `no schema ${LEAK_VECTOR}.schema.json for the vectors of the leak check`);
    return;
  }
  const validate = schemas.validatorOf(LEAK_VECTOR);
  for (const { file } of files.leaks) {
    for (const { line, message } of checkLeakVector(fs.readFileSync(path.join(root, file)), { validate })) report(file, line, message);
  }
}

function checkSceneKeys(root, files, schemas, report) {
  if (!files.sceneKeys.length) return;
  if (!schemas.has(SCENE_KEY_VECTOR)) {
    report(`format/vectors/${SCENE_KEYS}`, 0, `no schema ${SCENE_KEY_VECTOR}.schema.json for the vectors of the mapping of a scene's key`);
    return;
  }
  const validate = schemas.validatorOf(SCENE_KEY_VECTOR);
  for (const { file } of files.sceneKeys) {
    for (const { line, message } of checkSceneKeyVector(fs.readFileSync(path.join(root, file)), { validate })) report(file, line, message);
  }
}

function checkChecks(root, files, schemas, report) {
  if (!files.checks.length) return;
  if (!schemas.has(CHECK_VECTOR)) {
    report(`format/vectors/${CHECKS}`, 0, `no schema ${CHECK_VECTOR}.schema.json for the vectors of checks`);
    return;
  }
  const validate = schemas.validatorOf(CHECK_VECTOR);
  for (const { file } of files.checks) {
    for (const { line, message } of checkCheckVector(fs.readFileSync(path.join(root, file)), { validate })) report(file, line, message);
  }
}

function checkTaps(root, files, schemas, report) {
  if (!files.taps.length) return;
  if (!schemas.has(TAP_VECTOR)) {
    report(`format/vectors/${TAPS}`, 0, `no schema ${TAP_VECTOR}.schema.json for the vectors of taps`);
    return;
  }
  const validate = schemas.validatorOf(TAP_VECTOR);
  for (const { file } of files.taps) {
    for (const { line, message } of checkTapVector(fs.readFileSync(path.join(root, file)), { validate })) report(file, line, message);
  }
}

function checkMarks(root, files, schemas, report) {
  if (!files.marks.length) return;
  if (!schemas.has(MARK_VECTOR)) {
    report(`format/vectors/${MARKS}`, 0, `no schema ${MARK_VECTOR}.schema.json for the vectors of the reading of marks`);
    return;
  }
  const validate = schemas.validatorOf(MARK_VECTOR);
  for (const { file } of files.marks) {
    for (const { line, message } of checkMarkVector(fs.readFileSync(path.join(root, file)), { validate })) report(file, line, message);
  }
}

function checkRandom(root, files, schemas, report) {
  if (!files.random.length) return;
  if (!schemas.has(RANDOM_VECTOR)) {
    report(`format/vectors/${RANDOM}`, 0, `no schema ${RANDOM_VECTOR}.schema.json for the vectors of the generator`);
    return;
  }
  const validate = schemas.validatorOf(RANDOM_VECTOR);
  for (const { file } of files.random) {
    for (const { line, message } of checkRandomVector(fs.readFileSync(path.join(root, file)), { validate })) report(file, line, message);
  }
}

// The vectors of templates: the rules of a task hold on every instance too.
function checkTemplates(root, files, schemas, report) {
  if (!files.templates.length) return;
  if (!schemas.has(TEMPLATE_VECTOR)) {
    report(`format/vectors/${TEMPLATES}`, 0, `no schema ${TEMPLATE_VECTOR}.schema.json for the vectors of templates`);
    return;
  }
  const validate = schemas.validatorOf(TEMPLATE_VECTOR);
  const validateTask = schemas.validatorOf(TASK);
  for (const { file } of files.templates) {
    for (const { line, message } of checkTemplateVector(fs.readFileSync(path.join(root, file)), { validate, validateTask, openView: schemas.openView })) report(file, line, message);
  }
}

// The vectors of verdicts: a folder for each check kind of the task's schema that gives verdicts,
// with its cases, and no other folder. A kind that format-check cannot compute is named at the task's schema.
function checkVerdicts(root, files, schemas, report) {
  const kinds = schemas.checkKinds;
  const schemaFile = `format/schemas/${TASK}.schema.json`;
  if (!kinds) {
    if (files.verdictFolders.length) report(`format/vectors/${VERDICTS}`, 0, `${schemaFile} names no check kinds in $defs/check/properties/kind: the vectors of verdicts go unchecked`);
    return;
  }
  const folderOf = (kind) => kind.replaceAll("_", "-");
  const withCases = new Set(files.verdicts.map((vector) => vector.kind));
  for (const kind of kinds) {
    if (!VERDICT_KINDS.includes(kind)) report(schemaFile, 0, `format-check computes no verdict of the check kind ${kind}: tools/format-check/verdicts.mjs has to`);
    else if (!withCases.has(folderOf(kind))) report(schemaFile, 0, `the check kind ${kind} has no vectors of verdicts in format/vectors/${VERDICTS}/${folderOf(kind)}/`);
  }
  const verdictKinds = new Map(kinds.filter((kind) => VERDICT_KINDS.includes(kind)).map((kind) => [folderOf(kind), kind]));
  for (const folder of files.verdictFolders) {
    if (!verdictKinds.has(folder.kind)) report(folder.file, 0, `no check kind of ${schemaFile} that gives verdicts is ${folder.kind}`);
  }
  if (!files.verdicts.length) return;
  if (!schemas.has(VERDICT_VECTOR)) {
    report(`format/vectors/${VERDICTS}`, 0, `no schema ${VERDICT_VECTOR}.schema.json for the vectors of verdicts`);
    return;
  }
  const validate = schemas.validatorOf(VERDICT_VECTOR);
  for (const { file, kind } of files.verdicts) {
    if (!verdictKinds.has(kind)) continue;
    for (const { line, message } of checkVerdictVector(fs.readFileSync(path.join(root, file)), { kind: verdictKinds.get(kind), validate })) report(file, line, message);
  }
}

// Each rule the text lists has vectors, and each folder of vectors has its rule in the text. A rule
// of the module index has its vectors among those of the index, and a rule of versions among those of
// versions, which checkRefusalVectors counts.
function checkRuleFolders(files, rules, report) {
  const listed = new Set(rules.map((rule) => rule.id));
  const withVectors = new Set(files.vectors.map((vector) => vector.rule));
  for (const rule of rules) {
    if (!OWN_VECTORS.includes(partOf(rule.id)) && !withVectors.has(rule.id)) report(README, rule.line, `${rule.id} has no test vectors in format/vectors/rules/${rule.id}/`);
  }
  for (const folder of files.ruleFolders) {
    if (!listed.has(folder.rule)) report(folder.file, 0, `format/README.md lists no rule ${folder.rule}`);
  }
}

// The files of format/ by the layout of the format text, and an error for each one outside it. A
// case is a file, <case>.yaml, or a folder laid out as a module, <case>/: an example of a whole
// module is a folder, a case of a YAML rule a file, and a case of a rule of a whole module a folder.
function readFiles(root, report) {
  const files = { schemas: [], examples: [], vectors: [], ruleFolders: [], openViews: [], verdicts: [], verdictFolders: [], leaks: [], sceneKeys: [], marks: [], checks: [], taps: [], random: [], templates: [], tiers: [], pages: [], packages: [], indexes: [], versions: [], translations: [] };
  if (!fs.existsSync(path.join(root, "format"))) {
    report("format", 0, "there is no format/");
    return files;
  }
  const at = { root, report, files };
  for (const entry of entriesOf(root, "format")) {
    if (entry.isFile && (entry.name === "README.md" || entry.name === "VERSION" || entry.file === PAGE_FILE || entry.file === AREAS_FILE || entry.file === ICONS_FILE || entry.file === ANCHOR_TITLES_FILE)) continue;
    if (!entry.isFolder) report(entry.file, 0, UNKNOWN);
    else if (entry.name === "schemas") readSchemaFiles(at, entry.file);
    else if (entry.name === "examples") readExampleFiles(at, entry.file);
    else if (entry.name === "vectors") readVectorFiles(at, entry.file);
    else report(entry.file, 0, UNKNOWN);
  }
  return files;
}

function entriesOf(root, dir) {
  return listFolder(path.join(root, dir)).map((entry) => ({ name: entry.name, file: `${dir}/${entry.name}`, isFile: entry.isFile(), isFolder: entry.isDirectory() }));
}

function readSchemaFiles({ root, report, files }, dir) {
  for (const schema of entriesOf(root, dir)) {
    if (schema.isFile && isSchemaName(schema.name)) files.schemas.push(schema.name);
    else report(schema.file, 0, `a schema is <term>.schema.json, its term in kebab-case; ${UNKNOWN}`);
  }
}

function readExampleFiles(at, dir) {
  const { root, report, files } = at;
  for (const term of entriesOf(root, dir)) {
    if (!term.isFolder || !isKebabCase(term.name)) {
      report(term.file, 0, `examples are in examples/<term>/, its term in kebab-case; ${UNKNOWN}`);
      continue;
    }
    for (const kind of entriesOf(root, term.file)) {
      const add = (file, folder) => files.examples.push({ file, term: term.name, kind: kind.name, folder });
      if (!kind.isFolder || (kind.name !== "valid" && kind.name !== "invalid")) report(kind.file, 0, `examples are in valid/ or invalid/; ${UNKNOWN}`);
      else if (term.name !== MODULE) readCases(at, kind.file, { onlyFile: `a case is <case>.yaml: an example laid out as a module is in examples/${MODULE}/valid/` }, add);
      else if (kind.name === "valid") readCases(at, kind.file, { onlyFolder: "an example of a whole module is a folder laid out as a module, <case>/" }, add);
      else report(kind.file, 0, "a whole module has no invalid examples: a module that breaks a rule of a whole module is a test vector of that rule");
    }
  }
}

function readVectorFiles(at, dir) {
  const { root, report, files } = at;
  for (const kind of entriesOf(root, dir)) {
    if (kind.isFolder && kind.name === OPEN_VIEW) {
      readOpenViewFiles(at, kind.file);
      continue;
    }
    if (kind.isFolder && kind.name === TRANSLATIONS) {
      readTranslationFiles(at, kind.file);
      continue;
    }
    if (kind.isFolder && kind.name === VERDICTS) {
      readVerdictFiles(at, kind.file);
      continue;
    }
    if (kind.isFolder && kind.name === LEAKS) {
      readCases(at, kind.file, { onlyFile: "a vector of the leak check is a file, <case>.yaml" }, (file) => at.files.leaks.push({ file }));
      continue;
    }
    if (kind.isFolder && kind.name === SCENE_KEYS) {
      readCases(at, kind.file, { onlyFile: "a vector of the mapping of a scene's key is a file, <case>.yaml" }, (file) => at.files.sceneKeys.push({ file }));
      continue;
    }
    if (kind.isFolder && kind.name === MARKS) {
      readCases(at, kind.file, { onlyFile: "a vector of the reading of marks is a file, <case>.yaml" }, (file) => at.files.marks.push({ file }));
      continue;
    }
    if (kind.isFolder && kind.name === CHECKS) {
      readCases(at, kind.file, { onlyFile: "a vector of checks is a file, <case>.yaml" }, (file) => at.files.checks.push({ file }));
      continue;
    }
    if (kind.isFolder && kind.name === TAPS) {
      readCases(at, kind.file, { onlyFile: "a vector of taps is a file, <case>.yaml" }, (file) => at.files.taps.push({ file }));
      continue;
    }
    if (kind.isFolder && kind.name === RANDOM) {
      readCases(at, kind.file, { onlyFile: "a vector of the generator is a file, <case>.yaml" }, (file) => at.files.random.push({ file }));
      continue;
    }
    if (kind.isFolder && kind.name === TEMPLATES) {
      readCases(at, kind.file, { onlyFile: "a vector of templates is a file, <case>.yaml" }, (file) => at.files.templates.push({ file }));
      continue;
    }
    if (kind.isFolder && kind.name === TIERS) {
      readCases(at, kind.file, { onlyFile: "a vector of tiers is a file, <case>.yaml" }, (file) => at.files.tiers.push({ file }));
      continue;
    }
    if (kind.isFolder && kind.name === PAGES) {
      readCases(at, kind.file, { onlyFile: "a vector of the page is a file, <case>.yaml" }, (file) => at.files.pages.push({ file }));
      continue;
    }
    if (kind.isFolder && kind.name === PACKAGES) {
      readPackageFiles(at, kind.file);
      continue;
    }
    if (kind.isFolder && kind.name === INDEXES) {
      readFolderCases(at, kind.file, { into: "indexes", what: "the module index", folders: [INDEX_MODULES], held: [INDEX_FILE] });
      continue;
    }
    if (kind.isFolder && kind.name === VERSIONS) {
      readFolderCases(at, kind.file, { into: "versions", what: "versions of a module", folders: [VERSION_MODULE, VERSION_PUBLISHED], held: [VERSION_FILE] });
      continue;
    }
    if (!kind.isFolder || kind.name !== "rules") {
      report(kind.file, 0, UNKNOWN);
      continue;
    }
    for (const folder of entriesOf(root, kind.file)) {
      if (!folder.isFolder || !isRuleId(folder.name)) {
        report(folder.file, 0, `vectors of a rule are in rules/<part>.<name>/, in kebab-case; ${UNKNOWN}`);
        continue;
      }
      if (partOf(folder.name) === INDEX_PART) {
        report(folder.file, 0, `a rule of the module index refuses to build an index: its vectors are refusals among the vectors of the index, in vectors/${INDEXES}/`);
        continue;
      }
      if (partOf(folder.name) === VERSION_PART) {
        report(folder.file, 0, `a rule of versions of a module refuses a new version: its vectors are refusals among the vectors of versions, in vectors/${VERSIONS}/`);
        continue;
      }
      files.ruleFolders.push({ file: folder.file, rule: folder.name });
      const add = (file, isFolder) => files.vectors.push({ file, rule: folder.name, folder: isFolder });
      const part = partOf(folder.name);
      const only = { yaml: { onlyFile: "a case of a YAML rule is a file, <case>.yaml: the rule is a file's" }, [MODULE]: { onlyFolder: "a case of a rule of a whole module is a folder laid out as a module, <case>/" } };
      const onlyFolders = {
        ...Object.fromEntries(REFERENCE_RULES.map((rule) => [rule, { onlyFolder: `a case of ${rule} is a folder laid out as a module, <case>/: the rule spans the parts of a module` }])),
        [LESSON_LEAKS]: { onlyFolder: `a case of ${LESSON_LEAKS} is a folder laid out as a module, <case>/: the rule spans a lesson and its tasks` },
        ...Object.fromEntries(SCENE_VECTORS_RULES.map((rule) => [rule, { onlyFolder: `a case of ${rule} is a folder laid out as a module, <case>/: the rule spans a task and its scene vectors` }])),
        [KNOWN_SKILLS]: { onlyFolder: `a case of ${KNOWN_SKILLS} is a folder laid out as a module, <case>/: the rule spans a reading list and the skill graph` },
      };
      readCases(at, folder.file, onlyFolders[folder.name] ?? only[part] ?? {}, add);
    }
  }
}

function readOpenViewFiles({ root, report, files }, dir) {
  for (const term of entriesOf(root, dir)) {
    if (!term.isFolder || !isKebabCase(term.name)) {
      report(term.file, 0, `vectors of the open view are in open-view/<part>/<case>/, the part in kebab-case; ${UNKNOWN}`);
      continue;
    }
    for (const entry of entriesOf(root, term.file)) {
      if (!entry.isFolder || !isKebabCase(entry.name)) {
        report(entry.file, 0, `a vector of the open view is a folder <case>/, its name in kebab-case; ${UNKNOWN}`);
        continue;
      }
      const names = entriesOf(root, entry.file);
      const held = names.filter((name) => name.isFile).map((name) => name.name);
      const wanted = openViewFilesOf(term.name);
      const fits = names.length === wanted.length && wanted.every((name) => held.includes(name));
      if (fits) files.openViews.push({ file: entry.file, term: term.name });
      else report(entry.file, 0, `a vector of the open view of ${term.name} holds ${wanted.slice(0, -1).join(", ")} and ${wanted.at(-1)}, and nothing else`);
    }
  }
}

function readTranslationFiles({ root, report, files }, dir) {
  for (const term of entriesOf(root, dir)) {
    if (!term.isFolder || !isKebabCase(term.name)) {
      report(term.file, 0, `vectors of translations are in translations/<part>/<case>/, the part in kebab-case; ${UNKNOWN}`);
      continue;
    }
    for (const entry of entriesOf(root, term.file)) {
      const names = entry.isFolder ? entriesOf(root, entry.file) : [];
      const fits = entry.isFolder && isKebabCase(entry.name) && names.length === TRANSLATION_FILES.length && TRANSLATION_FILES.every((name) => names.some((held) => held.isFile && held.name === name));
      if (fits) files.translations.push({ file: entry.file, term: term.name });
      else report(entry.file, 0, `a vector of translations is a folder <case>/, its name in kebab-case, that holds ${TRANSLATION_FILES.join(", ")}, and nothing else`);
    }
  }
}

function readPackageFiles({ root, report, files }, dir) {
  for (const entry of entriesOf(root, dir)) {
    if (!entry.isFolder || !isKebabCase(entry.name)) {
      report(entry.file, 0, `a vector of packages is a folder <case>/, its name in kebab-case; ${UNKNOWN}`);
      continue;
    }
    const names = entriesOf(root, entry.file);
    const fits = names.length === 2 && names.some((name) => name.isFolder && name.name === PACKAGE_MODULE) && names.some((name) => name.isFile && name.name === PACKAGE_FILE);
    if (fits) files.packages.push({ file: entry.file });
    else report(entry.file, 0, `a vector of packages holds the folder ${PACKAGE_MODULE}/ and ${PACKAGE_FILE}, and nothing else`);
  }
}

// The cases of a kind of vectors that are folders, each holding the folders and the files that names
// it, and nothing else, into files[into].
function readFolderCases({ root, report, files }, dir, { into, what, folders, held }) {
  for (const entry of entriesOf(root, dir)) {
    if (!entry.isFolder || !isKebabCase(entry.name)) {
      report(entry.file, 0, `a vector of ${what} is a folder <case>/, its name in kebab-case; ${UNKNOWN}`);
      continue;
    }
    const names = entriesOf(root, entry.file);
    const has = (name, isFolder) => names.some((entry) => entry.name === name && (isFolder ? entry.isFolder : entry.isFile));
    const fits = names.length === folders.length + held.length && folders.every((name) => has(name, true)) && held.every((name) => has(name, false));
    if (fits) files[into].push({ file: entry.file });
    else report(entry.file, 0, `a vector of ${what} holds ${folders.length === 1 ? "the folder" : "the folders"} ${folders.map((name) => `${name}/`).join(" and ")} and ${held.join(" and ")}, and nothing else`);
  }
}

function readVerdictFiles(at, dir) {
  const { root, report, files } = at;
  for (const kind of entriesOf(root, dir)) {
    if (!kind.isFolder || !isKebabCase(kind.name)) {
      report(kind.file, 0, `vectors of verdicts are in verdicts/<kind>/<case>.yaml, the kind in kebab-case; ${UNKNOWN}`);
      continue;
    }
    files.verdictFolders.push({ file: kind.file, kind: kind.name });
    readCases(at, kind.file, { onlyFile: "a vector of verdicts is a file, <case>.yaml" }, (file) => files.verdicts.push({ file, kind: kind.name }));
  }
}

// The cases in dir: files <case>.yaml, unless onlyFolder says why a file is none there, and folders
// <case>/, unless onlyFile says why a folder is none; each name in kebab-case.
function readCases({ root, report }, dir, { onlyFile, onlyFolder }, add) {
  for (const entry of entriesOf(root, dir)) {
    const isFileCase = entry.isFile && entry.name.endsWith(".yaml") && isKebabCase(entry.name.slice(0, -".yaml".length));
    const isFolderCase = entry.isFolder && isKebabCase(entry.name);
    if (isFileCase) {
      if (onlyFolder) report(entry.file, 0, onlyFolder);
      else add(entry.file, false);
    } else if (isFolderCase) {
      if (onlyFile) report(entry.file, 0, onlyFile);
      else add(entry.file, true);
    } else if (onlyFile) report(entry.file, 0, `a case is <case>.yaml, its name in kebab-case; ${UNKNOWN}`);
    else if (onlyFolder) report(entry.file, 0, `a case is a folder <case>/, its name in kebab-case; ${UNKNOWN}`);
    else report(entry.file, 0, `a case is <case>.yaml, or a folder <case>/ laid out as a module, its name in kebab-case; ${UNKNOWN}`);
  }
}

if (isMain(import.meta.url)) {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
  const { errors, stats } = checkFormat(root);
  for (const { file, line, message } of errors) console.log(`${file}:${line}: ${message}`);
  if (errors.length) {
    console.log(`format-check: ${errors.length} error${errors.length === 1 ? "" : "s"}`);
    process.exitCode = 1;
  } else {
    console.log(`format-check: ok — ${stats.schemas} schemas, ${stats.examples} examples, ${stats.vectors} vectors of ${stats.rules} rules, ${stats.openViews} vectors of the open view, ${stats.verdicts} vectors of verdicts, ${stats.leaks} vectors of the leak check, ${stats.sceneKeys} vectors of the mapping of a scene's key, ${stats.marks} vectors of the reading of marks, ${stats.checks} vectors of checks, ${stats.taps} vectors of taps, ${stats.random} vectors of the generator, ${stats.templates} vectors of templates, ${stats.tiers} vectors of tiers, ${stats.pages} vectors of the page, ${stats.packages} vectors of packages, ${stats.indexes} vectors of the module index, ${stats.versions} vectors of versions of a module, ${stats.translations} vectors of translations`);
  }
}
