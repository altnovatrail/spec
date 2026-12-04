// widget-protocol-check: spec's own widget-protocol/, the widget protocol, by the layout of its
// text, widget-protocol/README.md:
//
//   node tools/widget-protocol/main.mjs
//
// It checks VERSION, MAJOR.MINOR with a major version of 1 or more, since the major version 0 was
// widgets' draft; each schema against the conventions of the module format's schemas
// (format/README.md) under the prefix of the protocol, with no x-open, and against the 2020-12
// meta-schema; each example against its schema, an example of a message by the definition its file
// is named by, so that every message has an example its schema takes and one it refuses; each case
// of the conformance tests against its schema and against what the schema cannot say — its side is
// its folder's, the document a host's case opens is there, the answers a widget's case lists answer
// its requests in their order, and a step marked scene is an init with no scene —; and each
// document, which holds at most one script, loads nothing and is opened by a case or reached from
// another document. A file the layout does not know is an error. Prints each error as
// file:line: message, the line 0 when there is none, and exits 1 when there is one.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { checkConventions, compileSchemas, isKebabCase, isSchemaName, readSchema } from "../format-check/schemas.mjs";
import { checkExample } from "../format-check/cases.mjs";
import { readModuleFile } from "../format-check/yaml.mjs";
import { byCodeUnits, isMain } from "../shared.mjs";
import { describe, filesUnder, printCheck, readVersion as readVersionFile, uniqueErrors, yamlProblems } from "../parts.mjs";

export const FOLDER = "widget-protocol";
// handles.schema.json names its fields as the Model Context Protocol names a tool's members, inputSchema
// among them, in camelCase.
export const WIDGET_PROTOCOL_PART = { folder: FOLDER, prefix: "https://altnovatrail.github.io/spec/widget-protocol/", open: false, camelCase: ["handles.schema.json"] };
// The schemas the text names, and of them those whose root takes one message of its definitions.
const TERMS = ["envelope", "common", "to-widget", "to-host", "bundle", "handles", "withdrawn-bundles", "conformance-case"];
const MESSAGES = ["envelope", "to-widget", "to-host"];
// The schemas with no examples of their own: common has no root value, and the cases themselves are
// the values of conformance-case beside its examples.
const NO_EXAMPLES = ["common"];
const CASE = "conformance-case";
const SIDES = ["host", "widget"];
const VERSION = /^([1-9]\d*\.(?:0|[1-9]\d*))\n$/;
// The tags a document may have, outside its script: a closed list, so that no element or attribute
// loads, runs or styles anything its policy does not name.
const TAGS = /^(?:<!doctype html>|<html lang="[a-z]{2}(?:-[A-Z]{2})?">|<meta charset="utf-8">|<\/?(?:html|head|title|body|script)>)$/i;
// What in the script would load something or run another script: an import, a request, a worker, a
// socket, a written or made element. The script itself may navigate, by location.href.
const LOADS = [/\bimport\s*\(/, /\bimportScripts\b/, /\bfetch\s*\(/, /\bXMLHttpRequest\b/, /\bsendBeacon\b/, /\b(?:Shared)?Worker\s*\(/, /\bWebSocket\b/, /\bEventSource\b/, /\bcreateElement\b/, /\b(?:inner|outer)HTML\b/, /\binsertAdjacentHTML\b/, /\bdocument\.write/, /\beval\s*\(/, /\bFunction\s*\(/, /\bopen\s*\(/];

// The errors of root's widget-protocol/ and what it holds: { errors: [{ file, line, message }],
// stats }.
export function checkWidgetProtocol(root) {
  const errors = [];
  const report = (file, line, message) => errors.push({ file, line, message });
  const stats = { schemas: 0, examples: 0, cases: 0, documents: 0 };
  if (!fs.existsSync(path.join(root, FOLDER))) {
    report(FOLDER, 0, "the widget protocol's folder is not there");
    return { errors, stats };
  }
  const layout = readLayout(root, report);
  const version = readVersionFile(root, `${FOLDER}/VERSION`, VERSION, { missing: "no VERSION: the protocol's version, MAJOR.MINOR and a newline", malformed: "the protocol's version is MAJOR.MINOR and a newline, its major version 1 or more: the major version 0 was the draft" }, report);

  const schemas = layout.schemas.map((name) => readSchema(root, name, WIDGET_PROTOCOL_PART));
  checkConventions(schemas, version);
  for (const schema of schemas) for (const problem of schema.problems) report(schema.file, problem.line, problem.message);
  const { validators, schemaAt } = compileSchemas(schemas);
  stats.schemas = schemas.length;
  for (const term of TERMS) {
    if (!layout.schemas.includes(`${term}.schema.json`)) report(`${FOLDER}/schemas`, 0, `no ${term}.schema.json, which the text names`);
  }

  checkExamples(root, layout, schemas, { validators, schemaAt }, report);
  stats.examples = layout.examples.length;

  const named = new Set();
  for (const { file, side } of layout.cases) {
    for (const problem of caseProblems(fs.readFileSync(path.join(root, file)), side, validators.get(CASE), layout.documents, named)) report(file, problem.line, problem.message);
    stats.cases++;
  }
  for (const side of SIDES) if (!layout.cases.some((each) => each.side === side)) report(`${FOLDER}/conformance/${side}`, 0, `no case of the ${side}'s side`);

  for (const { file, name } of layout.documents.values()) {
    const text = fs.readFileSync(path.join(root, file), "utf8");
    for (const problem of documentProblems(text)) report(file, 0, problem);
    for (const other of layout.documents.keys()) if (other !== name && new RegExp(`["'\`/]${other}\\.html`).test(text)) named.add(other);
    stats.documents++;
  }
  for (const { file, name } of layout.documents.values()) {
    if (!named.has(name)) report(file, 0, "a document no case of the host's side opens and no other document reaches");
  }

  errors.sort((a, b) => byCodeUnits(a.file, b.file) || a.line - b.line || byCodeUnits(a.message, b.message));
  return { errors, stats };
}

// The files of widget-protocol/, by the layout of the text: { schemas: [name], examples: [{ file,
// term, kind, name }], cases: [{ file, side, name }], documents: Map(name → { file, name }) }.
// Reports a file it does not know.
function readLayout(root, report) {
  const layout = { schemas: [], examples: [], cases: [], documents: new Map() };
  const named = (name, extension) => name.endsWith(extension) && isKebabCase(name.slice(0, -extension.length));
  for (const file of filesUnder(root, FOLDER)) {
    const parts = file.split("/").slice(1);
    if (parts.length === 1 && ["README.md", "VERSION"].includes(parts[0])) continue;
    if (parts.length === 2 && parts[0] === "schemas" && isSchemaName(parts[1])) layout.schemas.push(parts[1]);
    else if (parts.length === 4 && parts[0] === "examples" && isKebabCase(parts[1]) && ["valid", "invalid"].includes(parts[2]) && named(parts[3], ".yaml")) {
      layout.examples.push({ file, term: parts[1], kind: parts[2], name: parts[3].slice(0, -".yaml".length) });
    } else if (parts.length === 3 && parts[0] === "conformance" && SIDES.includes(parts[1]) && named(parts[2], ".json")) {
      layout.cases.push({ file, side: parts[1], name: parts[2].slice(0, -".json".length) });
    } else if (parts.length === 3 && parts[0] === "conformance" && parts[1] === "documents" && named(parts[2], ".html")) {
      const name = parts[2].slice(0, -".html".length);
      layout.documents.set(name, { file, name });
    } else report(file, 0, `no file of the layout of ${FOLDER}/ that ${FOLDER}/README.md gives`);
  }
  layout.schemas.sort(byCodeUnits);
  return layout;
}

// Each example against its schema; an example of a message, by the definition its file's name
// begins with, which its root takes, and every such definition with an example its schema takes and
// one it refuses; every other schema but those of NO_EXAMPLES with both too.
function checkExamples(root, layout, schemas, { validators, schemaAt }, report) {
  const definitionsOf = new Map();
  for (const schema of schemas) {
    if (!MESSAGES.includes(schema.term) || !Array.isArray(schema.json?.oneOf)) continue;
    definitionsOf.set(schema.term, { id: schema.json.$id, names: schema.json.oneOf.map((branch) => String(branch.$ref)) });
  }
  const seen = new Set();
  for (const { file, term, kind, name } of layout.examples) {
    if (!layout.schemas.includes(`${term}.schema.json`) || NO_EXAMPLES.includes(term)) {
      report(file, 0, `an example of ${term}, which has no schema of values in ${FOLDER}/schemas`);
      continue;
    }
    const bytes = fs.readFileSync(path.join(root, file));
    for (const problem of checkExample(bytes, { kind, term, validate: validators.get(term), version: null })) report(file, problem.line, problem.message);
    const messages = definitionsOf.get(term);
    if (!messages) {
      seen.add(`${term} ${kind}`);
      continue;
    }
    const ref = messages.names.find((each) => new RegExp(`^${definitionOf(each).replaceAll("_", "-")}-[1-9][0-9]*$`).test(name));
    if (!ref) {
      report(file, 0, `an example of a message is named <definition>-<number>, its definition one that the root of ${term}.schema.json takes, in kebab-case`);
      continue;
    }
    seen.add(`${term} ${kind} ${ref}`);
    const validate = schemaAt(absolute(ref, messages.id));
    const read = readModuleFile(bytes);
    if (!validate || read.violations.length || read.notYaml.length) continue;
    if (kind === "valid" && !validate(read.value)) {
      report(file, 0, `does not pass ${definitionOf(ref)}, which its name names: ${uniqueErrors(validate.errors).map(describe).join("; ")}`);
    }
    // A refused example of a message of a method is a message of that method. The definitions are
    // open and the root closes them, so the root's refusal is the refusal shown.
    const method = definitionAt(schemas, messages.id, ref)?.properties?.method?.const;
    if (kind === "invalid" && method !== undefined && (!isObject(read.value) || read.value.method !== method)) {
      report(file, 0, `a refused example of ${definitionOf(ref)}, which its name names, is a message of the method ${method}`);
    }
  }
  for (const term of TERMS) {
    if (NO_EXAMPLES.includes(term) || !layout.schemas.includes(`${term}.schema.json`)) continue;
    const wanted = definitionsOf.has(term) ? definitionsOf.get(term).names.map((ref) => [` ${ref}`, ` of ${definitionOf(ref)}`]) : [["", ""]];
    for (const kind of ["valid", "invalid"]) {
      for (const [key, what] of wanted) if (!seen.has(`${term} ${kind}${key}`)) report(`${FOLDER}/examples/${term}/${kind}`, 0, `no ${kind} example${what}`);
    }
  }
}

// The definition a reference of a root's oneOf names, among schemas, or undefined.
function definitionAt(schemas, id, ref) {
  const uri = absolute(ref, id);
  const [file, pointer] = uri.split("#");
  const schema = schemas.find((each) => each.json?.$id === file);
  return pointer?.split("/").slice(1).reduce((node, key) => node?.[key], schema?.json);
}

// The name of the definition a reference names: rpc_error of envelope.schema.json#/$defs/rpc_error.
function definitionOf(ref) {
  return ref.slice(ref.lastIndexOf("/") + 1);
}

// A reference of a root's oneOf as the URI of its definition, against the root's $id.
function absolute(ref, id) {
  return ref.startsWith("#") ? `${id}${ref}` : `${id.slice(0, id.lastIndexOf("/") + 1)}${ref}`;
}

// The problems of a case of the conformance tests, of the folder of side: [{ line, message }]. Adds
// to named the documents a host's case opens.
export function caseProblems(bytes, side, validate, documents, named) {
  const read = readModuleFile(bytes);
  const problems = yamlProblems(read);
  if (problems.length || !validate) return problems;
  if (!validate(read.value)) return uniqueErrors(validate.errors).map((error) => ({ line: 0, message: `does not pass the schema of a case: ${describe(error)}` }));
  const value = read.value;
  if (value.side !== side) problems.push({ line: 0, message: `a case of the ${value.side}'s side, in the folder of the ${side}'s` });
  if (value.side === "host") {
    if (documents.has(value.document)) named.add(value.document);
    else problems.push({ line: 0, message: `document: ${value.document}, which ${FOLDER}/conformance/documents has not` });
    return problems;
  }
  const requests = [];
  value.steps.forEach((step, index) => {
    const message = step.message;
    const isRequest = isObject(message) && "id" in message && "method" in message && !("result" in message) && !("error" in message);
    if (isRequest && step.from === "parent" && step.over === "port") requests.push(message.id);
    if (step.scene === true && !(isObject(message) && message.method === "init" && isObject(message.params) && !("scene" in message.params) && !("segment" in message.params))) {
      problems.push({ line: 0, message: `steps/${index}: a step marked scene is an init whose params have no scene and no segment, for the runner to put the kind's scene in` });
    }
    if ("ports" in step && step.over !== "window") problems.push({ line: 0, message: `steps/${index}: ports go with a message posted to the window` });
  });
  let at = 0;
  value.answers.forEach((answer, index) => {
    if (answer.id === null) return;
    const found = requests.findIndex((id, place) => place >= at && id === answer.id);
    if (found < 0) problems.push({ line: 0, message: `answers/${index}: ${JSON.stringify(answer.id)} is the ID of no request of the parent's over the port after the one answered before it` });
    else at = found + 1;
  });
  return problems;
}

// The problems of a document of the host's cases: it runs at most one script, which its policy
// names, and loads nothing.
export function documentProblems(text) {
  const problems = [];
  const scripts = text.match(/<script\b/gi) ?? [];
  if (scripts.length > 1) problems.push(`${scripts.length} script elements: a document runs one script, which its policy names`);
  const script = /<script>([\s\S]*?)<\/script>/i.exec(text)?.[1] ?? "";
  const outside = text.replace(/<script>[\s\S]*?<\/script>/i, "<script></script>");
  for (const tag of outside.match(/<[^>]*>?/g) ?? []) if (!TAGS.test(tag)) problems.push(`${tag}: a tag outside the closed list of a document's, which loads, runs and styles nothing`);
  for (const pattern of LOADS) if (pattern.test(script)) problems.push(`${pattern.source}: a document loads nothing and runs no script but its one`);
  return problems;
}

function isObject(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

// Checks root's widget-protocol/ and prints what it finds, setting the exit code to 1 on an error.
export function widgetProtocolCheck(root) {
  printCheck("widget-protocol-check", checkWidgetProtocol(root), (stats) => `${stats.schemas} schemas, ${stats.examples} examples, ${stats.cases} cases of the conformance tests, ${stats.documents} documents`);
}

if (isMain(import.meta.url)) {
  if (process.argv.length > 2) {
    console.error("usage: node tools/widget-protocol/main.mjs");
    process.exit(2);
  }
  widgetProtocolCheck(path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../.."));
}
