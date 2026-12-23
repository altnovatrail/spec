// The check marks of a lesson's step and where a tap lands: the cases the vectors of checks and of
// taps hold, and the corners between them.

import { test } from "node:test";
import assert from "node:assert/strict";
import { judgeMarks } from "../checks.mjs";
import { TARGET, landTap, targetAt } from "../taps.mjs";

const at = (place, mark) => ({ place, mark });

test("a step with no mark of its own is empty, whatever marks of earlier steps stand", () => {
  const check = { tap: "bar", tap_on: ["g"], places: [at("p", "loop"), at("g", "bar")], otherwise: "Look." };
  assert.deepEqual(judgeMarks(check, [at("p", "loop")], []), { verdict: "empty" });
  assert.deepEqual(judgeMarks(check, [at("p", "loop")], [at("g", "bar")]), { verdict: "right", laid: [] });
});

test("a wrong place lacks its mark or holds another, or holds a mark not named unless others are ignored", () => {
  const check = {
    tap: "cross_out",
    tap_on: ["A", "B", "C"],
    places: [at("A", "cross_out")],
    wrong: [at("B", "cross_out"), { place: "A", mark: "none", text: "A is missing.", trap: true }].map((entry) => ({ text: "B is no such card.", ...entry })),
    otherwise: "Look again.",
  };
  assert.deepEqual(judgeMarks(check, [], [at("B", "cross_out")]), { verdict: "not_yet", text: "B is no such card.", trap: false, rings: ["B"] });
  assert.deepEqual(judgeMarks(check, [], [at("A", "cross_out"), at("C", "cross_out")]), { verdict: "not_yet", text: "Look again.", trap: false, rings: ["C"] });
  assert.deepEqual(judgeMarks({ ...check, others: "ignored", wrong: [] }, [], [at("A", "cross_out"), at("C", "cross_out")]), { verdict: "right", laid: [] });
  assert.deepEqual(judgeMarks({ ...check, wrong: [check.wrong[1]] }, [], [at("C", "cross_out")]), { verdict: "not_yet", text: "A is missing.", trap: true, rings: ["C"] });
  assert.deepEqual(judgeMarks({ ...check, wrong: [{ place: "C", text: "Not C." }] }, [], [at("A", "cross_out"), at("C", "cross_out")]).text, "Not C.", "an entry with no mark matches any wrong mark");
});

test("a right step lays its marks on parts that hold none", () => {
  const check = { tap: "cross_out", tap_on: ["A", "B", "C"], places: [at("A", "cross_out")], others: "ignored", lays: [at("B", "loop"), at("C", "loop")], otherwise: "Look." };
  assert.deepEqual(judgeMarks(check, [], [at("A", "cross_out"), at("C", "cross_out")]), { verdict: "right", laid: [at("B", "loop")] });
});

test("a single choice is right on any part on which places expects loop, and wrong on another, whatever others says", () => {
  const check = { tap: "loop", pick: "one", tap_on: ["a", "b", "c"], places: [at("a", "loop"), at("b", "loop"), at("p", "bar")], wrong: [{ place: "c", mark: "loop", text: "Not c.", trap: true }], otherwise: "Look." };
  assert.deepEqual(judgeMarks(check, [at("p", "bar")], [at("b", "loop")]), { verdict: "right", laid: [] });
  assert.deepEqual(judgeMarks(check, [at("p", "bar")], [at("c", "loop")]), { verdict: "not_yet", text: "Not c.", trap: true, rings: ["c"] });
  assert.deepEqual(judgeMarks({ ...check, others: "ignored", wrong: [] }, [at("p", "bar")], [at("c", "loop")]), { verdict: "not_yet", text: "Look.", trap: false, rings: ["c"] });
  assert.deepEqual(judgeMarks(check, [], [at("a", "loop")]), { verdict: "not_yet", text: "Look.", trap: false, rings: [] }, "a mark that should stay is missing");
  const worded = { ...check, places: [at("w", "mark"), at("a", "loop")] };
  assert.deepEqual(judgeMarks(worded, [], [at("w", "mark")]), { verdict: "not_yet", text: "Look.", trap: false, rings: [] }, "no ring on any option");
});

const box = (x, y, width, height) => ({ x, y, width, height });

test("a tap lands on the part whose target holds it, the nearest middle where several do, the first in tap_on where as near", () => {
  const parts = [{ id: "a", box: box(0, 0, 30, 30) }, { id: "gap", box: box(30, 0, 6, 30) }, { id: "b", box: box(36, 0, 30, 30) }];
  assert.equal(landTap(parts, ["a", "gap", "b"], [20, 15]), "a");
  assert.equal(landTap(parts, ["a", "gap", "b"], [28, 15]), "gap", "the gap's target is 24 wide");
  assert.equal(landTap(parts, ["a", "gap", "b"], [30, 0]), "gap", "a corner of the box holds it");
  const dots = [{ id: "d1", box: box(0, 0, 10, 10) }, { id: "d2", box: box(10, 0, 10, 10) }];
  assert.equal(landTap(dots, ["d1", "d2"], [10, 5]), "d1", "as near to both middles: the first in tap_on");
  assert.equal(landTap(dots, ["d2", "d1"], [10, 5]), "d2");
  const nested = [{ id: "basket", box: box(0, 0, 100, 60) }, { id: "apple", box: box(40, 20, 20, 20) }];
  assert.equal(landTap(nested, ["basket", "apple"], [50, 30]), "apple", "as near: the smallest box");
  assert.equal(landTap(parts, ["gap"], [10, 15]), undefined, "a tap off every target");
  assert.equal(landTap(parts, ["missing"], [10, 15]), undefined, "a part tap_on names that is not there");
  assert.equal(landTap(parts, ["gap"], [26, 15], TARGET / 2), undefined, "a smaller target");
  assert.deepEqual([undefined, 2, 1, 0.5].map(targetAt), [24, 24, 24, 48], "24 units or 24 CSS px, whichever is larger");
  assert.equal(landTap(parts, ["gap"], [10, 15], targetAt(0.5)), "gap", "on a paper drawn at half its size");
});

test("a part with an outline takes a tap within its polygons, on their edges too, whichever way their corners run", () => {
  const tall = { id: "tall", box: box(0, 0, 60, 100), outline: [[[0, 0], [60, 0], [60, 60], [0, 60]], [[40, 100], [60, 100], [60, 60], [40, 60]]] };
  const low = { id: "low", box: box(0, 60, 40, 40) };
  assert.equal(landTap([tall, low], ["tall", "low"], [20, 80]), "low");
  assert.equal(landTap([tall, low], ["tall", "low"], [50, 80]), "tall");
  assert.equal(landTap([tall, low], ["tall"], [20, 80]), undefined, "off the outline, though within the box");
  assert.equal(landTap([tall], ["tall"], [60, 30]), "tall", "on a side");
  const sliver = { id: "sliver", box: box(0, 0, 10, 10), outline: [[[0, 0], [10, 0], [0, 10]]] };
  assert.equal(landTap([sliver], ["sliver"], [15, 15]), "sliver", "a box below the target grows about its middle");
});
