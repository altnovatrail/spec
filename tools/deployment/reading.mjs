// The reading of a deployment configuration by deployment/README.md: the schema first, then the
// rules in the order of the text's table. A second implementation, beside app's and the
// rollout's, which computes what each vector of reading gives.

import { byCodeUnits } from "../shared.mjs";

export const RULES = ["deployment.api-origin", "deployment.widgets-origin", "deployment.loopback", "deployment.widgets-loopback", "deployment.widgets-apart"];
// The loopback hosts, as the text defines them: these three, written so, and nothing else — not
// another address of 127.0.0.0/8, nor a name under localhost.
export const LOOPBACK = new Set(["127.0.0.1", "localhost", "[::1]"]);
// The address of a native shell, where app is open inside an app for a device. The URL Standard
// serializes its origin as "null", while the shell's own location.origin gives the address.
const SHELL = /^capacitor:\/\/[a-z0-9.-]+$/;

// What a reader gives a file read at origin, with validate the compiled schema of the file: {} when
// it accepts it, or { refused_by, fields } with the paths in the order of code units. origin is
// where app is open, as app's location.origin gives it: an origin as the URL Standard serializes
// it, or the address of a native shell. Anything else is no case of reading, and is refused with an
// error, as deployment-check refuses such a vector before it reads it.
export function readingOf(validate, origin, file) {
  if (!isAppOrigin(origin)) throw new Error(`${JSON.stringify(origin)} is not an origin as the URL Standard serializes it`);
  if (!validate(file)) return { refused_by: "schema", fields: fieldsOf(validate.errors) };
  const broken = brokenRule(origin, file);
  return broken ? { refused_by: broken.rule, fields: [broken.field] } : {};
}

// The first rule the file breaks, in the order of the text's table, with the one field it names.
function brokenRule(origin, { api, widgets }) {
  const loopback = !SHELL.test(origin) && LOOPBACK.has(new URL(origin).hostname);
  if (originOf(api) !== api) return { rule: "deployment.api-origin", field: "api" };
  if (originOf(widgets) !== widgets) return { rule: "deployment.widgets-origin", field: "widgets" };
  if (api.startsWith("http:") && !loopback) return { rule: "deployment.loopback", field: "api" };
  if (widgets.startsWith("http:") && !loopback) return { rule: "deployment.widgets-loopback", field: "widgets" };
  if (widgets === origin || widgets === api) return { rule: "deployment.widgets-apart", field: "widgets" };
  return null;
}

// Whether app may be open at origin: written as its own origin is, or a native shell's address.
export function isAppOrigin(origin) {
  return SHELL.test(origin) || originOf(origin) === origin;
}

// The origin of a URL as the URL Standard serializes it, or null when it is no URL.
export function originOf(url) {
  try {
    return new URL(url).origin;
  } catch {
    return null;
  }
}

// The paths of the fields that ajv's errors name, each once: a missing or unknown field at the path
// it would have, any other error at the place it stands.
export function fieldsOf(errors) {
  const paths = new Set();
  for (const error of errors) {
    const names = error.instancePath.split("/").slice(1).map((part) => part.replaceAll("~1", "/").replaceAll("~0", "~"));
    if (error.keyword === "required") names.push(error.params.missingProperty);
    else if (error.keyword === "unevaluatedProperties") names.push(error.params.unevaluatedProperty);
    paths.add(names.join("."));
  }
  return [...paths].sort(byCodeUnits);
}
