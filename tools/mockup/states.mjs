// mockup: the named states of the interface mockup, which the page opens by its address —
// ?screen=<name>&device=ipad|phone|desktop — and the test draws, each on its devices: the iPad and the phone, and a computer
// where desktop says so — the sign-in's steps and the cognitive map.
//
// A state is reached the way the learner or the adult reaches it in Play: from the state named by
// from, by the steps of run, which call the handlers that renderVals of Main.dc.html gives its
// buttons — what a tap on the button does. A step that must not wait for a timer of the mockup sets
// the state itself. shows is a text the drawn state holds, so a state that no longer reaches its
// screen fails the test. The table "Screens and states" of draft/mockup/README.md lists the same
// names, and the test holds the two to each other.

export const OLYMPIAD = "Olympiad maths 1–6";

// What a step gets: the component of Main.dc.html, its values now and those of a component it imports, synthetic work on
// the sheet, and the app's clock for a step that must let a timer end — a Check — before the next one.
export function helpers(c, app) {
  const v = () => c.renderVals();
  return {
    c,
    v,
    settle: () => app && app.settle(),
    // The timer due first, alone: a wait of the mockup a step at a time, as a state that does not settle shows it.
    tick: () => app && (app.clock.next(), app.flush()),
    // The values of a component drawn inside an import, as v() gives Main.dc.html's.
    vals: (name) => app.vals(name),
    // The component itself, for a state that no tap of the mockup makes: a profile's data as api would give them.
    comp: (name) => app.find(name)[0].comp,
    les: () => v().les,
    // A stroke of the pen on the sheet or page open now: synthetic, no learner's work.
    ink: (d = "M300 420 C330 400 360 440 390 420") => {
      const key = c.inkKey();
      const list = c.state.strokes[key] || [];
      c.setState({ strokes: { ...c.state.strokes, [key]: list.concat([{ d, tool: "pen", x: 300, y: 420, ts: 0, bb: [300, 400, 390, 440], closed: false }]) } });
    },
  };
}

// Lines of a solution on the sheet, one under another, written by the demo's hand: synthetic, no learner's work.
function lines(t, rows, below) {
  const ph = t.c.phone(), x = ph ? 96 : 370, y = (ph ? 230 : 250) + (below || 0), H = ph ? 30 : 44;
  const out = rows.flatMap((r, i) => t.c.hand(r, x, y + i * H * 1.6, H));
  t.c.setState({ strokes: { ...t.c.state.strokes, [t.c.inkKey()]: out } });
}
const PAPER_WORK = ["3x = 20 − 5", "3x = 12", "x = 4"];
const MODULE_WORK = ["4 + 4 + 4 = 12", "12"];
// A module's task card is taller than a crop of the page: its work starts under the card.
const MODULE_BELOW = 100;
const pop = (t) => t.v().pop;
// An option of a module's task by its words: on the last answer the band has them in a new order.
const opt = (t, s) => t.v().tr.opts.find((o) => o.s === s);
// The timers of a Check one at a time, until the verdict has come and the marker not yet.
function untilFinding(t) {
  for (let i = 0; i < 6 && !t.c.state.pfind; i++) t.tick();
}

// Two lines of a solution on the sheet, written by the demo's hand: synthetic, no learner's work.
function written(t) {
  const ph = t.c.phone(), x = ph ? 96 : 370, y = ph ? 230 : 250, H = ph ? 30 : 44;
  const lines = t.c.hand("2x + 5 = 20", x, y, H).concat(t.c.hand("2x = 15", x, y + H * 1.6, H));
  t.c.setState({ strokes: { ...t.c.state.strokes, [t.c.inkKey()]: lines } });
}
function boxOf(list) {
  const bs = list.map((st) => st.bb);
  return [Math.min(...bs.map((b) => b[0])), Math.min(...bs.map((b) => b[1])), Math.max(...bs.map((b) => b[2])), Math.max(...bs.map((b) => b[3]))];
}
// A lasso round the second line, a little uneven, as a hand draws it.
function ring(t) {
  const ph = t.c.phone(), H = ph ? 30 : 44, list = t.c.state.strokes[t.c.inkKey()] || [];
  const b = boxOf(list.filter((st) => st.bb[1] > (ph ? 230 : 250) + H * 1.3));
  const cx = (b[0] + b[2]) / 2, cy = (b[1] + b[3]) / 2, rx = (b[2] - b[0]) / 2 + 26, ry = (b[3] - b[1]) / 2 + 22;
  return Array.from({ length: 32 }, (_, i) => {
    const a = (i / 32) * 2 * Math.PI, w = 1 + 0.05 * Math.sin(3 * i);
    return [cx + rx * w * Math.cos(a), cy + ry * w * Math.sin(a)];
  });
}

// An ability's row on the cognitive map's tab Skills, by its name.
const abRow = (t, name) => t.vals("CognitiveMap").rows.find((r) => r.name === name);
// Four digits on the keypad of the PIN in the profile's menu.
const pinIn = (t) => { for (const k of "1234") t.v().hs.pinKeys.find((x) => x.label === k).go(); };
// Four digits on the keypad of a step of Add a learner, and on that of the PIN on "Who's learning?".
const addPin = (t) => { for (const k of "1234") t.v().ad.keys.find((x) => x.label === k).go(); };
const whoPin = (t) => { for (const k of "1234") t.v().pinKeys.find((x) => x.label === k).go(); };
// Four digits on the keypad of the account's questions.
const aqPin = (t) => { for (const k of "1234") t.v().aq.keys.find((x) => x.label === k).go(); };
// A row of the group Learning on a child's page in Settings, by its words, and the ends of two children's goals: synthetic.
const kidRow = (t, label) => t.v().st.page.groups.find((g) => g.head === "Learning").rows.find((r) => r.label === label).go();
const KID_ENDS = [{ key: "kid-comet", who: "Comet", area: "Numbers and counting", how: "reached", day: "30 November" }, { key: "kid-juniper", who: "Juniper", area: "Space and shapes", how: "month", day: "24 November" }];
// The export's window at a step of its own — how far the works are copied, or what stopped it —, its timer stopped there.
const exp = (t, step, done) => {
  t.c.exRun += 1;
  t.c.setState({ exp: { ...t.c.state.exp, step, done } });
};
// Pebble's own consent given, as api gives the profile once Pebble agrees in it — the step of teen-consent —, for a state whose
// way does not pass that step; with off Pebble's profile deactivated as Comet's was.
function ownConsent(t, off) {
  const comet = t.c.state.kids.find((k) => k.name === "Comet");
  t.c.setState({ kids: t.c.state.kids.map((k) => (k.name === "Pebble" ? { ...k, own: false, self: true, ...(off ? { off: comet.off } : {}) } : k)) });
}
// What api gives of the children once a year has passed or their country raised its age of digital consent: Comet's profile shut
// till the age is given again, CONSENT_NEED_AGE, and Juniper's open, age_check_due; with teen Pebble whose parent consented and who
// now decides, CONSENT_GIVER_PARENT with CONSENT_NEED_OWN.
function ageDue(t) {
  t.c.setState({ kids: t.c.state.kids.map((k) => (k.name === "Comet" ? { ...k, need: "age" } : k.name === "Juniper" ? { ...k, due: true } : k)) });
}
// The first time a profile opens on this device: the learner's own text not shown yet; more is what api gives of the profile.
function firstOpen(t, name, more) {
  t.c.setState({ kids: t.c.state.kids.map((k) => (k.name === name ? { ...k, tell: true, ...more } : k)) });
  t.v().profiles.find((p) => p.name === name).pick();
}
// Keeping Pebble's works switched on by an adult before Pebble decides: work_storage of the profile.
function kept(t) {
  t.c.setState({ kids: t.c.state.kids.map((k) => (k.name === "Pebble" ? { ...k, keep: true } : k)) });
}
// A text changed: the owner has new terms to accept, and each child's parent-consent collects more than was agreed to; more is what
// the profiles do meanwhile, by the variant — stop, they wait; less, they learn on without the new things.
function renewed(t, more) {
  t.c.setState({ newTerms: true, kids: t.c.state.kids.map((k) => (k.own ? k : { ...k, ...more })) });
}
const rn = (t, o) => t.c.setState({ rn: { ...t.c.state.rn, ...o } });
const wk = (t, o) => t.c.setState({ wk: { ...t.c.state.wk, ...o } });
const ru = (t) => t.c.setState({ helpLang: "ru" });
function fromParent(t) {
  t.c.setState({ kids: t.c.state.kids.map((k) => (k.name === "Pebble" ? { ...k, own: true, fromParent: true } : k)) });
}
// A child's made-up name, avatar, age and country, the steps of Add a learner up to the owner's mark: synthetic, no learner is real.
function addKid(t, name, avatar, age) {
  t.v().ad.onName({ target: { value: name } });
  t.v().ad.toggleAv();
  t.v().ad.avatars.find((a) => a.id === avatar).choose();
  t.v().ad.nameNext();
  t.v().ad.toggleAge();
  t.v().ad.ages.find((g) => g.n === String(age)).choose();
  t.v().ad.ageNext();
}
// Another child from "Who's learning?", past the PIN, up to Create the profile with the owner's mark.
function addAnother(t, name, avatar, age) {
  t.v().openAdd();
  whoPin(t);
  t.settle();
  addKid(t, name, avatar, age);
  t.v().ad.toggleMark();
  t.v().ad.create();
}
// Settings from "Who's learning?": the owner's profile past the PIN, then Settings of its profile's menu.
function toSettings(t) {
  t.v().profiles.find((p) => p.owner).pick();
  whoPin(t);
  t.settle();
  t.v().hs.toggleAccount();
  t.v().hs.openSettings();
}
const lesson = (name) => (t) => t.c.openLesson(name);
const cont = (t) => t.les().cont();

// The interactive lesson of the course's grade 1, Lesson.dc.html: its values and its component.
const sg = (t) => t.vals("Lesson");
const sgC = (t) => t.comp("Lesson");
// Synthetic strokes on the lesson's places, as a hand draws them — a little uneven, the same each time: no learner's work.
const wob = (i, a) => Math.sin(i * 1.7 + a) * 1.2;
const stroke = (x1, y1, x2, y2, seed) => Array.from({ length: 13 }, (_, i) => [x1 + ((x2 - x1) * i) / 12 + wob(i, seed), y1 + ((y2 - y1) * i) / 12 + wob(i, seed + 2)]);
const HAND = {
  cross_out: (b) => [stroke(b.x + 0.2 * b.width, b.y + 0.2 * b.height, b.x + 0.8 * b.width, b.y + 0.8 * b.height, 1), stroke(b.x + 0.8 * b.width, b.y + 0.22 * b.height, b.x + 0.22 * b.width, b.y + 0.8 * b.height, 4)],
  // A loop that runs a little past its start.
  loop: (b) => {
    const cx = b.x + b.width / 2, cy = b.y + b.height / 2, rx = 0.6 * b.width + 5, ry = 0.58 * b.height + 5;
    return [Array.from({ length: 35 }, (_, i) => { const a = -1.9 + ((2 * Math.PI + 0.35) * i) / 34; return [cx + Math.cos(a) * (rx + wob(i, 3)), cy + Math.sin(a) * (ry + wob(i, 5))]; })];
  },
  underline: (b) => [stroke(b.x - 3, b.y + b.height + 3, b.x + b.width + 3, b.y + b.height + 6, 2)],
  // A wave along the top of a word, as a child marks it on the author's sheet.
  wave: (b) => [Array.from({ length: 17 }, (_, i) => [b.x - 2 + ((b.width + 4) * i) / 16, b.y + 0.1 * b.height + Math.sin((i * Math.PI) / 2.6) * 0.12 * b.height + wob(i, 6) * 0.4])],
  // A ring round a word that takes in the sign after it too, the "?" of the question.
  ring: (b) => {
    const cx = b.x + b.width / 2 + 7, cy = b.y + b.height / 2, rx = 0.56 * b.width + 14, ry = 0.62 * b.height + 3;
    return [Array.from({ length: 35 }, (_, i) => { const a = 2.6 + ((2 * Math.PI + 0.3) * i) / 34; return [cx + Math.cos(a) * (rx + wob(i, 7)), cy + Math.sin(a) * (ry + wob(i, 8))]; })];
  },
};
// Marks on the sheet of the step open now, each [mark, place]: the strokes a hand would draw for them.
const draw = (t, list) => {
  const boxes = sgC(t).boxes();
  sgC(t).addStrokes(list.flatMap(([mark, id]) => HAND[mark](boxes[id])));
};
const out = (...ids) => ids.map((id) => ["cross_out", id]);
// The work of task 4 of On your own, written under its cards in a hand, its second line wrong.
const legs = (t) => {
  const { W } = sgC(t).layout(), H = t.c.phone() ? 22 : 28, x = W.x + 14, y = W.y + W.h + 22;
  sgC(t).addStrokes(["4 + 4 + 4 = 12", "3 + 3 = 5", "12 + 5 = 17"].flatMap((r, i) => t.c.handPts(r, x, y + i * H * 1.6, H)));
};
// An option of a task of On your own by its letter or number: on the last answer the row has them in a new order.
const sopt = (t, id) => sg(t).v.opts.find((o) => o.label === id);
// Taps on the cards of a step whose marks have tap, each putting the step's mark on its card or taking it off.
const tap = (t, ...ids) => { for (const id of ids) sg(t).W.cards.find((c) => c.id === id).pick(); };
// The table of signs filled in by taps, row by row: ✓ where the card has the sign, one tap, ✗ where it has not, two; wrong, the cells
// to fill the other way; empty, the cells left untapped.
const TABLE = { A: ["tick", "cross"], B: ["tick", "tick"], C: ["cross", "cross"], D: ["cross", "tick"], E: ["tick", "cross"] };
const table = (t, { wrong = [], empty = [] } = {}) => {
  for (const [row, m] of Object.entries(TABLE)) {
    ["horns", "no-hat"].forEach((sign, i) => {
      const id = row + "-" + sign, mark = wrong.includes(id) ? (m[i] === "tick" ? "cross" : "tick") : m[i];
      if (empty.includes(id)) return;
      for (let n = mark === "tick" ? 1 : 2; n > 0; n--) {
        sg(t).W.cells.find((c) => c.id === id).pick();
        t.settle();
      }
    });
  }
};
// The lesson opened from the course's card on Home, grade 1.
const toSigns = (t) => {
  t.c.setState({ courseOn: true });
  t.v().mods[0].gradesToggle();
  t.v().mods[0].gradesList[0].pick();
};
// A tap of the pen on the middle of card A, off the words of the question: a press that does not move.
const offWords = (t) => {
  const c = sgC(t), b = c.boxes().A;
  c.pen = { pts: [[b.x + b.width / 2, b.y + b.height / 2]] };
  c.inkUp();
};
const next = (t) => sg(t).v.primary();
const check = next;

export const STATES = [
  // Sign-in, by invitation, of a grown-up alone.
  { name: "signin", title: "Sign-in", shows: "Sign in with Google", desktop: true, run: () => {} },
  { name: "signin-language", title: "Sign-in, the language", from: "signin", shows: "Русский", desktop: true, run: (t) => t.v().toggleLang() },
  { name: "signin-signing", title: "Sign-in, Google's window open", from: "signin", shows: "Accounts are for grown-ups", desktop: true, run: (t) => t.c.setState({ auth: "signing" }) },
  { name: "signin-link-left", title: "Sign-in past the account's deletion, the link with Google maybe left", from: "signin", shows: "Account deleted.", desktop: true, run: (t) => t.c.setState({ linkLeft: true }) },
  { name: "invite", title: "The invite code, empty", from: "signin", shows: "Tap the boxes to paste the code", desktop: true, run: (t) => t.v().signIn() },
  { name: "invite-filled", title: "The invite code, accepted", from: "invite", shows: "Code accepted", desktop: true, run: (t) => t.v().fillCode() },
  { name: "agree", title: "18 or older, and the texts", from: "invite-filled", shows: "I am 18 or older", desktop: true, run: (t) => t.v().codeNext() },
  { name: "agree-ticked", title: "18 or older, and the texts, ticked", from: "agree", shows: "Create account", desktop: true, run: (t) => (t.v().toggle18(), t.v().toggleTerms()) },
  { name: "wait", title: "Waiting on the sky", from: "signin", shows: "Loading", run: (t) => t.c.setState({ screen: "wait", waitOn: "sky" }) },
  { name: "legal-privacy", title: "The gist of the Privacy Policy", from: "agree", shows: "Privacy Policy", run: (t) => t.v().openPrivacy() },
  { name: "legal-terms", title: "The gist of the Terms of Use", from: "agree", shows: "Terms of Use", run: (t) => t.v().openTerms() },

  // The owner's profile, after "Create account" (CreateOwnerProfile).
  { name: "owner", title: "The owner's profile, empty", from: "agree-ticked", shows: "Choose an avatar", run: (t) => t.v().createAccount() },
  { name: "owner-avatars", title: "The owner's profile, the avatars", from: "owner", shows: "Comet", run: (t) => t.v().toggleAvatars() },
  { name: "owner-countries", title: "The owner's profile, the countries", from: "owner", shows: "New Zealand", run: (t) => t.v().toggleCountries() },
  {
    name: "owner-filled",
    title: "The owner's profile, filled in",
    from: "owner",
    shows: "United States",
    run: (t) => {
      t.c.setState({ ownerName: "Sam" });
      t.v().avatars[5].pick();
      t.v().countries[0].pick();
    },
  },

  // "Who's learning?" and home, in the first slice: the owner's profile alone.
  { name: "wait-home", title: "Waiting on the page", from: "signin", shows: "Loading", run: (t) => t.c.setState({ screen: "wait", waitOn: "page" }) },
  { name: "who", title: "Who's learning?", from: "owner-filled", shows: "Add a learner", run: (t) => t.v().ownerDone() },
  // The children's profiles, up to three: Add a learner, its PIN at the first child, the steps and the owner's mark.
  { name: "add-pin", title: "Add a learner: the PIN for grown-ups set at the first child", from: "who", shows: "Set a PIN for grown-ups", run: (t) => t.v().openAdd() },
  { name: "add-pin-again", title: "Add a learner: the PIN entered again", from: "add-pin", shows: "Enter the PIN again", run: addPin },
  { name: "add-name", title: "Add a learner: a made-up name, the avatar and the language", from: "add-pin-again", shows: "A new learner", run: addPin },
  { name: "add-avatars", title: "Add a learner: the avatars of the set", from: "add-name", shows: "Bolt", run: (t) => t.v().ad.toggleAv() },
  {
    name: "add-age",
    title: "Add a learner: the age and the country",
    from: "add-name",
    shows: "Comet · how old, and where they live",
    run: (t) => {
      t.v().ad.onName({ target: { value: "Comet" } });
      t.v().ad.toggleAv();
      t.v().ad.avatars.find((a) => a.id === "comet").choose();
      t.v().ad.nameNext();
    },
  },
  { name: "add-ages", title: "Add a learner: the age in years", from: "add-age", shows: "Only the age category is kept", run: (t) => t.v().ad.toggleAge() },
  { name: "add-consent", title: "Add a learner: the gist of parent-consent and the owner's mark", from: "add-ages", shows: "A parent’s consent", run: (t) => (t.v().ad.ages.find((g) => g.n === "8").choose(), t.v().ad.ageNext()) },
  { name: "add-consent-ticked", title: "Add a learner: the owner's mark given, Create the profile on", from: "add-consent", shows: "I am Comet’s parent or legal guardian and I agree", run: (t) => t.v().ad.toggleMark() },
  { name: "who-1", title: "Who's learning? with one child: the owner behind the PIN", from: "add-consent-ticked", shows: "Yours opens with the PIN", run: (t) => t.v().ad.create() },
  { name: "who-pin", title: "Who's learning?: the owner's profile behind the PIN", from: "who-1", shows: "Your profile opens with the grown-ups’ PIN", run: (t) => t.v().profiles.find((p) => p.owner).pick() },
  { name: "who-pin-forgot", title: "Who's learning?: Forgot the PIN? — a fresh sign-in with Google", from: "who-pin", shows: "To set a new PIN", run: (t) => t.v().forgotPin() },
  { name: "who-pin-new", title: "Who's learning?: a new PIN past the fresh sign-in, on the dark card", from: "who-pin-forgot", shows: "Set a new PIN", run: (t) => t.v().aq.google() },
  { name: "who-pin-none", title: "Who's learning?: the owner's card with a child here and no PIN yet — a fresh sign-in with Google", from: "who-1", shows: "No PIN is set yet", run: (t) => t.c.setState({ stDel: { kind: "pin-none", step: "signin" } }) },
  { name: "who-pin-first", title: "Who's learning?: the first PIN past that sign-in, on the dark card", from: "who-pin-none", shows: "Set a PIN for grown-ups", run: (t) => t.v().aq.google() },
  { name: "who-add-pin", title: "Who's learning?: Add a learner behind the PIN", from: "who-1", shows: "To add a learner.", run: (t) => t.v().openAdd() },
  { name: "who-2", title: "Who's learning? with two children: four narrower cards", from: "who-add-pin", shows: "Juniper", run: (t) => (whoPin(t), t.settle(), addKid(t, "Juniper", "leaf", 11), t.v().ad.toggleMark(), t.v().ad.create()) },
  { name: "add-teen", title: "Add a learner: a teen's profile made, waiting for their own consent", from: "who-2", shows: "Pebble agrees in their profile", run: (t) => addAnother(t, "Pebble", "star", 14) },
  { name: "who-3", title: "Who's learning? with three children: no card to add, the count under the title", from: "add-teen", shows: "3 of 3 children. To add another, delete a profile in Settings.", run: (t) => t.v().ad.teenDone() },
  { name: "teen-consent", title: "A teen's own consent: Pebble chosen, the gist of teen-consent, I agree and Not now", from: "who-3", shows: "Pebble, read what NovaTrail keeps, and why, before you agree.", run: (t) => t.v().profiles.find((p) => p.name === "Pebble").pick() },
  { name: "teen-consent-loading", title: "A teen's own consent while the text is read: the gist's shapes, I agree shut", from: "teen-consent", shows: "Your consent", run: (t) => t.c.setState({ ocLoading: true }) },
  { name: "teen-consent-menu", title: "A teen who agreed: the profile's menu with Export my profile and Withdraw my consent", from: "teen-consent", shows: "Withdraw my consent", run: (t) => (t.v().oc.agree(), t.settle(), t.v().hs.toggleAccount()) },
  { name: "teen-export", title: "A teen who agreed: Export my profile from the profile's menu, the file ready", from: "teen-consent-menu", shows: "It holds your work", run: (t) => (t.v().hs.exportOwn(), exp(t, "ready", 12)) },
  { name: "teen-consent-withdraw", title: "A teen's Withdraw your consent? from their own menu — Withdraw, Export first, Cancel", from: "teen-consent-menu", shows: "Withdraw your consent, Pebble?", run: (t) => t.v().hs.withdraw() },
  { name: "teen-consent-withdrawn", title: "The consent withdrawn: Who's learning? with two children, Add a learner open again", from: "teen-consent-withdraw", shows: "A child or a teen", run: (t) => (t.v().aq.yes(), t.settle()) },
  // The age given again (RestateAge): a profile shut till then, past the PIN, by the steps of Add a learner from the age; and a teen
  // whose parent consented, who now agrees or withdraws.
  { name: "who-age-due", title: "Who's learning?: Comet's age to give again, the profile shut; Juniper's due, still open", from: "who-3", shows: "Age to give again", run: ageDue },
  { name: "who-age-pin", title: "Who's learning?: a profile shut till its age is given again asks the PIN", from: "who-age-due", shows: "To give Comet’s age again.", run: (t) => t.v().profiles.find((p) => p.name === "Comet").pick() },
  { name: "who-age", title: "The age given again: Age and country, step 1 of 2, the country the profile's", from: "who-age-pin", shows: "Comet’s age · 1 of 2", run: (t) => (whoPin(t), t.settle()) },
  { name: "who-age-consent", title: "The age given again: the gist of parent-consent and the owner's mark, Give the age", from: "who-age", shows: "Give the age", run: (t) => (t.v().ad.toggleAge(), t.v().ad.ages.find((g) => g.n === "9").choose(), t.v().ad.ageNext(), t.v().ad.toggleMark()) },
  { name: "teen-confirm", title: "A teen whose parent consented now decides: I agree, Not now, Withdraw my consent", from: "who-3", shows: "until now a parent’s consent stood for you", run: (t) => (fromParent(t), t.v().profiles.find((p) => p.name === "Pebble").pick()) },
  { name: "teen-confirm-withdraw", title: "Withdraw my consent from the teen's consent: Withdraw your consent? — Withdraw and Cancel, no export of a profile a parent consented for", from: "teen-confirm", shows: "Withdraw your consent, Pebble?", run: (t) => t.v().oc.withdraw() },
  // A changed text: the owner's terms, a parent's consent anew for each child, a teen's own, and what a child sees meanwhile, in
  // variants. What api gives and no tap makes: the new versions, the profiles' state, the language, a text being read or not read.
  { name: "renew-who", title: "Who's learning? once the texts have changed: the owner's card says New terms to read", from: "who-2", shows: "New terms to read", run: (t) => renewed(t, { less: true }) },
  { name: "renew-terms", title: "Past the owner's PIN: what is new in the terms and the policy, two answers, none chosen", from: "renew-who", shows: "New terms and privacy policy", run: (t) => (t.v().profiles.find((p) => p.owner).pick(), whoPin(t), t.settle()) },
  { name: "renew-terms-ru", title: "The same in Russian", from: "renew-terms", shows: "Новые условия и политика", run: ru },
  { name: "renew-terms-loading", title: "The same while the texts are read: the shapes of what is new, the answers shut", from: "renew-terms", shows: "I don’t accept", run: (t) => rn(t, { loading: true }) },
  { name: "renew-terms-failed", title: "The same, the texts not read: No connection. and Try again in their place", from: "renew-terms", shows: "No connection.", run: (t) => rn(t, { failed: true }) },
  { name: "renew-terms-no", title: "I don't accept, and Continue: export, deactivate, delete, or back to the text", from: "renew-terms", shows: "You don’t accept the new terms", run: (t) => (t.v().rn.answers[1].pick(), t.v().rn.go()) },
  { name: "renew-terms-no-ru", title: "The same in Russian", from: "renew-terms-no", shows: "Вы не принимаете новые условия", run: ru },
  { name: "renew-child", title: "The terms accepted: a parent's consent anew for Comet, what is new first, two answers, none chosen", from: "renew-terms", shows: "Comet: your consent again", run: (t) => (t.v().rn.answers[0].pick(), t.v().rn.go(), t.settle()) },
  { name: "renew-child-ru", title: "The same in Russian", from: "renew-child", shows: "Comet: согласие заново", run: ru },
  { name: "renew-child-yes", title: "The owner's mark chosen: Continue on", from: "renew-child", shows: "Comet: your consent again", run: (t) => t.v().rn.answers[0].pick() },
  { name: "renew-settings", title: "Settings, Comet's page after a no: Photos of pages and own questions, Off, which the same screen changes", from: "renew-child", shows: "You have not agreed to these", run: (t) => (t.v().rn.answers[1].pick(), t.v().rn.go(), t.settle(), t.v().rn.answers[0].pick(), t.v().rn.go(), t.settle(), t.v().hs.toggleAccount(), t.v().hs.openSettings(), t.v().st.profiles.find((p) => p.name === "Comet").open()) },
  { name: "renew-teen", title: "A teen who agreed themselves, their profile opened: teen-consent anew, two answers, none chosen", from: "who-3", shows: "Your consent again", run: (t) => { ownConsent(t); const p = t.c.state.kids.find((k) => k.name === "Pebble"); t.c.startRenew({ kind: "teen", kid: p.id, queue: [] }); } },
  { name: "renew-teen-ru", title: "The same in Russian", from: "renew-teen", shows: "Твоё согласие заново", run: ru },
  { name: "renew-teen-menu", title: "The teen's menu after a no: Photos of pages and own questions, Off, which the same screen changes", from: "renew-teen", shows: "Photos of pages and own questions", run: (t) => (t.v().rn.answers[1].pick(), t.v().rn.go(), t.settle(), t.v().hs.toggleAccount()) },
  { name: "renew-less-home", title: "Variant: the child learns on without the new things — Home, the photo row asks for a grown-up", from: "renew-who", shows: "Photos open when your grown-up says yes", run: (t) => t.v().profiles.find((p) => p.name === "Comet").pick() },
  { name: "renew-less-ask", title: "Ask a grown-up pressed: what opens after a yes, and the way to the PIN", from: "renew-less-home", shows: "Your grown-up says yes first", run: (t) => t.v().hs.askGrown() },
  { name: "renew-less-ask-ru", title: "The same in Russian", from: "renew-less-ask", shows: "Сначала разрешит взрослый", run: ru },
  { name: "renew-less-task", title: "The same variant at a task: hints as always, in the field's place what opens it", from: "renew-less-home", shows: "Your own questions open when your grown-up says yes", run: (t) => (t.v().mods[0].solve(), t.settle(), t.v().askHint(), t.c.openChat()) },
  { name: "renew-wait-who", title: "Variant: the profile waits — Who's learning?, the children's cards shut", from: "who-2", shows: "Waits for a grown-up", run: (t) => renewed(t, { stop: true }) },
  { name: "renew-wait", title: "The child's card tapped: call your grown-up", from: "renew-wait-who", shows: "Comet, call your grown-up", run: (t) => t.v().profiles.find((p) => p.name === "Comet").pick() },
  { name: "renew-wait-ru", title: "The same in Russian", from: "renew-wait", shows: "Comet, позови взрослого", run: ru },
  { name: "renew-wait-child", title: "The same variant, the parent's consent anew: a no pauses the profile", from: "renew-child", shows: "No: Comet’s profile is paused, nothing is lost", run: (t) => rn(t, { stop: true }) },
  { name: "renew-wait-child-ru", title: "The same in Russian", from: "renew-wait-child", shows: "Нет: профиль на паузе, ничего не пропадёт", run: ru },

  // The works kept on the server: the list in Settings behind the PIN and in a deciding teen's menu, one erased, and a task
  // begun on another device. What api gives and no tap makes: the storage on, the list being read, not read or empty.
  { name: "works-row", title: "Settings, Comet's page with keeping works on: the row Works on the server", from: "settings-child", shows: "Works on the server", run: (t) => t.c.setState({ stSaved: { ...t.c.state.stSaved, comet: { keep: true } } }) },
  { name: "works", title: "The row pressed: the works on the server, each with where it lies, and those only on this device and why", from: "works-row", shows: "On the server, not on this", run: (t) => t.v().st.page.groups.flatMap((g) => g.rows).find((r) => r.label === "Works on the server").go() },
  { name: "works-ru", title: "The same in Russian", from: "works", shows: "Работы на сервере", run: ru },
  { name: "works-loading", title: "The list being read: the shapes of its rows", from: "works", shows: "Works on the server", run: (t) => wk(t, { loading: true }) },
  { name: "works-failed", title: "The list not read: No connection. and Try again in its place", from: "works", shows: "No connection.", run: (t) => wk(t, { failed: true }) },
  { name: "works-empty", title: "Nothing kept yet", from: "works", shows: "No works on the server yet", run: (t) => wk(t, { empty: true }) },
  { name: "works-open", title: "A work pressed: its picture and Erase from the server", from: "works", shows: "Erase from the server", run: (t) => t.v().wk.groups[0].rows[1].go() },
  { name: "works-open-ru", title: "The same in Russian", from: "works-open", shows: "Стереть с сервера", run: ru },
  { name: "works-erase", title: "Erase pressed on a work this device does not hold: that nobody may bring it back", from: "works-open", shows: "nobody can bring it back", run: (t) => t.v().wk.groups[0].rows[1].erase() },
  { name: "works-erase-ru", title: "The same in Russian", from: "works-erase", shows: "вернуть её не сможет никто", run: ru },
  { name: "works-teen-menu", title: "The menu of a teen who keeps their works: My works on the server under the switch, with no PIN", from: "teen-keep-on", shows: "My works on the server", run: () => {} },
  { name: "works-teen", title: "The row pressed: the same list, the teen's own", from: "works-teen-menu", shows: "Pebble · 4 works", run: (t) => t.v().hs.openWorks() },
  { name: "carry-loading", title: "A task begun on another device, opened: the shapes of its lines, the sheet takes no ink yet", from: "module-task", shows: "Bringing what you wrote on your other device", run: (t) => t.c.setState({ carry: "loading" }) },
  { name: "carry", title: "Its work is here: the strokes on the sheet, and the line that goes with the first stroke", from: "module-task", shows: "Here is what you wrote on your other device", run: (t) => (lines(t, MODULE_WORK, MODULE_BELOW), t.c.setState({ carry: "here" })) },
  { name: "carry-ru", title: "The same in Russian", from: "carry", shows: "Вот твоя работа с другого устройства", run: ru },
  { name: "carry-failed", title: "Its work not read: No connection., Try again, or a clean sheet by the learner's choice", from: "module-task", shows: "It is safe on the server", run: (t) => t.c.setState({ carry: "failed" }) },
  { name: "carry-failed-ru", title: "The same in Russian", from: "carry-failed", shows: "Она цела на сервере", run: ru },

  // A learner's own text, and a teen's own decision on keeping their works on the server. What api gives and no tap makes: the
  // text not yet shown on this device, an adult's switch of before, the language of the profile, the browser's signal.
  { name: "notice-child", title: "The first time a child's profile opens: their own text, read aloud", from: "who-2", shows: "this is what NovaTrail does with your work", run: (t) => firstOpen(t, "Comet") },
  { name: "notice-child-ru", title: "The same in Russian", from: "notice-child", shows: "вот что NovaTrail делает с твоей работой", run: (t) => t.c.setState({ helpLang: "ru" }) },
  { name: "notice-child-menu", title: "A child's menu with What we keep about you", from: "notice-child", shows: "What we keep about you", run: (t) => (t.v().nw.go(), t.v().hs.toggleAccount()) },
  { name: "notice-child-again", title: "The child's text again, from their menu, with Read aloud", from: "notice-child-menu", shows: "Read the full text", run: (t) => t.v().hs.openNotice() },
  { name: "notice-teen", title: "The first time a teen's profile opens where a parent consents for them: their own text", from: "who-3", shows: "that adult decides about your data", run: (t) => firstOpen(t, "Pebble", { own: false, teen: true }) },
  { name: "teen-keep", title: "A teen's switch of keeping their works pressed: the question on a screen of its own, No first", from: "teen-consent-menu", shows: "this is up to you", run: (t) => t.v().hs.toggleKeep() },
  { name: "teen-keep-ru", title: "The same in Russian", from: "teen-keep", shows: "Хранить твои работы на нашем сервере?", run: (t) => t.c.setState({ helpLang: "ru" }) },
  { name: "teen-keep-on", title: "Yes: the switch on in the teen's menu", from: "teen-keep", shows: "Keep my works on the server", run: (t) => (t.v().kw.onYes(), t.settle(), t.v().hs.toggleAccount()) },
  { name: "teen-confirm-keep", title: "A teen confirmed a parent's consent, and a grown-up had switched keeping the works on: the teen decides, No first", from: "teen-confirm", shows: "a grown-up switched this on before", run: (t) => (kept(t), t.v().oc.agree(), t.settle()) },
  { name: "teen-confirm-keep-ru", title: "The same in Russian", from: "teen-confirm-keep", shows: "раньше это включил взрослый", run: (t) => t.c.setState({ helpLang: "ru" }) },
  { name: "teen-keep-signal", title: "The same where the browser declines what is not needed: taken as a no, with no question", from: "teen-confirm", shows: "We stop keeping your works", run: (t) => (kept(t), t.c.setState({ optOut: true }), t.v().oc.agree(), t.settle()) },
  { name: "settings-teen-works", title: "Settings: the page of a teen who agreed themselves — keeping works is theirs to decide", from: "settings-full", shows: "Pebble decides about keeping works", run: (t) => (ownConsent(t), t.v().st.profiles.find((p) => p.name === "Pebble").open()) },
  { name: "home", title: "Home", from: "who", shows: "The tutor picks the skill", run: (t) => t.v().profiles[0].pick() },
  { name: "home-loading", title: "Home, while it is read", from: "home", shows: "Tasks from my paper", run: (t) => t.c.setState({ homeLoading: true }) },
  { name: "home-switch", title: "Home, the profile's menu: who is learning, Settings, Help, Sign out", from: "home", shows: "Switch learner", run: (t) => t.v().hs.toggleAccount() },
  { name: "home-help", title: "Home, the adult's Help in the profile's menu", from: "home-switch", shows: "Report a problem", run: (t) => t.v().hs.openHelp() },
  { name: "settings", title: "Settings: the profiles, this device, the language, the own key, privacy; on the iPad the profile's page beside them", from: "home-switch", shows: "Privacy", run: (t) => t.v().hs.openSettings() },
  { name: "settings-profile", title: "Settings: a profile's page, a hint mode changed and Save lit", from: "settings", shows: "Questions only", run: (t) => { t.v().st.profiles[0].open(); t.v().st.page.groups[2].rows[0].go(); } },
  { name: "settings-unsaved", title: "Settings: leaving a profile's page with changes not saved — Save, Don't Save or Cancel", from: "settings-profile", shows: "Save changes?", run: (t) => t.v().st.close() },
  { name: "settings-device", title: "Settings: this device — its voice, what each profile keeps on it, and erasing it", from: "settings", shows: "Erase this", run: (t) => t.v().st.sideGroups[0].rows[0].open() },
  { name: "settings-key", title: "Settings: own AI key — the provider, the key, keeping it here, Connect, and what happens to it", from: "settings", shows: "About the key", run: (t) => t.v().st.sideGroups[0].rows[2].open() },
  { name: "settings-key-on", title: "Settings: own AI key connected — the provider and its last four, keeping it here, Replace and Remove", from: "settings-key", shows: "Replace the key", run: (t) => t.c.setState({ stKeyText: "sk-ant-api03", stKeyKeep: true, stKeyOn: true }) },
  { name: "settings-children", title: "Settings with two children: the profiles and Add a learner", from: "who-2", shows: "A child or a teen", run: toSettings },
  { name: "settings-full", title: "Settings with three children: Add a learner shut, with the count", from: "who-3", shows: "3 of 3 children. To add another, delete a profile in Settings.", run: toSettings },
  { name: "settings-child", title: "Settings: a child's page, Delete profile at its foot", from: "settings-full", shows: "Delete profile", run: (t) => t.v().st.profiles.find((p) => p.name === "Comet").open() },
  { name: "settings-language", title: "Settings: a child's page, Русский chosen as the language of the profile, Save lit", from: "settings-child", shows: "Comet has no switch of their own.", run: (t) => t.v().st.page.groups.find((g) => g.head === "Language").rows[1].go() },
  { name: "settings-kid", title: "Settings: a child's page with Learning: the goal for the tutor, and tasks and mistakes", from: "settings-child", shows: "Tasks and mistakes", run: (t) => t.c.setState({ kidRows: true }) },
  { name: "settings-goal", title: "Settings: the goal for a child's tutor: no goal, or one area, until its day", from: "settings-kid", shows: "58 of 100 · until 3 January", run: (t) => kidRow(t, "Goal for the tutor") },
  { name: "settings-goal-ru", title: "The same in Russian", from: "settings-goal", shows: "58 из 100 · до 3 января", run: (t) => t.c.setState({ helpLang: "ru" }) },
  { name: "settings-goal-loading", title: "Settings: the goal while the areas are read: their shapes", from: "settings-goal", shows: "Loading", run: (t) => t.c.setState({ kidLoad: "busy" }) },
  { name: "settings-goal-failed", title: "Settings: the goal, the areas not read: the failure and Try again", from: "settings-goal", shows: "No connection.", run: (t) => t.c.setState({ kidLoad: "failed" }) },
  { name: "settings-goal-set", title: "Settings: another area tapped and saved: the tick and the day on it", from: "settings-goal", shows: "64 of 100 · until 3 January", run: (t) => (t.v().st.kid.secs[0].rows.find((r) => r.label === "Space and shapes").go(), t.settle()) },
  { name: "settings-work", title: "Settings: a child's tasks and mistakes, why each task was given on its row", from: "settings-kid", shows: "Why: practice after a mistake", run: (t) => kidRow(t, "Tasks and mistakes") },
  { name: "settings-work-ru", title: "The same in Russian", from: "settings-work", shows: "Почему: закрепить после ошибки", run: (t) => t.c.setState({ helpLang: "ru" }) },
  { name: "settings-work-mistake", title: "Settings: a mistake that repeats: the module's words and what helps", from: "settings-work", shows: "What helps", run: (t) => t.v().st.kid.secs[0].rows[0].go() },
  { name: "settings-work-mistake-ru", title: "The same in Russian", from: "settings-work-mistake", shows: "Что поможет", run: (t) => t.c.setState({ helpLang: "ru" }) },
  { name: "settings-work-tap", title: "Settings, the variant: the rows without why, each opens it", from: "settings-work", shows: "being solved now", run: (t) => t.c.setState({ kidWhy: true }) },
  { name: "settings-work-why", title: "Settings, the variant: a row tapped: why this task", from: "settings-work-tap", shows: "Why this task", run: (t) => t.v().st.kid.secs[1].rows[1].go() },
  { name: "settings-work-tap-ru", title: "The variant in Russian", from: "settings-work-tap", shows: "решается сейчас", run: (t) => t.c.setState({ helpLang: "ru" }) },
  { name: "settings-work-why-ru", title: "Why this task, in Russian", from: "settings-work-why", shows: "Почему эта задача", run: (t) => t.c.setState({ helpLang: "ru" }) },
  { name: "settings-work-loading", title: "Settings: a child's tasks while they are read: the shapes of the rows", from: "settings-work", shows: "Loading", run: (t) => t.c.setState({ kidLoad: "busy" }) },
  { name: "settings-work-failed", title: "Settings: a child's tasks not read: the failure and Try again", from: "settings-work", shows: "No connection.", run: (t) => t.c.setState({ kidLoad: "failed" }) },
  { name: "settings-work-none", title: "Settings: a child who has solved nothing yet", from: "settings-work", shows: "Nothing solved yet", run: (t) => t.c.setState({ kidLoad: "none" }) },
  { name: "settings-work-none-ru", title: "The same in Russian", from: "settings-work-none", shows: "Решённых задач пока нет", run: (t) => t.c.setState({ helpLang: "ru" }) },
  { name: "settings-level", title: "Settings, the variant with a module of several levels: the level of its tasks", from: "settings-kid", shows: "Grades 3–4", run: (t) => (t.c.setState({ kidLevels: true }), kidRow(t, "Level of the tasks")) },
  { name: "settings-level-move", title: "Settings, the variant: the module's window, Easier and Harder, a step each", from: "settings-level", shows: "Easier: Grades 1–2", run: (t) => t.v().st.kid.secs[0].rows[0].go() },
  { name: "settings-level-move-ru", title: "The same in Russian", from: "settings-level-move", shows: "Легче: 1–2 класс", run: (t) => t.c.setState({ helpLang: "ru" }) },
  { name: "settings-child-age", title: "Settings: a child's page with Age and country, a year past", from: "who-age-due", shows: "A year has passed since the age was given", run: (t) => (toSettings(t), t.v().st.profiles.find((p) => p.name === "Juniper").open()) },
  { name: "settings-export", title: "Settings: the export of a child's profile — the bar, the works copied one at a time, Cancel", from: "settings-child", shows: "Exporting Comet’s profile…", run: (t) => (t.v().st.page.groups.at(-3).rows[0].go(), exp(t, "build", 3)) },
  { name: "settings-export-again", title: "Settings: the export begun again, since a work changed on another device", from: "settings-export", shows: "starting again", run: (t) => exp(t, "again", 0) },
  { name: "settings-export-stopped", title: "Settings: the export stopped with no connection — Continue, Cancel", from: "settings-export", shows: "The export has stopped", run: (t) => exp(t, "stopped", 3) },
  { name: "settings-export-changing", title: "Settings: the export given up after three beginnings — Try again, Cancel", from: "settings-export", shows: "The works are still changing", run: (t) => exp(t, "changing", 0) },
  { name: "settings-export-reload", title: "Settings: the export of an earlier build — Reload, Cancel", from: "settings-export", shows: "NovaTrail has been updated", run: (t) => exp(t, "old", 0) },
  { name: "settings-export-failed", title: "Settings: the file that could not be made — Try again, Cancel", from: "settings-export", shows: "The file could not be made", run: (t) => exp(t, "failed", 12) },
  { name: "settings-export-ready", title: "Settings: the file ready — its name and size, Save the file", from: "settings-export", shows: "The file is ready", run: (t) => exp(t, "ready", 12) },
  { name: "settings-export-saved", title: "Settings: the file handed to the downloads — Done, Save again", from: "settings-export-ready", shows: "Check your downloads", run: (t) => t.v().ex.yes() },
  { name: "settings-delete", title: "Settings: Delete a child's profile? — Delete, Export first, Cancel", from: "settings-child", shows: "Delete Comet’s profile?", run: (t) => t.v().st.page.groups.at(-1).rows[0].go() },
  { name: "settings-delete-export", title: "Settings: Export first pressed in the question of a deletion, the file handed over — Back to the question", from: "settings-delete", shows: "Back to the question", run: (t) => (t.v().aq.btns[1].go(), exp(t, "ready", 12), t.v().ex.yes()) },
  { name: "settings-delete-exported", title: "Settings: the question of a deletion after Save the file — Delete, Export again, Cancel", from: "settings-delete-export", shows: "You saved a copy", run: (t) => t.v().ex.yes() },
  { name: "settings-delete-signin", title: "Settings: deleting a child's profile asks a fresh sign-in with Google", from: "settings-delete", shows: "Sign in again", run: (t) => t.v().aq.yes() },
  { name: "settings-deleted", title: "Settings: the child's profile deleted, Add a learner open again", from: "settings-delete-signin", shows: "A child or a teen", run: (t) => t.v().aq.google() },
  // Deactivation: a child's profile behind the PIN, from Settings, then its muted card on "Who's learning?"; the account by a fresh sign-in.
  { name: "settings-deactivate", title: "Settings: Deactivate a child's profile? — Deactivate, Export first, Cancel", from: "settings-child", shows: "Deactivate Comet’s profile?", run: (t) => t.v().st.page.groups.at(-2).rows[0].go() },
  { name: "settings-deactivate-pin", title: "Settings: deactivating a child's profile asks the PIN", from: "settings-deactivate", shows: "To deactivate Comet’s profile.", run: (t) => t.v().aq.yes() },
  { name: "settings-child-off", title: "Settings: a deactivated child's page — since when, until when, Reactivate, the export, Delete", from: "settings-deactivate-pin", shows: "Reactivate profile", run: aqPin },
  { name: "settings-reactivate-pin", title: "Settings: reactivating a child's profile asks the PIN", from: "settings-child-off", shows: "To reactivate Comet’s profile.", run: (t) => t.v().st.page.groups[1].rows[0].go() },
  { name: "settings-account", title: "Settings: Account — the export, Deactivate account and Delete account", from: "settings-full", shows: "Deactivate account", run: (t) => t.v().st.sideGroups[1].rows[0].open() },
  { name: "settings-account-export", title: "Settings: the export of the account — the works of every profile", from: "settings-account", shows: "Exporting the account…", run: (t) => (t.v().st.page.groups[0].rows[0].go(), exp(t, "build", 9)) },
  { name: "settings-account-deactivate", title: "Settings: Deactivate the account? — Deactivate, Export first, Cancel", from: "settings-account", shows: "Deactivate the account?", run: (t) => t.v().st.page.groups[1].rows[0].go() },
  { name: "settings-account-signin", title: "Settings: deactivating the account asks a fresh sign-in with Google", from: "settings-account-deactivate", shows: "To deactivate the account, sign in", run: (t) => t.v().aq.yes() },
  { name: "account-off", title: "A deactivated account: since when, until when, Reactivate, the export and the deletion", from: "settings-account-signin", shows: "The account is deactivated", run: (t) => t.v().aq.google() },
  { name: "account-off-export", title: "A deactivated account: its export over the dark card", from: "account-off", shows: "Exporting the account…", run: (t) => (t.v().off.exportIt(), exp(t, "build", 9)) },
  { name: "account-off-reactivate", title: "A deactivated account: Reactivate asks a fresh sign-in", from: "account-off", shows: "To reactivate the account", run: (t) => t.v().off.reactivate() },
  { name: "account-off-delete", title: "A deactivated account: Delete the account? — Delete, Export first, Cancel", from: "account-off", shows: "Delete the account?", run: (t) => t.v().off.del() },
  { name: "account-off-own", title: "A deactivated account with a teen who agreed themselves: their export and withdrawal, with no PIN", from: "account-off", shows: "Withdraw consent", run: (t) => ownConsent(t) },
  { name: "account-off-withdraw", title: "A deactivated account: a teen's Withdraw your consent? — Withdraw, Export first, Cancel", from: "account-off-own", shows: "Withdraw your consent, Pebble?", run: (t) => t.v().off.own[0].withdraw() },
  { name: "who-off", title: "Who's learning? with Comet deactivated: a muted card", from: "settings-child-off", shows: "Deactivated", run: (t) => (t.v().st.close(), t.v().hs.toggleAccount(), t.v().switchLearner()) },
  { name: "who-off-pin", title: "Who's learning?: a deactivated child's card asks the PIN", from: "who-off", shows: "To open Comet’s deactivated profile.", run: (t) => t.v().profiles.find((p) => p.name === "Comet").pick() },
  { name: "who-off-card", title: "Who's learning?: a deactivated child's profile past the PIN — Reactivate, the export, the deletion", from: "who-off-pin", shows: "Comet’s profile is deactivated", run: whoPin },
  { name: "who-off-own", title: "Who's learning?: the deactivated profile of a teen who agreed themselves, with no PIN — the export and the withdrawal", from: "who-off", shows: "Withdraw my consent", run: (t) => (ownConsent(t, true), t.v().profiles.find((p) => p.name === "Pebble").pick()) },
  { name: "home-bell", title: "Home, the notifications: under Documents the next version of the privacy policy, its day, the way to it and its ×; the trash of the heading", from: "home", shows: "Privacy Policy: version 3", run: (t) => t.v().hs.toggleBell() },
  { name: "home-bell-keep", title: "Home, the notifications while a profile keeps its works on the server: that it can be turned off before the day", from: "home", shows: "turn that off in Settings", run: (t) => (t.c.setState({ stSaved: { [t.c.profilesNow()[0].id]: { keep: true } } }), t.v().hs.toggleBell()) },
  { name: "home-bell-none", title: "Home, the notifications with nothing new", from: "home", shows: "Nothing new yet", run: (t) => (t.c.setState({ bellNone: true }), t.v().hs.toggleBell()) },
  { name: "home-quota", title: "Home, tutor time by its ring at the top right: a fifth used, green", from: "home", shows: "Plenty left today", run: (t) => (t.c.setState({ quotaPct: 20, quotaOut: false }), t.v().hs.toggleQuota()) },
  { name: "home-quota-fresh", title: "Home, tutor time with none used yet: the ring's sign instead of a number", from: "home", shows: "None used yet today", run: (t) => (t.c.setState({ quotaPct: 0, quotaOut: false }), t.v().hs.toggleQuota()) },
  { name: "home-quota-half", title: "Home, tutor time more than half used: yellow", from: "home", shows: "More than half used", run: (t) => (t.c.setState({ quotaPct: 65, quotaOut: false }), t.v().hs.toggleQuota()) },
  { name: "home-quota-low", title: "Home, tutor time almost used up: red", from: "home", shows: "Almost used up", run: (t) => (t.c.setState({ quotaPct: 85, quotaOut: false }), t.v().hs.toggleQuota()) },
  { name: "home-quota-out", title: "Home, tutor time used up: the full red ring's sign, and when it comes back", from: "home", shows: "Used up for today", run: (t) => (t.c.setState({ quotaPct: 100, quotaOut: true }), t.v().hs.toggleQuota()) },
  { name: "home-pages", title: "Home, the pages from paper on this device", from: "home", shows: "on this device", run: (t) => t.v().hs.togglePages() },
  { name: "home-tasks", title: "Home, which tasks to solve: the tutor's choice or a skill of the learner's own", from: "home", shows: "Which tasks to solve?", run: (t) => t.v().mods[0].pickOpen() },
  { name: "home-tasks-own", title: "Home, a skill of the learner's own chosen for a module's tasks", from: "home-tasks", shows: "tasks solved", run: (t) => t.v().mods[0].rec[1].pick() },
  { name: "home-adaptive", title: "Home, what the kind Adaptive means, opened from its mark", from: "home", shows: "The module adapts to the learner", run: (t) => t.v().mods[0].kindOpen() },
  { name: "home-dots", title: "Home, the hint of a skill in progress, from its square on a module's card: its state, what it means and how many of its tasks are done", from: "home", shows: "The tutor gives tasks on this skill now", run: (t) => (t.v().mods[0].dotsOpen(), t.v().mods[0].dots[30].at()) },
  // Each card's choice of Skills or Lessons, and its lesson's tile with the ring of the lessons passed.
  { name: "home-lessons", title: "Home, Lessons shown: a square for each lesson by tier, the next one ringed", from: "home", shows: "All lessons", run: (t) => t.v().mods[0].showLessons() },
  { name: "home-lessons-dots", title: "Home, the hint of a module's lesson, the next one until the pointer is on a square", from: "home-lessons", shows: "Steps passed", run: (t) => t.v().mods[0].dotsOpen() },
  { name: "home-lessons-done", title: "Home, every lesson of a module passed: All lessons passed, the full ring, no Continue and no square next", from: "home-lessons", shows: "All lessons passed", run: (t) => t.c.setState({ lessonsDone: true }) },
  { name: "home-lessons-repeat", title: "Home, a lesson passed and opened again: Lesson · Repeat, counted passed, its square ticked", from: "home-lessons", shows: "Lesson · Repeat", run: (t) => t.c.setState({ lessonsRepeat: true }) },
  // The course "Olympiad Maths", connected grades 1 to 5: the demo's switch courseOn puts its card first on Home and in Subjects.
  { name: "home-course", title: "Home, the course's card showing grade 3, its list of grades open", from: "home", shows: "Connect grades in Subjects", run: (t) => (t.c.setState({ courseOn: true }), t.v().mods[0].gradesToggle()) },
  { name: "home-evolving", title: "Home, what the course's label Evolving means, opened from it", from: "home", shows: "AI runs this course, and it changes over time", run: (t) => (t.c.setState({ courseOn: true }), t.v().mods[0].evoToggle()) },
  { name: "lessons", title: "The module's lessons, from the row of its lesson on Home", from: "home", shows: "IN ANY ORDER", run: (t) => t.v().mods[0].lessons() },
  { name: "lessons-box", title: "The module's box of techniques, from Techniques on the page of its lessons: the technique of each lesson passed, with its picture", from: "lessons", shows: "Pair them up", run: (t) => t.v().hs.boxToggle() },
  { name: "subjects", title: "Subjects, the catalog of this server", from: "home", shows: "Introductory block", run: (t) => t.v().hs.goSubjects() },
  { name: "subjects-skills", title: "Subjects, every skill of a module by its tier", from: "subjects", shows: "TIER 4 · OLYMPIAD", run: (t) => t.v().hs.catOn[0].skills() },
  { name: "subjects-course", title: "Subjects, the course's card: a tile a grade, grades 1 to 5 connected", from: "subjects", shows: "Mathematics · Grades 1–6 · 5 of 6 connected", run: (t) => t.c.setState({ courseOn: true }) },
  // A module with no translation into the screen's language — the check board as api would give it with Russian alone —: its card and page say its texts come in its explanation language.
  { name: "subjects-no-translation", title: "Subjects, the check board with no English translation: its card names its explanation language", from: "subjects", shows: "Explanation language: Russian · no English translation", run: (t) => t.c.setState({ modLangs: { "Introductory block": ["ru"] } }) },
  // The module page, from "About the module" of a card or ⓘ of a grade: over Subjects, a block only where the module has data for it.
  { name: "module-page", title: "The module page of the olympiad module, connected: every block", from: "subjects", shows: "What it teaches · 45 skills", run: (t) => t.v().hs.catOn[0].page() },
  { name: "module-page-loading", title: "The module page while the module is read: its shapes", from: "subjects", shows: "Reading the module", run: (t) => (t.v().hs.catOn[0].page(), t.c.setState({ pageLoading: true })) },
  { name: "module-page-connect", title: "The module page of the check board, not connected: Connect, no techniques, no bands, no lessons", from: "subjects", shows: "Ready-made tasks to try the sheet and the tutor on.", run: (t) => t.v().hs.catOff[0].page() },
  { name: "module-page-board", title: "The module page of the check board once connected on it: Continue, its tasks solved, and Disconnect", from: "module-page-connect", shows: "Solved 0 of 11", run: (t) => t.v().hs.page.connect() },
  { name: "module-page-no-translation", title: "The module page of the check board with no English translation: its explanation language under its languages", from: "subjects-no-translation", shows: "Explanation language: Russian · no English translation", run: (t) => t.v().hs.catOff[0].page() },
  { name: "course-page", title: "The course's page, from About the course: its facts, what it is, its grades as tiles and Information", from: "subjects-course", shows: "5 of 6 grades connected", run: (t) => t.v().hs.course.about() },
  { name: "course-page-grade", title: "The module page of grade 6 from the course's page: its way back names the course", from: "course-page", shows: "Olympiad Maths, grade 6", run: (t) => t.v().hs.course.tiles[5].page() },
  { name: "module-page-grade", title: "The module page of grade 6 of the course, from its About the module: Connect", from: "subjects-course", shows: "Olympiad Maths, grade 6", run: (t) => t.v().hs.course.tiles[5].page() },
  // The check board connected, and its tasks on the sheet of a task from paper: a proposal to the author, the statement the module's text.
  { name: "board-home", title: "Home with the check board connected: its card", from: "subjects", shows: "Solved 0 of 11 · next, task 1", run: (t) => (t.v().hs.catOff[0].connect(), t.v().hs.nav[0].go()) },
  { name: "board", title: "A task of the check board on the sheet of a task from paper", from: "board-home", shows: "Task of the module", run: (t) => t.v().mods[1].open() },
  { name: "board-tasks", title: "The check board's tasks, from the counter", from: "board", shows: "Houses in a row", run: (t) => t.v().toggleTasks() },
  { name: "board-long", title: "A task of the check board whose statement is three lines", from: "board", shows: "2 albums and 5 notebooks", run: (t) => t.c.pickTask(2) },
  { name: "board-scale", title: "The statement chosen: its bar of scale, with no Recognise", from: "board-long", shows: "90%", run: (t) => t.c.setState({ tSel: true, tScale: 0.9 }) },
  { name: "board-ask", title: "The tutor's panel on a task of the check board", from: "board", shows: "by text or voice", run: (t) => t.v().openChat() },
  { name: "board-not-yet", title: "Not yet on a task of the check board, and the line marker", from: "board", shows: "Not yet", run: (t) => (t.ink(), t.v().check()) },
  { name: "board-correct", title: "Correct on a task of the check board, and Next task", from: "board-not-yet", shows: "Correct", run: (t) => t.v().check() },
  { name: "board-home-solved", title: "Home after a task of the check board was solved: its square green, the next task named", from: "board-correct", shows: "Solved 1 of 11 · next, task 2", run: (t) => t.c.back() },
  { name: "board-fixed", title: "Home, what the fixed set of the check board means, opened from its mark", from: "board-home", shows: "never change", run: (t) => t.v().mods[1].kindOpen() },
  { name: "board-dots", title: "Home, the legend of the check board's squares of tasks, the next task named", from: "board-home-solved", shows: "Task 2 · next", run: (t) => t.v().mods[1].dotsOpen() },
  // A task of the olympiad module on the same sheet, from Solve on its card: one at a time, as the engine picks it, the skill at the right. A proposal to the author.
  { name: "task-opening", title: "Solve pressed on Home, the task not there yet: the window of a task on its way", from: "home", shows: "Getting the task ready…", run: (t) => t.c.setState({ taskOpening: true }) },
  { name: "module-task", title: "A task of the olympiad module on the sheet of a task from paper", from: "home", shows: "Each line in the picture is a match", run: (t) => t.v().mods[0].solve() },
  { name: "module-task-options", title: "A task of the olympiad module, its answer options opened on the tracing paper", from: "module-task", shows: "13", run: (t) => t.v().tr.open() },
  { name: "module-task-option-checking", title: "An option tapped, checked by the key: chosen in a pulsing ring, no card of reading, the others taking no tap", from: "module-task-options", shows: "Checking your answer…", settle: false, run: (t) => t.v().tr.opts[0].pick() },
  { name: "module-task-option-wrong", title: "A wrong option tapped and checked: Not yet, the last answer — the option out of the band, the others reshuffled on a blue band under two pips", from: "module-task-options", shows: "One more try — the last one", run: (t) => t.v().tr.opts[0].pick() },
  { name: "module-task-option-correct", title: "The right option tapped on the last answer: Correct, the option green with a tick, the others faded", from: "module-task-option-wrong", shows: "You chose 10", run: (t) => opt(t, "10").pick() },
  { name: "module-task-option-used-up", title: "A second wrong option tapped: the answers used up, every option faded, Not this time and Next task, the key not shown", from: "module-task-option-wrong", shows: "This task will come back later", run: (t) => opt(t, "13").pick() },
  { name: "module-task-skill", title: "The skill pill: which tasks to solve", from: "module-task", shows: "Which tasks to solve?", run: (t) => t.v().skill.toggle() },
  { name: "module-task-own", title: "A skill of the learner's own chosen at the task", from: "module-task-skill", shows: "Matchstick puzzles", run: (t) => t.v().skill.m.groups[1].chips.find((c) => c.name === "Matchstick puzzles").pick() },
  { name: "module-task-hint", title: "Hint on a task of the olympiad module", from: "module-task", shows: "How many new ones", run: (t) => t.c.askHint() },
  { name: "module-task-not-yet", title: "Not yet on a task of the olympiad module: the line marker under its first line, once the rung's words came", from: "module-task", shows: "Tap the yellow marker for a hint", run: (t) => (lines(t, MODULE_WORK, MODULE_BELOW), t.v().check()) },
  { name: "module-task-correct", title: "Correct on a task of the olympiad module, and Next task", from: "module-task-not-yet", shows: "Correct", run: (t) => t.v().check() },
  {
    name: "module-task-reading",
    title: "A task of the olympiad module, the work being read",
    from: "module-task",
    shows: "Reading your work",
    settle: false,
    run: (t) => (t.ink(), t.v().check()),
  },
  {
    name: "module-task-reading-closer",
    title: "A task of the olympiad module, the work gone on to the next model: Looking more closely",
    from: "module-task",
    shows: "Looking more closely",
    settle: false,
    run: (t) => (t.ink(), t.v().check(), t.c.setState({ verdict: t.c.reading(2) })),
  },
  { name: "module-task-finding", title: "A task of the olympiad module, Not yet, the words and the box of the first mistake on their way", from: "module-task", shows: "The tutor is finding the place of the mistake", settle: false, run: (t) => (lines(t, MODULE_WORK, MODULE_BELOW), t.v().check(), untilFinding(t)) },
  { name: "module-task-marker", title: "A task of the olympiad module, the marker tapped: the pop-over, rung 1", from: "module-task-not-yet", shows: "Does each square really need 4 matches", run: (t) => t.v().lineMark[0].press() },
  { name: "module-task-more-writing", title: "A task of the olympiad module, More hint waiting for the rung's words", from: "module-task-marker", shows: "The tutor is writing", settle: false, run: (t) => pop(t).more() },
  { name: "module-task-marker-2", title: "A task of the olympiad module, More hint: rung 2", from: "module-task-marker", shows: "Is any match counted twice here?", run: (t) => pop(t).more() },
  { name: "module-task-rung", title: "A task of the olympiad module, Not yet, the tutor's panel opened: the rung's words and Explain differently in the marker's pop-over alone", from: "module-task-not-yet", shows: "Not yet Read: 12", run: (t) => t.c.openChat() },
  { name: "module-task-alt", title: "A task of the olympiad module, Explain differently in the pop-over", from: "module-task-marker", shows: "In other words", run: (t) => pop(t).alt() },
  // An AI key of the owner's own that gives no words: the module's own words of the rung, why, and Ask again.
  { name: "again-limit", title: "Words without the tutor's AI: the limit of the owner's own key is reached, and Ask again", from: "module-task", shows: "The spending limit set for your AI key is reached", run: (t) => (t.c.setState({ keyOut: { why: "limit" } }), lines(t, MODULE_WORK, MODULE_BELOW), t.v().check()) },
  { name: "again-limit-ru", title: "The same in Russian: the limit of the owner's own key is reached", from: "module-task", shows: "Достигнут предел трат", run: (t) => (t.c.setState({ keyOut: { why: "limit", lang: "ru" } }), lines(t, MODULE_WORK, MODULE_BELOW), t.v().check()) },
  { name: "again-refused", title: "Words without the tutor's AI: the provider refused the owner's own key, and Ask again", from: "module-task", shows: "The AI service didn’t accept your key", run: (t) => (t.c.setState({ keyOut: { why: "refused" } }), lines(t, MODULE_WORK, MODULE_BELOW), t.v().check()) },
  { name: "again-refused-ru", title: "The same in Russian: the provider refused the owner's own key", from: "module-task", shows: "Сервис ИИ не принял ваш ключ", run: (t) => (t.c.setState({ keyOut: { why: "refused", lang: "ru" } }), lines(t, MODULE_WORK, MODULE_BELOW), t.v().check()) },
  { name: "again-checks", title: "Words without the tutor's AI: the checks of own keys are used up, and Ask again", from: "module-task", shows: "You can try again today at 3:40 PM", run: (t) => (t.c.setState({ keyOut: { why: "checks" } }), lines(t, MODULE_WORK, MODULE_BELOW), t.v().check()) },
  { name: "again-checks-ru", title: "The same in Russian: the checks of own keys are used up", from: "module-task", shows: "Попробовать снова можно сегодня в 15:40", run: (t) => (t.c.setState({ keyOut: { why: "checks", lang: "ru" } }), lines(t, MODULE_WORK, MODULE_BELOW), t.v().check()) },
  { name: "again-writing", title: "Ask again pressed: the tutor writes where the reason stood", from: "again-limit", shows: "The tutor is writing", settle: false, run: (t) => t.v().acts.find((a) => a.label === "Ask again").go() },
  { name: "again-answered", title: "The tutor's words came: Explain differently back in its place", from: "again-limit", shows: "Does each square really need 4 matches", run: (t) => t.v().acts.find((a) => a.label === "Ask again").go() },
  { name: "again-marker", title: "More hint at the marker gave the module's own words: why, and Ask again in the pop-over", from: "module-task-marker", shows: "Count the matches standing up", run: (t) => (pop(t).more(), t.settle(), t.c.setState({ keyOut: { why: "limit" } })) },
  { name: "again-marker-ru", title: "The same in Russian: the pop-over", from: "module-task-marker", shows: "Спросить ещё раз", run: (t) => (pop(t).more(), t.settle(), t.c.setState({ keyOut: { why: "limit", lang: "ru" } })) },
  { name: "module-task-report", title: "A task of the olympiad module, Report a problem from the pop-over's flag", from: "module-task-marker", shows: "Send", run: (t) => pop(t).report() },
  { name: "module-task-full", title: "A task of the olympiad module, the tutor's sheet over the whole screen", from: "module-task-rung", shows: "Not yet Read: 12", run: (t) => t.v().toggleTutorFull() },
  { name: "module-task-quota", title: "A task of the olympiad module, the tutor's time used up: Check reads no work", from: "module-task", shows: "the platform’s AI checks no work", run: (t) => (t.c.setState({ quotaOut: true }), t.ink(), t.v().check()) },
  { name: "module-choice", title: "A task with a choice: its options behind their button on the tracing paper", from: "module-task-correct", shows: "Which month will it be in 2 months?", run: (t) => t.v().next() },
  { name: "module-choice-empty", title: "Check with no option chosen", from: "module-choice", shows: "Choose an answer first", run: (t) => t.v().check() },
  { name: "module-choice-wrong", title: "A wrong option: Not yet, the last answer", from: "module-choice", shows: "Answer removed December", run: (t) => (t.v().tr.open(), t.v().tr.opts[0].pick()) },
  { name: "module-choice-correct", title: "The right option on the last answer: Correct", from: "module-choice-wrong", shows: "You chose January", run: (t) => opt(t, "January").pick() },
  { name: "module-long", title: "A task whose statement is three lines, with its picture", from: "module-choice-correct", shows: "How many dots are there in row 10", run: (t) => t.v().next() },
  { name: "solve-kept", title: "A page from the solving history, its work kept", from: "home-pages", shows: "1 / ", run: (t) => t.v().pages[0].open() },
  { name: "legal-access", title: "The page Accessibility", from: "home-help", shows: "WCAG 2.2", run: (t) => t.v().openAccess() },
  { name: "map", title: "The skill map of a module", from: "subjects", shows: "Enumeration", run: (t) => t.v().hs.catOn[0].map() },
  { name: "map-skill", title: "The skill map, a skill chosen: its chain lit", from: "map", shows: "EXAMPLE TASK · 1 OF 3", run: (t) => t.v().hs.map.nodes.find((n) => n.name === "Enumeration").pick() },
  { name: "map-skill-locked", title: "The skill map, a locked skill chosen: what it waits for", from: "map", shows: "Nine coins look the same", run: (t) => t.v().hs.map.nodes.find((n) => n.name === "Weighing and pouring").pick() },
  { name: "map-skill-examples-loading", title: "The skill map, a skill chosen while its examples' pictures load", from: "map-skill", shows: "Loading the example", run: (t) => t.c.setState({ mapExLoading: true }) },
  { name: "map-modules", title: "The skill map, the module chosen", from: "map", shows: "Connected modules", run: (t) => t.v().hs.toggleMods() },

  // The cognitive map, a profile across its modules by areas: the place of its own in the row of places, CognitiveMap.dc.html drawn
  // inside Main.dc.html. Its tab Skills is the brief of draft/cognitive-map-skills/ — four modules of exact sciences, stage 4 by the
  // board's switch cogStage —, its other tabs the brief of draft/cognitive-map/. A proposal to the author.
  { name: "cog", desktop: true, title: "The cognitive map, Skills: its line, the tabs, Next and ?, the goal's bar with its level and day, and the four abilities, a row each, the highest first, each its step, its chip of the month and the bar of four steps", from: "home", shows: "58 of 100 · until 3 January", run: (t) => t.v().hs.nav[2].go() },
  { name: "cog-loading", desktop: true, title: "The cognitive map while it is read: the goal's bar and the abilities' rows as shapes", from: "cog", shows: "Loading the cognitive map", run: (t) => t.c.setState({ cogLoading: true }) },
  { name: "cog-ability", desktop: true, title: "The cognitive map, an ability's window: its level by module, the shares at the first try and with a hint, its strongest and hardest skill, and ★ Make it the goal instead", from: "cog", shows: "★ Make it the goal instead", run: (t) => abRow(t, "Logic and reasoning").pick() },
  { name: "cog-ability-goal", desktop: true, title: "The cognitive map, the window of the goal's ability: a new ability's level, its hardest skill's trap, and Remove the goal", from: "cog", shows: "counts the repeats one too many", run: (t) => abRow(t, "Strategy").pick() },
  { name: "cog-ability-confident", desktop: true, title: "The cognitive map, the window of an ability at Mastery already: no goal's button, and why", from: "cog", shows: "At “Mastery” already: a goal here would be reached at once.", run: (t) => abRow(t, "Numbers and counting").pick() },
  { name: "cog-skills", desktop: true, title: "The cognitive map, an ability's skills from its window: by module, each its state, a tap to its module's skill map", from: "cog-ability", shows: "Skills: 8 of 19 mastered", run: (t) => t.vals("CognitiveMap").ap.openSkills() },
  { name: "cog-skills-map", title: "A skill of an ability's sheet tapped: its module's skill map", from: "cog-skills", shows: "FROM OTHER MODULES", run: (t) => t.vals("CognitiveMap").sh.mods[0].skills[0].go() },
  { name: "cog-filter", desktop: true, title: "The cognitive map, the filter of modules open: All modules, then each module with its tasks", from: "cog", shows: "All modules", run: (t) => t.vals("CognitiveMap").f.toggle() },
  {
    name: "cog-filter-two", desktop: true,
    title: "The cognitive map, two modules chosen, Visual geometry and Algorithmics, the list open: the numbers of those alone, the ability with no task in them gone and named nowhere",
    from: "cog-filter",
    shows: "Modules: 2 of 4",
    run: (t) => {
      t.vals("CognitiveMap").f.mods[1].toggle();
      t.settle();
      t.vals("CognitiveMap").f.mods[2].toggle();
    },
  },
  { name: "cog-filter-one", desktop: true, title: "The cognitive map, Olympiad maths alone chosen, the list closed: its three abilities, one lower than a month ago, the button its name", from: "cog-filter", shows: "3 abilities across 1 module of 4", run: (t) => (t.vals("CognitiveMap").f.mods[0].toggle(), t.settle(), t.vals("CognitiveMap").closePop()) },
  // The modules connected one by one, by the board's switch: the first alone, with no filter; then a module new to an ability.
  { name: "cog-one", desktop: true, title: "The cognitive map of a profile with one module: no filter, its abilities' skills mastered in place of the modules, an ability with few data", from: "cog", shows: "few data — 14 tasks", run: (t) => t.c.setState({ cogStage: 1 }) },
  { name: "cog-new", desktop: true, title: "The cognitive map of a profile with three modules: Strategy a new ability, no goal", from: "cog", shows: "new ability", run: (t) => t.c.setState({ cogStage: 3 }) },
  // ★ of a window: the server's answer awaited — the cover at once, the window after 0.3 s, the timer that saves the goal waiting.
  { name: "cog-goal-saving", desktop: true, title: "The cognitive map, ★ Make it the goal instead tapped: the window over the screen while the goal is saved", from: "cog-ability", shows: "Saving the goal…", settle: false, run: (t) => (t.vals("CognitiveMap").ap.goalGo(), t.tick()) },
  { name: "cog-goal", desktop: true, title: "The cognitive map, the goal saved: Logic and reasoning in the bar, its row's star, Strategy's end in the bell", from: "cog-ability", shows: "75 of 100 · until 3 January", run: (t) => t.vals("CognitiveMap").ap.goalGo() },
  { name: "cog-goal-none", desktop: true, title: "The cognitive map, Remove the goal in the bar: no goal, the tutor leads every subject evenly", from: "cog", shows: "No goal — the tutor leads every subject evenly.", run: (t) => t.vals("CognitiveMap").removeGoal() },
  { name: "cog-legend", desktop: true, title: "The cognitive map, the legend from ? on Skills: the four steps of the level, the green and the red end of the month, a pale part and the tags", from: "cog", shows: "A pale part: a module with fewer than 15 tasks yet", run: (t) => t.vals("CognitiveMap").toggleLegend() },
  { name: "cog-next", desktop: true, title: "The cognitive map, Next: the first five skills toward the goal, each with its module, the rule of two tasks of three, and Start", from: "cog", shows: "Two tasks of three lead to the goal", run: (t) => t.vals("CognitiveMap").toggleNext() },
  // Next opened while PreviewGoal is read, once it has failed, and empty: the profile's preview as api gives it, which no tap of the mockup makes.
  { name: "cog-next-loading", desktop: true, title: "The cognitive map, Next while its preview is read: its rows as shapes, Start and its note standing", from: "cog", shows: "Next from the tutor", run: (t) => (t.comp("CognitiveMap").setState({ pv: "busy" }), t.vals("CognitiveMap").toggleNext()) },
  { name: "cog-next-error", desktop: true, title: "The cognitive map, Next whose preview failed: the failure and Try again in the list's place", from: "cog", shows: "No connection.", run: (t) => (t.comp("CognitiveMap").setState({ pv: "failed" }), t.vals("CognitiveMap").toggleNext()) },
  { name: "cog-next-empty", desktop: true, title: "The cognitive map, Next with the goal and an empty preview: nothing leads to the goal now", from: "cog", shows: "No skill leads to the goal now", run: (t) => (t.comp("CognitiveMap").setState({ pv: "empty" }), t.vals("CognitiveMap").toggleNext()) },
  // Start pressed and the engine chose nothing, by the board's switch: no task, and Skills says so.
  {
    name: "cog-next-nothing", desktop: true,
    title: "The cognitive map, Start of Next and the engine chose nothing: there is nothing more to offer, over the abilities",
    from: "cog",
    shows: "There is nothing more to offer for now.",
    run: (t) => {
      t.c.setState({ cogNothing: true });
      t.vals("CognitiveMap").toggleNext();
      t.vals("CognitiveMap").start();
    },
  },
  { name: "cog-next-none", desktop: true, title: "The cognitive map with no goal, Next: no list, Start and its note", from: "cog-goal-none", shows: "Start chooses across all modules.", run: (t) => t.vals("CognitiveMap").toggleNext() },
  // The bell: a line for each goal of the board's ends, by its latest — reached, nothing left, removed, its month over —, the earlier ones folded;
  // a line removed, all removed, and the bar that gives them back.
  { name: "cog-bell", desktop: true, title: "The cognitive map, the bell: Documents, then Goals, a line for each goal with how it last ended and the day, newest first, the earlier ends behind 3 more", from: "cog", shows: "Removed: nothing is left to do · 29 November", run: (t) => (t.c.setState({ cogEnds: 7 }), t.v().hs.toggleBell()) },
  { name: "cog-bell-more", desktop: true, title: "The bell, 3 more of a goal unfolded: its earlier ends, each with its day and time", from: "cog-bell", shows: "27 November, 18:31", run: (t) => t.v().hs.bellGoals[0].toggleMore() },
  { name: "cog-bell-removed", desktop: true, title: "The bell, a goal's line removed by its ×: the bar Notification removed, with Undo", from: "cog-bell", shows: "Notification removed", run: (t) => t.v().hs.bellGoals[1].remove() },
  { name: "cog-bell-cleared", desktop: true, title: "The bell, all removed by the trash of the heading: Nothing new yet, and the bar Notifications removed, with Undo", from: "cog-bell", shows: "Notifications removed", run: (t) => t.v().hs.bellClear() },
  { name: "home-bell-goal", title: "Home with a goal's end not yet seen: the bell's red dot, then its line", from: "home", shows: "Reached · 30 November", run: (t) => (t.c.setState({ cogEnds: 1, bellSeen: ["privacy-3"] }), t.v().hs.toggleBell()) },
  { name: "home-bell-child", title: "The owner's Home, the bell: two goals of the children that ended, each with the way to set a new one", from: "who-2", shows: "Comet · Numbers and counting", run: (t) => (t.v().profiles.find((p) => p.owner).pick(), whoPin(t), t.settle(), t.c.setState({ bellNone: true, kidEnds: KID_ENDS }), t.v().hs.toggleBell()) },
  { name: "home-bell-child-ru", title: "The same in Russian", from: "home-bell-child", shows: "Comet · Числа и счёт", run: (t) => t.c.setState({ helpLang: "ru" }) },
  { name: "cog-bell-open", title: "The cognitive map opened by a goal's line of the bell", from: "home-bell-goal", shows: "58 of 100 · until 3 January", run: (t) => t.v().hs.bellGoals[0].open() },
  {
    name: "cog-progress", desktop: true,
    title: "The cognitive map, Progress: the week bar, the chart of the skills mastered by week and the map of this week, a row per area",
    from: "cog",
    shows: "“Strategy” is the goal from this week.",
    run: (t) => t.vals("CognitiveMap").tabs[1].go(),
  },
  {
    name: "cog-progress-week", desktop: true,
    title: "The cognitive map, Progress: week 9 chosen by the slider and Creativity tapped — the map of that week, the chart's cursor and its area in blue",
    from: "cog-progress",
    shows: "+2 this week",
    run: (t) => {
      t.vals("CognitiveMap").h.onWeek({ target: { value: "9" } });
      t.vals("CognitiveMap").h.rows.find((r) => r.name === "Creativity").pick();
    },
  },
  // A week in which nothing was mastered: its words in place of the count and the names, no cell ringed.
  { name: "cog-progress-quiet", desktop: true, title: "The cognitive map, Progress: week 11, in which nothing was mastered — nothing new this week, and no cell ringed", from: "cog-progress", shows: "Nothing new this week", run: (t) => t.vals("CognitiveMap").h.prev() },
  // Play from week 5: the timer of the next week waits, so that a snapshot shows the week and Pause.
  {
    name: "cog-progress-playing", desktop: true,
    title: "The cognitive map, Progress while Play by week plays from week 5: Pause, and the week it is at",
    from: "cog-progress",
    shows: "Pause",
    settle: false,
    run: (t) => {
      t.vals("CognitiveMap").h.onWeek({ target: { value: "5" } });
      t.vals("CognitiveMap").h.togglePlay();
    },
  },
  // Progress opened, its history being worked out: the timer that ends it waits, so that a snapshot shows the shapes.
  { name: "cog-progress-loading", desktop: true, title: "The cognitive map, Progress while its history is worked out: its shapes", from: "cog", shows: "Working out the history", settle: false, run: (t) => t.vals("CognitiveMap").tabs[1].go() },
  // The history not read: its failure in place of it, the head, the goal and Next standing.
  { name: "cog-progress-error", desktop: true, title: "The cognitive map, Progress whose history was not read: No connection. and Try again in its place", from: "cog", shows: "No connection.", run: (t) => (t.comp("CognitiveMap").setState({ hist: "failed" }), t.vals("CognitiveMap").tabs[1].go()) },
  { name: "cog-progress-empty", desktop: true, title: "The cognitive map, Progress of a profile younger than a week: no history yet, its line, goal and map its own", from: "cog-progress", shows: "No history yet", run: (t) => t.c.setState({ cogFresh: true }) },
  { name: "cog-fresh", desktop: true, title: "The cognitive map of a profile younger than a week, Open Skills from Progress: its first module's abilities, few data each, a new ability, no goal", from: "cog-progress-empty", shows: "few data — 6 tasks", run: (t) => t.vals("CognitiveMap").h.toSkills() },
  // A skill not assessed, whose tasks give no verdict, by the board's switch: a new skill of Drawing, so that no count of the map changes.
  { name: "cog-not-assessed", desktop: true, title: "The cognitive map, Progress with a skill not assessed: its cell white in its frame, counted in no heading and no line", from: "cog-progress", shows: "23 of 63 mastered · +4 this month · 5 due for review", run: (t) => t.c.setState({ cogUnassessed: true }) },
  { name: "cog-not-assessed-legend", desktop: true, title: "The cognitive map, Progress with a skill not assessed, the legend from ?: Not assessed after the states", from: "cog-not-assessed", shows: "Not assessed", run: (t) => t.vals("CognitiveMap").toggleLegend() },
  // Portrait as app builds it first: the five indicators, with no letter and nothing in its place.
  { name: "cog-portrait", desktop: true, title: "The cognitive map, Portrait: the five indicators, each its value, sparkline and change over the month", from: "cog", shows: "about 25 minutes a day", run: (t) => t.vals("CognitiveMap").tabs[2].go() },
  // Portrait opened, being read: the timer that ends it waits, so that a snapshot shows the shapes.
  { name: "cog-portrait-loading", desktop: true, title: "The cognitive map, Portrait while it is read: the indicators' shapes", from: "cog", shows: "Reading the portrait", settle: false, run: (t) => t.vals("CognitiveMap").tabs[2].go() },
  { name: "cog-portrait-empty", desktop: true, title: "The cognitive map, Portrait of a profile younger than a week: its own indicators, the days this week, no sparkline and no change", from: "cog-portrait", shows: "3 days this week", run: (t) => t.c.setState({ cogFresh: true }) },
  // A profile of 17 days, by the board's switch: its window and history shorter, no change over a month.
  { name: "cog-portrait-young", desktop: true, title: "The cognitive map, Portrait of a profile of 17 days: the days a week by its window, sparklines over its three weeks, no change over a month", from: "cog-portrait", shows: "since 17 November", run: (t) => t.c.setState({ cogYoung: true }) },
  // The indicators not read: their failure in their place, the head, the goal and Next standing.
  { name: "cog-portrait-error", desktop: true, title: "The cognitive map, Portrait whose indicators were not read: No connection. and Try again in their place", from: "cog", shows: "No connection.", run: (t) => (t.comp("CognitiveMap").setState({ port: "failed" }), t.vals("CognitiveMap").tabs[2].go()) },
  // The tutor's letter, which app does not build yet, by the board's switch: the states of the letter.
  {
    name: "cog-portrait-letter", desktop: true,
    title: "The cognitive map, Portrait with the tutor's letter: the indicators, December's letter, written on 1 December, with its actions, and the books to read",
    from: "cog",
    shows: "Written by AI on 1 December, from 46 tasks · may be wrong — something is wrong here",
    run: (t) => (t.c.setState({ cogLetters: true }), t.vals("CognitiveMap").tabs[2].go()),
  },
  // The letter's portrait opened, being read, and its letter being written on Refresh: the timer that ends each waits, so that a snapshot shows the shapes.
  { name: "cog-portrait-letter-loading", desktop: true, title: "The cognitive map, Portrait with the tutor's letter while it is read: its shapes", from: "cog", shows: "Reading the portrait", settle: false, run: (t) => (t.c.setState({ cogLetters: true }), t.vals("CognitiveMap").tabs[2].go()) },
  { name: "cog-portrait-writing", desktop: true, title: "The cognitive map, Portrait on Refresh: the indicators stand, the letter and the books its shapes while the tutor writes", from: "cog-portrait-letter", shows: "The tutor is writing the letter anew…", settle: false, run: (t) => t.vals("CognitiveMap").p.refresh() },
  // What GetPortraitLetter gives, which no tap of the mockup makes, set on the map before Portrait opens: the month's letter due,
  // a cause of closed, the AI closed with no letter, a writing that fails, a profile with few tasks, a letter with no books.
  {
    name: "cog-portrait-letter-month", desktop: true,
    title: "The cognitive map, Portrait opened for the first time in December, its last letter November's: the indicators read, December's letter being written in its place",
    from: "cog",
    shows: "The tutor is writing December’s letter…",
    settle: false,
    run: (t) => {
      // The board drawn with the letter first, so that the map has it before Portrait opens.
      t.c.setState({ cogLetters: true });
      t.settle();
      t.comp("CognitiveMap").setState({ lt: "nov", due: true });
      t.vals("CognitiveMap").tabs[2].go();
      // The reading ends, as its timer would, and the writing it begins is held for the snapshot.
      t.comp("CognitiveMap").portraitRead();
    },
  },
  { name: "cog-portrait-letter-no-tasks", desktop: true, title: "The cognitive map, December's letter written on opening: Refresh shut, no new tasks since it", from: "cog-portrait-letter-month", shows: "No new tasks since this letter: Refresh opens once a new task is done.", run: (t) => t.settle() },
  { name: "cog-portrait-letter-today", desktop: true, title: "The cognitive map, the letter written today and tasks done since: Refresh shut till tomorrow", from: "cog", shows: "The letter was written today: Refresh opens again tomorrow.", run: (t) => (t.c.setState({ cogLetters: true }), t.comp("CognitiveMap").setState({ lt: "now", cause: "today" }), t.vals("CognitiveMap").tabs[2].go()) },
  { name: "cog-portrait-letter-quota", desktop: true, title: "The cognitive map, the tutor's time used up: the letter stands, Refresh shut till the next family day", from: "cog", shows: "Today’s tutor time is used up: Refresh opens tomorrow at 08:00.", run: (t) => (t.c.setState({ cogLetters: true }), t.comp("CognitiveMap").setState({ cause: "quota" }), t.vals("CognitiveMap").tabs[2].go()) },
  { name: "cog-portrait-letter-no-ai", desktop: true, title: "The cognitive map, no letter yet and the tutor's time used up: in its place, that the letter needs the tutor's AI", from: "cog", shows: "The letter needs the tutor’s AI", run: (t) => (t.c.setState({ cogLetters: true }), t.comp("CognitiveMap").setState({ lt: null, cause: "quota" }), t.vals("CognitiveMap").tabs[2].go()) },
  { name: "cog-portrait-letter-failed", desktop: true, title: "The cognitive map, Refresh whose writing the tutor could not do: the letter stands, the failure and Try again at the card's bottom", from: "cog-portrait-letter", shows: "The tutor can’t answer right now.", run: (t) => (t.comp("CognitiveMap").setState({ fail: "outcome" }), t.vals("CognitiveMap").p.refresh()) },
  { name: "cog-portrait-letter-failed-none", desktop: true, title: "The cognitive map, the first letter's writing failed with no connection: in its place, the failure and Try again", from: "cog", shows: "No connection.", run: (t) => (t.c.setState({ cogLetters: true }), t.comp("CognitiveMap").setState({ lt: null, due: true, fail: "net" }), t.vals("CognitiveMap").tabs[2].go()) },
  { name: "cog-portrait-letter-empty", desktop: true, title: "The cognitive map, Portrait with the tutor's letter of a profile younger than 28 days: its own indicators, no portrait yet", from: "cog-portrait-letter", shows: "No portrait yet", run: (t) => t.c.setState({ cogFresh: true }) },
  { name: "cog-portrait-letter-thin", desktop: true, title: "The cognitive map, Portrait of a profile older than 28 days with 7 tasks in them and no letter yet: its own indicators, no portrait yet", from: "cog", shows: "1 in 7 tasks", run: (t) => (t.c.setState({ cogLetters: true }), t.comp("CognitiveMap").setState({ lt: null, cause: "portrait" }), t.vals("CognitiveMap").tabs[2].go()) },
  { name: "cog-portrait-letter-thin-kept", desktop: true, title: "The cognitive map, Portrait of a profile with 7 tasks in its 28 days that had a letter: November's letter stands, Refresh shut, and why", from: "cog", shows: "Refresh needs 10 tasks in the last 4 weeks.", run: (t) => (t.c.setState({ cogLetters: true }), t.comp("CognitiveMap").setState({ lt: "nov", cause: "portrait" }), t.vals("CognitiveMap").tabs[2].go()) },
  { name: "cog-portrait-letter-no-books", desktop: true, title: "The cognitive map, a letter with no books: the letter across the card, no What to read", from: "cog", shows: "Written by AI on 1 December", run: (t) => (t.c.setState({ cogLetters: true }), t.comp("CognitiveMap").setState({ books: 0 }), t.vals("CognitiveMap").tabs[2].go()) },
  { name: "cog-portrait-report", desktop: true, title: "The cognitive map, something is wrong here under the letter: the form Report a problem with the letter's words", from: "cog-portrait-letter", shows: "Report a problem with these words", run: (t) => t.vals("CognitiveMap").p.report() },
  // A profile with no subject connected, by the board's switch alone: the map's title and the way to Subjects.
  { name: "cog-empty", desktop: true, title: "The cognitive map of a profile with no subject: no subjects yet, and Open Subjects", from: "cog", shows: "No subjects yet", run: (t) => t.c.setState({ cogNone: true }) },
  { name: "cog-none", desktop: true, title: "The cognitive map of a profile whose subjects connected have nothing on it: no skills on the map yet, and Open Subjects", from: "cog", shows: "No skills on the map yet", run: (t) => t.c.setState({ cogNone: true, cogConnected: true }) },
  // Start of Next: a task the engine chose toward the goal, its area on the sign over the task.
  { name: "goal-task", title: "A task begun by Start of the cognitive map's Next, toward the goal: To the goal and its area on the sign over the task", from: "cog-next", shows: "To the goal · Strategy", run: (t) => t.vals("CognitiveMap").start() },
  // Back to the map from that task, still open, and Start of Next again: the question before the choice closes it.
  {
    name: "cog-next-close", desktop: true,
    title: "Back to the map from a task begun there, and Start of Next: Start a new task?, as the task begun closes",
    from: "goal-task",
    shows: "The task you began closes, and you can’t go back to it.",
    run: (t) => {
      t.c.back();
      t.settle();
      t.vals("CognitiveMap").toggleNext();
      t.vals("CognitiveMap").start();
    },
  },
  // Back to the map from that task, still open, and Review of the letter: the same question.
  {
    name: "cog-review-close", desktop: true,
    title: "Back to the map from a task begun there, and Review of the letter: Start a new task?, as the task begun closes",
    from: "goal-task",
    shows: "Start a new task?",
    run: (t) => {
      t.c.back();
      t.settle();
      t.c.setState({ cogLetters: true });
      t.vals("CognitiveMap").tabs[2].go();
      t.settle();
      t.vals("CognitiveMap").p.review.go();
    },
  },

  // A lesson of olympiad maths: the explanation and the worked example.
  { name: "lesson", title: "A lesson, the explanation", from: "home", shows: "Patterns that grow", run: lesson(OLYMPIAD) },
  { name: "lesson-segments", title: "A lesson, its segments", from: "lesson", shows: "Not open yet", run: (t) => t.les().toggleSegs() },
  { name: "example", title: "A worked example", from: "lesson", shows: "Squares of matches", run: cont },
  {
    name: "example-demo",
    title: "A worked example, its parts shown",
    from: "example",
    shows: "Answer: 19 matches.",
    run: (t) => {
      for (let i = 0; i < 4; i++) t.les().demoNext();
    },
  },
  {
    name: "lesson-end",
    title: "Lesson complete",
    from: "example-demo",
    shows: "Lesson complete",
    run: (t) => cont(t),
  },

  // The interactive lesson on the sheet, grade 1 of the course "Olympiad Maths": six stages, the tutor's panel neutral.
  { name: "home-course-signs", title: "Home, the course's card on grade 1: its lesson Find it by its signs, open", from: "home", shows: "Find it by its signs", run: toSigns },
  { name: "signs-riddle", title: "The lesson on the sheet, Riddle: the Bips, the not-Bips and five cards to guess among, in one panel of the widget", from: "home-course-signs", shows: "Which of the five is a Bip?", run: (t) => t.v().mods[0].open() },
  { name: "signs-riddle-picked", title: "Riddle, a card tapped: my pick, kept with no score, and Next", from: "signs-riddle", shows: "You chose E.", run: (t) => sg(t).W.cards.find((c) => c.id === "E").pick() },
  { name: "signs-stages", title: "The lesson's stages from the line under its title: what each asks and its minutes, a stage passed and the current one opened afresh, one after it shut, and For the grown-up at their foot", from: "signs-riddle-picked", shows: "The stages of the lesson", run: (t) => (next(t), sg(t).v.toggleStages()) },
  { name: "signs-adult", title: "For the grown-up, from the foot of the stages: the adult's card by its parts, the class's signals, the link to the memo, in the place of the stages", from: "signs-stages", shows: "How to spot such a task", run: (t) => sg(t).v.openAdult() },
  { name: "signs-empty", title: "Key, step 1, Check on an empty sheet: what to mark, the dotted lines under the two signs, and nothing checked", from: "signs-riddle-picked", shows: "First mark the words of the question", run: (t) => (next(t), check(t)) },
  { name: "signs-key-1-lit", title: "Key, step 1 of 4, Notice: a wave over horns — the word under the marker as soon as the stroke lands, its dotted line gone, no hat's still there, no verdict yet", from: "signs-riddle-picked", shows: "Underline or circle the two signs in the question.", run: (t) => (next(t), draw(t, [["wave", "horns"]])) },
  { name: "signs-key-1-miss", title: "Key, step 1 of 4, Notice: a tap on a card, off the words — no stroke, the line Off the words and the paper framed, no verdict and no mistake", from: "signs-riddle-picked", shows: "Mark a word of the question with the pen", run: (t) => (next(t), offWords(t)) },
  { name: "signs-key-1-right", title: "Key, step 1 of 4, Notice: a wave over horns and a ring round no hat with its question mark, both under the marker, Correct, and Next step", from: "signs-key-1-lit", shows: "Two signs to check on every card.", run: (t) => (draw(t, [["ring", "no-hat"]]), check(t)) },
  { name: "signs-key-2-not-yet", title: "Key, step 2, Try: the question clean, horns and no hat under the marker; A, with horns, and C tapped, each faded under a red cross — Not yet, its words, a ring round A alone", from: "signs-key-1-right", shows: "A has horns. Tap only the ones without horns.", run: (t) => (next(t), tap(t, "A", "C"), check(t)) },
  { name: "signs-key-2-hint", title: "Key, step 2, Hint before a verdict: the question clean, its signs under the marker; the leading question, and the tutor shows card A on the widget by show", from: "signs-key-1-right", shows: "Point at each card and ask: horns?", run: (t) => (next(t), sg(t).v.askHint()) },
  {
    name: "signs-key-3-trap",
    title: "Key, step 3, Conclude: C and D fixed by step 2, E tapped, A with its hat left — the trap on the step's chip, its words, and no ring",
    from: "signs-key-1-right",
    shows: "A has horns — and a hat as well.",
    run: (t) => {
      next(t);
      tap(t, "C", "D");
      check(t);
      next(t);
      tap(t, "E");
      check(t);
    },
  },
  {
    name: "signs-key-3-right",
    title: "Key, step 3: C and D fixed by step 2, A and E tapped, Correct, and the program's green ring round B, the one left",
    from: "signs-key-1-right",
    shows: "Only B: horns, and no hat.",
    run: (t) => {
      next(t);
      tap(t, "C", "D");
      check(t);
      next(t);
      tap(t, "A", "E");
      check(t);
    },
  },
  { name: "signs-key-4-not-yet", title: "Key, step 4, Record: the table of signs under the cards filled in by taps, ✓ green and ✗ red, a cell wrong — its row's question and its ring", from: "signs-key-3-right", shows: "Row A: is A without a hat?", run: (t) => (next(t), table(t, { wrong: ["A-no-hat"] }), check(t)) },
  { name: "signs-key-4-empty", title: "Key, step 4: a cell left untapped — Not yet, Some cells are still empty, and no ring", from: "signs-key-3-right", shows: "Some cells are still empty.", run: (t) => (next(t), table(t, { empty: ["D-no-hat"] }), check(t)) },
  { name: "signs-key-4-right", title: "Key, step 4: every cell tapped to ✓ or ✗, Correct", from: "signs-key-3-right", shows: "A table keeps the second sign from slipping away.", run: (t) => (next(t), table(t), check(t)) },
  { name: "signs-fork-trap", title: "Fork: A, B and the spotted card with one eye, C, tapped, each in the program's green ring — Not yet, the chip Trap alone, with no row of steps, its words, and a ring round C", from: "signs-key-4-right", shows: "C has spots — but does it have two eyes?", run: (t) => (next(t), tap(t, "A", "B", "C"), check(t)) },
  { name: "signs-fork-right", title: "Fork: A and B, both with spots and two eyes, tapped into the program's green rings, Correct", from: "signs-key-4-right", shows: "Each has both signs.", run: (t) => (next(t), tap(t, "A", "C", "B", "C"), check(t)) },
  { name: "signs-solo", title: "On your own, task 3 of 4: the task's cards on the sheet, the pen for the work, the round blue button for the answer", from: "signs-fork-right", shows: "The answer goes in the blue button.", run: next },
  { name: "signs-solo-options", title: "On your own: the pairs crossed out, the options A–E opened from the blue button", from: "signs-solo", shows: "Task 3 of 4", run: (t) => (draw(t, out("A", "E", "B", "C")), sg(t).v.toggleOpts()) },
  { name: "signs-solo-wrong", title: "On your own, a wrong option tapped: Not yet by the key and the trap's words, the last answer — the option out of the row, named struck out in the panel, the others reshuffled on a blue band under two pips; the strokes sent, the marker under the row of cards, its pop-over with the first rung", from: "signs-solo-options", shows: "One more try — the last one", run: (t) => { sg(t).v.opts[0].pick(); t.settle(); sg(t).v.marks[0].press(); } },
  { name: "signs-solo-used-up", title: "On your own, a second wrong option tapped: the answers used up, every option faded, Not this time, and the lesson goes on as after a correct answer", from: "signs-solo-wrong", shows: "This task will come back later", run: (t) => sopt(t, "B").pick() },
  { name: "signs-solo-right", title: "On your own, the right option tapped on the last answer: Correct, the option green", from: "signs-solo-wrong", shows: "D has three legs", run: (t) => sopt(t, "D").pick() },
  { name: "signs-solo-4", title: "On your own, task 4 of 4: the legs of five creatures, the work written line by line, the first mistake in its second line", from: "signs-solo-right", shows: "Task 4 of 4", run: (t) => (next(t), legs(t)) },
  { name: "signs-solo-4-finding", title: "Task 4, the option 17 tapped: Not yet by the key at once, the strokes sent, the tutor finding the place of the mistake", from: "signs-solo-4", shows: "is finding the place of the mistake", settle: false, run: (t) => (sg(t).v.toggleOpts(), sg(t).v.opts[0].pick()) },
  { name: "signs-solo-4-marker", title: "Task 4: the marker under the whole line of the first mistake, 3 + 3 = 5", from: "signs-solo-4-finding", shows: "Tap the yellow marker for a hint", run: (t) => t.settle() },
  { name: "signs-solo-4-pop", title: "Task 4, the marker tapped: its pop-over, the first rung, the ladder's dots, Explain differently and More hint", from: "signs-solo-4-marker", shows: "How many legs do two creatures with 3 legs have?", run: (t) => sg(t).v.marks[0].press() },
  { name: "signs-solo-4-more-writing", title: "Task 4, More hint awaited: the tutor's sign of writing in the pop-over, its buttons off, the marker in place", from: "signs-solo-4-pop", shows: "The tutor is writing…", settle: false, run: (t) => sg(t).v.pop.more() },
  { name: "signs-solo-4-more", title: "Task 4, More hint: the second rung with no new wrong answer, two dots of three", from: "signs-solo-4-more-writing", shows: "3, and 3 more", run: (t) => t.settle() },
  { name: "signs-solo-4-check", title: "Task 4, the way of writing: Check reads the answer the work ends with — Not yet, and the marker under the same line", from: "signs-solo-4", shows: "Read: 17", run: (t) => sg(t).v.primary() },
  { name: "signs-recognize-wrong", title: "Recognize: three cards of tasks, the wrong one tapped — Not yet, what class it is", from: "signs-solo-4-more", shows: "Counting in a picture", run: (t) => (sopt(t, "18").pick(), next(t), sg(t).W.tasks[0].pick()) },
  { name: "signs-recognize-right", title: "Recognize: the task of today's class tapped — Correct, and the signals of the class under the cards", from: "signs-recognize-wrong", shows: "Signs of the class", run: (t) => sg(t).W.tasks[1].pick() },
  { name: "signs-box", title: "Box: the Bips again, the card tapped in Riddle tagged at the start, the five cards under A to E taking a tap and the clue none", from: "signs-recognize-right", shows: "Bips again!", run: next },
  { name: "signs-box-not-yet", title: "Box: A, B and the Bip, C, tapped, each faded under a red cross — Not yet, C's words, and a ring round C", from: "signs-box", shows: "C has stripes and two eyes — like every Bip. Is it out?", run: (t) => (tap(t, "A", "B", "C"), check(t)) },
  { name: "signs-box-right", title: "Box: the not-Bips tapped out, Correct, and the program's green ring round C, the one left; why it is a Bip chosen, or the grown-up told", from: "signs-box", shows: "stripes and two eyes, checked one at a time", run: (t) => (tap(t, "A", "B", "D", "E"), check(t), sg(t).v.choices[1].pick()) },
  { name: "signs-end", title: "The lesson complete over the whole screen: the sky with the six stages ticked, the technique rising out of the box, what it does on the box's front, and Back to Home", from: "signs-box-right", shows: "In your box of techniques", run: next },
  { name: "signs-end-stages", title: "The stages from the line of the end: each ticked, a list with no action, the way to go through one again, and For the grown-up", from: "signs-end", shows: "repeat the lesson from the lessons of its module", run: (t) => sg(t).v.toggleStages() },
  { name: "signs-end-adult", title: "For the grown-up from the stages of the end: the adult's card over the end, with the game and the praise for after the lesson", from: "signs-end-stages", shows: "How to praise", run: (t) => sg(t).v.openAdult() },

  // Take from my paper, the main feature of the app, open to every profile: the camera, the tasks the AI
  // found on the page and one framed by hand, each picked task on a clean sheet under its crop, Check by the key.
  { name: "camera", title: "The camera of the paper flow", from: "home", shows: "Worksheet", run: (t) => t.v().openCamera() },
  { name: "pick", title: "The tasks the AI found on the page, every one picked", from: "camera", shows: "5 tasks found", run: (t) => t.v().capture() },
  // The page while the finding runs: no frame yet, a line sweeping it with its glow the same above and below.
  { name: "pick-file", title: "A page from a file of the device, from Home: the same page to pick the tasks on", from: "home", shows: "5 tasks found", run: (t) => t.v().openFile() },
  { name: "pick-finding", title: "The page while the AI finds its tasks", from: "pick", shows: "Finding the tasks on the page", run: (t) => t.c.setState({ finding: true, selected: [] }) },
  // A rectangle dragged round equation (6), which the AI missed: while the finger is down, and once it is up, the learner's frame.
  { name: "pick-drag", title: "A frame being dragged round a task", from: "pick", shows: "5 tasks found", run: (t) => t.c.setState({ liveBox: { x: 304, y: 592, w: 210, h: 58 }, liveLayer: "frame" }) },
  { name: "pick-adjust", title: "A frame the AI found, moved and resized by its corner", from: "pick", shows: "5 tasks found", run: (t) => t.c.setFrame(2, { x: 300, y: 142, w: 292, h: 224 }) },
  { name: "pick-frame", title: "A task framed by hand", from: "pick", shows: "framed by you", run: (t) => t.c.frameFrom([304, 592], [582, 650]) },
  // The learner's request about the page, to the tutor: the finding gives the frames anew, the program words the line.
  {
    name: "pick-ask",
    title: "The tutor on the page: a request about the frames",
    from: "pick",
    shows: "Only the frames change.",
    run: (t) => (t.v().openChat(), t.c.setState({ draft: "Take only the left column, each example as its own task" })),
  },
  { name: "pick-asked", title: "The frames found anew by the request, and Undo", from: "pick-ask", shows: "Found 3 tasks", run: (t) => t.v().send() },
  { name: "pick-asking", title: "A request about the page sent, its frames awaited: Stop in place of Send", from: "pick-ask", shows: "Finding the tasks", settle: false, run: (t) => t.v().send() },
  { name: "pick-stopped", title: "Stopped: the request back in the field, the frames as they were", from: "pick-ask", shows: "Stopped: your question is back in the field", settle: false, run: (t) => (t.v().send(), t.v().stop()) },
  // The AI found no task on the page: the answer of the finding set empty, as Play has no page without tasks.
  { name: "pick-none", title: "No task found on the page: a card above the bar", from: "pick", shows: "No tasks found.", run: (t) => t.c.setState({ asked: { ...t.c.state.asked, [t.c.state.captured]: [] }, selected: [] }) },
  // What else the page says, each a card above the bar: Play has no tap of corners, no failure of the
  // finding and no closed AI, so each state sets what the page says itself.
  { name: "pick-corner", title: "A corner tapped: the card asks for the opposite one", from: "pick-none", shows: "Now tap the opposite corner of the task.", run: (t) => t.c.setState({ pageSays: "corner" }) },
  { name: "pick-failed", title: "The finding failed: the card in red, and Find the tasks again", from: "pick-none", shows: "Find the tasks again", run: (t) => t.c.setState({ pageSays: "failed" }) },
  { name: "pick-outcome", title: "The AI could not find the tasks: the card in red, and the way on", from: "pick-none", shows: "The tutor can’t answer right now.", run: (t) => t.c.setState({ pageSays: "outcome" }) },
  { name: "pick-closed", title: "AI closed to the learner: Start shut, the card in orange", from: "pick", shows: "Without the AI a task from paper can’t be checked.", run: (t) => t.c.setState({ pageSays: "closed" }) },
  {
    name: "solve",
    title: "A task from the page, on a clean sheet",
    from: "pick-frame",
    shows: "Equation (1) 1 / 4",
    run: (t) => {
      t.v().regions[1].toggle();
      t.v().regions[3].toggle();
      t.v().start();
    },
  },
  { name: "solve-hand", title: "Hand: the sheet moved right of the page", from: "solve", shows: "Equation (1) 1 / 4", run: (t) => (t.ink("M420 420 C500 380 580 460 660 420 M690 430 l60 -20"), t.c.setState({ tool: "hand" }), t.c.setView(1, 240, 0)) },
  // Select: a lasso or a rectangle takes the strokes of the layer it began on that it holds almost wholly, to move, scale, copy or delete.
  { name: "solve-select-modes", title: "Select tapped again: its shapes, Lasso and Rectangle", from: "solve", shows: "Rectangle", run: (t) => (t.v().toolSelect(), t.v().toolSelect()) },
  { name: "solve-select-lasso", title: "Select: a lasso drawn around the second line", from: "solve", shows: "Equation (1) 1 / 4", run: (t) => (written(t), t.v().toolSelect(), t.c.setState({ areaLive: { layer: "main", d: t.c.areaPath(ring(t)) } })) },
  { name: "solve-selected", title: "Selected: the box around the line, and Copy and Delete above it", from: "solve-select-lasso", shows: "Copy Delete", run: (t) => t.c.areaPick(t.c.inkKey(), "main", ring(t)) },
  { name: "solve-select-moved", title: "Selected and moved by a drag inside its box", from: "solve-selected", shows: "Copy Delete", run: (t) => t.c.areaShift(t.c.phone() ? 40 : 120, t.c.phone() ? 70 : 90) },
  { name: "solve-select-copied", title: "Copied: the copy beside it, and selected", from: "solve-selected", shows: "Copy Delete", run: (t) => t.v().area.copy() },
  // A corner of the box scales what is taken from the corner across: the top left stays, the bottom right is dragged.
  { name: "solve-select-scaling", title: "A corner of the box dragged: the line at 150%, the share in place of the menu", from: "solve-selected", shows: "150%", run: (t) => t.c.setState({ areaS: { f: 1.5, o: t.c.areaBB(t.c.state.area).slice(0, 2) } }) },
  { name: "solve-select-scaled", title: "Scaled up to 150%: the line larger, still selected", from: "solve-selected", shows: "Copy Delete", run: (t) => t.c.areaScale(1.5, t.c.areaBB(t.c.state.area).slice(0, 2)) },
  { name: "solve-select-shrunk", title: "Scaled down to 60%: the line smaller, still selected", from: "solve-selected", shows: "Copy Delete", run: (t) => t.c.areaScale(0.6, t.c.areaBB(t.c.state.area).slice(0, 2)) },
  { name: "solve-select-rect", title: "Rectangle on the task: it takes the strokes on the tracing paper alone", from: "solve", shows: "Copy Delete", run: (t) => {
    const key = t.c.clipKey(), on = t.c.hand("x = 5", t.c.phone() ? 196 : 270, t.c.phone() ? 20 : 26, t.c.phone() ? 26 : 34), b = boxOf(on);
    t.c.setState({ strokes: { ...t.c.state.strokes, [key]: on }, areaMode: "rect" });
    t.v().toolSelect();
    t.c.areaPick(key, "clip", t.c.areaPoly([[b[0] - 12, b[1] - 12], [b[2] + 12, b[3] + 12]]));
  } },
  // The tracing paper chosen by its grip, at 90%: its frame, corners and bar of scale; Recognise waits, then the statement as text.
  { name: "solve-scale", title: "The tracing paper chosen: its frame, corners and bar of scale", from: "solve", shows: "90%", run: (t) => t.c.setState({ tSel: true, tScale: 0.9 }) },
  { name: "solve-see-through", title: "Opaque let go: the photo of the task see-through, the sheet's dots through it", from: "solve-scale", shows: "Opaque", run: (t) => t.c.setState({ tOpaque: { [t.c.tkey(t.c.state.current)]: false } }) },
  { name: "solve-recognising", title: "Recognise pressed: the statement being read", from: "solve-scale", shows: "Recognising…", run: (t) => t.c.setState({ tMode: "busy" }) },
  { name: "solve-text", title: "The statement read, as text in place of the photo, and Original", from: "solve-scale", shows: "Recognised by AI", run: (t) => t.c.setState({ tMode: "text" }) },
  { name: "solve-text-fraction", title: "The statement read with a fraction: built up, as the page prints it", from: "solve-text", shows: "Recognised by AI", run: (t) => (t.c.pickTask(3), t.c.setState({ tSel: true, tScale: 0.9, tMode: "text" })) },
  // The sheet's zoom by the tool bar, about the middle of what is in sight: twice Zoom in, and twice Zoom out.
  { name: "solve-zoom", title: "Zoom in pressed twice: the sheet at 150 %", from: "solve", shows: "Equation (1) 1 / 4", run: (t) => (t.ink(), t.v().zoomIn(), t.v().zoomIn()) },
  { name: "solve-zoom-out", title: "Zoom out pressed twice: the sheet at 50 %, Zoom out off", from: "solve", shows: "Equation (1) 1 / 4", run: (t) => (t.ink(), t.v().zoomOut(), t.v().zoomOut()) },
  { name: "solve-lines", title: "The grid's button tapped once: the sheet in lines", from: "solve", shows: "Equation (1) 1 / 4", run: (t) => t.v().grid.next() },
  // The one tutor's panel on a task from paper: a question by text, its answer, and the microphone, whose speech becomes text in the field.
  { name: "solve-ask", title: "The tutor on a task from paper: a question typed", from: "solve", shows: "by text or voice", run: (t) => (t.v().openChat(), t.c.setState({ draft: "Why do we take 3 from both sides?\nAnd not 5 first?" })) },
  { name: "solve-asked", title: "The question sent, and the tutor's answer", from: "solve-ask", shows: "Which line of your work is it about?", run: (t) => t.v().send() },
  { name: "solve-listening", title: "The microphone listening", from: "solve", shows: "Listening", settle: false, run: (t) => (t.v().openChat(), t.v().micStart()) },
  { name: "solve-asking", title: "A question sent, its answer awaited: Stop in place of Send", from: "solve", shows: "three unknowns", settle: false, run: (t) => (t.v().openChat(), t.c.setState({ draft: "Write it as a system of three unknowns" }), t.v().send()) },
  { name: "solve-stopped", title: "Stopped: the question back in the field", from: "solve", shows: "Stopped: your question is back in the field", settle: false, run: (t) => (t.v().openChat(), t.c.setState({ draft: "Write it as a system of three unknowns" }), t.v().send(), t.v().stop()) },
  { name: "solve-dictated", title: "The speech as text in the field, to correct before Send", from: "solve-listening", shows: "From your voice", run: (t) => t.v().micStop() },
  // Grown-up mode: behind the grown-ups' PIN, which the account sets in its settings (the mockup's is 5555), the tutor's limits lifted on this task until it is turned off.
  { name: "solve-grown-pin", title: "Grown-up mode behind the grown-ups' PIN", from: "solve", shows: "Enter your PIN", run: (t) => (t.v().openChat(), t.v().grown.tap()) },
  { name: "solve-grown-wrong", title: "A wrong PIN: the dots cleared, and why", from: "solve-grown-pin", shows: "Wrong PIN", run: (t) => { for (const d of "1234") t.v().grown.keys.find((k) => k.label === d).go(); } },
  { name: "solve-grown-set", title: "No PIN on the account and no child: the same dialog sets it", from: "solve", shows: "Set a PIN for grown-ups", run: (t) => (t.v().openChat(), t.c.setState({ grownPad: "set" })) },
  { name: "solve-grown-again", title: "The first PIN once more", from: "solve-grown-set", shows: "Enter the PIN again", run: (t) => { for (const d of "2580") t.v().grown.keys.find((k) => k.label === d).go(); } },
  { name: "solve-grown-none", title: "No PIN on an account with a child: a fresh sign-in comes first", from: "solve", shows: "No PIN is set yet", run: (t) => (t.v().openChat(), t.c.setState({ stDel: { kind: "pin-grown", step: "signin" } })) },
  { name: "solve-grown-on", title: "Grown-up mode on: the band, and the field for anything", from: "solve-grown-pin", shows: "Grown-up mode on", run: (t) => { for (const d of "5555") t.v().grown.keys.find((k) => k.label === d).go(); } },
  { name: "solve-grown-written", title: "Asked in grown-up mode: the tutor goes on with the solution on the sheet", from: "solve-grown-on", shows: "the solution goes on", run: (t) => {
    const ph = t.c.phone();
    t.c.setState({ strokes: { ...t.c.state.strokes, [t.c.inkKey()]: t.c.hand("3x = 20 − 5 = 15", ph ? 24 : 370, ph ? 190 : 230, ph ? 30 : 44) }, draft: "Finish the solution on the sheet" });
    t.v().send();
  } },
  { name: "solve-grown-asking", title: "A request in grown-up mode awaited: Stop in place of Send", from: "solve-grown-on", shows: "Writing on the sheet", settle: false, run: (t) => (t.c.setState({ draft: "Write the whole solution" }), t.v().send()) },
  { name: "solve-grown-struck", title: "The second line struck out in red, as asked", from: "solve-grown-written", shows: "struck out in red", run: (t) => (t.c.setState({ draft: "Cross out the second line in red" }), t.v().send()) },
  { name: "solve-grown-erased", title: "The second line erased, as asked", from: "solve-grown-struck", shows: "line 2 erased", run: (t) => (t.c.setState({ draft: "Erase the second line" }), t.v().send()) },
  { name: "solve-grown-hatched", title: "The second line hatched with a 2 mm grid: many strokes within 3 s", from: "solve-grown-written", shows: "hatched with a 2 mm grid", run: (t) => (t.c.setState({ draft: "Hatch the second line with a 2 mm grid" }), t.v().send()) },
  { name: "solve-grown-off", title: "Grown-up mode turned off: the limits back, the tutor's strokes stay", from: "solve-grown-struck", shows: "Grown-up mode off", run: (t) => t.v().grown.off() },
  { name: "solve-tasks", title: "The list of the picked tasks", from: "solve", shows: "Framed by you", run: (t) => t.v().toggleTasks() },
  { name: "solve-empty", title: "Check without work", from: "solve", shows: "Write your solution first", run: (t) => t.v().check() },
  { name: "solve-reading", title: "The work being read", from: "solve", shows: "Reading your work", settle: false, run: (t) => (t.ink(), t.v().check()) },
  // The first model was not sure: the card says the work went on to the next one, its steps an icon each in one row,
  // the one that reads with its word, the same for every account.
  {
    name: "solve-reading-closer",
    title: "The work gone on to the next model: Looking more closely, an eye done, Closer look reading and a microscope ahead",
    from: "solve",
    shows: "Looking more closely",
    settle: false,
    run: (t) => (t.ink(), t.v().check(), t.c.setState({ verdict: t.c.reading(2) })),
  },
  { name: "solve-not-yet", title: "Not yet, and the line marker under the line of the first mistake", from: "solve", shows: "Tap the yellow marker for a hint", run: (t) => (lines(t, PAPER_WORK), t.v().check()) },
  { name: "solve-marker", title: "The marker tapped: the pop-over under the line, rung 1 of 3", from: "solve-not-yet", shows: "What is 20 − 5?", run: (t) => t.v().lineMark[0].press() },
  { name: "solve-marker-2", title: "More hint: rung 2, from the Check's ladder at once", from: "solve-marker", shows: "count down by 5", run: (t) => pop(t).more() },
  { name: "solve-marker-3", title: "More hint again: rung 3, the last, and no More hint", from: "solve-marker-2", shows: "Try a smaller one first", run: (t) => pop(t).more() },
  { name: "solve-marker-writing", title: "Explain differently waiting for the words: the tutor's sign of writing in the pop-over", from: "solve-marker", shows: "The tutor is writing", settle: false, run: (t) => pop(t).alt() },
  { name: "solve-questions-only", title: "Questions only: no marker, the rung's words in the tutor's panel, More hint beside Explain differently", from: "solve", shows: "More hint", run: (t) => (t.c.setState({ hintMode: "questions" }), lines(t, PAPER_WORK), t.v().check(), t.settle(), t.c.openChat()) },
  { name: "solve-correct", title: "Correct", from: "solve-not-yet", shows: "Correct", run: (t) => t.v().check() },
  {
    name: "solve-all",
    title: "Every task of the page over",
    from: "pick",
    shows: "All 1 done",
    run: (t) => {
      t.v().selectAll();
      t.v().regions[0].toggle();
      t.v().start();
      t.ink();
      t.v().check();
      t.settle();
      t.v().check();
      t.settle();
      t.v().next();
    },
  },
  // A frame dragged round equations (1) and (3) at once: the reading of its statement lists both, and Check checks each.
  { name: "pick-several", title: "A frame dragged round two tasks", from: "pick", shows: "framed by you", run: (t) => t.c.frameFrom([16, 142], [304, 596]) },
  {
    name: "solve-several",
    title: "A frame of several tasks, each checked: the count, and a tick or a cross by each answer",
    from: "pick-several",
    shows: "Not yet · 1 of 2 correct",
    run: (t) => {
      t.v().selectAll();
      t.v().regions[5].toggle();
      t.v().start();
      t.ink();
      t.v().check();
    },
  },
  { name: "olympiad", title: "A problem of an olympiad book: an option is circled on the crop", from: "camera", shows: "Problem 1", run: (t) => (t.v().demoOl(), t.v().capture(), t.settle(), t.v().start()) },
  { name: "solve-circle", title: "Check with no option circled", from: "olympiad", shows: "Circle an answer first", run: (t) => t.v().check() },
  { name: "solve-nokey", title: "A task that could not be checked: no answer to compare", from: "olympiad", shows: "Couldn’t check this one", run: (t) => (t.v().taskRows[4].pick(), t.ink(), t.v().check()) },
  // Debug, only on a local run with api's debug flag: the models of the paper flow, their answers
  // and their cost.
  {
    name: "pick-debug",
    title: "Debug on a local run: the page photographed, the window's Models",
    from: "camera",
    shows: "First model — every call",
    run: (t) => {
      t.c.setState({ dbgFlag: true });
      t.v().capture();
      t.settle();
      t.v().dbg.toggle();
    },
  },
  {
    name: "solve-debug-log",
    title: "Debug on a local run: a Check, the window's Log",
    from: "pick-debug",
    shows: "attempt 2",
    run: (t) => {
      t.v().dbg.close();
      t.v().start();
      t.ink();
      t.v().check();
      t.settle();
      t.v().dbg.toggle();
      t.v().dbg.tabs[1].pick();
    },
  },
  {
    name: "solve-debug-export",
    title: "Debug on a local run: a Check exported as a case of tutor-eval",
    from: "solve-debug-log",
    shows: "Save case",
    run: (t) => t.v().dbg.groups[0].toggleExport(),
  },
  {
    name: "solve-debug-errors",
    title: "Debug on a local run: the Log of the app, its errors alone",
    from: "solve-debug-log",
    shows: "invalid_argument",
    run: (t) => t.v().dbg.onlyErrors(),
  },
  {
    name: "solve-debug-filter",
    title: "Debug on a local run: the filter of the Log, by level and source",
    from: "solve-debug-log",
    shows: "Show everything",
    run: (t) => t.v().dbg.toggleFilter(),
  },
  {
    name: "solve-debug-runs",
    title: "Debug on a local run: the Log's info in a row, folded into one row each",
    from: "solve-debug-log",
    shows: "7 info · Server · api, Camera",
    run: (t) => t.v().dbg.tabs[1].pick(),
  },
  {
    name: "solve-debug-run-open",
    title: "Debug on a local run: a run of info in the Log opened, its entries under it",
    from: "solve-debug-runs",
    shows: "AccountService/GetQuota · ok · 0.9 s",
    run: (t) =>
      t
        .v()
        .dbg.blocks.flatMap((b) => b.lines ?? [])
        .find((ln) => ln.id === "run-a2")
        .toggle(),
  },
  {
    name: "solve-debug-perf",
    title: "Debug on a local run: Performance — the frames, the main thread, the canvas, memory",
    from: "solve-debug-log",
    shows: "Frames a second",
    run: (t) => t.v().dbg.tabs[2].pick(),
  },
  {
    name: "solve-debug-hud",
    title: "Debug on a local run: Performance as a strip on the canvas, the window closed",
    from: "solve-debug-perf",
    shows: "fps",
    run: (t) => (t.v().dbg.pf.toggleHud(), t.v().dbg.close()),
  },

  // What comes later — the children and the canvases of other authors — under "Later".
  { name: "later-home", title: "Later: a child's home", slice: "later", from: "who-2", shows: "Tasks from my paper", run: (t) => (t.v().sliceLater(), t.v().profiles.find((p) => p.name === "Comet").pick()) },
  { name: "later-switch", title: "Later: a child's profile menu, Settings behind the PIN", slice: "later", from: "later-home", shows: "Switch learner", run: (t) => t.v().hs.toggleAccount() },
  { name: "later-help", title: "Later: a child's Help in the profile's menu, outside the PIN", slice: "later", from: "later-switch", shows: "Tell a grown-up you trust right away.", run: (t) => t.v().hs.openHelp() },
  // The profile's language and country, as the account would give them: no tap of a child's changes either.
  { name: "later-help-ru", title: "Later: a child's Help in Russian", slice: "later", from: "later-help", shows: "Сразу расскажи взрослому, которому доверяешь.", run: (t) => t.c.setState({ helpLang: "ru" }) },
  { name: "later-grownups", title: "Later: Settings, the PIN inside the profile's menu", slice: "later", from: "later-switch", shows: "Enter the PIN", run: (t) => t.v().hs.openSettings() },
  { name: "later-settings", title: "Later: Settings past the PIN, a child's page", slice: "later", from: "later-grownups", shows: "Learner", run: (t) => { pinIn(t); t.v().st.profiles.find((p) => p.name === t.v().me.name).open(); } },
  { name: "later-tutor", title: "Later: a child's tutor, with no name", slice: "later", from: "later-home", shows: "the tutor helps you find the answer", run: (t) => (t.v().openCamera(), t.v().capture(), t.settle(), t.v().start(), t.c.openChat()) },
  // The fourth wrong answer to one task: the demo's Check, right from the second on, is told that three were wrong before it.
  {
    name: "later-task-call",
    title: "Later: a child's fourth wrong answer: the tutor's panel opened by itself, the last hint and the offer to call a grown-up",
    slice: "later",
    from: "later-home",
    shows: "Call a grown-up — solve this task together.",
    run: (t) => {
      t.v().mods[0].solve();
      t.settle();
      lines(t, MODULE_WORK, MODULE_BELOW);
      t.c.setState({ missed: t.c.tkey(t.c.task().id) });
      t.v().check();
    },
  },
  { name: "later-task-report", title: "Later: the tutor's words in a child's task: Report a problem with a lock under them", slice: "later", from: "later-task-call", shows: "Report a problem", run: (t) => t.c.setState({ kidReport: true, chat: t.c.state.chat.map((m) => (m.kind === "hint" ? { ...m, ai: true } : m)) }) },
  { name: "later-task-report-pin", title: "Later: it tapped: the grown-ups' PIN", slice: "later", from: "later-task-report", shows: "Enter the PIN to report the tutor’s words", run: (t) => t.v().msgs.filter((m) => m.report).at(-1).doReport() },
  { name: "later-task-report-form", title: "Later: the PIN entered: the form with the tutor's words", slice: "later", from: "later-task-report-pin", shows: "Report a problem with these words", run: (t) => { for (const k of "5555") t.v().grown.keys.find((x) => x.label === k).go(); } },
  { name: "later-kinds", title: "Later: the canvas kinds of other authors", slice: "later", from: "later-home", shows: "Number line", run: (t) => (t.v().openCamera(), t.v().capture(), t.settle(), t.v().start(), t.v().toggleMore()) },
  // Juniper, whose age category the deployment admits no AI for: Enumeration, whose tasks the tutor alone reads, has none for her.
  {
    name: "later-map-no-tasks",
    title: "Later: a child's skill map, a skill with no tasks for the profile grey, the legend's line why, the skills after it ready to start",
    slice: "later",
    from: "who-2",
    shows: "Its tasks need the tutor, not open for this profile yet",
    run: (t) => {
      t.v().sliceLater();
      t.v().profiles.find((p) => p.name === "Juniper").pick();
      t.settle();
      t.v().hs.goSubjects();
      t.settle();
      t.v().hs.catOn[0].map();
    },
  },
  { name: "later-map-no-tasks-skill", title: "Later: a child's skill map, the skill with no tasks chosen: why in place of Practise", slice: "later", from: "later-map-no-tasks", shows: "Needs the tutor", run: (t) => t.v().hs.map.nodes.find((n) => n.name === "Enumeration").pick() },
  {
    name: "later-tasks-no-tasks",
    title: "Later: a child's Home, which tasks to solve: the skill with no tasks shut by its icon, why under its tier",
    slice: "later",
    from: "later-map-no-tasks",
    shows: "Its tasks need the tutor, not open for this profile yet",
    run: (t) => {
      t.v().hs.goHome();
      t.settle();
      t.v().mods[0].pickOpen();
    },
  },
  {
    name: "later-home-dots-no-tasks",
    title: "Later: a child's Home, the hint of the skill with no tasks for the profile: Needs the tutor and why, no count of tasks",
    slice: "later",
    from: "later-map-no-tasks",
    shows: "Its tasks need the tutor, not open for this profile yet",
    run: (t) => {
      t.v().hs.goHome();
      t.settle();
      const card = t.v().mods[0];
      card.dotsOpen();
      card.dots.find((d) => d.name === "Enumeration").at();
    },
  },
  // A module's task for her: no model answers a question or words a hint, and the module's own hints stay.
  {
    name: "later-task-no-ai",
    title: "Later: a module's task on a child's profile with no AI: Hint and Check, no Ask",
    slice: "later",
    from: "later-map-no-tasks",
    shows: "Each line in the picture is a match",
    run: (t) => {
      t.v().hs.goHome();
      t.settle();
      t.v().mods[0].solve();
    },
  },
  { name: "later-task-no-ai-hint", title: "Later: the same task, Hint: the tutor's panel with the hint and no field to ask in, no grown-up mode", slice: "later", from: "later-task-no-ai", shows: "Take a hint: it helps with a question, never with the answer.", run: (t) => t.v().askHint() },
  // The interactive lesson on a child's profile: the tutor leads it, neutral as to a grown-up.
  {
    name: "later-signs-key-2-hint",
    title: "Later: the lesson on a child's profile, Key step 2 with Hint — the tutor shows card A",
    slice: "later",
    from: "later-home",
    shows: "Point at each card and ask: horns?",
    run: (t) => {
      toSigns(t);
      t.v().mods[0].open();
      t.settle();
      sg(t).W.cards.find((c) => c.id === "E").pick();
      next(t);
      draw(t, [["underline", "horns"], ["underline", "no-hat"]]);
      check(t);
      next(t);
      sg(t).v.askHint();
      // Nothing on this step tells a child's lesson from an adult's, the tutor being neutral to both: the lesson's own prop does.
      if (!sgC(t).props.child) throw new Error("later-signs-key-2-hint: the lesson is not on a child's profile");
    },
  },
  // A child's cognitive map: the same tabs, numbers and letter, which the child reads with no PIN; the goal set and removed by a grown-up and a report of the letter sent by one, each behind the PIN of the profile's menu.
  { name: "later-cog", desktop: true, title: "Later: a child's cognitive map, the goal set by a grown-up, Remove the goal behind the PIN", slice: "later", from: "later-home", shows: "Set by a grown-up", run: (t) => t.v().hs.nav[2].go() },
  { name: "later-cog-ability", desktop: true, title: "Later: a child's cognitive map, an ability's window: ★ Make it the goal instead behind the PIN", slice: "later", from: "later-cog", shows: "★ Make it the goal instead", run: (t) => abRow(t, "Space and shapes").pick() },
  { name: "later-cog-pin", desktop: true, title: "Later: a child's cognitive map, ★ Make it the goal instead tapped: the PIN of the profile's menu, for the goal", slice: "later", from: "later-cog-ability", shows: "To set the goal for the tutor", run: (t) => t.vals("CognitiveMap").ap.goalGo() },
  { name: "later-cog-goal", desktop: true, title: "Later: a child's cognitive map, the PIN entered: the goal saved, Space and shapes", slice: "later", from: "later-cog-pin", shows: "64 of 100 · until 3 January", run: pinIn },
  { name: "later-cog-portrait", desktop: true, title: "Later: a child's cognitive map, Portrait with the tutor's letter: the indicators and the letter, as an adult learner's, with no PIN; to report it, a grown-up's PIN", slice: "later", from: "later-cog", shows: "if it seems wrong, tell a grown-up", run: (t) => (t.c.setState({ cogLetters: true }), t.vals("CognitiveMap").tabs[2].go()) },
  // A child's cognitive map, whose age category the deployment admits no AI for: Rounding and Area of a shape, whose tasks the tutor alone reads.
  { name: "later-cog-portrait-shut", title: "Later: a child's Portrait with a letter written before AI was closed for their age: it stands, Refresh shut, and why", slice: "later", from: "later-cog", shows: "The tutor’s AI is not open for this profile: the letter stays as it is.", run: (t) => (t.c.setState({ cogLetters: true }), t.comp("CognitiveMap").setState({ cause: "admit" }), t.vals("CognitiveMap").tabs[2].go()) },
  { name: "later-cog-portrait-no-ai", title: "Later: a child's Portrait while no AI is admitted for their age: the numbers, and in the letter's place that there is none, and why", slice: "later", from: "later-cog", shows: "No letter for now", run: (t) => (t.c.setState({ cogLetters: true }), t.comp("CognitiveMap").setState({ lt: null, cause: "admit" }), t.vals("CognitiveMap").tabs[2].go()) },
  { name: "later-cog-portrait-no-ai-ru", title: "The same card in Russian", slice: "later", from: "later-cog-portrait-no-ai", shows: "Письма пока нет", run: (t) => t.c.setState({ helpLang: "ru" }) },
  { name: "later-cog-report-pin", title: "Later: something is wrong here under a child's letter: the PIN of the profile's menu", slice: "later", from: "later-cog-portrait", shows: "To report the tutor’s letter", run: (t) => t.vals("CognitiveMap").p.report() },
  { name: "later-cog-report", title: "Later: the PIN entered: the form Report a problem with the letter's words", slice: "later", from: "later-cog-report-pin", shows: "Report a problem with these words", run: pinIn },
  { name: "later-cog-no-tasks", desktop: true, title: "Later: a child's cognitive map, Progress and the legend from ?: a skill with no tasks for the profile grey by the hourglass, and why", slice: "later", from: "later-cog", shows: "Needs the tutor", run: (t) => (t.vals("CognitiveMap").tabs[1].go(), t.settle(), t.vals("CognitiveMap").toggleLegend()) },
  { name: "later-cog-no-tasks-skill", desktop: true, title: "Later: a child's cognitive map, the skills of Numbers and counting: a skill with no tasks grey by the hourglass, and why", slice: "later", from: "later-cog", shows: "Its tasks need the tutor, not open for this profile yet", run: (t) => (abRow(t, "Numbers and counting").pick(), t.settle(), t.vals("CognitiveMap").ap.openSkills()) },
];

const BY_NAME = new Map(STATES.map((s) => [s.name, s]));

// The state's chain, from the first screen to it.
export function chain(name) {
  const out = [];
  for (let s = BY_NAME.get(name); s; s = s.from ? BY_NAME.get(s.from) : null) {
    if (out.includes(s)) throw new Error(`the states loop at ${s.name}`);
    out.unshift(s);
  }
  if (!out.length) throw new Error(`no state ${name}`);
  return out;
}

// Brings the app with its Main to the state name: each step of the chain, settled; the last one
// settled unless it says not to, so that a snapshot shows the state the step leaves.
export function reach(app, comp, name) {
  const t = helpers(comp, app);
  const steps = chain(name);
  steps.forEach((s, i) => {
    s.run(t);
    if (i < steps.length - 1 || s.settle !== false) app.settle();
    else app.flush();
  });
  return BY_NAME.get(name);
}
