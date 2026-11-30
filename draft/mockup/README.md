# The interface mockup

The look of `app` and of the tool panel of `canvas`: every screen of the first slice with adults, from sign-in to the end of a lesson and through the paper flow of epic E11, and under "Later" the children's screens of epic E4 of `app` and the canvases of other authors of epic E5, each in two sizes — an iPad of 1194 × 834 CSS px in landscape and a phone of 390 × 844 in portrait —, and the steps of the sign-in on a computer of 1920 × 1080 too. The mockup is the look; the behaviour — what a screen does, what it sends and to whom — is the documents' and the decisions'. Where they differ, the documents win, and the table at the end names each difference and who changes it.

A session of `app` or `canvas` opens the mockup itself, from its `spec/` submodule, and compares its own screen with it by Playwright, without the author. This README is what it reads first: the files, how to open a state, the map of the screens, the two sizes and the rules between them, the style, the contrast and the differences.

## The files

The files of the claude.ai Design canvas [Take from my paper](https://claude.ai/artifact/Vt9G8W392cMTTMykiByrcb#play-15dd8cd198dd) as they are, with the phone, the lesson and the task of the first slice, and the paper flow as it will be after epic E11:

- `Main.dc.html` — every screen, with its prop `device`: `ipad`, `phone` or `desktop`. Its template is in `<x-dc>`, with the styles of its helmet; the data of the screens and the class `Component` are in the script after it, and what each screen draws is the values of its `renderVals`.
- `Phone.dc.html` — the phone's board: `Main.dc.html` with `device="phone"`.
- `Desktop.dc.html` — the computer's board, 1920 × 1080: `Main.dc.html` with `device="desktop"`, for the steps of the sign-in alone.
- `CognitiveMap.dc.html` — the cognitive map, one component with its props `device` and `loading`, which `Main.dc.html` draws by `<dc-import>` at its place in the row of places. Its data are those of the author's brief, [draft/cognitive-map/](../cognitive-map/README.md): six areas fed by five synthetic modules, not Home's.
- `Paper.dc.html` — the photographed page of the paper flow, synthetic.
- `canvas.json` — the boards and the canvas's notes, in Russian: `howto` is the path through Play, and `t155` names what of the task screen of `app` the mockup does not draw, by the key of its string, and why.

The canvas is behind these files: the last publish to it did not go through (Д278). The debug button and window are on a canvas of their own, [NovaTrail · Debug panel](https://claude.ai/artifact/2rt34xc3FMdz5a3i1CJLKS#play-DebugPlay): `Main.dc.html` of here with its prop `debug` on, and boards that open it at a state by its prop `at`. Until a publish goes through, the newest sources are here, and a change of the look is made in these files, with `states.mjs` below.

The files of the canvas's own runtime, `support.js` and `artifact-type/`, are not here: they are not NovaTrail's, and their license is unknown. NovaTrail's own runtime, Apache-2.0, opens these files instead: [tools/mockup/](../../tools/mockup/runtime.mjs).

## How to open it

```
just mockup                                  # in spec
node spec/tools/mockup/serve.mjs             # in another NovaTrail repository; --port N, 8156 by default
```

The server listens on 127.0.0.1 alone, takes no package and serves `tools/mockup/` and `draft/mockup/` of the spec it is in, nothing else. Its page opens a state by its address:

```
http://127.0.0.1:8156/tools/mockup/?screen=home&device=phone
```

- `screen` is a state of the table below; without it the page lists every state, with a link for each device.
- `device` is `ipad`, the default, `phone`, or `desktop` for the steps of the sign-in, `signin` to `agree-ticked`; the page lists `desktop` only for them.
- The page draws the board — `Main.dc.html` for the iPad, `Phone.dc.html` for the phone, `Desktop.dc.html` for the computer —, brings it to the state by the taps a person would make, runs the mockup's pending timers at once and then sets `data-ready="true"` on `<html>`. A state or a device it does not know, or a computer for a state past the sign-in, sets `data-ready="error"`, with the reason in the page. From then on the page is the mockup in Play: it takes taps and pointers, and its timers run.

A snapshot by Playwright, for each state the screen being compared needs, in Chromium, WebKit and Firefox:

```js
const [w, h] = device === "phone" ? [390, 844] : device === "desktop" ? [1920, 1080] : [1194, 834];
const page = await browser.newPage({ viewport: { width: w, height: h }, reducedMotion: "reduce" });
await page.goto(`http://127.0.0.1:8156/tools/mockup/?screen=${state}&device=${device}`);
await page.waitForSelector('html[data-ready="true"]'); // "error" names what failed
await page.locator("#frame").screenshot({ path: `mockup-${state}-${device}.png`, animations: "disabled" });
```

The helmets of `Main.dc.html` and `Paper.dc.html` link Caveat and Inter from Google Fonts; the runtime leaves out a link to another origin, so the page loads nothing from the network and draws with the next font of each list. Neither font is taken — `app` and `canvas` draw in the system font —, so a comparison reads the layout, the sizes and the colours, not the glyphs.

A state that shows what a timer of the mockup would end — `task-reading`, the work being read — holds the mockup's timers until the first tap or key, so that a snapshot cannot race them.

The runtime does what the sources use of the canvas's runtime, and nothing more: `{{path}}` in text and attributes, `<sc-if>`, `<sc-for>`, `<dc-import>`, `<helmet>`, and the class `DCLogic` with `setState` and the three callbacks. A tag `sc-*` or `dc-*` it does not know is an error, so that a newer source cannot draw silently wrong. `just mockup-test` draws every state on both devices under jsdom: each holds the text it shows, every `{{…}}` has its value, and nothing of the template is left; it also holds the table below to `states.mjs`, and the lines of the table of the template's parts to the template. spec's container has no browser, so the snapshots themselves are taken where Playwright is: in `app` and `canvas`.

## Screens and states

Each state is reached the way a person reaches it in Play, from the state before it, by the steps of [tools/mockup/states.mjs](../../tools/mockup/states.mjs). Its name is the `screen` of the address. "Under" says whose the screen is: the first slice, which epic E12 of `spec` drew for `app` and `canvas`, or what comes later — under the switch "Later · E4 app, E5" on "Who's learning?". The paper flow is in the first slice: the main feature of the app, open to every profile, as epic E11 builds it.

| State | What it shows | Under |
|---|---|---|
| `signin` | Sign-in: the sky of the trail to the spark, and on its dark card "Sign in with Google" — Google's own white button —, that accounts are for grown-ups alone, and "Privacy and legal information" | First slice |
| `signin-language` | Sign-in, its language: the pop-over of the pill "English", each language by its own name | First slice |
| `signin-signing` | Sign-in while Google's window is open | First slice |
| `invite` | The invite code, empty: four boxes of four characters, as `api`'s codes are sixteen | First slice |
| `invite-filled` | The invite code, accepted | First slice |
| `agree` | "I am 18 or older" and the Terms of Use and the Privacy Policy, each with its gist | First slice |
| `agree-ticked` | The same, ticked: "Create account" on | First slice |
| `wait` | Waiting on the sky, while the next step of the way in or "Who's learning?" is read: the stars, and the spark of the name pulsing in the middle — never a white page: the ground at once, the spark once the wait passes 0.3 s | First slice |
| `legal-privacy` | The gist of the Privacy Policy in force, and its next version | First slice |
| `legal-terms` | The gist of the Terms of Use in force | First slice |
| `owner` | The owner's profile after "Create account", empty: on the sky of "Who's learning?", the name at the top and a dark card — the heading, the avatar and its button, the name and the country, the hint and "Continue" | First slice |
| `owner-avatars` | The owner's profile, the avatars of the set | First slice |
| `owner-countries` | The owner's profile, the countries | First slice |
| `owner-filled` | The owner's profile, filled in | First slice |
| `wait-home` | Waiting on the page, while a learner's screen is read — home, a lesson, a task —: the page's grey, and the spark pulsing in the middle | First slice |
| `who` | "Who's learning?" on the sky: the name alone at the top and "Sign out" a pill of glass at the right; the owner's profile alone, a dark card with "Start", and "Add a learner" a glass card, disabled | First slice |
| `home` | Home, as app draws it: the places in a row at the top — Home, Subjects and the cognitive map —, and at the right the pills — the ring of the tutor's time, the tutor, shut until it comes, its tooltip saying so, the notifications and the profile's menu; "Tasks from my paper" across the width — "Open camera", "From a file" and "History" —, with no card of what comes next; then a card for each connected module, from which its lessons and tasks start — its kind, how much is mastered, the skill map, a square for each skill, and two tiles: its lesson, grey and shut with "Soon" while the lessons are remade — its row and Continue shut, and "The lessons are being remade" in place of its steps —, and its tasks, green, the row "The tutor picks the skill" opening which tasks to solve, and Solve —; the squares open their legend, `home-dots` | First slice; no "Next up", and the modules' cards, for the author's approval |
| `home-loading` | Home while the subjects are read: the frame and "Tasks from my paper" stand, and two modules' cards, their tiles too, are grey shapes with a light sweeping across them | First slice |
| `home-switch` | Home, the profile's menu at the top right, everything that is not a place: whose profile and "Switch learner"; "Settings", the one way to the section for adults — the profiles and each one's hints, this device, the rest —; "Help"; "Sign out" last | First slice |
| `home-help` | Home, the adult's Help inside the profile's menu, with the way back to it | First slice |
| `settings` | Settings, the section for adults, as a device's settings: the profiles, then This device, Language and Own AI key, each a row of a grouped list, and under it the quiet link Privacy — the legal texts and Accessibility are otherwise Help's; on the iPad the sidebar and the profile's page beside it, on the phone the list | First slice |
| `settings-profile` | A profile's page: its avatar and name, then grouped lists — hints by a tick, the voice by a switch and its speed, keeping works, and tutor time, a bar for the profile and one for the account and the hour it renews —; a hint mode changed, Save lit | First slice |
| `settings-unsaved` | Leaving a profile's page with changes not saved — by its close, the way back or another row of the list: “Save changes?”, and Save, Don’t Save and Cancel; Save sends them and goes on, Don’t Save drops them and goes on, Cancel stays | First slice |
| `settings-device` | This device: the voice that reads, what each profile keeps here, and erasing it | First slice |
| `settings-key` | Own AI key: the provider, the key in its row, keeping it on this device, Connect, and what happens to the key | First slice |
| `settings-key-on` | Own AI key connected: the provider and the key's last four, keeping it on this device, Replace the key and Remove key | First slice |
| `home-bell` | Home, the notifications: the next version of the privacy policy — its day, the version in force till then and "Read version 3"; the bell's red dot, there until it is opened, gone | First slice |
| `home-bell-keep` | The same while a profile keeps its works on the server: a line that it can be turned off in Settings before that day | First slice |
| `home-bell-none` | Home, the notifications with nothing new: "Nothing new yet" | First slice |
| `home-quota` | Home, the tutor's time by its ring at the top right, a fifth used: the ring green below 50%, its number the share; its pop-over — the big ring, the share's number there alone, and what it means, when it renews, the way to Settings for the whole account's share —, and the mockup's DEMO row of shares | First slice |
| `home-quota-fresh` | The same with none used yet: a green sparkle in the ring instead of a number | First slice |
| `home-quota-half` | The same, more than half used: the ring yellow from 50% to 80% | First slice |
| `home-quota-low` | The same, almost used up: the ring red from 80% | First slice |
| `home-quota-out` | The same, used up: the full red ring with an hourglass instead of a number, and when it comes back | First slice |
| `home-pages` | Home, "History" of "Tasks from my paper", the solving history: the profile's pages from paper on this device, newest first, each with its photo's thumbnail, its date and time and its number of tasks, and under them how many of the newest are kept, where and until when | First slice |
| `home-tasks` | Home, the row of a module's tasks: "Which tasks to solve?" under the tile and as wide, Solve still in sight, a sheet on the phone — "The tutor chooses", ticked, then a skill of the learner's own, the tasks on it alone: the skills suggested, and every skill of the module by its tier, a locked one shut | For the author's approval |
| `home-tasks-own` | Home, a skill of the learner's own chosen: the tile "Tasks · your skill", the skill's name, its sign filled green, and "Tasks on this skill alone"; the tutor's choice in the pick gives it back | For the author's approval |
| `home-adaptive` | Home, the mark Adaptive of a module opened, on the hover of a mouse or a stylus or on a click: "The module adapts to the learner", how the tutor picks a task, what the squares are, review, the program's check, and Got it | Epic E28 |
| `home-dots` | Home, the squares of a module's skills opened, on the hover of a mouse or a stylus or on a click or a tap: "The module's skills", how many, the skill under the pointer by its title and state and no count of its tasks, the five states each with its square, count and meaning, a mark only when a skill has it, the order of the squares, Skill map and Got it | Epic E28 |
| `home-course` | Home with the course "Olympiad tasks" connected, grades 1 to 5, by the demo's switch: one card for the course, first among the modules, showing one grade — the course's title, the pill "Grade 3 ▾", Adaptive and the purple label Evolving, "3 of 18 mastered · 4 more grades", the grade's squares and its two tiles —, and the pill's list open: the connected grades, each with how much of it is mastered, the one shown ticked and a tap showing another; under a rule grade 6, dashed, "Not connected", which leads to Subjects to connect it; and "Connect grades in Subjects" | Epic E28 |
| `home-evolving` | Home, the course's label Evolving opened, on the hover of a mouse or a stylus or on a click or a tap: its sparkle in the gradient `#8b5cf6` → `#2f7bf6`, the label `#5b2fb0` on `#f1ebfd`; "AI runs this course, and it changes over time", the tasks AI writes from the idea of each topic, so that they do not repeat, the course improving itself from how learners solve, the program's check, and Got it | Epic E28 |
| `lessons` | The module's lessons, from the row of its lesson on Home: a page of its own under the row of places, "Home" back, the module at the title and how many are passed; its lessons in the author's order top to bottom, those the order puts side by side in one group "In any order", none numbered; each its state — passed, begun with its step and a ring, new — and the one Home's tile shows marked "Next"; a tap opens it | For the author's approval |
| `subjects` | Subjects, from the row of places: the connected modules, then the check board "Introductory block" to connect — each card the pill of its kind beside its title, as on Home, Adaptive and "Fixed set" opening the same pop-over, its subject and audience, a line of what it teaches, its skills — three by name and a chip of the rest —, and on a connected one the profile's progress and "Connected", on another "Connect"; at the end of its bottom row "ⓘ About the module", which alone of the card opens the module page, and the skill map of a connected one | Epic E24; "About the module", epic E28 |
| `subjects-skills` | Subjects, the chip of the rest of a card's skills: every skill by its tier, and "Open the skill map" on a connected one | Epic E24, for the author's approval |
| `subjects-course` | Subjects with the course: one card across the width, first among the connected — Adaptive and Evolving, each opening its pop-over as on Home, on the phone their icons alone and, as they do not fit beside the title, under it together, "Mathematics · Grades 1–6 · 5 of 6 connected", "ⓘ About the course", its words beside its icon — at the head's end on the iPad, under the description on the phone —, which opens the course's page, what it teaches, and a tile a grade, three to a row on the iPad and one on the phone: its number, "Grade N" and its count of skills, no version, "Connected" on grades 1 to 5 and on grade 6, dashed, Connect, which connects it at once, with no pop-over, the tagline of the grade's module, a connected grade's squares and "Mastered X of Y · in progress: K", and at its foot "ⓘ About the module", which opens the grade's module page, and "Skill map" | Epic E28 |
| `module-page` | The module page of the olympiad module, from "About the module" of its card: in from the right over Subjects and the row of places, its top row "‹ Subjects" and "Skill map" alone; the header — the module's letter on its colour, as on its card, its title, its tagline, "Mathematics · Grades 1–6 · Adaptive · English", Continue and "Connected", and "Mastered 17 of 45 · in progress: 6", those to review counted as mastered —; the facts — bands, skills, tasks, lessons, for whom — its grades, "Grades 1–6", and under them "and grown-ups", not its age category —, language —; About the module, its description and the techniques of its catalog, six and a chip of the rest; Example tasks, one for each band, each on a squared sheet with its picture, under it its skill, band and difficulty, and no answer; What it teaches, the skills by tier, the tier's number above its name, each its state for the profile — its square's colour, and its word in the row's accessible name — and its count of tasks, with "Open the skill map"; Information — version, authors, license, for whom and explanation language —; and "Disconnect the module", the one place a module is disconnected; on the phone one column | Epic E28 |
| `module-page-loading` | The module page while the module is read: its top row, and the shapes of the header, the facts and the blocks, a light sweeping across them | Epic E28 |
| `module-page-essays` | The module page of short essays: no grades in its line, its examples by band with no grade and its skills all "Feedback by criteria" | Epic E28 |
| `module-page-connect` | The module page of the check board, not connected, from "About the module" of its card: Connect in place of Continue, no progress, no skill map and no Disconnect; the skills with no state; and the blocks it has no data for left out — the bands, as it has one, the lessons and the techniques | Epic E28 |
| `module-page-board` | The same once Connect is tapped on it: Continue, "Connected", "Solved 0 of 11" and Disconnect; no skill map, as the check board has none of its own, and still no state on its skills, since its tasks master none | Epic E28 |
| `course-page` | The course's page, from "ⓘ About the course": in from the right over Subjects, as a module's page, its top row "‹ Subjects" alone; the header — the course's letter on its colour, its title, "Mathematics · Grades 1–6 · Adaptive · Evolving · English" and "5 of 6 grades connected" —; the facts — grades, skills, for whom — "Grades 1–6" —, language —; About the course, what it is; "Grades · 6", the tiles of its card in Subjects, white on the page and with no Connect — a grade is connected in Subjects or on its own page —; and Information — the course's ID, version, grades and explanation language, no authors and no license, which are each grade's module's, on its page and in its Connect; on the phone one column | Epic E28 |
| `course-page-grade` | The module page of grade 6 from "About the module" of its tile on the course's page: its way back says "‹ Olympiad tasks" and goes back to the course's page | Epic E28 |
| `module-page-grade` | The module page of grade 6 of the course, from "About the module" of its tile: "Olympiad tasks, grade 6", its number on the course's colour, its version, and Connect | Epic E28 |
| `board-home` | Home with the check board "Introductory block" connected in Subjects: its card among the modules, its kind "Fixed set" in yellow, "11 tasks · checked by AI", a grey square for each task, and its tasks' tile alone — "Ready-made tasks, in order", "Solved 0 of 11 · next, task 1" — with Solve | Epic E24; the fixed set, epic E28 |
| `board` | A task of the check board on the sheet of a task from paper — the same tool bar, dotted sheet, counter and row of debug, Ask, Hint and Check —, its statement the module's text on the tracing paper, opaque, white, under the sign "Task of the module", with no photo; the top bar is Back alone, as on a task from paper | Epic E24, for the author's approval |
| `board-tasks` | The check board's tasks, from the counter at the right | Epic E24, for the author's approval |
| `board-long` | A task of the check board whose statement wraps to three lines: the tracing paper as tall as its text | Epic E24, for the author's approval |
| `board-scale` | The statement chosen by its grip: its frame, corners and bar of scale, with no Recognise — the text is the module's | Epic E24, for the author's approval |
| `board-ask` | The tutor's one panel on a task of the check board | Epic E24, for the author's approval |
| `board-not-yet` | "Not yet" on a task of the check board, the wavy line under the place of the mistake | Epic E24, for the author's approval |
| `board-correct` | "Correct" on a task of the check board, its card's OK, and in the row Check beside "Next task", the row's own | Epic E24, for the author's approval |
| `board-home-solved` | Home after a task of the check board was solved: its first square green, "Solved 1 of 11 · next, task 2" | Epic E28 |
| `board-fixed` | Home, the yellow mark "Fixed set" of the check board opened: "The tasks of this module are the same for everyone and never change", the tasks in order, the squares as tasks, the AI's check, no skill mastered by them, and Got it; it names no number of tasks | Epic E28 |
| `board-dots` | Home, the squares of the check board's tasks opened: "The module's tasks", how many in order, the task under the pointer — the next one, "Task 2 · next", until the pointer is on another —, Solved and Not solved yet each with its count and meaning, the order of the sheet, Solve with no number of a task, and Got it | Epic E28 |
| `module-task` | A task of the olympiad module, from Solve on its card, on the sheet of a task from paper — the same tool bar, dotted sheet and row of debug, Ask, Hint and Check, as on the check board —: its statement the module's text on the tracing paper under the sign "Task of the module", the module's picture under it, here three squares of matches, and under them "Answer options", shut; the tracing paper opaque, white, the sheet's grid not through it; at the right, in place of the counter, the pill of the skill the tasks train, "The tutor picks" while the tutor chooses; no solving steps, no solving mode and no title | For the author's approval |
| `module-task-options` | "Answer options" tapped: five options as chips in its place, the key and four of the module's trap values, in a shuffled order; the tracing paper grows to hold them | For the author's approval |
| `module-task-option-wrong` | A wrong option tapped: "Not yet" at once, with no Check and no model reading it, "You chose 12", the option orange `#FFF1E6` with a ring `#FF9500` and its text `#A04100` struck out, and the tutor's words on that trap; the others still take a tap | For the author's approval |
| `module-task-option-correct` | The right option tapped next: "Correct", the option green `#248A3D` with a white tick, the others at 0.4, the one struck out too, and none taking a tap, and "Next task" in the row | For the author's approval |
| `module-task-skill` | The skill's pill: "Which tasks to solve?", the same choice as the tile on Home — under the pill on the iPad, a sheet from the bottom on the phone | For the author's approval |
| `module-task-own` | A skill of the learner's own chosen at the task: its name in the pill, its sign green; the next task is on it | For the author's approval |
| `module-task-hint` | Hint: the tutor's one panel, the task's leading question | For the author's approval |
| `module-task-not-yet` | "Not yet" on a task of the olympiad module, the wavy line under the place of the mistake | For the author's approval |
| `module-task-correct` | "Correct", and "Next task" in the row: the engine's next task within the skill | For the author's approval |
| `module-task-reading` | The work being read: "Reading your work…" on the card | For the author's approval |
| `module-task-reading-closer` | The work gone on to the next model: "Looking more closely…", "The first look wasn't sure — now a closer one", the spinner in a tinted disc whose ring pulses, and three dots of the models — the first done, the second pulsing, the third hollow — coming in one after another | For the author's approval |
| `module-task-rung` | "Not yet", the hint in the tutor's panel, with "Report a problem" | For the author's approval |
| `module-task-alt` | "Explain differently": the hint in other words | For the author's approval |
| `module-task-report` | The form "Report a problem" with the tutor's words, the same as in a lesson | For the author's approval |
| `module-task-full` | The tutor's sheet over the whole screen: the phone's grabber | For the author's approval |
| `module-task-quota` | The tutor's time used up: Check reads no work, "Not checked" on the card | For the author's approval |
| `module-choice` | A task with a choice: its options behind "Answer options" under the statement, as on every task of a module, the tracing paper's own extension; the sheet stays the learner's to work on | For the author's approval |
| `module-choice-empty` | Check on a task with a choice, which reads no handwriting: "Choose an answer first" | For the author's approval |
| `module-choice-wrong` | The options opened and a wrong one tapped: "Not yet" at once, "You chose December", and the tutor's words on that trap | For the author's approval |
| `module-choice-correct` | The right option tapped: "Correct", checked by the key, no model reading it | For the author's approval |
| `module-long` | A task whose statement is four lines, with its picture of dots: the tracing paper as tall as both | For the author's approval |
| `essay-sheet` | A short essay, from Solve on its card, on the same sheet of a task from paper, lined: its topic the module's text on the tracing paper, the row's Done between Hint and Check, and the tutor's panel with no field | For the author's approval |
| `essay-sheet-feedback` | Check on an essay: "Feedback" on the card, the feedback by the rubric in the tutor's panel, Done on the card | For the author's approval |
| `essay-sheet-panel` | The feedback in the tutor's panel | For the author's approval |
| `essay-sheet-done` | Done: the marks by the criteria in the tutor's panel, to an adult; the essay is over | For the author's approval |
| `essay-sheet-next` | "Next task": the module's next essay on a clean sheet | For the author's approval |
| `solve-kept` | A page opened from the solving history: its picked tasks with the work kept, and no verdict, which the device does not keep | First slice |
| `legal-access` | The page Accessibility, from Help | First slice |
| `map` | The skill map of olympiad maths, from Subjects: "Subjects" back, the module at the title, the legend with the count of each state, and the map in its frame — its 45 skills in four tiers and two anchor skills of other modules above them; on the iPad the tiers are columns left to right, each skill level with the mean of its prerequisites, each column its count of mastered and a square for each skill, and every link drawn, green from a skill mastered; on the phone the tiers are bands top to bottom, two skills to a row | Epic E24, for the author's approval |
| `map-skill` | The skill map, a skill chosen: its whole chain — what it builds on and what it opens — lit, the rest dimmed, and its card at the bottom of the screen, a sheet on the phone: its state, what it is, Practise, and the skills it builds on and opens as chips that choose them | Epic E24, for the author's approval |
| `map-skill-locked` | The skill map, a locked skill chosen: what it waits for in place of Practise | Epic E24, for the author's approval |
| `map-modules` | The skill map, its module chosen in a pop-over at the title | First slice |
| `map-essays` | The skill map of short essays: every skill "Feedback by criteria" | First slice |
| `cog` | The cognitive map, its place in the row of places, on the phone the tab bar's: the title and its line "23 of 63 mastered · +4 this month · 5 due for review", the tabs Skills, Progress and Portrait, "Next" and "?" — Progress, Portrait, "Next" and the goal's Change stand in their places, shut —; the goal's bar — the area "Logic and reasoning" first and the skill ★ Perspective second, as the brief sets them, each a numbered chip —, on the phone a card whose last row names the next task and why; the six areas, two columns on the iPad and one on the phone, the goal's area ringed and numbered, each its count, the month's gain and a bar of its states, and its skills as cells by depth, a gap at each next step — a tick, the review's arrow, a half circle, an open or a shut lock, the rubric's bubble —, the goal's skill with ★, the cells on the path to it ringed, an anchor skill with a black diamond; and the key under them. A cell is 40 px on the iPad and 34 on the phone, in a target of 44 | Epic E30, for the author's approval |
| `cog-loading` | The cognitive map while it is read: the title, the tabs, "Next", "?", the goal's frame and the key stand; its line, the goal's chips, on the phone the next task, and the six areas' cards — three rows of two on the iPad, one column on the phone, each its initial, name, count, bar and as many cells, by the same tiers, as the map will draw — are grey shapes with a light sweeping across them; the key stands under them, where it stands under the map | Epic E30, for the author's approval |
| `cog-skill` | A cell tapped, Endgame: its pop-over over the other column, its bottom at the card's on the last row, a sheet from the bottom on the phone — the area and the modules that teach it, its name and state, "First master" with the three skills on its path, each a step that opens its own pop-over, or what it builds on when nothing is in the way, what it opens, and the button to practise it, here "Locked for now"; the cell outlined and the cells of its path ringed | Epic E30, for the author's approval |
| `cog-legend` | "?" tapped: the legend hangs from it, a sheet on the phone — the five states and the rubric's mark, each its cell, then an area in the goal, a skill in the goal, the ring of the path, the anchor skill's diamond and the gap of the next tier | Epic E30, for the author's approval |
| `lesson` | A lesson, its explanation: a card to read, with "Read aloud" | First slice |
| `lesson-segments` | A lesson, its segments in a pop-over, from the line under its title | First slice |
| `example` | A worked example, before "Next" | First slice |
| `example-demo` | A worked example, all its parts shown | First slice |
| `lesson-end` | "Lesson complete" after the worked example: "Next lesson", "Solve", "Back to Home" | First slice |
| `camera` | The camera of the paper flow, from "Take from my paper" | First slice |
| `pick` | The tasks the AI found on the photographed page, every one picked | First slice |
| `pick-file` | "From a file" on Home: a photo or a scan chosen on the device goes, with no viewfinder, to the same page to pick the tasks on; "Another file" in place of Retake, and Back leads Home | For the author's approval |
| `pick-finding` | The page while the AI finds its tasks: no frame yet, "Finding the tasks on the page…" in the middle of the top bar, by a spinner, Start shut, and a blue line sweeping the page down and up, its glow the same above it and below it | First slice |
| `pick-drag` | A frame being dragged round a task the AI missed, from one corner to the opposite: it follows the finger, back too, and looks as the frame it becomes | First slice |
| `pick-adjust` | A frame the AI found, Equation (2), moved left and up by its middle and made larger by its corner: every frame, found or drawn, has the corner at its bottom right, a drag of its middle moves it, and a tap still picks it or leaves it out; only a drawn frame has the cross | First slice |
| `pick-frame` | A task the AI missed, framed by hand: the rectangle dragged round it became a frame, with its cross and its corner | First slice |
| `pick-ask` | The tutor's panel on the page to pick from: its line on what it takes, the field with a request about the frames typed, and the microphone | First slice |
| `pick-asked` | The request sent: the left column's three equations found anew and picked, the learner's request and the program's line "Found 3 tasks" in the conversation, and Undo | First slice |
| `pick-asking` | The request sent and its frames awaited: "Finding the tasks…" in the conversation, and in the field Stop, a white square on black, in place of Send | First slice |
| `pick-stopped` | Stop pressed: the finding called off, the frames as they were, the request gone from the conversation and back in the field, and under it "Stopped: your question is back in the field — change it and send it again." | First slice |
| `pick-none` | The AI found no task on the page: a card of cool white of its own just above the bar, which keeps its size — a dashed blue ring round a frame dragged from its corner, "No tasks found." and that a frame can be dragged round each task to solve —, the note lifted above it, Select all and Start shut | First slice |
| `pick-corner` | A corner of a frame tapped: the card above the bar in cool white, its dashed ring round two opposite corners, "Now tap the opposite corner of the task." | First slice |
| `pick-failed` | The finding failed: the card in a red tint, a red disc with "!", "No connection." and "Find the tasks again" at its end | First slice |
| `pick-outcome` | The AI could not find the tasks: the card in a red tint, "The tutor can’t answer right now." and that a frame can be dragged round each task | First slice |
| `pick-closed` | AI closed to the learner, the tasks found: the card in warm white, an orange ring with "!", "Without the AI a task from paper can’t be checked.", Start shut | First slice |
| `solve` | A picked task on a clean sheet that runs under the top bar, its crop as tracing paper, and above the crop its sign, "Photo of the task" | First slice |
| `solve-hand` | Hand chosen in the tool bar, and the sheet moved by it right of the page: the dots go on past the screen | First slice |
| `solve-select-modes` | Select tapped again in the tool bar: its menu of shapes, Lasso and Rectangle, the one in use marked | First slice |
| `solve-select-lasso` | Select: a dashed lasso drawn around the second of two lines on the sheet | First slice |
| `solve-selected` | What the lasso held almost wholly, of the layer it began on, in a dashed box with a round grip at each corner, with Copy and Delete above it; a drag inside the box moves it, a drag of a corner scales it | First slice |
| `solve-select-moved` | The selection moved by a drag inside its box, still selected; Undo puts it back | First slice |
| `solve-select-copied` | Copy: a copy of the selection just below it, selected in its place | First slice |
| `solve-select-scaling` | A corner of the box dragged: what is taken scales from the corner across, its shape kept, the lines growing with it; the share, 150%, stands in place of Copy and Delete | First slice |
| `solve-select-scaled` | Scaled up to 150% from the top left corner, still selected; Undo puts it back | First slice |
| `solve-select-shrunk` | Scaled down to 60%, still selected: a quarter to four times its size, and never below 24 on its longer side | First slice |
| `solve-select-rect` | A rectangle begun on the task: it takes the strokes on the tracing paper alone, not the sheet's under it | First slice |
| `solve-scale` | The tracing paper chosen by its grip: a frame and four corners, which scale it from the corner across, and under it the bar of scale — Smaller, the percentage, here 90%, which sets it back to 100%, Larger, Fit, Opaque and Recognise, on the phone in two rows, Fit ending the first; a press on the sheet lets it go | First slice |
| `solve-opaque` | Opaque pressed, a toggle shown pressed: the photo of the task lies on white, and the sheet's dots and the strokes under it no longer show through it; pressed again, the paper is see-through, as it comes; each task keeps its own | For the author's approval |
| `solve-recognising` | Recognise pressed: a light runs over the crop, the sign and the button say "Recognising…", and the button takes no press | First slice |
| `solve-text` | The statement read: its text in place of the photo, the sign "Recognised by AI", and the button Original, which gives the photo back | First slice |
| `solve-text-fraction` | The statement read on Equation (3), which the page prints with a fraction bar: the fraction built up, its numerator over its denominator, the letter in italics, as canvas draws the reading’s `\frac` | First slice |
| `solve-zoom` | Zoom in, in the tool bar after Clear, pressed twice: the sheet at 150 % about the middle of what is in sight, the ink and the tracing paper with it; at 200 % Zoom in is off | First slice |
| `solve-zoom-out` | Zoom out pressed twice: the sheet at 50 %, more of it in sight, and Zoom out off; a pinch of two fingers sets any zoom between 50 % and 200 % | First slice |
| `solve-lines` | The grid's button, last in the tool bar, tapped once: the dots give way to lines, and its icon to lines; next blank, then squares, then dots again | First slice |
| `solve-ask` | The one tutor's panel on a task from paper, as on every screen: its line that a question goes by text or voice, a question of two lines typed in the field, which grows with its lines up to five — Enter sends, Shift+Enter breaks the line —, the speaker in the head, Hint |
| `solve-asked` | The question sent: the learner's line, and the tutor's answer — a question that leads on, never the answer — with "Report a problem" |
| `solve-listening` | The microphone pressed: "Listening…" in the head and the wave in place of the field, and Stop |
| `solve-asking` | A question sent and its answer awaited: "Tutor is writing…", and in the field Stop, a white square on black, in place of Send |
| `solve-stopped` | Stop pressed: the request called off, the question gone from the conversation and back in the field, and under it "Stopped: your question is back in the field — change it and send it again." |
| `solve-dictated` | The speech as text in the field, "From your voice: read it, correct it, then send." under it, and Send; sent, it bears "Said" and its length |
| `solve-grown-pin` | The key of grown-up mode in the panel's head tapped: a dialog over the dimmed screen — the lock, "Grown-up mode", "Enter your PIN…", four dots, the keypad with Cancel and ⌫, and "The PIN is 5555 for now." |
| `solve-grown-wrong` | Four wrong digits: the dots cleared, and "Wrong PIN. Try again." in red |
| `solve-grown-on` | The PIN entered: the key filled in the head, the orange band "Grown-up mode · No limits, up to the full solution" with Turn off, the line "Grown-up mode on", and the field "Ask for anything…" |
| `solve-grown-written` | A line written by the learner, and "Finish the solution on the sheet" sent: the tutor writes the next lines under it on the sheet, stroke by stroke at the speed of a hand but all within 3 s, at once with reduced motion, while the head says "Writing on the sheet…", and says "Done" in a bubble marked "Grown-up mode" |
| `solve-grown-asking` | A request in grown-up mode awaited: "Writing on the sheet…" and Stop; an act already being drawn has no Stop: it takes 3 s at most |
| `solve-grown-struck` | "Cross out the second line in red" sent: a red stroke through the second line |
| `solve-grown-erased` | "Erase the second line" sent: the second line gone, its red stroke with it |
| `solve-grown-hatched` | "Hatch the second line with a 2 mm grid" sent: a blue grid over the second line, dozens of strokes drawn within the same 3 s, and Undo takes the grid back whole |
| `solve-grown-off` | Turn off pressed: the band gone, "Grown-up mode off: the tutor's limits are back", and the tutor's strokes left on the sheet |
| `solve-tasks` | The list of the picked tasks, the framed one among them | First slice |
| `solve-empty` | Check without work: "Write your solution first" | First slice |
| `solve-reading` | The work being read: the crop with the strokes on it, a blue line sweeping it across, its glow the same on both sides of it | First slice |
| `solve-reading-closer` | The work gone on to the next model, for a profile without the right of the debug mode: the card of `task-reading-closer` — "Looking more closely…" and the dots of the models —, and in the open tutor's panel "Looking more closely" in place of "Reading your work". In Play the demo's first Check of a task goes there after 1.3 s, and to its verdict 1.6 s later | First slice |
| `solve-debug-reading-closer` | The same for an account with the right of the debug mode: in place of the dots the models by name — Haiku 5.5 with a tick, Sonnet 5.5 pulsing, Opus 5.5 outlined, the short names on the phone —, as the Log of `solve-debug-log` has the same Check | An account with the right alone |
| `solve-not-yet` | "Not yet" as a card, the first rung in the tutor's panel, and the wavy line under the place of the mistake: the demo's profile has "Show where" on | First slice |
| `solve-correct` | "Correct", its card's OK, and in the row Check beside "Next task", the row's own; Hint leaves the row | First slice |
| `solve-all` | Every task of the page over: "New photo" | First slice |
| `pick-several` | A frame dragged by hand round two equations of the page at once | First slice |
| `solve-several` | Check of a frame of two tasks, each with a verdict of its own: "Not yet · 1 of 2 correct", and a tick or a cross on a white halo by each answer on the crop; a second Check, "Correct · 2 of 2" | First slice |
| `olympiad` | A problem of an olympiad book on its sheet: the answer is an option circled on the crop | First slice |
| `solve-circle` | Check with no option circled: "Circle an answer first" | First slice |
| `solve-nokey` | A task that could not be checked, "Couldn't check this one"; hints still work | First slice |
| `pick-debug` | The page photographed by an account with the right of the debug mode: the debug button beside the tutor's at the start of the bar, and its window's Models — the first model for every call, a second to read the work | An account with the right alone |
| `solve-debug-log` | A Check by an account with the right of the debug mode: the debug button first in the row, before Ask, and its window's Log — each call, what the model returned, its cost, the session's total, and Export beside a Check; as admitted, the work read in two attempts, Haiku's unreadable and then Sonnet's, as each call asks the next model only when the one before did not do | An account with the right alone |
| `solve-debug-export` | A Check of the Log exported: its truth — for each task of the frame its statement, formula, key, value read and verdict, and a note — filled in from the calls for the developer to correct, and Save case, a file of `DebugCase` that `tutor-eval -paper` reads | An account with the right alone |
| `solve-debug-errors` | The window's Log as the app's log: what the app, `api`, the canvas and the camera said, newest first, with the AI's calls among them; "2 errors" tapped, the errors alone — a refusal of `api` with its trace, an uncaught error of the app with its stack —, and the red count on the tab | An account with the right alone |
| `solve-debug-filter` | The Log's filter: the levels — errors, warnings, info, debug — and the sources — the AI's calls, `api`, the canvas, the app —, each with its count, and "Show everything" | An account with the right alone |
| `solve-debug-runs` | The Log with info in a row folded: two entries of info or more one after another in a card are one row — the names with their counts, newest first, how many, from where and when, and the count beside the chevron; an entry alone, and every other level, as before; a warning, an error or an AI call ends a run | An account with the right alone |
| `solve-debug-run-open` | A run of info opened by a tap: its entries under its row, indented on a light tint, each opening its details as any entry does; a tap again folds it, and an entry coming keeps it open | An account with the right alone |
| `solve-debug-perf` | The window's Performance: the frames a second, the worst frame of each half-second over the last 30 s, the main thread's busy time, what the canvas holds and paints, memory estimated from what the app holds, the device, Pause and Copy, and the switches "Show on the canvas" and "Flash what is repainted" | An account with the right alone |
| `solve-debug-hud` | "Show on the canvas" on and the window closed: a dark strip at the top left of the canvas with the frames, the busy time and the memory, which takes no touch | An account with the right alone |
| `later-who` | "Who's learning?" with the children Comet and Juniper, four narrower cards | Later · E4 app |
| `later-add` | "Add a learner": the steps of a parent's consent | Later · E4 app |
| `later-pin` | The owner's profile behind the PIN | Later · E4 app |
| `later-home` | A child's home | Later · E4 app |
| `later-switch` | A child's profile menu: "Settings" with a lock, behind the PIN; Help outside the PIN, open to the child | Later · E4 app |
| `later-help` | A child's Help inside the profile's menu, with the helplines | Later · E4 app |
| `later-grownups` | "Settings" on a child's home: the PIN inside the profile's menu, past it the section for adults | Later · E4 app |
| `later-settings` | Settings past the PIN on a child's home: the child's page, "Learner" under the name | Later · E4 app |
| `later-pip` | Pip, a child's tutor, with its text field and microphone | Later · E4 app |
| `later-kinds` | The canvas kinds of other authors, under «…» in the top bar of a task from paper | Later · E5 |

"N of M mastered" — on a module's card on Home and in Subjects, on its page, on a tier of the skill map and for a grade of a course — counts the skills mastered and those time to review: a skill to review is still mastered, its review date come.

A state shows its demo: the first Check of a task is "Not yet" and the second "Correct", so that a lesson and a page show every part. That is the mockup's convention, not behaviour: the program decides each verdict of a task of a module by the key, and the model's Check each verdict of a task from paper. On the demo's pages the AI finds five of the six equations and all six problems; one problem, the staircase, the mockup draws as unchecked.

### The template, part by part

Each part of a template opens with a comment `<!-- ============ … ============ -->` at its line of its file, `Main.dc.html` or `CognitiveMap.dc.html`; `just mockup-test` holds these lines to them. What a part draws on the phone is in the rules `.nt-phone` at the end of the helmet's styles of `Main.dc.html`, and in the rules `.cm-phone` of `CognitiveMap.dc.html`.

| Line and part | What it draws |
|---|---|
| `Main.dc.html:664` — Surfaces | The sheet, two screens tall and three wide, the task's page at its left: for a task from paper and a task of a module dotted, for a short essay lined; in a lesson squared or lined, the module's; the number line and the geometry board of other authors |
| `Main.dc.html:728` — Camera | The camera's viewfinder |
| `Main.dc.html:770` — The photographed page | The page to pick tasks on: the tasks the AI found, the learner's frames with their cross and corner, and the frame being dragged |
| `Main.dc.html:813` — Ink on the screen | The learner's strokes, the eraser's targets, the tutor's marks: a lesson's box, the wavy line of "Show where" |
| `Main.dc.html:858` — Clean sheet | A task's crop over the sheet, the strokes on it, and the wavy line on it; a module's task on it, its text, its picture and a choice's options |
| `Main.dc.html:946` — Author canvases | The sandbox's chip |
| `Main.dc.html:954` — A lesson | The explanation's card, the statement above the canvas, the worked example's parts |
| `Main.dc.html:997` — Top bar | Back, the title and the line under it, the segments' pop-over, «…» of other authors' kinds under "Later", ‹ tasks ›; on the page to pick from what was found in the middle, "Remove all frames" and Retake; on a task of the olympiad module and of short essays the skill's pill and its choice |
| `Main.dc.html:1127` — More canvas kinds | The pop-over of other authors' kinds, under "Later" |
| `Main.dc.html:1157` — Tool rail | The tools of `canvas` as a vertical glass bar — Pen, its colour a dot and a corner for its options, Eraser, Select, which a second tap gives its shapes, Lasso and Rectangle, Hand, Undo, Redo, Clear, Zoom in and Zoom out, and on a task from paper the grid's button, round —, and above them the crop's show and hide |
| `Main.dc.html:1225` — The tutor | One component on every screen where the tutor stands — Home, the page to pick from, a task from paper, a task of a module, Pip under "Later" —, set by `tutorKit` of the script: its context and which of its parts are on. "Ask" in the bottom row — of a task from paper, of the check board and of a lesson —, the round button at the start of the bar of the page to pick from, the pill on Home, and the button at the right edge only on a screen with no row; the panel: the head with the quota and the speaker, the steps, the conversation, the context's buttons, the field with the microphone and Send |
| `Main.dc.html:1528` — A lesson | The row of actions of the explanation and the worked example, the segments, "Lesson complete"; "Report a problem" after it, on every screen. Its parts of a task in a lesson — the step's pill, the options, the solution's confirmation, the solving mode — no state reaches while the lessons are remade (Д309) |
| `Main.dc.html:1698` — Pick | What left the device, the cards of what the page says, Select all, Start |
| `Main.dc.html:1741` — Solve | The list of the tasks, the bar Hint · Check, the verdict as a card |
| `Main.dc.html:1840` — Debug | Only for an account with the right of the debug mode: the debug button beside the tutor's and its window, Models, Log and Performance, and Performance's strip on the canvas |
| `Main.dc.html:2168` — Sign-in | The sky, the language, and on the card the sign-in, the invite code, "I am 18 or older" and the texts |
| `Main.dc.html:2294` — The owner's profile | The name, the country, the avatar |
| `Main.dc.html:2358` — Who's learning | The profiles, "Add a learner", the PIN, the steps of a parent's consent, the demo's switch |
| `Main.dc.html:2455` — Home, Subjects, the module page and the skill map | The row of places, or the phone's tab bar, and the pills at the right — the ring of the tutor's time, the tutor, shut, the notifications, the profile's menu —, drawn by app's own elements and classes and the styles `.ph-home` of the helmet, app's theme; Home's "Tasks from my paper", the modules' cards with the tiles of their lesson and their tasks, the legends of their squares, and their shapes while read; a course's card, its grade behind a pill with the list of its grades, and its label Evolving with its pop-over, the gradient of its sparkle at the top of the part; the module's lessons; Subjects, its cards with "About the module" in their bottom row, and a course's card, a tile a grade with "About the module" and "Skill map", and the pop-over of Connect; the module page over them, at the end of the part — its top row, the header, the facts, About the module, the examples, the skills by tier, Information and Disconnect, and its shapes while read —; the skill map's frame and the sketch of what `skill-map` draws; the cognitive map, `CognitiveMap.dc.html` drawn with the device and whether it is read; and the pop-overs — For grown-ups with the hint mode and its PIN under "Later", Help, the profile's menu, the notifications, the tutor's time, the solving history, the legend, the module of the map, which tasks to solve |
| `Main.dc.html:3204` — Settings | The section for adults as a device's settings: the sidebar on the iPad or the list on the phone, the page and its bar with Save, the grouped lists with their captions and notes, the ticks, the switches and the speed's segments |
| `Main.dc.html:3338` — Waiting | The ground of the screen to come — the sky or the page — and the spark pulsing in its middle |
| `Main.dc.html:3356` — A legal text | The gist of a text, or the page Accessibility |
| `CognitiveMap.dc.html:150` — The head | The title and its line of what is mastered, the tabs Skills, Progress and Portrait, "Next" on the iPad — on the phone the goal's card names the next task —, and "?", the legend hanging from it, a sheet on the phone |
| `CognitiveMap.dc.html:193` — The goal for the tutor | The goal's bar: its items as numbered chips, an area with its share mastered and a skill ★ with the steps left, and Change; with no goal its line and "Set a goal"; on the phone a card, the next task and why in its last row |
| `CognitiveMap.dc.html:224` — Skills | The areas, two columns on the iPad and one on the phone, each its initial or its number in the goal, its count, the month's gain, the bar of its states and its cells by depth, and a skill's pop-over: over the other column on the iPad, a sheet on the phone |
| `CognitiveMap.dc.html:303` — While the map is read | The areas' cards where the map will draw them, their initial, name, count, bar and cells as shapes |
| `CognitiveMap.dc.html:323` — The key under the map | The marks of the cells, centred, with no words beside each cell |

## Two sizes, and the rules between them

The mockup is drawn in absolute CSS px for its two sizes, and the sign-in for a computer too; `app` and `canvas` lay their screens out by the rules below, from the width of the viewport, not from the kind of device (WCAG 1.4.10).

- **The phone's layout — a width below 600 CSS px.** It is the reference of 390 × 844: one column that scrolls; the row of places a tab bar at the bottom — Home, Subjects, Cognitive map —, each its icon over its caption, and the mark at the top left; the tool bar of `canvas` the same vertical glass bar at the left edge; the tutor a sheet from the bottom, at half the height with the task in view above it, its grabber, tapped or dragged, taking it to the whole screen, up to its top; a pop-over a sheet from the bottom with a close button, which a tap outside closes; «…» of other authors' kinds, under "Later", a button of the right bar; a legal text over the whole screen; the steps of the way in on the sky with the trail out of view, the name and the language at the top: the sign-in's card, the form alone, in the middle of the screen below them — under them, the page scrolling, where the screen is too short —, and a later step's card right under the name; the skill map's tiers from top to bottom; the module page one column over the tab bar, its facts three to a row, two where there are four, and its tiers, examples and facts of Information one under another; the statement of a task folded to one line; the card of a verdict above the bottom row, 16 from the left, and from the right 16 on a task from paper, as its row, and 84 on a task of a module.
- **The tablet's layout — 600 CSS px and wider.** It is the reference of 1194 × 834: on Home, Subjects and the skill map the row of places at the top left, beside the mark — from 72em each place its icon and caption, below 72em its icon alone but the current one, the same words as its tooltip —, and the ring of the tutor's time, the tutor, shut until it comes, the notifications and the profile's menu at the top right; on a canvas the top bar a glass pill at the top left, the tool bar at the left edge, the tutor's panel 400 px wide at the right, from under the top bar to 16 px from the bottom, and the sheet slides left while it is open, so that the task stays in view; on the module page the facts in one row, the examples as many to a row as fit 280 px wide — three —, the tiers as many as fit 240 px wide — up to four —, each example's skill, band and difficulty one under another and each tier's number above its name, so that no word of theirs breaks, and Information three to a row; pop-overs hang from the button that opens them.
- **An iPad in portrait, 834 × 1194,** is the tablet's layout. Home keeps its places in a column 834 wide: the cards of the modules two in a row instead of three, and "Take from my paper" under the next lesson; The sign-in's trail is cut by the left edge, by the rule of the way in below. The module page has two examples and two tiers to a row. On a canvas the tutor's panel keeps its 400 px and the sheet slides under it. The top bar of the page to pick from — the name, what was found in the middle, "Remove all frames" and Retake — keeps one row: where its words do not fit, as in portrait and on a phone, the name and the two captions go together, back and the two buttons each their icon alone, and only where even the icons do not fit beside what was found do the buttons go below; `app` measures the row, not the width, since the captions of each language differ. The mockup draws the iPad in landscape, where the words fit, and the phone, where they do not.
- **A computer** is the tablet's layout. Home keeps the width of the reference, 1194 px at most, centred on the page's colour; the sign-in's sky fills the window, its trail and card keep the iPad's places in a middle of 1194 × 834, centred both ways, and its logo and language stand 24 below the window's top, at that middle's edges — the board `Desktop.dc.html`, 1920 × 1080; a canvas fills the window — the sheet is wider than any screen, and moves under the hand or the wheel —, with the bars at the same edges.
- **The way in at any width** steps at no width: what the phone has otherwise than the iPad — the name's inset and size, the language's inset, a later step's card under the name with its padding of 24 and 20, its radius of 28 and its heading of 32 — goes from the iPad's value at 1194 to the phone's at 390 along a line. The trail keeps its size, 600 × 834, the window's height at most and never its width, at the left of the middle; a window narrower than the middle slides it out past the left edge, 82 before the card, which keeps 72 from the right until it is centred, 440 wide at most and 16 from each edge below. The sign-in's card keeps the iPad's look at every width — its padding of 40, radius of 32 and heading of 40 — and stands in the middle of the room below the name, raised a little the wider the window, to where the iPad has it.
- **A phone in landscape** is the tablet's layout by its width; its height of 390 holds the tool bar, which scrolls inside its glass when it does not fit.
- **320 CSS px,** and a zoom of 400 % of 1280: the phone's layout reflows with no horizontal scroll of the page; only the sheet scrolls both ways, as WCAG 1.4.10 allows a two-dimensional layout. The vertical bar fits its width, and where its nine buttons of a task from paper are taller than the window, it scrolls inside its glass.
- Every target is at least 44 × 44 CSS px, the grabber 88 × 44 (WCAG 2.5.5).

## The style

**Colours.** The roles, by the colours of the template:

| Role | Colour |
|---|---|
| The page | `#F2F2F7` |
| The sky of the sign-in, of the owner's profile and of "Who's learning?" | `#0B0D2E` under four radial glows — `#5B5FE0`, `#0A6BD6`, `#B8325A`, `#E0901E` —, its stars and the trail's stops white at 0.3–0.9 and 0.14; the language's pill `#161A3D` at 0.4 with a ring of white at 0.4 |
| "Who's learning?" | "Sign out" `#FFFFFF` on glass of white at 0.12 with a ring at 0.25; a profile's card `#161A3D` with a ring of white at 0.14, the avatar's ring white at 0.16, the name `#FFFFFF`, whose profile white at 0.6, "Start" `#2B66F6` with white words; "Add a learner" glass of white at 0.12 with a ring at 0.25, its dashed circle white at 0.35 and its plus at 0.55, its name white at 0.8 while disabled and `#FFFFFF` once open, the line why white at 0.9; the focus ring white |
| The owner's profile | the card `#161A3D` with a ring of white at 0.12, its heading `#FFFFFF`; the avatar's ring white at 0.08; "Choose an avatar" and "Choose" `#8FB8FF`; the rows white at 0.07 with a ring and a line between them of white at 0.1, the labels `#FFFFFF`, the values white at 0.85, the placeholder at 0.55, the chevron at 0.4; the hint white at 0.55; "Continue" `#2B66F6` with white words, white at 0.12 with its words at 0.5 while disabled; a pop-over opaque white, as the sky would show through the light screens' glass |
| The sign-in's card | `#161A3D`, a ring of white at 0.12; on it text `#FFFFFF`, secondary text white at 0.8 and 0.72, "Privacy and legal information" white at 0.6; the line for grown-ups white at 0.1 with a ring at 0.18, its words at 0.88; a link and Back `#64A8FF`; a field or a box white at 0.08 with an edge of white at 0.5, `#64A8FF` 2 px for the one to fill; an unticked checkbox a ring of white at 0.55; a disabled button white at 0.12 with its words at 0.5; the tick of "Signed in with Google" `#30D158` |
| Google's button | Google's own, its light theme: `#FFFFFF`, a stroke of 1 px `#747775` inside, `#1F1F1F` text and the standard "G" (sources 4.8) |
| A card, a pop-over, the sheet | `#FFFFFF` |
| Text | `#1D1D1F` |
| Secondary text, captions, a close button | `#6E6E73` |
| The text of a segmented control | `#3A3A3C` |
| The accent: a primary button's fill, the selected tool, the focus ring | `#0071E3`, white text on it |
| The accent as text: a link, a selected option's word | `#0071E3` in the template; `#0066CC` for text, by the contrast below |
| "Correct", done | `#248A3D` |
| "Not yet", a mistake | `#C93400` |
| A hint | a fill `rgba(255,204,0,0.20)`, its caption `#9A5B00` |
| The tutor's words on the sheet | `#23308C` |
| The tutor's wavy mark of "Show where" | `#E8590C`, 2.4 px, under the place of the mistake |
| A frame the learner drew on the page | the accent's fill and ring of a found task, and a dashed white line inside |
| The skill states: mastered, time to review, in progress, ready to start, locked | `#34C759`, `#FF9F0A`, `#0A84FF`, `#B9D7FF`, `#E5E5EA` — on the skill map their fills, borders and words are `MAP_LOOK` of the script |
| A skill with a rubric | `#7A2EA8` on `#F7F0FC` |
| The grey fills of fields, chips and disabled buttons | `rgba(118,118,128,…)` at 0.08, 0.10, 0.12 and 0.16 |
| The tutor's mark | a gradient `#5E5CE6` → `#0A84FF`, white glyph |
| A message not yet read | a dot `#FF3B30` with a white ring |
| A tooltip | white on an opaque `#1D1D1F`, 12.5 px, radius 9: a translucent fill over the canvas would give a contrast that depends on the strokes beneath it, which axe cannot check. `canvas` draws its tooltip so, and `app` draws its own so with the look of the mockup |

**Glass.** The bars and the tutor's panel float over the sheet as glass: `.glass` of the helmet — `rgba(255,255,255,0.76)`, `backdrop-filter: blur(22px) saturate(180%)`, and a shadow `0 0 0 0.5px rgba(0,0,0,0.08), 0 8px 28px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)`. The tutor's panel is more opaque, `rgba(255,255,255,0.86)`, and on the phone 0.96; a sheet of the phone 0.98. Over the camera, `.glass-dark`: `rgba(44,44,46,0.58)`. Where `backdrop-filter` is not supported, the fill alone holds the contrast below.

**Radii.** Round buttons and the icon targets 22 (a target of 44); the top bar 24 (48 high); the tool bar 26 (52 wide); the tutor's panel and a sheet of the phone 28; cards 14–18; fields and small cards 12; a tooltip 9; marks and bars 2–4.

**Sizes.**
- An icon is 20 px in its target of 44, back 18; its lines 1.9 px, and 2.2 for arrows.
- The top bar: 48 high, 14 from the top, 16 from the left. The tool bar: 52 wide, 16 from the left, centred in height. The tutor's "Ask": 44 high in the bottom row, its icon and its word on a light blue, first in the row — after the debug button where it stands —, and its icon alone, 44 round, on the phone and on the page to pick from; it leaves the row while the tutor's panel is open. The debug button: 44 round, an orange glyph on light orange, first in the row of a task from paper and of the check board and beside the tutor's on the page to pick from, for an account with the right of the debug mode — the demo's account has it —, and leaves with "Ask"; its window is the tutor's panel, 400 wide. The tutor's round button at the right edge, 56, 16 from the right, centred, stands only on a screen with no row.
- A primary button: 52 high, radius 14, 16 px semibold.
- Type: 14 px for the body; 11.5–13 for captions; 15–17 for emphasis; 22–38 for headings. Weight 700 for headings of every size, from 17 px — those of 22–38 px with a negative `letter-spacing` of −0.2 to −0.8 px —, for the headings of cards and for the digits of badges and steps, from 11 px; 400, 500 and 600 for the rest (`app` В71).

**The font** is the system font of `app`: `-apple-system, BlinkMacSystemFont, 'SF Pro Text', system-ui, sans-serif`, as the template's root has it. Caveat, with which the mockup writes the tutor's notes on the sheet and the example of "Show where", and Inter, the type of the photographed page, are not taken: the tutor's notes are in the system font until `app` settles a font of their own, a question its `docs/architecture.md` keeps open.

**Icons.** The mockup draws its icons as inline SVG; they show the place, the size and the weight, not the glyph. `app` and `canvas` draw icons of Material Symbols, Rounded — outlined, and filled for what is selected: the tools of `canvas` by the table of icon values in `docs/architecture.md`, the buttons of `app` in the closed list of buttons without a caption by its own choice, recorded in its `docs/architecture.md`.

**Buttons without a caption** are a closed list: back, close, ‹ ›, the tools of `canvas`, the speaker, Help, the ring of the tutor's time — its number in it, a sign while none is used and once it is used up —, the tutor's button at the edge or in the bottom bar of the page to pick from, the debug button, the phone's grabber and the buttons of the paper flow — the camera's "Take photo", flash and photos, the crop's grip "Move the task" and its show and hide atop the tools, a frame's "Remove the frame" and "Resize the frame", "Remove all frames" and Retake of the page to pick from where its top bar does not fit one row with its words, and "Ask", the tutor's button of the solving screen of a task from paper, and its "Next task", once the task is over, where its bottom bar does not fit one row with their words. Each has its caption as its accessible name and a tooltip of the same words, on hover and on keyboard focus; the mockup gives the new ones no tooltip yet, and «Remove the frame» as the cross's, which `app` and `canvas` draw with one. «…» of other authors' kinds waits for epic E5. The mockup's tooltip is CSS alone (`.tip` of the helmet) and cannot be dismissed by Escape; `app` and `canvas` draw a tooltip of their own that can, as WCAG 1.4.13 asks. Every other button keeps its caption.

**Pop-overs, not panels.** A list or a choice stands behind a small button and opens over the screen: the segments of a lesson, the skill of a module's tasks, the tasks of a page, the sheets on the phone, the profile's menu with Help and the PIN inside it, the notifications, the tutor's time, the module of the skill map, the avatars, the countries. On the iPad it hangs from its button and grows from its corner (`.nt-pop`, 0.2 s); on the phone it is a sheet from the bottom. The screen keeps no static panel but the row of places, the tool bar and the tutor's panel.

**Motion.** Transitions of 0.15–0.35 s, on `cubic-bezier(.2,.8,.2,1)`; `prefers-reduced-motion: reduce` turns off every animation and transition (the helmet; WCAG 2.3.3).

## Contrast

The pairs of the mockup's colours by WCAG 2.2: 1.4.3 for text, 4.5:1, or 3:1 for text of 24 px, or 18.66 px bold; 1.4.11 for what identifies a control or a state, 3:1. The ratios are by the formula of WCAG's relative luminance; a translucent colour is laid over the colour it stands on. `app` and `canvas` take the replacements into their own colours: `app`'s theme is the mockup's style with these replacements.

| Pair | Where | Ratio | Holds | Instead |
|---|---|---|---|---|
| `#1D1D1F` on `#FFFFFF`, on `#F2F2F7` | text | 16.8, 15.1 | 1.4.3 | — |
| `#6E6E73` on `#FFFFFF`, on `#F2F2F7`, on glass | secondary text | 5.07, 4.54, 4.95 | 1.4.3 | — |
| `#6E6E73` on a grey fill of 0.12, on `#E5E5EA` | secondary text on a chip or a locked node | 4.41, 4.04 | no | `#636366` |
| `#3A3A3C` on `#FFFFFF` | a segmented control | 11.4 | 1.4.3 | — |
| `#0071E3` on `#FFFFFF`, on glass over white | a link, a word in the accent | 4.70, 4.70 | 1.4.3 | — |
| `#0071E3` on `#F2F2F7` | a link on the page | 4.21 | no | `#0066CC`, 4.99 |
| `#0071E3` on its own fill of 0.10–0.12 | the word of a selected option or tool | 4.10–3.98 | no for text; 1.4.11 for an icon | `#0066CC`, 4.86–4.72 |
| `#FFFFFF` on `#0071E3` | a primary button | 4.70 | 1.4.3 | — |
| `#FFFFFF` on `#248A3D` | the badge "Correct" | 4.40 | no, below 18.66 px bold | `#1E7A35`, 5.40 |
| `#FFFFFF` on `#C93400` | the badge "Not yet" | 5.28 | 1.4.3 | — |
| `#1E7A35` on `#EAF8EE`, `#B25000` on `#FFF4E5`, `#0058B8` on `#E8F1FE` and `#F3F8FF`, `#6E6E73` on `#F5F5F7`, `#7A2EA8` on `#F7F0FC` | the words of the skill map's nodes | 4.92, 4.78, 5.97 and 6.37, 4.66, 6.76 | 1.4.3 | — |
| `#9A5B00` on a hint's fill | the caption "Hint" | 4.96 | 1.4.3 | — |
| `#23308C` on `#FFFFFF` | the tutor's notes | 11.2 | 1.4.3 | — |
| `#8E8E93` on a grey fill of 0.16 | a disabled button | 2.69 | exempt: an inactive control | — |
| White at 0.8 on white at 0.12 over the sky | "Add a learner", disabled | 4.40 | exempt; but the line that says why it waits is read | the line at 0.9, above |
| `#E8590C` on `#FFFFFF`, on `#FCFCFD` | the wavy mark | 3.58, 3.50 | 1.4.11 | — |
| `#0071E3` on `#FFFFFF`, on `#F2F2F7` | the focus ring, 2 px | 4.70, 4.21 | 1.4.11 | — |
| `#34C759`, `#FF9F0A`, `#B9D7FF`, `#E5E5EA` on `#FFFFFF` | the segments of a module's bar and the swatches of a legend | 2.22, 2.06, 1.48, 1.26 | no | `#30A14E`, `#C77700`, `#3D8BE0` for ready, `#8E8E93` for locked — 3.32, 3.46, 3.52, 3.26 — with a white gap of 2 px between segments; in progress `#0A84FF`, 3.65, stays — the mockup's bar and legend draw them. The words of the states stand beside the bar and in its accessible name |
| `#FFFFFF` on `#30A14E`; `#3D2400` on `#FF9F0A`, `#FFFFFF` on `#0A84FF`, `#0A4FA8` on `#B9D7FF`, `#636366` on `#E5E5EA`, `#7A2EA8` on `#F7F0FC` | the cognitive map's cells: each state's icon on its fill | 3.32; 7.04, 3.65, 5.28, 4.77, 6.76 | 1.4.11 | — : the brief's `#34C759` for mastered gives its white tick 2.22 |
| `#B9D7FF`, `#E5E5EA`, `#F7F0FC` on `#FFFFFF` | the cells of a skill ready to start, locked or with a rubric, on their area's card | 1.48, 1.26, 1.12 | the cell is told by its icon, the rubric's by its frame too, and by its accessible name | — |
| `#1E6B33` on `#E5F6E9`; `#0066CC` on `#E8F1FD`; `#0A3D7A` on `#E8F1FD` | the cognitive map: the month's gain; Change and the goal's icon; the note of the goal in a skill's pop-over | 5.83; 4.89; 9.40 | 1.4.3 | — |
| `#FFFFFF` on `#1D1D1F`; `#0066CC` on the tab bar, white at 0.96 over `#F2F2F7` | the place now in the row of places; the tab bar's | 16.83; 5.52 | 1.4.3 | — |
| `#34C759`, `#F7B500`, `#FF3B30` on `#FFFFFF` | the ring of the tutor's time: below 50%, to 80%, from 80% | 2.22, 1.82, 3.55 | the share is told by the number in the ring, the words of its pop-over and its accessible name; the colour adds to them | — ; the sign with none used `#248A3D`, 4.40, and used up `#FF3B30`, 3.55 — 1.4.11 |
| `#C7C7CC` on `#FFFFFF` | the ring of an unticked checkbox | 1.68 | no | `#8E8E93`, 3.26 |
| `#34C759`; `rgba(120,120,128,0.16)` on `#FFFFFF` | a switch on; off | 2.22; 1.21 | no | on `#248A3D`, 4.40; off `#D1D1D6` with a ring of `#8E8E93`, 3.26 — the mockup's switches draw them |
| A grey fill of 0.10–0.12 on `#FFFFFF` | the edge of a text field | 1.13–1.15 | no | a border of 1 px `#8E8E93` |
| The borders of the skill map's nodes on their fills | `#FFD8A8` on `#FFF4E5` and the like | 1.24–1.29 | the node is told by its word and icon | `skill-map`'s own, by its rule |
| `#FFD60A` on `.glass-dark` over the camera | flash, "Auto" | 12.3 | 1.4.3 | — |
| White on a tooltip | the tooltips | 16.8 | 1.4.3 | — |
| `#FFFFFF`, white at 0.8, 0.72 and 0.6 on `#161A3D` | the sign-in's card: the heading, its text, the captions, "Privacy and legal information" | 16.8, 11.0, 9.19, 6.73 | 1.4.3 | — |
| White at 0.88 on white at 0.1 over `#161A3D` | the line for grown-ups on the sign-in's card | 10.1 | 1.4.3 | — |
| `#64A8FF` on `#161A3D` | a link and Back on the sign-in's card | 6.87 | 1.4.3 | — |
| `#FFFFFF` on `#161A3D` at 0.4 over each glow of the sky | the language's pill | 5.37 over `#E0901E`, 8.35 over `#5B5FE0` | 1.4.3 | — |
| `#0071E3` on `#161A3D` | a primary button's fill, the focus ring, on the sign-in's card | 3.58 | 1.4.11 | — |
| White at 0.5 on a field of white at 0.08 over `#161A3D`; white at 0.55 on `#161A3D` | the edge of a code box; the ring of an unticked checkbox | 5.74, 5.89 | 1.4.11 | — |
| `#1F1F1F` on `#FFFFFF`; `#FFFFFF` on `#161A3D` | Google's button: its words; its fill on the card | 16.5, 16.8 | 1.4.3, 1.4.11 | — |
| `#FFFFFF`, white at 0.85 and 0.55, `#8FB8FF` on the rows, white at 0.07 over `#161A3D`; white at 0.55 and `#8FB8FF` on `#161A3D`; `#FFFFFF` on `#2B66F6` | the owner's profile: the labels, the values, the placeholder, "Choose"; the hint, "Choose an avatar"; "Continue" | 13.9, 10.4, 5.29, 6.91; 5.88, 8.38; 4.85 | 1.4.3 | — |
| White at 0.1 on `#161A3D`; white at 0.4 on the rows | the ring of the rows, the edge of the name's field; the chevron | 1.33; 3.52 | no; 1.4.11 | the name's field a border of 1 px white at 0.5, 4.65 on the rows, as the sign-in's fields; the chevron — |
| `#FFFFFF` on white at 0.12 over the sky | "Sign out" on "Who's learning?" | 9.46 where the sky under it is brightest | 1.4.3 | — |
| `#FFFFFF`, white at 0.7 over the sky | the heading and the line under it on "Who's learning?" | 11.2, 6.91 | 1.4.3 | — |
| `#FFFFFF`, white at 0.6 on `#161A3D`; `#FFFFFF` on `#2B66F6` | a profile's card: the name, whose profile; "Start" | 16.8, 6.75; 4.85 | 1.4.3 | — : the design's `#2F6BFF` gives 4.499 |
| White at 0.9 on white at 0.12 over the sky | the line why "Add a learner" waits, or what it adds | 5.07 at the orange glow | 1.4.3 | — : the design's 0.55 gives 2.97 |
| White, 2 px, over the sky | the focus ring around a card of "Who's learning?" | 5.34 | 1.4.11 | — : `#0071E3` gives 1.14 at the orange glow |
| `#D70015`, `#1E7A35` on `#F2F2F7`; `#0058B8` on `#0071E3` at 0.10 over `#F2F2F7` | the module page: "Disconnect the module", "Connected"; the chip of the rest of the techniques | 4.83, 4.84; 5.35 | 1.4.3 | — : `#0066CC` there gives 4.38 |
| `#0071E3`; a ring of `#8E8E93` on `#FFFFFF` | an example's difficulty: its dots filled, and empty | 4.70; 3.26 | 1.4.11; the dots' accessible name, "Difficulty 2 of 5", says it too | — |
| `#5B2FB0` on `#F1EBFD`; `#0066CC` on `#F2F7FF` | a course's label Evolving; the grade shown in Home's list of grades | 7.28; 5.18 | 1.4.3 | — |
| `#FFFFFF` on `#64D2FF` to `#0A84FF`; a dashed `#8BB8EE` on `#FFFFFF` | the number of a grade, and of one not connected | 1.72–3.65; 2.06 | exempt: hidden, the grade's name and "Not connected" beside it say both | — |

## Where it differs from the documents

The mockup is the look; the documents keep the behaviour. What the mockup shows differently, and who brings it to the documents:

| The mockup | The documents | Who changes it |
|---|---|---|
| The sheet is three screens wide, whatever is written | The sheet goes past the task's page as far as the ink and the tracing paper and one view more, within 10000 × 14000 units | — : the mockup's width is a convenience of the drawing |
| The grid of a task from paper stays as turned while the mockup runs | `app` keeps it in its solving screen's state across the tasks of one visit, and a reload or a new visit brings back dots | — |
| Caveat and Inter | The system font of `app` | `app`, `canvas`: they keep the system font |
| Icons as inline SVG | Material Symbols, Rounded | `app`, `canvas` |
| Colours that fail the contrast above | WCAG 2.2 AA | `app` by its theme, `canvas` by its style properties; the table above |
| A tooltip of CSS alone, which Escape does not dismiss | A tooltip that can be dismissed (WCAG 1.4.13) | `app`, `canvas` |
| Two fixed sizes in absolute px | A layout from the width, down to 320 CSS px | `app`, `canvas`, by the rules of "Two sizes" above |
| The sheet moves by dragging, with no buttons "Up", "Down", "Left" and "Right" | The same, and 2.5.7 a declared nonconformance | `canvas` drops the buttons and declares it, `app` names it on its page Accessibility (Д242) |
| The demo's first Check "Not yet", the second "Correct" | The program decides each verdict of a task of a module by the key, and the model's Check each verdict of a task from paper | Nobody: a convention of the demo |
| The staircase of the demo, and `solve-nokey`: a word problem unchecked, its solution having no one answer | The Check judges a task of any form; "Couldn't check this one" is left for a Check that read nothing of a solution in any slot | `app` shows the state only then |
| `pick-debug`: a second model to read the work | One model chosen for every call of a task from paper: the Check is one call, of one model at a time | `app` |
| `task-reading-closer`: a task of a module whose work went on to the next model | A task of a module reads its work by one reader or a pair at once, with no next model: only a Check of a task from paper goes on | Nobody: `app` shows the state only if a module's reading comes to go on |
| `solve-debug-export`: the truth holds each task's statement, formula and key | The truth is each answer's value read and its verdict | `app` |
| On a task with options, "Circle an answer first" on an empty sheet, and "No circled answer found" or "Two answers are circled" after the reading | `app` does not know whether a task from paper has options: an empty sheet is "Write your solution first", and the reasons `no_final_answer` and `several_final_answers` are "No answer found" and "More than one answer" | `app` |
| The task screen's states that the mockup does not draw — a task already over, the failures, the reasons of an unreadable answer, the lines of a hidden button | `app` draws them by the rules of style here | `app`; the canvas note `t155` names each by the key of its string |
| The texts' gists and versions written into the mockup, and five countries | The texts come from `api` (`LegalService`), and the countries are those the deployment accepts | `app` reads them; the mockup's are a sample |
| The "G" of Google's button drawn by paths of its own | `app` takes Google's own file of the "G", from the assets of its button, with its notice (sources 4.8) | `app` |
| Google's button in the system font | Google's rules give it Google Sans Medium (sources 4.8), and `app` has no fonts of its own | Nobody: the system font, with Google's colours and "G" |
| A tap on "Русский" in the sign-in's language only closes the pop-over | `app` shows its screens in the language chosen | Nobody: the mockup is in English |
| "Privacy and legal information" on the sign-in's card opens the gist of the Privacy Policy | It opens the list of the legal pages | Nobody: the mockup has no list of them |
| The skill map: the tiers as columns on the iPad, every link drawn, a chosen skill's whole chain lit and its card at the bottom of the screen | the release of `skill-map` that `app` takes draws the tiers as bands that wrap, the lines of the expanded skill alone, and its details under its tile; its next release draws them as the mockup does | `app`, once it takes a release of `skill-map` that draws the map so |
| The notifications: a bell without a caption, and "Nothing new yet" | Nothing sends a notification, and the bell is outside the closed list of buttons without a caption | Open: the list takes it, or `app` captions it — the author's word |
| On the phone the profile's menu is its avatar alone | Outside the closed list of buttons without a caption: elsewhere the name stands beside it | Open, with the bell |
| The cognitive map open in the row of places, its six areas, five modules, skills and goal the brief's, synthetic — not Home's three modules | `app` shows the place shut until it builds the screen; the areas are a closed list of `spec` and a field of the module format, the goal a field of the profile | `app`, when it builds the screen; the mockup's data are a sample |
| "?" of the cognitive map, which opens its legend: a button without a caption | Outside the closed list of buttons without a caption | Open, with the bell |
| Subjects: the catalog's descriptions and tags, and "Connect" on the check board | The catalog and what connects are `ModuleService`'s; a module's words come from its manifest | `app` draws them from the contract; the mockup's are a sample |
| The course "Olympiad tasks" only in `home-course`, `home-evolving`, `subjects-course` and `module-page-grade`, by the demo's switch `courseOn`; its grade's lesson, Solve, choice of skill and skill map — of a grade not connected too — open those of the olympiad module, and its module page shows that module's description, techniques, examples and skills | A course comes from `ListCourses`, each grade a module of its own, connected by `ConnectModule`; which grade Home shows is the device's | Nobody: the demo has no module of the course |
| The module page's words — the tagline, the description, which tasks are examples, their bands, skills and difficulty, the techniques — and its counts of tasks, written for the mockup | The words are the module's, in its explanation language: the manifest's `tagline`, `description` and `examples`, `GetExamples` and the technique catalog; the counts are `api`'s, with `GetManifest` | `app` draws them from the contract; the mockup's are a sample |
| The module page leaves the bands out — the fact of the bands, and the band of each example — where the module has one band alone, as the check board and a grade of the course, since one band is no scale | The documents draw a block only where the module has data for it, and say nothing of a single band | `app`, as the mockup draws it |
| The skill map of a grade not connected, from "Skill map" of its tile: the mockup opens the olympiad module's, with its states | The map of a module not connected is its graph with no state, as `skill-map` draws it without `GetSkillMap`, and "Connect grade N" in place of Practise, which connects it at once, as Connect on the tile | `app` |
| The module page of an unconnected module has no skill map, no state on its skills and no Disconnect; the check board's skills have no state even once connected | The skill map and the skills' states are the profile's, of a connected module; the fixed set's tasks master no skill | — |
| The module page comes in over Subjects, which it makes inert, and leaves the focus where it was | A screen that comes in takes the focus to its first heading, and back gives it to the link that opened it (WCAG 2.4.3) | `app` |
| "Disconnect the module" on the page of the olympiad module or of short essays only goes back to Subjects | Disconnect ends the module for the profile | Nobody: the demo keeps them connected |
| The course's canvas draws what the mockup leaves out: "New" on grade 6 and "builds on grade 5" on its tile; "Update to 1.5.0" and "1.5.0 is out" on a grade's tile; "· version 1.5.0 available" and its dot in Home's list of grades, whose link is "Connect grades in Subjects", not "Connect and update"; "your grade" by the grade shown, as the demo's learner is the owner, a grown-up with no grade; and the line of Evolving's pop-over that names "What's new" in Subjects | No version per profile (О-29), no update or "What's new" (О-28), and no link of a grade to the one below it (О-30) yet | `spec`, once О-28, О-29 and О-30 are decided: the mockup draws them then |
| Home without "Next up": no card of what comes next, "Tasks from my paper" across the width; each module's lessons and tasks start from its own card | The documents have no "Next up" either; `app` still shows it — the open lesson or task, or "What's next" and "Something else", the engine's choice across the modules | `app` |
| "Tasks from my paper": "From a file" beside "Open camera", and "History" — the solving history — in place of "Your pages" | The documents have both; `app` still has the camera alone, "Choose from photos" among its buttons, and the pages kept under "Your pages" | `app` |
| A module's card on Home: the lesson's tile shut, grey, with "Soon", while the lessons are remade | The documents and `app` open the lesson from its tile | `spec` and `app`, once the author has taken the look |
| A task of the olympiad module on the sheet of a task from paper, as a task of the check board: the module's text, its picture and the options of its answer behind "Answer options" on the tracing paper, opaque, the skill's pill at the right, and no solving steps, solving mode, statement card or squared sheet of its own | A task of a module stands on a screen of its own, with its solving steps by "Step by step" or "On my own", and a choice behind "Choose an answer" in the row | `spec`, `app` and `canvas`, once the author has taken the look; the old screen of a task goes with it |
| A skill of the learner's own for a module's tasks — the skills suggested first, then each by its tier, a locked one shut —, the tasks on it alone until the choice goes back to the tutor | The documents have the task skill of a module, `ModuleService.SetTaskSkill`, and Solve by `ChooseNext` with the module; `api` and `app` do not have them yet | `api`, then `app` |
| The page "Lessons of the module", from the row of the lesson's name: the module's lessons in the author's order and their states, a tap opening any of them | The documents have the list, `LearningService.ListLessons` in the engine's order, and a lesson opened by its full ID; `engine`, `api` and `app` do not have them yet | `engine`, `api`, then `app` |
| Every lesson of the page opens the module's one lesson of the demo | — | Nobody: the demo has one lesson a module |
| Solve opens the module's lesson at its first task | — | Nobody: the mockup has no screen of a module's tasks outside a lesson |
| The field and the microphone of the tutor's panel on Home, and the answers there; the answer to a question and the speech in the field simulated everywhere | The field is on the page to pick from, for a request about the frames, and on a task from paper and on a task of a module but an essay, for a question to the tutor by `AskTutor`; on Home and on an essay the panel's parts but the field are on, its line buttons. The microphone is an adult's alone, the browser's Web Speech API; a child's is off until П-5 | `app`: the one panel with its parts off there, and `AskTutor` and the browser's recognition behind the field |
| Pip's greeting "Hi, I'm Pip…", in the first person | Strings do not speak in the first person of AI | Epic E4 of `app` rewords it |
| What the tutor answers to a free question of Pip's field: the rung, the rung in other words, or a fixed text | The documents do not say | Epic E4 of `app` |
| The camera gives no reminder to keep names out of the photo | On the camera, before the photo, `app` reminds the learner to keep names out of it | `app`: the line on the camera's screen, under the viewfinder |
| The camera finds the page, "Page found · hold still", with a flash and "Auto", and a strip "DEMO PAGE" | `app`'s camera finds no page and has no flash: the first slice has no model on the device | `app` builds none of them; the strip is the mockup's own |
| A frame the AI found has no cross | Every frame's cross removes it, the AI's too | `app` |
| The demo page has fewer than 20 tasks, and no line says the limit | With 20 found, a line says that is the most at once, and with more than 20 picked, why Start is shut | `app` |
| A frame by hand is dragged alone | A rectangle dragged corner to corner, or two taps on opposite corners, which need no path (WCAG 2.5.1, 2.5.7) | `app` |
| The paper flow's buttons without a caption have no tooltip | A tooltip of the same words as the accessible name | `app` draws them, `canvas` the grip's and the button's |
| The crop over the sheet is fixed on the screen, in one place for every task | The tracing paper lies in sheet units, and each task has its own place, `TracingState.at` | `canvas` |
| "Hide the task" is a switch with `aria-pressed`, its name changing too | Its name tells the state, with no `aria-pressed`: the state is told once | `canvas` |
| Under "Later": the canvas kinds of other authors, under «…» in the top bar of a task from paper | Other authors' widgets come at stage 4, in a sandbox | Epic E5 |
| The demo's request is understood by its words — "left", "right", "each" —, and gives the tasks of the demo page | The finding gets the request as data, with the photo and the frames, and its answer is frames alone | Nobody: a convention of the demo |
| The tutor's field: Send and the microphone are icons alone | Neither is on the closed list of icons alone: `app` shows each with its caption, "Send" and the microphone's, "Voice comes later" while it is off in a child's profile | Nobody: `app` captions them |
| Grown-up mode on a task from paper: the key in the tutor's head, the PIN for grown-ups asked in a dialog — 5555 for now, until a page of all the settings sets it —, the tutor's limits lifted until Turn off or another task, and the tutor acting on the sheet as asked — writing the solution on, striking out, underlining or circling a line in red, hatching, erasing it —, each act strokes of its own, drawn within 3 s, that Undo takes back whole | The documents say the same; `app`, `api`, `tutor` and `canvas` do not have it yet | Open: `app`, `api`, `tutor` and `canvas` on e23fix |
| The tutor's panel on the screen of solving: "AI tutor · " with the task's name under its title, an opening line without the word "AI", "Explain differently" drawn and off, and a red dot on the tutor's button after a Check with the panel closed | The share of the quota under the title, as on a task of a module; "Explain differently" only while the rung has the right to it, as on a task of a module; no dot, as on a task of a module | `app` |
| The demo's switch "First slice" / "Later", the DEMO "Tutor time used up", and the DEMO row of shares in the pop-over of the tutor's time | Not part of the app | Nobody: the mockup's own |
| "Ask" in the row of a lesson and of a task of a module | `app` draws the tutor's round button at the right edge there, as the mockup did; the documents place it nowhere | `app`, once the author approves the look |
| The pen's colour dot and corner open nothing: its options are `draft/Pero-nastrojki.html` | `canvas` opens the pen's options on a second tap | Nobody: the mockup draws the sign alone |
| The debug button and its window: the models chosen past the admission list, what each returned, the cost in dollars, and a Check exported as a case of `tutor-eval`; the button has no caption, outside the closed list | Only for an account with the right of the debug mode, on a local run and on the deployment | `spec`, `tutor`, `api`, `app` |
| The debug window's Log of the app — its lines, levels and sources, the filter, Copy —, and its Performance — frames, the main thread, the canvas, memory estimated, the strip on the canvas, the flash of what is repainted | The documents name neither: the debug window has the models and the AI's calls alone | `app` and `canvas`, once the author has taken the look |
