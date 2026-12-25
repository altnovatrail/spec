// The module index: the entry of a package and of a course, the build of an index from the index of
// the release before, and the rules that refuse a build; and the rule of a course.

import { test } from "node:test";
import assert from "node:assert/strict";
import { BUNDLES_NOT_WITHDRAWN, COURSE_ID, COURSE_LANGUAGES, COURSE_MODULES, COURSE_VERSION_ABOVE, ENTRIES_KEPT, KNOWN_WITHDRAWALS, ONE_COURSE, ONE_PACKAGE, TASKS_NOT_WITHDRAWN, VERSION_ABOVE, bundlesOf, entryOf, indexFormProblems, indexOf, teachesOf, unreadablePrevious } from "../index.mjs";
import { COURSE_GRADES, COURSE_TRANSLATIONS, courseBreaches, courseLanguagesOf } from "../course.mjs";

const skill = (teaches) => (teaches ? { title: "A skill", assessability: "verdict", teaches } : { title: "A skill", assessability: "verdict" });
// A package as packageOf builds it, as far as the index reads it: its manifest in English, unless
// server gives one.
const ENGLISH = { languages: { explanation: "en" } };
const built = (id, version, digest, server = {}, device = {}) => ({ server: { manifest: ENGLISH, ...server }, device, inventory: { module_format_version: "0.1", id, version }, digest });
// A package that pins the bundles given, one widget kind for each.
const pinning = (id, version, digest, bundles) => built(id, version, digest, {}, { widgets: Object.fromEntries(bundles.map((bundle, at) => [`kind_${at}`, { bundle: { digest: bundle, size: 1 } }])) });
const A = "sha256:" + "a".repeat(64);
const B = "sha256:" + "b".repeat(64);
const C = "sha256:" + "c".repeat(64);

test("a version teaches each anchor skill that a skill of its graph teaches, once, in the order of code units", () => {
  assert.deepEqual(teachesOf({}), []);
  assert.deepEqual(teachesOf({ skill_graph: { skills: { a: skill() } } }), []);
  const view = { skill_graph: { skills: { a: skill(["core.times"]), b: skill(["core.division", "core.times"]), c: skill() } } };
  assert.deepEqual(teachesOf(view), ["core.division", "core.times"]);
});

test("an entry names the package's format version, its digest and the release, and teaches when it teaches", () => {
  assert.deepEqual(entryOf(built("example/a", "0.1.0", A), "v0.1.0"), { module_format_version: "0.1", package_digest: A, release: "v0.1.0" });
  const teaching = built("example/a", "0.1.0", A, { skill_graph: { skills: { a: skill(["core.times"]) } } });
  assert.deepEqual(entryOf(teaching, "v0.2.0").teaches, ["core.times"]);
});

test("the first release gives each of its packages an entry that names it", () => {
  const { index, breaches } = indexOf({ version: "0.1", packages: [built("example/a", "0.1.0", A), built("example/b", "0.1.0", B)], release: "v0.1.0" });
  assert.deepEqual(breaches, []);
  assert.deepEqual(index, {
    module_format_version: "0.1",
    modules: { "example/a": { "0.1.0": { module_format_version: "0.1", package_digest: A, release: "v0.1.0" } }, "example/b": { "0.1.0": { module_format_version: "0.1", package_digest: B, release: "v0.1.0" } } },
  });
});

test("a later release keeps every entry, a package built again among them, and adds its new versions", () => {
  const first = indexOf({ version: "0.1", packages: [built("example/a", "0.1.0", A)], release: "v0.1.0" }).index;
  const before = structuredClone(first);
  const { index, breaches } = indexOf({ version: "0.1", previous: first, packages: [built("example/a", "0.1.0", A), built("example/a", "0.2.0", B)], release: "v0.2.0" });
  assert.deepEqual(breaches, []);
  assert.equal(index.modules["example/a"]["0.1.0"].release, "v0.1.0");
  assert.equal(index.modules["example/a"]["0.2.0"].release, "v0.2.0");
  assert.deepEqual(first, before);
});

test("a withdrawal marks a version with its reason, the release's own among them, and naming it again changes nothing", () => {
  const first = indexOf({ version: "0.1", packages: [built("example/a", "0.1.0", A)], release: "v0.1.0", withdrawals: { "example/a": { "0.1.0": "wrong_key" } } });
  assert.deepEqual(first.breaches, []);
  assert.deepEqual(first.index.modules["example/a"]["0.1.0"].withdrawn, "wrong_key");
  const again = indexOf({ version: "0.1", previous: first.index, packages: [built("example/a", "0.1.0", A)], release: "v0.2.0", withdrawals: { "example/a": { "0.1.0": "wrong_key" } } });
  assert.deepEqual(again, { index: first.index, breaches: [] });
});

test("each rule of the index refuses the build that breaks it, and names the version", () => {
  const first = indexOf({ version: "0.1", packages: [built("example/a", "0.1.0", A)], release: "v0.1.0", withdrawals: { "example/a": { "0.1.0": "wrong_key" } } }).index;
  const rulesOf = (breaches) => breaches.map((breach) => breach.rule);
  const republished = indexOf({ version: "0.1", previous: first, packages: [built("example/a", "0.1.0", B)], release: "v0.2.0" }).breaches;
  assert.deepEqual(rulesOf(republished), [ONE_PACKAGE]);
  assert.match(republished[0].message, /names the package sha256:a+ of example\/a 0\.1\.0, and the release builds sha256:b+/);
  const twice = indexOf({ version: "0.1", packages: [built("example/b", "0.1.0", B), built("example/b", "0.1.0", C), built("example/b", "0.1.0", B)], release: "v0.1.0" }).breaches;
  assert.deepEqual(rulesOf(twice), [ONE_PACKAGE]);
  assert.match(twice[0].message, /two packages of example\/b 0\.1\.0/);
  const unknown = indexOf({ version: "0.1", previous: first, packages: [built("example/a", "0.1.0", A)], release: "v0.2.0", withdrawals: { "example/a": { "0.2.0": "answer_leak" }, "example/b": { "0.1.0": "answer_leak" } } }).breaches;
  assert.deepEqual(rulesOf(unknown), [KNOWN_WITHDRAWALS, KNOWN_WITHDRAWALS]);
  const reason = indexOf({ version: "0.1", previous: first, packages: [built("example/a", "0.1.0", A)], release: "v0.2.0", withdrawals: { "example/a": { "0.1.0": "answer_leak" } } }).breaches;
  assert.deepEqual(rulesOf(reason), [ENTRIES_KEPT]);
  assert.match(reason[0].message, /withdrawn for wrong_key, and the release withdraws it for answer_leak/);
  // A version of a module that left, which the new index no longer names, is withdrawn by no release.
  assert.deepEqual(rulesOf(indexOf({ version: "0.1", previous: first, packages: [built("example/b", "0.1.0", B)], release: "v0.2.0", withdrawals: { "example/a": { "0.1.0": "wrong_key" } } }).breaches), [KNOWN_WITHDRAWALS]);
});

test("a module of which the release builds no package leaves the index with every version, and a course with no file does too", () => {
  const first = indexOf({ version: "0.1", packages: [built("example/a", "0.1.0", A), built("example/a", "0.2.0", B), built("example/b", "0.1.0", C)], courses: [course("0.1.0", [["example/b", 1]])], release: "v0.1.0" }).index;
  const before = structuredClone(first);
  const { index, breaches } = indexOf({ version: "0.1", previous: first, packages: [built("example/b", "0.1.0", C)], release: "v0.2.0" });
  assert.deepEqual(breaches, []);
  assert.deepEqual(index, { module_format_version: "0.1", modules: { "example/b": first.modules["example/b"] } });
  assert.deepEqual(first, before);
  // A course that names a module that left, and stays, breaks the rule of its modules.
  const kept = indexOf({ version: "0.1", previous: first, packages: [built("example/a", "0.2.0", B)], courses: [course("0.1.0", [["example/b", 1]])], release: "v0.2.0" });
  assert.deepEqual(kept.breaches.map((breach) => breach.rule), [COURSE_MODULES]);
});

test("an index names the format version in VERSION, its previous one no later, and lists teaches in the order of code units", () => {
  const index = { module_format_version: "0.2", modules: { "example/a": { "0.1.0": { teaches: ["core.times", "core.division"] }, "0.2.0": { teaches: ["core.division", "core.times"] } } } };
  assert.deepEqual(indexFormProblems(index, "0.1"), [
    "the index names the format version 0.2: it names 0.1, as format/VERSION has it",
    "the teaches of example/a 0.1.0 are not in the order of code units: core.division, core.times",
  ]);
  assert.deepEqual(indexFormProblems({ module_format_version: "0.1", modules: {} }, null), []);
  assert.deepEqual(indexFormProblems({ module_format_version: "0.9", modules: {} }, "1.0", true), []);
  assert.deepEqual(indexFormProblems({ module_format_version: "1.0", modules: {} }, "1.1", true), []);
  assert.deepEqual(indexFormProblems({ module_format_version: "1.1", modules: {} }, "1.0", true), ["the index names the format version 1.1, newer than 1.0, which format/VERSION has"]);
  assert.deepEqual(indexFormProblems({ module_format_version: "2.0", modules: {} }, "1.3", true), ["the index names the format version 2.0, newer than 1.3, which format/VERSION has"]);
});

// A release whose previous index the build cannot read fails, by no rule (В31 module-kit).
test("the build reads no previous index of a later format version, nor one that the schema of its own refuses", () => {
  const packages = [built("example/a", "0.2.0", B)];
  const previous = (version, extra = {}) => ({ module_format_version: version, modules: { "example/a": { "0.1.0": { module_format_version: "0.1", package_digest: A, release: "v0.1.0" } } }, ...extra });
  // The schema of the module index, as far as these cases need: no member it does not know.
  const validate = (index) => Object.keys(index).every((member) => member === "module_format_version" || member === "modules");
  for (const version of ["0.2", "1.0"]) {
    const { index, breaches, failure } = indexOf({ version: "0.1", previous: previous(version), packages, release: "v0.2.0", validate });
    assert.equal(index, undefined);
    assert.deepEqual(breaches, []);
    assert.equal(failure, `the previous index was built by the format version ${version}, later than 0.1, by which the release builds`);
  }
  // The version comes first: an index of a later version is named so, not by what that version added.
  assert.match(unreadablePrevious(previous("0.2", { registry: {} }), "0.1", validate), /format version 0\.2, later than 0\.1/);
  assert.equal(unreadablePrevious(previous("0.1", { registry: {} }), "0.1", validate), "the previous index is not valid against the schema of the module index of the format version 0.1");
  assert.equal(indexOf({ version: "0.1", previous: previous("0.1", { registry: {} }), packages, release: "v0.2.0", validate }).index, undefined);
  for (const [version, built] of [["0.1", "0.1"], ["0.1", "0.2"], ["0.9", "1.0"]]) assert.equal(unreadablePrevious(previous(version), built, validate), undefined, `${version} by ${built}`);
  assert.deepEqual(indexOf({ version: "0.2", previous: previous("0.1"), packages, release: "v0.2.0", validate }).breaches, []);
  // With format/VERSION unread, no version is later: the missing VERSION is the error, not this.
  assert.equal(unreadablePrevious(previous("0.3"), null), undefined);
  assert.deepEqual(indexFormProblems(previous("0.3"), null, true), []);
});

test("a version new in the release stands above every version of its module in the previous index, withdrawn ones too", () => {
  const previous = indexOf({ version: "0.1", packages: [built("example/a", "0.9.0", A), built("example/a", "1.10.0", B)], release: "v0.1.0" }).index;
  // Above every published version, by its numbers: 1.10.1 is above 1.10.0, and 1.9.0 is not.
  assert.deepEqual(indexOf({ version: "0.1", previous, packages: [built("example/a", "1.10.1", C)], release: "v0.2.0" }).breaches, []);
  const below = indexOf({ version: "0.1", previous, packages: [built("example/a", "1.9.0", C)], release: "v0.2.0" });
  assert.deepEqual(below.breaches.map((breach) => breach.rule), [VERSION_ABOVE]);
  assert.match(below.breaches[0].message, /example\/a 1\.9\.0 is new in the release, and the previous index names 1\.10\.0 above it/);
  // The entry stands, so that a withdrawal of the same version breaks no other rule.
  const withdrawing = indexOf({ version: "0.1", previous, packages: [built("example/a", "1.9.0", C)], release: "v0.2.0", withdrawals: { "example/a": { "1.9.0": "wrong_key" } } });
  assert.deepEqual(withdrawing.breaches.map((breach) => breach.rule), [VERSION_ABOVE]);
  // A version that the previous index names is no new one, and another module is no matter.
  assert.deepEqual(indexOf({ version: "0.1", previous, packages: [built("example/a", "0.9.0", A), built("example/b", "0.1.0", C)], release: "v0.2.0" }).breaches, []);
  // A withdrawn version is published too.
  const withdrawn = indexOf({ version: "0.1", previous, packages: [built("example/a", "0.9.0", A)], release: "v0.2.0", withdrawals: { "example/a": { "1.10.0": "wrong_key" } } }).index;
  const fix = indexOf({ version: "0.1", previous: withdrawn, packages: [built("example/a", "1.9.1", C)], release: "v0.3.0" });
  assert.match(fix.breaches[0].message, /names 1\.10\.0 above it/);
});

// A course as its file gives it, as far as the index reads it.
const course = (version, grades = [["example/a", 1]], extra = {}) => ({
  module_format_version: "0.1",
  id: "example/course",
  version,
  title: "A course",
  description: "A course of a test.",
  subject: "mathematics",
  languages: { explanation: "en" },
  grades: grades.map(([module, grade]) => ({ grade, module })),
  ...extra,
});

test("a course file gets an entry that holds it whole and names the release, and a later release keeps it as it was", () => {
  const first = indexOf({ version: "0.1", packages: [built("example/a", "0.1.0", A)], courses: [course("0.1.0")], release: "v0.1.0" });
  assert.deepEqual(first.breaches, []);
  assert.deepEqual(first.index.courses, { "example/course": { "0.1.0": { module_format_version: "0.1", release: "v0.1.0", course: course("0.1.0") } } });
  // No course, no member: an index of a release without courses is as before.
  assert.equal(Object.hasOwn(indexOf({ version: "0.1", packages: [built("example/a", "0.1.0", A)], release: "v0.1.0" }).index, "courses"), false);
  const before = structuredClone(first.index);
  const next = indexOf({ version: "0.1", previous: first.index, packages: [built("example/a", "0.1.0", A)], courses: [course("0.1.0"), course("0.2.0", [["example/a", 1]], { evolving: true })], release: "v0.2.0" });
  assert.deepEqual(next.breaches, []);
  assert.equal(next.index.courses["example/course"]["0.1.0"].release, "v0.1.0");
  assert.equal(next.index.courses["example/course"]["0.2.0"].release, "v0.2.0");
  assert.equal(next.index.courses["example/course"]["0.2.0"].course.evolving, true);
  assert.deepEqual(first.index, before);
  // A release with no course file holds no course, and the courses of the previous index leave with it.
  assert.equal(Object.hasOwn(indexOf({ version: "0.1", previous: next.index, packages: [built("example/a", "0.1.0", A)], release: "v0.3.0" }).index, "courses"), false);
});

test("each rule of the courses of the index refuses the build that breaks it", () => {
  const rulesOf = (result) => result.breaches.map((breach) => breach.rule);
  const packages = [built("example/a", "0.1.0", A), built("example/b", "0.1.0", B)];
  const first = indexOf({ version: "0.1", packages, courses: [course("0.2.0")], release: "v0.1.0" }).index;
  const changed = indexOf({ version: "0.1", previous: first, packages, courses: [course("0.2.0", [["example/b", 1]])], release: "v0.2.0" });
  assert.deepEqual(rulesOf(changed), [ONE_COURSE]);
  assert.match(changed.breaches[0].message, /the previous index names example\/course 0\.2\.0, and the release's course file of it differs/);
  const twice = indexOf({ version: "0.1", packages, courses: [course("0.1.0"), course("0.1.0", [["example/b", 1]]), course("0.1.0")], release: "v0.1.0" });
  assert.deepEqual(rulesOf(twice), [ONE_COURSE]);
  assert.match(twice.breaches[0].message, /two course files of example\/course 0\.1\.0/);
  // The order of keys is no difference: a course compares by its canonical text.
  const reordered = Object.fromEntries(Object.entries(course("0.1.0")).reverse());
  assert.deepEqual(rulesOf(indexOf({ version: "0.1", packages, courses: [course("0.1.0"), reordered], release: "v0.1.0" })), []);
  const below = indexOf({ version: "0.1", previous: first, packages, courses: [course("0.1.9")], release: "v0.2.0" });
  assert.deepEqual(rulesOf(below), [COURSE_VERSION_ABOVE]);
  assert.match(below.breaches[0].message, /example\/course 0\.1\.9 is new in the release, and the previous index names 0\.2\.0 above it/);
  const unknown = indexOf({ version: "0.1", packages, courses: [course("0.1.0", [["example/a", 1], ["example/c", 2]])], release: "v0.1.0" });
  assert.deepEqual(rulesOf(unknown), [COURSE_MODULES]);
  assert.match(unknown.breaches[0].message, /example\/course 0\.1\.0 names the module example\/c, which the index does not name/);
  // A module of the previous index that the release builds again is one that the new index names.
  assert.deepEqual(rulesOf(indexOf({ version: "0.1", previous: first, packages, courses: [course("0.3.0", [["example/b", 1]])], release: "v0.2.0" })), []);
  const sameId = indexOf({ version: "0.1", packages, courses: [{ ...course("0.1.0"), id: "example/b" }], release: "v0.1.0" });
  assert.deepEqual(rulesOf(sameId), [COURSE_ID]);
  assert.match(sameId.breaches[0].message, /example\/b is the ID of a course and of a module/);
  // A module released after the course under the course's ID breaks the rule as well.
  assert.deepEqual(rulesOf(indexOf({ version: "0.1", previous: first, packages: [...packages, built("example/course", "0.1.0", C)], courses: [course("0.2.0")], release: "v0.2.0" })), [COURSE_ID]);
});

test("a course entry stands under the ID and the version of its course and names its format version", () => {
  const entry = (value, version = value.module_format_version) => ({ module_format_version: version, release: "v0.1.0", course: value });
  const index = (courses) => ({ module_format_version: "0.1", modules: {}, courses });
  assert.deepEqual(indexFormProblems(index({ "example/course": { "0.1.0": entry(course("0.1.0")) } }), "0.1"), []);
  assert.deepEqual(indexFormProblems(index({ "example/course": { "0.2.0": entry(course("0.1.0")) } }), "0.1"), ["the course under example/course 0.2.0 is example/course 0.1.0: a course entry stands under the ID and the version of its course"]);
  assert.deepEqual(indexFormProblems(index({ "example/course": { "0.1.0": entry(course("0.1.0"), "0.2") } }), "0.1"), ["the entry of the course example/course 0.1.0 names the format version 0.2, and its course 0.1"]);
});

test("a course names its grades in ascending order, each once, and each module at one grade", () => {
  assert.deepEqual([...courseBreaches(course("0.1.0", [["example/a", 1], ["example/b", 3]]))], []);
  assert.match(courseBreaches(course("0.1.0", [["example/a", 2], ["example/b", 1]])).get(COURSE_GRADES), /^#\/grades\/1: grade 1 stands after grade 2/);
  assert.match(courseBreaches(course("0.1.0", [["example/a", 2], ["example/b", 2]])).get(COURSE_GRADES), /^#\/grades\/1: grade 2 stands after grade 2/);
  assert.match(courseBreaches(course("0.1.0", [["example/a", 1], ["example/a", 2]])).get(COURSE_GRADES), /^#\/grades\/1: example\/a stands at grade 1 already/);
  assert.deepEqual([...courseBreaches({})], []);
});

test("a course translates its texts into languages other than its own", () => {
  const ru = { ru: { title: "Курс", description: "Курс для теста." } };
  assert.deepEqual([...courseBreaches(course("0.1.0", undefined, { translations: ru }))], []);
  assert.match(courseBreaches(course("0.1.0", undefined, { translations: { ...ru, en: { title: "A", description: "B" } } })).get(COURSE_TRANSLATIONS), /en/);
  assert.deepEqual(courseLanguagesOf(course("0.1.0", undefined, { translations: ru })), ["en", "ru"]);
  assert.deepEqual(courseLanguagesOf({}), []);
});

test("a course speaks only the languages of the newest version the release builds of each grade's module", () => {
  const ru = { translations: { ru: { title: "Курс", description: "Курс для теста." } } };
  const withRu = { manifest: { languages: { explanation: "en", translations: ["ru"] } } };
  const rulesOf = (packages, courses) => indexOf({ version: "0.1", packages, courses, release: "v0.1.0" }).breaches.map((breach) => breach.rule);
  assert.deepEqual(rulesOf([built("example/a", "0.1.0", A, withRu)], [course("0.1.0", undefined, ru)]), []);
  assert.deepEqual(rulesOf([built("example/a", "0.1.0", A)], [course("0.1.0", undefined, ru)]), [COURSE_LANGUAGES]);
  // The newest version decides: a translation that came in later counts, and one an older version had does not.
  assert.deepEqual(rulesOf([built("example/a", "0.1.0", A), built("example/a", "0.2.0", B, withRu)], [course("0.1.0", undefined, ru)]), []);
  assert.deepEqual(rulesOf([built("example/a", "0.2.0", B), built("example/a", "0.1.0", A, withRu)], [course("0.1.0", undefined, ru)]), [COURSE_LANGUAGES]);
  // A course in another explanation language than its module's breaks it too.
  assert.deepEqual(rulesOf([built("example/a", "0.1.0", A)], [course("0.1.0", undefined, { languages: { explanation: "de" } })]), [COURSE_LANGUAGES]);
  assert.match(indexOf({ version: "0.1", packages: [built("example/a", "0.1.0", A)], courses: [course("0.1.0", undefined, ru)], release: "v0.1.0" }).breaches[0].message, /example\/course 0\.1\.0 speaks ru, and example\/a 0\.1\.0/);
});

test("an entry names the bundles its package pins, each once, in the order of code units", () => {
  assert.deepEqual(bundlesOf({}), []);
  assert.deepEqual(bundlesOf({ widgets: { cards: { handles: { digest: A, size: 1 } } } }), [], "a kind without its bundle, which module.widgets refuses, pins none");
  assert.deepEqual(bundlesOf(pinning("example/a", "0.1.0", A, [C, B, C]).device), [B, C]);
  assert.deepEqual(entryOf(pinning("example/a", "0.1.0", A, [C, B]), "v0.1.0").bundles, [B, C]);
  assert.equal(entryOf(built("example/a", "0.1.0", A), "v0.1.0").bundles, undefined);
});

test("a withdrawn bundle withdraws every version that pins it and is not withdrawn, for the reason of the first it pins in the list", () => {
  const D = "sha256:" + "d".repeat(64);
  const E = "sha256:" + "e".repeat(64);
  const first = indexOf({ version: "0.1", packages: [pinning("example/a", "0.1.0", A, [B, C]), pinning("example/a", "0.2.0", D, [B]), built("example/b", "0.1.0", E)], release: "v0.1.0", withdrawals: { "example/a": { "0.2.0": "answer_leak" } }, withdrawnBundles: { withdrawn: [] } }).index;
  const list = { withdrawn: [{ digest: C, reason: "dangerous_bundle" }, { digest: B, reason: "wrong_key" }] };
  const { index, breaches } = indexOf({ version: "0.1", previous: first, packages: [pinning("example/a", "0.1.0", A, [B, C]), pinning("example/a", "0.2.0", D, [B]), built("example/b", "0.1.0", E)], release: "v0.2.0", withdrawnBundles: list });
  assert.deepEqual(breaches, []);
  assert.equal(index.modules["example/a"]["0.1.0"].withdrawn, "dangerous_bundle");
  assert.equal(index.modules["example/a"]["0.2.0"].withdrawn, "answer_leak");
  assert.equal(index.modules["example/b"]["0.1.0"].withdrawn, undefined);
});

test("a new version that pins a withdrawn bundle is refused, and an index that pins bundles needs the list", () => {
  const list = { withdrawn: [{ digest: B, reason: "dangerous_bundle" }] };
  const { breaches } = indexOf({ version: "0.1", packages: [pinning("example/a", "0.1.0", A, [B])], release: "v0.1.0", withdrawnBundles: list });
  assert.deepEqual(breaches.map((breach) => breach.rule), [BUNDLES_NOT_WITHDRAWN]);
  assert.match(breaches[0].message, /example\/a 0\.1\.0 is new in the release, and pins the withdrawn bundle sha256:b+/);
  // A version already in the index keeps its entry, and is withdrawn by the list rather than refused.
  const first = indexOf({ version: "0.1", packages: [pinning("example/a", "0.1.0", A, [B])], release: "v0.1.0", withdrawnBundles: { withdrawn: [] } }).index;
  const again = indexOf({ version: "0.1", previous: first, packages: [pinning("example/a", "0.1.0", A, [B])], release: "v0.2.0", withdrawnBundles: list });
  assert.deepEqual(again.breaches, []);
  assert.equal(again.index.modules["example/a"]["0.1.0"].withdrawn, "dangerous_bundle");
  assert.match(indexOf({ version: "0.1", packages: [pinning("example/a", "0.1.0", A, [B])], release: "v0.1.0" }).failure, /pins a widget bundle, and the build is given no list of withdrawn bundles/);
  assert.equal(indexOf({ version: "0.1", packages: [built("example/a", "0.1.0", A)], release: "v0.1.0" }).failure, undefined);
});

// A package that holds the tasks given, by their IDs.
const holding = (id, version, digest, tasks) => built(id, version, digest, { tasks: Object.fromEntries(tasks.map((task) => [task, {}])) });

test("a withdrawn task marks the versions named and leaves them, and naming it again changes nothing", () => {
  const packages = [holding("example/a", "0.1.0", A, ["one", "two"]), holding("example/a", "0.2.0", B, ["one", "two"])];
  const first = indexOf({ version: "0.1", packages, release: "v0.1.0" }).index;
  const before = structuredClone(first);
  const taskWithdrawals = { "example/a": { "0.1.0": { two: "wrong_key", one: "answer_leak" }, "0.2.0": { two: "wrong_key" } } };
  const { index, breaches } = indexOf({ version: "0.1", previous: first, packages, release: "v0.2.0", taskWithdrawals });
  assert.deepEqual(breaches, []);
  assert.deepEqual(index.modules["example/a"]["0.1.0"].withdrawn_tasks, { one: "answer_leak", two: "wrong_key" });
  assert.deepEqual(index.modules["example/a"]["0.2.0"].withdrawn_tasks, { two: "wrong_key" });
  assert.equal(index.modules["example/a"]["0.1.0"].withdrawn, undefined);
  assert.deepEqual(first, before);
  // Named again or not, the withdrawals stay, and a version already published keeps its entry.
  assert.deepEqual(indexOf({ version: "0.1", previous: index, packages, release: "v0.3.0", taskWithdrawals }), { index, breaches: [] });
  assert.deepEqual(indexOf({ version: "0.1", previous: index, packages, release: "v0.3.0" }), { index, breaches: [] });
  // A version withdrawn whole takes the withdrawal of a task too, and keeps its own reason.
  const whole = indexOf({ version: "0.1", previous: first, packages, release: "v0.2.0", withdrawals: { "example/a": { "0.1.0": "unsuitable_content" } }, taskWithdrawals });
  assert.deepEqual(whole.breaches, []);
  assert.equal(whole.index.modules["example/a"]["0.1.0"].withdrawn, "unsuitable_content");
  assert.deepEqual(whole.index.modules["example/a"]["0.1.0"].withdrawn_tasks, { one: "answer_leak", two: "wrong_key" });
});

test("a withdrawal of a task names a version of the index, a task of it where the release builds it, and one reason", () => {
  const packages = [holding("example/a", "0.2.0", B, ["one"]), built("example/b", "0.1.0", C)];
  const first = indexOf({ version: "0.1", packages: [holding("example/a", "0.1.0", A, ["one"]), ...packages], release: "v0.1.0" }).index;
  const withdrawing = (taskWithdrawals, previous = first, own = packages) => indexOf({ version: "0.1", previous, packages: own, release: "v0.2.0", taskWithdrawals });
  const one = (id, version, tasks) => ({ [id]: { [version]: tasks } });
  for (const [taskWithdrawals, message] of [
    [one("example/a", "0.3.0", { one: "wrong_key" }), /withdraws tasks of example\/a 0\.3\.0, which the index does not name/],
    [one("example/c", "0.1.0", { one: "wrong_key" }), /withdraws tasks of example\/c 0\.1\.0, which the index does not name/],
    [one("example/a", "0.2.0", { two: "wrong_key" }), /withdraws the task two of example\/a 0\.2\.0, which has no such task/],
    [one("example/a", "0.2.0", { constructor: "wrong_key" }), /withdraws the task constructor of example\/a 0\.2\.0/],
    [one("example/b", "0.1.0", { one: "wrong_key" }), /withdraws the task one of example\/b 0\.1\.0/],
  ]) {
    const { index, breaches } = withdrawing(taskWithdrawals);
    assert.deepEqual(breaches.map((breach) => breach.rule), [KNOWN_WITHDRAWALS]);
    assert.match(breaches[0].message, message);
    assert.deepEqual(index, first, "the index marks nothing that breaks a rule");
  }
  // The package of a version the release does not build is not at hand: its tasks go unchecked.
  assert.deepEqual(withdrawing(one("example/a", "0.1.0", { two: "wrong_key", constructor: "wrong_key" })).breaches, []);
  // Nor is the entry's package at hand where the release builds another of the same version.
  assert.deepEqual(withdrawing(one("example/a", "0.2.0", { two: "wrong_key" }), first, [holding("example/a", "0.2.0", C, ["one"])]).breaches.map((breach) => breach.rule), [ONE_PACKAGE]);
  const { index } = withdrawing(one("example/a", "0.2.0", { one: "answer_leak" }));
  const again = withdrawing(one("example/a", "0.2.0", { one: "wrong_key" }), index);
  assert.deepEqual(again.breaches.map((breach) => breach.rule), [ENTRIES_KEPT]);
  assert.match(again.breaches[0].message, /the task one of example\/a 0\.2\.0 is withdrawn for answer_leak, and the release withdraws it for wrong_key/);
  assert.deepEqual(again.index, index);
});

test("a new version holds no task withdrawn in any version of its module, and a mended one has a new ID", () => {
  const first = holding("example/a", "0.1.0", A, ["one", "two"]);
  const taskWithdrawals = { "example/a": { "0.1.0": { one: "wrong_key", two: "answer_leak" } } };
  const previous = indexOf({ version: "0.1", previous: indexOf({ version: "0.1", packages: [first], release: "v0.1.0" }).index, packages: [first], release: "v0.2.0", taskWithdrawals }).index;
  const next = (tasks, extra = {}) => indexOf({ version: "0.1", previous, packages: [holding("example/a", "0.2.0", B, tasks)], release: "v0.3.0", ...extra });
  assert.deepEqual(next(["one-mended", "three"]).breaches, []);
  assert.equal(next(["one-mended"]).index.modules["example/a"]["0.2.0"].withdrawn_tasks, undefined);
  const held = next(["two", "one", "three"]);
  assert.deepEqual(held.breaches.map((breach) => breach.rule), [TASKS_NOT_WITHDRAWN]);
  assert.match(held.breaches[0].message, /example\/a 0\.2\.0 is new in the release, and holds the withdrawn task one, two: a mended task takes a new ID/);
  // A task that the release itself withdraws, in an older version or in the new one, counts too.
  assert.deepEqual(next(["three"], { taskWithdrawals: { "example/a": { "0.1.0": { three: "wrong_key" } } } }).breaches.map((breach) => breach.rule), [TASKS_NOT_WITHDRAWN]);
  assert.deepEqual(next(["three"], { taskWithdrawals: { "example/a": { "0.2.0": { three: "wrong_key" } } } }).breaches.map((breach) => breach.rule), [TASKS_NOT_WITHDRAWN]);
  // Another module's task by the same ID is another task.
  assert.deepEqual(indexOf({ version: "0.1", previous, packages: [first, holding("example/b", "0.1.0", C, ["one"])], release: "v0.3.0" }).breaches, []);
});

test("an index lists the bundles of an entry in the order of code units", () => {
  const index = { module_format_version: "0.1", modules: { "example/a": { "0.1.0": { module_format_version: "0.1", package_digest: A, release: "v0.1.0", bundles: [C, B] } } } };
  assert.deepEqual(indexFormProblems(index, "0.1"), [`the bundles of example/a 0.1.0 are not in the order of code units: ${B}, ${C}`]);
});
