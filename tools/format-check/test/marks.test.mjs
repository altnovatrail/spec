// The reading of marks, rule by rule, on strokes drawn exactly; spec's vectors hold the same rules
// on strokes drawn by a hand.

import { test } from "node:test";
import assert from "node:assert/strict";
import { readMarks } from "../marks.mjs";

const word = (id, x, y, width = 40, height = 20) => ({ id, box: { x, y, width, height } });
// A loop round a centre, radii rx and ry, of n points.
function ring(cx, cy, rx, ry, n = 40) {
  const points = [];
  for (let i = 0; i <= n; i++) {
    const a = -Math.PI / 2 + 2 * Math.PI * (i / n);
    points.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]);
  }
  return points;
}
// A straight stroke of n + 1 points.
function line([x1, y1], [x2, y2], n = 12) {
  return Array.from({ length: n + 1 }, (_, i) => [x1 + ((x2 - x1) * i) / n, y1 + ((y2 - y1) * i) / n]);
}

test("any stroke on a word marks it — under, over, round or across it —, and a stroke on more than three words none", () => {
  const w = word("w", 0, 0);
  const v = word("v", 46, 0);
  assert.deepEqual(readMarks([w, v], [line([-2, 24], [42, 25])]), ["w"], "under it");
  assert.deepEqual(readMarks([w, v], [line([-2, 24], [88, 25])]), ["w", "v"], "under two words");
  assert.deepEqual(readMarks([w], [line([-2, 6], [42, 6])]), ["w"], "through its upper half");
  assert.deepEqual(readMarks([w], [line([-2, -8], [42, -6])]), ["w"], "over it");
  assert.deepEqual(readMarks([w], [line([20, -4], [22, 24])]), ["w"], "down across it");
  assert.deepEqual(readMarks([w], [[...line([0, 22], [20, 46]), ...line([20, 46], [40, 22]).slice(1)]]), ["w"], "a zigzag under it");
  assert.deepEqual(readMarks([w, v], [ring(20, 10, 30, 16)]), ["w"], "a ring round it");
  assert.deepEqual(readMarks([w], [line([-2, 50], [42, 51])]), [], "its middle more than 0.9 of its height under it");
  assert.deepEqual(readMarks([w], [line([-2, -20], [42, -19])]), [], "its middle more than 0.7 of its height over it");
  assert.deepEqual(readMarks([w], [line([39, 24], [60, 25])]), [], "under less than 0.35 of the narrower");
  assert.deepEqual(readMarks([w], [line([18, 10], [22, 12])]), [], "a speck");
  const four = ["a", "b", "c", "d"].map((id, i) => word(id, i * 46, 0));
  assert.deepEqual(readMarks(four, [line([-2, 24], [180, 25])]), [], "under four words");
  assert.deepEqual(readMarks([w], [[...line([10, 10], [30, 110], 3), ...line([30, 120], [60, 170], 12)]]), [], "from a word down onto a card: its middle far under the word");
});

test("a word is marked once, however many strokes lie on it, in the order first marked", () => {
  const w = word("w", 0, 0);
  const v = word("v", 46, 0);
  assert.deepEqual(readMarks([w, v], [line([44, 24], [88, 25]), line([-2, 24], [42, 25]), ring(66, 10, 30, 16)]), ["v", "w"]);
});

test("of a statement on two lines, a stroke between them marks the line nearest it alone", () => {
  const top = word("top", 0, 0);
  const low = word("low", 0, 20);
  assert.deepEqual(readMarks([top, low], [line([-2, 18], [42, 19])]), ["top"], "on the foot of the top word, over the low one");
  assert.deepEqual(readMarks([top, low], [line([-2, 30], [42, 31])]), ["low"], "nearer the low word's middle");
});

test("a vector says the words its strokes mark, in any order", async () => {
  const { checkMarkVector } = await import("../cases.mjs");
  const bytes = (lines) => new TextEncoder().encode([...lines, ""].join("\n"));
  const check = (lines) => checkMarkVector(bytes(lines), { validate: () => true }).map((problem) => problem.message);
  const stroke = (points) => `  - [${points.map(([x, y]) => `[${x.toFixed(1)}, ${y.toFixed(1)}]`).join(", ")}]`;
  const words = ["words:", '  - {id: w, box: {x: 0, "y": 0, width: 40, height: 20}}', '  - {id: v, box: {x: 100, "y": 0, width: 40, height: 20}}'];
  const strokes = ["strokes:", stroke(line([98, 24], [142, 25])), stroke(line([-2, 24], [42, 25]))];
  assert.deepEqual(check([...words, ...strokes, "marked: [w, v]"]), []);
  assert.deepEqual(check([...words, ...strokes, "marked: [w]"]), ["the strokes mark v, which marked does not hold"]);
  assert.deepEqual(check([...words, "strokes:", stroke(line([-2, 24], [42, 25])), "marked: [w, v]"]), ["marked holds v, which the strokes do not mark"]);
  assert.deepEqual(check([...words, ...strokes, "marked: [u]"]), ["marked names u, which is no word of the vector"]);
  const twice = [...words, '  - {id: w, box: {x: 400, "y": 0, width: 10, height: 10}}', ...strokes, "marked: []"];
  assert.deepEqual(check(twice), ["word 3: w is named twice"]);
  const near = ["words:", '  - {id: w, box: {x: 0, "y": 0, width: 40, height: 20}}', "strokes:", stroke(line([-2, 38.1], [42, 38.1])), "marked: []"];
  const [message, ...rest] = check(near);
  assert.match(message, /^the marks change with beneath at 0\.909[0-9]*, 1 percent off 0\.9: a case stands clear of each threshold$/, "18.1 under the word, a tenth past 0.9 of its height");
  assert.deepEqual(rest, []);
});
