// Where a tap lands on a lesson's step, as the format text gives it, a second implementation beside
// canvas's, by which spec's CI computes the test vectors of taps. A part's middle and whether a
// point lies on it are the widget protocol's: its box, or its outline where it has one.
//
// Only + − × ÷ and comparisons, so that every implementation of IEEE 754 doubles lands alike.

// The least side of a part's target, in the paper's units and in CSS px of the screen: a fingertip's.
export const TARGET = 24;

// The least side of a target in the paper's units, where a unit takes scale CSS px on the screen:
// TARGET units or TARGET CSS px, whichever is larger.
export function targetAt(scale = 1) {
  return scale < 1 ? TARGET / scale : TARGET;
}

// Twice the signed area of a polygon of corners [x, y], and the sums its centroid divides.
function moments(polygon) {
  let area = 0;
  let x = 0;
  let y = 0;
  for (const [i, [x0, y0]] of polygon.entries()) {
    const [x1, y1] = polygon[(i + 1) % polygon.length];
    const cross = x0 * y1 - x1 * y0;
    area += cross;
    x += (x0 + x1) * cross;
    y += (y0 + y1) * cross;
  }
  return { area, x, y };
}

// A part's middle: the centroid of its outline's polygons, their areas taken together, or the
// middle of its box. A polygon's sums and area change sign together with its direction, so each
// polygon's centroid stands whichever way its corners run, and its weight is its area.
function middleOf(part) {
  if (!part.outline) return [part.box.x + part.box.width / 2, part.box.y + part.box.height / 2];
  let area = 0;
  let x = 0;
  let y = 0;
  for (const polygon of part.outline) {
    const m = moments(polygon);
    const weight = m.area < 0 ? -1 : 1;
    area += m.area * weight;
    x += m.x * weight;
    y += m.y * weight;
  }
  return [x / (3 * area), y / (3 * area)];
}

function inBox(box, [x, y]) {
  return x >= box.x && x <= box.x + box.width && y >= box.y && y <= box.y + box.height;
}

// Whether a point lies within a polygon or on its edge: on a side, or within by the rule of a ray
// to the right, which crosses the sides an odd number of times.
function inPolygon(polygon, [x, y]) {
  let inside = false;
  for (const [i, [x0, y0]] of polygon.entries()) {
    const [x1, y1] = polygon[(i + 1) % polygon.length];
    const cross = (x1 - x0) * (y - y0) - (y1 - y0) * (x - x0);
    if (cross === 0 && x >= Math.min(x0, x1) && x <= Math.max(x0, x1) && y >= Math.min(y0, y1) && y <= Math.max(y0, y1)) return true;
    if (y0 > y !== y1 > y && x < x0 + ((y - y0) * (x1 - x0)) / (y1 - y0)) inside = !inside;
  }
  return inside;
}

// Whether a part's target holds a point: where the point lies on the part, or, where its box is
// narrower or lower than target, within the box widened or heightened about its middle to target.
function holds(part, point, target) {
  if (part.outline ? part.outline.some((polygon) => inPolygon(polygon, point)) : inBox(part.box, point)) return true;
  const { x, y, width, height } = part.box;
  if (width >= target && height >= target) return false;
  const w = width < target ? target : width;
  const h = height < target ? target : height;
  return inBox({ x: x + width / 2 - w / 2, y: y + height / 2 - h / 2, width: w, height: h }, point);
}

// The ID of the part of tapOn that a tap at point lands on, or undefined: of the parts whose target
// holds it, the one whose middle lies nearest, of those as near the one of the smallest box, so that
// a thing in the middle of its basket takes a tap, and of those, the first in tapOn.
export function landTap(parts, tapOn, point, target = TARGET) {
  const byId = new Map(parts.map((part) => [part.id, part]));
  let best;
  let bestDistance = Infinity;
  let bestArea = Infinity;
  for (const id of tapOn) {
    const part = byId.get(id);
    if (!part || !holds(part, point, target)) continue;
    const [mx, my] = middleOf(part);
    const distance = (mx - point[0]) * (mx - point[0]) + (my - point[1]) * (my - point[1]);
    const area = part.box.width * part.box.height;
    if (distance < bestDistance || (distance === bestDistance && area < bestArea)) {
      best = id;
      bestDistance = distance;
      bestArea = area;
    }
  }
  return best;
}
