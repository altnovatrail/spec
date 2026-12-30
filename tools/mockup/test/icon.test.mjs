// The proposals of the app's icon, draft/mockup/icon/: what Xcode takes with no change, drawn from shapes of our own.

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { SOURCES } from "./draw.mjs";

const DIR = path.join(SOURCES, "icon");
const files = fs.readdirSync(DIR);
const names = files.filter((f) => f.endsWith(".svg")).map((f) => f.slice(0, -4));
const proposals = names.filter((n) => !n.endsWith("-dark"));

test("the icon chosen is one of the proposals, each in light and dark, its source and its picture", () => {
  assert.ok(proposals.includes(JSON.parse(fs.readFileSync(path.join(DIR, "icon.json"), "utf8")).chosen));
  assert.deepEqual(files.sort(), ["icon.json", ...proposals.flatMap((n) => [`${n}.svg`, `${n}.png`, `${n}-dark.svg`, `${n}-dark.png`])].sort());
});

test("each picture is a square of 1024 with no transparency", () => {
  for (const n of names) {
    const png = fs.readFileSync(path.join(DIR, `${n}.png`));
    assert.equal(png.toString("latin1", 1, 4), "PNG", n);
    assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1024, 1024], n);
    assert.equal(png[25], 2, `${n}: truecolour, no alpha`);
    assert.ok(!png.includes("tRNS"), `${n}: no transparent colour`);
  }
});

test("each source fills the square to its corners, and holds no text, picture or link", () => {
  for (const n of names) {
    const svg = fs.readFileSync(path.join(DIR, `${n}.svg`), "utf8");
    assert.match(svg, /^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" width="1024" height="1024" viewBox="0 0 1024 1024">/, n);
    assert.match(svg, /<rect width="1024" height="1024" fill="url\(#ground\)"\/>/, n);
    assert.doesNotMatch(svg, /<(text|image|use|foreignObject|style|script)|href|font|opacity|url\((?!#)/, n);
  }
});
