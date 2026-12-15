// The schema of a repository's pins and the check by hand that ship runs: the same values taken
// and refused by both, and a pin's name of a file matched as gh matches a pattern.

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import Ajv from "ajv";
import { byCodeUnits } from "../../shared.mjs";
import { matches, PATTERNS, pinsError, SOURCES } from "../pins.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const SCHEMA = JSON.parse(fs.readFileSync(path.join(HERE, "..", "pins.schema.json"), "utf8"));

const PIN = { files: ["withdrawn-bundles.json", "*.html"], recipe: "pin-widgets", paths: ["widgets", "modules"] };
const VALUES = [
  [{}, true],
  [{ widgets: PIN }, true],
  [{ spec: { recipe: "pin-spec", paths: ["widget-protocol", "format", "shell/messages.ts"] } }, true],
  [{ spec: { ...PIN, files: [] } }, true],
  [{ "module-kit": { ...PIN, files: ["module-kit_?.?.?_linux_*.tar.gz"], paths: [".devcontainer/Dockerfile"] } }, true],
  [{ ".github": { ...PIN, paths: ["a/b.c/d@e+f"] } }, true],
  [{ nowhere: PIN }, false],
  [{ infra: PIN }, false],
  [{ widgets: [PIN] }, false],
  [{ widgets: { ...PIN, more: 1 } }, false],
  [{ widgets: { files: PIN.files, paths: PIN.paths } }, false],
  [{ widgets: { ...PIN, recipe: "-x" } }, false],
  [{ widgets: { ...PIN, recipe: "a b" } }, false],
  [{ widgets: { ...PIN, recipe: 1 } }, false],
  [{ widgets: { ...PIN, files: "*.html" } }, false],
  [{ widgets: { ...PIN, files: ["a/b"] } }, false],
  [{ widgets: { ...PIN, files: [".hidden"] } }, false],
  [{ widgets: { ...PIN, files: ["-x"] } }, false],
  [{ widgets: { ...PIN, files: ["a+b"] } }, false],
  [{ widgets: { ...PIN, files: ["a", "a"] } }, false],
  [{ widgets: { ...PIN, files: [1] } }, false],
  [{ widgets: { ...PIN, paths: [] } }, false],
  [{ widgets: { ...PIN, paths: ["a", "a"] } }, false],
  [{ widgets: { recipe: "x" } }, false],
  ...["/abs", "../x", "a/../b", "a/./b", ".", "..", ".git", ".git/config", "a//b", "a/", "-x", "a b"].map((p) => [{ widgets: { ...PIN, paths: [p] } }, false]),
  ...[".gitignore", ".github/codecov.yml", "a/.git"].map((p) => [{ widgets: { ...PIN, paths: [p] } }, true]),
  [[], false],
  [null, false],
  ["{}", false],
];

test("the schema is draft-07, and strict ajv compiles it", () => {
  assert.equal(SCHEMA.$schema, "http://json-schema.org/draft-07/schema#");
  new Ajv({ strict: true, allErrors: true }).compile(SCHEMA);
});

test("the check by hand and the schema agree on every value", () => {
  const validate = new Ajv({ strict: true }).compile(SCHEMA);
  for (const [value, valid] of VALUES) {
    assert.equal(validate(value), valid, JSON.stringify(value));
    assert.equal(pinsError(value) === null, valid, JSON.stringify(value));
  }
});

test("the schema names the repositories whose releases a pin follows and the patterns of the check", () => {
  assert.deepEqual(SCHEMA.propertyNames.enum, [...SOURCES].sort(byCodeUnits));
  const item = SCHEMA.additionalProperties.properties;
  assert.deepEqual([item.files.items.pattern, item.recipe.pattern, item.paths.items.pattern], [PATTERNS.file, PATTERNS.recipe, PATTERNS.path]);
});

test("a file a pin names matches a name of the release whole, `*` any run and `?` one character", () => {
  for (const [file, name, match] of [
    ["SHA256SUMS", "SHA256SUMS", true],
    ["*.html", "cards.html", true],
    ["*.html", "cards.html.sigstore.json", false],
    ["*.html", "cardsxhtml", false],
    ["legal-?.tar.gz", "legal-3.tar.gz", true],
    ["legal-?.tar.gz", "legal-12.tar.gz", false],
    ["a.b", "a.b", true],
    ["a.b", "axb", false],
    ["*", "anything", true],
  ]) assert.equal(matches(file, name), match, `${file} ${name}`);
});
