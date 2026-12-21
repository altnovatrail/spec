// The schemas of the format and of the other versioned normative parts: read, checked against the
// format's schema conventions, and compiled by ajv.
//
// ajv's strict mode is no check of the conventions: it accepts nullable, definitions, dependencies
// and $dynamicRef, and none of those is the format's. So the conventions are checked on the
// schemas as written, with a walk that knows every place a 2020-12 keyword holds a subschema;
// json-schema-traverse, ajv's own, does not know prefixItems, unevaluatedProperties or
// dependentSchemas.

import fs from "node:fs";
import path from "node:path";
import Ajv2020 from "ajv/dist/2020.js";
import { LineCounter, parseDocument } from "yaml";
import { patternProblem } from "./patterns.mjs";

export const DIALECT = "https://json-schema.org/draft/2020-12/schema";
export const ID_PREFIX = "https://altnovatrail.github.io/spec/format/";

// A part: its folder, the prefix of each $id, whether its schemas may mark fields x-open (only the
// format has an open view), and in camelCase the schemas whose fields are named in camelCase rather
// than snake_case — deployment.schema.json, whose names are those that app reads, the keys of a
// Firebase project's configuration, and the widget protocol's handles.schema.json, whose names are a
// tool's of the Model Context Protocol. The names of $defs stay in snake_case everywhere.
export const FORMAT_PART = { folder: "format", prefix: ID_PREFIX, open: true };

// What a translation gives at a text place, by the value of its mark x-text: a text, or each text of
// an array as long; words of its own language, an array of its own; the strings of JSON by a widget
// kind's schema, the value whole; and, when it gives one, a picture of its own with its size.
export const TEXT_MARKS = ["text", "words", "strings", "picture"];

// The keywords a schema may use, by what their values hold. Left out of 2020-12: $anchor, $dynamicRef, $dynamicAnchor and $vocabulary, since a reference names only
// $defs; minContains and maxContains, whose failure ajv names "contains"; unevaluatedItems, whose
// meeting with contains ajv's own test runner skips in the JSON Schema Test Suite; and the content
// keywords, which the format has no use for. dependentSchemas is walked, so that what it holds is
// checked too, and refused with its reason.
const ONE_SUBSCHEMA = new Set(["not", "if", "then", "else", "items", "contains", "additionalProperties", "propertyNames", "unevaluatedProperties"]);
const SUBSCHEMA_LIST = new Set(["allOf", "anyOf", "oneOf", "prefixItems"]);
const SUBSCHEMA_MAP = new Set(["$defs", "properties", "patternProperties", "dependentSchemas"]);
const DATA = new Set([
  "$ref",
  "$comment",
  "type",
  "enum",
  "const",
  "multipleOf",
  "maximum",
  "exclusiveMaximum",
  "minimum",
  "exclusiveMinimum",
  "maxLength",
  "minLength",
  "pattern",
  "maxItems",
  "minItems",
  "uniqueItems",
  "maxProperties",
  "minProperties",
  "required",
  "dependentRequired",
  "title",
  "description",
  "default",
  "deprecated",
  "readOnly",
  "writeOnly",
  "examples",
  "format",
]);
const ROOT_ONLY = new Set(["$schema", "$id"]);
const KEYWORDS = new Set([...ONE_SUBSCHEMA, ...SUBSCHEMA_LIST, ...SUBSCHEMA_MAP, ...DATA, ...ROOT_ONLY, "x-open", "x-text"]);

// Where a field's subschema stands, which carries a description and may carry x-open.
const FIELDS = new Set(["properties", "patternProperties", "additionalProperties"]);
// Where an object's place is, besides the root: the subschema there describes a value of its own.
const PLACES = new Set([...FIELDS, "items", "prefixItems", "contains"]);
// What a condition holds is no field and no place.
const CONDITIONS = new Set(["if", "not"]);
// Where a mark x-open counts for nothing, besides a condition: what contains or propertyNames holds
// says nothing of which places are open.
const UNMARKED = new Set(["contains", "propertyNames"]);

// Reads <folder>/schemas/<name> of the part, the format's unless named: { name, term, file, part,
// json, lineOf, problems }. json is null when the file is not JSON; lineOf(path) is the line of the
// value at a path of keys and indexes.
export function readSchema(root, name, part = FORMAT_PART) {
  const file = `${part.folder}/schemas/${name}`;
  const text = fs.readFileSync(path.join(root, file), "utf8");
  const schema = { name, term: name.slice(0, -".schema.json".length), file, part, json: null, lineOf: () => 1, problems: [] };
  try {
    schema.json = JSON.parse(text);
  } catch (error) {
    schema.problems.push({ line: 1, message: `not JSON: ${error.message}` });
    return schema;
  }
  // JSON is YAML, and yaml keeps where each value is. JSON.parse keeps the last of two equal keys
  // without a word; yaml names the second.
  const lines = new LineCounter();
  const document = parseDocument(text, { uniqueKeys: true, lineCounter: lines, logLevel: "error" });
  schema.lineOf = (at) => {
    for (let length = at.length; length >= 0; length--) {
      const node = document.getIn(at.slice(0, length), true);
      if (node?.range) return lines.linePos(node.range[0]).line;
    }
    return 1;
  };
  for (const error of document.errors) {
    if (error.code === "DUPLICATE_KEY") schema.problems.push({ line: lines.linePos(error.pos[0]).line, message: "a key that its object has already" });
  }
  return schema;
}

// Checks every schema against the conventions, given all of them, for the references between them,
// and the version of their part, or null when it cannot be read. Adds what it finds to each
// schema's problems.
export function checkConventions(schemas, version) {
  const byName = new Map(schemas.filter((s) => s.json !== null).map((s) => [s.name, s]));
  const roots = unmarkedDefinitions(byName);
  for (const schema of byName.values()) {
    const report = (at, message) => schema.problems.push({ line: schema.lineOf(at), message });
    const json = schema.json;
    if (!isObject(json)) {
      report([], "a schema is an object");
      continue;
    }
    if (json.$schema !== DIALECT) report(["$schema"], `$schema is ${DIALECT}`);
    // With no version to compare with, the part's VERSION has an error of its own, and $id is
    // compared with what does not depend on it.
    const { folder, prefix } = schema.part;
    const id = `${prefix}${version ?? "<MAJOR.MINOR>"}/${schema.name}`;
    const idHolds = version === null ? typeof json.$id === "string" && json.$id.startsWith(prefix) && json.$id.endsWith(`/${schema.name}`) : json.$id === id;
    if (!idHolds) report(["$id"], `$id is ${id}: the prefix, the version in ${folder}/VERSION and the file's name`);
    for (const keyword of ["title", "description"]) if (!isText(json[keyword])) report([], `the root has ${keyword}`);
    for (const node of subschemas(json, roots)) checkSubschema(node, schema, byName, report);
  }
}

// The definitions that serve only where a mark x-open counts for nothing: { conditions, unmarked }.
// conditions are those reached by $ref from an if or a not, and from nothing else: what they hold is
// a condition too, so their fields need no description and their objects no closing. unmarked are
// those reached only from what a condition, contains or propertyNames holds. A definition becomes
// one only when every reference to it comes from such a place, and its own references then come
// from one too: so the sets only grow, and the loop ends.
function unmarkedDefinitions(byName) {
  let roots = NO_ROOTS;
  for (;;) {
    const from = { conditions: new Set(), unmarked: new Set() };
    const elsewhere = { conditions: new Set(), unmarked: new Set() };
    for (const schema of byName.values()) {
      for (const { schema: node, inCondition, unmarked } of subschemas(schema.json, roots)) {
        const target = isObject(node) ? resolveRef(node.$ref, schema, byName) : null;
        if (!target) continue;
        (inCondition ? from : elsewhere).conditions.add(target.schema);
        (unmarked ? from : elsewhere).unmarked.add(target.schema);
      }
    }
    const only = (kind) => new Set([...from[kind]].filter((definition) => !elsewhere[kind].has(definition)));
    const next = { conditions: only("conditions"), unmarked: only("unmarked") };
    if (next.conditions.size === roots.conditions.size && next.unmarked.size === roots.unmarked.size) return roots;
    roots = next;
  }
}

const NO_ROOTS = { conditions: new Set(), unmarked: new Set() };

// Every subschema of a schema, depth first: { schema, at, under, inCondition, unmarked }, where at
// is its path of keys and indexes, under the keyword it stands under, inCondition whether it is part
// of a condition — held by an if or a not, or by one of the definitions that roots.conditions names
// — and unmarked whether a mark in it counts for nothing: in a condition, held by contains or
// propertyNames, or by one of the definitions that roots.unmarked names.
function* subschemas(schema, roots = NO_ROOTS, at = [], under = null, inCondition = false, unmarked = false) {
  const condition = inCondition || roots.conditions.has(schema);
  const noMarks = unmarked || condition || roots.unmarked.has(schema);
  yield { schema, at, under, inCondition: condition, unmarked: noMarks };
  if (!isObject(schema)) return;
  for (const [keyword, value] of Object.entries(schema)) {
    const inner = condition || CONDITIONS.has(keyword);
    const innerUnmarked = noMarks || inner || UNMARKED.has(keyword);
    if (ONE_SUBSCHEMA.has(keyword)) yield* subschemas(value, roots, [...at, keyword], keyword, inner, innerUnmarked);
    else if (SUBSCHEMA_LIST.has(keyword) && Array.isArray(value)) {
      for (const [index, item] of value.entries()) yield* subschemas(item, roots, [...at, keyword, index], keyword, inner, innerUnmarked);
    } else if (SUBSCHEMA_MAP.has(keyword) && isObject(value)) {
      for (const [name, item] of Object.entries(value)) yield* subschemas(item, roots, [...at, keyword, name], keyword, inner, innerUnmarked);
    }
  }
}

function checkSubschema({ schema, at, under, inCondition, unmarked }, file, byName, report) {
  const isRoot = at.length === 0;
  const isField = FIELDS.has(under) && !inCondition;
  const isPlace = isRoot || (PLACES.has(under) && !inCondition);
  if (under === "properties" && file.part.camelCase?.includes(file.name)) {
    if (!isCamelCase(at.at(-1))) report(at, `${at.at(-1)}: a name in camelCase, as ${file.part.folder}/ names the fields of ${file.name}`);
  } else if ((under === "properties" || under === "$defs") && !isSnakeCase(at.at(-1))) report(at, `${at.at(-1)}: a name in snake_case`);
  // What additionalProperties holds when it is no schema, its parent names.
  const noMapSchema = under === "additionalProperties" && !isObject(schema);
  if (isField && !noMapSchema && !(isObject(schema) && isText(schema.description))) report(at, "a field's subschema has a description");
  if (schema === false && !noMapSchema && under !== "unevaluatedProperties") report(at, "false stands only as the value of unevaluatedProperties");
  if (!isObject(schema)) return;

  for (const keyword of Object.keys(schema)) {
    if (!KEYWORDS.has(keyword)) report([...at, keyword], keyword.startsWith("x-") ? `${keyword}: the format's annotations are x-open and x-text` : `${keyword}: no keyword of the format`);
    else if (ROOT_ONLY.has(keyword) && !isRoot) report([...at, keyword], `${keyword} stands only at the root`);
  }
  // Two forms that ajv 8.20.0 validates wrongly beside unevaluatedProperties: false, which closes
  // every object at its place: it counts the fields of the place as unevaluated, and refuses a
  // valid value; a test pins the bug, and the rule is lifted only once ajv mends it.
  if ("dependentSchemas" in schema) {
    report([...at, "dependentSchemas"], "dependentSchemas: ajv 8.20.0 counts the fields of the place as unevaluated when its key is absent; write allOf with if: {required: [<key>]} and then");
  }
  for (const keyword of ["oneOf", "anyOf"]) {
    if ("$ref" in schema && keyword in schema) {
      report([...at, keyword], `${keyword} beside $ref: ajv 8.20.0 counts the fields of the place as unevaluated when a branch other than the first passes; put the $ref or the ${keyword} in allOf`);
    }
  }
  if ("x-open" in schema && !file.part.open) report([...at, "x-open"], `x-open: ${file.part.folder}/ has no open view, so its schemas mark nothing open`);
  else if ("x-open" in schema) {
    if (schema["x-open"] !== true) report([...at, "x-open"], "x-open is true, or absent");
    if (!FIELDS.has(under)) report([...at, "x-open"], "x-open stands only in a field's subschema: under properties, patternProperties or additionalProperties");
    else if (unmarked) report([...at, "x-open"], "x-open counts for nothing under if, not, contains or propertyNames, so it stands nowhere there");
  }
  if ("x-text" in schema && !file.part.open) report([...at, "x-text"], `x-text: ${file.part.folder}/ has no translations, so its schemas mark no text`);
  else if ("x-text" in schema) {
    if (!TEXT_MARKS.includes(schema["x-text"])) report([...at, "x-text"], `x-text is one of ${TEXT_MARKS.join(", ")}, or absent`);
    if (!FIELDS.has(under)) report([...at, "x-text"], "x-text stands only in a field's subschema: under properties, patternProperties or additionalProperties");
    else if (unmarked) report([...at, "x-text"], "x-text counts for nothing under if, not, contains or propertyNames, so it stands nowhere there");
  }
  if ("$ref" in schema) {
    const problem = refProblem(schema.$ref, file, byName);
    if (problem) report([...at, "$ref"], problem);
  }
  if (typeof schema.pattern === "string") {
    const problem = patternProblem(schema.pattern);
    if (problem) report([...at, "pattern"], `pattern ${JSON.stringify(schema.pattern)}: ${problem}`);
  }
  if (isObject(schema.patternProperties)) {
    for (const key of Object.keys(schema.patternProperties)) {
      const problem = patternProblem(key);
      if (problem) report([...at, "patternProperties", key], `patternProperties ${JSON.stringify(key)}: ${problem}`);
    }
  }
  if ("additionalProperties" in schema) {
    if (!isObject(schema.additionalProperties)) report([...at, "additionalProperties"], "additionalProperties is a map's schema of its values: a closed object has unevaluatedProperties: false");
    else if (!("propertyNames" in schema)) report(at, "a map, with additionalProperties, has propertyNames");
  }
  if ("unevaluatedProperties" in schema) {
    if (schema.unevaluatedProperties !== false) report([...at, "unevaluatedProperties"], "unevaluatedProperties is false");
    if (!isPlace) report([...at, "unevaluatedProperties"], "unevaluatedProperties stands only at an object's place: a part that closed the object would refuse the fields of its other parts");
  }
  if (isPlace) checkPlace(schema, at, file, byName, report);
}

// The object at a place is closed there, by unevaluatedProperties: false, whatever parts describe
// it; a map is closed by its additionalProperties. A property that an if or a not names is declared
// by a part that always applies, too: ajv counts the properties of an if that failed as evaluated
// when there is an else, where 2020-12 does not, and module-kit's validator would refuse a value
// that spec's check let through.
function checkPlace(schema, at, file, byName, report) {
  let isObjectSchema = false;
  let isMap = false;
  const declared = new Set();
  // Each condition with the schema it is in, where its own references resolve.
  const conditions = new Map();
  forEachPart(schema, file, byName, ({ part, always, inFile }) => {
    if (isObject(part.properties) || isObject(part.patternProperties)) isObjectSchema = true;
    if (part.type === "object" || (Array.isArray(part.type) && part.type.includes("object"))) isObjectSchema = true;
    if (isObject(part.additionalProperties)) isMap = true;
    if (always && isObject(part.properties)) for (const name of Object.keys(part.properties)) declared.add(name);
    for (const keyword of CONDITIONS) if (isObject(part[keyword])) conditions.set(part[keyword], inFile);
  });
  if (isObjectSchema && !isMap && schema.unevaluatedProperties !== false) {
    report(at, "an object, open at its place: the place has unevaluatedProperties: false");
  }
  const named = new Set();
  for (const [condition, inFile] of conditions) {
    forEachPart(condition, inFile, byName, ({ part }) => {
      if (isObject(part.properties)) for (const name of Object.keys(part.properties)) named.add(name);
    });
  }
  for (const name of named) {
    if (!declared.has(name)) report(at, `${name}: named under if or not, and declared by no part that always applies at its place`);
  }
}

// Calls visit with { part, always, inFile } for a subschema and each part that applies in its place:
// its $ref, and the branches of allOf, anyOf, oneOf, then, else and dependentSchemas, followed into
// other schemas; inFile is the schema the part is in. always is true for the subschema itself and
// what its $ref and allOf reach. A part reached once by a branch that need not apply is visited
// again when a part that always applies reaches it too.
function forEachPart(schema, file, byName, visit) {
  const seen = new Map();
  const walk = (part, inFile, always) => {
    if (!isObject(part) || seen.get(part) === true || (seen.has(part) && !always)) return;
    seen.set(part, always);
    visit({ part, always, inFile });
    if (typeof part.$ref === "string") {
      const target = resolveRef(part.$ref, inFile, byName);
      if (target) walk(target.schema, target.file, always);
    }
    if (Array.isArray(part.allOf)) for (const branch of part.allOf) walk(branch, inFile, always);
    for (const keyword of ["anyOf", "oneOf"]) if (Array.isArray(part[keyword])) for (const branch of part[keyword]) walk(branch, inFile, false);
    for (const keyword of ["then", "else"]) walk(part[keyword], inFile, false);
    if (isObject(part.dependentSchemas)) for (const branch of Object.values(part.dependentSchemas)) walk(branch, inFile, false);
  };
  walk(schema, file, true);
}

// A reference takes one of three forms: #/$defs/<name>, <file>.schema.json, or
// <file>.schema.json#/$defs/<name>. Anything else — a path, an absolute URI — could tie the schema
// to one version of the format without anyone noticing, as ajv resolves "../0.1/…" too.
function refProblem(ref, file, byName) {
  if (typeof ref !== "string") return "$ref is a string";
  const forms = "#/$defs/<name>, <file>.schema.json or <file>.schema.json#/$defs/<name>";
  const target = parseRef(ref, file.name);
  if (!target) return `$ref ${JSON.stringify(ref)}: a reference is ${forms}`;
  const schema = byName.get(target.name);
  if (!schema) return `$ref ${JSON.stringify(ref)}: no schema ${target.name} in ${file.part.folder}/schemas/`;
  if (target.definition !== null && !isObject(schema.json?.$defs?.[target.definition])) return `$ref ${JSON.stringify(ref)}: ${target.name} defines no ${target.definition}`;
  return null;
}

// { name, definition } for a reference of one of the three forms, or null. definition is null for
// a whole schema.
function parseRef(ref, inName) {
  const hash = ref.indexOf("#");
  const name = hash === -1 ? ref : ref.slice(0, hash);
  const fragment = hash === -1 ? null : ref.slice(hash + 1);
  if (name !== "" && !isSchemaName(name)) return null;
  if (fragment === null) return name === "" ? null : { name, definition: null };
  const prefix = "/$defs/";
  if (!fragment.startsWith(prefix)) return null;
  const definition = fragment.slice(prefix.length);
  if (!isSnakeCase(definition)) return null;
  return { name: name === "" ? inName : name, definition };
}

function resolveRef(ref, file, byName) {
  const target = typeof ref === "string" ? parseRef(ref, file.name) : null;
  const schema = target && byName.get(target.name);
  if (!schema || !isObject(schema.json)) return null;
  const found = target.definition === null ? schema.json : schema.json.$defs?.[target.definition];
  return isObject(found) ? { schema: found, file: schema } : null;
}

function referencedNames(schema) {
  const names = new Set();
  for (const { schema: node } of subschemas(schema.json)) {
    if (!isObject(node) || typeof node.$ref !== "string") continue;
    const target = parseRef(node.$ref, schema.name);
    if (target && target.name !== schema.name) names.add(target.name);
  }
  return names;
}

// Compiles the schemas with no problems, after checking every schema against the 2020-12
// meta-schema. Returns { validators, schemaAt }: the validator of each term that compiled with no
// word from ajv, by term, and schemaAt(uri), the validator of the subschema a URI names — a schema's
// $id and a JSON Pointer — in a schema that compiled, or undefined. What goes wrong is added to the
// schema's problems; a schema that refers, directly or through others, to one with problems gets
// one line, not the MissingRefError of each reference.
export function compileSchemas(schemas) {
  const warnings = [];
  const note = (...words) => warnings.push(words.join(" "));
  // What ajv logs while it reads a schema is that schema's problem: nothing it logs goes unreported.
  const attempt = (schema, action) => {
    warnings.length = 0;
    let result;
    try {
      result = action();
    } catch (error) {
      schema.problems.push({ line: 1, message: `does not compile: ${error.message}` });
    }
    for (const warning of warnings) schema.problems.push({ line: 1, message: `ajv: ${warning}` });
    return result;
  };
  // Every option the check relies on is written out. format is an annotation only, as 2020-12
  // validation 7.2.1 has it; strictTypes and strictTuples default to "log", which prints warnings
  // for conventions the format does not have.
  const ajv = new Ajv2020({
    allErrors: true,
    validateFormats: false,
    strictTypes: false,
    strictTuples: false,
    logger: { log: note, warn: note, error: note },
  });
  ajv.addKeyword("x-open");
  ajv.addKeyword("x-text");

  const sound = new Map();
  for (const schema of schemas) {
    if (!isObject(schema.json) || schema.json.$schema !== DIALECT) continue;
    const valid = attempt(schema, () => ajv.validateSchema(schema.json));
    if (valid === false) {
      for (const error of ajv.errors) {
        schema.problems.push({ line: schema.lineOf(pathOf(error.instancePath)), message: `the 2020-12 meta-schema: ${error.instancePath || "the root"} ${error.message}` });
      }
    }
    if (schema.problems.length === 0) sound.set(schema.name, schema);
  }

  // A schema compiles only when every schema it reaches is sound: drop, until none is left to drop,
  // each one that refers to a schema not kept.
  const references = new Map([...sound.values()].map((schema) => [schema.name, [...referencedNames(schema)]]));
  const kept = new Set(sound.keys());
  for (let dropped = true; dropped; ) {
    dropped = false;
    for (const name of kept) {
      const broken = references.get(name).filter((other) => !kept.has(other));
      if (broken.length === 0) continue;
      sound.get(name).problems.push({ line: 1, message: `not compiled: it refers to ${broken.join(", ")}, which has errors or is not compiled` });
      kept.delete(name);
      dropped = true;
    }
  }

  // Each schema is added, then compiled after the schemas it refers to, so that what ajv logs while
  // compiling one is that one's and not a schema it reaches first.
  const added = [...kept].filter((name) => attempt(sound.get(name), () => ajv.addSchema(sound.get(name).json)) !== undefined);
  const order = [];
  const placed = new Set();
  const place = (name) => {
    if (placed.has(name)) return;
    placed.add(name);
    for (const other of references.get(name)) if (added.includes(other)) place(other);
    order.push(name);
  };
  for (const name of added) place(name);

  // A schema that ajv compiled but logged a word about has no validator of its own, yet a schema that
  // refers to it may: so schemaAt reads every schema ajv compiled.
  const validators = new Map();
  const compiled = new Set();
  for (const name of order) {
    const schema = sound.get(name);
    const before = schema.problems.length;
    const validate = attempt(schema, () => ajv.getSchema(schema.json.$id));
    if (validate) compiled.add(name);
    if (validate && schema.problems.length === before) validators.set(schema.term, validate);
  }
  const schemaAt = (uri) => {
    const base = uri.includes("#") ? uri.slice(0, uri.indexOf("#")) : uri;
    const name = base.split("/").at(-1);
    return compiled.has(name) ? ajv.getSchema(uri) : undefined;
  };
  return { validators, schemaAt };
}

// A JSON Pointer in URI fragment form for a path of keys and indexes (RFC 6901, 4 and 6): "#/a/0".
export function fragmentOf(at) {
  return `#${at.map((key) => `/${encodeURIComponent(String(key).replaceAll("~", "~0").replaceAll("/", "~1"))}`).join("")}`;
}

// A JSON Pointer as a path of keys, with ~1 and ~0 undone (RFC 6901, 4).
export function pathOf(pointer) {
  if (pointer === "") return [];
  return pointer
    .slice(1)
    .split("/")
    .map((key) => key.replaceAll("~1", "/").replaceAll("~0", "~"));
}

export function isSchemaName(name) {
  return name.endsWith(".schema.json") && isKebabCase(name.slice(0, -".schema.json".length));
}

// lower_case words joined by _, the first beginning with a letter: answer_slots.
export function isSnakeCase(name) {
  return isWords(name, "_");
}

// A lower-case letter, then letters and digits, each word after the first beginning with a capital:
// authDomain.
export function isCamelCase(name) {
  return typeof name === "string" && /^[a-z][A-Za-z0-9]*$/.test(name);
}

// lower-case words joined by -, the first beginning with a letter: skill-graph.
export function isKebabCase(name) {
  return isWords(name, "-");
}

function isWords(name, separator) {
  if (typeof name !== "string" || !(name[0] >= "a" && name[0] <= "z")) return false;
  return name.split(separator).every((word) => word.length > 0 && [...word].every((char) => (char >= "a" && char <= "z") || (char >= "0" && char <= "9")));
}

function isObject(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isText(value) {
  return typeof value === "string" && value.trim() !== "";
}
