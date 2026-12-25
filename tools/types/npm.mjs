// The npm package @altnovatrail/spec: the TypeScript of the module format's types, which
// tools/types writes under types/, with spec's LICENSE and the package's README, tools/types/npm/.
// It holds declarations, the JSON of the areas' and the icons', the test vectors of marks, checks and taps, the widget protocol's files, no code, and exports each package of the types by its
// Go path. What a package holds is what the line of its version held, by the constants *_LINE
// below, so that a release of an earlier line, run again, gets the package it got.
//
//   node tools/types/npm.mjs <root> <version> <folder> [<commit>]
//
// builds the package's archive into the folder, and prints its path: of the working tree at root,
// for `just types-check`, which checks the types through the package, or of a commit of the
// repository at root, its objects alone, for `just release-files`, which puts the archive in the
// release. version is the release's, MAJOR.MINOR.PATCH without its v. npm pack builds the archive
// and tar reads it back: it holds the files of the package, and only them, and the package.json
// written here.

import path from "node:path";
import { isMain } from "../shared.mjs";
import { archiveName, checkPackageArchive, checkedVersion, packPackage, treeOf, writePackageOf } from "../npm-package.mjs";
import { compareLines } from "../release/version.mjs";
import { ADMISSION_DIR, ADMISSION_PACKAGE, CONSENT_AGE_DIR, CONSENT_AGE_PACKAGE, EXPORT_PACKAGE, DEPLOYMENT_PACKAGE, LEGAL_PACKAGE, OPEN_DIR, TYPES_DIR } from "./go.mjs";

export const NAME = "@altnovatrail/spec";
const DECLARATIONS = "index.d.ts";
// The package's folder of the types: formatv0, as in Go.
const TYPES = path.posix.basename(TYPES_DIR);
// The package's folder of the types of <novatrail-canvas>, and the repository's.
const CANVAS = "canvas";
const CANVAS_DIR = "types/canvas";
// spec's first line whose package holds them.
export const FIRST_CANVAS_LINE = "0.5";
// spec's first line whose package holds the types of the admission table, as the release holds the
// table, in tools/release/files.mjs.
export const FIRST_ADMISSION_LINE = "0.8";
// spec's lines whose package holds the page of the workbook, by which canvas laid a page out: from
// the first to the one before the last, whose format has no workbook. The package's folder format/
// is there from the first on.
export const FIRST_PAGE_LINE = "0.10";
export const NO_PAGE_LINE = "0.37";
// spec's first line whose package holds the types of the deployment configuration, as the release
// holds the configuration's format, in tools/release/files.mjs.
export const FIRST_DEPLOYMENT_LINE = "0.11";
// spec's first line whose package holds the types of the deployment configuration's version 2,
// deploymentv2, in place of deploymentv1, which the lines 0.11 to 0.31 hold: the widgets' domain.
export const DEPLOYMENT_V2_LINE = "0.32";
const DEPLOYMENT_V1 = "deploymentv1";
// spec's first line whose package holds the types of the legal texts, as the release holds the
// part, in tools/release/files.mjs.
export const FIRST_LEGAL_LINE = "0.13";
// spec's first line whose package holds the types of the legal texts' version 2, legalv2, in place
// of legalv1, the types of version 1, which the lines 0.13 and 0.14 hold.
export const LEGAL_V2_LINE = "0.15";
const LEGAL_V1 = "legalv1";
// spec's first line whose package holds the types of the legal texts' version 3, legalv3, in place
// of legalv2, which the lines 0.15 and 0.16 hold.
export const LEGAL_V3_LINE = "0.17";
const LEGAL_V2 = "legalv2";
// spec's first line whose package holds the types of the legal texts' version 4, legalv4, in place
// of legalv3, which the lines 0.17 to 0.36 hold.
export const LEGAL_V4_LINE = "0.37";
const LEGAL_V3 = "legalv3";
// spec's first line whose package holds the types of the table of the age of digital consent, as
// the release holds the table, in tools/release/files.mjs.
export const FIRST_CONSENT_AGE_LINE = "0.14";
// spec's first line whose package holds the types of the format of the export, as the release
// holds the format, in tools/release/files.mjs.
export const FIRST_EXPORT_LINE = "0.14";
// spec's first line whose package holds the types of the format of the export's version 2,
// exportv2, in place of exportv1, which the lines 0.14 to 0.16 hold.
export const EXPORT_V2_LINE = "0.17";
const EXPORT_V1 = "exportv1";
// spec's first line whose package holds the types of the format of the export's version 3,
// exportv3, in place of exportv2, which the line 0.17 holds.
export const EXPORT_V3_LINE = "0.18";
const EXPORT_V2 = "exportv2";
// spec's first line whose package holds the types of the format of the export's version 4,
// exportv4, in place of exportv3, which the line 0.18 holds: the works of tasks from paper.
export const EXPORT_V4_LINE = "0.19";
const EXPORT_V3 = "exportv3";
// spec's first line whose package holds the types of the format of the export's version 5,
// exportv5, in place of exportv4, which the line 0.19 holds: a task from paper without a key.
export const EXPORT_V5_LINE = "0.20";
const EXPORT_V4 = "exportv4";
// spec's first line whose package holds the types of the format of the export's version 6,
// exportv6, in place of exportv5, which the lines 0.20 and 0.21 hold: a module's task skill.
export const EXPORT_V6_LINE = "0.22";
const EXPORT_V5 = "exportv5";
// spec's first line whose package holds the types of the format of the export's version 7,
// exportv7, in place of exportv6, which the line 0.22 holds: the attempts of modules on the sheet.
export const EXPORT_V7_LINE = "0.23";
const EXPORT_V6 = "exportv6";
// spec's first line whose package holds the types of the format of the export's version 8,
// exportv8, in place of exportv7, which the lines 0.23 and 0.24 hold: the goal for the tutor.
export const EXPORT_V8_LINE = "0.25";
const EXPORT_V7 = "exportv7";
// spec's first line whose package holds the types of the format of the export's version 9,
// exportv9, in place of exportv8, which the lines 0.25 and 0.26 hold: the portrait's letter.
export const EXPORT_V9_LINE = "0.27";
const EXPORT_V8 = "exportv8";
// spec's first line whose package holds the types of the format of the export's version 10,
// exportv10, in place of exportv9, which the line 0.27 holds: the goal of one area and its ends.
export const EXPORT_V10_LINE = "0.28";
const EXPORT_V9 = "exportv9";
// spec's first line whose package holds the types of the format of the export's version 11,
// exportv11, in place of exportv10, which the lines 0.28 and 0.29 hold: an end with nothing left.
export const EXPORT_V11_LINE = "0.30";
const EXPORT_V10 = "exportv10";
// spec's first line whose package holds the types of the format of the export's version 12,
// exportv12, in place of exportv11, which the line 0.30 holds: no essay and no rubric.
export const EXPORT_V12_LINE = "0.31";
const EXPORT_V11 = "exportv11";
// spec's first line whose package holds the types of the format of the export's version 13,
// exportv13, in place of exportv12, which the lines 0.31 to 0.34 hold: a parent's consent by the
// owner's mark, with no code of a request and no form.
export const EXPORT_V13_LINE = "0.35";
const EXPORT_V12 = "exportv12";
// spec's first line whose package holds the types of the format of the export's version 14,
// exportv14, in place of exportv13, which the lines 0.35 and 0.36 hold: whether a profile's tasks
// are answered by a tap alone.
export const EXPORT_V14_LINE = "0.37";
const EXPORT_V13 = "exportv13";
// spec's first line whose package holds the types of the format of the export's version 15,
// exportv15, in place of exportv14, which the line 0.37 holds: the stops of tasks and a report of a
// task.
export const EXPORT_V15_LINE = "0.38";
const EXPORT_V14 = "exportv14";
// The package's folder of the page, as format/ holds it, and the repository's, which tools/types
// writes.
const PAGE = "format";
const PAGE_DIR = "types/page";
// spec's first line whose package holds the closed list of areas, as JSON, in the package's folder
// of the page, and the repository's folder of it, which tools/types writes.
export const FIRST_AREAS_LINE = "0.24";
// spec's first line whose package holds the widget protocol — its schemas, its cases of the
// conformance tests and their documents, as the tree has them —, and whose release carries the
// protocol as a file, in tools/release/files.mjs.
export const FIRST_WIDGET_PROTOCOL_LINE = "0.26";
const WIDGET_PROTOCOL = "widget-protocol";
const AREAS_DIR = "types/areas";
// spec's first line whose package holds the vectors of the reading of marks, as JSON, in the
// package's folder of the page, and the repository's folder of them, which tools/types writes.
export const FIRST_MARKS_LINE = "0.31";
const MARKS_DIR = "types/marks";
// spec's first line whose package holds the closed list of icons, as JSON, in the package's folder
// of the page, after the vectors of the reading of marks, and the repository's folder of it, which
// tools/types writes.
export const FIRST_ICONS_LINE = "0.31";
const ICONS_DIR = "types/icons";
// spec's first line whose package holds the vectors of the check marks and of taps, as JSON, in the
// package's folder of the page, after the closed list of icons, and the repository's folders of
// them, which tools/types writes.
export const FIRST_CHECKS_LINE = "0.33";
const CHECKS_DIR = "types/checks";
const TAPS_DIR = "types/taps";
// spec's first line whose package holds the titles of the anchor skills, as JSON, in the package's
// folder of the page, after the vectors of checks and of taps, and the repository's folder of them,
// which tools/types writes.
export const FIRST_ANCHOR_TITLES_LINE = "0.36";
const ANCHOR_TITLES_DIR = "types/anchor-titles";
// spec's first line whose package holds the vectors of the generator, as JSON, with their schema, in
// the package's folder of the page, after the titles of the anchor skills, and the repository's
// folder of them, which tools/types writes. The schema is the format's own file.
export const FIRST_RANDOM_LINE = "0.37";
const RANDOM_DIR = "types/random";
const RANDOM_SCHEMA = "format/schemas/random-vector.schema.json";
// What a file missing from the working tree asks for.
const HINT = "run just types";

// The files of the package of version, each by its path in the package and in the tree it is
// built of: of the tree, when it is given, the vectors of the page too.
export function filesOf(version, tree) {
  const files = [
    { file: "LICENSE", from: "LICENSE" },
    { file: "README.md", from: "tools/types/npm/README.md" },
    { file: `${TYPES}/${DECLARATIONS}`, from: `${TYPES_DIR}/${DECLARATIONS}` },
    { file: `${TYPES}/open/${DECLARATIONS}`, from: `${OPEN_DIR}/${DECLARATIONS}` },
  ];
  if (holdsCanvas(version)) files.push({ file: `${CANVAS}/${DECLARATIONS}`, from: `${CANVAS_DIR}/${DECLARATIONS}` });
  if (holdsAdmission(version)) files.push({ file: `${ADMISSION_PACKAGE}/${DECLARATIONS}`, from: `${ADMISSION_DIR}/${DECLARATIONS}` });
  if (holdsFormatFiles(version)) {
    if (holdsPage(version)) {
      files.push({ file: `${PAGE}/page.json`, from: `${PAGE_DIR}/page.json` });
      for (const from of (tree?.list(`${PAGE_DIR}/vectors`) ?? []).filter((name) => name.endsWith(".json"))) {
        files.push({ file: `${PAGE}/vectors/pages/${path.posix.basename(from)}`, from });
      }
    }
    if (holdsAreas(version)) files.push({ file: `${PAGE}/areas.json`, from: `${AREAS_DIR}/areas.json` });
    if (holdsMarks(version)) {
      for (const from of (tree?.list(MARKS_DIR) ?? []).filter((name) => name.endsWith(".json"))) {
        files.push({ file: `${PAGE}/vectors/marks/${path.posix.basename(from)}`, from });
      }
    }
    if (holdsIcons(version)) files.push({ file: `${PAGE}/icons.json`, from: `${ICONS_DIR}/icons.json` });
    if (holdsChecks(version)) {
      for (const [dir, folder] of [[CHECKS_DIR, "checks"], [TAPS_DIR, "taps"]]) {
        for (const from of (tree?.list(dir) ?? []).filter((name) => name.endsWith(".json"))) {
          files.push({ file: `${PAGE}/vectors/${folder}/${path.posix.basename(from)}`, from });
        }
      }
    }
    if (holdsAnchorTitles(version)) files.push({ file: `${PAGE}/anchor-titles.json`, from: `${ANCHOR_TITLES_DIR}/anchor-titles.json` });
    if (holdsRandom(version)) {
      files.push({ file: RANDOM_SCHEMA, from: RANDOM_SCHEMA });
      for (const from of (tree?.list(RANDOM_DIR) ?? []).filter((name) => name.endsWith(".json"))) {
        files.push({ file: `${PAGE}/vectors/random/${path.posix.basename(from)}`, from });
      }
    }
  }
  if (holdsDeployment(version)) files.push({ file: `${deploymentPackageOf(version)}/${DECLARATIONS}`, from: `types/${deploymentPackageOf(version)}/${DECLARATIONS}` });
  if (holdsLegal(version)) files.push({ file: `${legalPackageOf(version)}/${DECLARATIONS}`, from: `types/${legalPackageOf(version)}/${DECLARATIONS}` });
  if (holdsConsentAge(version)) files.push({ file: `${CONSENT_AGE_PACKAGE}/${DECLARATIONS}`, from: `${CONSENT_AGE_DIR}/${DECLARATIONS}` });
  if (holdsExport(version)) files.push({ file: `${exportPackageOf(version)}/${DECLARATIONS}`, from: `types/${exportPackageOf(version)}/${DECLARATIONS}` });
  if (holdsWidgetProtocol(version)) {
    // The protocol's files as the tree has them, at the same paths: its schemas, and its cases with
    // their documents, which a host's or a widget's tests read with no file of spec beside them.
    for (const from of [...(tree?.list(`${WIDGET_PROTOCOL}/schemas`) ?? []), ...(tree?.list(`${WIDGET_PROTOCOL}/conformance`) ?? [])]) files.push({ file: from, from });
  }
  return files;
}

// Whether the package of version is of the line first or a later one: by its MAJOR.MINOR.
function fromLine(version, first) {
  const [major, minor] = checkedVersion(version).split(".");
  return compareLines(`${major}.${minor}`, first) >= 0;
}

const holdsCanvas = (version) => fromLine(version, FIRST_CANVAS_LINE);
const holdsAdmission = (version) => fromLine(version, FIRST_ADMISSION_LINE);
const holdsFormatFiles = (version) => fromLine(version, FIRST_PAGE_LINE);
const holdsPage = (version) => holdsFormatFiles(version) && !fromLine(version, NO_PAGE_LINE);
const holdsDeployment = (version) => fromLine(version, FIRST_DEPLOYMENT_LINE);
const deploymentPackageOf = (version) => (fromLine(version, DEPLOYMENT_V2_LINE) ? DEPLOYMENT_PACKAGE : DEPLOYMENT_V1);
const holdsLegal = (version) => fromLine(version, FIRST_LEGAL_LINE);
const legalPackageOf = (version) => (fromLine(version, LEGAL_V4_LINE) ? LEGAL_PACKAGE : fromLine(version, LEGAL_V3_LINE) ? LEGAL_V3 : fromLine(version, LEGAL_V2_LINE) ? LEGAL_V2 : LEGAL_V1);
const holdsConsentAge = (version) => fromLine(version, FIRST_CONSENT_AGE_LINE);
const holdsExport = (version) => fromLine(version, FIRST_EXPORT_LINE);
const holdsAreas = (version) => fromLine(version, FIRST_AREAS_LINE);
const holdsMarks = (version) => fromLine(version, FIRST_MARKS_LINE);
const holdsIcons = (version) => fromLine(version, FIRST_ICONS_LINE);
const holdsChecks = (version) => fromLine(version, FIRST_CHECKS_LINE);
const holdsAnchorTitles = (version) => fromLine(version, FIRST_ANCHOR_TITLES_LINE);
const holdsRandom = (version) => fromLine(version, FIRST_RANDOM_LINE);
const holdsWidgetProtocol = (version) => fromLine(version, FIRST_WIDGET_PROTOCOL_LINE);
const exportPackageOf = (version) =>
  fromLine(version, EXPORT_V15_LINE) ? EXPORT_PACKAGE : fromLine(version, EXPORT_V14_LINE) ? EXPORT_V14 : fromLine(version, EXPORT_V13_LINE) ? EXPORT_V13 : fromLine(version, EXPORT_V12_LINE) ? EXPORT_V12 : fromLine(version, EXPORT_V11_LINE) ? EXPORT_V11 : fromLine(version, EXPORT_V10_LINE) ? EXPORT_V10 : fromLine(version, EXPORT_V9_LINE) ? EXPORT_V9 : fromLine(version, EXPORT_V8_LINE) ? EXPORT_V8 : fromLine(version, EXPORT_V7_LINE) ? EXPORT_V7 : fromLine(version, EXPORT_V6_LINE) ? EXPORT_V6 : fromLine(version, EXPORT_V5_LINE) ? EXPORT_V5 : fromLine(version, EXPORT_V4_LINE) ? EXPORT_V4 : fromLine(version, EXPORT_V3_LINE) ? EXPORT_V3 : fromLine(version, EXPORT_V2_LINE) ? EXPORT_V2 : EXPORT_V1;

// The name npm pack gives the package's archive of version: the scope's @ dropped, its / a dash.
export function archiveOf(version) {
  return archiveName(NAME, version);
}

// The package's package.json, of version. Nothing runs: no scripts, no dependencies, no code to
// import but declarations. The repository is spec's, as npm's provenance wants it to be.
export function manifestOf(version) {
  const format = "The types of NovaTrail's module format for TypeScript, generated from its schemas: the parts of a module and their open views, the canonical view, the inventory, the module index and the test vectors.";
  const canvas = holdsCanvas(version);
  const admission = holdsAdmission(version);
  const page = holdsPage(version);
  const deployment = holdsDeployment(version);
  const legal = holdsLegal(version);
  const consentAge = holdsConsentAge(version);
  const exported = holdsExport(version);
  const areas = holdsAreas(version);
  const marks = holdsMarks(version);
  const icons = holdsIcons(version);
  const checks = holdsChecks(version);
  const anchorTitles = holdsAnchorTitles(version);
  const random = holdsRandom(version);
  const widgetProtocol = holdsWidgetProtocol(version);
  const description = [format, canvas ? "And the types of the element <novatrail-canvas>, the contract of the canvas and the app." : "", admission ? "And the types of the admission table, which says which AI provider may serve which age category." : "", page ? "And the numbers and widths of the workbook's page and its test vectors, as JSON, by which a canvas lays the page out." : "", deployment ? "And the types of the deployment configuration, the file /deployment.json that the app reads at its start." : "", legal ? "And the types of the legal texts' passport, which names each text, its versions and the sets of texts of the samples page." : "", consentAge ? "And the types of the table of the age of digital consent, which gives each country's age with the law that sets it." : "", exported ? "And the types of the files of an export, the file the owner of an account gets of a profile or of the account." : "", areas ? "And the closed list of areas, as JSON: the title of each area in each language of the interface and the fallback area of each subject." : "", widgetProtocol ? "And the widget protocol: its schemas, and the cases of its conformance tests with the documents they open." : "", marks ? "And the test vectors of the reading of marks, as JSON, by which a canvas reads a learner's strokes as marks on places." : "", icons ? "And the closed list of icons, as JSON: how each glyph of a module's or a course's icon is drawn and the colours of each colour." : "", checks ? "And the test vectors of the check marks of a lesson's step and of where a tap lands, as JSON, by which a canvas judges a step and lands a tap." : "", anchorTitles ? "And the titles of the anchor skills, as JSON: the title of each anchor skill of the shared taxonomy in each language of the interface." : "", random ? "And the test vectors of the generator, as JSON, with their schema, by which code draws the numbers of a place of randomness." : ""].filter(Boolean).join(" ");
  return {
    name: NAME,
    version: checkedVersion(version),
    description,
    license: "Apache-2.0",
    repository: { type: "git", url: "git+https://github.com/altnovatrail/spec.git" },
    type: "module",
    exports: {
      [`./${TYPES}`]: { types: `./${TYPES}/${DECLARATIONS}` },
      [`./${TYPES}/open`]: { types: `./${TYPES}/open/${DECLARATIONS}` },
      ...(canvas ? { [`./${CANVAS}`]: { types: `./${CANVAS}/${DECLARATIONS}` } } : {}),
      ...(admission ? { [`./${ADMISSION_PACKAGE}`]: { types: `./${ADMISSION_PACKAGE}/${DECLARATIONS}` } } : {}),
      ...(page ? { "./format/page.json": "./format/page.json", "./format/vectors/pages/*.json": "./format/vectors/pages/*.json" } : {}),
      ...(deployment ? { [`./${deploymentPackageOf(version)}`]: { types: `./${deploymentPackageOf(version)}/${DECLARATIONS}` } } : {}),
      ...(legal ? { [`./${legalPackageOf(version)}`]: { types: `./${legalPackageOf(version)}/${DECLARATIONS}` } } : {}),
      ...(consentAge ? { [`./${CONSENT_AGE_PACKAGE}`]: { types: `./${CONSENT_AGE_PACKAGE}/${DECLARATIONS}` } } : {}),
      ...(exported ? { [`./${exportPackageOf(version)}`]: { types: `./${exportPackageOf(version)}/${DECLARATIONS}` } } : {}),
      ...(areas ? { "./format/areas.json": "./format/areas.json" } : {}),
      ...(marks ? { "./format/vectors/marks/*.json": "./format/vectors/marks/*.json" } : {}),
      ...(icons ? { "./format/icons.json": "./format/icons.json" } : {}),
      ...(checks ? { "./format/vectors/checks/*.json": "./format/vectors/checks/*.json", "./format/vectors/taps/*.json": "./format/vectors/taps/*.json" } : {}),
      ...(anchorTitles ? { "./format/anchor-titles.json": "./format/anchor-titles.json" } : {}),
      ...(random ? { [`./${RANDOM_SCHEMA}`]: `./${RANDOM_SCHEMA}`, "./format/vectors/random/*.json": "./format/vectors/random/*.json" } : {}),
      ...(widgetProtocol ? { [`./${WIDGET_PROTOCOL}/schemas/*.json`]: `./${WIDGET_PROTOCOL}/schemas/*.json`, [`./${WIDGET_PROTOCOL}/conformance/*`]: `./${WIDGET_PROTOCOL}/conformance/*` } : {}),
      "./package.json": "./package.json",
    },
    files: [TYPES, ...(canvas ? [CANVAS] : []), ...(admission ? [ADMISSION_PACKAGE] : []), ...(holdsFormatFiles(version) ? [PAGE] : []), ...(deployment ? [deploymentPackageOf(version)] : []), ...(legal ? [legalPackageOf(version)] : []), ...(consentAge ? [CONSENT_AGE_PACKAGE] : []), ...(exported ? [exportPackageOf(version)] : []), ...(widgetProtocol ? [WIDGET_PROTOCOL] : [])],
    sideEffects: false,
  };
}

function packageOf(version, tree) {
  return { files: filesOf(version, tree), manifest: manifestOf(version) };
}

// Writes the package of version into folder, which is not there yet: of the working tree at root,
// or, when commit is given, of that commit of the repository at root.
export function writePackage(root, version, folder, commit) {
  const tree = treeOf(root, commit, HINT);
  writePackageOf(packageOf(version, tree), tree, folder);
}

// Builds the archive of the package of version, of the tree at root, into the folder dir, which is
// there and holds no archive of that version; checks it and gives its path.
export function packOf(root, version, dir, commit, npm) {
  const tree = treeOf(root, commit, HINT);
  return packPackage(packageOf(version, tree), tree, dir, npm);
}

// The archive holds the files of the package, the package.json of version among them, and nothing
// else: read back by tar, not by npm, which built it. Of a line that holds the page, the vectors of
// the page are those of the tree at root, or of its commit.
export function checkArchive(archive, version, root, commit) {
  checkPackageArchive(archive, packageOf(version, root === undefined ? undefined : treeOf(root, commit, HINT)));
}

if (isMain(import.meta.url)) {
  const [root, version, dir, commit, ...rest] = process.argv.slice(2);
  if (!dir || rest.length) {
    console.error("usage: node tools/types/npm.mjs <root> <version> <folder> [<commit>]");
    process.exit(2);
  }
  try {
    console.log(packOf(path.resolve(root), version, path.resolve(dir), commit));
  } catch (error) {
    console.error(`npm: ${error.message}`);
    process.exit(1);
  }
}
