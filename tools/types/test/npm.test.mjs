// The npm package of the types: its package.json and its files, by the line of its version, of the
// working tree or of a commit, and its archive, which npm packs and tar reads back.

import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { TAR } from "../../shared.mjs";
import { EXPORT_V2_LINE, EXPORT_V3_LINE, EXPORT_V4_LINE, EXPORT_V5_LINE, EXPORT_V6_LINE, EXPORT_V7_LINE, EXPORT_V8_LINE, EXPORT_V9_LINE, EXPORT_V10_LINE, EXPORT_V11_LINE, EXPORT_V12_LINE, EXPORT_V13_LINE, EXPORT_V14_LINE, EXPORT_V15_LINE, DEPLOYMENT_V2_LINE, FIRST_ADMISSION_LINE, FIRST_CANVAS_LINE, FIRST_CONSENT_AGE_LINE, FIRST_DEPLOYMENT_LINE, FIRST_EXPORT_LINE, FIRST_LEGAL_LINE, LEGAL_V2_LINE, LEGAL_V3_LINE, LEGAL_V4_LINE, FIRST_PAGE_LINE, NO_PAGE_LINE, FIRST_AREAS_LINE, FIRST_WIDGET_PROTOCOL_LINE, FIRST_MARKS_LINE, FIRST_ICONS_LINE, FIRST_CHECKS_LINE, FIRST_ANCHOR_TITLES_LINE, FIRST_RANDOM_LINE, NAME, archiveOf, checkArchive, filesOf, manifestOf, packOf, writePackage } from "../npm.mjs";
import { treeOf } from "../../npm-package.mjs";
import { compareLines } from "../../release/version.mjs";
import { scratchRepository, writeFile } from "../../release/test/repository.mjs";

// The titles of the anchor skills in the package.
const ANCHOR_TITLES = "format/anchor-titles.json";
// The vectors of the generator in the package, and their schema.
const RANDOM = "format/vectors/random/";
const RANDOM_SCHEMA = "format/schemas/random-vector.schema.json";
const isRandom = ({ file }) => file === RANDOM_SCHEMA || file.startsWith(RANDOM);

const here = path.dirname(fileURLToPath(import.meta.url));
const spec = path.join(here, "..", "..", "..");
const script = path.join(spec, "tools", "types", "npm.mjs");

const scratch = (prefix) => fs.mkdtempSync(path.join(os.tmpdir(), prefix));

// The package's files of the newest line, which holds those of every earlier one.
const FILES = filesOf("99.0.0");

// A tree that holds the package's files, each with its own text.
function tree() {
  const root = scratch("types-npm-tree-");
  for (const { from } of FILES) {
    fs.mkdirSync(path.dirname(path.join(root, from)), { recursive: true });
    fs.writeFileSync(path.join(root, from), `${from}\n`);
  }
  return root;
}

const listing = (archive) => spawnSync(TAR, ["-tzf", archive], { encoding: "utf8" }).stdout.split("\n").filter(Boolean).sort();

const deploymentOfLine = (version) => (compareLines(version.split(".").slice(0, 2).join("."), DEPLOYMENT_V2_LINE) >= 0 ? "deploymentv2" : "deploymentv1");

const exportOfLine = (version) => {
  const line = version.split(".").slice(0, 2).join(".");
  if (compareLines(line, EXPORT_V15_LINE) >= 0) return "exportv15";
  if (compareLines(line, EXPORT_V14_LINE) >= 0) return "exportv14";
  if (compareLines(line, EXPORT_V13_LINE) >= 0) return "exportv13";
  if (compareLines(line, EXPORT_V12_LINE) >= 0) return "exportv12";
  if (compareLines(line, EXPORT_V11_LINE) >= 0) return "exportv11";
  if (compareLines(line, EXPORT_V10_LINE) >= 0) return "exportv10";
  if (compareLines(line, EXPORT_V9_LINE) >= 0) return "exportv9";
  if (compareLines(line, EXPORT_V8_LINE) >= 0) return "exportv8";
  if (compareLines(line, EXPORT_V7_LINE) >= 0) return "exportv7";
  if (compareLines(line, EXPORT_V6_LINE) >= 0) return "exportv6";
  if (compareLines(line, EXPORT_V5_LINE) >= 0) return "exportv5";
  if (compareLines(line, EXPORT_V4_LINE) >= 0) return "exportv4";
  if (compareLines(line, EXPORT_V3_LINE) >= 0) return "exportv3";
  return compareLines(line, EXPORT_V2_LINE) >= 0 ? "exportv2" : "exportv1";
};

test("the package is named and versioned as the release, and exports each package of the types", () => {
  assert.equal(NAME, "@altnovatrail/spec");
  assert.equal(archiveOf("0.4.0"), "altnovatrail-spec-0.4.0.tgz");
  const manifest = manifestOf("0.4.12");
  assert.equal(manifest.version, "0.4.12");
  assert.equal(manifest.license, "Apache-2.0");
  assert.deepEqual(manifest.repository, { type: "git", url: "git+https://github.com/altnovatrail/spec.git" });
  assert.equal(manifest.type, "module");
  assert.deepEqual(manifest.exports, {
    "./formatv0": { types: "./formatv0/index.d.ts" },
    "./formatv0/open": { types: "./formatv0/open/index.d.ts" },
    "./package.json": "./package.json",
  });
  assert.deepEqual(manifest.files, ["formatv0"]);
  assert.doesNotMatch(manifest.description, /novatrail-canvas/);
  for (const field of ["main", "scripts", "dependencies", "private", "publishConfig"]) assert.equal(manifest[field], undefined, field);
  const format = [
    ["LICENSE", "LICENSE"],
    ["README.md", "tools/types/npm/README.md"],
    ["formatv0/index.d.ts", "types/formatv0/index.d.ts"],
    ["formatv0/open/index.d.ts", "types/formatv0/open/index.d.ts"],
  ];
  assert.deepEqual(filesOf("0.4.12").map(({ file, from }) => [file, from]), format);
  for (const version of ["0.0.0", "0.4.0"]) assert.deepEqual(filesOf(version).map(({ file }) => file), format.map(([file]) => file), version);
  for (const version of ["", "0.4"]) assert.throws(() => filesOf(version), /is not MAJOR\.MINOR\.PATCH/, version);
});

test("from the line 0.8 on, the package holds and exports the types of the admission table too", () => {
  assert.equal(FIRST_ADMISSION_LINE, "0.8");
  for (const version of ["0.8.0", "0.9.15"]) {
    assert.deepEqual(filesOf(version).slice(-2), [{ file: "canvas/index.d.ts", from: "types/canvas/index.d.ts" }, { file: "admissionv0/index.d.ts", from: "types/admissionv0/index.d.ts" }], version);
    const manifest = manifestOf(version);
    assert.deepEqual(manifest.exports, {
      "./formatv0": { types: "./formatv0/index.d.ts" },
      "./formatv0/open": { types: "./formatv0/open/index.d.ts" },
      "./canvas": { types: "./canvas/index.d.ts" },
      "./admissionv0": { types: "./admissionv0/index.d.ts" },
      "./package.json": "./package.json",
    });
    assert.deepEqual(manifest.files, ["formatv0", "canvas", "admissionv0"]);
    assert.match(manifest.description, /<novatrail-canvas>, the contract of the canvas and the app\. And the types of the admission table, /);
  }
  assert.doesNotMatch(manifestOf("0.7.9").description, /admission/);
});

// canvas laid its page out by the workbook's numbers and widths from the packages of these lines,
// each built of a tree of its own time.
test("from the line 0.10 to the line 0.36, the package holds the page of the workbook and its vectors, as JSON", () => {
  assert.equal(FIRST_PAGE_LINE, "0.10");
  assert.equal(NO_PAGE_LINE, "0.37");
  const names = ["types/page/vectors/eleven-long.json", "types/page/vectors/two-columns.json"];
  const tree = { ...treeOf(spec), list: (folder) => (folder === "types/page/vectors" ? names : treeOf(spec).list(folder)) };
  for (const version of ["0.10.0", "0.10.7"]) {
    const files = filesOf(version, tree);
    const page = files.filter(({ file }) => file.startsWith("format/"));
    assert.deepEqual(page, [
      { file: "format/page.json", from: "types/page/page.json" },
      { file: "format/vectors/pages/eleven-long.json", from: "types/page/vectors/eleven-long.json" },
      { file: "format/vectors/pages/two-columns.json", from: "types/page/vectors/two-columns.json" },
    ], version);
    const manifest = manifestOf(version);
    assert.equal(manifest.exports["./format/page.json"], "./format/page.json");
    assert.equal(manifest.exports["./format/vectors/pages/*.json"], "./format/vectors/pages/*.json");
    assert.deepEqual(manifest.files, ["formatv0", "canvas", "admissionv0", "format"]);
    // The earlier lines' types keep their places.
    assert.deepEqual(files.slice(4, 6), [{ file: "canvas/index.d.ts", from: "types/canvas/index.d.ts" }, { file: "admissionv0/index.d.ts", from: "types/admissionv0/index.d.ts" }], version);
    assert.deepEqual(Object.keys(manifest.exports), ["./formatv0", "./formatv0/open", "./canvas", "./admissionv0", "./format/page.json", "./format/vectors/pages/*.json", "./package.json"]);
    assert.match(manifest.description, /the numbers and widths of the workbook's page and its test vectors, as JSON/);
  }
  assert.ok(filesOf("0.36.9", tree).some(({ file }) => file === "format/page.json"));
  // The format of the line 0.37 has no workbook: the folder format/ stays, and the page leaves it.
  for (const version of ["0.37.0", "1.0.0"]) {
    assert.deepEqual(filesOf(version, tree).filter(({ file }) => file === "format/page.json" || file.startsWith("format/vectors/pages/")), [], version);
    const manifest = manifestOf(version);
    assert.deepEqual(Object.keys(manifest.exports).filter((name) => /page/.test(name)), [], version);
    assert.ok(manifest.files.includes("format"), version);
    assert.doesNotMatch(manifest.description, /workbook/);
  }
  // Without a tree, the vectors are not listed.
  assert.deepEqual(filesOf("0.10.0").filter(({ file }) => file.startsWith("format/")).map(({ file }) => file), ["format/page.json"]);
  assert.doesNotMatch(manifestOf("0.9.15").description, /page/);
});

// An interface reads the titles of the areas from this package.
test("from the line 0.24 on, the package holds the closed list of areas, as JSON, first in its folder but for the page", () => {
  assert.equal(FIRST_AREAS_LINE, "0.24");
  const tree = treeOf(spec);
  for (const version of ["0.24.0", "1.0.0"]) {
    const files = filesOf(version, tree);
    const format = files.filter(({ file }) => file.startsWith("format/") && !file.startsWith("format/vectors/marks/") && !file.startsWith("format/vectors/checks/") && !file.startsWith("format/vectors/taps/") && file !== "format/icons.json" && file !== ANCHOR_TITLES && !isRandom({ file }));
    assert.deepEqual(format.at(-1), { file: "format/areas.json", from: "types/areas/areas.json" }, version);
    assert.deepEqual(format.map(({ file }) => file), version === "1.0.0" ? ["format/areas.json"] : ["format/page.json", "format/areas.json"], version);
    assert.equal(JSON.parse(fs.readFileSync(path.join(spec, "types", "areas", "areas.json"), "utf8")).subjects.mathematics, "numbers");
    const manifest = manifestOf(version);
    assert.equal(manifest.exports["./format/areas.json"], "./format/areas.json");
    assert.equal(Object.keys(manifest.exports).at(-1), "./package.json");
    assert.equal(manifest.files.filter((folder) => folder === "format").length, 1);
    assert.match(manifest.description, /the closed list of areas, as JSON/);
  }
  for (const version of ["0.23.3", "0.10.0"]) {
    assert.ok(!filesOf(version, tree).some(({ file }) => file === "format/areas.json"), version);
    assert.equal(manifestOf(version).exports["./format/areas.json"], undefined, version);
    assert.doesNotMatch(manifestOf(version).description, /areas/, version);
  }
});

test("from the line 0.11 on, the package holds and exports the types of the deployment configuration too", () => {
  assert.equal(FIRST_DEPLOYMENT_LINE, "0.11");
  const tree = treeOf(spec);
  for (const version of ["0.11.0", "0.12.4"]) {
    const files = filesOf(version, tree);
    assert.deepEqual(files.at(-1), { file: "deploymentv1/index.d.ts", from: "types/deploymentv1/index.d.ts" }, version);
    // The earlier lines' types and page keep their places.
    assert.deepEqual(files.slice(4, 7), [{ file: "canvas/index.d.ts", from: "types/canvas/index.d.ts" }, { file: "admissionv0/index.d.ts", from: "types/admissionv0/index.d.ts" }, { file: "format/page.json", from: "types/page/page.json" }], version);
    const manifest = manifestOf(version);
    assert.deepEqual(manifest.files, ["formatv0", "canvas", "admissionv0", "format", "deploymentv1"]);
    assert.deepEqual(Object.keys(manifest.exports), ["./formatv0", "./formatv0/open", "./canvas", "./admissionv0", "./format/page.json", "./format/vectors/pages/*.json", "./deploymentv1", "./package.json"]);
    assert.deepEqual(manifest.exports["./deploymentv1"], { types: "./deploymentv1/index.d.ts" });
    assert.match(manifest.description, /And the types of the deployment configuration, the file \/deployment\.json that the app reads at its start\.$/);
  }
  assert.ok(!filesOf("0.10.7", tree).some(({ file }) => file.startsWith("deploymentv1/")));
});

test("from the line 0.32 on, the package holds and exports the types of the deployment configuration's version 2, deploymentv2, in place of deploymentv1", () => {
  assert.equal(DEPLOYMENT_V2_LINE, "0.32");
  const tree = treeOf(spec);
  for (const version of ["0.32.0", "1.0.0"]) {
    const files = filesOf(version, tree);
    assert.ok(files.some(({ file, from }) => file === "deploymentv2/index.d.ts" && from === "types/deploymentv2/index.d.ts"), version);
    assert.ok(!files.some(({ file }) => file.startsWith("deploymentv1/")), version);
    const manifest = manifestOf(version);
    assert.deepEqual(manifest.exports["./deploymentv2"], { types: "./deploymentv2/index.d.ts" }, version);
    assert.equal(manifest.exports["./deploymentv1"], undefined, version);
  }
  // A release of the line 0.31 built again must get the same package: deploymentv1.
  assert.ok(filesOf("0.31.1", tree).some(({ file }) => file === "deploymentv1/index.d.ts"));
  assert.doesNotMatch(manifestOf("0.10.7").description, /deployment/);
});

test("from the line 0.13 on, the package holds and exports the types of the legal texts too", () => {
  assert.equal(FIRST_LEGAL_LINE, "0.13");
  const tree = treeOf(spec);
  for (const version of ["0.13.0", "0.13.9"]) {
    const files = filesOf(version, tree);
    assert.deepEqual(files.slice(-2), [{ file: "deploymentv1/index.d.ts", from: "types/deploymentv1/index.d.ts" }, { file: "legalv1/index.d.ts", from: "types/legalv1/index.d.ts" }], version);
    const manifest = manifestOf(version);
    assert.deepEqual(manifest.files, ["formatv0", "canvas", "admissionv0", "format", "deploymentv1", "legalv1"]);
    assert.deepEqual(Object.keys(manifest.exports), ["./formatv0", "./formatv0/open", "./canvas", "./admissionv0", "./format/page.json", "./format/vectors/pages/*.json", "./deploymentv1", "./legalv1", "./package.json"]);
    assert.deepEqual(manifest.exports["./legalv1"], { types: "./legalv1/index.d.ts" });
    assert.match(manifest.description, /And the types of the deployment configuration, the file \/deployment\.json that the app reads at its start\. And the types of the legal texts' passport, which names each text, its versions and the sets of texts of the samples page\.$/);
  }
  assert.ok(!filesOf("0.12.4", tree).some(({ file }) => file.startsWith("legalv1/")));
  assert.doesNotMatch(manifestOf("0.12.4").description, /legal/);
});

test("from the line 0.14 on, the package holds and exports the types of the table of the age of digital consent too", () => {
  assert.equal(FIRST_CONSENT_AGE_LINE, "0.14");
  assert.equal(FIRST_EXPORT_LINE, "0.14");
  const tree = treeOf(spec);
  for (const version of ["0.14.0", "0.14.9"]) {
    const files = filesOf(version, tree);
    assert.deepEqual(files.slice(-2), [{ file: "consentagev1/index.d.ts", from: "types/consentagev1/index.d.ts" }, { file: "exportv1/index.d.ts", from: "types/exportv1/index.d.ts" }], version);
    const manifest = manifestOf(version);
    assert.deepEqual(manifest.files, ["formatv0", "canvas", "admissionv0", "format", "deploymentv1", "legalv1", "consentagev1", "exportv1"]);
    assert.deepEqual(Object.keys(manifest.exports), ["./formatv0", "./formatv0/open", "./canvas", "./admissionv0", "./format/page.json", "./format/vectors/pages/*.json", "./deploymentv1", "./legalv1", "./consentagev1", "./exportv1", "./package.json"]);
    assert.deepEqual(manifest.exports["./consentagev1"], { types: "./consentagev1/index.d.ts" });
    assert.deepEqual(manifest.exports["./exportv1"], { types: "./exportv1/index.d.ts" });
    assert.match(manifest.description, /And the types of the table of the age of digital consent, which gives each country's age with the law that sets it\. And the types of the files of an export, the file the owner of an account gets of a profile or of the account\.$/);
  }
  assert.ok(!filesOf("0.13.4", tree).some(({ file }) => file.startsWith("consentagev1/")));
  assert.doesNotMatch(manifestOf("0.13.4").description, /digital consent/);
});

test("from the line 0.15 on, the package holds and exports the types of the legal texts' version 2, legalv2, in place of legalv1", () => {
  assert.equal(LEGAL_V2_LINE, "0.15");
  const tree = treeOf(spec);
  for (const version of ["0.15.0", "0.16.9"]) {
    const files = filesOf(version, tree);
    assert.ok(files.some(({ file, from }) => file === "legalv2/index.d.ts" && from === "types/legalv2/index.d.ts"), version);
    assert.ok(!files.some(({ file }) => file.startsWith("legalv1/")), version);
    const manifest = manifestOf(version);
    assert.deepEqual(manifest.files, ["formatv0", "canvas", "admissionv0", "format", "deploymentv1", "legalv2", "consentagev1", "exportv1"]);
    assert.deepEqual(manifest.exports["./legalv2"], { types: "./legalv2/index.d.ts" });
    assert.equal(manifest.exports["./legalv1"], undefined);
  }
  // A release of the line 0.14 built again must get the same package: legalv1.
  assert.ok(filesOf("0.14.9", tree).some(({ file }) => file === "legalv1/index.d.ts"));
});

test("from the line 0.17 on, the package holds and exports the types of the legal texts' version 3, legalv3, in place of legalv2, and from the line 0.37 on version 4, legalv4, in place of legalv3", () => {
  assert.equal(LEGAL_V3_LINE, "0.17");
  assert.equal(LEGAL_V4_LINE, "0.37");
  const tree = treeOf(spec);
  for (const [version, held] of [["0.17.0", "legalv3"], ["0.36.9", "legalv3"], ["0.37.0", "legalv4"], ["1.0.0", "legalv4"]]) {
    const files = filesOf(version, tree);
    assert.deepEqual(files.filter(({ file }) => file.startsWith("legal")), [{ file: `${held}/index.d.ts`, from: `types/${held}/index.d.ts` }], version);
    const manifest = manifestOf(version);
    assert.deepEqual(manifest.files, ["formatv0", "canvas", "admissionv0", "format", deploymentOfLine(version), held, "consentagev1", exportOfLine(version), ...(compareLines(version.split(".").slice(0, 2).join("."), FIRST_WIDGET_PROTOCOL_LINE) >= 0 ? ["widget-protocol"] : [])]);
    assert.deepEqual(Object.keys(manifest.exports).filter((key) => key.startsWith("./legal")), [`./${held}`], version);
    assert.deepEqual(manifest.exports[`./${held}`], { types: `./${held}/index.d.ts` });
  }
});

test("from the line 0.17 on, the package holds and exports the types of the export's version 2, exportv2, in place of exportv1, from the line 0.18 on exportv3 in place of both, from the line 0.19 on exportv4 in place of all three, from the line 0.20 on exportv5 in place of all four, from the line 0.22 on exportv6 in place of all five, from the line 0.23 on exportv7 in place of all six, from the line 0.25 on exportv8 in place of all seven, from the line 0.27 on exportv9 in place of all eight, from the line 0.28 on exportv10 in place of all nine, from the line 0.30 on exportv11 in place of all ten, from the line 0.31 on exportv12 in place of all eleven, from the line 0.35 on exportv13 in place of all twelve, from the line 0.37 on exportv14 in place of all thirteen, and from the line 0.38 on exportv15 in place of all fourteen", () => {
  assert.equal(EXPORT_V2_LINE, "0.17");
  assert.equal(EXPORT_V3_LINE, "0.18");
  assert.equal(EXPORT_V4_LINE, "0.19");
  assert.equal(EXPORT_V5_LINE, "0.20");
  assert.equal(EXPORT_V6_LINE, "0.22");
  assert.equal(EXPORT_V7_LINE, "0.23");
  assert.equal(EXPORT_V8_LINE, "0.25");
  assert.equal(EXPORT_V9_LINE, "0.27");
  assert.equal(EXPORT_V10_LINE, "0.28");
  assert.equal(EXPORT_V11_LINE, "0.30");
  assert.equal(EXPORT_V12_LINE, "0.31");
  assert.equal(EXPORT_V13_LINE, "0.35");
  assert.equal(EXPORT_V14_LINE, "0.37");
  assert.equal(EXPORT_V15_LINE, "0.38");
  const tree = treeOf(spec);
  for (const version of ["0.17.0", "0.18.0", "0.19.0", "0.20.0", "0.22.0", "0.23.0", "0.25.0", "0.27.0", "0.28.0", "0.30.0", "0.31.0", "0.35.0", "0.37.0", "0.38.0", "1.0.0"]) {
    const name = exportOfLine(version);
    const files = filesOf(version, tree).filter(({ file }) => !file.startsWith("widget-protocol/"));
    assert.deepEqual(files.at(-1), { file: `${name}/index.d.ts`, from: `types/${name}/index.d.ts` }, version);
    assert.equal(files.filter(({ file }) => file.startsWith("export")).length, 1, version);
    const manifest = manifestOf(version);
    assert.deepEqual(manifest.exports[`./${name}`], { types: `./${name}/index.d.ts` });
    for (const other of ["exportv1", "exportv2", "exportv3", "exportv4", "exportv5", "exportv6", "exportv7", "exportv8", "exportv9", "exportv10", "exportv11", "exportv12", "exportv13", "exportv14", "exportv15"].filter((each) => each !== name)) assert.equal(manifest.exports[`./${other}`], undefined, version);
  }
  // A release of the line 0.16 built again must get the same package: exportv1.
  assert.equal(exportOfLine("0.16.9"), "exportv1");
  assert.deepEqual(filesOf("0.16.9", tree).at(-1), { file: "exportv1/index.d.ts", from: "types/exportv1/index.d.ts" });
  assert.equal(manifestOf("0.16.9").files.at(-1), "exportv1");
});

test("from the line 0.5 on, the package holds and exports the types of <novatrail-canvas> too", () => {
  assert.equal(FIRST_CANVAS_LINE, "0.5");
  const canvas = ["canvas/index.d.ts", "types/canvas/index.d.ts"];
  for (const version of ["0.5.0", "0.7.9"]) {
    assert.deepEqual(filesOf(version).at(-1), { file: canvas[0], from: canvas[1] }, version);
    const manifest = manifestOf(version);
    assert.deepEqual(manifest.exports, {
      "./formatv0": { types: "./formatv0/index.d.ts" },
      "./formatv0/open": { types: "./formatv0/open/index.d.ts" },
      "./canvas": { types: "./canvas/index.d.ts" },
      "./package.json": "./package.json",
    });
    assert.deepEqual(manifest.files, ["formatv0", "canvas"]);
    assert.match(manifest.description, /^The types of NovaTrail's module format .* And the types of the element <novatrail-canvas>/);
  }
  // A package of the line 0.4 must be the one published: the package.json of the archive of
  // v0.4.1, as npm holds it, field for field and in its order.
  assert.equal(
    JSON.stringify(manifestOf("0.4.1"), null, 2),
    JSON.stringify(
      {
        name: "@altnovatrail/spec",
        version: "0.4.1",
        description: "The types of NovaTrail's module format for TypeScript, generated from its schemas: the parts of a module and their open views, the canonical view, the inventory, the module index and the test vectors.",
        license: "Apache-2.0",
        repository: { type: "git", url: "git+https://github.com/altnovatrail/spec.git" },
        type: "module",
        exports: {
          "./formatv0": { types: "./formatv0/index.d.ts" },
          "./formatv0/open": { types: "./formatv0/open/index.d.ts" },
          "./package.json": "./package.json",
        },
        files: ["formatv0"],
        sideEffects: false,
      },
      null,
      2,
    ),
  );
  assert.equal(filesOf("0.4.9").length, filesOf("0.5.0").length - 1);
  for (const version of ["", "v0.4.0", "0.4", "0.04.0", "0.4.0-rc.1"]) assert.throws(() => archiveOf(version), /is not MAJOR\.MINOR\.PATCH/, version);
});

test("the package is written of the working tree, of files alone", () => {
  const root = tree();
  try {
    writePackage(root, "1.2.3", path.join(root, "out"));
    for (const { file, from } of FILES) assert.equal(fs.readFileSync(path.join(root, "out", file), "utf8"), `${from}\n`);
    assert.deepEqual(JSON.parse(fs.readFileSync(path.join(root, "out", "package.json"), "utf8")), manifestOf("1.2.3"));
    writePackage(root, "0.4.3", path.join(root, "earlier"));
    assert.equal(fs.existsSync(path.join(root, "earlier", "canvas")), false);
    assert.equal(fs.readFileSync(path.join(root, "earlier", "formatv0/index.d.ts"), "utf8"), "types/formatv0/index.d.ts\n");
    assert.throws(() => writePackage(root, "1.2.3", path.join(root, "out")), /out is there already/);
    fs.rmSync(path.join(root, "types/formatv0/index.d.ts"));
    fs.symlinkSync("../../LICENSE", path.join(root, "types/formatv0/index.d.ts"));
    assert.throws(() => writePackage(root, "1.2.3", path.join(root, "linked")), /types\/formatv0\/index\.d\.ts is no file of .*: run just types/);
    assert.equal(fs.existsSync(path.join(root, "linked")), false);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("the package is written of a commit's objects, not of the working tree", () => {
  const { dir, git } = scratchRepository("types-npm-commit-");
  try {
    // A commit of the line 0.4, which has no types of <novatrail-canvas>: its package is the one
    // its line holds, and the package of a later line is no package of it.
    for (const { from } of filesOf("0.4.0")) writeFile(dir, git, from, `${from} at the commit\n`);
    git("commit", "--quiet", "-m", "the package's files");
    const earlier = git("rev-parse", "HEAD");
    writePackage(dir, "0.4.0", path.join(dir, "earlier"), earlier);
    assert.throws(() => writePackage(dir, "0.5.0", path.join(dir, "later"), earlier), /types\/canvas\/index\.d\.ts is no file of [0-9a-f]{40}/);
    writeFile(dir, git, "types/canvas/index.d.ts", "types/canvas/index.d.ts at the commit\n");
    git("commit", "--quiet", "-m", "the types of the element");
    const commit = git("rev-parse", "HEAD");
    writePackage(dir, "0.5.0", path.join(dir, "later"), commit);
    assert.equal(fs.readFileSync(path.join(dir, "later", "canvas/index.d.ts"), "utf8"), "types/canvas/index.d.ts at the commit\n");
    fs.writeFileSync(path.join(dir, "LICENSE"), "changed since\n");
    writePackage(dir, "0.4.0", path.join(dir, "out"), commit);
    assert.equal(fs.readFileSync(path.join(dir, "out", "LICENSE"), "utf8"), "LICENSE at the commit\n");
    assert.equal(fs.readFileSync(path.join(dir, "out", "formatv0/open/index.d.ts"), "utf8"), "types/formatv0/open/index.d.ts at the commit\n");

    git("rm", "--quiet", "tools/types/npm/README.md");
    fs.mkdirSync(path.join(dir, "tools/types/npm"), { recursive: true });
    fs.symlinkSync("../../../LICENSE", path.join(dir, "tools/types/npm/README.md"));
    git("add", "--all");
    git("commit", "--quiet", "-m", "a link in the place of a file");
    assert.throws(() => writePackage(dir, "0.4.0", path.join(dir, "linked"), "HEAD"), /tools\/types\/npm\/README\.md is no file of HEAD/);
    git("rm", "--quiet", "tools/types/npm/README.md");
    git("commit", "--quiet", "-m", "no README");
    assert.throws(() => writePackage(dir, "0.4.0", path.join(dir, "missing"), "HEAD"), /tools\/types\/npm\/README\.md is no file of HEAD/);
    assert.throws(() => writePackage(dir, "0.4.0", path.join(dir, "nowhere"), "no-such-commit"), /git -C .* ls-tree .* failed/);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test("npm packs the package, and the archive is read back", () => {
  const root = tree();
  const dir = scratch("types-npm-pack-");
  try {
    const archive = packOf(root, "0.4.0", dir);
    assert.equal(archive, path.join(dir, "altnovatrail-spec-0.4.0.tgz"));
    assert.deepEqual(listing(archive), ["package/LICENSE", "package/README.md", "package/formatv0/index.d.ts", "package/formatv0/open/index.d.ts", "package/package.json"]);
    const later = packOf(root, "0.5.0", dir);
    assert.deepEqual(listing(later), ["package/LICENSE", "package/README.md", "package/canvas/index.d.ts", "package/formatv0/index.d.ts", "package/formatv0/open/index.d.ts", "package/package.json"]);
    assert.throws(() => packOf(root, "0.4.0", dir), /altnovatrail-spec-0\.4\.0\.tgz is there already/);

    const failing = path.join(dir, "npm-cli.js");
    fs.writeFileSync(failing, "process.stderr.write('no registry here\\n'); process.exit(1);\n");
    assert.throws(() => packOf(root, "0.4.1", dir, undefined, failing), /npm pack failed: no registry here/);
    assert.equal(fs.existsSync(path.join(dir, "altnovatrail-spec-0.4.1.tgz")), false);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test("an archive with a file too many, or with another package.json, is refused", () => {
  const dir = scratch("types-npm-archive-");
  try {
    const archiveWith = (name, extra, manifest, version = "0.4.0") => {
      const folder = path.join(dir, name, "package");
      for (const { file } of filesOf(version)) {
        fs.mkdirSync(path.dirname(path.join(folder, file)), { recursive: true });
        fs.writeFileSync(path.join(folder, file), "a\n");
      }
      fs.writeFileSync(path.join(folder, "package.json"), JSON.stringify(manifest));
      if (extra) fs.writeFileSync(path.join(folder, extra), "b\n");
      const archive = path.join(dir, `${name}.tgz`);
      const packed = spawnSync(TAR, ["-czf", archive, "-C", path.join(dir, name), "package"], { encoding: "utf8" });
      assert.equal(packed.status, 0, packed.stderr);
      return archive;
    };
    checkArchive(archiveWith("right", null, manifestOf("0.4.0")), "0.4.0");
    assert.throws(() => checkArchive(archiveWith("extra", "index.js", manifestOf("0.4.0")), "0.4.0"), /extra\.tgz holds \[.*package\/index\.js.*\], not \[/);
    assert.throws(() => checkArchive(archiveWith("other", null, manifestOf("0.4.1")), "0.4.0"), /the package\.json of other\.tgz is not the one of @altnovatrail\/spec@0\.4\.0/);
    assert.throws(() => checkArchive(path.join(dir, "none.tgz"), "0.4.0"), /tar .* failed/);
    checkArchive(archiveWith("later", null, manifestOf("0.5.0"), "0.5.0"), "0.5.0");
    assert.throws(() => checkArchive(archiveWith("lacking", null, manifestOf("0.5.0")), "0.5.0"), /lacking\.tgz holds \[.*\], not \[.*package\/canvas\/index\.d\.ts/);
    assert.throws(() => checkArchive(archiveWith("early", null, manifestOf("0.4.0"), "0.5.0"), "0.4.0"), /early\.tgz holds \[.*package\/canvas\/index\.d\.ts.*\], not \[/);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test("the script packs spec's own package and prints the archive's path, or says why not", () => {
  const dir = scratch("types-npm-script-");
  try {
    const packed = spawnSync(process.execPath, [script, spec, "0.0.0", dir], { encoding: "utf8" });
    assert.equal(packed.status, 0, packed.stderr);
    assert.equal(packed.stdout, `${path.join(dir, "altnovatrail-spec-0.0.0.tgz")}\n`);
    const refused = spawnSync(process.execPath, [script, spec, "v0.0.0", dir], { encoding: "utf8" });
    assert.equal(refused.status, 1);
    assert.match(refused.stderr, /^npm: the version 'v0\.0\.0' is not MAJOR\.MINOR\.PATCH/);
    const usage = spawnSync(process.execPath, [script, spec], { encoding: "utf8" });
    assert.equal(usage.status, 2);
    assert.match(usage.stderr, /^usage: node tools\/types\/npm\.mjs <root> <version> <folder> \[<commit>\]/);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

// canvas reads a learner's strokes as marks on words by the vectors of this package.
test("from the line 0.31 on, the package holds the vectors of the reading of marks, as JSON, after the areas", () => {
  assert.equal(FIRST_MARKS_LINE, "0.31");
  const tree = treeOf(spec);
  const cases = fs.readdirSync(path.join(spec, "format", "vectors", "marks")).filter((name) => name.endsWith(".yaml")).sort();
  assert.ok(cases.includes("marking-a-phrase.yaml"));
  for (const version of ["0.31.0", "1.0.0"]) {
    const format = filesOf(version, tree).filter(({ file }) => file.startsWith("format/"));
    const at = format.findIndex(({ file }) => file === "format/areas.json");
    assert.deepEqual(format.slice(at + 1).filter(({ file }) => file.startsWith("format/vectors/marks/")), cases.map((name) => ({ file: `format/vectors/marks/${name.replace(/\.yaml$/, ".json")}`, from: `types/marks/${name.replace(/\.yaml$/, ".json")}` })), version);
    const manifest = manifestOf(version);
    assert.equal(manifest.exports["./format/vectors/marks/*.json"], "./format/vectors/marks/*.json");
    assert.match(manifest.description, /And the test vectors of the reading of marks, as JSON/);
  }
  const vector = JSON.parse(fs.readFileSync(path.join(spec, "types", "marks", "marking-a-phrase.json"), "utf8"));
  assert.deepEqual(vector.marked, ["no", "hat"]);
  assert.equal(filesOf("0.30.9", tree).some(({ file }) => file.startsWith("format/vectors/marks/")), false);
  assert.equal(manifestOf("0.30.9").exports["./format/vectors/marks/*.json"], undefined);
  assert.doesNotMatch(manifestOf("0.30.9").description, /reading of marks/);
});

// canvas judges a lesson's step and lands a tap by the vectors of this package.
test("from the line 0.33 on, the package holds the vectors of checks and of taps, as JSON, after the icons", () => {
  assert.equal(FIRST_CHECKS_LINE, "0.33");
  const tree = treeOf(spec);
  const casesOf = (folder) => fs.readdirSync(path.join(spec, "format", "vectors", folder)).filter((name) => name.endsWith(".yaml")).sort();
  const checks = casesOf("checks");
  const taps = casesOf("taps");
  assert.ok(checks.includes("a-single-choice-right.yaml") && taps.includes("a-narrow-gap-beside-its-beads.yaml"));
  const files = (folder, cases) => cases.map((name) => ({ file: `format/vectors/${folder}/${name.replace(/\.yaml$/, ".json")}`, from: `types/${folder}/${name.replace(/\.yaml$/, ".json")}` }));
  for (const version of ["0.33.0", "1.0.0"]) {
    const format = filesOf(version, tree).filter(({ file }) => file.startsWith("format/") && file !== ANCHOR_TITLES && !isRandom({ file }));
    const at = format.findIndex(({ file }) => file === "format/icons.json");
    assert.deepEqual(format.slice(at + 1), [...files("checks", checks), ...files("taps", taps)], version);
    const manifest = manifestOf(version);
    assert.equal(manifest.exports["./format/vectors/checks/*.json"], "./format/vectors/checks/*.json");
    assert.equal(manifest.exports["./format/vectors/taps/*.json"], "./format/vectors/taps/*.json");
    assert.match(manifest.description, /And the test vectors of the check marks of a lesson's step and of where a tap lands, as JSON/);
  }
  const vector = JSON.parse(fs.readFileSync(path.join(spec, "types", "checks", "a-single-choice-right.json"), "utf8"));
  assert.equal(vector.verdict, "right");
  assert.equal(filesOf("0.32.9", tree).some(({ file }) => file.startsWith("format/vectors/checks/") || file.startsWith("format/vectors/taps/")), false);
  assert.equal(manifestOf("0.32.9").exports["./format/vectors/checks/*.json"], undefined);
  assert.doesNotMatch(manifestOf("0.32.9").description, /check marks/);
});

// An interface shows an anchor skill's title in its own language by this package.
test("from the line 0.36 on, the package holds the titles of the anchor skills, as JSON, after the vectors of checks and of taps", () => {
  assert.equal(FIRST_ANCHOR_TITLES_LINE, "0.36");
  const tree = treeOf(spec);
  for (const version of ["0.36.0", "1.0.0"]) {
    const format = filesOf(version, tree).filter(({ file }) => file.startsWith("format/") && !isRandom({ file }));
    assert.deepEqual(format.at(-1), { file: ANCHOR_TITLES, from: "types/anchor-titles/anchor-titles.json" }, version);
    assert.ok(format.at(-2).file.startsWith("format/vectors/taps/"), version);
    const manifest = manifestOf(version);
    assert.equal(manifest.exports["./format/anchor-titles.json"], "./format/anchor-titles.json");
    assert.equal(Object.keys(manifest.exports).at(-1), "./package.json");
    assert.match(manifest.description, /And the titles of the anchor skills, as JSON/);
  }
  const titles = JSON.parse(fs.readFileSync(path.join(spec, "types", "anchor-titles", "anchor-titles.json"), "utf8"));
  assert.equal(titles.anchors["core.multiplication-table"].title.ru, "Таблица умножения");
  assert.equal(filesOf("0.35.9", tree).some(({ file }) => file === ANCHOR_TITLES), false);
  assert.equal(manifestOf("0.35.9").exports["./format/anchor-titles.json"], undefined);
  assert.doesNotMatch(manifestOf("0.35.9").description, /anchor skills/);
});

// widgets checks its generator of a place's numbers against the vectors of this package.
test("from the line 0.37 on, the package holds the vectors of the generator, as JSON, with their schema, after the titles of the anchor skills", () => {
  assert.equal(FIRST_RANDOM_LINE, "0.37");
  const tree = treeOf(spec);
  const cases = fs.readdirSync(path.join(spec, "format", "vectors", "random")).filter((name) => name.endsWith(".yaml")).sort().map((name) => name.replace(/\.yaml$/, ".json"));
  assert.ok(cases.includes("standalone.json"));
  for (const version of ["0.37.0", "1.0.0"]) {
    const format = filesOf(version, tree).filter(({ file }) => file.startsWith("format/"));
    const at = format.findIndex(({ file }) => file === ANCHOR_TITLES);
    assert.deepEqual(format.slice(at + 1), [{ file: RANDOM_SCHEMA, from: RANDOM_SCHEMA }, ...cases.map((name) => ({ file: `${RANDOM}${name}`, from: `types/random/${name}` }))], version);
    const manifest = manifestOf(version);
    assert.equal(manifest.exports[`./${RANDOM_SCHEMA}`], `./${RANDOM_SCHEMA}`);
    assert.equal(manifest.exports["./format/vectors/random/*.json"], "./format/vectors/random/*.json");
    assert.match(manifest.description, /And the test vectors of the generator, as JSON, with their schema/);
  }
  const vector = JSON.parse(fs.readFileSync(path.join(spec, "types", "random", "seed-max.json"), "utf8"));
  assert.equal(vector.seed, "18446744073709551615", "an integer of 64 bits stays a string");
  assert.equal(filesOf("0.36.9", tree).some(isRandom), false);
  assert.equal(manifestOf("0.36.9").exports["./format/vectors/random/*.json"], undefined);
  assert.doesNotMatch(manifestOf("0.36.9").description, /generator/);
});

// An interface draws a module's or a course's icon by this package.
test("from the line 0.31 on, the package holds the closed list of icons, as JSON, after the vectors of the reading of marks", () => {
  assert.equal(FIRST_ICONS_LINE, "0.31");
  const tree = treeOf(spec);
  for (const version of ["0.31.0", "1.0.0"]) {
    const format = filesOf(version, tree).filter(({ file }) => file.startsWith("format/") && !file.startsWith("format/vectors/checks/") && !file.startsWith("format/vectors/taps/") && file !== ANCHOR_TITLES && !isRandom({ file }));
    assert.deepEqual(format.at(-1), { file: "format/icons.json", from: "types/icons/icons.json" }, version);
    assert.ok(format.at(-2).file.startsWith("format/vectors/marks/"), version);
    const manifest = manifestOf(version);
    assert.equal(manifest.exports["./format/icons.json"], "./format/icons.json");
    assert.equal(Object.keys(manifest.exports).at(-1), "./package.json");
    assert.match(manifest.description, /And the closed list of icons, as JSON/);
  }
  const icons = JSON.parse(fs.readFileSync(path.join(spec, "types", "icons", "icons.json"), "utf8"));
  assert.match(icons.glyphs.star.stroke, /^M/);
  assert.equal(icons.colours.blue.to, "#0A84FF");
  assert.equal(filesOf("0.30.9", tree).some(({ file }) => file === "format/icons.json"), false);
  assert.equal(manifestOf("0.30.9").exports["./format/icons.json"], undefined);
  assert.doesNotMatch(manifestOf("0.30.9").description, /icons/);
});

test("from the line 0.26 on, the package holds the widget protocol's schemas, cases and documents, at their paths in the tree", () => {
  assert.equal(FIRST_WIDGET_PROTOCOL_LINE, "0.26");
  const tree = treeOf(spec);
  const wanted = [...tree.list("widget-protocol/schemas"), ...tree.list("widget-protocol/conformance")];
  assert.ok(wanted.includes("widget-protocol/schemas/to-widget.schema.json") && wanted.includes("widget-protocol/conformance/documents/silent.html"));
  for (const version of ["0.26.0", "1.0.0"]) {
    const held = filesOf(version, tree).filter(({ file }) => file.startsWith("widget-protocol/"));
    assert.deepEqual(held, wanted.map((from) => ({ file: from, from })), version);
    const manifest = manifestOf(version);
    assert.equal(manifest.files.at(-1), "widget-protocol");
    assert.equal(manifest.exports["./widget-protocol/schemas/*.json"], "./widget-protocol/schemas/*.json");
    assert.equal(manifest.exports["./widget-protocol/conformance/*"], "./widget-protocol/conformance/*");
    assert.match(manifest.description, /And the widget protocol: its schemas, and the cases of its conformance tests/);
  }
  assert.equal(filesOf("0.25.9", tree).some(({ file }) => file.startsWith("widget-protocol/")), false);
  assert.equal(manifestOf("0.25.9").files.includes("widget-protocol"), false);
});
