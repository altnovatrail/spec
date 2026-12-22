// What the tests of the mockup share: the sources of draft/mockup/ as they are, a state drawn under
// jsdom, and every state of one device, whose tests are a file for each device, so that they run
// side by side and part among the jobs of CI.

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { JSDOM } from "jsdom";
import { App } from "../runtime.mjs";
import { STATES, reach } from "../states.mjs";
import { BOARDS, devicesOf } from "../page.mjs";
import { ROOT } from "../serve.mjs";

export const SOURCES = path.join(ROOT, "draft", "mockup");
export const readSource = async (name) => fs.readFileSync(path.join(SOURCES, `${name}.dc.html`), "utf8");

export const page = (html = "") => new JSDOM(`<!doctype html><html><head></head><body><div id="frame"></div>${html}</body></html>`, { url: "http://127.0.0.1/tools/mockup/" });

export async function drawState(name, device) {
  const dom = page();
  const doc = dom.window.document;
  const app = new App(doc, readSource);
  await app.mount(BOARDS[device], doc.getElementById("frame"));
  app.settle();
  reach(app, app.find("Main")[0].comp, name);
  return { doc, app, frame: doc.getElementById("frame") };
}

export function everyStateDraws(device) {
  test(`every state draws on the ${device}: what it shows, and nothing left of the template`, async (t) => {
    for (const state of STATES.filter((s) => devicesOf(s).includes(device))) {
      await t.test(state.name, async () => {
        const { doc, app, frame } = await drawState(state.name, device);
        // Each state is a window of its own, closed once read: jsdom lets a closed window go only on a turn of the event loop,
        // which the steps, all microtasks, never give, so that without the turn the states of a device outgrow the heap.
        try {
          assert.deepEqual([...app.missing], [], "every {{…}} has its value");
          assert.ok(!frame.innerHTML.includes("{{"), "no {{ is left in the drawing");
          assert.ok(frame.textContent.replace(/\s+/g, " ").includes(state.shows), `it shows «${state.shows}»`);
          if (state.slice === "later") assert.equal(app.find("Main")[0].comp.state.slice, "later");
        } finally {
          doc.defaultView.close();
          await new Promise((resolve) => setImmediate(resolve));
        }
      });
    }
  });
}
