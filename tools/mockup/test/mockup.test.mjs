// The tests of the mockup's runtime, its states, its page and its server. They draw the sources of
// draft/mockup/ as they are, under jsdom: spec's container has no browser.

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { JSDOM } from "jsdom";
import { App, Clock, compileTemplate, parseSource } from "../runtime.mjs";
import { STATES, chain, reach } from "../states.mjs";
import { BOARDS, devicesOf, start, sourceLoader } from "../page.mjs";
import { FOLDERS, ROOT, createServer, fileOf, main, portOf, servedFiles } from "../serve.mjs";

const SOURCES = path.join(ROOT, "draft", "mockup");
const README = path.join(SOURCES, "README.md");
const readSource = async (name) => fs.readFileSync(path.join(SOURCES, `${name}.dc.html`), "utf8");

const page = (html = "") => new JSDOM(`<!doctype html><html><head></head><body><div id="frame"></div>${html}</body></html>`, { url: "http://127.0.0.1/tools/mockup/" });

// A source of its own, written in the test: the template, the class and its props.
const source = (template, code, props = "{}") => `<x-dc>\n<helmet><style>.x{}</style></helmet>\n${template}\n</x-dc>\n<script type="text/x-dc" data-dc-script data-props='${props}'>\n${code}\n</script>`;

async function mountOwn(files, name = "A", props = {}) {
  const dom = page();
  const doc = dom.window.document;
  const app = new App(doc, async (n) => {
    if (!Object.hasOwn(files, n)) throw new Error(`no ${n}`);
    return files[n];
  });
  const inst = await app.mount(name, doc.getElementById("frame"), props);
  return { dom, doc, app, inst, frame: doc.getElementById("frame") };
}

async function drawState(name, device) {
  const dom = page();
  const doc = dom.window.document;
  const app = new App(doc, readSource);
  await app.mount(BOARDS[device], doc.getElementById("frame"));
  app.settle();
  reach(app, app.find("Main")[0].comp, name);
  return { doc, app, frame: doc.getElementById("frame") };
}

// The names of the states in the table "Screens and states" of draft/mockup/README.md.
function readmeStates() {
  const text = fs.readFileSync(README, "utf8");
  const start = text.indexOf("## Screens and states");
  assert.ok(start >= 0, "the README has a section Screens and states");
  const section = text.slice(start, text.indexOf("\n## ", start + 1));
  return [...section.matchAll(/^\| `([a-z0-9-]+)` \|/gm)].map((m) => m[1]);
}

test("every state of the README is a state of states.mjs, and the other way round", () => {
  assert.deepEqual(readmeStates(), STATES.map((s) => s.name));
});

test("the lines of the sources the README cites open the parts it names", () => {
  const text = fs.readFileSync(README, "utf8");
  const cited = [...text.matchAll(/`([A-Z][A-Za-z0-9]*)\.dc\.html:(\d+)` — ([^|\n]+?) \|/g)];
  assert.ok(cited.filter((m) => m[1] === "Main").length > 10, "the README cites the parts of Main.dc.html by line");
  assert.ok(cited.some((m) => m[1] === "CognitiveMap"), "and those of CognitiveMap.dc.html");
  for (const [, file, n, words] of cited) {
    const line = fs.readFileSync(path.join(SOURCES, `${file}.dc.html`), "utf8").split("\n")[Number(n) - 1] || "";
    assert.match(line, /<!-- =+ /, `${file}:${n} opens a part of the template`);
    const head = line.replace(/^\s*<!-- =+ /, "").replace(/ =+ -->\s*$/, "");
    assert.ok(head.startsWith(words.trim()), `${file}:${n} opens «${words.trim()}»: ${head}`);
  }
});

for (const device of Object.keys(BOARDS)) {
  test(`every state draws on the ${device}: what it shows, and nothing left of the template`, async (t) => {
    for (const state of STATES.filter((s) => devicesOf(s).includes(device))) {
      await t.test(state.name, async () => {
        const { doc, app, frame } = await drawState(state.name, device);
        // Each state is a window of its own, closed once read: jsdom lets a closed window go only on a turn of the event loop,
        // which the steps, all microtasks, never give, so that without the turn the states of the three devices outgrow the heap.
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

test("the phone is Main.dc.html in Phone.dc.html, with its prop device", async () => {
  const { app, frame } = await drawState("home", "phone");
  const [main] = app.find("Main");
  assert.equal(main.comp.props.device, "phone");
  assert.equal(frame.querySelector("dc-import").style.display, "contents");
  assert.match(frame.innerHTML, /width: 390px/);
  const ipad = await drawState("home", "ipad");
  assert.equal(ipad.app.find("Main")[0].comp.props.device, "ipad", "the default of data-props");
});

test("a tap is the button's handler: Sign in with Google, then the invite code after its timer", async () => {
  const { app, frame, doc } = await drawState("signin", "ipad");
  const button = [...frame.querySelectorAll("button")].find((b) => b.textContent.includes("Sign in with Google"));
  button.dispatchEvent(new doc.defaultView.MouseEvent("click", { bubbles: true }));
  await Promise.resolve();
  assert.equal(app.find("Main")[0].comp.state.auth, "signing");
  app.settle();
  assert.match(frame.textContent, /Tap the boxes to paste the code/);
});

test("a chain of states starts at the first screen, and a state that is not there is an error", () => {
  assert.deepEqual(chain("home").map((s) => s.name), ["signin", "invite", "invite-filled", "agree", "agree-ticked", "owner", "owner-filled", "who", "home"]);
  assert.throws(() => chain("nowhere"), /no state nowhere/);
  for (const s of STATES) assert.ok(!s.from || STATES.some((x) => x.name === s.from), `${s.name}: from ${s.from}`);
  assert.equal(new Set(STATES.map((s) => s.name)).size, STATES.length, "the names are one each");
});

test("a card of Subjects opens its module page by About the module alone, and the page draws a block only where the module has data", async () => {
  const subjects = await drawState("subjects", "phone");
  const cards = [...subjects.frame.querySelectorAll("[data-card]")];
  assert.equal(cards.length, 3);
  for (const card of cards) {
    const names = [...card.querySelectorAll("button")].map((b) => b.textContent.trim());
    assert.ok(names.includes("About the module"), `${card.dataset.card}: About the module`);
    assert.ok(!card.querySelector("button[aria-label^='About '][data-tip]"), `${card.dataset.card}: no ⋯`);
  }
  const blocks = (d) => [...d.frame.querySelectorAll(".nt-mp-sec")].map((x) => x.getAttribute("aria-label"));
  const facts = (d) => [...d.frame.querySelectorAll(".nt-mp-cap")].map((x) => x.textContent);
  const buttons = (d) => [...d.frame.querySelectorAll(".nt-mp button")].map((b) => b.textContent.trim());
  const full = await drawState("module-page", "ipad");
  assert.deepEqual(blocks(full), ["About the module", "Example tasks", "What it teaches", "Information"]);
  assert.deepEqual(facts(full), ["Bands", "Skills", "Tasks", "Lessons", "For", "Language"]);
  assert.ok(full.frame.querySelector(".nt-mp-chips"), "the techniques");
  assert.ok(buttons(full).includes("Disconnect the module"));
  assert.ok(full.frame.querySelector(".ph-home > [role=region]").hasAttribute("inert"), "Subjects under the page is inert");
  assert.match(full.frame.querySelector(".nt-mp-tier li").textContent, /^Counting on, Mastered6 tasks$/, "a skill's state in words");
  const board = await drawState("module-page-connect", "ipad");
  assert.deepEqual(blocks(board), ["About the module", "Example tasks", "What it teaches", "Information"]);
  assert.deepEqual(facts(board), ["Skills", "Tasks", "For", "Language"], "one band and no lessons: no fact of them");
  assert.equal(board.frame.querySelector(".nt-mp-chips"), null, "no technique catalog");
  assert.ok(!buttons(board).includes("Disconnect the module") && buttons(board).includes("Connect"));
  assert.equal(board.frame.querySelector(".nt-mp-skill .nt-dots"), null, "no state before it is connected");
  const connected = await drawState("module-page-board", "ipad");
  assert.ok(!buttons(connected).includes("Skill map") && buttons(connected).includes("Disconnect the module"), "the check board has no map of its own");
  // Back by a swipe from the left edge; a swipe from elsewhere stays.
  const main = full.app.find("Main")[0].comp;
  const at = (x) => ({ clientX: x, currentTarget: { getBoundingClientRect: () => ({ left: 0 }) } });
  main.renderVals().hs.page.down(at(200));
  main.renderVals().hs.page.up(at(320));
  assert.equal(main.state.modPage, "Olympiad maths 1–6");
  main.renderVals().hs.page.down(at(8));
  main.renderVals().hs.page.up(at(120));
  assert.equal(main.state.modPage, null);
});

test("N of M mastered counts the skills time to review too, and the course's page says the course's own facts", async () => {
  const flat = (el) => el.textContent.replace(/\s+/g, " ");
  const home = await drawState("home", "ipad");
  assert.match(flat(home.frame), /17 of 45 mastered/, "Home's card: 14 mastered and 3 to review");
  const subjects = await drawState("subjects", "ipad");
  assert.match(flat(subjects.frame.querySelector("[data-card='Olympiad maths 1–6']")), /17 of 45 mastered · 6 in progress/);
  const map = await drawState("map", "ipad");
  assert.match(flat(map.frame), /12 of 12 mastered/, "a tier of the map: 11 mastered and 1 to review");
  const page = await drawState("module-page", "ipad");
  assert.match(flat(page.frame), /Mastered 17 of 45/);
  const course = await drawState("course-page", "ipad");
  const about = flat(course.frame.querySelector("section[aria-label='Information']"));
  for (const fact of ["Course", "Version", "Grades", "Explanation language"]) assert.ok(about.includes(fact), fact);
  for (const fact of ["Authors", "License"]) assert.ok(!about.includes(fact), `no ${fact}: a course has none`);
});

test("a skill with no tasks for the profile: grey with why on its map and its card, shut on the tile, and the skills after it open; the adult's map as before", async () => {
  const flat = (el) => el.textContent.replace(/\s+/g, " ").trim();
  const WHY = "Its tasks need the tutor, not open for this profile yet";
  for (const device of ["ipad", "phone"]) {
    const node = (d, name) => [...d.frame.querySelectorAll("button[aria-expanded]")].find((b) => (b.getAttribute("aria-label") || "").startsWith(name + ", "));
    const adult = await drawState("map", device);
    assert.equal(node(adult, "Enumeration").getAttribute("aria-label"), "Enumeration, In progress", device);
    assert.equal(node(adult, "Pigeonhole principle").getAttribute("aria-label"), "Pigeonhole principle, Locked", device);
    assert.ok(!flat(adult.frame).includes(WHY), `${device}: no line why on the adult's map`);

    const child = await drawState("later-map-no-tasks", device);
    assert.equal(node(child, "Enumeration").getAttribute("aria-label"), "Enumeration, Needs the tutor", device);
    for (const after of ["Pigeonhole principle", "Knights and liars", "Grid figures"]) assert.equal(node(child, after).getAttribute("aria-label"), after + ", Ready to start", `${device}: ${after}`);
    assert.equal(node(child, "Weighing and pouring").getAttribute("aria-label"), "Weighing and pouring, Locked", `${device}: Pigeonhole principle is not mastered`);
    const pills = [...child.frame.querySelectorAll("[role='listitem']")].map(flat);
    assert.ok(pills.includes("Needs the tutor1"), `${device}: the legend's pill and its count: ${pills}`);
    assert.equal(child.frame.querySelector("[role='listitem'] i[data-state='no-tasks']") !== null, true, `${device}: its square`);
    assert.equal(flat(child.frame.querySelector(".nt-map-why")), WHY, `${device}: the legend's line why`);

    const card = await drawState("later-map-no-tasks-skill", device);
    const dialog = card.frame.querySelector("[role='dialog'][aria-label='Enumeration']");
    assert.ok(flat(dialog).includes("Needs the tutor") && flat(dialog).includes(WHY), `${device}: the card's state and why`);
    assert.ok(![...dialog.querySelectorAll("button")].some((b) => flat(b) === "Practise"), `${device}: no Practise`);
    assert.ok(!flat(dialog).includes("Opens once"), `${device}: it waits for nothing`);

    const tile = await drawState("later-tasks-no-tasks", device);
    const chip = [...tile.frame.querySelectorAll("button.nt-pick-chip")].find((b) => b.textContent.trim() === "Enumeration");
    assert.ok(chip.disabled, `${device}: not to be chosen`);
    assert.equal(chip.getAttribute("aria-label"), "Enumeration, " + WHY, device);
    assert.equal(tile.frame.querySelectorAll(".nt-pick-why").length, 1, `${device}: why under its tier alone`);
    assert.ok(!([...tile.frame.querySelectorAll("button.nt-pick-chip")].find((b) => b.textContent.trim() === "Pigeonhole principle").disabled), `${device}: the skill after it to choose`);
  }
});

test("a mastered skill with no tasks for the profile keeps its state, and is chosen neither by Practise on its card nor on the tile", async () => {
  const flat = (el) => el.textContent.replace(/\s+/g, " ").trim();
  const WHY = "Its tasks need the tutor, not open for this profile yet";
  // The demo's data with Counting on, mastered, among Juniper's skills with no tasks.
  const DATA = "const NO_TUTOR = { juniper: { 'Olympiad maths 1–6': ['b7'] } };";
  const read = async (name) => {
    const text = await readSource(name);
    if (name !== "Main") return text;
    assert.ok(text.includes(DATA), "the demo's skills with no tasks");
    return text.replace(DATA, () => "const NO_TUTOR = { juniper: { 'Olympiad maths 1–6': ['b7', 'a1'] } };");
  };
  for (const device of ["ipad", "phone"]) {
    const dom = page();
    const doc = dom.window.document;
    const app = new App(doc, read);
    await app.mount(BOARDS[device], doc.getElementById("frame"));
    app.settle();
    const comp = app.find("Main")[0].comp;
    reach(app, comp, "later-map-no-tasks");
    const frame = doc.getElementById("frame");
    const node = [...frame.querySelectorAll("button[aria-expanded]")].find((b) => (b.getAttribute("aria-label") || "").startsWith("Counting on, "));
    assert.equal(node.getAttribute("aria-label"), "Counting on, Mastered", `${device}: it keeps its state`);
    comp.renderVals().hs.map.nodes.find((n) => n.name === "Counting on").pick();
    app.settle();
    const dialog = frame.querySelector("[role='dialog'][aria-label='Counting on']");
    assert.ok(flat(dialog).includes("Mastered") && flat(dialog).includes(WHY), `${device}: mastered, and why`);
    assert.ok(![...dialog.querySelectorAll("button")].some((b) => flat(b) === "Practise"), `${device}: no Practise`);

    comp.renderVals().hs.goHome();
    app.settle();
    comp.renderVals().mods[0].pickOpen();
    app.settle();
    const chip = [...frame.querySelectorAll("button.nt-pick-chip")].find((b) => b.textContent.trim() === "Counting on");
    assert.ok(chip.disabled, `${device}: not to be chosen on the tile`);
    assert.equal(chip.getAttribute("aria-label"), "Counting on, " + WHY, device);
    assert.equal(frame.querySelectorAll(".nt-pick-why").length, 2, `${device}: why under each of the two tiers`);
  }
});

test("an option tapped waits for its verdict in a ring: no card of reading, the others and Check taking no tap, till the verdict ends it", async () => {
  const { app, frame } = await drawState("module-task-option-checking", "ipad");
  const main = app.find("Main")[0].comp;
  const chips = () => [...frame.querySelectorAll(".ph-topt")];
  const [chosen, ...others] = chips();
  assert.equal(chosen.textContent, "12");
  assert.ok(chosen.classList.contains("checking"), "chosen, in its ring");
  assert.equal(chosen.getAttribute("aria-busy"), "true");
  assert.equal(chosen.getAttribute("aria-pressed"), "true");
  for (const o of others) {
    assert.ok(!o.classList.contains("checking") && !o.classList.contains("off"), `${o.textContent}: as it was, not greyed`);
    assert.equal(o.getAttribute("aria-busy"), "false");
  }
  assert.equal(frame.querySelector(".ph-topts [role=status]").textContent, "Checking your answer…");
  assert.equal(main.state.verdict, null, "no card, of reading or of a verdict");
  const check = [...frame.querySelectorAll("button")].find((b) => b.textContent === "Check");
  assert.equal(check.getAttribute("aria-disabled"), "true", "Check grey");
  main.renderVals().tr.opts[2].pick();
  main.renderVals().check();
  app.flush();
  assert.equal(main.state.optWait.o, "12", "another option takes no tap meanwhile");
  assert.equal(main.state.verdict, null, "nor Check");
  app.settle();
  assert.equal(main.state.verdict.title, "Not yet");
  assert.equal(main.state.optWait, null);
  assert.ok(chips()[0].classList.contains("wrong") && !chips()[0].classList.contains("checking"), "the verdict ends the ring");
  assert.equal(frame.querySelector(".ph-topts [role=status]").textContent, "");
  const [key] = Object.keys(main.state.chosen);
  assert.deepEqual(main.state.chosen[key], ["12"], "the option tapped meanwhile was not taken");
  // Stop of a question to the tutor sent before the tap leaves the check of the answer going.
  main.setState({ chatOpen: true, draft: "Why?" });
  main.renderVals().send();
  main.renderVals().tr.opts[2].pick();
  main.renderVals().stop();
  assert.equal(main.state.stopped, true, "Stop called the question off");
  app.settle();
  assert.equal(main.state.verdict.title, "Correct", "the check outlives Stop");
  assert.deepEqual(main.state.chosen[key], ["12", "10"]);
  // A verdict of a tap that is no longer waited for lands on nothing: the task left and opened anew.
  main.setState({ optWait: { k: key, o: "13" } });
  main.optionChecked({ key: "10", traps: {} }, key, "11");
  assert.deepEqual(main.state.optWait, { k: key, o: "13" });
  assert.deepEqual(main.state.chosen[key], ["12", "10"]);
});

test("a module's task on the phone reads at 16 px: its paper across the screen beside the tool bar, its chips as large, clear of the card and the row", async () => {
  const px = (v) => Number.parseFloat(v);
  // The phone's screen, and the room the verdict's card takes there at its tallest, an estimate: jsdom lays nothing out. The card
  // is its title, three lines of the tutor's words and a row of buttons under them, 16 px of gap above it.
  const W = 390, VH = 844, CARD = 180;
  const states = ["module-task", "module-task-options", "module-task-option-checking", "module-task-option-wrong", "module-task-option-correct"];
  for (const name of [...states, "module-choice-wrong", "module-choice-correct", "module-long"]) {
    const { app, frame } = await drawState(name, "phone");
    const v = app.find("Main")[0].comp.renderVals();
    assert.deepEqual([v.clip.left, v.clip.left + v.clip.w], [84, W - 16], `${name}: the paper 16 px off the tool bar, which ends at 68, and off the edge`);
    const prose = frame.querySelector(".ph-tprose");
    assert.equal(prose.style.fontSize, "16px", `${name}: the statement's letters`);
    const [, side] = prose.style.padding.split(" ").map(px);
    const ems = (v.clip.w - 2 * side) / 16;
    assert.ok(ems > 15.5 && ems < 17, `${name}: a column of 16 em, about 30 characters at half an em each, ${ems} em`);
    const pic = frame.querySelector(".ph-tpic");
    if (pic) assert.equal(Math.round(px(pic.getAttribute("width"))), Math.round(96 * 16 / 13), `${name}: the picture as the letters grew`);
    if (v.tr.reveal) assert.ok(v.tr.btnS >= 32, `${name}: the options' button 32 px at least`);
    if (v.tr.choice) {
      assert.equal(frame.querySelector(".ph-topts").style.fontSize, "16px", `${name}: the chips' letters as the statement's`);
      for (const chip of frame.querySelectorAll(".ph-topt")) assert.equal(chip.style.height, "44px", `${name}: ${chip.textContent} 44 high`);
    }
    if (v.vShow) assert.ok(v.tr.y + v.tr.h <= VH - v.vB - CARD, `${name}: the paper ends above the card, ${v.tr.y + v.tr.h}`);
  }
  // The options' button in the statement's proportion, as on the iPad, whose sizes stay.
  const ipad = (await drawState("module-task", "ipad")).app.find("Main")[0].comp.renderVals().tr;
  const phone = (await drawState("module-task", "phone")).app.find("Main")[0].comp.renderVals().tr;
  assert.deepEqual([ipad.pfs, ipad.btnS, ipad.w], [20.8, 39.2, 435]);
  assert.ok(Math.abs(phone.btnS / phone.optsFs - ipad.btnS / ipad.optsFs) < 0.05, "the button to the chips' letters");
  const open = (await drawState("module-task-options", "ipad")).app.find("Main")[0].comp.renderVals().tr;
  assert.deepEqual([open.optsFs, open.optsH, open.h], [16.3, 43.5, 218]);
});

test("an essay and a task of the check board on the phone read at 16 px too, on the paper of a module's task; the iPad's stay", async () => {
  const W = 390;
  const lines = (text) => { let n = 1, x = 0; for (const w of text.split(/\s+/)) { if (x && x + 1 + w.length > 30) { n++; x = w.length; } else x += (x ? 1 : 0) + w.length; } return n; };
  for (const name of ["board", "board-long", "essay-sheet", "essay-sheet-next"]) {
    const { app, frame } = await drawState(name, "phone");
    const v = app.find("Main")[0].comp.renderVals();
    assert.deepEqual([v.clip.left, v.clip.left + v.clip.w], [84, W - 16], `${name}: the paper 16 px off the tool bar and off the edge`);
    const prose = frame.querySelector(".ph-tprose");
    assert.equal(prose.style.fontSize, "16px", `${name}: the statement's letters`);
    assert.ok(v.clip.h >= lines(v.tr.proseText) * 16 * 1.4, `${name}: the paper holds the statement's lines`);
  }
  for (const [name, clip] of [["board", [435, 58]], ["board-long", [435, 117]], ["essay-sheet", [435, 174]]]) {
    const v = (await drawState(name, "ipad")).app.find("Main")[0].comp.renderVals();
    assert.deepEqual([v.clip.w, v.clip.h, v.clip.left, v.tr.pfs], [...clip, 366, 20.8], `${name}: the iPad's paper as it was`);
  }
});

test("the ring of an option checked pulses its opacity 0 → 1 → 0 in 1.2 s, begun at its peak, and only to whom motion is no harm", async () => {
  const helmet = (await readSource("Main")).replace(/\s+/g, " ");
  assert.match(helmet, /@keyframes phChecking\{0%,100%\{opacity:0\}50%\{opacity:1\}\}/);
  assert.match(helmet, /@media \(prefers-reduced-motion: no-preference\)\{\.ph-topt\.checking::after\{animation:phChecking 1\.2s ease-in-out -\.6s infinite\}\}/);
  assert.match(helmet, /\.ph-topt\.checking::after\{[^}]*inset:-\.4em;[^}]*border:\.2em solid #0071E3/, "3 px wide and 3 px off the edge at canvas's 15 px letters");
});

test("a source without its parts is an error that names it", () => {
  assert.throws(() => parseSource("<p></p>", "X"), /X: no <x-dc>/);
  assert.throws(() => parseSource("<x-dc></x-dc>", "X"), /X: no <script/);
  const src = parseSource(source('<dc-import name="B" hint-size="1px,1px"></dc-import>', "class Component {}", '{"page":{"default":"one"},"$preview":{"width":2}}'), "A");
  assert.deepEqual(src.defaults, { page: "one" });
  assert.deepEqual(src.preview, { width: 2 });
  assert.deepEqual(src.imports, ["B"]);
  assert.match(src.helmet, /\.x\{\}/);
  assert.ok(!src.template.includes("helmet"));
  const bare = parseSource('<x-dc><p></p></x-dc><script type="text/x-dc" data-dc-script>class Component {}</script>');
  assert.deepEqual(bare.defaults, {});
  assert.equal(bare.helmet, "");
});

test("a tag of the canvas the runtime does not know stops the drawing", () => {
  const doc = page().window.document;
  assert.throws(() => compileTemplate(doc, "<sc-else></sc-else>", "A"), /A: the runtime does not know <sc-else>/);
  assert.throws(() => compileTemplate(doc, "<div><dc-slot></dc-slot></div>"), /does not know <dc-slot>/);
});

test("values: text, attributes, booleans, aria-*, events, a field's value, sc-if and sc-for", async () => {
  const code = `class Component extends DCLogic {
    state = { on: true, n: 0, text: "hi", list: ["a", "b"] };
    renderVals() {
      const s = this.state;
      return { ...s, off: !s.on, nothing: null, fn: () => this.setState({ n: s.n + 1 }), type: (e) => this.setState({ text: e.target.value }),
        deep: { name: "deep" }, cls: s.on ? "on" : "", num: 2 };
    }
  }`;
  const tpl = `<div id="r" class="{{cls}}" data-n="{{n}}" data-t="{{on}}" data-f="{{off}}" aria-pressed="{{on}}" aria-checked="{{off}}" style="width: {{num}}px">
    <button id="b" onClick="{{fn}}" disabled="{{off}}" onKeyDown="{{nothing}}" onclick2="x">{{deep.name}} {{ true }} {{nothing}} {{fn}}</button>
    <input id="i" value="{{text}}" onChange="{{type}}">
    <sc-if value="{{on}}"><span id="if">shown</span></sc-if>
    <sc-for list="{{list}}" as="x"><i class="item">{{x}}</i></sc-for>
    <sc-for list="{{nothing}}" as="y"><b>never</b></sc-for>
    <svg viewBox="0 0 2 2"><path d="M0 0" /></svg>
  </div>`;
  const { frame, app, inst, doc } = await mountOwn({ A: source(tpl, code) });
  const r = frame.querySelector("#r");
  assert.equal(r.getAttribute("class"), "on");
  assert.equal(r.getAttribute("data-n"), "0");
  assert.equal(r.getAttribute("data-t"), "true");
  assert.equal(r.hasAttribute("data-f"), false, "false leaves an attribute out");
  assert.equal(r.getAttribute("aria-pressed"), "true");
  assert.equal(r.getAttribute("aria-checked"), "false", "aria-* says false");
  assert.equal(r.getAttribute("style"), "width: 2px");
  const b = frame.querySelector("#b");
  assert.equal(b.hasAttribute("disabled"), false);
  assert.equal(b.hasAttribute("onclick2"), false, "a literal on* is not a handler");
  assert.equal(b.textContent, "deep true  ");
  assert.equal(frame.querySelector("svg").namespaceURI, "http://www.w3.org/2000/svg");
  assert.equal(frame.querySelector("svg").getAttribute("viewBox"), "0 0 2 2");
  assert.deepEqual([...frame.querySelectorAll(".item")].map((e) => e.textContent), ["a", "b"]);
  assert.equal(frame.querySelector("b"), null);
  assert.ok(doc.head.querySelector("style"), "the helmet goes into the head");

  b.dispatchEvent(new doc.defaultView.MouseEvent("click"));
  app.flush();
  assert.equal(r.getAttribute("data-n"), "1");
  const input = frame.querySelector("#i");
  assert.equal(input.value, "hi");
  input.value = "typed";
  input.dispatchEvent(new doc.defaultView.Event("input"));
  app.flush();
  assert.equal(inst.comp.state.text, "typed", "onChange of a field fires as it is typed in");

  // An element keeps its identity when what comes before it goes, and loses a handler that goes.
  const item = frame.querySelectorAll(".item")[1];
  inst.comp.setState({ on: false, list: ["b2", "b"], fn: null });
  app.flush();
  assert.equal(frame.querySelector("#if"), null);
  assert.equal(frame.querySelectorAll(".item")[1], item);
  assert.equal(r.getAttribute("class"), "", "an empty string stays an attribute");
  assert.equal(b.hasAttribute("disabled"), true);
  assert.equal(r.getAttribute("aria-pressed"), "false");
  inst.comp.setState({ list: ["only"] });
  app.flush();
  assert.equal(frame.querySelectorAll(".item").length, 1);
  assert.deepEqual([...app.missing], []);
});

test("a path no value has is noted, and draws as nothing", async () => {
  const code = "class Component extends DCLogic { renderVals() { return { a: { b: 1, n: null }, s: 'xy' }; } }";
  const { frame, app } = await mountOwn({ A: source("<p>[{{nope.deep}}{{a.c}}{{a.n.x}}{{a.b}}{{s.length}}]</p><p title='{{also}}'></p>", code) });
  assert.equal(frame.querySelector("p").textContent, "[12]");
  assert.deepEqual([...app.missing].sort(), ["a.c", "a.n.x", "also", "nope.deep"]);
});

test("an import gets its props, is drawn again when they change, and is called back as it comes and goes", async () => {
  const B = source(
    `<b>{{label}}</b>`,
    `class Component extends DCLogic {
      componentDidMount() { globalThis.__log.push("mount " + this.props.page); }
      componentDidUpdate() { globalThis.__log.push("update " + this.props.page); }
      componentWillUnmount() { globalThis.__log.push("unmount"); }
      renderVals() { return { label: this.props.page + (this.props.bare ? "!" : "") }; }
    }`,
    '{"page":{"default":"one"}}',
  );
  const A = source(
    `<div><sc-if value="{{show}}"><dc-import name="B" page="{{page}}" bare="{{ true }}"></dc-import></sc-if><dc-import name="B" hint-size="1px,1px"></dc-import></div>`,
    `class Component extends DCLogic {
      state = { show: true, page: "two" };
      renderVals() { return this.state; }
    }`,
  );
  globalThis.__log = [];
  const { frame, app, inst } = await mountOwn({ A, B });
  assert.deepEqual([...frame.querySelectorAll("b")].map((e) => e.textContent), ["two!", "one"]);
  assert.equal(app.find("B").length, 2);
  inst.comp.setState({ page: "three" });
  app.flush();
  assert.deepEqual([...frame.querySelectorAll("b")].map((e) => e.textContent), ["three!", "one"]);
  inst.comp.setState({ show: false });
  app.flush();
  assert.equal(app.find("B").length, 1);
  assert.deepEqual(globalThis.__log, ["mount two", "mount one", "update three", "unmount"]);
  delete globalThis.__log;
});

test("a step reaches a component inside an import by the values of its renderVals", async () => {
  const B = source(
    `<b>{{label}}</b>`,
    `class Component extends DCLogic {
      state = { n: 0 };
      renderVals() { return { label: this.props.page + this.state.n, bump: () => this.setState({ n: this.state.n + 1 }) }; }
    }`,
  );
  const A = source(`<div><dc-import name="B" page="p"></dc-import><dc-import name="B" page="q"></dc-import></div>`, "class Component extends DCLogic { renderVals() { return {}; } }");
  const { frame, app } = await mountOwn({ A, B });
  assert.equal(app.vals("B").label, "p0", "the first instance");
  app.vals("B").bump();
  app.flush();
  assert.deepEqual([...frame.querySelectorAll("b")].map((e) => e.textContent), ["p1", "q0"]);
  assert.throws(() => app.vals("C"), /no C is drawn/);
});

test("the cognitive map: Main.dc.html opens it from its place, with the device; its shapes while it is read; a skill's pop-over and the legend hang on the iPad and are sheets on the phone", async () => {
  const flat = (el) => el.textContent.replace(/\s+/g, " ");
  for (const device of ["ipad", "phone"]) {
    const cog = await drawState("cog", device);
    const [map] = cog.app.find("CognitiveMap");
    assert.equal(map.comp.props.device, device);
    assert.equal(cog.frame.querySelector("nav.nt-nav [aria-current=page]").textContent.trim(), "Cognitive map");
    assert.equal(cog.frame.querySelector(".cm").className, device === "phone" ? "cm cm-phone" : "cm cm-pad");
    const areas = [...cog.frame.querySelectorAll(".cm-area")].map((a) => a.getAttribute("aria-label"));
    assert.deepEqual(areas, ["Logic and reasoning", "Numbers and counting", "Space and shapes", "Language and speech", "Strategy", "Creativity"]);
    assert.equal(cog.frame.querySelectorAll(".cm-cell").length, 66, "every skill a cell");
    assert.match(flat(cog.frame.querySelector(".cm-goal")), /1 Logic and reasoning 5 of 13 2 Perspective 3 steps/);
    assert.equal(/Next: Truth and lies · Goal 1 · Olympiad maths/.test(flat(cog.frame)), device === "phone", "the preview's first skill in the goal's card, on the phone alone");
    assert.equal(cog.frame.querySelector(".cm-next") === null, device === "phone", "Next by the tabs, on the iPad alone");
    const perspective = cog.frame.querySelector(".cm-cell[aria-label^='Perspective']");
    assert.equal(perspective.getAttribute("aria-label"), "Perspective — Locked, goal 2");
    assert.ok(perspective.querySelector(".cm-star"), "the goal's skill has its star");
    assert.equal(cog.frame.querySelector(".cm-cell[aria-label^='Light and shade']").getAttribute("aria-label"), "Light and shade — Ready to start, on the path to the goal");
    assert.ok(cog.frame.querySelector(".cm-cell[aria-label^='Times tables'] .cm-diamond"), "an anchor skill has its diamond");

    const loading = await drawState("cog-loading", device);
    const busy = loading.frame.querySelector("[aria-busy=true]");
    assert.ok(busy.querySelector("[role=status]"), "a status says it is read");
    assert.equal(loading.frame.querySelectorAll(".cm-area").length, 6, "the six areas' cards as shapes, where the map will stand");
    assert.equal(loading.frame.querySelectorAll(".cm-area .cm-cell").length, 66, "as many cells as the map draws");
    assert.equal(loading.frame.querySelectorAll(".cm-area button").length, 0, "no cell to tap");
    assert.ok(!flat(loading.frame).includes("mastered"), "nothing of the data stands");

    const skill = await drawState("cog-skill", device);
    const pop = skill.frame.querySelector(".cm-pop[role=dialog]");
    assert.equal(pop.getAttribute("aria-label"), "Endgame");
    assert.equal(pop.closest(".cm-area").getAttribute("aria-label"), "Strategy", "it hangs in its area's card");
    assert.equal(pop.className, device === "phone" ? "cm-pop" : "cm-pop cm-skpop cm-skpop-r cm-skpop-up", "over the other column, from the last row's bottom");
    assert.deepEqual([...pop.querySelectorAll(".cm-step-n")].map((e) => e.textContent), ["Captures", "Two moves ahead", "Exchanges"]);
    assert.ok(skill.frame.querySelector(".cm-cell[aria-label^='Endgame']").getAttribute("aria-expanded") === "true");
    assert.ok(skill.frame.querySelector(".cm-scrim"));
    skill.app.vals("CognitiveMap").s.path[0].pick();
    skill.app.flush();
    assert.equal(skill.frame.querySelector(".cm-pop[role=dialog]").getAttribute("aria-label"), "Captures", "a step opens its own skill");
    skill.app.vals("CognitiveMap").closePop();
    skill.app.flush();
    assert.equal(skill.frame.querySelector(".cm-pop"), null);

    const legend = await drawState("cog-legend", device);
    const lpop = legend.frame.querySelector(".cm-legend");
    assert.equal(lpop.closest(".cm-anchor").querySelector(".cm-q").getAttribute("aria-expanded"), "true");
    assert.equal([...lpop.querySelectorAll(".cm-leg-row")].length, 11, "six states and marks, the marks of the goal, the anchor and the gap of a tier");
    assert.match(lpop.textContent, /A gap — the next tier/, "the key's word");
    assert.equal(!!lpop.querySelector(".cm-x"), device === "phone", "a sheet closes by its button, a pop-over by a tap outside");
  }
});

test("the preview of the goal, in Next and in the sheet, in every state of the map: at most five skills toward the goal, each once, each its item and module, and nothing of reviews or outside the goal", async () => {
  const MODULES = ["Olympiad maths", "Chess", "Spanish A1", "Short essays", "Drawing"];
  const gone = /Outside the goal|Due for review|Suggested by the tutor|as the tutor suggests/;
  for (const device of ["ipad", "phone"]) {
    for (const state of STATES.filter((s) => /^(later-)?cog/.test(s.name))) {
      const drawn = await drawState(state.name, device);
      const map = drawn.app.vals("CognitiveMap");
      const goals = map.goalChips.length;
      for (const [which, rows, items] of [["Next", map.queue, goals], ["the preview", map.preview, map.draftRows.length]]) {
        const at = `${state.name} on the ${device}, ${which}`;
        assert.ok(rows.length <= 5, `${at}: at most five`);
        assert.equal(new Set(rows.map((r) => r.n)).size, rows.length, `${at}: each skill once`);
        for (const r of rows) {
          const m = /^Goal (\d) · (.+)$/.exec(r.why);
          assert.ok(m && Number(m[1]) >= 1 && Number(m[1]) <= items && MODULES.includes(m[2]), `${at}: ${r.n} names its item and module: ${r.why}`);
        }
        if (!items) assert.equal(rows.length, 0, `${at}: with no goal, no list`);
      }
      for (const el of drawn.frame.querySelectorAll(".cm-queue, .cm-preview, .cm-next-row")) assert.ok(!gone.test(el.textContent), `${state.name} on the ${device}: ${el.textContent}`);
      drawn.doc.defaultView.close();
    }
  }
});

test("the goal for the tutor: Next and the sheet's preview give the skills toward the goal by the turns of its items, the sheet keeps its draft until Save, and ★ of a skill's pop-over adds a skill or, to a goal of three, opens the sheet", async () => {
  const flat = (el) => el.textContent.replace(/\s+/g, " ").trim();
  const whys = (rows) => rows.map((r) => r.why);
  for (const device of ["ipad", "phone"]) {
    const next = await drawState("cog-next", device);
    const qpop = next.frame.querySelector(".cm-queue[role=dialog]");
    assert.ok(qpop.closest(".cm-next-anchor"), "it hangs from Next's place");
    assert.equal(next.frame.querySelector(device === "phone" ? ".cm-next-row" : ".cm-next").getAttribute("aria-expanded"), "true", "on the phone the goal's card opens it");
    assert.deepEqual([...qpop.querySelectorAll(".cm-qi-n")].map((e) => e.textContent), ["Truth and lies", "Light and shade", "Euler circles", "Fractions", "Trying every case"]);
    assert.deepEqual([...qpop.querySelectorAll(".cm-qi-why")].map((e) => e.textContent), ["Goal 1 · Olympiad maths", "Goal 2 · Drawing", "Goal 1 · Olympiad maths", "Goal 2 · Olympiad maths", "Goal 1 · Olympiad maths"], "two items by turns, [1, 2], each skill its item and module");
    assert.match(flat(qpop), /By the goal: Logic and reasoning, ★ Perspective/, "each item by its full name");
    assert.match(flat(qpop), /Two tasks of three lead to the goal, the third goes to the subjects in turn; a subject new to the profile first finds its level\./, "the engine's rule of two of three");
    assert.equal(flat(qpop.querySelector(".cm-go")), "Start", "Start names no skill: the choice across the modules may give another");
    assert.match(flat(qpop), /Start chooses across all subjects and may begin with another skill\./);
    assert.equal(qpop.querySelector(".cm-go-2, .cm-empty"), null, "with a goal, no Set a goal and no line in place of the list");
    assert.equal(!!qpop.querySelector(".cm-x"), device === "phone", "a sheet on the phone, closed by its button");
    next.app.vals("CognitiveMap").queue[1].pick();
    next.app.flush();
    assert.equal(next.frame.querySelector(".cm-queue"), null, "a step closes Next");
    assert.equal(next.frame.querySelector(".cm-pop[role=dialog]").getAttribute("aria-label"), "Light and shade", "and opens its skill's pop-over");

    const sheet = await drawState("cog-goal-sheet", device);
    const map = () => sheet.app.vals("CognitiveMap");
    const dlg = () => sheet.frame.querySelector(".cm-sheet[role=dialog]");
    const tap = (fn) => (fn(), sheet.app.flush());
    assert.equal(dlg().getAttribute("aria-modal"), "true");
    assert.equal(sheet.frame.querySelector(".cm-change").getAttribute("aria-expanded"), "true");
    assert.match(flat(dlg()), /In the goal · 2 of 3/);
    assert.deepEqual([...dlg().querySelectorAll(".cm-item-n")].map((e) => e.textContent), ["Logic and reasoning", "Perspective"]);
    assert.ok(dlg().querySelector("button[aria-label='Move “Logic and reasoning” up']").disabled, "the first goes no higher");
    assert.deepEqual([...dlg().querySelectorAll(".cm-tgl[aria-pressed=true]")].map((e) => e.getAttribute("aria-label")), ["Logic and reasoning, goal 1, 5 of 13 mastered"]);
    assert.deepEqual(map().results.map((r) => r.n), ["Endgame", "Divisors", "Past tense"], "suggestions a few steps from what is mastered");
    const up = map().draftRows[1].up;
    tap(() => (up(), up()));
    assert.deepEqual(map().draftRows.map((r) => r.n), ["Perspective", "Logic and reasoning"], "a second tap before the drawing moves the item, not its old place");
    assert.deepEqual(whys(map().preview).slice(0, 2), ["Goal 1 · Drawing", "Goal 2 · Olympiad maths"], "the preview follows the draft at once");
    for (const [typed, says] of [["persp", "Already in the goal"], ["times", "Mastered already"], ["opinion", "Feedback by criteria: no goal"], ["xyz", "Nothing found"]]) {
      tap(() => map().onQ({ target: { value: typed } }));
      assert.equal(map().resTitle, says, typed);
    }
    tap(() => map().onQ({ target: { value: "endg" } }));
    assert.deepEqual(map().results.map((r) => r.n), ["Endgame"], "the search by name");
    tap(() => map().results[0].add());
    assert.match(flat(dlg()), /In the goal · 3 of 3/);
    assert.deepEqual(map().preview.map((r) => r.n + " · " + r.why), ["Light and shade · Goal 1 · Drawing", "Truth and lies · Goal 2 · Olympiad maths", "Fractions · Goal 1 · Olympiad maths", "Captures · Goal 3 · Chess", "Euler circles · Goal 2 · Olympiad maths"], "three items by turns, [1, 2, 1, 3]");
    assert.equal(dlg().querySelectorAll(".cm-tgl:disabled").length, 5, "a full goal takes no fourth area");
    tap(() => map().onQ({ target: { value: "frac" } }));
    assert.ok(dlg().querySelector(".cm-add").disabled, "nor a fourth skill");
    tap(() => map().draftRows[2].rm());
    assert.deepEqual(map().draftRows.map((r) => r.n), ["Perspective", "Logic and reasoning"]);
    tap(() => map().cancelSheet());
    assert.equal(dlg(), null);
    assert.deepEqual(map().goalChips.map((g) => g.n), ["Logic and reasoning", "Perspective"], "Cancel keeps the goal saved");
    tap(() => map().openSheet());
    assert.equal(map().q, "", "the sheet opens anew");
    tap(() => map().draftRows[1].up());
    tap(() => map().saveSheet());
    assert.deepEqual(map().goalChips.map((g) => g.k + " " + g.n), ["1 Perspective", "2 Logic and reasoning"], "Save keeps the order");

    const goal = await drawState("cog-goal", device);
    assert.deepEqual(goal.app.vals("CognitiveMap").goalChips.map((g) => g.k + " " + g.n), ["1 Logic and reasoning", "2 Perspective", "3 Language and speech"]);
    assert.equal(goal.frame.querySelector(".cm-area[aria-label='Language and speech'] .cm-ini-goal").textContent, "3", "the area numbered by its place");
    assert.deepEqual(whys(goal.app.vals("CognitiveMap").queue).slice(0, 4), ["Goal 1 · Olympiad maths", "Goal 2 · Drawing", "Goal 1 · Olympiad maths", "Goal 3 · Spanish A1"], "[1, 2, 1, 3]");

    const none = await drawState("cog-goal-none", device);
    assert.equal(none.frame.querySelector(".cm-change").textContent.trim(), "Set a goal");
    assert.equal(none.frame.querySelectorAll(".cm-ini-goal, .cm-star").length, 0, "no area numbered, no skill starred");
    assert.deepEqual(none.app.vals("CognitiveMap").queue, [], "with no goal, no skill toward it");
    assert.equal(device === "phone" && flat(none.frame.querySelector(".cm-next-row")), device === "phone" && "Next: Every subject evenly", "the card's row stands, with no skill");

    const nextNone = await drawState("cog-next-none", device);
    const npop = nextNone.frame.querySelector(".cm-queue[role=dialog]");
    assert.equal(npop.querySelectorAll(".cm-qi").length, 0, "no list");
    assert.equal(npop.querySelector(".cm-pop-sub"), null, "no goal to name");
    assert.equal(flat(npop.querySelector(".cm-empty")), "No goal — the tutor leads every subject evenly.");
    assert.deepEqual([...npop.querySelectorAll(".cm-q-acts button")].map(flat), ["Start", "Set a goal"]);
    assert.match(flat(npop), /Start chooses across all subjects\. Reviews and probes come in their own time\./);
    assert.ok(!/Two tasks of three/.test(flat(npop)), "no rule of the goal with no goal");
    nextNone.app.vals("CognitiveMap").openSheet();
    nextNone.app.flush();
    assert.ok(nextNone.frame.querySelector(".cm-sheet[role=dialog]"), "Set a goal opens the sheet");
    assert.equal(nextNone.frame.querySelector(".cm-queue"), null, "and Next shuts");

    // A goal whose items lead to no skill, its skill mastered: no list, no rule of two of three, the modules take every turn.
    const led = await drawState("cog", device);
    led.app.find("CognitiveMap")[0].comp.setState({ goals: ["s:Shapes"] });
    led.app.flush();
    led.app.vals("CognitiveMap").toggleNext();
    led.app.flush();
    const lpop = led.frame.querySelector(".cm-queue[role=dialog]");
    assert.equal(lpop.querySelectorAll(".cm-qi").length, 0);
    assert.equal(flat(lpop.querySelector(".cm-empty")), "No skill leads to the goal now: the tutor leads every subject evenly.");
    assert.ok(!/Two tasks of three/.test(flat(lpop)), "no rule of the goal over no list");
    assert.deepEqual([...lpop.querySelectorAll(".cm-q-acts button")].map(flat), ["Start"], "Set a goal only with no goal");
    led.app.vals("CognitiveMap").openSheet();
    led.app.flush();
    const lpv = led.frame.querySelector(".cm-preview");
    assert.equal(flat(lpv.querySelector(".cm-empty")), "No skill leads to this goal now: the tutor will lead every subject evenly.");
    assert.ok(!/Two tasks of three/.test(flat(lpv)));

    const emptied = await drawState("cog-goal-sheet-empty", device);
    const epv = emptied.frame.querySelector(".cm-preview");
    assert.equal(epv.querySelectorAll(".cm-qi").length, 0, "an empty draft, an empty preview");
    assert.equal(flat(epv.querySelector(".cm-empty")), "With no goal the tutor leads every subject evenly: no skill comes first.");
    assert.ok(!/Two tasks of three/.test(flat(epv)), "no rule of the goal with no draft");
    assert.deepEqual(emptied.app.vals("CognitiveMap").goalChips.map((g) => g.n), ["Logic and reasoning", "Perspective"], "the goal saved stands until Save");

    const star = await drawState("cog-skill-goal", device);
    const smap = () => star.app.vals("CognitiveMap");
    const spop = () => star.frame.querySelector(".cm-pop[role=dialog]");
    assert.match(flat(spop()), /Goal 3/);
    assert.equal(spop().querySelector(".cm-goal-go").textContent, "★ Remove from the goal", "its words say what a tap does");
    assert.ok(star.frame.querySelector(".cm-cell[aria-label^='Endgame'] .cm-star"), "the cell takes its star");
    assert.match(flat(star.frame.querySelector(".cm-goal")), /3 Endgame 4 steps/);
    const divisors = smap().areas.find((a) => a.name === "Numbers and counting").cells.find((c) => c.name === "Divisors");
    divisors.pick();
    star.app.flush();
    assert.equal(smap().s.gText, "The goal is full — change");
    assert.equal(spop().querySelector(".cm-goal-go").getAttribute("aria-haspopup"), "dialog", "it opens the sheet");
    smap().s.toggleGoal();
    star.app.flush();
    assert.ok(star.frame.querySelector(".cm-sheet"), "a fourth item opens the sheet");
    assert.equal(smap().q, "Divisors", "its search on the skill");
    assert.ok(star.frame.querySelector(".cm-add").disabled, "which waits for a place");
    smap().cancelSheet();
    star.app.flush();
    smap().areas.find((a) => a.name === "Strategy").cells.find((c) => c.name === "Endgame").pick();
    star.app.flush();
    smap().s.toggleGoal();
    star.app.flush();
    assert.deepEqual(smap().goalChips.map((g) => g.n), ["Logic and reasoning", "Perspective"], "★ again takes it out");
    smap().areas.find((a) => a.name === "Numbers and counting").cells.find((c) => c.name === "Times tables").pick();
    star.app.flush();
    assert.equal(spop().querySelector(".cm-goal-go"), null, "a skill mastered is no goal");
    smap().areas.find((a) => a.name === "Language and speech").cells.find((c) => c.name === "Opinion essay").pick();
    star.app.flush();
    assert.equal(spop().querySelector(".cm-goal-go"), null, "nor one with a rubric");

    const loading = await drawState("cog-loading", device);
    const lmap = loading.app.vals("CognitiveMap");
    assert.equal(loading.frame.querySelector(".cm-change").getAttribute("aria-disabled"), "true");
    lmap.openSheet();
    lmap.toggleNext();
    loading.app.flush();
    assert.equal(loading.frame.querySelector(".cm-sheet, .cm-queue"), null, "while the map is read, Change and Next take no tap");
  }
});

test("an item of the goal that leads to no skill: its chip and its row say so and why, and its turn goes to the next item in Next and the preview", async () => {
  const flat = (el) => el.textContent.replace(/\s+/g, " ").trim();
  const items = (rows) => rows.map((r) => /^Goal (\d)/.exec(r.why)[1]);
  for (const device of ["ipad", "phone"]) {
    const at = await drawState("cog-goal-mastered", device);
    const chips = [...at.frame.querySelectorAll(".cm-goal .cm-chip")];
    assert.deepEqual(chips.map(flat), ["1 Symmetry mastered · no skill now", "2 Logic and reasoning 5 of 13", "3 Perspective 3 steps"], "the item stays where it was set, and says why it gives nothing");
    assert.deepEqual(chips.map((c) => c.classList.contains("cm-chip-none")), [true, false, false], "framed as an empty place, it alone");
    assert.deepEqual(items(at.app.vals("CognitiveMap").queue), ["2", "3", "2", "3", "2"], "its turn goes to the next item");
    if (device === "phone") assert.equal(flat(at.frame.querySelector(".cm-next-row")), "Next: Truth and lies · Goal 2 · Olympiad maths");
    at.doc.defaultView.close();

    const next = await drawState("cog-goal-mastered-next", device);
    const fine = [...next.frame.querySelectorAll(".cm-queue .cm-fine")].map(flat);
    assert.deepEqual(fine.slice(0, 2), ["Goal 1 leads to no skill now: its turn goes to the next item.", "Two tasks of three lead to the goal, the third goes to the subjects in turn; a subject new to the profile first finds its level."]);
    assert.equal(next.frame.querySelectorAll(".cm-queue .cm-qi").length, 5);
    next.doc.defaultView.close();

    const sheet = await drawState("cog-goal-mastered-sheet", device);
    const rows = [...sheet.frame.querySelectorAll(".cm-sheet .cm-item")];
    assert.deepEqual(rows.map((r) => r.classList.contains("cm-item-none")), [true, false, false]);
    assert.equal(flat(rows[0].querySelector(".cm-item-sub")), "Skill · Space and shapes · mastered");
    assert.equal(flat(rows[0].querySelector(".cm-item-why")), "Leads to no skill now: its turn goes to the next item.");
    assert.equal(sheet.frame.querySelectorAll(".cm-item-why").length, 1, "the other items say nothing of it");
    assert.deepEqual(items(sheet.app.vals("CognitiveMap").preview), ["2", "3", "2", "3", "2"], "the preview too");
    assert.match(flat(sheet.frame.querySelector(".cm-preview")), /Goal 1 leads to no skill now: its turn goes to the next item\./);
    const comp = sheet.app.find("CognitiveMap")[0].comp;
    const tap = (fn) => (fn(), sheet.app.flush());
    tap(() => sheet.app.vals("CognitiveMap").draftRows[2].rm());
    tap(() => sheet.app.vals("CognitiveMap").draftRows[1].rm());
    assert.equal(sheet.frame.querySelectorAll(".cm-preview .cm-qi").length, 0, "a draft whose items all give none: no list");
    assert.equal(flat(sheet.frame.querySelector(".cm-preview .cm-empty")), "No skill leads to this goal now: the tutor will lead every subject evenly.");
    assert.ok(!/leads to no skill now: its turn/.test(flat(sheet.frame.querySelector(".cm-preview"))), "and no turn to pass on");

    // An area all mastered or closed, and on a child's map a skill whose tasks the tutor alone reads.
    tap(() => sheet.app.vals("CognitiveMap").cancelSheet());
    comp.data()[5].sk.forEach((k) => { if (k.st !== "C") k.st = "M"; });
    tap(() => comp.setState({ goals: ["a:5", "a:0"] }));
    assert.deepEqual(sheet.app.vals("CognitiveMap").goalChips.map((g) => g.meta), ["all mastered · no skill now", "5 of 13"]);
    sheet.doc.defaultView.close();
    const kid = await drawState("later-cog", device);
    kid.app.find("CognitiveMap")[0].comp.setState({ goals: ["s:Rounding", "a:0"] });
    kid.app.flush();
    assert.deepEqual(kid.app.vals("CognitiveMap").goalChips.map((g) => g.meta), ["needs the tutor · no skill now", "5 of 13"]);
    kid.app.find("CognitiveMap")[0].comp.openSheet();
    kid.app.flush();
    assert.equal(kid.app.vals("CognitiveMap").draftRows[0].sub, "Skill · Numbers and counting · needs the tutor", "its row gives the same reason, no steps to it");
    kid.doc.defaultView.close();
  }
});

test("Start of Next begins a task that names the goal's item it is toward: by its number while the goal holds it, alone after, and the same on a child's map; a task begun otherwise names none", async () => {
  // The item stands on the sign over the task: the top bar of a task shows Back alone, its title and the line under it hidden.
  const sub = (w) => {
    const hidden = [...w.frame.querySelectorAll(".ph-backonly > div")].map((d) => d.textContent).join(" ");
    const sign = w.frame.querySelector(".ph-tsign").textContent.replace(/\s+/g, " ").trim();
    assert.match(sign, /^Task of the module/);
    const item = sign.replace(/^Task of the module( · )?/, "");
    if (item) assert.ok(!hidden.includes(item), "nothing of it in what the screen hides");
    return item;
  };
  for (const device of ["ipad", "phone"]) {
    const logic = "Logic and reasoning";
    const task = await drawState("goal-task", device);
    assert.equal(task.frame.querySelector("button[aria-label='Back to the map']")?.getAttribute("data-tip"), "Back to the map", "the back of a task begun on the map");
    assert.match(task.frame.querySelector(".ph-ttl").textContent, /Olympiad maths 1–6/, "a task of the module, on its sheet");
    assert.equal(sub(task), "Goal 1 · " + logic, "the item of the preview's first skill, by its number");
    task.app.find("Main")[0].comp.back();
    task.app.settle();
    assert.ok(task.frame.querySelector(".cm-goal"), "Back leads to the map it began from");
    task.doc.defaultView.close();
    const gone = await drawState("goal-task-gone", device);
    assert.equal(sub(gone), logic, "the item alone once the goal holds it no more");
    gone.doc.defaultView.close();
    const own = await drawState("module-task", device);
    assert.equal(sub(own), "", "Solve of the module's tile names no item");
    own.doc.defaultView.close();
    const none = await drawState("cog-next-none", device);
    none.app.vals("CognitiveMap").start();
    none.app.settle();
    assert.equal(sub(none), "", "with no goal, no item");
    none.doc.defaultView.close();

    const adult = await drawState("cog-next", device);
    const kid = await drawState("later-cog", device);
    kid.app.vals("CognitiveMap").toggleNext();
    kid.app.flush();
    const of = (w) => w.app.vals("CognitiveMap");
    assert.deepEqual(of(kid).goalChips.map((g) => g.k + " " + g.n), of(adult).goalChips.map((g) => g.k + " " + g.n), "a child's goal, numbered as an adult's");
    const adultItem = new Map(of(adult).queue.map((q) => [q.n, q.why]));
    for (const q of of(kid).queue) {
      assert.match(q.why, /^Goal \d · /, "of the reasons, a child sees the goal's alone");
      if (adultItem.has(q.n)) assert.equal(q.why, adultItem.get(q.n), `${q.n}: the same item as on an adult's map`);
    }
    for (const w of [adult, kid]) {
      of(w).start();
      w.app.settle();
      assert.equal(sub(w), "Goal 1 · " + logic, "Start of either names the same item");
      w.doc.defaultView.close();
    }
  }
});

test("the cognitive map as app draws it: a skill not assessed counted nowhere, the map of subjects none of which is on it, and the areas by their full titles", async () => {
  const flat = (el) => el.textContent.replace(/\s+/g, " ").trim();
  for (const device of ["ipad", "phone"]) {
    const cog = await drawState("cog", device);
    const before = { sum: flat(cog.frame.querySelector(".cm-sum")), heads: [...cog.frame.querySelectorAll(".cm-area-head")].map(flat), bars: [...cog.frame.querySelectorAll(".cm-bar")].map((b) => b.innerHTML) };
    cog.doc.defaultView.close();
    const un = await drawState("cog-not-assessed", device);
    const cell = un.frame.querySelector(".cm-cell[aria-label^='Sketching from life']");
    assert.equal(cell.getAttribute("aria-label"), "Sketching from life — Not assessed");
    assert.equal(cell.closest(".cm-area").getAttribute("aria-label"), "Creativity", "a new skill of Drawing, in Creativity");
    assert.match(cell.querySelector(".cm-sq").getAttribute("style"), /background: #FFFFFF; color: #636366; border: 1px solid #8E8E93/, "white, framed as skill-map frames it, 3:1 on the card");
    assert.equal(un.frame.querySelectorAll(".cm-cell").length, 67);
    assert.deepEqual({ sum: flat(un.frame.querySelector(".cm-sum")), heads: [...un.frame.querySelectorAll(".cm-area-head")].map(flat), bars: [...un.frame.querySelectorAll(".cm-bar")].map((b) => b.innerHTML) }, before, "counted in no heading, no bar and no line");
    un.app.vals("CognitiveMap").areas[5].cells.find((c) => c.name === "Sketching from life").pick();
    un.app.flush();
    const pop = un.frame.querySelector(".cm-pop[role=dialog]");
    assert.match(flat(pop), /Not assessed: its tasks give no verdict, so nothing counts it mastered\./);
    assert.equal(pop.querySelector(".cm-goal-go"), null, "no ★: it is no goal");
    un.doc.defaultView.close();
    const leg = await drawState("cog-not-assessed-legend", device);
    const rows = [...leg.frame.querySelectorAll(".cm-legend .cm-leg-row")].map(flat);
    const legU = [...leg.frame.querySelectorAll(".cm-legend .cm-leg-row")].find((r) => flat(r) === "Not assessed");
    assert.match(legU.querySelector(".cm-leg-sq").getAttribute("style"), /border: 1px solid #8E8E93/, "the legend's cell framed alike");
    assert.deepEqual(rows.slice(0, 7), ["Mastered", "Time to review", "In progress", "Ready to start", "Locked", "Feedback by criteria", "Not assessed"], "the states, then the marks, as app's legend");
    leg.doc.defaultView.close();
    const plain = await drawState("cog-legend", device);
    assert.ok(![...plain.frame.querySelectorAll(".cm-legend .cm-leg-row")].some((r) => flat(r) === "Not assessed"), "only where the map has one");
    const q = plain.frame.querySelector(".cm-q");
    assert.equal(q.getAttribute("aria-label"), "What do the colours and marks mean?", "its name ends in the ? it shows");
    assert.equal(q.getAttribute("data-tip"), "What do the colours and marks mean?");
    assert.equal(plain.frame.querySelector(".cm-legend").getAttribute("aria-label"), "What the colours and marks mean");
    plain.doc.defaultView.close();

    const none = await drawState("cog-none", device);
    const card = none.frame.querySelector(".cm-prog-empty");
    assert.match(flat(card), /^No skills on the map yet The subjects connected have no skills the map can show now\. .* Open Subjects$/);
    for (const sel of [".cm-tabs", ".cm-goal", ".cm-areas", ".cm-key"]) assert.equal(none.frame.querySelector(sel), null, `no ${sel}`);
    none.doc.defaultView.close();

    const sheet = await drawState("cog-goal-sheet", device);
    assert.deepEqual([...sheet.frame.querySelectorAll(".cm-tgl-n")].map((e) => e.textContent), ["Logic and reasoning", "Numbers and counting", "Space and shapes", "Language and speech", "Strategy", "Creativity"], "no short names");
    assert.ok([...sheet.frame.querySelectorAll(".cm-res-sub")].every((e) => /(Strategy|Numbers and counting|Language and speech) · /.test(e.textContent)), "a suggestion's area in full");
    sheet.doc.defaultView.close();

    const star = await drawState("cog-skill-goal", device);
    const acts = star.frame.querySelector(".cm-pop[role=dialog] .cm-acts");
    assert.deepEqual([...acts.children].map(flat), ["Locked for now", "★ Remove from the goal"], "the practice, then the star under it");
    star.doc.defaultView.close();
  }
});

test("Next as app has it: its preview read, failed, leading nowhere; Start where the engine chose nothing, or while a task begun on the map is open; and on a child's map no Set a goal", async () => {
  const flat = (el) => el.textContent.replace(/\s+/g, " ").trim();
  for (const device of ["ipad", "phone"]) {
    const busy = await drawState("cog-next-loading", device);
    const bpop = busy.frame.querySelector(".cm-queue[role=dialog]");
    assert.equal(bpop.querySelectorAll(".cm-qi-sk").length, 5, "the five rows as shapes");
    assert.equal(bpop.querySelectorAll("button.cm-qi").length, 0, "no skill to tap yet");
    assert.ok(bpop.querySelector("[aria-busy=true] [role=status]"), "a status says it is read");
    assert.match(flat(bpop), /^Next from the tutor By the goal: Logic and reasoning, ★ Perspective .*Start Start chooses across all subjects/);
    assert.ok(!/Two tasks of three/.test(flat(bpop)), "no line under the list while it is read");
    if (device === "phone") assert.ok(busy.frame.querySelector(".cm-next-row .cm-sk"), "the card's row a shape");
    busy.doc.defaultView.close();

    const failed = await drawState("cog-next-error", device);
    const fpop = () => failed.frame.querySelector(".cm-queue[role=dialog]");
    assert.equal(flat(fpop().querySelector("[role=alert]")), "No connection.");
    assert.equal(fpop().querySelectorAll(".cm-qi").length, 0);
    assert.equal(device === "phone" && flat(failed.frame.querySelector(".cm-next-row")), device === "phone" && "Next: not loaded");
    [...fpop().querySelectorAll("button")].find((b) => flat(b) === "Try again").dispatchEvent(new failed.doc.defaultView.MouseEvent("click", { bubbles: true }));
    failed.app.flush();
    assert.equal(fpop().querySelectorAll(".cm-qi").length, 5, "Try again reads it again");
    failed.doc.defaultView.close();

    const nowhere = await drawState("cog-next-nowhere", device);
    const npop = nowhere.frame.querySelector(".cm-queue[role=dialog]");
    assert.deepEqual(nowhere.app.vals("CognitiveMap").goalChips.map((g) => g.n), ["Symmetry"]);
    assert.equal(flat(npop.querySelector(".cm-empty")), "No skill leads to the goal now: the tutor leads every subject evenly.");
    assert.ok(!/Two tasks of three|leads to no skill now: its turn/.test(flat(npop)));
    nowhere.doc.defaultView.close();

    const nothing = await drawState("cog-next-nothing", device);
    assert.equal(nothing.app.find("Main")[0].comp.state.screen, "cog", "no task");
    assert.equal(nothing.frame.querySelector(".cm-queue"), null);
    assert.equal(flat(nothing.frame.querySelector(".cm-status[role=status]")), "There is nothing more to offer for now.");
    nothing.app.vals("CognitiveMap").tabs[1].go();
    nothing.app.flush();
    nothing.app.vals("CognitiveMap").tabs[0].go();
    nothing.app.flush();
    assert.equal(nothing.frame.querySelector(".cm-status"), null, "said once");
    nothing.doc.defaultView.close();

    const ask = await drawState("cog-next-close", device);
    const dialog = () => ask.frame.querySelector("[role=alertdialog]");
    assert.equal(flat(dialog()), "Start a new task? The task you began closes, and you can’t go back to it. Start Cancel");
    assert.equal(ask.app.find("Main")[0].comp.state.screen, "cog", "the map stays under it");
    ask.app.vals("Main").askCancel();
    ask.app.flush();
    assert.equal(dialog(), null, "Cancel stays on the map");
    ask.app.vals("CognitiveMap").start();
    ask.app.flush();
    assert.ok(dialog(), "and asks again");
    ask.app.vals("Main").askStart();
    ask.app.settle();
    assert.equal(dialog(), null);
    assert.equal(ask.app.find("Main")[0].comp.state.screen, "canvas", "Start closes the task and opens the engine's choice");
    ask.doc.defaultView.close();
    const fresh = await drawState("cog-next", device);
    fresh.app.vals("CognitiveMap").start();
    fresh.app.settle();
    assert.equal(fresh.frame.querySelector("[role=alertdialog]"), null, "with no task open, no question");
    fresh.doc.defaultView.close();

    const kid = await drawState("later-cog-next-none", device);
    const kpop = kid.frame.querySelector(".cm-queue[role=dialog]");
    assert.deepEqual([...kpop.querySelectorAll(".cm-q-acts button")].map(flat), ["Start"], "Set a goal in the owner's profile alone");
    assert.equal(flat(kpop.querySelector(".cm-empty")), "No goal — the tutor leads every subject evenly.");
    kid.doc.defaultView.close();
  }
});

test("the cognitive map's Progress: the week bar, the chart and the week's map follow the week and the area chosen; Play steps the weeks by the app's clock; shapes until the history is worked out, and none for a profile younger than a week", async () => {
  const flat = (el) => el.textContent.replace(/\s+/g, " ").trim();
  for (const device of ["ipad", "phone"]) {
    const prog = await drawState("cog-progress", device);
    const map = () => prog.app.vals("CognitiveMap");
    const tap = (fn) => (fn(), prog.app.flush());
    const q = (sel) => prog.frame.querySelector(sel);
    const qa = (sel) => [...prog.frame.querySelectorAll(sel)];
    assert.equal(q(".cm-tab[aria-selected=true]").textContent, "Progress");
    assert.equal(q(".cm-tab[aria-disabled=true]"), null, "every tab takes a tap");
    assert.equal(q(".cm-area, .cm-key"), null, "the map's areas and key are Skills'");
    assert.ok(q(".cm-goal") && (device === "phone" ? q(".cm-next-row") : q(".cm-next")), "the goal's bar and Next stand on every tab");
    assert.equal(q(".cm-prog").getAttribute("aria-busy"), "false");
    assert.deepEqual(qa(".cm-prog > section").map((e) => e.className), ["cm-card cm-weekbar", "cm-card cm-chart", "cm-card cm-wmap"], "the week bar first, ordered under the map on the iPad by its style");
    assert.equal(!!q(".cm-wb-head"), device === "phone", "on the phone the week's title heads the week bar");
    assert.equal(!!q(".cm-wb-gain"), device === "ipad", "on the iPad what the week gave stands at the bar's end");
    assert.equal(flat(q(".cm-wmap-head")), device === "phone" ? "Areas — tap one to show it on the chart" : "Week from 30 November — now");
    assert.match(flat(q(".cm-weekbar")), /\+1 this week/);
    assert.match(flat(q(".cm-weekbar")), /If — then/);
    assert.equal(q(".cm-range").value, "12");
    assert.equal(q(".cm-range").getAttribute("aria-valuetext"), "Week 12 of 12, from 30 November");
    assert.equal(q(".cm-step-b[aria-label='A week forward']").getAttribute("aria-disabled"), "true", "the last week has no week forward, and keeps its focus");
    assert.equal(q(".cm-back").getAttribute("aria-disabled"), "false");
    tap(() => map().h.next());
    assert.equal(q(".cm-range").value, "12");
    assert.equal(q(".cm-lines").getAttribute("viewBox"), device === "phone" ? "0 0 1000 196" : "0 0 1000 210", "the plot's height of its device, its width the card's");
    assert.equal(qa(".cm-lines").length, 7, "five areas grey, the whole map and the area chosen");
    assert.deepEqual(qa(".cm-mark").map((m) => m.textContent + " " + m.style.left), ["1 63.64%", "2 90.91%"], "goal 1 set in week 8, goal 2 in week 11");
    assert.equal(q(".cm-cursor").style.left, "100%");
    assert.deepEqual(qa(".cm-xl").map((e) => e.textContent), ["14 Sep", "5 Oct", "2 Nov", "30 Nov"]);
    assert.equal(flat(q(".cm-chart-sum")), "By this week, 23 of 63 skills mastered; in “Logic and reasoning”, 5.");
    assert.equal(flat(q(".cm-effect")), "“Logic and reasoning”, goal 1, in the goal since 2 November: +4 skills in it. In the 6 weeks before, +1.");
    assert.equal(qa(".cm-row").length, 6);
    assert.equal(qa(".cm-row .cm-hc").length, 66, "every skill a cell of its week");
    assert.deepEqual(qa(".cm-row[aria-pressed=true]").map((r) => flat(r.querySelector(".cm-row-n"))), ["Logic and reasoning"]);
    assert.equal(q(".cm-row .cm-ini-goal").textContent, "1", "an area of the goal numbered by its place");
    assert.equal(qa(".cm-hc").filter((c) => c.style.boxShadow !== "none").length, 1, "the one skill mastered this week ringed");

    // The area chosen, the week by its buttons and its slider.
    tap(() => map().h.rows.find((r) => r.name === "Numbers and counting").pick());
    assert.deepEqual(qa(".cm-row[aria-pressed=true]").map((r) => flat(r.querySelector(".cm-row-n"))), ["Numbers and counting"]);
    assert.match(flat(q(".cm-chart-key")), /All Numbers and counting Other areas/);
    tap(() => map().h.prev());
    assert.equal(q(".cm-range").value, "11");
    assert.match(flat(q(".cm-weekbar")), /Nothing new this week/, "a week with nothing mastered says so");
    assert.doesNotMatch(flat(q(".cm-weekbar")), /\+0|No new skills/);
    tap(() => map().h.onWeek({ target: { value: "1" } }));
    assert.equal(q(".cm-back").getAttribute("aria-disabled"), "true", "the first week has no week back");
    tap(() => map().h.prev());
    assert.equal(q(".cm-range").value, "1");
    assert.equal(flat(q(".cm-chart-sum")), "By this week, 3 of 63 skills mastered; in “Numbers and counting”, 1.");
    assert.equal(q(".cm-row .cm-hc").style.background, "rgb(10, 132, 255)", "Ordering in progress in week 1, two weeks before it was mastered");
    assert.equal(q(".cm-gain"), null, "the first week has none before it, so it tells no gain");
    assert.equal(qa(".cm-hc").filter((c) => c.style.boxShadow !== "none").length, 0, "and rings no cell");
    tap(() => map().h.next());
    assert.equal(q(".cm-range").value, "2");

    // Play by week: by the app's clock, every 0.8 s to the last week; a second tap pauses, a week chosen by hand stops it.
    tap(() => map().h.togglePlay());
    assert.equal(flat(q(".cm-play")), "Pause");
    assert.equal(map().h.week, "2", "from the week chosen");
    prog.app.clock.next();
    prog.app.flush();
    assert.equal(q(".cm-range").value, "3");
    tap(() => map().h.togglePlay());
    assert.equal(flat(q(".cm-play")), "Play by week");
    assert.equal(prog.app.clock.pending.size, 0, "paused, no week waits");
    tap(() => map().h.togglePlay());
    tap(() => map().h.next());
    assert.equal(map().h.playing, false, "a week chosen by hand stops it");
    assert.equal(prog.app.clock.pending.size, 0);
    tap(() => map().h.togglePlay());
    prog.app.settle();
    assert.equal(q(".cm-range").value, "12", "settled, it has played to the last week");
    assert.equal(flat(q(".cm-play")), "Play by week");
    tap(() => map().h.togglePlay());
    assert.equal(map().h.week, "1", "from the last week it plays from the first");
    tap(() => map().tabs[0].go());
    assert.equal(map().h.playing, false, "leaving the tab stops it");
    assert.equal(prog.app.clock.pending.size, 0);
    assert.equal(prog.frame.querySelectorAll(".cm-area").length, 6, "Skills again");
    tap(() => map().tabs[1].go());
    assert.equal(q(".cm-prog").getAttribute("aria-busy"), "false", "the history is worked out once");

    // The goal: an item set now is marked at the last week; with no area first, no line of what the goal did.
    tap(() => map().openSheet());
    tap(() => map().sheetAreas.find((a) => a.name === "Language and speech").tog());
    tap(() => map().saveSheet());
    assert.deepEqual(qa(".cm-mark").map((m) => m.style.left), ["63.64%", "90.91%", "100%"]);
    tap(() => map().openSheet());
    tap(() => map().draftRows[0].rm());
    tap(() => map().saveSheet());
    assert.equal(q(".cm-effect"), null, "goal 1 a skill: no line of what it did");
    assert.equal(q(".cm-wmap .cm-ini-goal").textContent, "2", "Language and speech now goal 2");
    tap(() => map().openSheet());
    tap(() => map().sheetAreas.find((a) => a.name === "Logic and reasoning").tog());
    tap(() => map().draftRows[2].up());
    tap(() => map().draftRows[1].up());
    tap(() => map().saveSheet());
    assert.equal(flat(q(".cm-effect")), "“Logic and reasoning”, goal 1, in the goal from this week.", "set again, it is set now");
    assert.deepEqual(qa(".cm-mark").map((m) => m.textContent + " " + m.style.left), ["2 90.91%", "1 3 100%"], "the items set in one week share its mark");

    // A task of Next opens its skill on Skills.
    tap(() => map().toggleNext());
    tap(() => map().queue[0].pick());
    assert.equal(q(".cm-tab[aria-selected=true]").textContent, "Skills");
    assert.ok(q(".cm-pop[role=dialog]"), "its pop-over open");

    const week = await drawState("cog-progress-week", device);
    assert.equal(week.frame.querySelector(".cm-range").value, "9");
    assert.equal(week.frame.querySelector(".cm-cursor").style.left, "72.73%");
    assert.match(flat(week.frame.querySelector(".cm-weekbar")), /\+2 this week.*Grouping, Proportions/);
    assert.equal([...week.frame.querySelectorAll(".cm-hc")].filter((c) => c.style.boxShadow !== "none").length, 2, "the two mastered that week ringed");
    assert.equal(flat(week.frame.querySelector(".cm-row[aria-pressed=true] .cm-row-n")), "Creativity");

    const loading = await drawState("cog-progress-loading", device);
    const lq = (sel) => loading.frame.querySelector(sel);
    assert.equal(lq(".cm-prog").getAttribute("aria-busy"), "true");
    assert.equal(lq(".cm-prog [role=status]").textContent, "Working out the history");
    assert.equal(loading.frame.querySelectorAll(".cm-row .cm-hc.cm-sk").length, 66, "as many cells as the week's map draws, as shapes");
    assert.equal(lq(".cm-range, .cm-lines, .cm-effect, .cm-row-c:not([aria-hidden])"), null, "nothing of the history stands");
    assert.match(flat(lq(".cm-chart")), /Skills mastered All Logic and reasoning Other areas A goal set/, "the chart's title and key stand");
    assert.equal(lq(".cm-play").getAttribute("aria-disabled"), "true");
    loading.app.vals("CognitiveMap").h.togglePlay();
    loading.app.vals("CognitiveMap").h.rows[3].pick();
    loading.app.flush();
    assert.equal(loading.app.vals("CognitiveMap").h.playing, false, "while it is worked out, its controls take no tap");
    loading.app.settle();
    assert.equal(lq(".cm-prog").getAttribute("aria-busy"), "false", "its timer ends it");
    assert.deepEqual([...loading.frame.querySelectorAll(".cm-row[aria-pressed=true] .cm-row-n")].map(flat), ["Logic and reasoning"]);

    const empty = await drawState("cog-progress-empty", device);
    empty.app.find("Main")[0].comp.setState({ cogFresh: false });
    empty.app.settle();
    assert.equal(empty.frame.querySelector(".cm-prog").getAttribute("aria-busy"), "false", "another profile on Progress: its history worked out, not shapes for good");
    empty.app.find("Main")[0].comp.setState({ cogFresh: true });
    empty.app.settle();
    assert.equal(empty.frame.querySelector(".cm-weekbar, .cm-chart, .cm-wmap"), null, "one card in place of the history");
    assert.match(flat(empty.frame.querySelector(".cm-prog-empty")), /^No history yet The history shows the map week by week/);
    assert.equal(flat(empty.frame.querySelector(".cm-sum")), "3 of 63 mastered", "a new profile's line: no month to count, nothing due");
    assert.match(flat(empty.frame.querySelector(".cm-goal")), /No goal — the tutor leads every subject evenly\./, "and no goal yet");
    assert.equal(empty.frame.querySelector(".cm-tab[aria-selected=true]").textContent, "Progress", "the tab stays");

    const fresh = await drawState("cog-fresh", device);
    const fmap = fresh.app.vals("CognitiveMap");
    assert.equal(fresh.frame.querySelectorAll(".cm-area").length, 6, "Open Skills opens the map");
    assert.deepEqual(fmap.areas.flatMap((a) => a.cells.filter((c) => c.w === "Mastered").map((c) => c.name)), ["Counting to 1000", "Shapes", "Full sentences"], "the first week's map, by the replay of Progress");
    assert.equal(fmap.areas.flatMap((a) => a.cells).filter((c) => c.w === "Time to review").length, 0);
    assert.equal(fmap.areas.flatMap((a) => a.cells).filter((c) => c.w === "Feedback by criteria").length, 3, "a rubric's mark is no state, and stays");
    assert.equal(fresh.frame.querySelectorAll(".cm-gain, .cm-ini-goal, .cm-star").length, 0, "no month's gain, no goal");
    assert.deepEqual(fmap.queue, [], "no goal: Next says so, with Start and Set a goal");
    assert.equal(fmap.hasGoal, false);
    fresh.app.find("Main")[0].comp.setState({ cogFresh: false });
    fresh.app.flush();
    fresh.app.vals("CognitiveMap").tabs[1].go();
    fresh.app.settle();
    assert.equal(fresh.frame.querySelector(".cm-prog").getAttribute("aria-busy"), "false", "the brief's history worked out");
    fresh.app.vals("CognitiveMap").tabs[0].go();
    fresh.app.flush();
    assert.equal(flat(fresh.frame.querySelector(".cm-sum")), "23 of 63 mastered · +4 this month · 5 due for review", "the brief's profile again, its goal its own");
    assert.deepEqual(fresh.app.vals("CognitiveMap").goalChips.map((g) => g.n), ["Logic and reasoning", "Perspective"]);

    const mapLoading = await drawState("cog-loading", device);
    const tabs = mapLoading.app.vals("CognitiveMap").tabs;
    assert.equal(tabs[1].off, true, "while the map is read, Progress takes no tap");
    assert.equal(tabs[1].go, undefined);
  }
});

test("the cognitive map's Progress: a week with nothing new, the history not read, Play to the last week and its pauses, and the frame of a skill not assessed in the week's map", async () => {
  const flat = (el) => el.textContent.replace(/\s+/g, " ").trim();
  const closed = async (w) => (w.doc.defaultView.close(), new Promise((resolve) => setImmediate(resolve)));
  for (const device of ["ipad", "phone", "desktop"]) {
    // Week 11: nothing mastered — its words in place of the count and the names, in the grey chip, and no cell ringed.
    const quiet = await drawState("cog-progress-quiet", device);
    const qq = (sel) => quiet.frame.querySelector(sel);
    assert.equal(qq(".cm-range").value, "11");
    assert.equal(flat(qq(".cm-weekbar .cm-gain")), "Nothing new this week");
    assert.equal(qq(".cm-weekbar .cm-gain").className, "cm-gain cm-gain-none");
    assert.equal(qq(".cm-wb-names"), null, "no line of names");
    assert.equal([...quiet.frame.querySelectorAll(".cm-row .cm-hc")].filter((c) => c.style.boxShadow !== "none").length, 0, "no cell ringed");
    assert.equal(quiet.frame.querySelectorAll(".cm-row .cm-hc").length, 66, "the week's map stands");
    quiet.app.vals("CognitiveMap").h.prev();
    quiet.app.flush();
    assert.equal(qq(".cm-weekbar .cm-gain").className, "cm-gain", "a week with something mastered: its count again");
    assert.match(flat(qq(".cm-weekbar")), /\+1 this week.*Patterns/);
    await closed(quiet);

    // The history not read: one card in its place, the head, the goal and Next standing; Try again reads it again.
    const failed = await drawState("cog-progress-error", device);
    const fq = (sel) => failed.frame.querySelector(sel);
    assert.equal(fq(".cm-tab[aria-selected=true]").textContent, "Progress");
    assert.equal(fq(".cm-weekbar, .cm-chart, .cm-wmap, .cm-prog .cm-sk"), null, "no week bar, chart, rows or shapes");
    assert.equal(flat(fq(".cm-prog-fail")), "No connection.Try again", "one line and Try again");
    assert.equal(fq(".cm-prog-fail [role=alert]").textContent, "No connection.");
    assert.equal(fq(".cm-prog-fail .cm-err").className, "cm-err", "in #D70015, as Next's failure");
    assert.equal(flat(fq(".cm-sum")), "23 of 63 mastered · +4 this month · 5 due for review", "the head stands");
    assert.match(flat(fq(".cm-goal")), /Logic and reasoning/, "the goal's bar stands");
    assert.ok(device === "phone" ? fq(".cm-next-row") : fq(".cm-next"), "Next stands");
    [...failed.frame.querySelectorAll(".cm-prog-fail button")].find((b) => b.textContent === "Try again").dispatchEvent(new failed.doc.defaultView.MouseEvent("click", { bubbles: true }));
    failed.app.flush();
    assert.equal(fq(".cm-prog-fail"), null);
    assert.equal(fq(".cm-prog").getAttribute("aria-busy"), "true", "read again: its shapes");
    failed.app.settle();
    assert.equal(fq(".cm-prog").getAttribute("aria-busy"), "false");
    assert.ok(fq(".cm-weekbar") && fq(".cm-chart") && fq(".cm-wmap"), "and then the history");
    await closed(failed);

    // Play: Pause while it plays, its name the same words; a row, the slider or a week tapped pauses it where it is; it stops at the last week.
    const play = await drawState("cog-progress-playing", device);
    const map = () => play.app.vals("CognitiveMap");
    const pq = (sel) => play.frame.querySelector(sel);
    const tap = (fn) => (fn(), play.app.flush());
    assert.equal(flat(pq(".cm-play")), "Pause");
    assert.equal(pq(".cm-play").getAttribute("aria-label"), null, "its name is its words");
    assert.equal(pq(".cm-range").value, "5");
    play.app.clock.next();
    play.app.flush();
    assert.equal(pq(".cm-range").value, "6", "a week on");
    tap(() => map().h.rows.find((r) => r.name === "Strategy").pick());
    assert.equal(map().h.playing, false, "a row tapped pauses it");
    assert.equal(flat(pq(".cm-play")), "Play by week");
    assert.equal(play.app.clock.pending.size, 0, "paused, no week waits");
    assert.equal(pq(".cm-range").value, "6", "at the week it was at");
    assert.equal(flat(pq(".cm-row[aria-pressed=true] .cm-row-n")), "Strategy");
    tap(() => map().h.togglePlay());
    tap(() => map().h.onWeek({ target: { value: "3" } }));
    assert.equal(map().h.playing, false, "the slider pauses it");
    assert.equal(pq(".cm-range").value, "3");
    tap(() => map().h.togglePlay());
    tap(() => map().h.prev());
    assert.equal(map().h.playing, false, "a week back pauses it");
    tap(() => map().h.togglePlay());
    play.app.settle();
    assert.equal(pq(".cm-range").value, "12", "it plays to the last week");
    assert.equal(map().h.playing, false, "and stops there");
    assert.equal(flat(pq(".cm-play")), "Play by week");
    assert.equal(play.app.clock.pending.size, 0);
    await closed(play);
  }

  // Under reduced motion the cells of a week change with no transition: the one transition of Progress.
  const text = await readSource("CognitiveMap");
  const css = /<style>([\s\S]*?)<\/style>/.exec(text)[1].replace(/\/\*[\s\S]*?\*\//g, "");
  const moving = [...css.matchAll(/(^|\})([^{}@]+)\{[^}]*transition:(?!none)/g)].map((m) => m[2].trim());
  assert.deepEqual(moving, [".cm-hc"]);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)\{[^@]*\.cm-hc\{transition:none\}\}/);

  // A skill not assessed in the week's map: white in the same frame as on Skills.
  for (const device of ["ipad", "phone"]) {
    const un = await drawState("cog-not-assessed", device);
    un.app.vals("CognitiveMap").tabs[1].go();
    un.app.settle();
    const row = [...un.frame.querySelectorAll(".cm-row")].find((r) => flat(r.querySelector(".cm-row-n")) === "Creativity");
    const framed = [...row.querySelectorAll(".cm-hc")].filter((c) => /border: 1px solid #8E8E93/.test(c.getAttribute("style")));
    assert.equal(framed.length, 1, "its one cell framed");
    assert.match(framed[0].getAttribute("style"), /background: #FFFFFF/);
    await closed(un);
  }
  // A module's card on Home frames it alike.
  const main = await readSource("Main");
  assert.match(main, /\.nt-cell\[data-state="not-assessed"\] \{ border: 1px solid #8e8e93;/);
  assert.match(main, /\.nt-dots i\[data-state="not-assessed"\] \{ border: 1px solid rgb\(142, 142, 147\);/);
});

test("the cognitive map's Practise while a task begun on the map is open: Start a new task? first, its pop-over under it; none with no task open, nor after a switch of learner", async () => {
  const flat = (el) => el.textContent.replace(/\s+/g, " ").trim();
  for (const device of ["ipad", "phone", "desktop"]) {
    const ask = await drawState("cog-skill-close", device);
    const dialog = () => ask.frame.querySelector("[role=alertdialog]");
    const main = () => ask.app.find("Main")[0].comp;
    assert.equal(flat(dialog()), "Start a new task? The task you began closes, and you can’t go back to it. Start Cancel");
    assert.equal(main().state.screen, "cog", "the map stays under it");
    assert.equal(flat(ask.frame.querySelector(".cm-pop[role=dialog] .cm-pop-title")), "Truth and lies", "its pop-over open under it");
    ask.app.vals("Main").askCancel();
    ask.app.flush();
    assert.equal(dialog(), null, "Cancel stays on the map");
    assert.ok(ask.frame.querySelector(".cm-pop[role=dialog]"), "the pop-over still open, its Practise to go back to");
    ask.app.vals("CognitiveMap").s.practise();
    ask.app.flush();
    assert.ok(dialog(), "and asks again");
    ask.app.vals("Main").askStart();
    ask.app.settle();
    assert.equal(dialog(), null);
    assert.equal(main().state.screen, "canvas", "Start closes the task and opens one of the skill's module");
    assert.equal(main().state.goalFor, null, "toward no item of the goal");
    assert.equal(main().state.fromCog, true, "its Back leads to the map");
    ask.doc.defaultView.close();

    // With no task begun on the map, Practise opens at once.
    const plain = await drawState("cog", device);
    plain.app.vals("CognitiveMap").areas[0].cells.find((c) => c.name === "Truth and lies").pick();
    plain.app.flush();
    plain.app.vals("CognitiveMap").s.practise();
    plain.app.settle();
    assert.equal(plain.frame.querySelector("[role=alertdialog]"), null, "with no task open, no question");
    assert.equal(plain.app.find("Main")[0].comp.state.screen, "canvas");
    plain.doc.defaultView.close();

    // A switch of learner: the task begun is its profile's, and the profile chosen next has none open.
    const sw = await drawState("goal-task", device);
    sw.app.find("Main")[0].comp.back();
    sw.app.settle();
    sw.app.vals("Main").switchLearner();
    sw.app.flush();
    sw.app.vals("Main").profiles[0].pick();
    sw.app.settle();
    sw.app.vals("Main").hs.nav[2].go();
    sw.app.settle();
    sw.app.vals("CognitiveMap").areas[0].cells.find((c) => c.name === "Truth and lies").pick();
    sw.app.flush();
    sw.app.vals("CognitiveMap").s.practise();
    sw.app.settle();
    assert.equal(sw.frame.querySelector("[role=alertdialog]"), null, "no question after a switch of learner");
    assert.equal(sw.app.find("Main")[0].comp.state.screen, "canvas");
    sw.doc.defaultView.close();

    // Signing out leaves it too.
    const out = await drawState("goal-task", device);
    out.app.find("Main")[0].comp.back();
    out.app.settle();
    out.app.vals("Main").signOut();
    out.app.flush();
    assert.equal(out.app.find("Main")[0].comp.state.cogOpen, false, "signed out, no task of the map open");
    out.doc.defaultView.close();

    // Where the engine chooses nothing, by the board's switch: no task, and the map says so over its areas, as for Start.
    const nothing = await drawState("cog", device);
    nothing.app.find("Main")[0].comp.setState({ cogNothing: true });
    nothing.app.flush();
    nothing.app.vals("CognitiveMap").areas[0].cells.find((c) => c.name === "Truth and lies").pick();
    nothing.app.flush();
    nothing.app.vals("CognitiveMap").s.practise();
    nothing.app.settle();
    assert.equal(nothing.app.find("Main")[0].comp.state.screen, "cog", "no task");
    assert.equal(flat(nothing.frame.querySelector(".cm-status[role=status]")), "There is nothing more to offer for now.");
    assert.equal(nothing.frame.querySelector(".cm-pop[role=dialog]"), null, "its pop-over gives way to the words");
    nothing.doc.defaultView.close();

    // A locked skill's Practise does nothing.
    const locked = await drawState("cog-skill", device);
    locked.app.vals("CognitiveMap").s.practise();
    locked.app.settle();
    assert.equal(locked.app.find("Main")[0].comp.state.screen, "cog");
    locked.doc.defaultView.close();
  }
});

test("the cognitive map's Portrait without the letter: five indicators and nothing under them; the days a week by the window and the minutes a day on the days practised; no change with no previous; the indicators' shapes; their failure and Try again", async () => {
  const flat = (el) => el.textContent.replace(/\s+/g, " ").trim();
  const closed = async (w) => (w.doc.defaultView.close(), new Promise((resolve) => setImmediate(resolve)));
  const NAMES = ["Skills mastered", "Right at the first try", "Needed a hint", "Practice", "Due for review"];
  const LETTER = /The tutor’s letter|Refresh|Read together|No portrait yet|something is wrong here|for a grown-up/;
  for (const device of ["ipad", "phone", "desktop"]) {
    const port = await drawState("cog-portrait", device);
    const q = (sel) => port.frame.querySelector(sel);
    const qa = (sel) => [...port.frame.querySelectorAll(sel)];
    assert.equal(q(".cm-tab[aria-selected=true]").textContent, "Portrait");
    assert.ok(q(".cm-goal") && (device === "phone" ? q(".cm-next-row") : q(".cm-next")), "the goal's bar and Next stand");
    assert.equal(flat(q(".cm-sum")), "23 of 63 mastered · +4 this month · 5 due for review");
    assert.equal(q(".cm-port").getAttribute("aria-busy"), "false");
    assert.deepEqual(qa(".cm-kpi").map((k) => k.getAttribute("aria-label")), NAMES);
    assert.deepEqual(qa(".cm-kpi-v").map(flat), ["23 of 63", "74%", "1 in 5 tasks", "4 days a week", "5 skills"], "16 days of 28 are 4 a week");
    assert.deepEqual(qa(".cm-kpi-d").map(flat), ["+4 this month", "+8 points this month", "was 1 in 4", "about 25 minutes a day", "the longest for 6 weeks"], "400 minutes on 16 days");
    assert.match(q(".cm-spark path").getAttribute("d"), /^M2\.0 21\.4 (L[\d. ]+){10}L62\.0 4\.0$/, "what is mastered, week by week from the history");
    assert.deepEqual([...q(".cm-port").children].filter((el) => !el.classList.contains("cm-hidden")).map((el) => el.className), ["cm-kpis"], "nothing under the indicators");
    assert.equal(q(".cm-letter, .cm-books, .cm-refresh, .cm-l-foot, .cm-port-empty, .cm-act"), null, "no letter, no actions, no books");
    assert.doesNotMatch(flat(port.frame), LETTER);
    await closed(port);

    // Being read: the names stand, every value, sparkline and change a shape, and no shape of a letter.
    const loading = await drawState("cog-portrait-loading", device);
    const lq = (sel) => loading.frame.querySelector(sel);
    assert.equal(lq(".cm-port").getAttribute("aria-busy"), "true");
    assert.equal(lq(".cm-port [role=status]").textContent, "Reading the portrait");
    assert.deepEqual([...loading.frame.querySelectorAll(".cm-kpi-t")].map(flat), NAMES);
    assert.equal(loading.frame.querySelectorAll(".cm-kpi .cm-sk").length, 15);
    assert.equal(loading.frame.querySelectorAll(".cm-port .cm-sk").length, 15, "the indicators' shapes alone");
    assert.equal(lq(".cm-letter, .cm-book, .cm-l-line, .cm-kpi-u"), null);
    loading.app.settle();
    assert.equal(lq(".cm-port").getAttribute("aria-busy"), "false", "its timer ends it");
    assert.equal(flat(lq(".cm-kpi-d")), "+4 this month");
    await closed(loading);

    // A profile younger than a week, its window of 3 days: the days themselves this week, no sparkline, no change, and no card in place of a letter.
    const empty = await drawState("cog-portrait-empty", device);
    const eq = (sel) => empty.frame.querySelector(sel);
    assert.deepEqual([...empty.frame.querySelectorAll(".cm-kpi-v")].map(flat), ["3 of 63", "67%", "1 in 3 tasks", "3 days this week", "0 skills"]);
    assert.deepEqual([...empty.frame.querySelectorAll(".cm-kpi-d")].map(flat), ["in the first week", "in the first week", "in the first week", "about 20 minutes a day", "none due yet"]);
    assert.ok([...empty.frame.querySelectorAll(".cm-spark path")].every((p) => p.getAttribute("d") === "M0 0"), "no sparkline in a first week");
    assert.equal(flat(eq(".cm-sum")), "3 of 63 mastered");
    assert.equal(eq(".cm-letter, .cm-port-empty"), null);
    assert.doesNotMatch(flat(empty.frame), LETTER);
    await closed(empty);

    // A profile of 17 days: 8 days practised are 3 a week, 176 minutes 22 a day; three weeks of sparkline; no change over a month anywhere.
    const young = await drawState("cog-portrait-young", device);
    const yq = (sel) => young.frame.querySelector(sel);
    const ya = (sel) => [...young.frame.querySelectorAll(sel)];
    assert.deepEqual(ya(".cm-kpi-v").map(flat), ["23 of 63", "71%", "1 in 4 tasks", "3 days a week", "5 skills"]);
    assert.deepEqual(ya(".cm-kpi-d").map(flat), ["since 17 November", "since 17 November", "since 17 November", "about 22 minutes a day", "the longest for 2 weeks"]);
    assert.ok(ya(".cm-spark path").every((p) => /^M2\.0 [\d.]+ L32\.0 [\d.]+ L62\.0 [\d.]+$/.test(p.getAttribute("d"))), "each over the profile's three weeks");
    assert.equal(flat(yq(".cm-sum")), "23 of 63 mastered · 5 due for review", "no month in the head");
    assert.doesNotMatch(flat(young.frame), /this month|was 1 in|points/);
    assert.doesNotMatch(flat(young.frame), LETTER);
    young.app.vals("CognitiveMap").tabs[0].go();
    young.app.flush();
    assert.equal(young.frame.querySelectorAll(".cm-area").length, 6);
    assert.equal(yq(".cm-area .cm-gain"), null, "nor on an area");
    await closed(young);

    // The indicators not read: one card as large as their rows, the head, the goal and Next standing; Try again reads them again.
    const failed = await drawState("cog-portrait-error", device);
    const fq = (sel) => failed.frame.querySelector(sel);
    const fa = (sel) => [...failed.frame.querySelectorAll(sel)];
    assert.equal(fq(".cm-tab[aria-selected=true]").textContent, "Portrait");
    assert.equal(flat(fq(".cm-kpi-fail")), "No connection.Try again");
    assert.equal(fq(".cm-kpi-fail [role=alert]").textContent, "No connection.");
    assert.equal(fq(".cm-kpi-fail .cm-err").className, "cm-err", "in #D70015, as Next's failure");
    assert.equal(fq(".cm-kpi-fail").parentElement.className, "cm-kpis cm-kpis-fail", "over the rows of the indicators");
    assert.deepEqual(fa(".cm-kpis-fail > .cm-kpi").map((k) => [k.getAttribute("aria-hidden"), k.textContent]), Array(5).fill(["true", ""]), "kept unseen, so that the card is as large as they are");
    assert.equal(fq(".cm-kpi-v, .cm-port .cm-sk, .cm-letter"), null);
    assert.equal(flat(fq(".cm-sum")), "23 of 63 mastered · +4 this month · 5 due for review", "the head stands");
    assert.match(flat(fq(".cm-goal")), /Logic and reasoning/, "the goal's bar stands");
    assert.ok(device === "phone" ? fq(".cm-next-row") : fq(".cm-next"), "Next stands");
    fa(".cm-kpi-fail button").find((b) => b.textContent === "Try again").dispatchEvent(new failed.doc.defaultView.MouseEvent("click", { bubbles: true }));
    failed.app.flush();
    assert.equal(fq(".cm-kpi-fail"), null);
    assert.equal(fq(".cm-port").getAttribute("aria-busy"), "true", "read again: its shapes");
    assert.equal(fa(".cm-kpi .cm-sk").length, 15);
    failed.app.settle();
    assert.equal(fa(".cm-kpi-v").map(flat)[3], "4 days a week", "and then the indicators");
    await closed(failed);
  }
  // The rule of Practice: by the window's days, the days practised and their minutes.
  const map = await drawState("cog", "ipad");
  const practice = (...a) => map.app.find("CognitiveMap")[0].comp.practice(...a);
  assert.deepEqual(practice(3, 3, 60), { v: "3", u: "days this week", delta: "about 20 minutes a day" }, "a window under a week: the days themselves");
  assert.deepEqual(practice(6, 1, 1), { v: "1", u: "day this week", delta: "about 1 minute a day" });
  assert.deepEqual(practice(7, 1, 5), { v: "1", u: "day a week", delta: "about 5 minutes a day" }, "a week: the days a week");
  assert.deepEqual(practice(17, 9, 270), { v: "4", u: "days a week", delta: "about 30 minutes a day" }, "9 × 7 / 17 = 3.7, rounded");
  assert.deepEqual(practice(17, 8, 176), { v: "3", u: "days a week", delta: "about 22 minutes a day" }, "8 × 7 / 17 = 3.3, rounded");
  assert.deepEqual(practice(28, 16, 400), { v: "4", u: "days a week", delta: "about 25 minutes a day" });
  assert.deepEqual(practice(28, 1, 10), { v: "1", u: "day a week", delta: "about 10 minutes a day" }, "1 × 7 / 28 rounds to 0: at least 1 beside its minutes");
  assert.deepEqual(practice(28, 0, 0), { v: "0", u: "days a week", delta: "" }, "no day practised: no minutes");
  await closed(map);
});

test("the cognitive map's Portrait with the tutor's letter: the indicators, the letter with its chips, actions and books; shapes while it is read and while Refresh writes; Report a problem with the letter's words; no letter for a new profile", async () => {
  const flat = (el) => el.textContent.replace(/\s+/g, " ").trim();
  for (const device of ["ipad", "phone"]) {
    const port = await drawState("cog-portrait-letter", device);
    const map = () => port.app.vals("CognitiveMap");
    const tap = (fn) => (fn(), port.app.flush());
    const q = (sel) => port.frame.querySelector(sel);
    const qa = (sel) => [...port.frame.querySelectorAll(sel)];
    assert.equal(q(".cm-tab[aria-selected=true]").textContent, "Portrait");
    assert.equal(q(".cm-area, .cm-key, .cm-prog"), null, "nothing of Skills or Progress");
    assert.ok(q(".cm-goal") && (device === "phone" ? q(".cm-next-row") : q(".cm-next")), "the goal's bar and Next stand on every tab");
    assert.equal(q(".cm-port").getAttribute("aria-busy"), "false");
    assert.deepEqual(qa(".cm-kpi").map((k) => k.getAttribute("aria-label")), ["Skills mastered", "Right at the first try", "Needed a hint", "Practice", "Due for review"]);
    assert.deepEqual(qa(".cm-kpi-v").map(flat), ["23 of 63", "74%", "1 in 5 tasks", "4 days a week", "5 skills"], "what is mastered and due counted from the map");
    assert.deepEqual(qa(".cm-kpi-d").map(flat), ["+4 this month", "+8 points this month", "was 1 in 4", "about 25 minutes a day", "the longest for 6 weeks"]);
    assert.match(q(".cm-spark path").getAttribute("d"), /^M2\.0 21\.4 (L[\d. ]+){10}L62\.0 4\.0$/, "what is mastered, week by week from the history");
    assert.equal(flat(q("#cm-letter-title")), "The tutor’s letter · December");
    assert.equal(q(".cm-refresh").getAttribute("aria-disabled"), null, "December's letter, tasks done since: Refresh open");
    assert.equal(q(".cm-l-why"), null, "nothing to say at the card's bottom");
    assert.equal(qa(".cm-lp").length, 3);
    assert.doesNotMatch(flat(q(".cm-l-text")), /\b(he|she|him|her|his|hers|you|your)\b/i, "neutral words: no gender, none to the learner");
    assert.deepEqual(qa(".cm-lc").map(flat), ["Logic", "If — then", "Symmetry", "Division with remainder", "Weighings", "Pigeonhole principle", "Division with remainder", "Linking words"]);
    assert.deepEqual(qa(".cm-lc").map((c) => c.style.color).slice(0, 4), ["rgb(10, 61, 122)", "rgb(30, 107, 51)", "rgb(30, 107, 51)", "rgb(138, 75, 0)"], "an area, two skills mastered, the hardest place");
    assert.deepEqual(qa(".cm-act").map(flat), ["★ Add to goal: Division with remainder", "Review 5 skills"]);
    assert.deepEqual(qa(".cm-book .cm-book-w").map((b) => flat(b.firstChild)), ["Figures for Fun", "Chess for the Very Young", "Mathematical Puzzles and Diversions"]);
    assert.equal(flat(q(".cm-l-foot")), "Written by AI on 1 December, from 46 tasks and 3 essays · may be wrong — something is wrong here");

    // A chip opens its skill's pop-over on Skills; an area's opens Skills.
    tap(() => map().p.paras[0].segs.find((g) => g.t === "If — then").pick());
    assert.equal(q(".cm-tab[aria-selected=true]").textContent, "Skills");
    assert.equal(q(".cm-pop[role=dialog]").getAttribute("aria-label"), "If — then");
    tap(() => map().tabs[2].go());
    assert.equal(q(".cm-port").getAttribute("aria-busy"), "false", "the portrait is read once");
    tap(() => map().p.paras[0].segs[0].pick());
    assert.equal(port.frame.querySelectorAll(".cm-area").length, 6);
    assert.equal(q(".cm-pop"), null);
    tap(() => map().tabs[2].go());

    // ★ Add to goal: the skill the goal's third item, and back; to a goal of three it opens the sheet at the skill. Review opens the skill due the longest.
    tap(() => map().p.goal.go());
    assert.equal(q(".cm-act-on").textContent, "★ Division with remainder — goal 3");
    assert.match(flat(q(".cm-goal")), /3 Division with remainder 2 steps/);
    tap(() => map().p.goal.go());
    assert.equal(q(".cm-act-on"), null);
    tap(() => map().openSheet());
    tap(() => map().sheetAreas.find((a) => a.name === "Creativity").tog());
    tap(() => map().saveSheet());
    assert.equal(flat(q(".cm-act")), "The goal is full — change");
    assert.equal(q(".cm-act").getAttribute("aria-haspopup"), "dialog");
    tap(() => map().p.goal.go());
    assert.equal(map().sheetOn, true);
    assert.equal(q(".cm-search").value, "Division with remainder");
    tap(() => map().cancelSheet());
    tap(() => map().p.review.go());
    assert.equal(map().nextOn, false, "Review opens no Next, which gives no review");
    assert.equal(q(".cm-tab[aria-selected=true]").textContent, "Skills");
    assert.equal(map().s.n, "Spelling", "the skill due the longest, its pop-over open");
    assert.equal(map().s.goText, "Review");
    tap(() => map().closePop());
    tap(() => map().tabs[2].go());

    // Refresh: the indicators stand, the letter and the books are shapes until the tutor has written, at the card's bottom the tutor's
    // words on their way, heard by a screen reader, and no cover over the screen; no tap while it writes.
    tap(() => map().p.refresh());
    assert.equal(q(".cm-port").getAttribute("aria-busy"), "true");
    assert.equal(q(".cm-port [role=status]").textContent, "The tutor is writing the letter anew…");
    assert.equal(q(".cm-refresh").getAttribute("aria-describedby"), "cm-l-why");
    assert.equal(port.frame.querySelector(".ph-opening"), null, "the tutor's words keep their own sign: no cover");
    assert.equal(qa(".cm-kpi-v .cm-sk").length, 0, "the indicators stand");
    assert.equal(q(".cm-lp .cm-lc, .cm-act, .cm-cover:not(.cm-sk), .cm-wrong"), null, "nothing of the letter stands");
    assert.equal(qa(".cm-l-text .cm-l-line").length, device === "phone" ? 18 : 9, "as many lines as the letter takes");
    assert.equal(q(".cm-refresh").getAttribute("aria-disabled"), "true");
    assert.equal(map().p.goal.go(), true, "while it writes, its actions take no tap");
    port.app.settle();
    assert.equal(q(".cm-port").getAttribute("aria-busy"), "false");
    assert.equal(qa(".cm-lp").length, 3);
    // Written, it is today's with no task after it: Refresh shut, and why.
    assert.equal(q(".cm-refresh").getAttribute("aria-disabled"), "true");
    assert.equal(flat(q(".cm-l-why")), "No new tasks since this letter: Refresh opens once a new task is done.");
    assert.equal(map().p.refresh(), true, "shut, it takes no tap");
    assert.equal(flat(q(".cm-port > .cm-hidden[role=status]")), "", "a reason, not a status");

    // Something is wrong here: Main.dc.html's form with the letter's words; sent, the map says so in place of the link.
    tap(() => map().p.report());
    const main = port.app.find("Main")[0].comp;
    const form = () => port.frame.querySelector("[aria-label='Report a problem with these words']");
    assert.match(flat(form()), /^Report a problem with these words Logic is going best now: .* in essays are not forgotten\. The tutor’s words above go with the report/);
    tap(() => main.renderVals().rep.send());
    assert.ok(form(), "it waits for what is wrong");
    tap(() => main.renderVals().rep.kinds[0].pick());
    tap(() => main.renderVals().rep.send());
    assert.equal(form(), null);
    assert.equal(flat(q(".cm-l-foot")), "Written by AI on 3 December, from 48 tasks and 3 essays · may be wrong — thank you: the report is sent.");
    assert.equal(flat(q(".cm-l-foot [role=status]")), "thank you: the report is sent.", "said where it is heard");
    assert.equal(main.state.chat.length, 0, "the conversation stays as it is");
    // Main keeps which letter was reported: the map drawn again knows it, and a letter written anew can be reported again.
    tap(() => port.app.vals("Main").hs.nav[0].go());
    tap(() => port.app.vals("Main").hs.nav[2].go());
    tap(() => map().tabs[2].go());
    port.app.settle();
    assert.equal(q(".cm-wrong"), null, "the letter reported stays so");
    // A task done since: Refresh opens again, and writes a letter of its own.
    tap(() => port.app.find("CognitiveMap")[0].comp.setState({ cause: null }));
    tap(() => map().p.refresh());
    port.app.settle();
    assert.ok(q(".cm-wrong"), "a letter written anew can be reported again");
    tap(() => port.app.vals("Main").hs.nav[0].go());
    tap(() => port.app.vals("Main").hs.nav[2].go());
    tap(() => map().tabs[2].go());
    port.app.settle();
    assert.ok(q(".cm-wrong"), "and stays unreported");

    const loading = await drawState("cog-portrait-letter-loading", device);
    const lq = (sel) => loading.frame.querySelector(sel);
    assert.equal(lq(".cm-port").getAttribute("aria-busy"), "true");
    assert.equal(lq(".cm-port [role=status]").textContent, "Reading the portrait");
    assert.equal(flat(lq("#cm-letter-title")), "The tutor’s letter", "no month till the letter comes");
    assert.equal(lq(".cm-refresh").getAttribute("aria-disabled"), "true");
    assert.equal(flat(lq(".cm-books-title")), "Read together");
    assert.deepEqual([...loading.frame.querySelectorAll(".cm-kpi-t")].map(flat), ["Skills mastered", "Right at the first try", "Needed a hint", "Practice", "Due for review"], "the indicators' names stand");
    assert.equal(loading.frame.querySelectorAll(".cm-kpi .cm-sk").length, 15, "each value, sparkline and change a shape");
    assert.equal(lq(".cm-kpi-u, .cm-lc, .cm-act, .cm-wrong"), null, "nothing of the data stands");
    assert.equal(loading.frame.querySelectorAll(".cm-book .cm-sk.cm-cover").length, 3);
    loading.app.settle();
    assert.equal(lq(".cm-port").getAttribute("aria-busy"), "false", "its timer ends it");

    const youngLetter = await drawState("cog-portrait-letter", device);
    youngLetter.app.find("Main")[0].comp.setState({ cogYoung: true });
    youngLetter.app.flush();
    assert.equal(youngLetter.frame.querySelector(".cm-letter"), null, "a profile of 17 days has no letter yet");
    assert.ok(youngLetter.frame.querySelector("#cm-port-empty-title"));
    youngLetter.doc.defaultView.close();

    const empty = await drawState("cog-portrait-letter-empty", device);
    const eq = (sel) => empty.frame.querySelector(sel);
    assert.equal(eq(".cm-letter"), null, "no letter");
    assert.match(flat(eq(".cm-port-empty")), /^No portrait yet The tutor writes the portrait once a month, from the tasks of the last 28 days: .* It comes once the profile is 28 days old and has 10 tasks with a verdict in those days/);
    assert.deepEqual([...empty.frame.querySelectorAll(".cm-kpi-v")].map(flat), ["3 of 63", "67%", "1 in 3 tasks", "3 days this week", "0 skills"], "the new profile's own indicators");
    assert.ok([...empty.frame.querySelectorAll(".cm-spark path")].every((p) => p.getAttribute("d") === "M0 0"), "no sparkline in a first week");
    assert.equal(flat(eq(".cm-sum")), "3 of 63 mastered");
    empty.app.vals("CognitiveMap").p.toSkills();
    empty.app.flush();
    assert.equal(empty.frame.querySelectorAll(".cm-area").length, 6, "Open Skills");
  }
});

test("the portrait's letter by what its reading gives: the month's letter written on the first opening, not on Refresh; Refresh shut with why, by each cause; the AI closed with a letter and with none; a writing that fails and Try again; no portrait under 28 days or 10 tasks; no books; a child's opening writes nothing", async () => {
  const flat = (el) => el.textContent.replace(/\s+/g, " ").trim();
  const closed = async (w) => (w.doc.defaultView.close(), new Promise((resolve) => setImmediate(resolve)));
  for (const device of ["ipad", "phone", "desktop"]) {
    const draw = async (name) => {
      const w = await drawState(name, device);
      const comp = () => w.app.find("CognitiveMap")[0].comp;
      return { ...w, comp, map: () => w.app.vals("CognitiveMap"), q: (sel) => w.frame.querySelector(sel), tap: (fn) => (fn(), w.app.flush()) };
    };
    const why = (w) => w.q("#" + w.q(".cm-refresh").getAttribute("aria-describedby"));
    // The one status that stands with the tab, whose words change: what a screen reader hears.
    const said = (w) => flat(w.q(".cm-port > .cm-hidden[role=status]"));

    // The month's letter due: written once the reading is drawn, by the opening — Refresh shut and never tapped —, in place of
    // November's, which does not stand; the words that it is written heard by a screen reader.
    const month = await draw("cog-portrait-letter-month");
    assert.equal(month.comp().state.occ, "month", "the opening writes it, not Refresh");
    assert.equal(month.q(".cm-port").getAttribute("aria-busy"), "true");
    assert.equal(month.frame.querySelectorAll(".cm-kpi-v .cm-sk").length, 0, "the indicators stand");
    assert.equal(flat(month.q("#cm-letter-title")), "The tutor’s letter · December");
    assert.equal(flat(month.q(".cm-l-why")), "The tutor is writing December’s letter…");
    assert.equal(said(month), "The tutor is writing December’s letter…");
    assert.equal(month.q(".cm-refresh").getAttribute("aria-disabled"), "true");
    assert.equal(why(month), month.q(".cm-l-why"));
    assert.equal(month.q(".cm-lp .cm-lc, .cm-act, .cm-wrong"), null, "November's letter does not stand");
    assert.equal(month.frame.querySelectorAll(".cm-book .cm-sk.cm-cover").length, 3);
    assert.equal(month.q(".ph-opening"), null, "no cover: the tutor's words keep their own sign");
    month.app.settle();
    assert.equal(flat(month.q(".cm-l-foot")), "Written by AI on 3 December, from 48 tasks and 3 essays · may be wrong — something is wrong here");
    assert.equal(flat(why(month)), "No new tasks since this letter: Refresh opens once a new task is done.");
    assert.equal(said(month), "", "the status stands, with nothing to say");
    await closed(month);

    // Refresh shut with why, the reason the button's description: each cause of closed, the letter standing.
    const LINES = {
      "cog-portrait-letter-no-tasks": "No new tasks since this letter: Refresh opens once a new task is done.",
      "cog-portrait-letter-today": "The letter was written today: Refresh opens again tomorrow.",
      "cog-portrait-letter-quota": "Today’s tutor time is used up: Refresh opens tomorrow at 08:00.",
    };
    for (const [name, line] of Object.entries(LINES)) {
      const w = await draw(name);
      assert.equal(w.q(".cm-refresh").getAttribute("aria-disabled"), "true", name);
      assert.equal(flat(why(w)), line, name);
      assert.equal(said(w), "", `${name}: a reason, not a status`);
      assert.equal(w.frame.querySelectorAll(".cm-lp").length, 3, `${name}: the letter stands`);
      assert.equal(w.frame.querySelectorAll(".cm-act").length, 2, `${name}: its actions too`);
      const before = w.comp().state.port;
      assert.equal(w.map().p.refresh(), true, `${name}: no tap`);
      assert.equal(w.comp().state.port, before);
      await closed(w);
    }
    const quota = await draw("cog-portrait-letter-quota");
    quota.tap(() => quota.comp().setState({ cause: "limit" }));
    assert.equal(flat(why(quota)), "The tutor’s AI is closed on the platform for now: Refresh opens once it is back.");
    quota.tap(() => quota.comp().setState({ cause: "admit" }));
    assert.equal(flat(why(quota)), "The tutor’s AI is not open for this profile: the letter stays as it is.");
    // The AI closed in a new month: no due, and the letter of a past month stands.
    quota.tap(() => quota.comp().setState({ lt: "nov", cause: "quota" }));
    quota.tap(() => quota.comp().portraitRead());
    assert.equal(quota.comp().state.port, "ready", "the AI closed writes nothing");
    assert.equal(flat(quota.q("#cm-letter-title")), "The tutor’s letter · November");
    // No letter, nothing that says why, nothing failed: the letter awaited is its shapes, never a blank.
    quota.tap(() => quota.comp().setState({ lt: null, cause: null }));
    assert.ok(quota.frame.querySelectorAll(".cm-l-text .cm-l-line").length > 0);
    assert.equal(quota.q(".cm-port").getAttribute("aria-busy"), "true");
    await closed(quota);

    // The AI closed and no letter yet: a card in its place, as "No portrait yet", and no Refresh.
    const noAi = await draw("cog-portrait-letter-no-ai");
    assert.equal(noAi.q(".cm-letter, .cm-refresh, .cm-book"), null);
    assert.equal(flat(noAi.q("#cm-port-ai-title")), "The letter needs the tutor’s AI");
    assert.ok(noAi.q("#cm-port-ai-title").closest(".cm-port-empty"), "the card of No portrait yet");
    assert.match(flat(noAi.q(".cm-port-empty")), /Today’s tutor time is used up: the letter is written when the portrait is opened after it comes back, tomorrow at 08:00\. Open Skills$/);
    noAi.tap(() => noAi.comp().setState({ cause: "admit" }));
    assert.match(flat(noAi.q(".cm-port-empty")), /The tutor’s AI is not open for this profile, so no letter is written\./);
    await closed(noAi);

    // Refresh whose writing failed: the letter stands, the failure heard by a screen reader, Try again writes again.
    const failed = await draw("cog-portrait-letter-failed");
    assert.equal(failed.frame.querySelectorAll(".cm-lp").length, 3, "the letter stands");
    assert.equal(flat(failed.q(".cm-l-fail .cm-err")), "The tutor can’t answer right now.");
    assert.equal(said(failed), "The tutor can’t answer right now.");
    assert.equal(failed.doc.defaultView.getComputedStyle(failed.q(".cm-l-fail .cm-err")).color, "rgb(215, 0, 21)");
    assert.equal(flat(failed.q("#cm-letter-title")), "The tutor’s letter · December");
    failed.tap(() => failed.map().p.retryLetter());
    assert.equal(failed.comp().state.port, "writing", "Try again writes it again");
    assert.equal(flat(failed.q(".cm-l-why")), "The tutor is writing the letter anew…");
    assert.equal(failed.q(".cm-l-fail"), null);
    failed.app.settle();
    assert.equal(failed.q(".cm-l-fail"), null);
    assert.match(flat(failed.q(".cm-l-foot")), /^Written by AI on 3 December/);
    await closed(failed);
    // An Outcome that closes the AI is no failure to try again: Refresh shut, with why.
    const shut = await draw("cog-portrait-letter");
    shut.tap(() => shut.comp().setState({ fail: "quota" }));
    shut.tap(() => shut.map().p.refresh());
    shut.app.settle();
    assert.equal(shut.q(".cm-l-fail"), null);
    assert.equal(flat(why(shut)), "Today’s tutor time is used up: Refresh opens tomorrow at 08:00.");
    assert.match(flat(shut.q(".cm-l-foot")), /^Written by AI on 1 December/, "the last letter stands");
    await closed(shut);

    // The first letter's writing failed: a card in its place with the failure and Try again, which writes it, the month's.
    const none = await draw("cog-portrait-letter-failed-none");
    assert.equal(none.q(".cm-letter"), null);
    assert.equal(flat(none.q(".cm-port-empty .cm-err")), "No connection.");
    assert.equal(said(none), "No connection.");
    none.tap(() => none.map().p.retryLetter());
    assert.equal(flat(none.q(".cm-l-why")), "The tutor is writing December’s letter…");
    none.app.settle();
    assert.equal(none.q(".cm-port-empty"), null);
    assert.match(flat(none.q(".cm-l-foot")), /^Written by AI on 3 December/);
    await closed(none);

    // A profile older than 28 days with fewer than 10 tasks in them: its own indicators, No portrait yet, and nothing written.
    const thin = await draw("cog-portrait-letter-thin");
    assert.deepEqual([...thin.frame.querySelectorAll(".cm-kpi-v")].map(flat), ["23 of 63", "71%", "1 in 7 tasks", "1 day a week", "5 skills"]);
    assert.ok(thin.q("#cm-port-empty-title"));
    assert.equal(thin.q(".cm-letter"), null);
    assert.equal(thin.comp().mayWrite("month") || thin.comp().mayWrite("refresh"), false, "CAUSE_NO_PORTRAIT writes nothing");
    await closed(thin);

    // The profile under the threshold that had a letter: it stands with its date, Refresh shut, and why; no card.
    const kept = await draw("cog-portrait-letter-thin-kept");
    assert.equal(kept.q("#cm-port-empty-title"), null, "No portrait yet only where no letter was written");
    assert.equal(flat(kept.q("#cm-letter-title")), "The tutor’s letter · November");
    assert.match(flat(kept.q(".cm-l-foot")), /^Written by AI on 2 November, from 41 tasks and 2 essays/);
    assert.equal(kept.q(".cm-refresh").getAttribute("aria-disabled"), "true");
    assert.equal(flat(why(kept)), "Refresh needs 10 tasks in the last 4 weeks.");
    assert.deepEqual([...kept.frame.querySelectorAll(".cm-kpi-v")].map(flat), ["23 of 63", "71%", "1 in 7 tasks", "1 day a week", "5 skills"], "its own indicators");
    assert.equal(kept.comp().mayWrite("month") || kept.comp().mayWrite("refresh"), false);
    await closed(kept);

    // Nothing moves: what stands above the letter's first paragraph is the same in every state with a letter, its shapes too, and the
    // line of why, of the writing or of its failure is the card's last, under the line of who wrote it. jsdom lays nothing out, so
    // the test holds what stands above the paragraph and where the line goes; the shapes take as many lines as the letter.
    if (device !== "desktop") {
      const above = (w) => {
        const card = w.q(".cm-letter"), first = card.querySelector(".cm-lp"), out = [];
        for (const el of card.querySelectorAll("*")) { if (el === first) break; if (!first.contains(el) && !el.contains(first)) out.push(el.tagName + "." + el.className); }
        return out.join(" ");
      };
      const base = await draw("cog-portrait-letter");
      const top = above(base);
      await closed(base);
      for (const name of ["cog-portrait-letter-no-tasks", "cog-portrait-letter-month", "cog-portrait-writing", "cog-portrait-letter-failed", "cog-portrait-letter-quota", "cog-portrait-letter-thin-kept"]) {
        const w = await draw(name);
        assert.equal(above(w), top, `${name}: the letter's first paragraph where it stands`);
        const line = w.q(".cm-letter > .cm-l-why, .cm-letter > .cm-l-fail");
        assert.ok(line && line === w.q(".cm-letter").lastElementChild, `${name}: the line the card's last`);
        assert.ok(line.previousElementSibling.classList.contains("cm-l-foot"), `${name}: under the line of who wrote it`);
        if (w.comp().state.port === "writing") assert.equal(w.frame.querySelectorAll(".cm-l-text .cm-l-line").length, device === "phone" ? 18 : 9, `${name}: as many lines as the letter`);
        await closed(w);
      }
    }

    // A letter with no books: no Read together, the letter alone.
    const bare = await draw("cog-portrait-letter-no-books");
    assert.equal(bare.q(".cm-books"), null);
    assert.equal(bare.frame.querySelectorAll(".cm-lp").length, 3);
    await closed(bare);

    // A child's opening writes nothing, the month's letter due; its grown-up's, past the PIN, writes it.
    if (device !== "desktop") {
      const kid = await draw("later-cog");
      const main = kid.app.find("Main")[0].comp;
      kid.tap(() => main.setState({ cogLetters: true }));
      kid.tap(() => kid.comp().setState({ lt: "nov", due: true }));
      kid.tap(() => kid.map().tabs[2].go());
      kid.app.settle();
      assert.equal(kid.comp().state.port, "ready");
      assert.equal(kid.comp().state.lt, "nov", "nothing written");
      assert.ok(kid.q("#cm-port-grown-title"));
      kid.tap(() => kid.map().p.openLetter());
      for (const k of "1234") kid.tap(() => main.renderVals().hs.pinKeys.find((x) => x.label === k).go());
      assert.equal(kid.comp().state.occ, "month", "the grown-up's opening writes it");
      assert.equal(flat(kid.q(".cm-l-why")), "The tutor is writing December’s letter…");
      await closed(kid);
    }
  }
  // No state of the letter, nor its rows, says it waits on an open question.
  const rows = fs.readFileSync(README, "utf8").split("\n").filter((l) => /^\| `(cog-portrait|later-cog-portrait|later-cog-letter)/.test(l));
  assert.ok(rows.length >= 16);
  for (const r of rows) assert.doesNotMatch(r, /П-38/);
  assert.doesNotMatch(await readSource("CognitiveMap"), /П-38/);
});

test("a child's cognitive map under Later: the goal seen, set by a grown-up past the PIN of the profile's menu; the indicators without the letter, which the PIN opens until the tab changes", async () => {
  const flat = (el) => el.textContent.replace(/\s+/g, " ").trim();
  const closed = async (w) => (w.doc.defaultView.close(), new Promise((resolve) => setImmediate(resolve)));
  const owner = await drawState("cog", "ipad");
  assert.equal(owner.frame.querySelector(".cm-goal-by, .cm-lock"), null, "an adult's own map has no lock");
  await closed(owner);
  for (const device of ["ipad", "phone"]) {
    const kid = await drawState("later-cog", device);
    const main = kid.app.find("Main")[0].comp;
    const map = () => kid.app.vals("CognitiveMap");
    const tap = (fn) => (fn(), kid.app.flush());
    const q = (sel) => kid.frame.querySelector(sel);
    const pin = (n = 4) => { for (const k of "1234".slice(0, n)) tap(() => main.renderVals().hs.pinKeys.find((x) => x.label === k).go()); };
    assert.equal(main.state.learner, "comet");
    assert.equal(flat(q(".cm-goal-by")), "Set by a grown-up");
    assert.deepEqual(map().goalChips.map((g) => g.n), ["Logic and reasoning", "Perspective"], "the goal is seen");
    assert.equal(q(".cm-goal .cm-lockb").getAttribute("aria-label"), "Change, behind the PIN");

    // Change: the PIN with what it is for; past it the sheet, and no Settings opened by it.
    tap(() => map().openSheet());
    assert.equal(map().sheetOn, false);
    assert.equal(main.state.menuView, "pin");
    assert.match(flat(kid.frame), /For grown-ups Enter the PIN To set the goal for the tutor/);
    pin(3);
    assert.equal(map().sheetOn, false, "three digits open nothing");
    pin(1);
    assert.equal(map().sheetOn, true);
    assert.equal(main.state.switchOpen, false);
    assert.ok(!main.state.gOk, "the map's PIN leaves Settings behind the PIN");
    tap(() => map().cancelSheet());
    tap(() => map().openSheet());
    assert.equal(map().sheetOn, false, "each change asks again");
    tap(() => main.renderVals().hs.closePop());
    assert.equal(main.state.pinWhy, null);

    // ★ of a skill: the PIN, then the sheet with the skill in its draft; the goal changes on Save alone.
    tap(() => map().areas.find((a) => a.name === "Strategy").cells.find((c) => c.name === "Endgame").pick());
    assert.equal(q(".cm-goal-go").getAttribute("aria-label"), "Make it the goal, behind the PIN");
    tap(() => map().s.toggleGoal());
    assert.equal(map().s.n, undefined, "the pop-over gives way to the PIN");
    pin();
    assert.deepEqual(map().draftRows.map((r) => r.n), ["Logic and reasoning", "Perspective", "Endgame"]);
    assert.deepEqual(map().goalChips.map((g) => g.n), ["Logic and reasoning", "Perspective"]);
    tap(() => map().saveSheet());
    assert.deepEqual(map().goalChips.map((g) => g.n), ["Logic and reasoning", "Perspective", "Endgame"]);

    // Portrait without the letter: the indicators as the adult's, and nothing in place of a letter.
    tap(() => map().tabs[2].go());
    kid.app.settle();
    assert.deepEqual([...kid.frame.querySelectorAll(".cm-kpi-v")].map(flat), ["23 of 63", "74%", "1 in 5 tasks", "4 days a week", "5 skills"], "the child sees the indicators");
    assert.equal(q(".cm-letter, .cm-port-empty"), null);
    // With the tutor's letter: in place of the letter and its books that it is a grown-up's, with no word about the learner.
    tap(() => main.setState({ cogLetters: true }));
    assert.equal(q(".cm-port").getAttribute("aria-busy"), "false");
    assert.equal(kid.frame.querySelectorAll(".cm-kpi").length, 5);
    assert.equal(q(".cm-letter, .cm-book, .cm-l-foot"), null);
    assert.equal(flat(q("#cm-port-grown-title")), "The tutor’s letter is for a grown-up");
    tap(() => map().p.openLetter());
    assert.match(flat(kid.frame), /Enter the PIN To read the tutor’s letter/);
    pin();
    assert.equal(flat(q("#cm-letter-title")), "The tutor’s letter · December");
    assert.equal(q("#cm-port-grown-title"), null);
    assert.equal(kid.frame.querySelectorAll(".cm-book").length, 3);
    assert.ok(q(".cm-goal .cm-lockb"), "the letter's PIN leaves the goal behind the PIN");
    assert.equal(q(".cm-l-acts .cm-act").getAttribute("aria-label"), "The goal is full — change, behind the PIN", "Endgame made the goal three");
    tap(() => map().p.goal.go());
    assert.equal(main.state.pinWhy, "goal");
    pin();
    assert.equal(map().sheetOn, true);
    assert.equal(map().q, "Division with remainder", "the sheet at the skill, a place to make for it");
    tap(() => map().cancelSheet());
    tap(() => map().tabs[0].go());
    tap(() => map().tabs[2].go());
    assert.equal(q(".cm-letter"), null, "the letter closes once the tab changes");
    assert.ok(q("#cm-port-grown-title"));
    await closed(kid);
  }
});

test("a child's cognitive map: a skill with no tasks for the profile grey by the hourglass, why in the legend, under the key and in its pop-over, not given nor made the goal, the skills after it ready; the adult's map as before", async () => {
  const flat = (el) => el.textContent.replace(/\s+/g, " ").trim();
  const WHY = "Its tasks need the tutor, not open for this profile yet";
  const closed = async (w) => (w.doc.defaultView.close(), new Promise((resolve) => setImmediate(resolve)));
  const label = (w, n) => [...w.frame.querySelectorAll("button.cm-cell")].map((b) => b.getAttribute("aria-label")).find((l) => l.startsWith(n + " — "));
  for (const device of ["ipad", "phone"]) {
    const adult = await drawState("cog", device);
    assert.equal(label(adult, "Rounding"), "Rounding — Ready to start", device);
    assert.equal(label(adult, "Negative numbers"), "Negative numbers — Locked", device);
    assert.equal(label(adult, "Cube nets"), "Cube nets — Locked", device);
    assert.equal(adult.frame.querySelector(".cm-key-why"), null, `${device}: no line why on the adult's map`);
    await closed(adult);

    const kid = await drawState("later-cog", device);
    const map = () => kid.app.vals("CognitiveMap");
    const tap = (fn) => (fn(), kid.app.flush());
    for (const n of ["Rounding", "Area of a shape"]) assert.equal(label(kid, n), n + " — Needs the tutor", `${device}: ${n}`);
    for (const n of ["Negative numbers", "Cube nets"]) assert.equal(label(kid, n), n + " — Ready to start", `${device}: ${n} builds on one with no tasks`);
    assert.equal(label(kid, "Weighings"), "Weighings — Locked", `${device}: the others as they were`);
    const cell = (area, n) => map().areas.find((a) => a.name === area).cells.find((c) => c.name === n);
    const lockCell = cell("Logic and reasoning", "Weighings"), cellN = cell("Numbers and counting", "Rounding");
    assert.deepEqual([cellN.bg, cellN.fg, cellN.bd], [lockCell.bg, lockCell.fg, "1.5px solid #AEAEB2"], `${device}: grey as locked, its ring`);
    assert.notEqual(cellN.d, lockCell.d, `${device}: the hourglass, not the lock`);
    assert.equal(flat(kid.frame.querySelector(".cm-key-why")), WHY, `${device}: the line why under the key`);
    assert.ok(!map().queue.some((q) => ["Rounding", "Area of a shape"].includes(q.n)), `${device}: Next gives none of their tasks`);
    assert.deepEqual(map().queue.map((q) => q.n), ["Truth and lies", "Light and shade", "Euler circles", "Fractions", "Trying every case"], `${device}: the goal's skills by turns`);

    // The legend: its cell after Locked, why under its word.
    tap(() => map().toggleLegend());
    assert.deepEqual(map().legend.map((l) => l.w), ["Mastered", "Time to review", "In progress", "Ready to start", "Locked", "Needs the tutor", "Feedback by criteria"]);
    const rows = [...kid.frame.querySelectorAll(".cm-legend .cm-leg-row")].map(flat);
    assert.ok(rows.includes("Needs the tutor" + WHY), `${device}: the legend's row: ${rows}`);
    tap(() => map().closePop());

    // Its pop-over: the word, and why in place of Practise and of ★; what it opens ready to start.
    tap(() => cellN.pick());
    const dialog = kid.frame.querySelector("[role='dialog'][aria-label='Rounding']");
    assert.equal(flat(dialog.querySelector(".cm-tag")), "Needs the tutor");
    assert.equal(flat(dialog.querySelector(".cm-why")), WHY);
    assert.equal(dialog.querySelector(".cm-acts button"), null, `${device}: no action, nor a goal of it`);
    assert.deepEqual(map().s.post.map((p) => p.n), ["Negative numbers"]);
    tap(() => map().closePop());

    // A skill after it: its path passes it, as mastered.
    tap(() => cell("Space and shapes", "Cube nets").pick());
    assert.equal(map().s.hasPath, false, `${device}: nothing to master first`);
    assert.ok(kid.frame.querySelector("[role='dialog'][aria-label='Cube nets'] .cm-acts .cm-go"), `${device}: Practise`);
    tap(() => map().closePop());

    // Progress: the same cell in every week, and the skill after it ready once the rest of what it builds on is mastered.
    tap(() => map().tabs[1].go());
    kid.app.settle();
    const at = (n) => map().h.rows.find((r) => r.name === "Numbers and counting").cells[map().areas.find((a) => a.name === "Numbers and counting").cells.findIndex((c) => c.name === n)];
    for (const w of ["12", "1"]) {
      tap(() => map().h.onWeek({ target: { value: w } }));
      assert.equal(at("Rounding").bd, "1.5px solid #AEAEB2", `${device}: week ${w}`);
    }
    assert.equal(at("Negative numbers").w, "Locked", `${device}: week 1, Subtraction not mastered yet`);
    tap(() => map().h.onWeek({ target: { value: "12" } }));
    assert.equal(at("Negative numbers").w, "Ready to start", `${device}: week 12`);
    await closed(kid);
  }

  // A child's map from the state of its own, and the sheet's search, which makes no goal of it.
  const legend = await drawState("later-cog-no-tasks", "ipad");
  assert.ok(flat(legend.frame.querySelector(".cm-legend")).includes("Needs the tutor" + WHY));
  await closed(legend);
  const pop = await drawState("later-cog-no-tasks-skill", "phone");
  assert.equal(flat(pop.frame.querySelector("[role='dialog'][aria-label='Rounding'] .cm-why")), WHY);
  const main = pop.app.find("Main")[0].comp;
  pop.app.vals("CognitiveMap").closePop();
  pop.app.flush();
  pop.app.vals("CognitiveMap").openSheet();
  pop.app.flush();
  for (const k of "1234") { main.renderVals().hs.pinKeys.find((x) => x.label === k).go(); pop.app.flush(); }
  pop.app.vals("CognitiveMap").onQ({ target: { value: "Rounding" } });
  pop.app.flush();
  assert.equal(pop.app.vals("CognitiveMap").resTitle, "Needs the tutor: no goal");
  assert.deepEqual(pop.app.vals("CognitiveMap").results, []);
  await closed(pop);

  // The words and the hourglass are the skill map's of Main.dc.html.
  const main0 = await readSource("Main"), cog = (await drawState("later-cog", "ipad"));
  assert.ok(main0.includes("why: '" + WHY + "'") && main0.includes("line: '" + cog.app.vals("CognitiveMap").hourglass + "'"), "the skill map's words and hourglass");
  await closed(cog);

  // The same map drawn for the child after the adult: a goal of a skill with no tasks for the child goes.
  const A = source(`<dc-import name="CognitiveMap" child="{{child}}"></dc-import>`, `class Component extends DCLogic { state = { child: false }; renderVals() { return this.state; } }`);
  const own = await mountOwn({ A, CognitiveMap: await readSource("CognitiveMap") });
  const cm = () => own.app.vals("CognitiveMap");
  cm().areas.find((a) => a.name === "Numbers and counting").cells.find((c) => c.name === "Rounding").pick();
  own.app.flush();
  cm().s.toggleGoal();
  own.app.flush();
  assert.deepEqual(cm().goalChips.map((g) => g.n), ["Logic and reasoning", "Perspective", "Rounding"]);
  own.inst.comp.setState({ child: true });
  own.app.flush();
  assert.deepEqual(cm().goalChips.map((g) => g.n), ["Logic and reasoning", "Perspective"]);
  own.dom.window.close();
});

test("the cognitive map on a computer: the window's own size past the sign-in, the iPad's layout from 600 and the phone's below; a profile with no subject has the title and the way to Subjects", async () => {
  const flat = (el) => el.textContent.replace(/\s+/g, " ").trim();
  const closed = async (w) => (w.doc.defaultView.close(), new Promise((resolve) => setImmediate(resolve)));
  const root = (w) => w.frame.querySelector("dc-import > div");
  const sizeOf = (el) => [el.style.width, el.style.height];

  const signin = await drawState("signin", "desktop");
  assert.deepEqual(sizeOf(root(signin)), ["1920px", "1080px"], "the sign-in at 1920 × 1080");
  await closed(signin);
  const cog = await drawState("cog", "desktop");
  assert.deepEqual(sizeOf(root(cog)), ["100%", "100%"], "the map fills the window");
  assert.equal(cog.app.find("CognitiveMap")[0].comp.props.device, "desktop");
  assert.equal(cog.frame.querySelector(".cm").className, "cm cm-pad cm-win", "the iPad's layout, by the window's width");
  assert.equal(cog.frame.querySelector("nav.nt-nav [aria-current=page]").textContent.trim(), "Cognitive map");
  assert.ok(cog.frame.querySelector(".cm-ctrls .cm-tabs") && cog.frame.querySelector(".cm-ctrls .cm-next"), "the tabs, Next and ? keep together");
  const account = cog.app.find("Main")[0].comp.homePops(false).account;
  assert.match(account, /^right: calc\(max\(0px, \(100% - 74rem\) \/ 2\) \+ 36px\)/, "the profile's menu moves in with its pill");
  await closed(cog);

  // A window narrower than 600: the phone's layout, the map's and the row of places', and back from 600 as the window widens.
  const keep = { innerWidth: globalThis.innerWidth, addEventListener: globalThis.addEventListener, removeEventListener: globalThis.removeEventListener };
  const heard = new Set();
  Object.assign(globalThis, { innerWidth: 420, addEventListener: (k, fn) => heard.add(fn), removeEventListener: (k, fn) => heard.delete(fn) });
  try {
    const narrow = await drawState("cog-skill", "desktop");
    assert.equal(narrow.app.find("CognitiveMap")[0].comp.props.device, "phone");
    assert.equal(narrow.frame.querySelector(".cm").className, "cm cm-phone cm-win", "the phone's layout, its sizes on the line");
    assert.deepEqual(sizeOf(root(narrow)), ["100%", "100%"]);
    assert.equal(narrow.frame.querySelector(".cm-pop[role=dialog]").className, "cm-pop", "a skill's pop-over a sheet");
    assert.equal(heard.size, 1, "the board listens to the window's width");
    globalThis.innerWidth = 600;
    for (const fn of heard) fn();
    narrow.app.flush();
    assert.equal(narrow.frame.querySelector(".cm").className, "cm cm-pad cm-win");
    assert.equal(narrow.frame.querySelector(".cm-pop[role=dialog]").className, "cm-pop cm-skpop cm-skpop-r cm-skpop-up");
    await closed(narrow);
    globalThis.innerWidth = 420;
    const narrowSignin = await drawState("signin", "desktop");
    assert.deepEqual(sizeOf(root(narrowSignin)), ["1920px", "1080px"], "the sign-in keeps its board in a narrow window");
    await closed(narrowSignin);
  } finally {
    Object.assign(globalThis, keep);
    for (const k of Object.keys(keep)) if (keep[k] === undefined) delete globalThis[k];
  }

  for (const device of ["ipad", "phone", "desktop"]) {
    const none = await drawState("cog-empty", device);
    const map = none.frame.querySelector(".cm");
    assert.equal(map.querySelector(".cm-h1").textContent, "Cognitive map");
    assert.equal(flat(map.querySelector(".cm-sum")), "", "no line of what is mastered");
    for (const sel of [".cm-tabs", ".cm-next", ".cm-q", ".cm-goal", ".cm-areas", ".cm-key"]) assert.equal(map.querySelector(sel), null, `no ${sel}`);
    assert.match(flat(map.querySelector(".cm-prog-empty")), /^No subjects yet The map gathers the skills of every subject this profile learns.* Open Subjects$/);
    [...map.querySelectorAll("button")].find((b) => b.textContent === "Open Subjects").dispatchEvent(new none.doc.defaultView.MouseEvent("click", { bubbles: true }));
    none.app.flush();
    assert.equal(none.app.find("Main")[0].comp.state.screen, "subjects", "Open Subjects leads to Subjects");
    await closed(none);
  }
  const sheet = await drawState("cog-goal-sheet", "ipad");
  sheet.app.find("Main")[0].comp.setState({ cogNone: true });
  sheet.app.flush();
  sheet.app.flush();
  assert.equal(sheet.frame.querySelector(".cm-sheet"), null, "no goal sheet over a map with no subject");
  assert.equal(sheet.app.find("CognitiveMap")[0].comp.state.sheet, false);
  await closed(sheet);
});

// The rules of a source's helmet at its top level, each its selector and its declarations, the box's shorthands as their longhands.
function helmetRules(text) {
  const css = /<style>([\s\S]*?)<\/style>/.exec(text)[1].replace(/\/\*[\s\S]*?\*\//g, "");
  const BOX = { padding: ["padding-top", "padding-right", "padding-bottom", "padding-left"], margin: ["margin-top", "margin-right", "margin-bottom", "margin-left"],
    "border-radius": ["border-top-left-radius", "border-top-right-radius", "border-bottom-right-radius", "border-bottom-left-radius"], gap: ["row-gap", "column-gap"] };
  const expand = (k, v) => {
    const L = BOX[k], p = v.split(/\s+(?![^(]*\))/);
    if (!L) return [[k, v]];
    if (L.length === 2) return [[L[0], p[0]], [L[1], p[1] ?? p[0]]];
    const [t, r = t, b = t, l = r] = p;
    return [[L[0], t], [L[1], r], [L[2], b], [L[3], l]];
  };
  const out = [];
  let depth = 0, start = 0, sel = null, inAt = false;
  for (let i = 0; i < css.length; i++) {
    if (css[i] === "{") { if (depth === 0) { sel = css.slice(start, i).trim(); inAt = sel.startsWith("@"); start = i + 1; } depth++; }
    else if (css[i] === "}") {
      depth--;
      if (depth === 0) {
        if (!inAt) out.push({ sel, decls: css.slice(start, i).split(/;(?![^(]*\))/).map((d) => d.trim()).filter(Boolean).flatMap((d) => { const k = d.indexOf(":"); return expand(d.slice(0, k).trim(), d.slice(k + 1).trim()); }) });
        start = i + 1;
      }
    }
  }
  return out;
}

test("the cognitive map on a computer's window: each size the phone sets otherwise than the iPad runs along a line from 390 to 1194, at no step at 600", async () => {
  const rules = helmetRules(await readSource("CognitiveMap"));
  const px = (v) => (v === "0" ? 0 : /^-?\d*\.?\d+px$/.test(v ?? "") ? parseFloat(v) : null);
  const last = (list, k) => { let v; for (const r of list) for (const [key, val] of r.decls) if (key === k) v = val; return v; };
  const of = (sel) => rules.filter((r) => r.sel === sel || r.sel === ".cm-pad " + sel);
  // A clamp of the line at a width: the phone's value at 390, the iPad's at 1194, held beyond them.
  const at = (v, w) => {
    const m = /^clamp\((-?[\d.]+)px, calc\((-?[\d.]+)px \+ (-?[\d.]+) \* \(100vw - 390px\)\), (-?[\d.]+)px\)$/.exec(v);
    assert.ok(m, `a line: ${v}`);
    return Math.min(+m[4], Math.max(+m[1], +m[2] + +m[3] * (w - 390)));
  };
  let lines = 0;
  for (const phone of rules.filter((r) => r.sel.startsWith(".cm-phone ") && !r.sel.includes(","))) {
    const sel = phone.sel.slice(".cm-phone ".length);
    if (sel === ".cm-pop" || sel === ".cm-sheet") continue;
    const tail = sel.split(/[ >]/).pop();
    const win = rules.filter((r) => r.sel === ".cm.cm-win " + sel);
    for (const [k, v] of phone.decls) {
      const p = px(v);
      if (p === null) continue;
      const iv = last(of(sel), k) ?? (tail === sel ? undefined : last(of(tail), k)) ?? (/^(padding|margin|row-gap|column-gap|border-)/.test(k) ? "0" : undefined);
      const i = px(iv);
      if (i === null || i === p) continue;
      const line = last(win, k);
      assert.ok(line, `${sel} ${k}: ${p} on the phone, ${i} on the iPad, a line on a computer`);
      assert.ok(Math.abs(at(line, 390) - p) < 0.01 && Math.abs(at(line, 1194) - i) < 0.01, `${sel} ${k} runs from ${p} to ${i}`);
      assert.ok(Math.abs(at(line, 600) - at(line, 599.9)) < 0.05, `${sel} ${k} does not step at 600`);
      lines++;
    }
  }
  assert.ok(lines > 150, `the sizes on lines: ${lines}`);

  // The boards keep their own; a computer's window takes its class, on both sides of 600.
  const cog = await drawState("cog-progress", "desktop");
  assert.match(cog.frame.querySelector(".cm-grid").getAttribute("style"), /^top: calc\(var\(--y0\) - [\d.]+ \* var\(--dy\)\)$/, "the counts by the plot's line");
  assert.ok(cog.frame.querySelector(".nt-win .ph-home"), "the page's insets on their line");
  cog.doc.defaultView.close();
  for (const device of ["ipad", "phone"]) {
    const board = await drawState("cog-progress", device);
    assert.match(board.frame.querySelector(".cm-grid").getAttribute("style"), /^top: \d+px$/, `the ${device}'s own plot`);
    assert.ok(!board.frame.querySelector(".cm-win, .nt-win"), `the ${device}'s own sizes`);
    board.doc.defaultView.close();
  }
});

test("an import of a source that is not loaded, and a name that is no source's, are errors", async () => {
  await assert.rejects(mountOwn({ A: source("<p></p>", "class Component extends DCLogic { renderVals() { return {}; } }") }, "../x"), /not a source's name: \.\.\/x/);
  const { app, inst } = await mountOwn({ A: source("<sc-if value='{{on}}'><dc-import name='C'></dc-import></sc-if>", "class Component extends DCLogic { state = { on: false }; renderVals() { return this.state; } }") });
  inst.comp.setState({ on: true });
  assert.throws(() => app.flush(), /<dc-import name="C">: no such source/);
});

test("a component that keeps setting its state as it draws, and timers that keep coming, stop with an error", async () => {
  const loop = await mountOwn({ A: source("<p></p>", "class Component extends DCLogic { state = { n: 0 }; componentDidUpdate() { this.setState({ n: this.state.n + 1 }); } renderVals() { return {}; } }") });
  loop.inst.comp.setState({ n: 1 });
  assert.throws(() => loop.app.flush(), /keeps setting its state/);
  const ticks = await mountOwn({ A: source("<p></p>", "class Component extends DCLogic { componentDidMount() { const t = () => setTimeout(t, 10); t(); } renderVals() { return {}; } }") });
  assert.throws(() => ticks.app.settle(20), /timers keep coming/);
});

test("an import made and gone before it is drawn is never drawn nor called back", async () => {
  globalThis.__log = [];
  const B = source("<b>b</b>", "class Component extends DCLogic { componentDidMount() { globalThis.__log.push('mount'); } componentWillUnmount() { globalThis.__log.push('unmount'); } renderVals() { return {}; } }");
  const A = source('<sc-if value="{{on}}"><dc-import name="B"></dc-import></sc-if>', "class Component extends DCLogic { state = { on: true }; componentDidMount() { this.setState({ on: false }); } renderVals() { return this.state; } }");
  const { frame, app } = await mountOwn({ A, B });
  app.flush();
  assert.equal(frame.querySelector("b"), null);
  assert.deepEqual(globalThis.__log, []);
  assert.equal(app.find("B").length, 0);
  delete globalThis.__log;
});

test("the clock runs the timer due first, forgets one cleared, and runs live ones by the window's timers", async () => {
  const clock = new Clock();
  const ran = [];
  clock.set(() => ran.push("b"), 20);
  const a = clock.set(() => ran.push("a"), 10);
  clock.set(() => ran.push("c"), 20);
  const gone = clock.set(() => ran.push("gone"), 5);
  clock.clear(gone);
  clock.set(() => ran.push("now"));
  while (clock.next());
  assert.deepEqual(ran, ["now", "a", "b", "c"]);
  assert.equal(clock.now, 20);
  assert.equal(clock.run(a), false, "a timer runs once");
  const live = new Clock(true);
  await new Promise((resolve) => live.set(resolve, 1));
  assert.equal(live.pending.size, 0);
  live.hold = true;
  let held = 0;
  live.set(() => held++, 1);
  await new Promise((resolve) => setTimeout(resolve, 20));
  assert.equal(held, 0, "a held timer waits");
  assert.equal(live.next(), true);
  assert.equal(held, 1);
});

test("the page opens a state by its address and says it is ready", async () => {
  const base = pathToFileURL(path.join(ROOT, "tools", "mockup", "page.mjs"));
  const fetchFn = async (url) => {
    const file = fileURLToPath(url);
    return fs.existsSync(file) ? { ok: true, text: async () => fs.readFileSync(file, "utf8") } : { ok: false, status: 404 };
  };
  const open = async (query, fetcher = fetchFn) => {
    const dom = new JSDOM('<!doctype html><html><head></head><body><div id="frame"></div></body></html>', { url: "http://127.0.0.1/tools/mockup/" + query });
    const app = await start(dom.window, { fetchFn: fetcher, base });
    return { doc: dom.window.document, app };
  };

  const phone = await open("?screen=home-pages&device=phone");
  assert.equal(phone.doc.documentElement.dataset.ready, "true");
  assert.equal(phone.doc.title, "Home, the pages from paper on this device · phone");
  assert.equal(phone.app.find("Main")[0].comp.state.pagesOpen, true);
  assert.equal(phone.app.clock.live, true, "from the state on, the timers run live");

  const ipad = await open("?screen=module-task");
  assert.equal(ipad.app.find("Main")[0].comp.props.device, "ipad", "the iPad by default");
  assert.equal(ipad.doc.head.querySelector('link[href*="googleapis"]'), null, "the fonts of Google are not loaded");
  assert.ok(ipad.doc.head.querySelector("style"), "the helmet's styles are");

  // The work being read: the timer that would end it waits for the first tap, which runs it.
  const reading = await open("?screen=module-task-reading&device=phone");
  const comp = reading.app.find("Main")[0].comp;
  assert.equal(comp.state.verdict.kind, "reading");
  assert.equal(reading.app.clock.hold, true);
  await new Promise((resolve) => setTimeout(resolve, 1500));
  assert.equal(comp.state.verdict.kind, "reading", "the live timer did not end it");
  reading.doc.dispatchEvent(new reading.doc.defaultView.Event("keydown"));
  assert.equal(comp.state.verdict.kind, "no", "the first key runs it");
  assert.equal(reading.app.clock.hold, false);

  const list = await open("");
  assert.equal(list.doc.querySelectorAll(".states li").length, STATES.length);
  assert.equal(list.doc.querySelector(".states a").getAttribute("href"), "?screen=signin&device=ipad");
  assert.equal(list.doc.documentElement.dataset.ready, "true");

  for (const [query, reason] of [
    ["?screen=nowhere", /no state nowhere/],
    ["?screen=home&device=watch", /no device watch/],
    ["?screen=home&device=desktop", /no desktop for home: a computer draws the sign-in's steps and the cognitive map alone/],
  ]) {
    const bad = await open(query);
    assert.equal(bad.doc.documentElement.dataset.ready, "error");
    assert.match(bad.doc.querySelector(".error").textContent, reason);
  }
  const missing = await open("?screen=home", async () => ({ ok: false, status: 404 }));
  assert.match(missing.doc.querySelector(".error").textContent, /\/draft\/mockup\/Main\.dc\.html: 404/);
});

test("the page's sources are beside it, in draft/mockup/", async () => {
  const seen = [];
  const load = sourceLoader(async (url) => (seen.push(url.href), { ok: true, text: async () => "x" }), "http://127.0.0.1/spec/tools/mockup/page.mjs");
  assert.equal(await load("Main"), "x");
  assert.deepEqual(seen, ["http://127.0.0.1/spec/draft/mockup/Main.dc.html"]);
});

test("the server gives the two folders alone, and / leads to the page", async () => {
  const server = createServer();
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();
  const get = (p, method = "GET") =>
    new Promise((resolve, reject) => {
      const req = http.request({ host: "127.0.0.1", port, path: p, method }, (res) => {
        let body = "";
        res.on("data", (c) => (body += c));
        res.on("end", () => resolve({ status: res.statusCode, type: res.headers["content-type"], location: res.headers.location, body }));
      });
      req.on("error", reject);
      req.end();
    });
  try {
    assert.deepEqual(await get("/?screen=home&device=phone").then((r) => [r.status, r.location]), [302, "/tools/mockup/?screen=home&device=phone"]);
    assert.equal((await get("/")).location, "/tools/mockup/");
    const index = await get("/tools/mockup/?screen=home");
    assert.equal(index.status, 200);
    assert.match(index.body, /import \{ start \} from "\.\/page\.mjs"/);
    assert.equal((await get("/tools/mockup/runtime.mjs")).type, "text/javascript; charset=utf-8");
    assert.equal((await get("/draft/mockup/Main.dc.html")).status, 200);
    assert.equal((await get("/draft/mockup/Main.dc.html", "HEAD")).body, "");
    for (const p of ["/docs/product.md", "/tools/mockup/../../docs/product.md", "/tools/mockup/%2e%2e/%2e%2e/RUN.md", "/draft/mockup/nope.html", "/tools/mockup/test/mockup.test.mjs.bak", "/draft/%E0%A4%A.html", "/draft/mockup/"]) {
      assert.equal((await get(p)).status, 404, p);
    }
    assert.equal((await get("/draft/mockup/Main.dc.html", "POST")).status, 404);
  } finally {
    server.close();
  }
});

test("a path out of the folders by a link is not served", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "mockup-"));
  try {
    for (const f of FOLDERS) fs.mkdirSync(path.join(root, f), { recursive: true });
    fs.writeFileSync(path.join(root, "secret.html"), "no");
    fs.writeFileSync(path.join(root, "draft/mockup/a.html"), "yes");
    fs.symlinkSync(path.join(root, "secret.html"), path.join(root, "draft/mockup/link.html"));
    assert.equal(fileOf(root, "/draft/mockup/a.html"), fs.realpathSync(path.join(root, "draft/mockup/a.html")));
    assert.equal(fileOf(root, "/draft/mockup/link.html"), null);
    assert.equal(fileOf(root, "/draft/mockup/a.html%00.html"), null);
    assert.deepEqual([...servedFiles(root).keys()], ["/draft/mockup/a.html"]);
    fs.rmSync(path.join(root, "tools"), { recursive: true });
    assert.deepEqual([...servedFiles(root).keys()], ["/draft/mockup/a.html"], "a folder that is not there gives nothing");
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("the port is 8156, or --port", async () => {
  assert.equal(portOf([]), 8156);
  assert.equal(portOf(["--port", "9000"]), 9000);
  assert.equal(portOf(["--port=9001"]), 9001);
  assert.throws(() => portOf(["--port", "x"]), /not a port: x/);
  assert.throws(() => portOf(["--port"]), /not a port: undefined/);
  assert.throws(() => portOf(["--port="]), /not a port: $/);
  assert.throws(() => portOf(["--prot", "1"]), /not an argument of the mockup's server: --prot/);
  const said = [];
  const server = main(["--port", "0"], (line) => said.push(line));
  await new Promise((resolve) => server.on("listening", resolve));
  server.close();
  assert.match(said[0], /^The interface mockup: http:\/\/127\.0\.0\.1:\d+\/ /);
});

