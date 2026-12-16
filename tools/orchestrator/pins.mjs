// A repository's pins, its .github/pins.json: what it raises once another repository of NovaTrail
// releases, by the repository released — the files of the release it needs, the recipe of its own
// justfile that lays them and writes the pins, and the paths that recipe writes. ship orders the
// repositories by it, as by go.mod, package.json and the submodule spec, and runs the recipe once
// it has verified the files. Its schema is pins.schema.json, checked here by hand since the
// orchestrator takes no package: the test holds this check and the schema to the same values.

import fs from "node:fs";
import path from "node:path";
import { GATES } from "./gate.mjs";

export const PINS = ".github/pins.json";
// The repositories whose releases ship waits for: each that has a gate, and infra. A pin may name
// each but infra, which ship takes last, after every other.
export const RELEASING = [...Object.keys(GATES), "infra"];
export const SOURCES = RELEASING.filter((r) => r !== "infra");
// The schema's patterns, as the schema writes them. A file is a name in the release, `*` any run of
// characters and `?` any one, never a path, an option or a hidden file; a recipe is just's name of
// one; a path is the clone's, relative, with no segment `.` or `..` and nothing under .git.
export const PATTERNS = {
  file: "^[\\w*?][\\w.*?-]*$",
  recipe: "^[A-Za-z_][\\w-]*$",
  path: "^(?!\\.git(/|$))(?!(.*/)?\\.\\.?(/|$))[\\w.][\\w.@+-]*(/[\\w.][\\w.@+-]*)*$",
};
const FILE = new RegExp(PATTERNS.file, "u");
const RECIPE = new RegExp(PATTERNS.recipe, "u");
const PATH = new RegExp(PATTERNS.path, "u");
const KEYS = ["files", "recipe", "paths"];

const isObject = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
const listOf = (value, pattern, least) => Array.isArray(value) && value.length >= least && new Set(value).size === value.length && value.every((v) => typeof v === "string" && pattern.test(v));

// Why a value is no file of pins by pins.schema.json, or null when it is one.
export function pinsError(value) {
  if (!isObject(value)) return "not an object";
  for (const [repo, pin] of Object.entries(value)) {
    if (!SOURCES.includes(repo)) return `${repo}: no repository of NovaTrail whose release a pin follows`;
    if (!isObject(pin)) return `${repo}: not an object`;
    const odd = Object.keys(pin).filter((k) => !KEYS.includes(k));
    if (odd.length) return `${repo}: ${odd.join(", ")}: no key of a pin`;
    if (typeof pin.recipe !== "string" || !RECIPE.test(pin.recipe)) return `${repo}: recipe: not the name of a recipe`;
    if ("files" in pin && !listOf(pin.files, FILE, 0)) return `${repo}: files: not a list of names of files of a release, each once`;
    if (!listOf(pin.paths, PATH, 1)) return `${repo}: paths: not a list of paths of the clone, each once and one at least`;
  }
  return null;
}

// The pins of a clone, by the repository released; none where it has no .github/pins.json. A file
// not by the schema is refused, at the order of a ship and at each pin.
export function pinsOf(clone) {
  let text;
  try {
    text = fs.readFileSync(path.join(clone, PINS), "utf8");
  } catch (error) {
    if (error.code === "ENOENT") return {};
    throw error;
  }
  let value;
  try {
    value = JSON.parse(text);
  } catch {
    throw new Error(`${path.basename(clone)}: ${PINS} is not JSON`);
  }
  const why = pinsError(value);
  if (why) throw new Error(`${path.basename(clone)}: ${PINS} is not by pins.schema.json: ${why}`);
  return value;
}

// Whether a file of a release is one a pin names: its name, or its pattern of `*` and `?`.
export function matches(file, name) {
  const pattern = file.replaceAll(".", "\\.").replaceAll("*", ".*").replaceAll("?", ".");
  return new RegExp(`^${pattern}$`, "u").test(name);
}
