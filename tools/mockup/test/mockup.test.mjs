// The tests of the mockup's runtime, its page, its server and what its screens do; every state drawn
// on each device is in states-<device>.test.mjs. They draw the sources of draft/mockup/ as they are, under
// jsdom: spec's container has no browser.

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { JSDOM } from "jsdom";
import YAML from "yaml";
import { readMarks } from "../../format-check/marks.mjs";
import { App, Clock, compileTemplate, parseSource } from "../runtime.mjs";
import { STATES, chain, reach } from "../states.mjs";
import { BOARDS, start, sourceLoader } from "../page.mjs";
import { FOLDERS, ROOT, createServer, fileOf, main, portOf, servedFiles } from "../serve.mjs";
import { SOURCES, drawState, page, readSource } from "./draw.mjs";

const README = path.join(SOURCES, "README.md");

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
  assert.ok(cited.some((m) => m[1] === "Lesson"), "and those of Lesson.dc.html");
  for (const [, file, n, words] of cited) {
    const line = fs.readFileSync(path.join(SOURCES, `${file}.dc.html`), "utf8").split("\n")[Number(n) - 1] || "";
    assert.match(line, /<!-- =+ /, `${file}:${n} opens a part of the template`);
    const head = line.replace(/^\s*<!-- =+ /, "").replace(/ =+ -->\s*$/, "");
    assert.ok(head.startsWith(words.trim()), `${file}:${n} opens «${words.trim()}»: ${head}`);
  }
});

// The lesson's script cannot import the format's reader, so it keeps a copy: the copy reads every
// vector of the reading of marks as the reader does, and format-check holds the reader to the vectors.
test("the lesson reads the marks of every vector of format/vectors/marks/ as the format's reader", async () => {
  const folder = path.join(ROOT, "format", "vectors", "marks");
  const files = fs.readdirSync(folder).filter((name) => name.endsWith(".yaml"));
  assert.ok(files.length >= 6, "the vectors of the reading of marks are there");
  const { app } = await mountOwn({ Lesson: await readSource("Lesson") }, "Lesson", { device: "ipad" });
  const lesson = app.find("Lesson")[0].comp;
  for (const name of files) {
    const vector = YAML.parse(fs.readFileSync(path.join(folder, name), "utf8"));
    assert.deepEqual(lesson.readMarks(vector.words, vector.strokes), readMarks(vector.words, vector.strokes), name);
  }
});

// The lesson judges a step by the format's check marks: the marks expected, the marks on other places
// unless they are ignored, and the first entry of wrong that matches, its words and its trap, a ring
// round each place that holds a wrong mark, and none round a place that only lacks its mark.
test("the lesson judges a step's marks by the format's check marks", async () => {
  const { app } = await mountOwn({ Lesson: await readSource("Lesson") }, "Lesson", { device: "ipad" });
  const judge = (check, marks) => app.find("Lesson")[0].comp.judgeMarks(check, marks);
  const loopOnB = { tap: "loop", places: [{ place: "B", mark: "loop" }], otherwise: "Tap it.", wrong: [{ place: "A", mark: "loop", trap: true, text: "A has a hat." }] };
  assert.deepEqual(judge(loopOnB, [{ place: "B", mark: "loop" }]), { right: true });
  assert.deepEqual(judge(loopOnB, [{ place: "A", mark: "loop" }, { place: "B", mark: "loop" }]), { right: false, text: "A has a hat.", trap: true, rings: ["A"] }, "a ring on A too");
  assert.deepEqual(judge(loopOnB, [{ place: "A", mark: "loop" }]), { right: false, text: "A has a hat.", trap: true, rings: ["A"] }, "B, which only lacks its ring, has no ring of a verdict");
  assert.deepEqual(judge(loopOnB, []), { right: false, text: "Tap it.", trap: false, rings: [] }, "nothing put: otherwise, and no ring to show the answer");
  const crossed = { tap: "cross_out", places: [{ place: "A", mark: "cross_out" }], otherwise: "Cross out A." };
  const extra = [{ place: "A", mark: "cross_out" }, { place: "C", mark: "mark" }];
  assert.deepEqual(judge(crossed, extra), { right: false, text: "Cross out A.", trap: false, rings: ["C"] }, "a mark on another place is wrong");
  assert.deepEqual(judge({ ...crossed, others: "ignored" }, extra), { right: true }, "unless the others are ignored");
});

// No stroke on a part is read: on Key's step 1, which expects the question's words, a ring drawn
// round a card leaves the sheet empty for Check.
test("a stroke on a card is scratch on a step of the pen too", async () => {
  const { app } = await drawState("signs-key-1-lit", "ipad");
  const lesson = () => app.find("Lesson")[0].comp;
  lesson().setState({ ink: {} });
  app.settle();
  const b = lesson().boxes();
  const { x, y, width, height } = b.A;
  const ring = Array.from({ length: 41 }, (_, i) => [x + width / 2 + Math.cos((i / 40) * 2 * Math.PI) * width * 0.6, y + height / 2 + Math.sin((i / 40) * 2 * Math.PI) * height * 0.6]);
  lesson().addStrokes([ring]);
  app.settle();
  lesson().check();
  app.settle();
  assert.equal(lesson().state.verdict.title, "The sheet is empty");
});

test("after Correct the step is done: no card or cell takes a tap, and Next fixes its marks as judged", async () => {
  const { app } = await drawState("signs-key-3-right", "ipad");
  const lesson = () => app.find("Lesson")[0].comp;
  const card = (id) => app.vals("Lesson").W.cards.find((c) => c.id === id);
  assert.deepEqual([lesson().state.ok, card("B").hasRing, card("E").pick], [true, true, null], "Correct, B ringed, and E no button");
  lesson().tapPart("E");
  app.settle();
  assert.deepEqual([lesson().state.ok, card("E").hasCross, card("B").hasRing], [true, true, true], "a tap changes nothing");
  const { app: table } = await drawState("signs-key-4-right", "ipad");
  const cell = (id) => table.vals("Lesson").W.cells.find((c) => c.id === id);
  assert.deepEqual([cell("A-horns").text, cell("A-horns").pick, cell("A-horns").tab], ["✓", null, "-1"], "a cell of a right table takes no tap");
});

// On Key's step 4 a tap goes round in a cell: ✓, then ✗, then empty; a fixed card takes none.
test("Key's step 4 fills a cell by taps: ✓, ✗, empty, and the cards fixed before take none", async () => {
  const { app } = await drawState("signs-key-3-right", "ipad");
  const lesson = () => app.find("Lesson")[0].comp;
  lesson().next();
  app.settle();
  const cell = () => app.vals("Lesson").W.cells.find((c) => c.id === "A-horns");
  const seen = [cell().text];
  for (let n = 0; n < 3; n++) {
    cell().pick();
    app.settle();
    seen.push(cell().text);
  }
  assert.deepEqual(seen, ["", "✓", "✗", ""]);
  assert.equal(app.vals("Lesson").W.cards.find((c) => c.id === "B").pick, null, "B, ringed by step 3, takes no tap");
});

// On a step whose marks have tap, a press on a card that does not move toggles the program's mark,
// a card fixed by an earlier step takes no tap, and a press that moves draws scratch Check does not read.
test("Key's steps 2 and 3 take taps on the cards, and the pen on the cards is scratch", async () => {
  const { app } = await drawState("signs-key-1-right", "ipad");
  const lesson = () => app.find("Lesson")[0].comp;
  const card = (id) => app.vals("Lesson").W.cards.find((c) => c.id === id);
  const press = (pts) => {
    lesson().pen = { pts };
    lesson().inkUp();
    app.settle();
  };
  app.vals("Lesson").v.primary();
  app.settle();
  const b = lesson().boxes();
  const mid = (id, dx = 0) => [b[id].x + b[id].width / 2 + dx, b[id].y + b[id].height / 2];
  press([mid("C"), mid("C", 6)]);
  assert.deepEqual([card("C").hasCross, card("C").fade, lesson().state.ink.key.length], [true, 0.32, 0], "a press that stays within 10 is a tap");
  press([mid("C")]);
  assert.equal(card("C").hasCross, false, "a second tap takes the mark off");
  press([mid("C"), mid("C", 20)]);
  assert.deepEqual([card("C").hasCross, lesson().state.ink.key.length], [false, 1], "a press that moves draws");
  press([mid("D")]);
  press([mid("C")]);
  app.vals("Lesson").v.primary();
  app.settle();
  assert.equal(lesson().state.verdict.title, "Correct", "the stroke on C is scratch: C and D tapped are right");
  app.vals("Lesson").v.primary();
  app.settle();
  press([mid("C")]);
  assert.deepEqual([card("C").hasCross, card("C").crossOp, card("D").hasCross, card("D").tab, card("D").pick], [true, 0.45, true, "-1", null], "fixed by step 2: fainter, and no tap takes it off");
});

test("On your own: a written answer wrong goes by the ladder; the first wrong option makes the last answer; a second wrong one ends the task as Correct does", async () => {
  const { app } = await drawState("signs-solo-4-check", "ipad");
  const lesson = () => app.find("Lesson")[0].comp;
  const v = () => app.vals("Lesson").v;
  assert.deepEqual([lesson().state.cut, lesson().state.spent, v().band.head], [null, false, false], "Check read 17: no last answer, no line of tries");
  v().toggleOpts();
  v().opts.find((o) => o.label === "20").pick();
  app.settle();
  assert.equal(lesson().state.cut, "20");
  assert.deepEqual(v().opts.map((o) => o.label), ["14", "15", "17", "18"], "20 out of the row, the rest in a new order");
  assert.ok(v().optsOpen && v().band.head && v().band.text === "One more try — the last one", "the row stays open under its line");
  assert.deepEqual([v().verdict.hasGone, v().verdict.gone], [true, "20"]);
  assert.equal(v().opts.find((o) => o.label === "18").ring, "inset 0 0 0 1.5px #0071E3");
  // A Check on the last answer is the last answer: the written 17 wrong uses the answers up.
  lesson().pickOpt("17", true);
  app.settle();
  assert.equal(lesson().state.spent, true);
  assert.deepEqual([v().over.show, v().verdict.show, v().band.text, v().primaryLabel, v().primaryOff, v().showHint], [true, false, "No tries left", "Next", "false", false]);
  assert.ok(v().opts.every((o) => o.off === "true" && o.op === 0.4), "every option faded, none taking a tap");
  assert.ok(!v().opts.some((o) => o.bg === "#248A3D"), "the key not shown");
  v().opts.find((o) => o.label === "18").pick();
  assert.equal(lesson().state.tried.includes("18"), false, "a tap after the answers are used up is no answer");
});

// A step moved on takes its strokes on the question's words off the sheet and keeps the words it
// expects marked under the marker to the stage's end.
test("the next step of Key opens with the question clean and its signs under the marker", async () => {
  const { app } = await drawState("signs-key-2-not-yet", "ipad");
  const lesson = () => app.find("Lesson")[0].comp;
  const { kept, ink } = lesson().state;
  assert.deepEqual(kept.key, ["horns", "no-hat"], "both signs kept");
  const words = lesson().layout().P.words;
  const marked = lesson().readMarks(words, ink.key.map((st) => st.pts));
  assert.deepEqual(marked, [], "no stroke left on the question");
  assert.deepEqual(lesson().state.prog.key.map((m) => m.place), ["A", "C"], "the taps of step 2 stay");
  const lit = app.vals("Lesson").P.tokens.filter((tk) => tk.litOp === 1).map((tk) => tk.word);
  assert.deepEqual([...new Set(lit)].sort(), ["horns", "no-hat"], "both under the marker");
});

// A device whose file is missing would have no state drawn: each has states-<device>.test.mjs.
test("every device has the file of tests that draws its states", () => {
  const drawn = fs.readdirSync(import.meta.dirname).filter((name) => /^states-.*\.test\.mjs$/.test(name));
  assert.deepEqual(drawn, Object.keys(BOARDS).map((device) => `states-${device}.test.mjs`).sort());
  for (const device of Object.keys(BOARDS)) assert.match(fs.readFileSync(path.join(import.meta.dirname, `states-${device}.test.mjs`), "utf8"), new RegExp(`, everyStateDraws\\("${device}"\\)\\);$`, "m"));
});

// A child's Help: where to turn, in each language.
test("a child's Help names a grown-up to tell and no number, in text and as it is read aloud", async () => {
  const shown = async (name) => {
    const { doc, app, frame } = await drawState(name, "phone");
    const help = frame.querySelector(".nt-menu-help"), hc = app.vals("Main").hc;
    const out = { text: help.textContent.replace(/\s+/g, " "), links: help.querySelectorAll("a").length, said: hc.said, read: [...help.querySelectorAll("button")].map((b) => b.getAttribute("aria-label")).filter(Boolean) };
    doc.defaultView.close();
    return out;
  };
  const en = await shown("later-help"), ru = await shown("later-help-ru");
  assert.equal(en.said, "If something makes you sad or scared. Tell a grown-up you trust right away.");
  assert.equal(ru.said, "Если тебе грустно или страшно. Сразу расскажи взрослому, которому доверяешь.");
  for (const help of [en, ru]) {
    assert.ok(!/\d/.test(help.text), help.text);
    assert.equal(help.links, 0);
  }
  assert.deepEqual([en.read, ru.read], [["Read aloud"], ["Озвучить"]]);
});

// The children's profiles: three at most, the same count on both devices in place of the card to add, a place freed by a
// deletion; the owner's mark lights Create the profile, under the gist of parent-consent's version 3, word for word; and a
// learner from the age of digital consent of their country gets a profile that waits for their own consent.
test("three children at most: the count in place of the card, the mark, a teen's profile, a deletion freeing a place", async () => {
  const close = async (d) => (d.defaultView.close(), await new Promise((resolve) => setImmediate(resolve)));
  for (const device of ["ipad", "phone"]) {
    const full = await drawState("who-3", device);
    const v = full.app.vals("Main");
    assert.equal(v.whoSub, "3 of 3 children. To add another, delete a profile in Settings.", device);
    assert.ok(![...full.frame.querySelectorAll("button")].some((b) => b.textContent.includes("Add a learner")), `${device}: no card to add`);
    assert.deepEqual(v.profiles.map((p) => [p.name, p.cap, p.locked]),
      [[v.profiles[0].name, "You · grown-up", true], ["Comet", "Learner", false], ["Juniper", "Learner", false], ["Pebble", "Waits for their own consent", false]], device);
    assert.equal(v.whoCardW, 250, `${device}: four narrower cards`);
    await close(full.doc);
  }
  const shut = await drawState("settings-full", "ipad");
  assert.deepEqual([shut.app.vals("Main").st.addRow.off, shut.app.vals("Main").st.addRow.sub], [true, "3 of 3 children. To add another, delete a profile in Settings."]);
  await close(shut.doc);
  const freed = await drawState("settings-deleted", "ipad");
  const comp = freed.app.find("Main")[0].comp;
  assert.deepEqual(comp.state.kids.map((k) => k.name), ["Juniper", "Pebble"], "Comet deleted");
  assert.equal(freed.app.vals("Main").st.addRow.off, false, "a place free again");
  comp.setState({ screen: "who" });
  assert.equal(freed.app.vals("Main").showAdd, true, "the card to add is back");
  await close(freed.doc);

  const mark = await drawState("add-consent", "phone");
  const ad = () => mark.app.vals("Main").ad;
  assert.equal(ad().createOff, true, "no Create without the mark");
  ad().create();
  assert.equal(mark.app.find("Main")[0].comp.state.add.step, "consent", "Create does nothing without the mark");
  const legal = YAML.parse(fs.readFileSync(path.join(ROOT, "legal", "legal.yaml"), "utf8"));
  const v3 = legal.texts["parent-consent"].versions.find((x) => x.version === 3);
  assert.equal(ad().gist, v3.summary.en, "the gist of parent-consent version 3, word for word");
  ad().toggleMark();
  assert.equal(ad().createOff, false, "the mark lights Create");
  await close(mark.doc);

  const teen = await drawState("add-teen", "ipad");
  const kid = teen.app.find("Main")[0].comp.state.kids.find((k) => k.name === "Pebble");
  assert.deepEqual([kid.own, teen.app.find("Main")[0].comp.state.pinSet], [true, true], "Pebble's profile waits for their own consent");
  await close(teen.doc);
});

// The age given again, RestateAge: a profile shut till then opens with the PIN on the steps from the age, its country the profile's,
// and Give the age with the owner's mark opens it; one only due stays open; from Settings the steps come back to the page; a teen
// whose parent consented confirms or withdraws, and the withdrawal deletes the profile.
test("the age given again: a shut profile past the PIN, Settings' row, and a teen whose parent consented", async () => {
  const close = async (d) => (d.defaultView.close(), await new Promise((resolve) => setImmediate(resolve)));
  const kid = (comp, name) => comp.state.kids.find((k) => k.name === name);

  const due = await drawState("who-age-due", "ipad");
  const v = due.app.vals("Main");
  assert.deepEqual(v.profiles.slice(1).map((p) => [p.name, p.cap, p.locked]),
    [["Comet", "Age to give again", true], ["Juniper", "Learner · age to give again", false], ["Pebble", "Waits for their own consent", false]]);
  v.profiles.find((p) => p.name === "Juniper").pick();
  assert.equal(due.app.find("Main")[0].comp.state.screen, "home", "a profile only due opens");
  await close(due.doc);

  const steps = await drawState("who-age-consent", "phone");
  const comp = steps.app.find("Main")[0].comp, ad = () => steps.app.vals("Main").ad;
  assert.deepEqual([comp.state.add.d.country, comp.state.add.d.age, ad().stepLbl], ["US", 9, "Comet’s age · 2 of 2"]);
  ad().back();
  assert.equal(ad().noBack, true, "no Back at the age: the steps start there");
  ad().ageNext();
  ad().toggleMark();
  ad().create();
  steps.app.settle();
  assert.deepEqual([comp.state.screen, kid(comp, "Comet").need, kid(comp, "Comet").own], ["who", null, false], "Comet learns again");
  await close(steps.doc);

  const forgot = await drawState("who-age-pin", "ipad");
  const fc = forgot.app.find("Main")[0].comp, fv = () => forgot.app.vals("Main");
  fv().forgotPin();
  fv().aq.google();
  for (let i = 0; i < 2; i++) {
    for (const k of "4321") fv().ad.keys.find((x) => x.label === k).go();
    forgot.app.settle();
  }
  assert.deepEqual([fc.state.screen, fc.state.add.again, fc.state.add.id], ["add", true, "comet"], "a forgotten PIN set anew opens the steps of the age");
  await close(forgot.doc);

  const row = await drawState("settings-child-age", "ipad");
  const rc = row.app.find("Main")[0].comp, st = () => row.app.vals("Main").st;
  assert.equal(st().page.groups[2].rows[0].label, "Age and country");
  st().page.groups[2].rows[0].go();
  assert.deepEqual([rc.state.screen, rc.state.add.again, rc.state.add.from], ["add", true, "settings"]);
  row.app.vals("Main").ad.close();
  assert.deepEqual([rc.state.screen, rc.state.stWho], ["settings", "juniper"], "Close goes back to the page");
  await close(row.doc);

  const teen = await drawState("teen-confirm-withdraw", "ipad");
  const tc = teen.app.find("Main")[0].comp;
  const asked = teen.doc.querySelector('[role="alertdialog"]').textContent;
  assert.ok(!asked.includes("Export") && asked.includes("An adult of the account can save a copy first, in Settings."), "no export of the teen's own");
  teen.app.vals("Main").aq.yes();
  teen.app.settle();
  assert.deepEqual([tc.state.kids.map((k) => k.name), tc.state.screen], [["Comet", "Juniper"], "who"], "the withdrawal deletes Pebble's profile");
  await close(teen.doc);
});

// The learner's own text: shown once, and a teen's menu has neither an export nor a withdrawal nor a switch of keeping their works.
test("a learner's own text opens once, and a teen's menu is a child's", async () => {
  const close = async (d) => (d.defaultView.close(), await new Promise((resolve) => setImmediate(resolve)));
  const first = await drawState("notice-child", "phone"), fc = first.app.find("Main")[0].comp, fv = () => first.app.vals("Main");
  assert.ok(first.doc.body.textContent.includes("The tutor is an AI: a computer program, not a person."));
  fv().nw.go();
  assert.equal(fc.state.screen, "home");
  fv().switchLearner();
  fv().profiles.find((p) => p.name === "Comet").pick();
  assert.equal(fc.state.screen, "home", "the text is not shown a second time");
  await close(first.doc);

  const teen = await drawState("teen-consent-menu", "ipad"), menu = [...teen.doc.querySelectorAll(".nt-menu-row")].map((b) => b.textContent.replace(/\s+/g, " ").trim());
  assert.ok(menu.some((t) => t.includes("What we keep about you")), "the text is there");
  assert.equal(menu.some((t) => /Export|Withdraw|server/.test(t)), false, menu.join("; "));
  await close(teen.doc);
});

// A child's learning, for the grown-up: the end of the goal, the tasks with why each was given, and what is said to a child with no AI.
test("a child's learning, for the grown-up: the goal's end in the owner's bell says where the next one is set, an unsolved task names no topic, and no child reports without the PIN", async () => {
  const close = async (d) => (d.defaultView.close(), await new Promise((resolve) => setImmediate(resolve)));
  const flat = (e) => e.textContent.replace(/\s+/g, " ").trim();
  const bell = await drawState("home-bell-child", "phone");
  assert.equal(bell.app.vals("Main").hs.bellNew, false, "the bell opened, its lines are seen");
  const ends = [...bell.doc.querySelectorAll(".nt-bell-item")].filter((e) => /on the cognitive map/.test(flat(e)));
  assert.equal(ends.length, 2, "each says where the next goal is set");
  assert.ok(ends.every((e) => e.querySelectorAll("button").length === 1), "its × alone: no button leads to a goal");
  await close(bell.doc);

  const work = await drawState("settings-work", "ipad"), page = work.doc.querySelector(".st-kid");
  const rows = [...page.querySelectorAll(".st-row")].map(flat);
  assert.ok(rows.filter((r) => /not solved/.test(r)).length === 2 && rows.filter((r) => /not solved/.test(r)).every((r) => /^A task, not solved/.test(r)), "a task not solved names no topic");
  assert.equal(rows.filter((r) => /Why: /.test(r)).length, 7, "why on every task");
  assert.equal(rows.filter((r) => /With grown-up mode/.test(r)).length, 1);
  await close(work.doc);

  const task = await drawState("later-task-no-ai-hint", "phone");
  assert.ok(!flat(task.frame).includes("Report a problem"), "none under the module's own words");
  await close(task.doc);
  const pin = await drawState("later-task-report-pin", "phone"), pc = pin.app.find("Main")[0].comp;
  assert.equal(pc.state.report, null, "no form before the PIN");
  for (const k of "1234") pin.app.vals("Main").grown.keys.find((x) => x.label === k).go();
  assert.ok(pc.state.report == null && /Wrong PIN/.test(pin.app.vals("Main").grown.line), "a wrong PIN opens none");
  await close(pin.doc);
  for (const state of ["later-task-report-form", "later-cog-report", "cog-portrait-report"]) {
    const form = await drawState(state, "phone");
    assert.ok(!/emergency/.test(flat(form.frame)), state + ": no emergency number");
    await close(form.doc);
  }
  const none = await drawState("later-cog-portrait-no-ai", "phone");
  assert.ok(!none.doc.querySelector(".cm-refresh") && !/What to read/.test(flat(none.frame)), "no Refresh and no books without a letter");
  await close(none.doc);
});

// Deactivation: a child's profile behind the PIN keeps its place and comes back as it was; the account by a fresh sign-in, its
// screen at every sign-in, a profile deactivated on its own before still so once the account is back, a deciding teen's card behind the PIN as
// a child's; and the account's deletion leaves nothing of it.
test("deactivation: a child's profile behind the PIN, its muted card, the account by a fresh sign-in", async () => {
  const close = async (d) => (d.defaultView.close(), await new Promise((resolve) => setImmediate(resolve)));
  const kid = (comp, name) => comp.state.kids.find((k) => k.name === name);

  const page = await drawState("settings-child-off", "ipad");
  let comp = page.app.find("Main")[0].comp, v = () => page.app.vals("Main");
  assert.deepEqual(kid(comp, "Comet").off, { at: "December 17, 2026", due: "December 17, 2027" });
  assert.deepEqual([v().st.page.sub, v().st.page.groups.some((g) => g.head === "Hints"), v().st.addRow.off], ["Learner · deactivated", false, true], "no settings, and the place kept");
  v().st.page.groups[1].rows[0].go();
  assert.equal(v().aq.pinLine, "To reactivate Comet’s profile.");
  for (const k of "1234") v().aq.keys.find((x) => x.label === k).go();
  v().aq.cancel();
  page.app.settle();
  assert.ok(kid(comp, "Comet").off, "Cancel in the pause after the fourth digit takes the step back");
  v().st.page.groups[1].rows[0].go();
  for (const k of "123") v().aq.keys.find((x) => x.label === k).go();
  page.app.settle();
  assert.ok(kid(comp, "Comet").off, "three digits do nothing");
  v().aq.keys.find((x) => x.label === "4").go();
  page.app.settle();
  assert.equal(kid(comp, "Comet").off, null, "four digits return it");
  assert.equal(v().aq.on, false);
  await close(page.doc);

  // No Save and no question on the way out: what was chosen is kept, on this profile alone.
  const edits = await drawState("settings-child", "ipad");
  comp = edits.app.find("Main")[0].comp;
  const ev = () => edits.app.vals("Main");
  const hints = () => ev().st.page.groups.find((g) => g.head === "Hints").rows.map((r) => r.on);
  ev().st.page.groups.find((g) => g.head === "Hints").rows[0].go();
  assert.deepEqual([hints(), comp.state.hintMode], [[true, false], "where"], "the child's hints, not the owner's");
  assert.ok(![...edits.frame.querySelectorAll("button")].some((b) => b.textContent.trim() === "Save"), "no Save");
  ev().st.close();
  assert.deepEqual([comp.state.screen, comp.state.stSaved.comet], ["home", { hints: "questions" }]);
  await close(edits.doc);

  for (const device of ["ipad", "phone"]) {
    const who = await drawState("who-off", device);
    const w = who.app.vals("Main"), comet = w.profiles.find((p) => p.name === "Comet");
    assert.deepEqual([comet.cap, comet.locked, comet.startCap, comet.dim], ["Deactivated", true, "Open", 1], device);
    assert.deepEqual([w.showAdd, w.whoSub], [false, "3 of 3 children. To add another, delete a profile in Settings."], `${device}: the place kept`);
    await close(who.doc);
  }
  const card = await drawState("who-off-card", "phone");
  comp = card.app.find("Main")[0].comp;
  card.app.vals("Main").aq.yes();
  card.app.settle();
  assert.deepEqual([kid(comp, "Comet").off, comp.state.screen], [null, "who"], "Reactivate past the PIN returns it at once");
  await close(card.doc);

  const off = await drawState("account-off", "ipad");
  comp = off.app.find("Main")[0].comp;
  assert.deepEqual([comp.state.screen, comp.state.acctOff], ["off", true]);
  comp.setState({ kids: comp.state.kids.map((k) => (k.name === "Juniper" ? { ...k, off: { at: "December 1, 2026", due: "December 1, 2027" } } : k)) });
  off.app.vals("Main").signOut();
  off.app.vals("Main").signIn();
  off.app.settle();
  assert.equal(comp.state.screen, "off", "a sign-in opens the deactivated account's screen");
  off.app.vals("Main").off.reactivate();
  assert.equal(off.app.vals("Main").aq.signin, true, "Reactivate asks a fresh sign-in");
  off.app.vals("Main").aq.google();
  off.app.settle();
  assert.deepEqual([comp.state.screen, comp.state.acctOff, kid(comp, "Juniper").off.at], ["who", false, "December 1, 2026"], "a profile deactivated before stays so");
  await close(off.doc);

  const del = await drawState("account-off-delete", "phone");
  comp = del.app.find("Main")[0].comp;
  del.app.vals("Main").aq.yes();
  assert.equal(del.app.vals("Main").aq.freshLine.startsWith("To delete the account"), true);
  del.app.vals("Main").aq.google();
  del.app.settle();
  assert.deepEqual([comp.state.screen, comp.state.kids, comp.state.acctOff, comp.state.pinSet], ["signin", [], false, false], "nothing of the account is left");
  await close(del.doc);
});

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
  assert.equal(cards.length, 2);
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
  assert.deepEqual(facts(full), ["Bands", "Skills", "Tasks", "Lessons", "For", "Languages"]);
  assert.ok(full.frame.querySelector(".nt-mp-chips"), "the techniques");
  assert.ok(buttons(full).includes("Disconnect the module"));
  assert.ok(full.frame.querySelector(".ph-home > [role=region]").hasAttribute("inert"), "Subjects under the page is inert");
  assert.match(full.frame.querySelector(".nt-mp-tier li").textContent, /^Counting on, Mastered6 tasks$/, "a skill's state in words");
  const board = await drawState("module-page-connect", "ipad");
  assert.deepEqual(blocks(board), ["About the module", "Example tasks", "What it teaches", "Information"]);
  assert.deepEqual(facts(board), ["Skills", "Tasks", "For", "Languages"], "one band and no lessons: no fact of them");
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

// A module's card and page name its languages, its explanation language first; one with no translation into the screen's
// language says its texts come in its explanation language, and the rest say nothing of it.
test("a module's languages on its card and page, and its explanation language where it has no translation into the screen's", async () => {
  const flat = (el) => el.textContent.replace(/\s+/g, " ").trim();
  const NOTE = "Explanation language: Russian · no English translation";
  const info = (d) => Object.fromEntries([...d.frame.querySelectorAll(".nt-mp-info > div")].map((x) => [x.querySelector("dt").textContent, x.querySelector("dd").textContent]));
  const fact = (d) => [...[...d.frame.querySelectorAll(".nt-mp-facts li")].at(-1).children].map(flat).join(" ");
  for (const device of ["ipad", "phone"]) {
    const both = await drawState("subjects", device);
    const card = (d, name) => d.frame.querySelector(`[data-card='${name}']`);
    assert.match(flat(card(both, "Olympiad maths 1–6")), /Mathematics · Grades 1–6 · English, Russian/, device);
    assert.match(flat(card(both, "Introductory block")), /Mathematics · Grown-ups · Russian, English/, device);
    assert.equal(both.frame.querySelector(".nt-lang-note"), null, `${device}: every module has English`);
    const one = await drawState("subjects-no-translation", device);
    assert.deepEqual([...one.frame.querySelectorAll(".nt-lang-note")].map(flat), [NOTE], `${device}: the check board's card alone`);
    assert.ok(card(one, "Introductory block").contains(one.frame.querySelector(".nt-lang-note")), device);
  }
  const page = await drawState("module-page", "ipad");
  assert.equal(fact(page), "Languages EN · RU English, Russian");
  assert.match(flat(page.frame.querySelector(".nt-mp-line")), /· Adaptive · English, Russian$/);
  assert.equal(page.frame.querySelector(".nt-mp-lang"), null, "a module with English says nothing of it");
  assert.deepEqual([info(page)["Explanation language"], info(page).Translations], ["English", "Russian"]);
  const one = await drawState("module-page-no-translation", "ipad");
  assert.equal(fact(one), "Language RU Russian");
  assert.equal(flat(one.frame.querySelector(".nt-mp-lang")), NOTE);
  assert.deepEqual([info(one)["Explanation language"], "Translations" in info(one)], ["Russian", false], "no translation, no row of them");
  const grade = await drawState("module-page-grade", "ipad");
  assert.equal(fact(grade), "Languages EN · RU English, Russian", "a grade's module has the course's languages");
  const course = await drawState("course-page", "ipad");
  assert.match(flat(course.frame.querySelector(".nt-mp-line")), /· Evolving · English, Russian$/);
  assert.deepEqual([info(course)["Explanation language"], info(course).Translations], ["English", "Russian"]);
});

// A profile's language is a setting of its page, saved at once as the rest, and each language is named in itself; the language of the
// device is Settings' own, for the screens before a learner is chosen and for Settings.
test("the language of a profile: on its page in Settings, each language in its own tongue, saved at once", async () => {
  const d = await drawState("settings-language", "ipad");
  const comp = d.app.find("Main")[0].comp, v = () => d.app.vals("Main");
  const group = () => v().st.page.groups.find((g) => g.head === "Language");
  assert.deepEqual(group().rows.map((r) => [r.label, r.on, r.lang]), [["English", false, "en"], ["Русский", true, "ru"]]);
  assert.ok(d.frame.querySelector("[role=radio][aria-checked=true] [lang=ru]"), "Русский ticked, in its own language");
  assert.equal(comp.state.stSaved.comet.lang, "ru", "saved by the press itself");
  v().st.sideGroups[0].rows[1].open();
  assert.match(v().st.page.groups[0].foot, /A learner’s screens are in the language of their profile/);
  const owner = await drawState("settings-profile", "ipad");
  const og = owner.app.vals("Main").st.page.groups;
  assert.deepEqual([og[1].head, og[1].rows.find((r) => r.on).label], ["Language", "English"], "the owner's profile too, by default English");
  assert.ok(!/no switch/.test(og[1].foot), "the owner is the grown-up");
  assert.equal(owner.app.vals("Main").st.page.groups[2].rows[0].on, true, "a hint mode changed: Questions only");
  const answers = () => owner.app.vals("Main").st.page.groups[3];
  assert.deepEqual([answers().head, answers().rows[0].label, answers().rows[0].on], ["Answers", "Answer by a tap", false]);
  answers().rows[0].go();
  assert.equal(answers().rows[0].on, true, "the answers by a tap turned on");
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

test("a skill's hint on a module's card: the one skill, its state's line and its tasks done, a skill with no tasks with why; no legend of the states", async () => {
  const flat = (el) => el.textContent.replace(/\s+/g, " ").trim();
  const closed = async (w) => (w.doc.defaultView.close(), new Promise((resolve) => setImmediate(resolve)));
  const hint = (w) => w.frame.querySelector(".nt-skill-hint");
  const parts = (w) => [".nt-hint-head b", ".nt-hint-head b + span", ".nt-hint-line", ".nt-hint-count span", ".nt-hint-count b"].map((q) => (hint(w).querySelector(q) ? flat(hint(w).querySelector(q)) : null));
  const scrim = (w) => [...w.frame.querySelectorAll('button[aria-label="Close"]')].some((b) => (b.getAttribute("style") || "").includes("inset: 0"));
  for (const device of ["ipad", "phone"]) {
    const w = await drawState("home-dots", device);
    const card = () => w.app.find("Main")[0].comp.renderVals().mods[0];
    assert.deepEqual(parts(w), ["Logic puzzles", "In progress", "The tutor gives tasks on this skill now", "Tasks done", "4 of 8"], device);
    assert.equal(hint(w).getAttribute("aria-label"), "Logic puzzles, In progress", device);
    assert.equal(hint(w).querySelector(".nt-cell").getAttribute("data-state"), "in-progress", `${device}: the state's cell beside the title`);
    assert.match(hint(w).querySelector(".nt-hint-bar i").getAttribute("style"), /inline-size: 50%/, `${device}: the bar as wide as the share done`);
    assert.deepEqual([...hint(w).querySelectorAll("button")].map((b) => b.getAttribute("aria-label")), device === "phone" ? ["Close"] : [], `${device}: no Skill map and no Got it; the sheet's close on the phone`);
    assert.equal(w.frame.querySelector(".nt-subject .nt-kind-pop"), null, `${device}: no legend of the states`);
    assert.ok(!flat(w.frame).includes("Each square is one skill"), device);
    assert.equal(w.frame.querySelectorAll(".nt-cell[data-here]").length, 1, `${device}: the cell it tells`);
    assert.equal(scrim(w), true, `${device}: kept, a tap outside closes it`);

    // The pointer on another cell moves it; each state its line; a skill mastered or to review has every task done, one not begun none.
    const LINE = { mastered: "The learner solves such tasks with confidence", "time-to-review": "Mastered, but not met for a while: the tutor will give a task soon",
      "in-progress": "The tutor gives tasks on this skill now", "ready-to-start": "The skills it builds on are done", locked: "The skills it builds on come first" };
    const WORD = { mastered: "Mastered", "time-to-review": "Time to review", "in-progress": "In progress", "ready-to-start": "Ready to start", locked: "Locked" };
    for (const [i, cell] of card().dots.entries()) {
      cell.at();
      w.app.flush();
      const [name, word, line, , count] = parts(w);
      assert.deepEqual([name, word, line], [cell.name, WORD[cell.st], LINE[cell.st]], `${device}: cell ${i}`);
      const [done, all] = count.split(" of ").map(Number);
      assert.ok(all >= 5 && all <= 9, `${device}: ${name}: a pool of ${all}`);
      if (cell.st === "mastered" || cell.st === "time-to-review") assert.equal(done, all, `${device}: ${name}`);
      else if (cell.st === "in-progress") assert.ok(done >= 1 && done < all, `${device}: ${name}: ${count}`);
      else assert.equal(done, 0, `${device}: ${name}`);
    }

    // Its own button closes it. Opened with no cell under a pointer, as from the keyboard: the first skill in progress.
    card().dotsOpen();
    w.app.flush();
    assert.equal(hint(w), null, `${device}: closed`);
    card().dotsOpen();
    w.app.flush();
    assert.deepEqual(parts(w).slice(0, 2), ["Days and cycles", "In progress"], `${device}: the first skill in progress`);
    card().dotsOpen();
    w.app.flush();

    // The hover of a mouse or a stylus opens it with no scrim on the iPad, follows the pointer and ends when the pointer leaves the cells;
    // a click keeps it. The phone's sheet opens on no hover; a finger's tap opens it kept, and a tap on another cell moves it.
    card().dots[0].at({ pointerType: "mouse" });
    w.app.flush();
    if (device === "phone") assert.equal(hint(w), null, "the phone: no hover");
    else {
      assert.deepEqual([parts(w)[0], scrim(w)], ["Counting on", false], "hover: the hint, and no scrim");
      card().dots[13].at({ pointerType: "pen" });
      w.app.flush();
      assert.equal(parts(w)[0], "Days and cycles", "it follows the pointer");
      card().dotsLeave();
      w.app.flush();
      assert.equal(hint(w), null, "the pointer off the cells closes it");
      card().dots[13].at({ pointerType: "mouse" });
      card().dotsOpen();
      w.app.flush();
      assert.deepEqual([parts(w)[0], scrim(w)], ["Days and cycles", true], "a click keeps it");
      // Kept, it stays at its cell under the hover; a click on another cell moves it there, and one on its own cell closes it.
      const cellEl = (i) => w.frame.querySelector(".nt-subject .nt-cells-open").querySelectorAll(".nt-cell")[i];
      card().dots[0].at({ pointerType: "mouse" });
      card().dots[2].at({ pointerType: "pen" });
      w.app.flush();
      assert.equal(parts(w)[0], "Days and cycles", "kept, it does not follow the pointer");
      cellEl(1).click();
      w.app.flush();
      assert.deepEqual([parts(w)[0], scrim(w)], ["Even and odd", true], "a click on another cell moves it, kept");
      card().dotsLeave();
      w.app.flush();
      assert.ok(hint(w), "kept, it stays when the pointer leaves");
      cellEl(1).click();
      w.app.flush();
      assert.equal(hint(w), null, "a click on its cell closes it");
    }
    card().dots[1].at({ pointerType: "touch" });
    card().dotsOpen();
    w.app.flush();
    assert.deepEqual([parts(w)[0], scrim(w)], ["Even and odd", true], `${device}: a tap opens it kept`);
    card().dots[2].at({ pointerType: "touch" });
    card().dotsOpen();
    w.app.flush();
    assert.equal(parts(w)[0], "Perimeter", `${device}: a tap on another cell moves it`);
    card().dots[2].at({ pointerType: "touch" });
    card().dotsOpen();
    w.app.flush();
    assert.equal(hint(w), null, `${device}: a tap on its own cell closes it`);
    await closed(w);

    // A skill with no tasks for the profile has why, and no count of tasks.
    const child = await drawState("later-home-dots-no-tasks", device);
    assert.deepEqual(parts(child), ["Enumeration", "Needs the tutor", "Its tasks need the tutor, not open for this profile yet", null, null], device);
    assert.equal(child.frame.querySelector(".nt-hint-bar"), null, `${device}: no bar`);
    assert.equal(child.frame.querySelector(".nt-cell[data-here]").getAttribute("data-state"), "no-tasks", `${device}: its cell on the card`);
    assert.match(child.frame.querySelector(".nt-subject .nt-cells-open").getAttribute("aria-label"), /^All the skills: Mastered: 14, Time to review: 3, In progress: 5, Ready to start: \d+, Locked: \d+, Needs the tutor: 1$/, device);
    await closed(child);

    // A course's card: the hint of its grade's skills, each named.
    const course = await drawState("home-course", device);
    const grade = () => course.app.find("Main")[0].comp.renderVals().mods[0];
    grade().gradesToggle();
    grade().dotsOpen();
    course.app.flush();
    assert.deepEqual(parts(course).slice(0, 4), [grade().dots.find((d) => d.st === "in-progress").name, "In progress", "The tutor gives tasks on this skill now", "Tasks done"], `${device}: the course's card`);
    assert.ok(grade().dots.every((d) => d.name), `${device}: every skill of the grade named`);
    await closed(course);
  }
});

test("a skill's hint from 600 px hangs beside its cell, the next cell clear, and with room at neither side from the whole row of cells, under it or over it", async () => {
  const w = await drawState("home-dots", "ipad");
  const comp = w.app.find("Main")[0].comp, win = w.doc.defaultView;
  // jsdom lays nothing out: the frame, the row of cells, the cell it tells and the hint take the boxes the test gives them.
  let W = 1194, cell = { left: 600, top: 300 }, row = { left: 40, top: 280, right: 1150, bottom: 380 };
  const box = (b) => ({ ...b, width: b.right - b.left, height: b.bottom - b.top, x: b.left, y: b.top });
  const frame = w.frame;
  win.Element.prototype.getBoundingClientRect = function () {
    if (this.matches(".nt-cells-open .nt-cell[data-here]")) return box({ ...cell, right: cell.left + 30, bottom: cell.top + 30 });
    if (this.matches(".nt-cells-open")) return box(row);
    return box({ left: 0, top: 0, right: W, bottom: 1000 });
  };
  const size = { offsetWidth: (el) => (el.classList.contains("nt-skill-hint") ? 268 : W), offsetHeight: (el) => (el.classList.contains("nt-skill-hint") ? 150 : 1000),
    clientWidth: () => W, offsetParent: (el) => (el.classList.contains("nt-skill-hint") ? frame : null) };
  for (const [k, get] of Object.entries(size)) Object.defineProperty(win.HTMLElement.prototype, k, { configurable: true, get() { return get(this); } });
  const keep = { document: globalThis.document, getComputedStyle: globalThis.getComputedStyle, innerHeight: globalThis.innerHeight };
  Object.assign(globalThis, { document: w.doc, getComputedStyle: () => ({ overflowY: "visible" }), innerHeight: 1000 });
  const placed = () => (comp.placeHint(), w.app.flush(), comp.state.dotsBox);
  try {
    assert.deepEqual(placed(), { x: 600 - 46 - 268, y: 300, from: "top right" }, "at the cell's left, the next cell clear");
    cell = { left: 60, top: 300 };
    assert.deepEqual(placed(), { x: 60 + 30 + 46, y: 300, from: "top left" }, "at its right where the left has no room");
    assert.match(w.frame.querySelector(".nt-skill-hint").getAttribute("style"), /left: 136px; top: 300px;.* transform-origin: top left;/, "drawn where it was placed");
    W = 660;
    cell = { left: 320, top: 300 };
    row = { left: 40, top: 280, right: 620, bottom: 380 };
    assert.deepEqual(placed(), { x: 40, y: 380 + 12, from: "top left" }, "room at neither side: under the whole row, at its left edge");
    W = 610;
    row = { left: 327, top: 280, right: 590, bottom: 380 };
    cell = { left: 328, top: 300 };
    assert.deepEqual(placed(), { x: 590 - 268, y: 392, from: "top right" }, "at the row's right where its left would leave the frame");
    row = { left: 40, top: 800, right: 620, bottom: 900 };
    cell = { left: 320, top: 820 };
    assert.deepEqual(placed(), { x: 40, y: 800 - 12 - 150, from: "bottom left" }, "over the row where there is no room under it");
    assert.match(w.frame.querySelector(".nt-skill-hint").getAttribute("style"), /transform-origin: bottom left;/);
  } finally {
    Object.assign(globalThis, keep);
    for (const k of Object.keys(keep)) if (keep[k] === undefined) delete globalThis[k];
  }
  w.doc.defaultView.close();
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
  main.renderVals().tr.opts.find((o) => o.s === "10").pick();
  main.renderVals().check();
  app.flush();
  assert.equal(main.state.optWait.o, "12", "another option takes no tap meanwhile");
  assert.equal(main.state.verdict, null, "nor Check");
  app.settle();
  assert.equal(main.state.verdict.title, "Not yet");
  assert.equal(main.state.optWait, null);
  assert.ok(chips().every((c) => !c.classList.contains("checking")), "the verdict ends the ring");
  assert.equal(frame.querySelector(".ph-topts [role=status]").textContent, "");
  const [key] = Object.keys(main.state.chosen);
  assert.deepEqual(main.state.chosen[key], ["12"], "the option tapped meanwhile was not taken");
  // Stop of a question to the tutor sent before the tap leaves the check of the answer going.
  main.setState({ chatOpen: true, draft: "Why?" });
  main.renderVals().send();
  main.renderVals().tr.opts.find((o) => o.s === "10").pick();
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

test("the first wrong option tapped makes the next answer the last: the option out of the band, the others reshuffled; a second wrong one uses the answers up", async () => {
  const { app, frame } = await drawState("module-task-option-wrong", "ipad");
  const main = app.find("Main")[0].comp;
  const chips = () => [...frame.querySelectorAll(".ph-topt")];
  const flat = (el) => el.textContent.replace(/\s+/g, " ").trim();
  assert.deepEqual(chips().map((c) => c.textContent), ["13", "11", "9", "10"], "12 out of the band, the rest in a new order");
  assert.ok(chips().every((c) => c.classList.contains("last") && c.getAttribute("aria-disabled") === "false"), "each in the accent's ring, each taking a tap");
  assert.ok(frame.querySelector(".ph-topts").classList.contains("last"), "the band blue");
  assert.equal(flat(frame.querySelector(".ph-thead")), "One more try — the last one");
  const pips = [...frame.querySelectorAll(".ph-tpip")];
  assert.equal(pips.length, 2);
  assert.equal(pips[0].style.background, "rgb(255, 149, 0)", "one pip used, orange");
  assert.match(pips[1].style.boxShadow, /rgb\(0, 113, 227\) 0px 0px 0px [\d.]+px inset/, "one left, a ring of the accent");
  assert.equal(flat(frame.querySelector(".ph-vgone")), "12", "the card names the option removed, struck out");
  const [key] = Object.keys(main.state.chosen);
  const t = main.task();
  assert.equal(main.found().find((x) => x.id === t.id).ch, t.chLast, "the paper grows by the line of tries");
  // A second wrong option: the answers used up, the key not shown, nothing takes a tap, Check none.
  main.renderVals().tr.opts.find((o) => o.s === "13").pick();
  app.settle();
  assert.equal(main.state.status[key], "spent");
  assert.equal(main.state.verdict.title, "Not this time");
  assert.ok(!frame.querySelector(".ph-topts").classList.contains("last"), "the band grey again");
  assert.equal(flat(frame.querySelector(".ph-thead")), "No tries left");
  assert.ok(chips().every((c) => c.classList.contains("off") && c.getAttribute("aria-disabled") === "true"), "every option faded, none taking a tap");
  assert.deepEqual(chips().filter((c) => c.classList.contains("wrong")).map((c) => c.textContent), ["13"], "the second wrong one struck out");
  assert.ok(!chips().some((c) => c.classList.contains("right")), "the key not shown");
  const v = main.renderVals();
  assert.ok(v.vSpent && !v.vNo && v.pover === false, "Next task on the card, not in the row too; no Hint, no Try again");
  main.renderVals().check();
  app.settle();
  assert.equal(main.state.verdict.title, "Not this time", "Check reads nothing more");
  // A Check on the last answer: the options shut while it reads, and the demo reads a wrong answer, which uses the answers up.
  main.setState({ status: { ...main.state.status, [key]: "wrong" }, chosen: { [key]: ["12"] }, cut: { [key]: "12" }, verdict: null,
    strokes: { ...main.state.strokes, [key]: [{ d: "M10 10 L40 10", tool: "pen", x: 10, y: 10, ts: 0, bb: [10, 8, 40, 12], closed: false }] } });
  main.renderVals().check();
  app.flush();
  assert.equal(main.state.verdict.kind, "reading");
  assert.ok(main.renderVals().tr.opts.every((o) => o.shut === "true"), "no option takes a tap while the Check reads");
  main.renderVals().tr.opts.find((o) => o.s === "13").pick();
  app.settle();
  assert.deepEqual([main.state.status[key], main.state.verdict.title, main.state.chosen[key]], ["spent", "Not this time", ["12"]], "the Check used the answers up; the tap was not taken");
  // A Check that finishes after the answers were used up settles nothing over them.
  main.setState({ verdict: { kind: "reading", step: 1, title: "Reading" } });
  main.check.call(main);
  assert.equal(main.state.verdict.kind, "reading", "Check on a task used up reads nothing");
  // A choice of two: the first wrong option leaves one alone, so it uses the answers up at once.
  main.setState({ status: { ...main.state.status, [key]: "wrong" }, chosen: { [key]: [] }, cut: {} });
  main.optionChecked({ key: "10", options: ["9", "10"], traps: {} }, key, (main.setState({ optWait: { k: key, o: "9" } }), "9"));
  assert.equal(main.state.status[key], "spent");
  assert.equal(main.state.cut[key], undefined, "no last answer");
});

test("a module's task on the phone reads at 16 px: its paper across the screen beside the tool bar, its chips as large, clear of the card and the row", async () => {
  const px = (v) => Number.parseFloat(v);
  // The phone's screen, and the room the verdict's card takes there at its tallest, an estimate: jsdom lays nothing out. The card
  // is its title, three lines of the tutor's words and a row of buttons under them, 16 px of gap above it.
  const W = 390, VH = 844, CARD = 180;
  const states = ["module-task", "module-task-options", "module-task-option-checking", "module-task-option-wrong", "module-task-option-correct", "module-task-option-used-up"];
  for (const name of [...states, "module-choice-wrong", "module-choice-correct", "module-long", "module-choice-these"]) {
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
  // Under a statement that asks for one of these the options stand open as the task comes, as those a learner opened elsewhere.
  for (const [name, stands] of [["module-choice", false], ["module-choice-these", true]]) {
    const { tr } = (await drawState(name, "phone")).app.find("Main")[0].comp.renderVals();
    assert.deepEqual([tr.reveal, tr.choice], [!stands, stands], `${name}: the button or the options`);
  }
  // The room of the options is on the paper from the start: opened, they lie on nothing written under it, and nothing moves.
  for (const device of ["ipad", "phone"]) {
    for (const [name, pick] of [["module-task", "the task"], ["module-choice", "a choice, in two rows"]]) {
      const { app, frame } = await drawState(name, device);
      const main = app.find("Main")[0].comp;
      const lies = () => { const { clip, tr } = main.renderVals(); return [clip.left, clip.top, clip.w, clip.h, tr.y, tr.h]; };
      const shut = lies();
      const room = frame.querySelector(".ph-topts");
      assert.ok(room !== null && room.children.length === 0, `${device}, ${pick}: the band stands empty`);
      const top = room.style.top;
      main.renderVals().tr.open();
      app.flush();
      assert.equal(frame.querySelectorAll(".ph-topt").length, 5, `${device}, ${pick}: its options open`);
      assert.deepEqual(lies(), shut, `${device}, ${pick}: the paper as it was`);
      assert.equal(frame.querySelector(".ph-topts").style.top, top, `${device}, ${pick}: the band where it stood`);
    }
  }
  // The options' button in the statement's proportion, as on the iPad, whose sizes stay.
  const ipad = (await drawState("module-task", "ipad")).app.find("Main")[0].comp.renderVals().tr;
  const phone = (await drawState("module-task", "phone")).app.find("Main")[0].comp.renderVals().tr;
  assert.deepEqual([ipad.pfs, ipad.btnS, ipad.w], [20.8, 39.2, 435]);
  assert.ok(Math.abs(phone.btnS / phone.optsFs - ipad.btnS / ipad.optsFs) < 0.05, "the button to the chips' letters");
  const open = (await drawState("module-task-options", "ipad")).app.find("Main")[0].comp.renderVals().tr;
  assert.deepEqual([open.optsFs, open.optsH, open.h], [16.3, 43.5, 218]);
});

test("a task of the check board on the phone reads at 16 px too, on the paper of a module's task; the iPad's stays", async () => {
  const W = 390;
  const lines = (text) => { let n = 1, x = 0; for (const w of text.split(/\s+/)) { if (x && x + 1 + w.length > 30) { n++; x = w.length; } else x += (x ? 1 : 0) + w.length; } return n; };
  for (const name of ["board", "board-long"]) {
    const { app, frame } = await drawState(name, "phone");
    const v = app.find("Main")[0].comp.renderVals();
    assert.deepEqual([v.clip.left, v.clip.left + v.clip.w], [84, W - 16], `${name}: the paper 16 px off the tool bar and off the edge`);
    const prose = frame.querySelector(".ph-tprose");
    assert.equal(prose.style.fontSize, "16px", `${name}: the statement's letters`);
    assert.ok(v.clip.h >= lines(v.tr.proseText) * 16 * 1.4, `${name}: the paper holds the statement's lines`);
  }
  for (const [name, clip] of [["board", [435, 58]], ["board-long", [435, 117]]]) {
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

// The cognitive map's tab Skills, drawn: an ability's row, its words by the parts app compares.
const abRows = (frame) => [...frame.querySelectorAll(".cm-prof button.cm-ab")].map((r) => ({
  name: r.querySelector(".cm-ab-n").textContent, tag: r.querySelector(".cm-ab-tag").textContent, step: r.querySelector(".cm-step").textContent,
  trend: r.querySelector(".cm-trend").textContent, tone: r.querySelector(".cm-trend").className.replace("cm-trend cm-trend-", ""),
  // Each segment's blue share and its end's, as "blue+end" in %, and the end's colour.
  bar: [...r.querySelectorAll(".cm-seg")].map((g) => [...g.children].map((c) => parseFloat(c.style.width).toFixed(1).replace(/\.0$/, "")).join("+")),
  end: r.querySelector(".cm-seg > span:not(.cm-seg-b)").style.background,
  tip: r.querySelector(".cm-lt").textContent.replace(/\s+/g, " ").trim(), cls: r.className,
  parts: [...r.querySelectorAll(".cm-stack > span")].map((s) => s.getAttribute("style")) }));
// An ability's row of the values of CognitiveMap.dc.html, by its name.
const abRow = (vals, name) => vals.rows.find((r) => r.name === name);
const click = (w, el) => el.dispatchEvent(new w.doc.defaultView.MouseEvent("click", { bubbles: true }));

test("the cognitive map's Skills: Main.dc.html opens it from its place, with the device; a row per ability, the highest level first, with its step, bar of four steps, end and chip of the month, tooltip, parts by module and one tag; no mosaic; its shapes while it is read", async () => {
  const flat = (el) => el.textContent.replace(/\s+/g, " ").trim();
  for (const device of ["ipad", "phone"]) {
    const cog = await drawState("cog", device);
    const [map] = cog.app.find("CognitiveMap");
    assert.equal(map.comp.props.device, device);
    assert.equal(cog.frame.querySelector("nav.nt-nav [aria-current=page]").textContent.trim(), "Cognitive map");
    assert.equal(cog.frame.querySelector(".cm").className, device === "phone" ? "cm cm-phone" : "cm cm-pad");
    assert.equal(flat(cog.frame.querySelector(".cm-sum")), "4 abilities across 4 modules · 261 tasks · 26 of 67 skills mastered");
    const rows = abRows(cog.frame);
    assert.deepEqual(rows.map((r) => r.name), ["Numbers and counting", "Logic and reasoning", "Space and shapes", "Strategy"], "the highest level first");
    assert.deepEqual(rows.map((r) => r.tag), ["strength", "", "room to grow", "★ the tutor’s goal"], "one tag at most, the goal's first");
    assert.deepEqual(rows.map((r) => r.step), ["Mastery", "Good", "Foundation", "Foundation"], "the step by the level as rounded, 82, 75, 64 and 58");
    assert.deepEqual(rows.map((r) => r.trend + " " + r.tone), ["↑ new step up", "↑ new step up", "↑ higher than a month ago up", "first month flat"]);
    // Numbers and counting, 76 to 82: blue to 76, green from 76 to 82, across the third step and into the fourth.
    assert.deepEqual(rows[0].bar, ["100+0", "100+0", "73.3+26.7", "0+10"]);
    assert.deepEqual(rows[2].bar, ["100+0", "53.3+40", "0+0", "0+0"], "Space and shapes, 58 to 64, inside one step");
    assert.deepEqual(rows[3].bar, ["100+0", "53.3+0", "0+0", "0+0"], "a new ability: blue to its level, no end");
    assert.deepEqual(rows.map((r) => r.end), ["rgb(36, 138, 61)", "rgb(36, 138, 61)", "rgb(36, 138, 61)", ""]);
    assert.deepEqual(rows.map((r) => r.tip), ["Step “Mastery”, 82 of 100 The level grows with each task solved. This month the level rose by 6",
      "Step “Good”, 75 of 100 To “Mastery” — 5 points of 100. The level grows with each task solved. This month the level rose by 11",
      "Step “Foundation”, 64 of 100 To “Good” — 1 point of 100. The level grows with each task solved. This month the level rose by 6",
      "Step “Foundation”, 58 of 100 To “Good” — 7 points of 100. The level grows with each task solved. No level a month ago yet"], "the tooltip: the step, the next, the month");
    const first = cog.frame.querySelector(".cm-prof button.cm-ab");
    const tip = cog.doc.getElementById(first.getAttribute("aria-describedby"));
    assert.equal(tip.getAttribute("role"), "tooltip", "the row is described by its tooltip");
    assert.equal(tip.getAttribute("aria-hidden"), "true", "and named by its own words alone, the tooltip shown or not");
    assert.deepEqual([...cog.frame.querySelectorAll(".cm-ab-head .cm-h-steps > span")].map((e) => e.textContent), ["Beginning", "Foundation", "Good", "Mastery"], "the steps once, in the head");
    assert.deepEqual([...cog.frame.querySelectorAll(".cm-ab-head .cm-h:not(.cm-h-steps)")].map(flat), ["Ability", "Tasks from modules"], "no column of the month");
    assert.equal(cog.frame.querySelector(".cm-tick, .cm-band, .cm-ab-delta"), null, "no tick, band or column of the month");
    assert.equal(rows[3].cls, "cm-ab cm-ab-goal");
    assert.match(rows[0].parts[1], /background: #eda100; opacity: .45/, "Mental arithmetic's 9 tasks pale");
    assert.match(rows[2].parts[0], /flex: 14 1 0; background: #2a78d6; opacity: .45/, "and Olympiad maths' 14 in Space");
    assert.match(rows[1].parts[0], /opacity: 1$/);
    assert.equal(cog.frame.querySelector(".cm-area, .cm-cell, .cm-key"), null, "the mosaic is skill-map's, not the tab's");
    assert.match(flat(cog.frame.querySelector(".cm-goal")), /Goal for the tutor Strategy 58 of 100 · until 3 January Remove the goal/);
    assert.equal(/Next: Loops · Algorithmics/.test(flat(cog.frame)), device === "phone", "the preview's first skill in the goal's card, on the phone alone");
    assert.equal(cog.frame.querySelector(".cm-next") === null, device === "phone", "Next by the tabs, on the iPad alone");
    assert.equal(flat(cog.frame.querySelector(".cm-filter")), "All modules · 4");
    cog.doc.defaultView.close();

    const loading = await drawState("cog-loading", device);
    const busy = loading.frame.querySelector(".cm-prof[aria-busy=true]");
    assert.ok(busy.querySelector("[role=status]"), "a status says it is read");
    assert.equal(busy.querySelectorAll(".cm-ab:not(.cm-ab-head)").length, 4, "the rows as shapes, where the profile will stand");
    assert.equal(loading.frame.querySelectorAll("button.cm-ab").length, 0, "no row to tap");
    assert.ok(loading.frame.querySelector(".cm-goal .cm-sk"), "the goal's bar a shape");
    assert.equal(loading.frame.querySelector(".cm-goal button.cm-change"), null, "no Remove the goal before the goal is read");
    assert.ok(loading.frame.querySelector(".cm-goal .cm-sk.cm-change"), "a shape of its size in its place, so nothing moves once the goal comes");
    assert.ok(!/of 100|mastered/.test(flat(loading.frame.querySelector(".cm"))), "nothing of the data stands");
    loading.doc.defaultView.close();
  }
});

test("a module's dot is its own, never the Progress chart's, placed absolute over the text: in the rows, the window, the filter and the skills", async () => {
  for (const device of ["ipad", "phone"]) {
    for (const name of ["cog", "cog-loading", "cog-ability", "cog-filter", "cog-skills"]) {
      const w = await drawState(name, device);
      const dots = [...w.frame.querySelectorAll(".cm-mdot")];
      if (name !== "cog-loading") assert.ok(dots.length, name + " has module dots");
      assert.equal(w.frame.querySelector(".cm-dot"), null, name + ": no chart dot outside Progress");
      for (const d of dots) assert.notEqual(w.doc.defaultView.getComputedStyle(d).position, "absolute", name);
      w.doc.defaultView.close();
    }
    const chart = await drawState("cog-progress", device);
    const cd = chart.frame.querySelector(".cm-dot");
    assert.equal(chart.doc.defaultView.getComputedStyle(cd).position, "absolute", "the chart's dots are what a module's must not be");
    chart.doc.defaultView.close();
  }
});

test("an ability's window: its level by module, the shares, its strongest and hardest skill with the trap; the goal's button by the goal and the level; its skills by module, each to its module's map; × and a tap outside close it", async () => {
  const flat = (el) => el.textContent.replace(/\s+/g, " ").trim();
  for (const device of ["ipad", "phone"]) {
    const w = await drawState("cog-ability", device);
    const pop = () => w.frame.querySelector(".cm-abpop[role=dialog]");
    assert.equal(w.doc.getElementById(pop().getAttribute("aria-labelledby")).textContent, "Logic and reasoning");
    assert.equal(flat(pop().querySelector(".cm-ap-line")), "Good · 75 of 100 · a month ago 64 · over 88 tasks");
    assert.deepEqual([...pop().querySelectorAll(".cm-ap-mod")].map(flat), ["Olympiad maths Good · 70", "Algorithmics Mastery · 18"]);
    assert.match(flat(pop()), /Right at the first try ?79% Needed a hint ?11% Strongest: If — then Hardest: Truth and lies — believes the first statement without checking it against the others/);
    assert.deepEqual([...pop().querySelectorAll(".cm-ap-acts button")].map(flat), ["★ Make it the goal instead", "Skills: 8 of 19"]);
    assert.match(flat(pop()), /Few master an area in a month\. When the month ends, the goal can be set again$/, "what a goal is, under the button that sets it");
    assert.equal(w.frame.querySelector(".cm-prof button.cm-ab[aria-expanded=true] .cm-ab-n").textContent, "Logic and reasoning");
    click(w, pop().querySelector(".cm-x"));
    w.app.flush();
    assert.equal(pop(), null, "× closes it");
    w.app.vals("CognitiveMap").rows[0].pick();
    w.app.flush();
    click(w, w.frame.querySelector(".cm-scrim"));
    w.app.flush();
    assert.equal(pop(), null, "and a tap outside");
    w.doc.defaultView.close();

    const own = await drawState("cog-ability-goal", device);
    assert.deepEqual([...own.frame.querySelectorAll(".cm-abpop .cm-ap-acts button")].map(flat), ["Remove the goal", "Skills: 2 of 7"], "the goal's own area: Remove the goal");
    assert.doesNotMatch(flat(own.frame.querySelector(".cm-abpop")), /Few master/);
    assert.equal(flat(own.frame.querySelector(".cm-abpop .cm-ap-line")), "Foundation · 58 of 100 · over 22 tasks", "a new ability: no level a month ago");
    own.doc.defaultView.close();
    const sure = await drawState("cog-ability-confident", device);
    assert.deepEqual([...sure.frame.querySelectorAll(".cm-abpop .cm-ap-acts button")].map(flat), ["Skills: 9 of 24"], "at Mastery with enough tasks: a goal would end at once");
    assert.match(flat(sure.frame.querySelector(".cm-abpop")), /Mental arithmetic few tasks · 9 .*At “Mastery” already: a goal here would be reached at once\.$/);
    sure.doc.defaultView.close();

    const sk = await drawState("cog-skills", device);
    const sheet = sk.frame.querySelector(".cm-sheet[role=dialog]");
    assert.equal(sheet.getAttribute("aria-modal"), "true");
    assert.deepEqual([...sheet.querySelectorAll(".cm-skm-h")].map(flat), ["Olympiad maths5 of 13", "Algorithmics3 of 6"]);
    assert.deepEqual([...sheet.querySelectorAll(".cm-skr")].slice(0, 4).map((b) => b.querySelector(".cm-skr-n").textContent + " — " + b.querySelector(".cm-skr-st").textContent),
      ["Ordering — Mastered", "Patterns — Mastered", "Odd one out — Mastered", "Grouping — Time to review"]);
    assert.equal(sk.frame.querySelector(".cm-abpop"), null, "the window gives way to the sheet");
    click(sk, sheet.querySelector(".cm-skr"));
    sk.app.flush();
    assert.equal(sk.app.find("Main")[0].comp.state.screen, "map", "a skill opens its module's skill map");
    sk.doc.defaultView.close();
  }
});

test("the filter of modules: every number and tag of the modules chosen alone, an ability with no task in them named under the rows; kept on the device, with no request; none with one module", async () => {
  const flat = (el) => el.textContent.replace(/\s+/g, " ").trim();
  for (const device of ["ipad", "phone"]) {
    const open = await drawState("cog-filter", device);
    const list = () => open.frame.querySelector(".cm-flist[role=dialog]");
    assert.equal(open.frame.querySelector(".cm-filter").getAttribute("aria-expanded"), "true");
    assert.deepEqual([...list().querySelectorAll(".cm-opt")].map(flat), ["All modules 261 tasks", "Olympiad maths 172 tasks", "Visual geometry 40 tasks", "Algorithmics 40 tasks", "Mental arithmetic 9 tasks"]);
    assert.equal(list().querySelector(".cm-opt").getAttribute("aria-checked"), "true");
    open.doc.defaultView.close();

    const two = await drawState("cog-filter-two", device);
    const main = two.app.find("Main")[0].comp;
    assert.equal(flat(two.frame.querySelector(".cm-filter")), "Modules: 2 of 4");
    assert.equal(two.frame.querySelector(".cm-filter").className, "cm-filter cm-filter-on");
    assert.equal(flat(two.frame.querySelector(".cm-sum")), "3 abilities across 2 modules of 4 · 80 tasks · 10 of 23 skills mastered");
    const rows = abRows(two.frame);
    assert.deepEqual(rows.map((r) => r.name + ": " + r.tag), ["Logic and reasoning: few data — 18 tasks", "Space and shapes: ", "Strategy: ★ the tutor’s goal"], "a strength needs two abilities with enough tasks shown");
    assert.equal(two.frame.querySelector(".cm-gone"), null, "an ability with no task is named nowhere");
    assert.doesNotMatch(flat(two.frame.querySelector(".cm-prof")), /Numbers and counting/);
    assert.deepEqual(main.state.cogKept, ["geo", "alg"], "kept on the device");
    assert.equal(main.state.cogOpening || null, null, "no cover: the filter asks for nothing");
    assert.equal(two.app.clock.pending.size, 0, "and waits for nothing");
    assert.match(flat(two.frame.querySelector(".cm-goal")), /Strategy 58 of 100/, "the goal's bar counts every module");
    main.setState({ screen: "home" });
    two.app.settle();
    two.app.vals("Main").hs.nav[2].go();
    two.app.settle();
    assert.equal(flat(two.frame.querySelector(".cm-filter")), "Modules: 2 of 4", "the map opened again keeps the filter");
    two.app.vals("CognitiveMap").f.all();
    two.app.flush();
    assert.equal(main.state.cogKept, null);
    assert.equal(abRows(two.frame).length, 4, "All modules shows them all");
    two.doc.defaultView.close();

    const one = await drawState("cog-filter-one", device);
    assert.equal(flat(one.frame.querySelector(".cm-filter")), "Olympiad maths");
    assert.equal(one.frame.querySelector(".cm-flist"), null, "the list closed");
    assert.deepEqual(abRows(one.frame).map((r) => r.tag), ["strength", "room to grow", "few data — 14 tasks"]);
    const fell = abRows(one.frame)[2];
    assert.deepEqual([fell.step, fell.trend, fell.tone, fell.end], ["Foundation", "↓ lower than a month ago", "down", "rgb(215, 0, 21)"], "Space and shapes by the olympiad module alone, 58 to 52");
    assert.deepEqual(fell.bar, ["100+0", "13.3+40", "0+0", "0+0"], "blue to the level now, red up to the level then");
    assert.match(fell.tip, /This month the level fell by 6$/);
    const f = one.app.vals("CognitiveMap").f;
    f.toggle();
    one.app.flush();
    one.app.vals("CognitiveMap").f.mods[0].toggle();
    one.app.flush();
    assert.equal(flat(one.frame.querySelector(".cm-filter")), "Olympiad maths", "the last module ticked stays");
    one.doc.defaultView.close();

    const solo = await drawState("cog-one", device);
    assert.equal(solo.frame.querySelector(".cm-filter"), null, "one module: no filter");
    assert.deepEqual([...solo.frame.querySelectorAll("button.cm-ab .cm-src-l")].map(flat), ["7 of 16 skills mastered", "5 of 13 skills mastered", "2 of 7 skills mastered"], "its skills mastered in place of the modules");
    assert.match(flat(solo.frame.querySelector(".cm-goal")), /No goal — the tutor leads every subject evenly\./);
    solo.doc.defaultView.close();
    const three = await drawState("cog-new", device);
    assert.equal(abRows(three.frame).find((r) => r.name === "Strategy").tag, "new ability");
    three.doc.defaultView.close();
  }
});

test("the goal for the tutor: one area, set from its window in place of the one there was, or removed from the bar; the cover at once and the window after 0.3 s while it is saved; its removal by hand in the bell, a goal replaced no end", async () => {
  const flat = (el) => el.textContent.replace(/\s+/g, " ").trim();
  for (const device of ["ipad", "phone"]) {
    const w = await drawState("cog-ability", device);
    const main = w.app.find("Main")[0].comp;
    w.app.vals("CognitiveMap").ap.goalGo();
    w.app.flush();
    const cover = () => w.frame.querySelector(".ph-opening");
    assert.ok(cover(), "the cover at once");
    assert.match(cover().getAttribute("style"), /background: transparent/);
    assert.equal(cover().querySelector(".ph-opening-card"), null, "clear until 0.3 s");
    assert.equal(w.frame.querySelector(".cm-abpop"), null, "the window closed");
    w.app.clock.next();
    w.app.flush();
    assert.equal(flat(cover().querySelector(".ph-opening-card")), "Saving the goal…", "then the window says what is being done");
    w.app.settle();
    assert.equal(cover(), null);
    assert.match(flat(w.frame.querySelector(".cm-goal")), /Logic and reasoning 75 of 100 · until 3 January Remove the goal/);
    assert.deepEqual(abRows(w.frame).map((r) => r.tag), ["strength", "★ the tutor’s goal", "room to grow", "new ability"], "one goal: the star moves");
    const bell = () => (main.renderVals().hs.toggleBell(), w.app.flush(), flat(w.frame.querySelector(".nt-pop[aria-label=Notifications]")));
    assert.doesNotMatch(bell(), /Goals/, "a goal replaced has no end: nothing of a goal in the bell");
    main.renderVals().hs.toggleBell();
    w.app.flush();
    assert.equal(w.frame.querySelector(".nt-bell-dot"), null);
    w.app.vals("CognitiveMap").removeGoal();
    w.app.settle();
    assert.match(flat(w.frame.querySelector(".cm-goal")), /^Goal for the tutor No goal/);
    assert.ok(w.frame.querySelector(".nt-bell-dot"), "the goal removed by hand comes to the bell, unseen");
    const lines = bell();
    assert.match(lines, /Goals Logic and reasoning Removed · 3 December$/);
    assert.doesNotMatch(lines, /Strategy/);
    assert.equal(w.frame.querySelector(".nt-bell-dot"), null, "seen once the bell opens");
    w.doc.defaultView.close();

    const none = await drawState("cog-goal-none", device);
    assert.match(flat(none.frame.querySelector(".cm-goal")), /^Goal for the tutor No goal — the tutor leads every subject evenly\./);
    assert.equal(none.frame.querySelector(".cm-goal button.cm-change"), null, "nothing to remove");
    assert.ok(!abRows(none.frame).some((r) => r.tag.startsWith("★")));
    none.doc.defaultView.close();
    const nx = await drawState("cog-next-none", device);
    const npop = nx.frame.querySelector(".cm-queue[role=dialog]");
    assert.equal(flat(npop.querySelector(".cm-empty")), "No goal — the tutor leads every subject evenly.");
    assert.deepEqual([...npop.querySelectorAll(".cm-q-acts button")].map(flat), ["Start"], "no Set a goal: the goal is set in an ability's window");
    assert.equal(npop.querySelectorAll(".cm-qi").length, 0);
    nx.doc.defaultView.close();
  }
});

test("Next: the first five skills of the goal's area within reach, each with its module and no number of an item; Start's task names the goal's area on its sign, on a child's map too", async () => {
  const flat = (el) => el.textContent.replace(/\s+/g, " ").trim();
  const sub = (w) => {
    const hidden = [...w.frame.querySelectorAll(".ph-backonly > div")].map((d) => d.textContent).join(" ");
    const sign = w.frame.querySelector(".ph-tsign").textContent.replace(/\s+/g, " ").trim();
    assert.match(sign, /^Task of the module/);
    const item = sign.replace(/^Task of the module( · )?/, "");
    if (item) assert.ok(!hidden.includes(item), "nothing of it in what the screen hides");
    return item;
  };
  for (const device of ["ipad", "phone"]) {
    const nx = await drawState("cog-next", device);
    const pop = nx.frame.querySelector(".cm-queue[role=dialog]");
    assert.deepEqual([...pop.querySelectorAll("li.cm-qi")].map((li) => li.querySelector(".cm-qi-n").textContent + " · " + li.querySelector(".cm-qi-why").textContent),
      ["Loops · Algorithmics", "Planning a route · Algorithmics", "Shortest path · Algorithmics", "Debugging a plan · Algorithmics", "Procedures · Algorithmics"], "in progress first, then ready to start");
    assert.equal(pop.querySelectorAll("button.cm-qi").length, 0, "a preview, no skill to tap");
    assert.ok(!/Goal \d/.test(flat(pop)), "one goal: no item's number");
    assert.match(flat(pop), /^Next from the tutor The tutor will start with these, toward the goal “Strategy” .*Two tasks of three lead to the goal/);
    nx.doc.defaultView.close();
    const lg = await drawState("cog-goal", device);
    lg.app.vals("CognitiveMap").toggleNext();
    lg.app.flush();
    assert.deepEqual(lg.app.vals("CognitiveMap").queue.map((q) => q.n + " · " + q.why),
      ["Truth and lies · Olympiad maths", "Nested conditions · Algorithmics", "Euler circles · Olympiad maths", "Trying every case · Olympiad maths", "Working backwards · Olympiad maths"], "the modules' order within each state");
    lg.doc.defaultView.close();

    const task = await drawState("goal-task", device);
    assert.equal(task.frame.querySelector("button[aria-label='Back to the map']")?.getAttribute("data-tip"), "Back to the map", "the back of a task begun on the map");
    assert.match(task.frame.querySelector(".ph-ttl").textContent, /Olympiad maths 1–6/, "a task of the module, on its sheet");
    assert.equal(sub(task), "To the goal · Strategy", "the goal's area, with no number");
    task.app.find("Main")[0].comp.back();
    task.app.settle();
    assert.ok(task.frame.querySelector(".cm-goal"), "Back leads to the map it began from");
    task.doc.defaultView.close();
    const own = await drawState("module-task", device);
    assert.equal(sub(own), "", "Solve of the module's tile names no goal");
    own.doc.defaultView.close();
    const none = await drawState("cog-next-none", device);
    none.app.vals("CognitiveMap").start();
    none.app.settle();
    assert.equal(sub(none), "", "with no goal, none");
    none.doc.defaultView.close();
    const kid = await drawState("later-cog", device);
    kid.app.vals("CognitiveMap").toggleNext();
    kid.app.flush();
    assert.deepEqual(kid.app.vals("CognitiveMap").queue.map((q) => q.why), Array(5).fill("Algorithmics"), "a child's preview, an adult's");
    kid.app.vals("CognitiveMap").start();
    kid.app.settle();
    assert.equal(sub(kid), "To the goal · Strategy", "a child sees the goal's reason too");
    kid.doc.defaultView.close();
  }
});

test("Next as app has it: its preview read and failed; Start where the engine chose nothing, or while a task begun on the map is open", async () => {
  const flat = (el) => el.textContent.replace(/\s+/g, " ").trim();
  for (const device of ["ipad", "phone"]) {
    const busy = await drawState("cog-next-loading", device);
    const bpop = busy.frame.querySelector(".cm-queue[role=dialog]");
    assert.equal(bpop.querySelectorAll(".cm-qi-sk").length, 5, "the five rows as shapes");
    assert.ok(bpop.querySelector("[aria-busy=true] [role=status]"), "a status says it is read");
    assert.match(flat(bpop), /Two tasks of three/, "the line under the list stands while it is read, so that nothing moves as the list comes");
    if (device === "phone") assert.ok(busy.frame.querySelector(".cm-next-row .cm-sk"), "the card's row a shape");
    busy.doc.defaultView.close();

    const failed = await drawState("cog-next-error", device);
    const fpop = () => failed.frame.querySelector(".cm-queue[role=dialog]");
    assert.equal(flat(fpop().querySelector("[role=alert]")), "No connection.");
    assert.equal(fpop().querySelectorAll(".cm-qi").length, 0);
    assert.equal(device === "phone" && flat(failed.frame.querySelector(".cm-next-row")), device === "phone" && "Next: not loaded");
    click(failed, [...fpop().querySelectorAll("button")].find((b) => flat(b) === "Try again"));
    failed.app.flush();
    assert.equal(fpop().querySelectorAll(".cm-qi").length, 5, "Try again reads it again");
    failed.doc.defaultView.close();

    const empty = await drawState("cog-next-empty", device);
    const epop = empty.frame.querySelector(".cm-queue[role=dialog]");
    assert.equal(epop.querySelectorAll(".cm-qi").length, 0, "no skill toward the goal now");
    assert.equal(flat(epop.querySelector(".cm-empty")), "No skill leads to the goal now: the tutor leads every subject evenly.");
    assert.ok(!/Two tasks of three/.test(flat(epop)), "no line under an empty list");
    assert.equal(flat(epop.querySelector(".cm-pop-sub")), "The goal “Strategy”", "no promise of a list");
    assert.equal(empty.app.vals("CognitiveMap").hasGoal, true, "the goal stands");
    if (device === "phone") assert.equal(flat(empty.frame.querySelector(".cm-next-row")), "Next: nothing toward the goal now");
    empty.doc.defaultView.close();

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
  }
});

test("the bell: Documents, then Goals, a line for each goal by its latest end, newest first, the way to the map; the earlier ends behind N more; a red dot while one is unseen", async () => {
  const flat = (el) => el.textContent.replace(/\s+/g, " ").trim();
  for (const device of ["ipad", "phone"]) {
    const bell = await drawState("cog-bell", device);
    const pop = bell.frame.querySelector(".nt-bell[role=dialog]");
    assert.match(pop.getAttribute("style"), device === "ipad" ? /width: 21\.75rem/ : /left: 0; right: 0; bottom: 0/, "21.75rem wide from 600 px, a sheet on the phone");
    assert.equal(flat(pop.querySelector(".nt-bell-head > h2")), "Notifications");
    assert.equal(pop.querySelector(".nt-bell-head > button.nt-bell-clear").getAttribute("aria-label"), "Remove all notifications");
    const list = pop.querySelector(".nt-bell-list");
    assert.deepEqual(["tabindex", "role", "aria-label"].map((a) => list.getAttribute(a)), ["0", "region", "List of notifications"], "the list scrolls inside the pop-over");
    assert.deepEqual([...list.children].map((el) => el.className + ": " + flat(el)), [
      "nt-bell-caption: Documents",
      "nt-bell-item: Privacy Policy: version 3 Applies from 27 November 2026. Until then, version 2 is in force. Read version 3",
      "nt-bell-caption: Goals",
      "nt-bell-goal: Numbers and counting Reached · 30 November 3 more",
      "nt-bell-goal: Creativity Removed: nothing is left to do · 29 November",
      "nt-bell-goal: Logic and reasoning Removed · 27 November",
      "nt-bell-goal: Space and shapes Removed: a month passed · 24 November"]);
    assert.equal(list.querySelector(".nt-bell-item > .nt-bell-tile").dataset.kind, "doc");
    assert.equal(list.querySelector(".nt-bell-item > button.nt-bell-remove").getAttribute("aria-label"), "Remove the notification: Privacy Policy: version 3");
    const goals = [...list.querySelectorAll(".nt-bell-goal")];
    assert.deepEqual(goals.map((g) => g.querySelector("button.nt-bell-open .nt-bell-tile").dataset.kind), ["reached", "ended", "ended", "ended"], "a tick on green once reached, else the target on grey");
    assert.deepEqual(goals.map((g) => g.querySelector(".nt-bell-text > span").dataset.kind), ["reached", "ended", "ended", "ended"]);
    assert.deepEqual(goals.map((g) => g.querySelector("button.nt-bell-remove").getAttribute("aria-label")), ["Numbers and counting", "Creativity", "Logic and reasoning", "Space and shapes"].map((a) => `Remove the notifications of the goal “${a}”`));
    assert.equal(pop.querySelector(".nt-bell-read, .nt-bell-open").textContent.includes("Open the cognitive map"), false, "no button Open the cognitive map: the line itself leads there");
    for (const b of pop.querySelectorAll("button.nt-bell-remove, button.nt-bell-clear")) assert.ok(b.classList.contains("nt-icon-only") && b.querySelector("svg[aria-hidden=true]") && !flat(b), "an icon alone, named by its caption");
    // The earlier ends: folded, one button for the goal that has them, each a short line once unfolded.
    assert.deepEqual(goals.map((g) => !!g.querySelector("button.nt-bell-more")), [true, false, false, false]);
    const more = () => bell.frame.querySelector("button.nt-bell-more");
    assert.equal(more().getAttribute("aria-expanded"), "false");
    assert.equal(bell.frame.querySelector(".nt-bell-earlier"), null);
    click(bell, more());
    bell.app.flush();
    assert.equal(more().getAttribute("aria-expanded"), "true", "the chevron turns by it");
    assert.deepEqual([...bell.frame.querySelectorAll(".nt-bell-earlier > li")].map((li) => [...li.children].map(flat)),
      [["Removed", "27 November, 18:42"], ["Removed", "27 November, 18:40"], ["Removed", "27 November, 18:31"]], "the state at the left, the day and time at the right");
    click(bell, more());
    bell.app.flush();
    assert.equal(bell.frame.querySelector(".nt-bell-earlier"), null, "and folded again");
    bell.doc.defaultView.close();

    const unfolded = await drawState("cog-bell-more", device);
    assert.equal(unfolded.frame.querySelectorAll(".nt-bell-earlier > li").length, 3);
    unfolded.app.find("Main")[0].comp.renderVals().hs.toggleBell();
    unfolded.app.find("Main")[0].comp.renderVals().hs.toggleBell();
    unfolded.app.flush();
    assert.equal(unfolded.frame.querySelector(".nt-bell-earlier"), null, "the bell opened again has them folded");
    unfolded.doc.defaultView.close();

    const home = await drawState("home", device);
    const main = home.app.find("Main")[0].comp;
    main.setState({ cogEnds: 1, bellSeen: ["privacy-3"] });
    home.app.flush();
    assert.ok(home.frame.querySelector(".nt-bell-dot"), "a goal's end unseen: the red dot");
    assert.equal(home.frame.querySelector(".nt-bell-btn").getAttribute("aria-description"), "1 new");
    main.renderVals().hs.toggleBell();
    home.app.flush();
    assert.equal(home.frame.querySelector(".nt-bell-dot"), null, "seen once the bell opens");
    assert.equal(home.frame.querySelector("button.nt-bell-more"), null, "one end: nothing to unfold");
    click(home, home.frame.querySelector("button.nt-bell-open"));
    home.app.settle();
    assert.equal(main.state.screen, "cog", "the line opens the map");
    assert.equal(home.frame.querySelector(".nt-bell"), null);
    home.doc.defaultView.close();

    const none = await drawState("home-bell-none", device);
    assert.equal(flat(none.frame.querySelector(".nt-bell")), "Notifications Nothing new yet Notifications will appear here");
    assert.equal(none.frame.querySelector(".nt-bell-clear, .nt-bell-list, .nt-bell-undo"), null, "nothing to remove: no trash, no list");
    none.doc.defaultView.close();
  }
});

test("the bell: a line removed by its ×, a goal's with its earlier ends, and all by the trash; the bar with no timer, the next removal its own; its Undo and the bell closed end it; what was removed stays removed, a new end shows", async () => {
  const flat = (el) => el.textContent.replace(/\s+/g, " ").trim();
  for (const device of ["ipad", "phone"]) {
    const w = await drawState("cog-bell", device);
    const main = w.app.find("Main")[0].comp;
    const areas = () => [...w.frame.querySelectorAll(".nt-bell-goal .nt-bell-text > b")].map(flat);
    const bar = () => w.frame.querySelector(".nt-bell-undo");
    const tap = (sel, n = 0) => (click(w, w.frame.querySelectorAll(sel)[n]), w.app.flush());
    assert.equal(bar(), null);
    // One end: the notification; several: the notifications.
    tap(".nt-bell-goal button.nt-bell-remove", 1);
    assert.deepEqual(areas(), ["Numbers and counting", "Logic and reasoning", "Space and shapes"]);
    assert.equal(flat(bar().querySelector("[role=status]")), "Notification removed");
    assert.equal(flat(bar().querySelector("button")), "Undo");
    assert.deepEqual(main.state.bellGone, ["end-creativity"]);
    assert.equal(w.app.clock.pending.size, 0, "the bar has no timer");
    tap(".nt-bell-undo > button");
    assert.deepEqual(areas(), ["Numbers and counting", "Creativity", "Logic and reasoning", "Space and shapes"], "Undo puts it back in its place");
    assert.equal(bar(), null);
    tap(".nt-bell-goal button.nt-bell-remove");
    assert.deepEqual(areas(), ["Creativity", "Logic and reasoning", "Space and shapes"]);
    assert.deepEqual(main.state.bellGone, ["end-numbers", "end-numbers-3", "end-numbers-2", "end-numbers-1"], "the latest end and the earlier ones");
    assert.equal(flat(bar().querySelector("[role=status]")), "Notifications removed");
    // The next removal replaces the bar, whose Undo gives back that removal alone (below).
    tap(".nt-bell-item > button.nt-bell-remove");
    assert.equal(w.frame.querySelector(".nt-bell-item > .nt-bell-tile[data-kind=doc]"), null, "the legal text's line is removed as any other");
    assert.deepEqual([...w.frame.querySelectorAll(".nt-bell-caption")].map(flat), ["Goals"], "a section with nothing in it is not drawn");
    assert.equal(w.frame.querySelectorAll(".nt-bell-undo").length, 1, "one bar, the last removal's");
    assert.equal(flat(bar().querySelector("[role=status]")), "Notification removed");
    w.app.settle();
    assert.ok(bar(), "no timer takes the bar away while the bell is open");
    assert.deepEqual(areas(), ["Creativity", "Logic and reasoning", "Space and shapes"], "what was removed stays removed");
    // All at once, and back.
    tap("button.nt-bell-clear");
    assert.equal(flat(w.frame.querySelector(".nt-bell")), "Notifications Nothing new yet Notifications will appear here Notifications removed Undo");
    assert.equal(w.frame.querySelector(".nt-bell-clear, .nt-bell-list"), null);
    tap(".nt-bell-undo > button");
    assert.deepEqual(areas(), ["Creativity", "Logic and reasoning", "Space and shapes"], "Undo gives back the last removal, not those before it");
    assert.equal(w.frame.querySelector(".nt-bell-item > .nt-bell-tile[data-kind=doc]"), null);
    // The bell closed ends the bar; opened again, the removed lines are not there, and nothing is new.
    tap("button.nt-bell-clear");
    assert.ok(bar());
    main.renderVals().hs.toggleBell();
    w.app.flush();
    assert.equal(w.frame.querySelector(".nt-bell"), null);
    assert.equal(w.frame.querySelector(".nt-bell-dot"), null);
    main.renderVals().hs.toggleBell();
    w.app.flush();
    assert.equal(flat(w.frame.querySelector(".nt-bell")), "Notifications Nothing new yet Notifications will appear here", "no bar, no way back");
    w.app.settle();
    // A goal that ends after its line was removed has a line again, of the new end alone.
    main.cogEnded("Numbers and counting");
    w.app.flush();
    assert.ok(w.frame.querySelector(".nt-bell-dot"), "unseen");
    assert.deepEqual([...w.frame.querySelectorAll(".nt-bell-list > *")].map(flat), ["Goals", "Numbers and counting Removed · 3 December"]);
    w.doc.defaultView.close();

    const removed = await drawState("cog-bell-removed", device);
    assert.deepEqual([...removed.frame.querySelectorAll(".nt-bell-goal .nt-bell-text > b")].map(flat), ["Numbers and counting", "Logic and reasoning", "Space and shapes"]);
    assert.equal(flat(removed.frame.querySelector(".nt-bell-undo")), "Notification removed Undo");
    assert.equal(removed.app.clock.pending.size, 0, "the state keeps its bar: no timer takes it");
    click(removed, removed.frame.querySelector(".nt-bell-undo > button"));
    removed.app.flush();
    assert.equal(removed.frame.querySelectorAll(".nt-bell-goal").length, 4);
    removed.doc.defaultView.close();
    const cleared = await drawState("cog-bell-cleared", device);
    assert.equal(flat(cleared.frame.querySelector(".nt-bell")), "Notifications Nothing new yet Notifications will appear here Notifications removed Undo");
    cleared.doc.defaultView.close();
  }
});

test("the cognitive map's legend by its tab, a skill not assessed on Progress, and the map of subjects none of which is on it", async () => {
  const flat = (el) => el.textContent.replace(/\s+/g, " ").trim();
  for (const device of ["ipad", "phone"]) {
    const plain = await drawState("cog-legend", device);
    const rows = [...plain.frame.querySelectorAll(".cm-legend .cm-leg-row")].map(flat);
    assert.match(rows[0], /^The level, one of four steps ?Beginning below 50 · Foundation from 50 · Good from 65 · Mastery from 80$/);
    assert.deepEqual(rows.slice(1), ["The green end: higher than a month ago", "The red end: lower than a month ago", "A pale part: a module with fewer than 15 tasks yet", "★ the tutor’s goal — the area the tutor leads to for a month",
      "few data — fewer than 20 tasks: the level may still move", "new ability — no level a month ago yet", "strength — the highest of the abilities with enough tasks", "room to grow — the lowest of them"], "what the tab draws, and its tags");
    const q = plain.frame.querySelector(".cm-q");
    assert.equal(q.getAttribute("aria-label"), "What do the colours and marks mean?", "its name ends in the ? it shows");
    assert.equal(plain.frame.querySelector(".cm-legend").getAttribute("aria-label"), "What the colours and marks mean");
    assert.equal(!!plain.frame.querySelector(".cm-legend .cm-x"), device === "phone", "a sheet closes by its button, a pop-over by a tap outside");
    plain.doc.defaultView.close();

    const un = await drawState("cog-not-assessed", device);
    const cell = [...un.frame.querySelectorAll(".cm-row")].find((r) => r.querySelector(".cm-row-n").textContent === "Creativity");
    assert.ok(cell, "Progress's map of the week holds Creativity");
    un.doc.defaultView.close();
    const leg = await drawState("cog-not-assessed-legend", device);
    const lrows = [...leg.frame.querySelectorAll(".cm-legend .cm-leg-row")].map(flat);
    const legU = [...leg.frame.querySelectorAll(".cm-legend .cm-leg-row")].find((r) => flat(r) === "Not assessed");
    assert.match(legU.querySelector(".cm-leg-sq").getAttribute("style"), /border: 1px solid #8E8E93/, "the legend's cell framed alike");
    assert.deepEqual(lrows, ["Mastered", "Time to review", "In progress", "Ready to start", "Locked", "Not assessed", "The area in the goal"], "the states, then the marks, as app's legend");
    leg.doc.defaultView.close();

    const none = await drawState("cog-none", device);
    const card = none.frame.querySelector(".cm-prog-empty");
    assert.match(flat(card), /^No skills on the map yet The subjects connected have no skills the map can show now\. .* Open Subjects$/);
    for (const sel of [".cm-tabs", ".cm-goal", ".cm-prof"]) assert.equal(none.frame.querySelector(sel), null, `no ${sel}`);
    none.doc.defaultView.close();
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
    assert.equal(q(".cm-prof"), null, "the abilities are Skills'");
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
    assert.deepEqual(qa(".cm-mark").map((m) => m.textContent + " " + m.style.left), ["★ 100%"], "the goal set this week, its star at the week now");
    assert.equal(q(".cm-cursor").style.left, "100%");
    assert.deepEqual(qa(".cm-xl").map((e) => e.textContent), ["14 Sep", "5 Oct", "2 Nov", "30 Nov"]);
    assert.equal(flat(q(".cm-chart-sum")), "By this week, 23 of 63 skills mastered; in “Logic and reasoning”, 5.");
    assert.equal(flat(q(".cm-effect")), "“Strategy” is the goal from this week.");
    assert.equal(qa(".cm-row").length, 6);
    assert.equal(qa(".cm-row .cm-hc").length, 63, "every skill a cell of its week");
    assert.deepEqual(qa(".cm-row[aria-pressed=true]").map((r) => flat(r.querySelector(".cm-row-n"))), ["Logic and reasoning"]);
    assert.equal(q(".cm-row .cm-ini-goal").textContent, "★", "the goal's area by its star");
    assert.equal(flat(q(".cm-row .cm-ini-goal").closest(".cm-row").querySelector(".cm-row-n")), "Strategy");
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
    assert.equal(prog.frame.querySelectorAll("button.cm-ab").length, 4, "Skills again");
    tap(() => map().tabs[1].go());
    assert.equal(q(".cm-prog").getAttribute("aria-busy"), "false", "the history is worked out once");

    // The goal: removed, no mark and no line of what it did; another set now, marked at the last week.
    tap(() => map().removeGoal());
    prog.app.settle();
    tap(() => map().tabs[1].go());
    assert.deepEqual(qa(".cm-mark, .cm-effect, .cm-ini-goal"), [], "no goal, nothing of it");
    tap(() => map().rows.find((r) => r.name === "Logic and reasoning").pick());
    tap(() => map().ap.goalGo());
    prog.app.settle();
    tap(() => map().tabs[1].go());
    assert.equal(flat(q(".cm-effect")), "“Logic and reasoning” is the goal from this week.");
    assert.deepEqual(qa(".cm-mark").map((m) => m.textContent + " " + m.style.left), ["★ 100%"]);
    assert.equal(flat(q(".cm-row .cm-ini-goal").closest(".cm-row").querySelector(".cm-row-n")), "Logic and reasoning");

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
    assert.equal(loading.frame.querySelectorAll(".cm-row .cm-hc.cm-sk").length, 63, "as many cells as the week's map draws, as shapes");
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
    assert.deepEqual(abRows(fresh.frame).map((r) => r.name + ": " + r.tag + ", " + r.step + ", " + r.trend), ["Numbers and counting: few data — 9 tasks, Good, first month",
      "Logic and reasoning: few data — 6 tasks, Foundation, first month", "Space and shapes: few data — 3 tasks, Foundation, first month"], "Open Skills: its first module alone, a few tasks each, nothing a month ago");
    assert.deepEqual([...fresh.frame.querySelectorAll("button.cm-ab .cm-src-l")].map(flat), ["1 of 16 skills mastered", "0 of 13 skills mastered", "1 of 7 skills mastered"], "its skills by the first week's map, the replay of Progress");
    assert.deepEqual(fmap.queue, [], "no goal: Next says so, with Start");
    assert.equal(fmap.hasGoal, false);
    fresh.app.find("Main")[0].comp.setState({ cogFresh: false });
    fresh.app.flush();
    fresh.app.vals("CognitiveMap").tabs[1].go();
    fresh.app.settle();
    assert.equal(fresh.frame.querySelector(".cm-prog").getAttribute("aria-busy"), "false", "the brief's history worked out");
    fresh.app.vals("CognitiveMap").tabs[0].go();
    fresh.app.flush();
    assert.equal(flat(fresh.frame.querySelector(".cm-sum")), "4 abilities across 4 modules · 261 tasks · 26 of 67 skills mastered", "the brief's profile again, its goal its own");
    assert.match(flat(fresh.frame.querySelector(".cm-goal")), /Strategy 58 of 100/);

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
    assert.equal(quiet.frame.querySelectorAll(".cm-row .cm-hc").length, 63, "the week's map stands");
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
    assert.equal(fq(".cm-prog-fail .cm-err").className, "cm-err", "the one look of a failure");
    assert.equal(flat(fq(".cm-sum")), "23 of 63 mastered · +4 this month · 5 due for review", "the head stands");
    assert.match(flat(fq(".cm-goal")), /Strategy/, "the goal's bar stands");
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

  // Under reduced motion the cells of a week, the one transition of Progress, and the tooltip of a level on Skills change with no transition.
  const text = await readSource("CognitiveMap");
  const css = /<style>([\s\S]*?)<\/style>/.exec(text)[1].replace(/\/\*[\s\S]*?\*\//g, "");
  const moving = [...css.matchAll(/(^|\})([^{}@]+)\{[^}]*transition:(?!none)/g)].map((m) => m[2].trim());
  assert.deepEqual(moving, [".cm-lt", ".cm-hc"]);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)\{[^@]*\.cm-hc,\.cm-lt\{transition:none\}\}/);
  // Narrower than the level and the tasks side by side, the row has no tasks, nor the head their head; the row under the pointer or
  // with the focus stands over the next, its tooltip with it.
  assert.match(css, /\.cm-ab-rest\{[^}]*container-type:inline-size\} @container \(width < 560px\)\{\.cm-ab-rest>\.cm-ab-src\{display:none\}\}/);
  assert.match(css, /\.cm-ab:hover,\.cm-ab:focus-visible\{z-index:1\}/);

  // A skill not assessed in the week's map: white in its frame, as skill-map frames it.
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

test("the cognitive map's Review of the letter while a task begun on the map is open: Start a new task? first; none with no task open, nor after a switch of learner", async () => {
  const flat = (el) => el.textContent.replace(/\s+/g, " ").trim();
  // Review of the letter on Portrait: a task of the skill due the longest.
  const review = (w) => {
    w.app.find("Main")[0].comp.setState({ cogLetters: true });
    w.app.flush();
    w.app.vals("CognitiveMap").tabs[2].go();
    w.app.settle();
    w.app.vals("CognitiveMap").p.review.go();
    w.app.settle();
  };
  for (const device of ["ipad", "phone", "desktop"]) {
    const ask = await drawState("cog-review-close", device);
    const dialog = () => ask.frame.querySelector("[role=alertdialog]");
    const main = () => ask.app.find("Main")[0].comp;
    assert.equal(flat(dialog()), "Start a new task? The task you began closes, and you can’t go back to it. Start Cancel");
    assert.equal(main().state.screen, "cog", "the map stays under it");
    ask.app.vals("Main").askCancel();
    ask.app.flush();
    assert.equal(dialog(), null, "Cancel stays on the map");
    ask.app.vals("CognitiveMap").p.review.go();
    ask.app.flush();
    assert.ok(dialog(), "and asks again");
    ask.app.vals("Main").askStart();
    ask.app.settle();
    assert.equal(dialog(), null);
    assert.equal(main().state.screen, "canvas", "Start closes the task and opens one of the skill's module");
    assert.equal(main().state.goalFor, null, "toward no goal");
    assert.equal(main().state.fromCog, true, "its Back leads to the map");
    ask.doc.defaultView.close();

    // With no task begun on the map, Review opens at once.
    const plain = await drawState("cog", device);
    review(plain);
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
    review(sw);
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

    // Where the engine chooses nothing, by the board's switch: no task, and Skills says so, as for Start.
    const nothing = await drawState("cog", device);
    nothing.app.find("Main")[0].comp.setState({ cogNothing: true });
    review(nothing);
    assert.equal(nothing.app.find("Main")[0].comp.state.screen, "cog", "no task");
    assert.equal(nothing.frame.querySelector(".cm-tab[aria-selected=true]").textContent, "Skills");
    assert.equal(flat(nothing.frame.querySelector(".cm-status[role=status]")), "There is nothing more to offer for now.");
    nothing.doc.defaultView.close();
  }
});

test("the cognitive map's Portrait without the letter: five indicators and nothing under them; the days a week by the window and the minutes a day on the days practised; no change with no previous; the indicators' shapes; their failure and Try again", async () => {
  const flat = (el) => el.textContent.replace(/\s+/g, " ").trim();
  const closed = async (w) => (w.doc.defaultView.close(), new Promise((resolve) => setImmediate(resolve)));
  const NAMES = ["Skills mastered", "Right at the first try", "Needed a hint", "Practice", "Due for review"];
  const LETTER = /The tutor’s letter|Refresh|What to read|No portrait yet|something is wrong here|tell a grown-up/;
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
    assert.ok(abRows(young.frame).every((r) => r.trend === "first month" && !r.end && /^(new ability|★ the tutor’s goal)$/.test(r.tag)), "nor on an ability: no level a month ago");
    await closed(young);

    // The indicators not read: one card as large as their rows, the head, the goal and Next standing; Try again reads them again.
    const failed = await drawState("cog-portrait-error", device);
    const fq = (sel) => failed.frame.querySelector(sel);
    const fa = (sel) => [...failed.frame.querySelectorAll(sel)];
    assert.equal(fq(".cm-tab[aria-selected=true]").textContent, "Portrait");
    assert.equal(flat(fq(".cm-kpi-fail")), "No connection.Try again");
    assert.equal(fq(".cm-kpi-fail [role=alert]").textContent, "No connection.");
    assert.equal(fq(".cm-kpi-fail .cm-err").className, "cm-err", "the one look of a failure");
    assert.equal(fq(".cm-kpi-fail").parentElement.className, "cm-kpis cm-kpis-fail", "over the rows of the indicators");
    assert.deepEqual(fa(".cm-kpis-fail > .cm-kpi").map((k) => [k.getAttribute("aria-hidden"), k.textContent]), Array(5).fill(["true", ""]), "kept unseen, so that the card is as large as they are");
    assert.equal(fq(".cm-kpi-v, .cm-port .cm-sk, .cm-letter"), null);
    assert.equal(flat(fq(".cm-sum")), "23 of 63 mastered · +4 this month · 5 due for review", "the head stands");
    assert.match(flat(fq(".cm-goal")), /Strategy/, "the goal's bar stands");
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
    assert.equal(q(".cm-prof, .cm-prog"), null, "nothing of Skills or Progress");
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
    assert.deepEqual(qa(".cm-act").map(flat), ["Review 5 skills"], "the goal is set in an ability's window alone");
    assert.deepEqual(qa(".cm-book .cm-book-w").map((b) => flat(b.firstChild)), ["Figures for Fun", "Chess for the Very Young", "Mathematical Puzzles and Diversions"]);
    assert.equal(flat(q(".cm-l-foot")), "Written by AI on 1 December, from 46 tasks · may be wrong — something is wrong here");

    // A chip opens Skills, with the window of its area where the tab lists it.
    tap(() => map().p.paras[0].segs.find((g) => g.t === "If — then").pick());
    assert.equal(q(".cm-tab[aria-selected=true]").textContent, "Skills");
    assert.equal(flat(q(".cm-abpop .cm-ap-title")), "Logic and reasoning");
    tap(() => map().tabs[2].go());
    assert.equal(q(".cm-port").getAttribute("aria-busy"), "false", "the portrait is read once");
    tap(() => map().p.paras[2].segs.find((g) => g.t === "Linking words").pick());
    assert.equal(q(".cm-tab[aria-selected=true]").textContent, "Skills");
    assert.equal(q(".cm-abpop"), null, "Language and speech is no ability of the tab");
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
    assert.equal(map().p.review.go(), true, "while it writes, its action takes no tap");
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
    assert.match(flat(form()), /^Report a problem with these words Logic is going best now: .* are not forgotten\. The tutor’s words above go with the report/);
    tap(() => main.renderVals().rep.send());
    assert.ok(form(), "it waits for what is wrong");
    tap(() => main.renderVals().rep.kinds[0].pick());
    tap(() => main.renderVals().rep.send());
    assert.equal(form(), null);
    assert.equal(flat(q(".cm-l-foot")), "Written by AI on 3 December, from 48 tasks · may be wrong — thank you: the report is sent.");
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
    assert.equal(flat(lq(".cm-books-title")), "What to read");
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
    assert.equal(empty.frame.querySelectorAll("button.cm-ab").length, 3, "Open Skills: a new profile's three abilities");
  }
});

test("the portrait's letter by what its reading gives: the month's letter written on the first opening, not on Refresh; Refresh shut with why, by each cause; the AI closed with a letter and with none; a writing that fails and Try again; no portrait under 28 days or 10 tasks; no books; a child's opening writes the month's letter", async () => {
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
    assert.equal(flat(month.q(".cm-l-foot")), "Written by AI on 3 December, from 48 tasks · may be wrong — something is wrong here");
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
      assert.equal(w.frame.querySelectorAll(".cm-act").length, 1, `${name}: its action too`);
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
    assert.equal(failed.doc.defaultView.getComputedStyle(failed.q(".cm-l-fail .cm-err")).color, "rgb(201, 52, 0)");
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
    assert.match(flat(kept.q(".cm-l-foot")), /^Written by AI on 2 November, from 41 tasks · /);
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

    // A letter with no books: no What to read, the letter alone.
    const bare = await draw("cog-portrait-letter-no-books");
    assert.equal(bare.q(".cm-books"), null);
    assert.equal(bare.frame.querySelectorAll(".cm-lp").length, 3);
    await closed(bare);

    // A child's opening writes the month's letter, due, as an adult learner's does: no PIN stands before the letter.
    if (device !== "desktop") {
      const kid = await draw("later-cog");
      const main = kid.app.find("Main")[0].comp;
      kid.tap(() => main.setState({ cogLetters: true }));
      kid.tap(() => kid.comp().setState({ lt: "nov", due: true }));
      kid.tap(() => kid.map().tabs[2].go());
      kid.tap(() => kid.comp().portraitRead());
      assert.equal(main.state.menuView, "main", "no PIN is asked for");
      assert.equal(kid.comp().state.occ, "month", "the child's opening writes it");
      assert.equal(flat(kid.q(".cm-l-why")), "The tutor is writing December’s letter…");
      kid.app.settle();
      assert.equal(kid.comp().state.lt, "now", "December's letter written");
      assert.equal(flat(kid.q("#cm-letter-title")), "The tutor’s letter · December");
      await closed(kid);
    }
  }
  // No state of the letter, nor its rows, says it waits on an open question; and no state opens the letter with a PIN.
  const rows = fs.readFileSync(README, "utf8").split("\n").filter((l) => /^\| `(cog-portrait|later-cog-portrait)/.test(l));
  assert.ok(rows.length >= 15);
  assert.equal(STATES.find((s) => s.name === "later-cog-letter"), undefined);
  for (const r of rows) assert.doesNotMatch(r, /П-38/);
  assert.doesNotMatch(await readSource("CognitiveMap"), /П-38/);
});

test("a child's module task under Later: the fourth wrong answer opens the panel with the last hint and the offer to call a grown-up; with no AI for the profile no Ask, no field and no grown-up mode, and Hint opens the closed panel again on what it holds", async () => {
  const flat = (el) => el.textContent.replace(/\s+/g, " ").trim();
  for (const device of ["ipad", "phone"]) {
    const call = await drawState("later-task-call", device);
    const main = call.app.find("Main")[0].comp;
    assert.equal(main.state.chatOpen, true, "the panel opened by itself");
    const talk = flat(call.frame.querySelector('.ph-tutor [aria-label="Conversation"]'));
    assert.match(talk, /Not yet.*Hint Try two squares side by side first\. How many matches do they need\? Report a problem Call a grown-up — solve this task together\.$/);
    assert.deepEqual([main.renderVals().lineMark.length, main.renderVals().pop.on], [0, false], "no marker holds the hint");
    assert.ok(!main.renderVals().acts.some((a) => a.label === "More hint"), "the ladder's last rung");
    call.doc.defaultView.close();

    const bare = await drawState("later-task-no-ai", device);
    assert.equal(bare.frame.querySelector(".ph-ask"), null);
    bare.doc.defaultView.close();
    const hint = await drawState("later-task-no-ai-hint", device);
    const comp = hint.app.find("Main")[0].comp;
    const panel = () => hint.frame.querySelector(".ph-tutor");
    assert.equal(panel().querySelector("textarea, [aria-label='Grown-up mode'], .ph-ask"), null);
    assert.ok(!comp.renderVals().acts.some((a) => a.label === "Explain differently"), "a model's words");
    const said = comp.state.chat.length;
    comp.closeChat();
    hint.app.settle();
    comp.askHint();
    hint.app.settle();
    assert.equal(comp.state.chatOpen, true);
    assert.equal(comp.state.chat.length, said, "Hint asked for no new hint");
    comp.askHint();
    hint.app.settle();
    assert.equal(comp.state.chat.length, said + 1, "and asks for one with the panel open");
    hint.doc.defaultView.close();
  }
});

test("a child's cognitive map under Later: the same tabs and numbers; the goal seen, set and removed by a grown-up past the PIN of the profile's menu; the letter read with no PIN, as an adult learner's, and reported by a grown-up past the PIN", async () => {
  const flat = (el) => el.textContent.replace(/\s+/g, " ").trim();
  const closed = async (w) => (w.doc.defaultView.close(), new Promise((resolve) => setImmediate(resolve)));
  for (const device of ["ipad", "phone"]) {
    const owner = await drawState("cog", device);
    assert.equal(owner.frame.querySelector(".cm-goal-by, .cm-lock"), null, "an adult's own map has no lock");
    const adultRows = abRows(owner.frame);
    await closed(owner);
    const kid = await drawState("later-cog", device);
    const main = kid.app.find("Main")[0].comp;
    const map = () => kid.app.vals("CognitiveMap");
    const tap = (fn) => (fn(), kid.app.flush());
    const q = (sel) => kid.frame.querySelector(sel);
    const pin = (n = 4) => { for (const k of "1234".slice(0, n)) tap(() => main.renderVals().hs.pinKeys.find((x) => x.label === k).go()); };
    assert.equal(main.state.learner, "comet");
    assert.equal(flat(q(".cm-goal-by")), "Set by a grown-up");
    assert.deepEqual(abRows(kid.frame), adultRows, "the same words and numbers at every age");
    assert.equal(q(".cm-goal .cm-lockb").getAttribute("aria-label"), "Remove the goal, behind the PIN");

    // Remove the goal: the PIN with what it is for; past it the goal saved, and no Settings opened by it.
    tap(() => map().removeGoal());
    assert.equal(main.state.menuView, "pin");
    assert.match(flat(kid.frame), /For grown-ups Enter the PIN To remove the goal for the tutor/);
    assert.doesNotMatch(flat(kid.frame), /Few master an area in a month/, "a goal removed promises nothing");
    pin(3);
    assert.equal(map().hasGoal, true, "three digits open nothing");
    pin(1);
    kid.app.settle();
    assert.equal(map().hasGoal, false);
    assert.equal(main.state.switchOpen, false);
    assert.ok(!main.state.gOk, "the map's PIN leaves Settings behind the PIN");

    // ★ of an ability's window: the PIN, then the goal saved.
    tap(() => abRow(map(), "Space and shapes").pick());
    assert.equal(q(".cm-abpop .cm-ap-goal").getAttribute("aria-label"), "Make it the goal, behind the PIN");
    assert.doesNotMatch(flat(kid.frame), /Few master an area in a month/, "a child's own screen does not say it");
    tap(() => map().ap.goalGo());
    assert.match(flat(kid.frame), /To set the goal for the tutor Few master an area in a month\. When the month ends, the goal can be set again/);
    assert.equal(q(".cm-abpop"), null, "the window gives way to the PIN");
    pin();
    kid.app.settle();
    assert.match(flat(q(".cm-goal")), /Space and shapes 64 of 100 · until 3 January/);
    tap(() => abRow(map(), "Space and shapes").pick());
    tap(() => map().ap.goalGo());
    assert.equal(main.state.pinWhy, "goal-off", "each change asks again");
    tap(() => main.renderVals().hs.closePop());
    assert.equal(main.state.pinWhy, null);
    assert.match(flat(q(".cm-goal")), /Space and shapes/, "the PIN closed, nothing changes");

    // Portrait without the letter: the indicators as the adult's, and nothing in place of a letter.
    tap(() => map().tabs[2].go());
    kid.app.settle();
    assert.deepEqual([...kid.frame.querySelectorAll(".cm-kpi-v")].map(flat), ["23 of 63", "74%", "1 in 5 tasks", "4 days a week", "5 skills"], "the child sees the indicators");
    assert.equal(q(".cm-letter, .cm-port-empty"), null);
    // With the tutor's letter: the child reads it at once, with no PIN — the same letter, action and books as an adult learner's.
    tap(() => main.setState({ cogLetters: true }));
    assert.equal(q(".cm-port").getAttribute("aria-busy"), "false");
    assert.equal(kid.frame.querySelectorAll(".cm-kpi").length, 5);
    assert.equal(main.state.menuView, "main", "no PIN before the letter");
    assert.equal(flat(q("#cm-letter-title")), "The tutor’s letter · December");
    assert.equal(kid.frame.querySelectorAll(".cm-lp").length, 3);
    assert.equal(flat(q(".cm-books-title")), "What to read");
    assert.equal(kid.frame.querySelectorAll(".cm-book").length, 3);
    assert.deepEqual([...kid.frame.querySelectorAll(".cm-l-acts .cm-act")].map(flat), ["Review 5 skills"], "no goal from the letter");
    assert.equal(q(".cm-refresh").getAttribute("aria-disabled"), null, "Refresh is the child's too");
    assert.doesNotMatch(flat(kid.frame), /for a grown-up|Open with the PIN/);
    // A report is a grown-up's to send: the child reads to tell one, and the link, with its lock, asks for the PIN first.
    assert.equal(flat(q(".cm-l-foot")), "Written by AI on 1 December, from 46 tasks · may be wrong — if it seems wrong, tell a grown-up: something is wrong here");
    assert.ok(q(".cm-wrong .cm-lock"));
    assert.equal(q(".cm-wrong").getAttribute("aria-label"), "Something is wrong here, behind the PIN");
    const form = () => kid.frame.querySelector("[aria-label='Report a problem with these words']");
    tap(() => map().p.report());
    assert.equal(form(), null, "the PIN first");
    assert.match(flat(kid.frame), /Enter the PIN To report the tutor’s letter/);
    pin();
    assert.match(flat(form()), /^Report a problem with these words Logic is going best now: /);
    assert.equal(main.state.switchOpen, false);
    assert.ok(q(".cm-goal .cm-lockb"), "the report's PIN leaves the goal behind the PIN");
    // Sent, the line says so in place of the hint and the link; the letter stands when the tab changes and comes back.
    tap(() => main.renderVals().rep.kinds[0].pick());
    tap(() => main.renderVals().rep.send());
    assert.equal(form(), null);
    assert.equal(flat(q(".cm-l-foot")), "Written by AI on 1 December, from 46 tasks · may be wrong — thank you: the report is sent.");
    tap(() => map().tabs[0].go());
    tap(() => map().tabs[2].go());
    assert.equal(flat(q("#cm-letter-title")), "The tutor’s letter · December");
    await closed(kid);
  }
});

test("a child's cognitive map: a skill with no tasks for the profile grey by the hourglass, why in its ability's skills and in Progress's legend, given by no Next, the skills after it ready; the adult's map as before", async () => {
  const flat = (el) => el.textContent.replace(/\s+/g, " ").trim();
  const WHY = "Its tasks need the tutor, not open for this profile yet";
  const closed = async (w) => (w.doc.defaultView.close(), new Promise((resolve) => setImmediate(resolve)));
  // An ability's skills, by its window: each skill's name and state.
  const skills = (w, area) => {
    abRow(w.app.vals("CognitiveMap"), area).pick();
    w.app.flush();
    w.app.vals("CognitiveMap").ap.openSkills();
    w.app.flush();
    const out = Object.fromEntries([...w.frame.querySelectorAll(".cm-sheet .cm-skr")].map((b) => [b.querySelector(".cm-skr-n").textContent, b]));
    w.app.vals("CognitiveMap").closeSheet();
    w.app.flush();
    return out;
  };
  const st = (b) => b.querySelector(".cm-skr-st").textContent;
  for (const device of ["ipad", "phone"]) {
    const adult = await drawState("cog", device);
    const an = skills(adult, "Numbers and counting"), as = skills(adult, "Space and shapes");
    assert.equal(st(an.Rounding), "Ready to start", device);
    assert.equal(st(an["Negative numbers"]), "Locked", device);
    assert.equal(st(as["Area of a shape"]), "Ready to start", device);
    assert.ok(!flat(adult.frame).includes(WHY), `${device}: no line why on the adult's map`);
    await closed(adult);

    const kid = await drawState("later-cog", device);
    const map = () => kid.app.vals("CognitiveMap");
    const tap = (fn) => (fn(), kid.app.flush());
    const kn = skills(kid, "Numbers and counting");
    assert.equal(st(kn.Rounding), "Needs the tutor", `${device}: Rounding`);
    assert.equal(flat(kn.Rounding.querySelector(".cm-skr-w")), "Rounding" + WHY, `${device}: why under its name`);
    assert.match(kn.Rounding.querySelector(".cm-skr-sq").getAttribute("style"), /background: #E5E5EA; color: #636366; border: 1.5px solid #AEAEB2/, `${device}: grey as locked, its ring`);
    assert.equal(st(kn["Negative numbers"]), "Ready to start", `${device}: it builds on one with no tasks`);
    assert.equal(st(kn["Division with remainder"]), "In progress", `${device}: the others as they were`);
    for (const g of ["Numbers and counting", "Space and shapes"]) {
      tap(() => abRow(map(), g).pick());
      tap(() => map().ap.goalGo());
      for (const k of "1234") tap(() => kid.app.find("Main")[0].comp.renderVals().hs.pinKeys.find((x) => x.label === k).go());
      kid.app.settle();
      assert.ok(!tutorsOwn(map().queue), `${device}: Next toward ${g} gives none of their tasks`);
    }

    // Progress: its legend, the cell after Locked, why under its word; the same cell in every week, and the skill after it ready once the
    // rest of what it builds on is mastered.
    tap(() => map().tabs[1].go());
    kid.app.settle();
    tap(() => map().toggleLegend());
    assert.deepEqual(map().legend.map((l) => l.w), ["Mastered", "Time to review", "In progress", "Ready to start", "Locked", "Needs the tutor"]);
    assert.ok([...kid.frame.querySelectorAll(".cm-legend .cm-leg-row")].map(flat).includes("Needs the tutor" + WHY), `${device}: the legend's row`);
    tap(() => map().closePop());
    const at = (n) => map().h.rows.find((r) => r.name === "Numbers and counting").cells.find((c) => c.n === n);
    for (const w of ["12", "1"]) {
      tap(() => map().h.onWeek({ target: { value: w } }));
      assert.equal(at("Rounding").bd, "1.5px solid #AEAEB2", `${device}: week ${w}`);
    }
    assert.equal(at("Negative numbers").w, "Locked", `${device}: week 1, Subtraction not mastered yet`);
    tap(() => map().h.onWeek({ target: { value: "12" } }));
    assert.equal(at("Negative numbers").w, "Ready to start", `${device}: week 12`);
    await closed(kid);
  }

  // A child's map from the states of its own.
  const legend = await drawState("later-cog-no-tasks", "ipad");
  assert.ok(flat(legend.frame.querySelector(".cm-legend")).includes("Needs the tutor" + WHY));
  await closed(legend);
  const sheet = await drawState("later-cog-no-tasks-skill", "phone");
  assert.ok(flat(sheet.frame.querySelector(".cm-sheet")).includes("Rounding" + WHY));
  await closed(sheet);

  // The words are the skill map's of Main.dc.html.
  assert.ok((await readSource("Main")).includes("why: '" + WHY + "'"), "the skill map's words");
});

// Whether a list of skills holds one whose tasks the tutor alone reads.
const tutorsOwn = (queue) => queue.some((q) => ["Rounding", "Area of a shape"].includes(q.n));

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
    const narrow = await drawState("cog-ability", "desktop");
    assert.equal(narrow.app.find("CognitiveMap")[0].comp.props.device, "phone");
    assert.equal(narrow.frame.querySelector(".cm").className, "cm cm-phone cm-win", "the phone's layout, its sizes on the line");
    assert.deepEqual(sizeOf(root(narrow)), ["100%", "100%"]);
    assert.ok(narrow.frame.querySelector(".cm-phone .cm-abpop[role=dialog]"), "an ability's window a sheet");
    assert.equal(heard.size, 1, "the board listens to the window's width");
    globalThis.innerWidth = 600;
    for (const fn of heard) fn();
    narrow.app.flush();
    assert.equal(narrow.frame.querySelector(".cm").className, "cm cm-pad cm-win");
    assert.ok(narrow.frame.querySelector(".cm-pad .cm-abpop[role=dialog]"), "a pop-over over the rows, still open");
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
    for (const sel of [".cm-tabs", ".cm-next", ".cm-q", ".cm-goal", ".cm-prof"]) assert.equal(map.querySelector(sel), null, `no ${sel}`);
    assert.match(flat(map.querySelector(".cm-prog-empty")), /^No subjects yet The map gathers the skills of every subject this profile learns.* Open Subjects$/);
    [...map.querySelectorAll("button")].find((b) => b.textContent === "Open Subjects").dispatchEvent(new none.doc.defaultView.MouseEvent("click", { bubbles: true }));
    none.app.flush();
    assert.equal(none.app.find("Main")[0].comp.state.screen, "subjects", "Open Subjects leads to Subjects");
    await closed(none);
  }
  for (const device of ["ipad", "phone", "desktop"]) {
    const unsolved = await drawState("cog-unsolved", device);
    const map = unsolved.frame.querySelector(".cm");
    assert.match(flat(map.querySelector(".cm-sum")), /^0 abilities across 1 module · 0 tasks · 0 of [1-9]\d* skills mastered$/);
    assert.equal(map.querySelector(".cm-prof"), null, "no table with no row under its heads");
    assert.equal(map.querySelectorAll(".cm-tab").length, 3, "the tabs stand");
    assert.ok(map.querySelector(".cm-goal"), "and the goal's bar");
    assert.equal(flat(map.querySelector(".cm-prog-empty")), "No tasks solved in these subjects yet Each skill’s level appears here after its first tasks. Go to tasks");
    unsolved.app.vals("CognitiveMap").tabs[1].go();
    unsolved.app.flush();
    assert.match(flat(map.querySelector(".cm-sum")), /^0 of \d+ mastered$/, "Progress counts no skill mastered either");
    unsolved.app.vals("CognitiveMap").tabs[0].go();
    unsolved.app.flush();
    [...map.querySelectorAll("button")].find((b) => b.textContent === "Go to tasks").dispatchEvent(new unsolved.doc.defaultView.MouseEvent("click", { bubbles: true }));
    unsolved.app.flush();
    assert.equal(unsolved.app.find("Main")[0].comp.state.screen, "home", "Go to tasks leads to Home");
    await closed(unsolved);
  }
  const sheet = await drawState("cog-skills", "ipad");
  sheet.app.find("Main")[0].comp.setState({ cogNone: true });
  sheet.app.flush();
  sheet.app.flush();
  assert.equal(sheet.frame.querySelector(".cm-sheet"), null, "no sheet of skills over a map with no subject");
  assert.equal(sheet.app.find("CognitiveMap")[0].comp.state.sheet, null);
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

// A selector's specificity, ids, classes and attributes and pseudo-classes, types, as one number to compare; :not() counts its argument.
function specificity(sel) {
  let a = 0, b = 0, c = 0;
  const x = sel.replace(/:not\(([^)]*)\)/g, (m, inner) => { const [ia, ib, ic] = specificity(inner); a += ia; b += ib; c += ic; return " "; });
  a += (x.match(/#[\w-]+/g) || []).length;
  b += (x.match(/\.[\w-]+|\[[^\]]*\]|:(?!:)[\w-]+/g) || []).length;
  c += (x.replace(/\[[^\]]*\]/g, " ").match(/(^|[\s>+~])[a-z][\w-]*/gi) || []).length;
  return [a, b, c];
}

test("the cognitive map on a computer's window: each line meets, on every element it reaches, the size the iPad gives it at 1194 and the phone at 390, a more particular rule's too", async () => {
  const rules = helmetRules(await readSource("CognitiveMap"));
  const at = (v, w) => {
    const m = /^clamp\((-?[\d.]+)px, calc\((-?[\d.]+)px \+ (-?[\d.]+) \* \(100vw - 390px\)\), (-?[\d.]+)px\)$/.exec(v);
    return m ? Math.min(+m[4], Math.max(+m[1], +m[2] + +m[3] * (w - 390))) : null;
  };
  const px = (v) => (v === "0" ? 0 : /^-?\d*\.?\d+px$/.test(v ?? "") ? parseFloat(v) : null);
  const byOne = rules.flatMap((r, order) => r.sel.split(",").map((one) => ({ sel: one.trim(), decls: r.decls, order })));
  const wins = byOne.filter((r) => r.sel.startsWith(".cm.cm-win "));
  const others = byOne.filter((r) => !r.sel.startsWith(".cm.cm-win ") && !r.sel.includes("::"));
  const cmp = (p, q) => p.spec[0] - q.spec[0] || p.spec[1] - q.spec[1] || p.spec[2] - q.spec[2] || p.order - q.order;
  const BOXED = /^(padding|margin|row-gap|column-gap|border-)/;
  let checked = 0;
  const wrong = new Set();
  for (const name of ["cog", "cog-loading", "cog-ability", "cog-filter", "cog-skills", "cog-legend", "cog-next", "cog-goal-none", "cog-progress", "cog-portrait-letter"]) {
    for (const [device, width] of [["ipad", 1194], ["phone", 390]]) {
      const w = await drawState(name, device);
      const els = [...w.frame.querySelectorAll(".cm *")];
      for (const el of els) {
        const mine = (list) => list.filter((r) => { try { return el.matches(r.sel.startsWith(".cm.cm-win ") ? r.sel.slice(".cm.cm-win ".length) : r.sel); } catch { return false; } })
          .map((r) => ({ ...r, spec: specificity(r.sel) })).sort(cmp);
        const lines = mine(wins);
        if (!lines.length) continue;
        const all = mine([...wins, ...others]), own = mine(others);
        const value = (list, k) => { let v; for (const r of list) for (const [key, val] of r.decls) if (key === k) v = val; else if (k === "border-width" && key === "border") v = val.split(/\s+/)[0]; return v; };
        for (const k of new Set(lines.flatMap((r) => r.decls.map(([key]) => key)))) {
          const line = at(value(all, k) ?? "", width);
          if (line === null || el.style.getPropertyValue(k)) continue;
          const base = value(own, k), want = px(base ?? (BOXED.test(k) ? "0" : undefined));
          if (!(want !== null && Math.abs(want - line) < 0.01)) wrong.add(`${name} on the ${device}: ${k} of .${[...el.classList].join(".")} is ${line} on a computer, ${base} here`);
          checked++;
        }
      }
      w.doc.defaultView.close();
    }
  }
  assert.deepEqual([...wrong], [], "each line meets the iPad and the phone");
  assert.ok(checked > 500, `the lines checked: ${checked}`);
});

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
    ["?screen=app-launch", /no ipad for app-launch: it is drawn on app-ipad, app-phone/],
    ["?screen=home-help&device=app-ipad", /no app-ipad for home-help: it is drawn on ipad, phone/],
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


// The mockup draws the icons of its modules and its course from a copy of the format's closed list of
// icons: each glyph and each icon colour it copies is the one format/icons.yaml gives.
test("the icons the mockup draws are those of format/icons.yaml", () => {
  const source = fs.readFileSync(path.join(ROOT, "draft", "mockup", "Main.dc.html"), "utf8");
  const icons = YAML.parse(fs.readFileSync(path.join(ROOT, "format", "icons.yaml"), "utf8"));
  const constant = (name) => {
    const found = source.match(new RegExp(`^const ${name} = (\\{[\\s\\S]*?\\n?\\});$`, "m"));
    assert.ok(found, `Main.dc.html has no const ${name}`);
    return Function(`"use strict"; return (${found[1]});`)();
  };
  const glyphs = constant("GLYPHS"), colours = constant("COLOURS");
  assert.ok(Object.keys(glyphs).length > 0 && Object.keys(colours).length > 0);
  for (const [code, [stroke, fill]] of Object.entries(glyphs)) assert.deepEqual({ stroke, fill }, { stroke: icons.glyphs[code]?.stroke, fill: icons.glyphs[code]?.fill }, code);
  for (const [code, [from, to, ink]] of Object.entries(colours)) assert.deepEqual({ from, to, ink }, icons.colours[code], code);
});

// A changed text asked anew: no answer chosen beforehand, the yes and the no of one look, and the export beside an adult's; a parent's no
// pauses the profile, a teen's is their withdrawal, asked once more; what is new names the works kept on the server.
test("a renewed consent chooses nothing beforehand, and a no pauses the profile", async () => {
  const close = async (d) => (d.defaultView.close(), await new Promise((resolve) => setImmediate(resolve)));
  for (const state of ["renew-terms", "renew-child", "renew-teen"]) {
    const at = await drawState(state, "phone"), rn = at.app.vals("Main").rn, radios = [...at.doc.querySelectorAll('[role="radio"]')];
    assert.deepEqual(radios.map((r) => r.getAttribute("aria-checked")), ["false", "false"], state + ": none chosen");
    assert.equal(radios[0].getAttribute("style"), radios[1].getAttribute("style"), state + ": the two answers look alike");
    assert.equal(rn.goOff, true, state);
    assert.equal(at.doc.body.textContent.includes("Export first"), state !== "renew-teen", state + ": the export is an adult's");
    assert.ok(at.doc.querySelector(".ph-rnbox p").textContent.startsWith("Works kept on our server."), state + ": the works are named first");
    assert.match(rn.lede, /keeping (your )?works need/, state + ": and above");
    await close(at.doc);
  }
  const ask = await drawState("renew-child", "ipad"), c = ask.app.find("Main")[0].comp, v = () => ask.app.vals("Main");
  v().rn.answers[1].pick();
  v().rn.go();
  ask.app.settle();
  assert.ok(c.state.kids.find((k) => k.id === "comet").off, "a no pauses the profile");
  assert.deepEqual([c.state.rn.kid, c.state.rn.pick], ["juniper", null], "the next child is asked, nothing chosen");
  await close(ask.doc);

  const home = await drawState("renew-less-home", "phone"), row = home.doc.querySelector(".nt-paper").textContent;
  assert.ok(!row.includes("Open camera") && row.includes("Ask a grown-up"));
  await close(home.doc);
  const teen = await drawState("renew-teen-home", "phone"), own = teen.doc.querySelector(".nt-paper").textContent;
  assert.ok(own.includes("Read and answer") && !own.includes("grown-up"), "a teen who decides asks nobody");
  teen.app.vals("Main").hs.askGrown();
  assert.equal(teen.app.find("Main")[0].comp.state.rn.kind, "teen");
  await close(teen.doc);
  const no = await drawState("renew-teen-no", "phone"), kids = no.app.find("Main")[0].comp.state;
  assert.equal(kids.stDel.kind, "withdraw", "a teen's no is asked once more");
  assert.ok(kids.kids.some((k) => k.name === "Pebble"), "and nothing is deleted before");
  await close(no.doc);
});

// A report of a task: from the flag of a task of a module alone, an adult's to send. A task its module stopped: no verdict and nothing to
// ask, the way on alone, on the sheet, opened again and in a lesson.
const flatText = (e) => e.textContent.replace(/\s+/g, " ").trim();
const shut = async (d) => (d.defaultView.close(), await new Promise((resolve) => setImmediate(resolve)));

test("the flag of a task: on a module's task alone, the form with its five kinds, sent once, then the thanks", async () => {
  for (const [state, on] of [["module-task", true], ["board", false], ["solve", false], ["pick", false]]) {
    const d = await drawState(state, "phone");
    assert.equal(d.frame.querySelectorAll('[aria-label="Report this task"]').length, on ? 1 : 0, state);
    await shut(d.doc);
  }
  const { app, doc, frame } = await drawState("module-task-report-task", "ipad");
  const v = () => app.vals("Main");
  assert.equal(frame.querySelectorAll('[role="radio"]').length, 5);
  assert.ok(!flatText(frame.querySelector(".ph-report")).includes("The tutor’s words"), "no quote of the tutor");
  v().rep.send();
  app.flush();
  assert.match(flatText(frame.querySelector(".ph-report [role=alert]")), /Choose what is wrong/, "a kind first");
  v().rep.kinds[0].pick();
  v().rep.send();
  app.flush();
  assert.ok(v().openingShow && !v().openingCard, "a cover at once, the window later");
  app.settle();
  assert.ok(!frame.querySelector('[role="radio"]') && /Thank you: the report is sent/.test(flatText(frame.querySelector(".ph-report"))), "the thanks in the form's place");
  v().rep.cancel();
  app.flush();
  assert.ok(!frame.querySelector(".ph-report"), "Done shuts it");
  v().flag.go();
  app.flush();
  assert.ok(v().rep.sent, "the flag pressed again says it is sent");
  app.find("Main")[0].comp.openModule();
  v().flag.go();
  app.flush();
  assert.ok(!v().rep.sent, "the tasks begun anew are reported anew");
  await shut(doc);
});

test("a child's flag bears a lock: the words to call a grown-up, the PIN each time, and a wrong one opens nothing", async () => {
  const { app, doc, frame } = await drawState("module-task-report-task-pin", "ipad");
  const v = () => app.vals("Main"), type = (d) => { for (const k of d) { v().grown.keys.find((x) => x.label === k).go(); app.flush(); } };
  assert.ok(v().flag.lock && frame.querySelector('[aria-label="Report this task, behind the PIN"]'), "the lock and its name");
  assert.ok(frame.querySelector('[role=dialog] [aria-label="Read aloud"]'), "the words to the child are read aloud");
  const said = [];
  app.find("Main")[0].comp.speak = (m) => said.push(m.text);
  v().grown.speak();
  assert.deepEqual(said, ["Only a grown-up can report a task. Call yours over."]);
  type("1234");
  assert.ok(!v().rep.open && /Wrong PIN/.test(v().grown.line), "a wrong PIN");
  type("5555");
  assert.ok(v().rep.open && !v().grown.pad, "the form past the PIN");
  v().rep.cancel();
  app.flush();
  v().flag.go();
  app.flush();
  assert.ok(v().grown.pad && !v().rep.open, "asked again");
  await shut(doc);
});

test("a task stopped while it was open: no verdict, no Hint, no Ask, the options and Check taking nothing, the next one alone", async () => {
  const { app, doc, frame } = await drawState("module-task-stopped", "ipad");
  const v = () => app.vals("Main"), comp = app.find("Main")[0].comp, buttons = () => [...frame.querySelectorAll("button")].map(flatText);
  assert.ok(!buttons().some((b) => /^(Hint|Ask|Try again)$/.test(b)), "no Hint, no Ask, no Try again");
  assert.equal(buttons().filter((b) => b === "Next task").length, 1, "one way on");
  assert.ok(!/Not yet|Correct|No tries left/.test(flatText(frame)), "nothing judged");
  assert.equal(v().pchk.off, "true");
  assert.ok(v().tr.opts.every((o) => o.shut === "true"));
  v().check();
  v().tr.opts[1].pick();
  app.settle();
  assert.ok(v().vStop, "neither changes it");
  assert.ok(comp.state.strokes[comp.inkKey()].length > 0, "the work stays");
  v().openChat();
  app.flush();
  assert.ok(/This task is closed/.test(flatText(frame.querySelector(".ph-tutor"))) && !v().chatInput && !v().grown.show, "the panel says so, with no field and no grown-up mode");
  const was = comp.state.current;
  v().next();
  app.flush();
  assert.ok(comp.state.current !== was && !v().vStop, "Next task goes on");
  await shut(doc);
});

test("a Check finds the task stopped too, and the list of tasks counts it as over", async () => {
  const { app, doc } = await drawState("board", "ipad");
  const v = () => app.vals("Main"), comp = app.find("Main")[0].comp, k = comp.inkKey();
  comp.setState({ stopTask: true, strokes: { [k]: [{ d: "M300 420 L390 420", tool: "pen", ts: 0, bb: [300, 400, 390, 440], closed: false }] } });
  app.flush();
  v().check();
  app.settle();
  assert.equal(comp.state.status[k], "stopped");
  assert.ok(v().taskRows[0].over && !v().taskRows[0].wrong && !v().taskRows[0].todo);
  assert.equal(comp.state.dbgBusy, false, "no model reads any more");
  v().next();
  app.flush();
  assert.ok(!v().vStop);
  v().prevTask();
  app.flush();
  assert.ok(v().vStop && v().vShow, "back at it, the same words");
  await shut(doc);
});

test("a stopped task opened again: its words, Next task and Back to Home, and no way to try it again", async () => {
  for (const [state, words] of [["task-over-stopped", ["Next task", "Back to Home"]], ["task-over-stopped-ru", ["Следующая задача", "На главную"]]]) {
    const { app, doc, frame } = await drawState(state, "phone");
    const v = () => app.vals("Main");
    assert.deepEqual([...frame.querySelectorAll("main button")].map(flatText).slice(1), words);
    v().overNext();
    app.flush();
    assert.ok(!v().isOver && !v().vStop && v().isSolve, "the next task on the sheet");
    v().overHome();
    app.flush();
    assert.ok(v().isHome);
    await shut(doc);
  }
});

test("a lesson's task stopped: the lesson goes on, its dot grey, not green, and its flag opens the same form", async () => {
  const { app, doc, frame } = await drawState("signs-solo-stopped", "phone");
  const v = () => app.vals("Lesson").v, m = () => app.vals("Main");
  assert.ok(v().over.gone && !v().over.back && !v().showHint && !v().verdict.show && !v().band.head, "the calm card alone");
  assert.ok(v().opts.every((o) => o.off === "true"));
  v().opts[3].pick();
  app.flush();
  assert.ok(v().over.gone, "an option takes no tap");
  assert.equal(v().primaryOff, "false");
  v().flag.go();
  app.flush();
  assert.ok(m().rep.open && !m().rep.sent && frame.querySelector(".ph-report.ph-over"), "the form over the lesson");
  m().rep.cancel();
  v().primary();
  app.flush();
  assert.deepEqual(v().ladder.map((d) => d.bg), ["#34C759", "#34C759", "#8E8E93", "#0071E3"]);
  assert.ok(!v().over.show && v().showHint, "task 4 is a task as any");
  app.find("Lesson")[0].comp.go("solo");
  app.flush();
  assert.equal(v().ladder[2].bg, "#0071E3", "opened again, it is a task to solve");
  await shut(doc);
  const first = await drawState("signs-riddle", "phone");
  assert.equal(first.app.vals("Lesson").v.flag.on, false, "no flag on a step with no task");
  await shut(first.doc);
});

test("a stopped task in a child's Tasks and mistakes: it does not count, and names no number of mistakes", async () => {
  for (const [state, words, wrong] of [["settings-work-stopped", "the task was stopped: it doesn’t count", /mistake/], ["settings-work-stopped-ru", "задачу убрали: она не считается", /ошибк/]]) {
    const { doc } = await drawState(state, "phone");
    const rows = [...doc.querySelectorAll(".st-kid .st-row")].map(flatText).filter((r) => r.includes(words));
    assert.equal(rows.length, 2, state);
    // Why a task was given may name a mistake of another; how this one ended does not.
    assert.ok(rows.every((r) => !wrong.test(r.slice(0, r.indexOf(words) + words.length))), state);
    await shut(doc);
  }
});

test("Help says where to turn with a wrong task: a child to their grown-up, an adult to its flag", async () => {
  for (const [state, words] of [["later-help", "Show it to your grown-up"], ["later-help-ru", "Покажи её взрослому"], ["home-help", "Report this task"]]) {
    const { doc } = await drawState(state, "phone");
    assert.ok(flatText(doc.querySelector(".nt-menu-help")).includes(words), state);
    await shut(doc);
  }
});
