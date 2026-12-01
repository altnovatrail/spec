# The course "Olympiad tasks": the super-epic

This folder holds everything gathered so far for the course "Олимпиадные задачи" ("Olympiad tasks"): an evolving course of olympiad maths that AI runs, grade by grade. It is the starting point of a super-epic: several epics of spec and the other repositories, of which E28 is the first. It is a draft, like the rest of `draft/`: where it differs from the documents in [docs/](../../docs/), the documents win, and what the epics decide goes into those documents and the decision log, not here.

The texts on the screens are in Russian, as the author drew and chose them; they are quoted as they are.

## What is here

| Path | What it is |
|---|---|
| `README.md` | this document: the goal, what the author decided, what is open, and what the work found |
| `canvas/` | the design canvas of variant D, the one chosen, with the labels, pop-overs and legends: `canvas.json` and its frames, `*.dc.html` |
| `canvas-variants/` | the first canvas: four ways, A to D, to show the course on Home and in Subjects |
| `discussion.html` | the discussion "Эволюционирующие модули": generative modules, the gates, the pipeline of evolution, the stages, the decisions it touches, the questions Q1–Q10 and the metrics |
| `live-module.html` | the discussion "Живой модуль", which continues it: the author writes the idea of each topic in prose, AI builds the tasks at the module's build behind gates, a program still gives the verdict, and a pipeline rewrites the idea from aggregates of how learners solve; the files of the source, the gates and their settings, what the platform needs, the report, the pipeline and the risk of a change, the stages 0–4, the decisions it touches and the questions В1–В8 |

The canvases are files of a design canvas of claude.ai, as published on 2026-11-28: each `*.dc.html` is drawn by that canvas's runtime, whose `support.js` is not in the repository, so a browser alone shows them unstyled. Read them as markup and text; the author's canvases are https://claude.ai/artifact/EhnS2ji6q3AtCwfxEaDGuL (variant D) and https://claude.ai/artifact/AKwqamypeBDwAGbQsVsLn5 (A to D), the discussion https://claude.ai/artifact/PQwFxYBojsx2myJkvUoiZ2 and "Живой модуль" https://claude.ai/artifact/EL1cfNmypvJ2n5Vjsst2Qd, a copy of 2026-11-29 — all private to the author. The names, skills, lessons, versions and numbers on them are examples; no learner's data is in them.

## The goal

- A course "Олимпиадные задачи": new modules from scratch, one per grade — "Олимпиадные задачи 1 класс", "… 2 класс" and on, starting with grade 1.
- The module `novatrail/olympiad-math` ("Olympiad mathematics, grades 1–6") is **not touched**: the course does not grow out of it.
- The course is run by AI and evolves: tasks written by AI from the idea of each class of tasks, and a pipeline that improves the course from how learners solve it. `discussion.html` is the proposal; nothing of it is decided yet but what the next section says.

## What the author decided

- **The term.** The entity that joins the modules of the grades is a **course** (курс), chosen over "series" (серия), "line" and "collection". "Package" was rejected: a package is the built, signed version of one module, and `PackageService` is part of the contract. In spec's glossary "course" already stands in "course of solution" and "course of writing": those have to be renamed, so that "course" means one thing.
- **The grades are linked.** The module of a higher grade knows the skills of the lower one; when a learner lacks such a skill, it offers to firm it up in the lower grade's module first. The modules are connected one by one.
- **The look: variant D** — "Home teaches, Subjects manages". Home stays the place of learning: one grade of the course, with its lesson and tasks, and another grade behind a small button "3 класс ▾". Connecting a new grade, "Обновить до 1.5.0" and "Все версии" are in Subjects. Frames D1–D5 in `canvas/`. Variants A (a switch of grades), B (a trail of grades) and C (a grid of modules) are in `canvas-variants/`, with their pros and cons in its notes.
- **The label of the course: «✦ Эволюционирует»** (variant 1 of six, frame "Метка курса"): one word, and the sparkle says AI — a gradient from #8b5cf6 to #2f7bf6; purple, background #f1ebfd and text #5b2fb0, so as not to argue with the blue «Адаптивный», which says how skills are chosen, while this one says where the tasks come from. "ИИ · Эволюционирует" was rejected as clumsy. On hover and click it opens a pop-over (frame D5): «Этот курс ведёт ИИ, и он меняется со временем»; tasks written by AI from the idea of each topic, so they do not repeat; the course improves itself from how learners solve; whether a solution is right is checked by a program, not AI; what changed is in «Что нового» of each grade in Subjects; button «Понятно».
- **A module solved on the sheet is static: «Готовый набор»** (frame "Ознакомительный блок"). The check board, «Ознакомительный блок», wrongly shows «Адаптивный» on Home. It gets a yellow label «Готовый набор» with a sheet icon — background #fff4cc, text #7a5200, contrast about 6.3:1; «Неизменный», «Статичный» and «Постоянный набор» were the other words. On Home:
  - the line under the title is «N задач · проверяет ИИ», N from the module itself — never a number written into the app;
  - its squares are its **tasks** in two states, solved (green) and not yet (grey), in the order of the sheet;
  - its tile of tasks reads «Готовые задачи по порядку» and «Решено K из N · дальше задача M», with «Решать» — not «Навык выбирает наставник» and «По ходу работы, по успехам»;
  - the label's pop-over: «Задачи этого блока одни и те же для всех и не меняются»; tasks made in advance and in order, not adapting to the learner and not growing by themselves; the squares are tasks, green solved and grey not yet; the solution is checked by AI; solved tasks mark no skill mastered; «Понятно». The pop-over names no number of tasks.
- **The label «Адаптивный» explains itself too** (frame "Что значит «Адаптивный»"): «Курс подстраивается под ученика»; the tutor picks the next task by how the learner solved the last ones, not too easy and not too hard; the squares are the grade's skills — green mastered, orange time to review, blue in progress; a mastered skill comes back for review in time; whether a solution is right is checked by a program; «Понятно».
- **The squares open a legend** on hover with a mouse or a stylus and on click (a finger's tap is a click) — frames "Квадратики навыков" and "Квадратики задач":
  - of a course's grade: «Навыки 3 класса», «Каждый квадратик — один навык, N всего»; the square under the pointer — the skill's title and state, **no** count of recent answers; the five states with colour, meaning and count; the squares go from mastered to locked, and «Пора повторить» counts in «Освоено»; buttons «Карта навыков» and «Понятно»;
  - of the check board: «Задачи блока», «Каждый квадратик — одна задача, N по порядку»; the square under the pointer — «Задача M · следующая» and its state; two states with counts; the squares go in the order of the sheet, and solved tasks mark no skill mastered; buttons **«Решать»** (which opens the sheet, not «Решать задачу 5» as the frame shows: the sheet opens all tasks at once) and «Понятно».
- **Which tasks of the check board are solved is kept by `api`**, not by the device (see "What the work found").

- **The architecture.** A course is data of the module format, version 0.5: a file of its own with its grades, each a grade and its module, published in the module index, given by `ModuleService.ListCourses`. A fixed set, «Готовый набор», is the manifest's `selection: fixed`, not a list in `api`'s code. The decision log holds it, with what it rejected. The first course, "Olympiad tasks", is six modules, `novatrail/olympiad-tasks-1` to `-6`, in English, with a stub task each.
- **The first step** is D1, D2 and D5: Home's card of the course with its grades behind the button, Subjects' card of the course with a row for each grade and the pop-over that connects one, and the label «✦ Эволюционирует» with its pop-over, which names no «Что нового» while there is none. D3 and D4 come later.

## What is open

The questions from the canvases are now open questions of `docs/product.md`: the update and the evolution О-28, a version per profile О-29, how the grades are linked О-30, the learners' data for evolution О-31, who connects a child's grades О-32.

From the canvases:
- **Update or evolution.** If the course improves itself, is a button «Обновить до 1.5.0» needed? Proposed: small improvements by AI come by themselves and show in «Что нового»; by the button only a major version, where skills change and progress is carried over.
- **Where «Что нового» comes from**: computed from module-kit's diff (tasks, lessons, skills), or a note of the author in a new field of the manifest.
- **How the grades are linked**: by the shared anchor skills `core.*`, which exist and by which `api` already offers a module that teaches a missing anchor skill; or by direct links to the skills of the lower grade's module, new to the format. Recommended: direct links within the course — more precise, and they do not swell the shared taxonomy.
- **A version per profile**, which the button «Обновить» needs: today a connected module follows the current version.
- **Learners' data for improving the course**: what goes to the pipeline, whether it is anonymised, whether consent is needed — read against `docs/privacy.md` first.
- **The label on each module of the course, or on the course alone.**
- Who connects and updates a child's modules — the child or the adult; whether the hint about a missing skill leads straight to the lower grade with the skill chosen; whether the tutor may give the lower grade's tasks by itself.

From `discussion.html`, each with options and a recommendation there: Q1 who vouches for the key (recommended: the class's solver and a second, blind model agree); Q2 when to generate (a shared pool plus a personal buffer); Q3 what of the child goes to the generator (skill, difficulty and the IDs of frequent traps); Q4 whether a generated task gives evidence (none until the class is calibrated, then weighted); Q5 how free the pipeline is (the author approves, later low-risk changes go alone with automatic rollback; the guard rails never change by themselves); Q6 what it optimises (the corridor of success plus mastery gained on held-out reference tasks people write); Q7 how to reproduce a shown task (a snapshot of the accepted task); Q8 age and admission (under 13 only tasks a person checked, until the gates' metrics allow more); Q9 the price and who pays (measure on a pilot of one class); Q10 the license of generated tasks (a question to the lawyer under О-10). It lists the decisions the idea touches — the module as data, determinism by seed, false alarms, the pool and templates, admission, privacy, evidence, the module format — and the stages 0 to 5, each opened by a measurement, not a date.

From `live-module.html`, which keeps Q1–Q10 in force and adds, each with options and a recommendation there: В1 the form of the idea (prose in Markdown with a short header); В2 when to generate (at the build, into the version's pool, at stages 0–2); В3 who improves the module (a general model as an agent now, a model of its own only if a measurement shows it better); В4 where the held-out set lives (a closed repository that only the evaluation reads); В5 how a poor way of solving shows (the tutor marks an attempt with a way from the topic's list); В6 the threshold of the report's aggregates (20 learners, checked against `docs/privacy.md`); В7 tasks for children under 13 (a person looks at each until the share of wrong keys is measured); В8 the first module (`olympiad-tasks-1` of the course). Nothing of it is decided: a task of spec's plan analyses it into open questions and a series of epics.

## What the work found

- `api` keeps no task of an attempt from the sheet: a paper attempt's row holds neither its module nor its task, the schema forbids them, and a later attempt of a sheet task names neither. `app` keeps the sheet of a module in the tab's memory alone. So nothing knew which tasks of the check board were solved, and `app` did not know their number on Home. Now each such attempt keeps its module and task, a task begun anew names the attempt it renews, and `ConnectedModule.sheet_solved` gives Home the page's tasks, solved or not.
- Keeping a sheet task's ID after its attempt closes changes what `docs/privacy.md` and the decision on tasks from paper say — that the history of such attempts is the device's alone — and the export of a profile.
- The look of a module on the sheet in spec's interface mockup, `draft/mockup/`, had the same mistake as `app`, «Adaptive» and «0 of 3 mastered»: both now draw the fixed set, the mockup's states `board-home` and `board-home-solved`.
