// The module index: every published version of every module, each by the digest of its package,
// with the tag of the release of modules whose files hold it, the anchor skills it teaches, its
// withdrawal from publication and that of its tasks; and every published version of every course,
// with its value. A release builds it from the index of the release before it, its own packages and
// course files, its tag and its withdrawals. A second implementation beside module-kit's, by which
// spec's CI computes the test vectors of the module index.

import { byCodeUnits } from "../shared.mjs";
import { canonicalText } from "./canonical.mjs";
import { courseLanguagesOf } from "./course.mjs";
import { VERSION_FIELD } from "./module.mjs";
import { formatVersionCompare, semverCompare } from "./versions.mjs";

// The rules of the module index, which refuse to build an index rather than a module.
export const ENTRIES_KEPT = "module-index.entries-kept";
export const ONE_PACKAGE = "module-index.one-package";
export const KNOWN_WITHDRAWALS = "module-index.known-withdrawals";
export const VERSION_ABOVE = "module-index.version-above";
export const INDEX_RULES = [ENTRIES_KEPT, ONE_PACKAGE, KNOWN_WITHDRAWALS, VERSION_ABOVE];
// The rules of the index that its courses break, which a format with no course has not.
export const ONE_COURSE = "module-index.one-course";
export const COURSE_VERSION_ABOVE = "module-index.course-version-above";
export const COURSE_MODULES = "module-index.course-modules";
export const COURSE_ID = "module-index.course-id";
export const COURSE_LANGUAGES = "module-index.course-languages";
export const COURSE_INDEX_RULES = [ONE_COURSE, COURSE_VERSION_ABOVE, COURSE_MODULES, COURSE_ID, COURSE_LANGUAGES];
// The rule of the index that the widget bundles of its entries break, which a format whose index
// names no bundles has not.
export const BUNDLES_NOT_WITHDRAWN = "module-index.bundles-not-withdrawn";
export const BUNDLE_INDEX_RULES = [BUNDLES_NOT_WITHDRAWN];
// The rule of the index that the withdrawn tasks of its entries break, which a format whose index
// withdraws no task has not.
export const TASKS_NOT_WITHDRAWN = "module-index.tasks-not-withdrawn";
export const TASK_INDEX_RULES = [TASKS_NOT_WITHDRAWN];
// The part of their IDs, <part>.<name>.
export const INDEX_PART = "module-index";

// The entry that a version has in the index of its module, or undefined: an ID or a version such as
// constructor names nothing that an object inherits.
const entryAt = (modules, id, version) => (Object.hasOwn(modules, id) && Object.hasOwn(modules[id], version) ? modules[id][version] : undefined);

// The anchor skills that a canonical view teaches: each that the teaches of a skill of its skill
// graph names, once, in the order of code units.
export function teachesOf(view) {
  const skills = Object.values(view.skill_graph?.skills ?? {});
  return [...new Set(skills.flatMap((skill) => skill.teaches ?? []))].sort(byCodeUnits);
}

// The digests of the widget bundles that the listing of a device part pins: each once, in the order
// of code units.
export function bundlesOf(device) {
  const bundles = Object.values(device?.widgets ?? {}).flatMap((files) => (files.bundle ? [files.bundle.digest] : []));
  return [...new Set(bundles)].sort(byCodeUnits);
}

// The entry of a package that packageOf built, { server, device, inventory, digest }, published by
// the release whose tag is release: its format version, the digest of its package, the release, the
// anchor skills it teaches, when it teaches any, and the bundles it pins, when it pins any.
export function entryOf(built, release) {
  const entry = { [VERSION_FIELD]: built.inventory[VERSION_FIELD], package_digest: built.digest, release };
  const teaches = teachesOf(built.server);
  if (teaches.length) entry.teaches = teaches;
  const bundles = bundlesOf(built.device);
  if (bundles.length) entry.bundles = bundles;
  return entry;
}

// Why the build cannot read previous, the index of the release before, or undefined: it was built by
// a format version later than version, or validate, the schema of the module index of version,
// refuses it — such as one with a member or a reason that a later version adds. The format version
// is read first, at the place every version keeps, so that an index of a later version is named so
// rather than by what that version added.
export function unreadablePrevious(previous, version, validate) {
  const named = laterVersionOf(previous, version);
  if (named) return `the previous index was built by the format version ${named}, later than ${version}, by which the release builds`;
  if (validate && !validate(previous)) return `the previous index is not valid against the schema of the module index of the format version ${version}`;
  return undefined;
}

// The index that a release builds. version is the format version it is built by;
// previous the index of the release before, or undefined for the first release; packages the
// release's packages as packageOf builds them; courses the values of its course files; release its
// tag; withdrawals an object from a module's ID to each version that the release withdraws to the
// reason; taskWithdrawals an object from a module's ID to each version of which the release withdraws
// tasks to an object from each task's ID to the reason; withdrawnBundles the list of withdrawn
// bundles of widgets, { withdrawn: [{ digest, reason }] }, or undefined when the build is given none;
// validate the schema of the module index of version, which previous must pass.
// { index, breaches }: breaches lists each rule that the build breaks, { rule, message }, and a build that breaks one is refused. The index is what the
// build gives without what breaks a rule. A previous index that the build cannot read gives
// { failure }, why, instead: the release fails, and no rule of the index refuses it; so does a new
// index with a version that pins a bundle, built with no list of withdrawn bundles.
export function indexOf({ version, previous, packages, courses = [], release, withdrawals = {}, taskWithdrawals = {}, withdrawnBundles, validate }) {
  if (previous !== undefined) {
    const failure = unreadablePrevious(previous, version, validate);
    if (failure) return { failure, breaches: [] };
  }
  const before = previous?.modules ?? {};
  // A module of which the release builds no package has left modules, and its entries leave the
  // index with it.
  const modules = held(before, new Set(packages.map((pkg) => pkg.inventory.id)));
  const breaches = [];
  // The digest of each version that a package of this release gives, by its ID and version.
  const built = new Map();
  for (const pkg of packages) {
    const { id, version: moduleVersion } = pkg.inventory;
    const key = `${id} ${moduleVersion}`;
    if (built.has(key)) {
      if (built.get(key) !== pkg.digest) breaches.push({ rule: ONE_PACKAGE, message: `the release builds two packages of ${key}: ${built.get(key)} and ${pkg.digest}` });
      continue;
    }
    built.set(key, pkg.digest);
    const kept = entryAt(modules, id, moduleVersion);
    if (kept === undefined) {
      // A version new in this release stands above every version of its module that the previous
      // index names, withdrawn ones too: so the index catches a release whose CI did not compare the
      // versions. The entry stands even so, so that a withdrawal of it breaks no other
      // rule.
      const above = Object.keys(Object.hasOwn(before, id) ? before[id] : {}).filter((published) => semverCompare(moduleVersion, published) < 0);
      if (above.length) breaches.push({ rule: VERSION_ABOVE, message: `${key} is new in the release, and the previous index names ${above.sort(semverCompare).join(", ")} above it: a new version stands above every published one` });
      if (!Object.hasOwn(modules, id)) modules[id] = {};
      modules[id][moduleVersion] = entryOf(pkg, release);
    } else if (kept.package_digest !== pkg.digest) {
      breaches.push({ rule: ONE_PACKAGE, message: `the previous index names the package ${kept.package_digest} of ${key}, and the release builds ${pkg.digest}: a version is published once` });
    }
  }
  for (const id of Object.keys(withdrawals).sort(byCodeUnits)) {
    for (const moduleVersion of Object.keys(withdrawals[id]).sort(byCodeUnits)) {
      const reason = withdrawals[id][moduleVersion];
      const entry = entryAt(modules, id, moduleVersion);
      if (entry === undefined) breaches.push({ rule: KNOWN_WITHDRAWALS, message: `the release withdraws ${id} ${moduleVersion}, which the index does not name` });
      else if (entry.withdrawn === undefined) entry.withdrawn = reason;
      else if (entry.withdrawn !== reason) {
        breaches.push({ rule: ENTRIES_KEPT, message: `${id} ${moduleVersion} is withdrawn for ${entry.withdrawn}, and the release withdraws it for ${reason}: a withdrawal keeps its reason` });
      }
    }
  }
  withdrawTasks(modules, packages, taskWithdrawals, breaches);
  refuseWithdrawnTasks(modules, packages, built, before, breaches);
  const failure = carryBundles(modules, packages, built, before, withdrawnBundles, breaches);
  if (failure) return { failure, breaches: [] };
  const index = { [VERSION_FIELD]: version, modules };
  const published = coursesOf(previous?.courses ?? {}, courses, release, breaches);
  if (Object.keys(published).length) index.courses = published;
  breaches.push(...courseIndexBreaches(published, modules), ...courseLanguageBreaches(courses, packages));
  return { index, breaches };
}

// The tasks that the release withdraws, marked in the entries of modules: each names a version that
// the index names and, where the release builds that version's package, a task of it
// (module-index.known-withdrawals) — the build has no other version's package at hand —, and one
// withdrawn already keeps its reason (module-index.entries-kept). Each breach goes to breaches.
function withdrawTasks(modules, packages, taskWithdrawals, breaches) {
  for (const id of Object.keys(taskWithdrawals).sort(byCodeUnits)) {
    for (const version of Object.keys(taskWithdrawals[id]).sort(byCodeUnits)) {
      const entry = entryAt(modules, id, version);
      if (entry === undefined) {
        breaches.push({ rule: KNOWN_WITHDRAWALS, message: `the release withdraws tasks of ${id} ${version}, which the index does not name` });
        continue;
      }
      const pkg = packages.find(({ inventory, digest }) => inventory.id === id && inventory.version === version && digest === entry.package_digest);
      for (const [task, reason] of Object.entries(taskWithdrawals[id][version])) {
        const before = Object.hasOwn(entry.withdrawn_tasks ?? {}, task) ? entry.withdrawn_tasks[task] : undefined;
        if (pkg && !Object.hasOwn(pkg.server.tasks ?? {}, task)) breaches.push({ rule: KNOWN_WITHDRAWALS, message: `the release withdraws the task ${task} of ${id} ${version}, which has no such task` });
        else if (before === undefined) entry.withdrawn_tasks = { ...entry.withdrawn_tasks, [task]: reason };
        else if (before !== reason) breaches.push({ rule: ENTRIES_KEPT, message: `the task ${task} of ${id} ${version} is withdrawn for ${before}, and the release withdraws it for ${reason}: a withdrawal keeps its reason` });
      }
    }
  }
}

// A package new in the release holds no task that an entry of its module names withdrawn, whichever
// version and release withdrew it (module-index.tasks-not-withdrawn): a mended task has a new ID.
// built and before are as carryBundles takes them. Each breach goes to breaches.
function refuseWithdrawnTasks(modules, packages, built, before, breaches) {
  for (const pkg of packages) {
    const { id, version } = pkg.inventory;
    if (!isNew(pkg, built, before)) continue;
    const withdrawn = new Set(Object.values(modules[id]).flatMap((entry) => Object.keys(entry.withdrawn_tasks ?? {})));
    const held = Object.keys(pkg.server.tasks ?? {}).filter((task) => withdrawn.has(task)).sort(byCodeUnits);
    if (held.length) breaches.push({ rule: TASKS_NOT_WITHDRAWN, message: `${id} ${version} is new in the release, and holds the withdrawn task ${held.join(", ")}: a mended task takes a new ID` });
  }
}

// Whether pkg gets a new entry in the release: before, the entries of the previous index, does not
// name its version, and built, the digest of each package of the release by "<id> <version>", has it.
const isNew = ({ inventory: { id, version }, digest }, built, before) => entryAt(before, id, version) === undefined && built.get(`${id} ${version}`) === digest;

// The withdrawn bundles carried to the entries of modules: no package new in the release pins one
// (module-index.bundles-not-withdrawn), and every entry not withdrawn that pins one is withdrawn for
// the reason of the first in the list's order that it pins; one withdrawn already keeps its reason.
// built holds the digest of each package of the release by "<id> <version>", and before the entries
// of the previous index. Each breach goes to breaches. Why the build fails, or undefined.
function carryBundles(modules, packages, built, before, withdrawnBundles, breaches) {
  const pinning = Object.keys(modules).some((id) => Object.values(modules[id]).some((entry) => entry.bundles?.length));
  if (withdrawnBundles === undefined) return pinning ? "a version of the new index pins a widget bundle, and the build is given no list of withdrawn bundles" : undefined;
  const reasons = new Map();
  for (const { digest, reason } of withdrawnBundles.withdrawn) if (!reasons.has(digest)) reasons.set(digest, reason);
  for (const pkg of packages) {
    const { id, version } = pkg.inventory;
    if (!isNew(pkg, built, before)) continue;
    const withdrawn = bundlesOf(pkg.device).filter((digest) => reasons.has(digest));
    if (withdrawn.length) breaches.push({ rule: BUNDLES_NOT_WITHDRAWN, message: `${id} ${version} is new in the release, and pins the withdrawn bundle ${withdrawn.join(", ")}` });
  }
  const order = [...reasons.keys()];
  for (const id of Object.keys(modules)) {
    for (const entry of Object.values(modules[id])) {
      if (entry.withdrawn !== undefined) continue;
      const first = order.find((digest) => entry.bundles?.includes(digest));
      if (first !== undefined) entry.withdrawn = reasons.get(first);
    }
  }
  return undefined;
}

// The entries of before, by ID, of the IDs that held names, each as it was.
function held(before, ids) {
  return Object.fromEntries(Object.keys(before).filter((id) => ids.has(id)).map((id) => [id, structuredClone(before[id])]));
}

// The courses of the new index: every entry of before, the courses of the previous index, of a course
// that the release holds a file of, as it was, and an entry for each version of courses, the release's course files, that before does not name,
// which names release. Each breach of a rule goes to breaches.
function coursesOf(before, courses, release, breaches) {
  const published = held(before, new Set(courses.map((course) => course.id)));
  // The canonical text of each course version that a file of this release gives, by its ID and version.
  const given = new Map();
  for (const course of courses) {
    const key = `${course.id} ${course.version}`;
    const text = canonicalText(course);
    if (given.has(key)) {
      if (given.get(key) !== text) breaches.push({ rule: ONE_COURSE, message: `the release has two course files of ${key}, and they differ` });
      continue;
    }
    given.set(key, text);
    const kept = entryAt(published, course.id, course.version);
    if (kept !== undefined) {
      if (canonicalText(kept.course) !== text) breaches.push({ rule: ONE_COURSE, message: `the previous index names ${key}, and the release's course file of it differs: a version of a course is published once` });
      continue;
    }
    const above = Object.keys(Object.hasOwn(before, course.id) ? before[course.id] : {}).filter((named) => semverCompare(course.version, named) < 0);
    if (above.length) breaches.push({ rule: COURSE_VERSION_ABOVE, message: `${key} is new in the release, and the previous index names ${above.sort(semverCompare).join(", ")} above it: a new version of a course stands above every published one` });
    if (!Object.hasOwn(published, course.id)) published[course.id] = {};
    published[course.id][course.version] = { [VERSION_FIELD]: course[VERSION_FIELD], release, course: structuredClone(course) };
  }
  return published;
}

// What the courses of a new index break against its modules: a course names a module that the index
// does not name (module-index.course-modules), or has the ID of one (module-index.course-id).
function courseIndexBreaches(courses, modules) {
  const breaches = [];
  for (const id of Object.keys(courses).sort(byCodeUnits)) {
    if (Object.hasOwn(modules, id)) breaches.push({ rule: COURSE_ID, message: `${id} is the ID of a course and of a module: a course ID is never a module's` });
    for (const courseVersion of Object.keys(courses[id]).sort(semverCompare)) {
      for (const { module } of courses[id][courseVersion].course.grades ?? []) {
        if (!Object.hasOwn(modules, module)) breaches.push({ rule: COURSE_MODULES, message: `${id} ${courseVersion} names the module ${module}, which the index does not name` });
      }
    }
  }
  return breaches;
}

// The languages of a package: its explanation language and the language of each translation.
const packageLanguagesOf = (pkg) => [pkg.server.manifest.languages.explanation, ...(pkg.server.manifest.languages.translations ?? [])];

// What the course files of a release break against its packages: a course speaks a language — its
// explanation language or a translation's — that the module of one of its grades lacks, in the
// newest version the release builds of it (module-index.course-languages). The release builds a
// package of every module it holds, so a grade's module the release does not build is
// module-index.course-modules' to refuse.
function courseLanguageBreaches(courses, packages) {
  const newest = new Map();
  for (const pkg of packages) {
    const { id, version } = pkg.inventory;
    if (!newest.has(id) || semverCompare(version, newest.get(id).inventory.version) > 0) newest.set(id, pkg);
  }
  const breaches = [];
  for (const course of courses) {
    for (const { module } of course.grades ?? []) {
      if (!newest.has(module)) continue;
      const pkg = newest.get(module);
      const has = new Set(packageLanguagesOf(pkg));
      for (const language of courseLanguagesOf(course)) {
        if (!has.has(language)) breaches.push({ rule: COURSE_LANGUAGES, message: `${course.id} ${course.version} speaks ${language}, and ${module} ${pkg.inventory.version}, the module of one of its grades, has no text in it: a course speaks the languages of its grades` });
      }
    }
  }
  return breaches;
}

// The format version that index names at its root when it is later than version, or undefined: none
// when version is null, as when format/VERSION cannot be read.
function laterVersionOf(index, version) {
  const named = index?.[VERSION_FIELD];
  const later = version !== null && typeof named === "string" && /^[0-9]+\.[0-9]+$/.test(named) && formatVersionCompare(named, version) > 0;
  return later ? named : undefined;
}

// What an index of an example or a vector breaks that its schema cannot see: its
// root names a format version other than version, the one in format/VERSION — or, for an index
// built before, with earlier true, one newer than version —, or an entry lists teaches or bundles
// out of the order of code units. Messages, each a sentence.
export function indexFormProblems(index, version, earlier = false) {
  const problems = [];
  // A version other than the one in format/VERSION, in a form that the schema lets through.
  const named = index[VERSION_FIELD];
  const other = version !== null && named !== version && /^[0-9]+\.[0-9]+$/.test(named);
  if (other && !earlier) problems.push(`the index names the format version ${named}: it names ${version}, as format/VERSION has it`);
  else if (other && laterVersionOf(index, version)) problems.push(`the index names the format version ${named}, newer than ${version}, which format/VERSION has`);
  for (const [id, versions] of Object.entries(index.modules ?? {})) {
    for (const [moduleVersion, entry] of Object.entries(versions)) {
      for (const field of ["teaches", "bundles"]) {
        const items = entry[field] ?? [];
        if (items.some((item, at) => at > 0 && byCodeUnits(items[at - 1], item) > 0)) {
          problems.push(`the ${field} of ${id} ${moduleVersion} are not in the order of code units: ${[...items].sort(byCodeUnits).join(", ")}`);
        }
      }
    }
  }
  // A course entry stands under the ID and the version of its course, and names its format version.
  for (const [id, versions] of Object.entries(index.courses ?? {})) {
    for (const [courseVersion, entry] of Object.entries(versions)) {
      const { course } = entry;
      if (course.id !== id || course.version !== courseVersion) problems.push(`the course under ${id} ${courseVersion} is ${course.id} ${course.version}: a course entry stands under the ID and the version of its course`);
      if (entry[VERSION_FIELD] !== course[VERSION_FIELD]) problems.push(`the entry of the course ${id} ${courseVersion} names the format version ${entry[VERSION_FIELD]}, and its course ${course[VERSION_FIELD]}`);
    }
  }
  return problems;
}
