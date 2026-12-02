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

## Table 1. Current epic — E33

The last done epic is E32, [docs/plan/E32.md](docs/plan/E32.md).

### E33. Cognitive map: the goal in the engine, the history in the model

**Результат** — код цели для наставника и истории карты в библиотеках, на ветке `e32`, без выпуска:
- `learner-model`: факт установки цели — свой вид `Evidence`, который модель не читает; прогон модели до момента и пункты цели с их временем — для недельной истории и `goal_items`;
- `engine`: цель во выборе по всем модулям — списки пунктов, их очередь, две выдачи из трёх, причина «к цели» с пунктом; превью — первые пять навыков, без записи;
- `sim`: популяция с целью, мера «время до освоения цели», записанная до первого прогона, суждение и гейт;
- `spec`: R182, карточки, DPIA и строка E34 — по тому, что вышло.

**Основа** — на 2026-12-02: R182; E32 ([docs/plan/E32.md](docs/plan/E32.md), T466–T471); контракт — `contracts/README.md`, подразделы «The goal for the tutor», «The history of the map», «The indicators», `Goal`, `GoalItem`, `EngineChoice.goal_item` в `cause.proto`, `PreviewGoal` в `learning.proto`, `ProgressService` в `progress.proto`; экспорт версии 8 — запись установки цели `goal_set_id`; карточки `engine`, `learner-model` и `sim` в `docs/architecture.md`; мера 7 в `docs/dpia.md`. Задача через репозитории (R166): `learner-model`, `engine`, `sim` и `spec`, клоны `just xrepo up e32 engine learner-model sim`, ветка `e32` от `main` — общая для всех эпиков карты, E32–E37: своего выпуска нет, всё выходит разом после E37 и локальной проверки. Ждёт E32.

**Решено автором (2026-12-02):**
- цель берёт две выдачи по всем модулям из трёх, третья — обычный круг модулей, как без цели, с его повторениями, пробами и новым: ни один модуль не теряет повторений и проб, как обещает мера 7 DPIA; фразу R182 «когда списки цели кончились, идут остальные» переписывает T479;
- порог гейта `sim`: с целью время до освоения цели короче, чем у тех же учеников с пустой целью, — верхняя граница 95% интервала отношения меньше 1; ни одна ячейка `fair` не хуже; ученики без цели выбираются бит в бит как прежде; мера забывания модулей вне цели — в полосах гейта; критерий записан до первого прогона движка с целью;
- факт установки цели — свой вид `Evidence` без задачи и модуля: версии до него запись отвергают, а `api` складывает журнал шагами `Append` и отвергнутое пропускает, так что для старого `api` это ничего, никогда не попытка; правило `learner-model` «ранние версии читают поздние виды» получает это исключение словами, текст `spec` — так же (T479).

**Решено при разбиении (автор может поправить):**
- глубина навыка — его уровень, `skill_tiers`; внутри уровня — по модулю, затем по ID навыка;
- «в процессе» — у навыка есть свидетельства, и он не освоен, как на карте;
- пункт-область даёт навыки области во всех подключённых модулях — сначала «в процессе», затем по глубине; пункт-навык — свои неосвоенные предпосылки по глубине, внутри модуля и с якорями как сейчас, затем сам навык; упразднённый навык ведёт к заменам по `retired_skills`; в списке только навыки в досягаемости, как их видит выбор, — открытые и с задачей в коридоре;
- в ходе цели открытый прогон урока и закрепление идут первыми, как сейчас; в модуле, который выбрала цель, его пробы и повторения в свой ход идут со своими кодами; иначе — навык цели: урок на новом навыке, как сейчас, или задача по коридору, код `REASON_CODE_TO_GOAL` с пунктом; пустой пункт пропускается, когда пусты все — круг модулей;
- области — вход движка, поле модуля из `skill_areas` пакета; `Graph` `learner-model` не меняется — у модели нет предмета;
- положение в очереди пунктов и счёт «две из трёх» — входы движка из записей выборов `api`; их тип выбирает T475 по наименьшему, что `api` может дать, E34 их даёт;
- превью — та же функция движка; навыки без задач выпадают, потому что `api` даёт превью пул по допуску категории, как его считает `GetSkillMap`, а не по маршруту запроса — нового поля нет; это идёт в строку E34;
- прогон до момента — свёртка записей журнала со временем меньше момента, в порядке журнала, отвергнутое пропускается, как в свёртке `api`, так что последняя неделя совпадает с картой; у каждого пункта цели — момент, с которого он стоит без перерыва, перестановка его сохраняет;
- база гейта `sim` сдвигается с `engine` v0.1.6 на движок клона `e32` в T478: полосы записываются заново, пока суждение отложено; `go.mod` `sim` переходит на выпуск движка при общем выпуске после E37.

**Общее для задач:**
- каждую выполняет исполнитель оркестратора в контейнере своего репозитория, в клоне `.epics/e32/<repo>` на ветке `e32`; подмодуль `spec` клона — на клон `spec` (`fetch` и `checkout --detach`), ссылка подмодуля не коммитится; перед правкой — CLAUDE.md репозитория и его `.claude/rules/`;
- исполнитель не коммитит и не ведёт учёт; [x], «Сделано», архив `docs/plan/E33.md` (первая сделанная задача заводит его по образцу `E32.md`), коммит путей задачи в её репозитории, коммит учёта в `spec` и push в `e32` — у сессии карты;
- всё о данных учеников сначала сверяется с `docs/privacy.md`;
- конец задачи — тест, который без правки падает, проверки по правилам репозитория, `xrepo test <repo>`, `docs-check-repo`, `/code-review high` по диффу клона, один раунд.

| Status | ID | Task | Who | Plan | Depends on |
|---|---|---|---|---|---|
| [ ] | T473 | `learner-model`: факт установки цели — свой вид `Evidence` | Claude | — | — |
| [ ] | T474 | `learner-model`: прогон модели до момента и пункты цели с их временем | Claude | — | T473 |
| [ ] | T475 | `engine`: входы цели, списки пунктов, их очередь и превью | Claude, проверяю я | — | — |
| [ ] | T476 | `engine`: цель во выборе по всем модулям — две выдачи из трёх, «к цели», `goal_item` | Claude, проверяю я | — | T475 |
| [ ] | T477 | `sim`: критерий цели до первого прогона — популяция с целью и мера «время до освоения цели» | Claude, проверяю я | — | T476 |
| [ ] | T478 | `sim`: прогон цели, суждение и гейт на движке `e32` | Claude | — | T477 |
| [ ] | T479 | `spec`: R182, карточки, DPIA и строка E34 — по тому, что вышло | Claude | — | T474, T478 |
| [ ] | T480 | Закрытие E33 без выпуска: архив, замер, входящие, промпт E34 | я + Claude | — | T479 |

#### T473. `learner-model`: факт установки цели — свой вид `Evidence`

- **Цель:** `api` может дописать в журнал свидетельств установку цели: модель её не читает, а версии до этого вида её отвергают, никогда не принимая за попытку.
- **Сделать:**
  - запись цели в `evidence.proto`: пункты по порядку, каждый — oneof область или полный ID навыка; пустой список — цель снята; время в целых секундах UTC; ни задачи, ни модуля;
  - вид после 3, конструктор по образцу `LevelCorrection`, кодек и проверка формы;
  - `Append` и `Recompute` принимают запись и не двигают состояние;
  - golden-байты и JSON (`justfile`, пары `ci-proto`); свёртка с целью в середине журнала — те же биты, что без неё;
  - один раз руками: v0.1.22 отвергает эти байты, а не читает как попытку; проверка названа в «Сделано»;
  - `docs/architecture.md` и журнал решений репозитория: исключение из правила «ранние версии читают поздние виды», словами, и почему его держит свёртка `api`.
- **Как проверить:** `just ci-test`, `ci-lint`, `ci-proto` (`buf breaking` зелёный), `docs-check-repo`; `xrepo test learner-model`.
- **Разделы:** R182; `export/README.md` — цель для наставника; `docs/architecture.md` — learner-model и engine; `.claude/rules/proto.md` `learner-model`.

#### T474. `learner-model`: прогон модели до момента и пункты цели с их временем

- **Цель:** у `api` есть функции для недельной истории карты и для `goal_items`.
- **Сделать:**
  - прогон журнала до момента — по «Решено при разбиении»: через текущие графы с `retired_skills`, отвергнутое пропускается, как в свёртке `api`;
  - чтение фактов цели: цель в силе на момент и у каждого пункта время, с которого он стоит без перерыва; перестановка пунктов его сохраняет;
  - тесты: неделя посередине журнала, упразднённый навык, перестановка, снятие и возврат пункта, журнал без цели;
  - документы репозитория.
- **Как проверить:** `just ci-test`, `ci-lint`, `docs-check-repo`; `xrepo test learner-model`.
- **Разделы:** `contracts/README.md` — «The history of the map»; `GoalItemSince` в `progress.proto`; R182.

#### T475. `engine`: входы цели, списки пунктов, их очередь и превью

- **Цель:** у движка есть правило цели — какие навыки и в каком порядке даёт каждый пункт, — и превью: первые пять навыков, без записи.
- **Сделать:**
  - свои типы входа: цель — пункты области или навыка; области навыков модуля из `skill_areas`; положение в очереди пунктов и счёт «две из трёх» — тип по наименьшему, что `api` даёт из записей выборов;
  - список пункта по «Решено при разбиении»;
  - очередь пунктов `[1]`, `[1, 2]`, `[1, 2, 1, 3]` с пропуском пустых;
  - экспортируемая функция превью: пять разных навыков с модулем и номером пункта, ничего не пишет; навыки без задач выпадают по пулу, который дал `api`;
  - unit-тесты и golden-набор превью на пакетах `testdata/modules`;
  - `docs/architecture.md` и журнал решений `engine`: правило цели; фразы «нет дневной цели» сверить.
- **Как проверить:** `just ci-test`, `ci-lint`, `same-bits`, `docs-check-repo`; без цели прежние векторы бит в бит; `xrepo test engine`.
- **Разделы:** R182; `contracts/README.md` — «The goal for the tutor», `PreviewGoal`; `docs/architecture.md` — learner-model и engine.

#### T476. `engine`: цель во выборе по всем модулям — две выдачи из трёх, «к цели», `goal_item`

- **Цель:** выбор по всем модулям ведёт к цели двумя выдачами из трёх; коридор, закрепление, повторения и пробы остаются.
- **Сделать:**
  - место хода цели среди ветвей — по «Решено автором» и «Решено при разбиении», урок на новом навыке цели;
  - `REASON_CODE_TO_GOAL` (11) и номер пункта в `Choice`; выбор задач модуля и выбор названного навыка цель не читают;
  - `ci-contracts` против `cause.proto` клона `spec`;
  - golden-сценарии цели: область, навык с предпосылками, упразднённый навык, пустой пункт, третья выдача — круг, проба и повторение в модуле цели; тест свойств;
  - документы `engine`.
- **Как проверить:** `just ci-test`, `ci-lint`, `ci-contracts`, `same-bits`, `docs-check-repo`; без цели прежние векторы и `just gate bands` бит в бит; `xrepo test engine`.
- **Разделы:** R182; `contracts/README.md` — `REASON_CODE_TO_GOAL`, `EngineChoice`; мера 7 `docs/dpia.md`.

#### T477. `sim`: критерий цели до первого прогона — популяция с целью и мера «время до освоения цели»

- **Цель:** критерий цели записан до первого прогона движка с целью.
- **Сделать:**
  - популяции с целью — область модуля и далёкий навык, на модулях популяций `A-`;
  - мера — число ответов от установки цели до того, как модель признала освоенным каждый навык пункта;
  - критерий по «Решено автором»: отношение с целью к тому же движку с пустой целью, 95% интервал; `fair`; бит в бит без цели; забывание модулей вне цели в полосах;
  - запись в журнале решений `sim` и в `docs/architecture.md`; код меры и популяции с тестами;
  - снять столкновение слова «goal» с целью кандидата модели;
  - прогона движка с целью нет.
- **Как проверить:** `just ci-test`, `ci-lint`, `docs-check-repo`; тесты меры на синтетике; `xrepo test sim`.
- **Разделы:** R182; мера 7 `docs/dpia.md`; `docs/architecture.md` — sim.

#### T478. `sim`: прогон цели, суждение и гейт на движке `e32`

- **Цель:** движок с целью оценён по критерию T477, гейт держит цель.
- **Сделать:**
  - прогон и суждение по критерию, итог — в журнале решений `sim` и `docs/measurements.md`;
  - база гейта — на движок и `learner-model` клонов `e32`: `just gate record` с причиной, популяция цели в гейте;
  - числа для меры 7 DPIA — в отчёте;
  - критерий не держится — статус `waiting` с числами, движок не правится.
- **Как проверить:** `just gate bands` и `exact` зелёные на клонах `e32`; `ci-test`, `docs-check-repo`.
- **Разделы:** `.claude/rules/gate.md` `sim`; критерий T477.

#### T479. `spec`: R182, карточки, DPIA и строка E34 — по тому, что вышло

- **Цель:** документы `spec` говорят то, что сделали T473–T478, и E34 знает, что ему оставлено.
- **Сделать:**
  - R182 на месте: две выдачи из трёх к цели, глубина, «в процессе», урок, запись цели в старых версиях;
  - карточки `learner-model`, `engine` и `sim` — решённое уходит из «To decide»;
  - пересмотр DPIA: мера 7 с числами T478;
  - `contracts/README.md` и `export/README.md` сверить;
  - строка E34 в `run/EPICS.md`: входы очереди пунктов и «две из трёх», `skill_areas` движку, пул превью по `GetSkillMap`, функции истории и `goal_items`, версия `learner-model` с видом цели как условие `SetGoal`, откат образа `api` на строку журнала без модуля, номер пункта → `GoalItem`.
- **Как проверить:** `just docs-check`; правила частей, которые правятся.
- **Разделы:** R182; `docs/architecture.md`; `docs/dpia.md`; `run/EPICS.md` — E34.

#### T480. Закрытие E33 без выпуска: архив, замер, входящие, промпт E34

- **Цель:** E33 в архиве, E34 готов к разбиению.
- **Сделать:**
  - описание и таблица — в `docs/plan/E33.md`, таблица 1 называет E33 последним сделанным;
  - замер `just tokens-report --since <время разбиения> --project=-workspaces-spec --row` — строка measurements 1.9;
  - `just inbox` — по каждой строке вопрос автору;
  - промпт сессии E34.
- **Как проверить:** `just docs-check`.
