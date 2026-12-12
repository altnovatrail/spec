// How the proof of a task's scene maps to the keys of its item, form by form.

import { test } from "node:test";
import assert from "node:assert/strict";
import { proofMaps } from "../scenekeys.mjs";

const one = (check, binding = "anywhere") => ({ answer_slots: [{ binding, ...(binding === "choice" ? { options: check.option_keys.map((entry) => entry.option) } : {}), check }] });
const choice = (key, pairs) => one({ kind: "choice", key, option_keys: pairs.map(([option, proof]) => ({ option, key: proof })) }, "choice");

test("a whole number maps to the key of a number of its value", () => {
  assert.equal(proofMaps(one({ kind: "number", key: "3" }), 3), true);
  assert.equal(proofMaps(one({ kind: "number", key: "3.0" }), 3), true, "the key is compared by its value");
  assert.equal(proofMaps(one({ kind: "number", key: "3" }), -3), false);
  assert.equal(proofMaps(one({ kind: "number", key: "3" }), 3.5), false);
  assert.equal(proofMaps(one({ kind: "number", key: "3" }), "3"), false, "a string is no whole number");
  assert.equal(proofMaps(one({ kind: "number", key: "{n}" }), 3), false, "a key out of notation has no value");
});

test("an hour and minutes map to the key of a time", () => {
  assert.equal(proofMaps(one({ kind: "time", key: "8:05" }), [8, 5]), true);
  assert.equal(proofMaps(one({ kind: "time", key: "20:05" }), [20, 5]), true);
  assert.equal(proofMaps(one({ kind: "time", key: "8:05" }), [8, 50]), false);
  assert.equal(proofMaps(one({ kind: "time", key: "0:00" }), [24, 0]), false, "hours count to 23");
  assert.equal(proofMaps(one({ kind: "time", key: "8:05" }), [8, 5, 0]), false);
});

test("any proof maps to a choice by the option key of its key's option, as a JSON value", () => {
  assert.equal(proofMaps(choice("D", [["A", ["A"]], ["D", ["D"]]]), ["D"]), true);
  assert.equal(proofMaps(choice("D", [["A", ["A"]], ["D", ["D"]]]), ["A"]), false, "a wrong option");
  assert.equal(proofMaps(choice("D", [["A", ["A"]], ["D", ["D"]]]), ["B"]), false, "no option");
  assert.equal(proofMaps(choice("+6", [["+6", 6], ["-6", -6]]), 6), true);
  assert.equal(proofMaps(choice("Never", [["2", 2], ["Never", "unreachable"]]), "unreachable"), true);
  assert.equal(proofMaps(choice("x", [["x", { b: 1, a: 2 }], ["y", 0]]), { a: 2, b: 1 }), true, "members of an object in any order");
  assert.equal(proofMaps(choice("x", [["x", [1, 2]], ["y", 0]]), [2, 1]), false, "a list in another order is another value");
  assert.equal(proofMaps(choice("x", [["x", 2.5], ["y", 0]]), 2.5), false, "a number that is not whole is no proof");
});

test("a list maps to as many answer slots, in order, and other kinds and items to nothing", () => {
  const two = { answer_slots: [choice("3", [["3", 3], ["4", 4]]).answer_slots[0], choice("6", [["5", 5], ["6", 6]]).answer_slots[0]] };
  assert.equal(proofMaps(two, [3, 6]), true);
  assert.equal(proofMaps(two, [6, 3]), false);
  assert.equal(proofMaps(two, [3]), false);
  assert.equal(proofMaps(two, 3), false);
  assert.equal(proofMaps(one({ kind: "predicate", predicate: "value == 3" }), 3), false);
  assert.equal(proofMaps(one({ kind: "fraction", key: "3/1" }), 3), false);
  assert.equal(proofMaps({ answer_slots: [] }, 3), false);
});

test("a vector of the mapping says of each proof whether it maps, on an item answered anywhere or by a choice", async () => {
  const { checkSceneKeyVector } = await import("../cases.mjs");
  const bytes = (lines) => new TextEncoder().encode([...lines, ""].join("\n"));
  const check = (lines) => checkSceneKeyVector(bytes(lines), { validate: () => true }).map((problem) => problem.message);
  const item = ["item:", "  answer_slots:", "    - binding: anywhere", '      check: {kind: number, key: "3"}'];
  assert.deepEqual(check([...item, "proofs:", "  - {proof: 3, maps: true}", "  - {proof: 4, maps: false}"]), []);
  assert.deepEqual(check([...item, "proofs:", "  - {proof: 4, maps: true}"]), ["proof 1: 4 maps to nothing, not as the vector says"]);
  assert.deepEqual(check([...item, "proofs:", "  - {proof: 3, maps: false}"]), ["proof 1: 3 maps, not as the vector says"]);
  const state = ["item:", "  answer_slots:", "    - binding: widget", '      check: {kind: state, predicate: "True"}', "proofs:", "  - {proof: 3, maps: false}"];
  assert.deepEqual(check(state), ["answer slot 1 is bound widget: a proof maps to a slot answered anywhere or by a choice"]);
  const broken = ["item:", "  answer_slots:", "    - binding: choice", "      options: [A, B]", "      check: {kind: choice, key: A, option_keys: [{option: A, key: 1}]}", "proofs:", "  - {proof: 1, maps: true}"];
  assert.deepEqual(check(broken), ["answer slot 1 breaks task.option-keys: the item of a vector is one that a task may hold"]);
  const beside = [...item, "    - binding: choice", "      options: [A, B]", "      check: {kind: choice, key: A, option_keys: [{option: A, key: 1}, {option: B, key: 2}]}", "proofs:", "  - {proof: [3, 1], maps: true}"];
  assert.deepEqual(check(beside), ["answer slot 1 is bound anywhere beside other slots: a task on a widget holds it alone"]);
  const unkeyed = ["item:", "  answer_slots:", "    - binding: choice", "      options: [A, B]", "      check: {kind: choice, key: A}", "proofs:", "  - {proof: 1, maps: false}"];
  assert.deepEqual(check(unkeyed), ["answer slot 1 is a choice with no option_keys, which a task on a widget gives each choice"]);
});
