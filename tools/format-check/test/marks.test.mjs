// The reading of marks, rule by rule, on strokes drawn exactly; spec's vectors hold the same rules
// on strokes drawn by a hand.

import { test } from "node:test";
import assert from "node:assert/strict";
import { readMarks } from "../marks.mjs";

const place = (id, x, y, width, height, extra = {}) => ({ id, box: { x, y, width, height }, ...extra });
// A loop round a centre, radii rx and ry, of n points, turning sweep turns from the top.
function ring(cx, cy, rx, ry, { n = 40, sweep = 1 } = {}) {
  const points = [];
  for (let i = 0; i <= n; i++) {
    const a = -Math.PI / 2 + 2 * Math.PI * sweep * (i / n);
    points.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]);
  }
  return points;
}
// A straight stroke of n + 1 points.
function line([x1, y1], [x2, y2], n = 12) {
  return Array.from({ length: n + 1 }, (_, i) => [x1 + ((x2 - x1) * i) / n, y1 + ((y2 - y1) * i) / n]);
}
const marksOf = (places, strokes) => readMarks(places, strokes).marks;

const card = place("A", 0, 0, 100, 100);
const other = place("B", 200, 0, 100, 100);

test("a loop round a place circles it, and is the last loop", () => {
  assert.deepEqual(readMarks([card, other], [ring(50, 50, 60, 60)]), { marks: [{ place: "A", mark: "loop" }], lastLoop: { place: "A" } });
});

test("a loop round two places circles them as a group, and the last loop is the one drawn last", () => {
  const { marks, lastLoop } = readMarks([card, other], [ring(50, 50, 60, 60), ring(150, 50, 165, 65)]);
  assert.deepEqual(marks, [{ place: "A", mark: "loop" }, { group: ["A", "B"], mark: "loop" }]);
  assert.deepEqual(lastLoop, { group: ["A", "B"] });
});

test("a loop closes when its end comes near one of its first third of points, and must enclose its box", () => {
  assert.deepEqual(marksOf([card], [ring(50, 50, 60, 60, { sweep: 1.2 })]), [{ place: "A", mark: "loop" }], "a fifth of a turn past its start");
  assert.deepEqual(marksOf([card], [ring(50, 50, 85, 85, { sweep: 0.67 })]), [], "open by a third of a turn, and off the place");
  const scribble = [...line([10, 10], [90, 50], 6), ...line([90, 50], [10, 90], 6).slice(1), ...line([10, 90], [90, 50], 6).slice(1), ...line([90, 50], [12, 12], 6).slice(1)];
  assert.deepEqual(marksOf([card], [scribble]), [{ place: "A", mark: "cross_out" }], "a scribble back over itself encloses nothing: it crosses out");
  assert.deepEqual(marksOf([place("dot", 0, 0, 6, 6)], [ring(3, 3, 4, 4)]), [{ place: "dot", mark: "cross_out" }], "a ring no larger than 10 is no loop");
});

test("a loop circles a place whose middle it holds and whose box it covers enough of, at most five times its area", () => {
  assert.deepEqual(marksOf([card], [ring(50, 50, 20, 20)]), [], "too little of it");
  assert.deepEqual(marksOf([card], [ring(160, 50, 60, 60)]), [], "not its middle");
  assert.deepEqual(marksOf([place("star", 0, 0, 30, 30)], [ring(15, 15, 40, 40)]), [], "more than five times its area");
  assert.deepEqual(marksOf([place("star", 0, 0, 30, 30)], [ring(15, 15, 22, 22)]), [{ place: "star", mark: "loop" }]);
});

test("an open stroke with half its points on a place crosses it out, the place of the larger share taking it", () => {
  assert.deepEqual(marksOf([card, other], [line([10, 10], [90, 90])]), [{ place: "A", mark: "cross_out" }]);
  const over = place("C", 60, 0, 100, 100);
  assert.deepEqual(marksOf([card, over], [line([70, 10], [150, 90])]), [{ place: "C", mark: "cross_out" }], "more of it on C");
  assert.deepEqual(marksOf([card, over], [line([62, 10], [98, 90])]), [{ place: "A", mark: "cross_out" }], "as much on each: the first");
  assert.deepEqual(marksOf([card, other], [line([-60, 50], [40, 50])]), [], "less than half on A");
  assert.deepEqual(marksOf([card, other], [line([103, 10], [105, 90])]), [{ place: "A", mark: "cross_out" }], "within 6 of A");
});

test("of nested places, a stroke goes to the inner and a loop to the outer", () => {
  const group = place("cards", -20, -20, 340, 140);
  assert.deepEqual(marksOf([group, card, other], [line([10, 10], [90, 90])]), [{ place: "A", mark: "cross_out" }], "as much on each: the inner");
  assert.deepEqual(marksOf([group, card, other], [line([-15, -15], [115, 115])]), [{ place: "A", mark: "cross_out" }], "more on the group: the inner still");
  assert.deepEqual(marksOf([group, card, other], [line([-10, 50], [310, 50])]), [{ place: "cards", mark: "cross_out" }], "no card holding half of it: the group");
  const twin = place("twin", 0, 0, 100, 100);
  assert.deepEqual(marksOf([twin, card], [line([10, 10], [90, 90])]), [{ place: "twin", mark: "cross_out" }], "the same frame: the first");
  assert.deepEqual(readMarks([group, card, other], [ring(150, 50, 180, 85)]), { marks: [{ place: "cards", mark: "loop" }], lastLoop: { place: "cards" } }, "round the group and its cards: the group");
  assert.deepEqual(marksOf([group, card, other], [ring(50, 50, 60, 60)]), [{ place: "A", mark: "loop" }], "round a card: the card");
  const big = place("big", 0, 0, 200, 200, { outline: [[[0, 0], [200, 0], [0, 200]]] });
  const small = place("small", 130, 130, 70, 70, { outline: [[[200, 130], [200, 200], [130, 200]]] });
  assert.deepEqual(marksOf([big, small], [ring(100, 100, 150, 150)]), [{ group: ["big", "small"], mark: "loop" }], "pieces with outlines, one's box within the other's: no nesting");
});

test("any stroke on a word marks it — under, over, round or across it —, and a stroke on more than three words none", () => {
  const word = place("w", 0, 0, 40, 20, { as: "word" });
  const next = place("v", 46, 0, 40, 20, { as: "word" });
  const marked = (...ids) => ids.map((id) => ({ place: id, mark: "mark" }));
  assert.deepEqual(marksOf([word, next], [line([-2, 24], [42, 25])]), marked("w"), "under it");
  assert.deepEqual(marksOf([word, next], [line([-2, 24], [88, 25])]), marked("w", "v"), "under two words");
  assert.deepEqual(marksOf([word], [line([-2, 6], [42, 6])]), marked("w"), "through its upper half");
  assert.deepEqual(marksOf([word], [line([-2, -8], [42, -6])]), marked("w"), "over it");
  assert.deepEqual(marksOf([word], [line([20, -4], [22, 24])]), marked("w"), "down across it");
  assert.deepEqual(marksOf([word], [[...line([0, 22], [20, 46]), ...line([20, 46], [40, 22]).slice(1)]]), marked("w"), "a zigzag under it");
  assert.deepEqual(readMarks([word, next], [ring(20, 10, 30, 16)]), { marks: marked("w"), lastLoop: null }, "a ring round it is no loop");
  assert.deepEqual(marksOf([word], [line([-2, 50], [42, 51])]), [], "its middle more than 0.9 of its height under it");
  assert.deepEqual(marksOf([word], [line([-2, -20], [42, -19])]), [], "its middle more than 0.7 of its height over it");
  assert.deepEqual(marksOf([word], [line([39, 24], [60, 25])]), [], "under less than 0.35 of the narrower");
  assert.deepEqual(marksOf([word], [line([18, 10], [22, 12])]), [], "a speck");
  const four = ["a", "b", "c", "d"].map((id, i) => place(id, i * 46, 0, 40, 20, { as: "word" }));
  assert.deepEqual(marksOf(four, [line([-2, 24], [180, 25])]), [], "under four words");
  const card = place("A", 0, 100, 80, 80);
  assert.deepEqual(marksOf([word, card], [[...line([10, 10], [30, 110], 3), ...line([30, 120], [60, 170], 12)]]), [{ place: "A", mark: "cross_out" }], "from a word down onto a card: the card's");
});

test("in a cell one stroke is ✓, two that join end to end are ✓, and any other two or more are ✗", () => {
  const cell = place("c", 0, 0, 60, 30, { as: "cell" });
  const tick = [...line([18, 15], [26, 24], 4), ...line([26, 24], [42, 6], 6).slice(1)];
  assert.deepEqual(marksOf([cell], [tick]), [{ place: "c", mark: "tick" }]);
  assert.deepEqual(marksOf([cell], [line([18, 15], [26, 24], 4), line([27, 23], [42, 6], 6)]), [{ place: "c", mark: "tick" }], "✓ in two strokes");
  const cross = [line([20, 6], [40, 24]), line([40, 6], [20, 24])];
  assert.deepEqual(marksOf([cell], cross), [{ place: "c", mark: "cross" }]);
  assert.deepEqual(marksOf([cell], [tick, tick, tick]), [{ place: "c", mark: "cross" }], "three strokes");
  assert.deepEqual(marksOf([cell], [ring(30, 15, 8, 8)]), [{ place: "c", mark: "tick" }], "a ring in a cell is one stroke in it");
});

test("in a gap a stroke is a bar before it crosses a neighbour out, and a loop circles no gap", () => {
  const left = place("p1", 0, 0, 32, 32);
  const gap = place("g", 32, 0, 10, 32, { as: "gap" });
  const right = place("p2", 42, 0, 32, 32);
  assert.deepEqual(marksOf([left, gap, right], [line([37, -4], [37, 36])]), [{ place: "g", mark: "bar" }]);
  assert.deepEqual(marksOf([left, gap, right], [ring(37, 16, 40, 22)]), [{ group: ["p1", "p2"], mark: "loop" }]);
});

test("a part with an outline is read against its polygons: their centroid, their area and the points within them", () => {
  const low = place("low", 0, 80, 80, 60, { outline: [[[0, 80], [30, 80], [30, 140], [0, 140]]] });
  const tall = place("tall", 30, 0, 60, 140);
  assert.deepEqual(marksOf([low, tall], [ring(15, 110, 24, 38)]), [{ place: "low", mark: "loop" }]);
  assert.deepEqual(marksOf([low, tall], [line([4, 88], [26, 132])]), [{ place: "low", mark: "cross_out" }]);
  assert.deepEqual(marksOf([low, tall], [line([-5, 84], [-5, 136])]), [{ place: "low", mark: "cross_out" }], "within 6 of a side");
  assert.deepEqual(marksOf([{ ...low, outline: undefined }, tall], [ring(15, 110, 24, 38)]), [], "by its box, its middle falls on the tall one");
});

test("a vector says the marks its strokes make, in any order, and the last loop", async () => {
  const { checkMarkVector } = await import("../cases.mjs");
  const bytes = (lines) => new TextEncoder().encode([...lines, ""].join("\n"));
  const check = (lines) => checkMarkVector(bytes(lines), { validate: () => true }).map((problem) => problem.message);
  const stroke = (points) => `  - [${points.map(([x, y]) => `[${x.toFixed(1)}, ${y.toFixed(1)}]`).join(", ")}]`;
  const places = ["places:", '  - {id: A, box: {x: 0, "y": 0, width: 100, height: 100}}', '  - {id: B, box: {x: 200, "y": 0, width: 100, height: 100}}'];
  const strokes = ["strokes:", stroke(line([210, 10], [290, 90])), stroke(ring(50, 50, 60, 60))];
  assert.deepEqual(check([...places, ...strokes, "marks:", "  - {place: B, mark: cross_out}", "  - {place: A, mark: loop}", "last_loop: {place: A}"]), []);
  assert.deepEqual(check([...places, ...strokes, "marks:", "  - {place: A, mark: loop}", "last_loop: {place: A}"]), ["the strokes make cross_out on B, which marks does not hold"]);
  assert.deepEqual(check([...places, ...strokes, "marks:", "  - {place: B, mark: cross_out}", "  - {place: A, mark: loop}", "  - {place: B, mark: loop}", "last_loop: {place: A}"]), ["marks holds loop on B, which the strokes do not make"]);
  assert.deepEqual(check([...places, ...strokes, "marks:", "  - {place: B, mark: cross_out}", "  - {place: A, mark: loop}"]), ["the last loop circles A, not as last_loop says"]);
  assert.deepEqual(check([...places, ...strokes, "marks:", "  - {place: C, mark: loop}"]), ["a mark names C, which is no place of the vector"]);
  const twice = [...places, '  - {id: A, box: {x: 400, "y": 0, width: 10, height: 10}}', ...strokes, "marks: []"];
  assert.deepEqual(check(twice), ["place 3: A is named twice"]);
  const outline = ["places:", '  - {id: A, box: {x: 0, "y": 0, width: 100, height: 100}, outline: [[[0, 0], [50, 0], [120, 50]], [[0, 0], [10, 10], [20, 20]]]}', ...strokes, "marks: []"];
  assert.deepEqual(check(outline), ["place A: polygon 1 of its outline runs out of its box", "place A: polygon 2 of its outline has no area"]);
  const shapes = (polygons) => ["places:", `  - {id: A, box: {x: 0, "y": 0, width: 100, height: 100}, outline: ${JSON.stringify(polygons)}}`, "strokes:", stroke(line([300, 300], [310, 310])), "marks: []"];
  assert.deepEqual(check(shapes([[[0, 0], [60, 60], [60, 0], [0, 40]]])), ["place A: polygon 1 of its outline has sides that cross"], "a bow tie");
  assert.deepEqual(check(shapes([[[0, 0], [60, 0], [60, 60], [0, 60]], [[30, 30], [90, 30], [90, 90], [30, 90]]])), ["place A: polygons 1 and 2 of its outline overlap"]);
  assert.deepEqual(check(shapes([[[0, 0], [60, 0], [60, 60], [0, 60]], [[10, 10], [20, 10], [20, 20], [10, 20]]])), ["place A: polygons 1 and 2 of its outline overlap"], "one within the other");
  assert.deepEqual(check(shapes([[[0, 0], [50, 0], [50, 50], [0, 50]], [[50, 0], [100, 0], [100, 50], [50, 50]]])), [], "two faces that share a side");
  const onTheLine = ["places:", '  - {id: A, box: {x: 0, "y": 0, width: 100, height: 100}}', "strokes:", stroke(ring(50, 110, 60, 60.5)), "marks: []"];
  assert.deepEqual(check(onTheLine), ["the middle of A lies within 1 of a side of stroke 1, a loop: a case keeps every middle clear of each loop"]);
  const near = ["places:", '  - {id: w, as: word, box: {x: 0, "y": 0, width: 40, height: 20}}', "strokes:", stroke(line([-2, 38.1], [42, 38.1])), "marks: []"];
  const [message, ...rest] = check(near);
  assert.match(message, /^the marks change with beneath at 0\.909[0-9]*, 1 percent off 0\.9: a case stands clear of each threshold$/, "18.1 under the word, a tenth past 0.9 of its height");
  assert.deepEqual(rest, []);
});
