// A new version of the widget protocol starts a new line: the rule, the shapes of its schemas, and
// the script that release-version passes its lines through in spec, in a made-up repository.

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { WIDGET_PROTOCOL, checkWidgetProtocolLine, checked, schemasAt, shapesChange, shapesChangedBetween } from "../widget-protocol-line.mjs";
import { partLineOutput } from "../part-line.mjs";
import { env, root, scratchRepository, writeFile } from "./repository.mjs";

const script = path.join(root, "tools", "release", "widget-protocol-line.mjs");

const check = (version, previous, now, then, changed = null) => () => checkWidgetProtocolLine({ version, previous, protocolNow: now, protocolThen: then, changed });

test("a release is held to the protocol only after a release that carried it", () => {
  assert.equal(checked({ version: "v0.26.1", previous: "v0.26.0" }), true);
  assert.equal(checked({ version: "v0.26.0", previous: "v0.25.1" }), false);
});

test("another version of the protocol needs a raised line, and never goes back", () => {
  assert.doesNotThrow(check("v0.26.1", "v0.26.0", "1.0", "1.0"));
  assert.throws(check("v0.26.1", "v0.26.0", "1.1", "1.0"), /^Error: widget-protocol\/VERSION is 1\.1, and at v0\.26\.0 it was 1\.0: a new version of the widget protocol starts a new line, so raise RELEASE_LINE above 0\.26 in the same change$/);
  assert.doesNotThrow(check("v0.27.0", "v0.26.0", "1.1", "1.0"));
  assert.doesNotThrow(check("v0.27.0", "v0.26.0", "2.0", "1.9"));
  assert.throws(check("v0.27.0", "v0.26.0", "1.0", "1.1"), /below 1\.1 at v0\.26\.0: a version of the widget protocol never goes back/);
  assert.throws(check("v0.27.0", "v0.26.0", "1.9", "2.0"), /below 2\.0/);
  assert.throws(check("v0.26.1", "v0.26.0", "1.0", "1.0", "the shape of x changed"), /^Error: the shape of x changed after v0\.26\.0, and widget-protocol\/VERSION is still 1\.0: every change of the shape of the widget protocol's schemas is a new version, in a new line$/);
});

test("a description changes no shape; a keyword, a schema added or one taken away does", () => {
  const schema = (description, type = "string") => JSON.stringify({ description, type });
  const then = new Map([["a.schema.json", schema("one")]]);
  assert.equal(shapesChange(new Map([["a.schema.json", schema("another")]]), then), null);
  assert.equal(shapesChange(new Map([["a.schema.json", schema("one", "integer")]]), then), "the shape of widget-protocol/schemas/a.schema.json changed");
  assert.equal(shapesChange(new Map([...then, ["b.schema.json", schema("b")]]), then), "the shape of widget-protocol/schemas/b.schema.json changed");
  assert.equal(shapesChange(new Map(), then), "the shape of widget-protocol/schemas/a.schema.json changed");
  assert.throws(() => shapesChange(new Map([["a.schema.json", "{"]]), then), /^Error: widget-protocol\/schemas\/a\.schema\.json at the commit is not JSON/);
});

test("the rule reads the versions and the schemas of the commit and of the release before it, by git", () => {
  const { dir, git } = scratchRepository("widget-protocol-line-git-");
  try {
    writeFile(dir, git, "widget-protocol/VERSION", "1.0\n");
    writeFile(dir, git, "widget-protocol/schemas/a.schema.json", '{"description": "one", "type": "string"}\n');
    git("commit", "--quiet", "-m", "one");
    git("tag", "v0.26.0");
    assert.deepEqual([...schemasAt("v0.26.0", dir).keys()], ["a.schema.json"]);
    assert.deepEqual([...schemasAt("no-such-revision", dir).keys()], []);
    writeFile(dir, git, "widget-protocol/schemas/a.schema.json", '{"description": "another", "type": "string"}\n');
    git("commit", "--quiet", "-m", "the words");
    const words = git("rev-parse", "HEAD");
    const input = "version=v0.26.1\nprevious=v0.26.0\nreleased=\nbehind=\n";
    assert.equal(shapesChangedBetween(words, "v0.26.0", dir), null);
    assert.equal(partLineOutput(WIDGET_PROTOCOL, shapesChangedBetween, { input, commit: words, cwd: dir }), input);
    writeFile(dir, git, "widget-protocol/schemas/a.schema.json", '{"description": "another", "type": "integer"}\n');
    git("commit", "--quiet", "-m", "the shape");
    const shape = git("rev-parse", "HEAD");
    assert.throws(() => partLineOutput(WIDGET_PROTOCOL, shapesChangedBetween, { input, commit: shape, cwd: dir }), /the shape of widget-protocol\/schemas\/a\.schema\.json changed after v0\.26\.0/);
    const run = spawnSync(process.execPath, [script, shape], { cwd: dir, input, encoding: "utf8", env });
    assert.equal(run.status, 1);
    assert.match(run.stderr, /^release-version: the shape of widget-protocol\/schemas\/a\.schema\.json changed/);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
