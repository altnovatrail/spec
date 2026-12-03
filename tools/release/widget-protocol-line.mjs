// widget-protocol-line: a new version of the widget protocol starts a new line of spec's releases,
// by the rule of part-line.mjs. In spec, `just release-version` passes what export-line.mjs prints
// through it, with the commit, and it prints the same lines, or refuses:
//
//   ... | node tools/release/export-line.mjs <commit> | node tools/release/widget-protocol-line.mjs <commit>
//
// The protocol is held from a release of FIRST_WIDGET_PROTOCOL_LINE on. Every change of a
// message's shape is a new version, and the release holds it to the shapes of its schemas: each
// file of widget-protocol/schemas/ with its annotations taken out at every level, and which files
// there are. Under the same version a change of either is refused; one of a description, an
// example, a case of the conformance tests or a document passes.

import { spawnSync } from "node:child_process";
import { FIRST_WIDGET_PROTOCOL_LINE, formatVersion } from "./files.mjs";
import { checkPartLine, checked as partChecked, fileAt, runPartLine, shapeOf } from "./part-line.mjs";
import { GIT, byCodeUnits, isMain } from "../shared.mjs";

const FILE = "widget-protocol/VERSION";
const SCHEMAS = "widget-protocol/schemas";

export const WIDGET_PROTOCOL = {
  file: FILE,
  name: "the widget protocol",
  firstLine: FIRST_WIDGET_PROTOCOL_LINE,
  parse: (text) => formatVersion(text, FILE),
  below: (now, then) => {
    const [a, b] = [now, then].map((version) => version.split(".").map(Number));
    return a[0] < b[0] || (a[0] === b[0] && a[1] < b[1]);
  },
  rule: "every change of the shape of the widget protocol's schemas is a new version",
};

// Whether the release of version, after previous, is held to the protocol's version at all.
export const checked = (outputs) => partChecked(WIDGET_PROTOCOL, outputs);

// The rule for the release of version after previous, with the protocol's versions at each and
// what changed of its schemas' shapes between them, as a phrase, or null.
export function checkWidgetProtocolLine({ version, previous, protocolNow, protocolThen, changed = null }) {
  checkPartLine(WIDGET_PROTOCOL, { version, previous, now: protocolNow, before: protocolThen, changed });
}

// What changed of the shapes between two sets of the schemas, each a Map of a file's name to its
// text: a phrase, or null. A schema added or taken away is a change too.
export function shapesChange(now, then) {
  const shapes = (schemas, at) =>
    new Map(
      [...schemas].map(([name, text]) => {
        try {
          return [name, shapeOf(JSON.parse(text))];
        } catch (error) {
          throw new Error(`${SCHEMAS}/${name} at ${at} is not JSON: ${error.message}`);
        }
      }),
    );
  const [a, b] = [shapes(now, "the commit"), shapes(then, "the release before")];
  const changed = [...new Set([...a.keys(), ...b.keys()])].sort(byCodeUnits).filter((name) => a.get(name) !== b.get(name));
  return changed.length ? `the shape of ${changed.map((name) => `${SCHEMAS}/${name}`).join(", ")} changed` : null;
}

// The schemas of the protocol at a revision of the repository at cwd: a Map of a file's name to its
// text, empty where the revision has none.
export function schemasAt(revision, cwd = process.cwd()) {
  const listed = spawnSync(GIT, ["ls-tree", "-z", "--name-only", "--end-of-options", revision, "--", `${SCHEMAS}/`], { cwd, encoding: "utf8" });
  const names = listed.status === 0 ? listed.stdout.split("\0").filter(Boolean) : [];
  return new Map(names.map((file) => [file.slice(SCHEMAS.length + 1), fileAt(revision, file, cwd)]));
}

// What changed of the schemas' shapes between previous and revision, in the repository at cwd.
export const shapesChangedBetween = (revision, previous, cwd = process.cwd()) => shapesChange(schemasAt(revision, cwd), schemasAt(previous, cwd));

if (isMain(import.meta.url)) runPartLine(WIDGET_PROTOCOL, shapesChangedBetween);
