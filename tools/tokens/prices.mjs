// The prices that weigh a call of the model, in US dollars per million tokens, by the model's ID:
// base input, cache writes for 5 minutes and for 1 hour, cache hits, and output; `long`, the prices
// of a call whose prompt is over `above` tokens, where the model has them.
//
// Source: https://platform.claude.com/docs/en/about-claude/pricing, read 2026-12-22;
// docs/measurements.md quotes its rows. The 1M context window is "at standard pricing" for every
// model here but Haiku 5.5, so a long context changes no other price. Fast mode has prices of its
// own, and a call in it is weighed as a model without a price. A new model, or a new price, is a
// change to both.

const OPUS = { input: 4, write5m: 5, write1h: 8, read: 0.2, output: 20 };

export const PRICES = {
  "claude-opus-5-5": OPUS,
  "claude-opus-5-6": OPUS,
  "claude-fable-5-2": { input: 8, write5m: 10, write1h: 16, read: 0.2, output: 40 },
  "claude-haiku-4-5-20251001": { input: 1, write5m: 1.25, write1h: 2, read: 0.1, output: 5 },
  "claude-haiku-5-5": {
    input: 0.1, write5m: 0.125, write1h: 0.2, read: 0.01, output: 0.5,
    long: { above: 100_000, input: 0.5, write5m: 0.625, write1h: 1, read: 0.05, output: 2.5 },
  },
};

// What a call cost by its usage, in dollars, or null when its model has no price here or it ran
// in fast mode.
export function costOf(model, usage, prices = PRICES) {
  const known = prices[model];
  if (!known || usage.speed === "fast") return null;
  const prompt = usage.input + usage.write5m + usage.write1h + usage.read;
  const price = known.long && prompt > known.long.above ? known.long : known;
  return (
    (usage.input * price.input + usage.write5m * price.write5m + usage.write1h * price.write1h + usage.read * price.read + usage.output * price.output) /
    1e6
  );
}
