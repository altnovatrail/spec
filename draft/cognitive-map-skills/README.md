# The cognitive map's tab Skills, redesigned

The author's mockup of 2026-12-04. It replaces the tab Skills of the cognitive map with a **profile of the learner's abilities across all their modules**, for the learner and the adult alike. The tab the platform has now shows a mosaic of unlabelled cells, a cell per skill. Its reader learns what a cell is only by tapping it, and learns nothing about the learner's strengths and weak places. The new tab answers one question at a glance: what is this learner strong in, and where is it hard. An ability is an area of the cognitive map, such as logic or numbers. One ability gathers the skills of several modules, so the tab shows the learner in another cut than each module's skill map.

The author settled the following for it:
- **Everyone reads it.** The cognitive map is open to every learner, a child too, and to the adult of their account. They see the same profile with the same numbers. The mockup draws the adult's view; how a child's view differs is an open question below.
- **Skills is a profile of abilities, not a list of skills.** Progress stays the weekly history. Portrait stays the AI's words.
- **The goal for the tutor is one ability.** It is set from that ability's pop-over. No more than one goal; no skill as a goal; no goal sheet. The goal dialog `app` has now is removed with all its code.
- **A goal ends by itself.** It ends when its result is reached — its area reaches «уверенно», or no skill of the area is left within reach, whichever comes first — and in any case a month after it was set. A month is a hard limit: no longer term can be set. Setting the same area again starts a new month. An ended goal is written into the evidence log as a goal set to none, as a removal by hand is.
- **A notification tells of a goal's end.** When a goal is reached, or removed — by its month or by hand —, a notification says so in the notifications of the bell at the top right. The bar itself shows no line about it: with no goal, it says what it says with none. The bar shows the day the goal ends, as «★ Стратегия · до 4 января».
- **Modules are connected elsewhere.** The tab has no button that connects one.
- **No extra text.** There is no line about what a newly connected module brought, and no explanation of the goal's effect in the goal's bar.
- **The exact sciences first.** The abilities drawn are logic, numbers, space, strategy and algorithms. Language and creativity are left out of the mockup.

This README is the brief for the planning of the epic that builds the tab: epic E41 of [run/EPICS.md](../../run/EPICS.md). Where the mockup and the documents differ, the documents win until the epic changes them.

## The files

These are the sources of the claude.ai Design canvas [Когнитивная карта — новые «Навыки»](https://claude.ai/artifact/82yGQbqePujvxcPaRUGRw7), private to the author. Its interface text is in Russian. Its data is synthetic: no learner's data, and the modules are made up. The canvas's own runtime, `support.js`, is not here, as with [the cognitive map's first mockup](../cognitive-map/README.md): it is not NovaTrail's, and its license is unknown. `canvas.json` holds the boards, the pages and the titles.

The canvas has three pages. The first holds the design chosen; the other two are kept for their reasoning, not chosen.

**«Точные науки: модули добавляются»** — the design chosen, the iPad of 1194 × 940 CSS px in landscape:
- `Bars.dc.html` — the whole tab as one component. Its props:
  - `stage`, 1–4 — how many modules are connected: Олимпиадная математика, then Наглядная геометрия, Алгоритмика and Ментальная арифметика;
  - `open` — the ability whose pop-over is open, or `нет`;
  - `goal` — the ability in the goal, or `нет`; with none given, stage 4 opens with «Стратегия» as the goal and the other stages with no goal;
  - `filterOpen` — whether the list of modules is open;
  - `only` — the modules chosen in the filter, by their keys `om`, `geo`, `alg` and `ma`, comma-separated; empty means all.

  The data and the logic are in the class `Component` after `<x-dc>`: the modules in `mods()`, the abilities in `raw()`, each with its numbers per module.
- `Stage1.dc.html`, `Stage2.dc.html` and `Stage3.dc.html` — boards that import `Bars` at stages 1, 2 and 3; `Bars.dc.html` itself is stage 4.
- `Filter.dc.html` — stage 4 with the list of modules open.
- `Filtered.dc.html` — stage 4 with Геометрия and Алгоритмика chosen, the list open.
- `FilteredOne.dc.html` — stage 4 with Олимпиадная математика alone chosen.

Every board is interactive on the canvas: a row opens its pop-over, the goal is set and removed, the filter works.

**«Профиль способностей»** — the four layouts the author chose from, for six abilities over five modules, language and creativity among them:
- `Profile.dc.html` — the bars, which the author chose;
- `Radar.dc.html` — a radar of the abilities, now and a month ago;
- `Matrix.dc.html` — a table of abilities × modules, with the lines where an ability differs between modules;
- `Quadrant.dc.html` — level × growth, with a candidate for the goal.

**«Первая попытка»** — the first four layouts, rejected because they still listed skills rather than abilities: `Main.dc.html`, `Ladders.dc.html`, `Strengths.dc.html` and `Effort.dc.html`.

## The screen

The head of the cognitive map stays as it is now: the title, the line under it, the tabs «Навыки | Прогресс | Портрет», «Дальше» and «?». The line under the title on Skills reads, for example, «5 способностей по 4 модулям · 263 задачи · освоено 21 из 48 навыков».

### The goal's bar

The bar «Цель для наставника» stands above every tab, as now:
- With no goal, it says «Цели нет — наставник ведёт все предметы поровну». It has no button.
- With a goal, it shows the ability as a chip «★ Стратегия», its level «40 из 100», and the button «Убрать цель».

### The profile

The profile is a card with a row per ability. The rows are ordered from the highest level to the lowest. Each row has four columns:
- **Ability**: the name, and under it one tag at most:
  - «сильная сторона» — the highest level among the abilities with enough tasks;
  - «зона роста» — the lowest among them;
  - «мало данных — N задач» — fewer than 20 tasks;
  - «новая способность» — every module that feeds it was connected less than a month ago;
  - «★ цель наставника» — the ability in the goal. This tag replaces the others, and the row gets a blue frame.
- **Level**: a word and a number of 0–100 above a bar.
  - The words are «уверенно» from 80, «хорошо» from 65, «развивается» from 50, and «складывается» below 50.
  - A lighter band around the end of the bar shows how sure the estimate is: the fewer the tasks, the wider the band.
  - A thin tick marks the level a month ago. A new ability has none.
- **Over the month**: the change of the level in points, as «+12», «без перемен» or «впервые». It is green from +5.
- **Where from**: a stacked bar of the ability's tasks by module, each module in its colour, with a 2 px gap between the parts, and under it each module's short name and its count of tasks. A module with fewer than 15 tasks is drawn pale. With one module connected, this column is «Навыки» instead: «освоено 9 из 14 навыков» over a thin green bar.

Under the rows is one line in grey: what the level is, what the band means and, with several modules, that a pale part is a module with few tasks yet.

### An ability's pop-over

A tap on a row opens its pop-over over the right of the card; × or a tap on another row closes it. It holds:
- the ability's name, and a line: the word, the level, the level a month ago and the number of tasks;
- «По модулям»: each module that feeds the ability, with its colour, a bar of the ability's level in that module, its word and its count of tasks, or «мало задач»;
- two tiles: «С первой попытки», as a percent, and «Нужна подсказка», as a percent;
- «Сильнее всего»: the ability's best skill;
- «Труднее всего»: its weakest skill, with its trap;
- two buttons:
  - the goal's button: «★ Сделать целью»; «★ Сделать целью вместо прежней» when another ability is the goal; «Убрать цель» when this one is;
  - «Навыки: N из M» — the ability's skills, mastered of all. Where it leads is an open question below.

### The filter by modules

With two modules or more, a button stands at the top right of the card: «Все модули · 4». It opens a list of the modules under it:
- the item «Все модули», with a check while all are shown, and the count of all tasks;
- each module, with a box to check, its colour, its full name and its count of tasks.

The list works as follows:
- While all are shown, the modules' boxes are empty, and a tap on a module shows that module alone.
- After that, a tap checks or unchecks a module. The last one cannot be unchecked.
- Checking every module returns to «Все модули», and so does a tap on «Все модули».
- A tap outside closes the list.

While a filter is on, the screen changes:
- the button is blue and names the choice: the short name of one module, or «Модули: 2 из 4»;
- the line under the title says «по 2 модулям из 4»;
- every number of the profile is computed from the chosen modules alone: levels, bands, the month, the parts of «Откуда», the pop-over's figures;
- an ability with no task in the chosen modules leaves the list, and one grey line under the rows names those that left: «В выбранных модулях нет задач: Числа и счёт, Стратегия».

### As modules are connected

The first page draws the same tab at one, two, three and four modules:
1. **One module.** The column «Откуда» is «Навыки», and there is no filter. An ability with fewer than 20 tasks is «мало данных».
2. **Two modules.** «Откуда» and the filter appear. An ability that the new module feeds gains tasks: its level moves and its band narrows.
3. **Three modules.** A module may bring an ability that no module fed before. It comes as a new row, tagged «новая способность», with «впервые» and no tick of a month ago.
4. **Four modules.** A module with few tasks yet moves a level little, since the level weighs each module by its tasks. Its part of the bar is pale.

### The look

It is the look of the interface mockup, [draft/mockup/](../mockup/README.md):
- the page `#F2F2F7`, cards `#FFFFFF`, text `#1D1D1F`, secondary text `#6E6E73`;
- the accent `#0071E3`, its text `#0066CC`, light blue `#E8F1FD`;
- green text `#1E7F3A`, orange text `#8A4B00`;
- the modules' colours are the categorical order `#2a78d6`, `#eb6834`, `#1baf7a`, `#eda100`, `#e87ba4`. These pass the checks of colour-blind separation, and since three of them are below 3:1 against white, each part of a bar has its module's name beside it;
- targets of at least 44 × 44.

The mockup draws neither the skeleton of a load nor the phone; the epic draws both in `draft/mockup/`.

## What the documents hold

- **The cognitive map**, the decision on it in [docs/decisions.md](../../docs/decisions.md), states the following:
  - the screen and its three tabs;
  - the areas: a closed list of `spec`, which the module format gives each skill, a module's subject its fallback;
  - the goal for the tutor: up to three items in order, each an area or a skill, a field of the profile and an input of the engine, which in two of every three choices leads to it, the items taking turns;
  - the preview «The tutor will start with», on «Дальше» and in the goal's sheet;
  - the history of the map, and the indicators that `api` computes.
- **The tab Skills now** is the mosaic of areas of `skill-map`, `<novatrail-skill-mosaic>`, with a skill's pop-over and its «★ Сделать целью». The goal's sheet of `app` has ↑ ↓ × for each item, a toggle for each area, a search of skills and the preview. Their states are in [draft/mockup/](../mockup/README.md).
- **The state of a skill** in `learner-model` holds what the profile needs: the estimate of mastery and its uncertainty, the number of pieces of evidence, the traps.
- **The indicators** of the tab Portrait already count the share right at the first try and the share that needed a hint, over 28 days, for the whole profile.

## What changes

- **The goal for the tutor** becomes a single area, or none. Every place that holds the goal changes with it:
  - the decision on the cognitive map;
  - the glossary;
  - the contract — the goal's items and their order;
  - the profile and the evidence log's fact of a goal set;
  - the engine's queue of turns, which becomes the one item's;
  - the preview;
  - `app`'s bar;
  - the mockup;
  - `docs/privacy.md`, where it names the goal.

  A goal also gains its end: by its result, and at the latest a month after it was set, with a notification in the bell. `sim` checks that a goal ending by its result keeps the fairness by the grade. The mockup draws neither the goal's date, nor its end, nor the notification: the epic draws them in `draft/mockup/`. The rule of two choices of three, and the placement first, stay. A goal saved with several items, or with a skill, must become one area or none; how is an open question below.
- **Removed from `app`:**
  - the goal's sheet, with its rows ↑ ↓ ×, its toggles, its search, its preview and its Save;
  - the skill's ★ of the mosaic's pop-over;
  - the mosaic on the tab Skills;
  - every piece of their code, tests, strings and states of the mockup.

  The labels of ↑ ↓ × in the decision on the icons and on the accessible names leave too.
- **Added:** the profile of abilities, its pop-over and its filter, with the numbers the profile needs for each area and each module.

## Open questions

Each question is for the epic's planning to register, or to decide with the author.

1. **The level of an ability.** How the level of an area is computed from its skills.
   - The mockup weighs each skill's estimate of mastery by its count of tasks.
   - Another way weighs each skill equally.
   - A third counts only the skills that have been practised.

   Recommendation: the first, but over the area's practised skills only. The level then says how well the learner does what they practise. How much of the area is open is what «Навыки: N из M» says.
2. **The band of certainty.** The mockup draws ±min(0.2, 0.6/√tasks). The model's own uncertainty, aggregated, is another way. Recommendation: the model's uncertainty, from the state of each skill, since it is the program's own measure and needs no new constant.
3. **Where the numbers are computed.** Either `api` gives the profile in a new read, or `app` computes it from the cognitive map's read and the indicators. Recommendation: `api`. It already computes the indicators. Its numbers per area and per module, filtered by module, come from the evidence log as theirs do, and `site` could show the same profile.
4. **The goals saved before.** A goal with several items or with a skill must become one area or none. Options:
   - keep the first item that is an area;
   - drop the goal and tell the adult once;
   - keep the area of the first item, a skill's area if needed.

   Recommendation: the first item that is an area, else none. The change is written into the evidence log as a goal set, by the platform.
5. **«Навыки: N из M».** It can lead to:
   - the skill map of the ability's module, when it has one;
   - a list of the ability's skills in a sheet;
   - nothing — only a count.

   Recommendation: a sheet listing the skills of the ability by module, each with its state, its name visible and a tap to the module's skill map. Then the tab never hides a skill's name behind a tap again.
6. **The tags under a filter.** «Сильная сторона» and «зона роста» are computed among the abilities shown. Should they be hidden while a filter is on? Recommendation: computed among those shown, as the mockup does, since the filter asks exactly that question.
7. **The thresholds.** The mockup's thresholds are its own:
   - 20 tasks for «мало данных», and 15 for a pale module;
   - the words at 80, 65 and 50;
   - green from +5.

   Recommendation: keep them as constants of `app`, named in its `docs/architecture.md`, until `sim` or use says otherwise.
8. **A child's view.** The child reads the same tab. Three things are open:
   - **Who sets the goal in a child's profile.** The decision on the cognitive map gives it to the adult, behind the PIN. Options:
     - the adult alone, as now: the child sees the goal, and the pop-over's goal button opens the PIN;
     - the child too;
     - the child proposes and the adult confirms.

     Recommendation: the adult alone, as now, since the goal steers what the tutor gives.
   - **The words.** «Зона роста», «складывается», «мало данных» and the numbers 0–100 may read harshly or flatly to a young child. Options:
     - the same words for all;
     - the words by the presentation style of the profile's age.

     Recommendation: the words by age, a list of each in `app`, the numbers kept for all.
   - **What a child sees in the pop-over.** The trap of the hardest skill is about the child. Recommendation: shown to a child too, as the tutor's hint names the same trap.

   `docs/privacy.md` and the DPIA are read for a child's view of a profile of their own abilities before the epic builds it.
9. **«Дальше» with one goal.** It stays, showing the first five skills toward the goal, as now. Recommendation: keep it. The preview inside the goal's sheet leaves with the sheet.
10. **The notification of a goal's end.** Open:
    - **Who gets it.** Options: the profile's bell alone, which the child and the adult both read; or the adult alone. Recommendation: the profile's bell, since the child sees the goal too.
    - **Its words.** Recommendation: one line each — «Цель «Стратегия» достигнута», «Цель «Стратегия» снята: прошёл месяц», «Цель «Стратегия» снята» — with the day and a button that opens the cognitive map.
    - **No push and no mail.** The platform sends no notification outside the app and no mailing, to children least of all; the bell is inside the app. Recommendation: the bell alone, checked against `docs/privacy.md` and the DPIA before it ships.
