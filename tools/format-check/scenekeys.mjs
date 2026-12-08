// How modules' gate maps the proof of a task's scene, which the kind solver gives, to the keys of the
// item's answer slots: a second implementation beside the gate's, by which spec's CI computes the
// test vectors of the mapping.

import { canonicalTextOrNull } from "./canonical.mjs";
import { answerSlotsOf, equal, rationalOf, timeOf } from "./verdicts.mjs";

const isWhole = (value) => Number.isInteger(value);

// Whether a number key has the value of a whole number of a proof.
function numberKeyIs(check, whole) {
  const key = rationalOf(check.key, "number");
  return key !== null && equal(key, { numerator: BigInt(whole), denominator: 1n });
}

// Whether a proof is an hour and minutes: a list of two whole numbers, hours from 0 to 23 and minutes
// from 0 to 59.
const isTime = (proof) => Array.isArray(proof) && proof.length === 2 && proof.every(isWhole) && proof[0] >= 0 && proof[0] <= 23 && proof[1] >= 0 && proof[1] <= 59;

// Whether the proof maps to the keys of the item's answer slots. To one slot: of number, a whole
// number of its key's value; of time, an hour and minutes of its key's; of choice, the proof that the
// option key of its key's option stands for, as JSON values are equal. To two slots or more, a list of
// as many members, each mapping to its slot, in order. Any other proof, or item, maps to nothing.
export function proofMaps(item, proof) {
  const slots = answerSlotsOf(item);
  if (slots.length === 1) return mapsToSlot(slots[0], proof);
  if (slots.length < 2 || !Array.isArray(proof) || proof.length !== slots.length) return false;
  return slots.every((slot, at) => mapsToSlot(slot, proof[at]));
}

function mapsToSlot({ check }, proof) {
  if (check.kind === "number") return isWhole(proof) && numberKeyIs(check, proof);
  if (check.kind === "time") return isTime(proof) && timeOf(check.key) === `${proof[0]}:${proof[1]}`;
  if (check.kind === "choice") {
    const proved = canonicalTextOrNull(proof);
    return proved !== null && (check.option_keys ?? []).find((entry) => canonicalTextOrNull(entry.key) === proved)?.option === check.key;
  }
  return false;
}
