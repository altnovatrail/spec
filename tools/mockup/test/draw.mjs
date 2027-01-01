// What the tests of the mockup share: the sources of draft/mockup/ as they are, a state drawn under
// jsdom, and every state of one device, whose tests are a file for each device, so that they run
// side by side and part among the jobs of CI.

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

// The app for iOS fills the window and follows it: a window of the size given, which the sources read from the global object,
// stands while fn runs. resize gives it another size.
export async function inWindow([innerWidth, innerHeight], fn) {
  const heard = new Set();
  const own = { innerWidth, innerHeight, addEventListener: (kind, f) => heard.add(f), removeEventListener: (kind, f) => heard.delete(f) };
  const kept = Object.keys(own).map((key) => [key, Object.getOwnPropertyDescriptor(globalThis, key)]);
  for (const key of Object.keys(own)) Object.defineProperty(globalThis, key, { value: own[key], configurable: true, writable: true });
  try {
    return await fn((w, h) => (Object.assign(globalThis, { innerWidth: w, innerHeight: h }), [...heard].forEach((f) => f())));
  } finally {
    for (const [key, was] of kept) if (was) Object.defineProperty(globalThis, key, was); else delete globalThis[key];
  }
}
const WINDOWS = { "app-ipad": [1194, 834], "app-phone": [390, 844] };

// The body of a device's test, which its file registers.
export const everyStateDraws = (device) => (WINDOWS[device] ? (t) => inWindow(WINDOWS[device], () => drawStates(device, t)) : (t) => drawStates(device, t));

async function drawStates(device, t) {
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
}
