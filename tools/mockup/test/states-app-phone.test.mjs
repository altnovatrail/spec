import { test } from "node:test";
import { everyStateDraws } from "./draw.mjs";

test("every state draws on an iPhone in the app for iOS: what it shows, and nothing left of the template", everyStateDraws("app-phone"));
