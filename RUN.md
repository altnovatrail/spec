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
  - *A task across repositories* (R166): a task of table 1 that names its repositories, with no row of COORDINATION.md; one branch, the epic's name, in each, all the code there. One session in the orchestrator's container, `.devcontainer/orchestrator/`, works in the clones `.epics/<epic>/<repo>`, which every container mounts at `/workspaces/.epics`; the host's clones stay on `main`. `xrepo up <epic> <repos…>` makes the clones, `spec` among them, and wires them to that one `spec` and to each other outside git; `xrepo test` runs a repository's quick checks in its container (R156); `xrepo serve` is the stand of `api`, `app` and `canvas`, where the author checks the change by hand. Each finished change is committed and pushed — a branch's push runs no CI. Then `xrepo gate`: the full CI of each touched repository in its container, with the coverage of the changed lines (R48). After the author's «да», `xrepo ship`: the pull requests one at a time by dependency, `spec` first — merged on green checks, released, the dependents' pins moved to the release —, one round of CI each; `infra` last where the change reaches the deployment. `xrepo down` ends it. A design change is first a state of `draft/mockup`, approved by the author (R148). A task of one of those repositories runs beside it on the host's clone, but none of spec, whose folder the orchestrator's window opens; `xrepo sync` merges `main` into the epic's branch.
- **A done epic** goes to `docs/plan/<epic>.md` (R59 canvas-api): bodies and gist sentences are there already (rule 9); move its description and table of tasks verbatim; questions and debt stay in `run/`; measure — `just tokens-report --since <first day of the epic> --row` — as a row of measurements 1.9 (R145); table 1 names it as the last done epic. Never read an archive whole: take the task cited.
- **DPIA** ([docs/dpia.md](docs/dpia.md), R129): a task that changes what it rests on — a kind of data or retention, a provider or processor, an AI capability or route, opening an age, a country or a feature to children — reviews it; its «Сделано» names the review, the DPIA's log the version. Also before the beta, before the public launch and at least yearly.
- **Token savings** (R145): the limits of `docs-check` — [tools/docs-check/budgets.json](tools/docs-check/budgets.json), a raise shows in review; measure at an epic's archive and monthly (`just inbox` reminds, rule 13); a task of analysis goes to `run/TASKS.md` by the threshold of R145, and its planning decides whether it needs an epic; baselines, dates, last analysis — measurements 1.9.

## Table 1. Current epic — E28. Курс «Олимпиадные задачи»

**Результат** — курс «Олимпиадные задачи»: новые модули с нуля, по модулю на класс, начиная с 1 класса; модуль старшего класса знает навыки младшего и, когда ученику их не хватает, предлагает сначала закрепить их там; модули подключаются по отдельности; курс — новая сущность, которая их объединяет, и ведёт его ИИ.

**Основа** — на 2026-11-28, ветка `e28` в `spec`, `app`, `api`, `canvas`, `tutor`, `modules`, `module-kit` (клоны `.epics/e28`, задача across repositories, R166; репозиторий добавляется, когда его тронет задача); в проде spec v0.22.2, api v0.1.86, app v0.1.65, canvas v0.3.51, tutor v0.1.69, engine v0.1.22, modules v0.2.20 (развёртывание — PR `infra` #157); последний сделанный эпик — E27, [docs/plan/E27.md](docs/plan/E27.md).

**Решено автором (2026-11-28):** задачи заводит автор позже, следующими номерами с T378; каждая — правка с тестом, который без правки падает, документы репозитория и, если тронут вид, макет `draft/mockup` (README ссылается на строки `Main.dc.html` — сдвигать), тесты в трёх браузерах, biome и tsc, строка `[x]` здесь и тело в `docs/plan/E28.md`, `just docs-check`, коммит и пуш в `e28` сразу; стенд — всегда `xrepo serve --ai`, перезапуск — без вопроса; pull requests, мержи, выпуск и деплой — только `xrepo ship` после «да» автора; эпик закрывается по слову автора; модуль `olympiad-math` («Olympiad mathematics, grades 1–6») не трогать — курс делается новыми модулями с нуля; сущность называется «курс», course: «пакет» уже занят пакетом модуля, а «course» глоссария придётся снять с «course of solution» и «course of writing»; вид — вариант D макета автора: главная учит — один класс курса, другой за кнопкой «3 класс ▾», «Предметы» управляют — подключение класса и обновление версий; метка курса, который ведёт ИИ, — «✦ Эволюционирует»; вопросы и отчёты — по-русски.

| Status | ID | Task | Who | Plan | Depends on |
|---|---|---|---|---|---|
| [x] | T378 | «Готовый набор»: жёлтая метка модуля на листе, «N задач · проверяет ИИ», квадратики решённых задач — `api` хранит задачу попытки листа | я + Claude | — | — |
| [x] | T379 | Метки вида модуля — кнопки с окном по наведению и нажатию: «Адаптивный» и «Готовый набор» | я + Claude | — | T378 |
| [x] | T380 | Легенда квадратиков по наведению и нажатию: навыки класса и задачи блока | я + Claude | — | T378 |
| [x] | T381 | Формат 0.5 — курс и `selection`; `ListCourses`; словарь, решения, макет курса | я + Claude | — | — |
| [x] | T382 | `module-kit`: формат 0.5 — курсы в индексе, `selection` | я + Claude | — | T381 |
| [x] | T383 | `modules`: курс «Olympiad tasks» и шесть модулей-заглушек; все модули на 0.5 | я + Claude | — | T382 |
| [x] | T384 | `api`: курсы, готовый набор из манифеста, модули стенда из папки | я + Claude | — | T382 |
| [x] | T385 | Стенд собирает модули из клона `modules` | я + Claude | — | T383, T384 |
| [x] | T386 | `app`: карточка курса на Главной и в «Предметах» — D1, D2, D5 | я + Claude | — | T384, T387 |
| [x] | T387 | `canvas`: формат 0.5 — элемент и генератор образцов | я + Claude | — | T381 |
| [x] | T388 | `sim`: формат 0.5 — чтение пакетов и gate | я + Claude | — | T382 |
| [x] | T389 | `tutor`: файл открытых задач формата 0.5 | я + Claude | — | T381 |
| [ ] | T390 | `canvas`: копии `tasks/` — на выпуски 0.5, формат 0.4 убран | я + Claude | — | T387, T389, выпуски `tutor` и `modules` |
| [x] | T391 | Страница модуля: формат 0.5 — `tagline`, `description`, `examples`; `GetExamples`, числа задач в `GetManifest`; словарь якорей в пакете spec; решения | я + Claude | — | T381 |
| [x] | T392 | Страница модуля в макете: без `subjects-about`, ссылка «ⓘ О модуле», страница на iPad и телефоне | я + Claude | — | T391 |
| [x] | T393 | `module-kit`: `tagline`, `description`, `examples` формата 0.5 | я + Claude | — | T391 |
| [x] | T394 | `modules`: описание, слоган и примеры у трёх модулей | я + Claude | — | T393 |
| [x] | T395 | `api`: `GetExamples` и числа задач модуля | я + Claude | — | T391, T393 |
| [x] | T396 | `app`: страница модуля вместо «О модуле» | я + Claude | — | T386, T392, T395 |
| [x] | T397 | Число уроков модуля в `GetManifest` — «Уроки» и у неподключённого модуля | я + Claude | — | T395, T396 |
| [x] | T398 | Правки по проверке автора на стенде: метка вида, ширина описания, подпись сложности, без «Опирается на» | я + Claude | — | T396 |
| [x] | T399 | Метки вида: без обводки «Эволюционирует», окно «Адаптивный» в «Предметах», метки у всех модулей — иконками, если не вмещаются, без числа навыков у «Подключить» | я + Claude | — | T398 |
| [ ] | T400 | Курс в «Предметах» плитками классов в макете — вариант А; решения и архитектура spec | я + Claude | — | T399 |
| [x] | T401 | `modules`: слоган у каждого из шести классов курса | я + Claude | — | — |
| [ ] | T402 | `app`: курс в «Предметах» плитками классов; карта навыков неподключённого класса — граф без состояний и «Подключить класс» | я + Claude | — | T400, T401 |

#### T400. Курс в «Предметах» плитками классов в макете

- **Цель:** карточка курса в «Предметах» — вариант А автора, «Плитки классов» (артефакт https://claude.ai/artifact/WK4YmQBV1Aq8KHd9JZVgQB): меньше пустого места, без версии, «О модуле» и «О курсе» — иконка с текстом, карта навыков и у неподключённого класса.
- **Решено автором (2026-11-29):** «приступаем к реализации этого варианта. рефакторинг»; карта неподключённого класса — граф без состояний, на месте «Практиковать» — «Подключить класс», `GetSkillGraph`, `api` не меняется; у шести модулей курса — слоганы.
- **Сделать:** в макете — шапка карточки курса (плитка, название с метками, строка, ссылка «ⓘ About the course» с текстом), описание, сетка плиток: три колонки на iPad, одна на телефоне; плитка — номер класса (градиент, если подключён, пунктир, если нет), «Grade N», «N skills», «Connected» или «Connect» (спрашивает, как раньше), слоган модуля класса, у подключённого — квадратики и «Mastered X of Y · in progress K», внизу «ⓘ About the module» и «Skill map»; версии нет; README макета (`subjects-course`, `subjects-course-connect`, кнопки без подписи, отличия — карту неподключённого класса макет не рисует), ссылки README на строки; R178 и «кнопки без подписи» в решениях, карточка app в архитектуре.
- **Как проверить:** `mockup-test`, `docs-check`, снимки состояний на iPad и телефоне.

#### T402. `app`: плитки классов и карта неподключённого класса

- **Цель:** `app` рисует курс в «Предметах», как макет после T400, и карту навыков неподключённого класса.
- **Сделать:** `CourseItem` — сетка плиток вместо строк, `GradeRow` → плитка: номер, «Класс N», «N навыков», «Подключён» или «Подключить» с вопросом, слоган из манифеста, квадратики и «Освоено X из Y · в работе: K» у подключённого, «ⓘ О модуле» и «Карта навыков»; «О курсе» — ссылка с иконкой и текстом; карта неподключённого модуля — граф (`GetSkillGraph` по дайджесту каталога) без состояний (`skillMap` null), над ней «Подключить класс N», после подключения — карта с состояниями; R87 и архитектура app.
- **Как проверить:** тесты, которые без правки падают (плитки, карта без состояний и подключение с неё); biome, tsc, три браузера, полный `mockup-compare` против клона spec, `docs-check-repo`.

#### T390. `canvas`: копии `tasks/` — на выпуски 0.5, формат 0.4 убран

- **Цель:** `canvas` читает только формат 0.5 и в элементе, и в генераторе образцов, и в сборке страницы образцов.
- **Выяснилось в T387:** копии `tasks/` — формата 0.4, а выпусков 0.5 ещё нет; поэтому T387 оставила читателям файлов выпусков окно `RELEASE_FORMATS` (0.4 и 0.5, `src/eval/tasks.ts`), `MODULE_FORMAT` `scripts/open-views.ts` — по `module_kit_tag`, и страница отдаёт элементу манифест 0.4 как переведённый на 0.5 (Д26 canvas, R93 canvas).
- **Решено автором (2026-11-29):** второй шаг `canvas` — после выпусков `tutor` (T389) и `modules` с форматом 0.5.
- **Порядок выпуска:** первый заход — `spec` → `module-kit` → `sim` (T388, пин spec) → `tutor` (T389) → `canvas` (T387, линия 0.4) → `modules` (пины `MODULE_KIT_VERSION`, `CANVAS_VERSION` и `SIM_TAG`/`SIM_COMMIT` на эти выпуски); второй — `spec` → `api` (пин `modules.json`) → `canvas` (T390) → `app` (T386, пакет `canvas` T390) → `infra`.
- **Сделать:** `TUTOR_FILE`, `tutor_tag` и копия файла `tutor` — на выпуск T389; `modules_tag`, `page_modules_tag`, `module_kit_tag`, `MODULES_FILE` и копии `tasks/modules-<tag>/` — на выпуски `modules` и `module-kit` с форматом 0.5 (`just modules-open copy`); убрать 0.4 из `RELEASE_FORMATS`, `MODULE_FORMAT` — 0.5, перевод манифеста в `openViewsOf` убрать; тесты на дайджесты новых копий; Д26 закрыть, R93 canvas переписать.
- **Как проверить:** тест, который без правки падает (файл и пакет 0.4 отвергнуты); проверки `canvas`, три браузера, `ci-licenses` (`release-verify` новых копий); страница образцов собирается.
- **Разделы:** R93 canvas, Д26 canvas; `canvas/docs/architecture.md` — сборка страницы образцов.

