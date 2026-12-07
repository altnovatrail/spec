# The cognitive map

A mockup by the author, 2026-11-30, of a screen the platform does not have yet: the learner's **cognitive map**. It shows every skill of the learner across all their connected modules on one screen, grouped by **areas** such as logic, numbers or language. It also shows how the map grew week by week, and a monthly **portrait** of the learner written by the AI. On the same screen the learner or an adult sets a **goal for the tutor**: what to develop first.

This README is the brief for the task that plans the epic implementing the cognitive map. It covers four things:
- what the mockup shows;
- the rules its code follows;
- what the documents already hold for it;
- what they lack — the open questions, each with options and a recommendation.

The open questions below are settled: what was decided is the decision on the cognitive map in [docs/decisions.md](../../docs/decisions.md), with what a child sees of it in [docs/privacy.md](../../docs/privacy.md), and the work falls into the epics E30–E37 of [run/EPICS.md](../../run/EPICS.md). Where the mockup and the documents differ, the documents win until an epic changes them. Epic E41, by the brief of [draft/cognitive-map-skills/](../cognitive-map-skills/README.md), replaced three parts of this mockup: the tab Skills is a profile of abilities, not the mosaic; the goal is one area or none, set from an ability's pop-over, not up to three items with a sheet; and it ends by its result or a month after it was set. The portrait's letter is read by the learner it is about, at any age and with no PIN, and by the adult of the account — not by the adult alone, behind the PIN, as the recommendations of the questions on the AI's text and on who reads the portrait have it below.

## The files

These are the sources of the claude.ai Design canvas [Когнитивная карта — навыки, прогресс, цель](https://claude.ai/artifact/1FxEhRWSJ92JPF454bK9Xt), version 14, as published. The canvas is private to the author. Its interface text is in Russian, and its data is synthetic: the learner «Лиса» is made up.

The design chosen, on the canvas's page «Карта»:

- `Main.dc.html` — the iPad of 1194 × 834 CSS px in landscape. It is the whole screen with its three tabs and its pop-overs. Its prop `start` opens it at a state:
  - `skills` — the map;
  - `skill` — a skill's pop-over;
  - `goal` — the goal sheet;
  - `progress` — the weekly history;
  - `portrait` — the third tab.

  The data and the logic are in the class `Component` after `<x-dc>`; what each state draws is the values of its `renderVals`.
- `Skill.dc.html`, `Goal.dc.html`, `Progress.dc.html` and `MainPortrait.dc.html` are boards: `Main.dc.html` opened at `skill`, `goal`, `progress` and `portrait`.
- `Phone.dc.html` is the phone of 390 × 844 in portrait. It has the tabs «Навыки» and «Прогресс», and a prop `start` with the values `skills`, `goal` and `progress`. The third tab is not drawn on the phone yet.
- `PhoneGoal.dc.html` and `PhoneProgress.dc.html` are its boards at `goal` and `progress`.
- `canvas.json` holds the boards, the two pages and the notes, in Russian. The notes `n1`–`n4` sum up the goal, the progress, what the data lacks and the portrait.

The variants of the third tab, on the page «Третья вкладка», kept for their reasoning but not chosen:

- `Overview.dc.html` — А «Обзор». Speaks to the learner as «ты». Five indicator tiles, then the tutor's findings as cards «Получается» and «Над чем поработать», and books in a column.
- `Portrait.dc.html` — Б «Портрет». A profile of the areas and habits on the left; the tutor's letter on the right.
- `Report.dc.html` — В «Разбор». A monthly report for an adult: a table of contents, the indicators, then «Что получается» and «Где трудно», each finding with the line «Почему мы так думаем», then books and the tutor's proposals.
- `Combined.dc.html` — Г: А's tiles with Б's letter. This is the one taken into `Main.dc.html` as the tab «Портрет».

The canvas's own runtime, `support.js`, is not here, as with [the interface mockup](../mockup/README.md): it is not NovaTrail's, and its license is unknown.

The version of the screen in the interface mockup is now in `draft/mockup/`: `CognitiveMap.dc.html`, in English and in the mockup's style, opened through NovaTrail's runtime, `tools/mockup/`, which serves `draft/mockup/` alone — with what this folder does not draw: the phone's Portrait, the computer, the skeletons of each load, the empty states and a child's map. Its states and the rules of its sizes are in [the interface mockup's README](../mockup/README.md). This folder stays as the author published it.

An earlier canvas of the author's, «Когнитивная карта учащегося — варианты», drew eight layouts, A to H. The design here is built on two of them: A, the mosaic of areas, and H, the growth over time.

## The screen

A header with «Когнитивная карта» as an item of the app's navigation. Under it:
- the title, with the line «Освоено 23 из 63 · +4 за месяц · пора повторить 5»;
- the tabs «Навыки | Прогресс | Портрет»;
- the button «Дальше», which opens the tutor's next five tasks — on the platform the first five skills toward the goal, by the rule under «The tutor's queue under a goal» below;
- «?», which opens the legend.

The bar «Цель для наставника» stands under the title on every tab.

### The states of a skill

Each skill is a cell with an icon and a colour. The states are the shared words of the skill map:

| Mockup | Colour | The shared word |
|---|---|---|
| Освоено | green `#34C759` | mastered |
| Пора повторить | orange `#FF9F0A` | time to review |
| В работе | blue `#0A84FF` | in progress |
| Можно начинать | light blue `#B9D7FF` | ready to start |
| Ещё закрыт | grey `#E5E5EA` | locked |
| Отзыв по критериям | lilac `#F7F0FC`, framed | a skill with a rubric: a mark, not a state |

A cell can carry three more marks:
- a blue badge with ★ — the skill is in the goal;
- a blue ring — the skill is on the path to the goal;
- a black diamond — an anchor skill of the shared taxonomy.

The legend under the map shows these marks as icons, centred, with no text beside the cells.

### «Навыки» — the map

- **Six areas**, as cards in two columns: Логика и рассуждение, Числа и счёт, Пространство и фигуры, Язык и речь, Стратегия, Творчество. Each area gathers skills of several modules. The synthetic modules are Олимпиадная математика, Шахматы, Испанский A1, Короткие эссе and Рисование, and one skill may be taught by more than one of them. A card shows:
  - the area's initial, or its goal number when the area is in the goal;
  - the share mastered;
  - «+N за месяц» — the skills mastered in the last four weeks;
  - the cells, ordered by depth in the prerequisite graph.
- **A skill's pop-over.** Opened by a tap on a cell, it holds:
  - the skill's state and its modules;
  - «Сначала освоить» — the unmastered prerequisites on the way to it, as a path of steps;
  - what the skill rests on, and what it opens;
  - «★ Сделать целью», which puts the skill into the goal.

### «Цель для наставника» — the goal

- **The goal** is up to three items in order of importance. An item is either an area — «развивать логику» — or a skill ★ — «дойти до перспективы». The bar shows each item as a numbered chip, with the share mastered for an area or the steps left for a skill, and the button «Изменить». With no goal, the bar says «Цели нет — наставник ведёт все предметы ровно», and the button is «Задать цель».
- **The goal sheet** has:
  - the items, reordered by ↑ ↓ and removed by ×;
  - a toggle for each area;
  - a search of skills, with suggestions of those a few steps from what is mastered;
  - the preview «Так начнёт наставник», the first five tasks the goal would give — on the platform its first five skills, as «Дальше» shows them;
  - «Убрать цель», «Отмена» and «Сохранить».

  When the goal holds three items, a fourth opens the sheet instead of being added.
- **The tutor's queue under a goal.** The canvas's own queue, `queue` in `Main.dc.html` and `Phone.dc.html`, is not the platform's rule: its review in the third place of five, the skills outside the goal marked «Вне цели» once the goal's lists run out, and the reasons «Пора повторить», «Вне цели» and, with no goal, «Предлагает наставник» are dropped, and its code stays here as published. The rule is the decision on the cognitive map in [docs/decisions.md](../../docs/decisions.md), which the interface mockup draws:
  - The goal's items take turns: one item `[1]`; two items `[1, 2]`; three items `[1, 2, 1, 3]`. An area gives its skills within reach, those in progress first, then by depth; a skill ★ gives the steps of its path within reach — its unmastered ancestors, by depth, then the skill itself.
  - An item stays as it was set. One that leads to no skill now — a skill mastered, an area all mastered or closed, a skill whose tasks are not open to the profile, a skill whose module is disconnected — gives its turn to the next item, and the bar and the sheet show it as such and why.
  - Two of the tutor's every three choices lead to the goal; the third goes to the subjects in turn, as with no goal. While the subject of the goal's skill still finds the learner's level, the goal's turn is that subject's own. Reviews and probes come in each subject's own time.
  - «Дальше» and the sheet's preview show the first five skills toward the goal, each once, with the number of its item and its module, and one line of the rule of two choices of three. Start is the tutor's choice across the subjects, which may begin with another skill. With no goal, «Дальше» says the tutor leads every subject evenly, with Start and the button to set a goal.
  - The one reason a learner sees, a child too, is «к цели», by the item's number in the goal; a task whose item has left the goal shows the item alone.

### «Прогресс» — the weekly history

Twelve weeks, from 14 September 2026; week 12, from 30 November, is now.
- **On the left**, the map as it stood in the chosen week: an area per row, its cells in their state of that week.
- **On the right**, a chart of the skills mastered, week by week:
  - the whole map in black;
  - the chosen area in blue;
  - the other areas in grey;
  - a numbered mark at the week each goal item was set.
- **Under the chart**, a line on the goal's effect, as «С 2 ноября «Логика и рассуждение» — цель 1: в ней +4 навыка. За 7 недель до этого — +1».
- **At the bottom**, the week bar: back, forward, a slider over the twelve weeks, and «Проиграть по неделям», which steps the weeks every 0.8 s. It also shows what the week gave: «+N за неделю» and the skills' names.

In the mockup's data, `mwMap` sets the week each skill was mastered, and `stateAt` derives a skill's state in any week from it.

### «Портрет» — the third tab

- **Five tiles**, each a value, a sparkline and its change over the month:
  - «Освоено навыков» — 23 из 63, +4 за месяц;
  - «С первой попытки» — 74 %, +8 пунктов;
  - «Нужна подсказка» — 1 из 5 задач, было 1 из 4;
  - «Занятия» — 4 дня в неделю, около 25 минут в день;
  - «Пора повторить» — 5 навыков, дольше всех 6 недель.

  The first and the last are computed from the map's data; the other three are fixed in the mockup.
- **«Наставник о ноябре»**, a letter the AI writes for the month, in neutral prose. Its three paragraphs cover:
  - what goes best, with the evidence: «если — то» right at the first try in 9 cases of 10;
  - what stands still, and the hardest place, with its trap: in «Деление с остатком» the remainder came out greater than the divisor in 4 tasks of 11, and «Взвешивания» and «Принцип Дирихле» rest on that skill;
  - a piece of advice.

  The names of skills in the text are chips that open the map at that skill's pop-over. Under the text are actions:
  - «★ Добавить в цель: Деление с остатком», which changes the real goal;
  - «Язык — раз в неделю»;
  - «Повторить N навыков», which opens «Дальше» — on the platform it opens «Навыки» at the skill that has waited longest for review, as «Дальше» holds no reviews.
- **«Почитать вместе»**, three books, each with a line on why it helps: Perelman's «Живая математика» for logic, Sukhin's «Шахматы для самых маленьких» for strategy, Gardner's «Математические головоломки и развлечения» for space. The titles are illustrative. The note under them says the books come from lists that the subjects' authors attached, and that the tutor only picks from them and says why.
- At the bottom: «Написал ИИ 30 ноября по 46 задачам и 3 эссе. Может ошибаться — здесь что-то не так», and «Обновить» at the top of the card.

All text about the learner is gender-neutral: no он or она, and no past-tense forms that show gender.

### The phone

- One column, with segmented tabs at the top and the tab bar of the app at the bottom.
- The goal is a card, with a line «Дальше» naming the next task — on the platform the first skill toward the goal, with its item and module.
- The area cards have cells of 34 px; the legend is centred under them.
- The progress shows the week's card, a chart of 334 × 196 and a row per area.
- A skill's pop-over and the goal open as sheets from the bottom.

### The look

It is the look of [the interface mockup](../mockup/README.md):
- the page `#F2F2F7`, cards `#FFFFFF`, text `#1D1D1F`, secondary text `#6E6E73`;
- the accent `#0071E3`, its text `#0066CC`, light blue `#E8F1FD`;
- the reason colours: the goal `#0066CC`, a review `#8A4B00`;
- targets of at least 44 × 44;
- lists and choices behind small buttons that open pop-overs or sheets, not static panels.

A loading state is a skeleton, and nothing steps in size at a breakpoint. The mockup draws neither, and the epic has to.

## What the documents hold

- **The skill map** is the package `skill-map`, which `app` uses. It draws one module's graph: its tiers, its anchor skills, the five shared states and the rubric mark. The data comes from `GetSkillMap` of `api`'s progress service. The cognitive map spans every connected module at once.
- **The engine's inputs** include the **task skill**: one skill of one module, which the learner chooses on the tile of its tasks or on the skill map. It is kept with the connected module, with the reason code `REASON_CODE_SKILL_CHOSEN`, until the learner gives the choice back to the tutor.

  The glossary says there is no daily goal among the inputs, and that one comes when the product says what it means and where it is kept. The engine's mode that leads across modules is kept in the contract, but `app` no longer asks for it.
- **The reason code** is a closed list without parameters, and only an adult sees it, in progress. A new branch of the engine's rule comes with a new code.
- **The state of a skill** in `learner-model` holds:
  - the estimate of mastery and its uncertainty;
  - the number of pieces of evidence;
  - the time of the last practice;
  - the stability;
  - the traps found, each with its count and time;
  - whether the skill is mastered.

  The trap in the portrait's letter, the remainder greater than the divisor, is such a trap.
- **Progress** is what an adult sees about a profile: its attempts with close reasons and time, the marks of the criteria of tasks with a rubric, and the repeating traps.
- **The learner model** on the server is the evidence log — the outcomes and facts of finished attempts, without the learner's work — with the cache of the skills' state and the records of the engine's choices. The table of what is stored is in [privacy.md](../../docs/privacy.md).
- **The capabilities of AI** in the [admission table](../../admission/README.md) are:
  - `handwriting_reading`;
  - `text_reading`;
  - `solution_analysis`;
  - `rubric_assessment`;
  - `hint`;
  - `correct_answer_words`;
  - `voice`;
  - `task_finding`;
  - `statement_reading`;
  - `task_checking`;
  - `drawing`.

  None of them writes a text about a learner.
- **Privacy by default** follows the UK Age Appropriate Design Code, as [privacy.md](../../docs/privacy.md) states it: among other things, no profiling for marketing purposes. The DPIA already assesses the learner model as profiling.

## What is missing — the open questions

Each question below is for the epic's planning task to register in its register — product О-, privacy П- or technical Т- — or to decide with the author. None is numbered here.

1. **Where areas come from.** The module format has no areas, and one area gathers skills of several modules.
   - Options:
     - (a) the shared taxonomy gets areas, and each anchor skill belongs to one area, so a module's skill falls in the area of the anchor skills it rests on;
     - (b) a module's manifest names an area for each skill, from a closed list in `spec`;
     - (c) areas by subject, one per module.
   - Recommendation: (b), a closed list of areas in `spec` and a field of the format, with a fallback to the module's subject. (a) leaves out skills with no anchor; (c) cannot show «Логика» fed by maths and chess together.
2. **What a goal is and where it is kept.**
   - Options:
     - (a) a new field of the learner profile — up to three items, each an area or a skill, in order — read by `engine` as an input;
     - (b) the task skill widened to several modules.
   - Recommendation: (a). The task skill stays as it is, a choice inside one module, and the goal leads across modules. That needs the engine's cross-module mode back in `app`, a new reason code «к цели» («to the goal»), and RPCs to read and set the goal.
3. **Who sets the goal of a child's profile.**
   - Options:
     - (a) the learner;
     - (b) an adult, behind the PIN;
     - (c) both, with the adult's goal first.
   - Recommendation: (b) for a child, (a) for an adult learner. The bar says «Цель для наставника», and it steers what the tutor gives. A goal set by an adult goes into the evidence log as the adult's correction of a module's level does.
4. **How the goal shares the queue with the rest.** The mockup's turns `[1]`, `[1, 2]`, `[1, 2, 1, 3]`, with a review in the third place and the rest outside the goal, are a proposal. The engine's rule has its own corridor, consolidation, reviews and probes.
   - Recommendation: a goal changes only which reachable skill the queue picks, never the corridor, consolidation or reviews. `sim` measures it before it ships, as every change of the rule is measured.
   - Settled: two choices of three lead to the goal and the third is the subjects' turn, a subject finding the learner's level first, as «The tutor's queue under a goal» above gives it.
5. **The history behind «Прогресс».** The map in a past week, and the week each skill was mastered, need the states over time.
   - Options:
     - (a) replay `learner-model` over the evidence log up to each week;
     - (b) store a weekly snapshot of the skills' states.
   - Recommendation: (a), since the evidence log already is the history and the model is deterministic, with a cache of the result. A snapshot is a second copy of learner data, to be read against privacy.
6. **The portrait's indicators.** «С первой попытки», «Нужна подсказка», the days and minutes of practice, and «Пора повторить» are computed, not written by the AI.
   - Check which of them the attempts and the evidence log already hold — the close reasons, the hints given, the time of the attempts. Name the gaps.
   - Recommendation: compute them in `api` from the evidence log for the profile's owner and its adult. Practice time counts only time in a task, with no tracking outside it.
7. **The AI's text about the learner.** No capability of AI writes it.
   - Options:
     - (a) a new capability, for example `learner_summary`, with its rule per age category in the admission table, an eval set and a prompt in `tutor`. Its input is the aggregates of the evidence log and the traps, never the learner's work, and it runs once a month or on «Обновить»;
     - (b) a text built by a program from templates, with no AI.
   - Recommendation: (a) for an adult learner and for the adult of a child's profile, closed to a child's own view until privacy decides it. The text is profiling of a child, so the DPIA and privacy.md are read and changed first, and the text never feeds advertising or anything outside the platform. The mockup's «здесь что-то не так» leads to the existing «Report a problem».
8. **Who reads the portrait.** The variants differ here: А speaks to the learner as «ты», В is a report for an adult in the third person, and the chosen Г is neutral.
   - Recommendation: the adult sees it in a child's profile, behind the PIN, as with the reason codes. An adult learner sees their own. A child sees the tiles, and the letter only if privacy opens it. Its tone follows the presentation style by age.
9. **The reading list.** The module format has no books, and a model asked for books invents some.
   - Options:
     - (a) a field of the format — a module's list of books for each skill or area, each with its title, author and why it helps;
     - (b) no reading list.
   - Recommendation: (a). The AI only picks from the lists of the learner's modules and says why. A book has no link to a shop and no price. The official modules' lists are written by their authors.
10. **The cognitive map and the skill map.** Either the cognitive map replaces the module's skill map in `app`, or it stands beside it as a screen of its own.
    - Recommendation: beside it. The skill map stays the view of one module, opened from its card. The cognitive map is the item «Когнитивная карта» of the navigation, and its cells open the same pop-over. `skill-map` takes the drawing of the areas, so that `site` can show it too.
11. **The phone's third tab** is not drawn. The epic draws it before `app` builds it.

## Where the work falls

A sketch for the plan, by repository. The epic's planning task sets the tasks and their order.

- **spec**:
  - the glossary terms — cognitive map, area, goal, portrait;
  - the format's areas and reading lists;
  - the contracts for the goal, the cross-module map, its history and the portrait;
  - the capability in the admission table;
  - privacy.md and the DPIA;
  - the mockup in `tools/mockup/`, and its phone tab.
- **engine** — the goal as an input, the turns between its items, and the new reason code.
- **learner-model** — the states at a past time, by replay.
- **sim** — the measurement of the goal's effect on the criterion.
- **tutor** — the capability's prompt, the eval set, and the admission function.
- **api** — the goal's storage and RPCs, the cross-module map, the history, the indicators and the portrait's monthly run.
- **skill-map** — the areas' mosaic and the weekly view.
- **app** — the screen and its three tabs on the iPad, the phone and a computer, with its skeletons.
- **modules** — the areas and the reading lists of the official modules.
