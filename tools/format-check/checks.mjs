// The check marks of a lesson's step, as the format text gives it, a second implementation beside
// canvas's, by which spec's CI computes the test vectors of checks: the step's check, the marks that
// earlier steps of its stage left and its own marks give its verdict, the buddy's words and the
// rings, or the marks the program lays.

// Whether an entry of wrong matches a wrong place that holds held, a mark or undefined: an entry
// with no mark matches any wrong mark there, none a mark expected and missing.
function matches(entry, held) {
  if (entry.mark === undefined) return true;
  if (entry.mark === "none") return held === undefined;
  return held === entry.mark;
}

// The places of a check that hold a wrong mark or lack their mark, in no order. A single choice
// takes a ring on any part on which places expects loop as right, and one left unringed as no
// mistake; a ring on another part of tap_on is wrong, whatever others says.
function wrongPlacesOf(check, held) {
  const expected = new Map(check.places.map((entry) => [entry.place, entry.mark]));
  const tapOn = new Set(check.tap_on ?? []);
  const options = check.pick === "one" ? new Set(check.places.filter((entry) => tapOn.has(entry.place) && entry.mark === "loop").map((entry) => entry.place)) : new Set();
  const wrong = new Set();
  for (const [place, mark] of expected) if (!options.has(place) && held.get(place) !== mark) wrong.add(place);
  if (check.pick === "one") {
    for (const place of held.keys()) if (tapOn.has(place) && !options.has(place)) wrong.add(place);
    // No ring on an option: each lacks its mark, and none is ringed for it.
    if (![...options].some((place) => held.get(place) === "loop")) for (const place of options) wrong.add(place);
  }
  if (check.others !== "ignored") for (const place of held.keys()) if (!expected.has(place)) wrong.add(place);
  return wrong;
}

// The outcome of check on the marks stayed, of earlier steps of the stage, and own, the step's own,
// each a list of { place, mark }, a place once among the two: { verdict: "empty" } while the step has
// no mark of its own; { verdict: "right", laid }, the marks of lays on parts that hold none; or
// { verdict: "not_yet", text, trap, rings }, the words of the first entry of wrong that matches a
// wrong place, or otherwise, and the wrong places that hold a mark.
export function judgeMarks(check, stayed, own) {
  if (own.length === 0) return { verdict: "empty" };
  const held = new Map([...stayed, ...own].map((entry) => [entry.place, entry.mark]));
  const wrong = wrongPlacesOf(check, held);
  if (wrong.size === 0) {
    const laid = (check.lays ?? []).filter((entry) => !held.has(entry.place)).map((entry) => ({ place: entry.place, mark: entry.mark }));
    return { verdict: "right", laid };
  }
  const entry = (check.wrong ?? []).find((candidate) => wrong.has(candidate.place) && matches(candidate, held.get(candidate.place)));
  const rings = [...wrong].filter((place) => held.has(place));
  return { verdict: "not_yet", text: entry ? entry.text : check.otherwise, trap: entry?.trap === true, rings };
}
