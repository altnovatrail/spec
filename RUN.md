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
- **Token savings** (R145): the limits of `docs-check` — [tools/docs-check/budgets.json](tools/docs-check/budgets.json), a raise shows in review, and only for one topic all in force: a section or entry over its limit is first split by topic and loses what it retells; measure at an epic's archive and monthly (`just inbox` reminds, rule 13); a task of analysis goes to `run/TASKS.md` by the threshold of R145, and its planning decides whether it needs an epic; baselines, dates, last analysis — measurements 1.9.

## Table 1. Current epic — E49. Lessons of grade 1: rules

The last done epic is E38, [docs/plan/E38.md](docs/plan/E38.md).

**Эпик E49, ярус правил.** Уроки второго яруса графа навыков `olympiad-tasks-1` в форме урока E40 на листе (R189), по порядку R189: `posts-and-gaps`, `ordering` (`line`), `mirror-and-turn` (`cells`), `shape-sums` (`balance`), `cubes-and-dice` (`solids`), `number-puzzles` (`sums`), `who-has-what` (`logic`), `figure-counting` (`dots`), `clocks`, `calendar` (`cycle`), `compare-groups`, `legs-and-ears` (`bars`), `dominoes` (`cards`). На основах E38 (`docs/plan/E38.md`): механики тапа R193 и формат 0.8, шкатулка приёмов и карточка взрослого, форма девяти уроков. Сначала `sim` на 0.8 (Д361); затем урок за уроком: бриф и макет по R193 (что брифу осталось — строка Д332), что виду не хватает — в `widgets`, `lessons/<topic>.yaml` в `modules`, проход на стенде. Ярус «hard problems» — эпик E50 `run/EPICS.md`. В прод — один раз, в конце яруса (T717): минорная версия `olympiad-tasks-1`. Решено автором 2026-12-13: ярус правил — после выпуска основ E38.

**Общее для задач:**
- задача через репозитории (R166): ветка `e49` в каждом репозитории, который задача трогает; клоны `.epics/e49/<repo>` по `xrepo up e49 <repos…>` (с начала — `spec`, `sim`, `widgets`, `modules`, `app`, `canvas`, `api`; `infra` — в T717); план и учёт эпика — в клоне `.epics/e49/spec`, `/workspaces/spec` на `e49` догоняет его `pull --ff-only` после каждого push;
- одна задача — один коммит в `e49` каждого репозитория, который она тронула, с `-s`; в `spec` учёт задачи — `[x]`, «Сделано», архив `docs/plan/E49.md` (первая сделанная задача заводит его по образцу `E38.md`) — в том же коммите; коммит путей задачи, без `add -A`, `stash`, `reset` и force push; push в `e49` сразу после коммита; pull request, выпуск и деплой — только T717;
- бриф урока — `draft/lesson-<topic>/README.md`, по образцу брифов E38 (`draft/lesson-balance/`, `draft/lesson-views/`, `draft/lesson-rules/`): каждый шаг — тапы R193 по частям и вариантам или перо на слове вопроса, вердикт программы на устройстве, — или его проверяет только ИИ (Д355); перо на панели — черновик; у каждого одиночного выбора один верный вариант; слова Пипа на каждую неверную отметку, подсказки; макет — `Main.dc.html` и доски состояний урока в той же папке, через `tools/mockup/`, на iPad и 390 × 844; конец урока — шкатулка и карточка взрослого, как у E38; что виду, формату, `canvas` или `app` не хватает — разделом «What this lesson needs that is not there yet»; задача брифа убирает свою тему из строки Д332;
- вид, у которого нет `kinds/<kind>/parts.ts` (`logic`, `dots`, `cycle`, `bars`), получает его в первой задаче урока на нём: гейт `modules` называет части вида только по нему;
- урок в `modules` — руками, по эталону уроков E38 (R185): сцены вида — векторы `widgets` один в один, Ключ одной сценой, где вид прячет части, что шаг называет; Развилка, Узнай, Шкатулка; Сам — четыре задачи темы на виде со слотом `choice` и свой класс; касание листа в Сам — перу (Д360); `technique`, `for_adult`; гейт `modules` по сборке клона `widgets` (`just release-files v0.0.0 …` в клоне `widgets`), `module-kit check`; урок проходится на стенде `xrepo serve --ai` до конца, на iPad и 390 × 844; автор проходит его сам, лучше с ребёнком;
- модуль пересобирается при остановленном стенде: открытый проход урока на старой сборке даёт «Нет связи» (CAUSE_PACKAGE_UNKNOWN);
- конец задачи с кодом — тесты, быстрые проверки (`xrepo test <repo> --epic e49`), `docs-check` (`docs-check-repo`), `/code-review high` по диффу, один раунд; полные наборы, браузеры и `mockup-compare` `app` — гейтом T717;
- интерфейс: каждая загрузка — скелетон; каждое нажатие, что ждёт сервер, — крышка сразу (R168); ничего не прыгает при изменении ширины;
- отчёт задачи кончается промптом следующей сессии: что прочитать, ветка и клоны, что сделано и что дальше.

| Status | ID | Task | Who | Plan | Depends on |
|---|---|---|---|---|---|
| [ ] | T690 | `sim`: формат 0.8, Д361 | Claude | да | — |
| [ ] | T691 | `spec`: бриф и макет урока `posts-and-gaps` | Claude, проверяю я | да | — |
| [ ] | T692 | `spec`: бриф и макет урока `ordering` | Claude, проверяю я | да | — |
| [ ] | T693 | `widgets` + `modules`: урок `posts-and-gaps` | я + Claude | да | T690, T691 |
| [ ] | T694 | `widgets` + `modules`: урок `ordering` | я + Claude | да | T692, T693 |
| [ ] | T695 | `spec`: бриф и макет урока `mirror-and-turn` | Claude, проверяю я | да | — |
| [ ] | T696 | `widgets` + `modules`: урок `mirror-and-turn` | я + Claude | да | T693, T695 |
| [ ] | T697 | `spec`: бриф и макет урока `shape-sums` | Claude, проверяю я | да | — |
| [ ] | T698 | `widgets` + `modules`: урок `shape-sums` | я + Claude | да | T693, T697 |
| [ ] | T699 | `spec`: бриф и макет урока `cubes-and-dice` | Claude, проверяю я | да | — |
| [ ] | T700 | `widgets` + `modules`: урок `cubes-and-dice` | я + Claude | да | T693, T699 |
| [ ] | T701 | `spec`: бриф и макет урока `number-puzzles` | Claude, проверяю я | да | — |
| [ ] | T702 | `widgets` + `modules`: урок `number-puzzles` | я + Claude | да | T693, T701 |
| [ ] | T703 | `spec`: бриф и макет урока `who-has-what` | Claude, проверяю я | да | — |
| [ ] | T704 | `widgets` + `modules`: урок `who-has-what` | я + Claude | да | T693, T703 |
| [ ] | T705 | `spec`: бриф и макет урока `figure-counting` | Claude, проверяю я | да | — |
| [ ] | T706 | `widgets` + `modules`: урок `figure-counting` | я + Claude | да | T693, T705 |
| [ ] | T707 | `spec`: бриф и макет урока `clocks` | Claude, проверяю я | да | — |
| [ ] | T708 | `spec`: бриф и макет урока `calendar` | Claude, проверяю я | да | — |
| [ ] | T709 | `widgets` + `modules`: урок `clocks` | я + Claude | да | T693, T707 |
| [ ] | T710 | `widgets` + `modules`: урок `calendar` | я + Claude | да | T708, T709 |
| [ ] | T711 | `spec`: бриф и макет урока `compare-groups` | Claude, проверяю я | да | — |
| [ ] | T712 | `spec`: бриф и макет урока `legs-and-ears` | Claude, проверяю я | да | — |
| [ ] | T713 | `widgets` + `modules`: урок `compare-groups` | я + Claude | да | T693, T711 |
| [ ] | T714 | `widgets` + `modules`: урок `legs-and-ears` | я + Claude | да | T712, T713 |
| [ ] | T715 | `spec`: бриф и макет урока `dominoes` | Claude, проверяю я | да | — |
| [ ] | T716 | `widgets` + `modules`: урок `dominoes` | я + Claude | да | T693, T715 |
| [ ] | T717 | Закрытие яруса правил: гейт, выпуск, деплой, строка E50 | я + Claude | — | T690–T716 |

#### T690. `sim`: формат 0.8, Д361

- **Цель:** `sim` читает модули формата 0.8, иначе гейт `sim` в CI `modules` откажет первому pull request `modules` после выпуска модулей на 0.8 (Д361).
- **Сделать:** в `sim` — чтение формата 0.8 (`internal/pack/read.go` и что за ним: шаги урока с тапами R193, если `sim` их читает), с тестами на пакете 0.8; 0.7 — как решит планирование (читать дальше или нет); в `modules` — ничего: `SIM_TAG` и `SIM_COMMIT` CI `modules` двигает пин в T717, после выпуска `sim`.
- **Решить при планировании:** что из формата 0.8 `sim` должен понимать, а что пропускать; держать ли 0.7.
- **Как проверить:** `xrepo test sim --epic e49` (`go test`); прогон `sim` по модулям клона `modules` (формат 0.8) — как гейт CI `modules` его запускает; `/code-review high`.
- **Разделы:** Д361; формат 0.8 — `format/README.md` о уроке и проверке `marks`; R193; CI `modules` — шаг гейта `sim`.

#### T691. `spec`: бриф и макет урока `posts-and-gaps`

- **Цель:** бриф `posts-and-gaps` ведёт ребёнка пером по частям `line` (Д332: одиночный выбор при тапе, черта в промежутке); урок по правилу уроков и его макет.
- **Сделать:** как T672 (E38), для `draft/lesson-posts-and-gaps/README.md` на `line` со столбиками; что `line` не хватает — разделом «What this lesson needs…».
- **Как проверить:** `just mockup-test`; `just docs-check`; автор — состояния в браузере.
- **Разделы:** бриф `posts-and-gaps`; R189, R193; Д332; T672 и T683 (E38) — образец; бриф и макет `patterns` — урок на `line`.

#### T692. `spec`: бриф и макет урока `ordering`

- **Цель:** бриф `ordering` ведёт ребёнка пером по частям `line` (Д332: одиночный выбор при тапе); урок по правилу уроков и его макет.
- **Сделать:** как T691, для `draft/lesson-ordering/README.md` на `line`; Развилка — два шага на двух сценах: развилка без цели и обводка с целью `order` и ключом `untold` (строка 3.16 COORDINATION.md, В31 `widgets`).
- **Как проверить:** как T691.
- **Разделы:** бриф `ordering`; R189, R193; Д332; строка 3.16 COORDINATION.md; T672 (E38).

#### T693. `widgets` + `modules`: урок `posts-and-gaps`

- **Цель:** первый урок яруса правил — `posts-and-gaps` — в `olympiad-tasks-1`.
- **Сделать:** в `widgets` — что T691 записал `line`, с векторами и тестами; `lessons/posts-and-gaps.yaml`, как T671 (E38); гейт; стенд. Модуль — на сборке клона `sim` из T690, если гейт `modules` его зовёт.
- **Как проверить:** `xrepo test widgets --epic e49`, `xrepo test modules --epic e49`; стенд — автор; `/code-review high`.
- **Разделы:** бриф и макет `posts-and-gaps`; T671, T684 (E38) — образец.

#### T694. `widgets` + `modules`: урок `ordering`

- **Цель:** урок `ordering` в `olympiad-tasks-1`.
- **Сделать:** в `widgets` — что T692 записал `line`; `lessons/ordering.yaml`, как T693, с Развилкой по строке 3.16 COORDINATION.md (строка закрывается); гейт; стенд.
- **Как проверить:** как T693.
- **Разделы:** бриф и макет `ordering`; строка 3.16 COORDINATION.md; T693.

#### T695. `spec`: бриф и макет урока `mirror-and-turn`

- **Цель:** бриф `mirror-and-turn` по R193 (Д332: одиночный выбор при тапе; один тап на шаг, второе действие — своим шагом); урок и его макет.
- **Сделать:** как T691, для `draft/lesson-mirror-and-turn/README.md` на плоской панели `cells` (как `positions`, `pieces`, `paths`, `cutting` E38); что `cells` не хватает — разделом «What this lesson needs…».
- **Как проверить:** как T691.
- **Разделы:** бриф `mirror-and-turn`; R189, R193; Д332; T674–T678 (E38) — уроки на `cells`.

#### T696. `widgets` + `modules`: урок `mirror-and-turn`

- **Цель:** урок `mirror-and-turn` в `olympiad-tasks-1`.
- **Сделать:** в `widgets` — что T695 записал `cells`; `lessons/mirror-and-turn.yaml`, как T693; гейт; стенд.
- **Как проверить:** как T693.
- **Разделы:** бриф и макет `mirror-and-turn`; T678–T682 (E38).

#### T697. `spec`: бриф и макет урока `shape-sums`

- **Цель:** бриф `shape-sums` по R193 (Д332: одиночный выбор при тапе; группа — часть вида; вложенные части, что шаг называет); урок и его макет.
- **Сделать:** как T691, для `draft/lesson-shape-sums/README.md` на `balance` в режиме рядов фигур; что `balance` не хватает (жест и ручки ходов, Д44 `widgets`, — если урок их просит) — разделом «What this lesson needs…».
- **Как проверить:** как T691.
- **Разделы:** бриф `shape-sums`; R189, R193; Д332; T683 (E38) — урок на `balance`.

#### T698. `widgets` + `modules`: урок `shape-sums`

- **Цель:** урок `shape-sums` в `olympiad-tasks-1`.
- **Сделать:** в `widgets` — что T697 записал `balance`; `lessons/shape-sums.yaml`, как T693; гейт; стенд.
- **Как проверить:** как T693.
- **Разделы:** бриф и макет `shape-sums`; Д44 `widgets`; T684 (E38).

#### T699. `spec`: бриф и макет урока `cubes-and-dice`

- **Цель:** бриф `cubes-and-dice` по R193 (Д332: одиночный выбор при тапе); второй урок на `solids` и его макет.
- **Сделать:** как T691, для `draft/lesson-cubes-and-dice/README.md` на `solids`; кубики брифа и макета сверены с настоящим кубиком (строка 3.15 COORDINATION.md); что `solids` не хватает — разделом «What this lesson needs…».
- **Как проверить:** как T691.
- **Разделы:** бриф `cubes-and-dice`; R189, R193; Д332; строка 3.15 COORDINATION.md; T685 (E38) — урок на `solids`.

#### T700. `widgets` + `modules`: урок `cubes-and-dice`

- **Цель:** урок `cubes-and-dice` в `olympiad-tasks-1` и верные кубики темы.
- **Сделать:** в `widgets` — что T699 записал `solids`; `lessons/cubes-and-dice.yaml`, как T693; пять кубиков темы, нарисованных зеркально к настоящему (`die-bottom`, `hidden-faces`, B в `jun-dice-on-mat`, `pedro-adds-hidden`, `walk-to-left-side`), перерисованы и сверены с их alt (строка 3.15 COORDINATION.md закрывается; В34 `widgets`); гейт; стенд.
- **Как проверить:** как T693.
- **Разделы:** бриф и макет `cubes-and-dice`; строка 3.15 COORDINATION.md; T686 (E38).

#### T701. `spec`: бриф и макет урока `number-puzzles`

- **Цель:** бриф `number-puzzles` по R193 (Д332: одиночный выбор при тапе; одно кольцо вокруг соседей; группа — часть вида); первый урок на `sums` и его макет.
- **Сделать:** как T691, для `draft/lesson-number-puzzles/README.md` на `sums`; что `sums` не хватает — разделом «What this lesson needs…».
- **Как проверить:** как T691.
- **Разделы:** бриф `number-puzzles`; R189, R193; Д332.

#### T702. `widgets` + `modules`: урок `number-puzzles`

- **Цель:** урок `number-puzzles` в `olympiad-tasks-1`.
- **Сделать:** в `widgets` — что T701 записал `sums`; `lessons/number-puzzles.yaml`, как T693; гейт; стенд.
- **Как проверить:** как T693.
- **Разделы:** бриф и макет `number-puzzles`; T693.

#### T703. `spec`: бриф и макет урока `who-has-what`

- **Цель:** бриф `who-has-what` по R193 (Д332: одиночный выбор при тапе; один тап на шаг, второе действие — своим шагом); первый урок на `logic` и его макет.
- **Сделать:** как T691, для `draft/lesson-who-has-what/README.md` на `logic`; бриф писался, когда `logic` не было, — сверить с видом, как он есть в `widgets`; что `logic` не хватает, и его части для гейта — разделом «What this lesson needs…».
- **Как проверить:** как T691.
- **Разделы:** бриф `who-has-what`; R189, R193; Д332; `kinds/logic/` `widgets`.

#### T704. `widgets` + `modules`: урок `who-has-what`

- **Цель:** урок `who-has-what` в `olympiad-tasks-1`.
- **Сделать:** в `widgets` — `kinds/logic/parts.ts` и что T703 записал `logic`, с векторами и тестами; `lessons/who-has-what.yaml`, как T693; гейт; стенд.
- **Как проверить:** как T693.
- **Разделы:** бриф и макет `who-has-what`; `kinds/*/parts.ts` `widgets` — образец; T693.

#### T705. `spec`: бриф и макет урока `figure-counting`

- **Цель:** бриф `figure-counting` по R193 (Д332: одиночный выбор при тапе; группа, что держит ход вида); первый урок на `dots` и его макет.
- **Сделать:** как T691, для `draft/lesson-figure-counting/README.md` на `dots`; что `dots` не хватает, и его части для гейта — разделом «What this lesson needs…»; `dots` нужен и `matchsticks` E50 — решения вида брифу записать так, чтобы E50 их взял.
- **Как проверить:** как T691.
- **Разделы:** бриф `figure-counting`; R189, R193; Д332; `kinds/dots/` `widgets`.

#### T706. `widgets` + `modules`: урок `figure-counting`

- **Цель:** урок `figure-counting` в `olympiad-tasks-1`.
- **Сделать:** в `widgets` — `kinds/dots/parts.ts` и что T705 записал `dots`, с векторами и тестами; `lessons/figure-counting.yaml`, как T693; гейт; стенд.
- **Как проверить:** как T693.
- **Разделы:** бриф и макет `figure-counting`; T704.

#### T707. `spec`: бриф и макет урока `clocks`

- **Цель:** бриф `clocks` по R193 (Д332: одиночный выбор при тапе; прыжок `hop` по циферблату); первый урок на `cycle` и его макет.
- **Сделать:** как T691, для `draft/lesson-clocks/README.md` на `cycle` в режиме циферблата; что `cycle` не хватает, и его части для гейта (общие с `calendar`, T708) — разделом «What this lesson needs…».
- **Как проверить:** как T691.
- **Разделы:** бриф `clocks`; R189, R193; Д332; `kinds/cycle/` `widgets`.

#### T708. `spec`: бриф и макет урока `calendar`

- **Цель:** бриф `calendar` по R193 (Д332: одиночный выбор при тапе; прыжок `hop` по колесу дней); урок на `cycle` и его макет.
- **Сделать:** как T707, для `draft/lesson-calendar/README.md` на `cycle` в его других режимах; части вида — те же, что записал T707, если он сделан раньше.
- **Как проверить:** как T691.
- **Разделы:** бриф `calendar`; T707.

#### T709. `widgets` + `modules`: урок `clocks`

- **Цель:** урок `clocks` в `olympiad-tasks-1`.
- **Сделать:** в `widgets` — `kinds/cycle/parts.ts` (для обоих уроков `cycle`) и что T707 записал `cycle`, с векторами и тестами; `lessons/clocks.yaml`, как T693; гейт; стенд.
- **Как проверить:** как T693.
- **Разделы:** бриф и макет `clocks`; бриф `calendar`; T704.

#### T710. `widgets` + `modules`: урок `calendar`

- **Цель:** урок `calendar` в `olympiad-tasks-1`.
- **Сделать:** в `widgets` — что T708 записал `cycle` сверх T709; `lessons/calendar.yaml`, как T693; гейт; стенд.
- **Как проверить:** как T693.
- **Разделы:** бриф и макет `calendar`; T709.

#### T711. `spec`: бриф и макет урока `compare-groups`

- **Цель:** бриф `compare-groups` по R193 (Д332: одиночный выбор при тапе; одно кольцо вокруг соседей; пары — ходом `pair` вида `bars`); урок и его макет.
- **Сделать:** как T691, для `draft/lesson-compare-groups/README.md` на `bars` в режиме рядов; что `bars` не хватает, и его части для гейта (общие с `legs-and-ears`, T712) — разделом «What this lesson needs…».
- **Как проверить:** как T691.
- **Разделы:** бриф `compare-groups`; R189, R193; Д332; `kinds/bars/` `widgets`.

#### T712. `spec`: бриф и макет урока `legs-and-ears`

- **Цель:** бриф `legs-and-ears` по R193 (Д332: одиночный выбор при тапе; черта в промежутке; одно кольцо вокруг соседей); урок на `bars` и его макет.
- **Сделать:** как T711, для `draft/lesson-legs-and-ears/README.md` на `bars` в режиме полосок; части вида — те же, что записал T711, если он сделан раньше.
- **Как проверить:** как T691.
- **Разделы:** бриф `legs-and-ears`; T711.

#### T713. `widgets` + `modules`: урок `compare-groups`

- **Цель:** урок `compare-groups` в `olympiad-tasks-1`.
- **Сделать:** в `widgets` — `kinds/bars/parts.ts` (для обоих уроков `bars`) и что T711 записал `bars`, с векторами и тестами; `lessons/compare-groups.yaml`, как T693; гейт; стенд.
- **Как проверить:** как T693.
- **Разделы:** бриф и макет `compare-groups`; бриф `legs-and-ears`; T704.

#### T714. `widgets` + `modules`: урок `legs-and-ears`

- **Цель:** урок `legs-and-ears` в `olympiad-tasks-1`.
- **Сделать:** в `widgets` — что T712 записал `bars` сверх T713; `lessons/legs-and-ears.yaml`, как T693; гейт; стенд.
- **Как проверить:** как T693.
- **Разделы:** бриф и макет `legs-and-ears`; T713.

#### T715. `spec`: бриф и макет урока `dominoes`

- **Цель:** бриф `dominoes` по R193 (Д332: одиночный выбор при тапе; один тап на шаг, второе действие — своим шагом; вложенные части, что шаг называет); урок на `cards` в режиме домино и его макет.
- **Сделать:** как T691, для `draft/lesson-dominoes/README.md` на `cards`; что `cards` не хватает — разделом «What this lesson needs…».
- **Как проверить:** как T691.
- **Разделы:** бриф `dominoes`; R189, R193; Д332; T672 (E38) — урок на `cards`.

#### T716. `widgets` + `modules`: урок `dominoes`

- **Цель:** урок `dominoes` в `olympiad-tasks-1`.
- **Сделать:** в `widgets` — что T715 записал `cards`; `lessons/dominoes.yaml`, как T693; гейт; стенд.
- **Как проверить:** как T693.
- **Разделы:** бриф и макет `dominoes`; T673 (E38).

#### T717. Закрытие яруса правил: гейт, выпуск, деплой, строка E50

- **Цель:** тринадцать уроков яруса правил у ребёнка в проде одной поставкой.
- **Сделать:** `xrepo gate` по всем тронутым репозиториям (полные наборы, браузеры, `mockup-compare` `app` целиком); брифы и макеты — к урокам, как они собраны, одним проходом; по «да» автора — `xrepo ship`: `spec` → `sim` → `widgets` → `modules` (минорная версия `olympiad-tasks-1`, линия выпусков `modules`; `SIM_TAG` и `SIM_COMMIT` CI `modules` — на выпуск `sim`, Д361 закрывается) → пин модулей в `api` → `app` и `canvas`, если тронуты; деплой `infra` — по слову автора; строка E50 `run/EPICS.md` — что дал ей ярус правил; архив эпика, замер `just tokens-report --since <первый день эпика> --row`, входящие (rule 13).
- **Как проверить:** зелёные проверки каждого pull request; на проде — урок `posts-and-gaps` открывается и проходится; `just docs-check`.
- **Разделы:** RUN.md, Epics; `tools/orchestrator/README.md` — `xrepo`; T689 (E38) — образец и его остановки; Д361.
