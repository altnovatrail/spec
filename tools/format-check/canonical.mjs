// The canonical view's serialization and a package's digests: a JSON value written as RFC 8785
// (JCS) in UTF-8, and a digest written sha256:<64 lowercase hex digits>.

import { createHash } from "node:crypto";
import { byCodeUnits } from "../shared.mjs";

export const DIGEST_PREFIX = "sha256:";

// An object is written key by key: JSON.stringify on sorted keys would still put an integer key such
// as "1" first, where RFC 8785 sorts every key by its UTF-16 code units. JSON.stringify escapes a
// string as RFC 8785 asks. The format's data holds only integers within ±(2^53 − 1), so a number
// is written in decimal digits.
export function canonicalText(value) {
  if (value === null || value === true || value === false) return String(value);
  if (typeof value === "number") {
    if (!Number.isSafeInteger(value)) throw new RangeError(`${value}: a number of the format is an integer within ±(2^53 − 1)`);
    return String(value);
  }
  if (typeof value === "string") {
    if (!value.isWellFormed()) throw new RangeError(`${JSON.stringify(value)}: a string holds no lone surrogate`);
    return JSON.stringify(value);
  }
  if (Array.isArray(value)) return `[${value.map(canonicalText).join(",")}]`;
  if (typeof value === "object") {
    const keys = Object.keys(value).sort(byCodeUnits);
    return `{${keys.map((key) => `${canonicalText(key)}:${canonicalText(value[key])}`).join(",")}}`;
  }
  throw new TypeError(`${String(value)}: no JSON value`);
}

// The canonical text of a JSON value, or null when the value holds what a canonical text cannot
// write: a number that is no integer within ±(2^53 − 1), or a lone surrogate. A widget kind's JSON
// reaches the checks before any rule has bounded it.
export function canonicalTextOrNull(value) {
  try {
    return canonicalText(value);
  } catch {
    return null;
  }
}

// No byte order mark and no trailing newline.
export const canonicalBytes = (value) => Buffer.from(canonicalText(value), "utf8");

export const digestOf = (bytes) => `${DIGEST_PREFIX}${createHash("sha256").update(bytes).digest("hex")}`;

export const descriptorOf = (bytes) => ({ digest: digestOf(bytes), size: bytes.length });
