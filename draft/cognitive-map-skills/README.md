# The cognitive map's tab Skills, redesigned

The author's mockup of 2026-12-04. It replaces the tab Skills of the cognitive map with a **profile of the learner's abilities across all their modules**, for the learner and the adult alike. The tab the platform has now shows a mosaic of unlabelled cells, a cell per skill. Its reader learns what a cell is only by tapping it, and learns nothing about the learner's strengths and weak places. The new tab answers one question at a glance: what is this learner strong in, and where is it hard. An ability is an area of the cognitive map, such as logic or numbers. One ability gathers the skills of several modules, so the tab shows the learner in another cut than each module's skill map.

The author settled the following for it:
- **Everyone reads it.** The cognitive map is open to every learner, a child too, and to the adult of their account. They see the same profile with the same numbers. The mockup draws the adult's view; how a child's view differs is decided below.
- **Skills is a profile of abilities, not a list of skills.** Progress stays the weekly history. Portrait stays the AI's words.
- **The goal for the tutor is one ability.** It is set from that ability's pop-over. No more than one goal; no skill as a goal; no goal sheet. The goal dialog `app` has now is removed with all its code.
- **A goal ends by itself.** It ends when its result is reached — its area reaches «уверенно», or no skill of the area is left within reach, whichever comes first — and in any case a month after it was set. A month is a hard limit: no longer term can be set. Setting the same area again starts a new month. An ended goal is written into the evidence log as a goal set to none, as a removal by hand is.
- **A notification tells of a goal's end.** When a goal is reached, or removed — by its month or by hand —, a notification says so in the notifications of the bell at the top right. The bar itself shows no line about it: with no goal, it says what it says with none.
  - **Who gets it.** The child, in the bell of the child's own profile when the child has one, and the parent, in the bell of the parent's profile.
  - **Its words.** One line, with the day and a button that opens the cognitive map: «Цель «Стратегия» достигнута», «Цель «Стратегия» снята: прошёл месяц», or «Цель «Стратегия» снята» when it was removed by hand.
  - **Inside the app alone.** No push and no mail: the bell is inside the app. `docs/privacy.md` and the DPIA are read for it before it ships.
- **Modules are connected elsewhere.** The tab has no button that connects one.
- **No extra text.** There is no line about what a newly connected module brought, and no explanation of the goal's effect in the goal's bar.
- **The exact sciences first.** The abilities drawn are logic, numbers, space, strategy and algorithms. Language and creativity are left out of the mockup.

This README was the brief for the planning of epic E41, which built the tab; its archive is [docs/plan/E41.md](../../docs/plan/E41.md). What it settled is in the documents now: the profile of abilities, its thresholds and tags, the one goal, its month, its ends and the bell, in the decision on the cognitive map in [docs/decisions.md](../../docs/decisions.md); `GetAbilityProfile`, `SetGoal` and the goal's ends in [contracts/README.md](../../contracts/README.md), and the export of version 10 in [export/README.md](../../export/README.md); what a learner, a child too, sees of it in [docs/privacy.md](../../docs/privacy.md) and [docs/dpia.md](../../docs/dpia.md); the parts of `api`, `engine`, `learner-model`, `sim`, `skill-map` and `app` in their cards of [docs/architecture.md](../../docs/architecture.md); and the screens and states in [draft/mockup/](../mockup/README.md). Where the mockup and the documents differ, the documents win.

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
  - «Навыки: N из M» — the ability's skills, mastered of all. Where it leads is decided below.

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

## What the documents held before the epic

- **The cognitive map**, the decision on it in [docs/decisions.md](../../docs/decisions.md), states the following:
  - the screen and its three tabs;
  - the areas: a closed list of `spec`, which the module format gives each skill, a module's subject its fallback;
  - the goal for the tutor: up to three items in order, each an area or a skill, a field of the profile and an input of the engine, which in two of every three choices leads to it, the items taking turns;
  - the preview «The tutor will start with», on «Дальше» and in the goal's sheet;
  - the history of the map, and the indicators that `api` computes.
- **The tab Skills now** is the mosaic of areas of `skill-map`, `<novatrail-skill-mosaic>`, with a skill's pop-over and its «★ Сделать целью». The goal's sheet of `app` has ↑ ↓ × for each item, a toggle for each area, a search of skills and the preview. Their states are in [draft/mockup/](../mockup/README.md).
- **The state of a skill** in `learner-model` holds what the profile needs: the estimate of mastery and its uncertainty, the number of pieces of evidence, the traps.
- **The indicators** of the tab Portrait already count the share right at the first try and the share that needed a hint, over 28 days, for the whole profile.

## What the epic changed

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

  A goal also gains its end: by its result, and at the latest a month after it was set, with a notification in the bell. `sim` checks that a goal ending by its result keeps the fairness by the grade. The mockup draws neither the goal's date, nor its end, nor the notification: the epic draws them in `draft/mockup/`. The rule of two choices of three, and the placement first, stay. A goal saved with several items, or with a skill, must become one area or none; how is decided below.
- **Removed from `app`:**
  - the goal's sheet, with its rows ↑ ↓ ×, its toggles, its search, its preview and its Save;
  - the skill's ★ of the mosaic's pop-over;
  - the mosaic on the tab Skills;
  - every piece of their code, tests, strings and states of the mockup.

  The labels of ↑ ↓ × in the decision on the icons and on the accessible names leave too.
- **Added:** the profile of abilities, its pop-over and its filter, with the numbers the profile needs for each area and each module.

## Decided at planning

The brief's open questions were decided when epic E41 was split, with the author; the epic's description in [RUN.md](../../RUN.md) holds them with the tasks.

1. **The level of an ability**: each skill's estimate weighed by its count of tasks, over the area's practised skills only. How much of the area is open is what «Навыки: N из M» says.
2. **The band of certainty**: the model's own uncertainty, aggregated from the state of each skill; no new constant.
3. **Where the numbers are computed**: `api`, in a new read that gives each pair of area and module; `app` adds up the modules chosen, so the filter needs no request.
4. **The goals saved before**: all removed at the change, each by a goal set to none in the evidence log.
5. **«Навыки: N из M»**: a sheet listing the ability's skills by module, each with its name and state, a tap to the module's skill map.
6. **The tags under a filter**: computed among the abilities shown.
7. **The thresholds**: the mockup's, set in the decision on the cognitive map; `api` uses them to end a goal, `app` to word a level.
8. **A child's view**: the adult alone sets the goal, behind the PIN in a child's profile; the same words and numbers for every age until children's profiles come, then words by the presentation style; the trap of the hardest skill is shown to a child too.
9. **«Дальше» with one goal**: it stays; the preview inside the goal's sheet leaves with the sheet.

Beside them, the goal's bar shows its end date, «до 4 января»; the letter of the Portrait loses its «★ В цель», since a goal is set only from an ability's pop-over; the profile is drawn by `app`, not `skill-map`; «Алгоритмы и планирование» in the mockup illustrates an area a module may add later — E41 adds none.
