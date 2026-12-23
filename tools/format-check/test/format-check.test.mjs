// Each test breaks one thing in a trial copy of fixtures/base — a small format/ with the layout,
// the conventions, the rule tables and the layout of a module of the real one — and expects
// format-check to name it. The last tests read spec's real format/.

import { test } from "node:test";
import assert from "node:assert/strict";
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import Ajv2020 from "ajv/dist/2020.js";
import { canonicalText } from "../canonical.mjs";
import { checkAreasFile, checkIconsFile, contrastWithWhite, lessonRuleBreaches } from "../cases.mjs";
import { checkFormat } from "../main.mjs";
import { hasPage, pageOf, usePage } from "../page.mjs";
import { readModuleFile } from "../yaml.mjs";
import { exampleBreaches, fixedSetBreaches, versionProblem } from "../module.mjs";
import { differenceOf, openViewOf } from "../openview.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const base = path.join(here, "fixtures", "base");
const spec = path.join(here, "..", "..", "..");
const SAMPLE = "format/schemas/sample.schema.json";
const MANIFEST = 'module_format_version: "0.1"\ntitle: A trial module\n';
// The text of the license that every module holds (module.license).
const LICENSE = "A license of the trial modules.\n";
const COMMON = "format/schemas/common.schema.json";

// A copy of the base fixture with each [file, from, to] edit applied: from null writes the file
// anew with to, to null deletes it.
function trialCopy(edits) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "format-check-"));
  fs.cpSync(base, root, { recursive: true });
  for (const [file, from, to] of edits) {
    const target = path.join(root, file);
    if (to === null) {
      fs.rmSync(target, { recursive: true });
    } else if (from === null) {
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.writeFileSync(target, to);
    } else {
      const text = fs.readFileSync(target, "utf8");
      assert.ok(text.includes(from), `the fixture ${file} has no "${from}"`);
      fs.writeFileSync(target, text.replace(from, () => to));
    }
  }
  return root;
}

// The errors of a trial copy, after change(root) when it is given: for what an edit cannot write, a
// symbolic link or an empty folder.
function errorsOf(edits = [], change = undefined) {
  const root = trialCopy(edits);
  try {
    change?.(root);
    return checkFormat(root).errors.map((e) => `${e.file}:${e.line}: ${e.message}`);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
}

function expectOnly(edits, pattern) {
  const errors = errorsOf(edits);
  assert.equal(errors.length, 1, `expected one error, got:\n${errors.join("\n")}`);
  assert.match(errors[0], pattern);
}

// Every error matches one of the patterns, and every pattern one of the errors.
function expectEach(edits, patterns) {
  expectEachOf(errorsOf(edits), patterns);
}

function expectEachOf(errors, patterns) {
  for (const error of errors) assert.ok(patterns.some((p) => p.test(error)), `unexpected:\n${errors.join("\n")}`);
  for (const pattern of patterns) assert.ok(errors.some((e) => pattern.test(e)), `none matches ${pattern}:\n${errors.join("\n")}`);
}

// An edit of the sample schema as JSON rather than as text.
function sampleSchema(change) {
  const schema = JSON.parse(fs.readFileSync(path.join(base, SAMPLE), "utf8"));
  change(schema);
  return [SAMPLE, null, JSON.stringify(schema, null, 2)];
}

function commonSchema(change) {
  const schema = JSON.parse(fs.readFileSync(path.join(base, COMMON), "utf8"));
  change(schema);
  return [COMMON, null, JSON.stringify(schema, null, 2)];
}

const TASK = "format/schemas/task.schema.json";

function taskSchema(change) {
  const schema = JSON.parse(fs.readFileSync(path.join(base, TASK), "utf8"));
  change(schema);
  return [TASK, null, JSON.stringify(schema, null, 2)];
}

test("the base fixture is green, and its invalid examples pin how ajv names an error", () => {
  const root = trialCopy([]);
  try {
    const { errors, stats } = checkFormat(root);
    assert.deepEqual(errors, []);
    assert.deepEqual(stats, { schemas: 8, examples: 15, vectors: 26, rules: 25, openViews: 1, verdicts: 1, leaks: 1, sceneKeys: 0, marks: 0, checks: 0, taps: 0, random: 1, templates: 1, tiers: 0, pages: 0, packages: 0, indexes: 0, versions: 0, translations: 0 });
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

// The layout.

test("VERSION is MAJOR.MINOR and a newline", () => {
  expectOnly([["format/VERSION", null, "0.1"]], /^format\/VERSION:1: the version is MAJOR\.MINOR/);
  expectOnly([["format/VERSION", null, "v0.1\n"]], /^format\/VERSION:1: /);
  expectOnly([["format/VERSION", null, "0.01\n"]], /^format\/VERSION:1: /);
});

test("a schema's $id follows VERSION, and so does the version each manifest names", () => {
  expectEach(
    [["format/VERSION", null, "0.2\n"]],
    [
      /^format\/schemas\/common\.schema\.json:\d+: \$id is .*\/0\.2\/common\.schema\.json/,
      /^format\/schemas\/manifest\.schema\.json:\d+: \$id is .*\/0\.2\/manifest\.schema\.json/,
      /^format\/schemas\/sample\.schema\.json:\d+: \$id is .*\/0\.2\/sample\.schema\.json/,
      /^format\/schemas\/task\.schema\.json:\d+: \$id is .*\/0\.2\/task\.schema\.json/,
      /^format\/schemas\/verdict-vector\.schema\.json:\d+: \$id is .*\/0\.2\/verdict-vector\.schema\.json/,
      /^format\/schemas\/leak-vector\.schema\.json:\d+: \$id is .*\/0\.2\/leak-vector\.schema\.json/,
      /^format\/schemas\/random-vector\.schema\.json:\d+: \$id is .*\/0\.2\/random-vector\.schema\.json/,
      /^format\/schemas\/template-vector\.schema\.json:\d+: \$id is .*\/0\.2\/template-vector\.schema\.json/,
      /^format\/schemas\/(manifest|sample|verdict-vector|leak-vector|random-vector|template-vector|task)\.schema\.json:0: its examples and vectors go unchecked/,
      /(manifest\.yaml|manifest\/valid\/minimal\.yaml):0: names the format version 0\.1: it names 0\.2, as format\/VERSION has it/,
    ],
  );
});

test("a file outside the layout is named", () => {
  expectOnly([["format/notes.txt", null, "notes\n"]], /^format\/notes\.txt:0: format-check does not know it/);
  expectOnly([["format/vectors/widgets/task.yaml", null, "title: A title\n"]], /^format\/vectors\/widgets:0: format-check does not know it/);
  expectOnly([["format/schemas/Sample.json", null, "{}\n"]], /^format\/schemas\/Sample\.json:0: a schema is <term>\.schema\.json/);
});

test("a case is <case>.yaml, in kebab-case", () => {
  expectOnly([["format/examples/sample/valid/minimal.yml", null, "title: A sample\n"]], /valid\/minimal\.yml:0: a case is <case>\.yaml/);
  expectOnly([["format/examples/sample/valid/Minimal.yaml", null, "title: A sample\n"]], /valid\/Minimal\.yaml:0: a case is <case>\.yaml/);
  expectOnly([["format/examples/sample/other/minimal.yaml", null, "title: A sample\n"]], /sample\/other:0: examples are in valid\/ or invalid\//);
});

test("a case laid out as a module stands where the format has one", () => {
  expectOnly([["format/examples/sample/valid/whole/sample.yaml", null, "title: A sample\n"]], /sample\/valid\/whole:0: a case is <case>\.yaml: an example laid out as a module is in examples\/module\/valid\//);
  expectOnly([["format/examples/module/valid/smallest.yaml", null, MANIFEST]], /module\/valid\/smallest\.yaml:0: an example of a whole module is a folder laid out as a module/);
  expectOnly([["format/examples/module/invalid/no-title/manifest.yaml", null, MANIFEST]], /module\/invalid:0: a whole module has no invalid examples/);
  expectOnly([["format/vectors/rules/module.layout/a-file.yaml", null, MANIFEST]], /module\.layout\/a-file\.yaml:0: a case of a rule of a whole module is a folder laid out as a module/);
  expectOnly([["format/vectors/rules/yaml.no-tags/a-folder/manifest.yaml", null, "title: !!str A title\n"]], /yaml\.no-tags\/a-folder:0: a case of a YAML rule is a file/);
});

// The rules of the text and their vectors.

test("a rule the text lists has test vectors", () => {
  expectOnly([["format/README.md", "| `sample.known-tag` |", "| `sample.other` | Another rule. |\n| `sample.known-tag` |"]], /^format\/README\.md:\d+: sample\.other has no test vectors/);
});

test("a folder of vectors has its rule in the text", () => {
  expectOnly([["format/vectors/rules/sample.unlisted/a-case.yaml", null, "title: A sample\n"]], /^format\/vectors\/rules\/sample\.unlisted:0: format\/README\.md lists no rule sample\.unlisted/);
});

test("a rule listed twice is named", () => {
  expectOnly([["format/README.md", "| `sample.known-tag` |", "| `sample.known-tag` | Again. |\n| `sample.known-tag` |"]], /^format\/README\.md:\d+: the rule sample\.known-tag again/);
});

test("the YAML rules of the text are those format-check checks", () => {
  expectEach(
    [["format/README.md", "| `yaml.no-tags` | The file MUST NOT contain tags. |\n", ""]],
    [/^format\/README\.md:0: format-check checks yaml\.no-tags, and the text does not list it/, /^format\/vectors\/rules\/yaml\.no-tags:0: format\/README\.md lists no rule yaml\.no-tags/],
  );
  expectEach(
    [["format/README.md", "| `yaml.no-tags` |", "| `yaml.no-comments` | The file MUST NOT contain comments. |\n| `yaml.no-tags` |"]],
    [/format-check does not check yaml\.no-comments/, /yaml\.no-comments has no test vectors/],
  );
});

test("the text is there", () => {
  expectOnly([["format/README.md", "", null]], /^format\/README\.md:0: the text of the format is missing/);
});

// Schemas: reading.

test("a schema is JSON, with no key twice", () => {
  expectEach([[SAMPLE, '"title": "Sample",', '"title": "Sample"']], [/^format\/schemas\/sample\.schema\.json:1: not JSON/, /sample\.schema\.json:0: its examples and vectors go unchecked/]);
  expectEach([[SAMPLE, '"title": "Sample",', '"title": "Sample",\n  "title": "Sample again",']], [/sample\.schema\.json:\d+: a key that its object has already/, /sample\.schema\.json:0: its examples and vectors go unchecked/]);
});

test("a schema is in 2020-12 and passes its meta-schema", () => {
  const unchecked = /sample\.schema\.json:0: its examples and vectors go unchecked/;
  expectEach([sampleSchema((s) => (s.$schema = "http://json-schema.org/draft-07/schema#"))], [/sample\.schema\.json:2: \$schema is https:\/\/json-schema\.org\/draft\/2020-12\/schema/, unchecked]);
  expectEach([sampleSchema((s) => (s.properties.count.type = "whole"))], [/sample\.schema\.json:\d+: the 2020-12 meta-schema: \/properties\/count\/type/, unchecked]);
});

test("$id and $schema stand only at the root", () => {
  expectEach([sampleSchema((s) => (s.properties.details.$id = "details.json"))], [/sample\.schema\.json:\d+: \$id stands only at the root/, /go unchecked/]);
});

// Schemas: the conventions.

const unchecked = /^format\/schemas\/sample\.schema\.json:0: its examples and vectors go unchecked/;
const sampleBreaks = (change, pattern) => expectEach([sampleSchema(change)], [pattern, unchecked]);

test("a reference is relative, in one of three forms", () => {
  sampleBreaks((s) => (s.properties.tags.items.$ref = "https://altnovatrail.github.io/spec/format/0.1/common.schema.json#/$defs/tag"), /a reference is #\/\$defs\/<name>, <file>\.schema\.json or <file>\.schema\.json#\/\$defs\/<name>/);
  sampleBreaks((s) => (s.properties.tags.items.$ref = "../0.1/common.schema.json#/$defs/tag"), /a reference is #\/\$defs/);
  sampleBreaks((s) => (s.properties.tags.items.$ref = "common.schema.json#/properties/tag"), /a reference is #\/\$defs/);
  sampleBreaks((s) => (s.properties.tags.items.$ref = "other.schema.json#/$defs/tag"), /no schema other\.schema\.json in format\/schemas\//);
  sampleBreaks((s) => (s.properties.tags.items.$ref = "common.schema.json#/$defs/label"), /common\.schema\.json defines no label/);
});

test("the root has a title and a description, and every field a description", () => {
  sampleBreaks((s) => delete s.title, /the root has title/);
  sampleBreaks((s) => delete s.properties.count.description, /a field's subschema has a description/);
  sampleBreaks((s) => delete s.properties.weights.additionalProperties.description, /a field's subschema has a description/);
  sampleBreaks((s) => delete s.properties.notes.patternProperties["^[a-z]+$"].description, /a field's subschema has a description/);
});

test("a condition needs no description", () => {
  // title is declared at the root, which always applies, so not may name it with no description.
  assert.deepEqual(errorsOf([sampleSchema((s) => (s.not = { properties: { title: { const: "Untitled" } }, required: ["title"] }))]), []);
});

test("only the format's keywords", () => {
  sampleBreaks((s) => (s.properties.count.nullable = true), /nullable: no keyword of the format/);
  sampleBreaks((s) => (s.definitions = {}), /definitions: no keyword of the format/);
  sampleBreaks((s) => (s.properties.tags.minContains = 1), /minContains: no keyword of the format/);
  sampleBreaks((s) => (s.properties.count["x-hidden"] = true), /x-hidden: the format's annotations are x-open and x-text/);
});

test("no dependentSchemas, and no $ref beside oneOf or anyOf: ajv validates them wrongly", () => {
  const dependent = /dependentSchemas: ajv 8\.20\.0 counts the fields of the place as unevaluated when its key is absent; write allOf with if: \{required: \[<key>\]\} and then/;
  sampleBreaks((s) => (s.dependentSchemas = { count: { properties: { level: { const: "high", description: "High, when counted." } } } }), dependent);
  // What it holds is checked too.
  expectEach([sampleSchema((s) => (s.dependentSchemas = { count: { properties: { Level: { const: "high", description: "High, when counted." } } } }))], [dependent, /Level: a name in snake_case/, unchecked]);
  const beside = (keyword) => new RegExp(`sample\\.schema\\.json:\\d+: ${keyword} beside \\$ref: ajv 8\\.20\\.0 counts the fields of the place as unevaluated when a branch other than the first passes; put the \\$ref or the ${keyword} in allOf`);
  const atItem = (keyword) => (s) => {
    s.properties.item.$ref = s.properties.item.allOf[0].$ref;
    delete s.properties.item.allOf;
    if (keyword === "anyOf") {
      s.properties.item.anyOf = s.properties.item.oneOf;
      delete s.properties.item.oneOf;
    }
  };
  sampleBreaks(atItem("oneOf"), beside("oneOf"));
  sampleBreaks(atItem("anyOf"), beside("anyOf"));
});

test("x-open is true, in a field's subschema", () => {
  sampleBreaks((s) => (s.properties.count["x-open"] = false), /x-open is true, or absent/);
  sampleBreaks((s) => (s["x-open"] = true), /x-open stands only in a field's subschema/);
  sampleBreaks((s) => (s.properties.tags.items["x-open"] = true), /x-open stands only in a field's subschema/);
});

test("x-text is one of its marks, in a field's subschema, and nowhere under if, not, contains or propertyNames", () => {
  assert.deepEqual(errorsOf([sampleSchema((s) => (s.properties.count["x-text"] = "text"))]), []);
  sampleBreaks((s) => (s.properties.count["x-text"] = "prose"), /x-text is one of text, words, strings, picture, or absent/);
  sampleBreaks((s) => (s["x-text"] = "text"), /x-text stands only in a field's subschema/);
  sampleBreaks((s) => (s.properties.tags.items["x-text"] = "text"), /x-text stands only in a field's subschema/);
  sampleBreaks((s) => (s.if.properties.level["x-text"] = "text"), /x-text counts for nothing under if, not, contains or propertyNames/);
});

test("x-open stands nowhere under if, not, contains or propertyNames", () => {
  const nothing = /x-open counts for nothing under if, not, contains or propertyNames/;
  sampleBreaks((s) => (s.if.properties.level["x-open"] = true), nothing);
  sampleBreaks((s) => (s.not = { properties: { title: { const: "Untitled", "x-open": true } } }), nothing);
  sampleBreaks((s) => (s.properties.tags.contains = { properties: { a: { type: "string", description: "A field.", "x-open": true } }, unevaluatedProperties: false }), nothing);
  // A definition that serves only as a condition is a condition.
  sampleBreaks((s) => {
    s.$defs = { high: { properties: { level: { const: "high", "x-open": true } } } };
    s.if = { $ref: "#/$defs/high" };
  }, nothing);
  // One that serves only under contains holds no mark either; one that serves a field too may.
  const probe = { properties: { a: { type: "string", description: "A field.", "x-open": true } } };
  const underContains = (s) => {
    s.$defs = { probe };
    s.properties.tags.contains = { $ref: "#/$defs/probe", unevaluatedProperties: false };
  };
  sampleBreaks(underContains, nothing);
  const alsoAField = (s) => {
    underContains(s);
    s.properties.probe = { $ref: "#/$defs/probe", unevaluatedProperties: false, description: "A probe." };
  };
  assert.deepEqual(errorsOf([sampleSchema(alsoAField)]), []);
});

test("an object is closed at its place, and only there", () => {
  sampleBreaks((s) => delete s.properties.details.unevaluatedProperties, /an object, open at its place: the place has unevaluatedProperties: false/);
  sampleBreaks((s) => delete s.properties.item.unevaluatedProperties, /an object, open at its place/);
  expectEach([sampleSchema((s) => (s.properties.details.unevaluatedProperties = true))], [/unevaluatedProperties is false/, /an object, open at its place/, unchecked]);
  expectEach(
    [commonSchema((s) => (s.$defs.base.unevaluatedProperties = false))],
    [/common\.schema\.json:\d+: unevaluatedProperties stands only at an object's place/, /sample\.schema\.json:1: not compiled: it refers to common\.schema\.json/, unchecked],
  );
});

test("an object closed by its parts is open at its place", () => {
  // A $ref to an object and nothing more is the place's object, so the place closes it.
  sampleBreaks((s) => (s.properties.base = { $ref: "common.schema.json#/$defs/base", description: "A bare base." }), /an object, open at its place/);
});

test("additionalProperties is a map's schema, with propertyNames", () => {
  sampleBreaks((s) => (s.properties.details.additionalProperties = false), /additionalProperties is a map's schema of its values/);
  sampleBreaks((s) => delete s.properties.weights.propertyNames, /a map, with additionalProperties, has propertyNames/);
});

test("false stands only as the value of unevaluatedProperties", () => {
  sampleBreaks((s) => (s.properties.count.not = false), /false stands only as the value of unevaluatedProperties/);
});

test("names are in snake_case", () => {
  sampleBreaks((s) => (s.properties.Count = { type: "integer", description: "Another count." }), /Count: a name in snake_case/);
  expectEach([commonSchema((s) => (s.$defs.Base = { type: "string", description: "A base." }))], [/common\.schema\.json:\d+: Base: a name in snake_case/, /sample\.schema\.json:1: not compiled/, unchecked]);
});

test("a pattern stays within the subset", () => {
  sampleBreaks((s) => (s.properties.weights.propertyNames.pattern = "^\\w+$"), /pattern "\^\\\\w\+\$": the escape \\w is no token of the format/);
  sampleBreaks((s) => (s.properties.notes.patternProperties = { "^[a-z].*$": { type: "string", description: "A note." } }), /patternProperties "\^\[a-z\]\.\*\$": a \. that is no letter/);
  sampleBreaks((s) => (s.properties.weights.propertyNames.pattern = "^[a-z]{1,2000}$"), /the count 2000, above 1000/);
});

test("a property an if names is declared by a part that always applies", () => {
  sampleBreaks((s) => (s.if.properties.extra = { const: "x" }), /extra: named under if or not, and declared by no part that always applies/);
  // Declared in a oneOf branch only, it is no better: the branch need not apply.
  sampleBreaks((s) => (s.properties.item.if = { properties: { a: { const: "x" } } }), /a: named under if or not/);
});

test("why: ajv counts a property of an if that failed as evaluated when there is an else", () => {
  // 2020-12 drops the annotations of a subschema that fails, so x is unevaluated here and the value
  // invalid. ajv 8.20.0 accepts it, and its own test runner skips this case of the JSON Schema Test
  // Suite. When ajv changes, this test says so, and the rule of checkPlace can be read again.
  const ajv = new Ajv2020({ allErrors: true });
  const validate = ajv.compile({
    type: "object",
    properties: { kind: { type: "string" } },
    if: { properties: { kind: { const: "a" }, x: { type: "string" } } },
    then: { required: ["kind"] },
    else: { required: ["kind"] },
    unevaluatedProperties: false,
  });
  assert.equal(validate({ kind: "b", x: "q" }), true);
});

test("a schema that refers to a broken one is not compiled, in one line", () => {
  expectEach([commonSchema((s) => delete s.title)], [/common\.schema\.json:\d+: the root has title/, /sample\.schema\.json:1: not compiled: it refers to common\.schema\.json, which has errors/, /sample\.schema\.json:0: its examples and vectors go unchecked/]);
});

// Examples.

test("a valid example passes its schema", () => {
  expectOnly([["format/examples/sample/valid/minimal.yaml", null, "title: A sample\ncount: -1\n"]], /valid\/minimal\.yaml:0: does not pass its schema: minimum at #\/count/);
});

test("a valid example names no error", () => {
  expectOnly([["format/examples/sample/valid/minimal.yaml", null, "# error: type at #\ntitle: A sample\n"]], /valid\/minimal\.yaml:1: a valid example names no error/);
});

test("an invalid example gives the error it names", () => {
  expectOnly([["format/examples/sample/invalid/wrong-count.yaml", "count: many", "count: 2"]], /wrong-count\.yaml:1: passes its schema, and names type at #\/count/);
  expectOnly([["format/examples/sample/invalid/wrong-count.yaml", "type at #/count", "type at #/level"]], /wrong-count\.yaml:1: gives no type at #\/level; it gives type at #\/count/);
  expectOnly([["format/examples/sample/invalid/wrong-count.yaml", "type at #/count", "minimum at #/count"]], /gives no minimum at #\/count/);
});

test("an invalid example's first line names its error, and never what holds the failing keyword", () => {
  expectOnly([["format/examples/sample/invalid/wrong-count.yaml", "# error: type at #/count\n", ""]], /wrong-count\.yaml:1: an invalid example's first line is # error: <keyword> at <location>/);
  expectOnly([["format/examples/sample/invalid/wrong-count.yaml", "type at #/count", "type #/count"]], /wrong-count\.yaml:1: the first line reads/);
  expectOnly([["format/examples/sample/invalid/wrong-count.yaml", "type at #/count", "type at /count"]], /wrong-count\.yaml:1: the first line reads/);
  expectOnly([["format/examples/sample/invalid/unknown-kind.yaml", "oneOf at #/item", "$ref at #/item"]], /unknown-kind\.yaml:1: \$ref is never named/);
  expectOnly([["format/examples/sample/invalid/high-without-count.yaml", "required at #", "if at #"]], /high-without-count\.yaml:1: if is never named/);
});

test("a location is a JSON Pointer in a URI fragment, its percent-encoding undone", () => {
  assert.deepEqual(errorsOf([["format/examples/sample/invalid/wrong-count.yaml", "type at #/count", "type at #/%63ount"]]), []);
  expectOnly([["format/examples/sample/invalid/wrong-count.yaml", "type at #/count", "type at #/%E0%A4%A"]], /is no JSON Pointer in a URI fragment/);
});

test("examples follow the YAML rules", () => {
  expectOnly([["format/examples/sample/valid/minimal.yaml", null, "title: yes\n"]], /valid\/minimal\.yaml:1: yaml\.plain-strings: "yes" reads as another value/);
  expectOnly([["format/examples/sample/invalid/wrong-count.yaml", "count: many", "count: &n many"]], /wrong-count\.yaml:3: yaml\.no-anchors: the anchor &n/);
  expectOnly([["format/examples/sample/valid/minimal.yaml", null, "title: [\n"]], /valid\/minimal\.yaml:\d+: not YAML/);
});

test("an example's term has a schema", () => {
  expectOnly([["format/examples/other/valid/a-case.yaml", null, "title: A case\n"]], /^format\/examples\/other\/valid\/a-case\.yaml:0: no schema other\.schema\.json for the examples of this term/);
});

// Vectors.

test("a vector of a YAML rule breaks that rule and no other", () => {
  expectOnly([["format/vectors/rules/yaml.no-anchors/anchor.yaml", null, "title: &name yes\n"]], /anchor\.yaml:1: breaks yaml\.plain-strings too/);
  expectOnly([["format/vectors/rules/yaml.no-anchors/anchor.yaml", null, "title: A title\n"]], /anchor\.yaml:0: breaks no yaml\.no-anchors/);
  expectOnly([["format/vectors/rules/yaml.no-anchors/anchor.yaml", null, "title: &name [A title\n"]], /anchor\.yaml:\d+: not YAML/);
});

test("a vector of a part's rule follows the YAML rules and passes the part's schema", () => {
  expectOnly([["format/vectors/rules/sample.known-tag/unknown-tag.yaml", null, "tags: [unknown]\n"]], /unknown-tag\.yaml:0: does not pass the schema of sample: required at #/);
  expectOnly([["format/vectors/rules/sample.known-tag/unknown-tag.yaml", null, "title: A sample\ntags: [~]\n"]], /unknown-tag\.yaml:2: yaml\.plain-strings/);
  expectOnly([["format/README.md", "`sample.known-tag`", "`other.known-tag`"], ["format/vectors/rules/sample.known-tag", "", null], ["format/vectors/rules/other.known-tag/unknown-tag.yaml", null, "title: A sample\n"]], /other\.known-tag\/unknown-tag\.yaml:0: no schema other\.schema\.json for the vectors of this part's rule/);
});

// The layout of a module, and the cases laid out as one.

const README = "format/README.md";
const SMALLEST = "format/examples/module/valid/smallest";
const WITH_SAMPLE = "format/examples/module/valid/with-sample";
const IN_A_MODULE = "format/vectors/rules/sample.known-tag/in-a-module";
const waiting = /^format\/README\.md:0: the cases laid out as a module go unchecked until the layout of a module is fixed/;

test("the text has one layout of a module", () => {
  expectEach([[README, "| Path | Part | Holds |", "| File | Part | Holds |"]], [/^format\/README\.md:0: the text has no layout of a module: a table whose first column is headed Path/, waiting]);
  expectEach([[README, "## 11. The manifest", "| Path | Part |\n|---|---|\n| \x60NOTICE\x60 | — |\n\n## 11. The manifest"]], [/^format\/README\.md:\d+: a second layout of a module/]);
});

test("a path of the layout is names joined by /, and may end with <path>, or with <id> and an extension", () => {
  expectEach([[README, "| \x60media/<path>\x60 |", "| \x60media/<name>.png\x60 |"]], [/README\.md:\d+: media\/<name>\.png: format-check knows the placeholders <path>, at the end of a path, and <id>, before the extension of its last name, only/, waiting]);
  expectEach([[README, "| \x60samples/<id>.yaml\x60 |", "| \x60samples/<id>/sample.yaml\x60 |"]], [/README\.md:\d+: samples\/<id>\/sample\.yaml: <id> stands only in the last name of a path/, waiting]);
  expectEach([[README, "| \x60samples/<id>.yaml\x60 |", "| \x60samples/<id>\x60 |"]], [/README\.md:\d+: samples\/<id>: <id> is followed by an extension/, waiting]);
  expectEach([[README, "| \x60samples/<id>.yaml\x60 |", "| \x60<id>.yaml\x60 |"]], [/README\.md:\d+: <id>\.yaml: a path begins with a name/, waiting]);
  expectEach([[README, "| \x60media/<path>\x60 |", "| \x60media/<path>/pictures\x60 |"]], [/README\.md:\d+: media\/<path>\/pictures: <path> stands only at the end of a path/, waiting]);
  expectEach([[README, "| \x60media/<path>\x60 |", "| \x60.media/<path>\x60 |"]], [/README\.md:\d+: \.media\/<path>: a path is names joined by \/, each of letters, digits, \., - and _, and none beginning with \./, waiting]);
  expectEach([[README, "| \x60media/<path>\x60 |", "| \x60media/*.png\x60 |"]], [/README\.md:\d+: media\/\*\.png: a path is names joined by \//, waiting]);
  // A path that is <path> alone would hold every file, and module.layout would refuse none.
  expectEach([[README, "| \x60media/<path>\x60 |", "| \x60<path>\x60 |"]], [/README\.md:\d+: <path>: a path begins with a name/, waiting]);
});

test("no row of the layout overlaps another", () => {
  const notice = "| \x60NOTICE\x60 | — | The notices of the licenses. |";
  expectEach([[README, notice, notice + "\n| \x60NOTICE\x60 | — | Again. |"]], [/README\.md:\d+: the path NOTICE overlaps NOTICE, after line \d+/, waiting]);
  expectEach([[README, notice, notice + "\n| \x60media/dot.png\x60 | — | A picture. |"]], [/README\.md:\d+: the path media\/dot\.png overlaps media\/<path>, after line \d+: one names a file or folder that the other names too/, waiting]);
  expectEach([[README, notice, notice + "\n| \x60NOTICE/<path>\x60 | — | More notices. |"]], [/README\.md:\d+: the path NOTICE\/<path> overlaps NOTICE/, waiting]);
  expectEach([[README, notice, notice + "\n| \x60media/pictures/<path>\x60 | — | Pictures. |"]], [/README\.md:\d+: the path media\/pictures\/<path> overlaps media\/<path>/, waiting]);
  // A placeholder <id> could take any name: a file of the same folder, or <path> there, meets it.
  expectEach([[README, notice, notice + "\n| \x60samples/index.yaml\x60 | — | An index. |"]], [/README\.md:\d+: the path samples\/index\.yaml overlaps samples\/<id>\.yaml/, waiting]);
  expectEach([[README, notice, notice + "\n| \x60samples/<path>\x60 | — | Anything. |"]], [/README\.md:\d+: the path samples\/<path> overlaps samples\/<id>\.yaml/, waiting]);
  expectEach([[README, notice, notice + "\n| \x60samples\x60 | — | A file. |"]], [/README\.md:\d+: the path samples overlaps samples\/<id>\.yaml/, waiting]);
  expectEach([[README, notice, notice + "\n| \x60samples/<id>.yaml\x60 | — | Again. |"]], [/README\.md:\d+: the path samples\/<id>\.yaml overlaps samples\/<id>\.yaml/, waiting]);
  // Another extension is another file.
  assert.deepEqual(errorsOf([[README, notice, notice + "\n| \x60samples/<id>.json\x60 | — | Samples as JSON. |"]]), []);
  // Deeper in its folder, a row meets <id> only by a name with its extension.
  assert.deepEqual(errorsOf([[README, notice, notice + "\n| \x60samples/media/<path>\x60 | — | Media of samples. |\n| \x60samples/README.md\x60 | — | A readme. |"]]), []);
  expectEach([[README, notice, notice + "\n| \x60samples/notes.yaml/<path>\x60 | — | Notes. |"]], [/README\.md:\d+: the path samples\/notes\.yaml\/<path> overlaps samples\/<id>\.yaml/, waiting]);
});

test("a part of the layout is a term with a schema, or —", () => {
  expectEach([[README, "| \x60NOTICE\x60 | — |", "| \x60NOTICE\x60 | Notice |"]], [/README\.md:\d+: "Notice": a part is a term in kebab-case, or —/, waiting]);
  expectEach([[README, "| \x60sample.yaml\x60 | \x60sample\x60 |", "| \x60sample.yaml\x60 | \x60other\x60 |"]], [/README\.md:\d+: the layout names the part other, and there is no schemas\/other\.schema\.json/, waiting]);
  expectEach([[README, "| \x60manifest.yaml\x60 | \x60manifest\x60 |", "| \x60manifest.yml\x60 | \x60manifest\x60 |"]], [/README\.md:\d+: the layout has no manifest\.yaml for the part manifest/, waiting]);
});

test("a whole-module example holds nothing outside the layout, names compared exactly", () => {
  expectOnly([[`${WITH_SAMPLE}/notes.txt`, null, "Notes.\n"]], /with-sample\/notes\.txt:0: module\.layout: stands at no path of the layout of a module/);
  expectOnly([[`${WITH_SAMPLE}/notice`, null, "Notices.\n"]], /with-sample\/notice:0: module\.layout: stands at no path/);
  expectOnly([[`${WITH_SAMPLE}/dot.png`, null, "PNG\n"]], /with-sample\/dot\.png:0: module\.layout: stands at no path/);
  expectEach([[`${SMALLEST}/manifest.yaml`, "", null], [`${SMALLEST}/Manifest.yaml`, null, MANIFEST]], [/smallest:0: module\.manifest: the folder holds no manifest\.yaml/, /smallest\/Manifest\.yaml:0: module\.layout: stands at no path/]);
});

test("what begins with a dot is not the module's, and an empty folder holds nothing", () => {
  const edits = [[`${WITH_SAMPLE}/.hidden`, null, "hidden\n"], [`${WITH_SAMPLE}/.git/config`, null, "[core]\n"], [`${WITH_SAMPLE}/media/.keep`, null, ""]];
  assert.deepEqual(errorsOf(edits, (root) => fs.mkdirSync(path.join(root, WITH_SAMPLE, "extras"))), []);
});

test("a symbolic link breaks module.layout", () => {
  const errors = errorsOf([], (root) => fs.symlinkSync("dot.png", path.join(root, WITH_SAMPLE, "media", "link.png")));
  assert.deepEqual(errors, ["format/examples/module/valid/with-sample/media/link.png:0: module.layout: a symbolic link: a module holds files and folders only"]);
});

test("a file at <id> is named by a local ID and holds it in id", () => {
  assert.deepEqual(errorsOf([[`${WITH_SAMPLE}/samples/a-sample.yaml`, null, "id: a-sample\ntitle: A sample\n"]]), []);
  expectOnly([[`${WITH_SAMPLE}/samples/a-sample.yaml`, null, "id: another\ntitle: A sample\n"]], /with-sample\/samples\/a-sample\.yaml:0: module\.file-ids: holds the id "another": the file of an entry is named by its id, a-sample/);
  // A file the schema refuses breaks that, and its id is not read.
  expectOnly([[`${WITH_SAMPLE}/samples/a-sample.yaml`, null, "id: another\n"]], /with-sample\/samples\/a-sample\.yaml:0: does not pass the schema of sample: required at #/);
  // A name that is no local ID stands at no path: capitals, a device name of Windows, 65 letters.
  for (const name of ["A-sample", "con", "a".repeat(65), "a_sample"]) {
    expectOnly([[`${WITH_SAMPLE}/samples/${name}.yaml`, null, "title: A sample\n"]], new RegExp(`samples/${name}\\.yaml:0: module\\.layout: stands at no path`));
  }
  expectOnly([[`${WITH_SAMPLE}/samples/more/a-sample.yaml`, null, "title: A sample\n"]], /samples\/more\/a-sample\.yaml:0: module\.layout: stands at no path/);
  expectOnly([["format/vectors/rules/module.file-ids/id-unlike-name/samples/a-sample.yaml", null, "id: a-sample\ntitle: A sample\n"]], /module\.file-ids\/id-unlike-name:0: breaks no module\.file-ids/);
});

const PNG = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00]);
const media = (file) => `${WITH_SAMPLE}/media/${file}`;

test("a media file stands at a media path and begins with its format's signature", () => {
  const webp = Buffer.concat([Buffer.from("RIFF"), Buffer.from([0x24, 0, 0, 0]), Buffer.from("WEBPVP8 ")]);
  const good = [["dot.jpg", Buffer.from([0xff, 0xd8, 0xff, 0xe0])], ["dot.webp", webp], ["tag.mp3", Buffer.from("ID3\x04\x00")], ["frame.mp3", Buffer.from([0xff, 0xfb, 0x90, 0x64])], ["pictures/dot.png", PNG]];
  assert.deepEqual(errorsOf(good.map(([file, bytes]) => [media(file), null, bytes])), []);
  const bad = [
    ["dot.jpg", PNG, "JPEG"],
    ["dot.png", Buffer.from([0xff, 0xd8, 0xff]), "PNG"],
    ["dot.webp", Buffer.concat([Buffer.from("RIFF"), Buffer.from([0x24, 0, 0, 0]), Buffer.from("WAVEfmt ")]), "WebP"],
    ["tag.mp3", Buffer.from("ID2\x04"), "MP3"],
    // A reserved bitrate index, a reserved sampling rate, and layer II.
    ["frame.mp3", Buffer.from([0xff, 0xfb, 0xf0, 0x64]), "MP3"],
    ["frame.mp3", Buffer.from([0xff, 0xfb, 0x9c, 0x64]), "MP3"],
    ["frame.mp3", Buffer.from([0xff, 0xfd, 0x90, 0x64]), "MP3"],
    ["frame.mp3", Buffer.from([0xff, 0xfb, 0x90]), "MP3"],
  ];
  for (const [file, bytes, format] of bad) {
    expectOnly([[media(file), null, bytes]], new RegExp(`media/${file.replace(".", "\\.")}:0: module\\.media: does not begin with the signature of ${format}`));
  }
  for (const file of ["Dot.png", "dot.gif", "dot.jpeg", "pictures/Dots/dot.png"]) {
    expectOnly([[media(file), null, PNG]], new RegExp(`module\\.media: ${file.replace(".", "\\.")} is no media path`));
  }
  // An extension that media_path takes and format-check knows no signature of.
  const withGif = commonSchema((s) => (s.$defs.media_path.pattern = s.$defs.media_path.pattern.replace("mp3", "mp3|gif")));
  expectOnly([withGif, [media("dot.gif"), null, PNG]], /media\/dot\.gif:0: module\.media: format-check knows no signature of \.gif/);
});

test("a vector of a rule of a whole module about media breaks it and no other", () => {
  expectOnly([["format/vectors/rules/module.media/png-holding-text/media/dot.png", null, PNG]], /module\.media\/png-holding-text:0: breaks no module\.media/);
});

test("a file of a whole-module example follows the YAML rules and passes its part's schema", () => {
  expectOnly([[`${WITH_SAMPLE}/sample.yaml`, null, "title: yes\n"]], /with-sample\/sample\.yaml:1: yaml\.plain-strings/);
  expectOnly([[`${WITH_SAMPLE}/sample.yaml`, null, "count: 2\n"]], /with-sample\/sample\.yaml:0: does not pass the schema of sample: required at #/);
  expectOnly([[`${SMALLEST}/manifest.yaml`, null, 'module_format_version: "0.1"\n']], /smallest\/manifest\.yaml:0: does not pass the schema of manifest: required at #/);
});

test("a vector of a rule of a whole module breaks that rule and no other", () => {
  expectOnly([["format/vectors/rules/module.manifest/no-manifest/manifest.yaml", null, MANIFEST]], /module\.manifest\/no-manifest:0: breaks no module\.manifest/);
  expectOnly([["format/vectors/rules/module.layout/unknown-file/notes.txt", "", null]], /module\.layout\/unknown-file:0: breaks no module\.layout/);
  expectOnly([["format/vectors/rules/module.layout/unknown-file/manifest.yaml", "", null]], /module\.layout\/unknown-file:0: breaks module\.manifest too: the folder holds no manifest\.yaml/);
  expectOnly([["format/vectors/rules/module.layout/unknown-file/manifest.yaml", null, "title: yes\n"]], /unknown-file\/manifest\.yaml:1: yaml\.plain-strings/);
});

test("a vector of a part's rule laid out as a module follows the rules of a whole module and holds that part", () => {
  expectOnly([[`${IN_A_MODULE}/notes.txt`, null, "Notes.\n"]], /in-a-module\/notes\.txt:0: module\.layout: stands at no path/);
  expectOnly([[`${IN_A_MODULE}/sample.yaml`, "", null]], /in-a-module:0: holds no file of the part sample, whose rule sample\.known-tag it is a case of/);
  expectOnly([[`${IN_A_MODULE}/sample.yaml`, null, "tags: [unknown]\n"]], /in-a-module\/sample\.yaml:0: does not pass the schema of sample: required at #/);
});

test("a manifest names the version in VERSION, but in a case of manifest.format-version", () => {
  const other = /names the format version 0\.2: it names 0\.1, as format\/VERSION has it, or it breaks manifest\.format-version/;
  expectOnly([["format/examples/manifest/valid/minimal.yaml", "0.1", "0.2"]], new RegExp(`^format/examples/manifest/valid/minimal\\.yaml:0: ${other.source}`));
  expectOnly([[`${SMALLEST}/manifest.yaml`, "0.1", "0.2"]], new RegExp(`smallest/manifest\\.yaml:0: ${other.source}`));
  expectOnly([[`${IN_A_MODULE}/manifest.yaml`, "0.1", "0.2"]], new RegExp(`in-a-module/manifest\\.yaml:0: ${other.source}`));
  expectOnly([["format/vectors/rules/manifest.format-version/unknown-version.yaml", "0.0", "0.1"]], /unknown-version\.yaml:0: names the format version 0\.1, which a reader of 0\.1 reads: a case of manifest\.format-version names one that it does not read/);
  // An invalid example breaks one thing: the version, when it shows it, or else not the version.
  assert.deepEqual(errorsOf([["format/examples/manifest/invalid/version-with-v.yaml", null, "# error: pattern at #/module_format_version\nmodule_format_version: v0.1\ntitle: A trial module\n"]]), []);
  expectOnly([["format/examples/manifest/invalid/no-title.yaml", null, '# error: required at #\nmodule_format_version: "0.2"\n']], /no-title\.yaml:0: names the format version 0\.2/);
  // A case of manifest.format-version laid out as a module.
  assert.deepEqual(errorsOf([["format/vectors/rules/manifest.format-version/in-a-module/manifest.yaml", null, 'module_format_version: "0.0"\ntitle: A trial module\n'], ["format/vectors/rules/manifest.format-version/in-a-module/LICENSE", null, LICENSE]]), []);
  expectOnly([["format/vectors/rules/manifest.format-version/in-a-module/manifest.yaml", null, MANIFEST], ["format/vectors/rules/manifest.format-version/in-a-module/LICENSE", null, LICENSE]], /format-version\/in-a-module\/manifest\.yaml:0: names the format version 0\.1, which a reader of 0\.1 reads/);
});

test("a case of manifest.format-version names a version outside the window of versions a reader reads", () => {
  const caseOf = (version, named) => versionProblem({ module_format_version: named }, version, "manifest.format-version");
  // While the format is v0, a reader reads its current version only.
  assert.match(caseOf("0.3", "0.3"), /which a reader of 0\.3 reads/);
  for (const named of ["0.2", "0.4", "1.0"]) assert.equal(caseOf("0.3", named), null, named);
  // From v1 on, the minor versions of the current major up to the reader's, and the previous major, never v0.
  for (const named of ["1.0", "1.2", "2.0", "2.1"]) assert.match(caseOf("2.1", named), /which a reader of 2\.1 reads/, named);
  for (const named of ["2.2", "3.0", "0.9"]) assert.equal(caseOf("2.1", named), null, named);
  assert.equal(caseOf("1.0", "0.5"), null);
  // Every other manifest names format/VERSION's version itself.
  assert.match(versionProblem({ module_format_version: "2.0" }, "2.1", null), /names the format version 2\.0: it names 2\.1/);
});

test("the rules of a whole module in the text are those format-check checks, and it lists manifest.format-version", () => {
  expectEach([[README, "| \x60module.layout\x60 | Every file of a module MUST stand at a path of the layout. |\n", ""]], [/^format\/README\.md:0: format-check checks module\.layout, and the text does not list it/, /^format\/vectors\/rules\/module\.layout:0: format\/README\.md lists no rule module\.layout/]);
  expectEach([[README, "| \x60module.layout\x60 |", "| \x60module.other\x60 | Another rule. |\n| \x60module.layout\x60 |"]], [/README\.md:\d+: format-check does not check module\.other: tools\/format-check\/module\.mjs has to/, /README\.md:\d+: module\.other has no test vectors/]);
  expectEach([[README, "| \x60manifest.format-version\x60 | The manifest MUST name a format version that the reader reads. |\n", ""]], [/^format\/README\.md:0: format-check checks the cases of manifest\.format-version, and the text does not list it/, /^format\/vectors\/rules\/manifest\.format-version:0: format\/README\.md lists no rule manifest\.format-version/]);
});

// The vectors of the open view.

const OPEN = "format/vectors/open-view/sample/title-and-tags";

test("a vector of the open view gives the open view of its part, whatever the order of keys", () => {
  expectOnly([[`${OPEN}/open-view.yaml`, null, "title: A sample\ntags: [first]\ncount: 2\n"]], /title-and-tags\/open-view\.yaml:0: is not the open view of part\.yaml: they differ at #\/count/);
  expectOnly([[`${OPEN}/open-view.yaml`, null, "title: A sample\n"]], /they differ at #\/tags/);
  expectOnly([[`${OPEN}/open-view.yaml`, null, "title: A sample\ntags: [second]\n"]], /they differ at #\/tags\/0/);
  expectOnly([[`${OPEN}/open-view.yaml`, null, "title: A sample\ntags: first\n"]], /they differ at #\/tags/);
  assert.deepEqual(errorsOf([[`${OPEN}/open-view.yaml`, null, "tags: [first]\ntitle: A sample\n"]]), []);
});

test("a vector of the open view: the part passes its schema, and both files follow the YAML rules", () => {
  expectOnly([[`${OPEN}/part.yaml`, null, "title: A sample\ncount: -1\n"]], /title-and-tags\/part\.yaml:0: does not pass the schema of sample: minimum at #\/count/);
  expectOnly([[`${OPEN}/part.yaml`, null, "title: yes\n"]], /title-and-tags\/part\.yaml:1: yaml\.plain-strings/);
  expectOnly([[`${OPEN}/open-view.yaml`, null, "title: yes\n"]], /title-and-tags\/open-view\.yaml:1: yaml\.plain-strings/);
});

test("a vector of the open view is a folder of a part of the layout, with part.yaml and open-view.yaml alone, and a task's with digest.yaml", () => {
  const holds = /title-and-tags:0: a vector of the open view of sample holds part\.yaml and open-view\.yaml, and nothing else/;
  expectOnly([[`${OPEN}/notes.txt`, null, "Notes.\n"]], holds);
  expectOnly([[`${OPEN}/open-view.yaml`, "", null]], holds);
  expectOnly([["format/vectors/open-view/sample/a-case.yaml", null, "title: A sample\n"]], /open-view\/sample\/a-case\.yaml:0: a vector of the open view is a folder <case>\//);
  expectOnly([["format/vectors/open-view/Sample/a-case/part.yaml", null, "title: A sample\n"]], /open-view\/Sample:0: vectors of the open view are in open-view\/<part>\/<case>\//);
  const other = ["format/vectors/open-view/other/a-case", ["part.yaml", "open-view.yaml"]];
  expectOnly(other[1].map((name) => [`${other[0]}/${name}`, null, "title: A sample\n"]), /open-view\/other\/a-case:0: other is no part of the layout of a module/);
});

// A vector of a task's open view, with task a part of the fixture's layout, whose schema marks
// nothing of a task open: its open view is {}, and digest.yaml names the digest of that.
const TASK_VIEW = "format/vectors/open-view/task/a-case";
const EMPTY_DIGEST = "sha256:44136fa355b3678a1146ad16f7e8649e94fb4fc21fe77e8310c060f61caaff8a";
const taskView = (digest = `open_view_digest: ${EMPTY_DIGEST}\n`) => [
  [README, "| `samples/<id>.yaml` | `sample` | Samples, a file for each, named by its id. |\n", "| `samples/<id>.yaml` | `sample` | Samples, a file for each, named by its id. |\n| `tasks/<id>.yaml` | `task` | Tasks, a file for each. |\n"],
  [`${TASK_VIEW}/part.yaml`, null, 'id: a-case\nitems:\n  - answer_slots:\n      - binding: anywhere\n        check: {kind: number, key: "2"}\n'],
  [`${TASK_VIEW}/open-view.yaml`, null, "{}\n"],
  ...(digest === null ? [] : [[`${TASK_VIEW}/digest.yaml`, null, digest]]),
];

test("a vector of a task's open view names the digest of the open view in digest.yaml", () => {
  assert.deepEqual(errorsOf(taskView()), []);
  expectOnly(taskView(null), /open-view\/task\/a-case:0: a vector of the open view of task holds part\.yaml, open-view\.yaml and digest\.yaml, and nothing else$/);
  expectOnly(taskView(`open_view_digest: sha256:${"0".repeat(64)}\n`), new RegExp(`a-case/digest\\.yaml:0: open_view_digest is "sha256:0{64}", and the digest of the open view is ${EMPTY_DIGEST}$`));
  expectOnly(taskView(`digest: ${EMPTY_DIGEST}\n`), new RegExp(`a-case/digest\\.yaml:0: holds open_view_digest alone, the digest of the open view: ${EMPTY_DIGEST}$`));
  expectOnly(taskView(`open_view_digest: ${EMPTY_DIGEST}\nnote: x\n`), /a-case\/digest\.yaml:0: holds open_view_digest alone/);
  expectOnly(taskView("open_view_digest: yes\n"), /a-case\/digest\.yaml:1: yaml\.plain-strings/);
});

test("the open view counts a mark only where its subschema applies and passes", () => {
  const marks = sampleSchema((s) => {
    s.properties.item["x-open"] = true;
    s.properties.item.oneOf[0].properties.a["x-open"] = true;
    // A mark in the branch of kind b counts only for an item of kind b.
    s.properties.item.oneOf[1].properties.kind["x-open"] = true;
    s.properties.details["x-open"] = true;
    s.properties.notes["x-open"] = true;
    s.properties.notes.patternProperties["^[a-z]+$"]["x-open"] = true;
    s.properties.weights["x-open"] = true;
    s.properties.weights.additionalProperties["x-open"] = true;
    // then applies when level is high.
    s.then.properties = { count: { type: "integer", description: "How many there are, open when the sample is hard.", "x-open": true } };
  });
  const part = "title: A sample\nlevel: high\ncount: 2\nitem:\n  id: one\n  kind: a\n  a: text\ndetails:\n  note: Closed.\nnotes:\n  first: Open.\nweights:\n  heavy: 3\n";
  // details keeps its place with nothing open in it, as {}.
  const view = "title: A sample\ncount: 2\nitem:\n  a: text\ndetails: {}\nnotes:\n  first: Open.\nweights:\n  heavy: 3\n";
  const files = (p, v) => [marks, [`${OPEN}/part.yaml`, null, p], [`${OPEN}/open-view.yaml`, null, v]];
  assert.deepEqual(errorsOf(files(part, view)), []);
  expectOnly(files(part.replace("level: high", "level: low"), view), /they differ at #\/count/);
});

test("the open view follows anyOf and prefixItems, and a reference to a whole schema", () => {
  const marks = sampleSchema((s) => {
    s.properties.pair = { type: "array", prefixItems: [{ type: "string" }, { type: "object", properties: { left: { type: "integer", description: "Open.", "x-open": true }, right: { type: "integer", description: "Closed." } }, unevaluatedProperties: false }], items: { type: "integer" }, description: "A pair, then numbers.", "x-open": true };
    s.properties.either = { anyOf: [{ type: "object", properties: { p: { type: "string", description: "Open in the first branch.", "x-open": true } } }, { type: "object", properties: { q: { type: "string", description: "Closed in the second." } } }], unevaluatedProperties: false, description: "One of two shapes.", "x-open": true };
    s.properties.whole = { $ref: "common.schema.json#/$defs/tag", description: "A tag, through common.", "x-open": true };
  });
  const part = "title: A sample\npair: [first, {left: 1, right: 2}, 3, 4]\neither: {p: open, q: closed}\nwhole: a-tag\n";
  const view = "title: A sample\npair: [first, {left: 1}, 3, 4]\neither: {p: open}\nwhole: a-tag\n";
  const files = (p, v) => [marks, [`${OPEN}/part.yaml`, null, p], [`${OPEN}/open-view.yaml`, null, v]];
  assert.deepEqual(errorsOf(files(part, view)), []);
  expectOnly(files(part, view.replace("pair: [first, {left: 1}, 3, 4]", "pair: [first, {left: 1}, 3]")), /they differ at #\/pair/);
  expectOnly(files(part, view.replace("pair: [first, {left: 1}, 3, 4]", "pair: {first: 1}")), /they differ at #\/pair/);
});

test("an open value whose subschemas hold a description alone is open whole, and a closed one is left out", () => {
  const json = { $id: "https://x.test/0.1/x.schema.json", properties: { scene: { description: "Any JSON.", "x-open": true }, moves: { type: "array", items: { description: "Any JSON." }, "x-open": true }, key: { description: "Any JSON, closed." } } };
  const ctx = { byName: new Map([["x.schema.json", { name: "x.schema.json", json }]]), schemaAt: () => () => true };
  const scene = { groups: [{ id: "cards", cards: [{ id: "A" }] }], choose: { from: ["cards"] } };
  assert.deepEqual(openViewOf({ scene, moves: [{ choose: "A" }, "B"], key: ["A"] }, "x.schema.json", ctx), { scene, moves: [{ choose: "A" }, "B"] });
});

// dependentSchemas beside unevaluatedProperties trips ajv 8.20.0 (the next test), so its walk is
// tested on its own, with every subschema passing.
test("the open view follows dependentSchemas when its key is present, and a reference to a whole schema", () => {
  const json = { $id: "https://x.test/0.1/x.schema.json", properties: { count: { "x-open": true }, level: {}, other: { $ref: "y.schema.json", "x-open": true } }, dependentSchemas: { count: { properties: { level: { "x-open": true } } } } };
  const other = { $id: "https://x.test/0.1/y.schema.json", properties: { inner: { "x-open": true }, hidden: {} } };
  const byName = new Map([["x.schema.json", { name: "x.schema.json", json }], ["y.schema.json", { name: "y.schema.json", json: other }]]);
  const ctx = { byName, schemaAt: () => () => true };
  assert.deepEqual(openViewOf({ count: 1, level: "low", other: { inner: 1, hidden: 2 } }, "x.schema.json", ctx), { count: 1, level: "low", other: { inner: 1 } });
  assert.deepEqual(openViewOf({ level: "low" }, "x.schema.json", ctx), {});
  assert.throws(() => openViewOf({ other: {} }, "x.schema.json", { byName: new Map([["x.schema.json", { name: "x.schema.json", json }]]), schemaAt: ctx.schemaAt }), /the reference y\.schema\.json names no schema/);
  const branching = { $id: "https://x.test/0.1/x.schema.json", oneOf: [{ properties: { a: { "x-open": true } } }] };
  assert.throws(() => openViewOf({ a: 1 }, "x.schema.json", { byName: new Map([["x.schema.json", { name: "x.schema.json", json: branching }]]), schemaAt: () => undefined }), /the subschema https:\/\/x\.test\/0\.1\/x\.schema\.json#\/oneOf\/0 cannot be validated/);
  // An if with neither then nor else brings nothing, and is not validated.
  const lone = { $id: "https://x.test/0.1/x.schema.json", properties: { a: { "x-open": true } }, if: { required: ["a"] } };
  assert.deepEqual(openViewOf({ a: 1 }, "x.schema.json", { byName: new Map([["x.schema.json", { name: "x.schema.json", json: lone }]]), schemaAt: () => undefined }), { a: 1 });
  assert.equal(differenceOf([1, { a: 1 }], [1, { a: 1 }]), null);
  assert.deepEqual(differenceOf({ a: [1] }, { a: [2] }), ["a", 0]);
  assert.deepEqual(differenceOf({ a: 1 }, { b: 1 }), ["a"]);
});

test("why: ajv drops the properties of a place beside dependentSchemas whose key is absent, and beside $ref with oneOf", () => {
  // 2020-12 counts the properties of the place as evaluated in both, and the value is valid; ajv
  // 8.20.0 refuses it. So the conventions refuse both forms, and the forms the refusal points to
  // pass. When ajv changes, this test says so, and the refusal can be lifted.
  const ajv = new Ajv2020({ allErrors: true });
  ajv.addSchema({ $id: "https://x.test/c.json", $defs: { base: { type: "object", properties: { id: { type: "string" }, kind: { type: "string" } } } } });
  const dependent = ajv.compile({ type: "object", properties: { title: { type: "string" }, count: { type: "integer" } }, dependentSchemas: { count: { properties: { title: { minLength: 1 } } } }, unevaluatedProperties: false });
  assert.equal(dependent({ title: "t" }), false);
  const branches = ajv.compile({ $id: "https://x.test/s.json", $ref: "c.json#/$defs/base", oneOf: [{ properties: { kind: { const: "a" } } }, { properties: { kind: { const: "b" } } }], unevaluatedProperties: false });
  assert.equal(branches({ id: "x", kind: "a" }), true);
  assert.equal(branches({ id: "x", kind: "b" }), false);
  const conditional = ajv.compile({ type: "object", properties: { title: { type: "string" }, count: { type: "integer" } }, allOf: [{ if: { required: ["count"] }, then: { properties: { title: { minLength: 1 } } } }], unevaluatedProperties: false });
  assert.equal(conditional({ title: "t" }), true);
  assert.equal(conditional({ title: "", count: 1 }), false);
  const branchesBesideAllOf = ajv.compile({ $id: "https://x.test/t.json", allOf: [{ $ref: "c.json#/$defs/base" }], oneOf: [{ properties: { kind: { const: "a" } } }, { properties: { kind: { const: "b" } } }], unevaluatedProperties: false });
  assert.equal(branchesBesideAllOf({ id: "x", kind: "b" }), true);
});

test("the open view of a part whose schema has errors goes unchecked with it", () => {
  expectEach([sampleSchema((s) => (s.properties.count.type = "whole"))], [/sample\.schema\.json:\d+: the 2020-12 meta-schema/, unchecked]);
});

// The vectors of verdicts.

const VERDICT = "format/vectors/verdicts/number/whole-number.yaml";
const SLOT_READING = '{value: "7", verdict: correct}';
const ITEM_VERDICT = "    verdict: correct";

test("a vector of verdicts gives the verdicts of its check kind, an answer slot's and the item's", () => {
  expectOnly([[VERDICT, SLOT_READING, '{value: "6", verdict: correct}']], /whole-number\.yaml:0: reading 1, answer slot 1: "6" gets not_yet, not correct$/);
  expectOnly([[VERDICT, SLOT_READING, '{value: "07", verdict: unreadable, reason: blank}'], [VERDICT, ITEM_VERDICT, "    verdict: unreadable"]], /"07" gets unreadable \(notation\), not unreadable \(blank\)$/);
  expectOnly([[VERDICT, ITEM_VERDICT, "    verdict: not_yet"]], /whole-number\.yaml:0: reading 1: its answer slots make the item correct, not not_yet$/);
});

test("a vector of verdicts passes its schema, reads every answer slot, and checks each by its folder's kind", () => {
  expectEach(
    [[VERDICT, SLOT_READING, '{value: "7", verdict: correct, reason: blank}']],
    [/whole-number\.yaml:0: does not pass the schema of verdict vectors: not at #\/readings\/0\/answer_slots\/0/, /whole-number\.yaml:0: does not pass the schema of verdict vectors: if at #\/readings\/0\/answer_slots\/0/, /whole-number\.yaml:0: does not pass the schema of verdict vectors: unevaluatedProperties at #\/readings\/0\/answer_slots\/0/],
  );
  expectOnly([[VERDICT, `      - ${SLOT_READING}\n`, `      - ${SLOT_READING}\n      - ${SLOT_READING}\n`]], /reading 1 reads 2 answer slots, and the item has 1$/);
  expectOnly([[VERDICT, "item:", "item:\n  title: !!str A title"]], /whole-number\.yaml:\d+: yaml\.no-tags/);
  expectEach(
    [taskSchema((s) => s.$defs.check.properties.kind.enum.push("fraction")), [VERDICT, 'check: {kind: number, key: "7"}', 'check: {kind: fraction, key: "7"}']],
    [/whole-number\.yaml:0: answer slot 1 is checked by fraction: a vector of number checks every answer slot by number$/, /task\.schema\.json:0: the check kind fraction has no vectors of verdicts in format\/vectors\/verdicts\/fraction\/$/],
  );
});

test("the vectors of verdicts are files in a folder for each check kind of the task's schema that gives verdicts", () => {
  expectOnly([["format/vectors/verdicts/whole-number.yaml", null, "item: {}\n"]], /verdicts\/whole-number\.yaml:0: vectors of verdicts are in verdicts\/<kind>\/<case>\.yaml/);
  expectOnly([["format/vectors/verdicts/number/a-folder/case.yaml", null, "item: {}\n"]], /number\/a-folder:0: a vector of verdicts is a file, <case>\.yaml$/);
  expectOnly([["format/vectors/verdicts/colour/red.yaml", null, "item: {}\n"]], /verdicts\/colour:0: no check kind of format\/schemas\/task\.schema\.json that gives verdicts is colour$/);
  expectOnly([[VERDICT, null, null]], /task\.schema\.json:0: the check kind number has no vectors of verdicts in format\/vectors\/verdicts\/number\/$/);
});

test("format-check computes the verdicts of every check kind of the task's schema", () => {
  expectOnly([taskSchema((s) => s.$defs.check.properties.kind.enum.push("colour"))], /task\.schema\.json:0: format-check computes no verdict of the check kind colour: tools\/format-check\/verdicts\.mjs has to$/);
});

test("a vector of verdicts names the trap that each wrong value matches, and none for another value", () => {
  const withTrap = [VERDICT, 'check: {kind: number, key: "7"}', 'check: {kind: number, key: "7", trap_values: [{value: "6", trap: off-by-one}]}'];
  expectOnly([withTrap, [VERDICT, SLOT_READING, '{value: "6", verdict: not_yet}'], [VERDICT, ITEM_VERDICT, "    verdict: not_yet"]], /whole-number\.yaml:0: reading 1, answer slot 1: "6" matches the trap off-by-one, not no trap$/);
  expectOnly([withTrap, [VERDICT, SLOT_READING, '{value: "5", verdict: not_yet, trap: off-by-one}'], [VERDICT, ITEM_VERDICT, "    verdict: not_yet"]], /"5" matches no trap, not the trap off-by-one$/);
  assert.deepEqual(errorsOf([withTrap, [VERDICT, SLOT_READING, '{value: "6 ", verdict: not_yet, trap: off-by-one}'], [VERDICT, ITEM_VERDICT, "    verdict: not_yet"]]), []);
  // A trap value that is right breaks task.trap-values: the item of a vector is one that a task may hold.
  expectOnly([[VERDICT, 'check: {kind: number, key: "7"}', 'check: {kind: number, key: "7", trap_values: [{value: "7", trap: off-by-one}]}']], /answer slot 1 breaks task\.trap-values: the item of a vector is one that a task may hold$/);
  expectEach(
    [[VERDICT, SLOT_READING, '{value: "7", verdict: correct, trap: off-by-one}']],
    [/does not pass the schema of verdict vectors: const at #\/readings\/0\/answer_slots\/0\/verdict/, /does not pass the schema of verdict vectors: if at #\/readings\/0\/answer_slots\/0/, /does not pass the schema of verdict vectors: unevaluatedProperties at #\/readings\/0\/answer_slots\/0/],
  );
});

test("the vectors of verdicts need the schema of verdict vectors, and the check kinds of the task's", () => {
  expectOnly([["format/schemas/verdict-vector.schema.json", null, null]], /^format\/vectors\/verdicts:0: no schema verdict-vector\.schema\.json for the vectors of verdicts$/);
  expectOnly([taskSchema((s) => delete s.$defs.check.properties.kind.enum)], /^format\/vectors\/verdicts:0: format\/schemas\/task\.schema\.json names no check kinds .* the vectors of verdicts go unchecked$/);
});

// The rules of a task that format-check implements, on every task it reads.

const trapTask = (value) => `items:\n  - answer_slots:\n      - binding: anywhere\n        check: {kind: number, key: "7", trap_values: [{value: "${value}", trap: off-by-one}]}\n`;

test("a valid example of a task breaks none of the rules of a task that format-check implements", () => {
  expectOnly([["format/examples/task/valid/right-trap.yaml", null, trapTask("7")]], /task\/valid\/right-trap\.yaml:0: breaks task\.trap-values$/);
  assert.deepEqual(errorsOf([["format/examples/task/valid/wrong-trap.yaml", null, trapTask("6")]]), []);
});

test("a case of a rule of a task that format-check implements breaks it, and a case of another rule none of them", () => {
  const listed = (rule) => ["format/README.md", "| `sample.known-tag` |", `| \`${rule}\` | A rule of a task. |\n| \`sample.known-tag\` |`];
  const vector = (rule, text) => [`format/vectors/rules/${rule}/a-case.yaml`, null, text];
  assert.deepEqual(errorsOf([listed("task.trap-values"), vector("task.trap-values", trapTask("7"))]), []);
  expectOnly([listed("task.trap-values"), vector("task.trap-values", trapTask("6"))], /task\.trap-values\/a-case\.yaml:0: breaks no task\.trap-values$/);
  expectOnly([listed("task.other"), vector("task.other", trapTask("7"))], /task\.other\/a-case\.yaml:0: breaks task\.trap-values$/);
});

test("the tasks of a case laid out as a module are checked against the rules of a task that format-check implements", () => {
  const layout = ["format/README.md", "| `media/<path>` | — | Pictures and sound. |", "| `tasks/<id>.yaml` | `task` | Tasks. |\n| `media/<path>` | — | Pictures and sound. |"];
  const listed = ["format/README.md", "| `sample.known-tag` |", "| `task.trap-values` | A rule of a task. |\n| `sample.known-tag` |"];
  const folder = (at, task) => [[`${at}/manifest.yaml`, null, MANIFEST], [`${at}/LICENSE`, null, LICENSE], [`${at}/tasks/seven.yaml`, null, task]];
  const vectorAt = "format/vectors/rules/task.trap-values/in-a-module";
  assert.deepEqual(errorsOf([layout, listed, ...folder(vectorAt, trapTask("7"))]), []);
  expectOnly([layout, listed, ...folder(vectorAt, trapTask("6"))], /task\.trap-values\/in-a-module:0: breaks no task\.trap-values$/);
  expectOnly([layout, ...folder("format/examples/module/valid/with-a-task", trapTask("7"))], /with-a-task\/tasks\/seven\.yaml:0: breaks task\.trap-values$/);
});

// lesson.no-leaks, the rule of a lesson that format-check implements, on the lessons of a case laid
// out as a module: a trial lesson schema, a layout with tasks and lessons, and a lesson whose title
// comes before its task.
const LESSON_SCHEMA = JSON.stringify({
  $schema: "https://json-schema.org/draft/2020-12/schema",
  $id: "https://altnovatrail.github.io/spec/format/0.1/lesson.schema.json",
  title: "Lesson",
  description: "A trial lesson: its title, and segments that name tasks.",
  type: "object",
  properties: {
    title: { type: "string", description: "What the lesson is called." },
    segments: {
      type: "array",
      items: { type: "object", properties: { task: { type: "string", description: "A task, by its local ID." } }, unevaluatedProperties: false },
      description: "The segments of the lesson.",
    },
  },
  unevaluatedProperties: false,
});

test("the lessons of a case laid out as a module are checked against lesson.no-leaks, whose cases are folders", () => {
  const layout = ["format/README.md", "| `media/<path>` | — | Pictures and sound. |", "| `tasks/<id>.yaml` | `task` | Tasks. |\n| `lessons/<id>.yaml` | `lesson` | Lessons. |\n| `media/<path>` | — | Pictures and sound. |"];
  const listed = (rule) => ["format/README.md", "| `sample.known-tag` |", `| \`${rule}\` | A rule of a lesson. |\n| \`sample.known-tag\` |`];
  const schema = ["format/schemas/lesson.schema.json", null, LESSON_SCHEMA];
  const seven = 'items:\n  - answer_slots:\n      - binding: anywhere\n        check: {kind: number, key: "7"}\n';
  const folder = (at, title) => [[`${at}/manifest.yaml`, null, MANIFEST], [`${at}/LICENSE`, null, LICENSE], [`${at}/tasks/seven.yaml`, null, seven], [`${at}/lessons/ladder.yaml`, null, `title: ${title}\nsegments:\n  - task: seven\n`]];
  const vectorAt = "format/vectors/rules/lesson.no-leaks/in-a-module";
  assert.deepEqual(errorsOf([layout, schema, listed("lesson.no-leaks"), ...folder(vectorAt, "A ladder of 7 rungs")]), []);
  expectOnly([layout, schema, listed("lesson.no-leaks"), ...folder(vectorAt, "A ladder")], /lesson\.no-leaks\/in-a-module:0: breaks no lesson\.no-leaks$/);
  expectOnly([layout, schema, listed("lesson.other"), ...folder("format/vectors/rules/lesson.other/in-a-module", "A ladder of 7 rungs")], /lesson\.other\/in-a-module\/lessons\/ladder\.yaml:0: breaks lesson\.no-leaks$/);
  expectOnly([layout, schema, ...folder("format/examples/module/valid/with-a-lesson", "A ladder of 7 rungs")], /with-a-lesson\/lessons\/ladder\.yaml:0: breaks lesson\.no-leaks$/);
  expectEach(
    [layout, schema, listed("lesson.no-leaks"), ["format/vectors/rules/lesson.no-leaks/a-case.yaml", null, "title: A ladder\nsegments: []\n"]],
    [/lesson\.no-leaks\/a-case\.yaml:0: a case of lesson\.no-leaks is a folder laid out as a module, <case>\/: the rule spans a lesson and its tasks$/, /README\.md:\d+: lesson\.no-leaks has no test vectors/],
  );
});

test("a case of a rule between the parts of a module is a folder, never a file, which would go unchecked", () => {
  expectEach(
    [["format/README.md", "| `sample.known-tag` |", "| `task.known-band` | A rule between parts. |\n| `sample.known-tag` |"], ["format/vectors/rules/task.known-band/a-case.yaml", null, "id: seven\n"]],
    [/task\.known-band\/a-case\.yaml:0: a case of task\.known-band is a folder laid out as a module, <case>\/: the rule spans the parts of a module$/, /README\.md:\d+: task\.known-band has no test vectors/],
  );
});

// The vectors of the leak check.

const LEAK = "format/vectors/leaks/whole-number.yaml";

test("a vector of the leak check finds in each text what the format's leak check finds, as a set", () => {
  expectOnly([[LEAK, '    leaks: ["7"]', "    leaks: []"]], /whole-number\.yaml:0: text 1: the leak check finds "7" in "It is 7\.", not nothing$/);
  expectOnly([[LEAK, "    leaks: []", '    leaks: ["7"]']], /whole-number\.yaml:0: text 2: the leak check finds nothing in "It is 17\.", not "7"$/);
  expectOnly([[LEAK, '    leaks: ["7"]', '    leaks: ["7", "seven"]']], /text 1: the leak check finds "7" in "It is 7\.", not "7", "seven"$/);
});

test("a vector of the leak check passes its schema, and its task breaks no rule of a task that format-check implements", () => {
  expectOnly([[LEAK, '    leaks: ["7"]', '    leaks: ["7", "7"]']], /whole-number\.yaml:0: does not pass the schema of leak vectors: uniqueItems at #\/texts\/0\/leaks/);
  expectOnly([[LEAK, "task:", "task:\n  title: !!str A title"]], /whole-number\.yaml:\d+: yaml\.no-tags/);
  expectOnly([[LEAK, 'check: {kind: number, key: "7"}', 'check: {kind: number, key: "7", trap_values: [{value: "7", trap: off-by-one}]}']], /whole-number\.yaml:0: its task breaks task\.trap-values: the task of a vector is one that a module may hold$/);
});

test("the vectors of the leak check are files, and need the schema of leak vectors", () => {
  expectOnly([["format/vectors/leaks/a-folder/case.yaml", null, "task: {}\n"]], /leaks\/a-folder:0: a vector of the leak check is a file, <case>\.yaml$/);
  expectOnly([["format/vectors/leaks/notes.txt", null, "notes\n"]], /leaks\/notes\.txt:0: a case is <case>\.yaml, its name in kebab-case/);
  expectOnly([["format/schemas/leak-vector.schema.json", null, null]], /^format\/vectors\/leaks:0: no schema leak-vector\.schema\.json for the vectors of the leak check$/);
});

// The vectors of the generator.

const RANDOM = "format/vectors/random/go-pcg-1-2.yaml";
const vectorOfRandom = (text) => [RANDOM, null, text];

test("a vector of the generator gives, draw by draw, what the format's generator computes on its stream", () => {
  expectOnly([[RANDOM, 'value: "14192431797130687760"', 'value: "14192431797130687761"']], /go-pcg-1-2\.yaml:0: draw 1: integer gives 14192431797130687760, not 14192431797130687761$/);
  const start = 'state: {high: "1", low: "2"}\ndraws:\n';
  assert.deepEqual(errorsOf([vectorOfRandom(`${start}  - below: {bound: "10", value: "1"}\n  - between: {from: "-5", to: "5", value: "-5"}\n  - fraction: {value: 0.5}\n  - permutation: {count: 3, value: [0, 1, 2]}\n`)]), [
    "format/vectors/random/go-pcg-1-2.yaml:0: draw 1: below gives 7, not 1",
    "format/vectors/random/go-pcg-1-2.yaml:0: draw 2: between gives 1, not -5",
    "format/vectors/random/go-pcg-1-2.yaml:0: draw 3: fraction gives 0.5085473976760264, not 0.5",
    "format/vectors/random/go-pcg-1-2.yaml:0: draw 4: permutation gives [1,0,2], not [0,1,2]",
  ]);
});

test("a vector of the generator derives its state from its seed and names, and takes only what the functions take", () => {
  expectOnly([vectorOfRandom('seed: "7"\nnames: [a]\nstate: {high: "1", low: "7"}\ndraws:\n  - integer: {value: "0"}\n')], /go-pcg-1-2\.yaml:0: the seed and the names derive the state \{high: \d+, low: 7\}, not \{high: 1, low: 7\}$/);
  expectOnly([vectorOfRandom('state: {high: "18446744073709551616", low: "2"}\ndraws:\n  - integer: {value: "0"}\n')], /go-pcg-1-2\.yaml:0: the high word, 18446744073709551616, is past 2\^64 − 1$/);
  expectOnly([vectorOfRandom('state: {high: "1", low: "2"}\ndraws:\n  - below: {bound: "0", value: "0"}\n  - integer: {value: "0"}\n')], /draw 1: below takes a bound from 1 to 2\^64 − 1, and gives an integer below it, not 0 and 0$/);
  expectOnly([vectorOfRandom('state: {high: "1", low: "2"}\ndraws:\n  - integer: {value: "99999999999999999999"}\n')], /draw 1: its value, 99999999999999999999, is past 2\^64 − 1$/);
  expectOnly([vectorOfRandom('state: {high: "1", low: "2"}\ndraws:\n  - permutation: {count: 2147483647, value: [0]}\n')], /draw 1: permutation orders 2147483647 integers, and its value lists 1$/);
  const withChoice = ["format/schemas/random-vector.schema.json", '"permutation": {', '"choice": { "type": "object", "unevaluatedProperties": false, "description": "A function of a later version." },\n        "permutation": {'];
  expectOnly([withChoice, vectorOfRandom('state: {high: "1", low: "2"}\ndraws:\n  - choice: {}\n  - integer: {value: "0"}\n')], /draw 1: format-check knows no function choice$/);
  expectOnly([vectorOfRandom('state: {high: "1", low: "2"}\ndraws:\n  - between: {from: "5", to: "4", value: "5"}\n')], /draw 1: between takes signed integers of 64 bits, the first not above the second and at most 2\^63 − 1 integers from it to the second, not 5 and 4$/);
  expectOnly([vectorOfRandom('state: {high: "1", low: "2"}\ndraws:\n  - between: {from: "-9223372036854775808", to: "9223372036854775807", value: "0"}\n')], /draw 1: between takes signed integers/);
  expectOnly([vectorOfRandom('seed: "7"\nstate: {high: "1", low: "2"}\ndraws:\n  - integer: {value: "0"}\n')], /does not pass the schema of vectors of the generator: dependentRequired at #/);
});

test("the vectors of the generator are files, and need the schema of such vectors", () => {
  expectOnly([["format/vectors/random/a-folder/case.yaml", null, "state: {}\n"]], /random\/a-folder:0: a vector of the generator is a file, <case>\.yaml$/);
  expectEach(
    [["format/schemas/random-vector.schema.json", null, null]],
    [
      /^format\/vectors\/random:0: no schema random-vector\.schema\.json for the vectors of the generator$/,
      /template-vector\.schema\.json:\d+: \$ref "random-vector\.schema\.json#\/\$defs\/unsigned": no schema random-vector\.schema\.json/,
      /template-vector\.schema\.json:0: its examples and vectors go unchecked/,
    ],
  );
});

// The vectors of templates, and templates checked through their instances.

const TEMPLATE = "format/vectors/templates/three.yaml";
// A template with one answer slot: its parameters, as lines of YAML, its key and what else its check
// holds.
const templateTask = (parameters, key, extra = "") => `template:\n  parameters:\n${parameters}\nitems:\n  - answer_slots:\n      - binding: anywhere\n        check: {kind: number, key: "${key}"${extra}}\n`;
const constrained = (constraint, task) => task.replace("  parameters:", `  constraint: "${constraint}"\n  parameters:`);

test("a vector of templates lists the instance that each seed picks, as the format counts and replaces them", () => {
  expectOnly([[TEMPLATE, 'key: "2"', 'key: "20"']], /three\.yaml:0: attempt 1: the instance is not the template with these numbers: they differ at #\/items\/0\/answer_slots\/0\/check\/key$/);
  expectOnly([[TEMPLATE, "numbers: {a: 2}", "numbers: {a: 1}"]], /three\.yaml:0: attempt 1: the seed picks the instance a = 2, not a = 1$/);
  // An attempt names the digest of its instance's open view, as a sample of the eval protocol does.
  expectOnly([[TEMPLATE, "open_view_digest: sha256:44136fa", "open_view_digest: sha256:00000fa"]], /three\.yaml:0: attempt 1: open_view_digest is "sha256:00000fa[0-9a-f]+", and the digest of the instance's open view is sha256:44136fa355b3678a1146ad16f7e8649e94fb4fc21fe77e8310c060f61caaff8a$/);
  expectOnly([[TEMPLATE, "count: 3", "count: 4"]], /three\.yaml:0: the template has 3 instances, not 4$/);
  expectOnly([[TEMPLATE, 'seed: "0"', 'seed: "18446744073709551616"']], /three\.yaml:0: attempt 1: the seed, 18446744073709551616, is past 2\^64 − 1$/);
});

test("a vector of templates passes its schema, and its template breaks no rule of a task on any instance", () => {
  expectOnly([[TEMPLATE, 'check: {kind: number, key: "{a}"}', 'check: {kind: number, key: "{b}"}']], /three\.yaml:0: its template breaks task\.placeholders, #\/items\/0\/answer_slots\/0\/check\/key: \{b\} names no parameter, derived number or result of the solver: the template of a vector is one that a module may hold$/);
  expectOnly([[TEMPLATE, 'check: {kind: number, key: "{a}"}', 'check: {kind: number, key: "{a}", trap_values: [{value: "{a}", trap: off-by-one}]}']], /three\.yaml:0: its template breaks task\.trap-values, on the instance a = 1: the template/);
  expectOnly([[TEMPLATE, "      id: three\n      items:", "      id: three\n      template: {parameters: {a: {from: 1, to: 3}}}\n      items:"]], /three\.yaml:0: does not pass the schema of vectors of templates: not at #\/attempts\/0\/instance/);
});

// A vector of a template whose solver finds its key: the fixture's task schema opens no field, so the
// solver gets nothing.
const SOLVED = "format/vectors/templates/solved.yaml";
const solvedVector = (check = 'check: {kind: number, key: "{twice}"}', instanceCheck = 'check: {kind: number, key: "4"}', more = "inputs: []\n") => [
  SOLVED,
  null,
  `task:\n  id: solved\n  template:\n    parameters:\n      a: {from: 1, to: 3}\n    solver:\n      program: |\n        def solve(numbers):\n            return {"twice": 2 * numbers["a"]}\n      results: [twice]\n  items:\n    - answer_slots:\n        - binding: anywhere\n          ${check}\ncount: 3\n${more}attempts:\n  - seed: "0"\n    numbers: {a: 2, twice: 4}\n    open_view_digest: sha256:44136fa355b3678a1146ad16f7e8649e94fb4fc21fe77e8310c060f61caaff8a\n    instance:\n      id: solved\n      items:\n        - answer_slots:\n            - binding: anywhere\n              ${instanceCheck}\n`,
];
const editOf = ([file, , text], from, to) => [file, null, text.replace(from, to)];

test("a vector of a template with a solver gives its results, and what the solver gets", () => {
  assert.deepEqual(errorsOf([solvedVector()]), []);
  expectOnly([editOf(solvedVector(), "inputs: []", "inputs: [a]")], /solved\.yaml:0: the solver gets nothing, not a$/);
  expectEach([editOf(solvedVector(), "inputs: []\n", "")], [/solved\.yaml:0: does not pass the schema of vectors of templates: required at #: must have required property 'inputs'$/, /solved\.yaml:0: does not pass the schema of vectors of templates: if at #/]);
  expectEach([[TEMPLATE, "count: 3", "count: 3\ninputs: []"]], [/three\.yaml:0: does not pass the schema of vectors of templates: not at #: must NOT be valid$/, /three\.yaml:0: does not pass the schema of vectors of templates: if at #/]);
  expectOnly([editOf(solvedVector(), "{a: 2, twice: 4}", "{a: 2}")], /solved\.yaml:0: attempt 1: the numbers give no result twice of the solver$/);
  expectOnly([editOf(solvedVector(), "{a: 2, twice: 4}", "{a: 2, twice: 5}")], /solved\.yaml:0: attempt 1: the instance is not the template with these numbers: they differ at #\/items\/0\/answer_slots\/0\/check\/key$/);
  expectOnly([editOf(solvedVector(), "{a: 2, twice: 4}", "{a: 1, twice: 4}")], /solved\.yaml:0: attempt 1: the seed picks the instance a = 2, not a = 1$/);
});

test("spec passes over what a solver's results hold, until a vector gives them", () => {
  const trapOfFour = ", trap_values: [{value: \"4\", trap: off-by-one}]";
  // On the instances, the key is the solver's, so the trap value goes unchecked; the attempt's
  // instance has it, and is checked.
  expectOnly([solvedVector(`check: {kind: number, key: "{twice}"${trapOfFour}}`, `check: {kind: number, key: "4"${trapOfFour}}`)], /solved\.yaml:0: attempt 1: the instance breaks task\.trap-values$/);
  const example = (text) => ["format/examples/task/valid/solved.yaml", null, text];
  const solvedTask = (check) => `id: solved\ntemplate:\n  parameters:\n    a: {from: 1, to: 3}\n  solver: {program: "def solve(numbers): pass", results: [twice]}\nitems:\n  - answer_slots:\n      - binding: anywhere\n        ${check}\n`;
  assert.deepEqual(errorsOf([example(solvedTask(`check: {kind: number, key: "{twice}"${trapOfFour}}`))]), [], "a trap value against a key that only the solver knows");
  expectOnly([example(solvedTask('check: {kind: number, key: "{twice}", trap_values: [{value: "{a}", trap: off-by-one}, {value: "{a}", trap: off-by-one}]}'))], /solved\.yaml:0: breaks task\.trap-values, on the instance a = 1$/);
  expectOnly([example(solvedTask('check: {kind: number, key: "{a}", trap_values: [{value: "{twice}", trap: off-by-one}, {value: "{a}", trap: off-by-one}]}'))], /solved\.yaml:0: breaks task\.trap-values, on the instance a = 1$/);
  const shown = solvedTask('check: {kind: number, key: "{twice}"}').replace("  - answer_slots:\n      - binding: anywhere\n        check", '  - line:\n      - text: "= {twice}"\n      - binding: box\n        check');
  expectOnly([example(shown)], /solved\.yaml:0: breaks task\.placeholders, #\/items\/0\/line\/0\/text: \{twice\} is a result of the solver, which stands only in a key/);
});

test("the vectors of templates are files, and need the schema of such vectors", () => {
  expectOnly([["format/vectors/templates/a-folder/case.yaml", null, "task: {}\n"]], /templates\/a-folder:0: a vector of templates is a file, <case>\.yaml$/);
  expectOnly([["format/schemas/template-vector.schema.json", null, null]], /^format\/vectors\/templates:0: no schema template-vector\.schema\.json for the vectors of templates$/);
});

test("a template is checked through its instances, as a valid example and as a case of a rule", () => {
  const example = (name, text) => [`format/examples/task/valid/${name}.yaml`, null, text];
  const twoByTwo = "    a: {from: 1, to: 2}\n    b: {from: 1, to: 2}";
  const trapOfB = ', trap_values: [{value: "{b}", trap: off-by-one}]';
  assert.deepEqual(errorsOf([example("fine", constrained("a != b", templateTask(twoByTwo, "{a}", trapOfB)))]), []);
  expectOnly([example("alike", templateTask(twoByTwo, "{a}", trapOfB))], /alike\.yaml:0: breaks task\.trap-values, on the instance a = 1, b = 1$/);
  const shortKeys = taskSchema((schema) => {
    schema.$defs.check.properties.key.maxLength = 3;
  });
  expectOnly([shortKeys, example("long", templateTask("    a: {from: 999, to: 1000}", "{a}"))], /long\.yaml:0: breaks task\.instances, on the instance a = 1000: maxLength at #\/items\/0\/answer_slots\/0\/check\/key/);
  expectOnly([example("plain", 'items:\n  - answer_slots:\n      - binding: anywhere\n        check: {kind: number, key: "{a}"}\n')], /plain\.yaml:0: breaks task\.placeholders$/);
  expectOnly([example("chained", constrained("0 < a < 3", templateTask("    a: {from: 1, to: 2}", "{a}")))], /chained\.yaml:0: breaks task\.template-expressions, the constraint: < and <: comparisons do not chain$/);
  const listed = ["format/README.md", "| `sample.known-tag` |", "| `task.template-instances` | A rule of a template. |\n| `sample.known-tag` |"];
  const vector = (text) => ["format/vectors/rules/task.template-instances/a-case.yaml", null, text];
  assert.deepEqual(errorsOf([listed, vector(constrained("a > 2", templateTask("    a: {from: 1, to: 2}", "{a}")))]), []);
  expectOnly([listed, vector(templateTask("    a: {from: 1, to: 2}", "{a}"))], /a-case\.yaml:0: breaks no task\.template-instances$/);
});

test("a lesson that names a template is searched for the key of every instance", () => {
  const layout = ["format/README.md", "| `media/<path>` | — | Pictures and sound. |", "| `tasks/<id>.yaml` | `task` | Tasks. |\n| `lessons/<id>.yaml` | `lesson` | Lessons. |\n| `media/<path>` | — | Pictures and sound. |"];
  const schema = ["format/schemas/lesson.schema.json", null, LESSON_SCHEMA];
  const at = "format/examples/module/valid/with-a-template";
  const folder = (title) => [
    [`${at}/manifest.yaml`, null, MANIFEST],
    [`${at}/LICENSE`, null, LICENSE],
    [`${at}/tasks/seven.yaml`, null, templateTask("    a: {from: 6, to: 7}", "{a}")],
    [`${at}/lessons/ladder.yaml`, null, `title: ${title}\nsegments:\n  - task: seven\n`],
  ];
  assert.deepEqual(errorsOf([layout, schema, ...folder("A ladder of 8 rungs")]), []);
  expectOnly([layout, schema, ...folder("A ladder of 7 rungs")], /with-a-template\/lessons\/ladder\.yaml:0: breaks lesson\.no-leaks$/);
});

test("common defines local_id and media_path, by which <id> and module.media read names", () => {
  expectEach([commonSchema((s) => delete s.$defs.local_id)], [/common\.schema\.json:0: defines no local_id, by which the layout's <id> and module\.media read names/, /sample\.schema\.json:\d+: \$ref "common\.schema\.json#\/\$defs\/local_id": common\.schema\.json defines no local_id/, unchecked]);
  // Without media_path, module.media goes unchecked, and its vector breaks nothing that is said.
  expectOnly([commonSchema((s) => delete s.$defs.media_path)], /common\.schema\.json:0: defines no media_path/);
});

// The real vectors: each case shows what its name says, so that a vector an editor saved again does
// not quietly become another.

const vectors = path.join(spec, "format", "vectors", "rules");
const caseOf = (file) => fs.readFileSync(path.join(vectors, file));

test("spec's vectors hold the bytes their names say", () => {
  assert.deepEqual([...caseOf("yaml.encoding/byte-order-mark.yaml").subarray(0, 3)], [0xef, 0xbb, 0xbf]);
  const latin = caseOf("yaml.encoding/latin-1.yaml");
  assert.ok(latin.includes(0xe9) && !latin.includes(0xc3), "latin-1.yaml holds é as the one byte 0xE9");
  assert.ok(caseOf("yaml.characters/written-noncharacter.yaml").includes(Buffer.from([0xef, 0xb7, 0x90])), "U+FDD0 as UTF-8");
  assert.ok(caseOf("yaml.printable/delete-in-double-quotes.yaml").includes(Buffer.from('"Count \u007f down"')), "U+007F written in double quotes");
  assert.ok(caseOf("yaml.printable/c1-in-single-quotes.yaml").includes(Buffer.from([0x27, 0x43, 0x61, 0x66, 0xc2, 0x80, 0x65, 0x27])), "U+0080 as UTF-8 in single quotes");
  assert.ok(caseOf("yaml.printable/delete-in-a-comment.yaml").includes(Buffer.from("either: \u007f\n")), "U+007F in a comment");
  const escapes = {
    "yaml.characters/escaped-surrogate.yaml": '"\\ud800"',
    "yaml.characters/escaped-surrogate-pair.yaml": '"\\ud83d\\ude00"',
    "yaml.characters/long-escaped-surrogate.yaml": '"\\U0000D800"',
    "yaml.characters/escaped-noncharacter.yaml": '"\\uFFFE"',
    "yaml.characters/astral-noncharacter.yaml": '"\\U0010FFFF"',
    "yaml.characters/noncharacter-in-key.yaml": '"\\uFDD0":',
    "yaml.characters/escaped-slash.yaml": '"a\\/b"',
    "yaml.unique-keys/escaped-key.yaml": '"\\u0074itle":',
  };
  for (const [file, text] of Object.entries(escapes)) assert.ok(caseOf(file).toString("latin1").includes(text), `${file} holds ${text}`);
});

test("spec's pictures are PNG, as their names say, and the vectors of module.media hold what theirs say", () => {
  const png = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  const bytesOf = (file, count) => [...fs.readFileSync(path.join(spec, "format", file)).subarray(0, count)];
  for (const file of ["examples/module/valid/with-media-and-notice/media/pictures/dot.png", "examples/module/valid/with-tasks/media/pictures/dot.png", "vectors/rules/module.layout/media-at-root/dot.png", "vectors/rules/module.media/name-in-capitals/media/Pictures/dot.png", "vectors/rules/module.media/jpeg-holding-png/media/pictures/dot.jpg"]) {
    assert.deepEqual(bytesOf(file, 8), png, file);
  }
  const media = "vectors/rules/module.media";
  assert.deepEqual(bytesOf(`${media}/png-holding-jpeg/media/pictures/dot.png`, 3), [0xff, 0xd8, 0xff]);
  assert.equal(Buffer.from(bytesOf(`${media}/webp-holding-wave/media/pictures/dot.webp`, 12)).toString("latin1").replace(/^RIFF.{4}/s, ""), "WAVE");
  assert.equal(Buffer.from(bytesOf(`${media}/gif/media/pictures/dot.gif`, 6)).toString("latin1"), "GIF89a");
  assert.equal(fs.readFileSync(path.join(spec, "format", `${media}/mp3-holding-text/media/sounds/bell.mp3`), "utf8"), "A bell rings.\n");
  // Three bytes of a frame header, and no fourth: WHATWG reads no header in fewer than four.
  assert.deepEqual([...fs.readFileSync(path.join(spec, "format", `${media}/mp3-of-three-bytes/media/sounds/bell.mp3`))], [0xff, 0xfb, 0x90]);
});

test("spec's vectors of yaml.plain-strings hold the words their names say", () => {
  for (const word of ["y", "n", "yes", "no", "on", "off", "true", "false", "null"]) {
    const value = caseOf(`yaml.plain-strings/${word}.yaml`).toString().split(": ")[1].trim();
    assert.equal(value.toLowerCase(), word);
    assert.notEqual(value, ["true", "false", "null"].includes(word) ? word : null, `${word}.yaml writes ${word} in another case`);
  }
});

// Edge cases, each kept by a test.

test("with no VERSION, a schema with no $id is named, and nothing crashes", () => {
  expectEach(
    [["format/VERSION", "", null], commonSchema((s) => delete s.$id), sampleSchema((s) => delete s.$id)],
    [/^format\/VERSION:0: the format's version is missing/, /common\.schema\.json:\d+: \$id is .*<MAJOR\.MINOR>\/common\.schema\.json/, /sample\.schema\.json:\d+: \$id is .*<MAJOR\.MINOR>\/sample\.schema\.json/, unchecked],
  );
});

test("a condition in another schema reads its own references there", () => {
  // common's base names kind in an if, through a definition of common; sample has a cond of its own.
  const edits = [
    commonSchema((s) => {
      s.$defs.cond = { properties: { kind: { const: "a" } } };
      s.$defs.base.if = { $ref: "#/$defs/cond" };
      s.$defs.base.then = { required: ["id"] };
    }),
    sampleSchema((s) => (s.$defs = { cond: { properties: { other: { const: "x", description: "A definition no if names." } } } })),
  ];
  assert.deepEqual(errorsOf(edits), []);
});

test("a definition that serves only as a condition is a condition", () => {
  assert.deepEqual(errorsOf([sampleSchema((s) => {
    s.$defs = { high: { properties: { level: { const: "high" }, details: { properties: { note: { const: "x" } } } }, required: ["level"] } };
    s.if = { $ref: "#/$defs/high" };
  })]), []);
});

test("a part a branch reaches first still counts when a part that always applies reaches it", () => {
  assert.deepEqual(errorsOf([sampleSchema((s) => {
    s.$defs = { a: { properties: { extra: { type: "string", description: "An extra." } } }, b: { anyOf: [{ $ref: "#/$defs/a" }, { required: ["title"] }] } };
    s.allOf = [{ $ref: "#/$defs/b" }, { $ref: "#/$defs/a" }];
    s.if.properties.extra = { const: "x" };
  })]), []);
});

test("only a table headed ID lists rules", () => {
  assert.deepEqual(errorsOf([["format/README.md", "## 7. Format rules", "| File | What it holds |\n|---|---|\n| \x60task.yaml\x60 | A task. |\n\n## 7. Format rules"]]), []);
  expectOnly([["format/README.md", "| \x60sample.known-tag\x60 |", "| \x60Sample.Tag\x60 | Another. |\n| \x60sample.known-tag\x60 |"]], /README\.md:\d+: "Sample\.Tag": a rule's ID is <part>\.<name>/);
});

test("a schema that reaches a broken one through another is not compiled, in one line", () => {
  expectEach(
    [commonSchema((s) => delete s.title), ["format/schemas/other.schema.json", null, JSON.stringify({ $schema: "https://json-schema.org/draft/2020-12/schema", $id: "https://altnovatrail.github.io/spec/format/0.1/other.schema.json", title: "Other", description: "Another part.", $ref: "sample.schema.json", unevaluatedProperties: false })]],
    [/common\.schema\.json:\d+: the root has title/, /sample\.schema\.json:1: not compiled: it refers to common\.schema\.json/, /other\.schema\.json:1: not compiled: it refers to sample\.schema\.json/, unchecked],
  );
});

// The vectors of packages and of tiers: fixtures/packages adds to the base fixture the schemas of a
// canonical view, an inventory and the two kinds of vectors, a vector of tiers and a vector of the
// package of the smallest trial module.

const packages = path.join(here, "fixtures", "packages");
const PACKAGE = "format/vectors/packages/smallest";
const TIERS = "format/vectors/tiers/chain.yaml";

// The edits that write a fixture's format/ into a trial copy.
function fixtureEdits(fixture) {
  const edits = [];
  const walk = (dir) => {
    for (const entry of fs.readdirSync(path.join(fixture, dir), { withFileTypes: true })) {
      const file = path.posix.join(dir, entry.name);
      if (entry.isDirectory()) walk(file);
      else edits.push([file, null, fs.readFileSync(path.join(fixture, file), "utf8")]);
    }
  };
  walk("format");
  return edits;
}

// The edits that write fixtures/packages into a trial copy.
const packageFixture = () => fixtureEdits(packages);

test("the fixture of packages is green: its examples build canonical views, and its vectors hold", () => {
  const root = trialCopy(packageFixture());
  try {
    const { errors, stats } = checkFormat(root);
    assert.deepEqual(errors, []);
    assert.deepEqual([stats.schemas, stats.tiers, stats.packages], [12, 1, 1]);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("a vector of tiers gives the tier that the format computes for each skill", () => {
  expectOnly([...packageFixture(), [TIERS, "second: 2", "second: 3"]], /chain\.yaml:0: the tiers are not those that the format computes: they differ at #\/skill_tiers\/second/);
  expectOnly([...packageFixture(), [TIERS, "first: {}", "first: {prerequisites: [second]}"]], /chain\.yaml:0: the prerequisites of \w+ run in a cycle/);
  expectOnly([...packageFixture(), [TIERS, "first: 1", "first: one"]], /chain\.yaml:0: does not pass the schema of tier vectors: type at #\/skill_tiers\/first/);
  expectOnly([...packageFixture(), ["format/schemas/tier-vector.schema.json", "", null]], /^format\/vectors\/tiers:0: no schema tier-vector\.schema\.json for the vectors of tiers/);
  expectOnly([...packageFixture(), ["format/vectors/tiers/chain/case.yaml", null, "a: 1\n"]], /tiers\/chain:0: a vector of tiers is a file, <case>\.yaml/);
});

test("a vector of packages gives the package that the format builds of its module", () => {
  const digest = /digest: "sha256:([0-9a-f]{64})"\n$/;
  const edit = (from, to) => [`${PACKAGE}/package.yaml`, from, to];
  expectOnly([...packageFixture(), edit('title: "A trial module"\ndevice_part', 'title: "Another"\ndevice_part')], /smallest\/package\.yaml:0: server_part is not the canonical view of the module: they differ at #\/server_part\/manifest\/title/);
  expectOnly([...packageFixture(), edit("size: 32", "size: 33")], /smallest\/package\.yaml:0: device_part is not the listing of the device part of the module: they differ at #\/device_part\/license\/size/);
  expectOnly([...packageFixture(), edit("size: 109", "size: 110")], /smallest\/package\.yaml:0: inventory is not the inventory of the module: they differ at #\/inventory\/server_part\/size/);
  const text = fs.readFileSync(path.join(packages, PACKAGE, "package.yaml"), "utf8");
  const given = text.match(digest)[1];
  expectOnly([...packageFixture(), edit(given, "0".repeat(64))], new RegExp(`smallest/package\\.yaml:0: the digest of the package is sha256:${given}, not sha256:0{64}`));
  expectOnly([...packageFixture(), edit("digest: ", "digest: sha256:")], /smallest\/package\.yaml:0: does not pass the schema of package vectors: pattern at /);
});

test("the module of a vector of packages is checked as an example of a whole module, and builds a package", () => {
  expectOnly([...packageFixture(), [`${PACKAGE}/module/LICENSE`, "", null]], /smallest\/module:0: module\.license: the folder holds no LICENSE/);
  expectOnly([...packageFixture(), [`${PACKAGE}/module/manifest.yaml`, 'id: trial/smallest\n', ""]], /smallest\/module:0: the manifest names no id, which the inventory names/);
  expectOnly([...packageFixture(), [`${PACKAGE}/notes.txt`, null, "Notes.\n"]], /packages\/smallest:0: a vector of packages holds the folder module\/ and package\.yaml, and nothing else/);
  expectOnly([...packageFixture(), ["format/vectors/packages/a-file.yaml", null, "a: 1\n"]], /packages\/a-file\.yaml:0: a vector of packages is a folder <case>\//);
  expectOnly([...packageFixture(), ["format/schemas/package-vector.schema.json", "", null]], /^format\/vectors\/packages:0: no schema package-vector\.schema\.json for the vectors of packages/);
  // A layout with errors leaves the vectors of packages unchecked, as it leaves every case laid out as
  // a module.
  expectEach([...packageFixture(), ["format/README.md", "| `sample.yaml` | `sample` |", "| `sample.yaml` | `Sample` |"]], [/README\.md:\d+: "Sample": a part is a term in kebab-case/, /README\.md:0: the cases laid out as a module go unchecked until the layout of a module is fixed/]);
});

test("the canonical view of an example of a whole module passes the schema of a canonical view", () => {
  const view = "format/schemas/canonical-view.schema.json";
  expectOnly([...packageFixture(), [view, '"sample": {', '"other": {']], /with-sample:0: its canonical view does not pass the schema of a canonical view: unevaluatedProperties at #/);
  // Without it, the examples build no canonical view to check, and the schemas that refer to it break.
  expectEach([...packageFixture(), [view, "", null]], [/package-vector\.schema\.json:\d+: \$ref "canonical-view\.schema\.json": no schema canonical-view\.schema\.json/, /tier-vector\.schema\.json:\d+: \$ref "canonical-view\.schema\.json#\/\$defs\/skill_tiers": no schema/, /(package|tier)-vector\.schema\.json:0: its examples and vectors go unchecked/]);
});

test("LICENSE is in every module and not empty, and LICENSE and NOTICE are plain text", () => {
  const notice = "format/examples/module/valid/with-sample/NOTICE";
  expectOnly([["format/examples/module/valid/smallest/LICENSE", null, ""]], /smallest\/LICENSE:0: module\.license: is empty/);
  expectOnly([[notice, null, "﻿Notices.\n"]], /with-sample\/NOTICE:0: module\.plain-text: begins with a byte order mark/);
  expectOnly([[notice, null, "Notices.\r\n"]], /with-sample\/NOTICE:0: module\.plain-text: holds a carriage return at byte 9/);
  const latin = errorsOf([], (root) => fs.writeFileSync(path.join(root, notice), Buffer.from([0x52, 0xe9, 0x0a])));
  assert.deepEqual(latin, ["format/examples/module/valid/with-sample/NOTICE:0: module.plain-text: byte 2 is not UTF-8"]);
});

// spec's real format/, in a copy: a vector of packages whose template has a solver, and an example
// whose canonical view cannot be built.

function realErrorsOf(edits) {
  return realErrorsWith((root) => {
    for (const [file, from, to] of edits) {
      const target = path.join(root, file);
      const text = fs.readFileSync(target, "utf8");
      assert.ok(text.includes(from), `${file} has no "${from}"`);
      fs.writeFileSync(target, text.replace(from, () => to));
    }
  });
}

// The errors of spec's real format/ in a copy, after change(root).
function realErrorsWith(change) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "format-check-real-"));
  try {
    fs.cpSync(path.join(spec, "format"), path.join(root, "format"), { recursive: true });
    fs.cpSync(path.join(spec, "widget-protocol", "schemas"), path.join(root, "widget-protocol", "schemas"), { recursive: true });
    change(root);
    return checkFormat(root).errors.map((e) => `${e.file}:${e.line}: ${e.message}`);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
}

test("the modules of the examples and of the vectors are held to the rules between parts that no case of theirs shows", () => {
  const example = "format/examples/module/valid/with-tasks";
  const version = `${VERSIONS}/task-added/module`;
  const rungs = /\nrung_templates: .*\n/;
  const errors = realErrorsWith((root) => {
    fs.rmSync(path.join(root, example, "media/pictures/dots-3-by-3.png"));
    const file = path.join(root, version, "manifest.yaml");
    const text = fs.readFileSync(file, "utf8");
    assert.match(text, rungs);
    fs.writeFileSync(file, text.replace(rungs, "\n"));
  });
  assert.deepEqual(errors, [
    `${example}/tasks/dots-in-rows.yaml:0: breaks task.known-pictures, #/statement/1/picture: pictures/dots-3-by-3.png is no file of the module in media/`,
    `${version}/manifest.yaml:0: breaks manifest.rung-templates, #: the module has a task, and the manifest no rung_templates`,
  ]);
});

test("on spec's own vectors, a digest is of the open view of its instance, and of its task's", () => {
  // Two attempts of one template whose instances differ in what is open: swapping their digests is
  // found on each, so the digest is the instance's, not the template's.
  const heads = "format/vectors/templates/heads-and-legs.yaml";
  const text = fs.readFileSync(path.join(spec, heads), "utf8");
  const [first, second] = [...text.matchAll(/open_view_digest: (sha256:[0-9a-f]{64})/g)].map((m) => m[1]);
  assert.notEqual(first, second);
  const swapped = realErrorsWith((root) => fs.writeFileSync(path.join(root, heads), text.replace(first, "FIRST").replace(second, first).replace("FIRST", second)));
  assert.deepEqual(swapped, [
    `${heads}:0: attempt 1: open_view_digest is "${second}", and the digest of the instance's open view is ${first}`,
    `${heads}:0: attempt 2: open_view_digest is "${first}", and the digest of the instance's open view is ${second}`,
  ]);
  const digest = "format/vectors/open-view/task/answer-anywhere/digest.yaml";
  const given = fs.readFileSync(path.join(spec, digest), "utf8").match(/sha256:[0-9a-f]{64}/)[0];
  const other = realErrorsWith((root) => fs.writeFileSync(path.join(root, digest), `open_view_digest: ${first}\n`));
  assert.deepEqual(other, [`${digest}:0: open_view_digest is "${first}", and the digest of the open view is ${given}`]);
});

test("a vector of packages gives the results of a solver on every instance, and spec takes them as given", () => {
  const solver = "format/vectors/packages/with-solver/package.yaml";
  const first = "      - left: 2\n        to_ben: 3\n        before_ben: 5\n        sweets: 10\n";
  assert.deepEqual(realErrorsOf([]), []);
  // What is wrong with the results given is the vector's, not its module's.
  assert.deepEqual(realErrorsOf([[solver, first, ""]]), ["format/vectors/packages/with-solver/package.yaml:0: the results of the solver of number-thought-of are given for 34 instances, and it has 35"]);
  assert.deepEqual(realErrorsOf([[solver, first, first.replace("        sweets: 10\n", "")]]), ["format/vectors/packages/with-solver/package.yaml:0: the results of the solver of number-thought-of are not all given on instance 0: each of sweets is"]);
  // A wrong result is the vector's: spec cannot tell it, but the digests that pin the server part can.
  const own = fs.readFileSync(path.join(spec, solver), "utf8").match(/^digest: "?(sha256:[0-9a-f]{64})/m)[1];
  const digests = [/with-solver\/package\.yaml:0: inventory is not the inventory of the module: they differ at #\/inventory\/server_part\/digest/, new RegExp(`with-solver/package\\.yaml:0: the digest of the package is sha256:[0-9a-f]{64}, not ${own}`)];
  expectEachOf(realErrorsOf([[solver, first, first.replace("sweets: 10", "sweets: 11")]]), digests);
  // A result that makes its instance break a rule of a task: a key of 5 is the trap value before_ben.
  expectEachOf(realErrorsOf([[solver, first, first.replace("sweets: 10", "sweets: 5")]]), [...digests, /with-solver\/package\.yaml:0: the instance left = 2, to_ben = 3 of number-thought-of, with the results of its solver that the vector gives, breaks task\.trap-values/]);
});

test("the canonical view holds the tiers and the areas when it holds a skill graph, and only then", () => {
  const lessons = "format/vectors/packages/with-lessons/package.yaml";
  const needed = "format/vectors/packages/with-lessons/package.yaml:0: does not pass the schema of package vectors: dependentRequired at #/server_part: must have properties skill_tiers, skill_areas when property skill_graph is present";
  assert.deepEqual(realErrorsOf([[lessons, "  skill_tiers:\n    counting-gaps: 1\n    time-calendar: 2\n", ""]]), [needed]);
  assert.deepEqual(realErrorsOf([[lessons, '  skill_areas:\n    counting-gaps: "numbers"\n    time-calendar: "numbers"\n', ""]]), [needed]);
});

test("the area of a skill in a package is the one it names, or else its subject's fallback", () => {
  const books = "format/vectors/packages/with-areas-and-books/package.yaml";
  // The sentence names no area, and stands in language, the fallback of writing.
  const fallback = realErrorsOf([[books, 'sentence: "language"', 'sentence: "numbers"']]);
  assert.ok(fallback.includes(`${books}:0: server_part is not the canonical view of the module: they differ at #/server_part/skill_areas/sentence`), fallback.join("\n"));
  // The plot names logic.
  const named = realErrorsOf([[books, 'plot: "logic"', 'plot: "language"']]);
  assert.ok(named.includes(`${books}:0: server_part is not the canonical view of the module: they differ at #/server_part/skill_areas/plot`), named.join("\n"));
  // Another fallback in areas.yaml moves the skill that names none.
  const moved = realErrorsOf([["format/areas.yaml", "  writing: language", "  writing: creativity"]]);
  assert.ok(moved.includes(`${books}:0: server_part is not the canonical view of the module: they differ at #/server_part/skill_areas/sentence`), moved.join("\n"));
  // An area left out is reported once, and the fallbacks still serve the packages.
  assert.deepEqual(realErrorsOf([["format/areas.yaml", "  creativity:\n    title:\n      en: Creativity\n      ru: Творчество\n", ""]]), ["format/areas.yaml:0: the area creativity has no title: the file gives every area of common.schema.json one"]);
  // Without the closed list, no package with a skill graph is built.
  const none = realErrorsWith((root) => fs.writeFileSync(path.join(root, "format/areas.yaml"), "areas: {}\n"));
  assert.ok(none.some((error) => /packages\/with-areas-and-books\/module:0: sentence names no area, and the run has no closed list of areas/.test(error)), none.join("\n"));
});

test("a reading list holds the rules of a reading list, in its file and in a module", () => {
  // A book twice: an example of a reading list breaks reading-list.unique-books.
  const example = "format/examples/reading-list/valid/books-for-skills-and-areas.yaml";
  assert.deepEqual(realErrorsOf([[example, '"Puzzles for a Rainy Day"', '"Counting Games"'], [example, '"B. Sample and C. Placeholder"', '"A. Example"']]), [`${example}:0: breaks reading-list.unique-books, #/books/1: the book "Counting Games" by "A. Example" stands at #/books/0 already`]);
  // Another author is another book, and the case of the rule breaks it no more.
  const twice = "format/vectors/rules/reading-list.unique-books/same-book-twice.yaml";
  assert.deepEqual(realErrorsOf([[twice, 'author: "A. Example"\n    helps: "More', 'author: "B. Sample"\n    helps: "More']]), [`${twice}:0: breaks no reading-list.unique-books`]);
  // A skill of the module: the case of known-skills breaks it no more.
  const unknown = "format/vectors/rules/reading-list.known-skills/unknown-skill/reading-list.yaml";
  assert.deepEqual(realErrorsOf([[unknown, "skills: [fractions-of-a-whole]", "skills: [times-tables]"]]), ["format/vectors/rules/reading-list.known-skills/unknown-skill:0: breaks no reading-list.known-skills"]);
  // A case of known-skills is a folder: in a file there is no skill graph to read.
  const file = "format/vectors/rules/reading-list.known-skills/as-a-file.yaml";
  const lone = realErrorsWith((root) => fs.copyFileSync(path.join(root, unknown), path.join(root, file)));
  assert.ok(lone.some((error) => error.startsWith(`${file}:0: a case of reading-list.known-skills is a folder laid out as a module`)), lone.join("\n"));
  // A whole module whose book names a skill it has not breaks the rule.
  const module = "format/examples/module/valid/with-skill-graph/reading-list.yaml";
  assert.deepEqual(realErrorsOf([[module, "skills: [times-tables]", "skills: [table-of-seven]"]]), ["format/examples/module/valid/with-skill-graph/reading-list.yaml:0: breaks reading-list.known-skills, #/books/0: table-of-seven is no skill of the module"]);
});

test("an example whose skills need each other in a cycle builds no canonical view", () => {
  const graph = "format/examples/module/valid/with-skill-graph/skill-graph.yaml";
  const text = fs.readFileSync(path.join(spec, graph), "utf8");
  const [, first] = text.match(/^  ([a-z-]+):$/m);
  const errors = realErrorsOf([[graph, `  ${first}:\n`, `  ${first}:\n    prerequisites: [${first}]\n`]]);
  assert.deepEqual(errors, [`format/examples/module/valid/with-skill-graph:0: its canonical view cannot be built: the prerequisites of ${first} run in a cycle: its tier is no number`]);
});

// The vectors of the module index: fixtures/indexes adds to the fixture of packages the schemas of
// the module index and of its vectors, an example of the index, a vector of a first release and a
// refusal by each rule of the index, and the text lists those rules.

const indexes = path.join(here, "fixtures", "indexes");
const FIRST = "format/vectors/indexes/first-release";
const INDEX_ROWS = [
  "| `module-index.entries-kept` | Every entry of the previous index MUST stand in the new one as it was. |\n",
  "| `module-index.one-package` | A version of a module MUST have one package. |\n",
  "| `module-index.known-withdrawals` | A withdrawal MUST name a version that the new index names. |\n",
  "| `module-index.version-above` | A version new in the index MUST stand above every version of its module in the previous one. |\n",
];

// The edits that write fixtures/indexes into a trial copy, over the fixture of packages, and the
// rules of the index into its text.
function indexFixture() {
  const section = `## 26. The module index\n\n| ID | Rule |\n|---|---|\n${INDEX_ROWS.join("")}\n## 11. The manifest`;
  return [...packageFixture(), ["format/README.md", "## 11. The manifest", section], ...fixtureEdits(indexes)];
}

const firstEdit = (from, to) => [`${FIRST}/index.yaml`, from, to];

test("the fixture of the module index is green: its example holds, and its vectors build or refuse", () => {
  const root = trialCopy(indexFixture());
  try {
    const { errors, stats } = checkFormat(root);
    assert.deepEqual(errors, []);
    assert.deepEqual([stats.schemas, stats.rules, stats.indexes], [14, 25, 5]);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("a vector of the module index gives the index that the format builds of its release", () => {
  expectOnly([...indexFixture(), firstEdit("        release: v0.1.0", "        release: v0.2.0")], /first-release\/index\.yaml:0: index is not the index that the release builds: they differ at #\/index\/modules\/trial~1smallest\/0\.1\.0\/release/);
  expectOnly([...indexFixture(), firstEdit("release: v0.1.0\nindex", "release: 1\nindex")], /first-release\/index\.yaml:0: does not pass the schema of index vectors: type at #\/release/);
  expectOnly([...indexFixture(), firstEdit('  module_format_version: "0.1"\n  modules', '  module_format_version: "0.2"\n  modules')], /first-release\/index\.yaml:0: index: the index names the format version 0\.2: it names 0\.1/);
  const republished = "format/vectors/indexes/republished/index.yaml";
  expectOnly([...indexFixture(), [republished, 'previous:\n  module_format_version: "0.1"', 'previous:\n  module_format_version: "0.2"']], /republished\/index\.yaml:0: previous: the index names the format version 0\.2, newer than 0\.1, which format\/VERSION has/);
  assert.deepEqual(errorsOf([...indexFixture(), [republished, 'previous:\n  module_format_version: "0.1"', 'previous:\n  module_format_version: "0.0"']]), []);
  expectOnly([...indexFixture(), firstEdit("index:\n", 'withdrawals:\n  trial/smallest:\n    "0.2.0": answer_leak\nindex:\n')], /first-release\/index\.yaml:0: the build is refused, and the case names no refusal: module-index\.known-withdrawals: the release withdraws trial\/smallest 0\.2\.0, which the index does not name/);
});

test("a refusal among the vectors of the index breaks its rule and no other", () => {
  const republished = "format/vectors/indexes/republished/index.yaml";
  expectOnly([...indexFixture(), [republished, `sha256:${"0".repeat(64)}`, "sha256:ed03ae1351e9201bee973e7143609b16cd372cd3f56f4bd471ae727839849ab2"]], /republished\/index\.yaml:0: the build breaks no module-index\.one-package/);
  const another = "format/vectors/indexes/another-reason/index.yaml";
  expectOnly([...indexFixture(), [another, '"0.1.0": answer_leak\n', '"0.1.0": answer_leak\n    "0.3.0": wrong_key\n']], /another-reason\/index\.yaml:0: breaks module-index\.known-withdrawals too: the release withdraws trial\/smallest 0\.3\.0/);
});

test("each rule of the index has a refusal among its vectors, and none in vectors/rules/", () => {
  expectOnly([...indexFixture(), ["format/vectors/indexes/republished", "", null]], /^format\/README\.md:\d+: module-index\.one-package has no refusal among the vectors of the module index in format\/vectors\/indexes\//);
  expectOnly([...indexFixture(), ["format/vectors/rules/module-index.one-package/case.yaml", null, "a: 1\n"]], /module-index\.one-package:0: a rule of the module index refuses to build an index: its vectors are refusals among the vectors of the index, in vectors\/indexes\//);
  // A format with a schema of the module index lists its rules; one without lists none (the base fixture).
  expectEach([...indexFixture(), ["format/README.md", INDEX_ROWS.join(""), ""]], [/README\.md:0: format-check checks module-index\.entries-kept, and the text does not list it/, /README\.md:0: format-check checks module-index\.one-package, and the text does not list it/, /README\.md:0: format-check checks module-index\.known-withdrawals, and the text does not list it/, /README\.md:0: format-check checks module-index\.version-above, and the text does not list it/, /index\.yaml:0: format\/README\.md lists no rule module-index\./]);
  expectEach([...indexFixture(), ["format/README.md", INDEX_ROWS[1], ""]], [/^format\/README\.md:0: format-check checks module-index\.one-package, and the text does not list it/, /republished\/index\.yaml:0: format\/README\.md lists no rule module-index\.one-package/]);
  expectEach([...indexFixture(), ["format/README.md", INDEX_ROWS[2], `${INDEX_ROWS[2]}| \`module-index.other\` | Another rule. |\n`]], [/README\.md:\d+: format-check does not check module-index\.other: tools\/format-check\/index\.mjs has to/, /README\.md:\d+: module-index\.other has no refusal among the vectors of the module index/]);
});

test("a vector of the module index is a folder of modules/ and index.yaml, and its modules are held as examples", () => {
  expectOnly([...indexFixture(), [`${FIRST}/notes.txt`, null, "Notes.\n"]], /indexes\/first-release:0: a vector of the module index holds the folder modules\/ and index\.yaml, and nothing else/);
  expectOnly([...indexFixture(), ["format/vectors/indexes/a-file.yaml", null, "a: 1\n"]], /indexes\/a-file\.yaml:0: a vector of the module index is a folder <case>\//);
  expectOnly([...indexFixture(), [`${FIRST}/modules/notes.txt`, null, "Notes.\n"]], /first-release\/modules\/notes\.txt:0: modules\/ holds a folder <name>\/ for each module of the release, its name in kebab-case, laid out as a module, and nothing else/);
  expectOnly([...indexFixture(), [`${FIRST}/modules/Smallest/manifest.yaml`, null, "a: 1\n"]], /first-release\/modules\/Smallest:0: modules\/ holds a folder <name>\/ for each module of the release, its name in kebab-case/);
  expectOnly([...indexFixture(), [`${FIRST}/modules/smallest/LICENSE`, "", null]], /first-release\/modules\/smallest:0: module\.license: the folder holds no LICENSE/);
  expectOnly([...indexFixture(), [`${FIRST}/modules/smallest/manifest.yaml`, "id: trial/smallest\n", ""]], /first-release\/modules\/smallest:0: the manifest names no id, which the inventory names/);
  expectOnly([...indexFixture(), ["format/schemas/index-vector.schema.json", "", null]], /^format\/vectors\/indexes:0: no schema index-vector\.schema\.json for the vectors of the module index/);
  expectEach([...indexFixture(), ["format/README.md", "| `sample.yaml` | `sample` |", "| `sample.yaml` | `Sample` |"]], [/README\.md:\d+: "Sample": a part is a term in kebab-case/, /README\.md:0: the cases laid out as a module go unchecked until the layout of a module is fixed/]);
});

test("a valid example of the module index names the format version in VERSION and lists teaches in order", () => {
  const example = "format/examples/module-index/valid/one.yaml";
  expectOnly([...indexFixture(), [example, "[core.reading, core.writing]", "[core.writing, core.reading]"]], /one\.yaml:0: the teaches of trial\/smallest 0\.1\.0 are not in the order of code units: core\.reading, core\.writing/);
  expectOnly([...indexFixture(), [example, 'module_format_version: "0.1"\nmodules', 'module_format_version: "0.2"\nmodules']], /one\.yaml:0: the index names the format version 0\.2: it names 0\.1, as format\/VERSION has it/);
});

// spec's real format/, in a copy: the anchor skills of an entry, and a module with a solver in a
// vector of the index.

test("an entry of the index lists the anchor skills that its version teaches, and a module with a solver is no module of a release", () => {
  const first = "format/vectors/indexes/first-release/index.yaml";
  const taught = "teaches: [core.division-with-remainder, core.multiplication-table]";
  assert.deepEqual(realErrorsOf([[first, taught, "teaches: [core.multiplication-table]"]]), [`${first}:0: index is not the index that the release builds: they differ at #/index/modules/example~1times-tables/0.1.0/teaches`]);
  const solver = realErrorsWith((root) => fs.cpSync(path.join(root, "format/vectors/packages/with-solver/module"), path.join(root, "format/vectors/indexes/first-release/modules/with-solver"), { recursive: true }));
  assert.deepEqual(solver, ["format/vectors/indexes/first-release/modules/with-solver:0: the template number-thought-of has a solver: spec runs none, so a module of a vector of the index has no solver"]);
});

// The vectors of versions of a module, on copies of spec's format/:
// the trial fixtures have no schema of a manifest with languages and bands, which the rules read.
const VERSIONS = "format/vectors/versions";

test("a vector of versions gives the part that the format's rules of versions find, or the rule that refuses the new version", () => {
  const title = `${VERSIONS}/title-changed/version.yaml`;
  assert.deepEqual(realErrorsOf([[title, "version_part: patch", "version_part: minor"]]), [`${title}:0: the comparison finds the part patch, not minor: #: the canonical view differs beyond the version`]);
  assert.deepEqual(realErrorsOf([[title, "version_part: patch", "refusal: module-version.step"]]), [`${title}:0: the new version breaks no module-version.step`]);
  const only = `${VERSIONS}/only-the-version/version.yaml`;
  assert.deepEqual(realErrorsOf([[only, "version_part: none", "version_part: patch"]]), [`${only}:0: the comparison finds the part none, not patch: nothing but the version changes`]);
  const band = `${VERSIONS}/band-removed/version.yaml`;
  expectEachOf(realErrorsOf([[band, "refusal: module-version.bands-kept", "version_part: major"]]), [/band-removed\/version\.yaml:0: the new version is refused, and the case names no refusal: module-version\.bands-kept: the bands of 1\.0\.0, grades-1-2, grades-3-4, are not the first bands of the new version, grades-1-2$/]);
  expectEachOf(realErrorsOf([[band, "refusal: module-version.bands-kept", "refusal: module-version.above"]]), [/band-removed\/version\.yaml:0: the new version breaks no module-version\.above/, /band-removed\/version\.yaml:0: breaks module-version\.bands-kept too: the bands of 1\.0\.0/]);
  expectEachOf(realErrorsOf([[title, "version_part: patch", "version_part: patch\nrefusal: module-version.step"]]), [/title-changed\/version\.yaml:0: does not pass the schema of version vectors: not at #/, /title-changed\/version\.yaml:0: does not pass the schema of version vectors: if at #/]);
});

test("each rule of versions has a refusal among its vectors, and none in vectors/rules/", () => {
  const without = realErrorsWith((root) => {
    for (const name of ["explanation-language-changed", "target-language-added", "translation-dropped"]) fs.rmSync(path.join(root, VERSIONS, name), { recursive: true });
  });
  expectEachOf(without, [/^format\/README\.md:\d+: module-version\.languages-kept has no refusal among the vectors of versions of a module in format\/vectors\/versions\//]);
  const ruled = realErrorsWith((root) => {
    fs.mkdirSync(path.join(root, "format/vectors/rules/module-version.above"));
    fs.writeFileSync(path.join(root, "format/vectors/rules/module-version.above/case.yaml"), "a: 1\n");
  });
  assert.deepEqual(ruled, ["format/vectors/rules/module-version.above:0: a rule of versions of a module refuses a new version: its vectors are refusals among the vectors of versions, in vectors/versions/"]);
  const row = (text) => text.match(/^\| `module-version\.languages-kept` .*\n/m)[0];
  const unlisted = realErrorsWith((root) => {
    const readme = path.join(root, "format/README.md");
    const text = fs.readFileSync(readme, "utf8");
    fs.writeFileSync(readme, text.replace(row(text), ""));
  });
  expectEachOf(unlisted, [/^format\/README\.md:0: format-check checks module-version\.languages-kept, and the text does not list it/, /version\.yaml:0: format\/README\.md lists no rule module-version\.languages-kept/]);
  const other = realErrorsWith((root) => {
    const readme = path.join(root, "format/README.md");
    const text = fs.readFileSync(readme, "utf8");
    fs.writeFileSync(readme, text.replace(row(text), `${row(text)}| \`module-version.other\` | Another rule. |\n`));
  });
  expectEachOf(other, [/README\.md:\d+: format-check does not check module-version\.other: tools\/format-check\/versions\.mjs has to/, /README\.md:\d+: module-version\.other has no refusal among the vectors of versions/]);
});

test("a vector of versions holds module/, published/ and version.yaml, and every version of one module", () => {
  const at = (name) => path.join(VERSIONS, name);
  const write = (file, text) => (root) => {
    fs.mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
    fs.writeFileSync(path.join(root, file), text);
  };
  assert.deepEqual(realErrorsWith(write(`${at("title-changed")}/notes.txt`, "Notes.\n")), [`${at("title-changed")}:0: a vector of versions of a module holds the folders module/ and published/ and version.yaml, and nothing else`]);
  assert.deepEqual(realErrorsWith(write(`${VERSIONS}/a-file.yaml`, "a: 1\n")), [`${VERSIONS}/a-file.yaml:0: a vector of versions of a module is a folder <case>/, its name in kebab-case; format-check does not know it: the task that brings it to format/ extends the check`]);
  assert.deepEqual(realErrorsWith(write(`${at("title-changed")}/published/notes.txt`, "Notes.\n")), [`${at("title-changed")}/published/notes.txt:0: published/ holds a folder X.Y.Z for each published version of the module, named by its version, and nothing else`]);
  assert.deepEqual(realErrorsWith((root) => fs.renameSync(path.join(root, at("title-changed"), "published/1.0.0"), path.join(root, at("title-changed"), "published/1.0"))), [`${at("title-changed")}/published/1.0:0: published/ holds a folder X.Y.Z for each published version of the module, named by its version, and nothing else`]);
  assert.deepEqual(realErrorsWith((root) => fs.rmSync(path.join(root, at("title-changed"), "published/1.0.0"), { recursive: true })), [`${at("title-changed")}/published:0: published/ holds a folder for each published version of the module, at least one`]);
  assert.deepEqual(realErrorsWith((root) => fs.renameSync(path.join(root, at("title-changed"), "published/1.0.0"), path.join(root, at("title-changed"), "published/0.9.0"))), [`${at("title-changed")}/published/0.9.0:0: holds the version 1.0.0: a folder of published/ is named by the version it holds`]);
  assert.deepEqual(realErrorsOf([[`${at("title-changed")}/published/1.0.0/manifest.yaml`, "id: example/versions", "id: example/other"]]), [`${at("title-changed")}/published/1.0.0:0: is a version of example/other, and module/ of example/versions: every version of a case is of one module`]);
  const solver = realErrorsWith((root) => {
    fs.rmSync(path.join(root, at("task-added"), "module"), { recursive: true });
    fs.cpSync(path.join(root, "format/vectors/packages/with-solver/module"), path.join(root, at("task-added"), "module"), { recursive: true });
  });
  assert.deepEqual(solver, [`${at("task-added")}/module:0: the template number-thought-of has a solver: spec runs none, so a module of a vector of versions has no solver`]);
  assert.deepEqual(realErrorsWith((root) => fs.rmSync(path.join(root, "format/schemas/version-vector.schema.json"))), [`${VERSIONS}:0: no schema version-vector.schema.json for the vectors of versions of a module`]);
});

test("a published version of an earlier version of the format is a package as files, read by its places", () => {
  const files = `${VERSIONS}/format-transition/published/1.0.0`;
  const server = path.join(files, "server.json");
  const edited = realErrorsWith((root) => {
    const bytes = fs.readFileSync(path.join(root, server), "utf8");
    fs.writeFileSync(path.join(root, server), bytes.replace('"title":"Counting and adding"', '"title":"Counting and adding!"'));
  });
  expectEachOf(edited, [/format-transition\/published\/1\.0\.0\/inventory\.json:0: names the server part \{"digest":"sha256:[0-9a-f]{64}","size":\d+\}, and server\.json is \{"digest":"sha256:[0-9a-f]{64}","size":\d+\}$/]);
  const spaced = realErrorsWith((root) => fs.writeFileSync(path.join(root, server), `${fs.readFileSync(path.join(root, server), "utf8")}\n`));
  // Its canonical text is no place that every version keeps, but its digest in the inventory is.
  expectEachOf(spaced, [/format-transition\/published\/1\.0\.0\/inventory\.json:0: names the server part \{"digest":"sha256:[0-9a-f]{64}","size":\d+\}, and server\.json is /]);
  // The version in format/VERSION, which a published version laid out as files does not name.
  const now = fs.readFileSync(path.join(spec, "format", "VERSION"), "utf8").trim();
  const current = realErrorsWith((root) => {
    const file = path.join(root, files, "inventory.json");
    fs.writeFileSync(file, fs.readFileSync(file, "utf8").replace('"module_format_version":"0.2"', `"module_format_version":"${now}"`));
  });
  assert.deepEqual(current, [`${files}:0: is a package of the format version ${now}: a published version of ${now}, which format/VERSION has, is laid out as a module, and one of a later version is none`]);
  const placeless = realErrorsWith((root) => {
    const view = JSON.parse(fs.readFileSync(path.join(root, server), "utf8"));
    delete view.manifest.languages;
    const bytes = Buffer.from(canonicalText(view));
    fs.writeFileSync(path.join(root, server), bytes);
    const inventoryFile = path.join(root, files, "inventory.json");
    const inventory = JSON.parse(fs.readFileSync(inventoryFile, "utf8"));
    inventory.server_part = { digest: `sha256:${crypto.createHash("sha256").update(bytes).digest("hex")}`, size: bytes.length };
    fs.writeFileSync(inventoryFile, canonicalText(inventory));
  });
  assert.deepEqual(placeless, [`${files}:0: holds no manifest.languages where the format keeps it in every version`]);
});

// The path of a task's picture is a media path whose names may hold placeholders, and nothing
// else, so that what its instances name is a file that media/ can hold.
test("task_picture_path is media_path for pictures, with placeholders after a -", () => {
  const { $defs } = JSON.parse(fs.readFileSync(path.join(spec, "format", "schemas", "common.schema.json"), "utf8"));
  const task = $defs.task_picture_path;
  assert.deepEqual(task.not, $defs.media_path.not);
  assert.equal(task.maxLength, $defs.media_path.maxLength);
  const placeholder = "|\\{[a-z][a-z0-9_]*\\}";
  assert.equal(task.pattern.replaceAll(placeholder, "").replaceAll("-([a-z0-9]+)", "-[a-z0-9]+"), $defs.media_path.pattern.replace("(png|jpg|webp|mp3)", "(png|jpg|webp)"));
  const takes = (text) => new RegExp(task.pattern, "u").test(text);
  for (const text of ["pictures/split-{total}-{parts}.png", "pictures/split-12-3.png", "rows-{n}/dots.png"]) assert.ok(takes(text), text);
  for (const text of ["pictures/{total}-apples.png", "pictures/split{total}.png", "pictures/split--3.png", "pictures/split-{Total}.png", "sound-{a}.mp3"]) assert.ok(!takes(text), text);
});

// The page of a workbook: the fixture takes spec's own page.yaml, its two schemas and two of its
// vectors, a page and a refusal, which refer to no other schema.
const PAGE_FROM = (file) => fs.readFileSync(path.join(spec, "format", file), "utf8");
const pageFixture = () => [
  ["format/schemas/page.schema.json", null, PAGE_FROM("schemas/page.schema.json").replace(/\/format\/[0-9]+\.[0-9]+\//, "/format/0.1/")],
  ["format/schemas/page-vector.schema.json", null, PAGE_FROM("schemas/page-vector.schema.json").replace(/\/format\/[0-9]+\.[0-9]+\//, "/format/0.1/")],
  ["format/page.yaml", null, PAGE_FROM("page.yaml")],
  ["format/vectors/pages/times-ten.yaml", null, PAGE_FROM("vectors/pages/times-ten.yaml")],
  ["format/vectors/pages/huge-piece.yaml", null, PAGE_FROM("vectors/pages/huge-piece.yaml")],
];

test("the page: page.yaml, its schema, and the vectors of the page laid out by it", () => {
  const root = trialCopy(pageFixture());
  try {
    const { errors, stats } = checkFormat(root);
    assert.deepEqual(errors, []);
    assert.deepEqual([stats.schemas, stats.pages], [10, 2]);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
  const times = "format/vectors/pages/times-ten.yaml";
  expectOnly([...pageFixture(), [times, "bottom: 668", "bottom: 669"]], /times-ten\.yaml:0: the page is not the one that the format lays out: they differ at #\/bottom/);
  expectOnly([...pageFixture(), [times, "left: 201", "left: 202"]], /times-ten\.yaml:0: the page is not the one that the format lays out: they differ at #\/page\/0\/line\/1\/left/);
  expectOnly([...pageFixture(), ["format/vectors/pages/huge-piece.yaml", "no_room_at: 0", "no_room_at: 1"]], /huge-piece\.yaml:0: the page has no room at item 0, from 0, and the vector says 1/);
  expectOnly([...pageFixture(), ["format/vectors/pages/empty.yaml", null, "items: []\nbottom: 40\npage: []\n"]], /empty\.yaml:0: does not pass the schema of page vectors: minItems at #\/items/);
  expectOnly([...pageFixture(), ["format/vectors/pages/folder/case.yaml", null, "a: 1\n"]], /pages\/folder:0: a vector of the page is a file, <case>\.yaml/);
  expectOnly([...pageFixture(), ["format/schemas/page-vector.schema.json", "", null]], /^format\/vectors\/pages:0: no schema page-vector\.schema\.json for the vectors of the page/);
  expectEach([...pageFixture(), ["format/page.yaml", "most_items: 99", "most_items: 0"]], [/^format\/page\.yaml:0: does not pass the schema of the page: minimum at #\/most_items/, /^format\/vectors\/pages:0: the vectors of the page are laid out by format\/page\.yaml, which this run has not/]);
  expectEach([...pageFixture(), ["format/page.yaml", "", null]], [/^format\/page\.yaml:0: the numbers and widths of the workbook's page are missing/, /^format\/vectors\/pages:0: the vectors of the page are laid out by format\/page\.yaml, which this run has not/]);
  expectOnly([...pageFixture().filter(([file]) => !file.startsWith("format/vectors/") && !file.includes("page-vector")), ["format/schemas/page.schema.json", "", null]], /^format\/page\.yaml:0: no schema page\.schema\.json for the numbers and widths of the page/);
});

// The closed list of areas: the fixture takes spec's own areas.yaml and its schema, and the enums
// area and subject of spec's own common.
const SPEC_COMMON = JSON.parse(PAGE_FROM("schemas/common.schema.json"));
const AREAS_FILE = "format/areas.yaml";
const AREAS_SCHEMA = "format/schemas/areas.schema.json";
const areasFixture = () => [
  commonSchema((schema) => Object.assign(schema.$defs, { area: SPEC_COMMON.$defs.area, subject: SPEC_COMMON.$defs.subject })),
  [AREAS_SCHEMA, null, PAGE_FROM("schemas/areas.schema.json").replace(/\/format\/[0-9]+\.[0-9]+\//, "/format/0.1/")],
  [AREAS_FILE, null, PAGE_FROM("areas.yaml")],
];

test("the areas: areas.yaml, its schema, and every area and subject of common in it", () => {
  const root = trialCopy(areasFixture());
  try {
    const { errors, stats } = checkFormat(root);
    assert.deepEqual(errors, []);
    assert.equal(stats.schemas, 9);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
  expectOnly([...areasFixture(), [AREAS_FILE, "      ru: Природа и наука\n", ""]], /^format\/areas\.yaml:0: does not pass the schema of the areas: required at #\/areas\/science\/title/);
  expectOnly([...areasFixture(), [AREAS_FILE, "  physics: science\n", ""]], /^format\/areas\.yaml:0: the subject physics has no fallback area: the file names every subject of common\.schema\.json once$/);
  expectOnly([...areasFixture(), [AREAS_FILE, "  writing: language\n", "  writing: language\n  writing: numbers\n"]], /^format\/areas\.yaml:[0-9]+: .*yaml\.unique-keys/);
  expectOnly([...areasFixture(), [AREAS_FILE, "  creativity:\n    title:\n      en: Creativity\n      ru: Творчество\n", ""]], /^format\/areas\.yaml:0: the area creativity has no title: the file gives every area of common\.schema\.json one$/);
  expectOnly([...areasFixture(), [AREAS_FILE, "  physics: science", "  physics: physics"]], /^format\/areas\.yaml:0: does not pass the schema of the areas: enum at #\/subjects\/physics/);
  expectEach([...areasFixture(), [AREAS_FILE, "subjects:\n", "subjects:\n  chess: strategy\n"]], [/^format\/areas\.yaml:0: does not pass the schema of the areas: propertyNames at #\/subjects/, /^format\/areas\.yaml:0: does not pass the schema of the areas: enum at #\/subjects/]);
  expectOnly([...areasFixture(), [AREAS_FILE, "en: Creativity", 'en: " Creativity"']], /^format\/areas\.yaml:0: does not pass the schema of the areas: pattern at #\/areas\/creativity\/title\/en/);
  expectOnly([...areasFixture(), [AREAS_FILE, "", null]], /^format\/areas\.yaml:0: the closed list of areas is missing$/);
  expectOnly([...areasFixture(), [AREAS_SCHEMA, "", null]], /^format\/areas\.yaml:0: no schema areas\.schema\.json for the closed list of areas$/);
  // Without an enum of common, the list goes unchecked by it.
  const value = { areas: { logic: { title: { en: "Logic", ru: "Логика" } } }, subjects: {} };
  const bytes = Buffer.from(JSON.stringify(value));
  assert.deepEqual(checkAreasFile(bytes, { validate: () => true, areas: null, subjects: null }).problems, []);
  assert.deepEqual(checkAreasFile(bytes, { validate: () => true, areas: ["logic", "numbers"], subjects: ["writing"] }).problems.map(({ message }) => message.split(":")[0]), ["the area numbers has no title", "the subject writing has no fallback area"]);
});

// The closed list of icons: the fixture takes spec's own icons.yaml and its schema, and the enums
// glyph and colour of spec's own common.
const ICONS_FILE = "format/icons.yaml";
const ICONS_SCHEMA = "format/schemas/icons.schema.json";
const iconsFixture = () => [
  commonSchema((schema) => Object.assign(schema.$defs, { glyph: SPEC_COMMON.$defs.glyph, colour: SPEC_COMMON.$defs.colour })),
  [ICONS_SCHEMA, null, PAGE_FROM("schemas/icons.schema.json").replace(/\/format\/[0-9]+\.[0-9]+\//, "/format/0.1/")],
  [ICONS_FILE, null, PAGE_FROM("icons.yaml")],
];

test("the icons: icons.yaml, its schema, and every glyph and colour of common in it", () => {
  const root = trialCopy(iconsFixture());
  try {
    const { errors, stats } = checkFormat(root);
    assert.deepEqual(errors, []);
    assert.equal(stats.schemas, 9);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
  expectOnly([...iconsFixture(), [ICONS_FILE, '    ink: "#8E35BD"\n', ""]], /^format\/icons\.yaml:0: does not pass the schema of the icons: required at #\/colours\/purple/);
  expectOnly([...iconsFixture(), [ICONS_FILE, '  purple:\n    from: "#DA8FFF"\n    to: "#AF52DE"\n    ink: "#8E35BD"\n', ""]], /^format\/icons\.yaml:0: the icon colour purple is not given: the file gives every colour of common\.schema\.json its gradient and ink$/);
  expectOnly([...iconsFixture(), [ICONS_FILE, '  entrance:\n    # A door with an arrow going in: a first step.\n    stroke: "M14 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4 M4 12h10 M10 8l4 4-4 4"\n', ""]], /^format\/icons\.yaml:0: the glyph entrance is not drawn: the file draws every glyph of common\.schema\.json$/);
  expectEach([...iconsFixture(), [ICONS_FILE, "colours:\n", "colours:\n  red:\n    from: \"#FF0000\"\n    to: \"#AA0000\"\n    ink: \"#AA0000\"\n"]], [/^format\/icons\.yaml:0: does not pass the schema of the icons: propertyNames at #\/colours/, /^format\/icons\.yaml:0: does not pass the schema of the icons: enum at #\/colours/]);
  // An ink too light to read on white.
  expectOnly([...iconsFixture(), [ICONS_FILE, 'ink: "#B35F00"', 'ink: "#FF9F0A"']], /^format\/icons\.yaml:0: the ink of the icon colour orange, #FF9F0A, has a contrast of 2\.[0-9]{2}:1 with white: at least 4\.5:1$/);
  expectOnly([...iconsFixture(), [ICONS_FILE, 'from: "#64D2FF"', 'from: "#64d2ff"']], /^format\/icons\.yaml:0: does not pass the schema of the icons: pattern at #\/colours\/blue\/from/);
  // A glyph holds path data alone: no markup can stand in it.
  expectOnly([...iconsFixture(), [ICONS_FILE, 'stroke: "M3 12a9 9', 'stroke: "M3 12\\"/><script/>a9 9']], /^format\/icons\.yaml:0: does not pass the schema of the icons: pattern at #\/glyphs\/clock\/stroke/);
  expectOnly([...iconsFixture(), [ICONS_FILE, "", null]], /^format\/icons\.yaml:0: the closed list of icons is missing$/);
  expectOnly([...iconsFixture(), [ICONS_SCHEMA, "", null]], /^format\/icons\.yaml:0: no schema icons\.schema\.json for the closed list of icons$/);
  // Without an enum of common, the list goes unchecked by it.
  const value = { glyphs: { star: { stroke: "M1 1" } }, colours: {} };
  const bytes = Buffer.from(JSON.stringify(value));
  assert.deepEqual(checkIconsFile(bytes, { validate: () => true, glyphs: null, colours: null }).problems, []);
  assert.deepEqual(checkIconsFile(bytes, { validate: () => true, glyphs: ["star", "die"], colours: ["blue"] }).problems.map(({ message }) => message.split(":")[0]), ["the glyph die is not drawn", "the icon colour blue is not given"]);
  assert.equal(checkIconsFile(Buffer.from("glyphs: [\n"), { validate: () => true, glyphs: null, colours: null }).value, null);
  assert.equal(contrastWithWhite("#FFFFFF").toFixed(2), "1.00");
  assert.equal(contrastWithWhite("#000000").toFixed(2), "21.00");
  assert.equal(contrastWithWhite("#767676").toFixed(2), "4.54");
});

test("pageOf lays out no page without a table, and the table reads code points and ranges", () => {
  usePage(null);
  assert.equal(hasPage(), false);
  assert.throws(() => pageOf([{ line: [{ text: "1 + 1 =" }, { binding: "box" }] }]), /lays out no page without format\/page\.yaml/);
  const table = readModuleFile(fs.readFileSync(path.join(spec, "format", "page.yaml"))).value;
  usePage(table);
  assert.equal(hasPage(), true);
  // A page of nothing; a box alone; a line of one word wider than the page, broken by its clusters.
  assert.deepEqual(pageOf([]), { page: { items: [], bottom: 40 } });
  assert.equal(pageOf([{ line: [{ binding: "box" }] }]).page.bottom, 140);
  const long = pageOf([{ line: [{ text: "w".repeat(200) }, { binding: "box" }] }]).page;
  assert.ok(long.items[0].line.filter((part) => part.text).length > 1, "the word is broken between its clusters");
  // Twenty rows of short items fill the page; the row after them has no room.
  assert.equal(pageOf(Array.from({ length: 21 }, () => ({ line: [{ text: "x =" }, { binding: "box" }] }))).noRoomAt, 20);
  usePage(null);
});

test("a worked example on a workbook fills each box of its lines once, and its lines and values fit the page", () => {
  const lessonOf = (fills, lines = [[{ text: "23 ÷ 4 =" }, { binding: "box", value: "5" }, { text: "r" }, { binding: "box", value: "3" }]], kind = "workbook") => ({
    segments: [{ worked_example: { canvas: { kind }, lines: lines.map((line) => ({ line })), demo: [{ text: "Count." }, ...fills.map(([line, box]) => ({ fill: { line, box } }))] } }],
  });
  // Each line takes a row of its own, and the page holds ten such rows.
  const long = Array.from({ length: 11 }, (_, n) => [{ text: `Share ${23 + n} apples into heaps of four; the apples left over are` }, { binding: "box", value: "1" }]);
  usePage(readModuleFile(fs.readFileSync(path.join(spec, "format", "page.yaml"))).value);
  try {
    assert.deepEqual([...lessonRuleBreaches(lessonOf([[1, 2], [1, 1]]))], []);
    assert.match(lessonRuleBreaches(lessonOf([[1, 1], [1, 1], [1, 2]])).get("lesson.example-fills"), /box 1 of line 1 is filled 2 times/);
    assert.match(lessonRuleBreaches(lessonOf([[1, 1], [1, 2], [2, 1]])).get("lesson.example-fills"), /a fill names box 1 of line 2, which the example has not/);
    assert.match(lessonRuleBreaches(lessonOf([[1, 1]])).get("lesson.example-fills"), /box 2 of line 1 is filled 0 times/);
    assert.match(lessonRuleBreaches(lessonOf(long.map((_, n) => [n + 1, 1]), long)).get("lesson.workbook-page"), /line 11 of the example has no room on the page/);
    // A value wider than its box, 100 units at the type size 30.
    assert.deepEqual([...lessonRuleBreaches(lessonOf([[1, 1]], [[{ text: "7 × 8 =" }, { binding: "box", value: "56" }]]))], []);
    assert.match(lessonRuleBreaches(lessonOf([[1, 1]], [[{ text: "Left over:" }, { binding: "box", value: "three apples" }]])).get("lesson.workbook-page"), /the value "three apples" is wider than its box/);
    // The first breach of a lesson is the one named, segment by segment.
    const two = { segments: [...lessonOf([[1, 1]]).segments, ...lessonOf([[1, 1], [1, 2], [2, 1]]).segments] };
    assert.match(lessonRuleBreaches(two).get("lesson.example-fills"), /^#\/segments\/0: /);
    // A worked example on a sheet, and a lesson without one, break neither rule.
    assert.deepEqual([...lessonRuleBreaches({ segments: [{ worked_example: { canvas: { kind: "handwriting_sheet" }, demo: [{ text: "Count." }] } }, { task: "t" }] })], []);
    assert.deepEqual([...lessonRuleBreaches({})], []);
  } finally {
    usePage(null);
  }
  assert.deepEqual([...lessonRuleBreaches(lessonOf(long.map((_, n) => [n + 1, 1]), long))], [], "without page.yaml the page is not checked");
});

// A fixed set and a course, on spec's real format/.
test("a fixed set holds a task and no template, and the rule goes unchecked while a file of a part does not pass", () => {
  const manifest = { selection: "fixed" };
  assert.deepEqual(fixedSetBreaches({}, []), []);
  assert.deepEqual(fixedSetBreaches({ selection: "adaptive" }, []), []);
  assert.deepEqual(fixedSetBreaches(manifest, []).map(({ rule, file }) => [rule, file]), [["module.fixed-set", ""]]);
  const tasks = [{ file: "tasks/a.yaml", task: {} }, { file: "tasks/b.yaml", task: { template: {} } }];
  assert.deepEqual(fixedSetBreaches(manifest, tasks).map(({ file }) => file), ["tasks/b.yaml"]);
  const example = "format/examples/module/valid/fixed-set";
  const template = "format/vectors/rules/module.fixed-set/template/tasks/missing-factor.yaml";
  const withTemplate = realErrorsWith((root) => fs.copyFileSync(path.join(root, template), path.join(root, example, "tasks/missing-factor.yaml")));
  assert.ok(withTemplate.some((error) => error.startsWith(`${example}/tasks/missing-factor.yaml:0: module.fixed-set: is a template`)), withTemplate.join("\n"));
  const vector = "format/vectors/rules/module.fixed-set/no-tasks";
  assert.deepEqual(realErrorsOf([[`${vector}/manifest.yaml`, "selection: fixed\n", ""]]), [`${vector}:0: breaks no module.fixed-set`]);
  // A manifest that its schema refuses leaves the rule unchecked, so only the schema is named.
  assert.deepEqual(realErrorsOf([[`${vector}/manifest.yaml`, "selection: fixed\n", "selection: fixed\ncolour: red\n"]]), [`${vector}/manifest.yaml:0: does not pass the schema of manifest: unevaluatedProperties at #: must NOT have unevaluated properties`]);
});

// The examples of a module's page, on spec's real format/.
test("an example is a task of the module, no template and with no age categories of its own", () => {
  const tasks = [{ file: "tasks/a.yaml", id: "a", task: {} }, { file: "tasks/b.yaml", id: "b", task: { template: {} } }, { file: "tasks/c.yaml", id: "c", task: { age_categories: ["adult"] } }];
  assert.deepEqual(exampleBreaches({}, tasks), []);
  assert.deepEqual(exampleBreaches({ examples: ["a"] }, tasks), []);
  assert.deepEqual(exampleBreaches({ examples: ["z", "a", "b", "c"] }, tasks).map(({ rule, file }) => [rule, file]), [["module.examples", "manifest.yaml"], ["module.examples", "tasks/b.yaml"], ["module.examples", "tasks/c.yaml"]]);
  const example = "format/examples/module/valid/with-tasks";
  const named = realErrorsOf([[`${example}/manifest.yaml`, "examples: [count-the-dots, tables-page]", "examples: [count-the-dots, dots-in-rows]"]]);
  assert.deepEqual(named, [`${example}/tasks/dots-in-rows.yaml:0: module.examples: is a template, and the page of a module shows every viewer the same example, which no seed picks`]);
  const vector = "format/vectors/rules/module.examples/unknown-task";
  assert.deepEqual(realErrorsOf([[`${vector}/manifest.yaml`, "examples: [count-the-dots, missing-factor]", "examples: [count-the-dots]"]]), [`${vector}:0: breaks no module.examples`]);
});

test("a course: its examples pass its schema and its rule, its vectors break the rule, and it names the version in VERSION", () => {
  const example = "format/examples/course/valid/olympiad-tasks.yaml";
  assert.deepEqual(realErrorsOf([[example, "  - grade: 2\n", "  - grade: 1\n"]]), [`${example}:0: breaks course.grades, #/grades/1: grade 1 stands after grade 1, and the grades stand in ascending order, each once`]);
  const version = fs.readFileSync(path.join(spec, "format/VERSION"), "utf8").trim();
  assert.deepEqual(realErrorsOf([[example, `module_format_version: "${version}"`, 'module_format_version: "0.4"']]), [`${example}:0: names the format version 0.4: it names ${version}, as format/VERSION has it, or it breaks manifest.format-version`]);
  const vector = "format/vectors/rules/course.grades/module-twice.yaml";
  assert.deepEqual(realErrorsOf([[vector, "module: example/early-grades\n  - grade: 2\n    module: example/early-grades", "module: example/early-grades\n  - grade: 2\n    module: example/later-grades"]]), [`${vector}:0: breaks no course.grades`]);
  assert.deepEqual(realErrorsOf([[vector, "title: A course\n", ""]]), [`${vector}:0: does not pass the schema of course: required at #: must have required property 'title'`]);
  const rule = "| `course.grades` |";
  const missing = realErrorsOf([["format/README.md", rule, "| `course.other` |"]]);
  expectEachOf(missing, [/README\.md:0: format-check checks course\.grades, and the text does not list it/, /README\.md:\d+: format-check does not check course\.other: tools\/format-check\/course\.mjs has to/, /README\.md:\d+: course\.other has no test vectors/, /course\.grades:0: format\/README\.md lists no rule course\.grades/]);
});

test("the course files of a vector of the index break no rule of a course, and the index holds each as the build gives it", () => {
  const vector = "format/vectors/indexes/courses-first-release/index.yaml";
  assert.deepEqual(realErrorsOf([[vector, "      - grade: 2\n        module: example/times-tables\nindex", "      - grade: 1\n        module: example/times-tables\nindex"]]), [`${vector}:0: courses/0: breaks course.grades, #/grades/1: grade 1 stands after grade 1, and the grades stand in ascending order, each once`]);
  assert.deepEqual(realErrorsOf([[vector, "        release: v0.1.0\n        course:", "        release: v0.2.0\n        course:"]]), [`${vector}:0: index is not the index that the release builds: they differ at #/index/courses/example~1times-course/0.1.0/release`]);
  assert.deepEqual(realErrorsOf([[vector, "          title: Times tables, step by step", "          title: Times tables"]]), [`${vector}:0: index is not the index that the release builds: they differ at #/index/courses/example~1times-course/0.1.0/course/title`]);
  const refused = "format/vectors/indexes/course-module-id/index.yaml";
  assert.deepEqual(realErrorsOf([[refused, "id: example/times-tables", "id: example/times-course"]]), [`${refused}:0: the build breaks no module-index.course-id`]);
});

test("a vector of checks gives the outcome of its check, and one of taps where each tap lands", () => {
  const checks = "format/vectors/checks";
  const taps = "format/vectors/taps";
  const errors = realErrorsOf([
    [`${checks}/a-single-choice-right.yaml`, "verdict: right\nlaid: []", "verdict: empty"],
    [`${checks}/a-bar-in-the-wrong-gap.yaml`, "stayed: []", "stayed:\n  - {place: gap-2-3, mark: bar}"],
    [`${taps}/two-middles-as-near.yaml`, "tap_on: [dot-2, dot-1]", "tap_on: [dot-2, dot-1, dot-3]"],
    [`${taps}/a-part-inside-a-named-one.yaml`, "  - {at: [120, 30]}", "  - {at: [120, 30], lands: apple}"],
    [`${taps}/a-thing-inside-a-named-basket.yaml`, "  - {id: apple,", "  - {id: basket,"],
    [`${taps}/a-narrow-gap-beside-its-beads.yaml`, "{at: [20, 15], lands: place-1}", "{at: [20, 15], lands: gap-1-2}"],
    [`${taps}/only-the-gaps-take-a-bar.yaml`, "{at: [26, 15], lands: gap-1-2}", "{at: [21.1, 15], lands: gap-1-2}"],
    [`${taps}/a-narrow-gap-on-a-phone.yaml`, "scale: 0.5\n", ""],
    [`${taps}/neighbours-on-a-phone.yaml`, "{at: [150, 20]}", "{at: [144.8, 20], lands: gap-3-4}"],
  ]);
  assert.deepEqual(errors, [
    `${checks}/a-bar-in-the-wrong-gap.yaml:0: gap-2-3 stands twice among stayed and marks, and a place holds one mark`,
    `${checks}/a-single-choice-right.yaml:0: the check gives laid [], not undefined`,
    `${checks}/a-single-choice-right.yaml:0: the check gives verdict "right", not "empty"`,
    `${taps}/a-narrow-gap-beside-its-beads.yaml:0: a tap at [20,15] lands on place-1, not gap-1-2`,
    `${taps}/a-narrow-gap-on-a-phone.yaml:0: a tap at [15,15] lands on nothing, not gap-1-2`,
    `${taps}/a-narrow-gap-on-a-phone.yaml:0: a tap at [51,15] lands on nothing, not gap-1-2`,
    `${taps}/a-part-inside-a-named-one.yaml:0: a tap at [120,30] lands on apple, which tap_on does not name`,
    `${taps}/a-thing-inside-a-named-basket.yaml:0: tap_on names apple, which is no part of the vector`,
    `${taps}/a-thing-inside-a-named-basket.yaml:0: the part basket is named twice`,
    `${taps}/neighbours-on-a-phone.yaml:0: a tap at [144.8,20] lands elsewhere with a target of 59.4, 1 percent off 60: a case stands clear of it`,
    `${taps}/only-the-gaps-take-a-bar.yaml:0: a tap at [21.1,15] lands elsewhere with a target of 23.76, 1 percent off 24: a case stands clear of it`,
    `${taps}/two-middles-as-near.yaml:0: tap_on names dot-3, which is no part of the vector`,
  ]);
});

test("the steps of an interactive segment name its scenes, their places once each, and a right option of a fork", () => {
  const step = (extra = {}) => ({ stage: "key", lines: ["Look."], view: { scene: "cards", moves: [] }, ...extra });
  const lessonOf = (steps, scenes = { cards: { scene: {} } }) => ({ segments: [{ explanation: [{ text: "Signs." }] }, { interactive: { kind: "cards", scene_schema: 1, scenes, walkthrough: { steps } } }] });
  const breaches = (lesson) => Object.fromEntries(lessonRuleBreaches(lesson));
  const marks = (places, extra = {}) => ({ marks: { places, otherwise: "Look again.", ...extra } });
  assert.deepEqual(breaches(lessonOf([step(), step({ statement: [{ word: "horns", text: "horns" }, { text: " and " }, { word: "hat", text: "a hat" }], ...marks([{ place: "horns", mark: "mark" }, { place: "C", mark: "cross_out" }], { tap: "cross_out", tap_on: ["C", "D"], wrong: [{ place: "D", text: "D?" }] }) })])), {});
  assert.deepEqual(breaches(lessonOf([step({ statement: [{ word: "horns", text: "horns" }], ...marks([{ place: "horns", mark: "mark" }], { wrong: [{ place: "A", text: "A?" }] }) })])), {
    "lesson.step-places": '#/segments/1/interactive/walkthrough/steps/0/marks: "A" is a part outside tap_on whose mark stays from no earlier step of the stage, and a part takes a tap only where its step names it',
  });
  assert.deepEqual(breaches(lessonOf([step({ view: { scene: "hats", moves: [] } })])), {
    "lesson.scene-names": '#/segments/1/interactive/walkthrough/steps/0/view/scene: "hats" is no scene of the segment',
  });
  assert.deepEqual(breaches(lessonOf([step()], { cards: { scene: {} }, hats: { scene: {} } })), { "lesson.scene-names": '#/segments/1/interactive/scenes: "hats" is the scene of no step\'s view' });
  assert.deepEqual(breaches(lessonOf([step({ statement: [{ word: "sign", text: "horns" }, { word: "sign", text: "hat" }] })])), { "lesson.step-places": '#/segments/1/interactive/walkthrough/steps/0/statement: the word "sign" has its ID twice' });
  assert.deepEqual(breaches(lessonOf([step(marks([{ place: "B", mark: "loop" }, { place: "B", mark: "cross_out" }], { tap: "loop" }))])), { "lesson.step-places": '#/segments/1/interactive/walkthrough/steps/0/marks/places: the place "B" stands twice, and a place has one mark expected' });
  assert.deepEqual(breaches(lessonOf([step(marks([{ place: "A", mark: "loop" }], { tap: "loop", tap_on: ["A", "B"], others: "ignored", wrong: [{ place: "A", mark: "none", text: "A?" }, { place: "B", text: "B?" }] }))])), {
    "lesson.step-places": '#/segments/1/interactive/walkthrough/steps/0/marks/wrong: "B" is no place the step expects a mark on, and marks on other places are ignored',
  });
  const words = { statement: [{ word: "horns", text: "horns" }] };
  const tapped = step(marks([{ place: "C", mark: "cross_out" }], { tap: "cross_out", tap_on: ["C", "D"] }));
  assert.deepEqual(breaches(lessonOf([tapped, step({ ...words, ...marks([{ place: "horns", mark: "mark" }, { place: "C", mark: "cross_out" }], { wrong: [{ place: "C", text: "C?" }] }) })])), {}, "a step of no tap names the mark that stays on a part");
  assert.deepEqual(breaches(lessonOf([tapped, step({ ...words, ...marks([{ place: "horns", mark: "mark" }, { place: "C", mark: "cross_out" }, { place: "D", mark: "cross_out" }]) })])), {
    "lesson.step-places": '#/segments/1/interactive/walkthrough/steps/1/marks: "D" is a part outside tap_on whose mark stays from no earlier step of the stage, and a part takes a tap only where its step names it',
  });
  const ringed = step(marks([{ place: "A", mark: "loop" }, { place: "B", mark: "loop" }], { tap: "loop", joined: true, tap_on: ["A", "B", "C"] }));
  const ringsAgain = [{ place: "A", mark: "loop" }, { place: "B", mark: "loop" }];
  assert.deepEqual(breaches(lessonOf([ringed, step(marks([...ringsAgain, { place: "gap-2", mark: "bar" }], { tap: "bar", tap_on: ["gap-1", "gap-2"], wrong: [{ place: "A", mark: "none", text: "A?" }, { place: "gap-1", mark: "bar", text: "Here?" }] }))])), {}, "a step of bars expects the rings that stay again");
  assert.deepEqual(breaches(lessonOf([ringed, step(marks([...ringsAgain, { place: "gap-2", mark: "loop" }], { tap: "bar", tap_on: ["gap-1", "gap-2"] }))])), {
    "lesson.step-places": "#/segments/1/interactive/walkthrough/steps/1/marks/places: \"gap-2\" expects loop, but on a step of tap bar a part of tap_on takes that mark alone",
  });
  assert.deepEqual(breaches(lessonOf([ringed, step(marks([...ringsAgain, { place: "gap-2", mark: "hop" }], { tap: "hop", tap_on: ["gap-1"] }))])), {
    "lesson.step-places": "#/segments/1/interactive/walkthrough/steps/1/marks: \"gap-2\" is a part outside tap_on whose mark stays from no earlier step of the stage, and a part takes a tap only where its step names it",
  });
  assert.deepEqual(breaches(lessonOf([ringed, step(marks([{ place: "C", mark: "cross_out" }], { tap: "cross_out", others: "ignored", tap_on: ["B", "C"] }))])), {
    "lesson.step-places": "#/segments/1/interactive/walkthrough/steps/1/marks/tap_on: an earlier step of the stage key expects or lays loop on \"B\", which stays fixed and takes no tap",
  });
  assert.deepEqual(breaches(lessonOf([ringed, step(marks([{ place: "A", mark: "loop" }, { place: "B", mark: "cross_out" }], { tap: "cross_out", tap_on: ["C"] }))])), {
    "lesson.step-places": "#/segments/1/interactive/walkthrough/steps/1/marks: \"B\" is a part outside tap_on whose mark stays from no earlier step of the stage, and a part takes a tap only where its step names it",
  }, "a mark that stays is expected again with its own mark");
  const choice = (places, extra = {}) => step(marks(places, { tap: "loop", pick: "one", tap_on: ["red", "blue"], ...extra }));
  assert.deepEqual(breaches(lessonOf([choice([{ place: "red", mark: "loop" }, { place: "blue", mark: "loop" }], { wrong: [{ place: "red", mark: "loop", text: "Red?" }] })])), {});
  assert.deepEqual(breaches(lessonOf([choice([{ place: "blue", mark: "loop" }], { others: "ignored", wrong: [{ place: "red", mark: "loop", trap: true, text: "Red?" }] })])), {}, "words for another option, others ignored");
  assert.deepEqual(breaches(lessonOf([step(marks([{ place: "gap-1", mark: "bar" }], { tap: "bar", tap_on: ["gap-1"], lays: [{ place: "C", mark: "loop" }] }))])), {
    "lesson.step-places": "#/segments/1/interactive/walkthrough/steps/0/marks/lays: the program lays marks only on a step of tap of cross_out or tick, as a ring it laid and a ring tapped would be one mark",
  });
  assert.deepEqual(breaches(lessonOf([step({ statement: [{ word: "next", text: "next" }], ...marks([{ place: "next", mark: "mark" }], { tap: "loop", pick: "one", tap_on: ["red", "blue"] }) })])), {
    "lesson.step-places": "#/segments/1/interactive/walkthrough/steps/0/marks/places: a single choice expects loop on no part of tap_on, so no ring is right",
  });
  assert.deepEqual(breaches(lessonOf([choice([{ place: "red", mark: "loop" }, { place: "blue", mark: "loop" }], { wrong: [{ place: "blue", mark: "none", text: "Blue too." }] })])), {
    "lesson.step-places": "#/segments/1/interactive/walkthrough/steps/0/marks/wrong: \"blue\" with none, but an option left unringed is no mistake of a single choice",
  });
  assert.deepEqual(breaches(lessonOf([choice([{ place: "blue", mark: "loop" }], { wrong: [{ place: "blue", text: "Blue." }] })])), {
    "lesson.step-places": "#/segments/1/interactive/walkthrough/steps/0/marks/wrong: \"blue\" with no mark, but an option left unringed is no mistake of a single choice",
  });
  assert.deepEqual(breaches(lessonOf([choice([{ place: "blue", mark: "loop" }], { wrong: [{ place: "red", text: "Red?" }] })])), {}, "words with no mark for a part that is no option");
  const either = choice([{ place: "red", mark: "loop" }, { place: "blue", mark: "loop" }], { tap_on: ["red", "blue", "green"] });
  const crossGreen = (places, extra = {}) => step(marks([...places, { place: "green", mark: "cross_out" }], { tap: "cross_out", tap_on: ["green"], ...extra }));
  assert.deepEqual(breaches(lessonOf([either, crossGreen([], { others: "ignored" })])), {}, "after a choice of two options, a step that names neither and ignores others");
  assert.deepEqual(breaches(lessonOf([either, crossGreen([])])), {
    "lesson.step-places": '#/segments/1/interactive/walkthrough/steps/1/marks/others: an earlier step of the stage key leaves the marks on ["red","blue"] to the learner, which no later step can expect, so the step ignores others',
  });
  assert.deepEqual(breaches(lessonOf([either, crossGreen([{ place: "red", mark: "loop" }, { place: "blue", mark: "loop" }])])), {
    "lesson.step-places": '#/segments/1/interactive/walkthrough/steps/1/marks: "red" holds a mark that the learner chose on an earlier step of the stage key, an option of a single choice of more than one or a part of tap_on that a step ignoring others does not name, so no later step names it',
  });
  assert.deepEqual(breaches(lessonOf([either, step(marks([{ place: "blue", mark: "cross_out" }], { tap: "cross_out", tap_on: ["blue"], others: "ignored" }))])), {
    "lesson.step-places": '#/segments/1/interactive/walkthrough/steps/1/marks: "blue" holds a mark that the learner chose on an earlier step of the stage key, an option of a single choice of more than one or a part of tap_on that a step ignoring others does not name, so no later step names it',
  });
  assert.deepEqual(breaches(lessonOf([either, { ...crossGreen([]), stage: "box" }])), {}, "another stage keeps no option");
  assert.deepEqual(breaches(lessonOf([either, crossGreen([], { others: "ignored", lays: [{ place: "red", mark: "loop" }] })])), {
    "lesson.step-places": '#/segments/1/interactive/walkthrough/steps/1/marks: "red" holds a mark that the learner chose on an earlier step of the stage key, an option of a single choice of more than one or a part of tap_on that a step ignoring others does not name, so no later step names it',
  });
  assert.deepEqual(breaches(lessonOf([either, step({ statement: [{ word: "red", text: "red" }], ...marks([{ place: "red", mark: "mark" }, { place: "green", mark: "cross_out" }], { tap: "cross_out", tap_on: ["green"], others: "ignored" }) })])), {}, "a word of the step named as an earlier option is no option");
  const only = choice([{ place: "blue", mark: "loop" }], { tap_on: ["red", "blue", "green"] });
  assert.deepEqual(breaches(lessonOf([only, crossGreen([{ place: "blue", mark: "loop" }])])), {}, "the one option of a choice holds its ring, which a later step expects again");
  const crossSome = (extra = {}) => step(marks([{ place: "red", mark: "cross_out" }], { tap: "cross_out", tap_on: ["red", "blue", "green"], others: "ignored", ...extra }));
  const crossLeft = (extra = {}) => step(marks([{ place: "red", mark: "cross_out" }, { place: "blue", mark: "cross_out" }], { tap: "cross_out", tap_on: ["blue"], ...extra }));
  assert.deepEqual(breaches(lessonOf([crossSome(), crossLeft()])), {
    "lesson.step-places": '#/segments/1/interactive/walkthrough/steps/1/marks: "blue" holds a mark that the learner chose on an earlier step of the stage key, an option of a single choice of more than one or a part of tap_on that a step ignoring others does not name, so no later step names it',
  });
  assert.deepEqual(breaches(lessonOf([crossSome(), step(marks([{ place: "red", mark: "cross_out" }], {}))])), {
    "lesson.step-places": '#/segments/1/interactive/walkthrough/steps/1/marks/others: an earlier step of the stage key leaves the marks on ["blue","green"] to the learner, which no later step can expect, so the step ignores others',
  });
  assert.deepEqual(breaches(lessonOf([crossSome(), step(marks([{ place: "red", mark: "cross_out" }], { others: "ignored" }))])), {}, "after a tap ignoring others, a step that names none of the parts it left and ignores others");
  assert.deepEqual(breaches(lessonOf([crossSome({ lays: [{ place: "green", mark: "loop" }] }), step(marks([{ place: "green", mark: "loop" }], { others: "ignored" }))])), {
    "lesson.step-places": '#/segments/1/interactive/walkthrough/steps/1/marks: "green" holds a mark that the learner chose on an earlier step of the stage key, an option of a single choice of more than one or a part of tap_on that a step ignoring others does not name, so no later step names it',
  }, "a ring laid on a part the learner may have crossed out");
  assert.deepEqual(breaches(lessonOf([crossSome({ others: undefined }), crossLeft()])), {}, "a tap that does not ignore others leaves the parts it does not name with none");
  assert.deepEqual(breaches(lessonOf([crossSome({ tap_on: ["red"] }), crossLeft({ tap_on: ["blue"] })])), {}, "a tap ignoring others that names every part of its tap_on leaves nothing to the learner");
  assert.deepEqual(breaches(lessonOf([choice([{ place: "blue", mark: "loop" }], { tap_on: ["red", "blue", "green"], others: "ignored" }), crossGreen([{ place: "blue", mark: "loop" }])])), {}, "a single choice ignoring others leaves no ring on another part");
  assert.deepEqual(breaches(lessonOf([step({ fork: { options: [{ text: "One", right: false }, { text: "Two" }] } })])), { "lesson.fork-right": "#/segments/1/interactive/walkthrough/steps/0/fork: no option is right" });
  assert.deepEqual(breaches(lessonOf([step({ fork: { options: [{ text: "One" }, { text: "Two", right: true }] } })])), {});
  assert.deepEqual(breaches(lessonOf([step({ fork: { options: [{ text: "One", trap: true }, { text: "Two", right: true, trap: false }] } })])), {}, "a trap on a wrong option");
  assert.deepEqual(breaches(lessonOf([step({ fork: { options: [{ text: "One", trap: true }, { text: "Two", right: true, trap: true }] } })])), {
    "lesson.trap-wrong": "#/segments/1/interactive/walkthrough/steps/0/fork/options/1: a right option is marked a trap, and a trap marks a mistake",
  });
  const state = (wrong) => step({ state: { state: { chosen: ["B"], seen: true }, wrong, otherwise: "Look again." } });
  assert.deepEqual(breaches(lessonOf([state([{ state: { chosen: ["A"], seen: true }, text: "A?", trap: true }, { state: { seen: true, chosen: ["B"] }, text: "B." }])])), {}, "a trap on a wrong state, and words with no trap on the state expected");
  assert.deepEqual(breaches(lessonOf([state([{ state: { chosen: ["A"], seen: true }, text: "A?", trap: true }, { state: { seen: true, chosen: ["B"] }, text: "B.", trap: true }])])), {
    "lesson.trap-wrong": "#/segments/1/interactive/walkthrough/steps/0/state/wrong/1: the state the step expects is marked a trap, and a trap marks a mistake",
  }, "the state expected, its keys in another order, as a trap");
  assert.deepEqual(breaches(lessonOf([step({ state: { state: { count: 0 }, wrong: [{ state: { count: -0 }, text: "Zero.", trap: true }], otherwise: "Count." } })])), {
    "lesson.trap-wrong": "#/segments/1/interactive/walkthrough/steps/0/state/wrong/0: the state the step expects is marked a trap, and a trap marks a mistake",
  }, "-0 is 0 as JSON");
});

// task.scene-vectors, which spans a task and its scene vectors: a trial schema of scene vectors, a
// layout with them, and a binding widget in the trial task.
const SCENE_VECTORS_SCHEMA = JSON.stringify({
  $schema: "https://json-schema.org/draft/2020-12/schema",
  $id: "https://altnovatrail.github.io/spec/format/0.1/scene-vectors.schema.json",
  title: "Scene vectors",
  description: "Trial scene vectors: a task's ID and its states.",
  type: "object",
  properties: {
    id: { type: "string", description: "The task's ID." },
    states: { type: "array", items: { type: "object", properties: { meets: { type: "boolean", description: "Whether it meets the goal." } }, unevaluatedProperties: false }, description: "The states." },
  },
  unevaluatedProperties: false,
});

test("a task answered by its widget's state has its scene vectors, and only such a task, in a case laid out as a module", () => {
  const layout = ["format/README.md", "| `media/<path>` | — | Pictures and sound. |", "| `tasks/<id>.yaml` | `task` | Tasks. |\n| `scene-vectors/<id>.yaml` | `scene-vectors` | Scene vectors. |\n| `media/<path>` | — | Pictures and sound. |"];
  const listed = (rule) => ["format/README.md", "| `sample.known-tag` |", `| \`${rule}\` | A rule of a task. |\n| \`sample.known-tag\` |`];
  const schema = ["format/schemas/scene-vectors.schema.json", null, SCENE_VECTORS_SCHEMA];
  const widget = ["format/schemas/task.schema.json", '"enum": [\n            "anywhere"\n          ]', '"enum": [\n            "anywhere",\n            "widget"\n          ]'];
  const task = (binding) => `items:\n  - answer_slots:\n      - binding: ${binding}\n        check: {kind: number, key: "7"}\n`;
  const folder = (at, binding, vectors) => [
    [`${at}/manifest.yaml`, null, MANIFEST],
    [`${at}/LICENSE`, null, LICENSE],
    [`${at}/tasks/seven.yaml`, null, task(binding)],
    ...(vectors ? [[`${at}/scene-vectors/seven.yaml`, null, "id: seven\nstates:\n  - {meets: true}\n  - {meets: false}\n"]] : []),
  ];
  const trial = [layout, schema, widget];
  const vectorAt = "format/vectors/rules/task.scene-vectors/in-a-module";
  assert.deepEqual(errorsOf([...trial, listed("task.scene-vectors"), ...folder(vectorAt, "widget", false)]), []);
  assert.deepEqual(errorsOf([...trial, listed("task.scene-vectors"), ...folder(vectorAt, "anywhere", true)]), [], "vectors of a task with no state");
  expectOnly([...trial, listed("task.scene-vectors"), ...folder(vectorAt, "widget", true)], /task\.scene-vectors\/in-a-module:0: breaks no task\.scene-vectors$/);
  assert.deepEqual(errorsOf([...trial, ...folder("format/examples/module/valid/on-a-widget", "widget", true)]), []);
  expectOnly([...trial, ...folder("format/examples/module/valid/on-a-widget", "widget", false)], /on-a-widget\/tasks\/seven\.yaml:0: breaks task\.scene-vectors, has an answer slot bound widget and no scene-vectors\/seven\.yaml$/);
  expectOnly([...trial, ...folder("format/examples/module/valid/on-a-widget", "anywhere", true)], /on-a-widget\/scene-vectors\/seven\.yaml:0: breaks task\.scene-vectors, no task seven of the module has an answer slot bound widget$/);
  expectEach(
    [...trial, listed("task.scene-vectors"), ["format/vectors/rules/task.scene-vectors/a-case.yaml", null, task("widget")]],
    [/task\.scene-vectors\/a-case\.yaml:0: a case of task\.scene-vectors is a folder laid out as a module, <case>\/: the rule spans a task and its scene vectors$/, /README\.md:\d+: task\.scene-vectors has no test vectors/],
  );
});
