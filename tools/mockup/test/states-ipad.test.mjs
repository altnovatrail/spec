import { test } from "node:test";
import { everyStateDraws } from "./draw.mjs";

test("every state draws on the ipad: what it shows, and nothing left of the template", everyStateDraws("ipad"));
