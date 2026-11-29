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
| [ ] | T382 | `module-kit`: формат 0.5 — курсы в индексе, `selection` | я + Claude | — | T381 |
| [ ] | T383 | `modules`: курс «Olympiad tasks» и шесть модулей-заглушек; все модули на 0.5 | я + Claude | — | T382 |
| [ ] | T384 | `api`: курсы, готовый набор из манифеста, модули стенда из папки | я + Claude | — | T382 |
| [ ] | T385 | Стенд собирает модули из клона `modules` | я + Claude | — | T383, T384 |
| [ ] | T386 | `app`: карточка курса на Главной и в «Предметах» — D1, D2, D5 | я + Claude | — | T384 |


#### T382. `module-kit`: формат 0.5 — курсы в индексе, `selection`

- **Цель:** `module-kit` читает, проверяет и строит модули формата 0.5: поле манифеста `selection` и курсы — файл курса, его проверка и курсы в индексе модулей (`courses`) по правилам `format/README.md`, раздел о курсах и раздел об индексе.
- **Почему:** R178 — курс и готовый набор — данные формата; пока формат v0, `module-kit` читает одну его версию, `module.ReadsFormat`.
- **Решено автором (2026-11-29):** чистая архитектура — курс и «Готовый набор» в формате 0.5; все модули на 0.5; каждая задача — в новой сессии.
- **Сделать:**
  - `FormatVersion` → 0.5; тег spec — ветка `e28` клона spec через `go.work` (на стенде), пин spec в `go.mod` — при выпуске;
  - чтение `selection` (по умолчанию `adaptive`) и правила формата о готовом наборе, если формат их ввёл;
  - файл курса: чтение, схема `course.schema.json`, правила `course.*`; команда CLI для проверки курса;
  - `index`: курсы из папки (флаг вроде `--courses <dir>`), записи курсов как у модулей, правила `module-index.*` о курсах; чтение `courses` предыдущего индекса;
  - векторы spec — индексы с курсами, примеры курсов, правила — проходят в CI `module-kit`;
  - документы `module-kit` (архитектура, README CLI, решения).
- **Как проверить:** тест, который без правки падает (индекс с курсом; курс, называющий неизвестный модуль, отвергнут правилом); `just ci-test`, `just ci-lint` в клоне (при `go.work` допустимы охранники пина spec); `just -f spec/justfile docs-check-repo`.
- **Разделы:** `format/README.md` клона spec — версии, манифест, курсы, индекс модулей; R178; `module-kit/docs/architecture.md`.

#### T383. `modules`: курс «Olympiad tasks» и шесть модулей-заглушек; все модули на 0.5

- **Цель:** в `modules` — курс `novatrail/olympiad-tasks` «Olympiad tasks» и шесть модулей `novatrail/olympiad-tasks-1` … `-6` «Olympiad tasks, grade N», в каждом по одной задаче-заглушке «hello world»; все модули на формате 0.5.
- **Решено автором (2026-11-29):** модули и курс — по-английски, `en`; `olympiad-math` не трогать, кроме перехода на 0.5 (только строка формата); курс — новые модули с нуля.
- **Выяснилось при планировании:** переход модуля на другую версию формата, пока формат v0, — мажорная часть его версии (`format/README.md`, версии модуля, 0.y.z): `olympiad-math` 0.4.0 → 0.5.0, `check-board` 0.1.1 → 0.2.0, `english-essays` — следующая 0.y.0; содержание не меняется.
- **Сделать:**
  - `courses/olympiad-tasks.yaml` (раскладку решает `modules`): «Olympiad tasks», описание в одну фразу, `subject: mathematics`, `en`, `evolving: true`, `grades` 1–6 → `novatrail/olympiad-tasks-N`;
  - `modules/olympiad-tasks-N/`: `manifest.yaml` — 0.5, `"1.0.0"`, «Olympiad tasks, grade N», `mathematics`, `under_13` и `adult`, `grades: [N]`, одна полоса `grade-N`, `en`, авторы, `Apache-2.0`, две `rung_templates` без цифр; `LICENSE`; `skill-graph.yaml` — один навык `hello`, `verdict`; `tasks/hello-world.yaml` — «Hello, world! Choose the greeting.», ответ выбором (`binding: choice`), без чтения листа ИИ;
  - `check-board`: `selection: fixed`; три старых модуля — строка формата и версия;
  - `justfile`: `modules-check` и `release-files` проверяют и индексируют курсы; CLI `module-kit` на стенде — из клона `module-kit` (пин в `.devcontainer/Dockerfile` — при выпуске);
  - документы `modules`.
- **Как проверить:** тест, который без правки падает (курс в индексе; курс, называющий модуль не из выпуска, отвергнут); `just modules-check`, `just test` с CLI из клона `module-kit`; `just -f spec/justfile docs-check-repo`.
- **Разделы:** `format/README.md` клона spec — курсы, манифест; R178; `modules/docs/architecture.md`.

#### T384. `api`: курсы, готовый набор из манифеста, модули стенда из папки

- **Цель:** `api` читает формат 0.5, отдаёт курсы `ModuleService.ListCourses`, ставит `on_sheet` по `selection: fixed` текущей версии, и стенд кладёт пакеты из локальной папки выпуска `modules`.
- **Сделать:**
  - курсы из индекса в `internal/packages` (`Set`): текущая версия — новейшая в окне формата; классы, чьи модули не в каталоге профиля (возраст, список развёртывания), отбрасываются; курс без классов не отдаётся; `ListCourses` в `internal/catalog/modules.go`;
  - `OnSheet` — по манифесту текущей версии (`selection: fixed`); удалить список `onSheet` в `internal/packages/sheet.go`; тестовый `Sheet(ids…)` — по возможности убрать в пользу манифестов тестовых пакетов;
  - стенд: `api packages --from <dir>` кладёт пакеты из локальной папки выпуска (`module-index.json` и пакеты), без сверки с `modules.json` — только для разработки; `scripts/dev.sh` берёт папку из `API_DEV_MODULES_DIR`;
  - документы `api` (архитектура, решения о модулях на листе).
- **Как проверить:** тесты, которые без правки падают: `ListCourses` (возраст, каталог, курс без классов), `on_sheet` по `selection`, `packages --from`; `just ci-test`, `just ci-lint` (при `go.work` допустимы `TestSpecAndItsContractsAreAtOneTag` и `release-licenses` на `spec/contracts`); `just -f spec/justfile docs-check-repo`.
- **Разделы:** `contracts/README.md` клона spec — модули; R178, R175; `api/docs/architecture.md`.

#### T385. Стенд собирает модули из клона `modules`

- **Цель:** `just xrepo serve <epic>` с клоном `modules` в эпике отдаёт api модули и курсы из этого клона, без выпуска.
- **Решено автором (2026-11-29):** стенд — из клона `modules`.
- **Сделать:** `tools/orchestrator/stand.mjs`: перед api, если у эпика есть клон `modules`, — CLI `module-kit` из клона `module-kit` (если он есть; иначе — пин `modules`), `release-files` в контейнере `modules` в `.stand/modules/`, папка — api через `API_DEV_MODULES_DIR`; README оркестратора; тест оркестратора.
- **Как проверить:** тест, который без правки падает; `just docs-check`; стенд `e28` поднят заново — «Предметы» показывают «Olympiad tasks».
- **Разделы:** `tools/orchestrator/README.md` — стенд.

#### T386. `app`: карточка курса на Главной и в «Предметах» — D1, D2, D5

- **Цель:** курс «Olympiad tasks» в `app` по варианту D: на Главной — одна карточка курса с классом за кнопкой «N класс ▾» и меткой «✦ Эволюционирует» с окном; в «Предметах» — карточка курса со строкой на класс и окном подключения класса.
- **Решено автором (2026-11-29):** объём — D1, D2, D5; D3 (обновление) и D4 («Сначала основа») — позже (О-28…О-30).
- **Сделать:**
  - данные: `useModules` зовёт `ListCourses`; модули курса — одна карточка курса, отдельных карточек у них нет;
  - Главная: класс — последний выбранный на устройстве, иначе подключённый класс профиля (`Profile.grade`), иначе младший подключённый; кнопка «N класс ▾» — `PopOver`-меню по образцу `ModulePicker` (`SkillMapScreen`): «Освоено X из Y», «ваш класс», галочка, неподключённые — «Новый · не подключён», внизу «Подключить и обновить — в «Предметах»»; строка «Освоено X из Y · ещё N классов»; метки «Адаптивный»/«Готовый набор» — из `manifest.selection`, «✦ Эволюционирует» — из `Course.evolving`, третий `KindMark`, окно D5 без строки «Что нового»; цвета #f1ebfd / #5b2fb0 и искра #8b5cf6 → #2f7bf6 — в `contrast.node.test.ts`;
  - «Предметы»: карточка курса — метки, «Mathematics · Grades 1–6 · connected K of 6», описание, строки классов «Версия · N навыков» с «Подключён» или «Подключить» и «⋯»; окно подключения (D2) — «N навыков, уроки и задачи для N класса», «Задачи составляет ИИ…» при `evolving`, «Версия · авторы · лицензия», «Подключить» и «Не сейчас»; без «Новый» и «Опирается на…»;
  - строки en/ru; документы `app`, решение о карточке курса.
- **Как проверить:** тесты, которые без правки падают (`HomeCard`/`MySubjects.browser.test.tsx`, a11y-экраны); biome, tsc, три браузера; `mockup-compare` для состояний `home-course`, `home-evolving`, `subjects-course`, `subjects-course-connect`; полный набор в фоне; стенд `--ai` — подключить 1 и 3 класс, Главная, меню классов, окно метки, «Решать» → «Hello, world!».
- **Разделы:** `draft/course/README.md`, README `draft/mockup/` (новые состояния); R178; `app/docs/architecture.md`.
