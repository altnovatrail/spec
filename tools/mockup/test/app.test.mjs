// The boards of the app for iOS, App.dc.html: the window it fills, the keyboard a field raises, the launch screen.

import { test } from "node:test";
import assert from "node:assert/strict";
import { STATES } from "../states.mjs";
import { devicesOf } from "../page.mjs";
import { drawState, inWindow } from "./draw.mjs";

const states = (name) => devicesOf(STATES.find((s) => s.name === name));

test("a state of the app alone is drawn on its two boards, and one the app does not have on none of them", () => {
  assert.deepEqual(states("app-launch"), ["app-ipad", "app-phone"]);
  assert.deepEqual(states("home"), ["ipad", "phone", "app-ipad", "app-phone"]);
  assert.deepEqual(states("home-help"), ["ipad", "phone"]);
});

// A state in a window of the size given, closed once read.
const sized = (w, h, name, device, check) => inWindow([w, h], async (resize) => {
  const drawn = await drawState(name, device);
  try {
    await check({ ...drawn, resize: (...size) => (resize(...size), drawn.app.settle()), root: drawn.frame.querySelector(".nt-app") });
  } finally {
    drawn.doc.defaultView.close();
    await new Promise((resolve) => setImmediate(resolve));
  }
});
const insets = (root) => ["--sat", "--sar", "--sab", "--sal", "--kb"].map((v) => root.style.getPropertyValue(v).trim());

test("the insets are the window's: an iPad, an iPhone in both orientations, the smallest with none", async () => {
  await sized(1194, 834, "home", "app-ipad", ({ root }) => assert.deepEqual(insets(root), ["32px", "0px", "20px", "0px", "0px"]));
  await sized(390, 844, "home", "app-phone", ({ root }) => assert.deepEqual(insets(root), ["47px", "0px", "34px", "0px", "0px"]));
  await sized(844, 390, "home", "app-phone", ({ root }) => assert.deepEqual(insets(root), ["0px", "47px", "21px", "47px", "0px"]));
  await sized(375, 667, "home", "app-phone", ({ root }) => {
    assert.deepEqual(insets(root), ["20px", "0px", "0px", "0px", "0px"]);
    assert.equal(root.querySelector(".ap-notch"), null);
  });
});

test("the layout changes at 600, and the tutor goes from beside the task to a sheet at 962", async () => {
  for (const [w, narrow, low] of [[599, true, true], [600, false, true], [961, false, true], [962, false, false]]) {
    await sized(w, 834, "module-task-hint", "app-ipad", ({ root }) => {
      assert.equal(root.classList.contains("ap-narrow"), narrow, `${w}: the phone's layout`);
      assert.equal(!!root.querySelector(".nt-phone"), narrow, `${w}: Main.dc.html's too`);
      assert.equal(root.classList.contains("nt-low"), low, `${w}: the tutor a sheet`);
      assert.ok(root.querySelector(".ph-tutor.ph-open"), `${w}: the tutor open`);
      // The row, Hint and Check, hides under the sheet alone, and then Hint stands in the sheet.
      assert.equal(root.querySelector(".ph-row").classList.contains("nt-hide"), low, `${w}: the row`);
      assert.equal([...root.querySelectorAll(".ph-tutor button")].some((b) => /^(Hint)+$/.test(b.textContent.replace(/\s+/g, ""))), low, `${w}: Hint in the panel`);
    });
  }
});

test("the window turned with the tutor open: the panel goes from beside the task to a sheet and back, still open", async () => {
  await sized(1194, 834, "module-task-hint", "app-ipad", ({ app, root, resize }) => {
    for (const [w, h, low] of [[834, 1194, true], [592, 834, true], [1194, 834, false]]) {
      resize(w, h);
      assert.equal(root.classList.contains("nt-low"), low, `${w}`);
      assert.equal(app.find("Main")[0].comp.state.chatOpen, true, `${w}: still open`);
      assert.match(root.querySelector(".ph-tutor").textContent, /Count the matches of the first square/, `${w}: its words kept`);
    }
  });
});

test("the card stands clear of the panel beside it, and a turn keeps the view on the sheet", async () => {
  await sized(962, 834, "module-task-hint", "app-ipad", ({ app }) => {
    const { comp } = app.find("Main")[0], t = comp.task();
    assert.ok(comp.clipXY().x >= 84 && comp.clipXY().x + t.w * comp.cf() <= 962 - 16 - 400, "between the tool bar and the panel");
  });
  await sized(1194, 834, "module-task", "app-ipad", ({ app, resize }) => {
    const { comp } = app.find("Main")[0];
    comp.setView(1, 1e5, 1e5);
    app.settle();
    resize(834, 1194);
    const { view } = comp.state, { SW, H } = comp.dims();
    assert.deepEqual([view.x + 834 <= SW, view.y + 1194 <= H], [true, true]);
  });
});

test("a field raises the keyboard, which covers the foot, and leaves with it; a button raises none", async () => {
  await sized(834, 1194, "module-task-hint", "app-ipad", ({ app, root, doc }) => {
    const fire = (el, type) => (el.dispatchEvent(new doc.defaultView.FocusEvent(type, { bubbles: true })), app.settle());
    fire(root.querySelector(".ph-tutor button"), "focusin");
    assert.equal(root.querySelector(".ap-keys"), null);
    const field = root.querySelector(".ph-tutor input, .ph-tutor textarea");
    fire(field, "focusin");
    assert.ok(root.querySelector(".ap-keys"));
    assert.equal(insets(root)[4], "330px");
    fire(field, "focusout");
    assert.equal(root.querySelector(".ap-keys"), null);
    assert.equal(insets(root)[4], "0px");
  });
});

test("the launch screen has no word, light or dark, and the tab bar on the phone's layout alone", async () => {
  for (const [name, cls] of [["app-launch", "ap-light"], ["app-launch-dark", "ap-dark"]]) {
    await sized(1194, 834, name, "app-ipad", ({ root }) => {
      assert.ok(root.classList.contains(cls));
      assert.equal(root.querySelector(".ap-launch").textContent.trim(), "");
      assert.equal(root.querySelector(".ap-l5"), null);
    });
    await sized(390, 844, name, "app-phone", ({ root }) => assert.ok(root.querySelector(".ap-l5")));
  }
});
