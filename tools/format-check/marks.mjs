// The reading of marks: the learner's strokes read against the places of a step — a widget's parts
// and the statement's words — as the format text gives it, a second implementation beside canvas's,
// by which spec's CI computes the test vectors of the reading of marks.
//
// Only + − × ÷ and comparisons: no square root, no trigonometry, so that every implementation of
// IEEE 754 doubles gets the same marks; a distance is compared squared.

// The thresholds of the reading. A vector is read with each of them 1 percent higher and lower too,
// so that no case stands so near one that an implementation's rounding decides it.
export const THRESHOLDS = Object.freeze({
  // How far round a place a point still lies on it, in the paper's units.
  slack: 6,
  // The least share of a stroke's points on a place that puts the stroke on it.
  on: 0.5,
  // A loop: its larger side above loopSpan, its end nearer than loopEnds of it to one of its first
  // third of points, and the polygon of its points enclosing at least loopFill of its box.
  loopSpan: 10,
  loopEnds: 0.45,
  loopFill: 0.3,
  // A loop circles places whose middle it holds and whose frame its box covers at least loopCover
  // of, when its box is at most loopArea times their areas together.
  loopCover: 0.55,
  loopArea: 5,
  // A mark on a word: a stroke whose span is above loopSpan, whose box shares across with the word's
  // frame at least wordCover of the narrower of the two, and whose middle, half-way down its box,
  // lies from above times the word's height over the word to beneath times it under the word.
  wordCover: 0.35,
  above: 0.7,
  beneath: 0.9,
  // Two strokes in a cell are ✓ when an end of one lies nearer than joined of the larger span of the
  // two to an end of the other.
  joined: 0.25,
});

// A stroke on more words than this marks none of them: it sweeps the statement rather than marks a
// word. A count, not a measure, so no vector reads it 1 percent higher or lower.
export const MOST_WORDS = 3;

const isWord = (place) => place.as === "word";
const isCell = (place) => place.as === "cell";
const isGap = (place) => place.as === "gap";
// A loop circles a part, and a stroke crosses one out; a word, a cell and a gap take only their own
// marks.
const isPart = (place) => !isWord(place) && !isCell(place) && !isGap(place);

// The box of points [x, y]: its left, top, right and bottom.
function boxOf(points) {
  let left = Infinity;
  let top = Infinity;
  let right = -Infinity;
  let bottom = -Infinity;
  for (const [x, y] of points) {
    if (x < left) left = x;
    if (x > right) right = x;
    if (y < top) top = y;
    if (y > bottom) bottom = y;
  }
  return { left, top, right, bottom, width: right - left, height: bottom - top };
}

// The signed area of a polygon of points [x, y], its last point joined to its first.
export function signedArea(points) {
  let twice = 0;
  for (let i = 0; i < points.length; i++) {
    const [x1, y1] = points[i];
    const [x2, y2] = points[(i + 1) % points.length];
    twice += x1 * y2 - x2 * y1;
  }
  return twice / 2;
}

// Whether a point lies within a polygon of points [x, y]: a ray from it to the right crosses the
// polygon's sides an odd number of times.
export function within([px, py], polygon) {
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [xi, yi] = polygon[i];
    const [xj, yj] = polygon[j];
    if (yi > py !== yj > py && px < ((xj - xi) * (py - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

// The square of the distance from a point to the segment from a to b.
export function squaredToSegment([px, py], [ax, ay], [bx, by]) {
  const dx = bx - ax;
  const dy = by - ay;
  const length = dx * dx + dy * dy;
  let t = length === 0 ? 0 : ((px - ax) * dx + (py - ay) * dy) / length;
  if (t < 0) t = 0;
  if (t > 1) t = 1;
  const x = ax + t * dx - px;
  const y = ay + t * dy - py;
  return x * x + y * y;
}

const squared = ([ax, ay], [bx, by]) => (ax - bx) * (ax - bx) + (ay - by) * (ay - by);

// A place as the reader takes it: its frame, the box it is covered by; its middle; its area; and
// whether a point lies on it, slack round it. A part with an outline is read against its polygons:
// its frame their box, its middle their centroid, their areas taken together, and a point on it one
// within a polygon or within slack of one of its sides.
function placeOf(place, { slack }) {
  if (!place.outline) {
    const { x, y, width, height } = place.box;
    const frame = { left: x, top: y, right: x + width, bottom: y + height, width, height };
    return {
      ...place,
      frame,
      middle: [x + width / 2, y + height / 2],
      area: width * height,
      holds: ([px, py]) => px >= x - slack && px <= x + width + slack && py >= y - slack && py <= y + height + slack,
    };
  }
  const polygons = place.outline;
  let area = 0;
  let sx = 0;
  let sy = 0;
  for (const polygon of polygons) {
    const signed = signedArea(polygon);
    let cx = 0;
    let cy = 0;
    for (let i = 0; i < polygon.length; i++) {
      const [x1, y1] = polygon[i];
      const [x2, y2] = polygon[(i + 1) % polygon.length];
      const cross = x1 * y2 - x2 * y1;
      cx += (x1 + x2) * cross;
      cy += (y1 + y2) * cross;
    }
    // The centroid of one polygon is (cx, cy) / (6 × its signed area); weighted by its area, the
    // sign drops out.
    const weight = Math.abs(signed);
    area += weight;
    sx += (cx / (6 * signed)) * weight;
    sy += (cy / (6 * signed)) * weight;
  }
  const near = slack * slack;
  return {
    ...place,
    frame: boxOf(polygons.flat()),
    middle: [sx / area, sy / area],
    area,
    holds: (point) =>
      polygons.some((polygon) => within(point, polygon) || polygon.some((corner, i) => squaredToSegment(point, corner, polygon[(i + 1) % polygon.length]) <= near)),
  };
}

// A stroke as the reader takes it: its points, its box, its span, and whether it is a loop.
function strokeOf(points, { loopSpan, loopEnds, loopFill }) {
  const box = boxOf(points);
  const span = Math.max(box.width, box.height);
  const end = points[points.length - 1];
  const first = points.slice(0, Math.ceil(points.length / 3));
  const reach = loopEnds * span;
  const loop =
    span > loopSpan &&
    first.some((point) => squared(point, end) < reach * reach) &&
    Math.abs(signedArea(points)) >= loopFill * box.width * box.height;
  return { points, box, span, loop };
}

// The share of a stroke's points that lie on a place.
const shareOn = (stroke, place) => stroke.points.filter((point) => place.holds(point)).length / stroke.points.length;

// Whether place a lies within place b: neither is read against an outline, whose polygons may lie
// apart though one's box holds the other's, and a's frame has no side outside b's, the two frames
// not the same.
const lies = ({ frame: a, outline: p }, { frame: b, outline: q }) =>
  !p &&
  !q &&
  a.left >= b.left &&
  a.right <= b.right &&
  a.top >= b.top &&
  a.bottom <= b.bottom &&
  (a.left !== b.left || a.right !== b.right || a.top !== b.top || a.bottom !== b.bottom);

// The places that no other of them lies within: of nested places, the innermost.
const innermost = (places) => places.filter((outer) => !places.some((inner) => lies(inner, outer)));

// The places that lie within no other of them: of nested places, the outermost.
const outermost = (places) => places.filter((inner) => !places.some((outer) => lies(inner, outer)));

// Of the places that pass and hold at least on of the stroke's points, the innermost, so that a
// stroke on a card is the card's, not its group's; of those, the one that holds the largest share,
// and the first in the places' order of those that hold the same share. Null when none does.
function placeUnder(stroke, places, passes, { on }) {
  const shares = new Map();
  for (const place of places) {
    if (!passes(place)) continue;
    const share = shareOn(stroke, place);
    if (share >= on) shares.set(place, share);
  }
  let best = null;
  let most = 0;
  for (const place of innermost([...shares.keys()])) {
    const share = shares.get(place);
    if (share > most) {
      best = place;
      most = share;
    }
  }
  return best;
}

// The width two boxes share across, and the area they share.
const acrossBoth = (a, b) => Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left));
const downBoth = (a, b) => Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));

// The places a loop circles: each part whose middle lies within the polygon of its points
// and whose frame its box covers at least loopCover of, but one that lies within another it holds,
// so that a loop round a group of cards circles the group; when its box is at most loopArea times
// their areas together. None when it holds none, or its box is larger.
function circled(stroke, places, { loopCover, loopArea }) {
  const all = places.filter(
    (place) =>
      isPart(place) &&
      within(place.middle, stroke.points) &&
      acrossBoth(stroke.box, place.frame) * downBoth(stroke.box, place.frame) >= loopCover * place.frame.width * place.frame.height,
  );
  const held = outermost(all);
  const areas = held.reduce((sum, place) => sum + place.area, 0);
  return held.length && stroke.box.width * stroke.box.height <= loopArea * areas ? held : [];
}

// The words a stroke of any shape, open or a loop, lies on: under a word, over it, round it or
// across it — each whose frame its box shares across at least wordCover of the narrower of the two,
// its middle from above the word's height over the word to beneath it under the word. None for a
// speck, a stroke whose span is not above loopSpan. Of a statement on two lines, only the line
// nearest the stroke: the word whose middle is nearest the middle of its box, and the words whose
// height takes in that word's middle — a line under a word touches the word beneath it.
function onWords(stroke, places, { loopSpan, wordCover, above, beneath }) {
  if (!(stroke.span > loopSpan)) return [];
  const middle = (stroke.box.top + stroke.box.bottom) / 2;
  const on = places.filter((place) => {
    if (!isWord(place)) return false;
    const across = acrossBoth(stroke.box, place.frame);
    return (
      across > 0 &&
      across >= wordCover * Math.min(stroke.box.width, place.frame.width) &&
      middle >= place.frame.top - above * place.frame.height &&
      middle <= place.frame.bottom + beneath * place.frame.height
    );
  });
  if (on.length < 2) return on;
  const half = (place) => (place.frame.top + place.frame.bottom) / 2;
  const nearest = on.reduce((best, place) => (Math.abs(half(place) - middle) < Math.abs(half(best) - middle) ? place : best));
  const line = half(nearest);
  return on.filter((place) => place.frame.top <= line && line <= place.frame.bottom);
}

// The mark of the strokes in a cell: one stroke is ✓; two that join end to end, as a ✓ drawn in
// two, are ✓ too; any other two or more are ✗.
function cellMark(strokes, { joined }) {
  if (strokes.length === 1) return "tick";
  if (strokes.length !== 2) return "cross";
  const [a, b] = strokes;
  const reach = joined * Math.max(a.span, b.span);
  const endsOf = (stroke) => [stroke.points[0], stroke.points[stroke.points.length - 1]];
  return endsOf(a).some((end) => endsOf(b).some((other) => squared(end, other) < reach * reach)) ? "tick" : "cross";
}

// The places whose middle lies within 1 of a side of a loop's polygon, the side from its last point
// to its first among them: { stroke, place }, the stroke counted from 1. Whether such a loop holds
// the middle would be decided by rounding, so a vector keeps every middle clear of every loop.
export function middlesOnLoops(places, strokes, thresholds = THRESHOLDS) {
  const read = places.map((place) => placeOf(place, thresholds));
  const near = [];
  strokes.forEach((points, at) => {
    if (!strokeOf(points, thresholds).loop) return;
    for (const place of read) {
      if (points.some((corner, i) => squaredToSegment(place.middle, corner, points[(i + 1) % points.length]) < 1)) near.push({ stroke: at + 1, place: place.id });
    }
  });
  return near;
}

// The marks that strokes, each a list of points [x, y] in the order drawn, make on places, each
// { id, as, box, outline }: { marks, lastLoop }. marks lists each place, or group of places, that
// holds a mark, with the mark — { place, mark } or { group, mark: "loop" } —, each once; lastLoop
// is the place or group, { place } or { group }, that the last loop drawn circles, or null. The
// thresholds are THRESHOLDS unless given.
export function readMarks(places, strokes, thresholds = THRESHOLDS) {
  const read = places.map((place) => placeOf(place, thresholds));
  const marks = new Map();
  const mark = (entry) => marks.set(JSON.stringify(entry), entry);
  const inCells = new Map();
  let lastLoop = null;
  for (const points of strokes) {
    const stroke = strokeOf(points, thresholds);
    // In a cell, the rule of ✓ and ✗ comes before every other.
    const cell = placeUnder(stroke, read, isCell, thresholds);
    if (cell) {
      inCells.set(cell.id, [...(inCells.get(cell.id) ?? []), stroke]);
      continue;
    }
    // On a word, any stroke marks it, before a loop's rule and crossing out: a loop round a word, a
    // wave over it or a stroke across it marks it as an underline does. A stroke on more than
    // MOST_WORDS words marks none, and a stroke on a word reads nothing more.
    const words = onWords(stroke, read, thresholds);
    if (words.length) {
      if (words.length <= MOST_WORDS) for (const word of words) mark({ place: word.id, mark: "mark" });
      continue;
    }
    if (stroke.loop) {
      const ring = circled(stroke, read, thresholds);
      if (ring.length) {
        lastLoop = ring.length === 1 ? { place: ring[0].id } : { group: ring.map((place) => place.id) };
        mark({ ...lastLoop, mark: "loop" });
      }
      continue;
    }
    // In a gap, the rule of the bar comes before crossing out.
    const gap = placeUnder(stroke, read, isGap, thresholds);
    if (gap) {
      mark({ place: gap.id, mark: "bar" });
      continue;
    }
    const crossed = placeUnder(stroke, read, isPart, thresholds);
    if (crossed) mark({ place: crossed.id, mark: "cross_out" });
  }
  for (const [id, strokesIn] of inCells) mark({ place: id, mark: cellMark(strokesIn, thresholds) });
  return { marks: [...marks.values()], lastLoop };
}
