# RUN.md — work plan of spec

Plan of `spec` and of organization-wide work; the order of the other repositories' tasks is [COORDINATION.md](COORDINATION.md) (R76). Context: [product](docs/product.md), [architecture](docs/architecture.md), [repositories](docs/repositories.md), [privacy](docs/privacy.md), [decisions](docs/decisions.md). Other tables, each a file opening with its rules (R153): 2, epics for later — [run/EPICS.md](run/EPICS.md); 3, questions to the author — [run/QUESTIONS.md](run/QUESTIONS.md); 4, debt — [run/DEBT.md](run/DEBT.md); 5, rows of other repositories recorded — [run/INBOX.md](run/INBOX.md). Open tasks outside an epic — [run/TASKS.md](run/TASKS.md) (R155).

Language (R154): rules and tables in English, terse, for the session; the bodies of tasks in table 1 and in `run/TASKS.md` in Russian — the author writes and reviews them.

## Rules

A task starts with «Выполни задачу T01 из RUN.md» in a new session in the devcontainer. One task — one session (R143): the hook [tools/session/](tools/session/main.mjs) stops another task's phrase in the same session. An epic across repositories starts with «Сделай эпик E…» in spec's orchestrator container, `.devcontainer/orchestrator/`: the orchestrator runs each task as a fresh `claude -p` in its repository's container and merges its pull request (R156), by [its procedure](tools/orchestrator/README.md#сделай-эпик-e); the hook counts the epic as one task. A task across repositories runs there too, as one session the author leads, in the clones of `.epics` by `xrepo` (R166).

1. Do only the named task; touch other tasks' files only where it requires.
2. Read first: [CLAUDE.md](CLAUDE.md), the task — in table 1, or only its own body of `run/TASKS.md` (its opening says how) —, the sections it cites, `docs/decisions.md`.
   - Conflict with the documents or something missing — stop and ask; never guess.
   - A gap is an open question, the next free number by the register's opening: О- product 13, П- privacy 9, Т- repositories 8.
   - From `run/DEBT.md` and `run/QUESTIONS.md` take only the rows the task and its sections name and those `grep -n` finds by the paths and parts it changes (R143).
3. Devcontainer only (RULES.md, Hard rules, with its cloud-session exception): on the host stop before the first edit.
4. Outside this repository — creating or configuring repositories, pushing to them, organization settings, anything that costs money — only after a warning (what, where, cost) and the author's confirmation.
   - Exception, no confirmation: «Сделай эпик E…» (R156) — running the epic's tasks in their repositories' containers, the executors' pushes and pull requests, their merge on green checks, and rebuilding and creating the containers of NovaTrail's repositories (R158). Whatever else a task does outside its repository still needs confirmation, a question in the orchestrator's queue; usage bought beyond the subscription, never.
   - Exception, no confirmation: a task across repositories (R166) — its clones in `.epics`, its branch, edits, commits and pushes of each finished change to that branch, local checks, the gate and the stand, from the orchestrator's container; `xrepo serve --ai`, for the author's check by hand on the stand, calls the models by the developer key up to $2 a session of the stand, above it a question. Its pull requests, merges, releases and pins follow one «да» of the author for the task, by `xrepo ship`.
   - Exception, no confirmation: the task's checks by R146 — browser: Playwright in the devcontainer, custom-token sign-in on the dev project; AI: the `tutor` stub in `api` dev mode. A real AI call only where the task checks the model's words: dev key under the author's spend limit, within the task's ceiling, or with confirmation where it has none; «Сделано» names the provider, the calls and the cost. Nothing on devices: what only a device shows stays debt of the repository of those screens.
5. A fact no run checks — a law, terms, a price, a page with no version — from the primary source, as a record of `docs/sources.md`, kept by its first section; documentation or code at a version or commit — a link beside the claim; NovaTrail's and MathTrail's files — git at a commit (RULES.md, The bar).
6. End with green checks of the parts changed — their rule `.claude/rules/<part>.md` (CLAUDE.md, Environment) — and always `just docs-check`. Then `/code-review high`, one round: fix the findings, do not rerun. A small change may skip the review even if «Как проверить» names it.
7. Do not commit — here or in repositories an epic creates — unless the task or the author's word says so: the author commits after review. In an orchestrator's run the executor commits, pushes and opens the pull request by `tools/orchestrator/executor.md`, and the orchestrator merges it (R156). A task across repositories commits and pushes each finished change to its branch, and opens its pull requests only by `xrepo ship` (R166).
8. End with a short report in Russian: what was done, files and repositories, how to check (commands), what the review found or why there was none, what is open.
9. When done: table 1 `[ ]` → `[x]`; append to the body «Сделано (дата)» — one line, what was done and its pull request, which says how it was checked; where the author commits after review, the report says it. What stays open is rows, not text: a question for the author, of `run/QUESTIONS.md`; what is put off, of `run/DEBT.md` (R160).
   - Then move the body verbatim, relative links fixed, to the epic archive `docs/plan/<epic>.md`, with a gist sentence — an unheaded list item at the start of the receiving section: «T129 — сделана 2026-11-11: <итог одной фразой>». Neither stays here (R153).
   - A task outside an epic leaves `run/TASKS.md` for the current epic's archive, section «Задачи вне эпика, сделанные за его время»; with no current epic, to the last done epic's archive, section «Задачи вне эпика, сделанные после него» (R19).
10. Language — RULES.md, Hard rules (R154); translating a document — [tools/translation/README.md](tools/translation/README.md).
11. A task larger than one review (≈ 30–60 minutes of reading): propose a split before starting.
12. Before a new task, close the findings on the previous one (allowed departure from rule 1): SonarCloud — [New Code](https://sonarcloud.io/summary/new_code?id=altnovatrail_spec), after the merge; CodeQL and Scorecard — `gh api 'repos/altnovatrail/spec/code-scanning/alerts?state=open'`. Fix in code first; "false positive" is the last resort, with the reason in words; what stays open gets its reason in the log (shared ones — R33). Never skip silently. Report these fixes in a separate paragraph: the author commits them separately.
13. Inbox — on the author's word («Разбери входящие») or once the last task of the current epic is checked, not before each task (R81); an allowed departure from rule 1. Procedure — [run/INBOX.md](run/INBOX.md).

**Statuses:** `[ ]` not started; `[x]` done, the executor marks it; `[-]` not done — the author's decision, reason in the task; `[?]` deferred — the author's decision, reason and when to return in the task. A task that fails the author's review returns to `[ ]` with what to fix.

**Who:** «Claude» — the executor does it, the author reviews; «Claude, проверяю я» — texts the author reads line by line; «я + Claude» — the author does some steps: decisions, sign-ins, GitHub settings, confirmations by rule 4.

**Plan:** «да» — plan mode first: decisions missing from the documents, or larger than one review (rule 11); «—» — run at once.

**Task body** (Russian): «Цель», «Сделать», «Как проверить», «Разделы»; as needed «Не делать», «Решить при планировании», «Мой шаг», «Стоимость», «Риски»; from planning «Почему», «Решено автором (дата)», «Выяснилось при планировании»; when done «Сделано (дата)» (rule 9).

**Citations** — RULES.md, Citations. A task's number stands only here, in `run/` and in `docs/plan/` (R171). A task is cited by number: «T03», «RUN.md, T03»; one not here is in `run/TASKS.md` or an archive: `grep -n '^#### T03\.' RUN.md run/TASKS.md docs/plan/*.md`. Task numbers are global and never reused: take the one free when writing it down.

## Epics

- **Table 1** is the current epic: its tasks in detail, run one at a time.
- **Next epic.** Once table 1 is all checked: the inbox (rule 13); the author picks the next epic from `run/EPICS.md` and splits it with Claude in plan mode into tasks of one review each, into table 1 and this file.
- **Grouping** (R159; RULES.md, How we work): the plan takes the grouping with the fewest pull requests; a pull request of its own only where a dependency needs it.
  - *A batch*: tasks of one repository in a row, none needing another's release — one branch `<epic>-<repo>`, as `e16-spec`. Where the executor commits (rule 7), a task is one commit with its bookkeeping, «Сделано» naming «ветка …», pushed, with no pull request and no checks. The last runs every local check of the batch's parts, `/code-review high` over the batch, opens one pull request, writes its number into every «Сделано», and waits on CI; the merge is a merge commit. The batch ends early at a task whose release another needs, one after which a container is rebuilt (`.devcontainer/`), or one waiting on the author. A single task has a branch of its own.
  - *A task across repositories* (R166): a task of table 1 that names its repositories, with no row of COORDINATION.md; one branch, the epic's name, in each, all the code there. One session in the orchestrator's container, `.devcontainer/orchestrator/`, works in the clones `.epics/<epic>/<repo>`, which every container mounts at `/workspaces/.epics`; the host's clones stay on `main`. `xrepo up <epic> <repos…>` makes the clones, `spec` among them, and wires them to that one `spec` and to each other outside git; `xrepo test` runs a repository's quick checks in its container (R156); `xrepo serve` is the stand of `api`, `app` and `canvas`, where the author checks the change by hand. Each finished change is committed and pushed — a branch's push runs no CI. Then `xrepo gate`: the full CI of each touched repository in its container, with the coverage of the changed lines (R48). After the author's «да», `xrepo ship`: the pull requests by the graph of dependencies, side by side where none waits for another, each merged on green checks and released, one round of CI each; `spec` first where the epic changed what its release gives the others — the dependents' pins moved to its release —, else last, pinned by none, after a planned stop for the epic's bookkeeping, which then goes in its pull request (`--spec first|last` over it); `infra` last where the change reaches the deployment, before `spec` last. `xrepo down` ends it. A design change is first a state of `draft/mockup`, approved by the author (R148). A task of one of those repositories runs beside it on the host's clone, but none of spec, whose folder the orchestrator's window opens; `xrepo sync` merges `main` into the epic's branch.
- **A done epic** goes to `docs/plan/<epic>.md` (R59 canvas-api): bodies and gist sentences are there already (rule 9); move its description and table of tasks verbatim; questions and debt stay in `run/`; measure — `just tokens-report --since <first day of the epic> --row` — as a row of measurements 1.9 (R145); table 1 names it as the last done epic. Never read an archive whole: take the task cited.
- **DPIA** ([docs/dpia.md](docs/dpia.md), R129): a task that changes what it rests on — a kind of data or retention, a provider or processor, an AI capability or route, opening an age, a country or a feature to children — reviews it; its «Сделано» names the review, the DPIA's log the version. Also before the beta, before the public launch and at least yearly.
- **Token savings** (R145): the limits of `docs-check` — [tools/docs-check/budgets.json](tools/docs-check/budgets.json), a raise shows in review, and only for one topic all in force: a section or entry over its limit is first split by topic and loses what it retells; measure at an epic's archive and monthly (`just inbox` reminds, rule 13); a task of analysis goes to `run/TASKS.md` by the threshold of R145, and its planning decides whether it needs an epic; baselines, dates, last analysis — measurements 1.9.

## Table 1. Current epic — E53. Two languages: English and Russian

The last done epic is E52, [docs/plan/E52.md](docs/plan/E52.md).

**Эпик E53, два языка.** Ученик видит на английском или русском весь интерфейс и всё содержимое официальных модулей — уроки, задачи, картинки, курс «Olympiad Maths» и «Ознакомительный блок»: язык текстов выбирает язык его профиля. Сейчас у модуля один язык объяснений и в формате нет переводов, поэтому на русском экране уроки и задачи 1 класса остаются английскими, а `check-board` русский лишь потому, что написан по-русски. Первыми, вне темы эпика, идут T778–T779: «Пип» — имя друга-ИИ старого макета — уходит отовсюду.

**Решено автором (2026-12-20):**
- Пип уходит отовсюду, и персона детского наставника тоже: будущий детский наставник — без имени, как наставник взрослого; ряд вариантов под картинкой задачи («Коробка Пипа») — без подписи;
- переводятся все модули `modules`;
- перевод — внутри модуля: базовый язык и файлы перевода, модуль и прогресс одни, ключи ответов от языка не зависят (не отдельный модуль `-ru`, как советовал О-2);
- язык текстов модуля выбирает язык профиля ученика (R92), а без перевода на него — язык объяснений модуля; экраны до выбора ученика — на языке устройства;
- переводят агенты, содержимое проверяют только ворота; автор смотрит итог на стенде (T797).

**Общее для задач:**
- ветка: одна, `e53`, в каждом репозитории, который эпик трогает, — и для T778–T779; клоны — `xrepo up e53 <repo>…`, когда задаче нужен код другого репозитория; учёт — в ветке `e53` `spec`;
- одна задача — один коммит `-s` в каждом тронутом репозитории; в `spec` учёт задачи — `[x]`, «Сделано», архив `docs/plan/E53.md` (первая сделанная задача заводит его по образцу `E52.md`) — в том же коммите; коммит путей задачи, без `add -A`, `stash`, `reset` и force push; push сразу после коммита; pull request, выпуск и деплой — только T798, Пип уходит из прода с ним;
- перевод — по словарю и правилам T785: термины, таблица имён, формы без рода (R70), пределы слов; ворота `modules` — полнота, утечки, форма — единственная проверка содержимого, автор переводов не читает;
- дизайн — сначала состояние `draft/mockup` (R148), затем код;
- T780 меняет то, на чём стоит DPIA: тег языка уходит в вызов ИИ, — и пересматривает его (RUN.md, Epics, DPIA);
- отгрузка — `xrepo ship`: `spec` первым, эпик меняет формат и контракт; пины — по `.github/pins.json` каждого репозитория его рецептами;
- отчёт задачи кончается промптом следующей сессии.

| Status | ID | Task | Who | Plan | Depends on |
|---|---|---|---|---|---|
| [ ] | T778 | `spec`: Пип — решения, документы, макет и черновики | Claude | — | — |
| [ ] | T779 | `widgets`, `modules`, `canvas`, `app`, `picture-kit`: Пип — код и содержимое | Claude | — | T778 |
| [ ] | T780 | `spec`: решение — переводы модуля и язык профиля | Claude | да | — |
| [ ] | T781 | `spec`: формат 0.10 — переводы модуля | Claude | да | T780 |
| [ ] | T782 | `spec`: контракт — тексты модуля на языке ученика | Claude | — | T781 |
| [ ] | T783 | `module-kit`: читает и проверяет переводы | Claude | — | T781, T782 |
| [ ] | T784 | `picture-kit`: alt и слова картинок по языку | Claude | — | T781 |
| [ ] | T785 | `modules`: конвейер переводов, словарь, малые части, курс, классы 2–6, `check-board` на английском | Claude | да | T783, T784 |
| [ ] | T786 | `modules`: перевод 1 класса — темы 1–6 | Claude | — | T785 |
| [ ] | T787 | `modules`: перевод 1 класса — темы 7–12 | Claude | — | T785 |
| [ ] | T788 | `modules`: перевод 1 класса — темы 13–18 | Claude | — | T785 |
| [ ] | T789 | `modules`: перевод 1 класса — темы 19–24 | Claude | — | T785 |
| [ ] | T790 | `modules`: перевод 1 класса — темы 25–30 | Claude | — | T785 |
| [ ] | T791 | `modules`: картинки на русском, выпуск модулей | Claude | — | T784, T786–T790 |
| [ ] | T792 | `api`: тексты модуля на языке ученика, слова наставника на нём же | Claude | — | T782, T783 |
| [ ] | T793 | `spec`: `draft/mockup` — язык профиля в «Настройках», языки модуля на карточке и странице | Claude | — | T780 |
| [ ] | T794 | `app`: экраны ученика на языке профиля, тексты модуля на нём | Claude | да | T782, T793 |
| [ ] | T795 | `canvas`, `skill-map`: страница образцов на английском, имена якорных навыков на русском | Claude | — | T781 |
| [ ] | T796 | Стенд: обход экранов и уроков на двух языках, правка найденного | Claude | — | T791, T792, T794, T795 |
| [ ] | T797 | Автор проходит стенд на двух языках | я + Claude | — | T796 |
| [ ] | T798 | Закрытие эпика: гейт, отгрузка, деплой, учёт, замер | я + Claude | — | T797 |

#### T778. `spec`: Пип — решения, документы, макет и черновики

- **Цель:** в `spec` нет Пипа — ни персоны детского наставника, ни «коробки», «чисел» и «реплик» Пипа в уроках; будущий детский наставник — без имени.
- **Почему:** Пип — имя друга-ИИ старого макета; оно пролезло в решения, формат, уроки и задачи, и ученик видит «Коробку Пипа» на задаче модуля, не зная, кто это.
- **Сделать:**
  - решения: R148, R162, R173 — детский наставник без имени, его панель в детском облике; R184, R189, R193 — «числа / коробка / реплики Пипа» нейтральными словами: числа и варианты вида, реплики урока; отвергнутые варианты, где Пип был лишь словом, — тем же словом; R148 — «Pip for everyone» из отвергнутых убрать, если без имени он теряет смысл;
  - `docs/product.md` — О-13 и О-23 без Пипа; `docs/architecture.md`; `format/README.md` — строка про скрытые части; `types/canvas/index.d.ts` — подпись «Pip shows» по T779 (`canvas`: «Подсказка» / "Hint");
  - макет: `tools/mockup/states.mjs` — `later-pip` в состояние без имени (новое имя состояния и `shows`), строки 603, 948–954; `draft/mockup/README.md`, `Main.dc.html`, `Lesson.dc.html`, `canvas.json`; `draft/README.md`;
  - черновики: `draft/interactive-lesson/`, `draft/course/`, `draft/lesson-*/README.md` и `Main.dc.html` (≈1270 мест) — скриптом с проверкой глазами выборки, код-имена `pip`, `pipSay`, `pipRing`, `pipBtn`, `ks.pip` — нейтральными;
  - `run/EPICS.md` — строка E17; `run/TASKS.md` — T773.
- **Не делать:** архивы `docs/plan/` — история; «pip» в значении точек попыток (`types/canvas/index.d.ts` «a pip for each», `.ph-tpip` и состояния макета про точки); код других репозиториев — T779.
- **Как проверить:** `grep -rniE '\bpip\b|pip.s|пип' --exclude-dir=plan --exclude-dir=node_modules .` находит только точки попыток; `just mockup-test`; `just types-check`; `just format-check`; `just docs-check`; `/code-review high`.
- **Разделы:** R148, R162, R173, R184, R189, R193; О-13, О-23; `draft/mockup/README.md`; `tools/mockup/states.mjs`.

#### T779. `widgets`, `modules`, `canvas`, `app`, `picture-kit`: Пип — код и содержимое

- **Цель:** ни на одном экране и ни в одном тексте модуля нет Пипа; ряд вариантов под картинкой задачи — без подписи.
- **Сделать** (задача через репозитории, R166; ветка `e53`; `xrepo up e53 spec widgets modules canvas app picture-kit api`):
  - `widgets`: таблицы слов `drawing/*/text.ts` — видимой подписи у ряда вариантов нет, для экранного диктора и журнала вызовов — нейтральное имя («Варианты» / "Options"); отказы — нейтрально («Этого нет среди вариантов» / "That is not one of the options"); «Пип показывает» — по `canvas` ниже; идентификаторы `pipTag`, `pipTagged`, `pipShows`, класс `tag pip`, id сцены `"pip"` — нейтральными; описания схем видов, `handles.json`, векторы, тесты, документы, `run/`; выпуск;
  - `modules`: реплики уроков — без говорящего, голосом урока; Пип-персонаж в условиях и уроках («Pip threads a string», «Pip's dad», «Pip's music box») — имя из тех, что модуль уже даёт детям, или без имени; `lessons/dominoes.yaml` `id: pip` → `box`; `techniques.yaml`; исходники `sources/olympiad-tasks-1/topics/*`, из которых `convert.ts` пишет задачи; перепин бандлов виджетов; комментарии, `tools/widgets/gate.ts`, документы; новая версия модуля;
  - `canvas`: `pipShows` в `src/element/labels.ts` → «Подсказка» / "Hint", тесты, фикстура `tasks/modules-v0.2.23/open-views.json`, документы;
  - `app`: комментарии `src/lesson/interactive/`, тесты, документы, строки `run/`;
  - `picture-kit`: имя в `test/solve-round.test.ts`;
- **Не делать:** точки попыток «pip» в `canvas` и `app`, точки кубиков и домино `pips` в `picture-kit` и `widgets` — это не Пип; архивы `docs/plan/` репозиториев.
- **Как проверить:** тот же `grep` в каждом клоне находит только точки; `xrepo test <repo> --epic e53` для каждого; гейт `modules` зелёный; на стенде задача с рядом вариантов — без подписи, урок `dominoes` проходится; `/code-review high`.
- **Разделы:** T778; `widgets` — `drawing/*/text.ts`, `kinds/cards`; `modules` — `modules/olympiad-tasks-1/lessons/`, `tasks/calendar-dad-home-sixteen-days.yaml`, `sources/olympiad-tasks-1/topics/`; `canvas` — `src/element/labels.ts`, `src/element/index.ts`; README оркестратора, раздел о `xrepo`.

#### T780. `spec`: решение — переводы модуля и язык профиля

- **Цель:** решения говорят выбор автора: модуль несёт переводы своих текстов, язык профиля ученика выбирает, какой он видит, и наставник говорит на нём же.
- **Сделать:**
  - новое решение «Переводы модуля», следующим свободным номером R: у модуля базовый язык — язык объяснений — и полные переводы; язык текстов — язык профиля ученика, если у модуля есть перевод на него, иначе язык объяснений; модуль, его ID, прогресс, навыки, задачи и ключи ответов одни на все языки; ворота проверяют каждый язык — полнота, утечки, форма; наставник говорит на языке текстов; почему и что отвергнуто — отдельный модуль на язык (О-2): нулевой прогресс при смене языка и каждая правка дважды;
  - переписать на месте: R46 (переводов нет → переводы файлами по языкам, минорная версия; что они покрывают), R57 (шаблоны ступеней по языку), R63 и R99 (карточка и манифест называют языки модуля; каталог по языку по-прежнему не выбирает), R91 (имена якорных навыков переводятся), R92 (язык профиля выбирает и тексты модуля; тег языка уходит в вызов ИИ как язык слов — уже так на задаче с бумаги), R173 (наставник на задаче модуля — на языке текстов), R178 (курс с переводом заголовка и описания), R179 (страница модуля), и каждое, что они задевают, — по поиску «explanation language», среди них R51, R54 и R70;
  - О-2: закрыть в части языков объяснений, десятичная запятая — открытый вопрос;
  - `docs/concepts.md` — раздел о языках и глоссарий: «перевод модуля», «язык текстов»; `docs/product.md` и `docs/architecture.md` — «один язык на всё устройство» и «страница Language в Settings» на поле профиля по R92; карточки `module-kit`, `modules`, `picture-kit`, `api`, `app`, `tutor`;
  - `docs/privacy.md` — цель поля «язык интерфейса»: и язык текстов, и тег языка слов в вызове ИИ; пересмотр DPIA (RUN.md, Epics, DPIA).
- **Решить при планировании:** как назвать язык, на котором ученик видит модуль, — одним термином глоссария; язык курса и его модулей — должны ли совпадать наборы переводов (рекомендую: курс называет языки, что есть у всех его модулей).
- **Решено оркестратором (2026-12-20):** термин — «язык текстов» (text language): язык экрана, если у модуля есть перевод на него, иначе язык объяснений; на нём говорит наставник на задачах модуля, он же `words_language` вызова ИИ; курс называет только языки, что есть у каждого его модуля (язык объяснений включительно), модуль может иметь больше, сборка индекса отвергает язык курса, которого нет у класса; тексты модуля следуют языку экрана, на котором стоят: экраны ученика — язык профиля, раздел для взрослых — язык устройства, оба с запасным языком объяснений; новое решение — R195.
- **Не делать:** формат и контракт — T781, T782; десятичную запятую.
- **Как проверить:** `just docs-check`; `/code-review high`; поиск «one explanation language», «no translations», «does not go into an AI call» по `docs/` находит только то, что остаётся в силе.
- **Разделы:** R46, R57, R63, R70, R91, R92, R99, R173, R178, R179; О-2; `docs/concepts.md` — learner, adults, age, languages; `docs/privacy.md`; `docs/dpia.md`.

#### T781. `spec`: формат 0.10 — переводы модуля

- **Цель:** формат 0.10 описывает перевод модуля и курса — где он лежит, что покрывает, какими правилами проверяется — со схемами, примерами, векторами и типами.
- **Сделать:**
  - раскладка переводов; манифест называет языки перевода (`languages.translations` или как решит план); переводы курса — заголовок и описание;
  - что перевод покрывает: каждый текст модуля, что формат пишет «in the module's explanation language» (≈40 мест текста и схем); принятые ответы словами и `leak_phrases` — по языку; медиа по языку — картинки со словами и alt; шаблоны ступеней;
  - ключи вариантов выбора от языка не зависят: сейчас `options` и `key` — сам текст варианта;
  - правила: полнота перевода (каждый текст базы переведён, лишнего нет), утечки по языку, `module-version.languages-kept` — перевод добавляется минорной версией модуля и не убирается; канонический вид пакета с переводами;
  - имена якорных навыков на `ru` в общей таксономии (R91 по T780);
  - примеры, векторы, `format/VERSION`, `types/`.
- **Решить при планировании** (вариантами, с рекомендацией): раскладку — зеркальные файлы `translations/<lang>/…` только с текстовыми полями (рекомендую: тот же путь, тот же ID, читается и проверяется по схеме части) или таблица «ключ → текст»; ключ варианта — базовый текст, а перевод даёт показ (рекомендую, без правки 729 задач), или отдельный ID варианта.
- **Как проверить:** `just format-check`; `just format-check-test`; `just types-check`; `just docs-check`; `/code-review high`.
- **Разделы:** T780; `format/README.md` — манифест, задачи, уроки, курс, правила версий; `format/schemas/`; `format/areas.yaml`; `.claude/rules/format.md`, `.claude/rules/types.md`.

#### T782. `spec`: контракт — тексты модуля на языке ученика

- **Цель:** `app` просит тексты модуля на языке ученика, а `api` отдаёт их и говорит, какие языки есть у модуля.
- **Сделать:** язык в запросах `PackageService.Get*`, уроков и задач модуля, что отдают тексты; языки модуля в манифесте, карточке каталога и курсе (`module.proto`, `package.proto`); `words_language` задачи модуля — язык текстов (`attempt.proto`); экспорт — если в нём тексты модуля; линия выпусков контракта.
- **Как проверить:** `just contracts-check`; `just contracts`; `just export-check`, если тронут; `just docs-check`; `/code-review high`.
- **Разделы:** T780, T781; `contracts/novatrail/api/v1/module.proto`, `package.proto`, `attempt.proto`, `progress.proto`; `contracts/README.md`; `.claude/rules/contracts.md`.

#### T783. `module-kit`: читает и проверяет переводы

- **Цель:** `module-kit` читает переводы формата 0.10, проверяет их правилами формата и кладёт в пакет, а вид части отдаёт на нужном языке.
- **Сделать:** чтение переводов; правила T781 — полнота, утечки по языку, версии; канонический вид и сборка пакета с переводами; вид части на языке с запасным базовым; тесты на векторах `spec`; выпуск.
- **Как проверить:** `xrepo test module-kit --epic e53`; `docs-check-repo`; `/code-review high`.
- **Разделы:** T781, T782; `module-kit` — `moduleversion/rules.go`, чтение манифеста, сборка пакета; карточка `module-kit` в `docs/architecture.md`.

#### T784. `picture-kit`: alt и слова картинок по языку

- **Цель:** `picture-kit` рисует картинку и пишет её alt на языке, который ему дали: `en` и `ru`.
- **Сделать:** параметр языка; таблицы слов alt — названия фигур, цветов, предметов, с родом и падежом по-русски; слова внутри картинок (`src/kinds/grid.ts` и другие с `<text`); имена — по таблице имён (T785 возьмёт её же); тесты; выпуск.
- **Как проверить:** `xrepo test picture-kit --epic e53`; `docs-check-repo`; `/code-review high`.
- **Разделы:** T781; `picture-kit` — `src/render.ts`, `src/kinds/`, alt.

#### T785. `modules`: конвейер переводов, словарь, малые части, курс, классы 2–6, `check-board` на английском

- **Цель:** у `modules` есть путь перевода от исходника до перевода в модуле и правила, по которым агенты переводят; малые части, курс, классы 2–6 и `check-board` уже на двух языках.
- **Сделать:**
  - конвейер: где переводы лежат в исходниках и как `tools/tasks/convert.ts` пишет их в модуль; проверка полноты в гейте;
  - словарь и правила перевода — документ `modules`: термины олимпиадной математики 1 класса на русском, таблица имён (русские имена, те же в картинках), формы без рода (R70, глоссарий), пределы слов подсказки, ключи вариантов, `leak_phrases` по-русски, перевод реплик урока;
  - перевести малые части `olympiad-tasks-1` — манифест и шаблоны ступеней, граф навыков (ярусы «Foundations / Rules / Hard problems»), техники, ловушки, классы, шаги решения, памятку, список чтения; курс `olympiad-tasks`; классы 2–6; `check-board` — перевод на `en`;
  - мерка: сколько стоит в токенах перевод одной темы — для T786–T790.
- **Решить при планировании:** переводы рядом с исходником, `sources/olympiad-tasks-1/topics/*.ru.json` (рекомендую), или только в модуле; как агент переводит тему — один агент на тему, по словарю, проверка гейтом.
- **Как проверить:** гейт `modules` зелёный; `xrepo test modules --epic e53`; `docs-check-repo`; `/code-review high`.
- **Разделы:** T780, T781, T783, T784; `modules` — `sources/olympiad-tasks-1/topics/`, `tools/tasks/convert.ts`, `modules/olympiad-tasks-1/`, `modules/check-board/`, `courses/olympiad-tasks.yaml`.

#### T786. `modules`: перевод 1 класса — темы 1–6

- **Цель:** уроки и задачи тем 1–6 `olympiad-tasks-1` (по алфавиту `sources/olympiad-tasks-1/topics/`) — на русском.
- **Сделать:** по конвейеру и словарю T785 — уроки, задачи, их ловушки, классы и `leak_phrases` этих тем, агент на тему; что словарь не покрыл — в словарь, не в перевод одной темы.
- **Как проверить:** гейт `modules` зелёный — полнота, утечки, форма; `xrepo test modules --epic e53`; `/code-review high` выборкой — термины и имена по словарю.
- **Разделы:** T785.

#### T787. `modules`: перевод 1 класса — темы 7–12

Как T786, темы 7–12.

#### T788. `modules`: перевод 1 класса — темы 13–18

Как T786, темы 13–18.

#### T789. `modules`: перевод 1 класса — темы 19–24

Как T786, темы 19–24.

#### T790. `modules`: перевод 1 класса — темы 25–30

Как T786, темы 25–30.

#### T791. `modules`: картинки на русском, выпуск модулей

- **Цель:** у каждой картинки модулей есть русский alt, а картинки со словами — русская копия; модули выпущены с переводами.
- **Сделать:** `picture-kit` T784 — перерисовать `media/` на `ru` для картинок со словами и alt всех 1079; перевод полон — гейт; новые версии модулей и курса; выпуск `modules`.
- **Как проверить:** гейт `modules` зелёный; `xrepo test modules --epic e53`; `/code-review high`.
- **Разделы:** T784, T785.

#### T792. `api`: тексты модуля на языке ученика, слова наставника на нём же

- **Цель:** `api` отдаёт тексты модуля на языке, что просит `app`, а слова наставника на задаче и в уроке модуля — на том же языке.
- **Сделать:** язык в `PackageService.Get*` и запросах урока и задачи по T782, запасной — язык объяснений; языки модуля в каталоге и курсе; язык слов наставника — язык текстов (`internal/learning/ladder.go`, `asktutor.go`); проверка утечек и формы — по фразам и пределам этого языка; пин `module-kit` и модулей; `tutor` — если ему нужно что-то сверх тега языка; тесты.
- **Как проверить:** `xrepo test api --epic e53`; `docs-check-repo`; `/code-review high`.
- **Разделы:** T780, T782, T783; `api` — `internal/catalog/`, `internal/learning/`; карточки `api` и `tutor`.

#### T793. `spec`: `draft/mockup` — язык профиля в «Настройках», языки модуля на карточке и странице

- **Цель:** макет рисует, где взрослый задаёт язык профиля ученика, и как карточка и страница модуля называют его языки.
- **Сделать:** состояния `draft/mockup` — язык профиля в «Настройках» за PIN (R92: у ученика переключателя нет); карточка модуля и страница модуля — языки модуля, строка «Язык объяснений» там, где у модуля нет перевода на язык экрана; README макета; тесты.
- **Как проверить:** `just mockup-test`; `just docs-check`; `/code-review high`.
- **Разделы:** T780; R92, R148, R179; `draft/mockup/README.md` — `settings*`, `subjects*`, `module-page*`.

#### T794. `app`: экраны ученика на языке профиля, тексты модуля на нём

- **Цель:** экраны ученика говорят на языке его профиля, тексты модуля приходят на нём же, а взрослый меняет язык профиля в «Настройках».
- **Сделать:** читать `interface_language` профиля для экранов ученика (сейчас — язык устройства, `src/boot/Boot.tsx`), экраны до выбора ученика и раздел для взрослых — язык устройства; смена языка профиля по T793; язык в запросах текстов модуля и `words_language` по T782; `lang` на текстах модуля, на имени яруса (`src/subjects/SkillCells.tsx`), в `canvas` и `widgets`; языки модуля на карточке и странице; документы `app`, расходящиеся с R92; тесты; состояния макета — `mockup-compare`.
- **Решить при планировании:** что видит ученик, чей язык поменяли на другом устройстве во время урока.
- **Не делать:** отладочную панель — она английская по своему решению.
- **Как проверить:** `xrepo test app --epic e53`; `docs-check-repo`; `/code-review high`.
- **Разделы:** T780, T782, T793; R91, R92; `app` — `src/i18n/`, `src/boot/Boot.tsx`, `src/account/`, `src/subjects/`.

#### T795. `canvas`, `skill-map`: страница образцов на английском, имена якорных навыков на русском

- **Цель:** страница образцов `canvas` говорит на английском и русском, а `skill-map` показывает имена якорных навыков на языке интерфейса.
- **Сделать:** `canvas` — `page/texts.ts` и `page/index.html` на два языка по правилам R91, выбор по языку устройства; `skill-map` — `src/element/anchor-titles.ts` из общей таксономии T781 по языку; тесты; выпуски.
- **Как проверить:** `xrepo test canvas --epic e53`; `xrepo test skill-map --epic e53`; `docs-check-repo`; `/code-review high`.
- **Разделы:** T780, T781; R91.

#### T796. Стенд: обход экранов и уроков на двух языках, правка найденного

- **Цель:** на стенде на русском профиле нет английского, а на английском — русского, кроме того, что так задумано (имена собственные, отладочная панель).
- **Сделать:** `xrepo serve --ai`; Playwright из контейнера `app` — каждый экран первого среза и первый шаг каждого урока, выборка задач каждой темы, на двух профилях — `ru` и `en`; поиск латиницы на русском экране и кириллицы на английском, включая подписи и alt виджетов и картинок; найденное — правка в репозитории, где оно живёт, или строка долга.
- **Как проверить:** отчёт обхода без находок или с их правкой и строками долга; `xrepo test` тронутых.
- **Разделы:** T791, T792, T794, T795; README оркестратора, раздел о `xrepo`.

#### T797. Автор проходит стенд на двух языках

- **Цель:** автор сам видит урок, задачу модуля и задачу с бумаги на русском и английском и решает, годится ли.
- **Сделать:** стенд `--ai`; автор меняет язык профиля в «Настройках», проходит урок и задачи 1 класса и «Ознакомительный блок» на двух языках, спрашивает наставника; замечания — задачами этого эпика или строками долга.
- **Мой шаг:** пройти стенд.
- **Разделы:** T796.

#### T798. Закрытие эпика: гейт, отгрузка, деплой, учёт, замер

- **Цель:** E53 в проде и в архиве.
- **Сделать:** `xrepo gate`; «да» автора; `xrepo ship` — `spec` первым; деплой `infra`; эпик в `docs/plan/E53.md` по RUN.md, Epics; замер `just tokens-report --since 2026-12-20 --row` — строка measurements 1.9; входящие (правило 13).
- **Как проверить:** проверки и выпуски каждого pull request зелёные; прод на двух языках — открыть урок и задачу; задача со второго скрина автора — без «Коробки Пипа».
- **Мой шаг:** «да» на отгрузку.
- **Разделы:** RUN.md, Epics; README оркестратора, раздел о `xrepo`.
