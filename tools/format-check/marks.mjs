// The reading of marks: the learner's strokes read against the words of a step's statement, as the
// format text gives it, a second implementation beside canvas's, by which spec's CI computes the test
// vectors of the reading of marks. No stroke on a part of a widget is read: a part takes its marks by
// taps.
//
// Only + − × ÷ and comparisons, so that every implementation of IEEE 754 doubles gets the same marks.

// The thresholds of the reading. A vector is read with each of them 1 percent higher and lower too,
// so that no case stands so near one that an implementation's rounding decides it.
export const THRESHOLDS = Object.freeze({
  // A stroke whose span is not above speck is a speck, and lies on no word.
  speck: 10,
  // A stroke lies on a word whose frame its box shares across at least wordCover of the narrower of
  // the two, its middle, half-way down its box, from above times the word's height over the word to
  // beneath times it under the word.
  wordCover: 0.35,
  above: 0.7,
  beneath: 0.9,
});

// A stroke on more words than this marks none of them: it sweeps the statement rather than marks a
// word. A count, not a measure, so no vector reads it 1 percent higher or lower.
export const MOST_WORDS = 3;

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

const frameOf = ({ x, y, width, height }) => ({ left: x, top: y, right: x + width, bottom: y + height, width, height });

// The words a stroke of any shape lies on — under a word, over it, round it or across it: each whose
// frame its box shares across at least wordCover of the narrower of the two, its middle from above
// the word's height over the word to beneath it under the word. None for a speck. Of a statement on
// two lines, only the line nearest the stroke: the word whose middle is nearest the middle of its
// box, and the words whose height takes in that word's middle — a line under a word touches the word
// beneath it.
function onWords(points, words, { speck, wordCover, above, beneath }) {
  const box = boxOf(points);
  if (!(Math.max(box.width, box.height) > speck)) return [];
  const middle = (box.top + box.bottom) / 2;
  const on = words.filter(({ frame }) => {
    const across = Math.max(0, Math.min(box.right, frame.right) - Math.max(box.left, frame.left));
    return (
      across > 0 &&
      across >= wordCover * Math.min(box.width, frame.width) &&
      middle >= frame.top - above * frame.height &&
      middle <= frame.bottom + beneath * frame.height
    );
  });
  if (on.length < 2) return on;
  const half = ({ frame }) => (frame.top + frame.bottom) / 2;
  const nearest = on.reduce((best, word) => (Math.abs(half(word) - middle) < Math.abs(half(best) - middle) ? word : best));
  const line = half(nearest);
  return on.filter(({ frame }) => frame.top <= line && line <= frame.bottom);
}

// The words that strokes, each a list of points [x, y] in the order drawn, mark among words, each
// { id, box }: their IDs, each once, in the order first marked. A stroke on more than MOST_WORDS
// words marks none. The thresholds are THRESHOLDS unless given.
export function readMarks(words, strokes, thresholds = THRESHOLDS) {
  const read = words.map((word) => ({ id: word.id, frame: frameOf(word.box) }));
  const marked = new Set();
  for (const points of strokes) {
    const on = onWords(points, read, thresholds);
    if (on.length <= MOST_WORDS) for (const word of on) marked.add(word.id);
  }
  return [...marked];
}
