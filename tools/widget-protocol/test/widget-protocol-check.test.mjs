// Each test breaks one thing in a trial copy of spec's own widget-protocol/ and expects
// widget-protocol-check to name it. The first test reads the copy untouched, and the last one runs
// the command.

import { mock, test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { checkWidgetProtocol, documentProblems, widgetProtocolCheck } from "../main.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const spec = path.join(here, "..", "..", "..");
const W = "widget-protocol";

// A copy of spec's widget-protocol/ with each [file, from, to] edit applied: from null writes the
// file anew with to, to null deletes it.
function trialCopy(edits) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "widget-protocol-check-"));
  fs.cpSync(path.join(spec, W), path.join(root, W), { recursive: true });
  for (const [file, from, to] of edits) {
    const target = path.join(root, file);
    if (to === null) fs.rmSync(target, { recursive: true });
    else if (from === null) {
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.writeFileSync(target, to);
    } else {
      const text = fs.readFileSync(target, "utf8");
      assert.ok(text.includes(from), `${file} has no "${from}"`);
      fs.writeFileSync(target, text.replace(from, () => to));
    }
  }
  return root;
}

function errorsOf(edits = []) {
  const root = trialCopy(edits);
  try {
    return checkWidgetProtocol(root).errors.map((e) => `${e.file}:${e.line}: ${e.message}`);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
}

function expectOnly(edits, pattern) {
  const errors = errorsOf(edits);
  assert.equal(errors.length, 1, `expected one error, got:\n${errors.join("\n")}`);
  assert.match(errors[0], pattern);
}

function expectSome(edits, pattern) {
  const errors = errorsOf(edits);
  assert.ok(errors.some((error) => pattern.test(error)), `expected ${pattern}, got:\n${errors.join("\n")}`);
}

const json = (value) => `${JSON.stringify(value, null, 2)}\n`;
const caseFile = (side, name) => `${W}/conformance/${side}/${name}.json`;
const read = (file) => JSON.parse(fs.readFileSync(path.join(spec, file), "utf8"));

test("spec's own widget-protocol/ passes, every part of it counted", () => {
  const { errors, stats } = checkWidgetProtocol(spec);
  assert.deepEqual(errors, []);
  assert.equal(stats.schemas, 8);
  assert.ok(stats.examples > 100 && stats.cases > 15 && stats.documents === 7, JSON.stringify(stats));
});

test("a root with no widget-protocol/ says so", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "widget-protocol-check-"));
  try {
    assert.deepEqual(checkWidgetProtocol(root).errors, [{ file: W, line: 0, message: "the widget protocol's folder is not there" }]);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("VERSION is MAJOR.MINOR from 1.0, which every $id names", () => {
  expectSome([[`${W}/VERSION`, "1.2\n", "0.3\n"]], /VERSION:1: the protocol's version is MAJOR\.MINOR and a newline, its major version 1 or more/);
  expectSome([[`${W}/VERSION`, "1.2\n", "1.3\n"]], /\$id is https:\/\/altnovatrail\.github\.io\/spec\/widget-protocol\/1\.3\/bundle\.schema\.json/);
  expectSome([[`${W}/VERSION`, null, null]], /VERSION:0: no VERSION/);
});

test("a file the layout does not know, and a schema the text names but the folder has not, are named", () => {
  expectOnly([[`${W}/notes.txt`, null, "notes\n"]], /notes\.txt:0: no file of the layout of widget-protocol\//);
  expectSome([[`${W}/schemas/bundle.schema.json`, null, null]], /schemas:0: no bundle\.schema\.json, which the text names/);
  expectSome([[`${W}/schemas/bundle.schema.json`, null, null]], /examples\/bundle\/valid\/cells\.yaml:0: an example of bundle, which has no schema of values/);
});

test("a schema off the conventions is named", () => {
  expectSome([[`${W}/schemas/bundle.schema.json`, '"title": "A bundle\'s file",', ""]], /bundle\.schema\.json:\d+: the root has title/);
  expectSome([[`${W}/schemas/bundle.schema.json`, '"title": "A bundle\'s file",', '"title": "A bundle\'s file", "x-open": true,']], /x-open: widget-protocol\/ has no open view/);
  // The handles name their fields as a tool of the Model Context Protocol does, and no other schema.
  expectSome([[`${W}/schemas/bundle.schema.json`, '"kind_version": {', '"kindVersion": {']], /bundle\.schema\.json:\d+: kindVersion: a name in snake_case/);
  expectSome([[`${W}/schemas/handles.schema.json`, '"inputSchema": {', '"input_schema": {']], /handles\.schema\.json:\d+: input_schema: a name in camelCase/);
  expectSome([[`${W}/schemas/handles.schema.json`, null, null]], /schemas:0: no handles\.schema\.json, which the text names/);
});

test("an example of a message is named by its definition, passes it, and every definition has both kinds", () => {
  const ready = `${W}/examples/to-host/valid/ready-response-1.yaml`;
  const text = fs.readFileSync(path.join(spec, ready), "utf8");
  expectSome([[`${W}/examples/to-host/valid/readiness-1.yaml`, null, text]], /readiness-1\.yaml:0: an example of a message is named <definition>-<number>/);
  // A done passes the root, but not ready_response, which its name names.
  const done = fs.readFileSync(path.join(spec, `${W}/examples/to-host/valid/done-response-1.yaml`), "utf8");
  expectSome([[`${W}/examples/to-host/valid/ready-response-9.yaml`, null, done]], /ready-response-9\.yaml:0: does not pass ready_response, which its name names/);
  expectSome([[`${W}/examples/to-host/invalid/size-notification-1.yaml`, null, null], [`${W}/examples/to-host/invalid/size-notification-2.yaml`, null, null]], /examples\/to-host\/invalid:0: no invalid example of size_notification/);
  expectSome([[`${W}/examples/bundle/invalid`, null, null]], /examples\/bundle\/invalid:0: no invalid example$/);
  expectOnly([[`${W}/examples/common/valid/a.yaml`, null, "x: 1\n"]], /common\/valid\/a\.yaml:0: an example of common, which has no schema of values/);
  expectSome([[ready, '"version": 0', '"version": -1']], /ready-response-1\.yaml:0: does not pass its schema: minimum at #\/result\/version/);
  // A call refused for its params is no refusal of init, whatever its file is named.
  const call = fs.readFileSync(path.join(spec, `${W}/examples/to-widget/invalid/call-request-1.yaml`), "utf8");
  expectOnly([[`${W}/examples/to-widget/invalid/init-request-9.yaml`, null, call]], /init-request-9\.yaml:0: a refused example of init_request, which its name names, is a message of the method init/);
});

test("a case's side, its document, its steps and its answers are held to what the schema cannot say", () => {
  const silent = read(caseFile("host", "silent"));
  expectSome([[caseFile("widget", "silent"), null, json(silent)]], /widget\/silent\.json:0: a case of the host's side, in the folder of the widget's/);
  expectSome([[caseFile("host", "silent"), null, json({ ...silent, document: "missing" })]], /silent\.json:0: document: missing, which widget-protocol\/conformance\/documents has not/);
  const ready = read(caseFile("widget", "ready"));
  const notInit = structuredClone(ready);
  notInit.steps[1].message.method = "call";
  expectOnly([[caseFile("widget", "ready"), null, json(notInit)]], /ready\.json:0: steps\/1: a step marked scene is an init whose params have no scene/);
  const ports = structuredClone(ready);
  ports.steps[1].ports = 1;
  expectOnly([[caseFile("widget", "ready"), null, json(ports)]], /ready\.json:0: steps\/1: ports go with a message posted to the window/);
  expectOnly([[caseFile("widget", "ready"), null, json({ ...ready, answers: [{ id: 9, outcome: "ready" }] })]], /ready\.json:0: answers\/0: 9 is the ID of no request/);
  const second = read(caseFile("widget", "second-init"));
  expectOnly([[caseFile("widget", "second-init"), null, json({ ...second, answers: [...second.answers].reverse() })]], /second-init\.json:0: answers\/1: 1 is the ID of no request/);
  expectSome([[caseFile("widget", "ready"), null, json({ ...ready, must: [] })]], /ready\.json:0: does not pass the schema of a case: minItems at #\/must/);
  expectOnly([[caseFile("widget", "ready"), null, "{\n  \"side\": \"widget\",\n  \"side\": \"widget\"\n}\n"]], /ready\.json:\d+: yaml\.unique-keys/);
  expectSome([[`${W}/conformance/host`, null, null]], /conformance\/host:0: no case of the host's side/);
});

test("a document runs one script, loads nothing and is opened by a case or reached from another", () => {
  assert.deepEqual(documentProblems('<script>location.href = "landing.html";</script>'), []);
  assert.equal(documentProblems("<script></script><script></script>").length, 1);
  for (const text of ['<script src="a.js"></script>', '<img src="a.png">', '<body onload="go()">', "<style>p {}</style>", '<script>import("./a.js")</script>', "<script>fetch('/a')</script>", '<a href="x">', '<source srcset="x.png">', '<meta http-equiv="refresh" content="0;url=x">', '<script>new Worker("w.js")</script>', "<script>document.body.innerHTML = '<img src=x>'</script>"]) {
    assert.equal(documentProblems(text).length > 0, true, text);
  }
  assert.deepEqual(errorsOf([[`${W}/conformance/documents/inside.html`, '"landing.html', "'landing.html"]]), []);
  expectOnly([[`${W}/conformance/documents/stray.html`, null, "<script></script>\n"]], /stray\.html:0: a document no case of the host's side opens and no other document reaches/);
  expectSome([[`${W}/conformance/documents/silent.html`, "<script>", '<script src="x.js"></script><script>']], /silent\.html:0: <script src="x\.js">: a tag outside the closed list/);
});

test("the command prints ok on spec's widget-protocol/, and the errors and their count on a broken copy", () => {
  const log = mock.method(console, "log", () => {});
  try {
    widgetProtocolCheck(spec);
    assert.match(log.mock.calls[0].arguments[0], /^widget-protocol-check: ok — 8 schemas, \d+ examples, \d+ cases of the conformance tests, 7 documents$/);
  } finally {
    log.mock.restore();
    process.exitCode = 0;
  }
  const script = path.join(spec, "tools", W, "main.mjs");
  assert.equal(spawnSync(process.execPath, [script, "extra"], { encoding: "utf8" }).status, 2);
  const ok = spawnSync(process.execPath, [script], { encoding: "utf8" });
  assert.equal(ok.status, 0, ok.stderr);
});
