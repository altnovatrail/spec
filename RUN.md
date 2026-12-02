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

## Table 1. Current epic — E34

## E34. Cognitive map in `api`

**Результат** — цель для наставника и когнитивная карта в `api`, на ветке `e32`, без выпуска:
- цель в профиле: `SetGoal`, факт установки в журнале свидетельств, который каждый читатель журнала `api` пропускает, если не может прочесть; цель — во входе движка при выборе по всем модулям, `goal_item` — в выборе и в экспорте; `PreviewGoal`;
- карта: `skill_areas` в `GetSkillGraph`, `GetCognitiveMap`, `GetMapHistory` с кэшем истории, `GetIndicators` — по поясу устройства, который `api` нигде не пишет;
- экспорт версии 8 и пин `spec` v0.25.0;
- CI `engine` и `learner-model` судит по `sim` v0.1.44;
- `spec`: карточка `api`, privacy и DPIA — по тому, что вышло.

**Основа** — на 2026-12-02: R182; E32 и E33 ([docs/plan/E32.md](docs/plan/E32.md), [docs/plan/E33.md](docs/plan/E33.md)); контракт — `contracts/README.md`, подразделы «The goal for the tutor», «The history of the map», «The indicators», `cause.proto`, `account.proto` (`SetGoal`, `Profile.goal`), `learning.proto` (`PreviewGoal`, `ChooseNext`), `progress.proto`, `package.proto` (`skill_areas`); экспорт версии 8 — `export/README.md`, `types/exportv8`; карточка `api` в `docs/architecture.md`; мера 7 и профилирование в `docs/dpia.md` (версия 50); R34 `engine`, R49 и R50 `learner-model`. `api` стоит на выпусках `engine` v0.1.24 и `learner-model` v0.1.23 — в них уже есть всё, что нужно: вид `Evidence` 4, `GoalSet`, `ReplayBefore`, `GoalBefore`, `NoBound`, `Input.Goal`, `Module.Areas`, `Summary.AcrossChoices`, `PreviewGoal`; модули v0.2.23 — формат 0.6, у пакетов есть `skill_areas`. Задача через репозитории (R166): `api`, `spec`, в T491 `engine` и `learner-model`; клоны `.epics/e32/<repo>`, ветка `e32` — общая для всех эпиков карты, E32–E37: своего выпуска у эпика нет, всё выходит разом после E37.

**Решено автором (2026-12-02):**
- класс прошлых недель истории — текущий класс профиля: он задаёт только стартовую полосу модуля без свидетельств, и с ним нетронутый модуль одинаков во всех неделях;
- кэш истории — таблица в базе, как `skill_states`: удаляется с профилем каскадом, в экспорт не идёт; её ключи — концы недель последнего запроса, по ним видно смещение UTC устройства, и privacy и DPIA говорят это словами (T490);
- откат: `api` выходит одним выпуском, а процедура отката `infra` называет его нижней границей — образ ниже, откаченный поверх журнала с установкой цели, ломает прогресс; это — в строке E37;
- `SIM_TAG`/`SIM_COMMIT` в CI `engine` и `learner-model` поднимаются до `sim` v0.1.44 в E34, задачей T491.

**Решено при разбиении (автор может поправить):**
- `api` остаётся на выпусках `engine` v0.1.24 и `learner-model` v0.1.23, без `go.work`; клон библиотеки нужен, только если `api` нашёл в ней ошибку, — и тогда правка в ней своей задачей; `spec` — на выпуск v0.25.0, где контракт и `types/exportv8`;
- писатель установки цели (`SetGoal`, T484) приходит только после того, как каждый читатель журнала пропускает отвергнутое (T483);
- `AcrossChoices` `api` считает по своим записям выборов — без модуля и навыка, давшим урок или задачу, урок один раз — для выбора и для его повтора; цель повтора — `GoalBefore(log[:по последнюю запись выбора], NoBound)`;
- одна функция прогона недель служит истории, показателям и `window_start`;
- `api` нигде не пишет пояс: ни в запись, ни в журнал, ни в лог запроса.

**Общее для задач:**
- каждую выполняет исполнитель оркестратора в контейнере своего репозитория, в клоне `.epics/e32/<repo>` на ветке `e32`; подмодуль `spec` клона для проверки — на клон `spec` (`fetch` и `checkout --detach`), ссылка подмодуля не коммитится, кроме сдвига пина на тег в T482; перед правкой — CLAUDE.md репозитория и его `.claude/rules/`;
- исполнитель не коммитит и не ведёт учёт; [x], «Сделано», архив `docs/plan/E34.md` (первая сделанная задача заводит его по образцу `E33.md`), коммит путей задачи в её репозитории, коммит учёта в `spec` и push в `e32` — у сессии карты после «годится» автора;
- всё о данных учеников сначала сверяется с `docs/privacy.md`; документы `api` — `docs/architecture.md` и журнал решений — следуют задаче в той же задаче;
- что видно в работе `api`, сессия карты показывает автору на стенде `xrepo serve --ai`;
- конец задачи — тест, который без правки падает, проверки по правилам репозитория (у `api` — `ci-lint`, `ci-test`, `ci-vuln`, `ci-licenses`; покрытие изменённых строк не ниже 90%), `xrepo test <repo>`, `docs-check-repo`, `/code-review high` по диффу клона, один раунд.

| Status | ID | Task | Who | Plan | Depends on |
|---|---|---|---|---|---|
| [x] | T482 | `api`: пин `spec` v0.25.0 и экспорт версии 8 | Claude, проверяю я | — | — |
| [x] | T483 | `api`: журнал принимает установку цели, каждый читатель пропускает отвергнутое | Claude, проверяю я | — | T482 |
| [ ] | T484 | `api`: `Profile.goal` и `SetGoal` | Claude, проверяю я | — | T483 |
| [ ] | T485 | `api`: цель во выборе по всем модулям и `goal_item` | Claude, проверяю я | — | T484 |
| [ ] | T486 | `api`: `PreviewGoal` | Claude, проверяю я | — | T485 |
| [ ] | T487 | `api`: `skill_areas` в `GetSkillGraph`, `GetCognitiveMap` и пояс устройства | Claude, проверяю я | — | T483 |
| [ ] | T488 | `api`: `GetMapHistory` и кэш истории | Claude, проверяю я | — | T487 |
| [ ] | T489 | `api`: `GetIndicators` | Claude, проверяю я | — | T488 |
| [ ] | T490 | `spec`: карточка `api`, privacy и DPIA — по тому, что вышло | Claude | — | T486, T489 |
| [ ] | T491 | `engine`, `learner-model`: CI судит по `sim` v0.1.44 | Claude | — | — |
| [ ] | T492 | Закрытие E34 без выпуска: архив, замер, входящие, промпт E35 | я + Claude | — | T490, T491 |

#### T484. `api`: `Profile.goal` и `SetGoal`

- **Цель:** взрослый аккаунта ставит, меняет и снимает цель для наставника в любом профиле аккаунта; профиль хранит цель, журнал — каждый факт установки.
- **Сделать:**
  - миграция: цель профиля — до трёх пунктов по порядку, область или навык; удаляется с профилем;
  - `SetGoal` в `AccountService`, право `can_manage`: проверки контракта — только новых пунктов (область — из закрытого списка формата, навык — в графе текущей версии подключённого модуля, не на листе), причины `CAUSE_NO_PROFILE`, `CAUSE_NOT_FOUND`, `CAUSE_NO_CURRENT_VERSION`, `CAUSE_NO_CONSENT`, `CAUSE_AGE_NEEDED`; пустая цель снимает её; те же пункты в том же порядке ничего не пишут; иначе цель профиля и установка в журнал — в одной транзакции; ответ — профиль;
  - `Profile.goal` в `GetAccount`; цель — в экспорте профиля.
- **Как проверить:** тесты на каждую причину отказа, повтор по состоянию, снятие, перестановку и пункт, который стал упразднённым или отключённым; запись в журнале читается `GoalBefore`; проверки `api`; на стенде — `SetGoal` и `GetAccount` запросом.
- **Разделы:** R182; `contracts/README.md` — «The goal for the tutor»; `account.proto`; `docs/privacy.md` — цель.

#### T485. `api`: цель во выборе по всем модулям и `goal_item`

- **Цель:** выбор по всем модулям ведёт к цели двумя выдачами из трёх, называет пункт цели и хранит его с выбором.
- **Сделать:**
  - `ChooseNext` без модуля и навыка: движку `Input.Goal` из профиля, `Module.Areas` из `skill_areas` пакетов, `Summary.AcrossChoices` из записей выборов `api` — для открытого прогона урока тоже; выбору задач модуля и навыку карты — без цели;
  - `Choice.Item` → `goal_item` при `REASON_CODE_TO_GOAL`: миграция выбора, ответ `EngineChoice.goal_item`, экспорт `Choice.goal_item` и причины «к цели»; ученику, ребёнку тоже, из причин — только «к цели»;
  - повтор выбора — с целью его момента, `GoalBefore(log[:по последнюю запись выбора], NoBound)`, и его `AcrossChoices`.
- **Как проверить:** без цели выборы бит в бит прежние (существующие тесты выбора и повтора зелёные); с целью — две из трёх к цели, пункт верен, повтор даёт тот же выбор после смены цели; проверки `api`; на стенде — Next с целью.
- **Разделы:** R182 — цель в движке; R34 `engine`; `cause.proto`; `learning.proto` — `ChooseNext`.

#### T486. `api`: `PreviewGoal`

- **Цель:** «С чего начнёт наставник» — первые пять навыков к цели из профиля или к черновику листа цели, ничего не записав.
- **Сделать:** `PreviewGoal` в `LearningService`: действие — Next с `can_learn`, лист цели с `can_view`, `ACTION_UNSPECIFIED` — `invalid_argument`; черновик проверяется как пункты `SetGoal`; пул — по допуску категории, как его считает `GetSkillMap`, без маршрута к ИИ и квоты; `engine.PreviewGoal`, каждый `PreviewSkill` — навык, модуль и номер пункта; ни выбора, ни записи журнала, открытая попытка остаётся открытой.
- **Как проверить:** тесты прав, черновика, пустой цели, навыков без задач; до и после вызова журнал, выборы и попытки те же; проверки `api`; на стенде — запросом.
- **Разделы:** R182; `contracts/README.md` — `PreviewGoal`; `learning.proto`.

#### T487. `api`: `skill_areas` в `GetSkillGraph`, `GetCognitiveMap` и пояс устройства

- **Цель:** `api` отдаёт области навыков и карту по всем модулям профиля, режа дни по поясу запроса, которого нигде не пишет.
- **Сделать:**
  - `GetSkillGraph` — `skill_areas` пакета, на карте никогда не пусты: пока формат v0, `api` читает только текущую версию, а у неё области есть;
  - `GetCognitiveMap` в `ProgressService`, права `can_learn` или `can_view`: модули с текущей версией, не на листе, с дайджестом и `SkillState`; навыки с рубрикой и без оценки — без состояния; нет модулей — пустая карта; `window_start` — навыки, освоенные к началу окна показателей, нет его, пока профиль моложе окна;
  - пояс IANA: незнакомый или пустой — `invalid_argument`; данные зон в статичном бинарнике (`time/tzdata`, если образа мало); пояс не попадает ни в запись, ни в журнал, ни в лог запроса;
  - функция прогона недели — `ReplayBefore`, затем `Read` в тот момент с текущим классом профиля — для `window_start`, T488 и T489.
- **Как проверить:** тесты поясов (незнакомый, пустой, смена даты по поясу), прав, пустой карты; лог запроса без пояса; проверки `api`; на стенде — запросом.
- **Разделы:** R182; `contracts/README.md` — карта по всем модулям; `progress.proto`, `package.proto`.

#### T488. `api`: `GetMapHistory` и кэш истории

- **Цель:** двенадцать недель карты и пункты цели с их временем — прогоном модели по журналу, с кэшем в базе.
- **Сделать:**
  - недели с понедельника по воскресенье по поясу запроса, текущая — последней, как карта запроса (`NoBound`); прошлая — прогон до полуночи следующего понедельника и `Read` в тот момент с текущим классом; `wrong_key` и нечитаемые записи отброшены до вызова; `tasks_passed` — попытки до того момента на текущем пуле; модули, порядок и дайджесты — как у карты; ни одной недели раньше недели создания профиля;
  - `goal_items` — `GoalBefore(log, NoBound)` с `set_at`;
  - кэш: таблица под меткой (версия `learner-model`, текущие версии модулей, последняя запись журнала, концы недель запроса); пересобирается из журнала на новом свидетельстве и на новой текущей версии модуля, каждая неделя заново, никогда не досворачивается от хранимой; удаляется с профилем каскадом, в экспорт не идёт.
- **Как проверить:** текущая неделя совпадает с картой; запись в полночь понедельника — в следующей неделе; новая текущая версия меняет прошлые недели; кэш пересобирается и удаляется с профилем; замер прогона на большом синтетическом журнале — в отчёте; проверки `api`.
- **Разделы:** R182 — история; `contracts/README.md` — «The history of the map»; R50 `learner-model`; `docs/privacy.md` — история.

#### T489. `api`: `GetIndicators`

- **Цель:** пять показателей портрета за 28 дней, их изменение и недели — считаются при чтении, ничего нового не хранится.
- **Сделать:** `GetIndicators` по контракту — `window_days`, `current`, `previous`, `weeks`, `longest_due_practiced_at`; освоенные и к повторению — из прогона недель; с первой попытки и с подсказкой не пересекаются; дни и минуты — от начала попытки до последнего действия, не больше 30 минут, вниз до целых минут; исключения контракта — рубрика, попытка без неверного ответа, взрослый режим, «unchecked», демонстрации урока, задачи с бумаги, модули листа.
- **Как проверить:** тест на каждое исключение и на границы окна по поясу; профиль моложе окна — без `previous`; проверки `api`; на стенде — запросом.
- **Разделы:** R182 — показатели; `contracts/README.md` — «The indicators»; `progress.proto`.

#### T490. `spec`: карточка `api`, privacy и DPIA — по тому, что вышло

- **Цель:** документы `spec` говорят то, что сделал `api`, а строки E35–E37 знают, что им оставлено.
- **Сделать:**
  - карточка `api` в `docs/architecture.md`: решённое о карте уходит из «что решить», текст ужат в бюджет раздела;
  - `docs/privacy.md` и `docs/dpia.md` (версия 51): кэш истории — таблица в базе, ключи — концы недель последнего запроса, по которым видно смещение UTC устройства; класс прошлых недель — текущий;
  - контракт и R182 — только если `api` нашёл в них неточность, без поломки контракта; R182 у предела бюджета записи;
  - строки E35–E37 `run/EPICS.md` — что оставил E34.
- **Как проверить:** `just docs-check`.
- **Разделы:** R182; `docs/architecture.md` — `api`; `docs/privacy.md`; `docs/dpia.md`.

#### T491. `engine`, `learner-model`: CI судит по `sim` v0.1.44

- **Цель:** гейт CI обеих библиотек идёт на `sim` с популяциями цели.
- **Сделать:** `SIM_TAG` и `SIM_COMMIT` в CI `engine` и `learner-model` — `sim` v0.1.44 и коммит его тега; то, что эти значения называет в документах репозиториев.
- **Как проверить:** `just gate` каждого репозитория в его контейнере, на клоне; `docs-check-repo`.
- **Разделы:** `docs/plan/E33.md` — T478; CI `engine` и `learner-model`.

#### T492. Закрытие E34 без выпуска: архив, замер, входящие, промпт E35

- **Цель:** E34 в архиве, E35 готов к разбиению.
- **Сделать:**
  - описание и таблица — в `docs/plan/E34.md`, таблица 1 называет E34 последним сделанным;
  - замер `just tokens-report --since 2026-12-02T16:20 --project=-workspaces-spec --row` — строка measurements 1.9;
  - `just inbox` — по каждой строке вопрос автору;
  - промпт сессии E35 — с разделом о ветке многих эпиков и одной доставке в конце.
- **Как проверить:** `just docs-check`.

## E39. Olympiad grade 1: new topics — a session beside E34

**Результат** — `novatrail/olympiad-tasks-1` 3.1.0 на ветке `e32`, без своего выпуска: 30 тем вместо 21, в первом ярусе 10 вместо 5; новые основания стоят в предпосылках шести тем второго яруса и одной третьего, так что первый ярус длиннее и разнообразнее, а дальше ведут те же темы. Выходит с общей поставкой после E37.

**Почему** — с сыном автора задачи первого яруса кажутся однотипными: пока пять оснований не освоены, ученику достаются только они, а девять тем второго яруса из одиннадцати висят на `count-objects`.

**Исследование (2026-12-02)** — типы задач олимпиад 1 класса, которых в модуле нет, по работам, прочитанным целиком:
- СМАРТИК, «Кенгуру» для 1 класса, 2021, 2024–2026 — <https://mathkang.ru/rar>;
- Kangaroo Pre-Ecolier 1–2 классов: 2023 (<https://ikmc.kangaroo.org.pk/uploads/ikmc/documents/8-PreEcolier_compressed.pdf>), Эстония 2022 и 2024 на русском, Австрия «Felix» 2019, Норвегия 2026, Math Kangaroo USA 2021–2026;
- Bebras UK 2014, группа Kits (6–8 лет); сборники Узоровой и Нефёдовой (1–4) и «Систематики».

Чаще всего повторяются: найди по описанию, лишний, единственный; слева, справа, выше, ниже, место в ряду; вид сверху, обратная сторона, тень; наложение (в модуле уже есть, в `mirror-and-turn`); действие по правилу и смена состояний (главное у Bebras); разрезание и клетки; кто что по подсказкам; лапы, уши, колёса; шифры; условия по строкам и столбцам. Редко или выше 1 класса: правда и ложь, переливания, возраст и родство, чётность, развёртки куба — не берём. Почти для каждого типа у `picture-kit` есть вид с решателем — `features`, `views`, `machine`, `states`, `cut`, `shade`, `codes`, `puzzlegrid`, — но со сценами старших классов.

**Решено автором (2026-12-02):** пять новых оснований, две темы второго яруса и две третьего, новые основания — в предпосылках существующих тем, как в таблице ниже; всё — в ветку `e32` эпиков карты по договорённости с её сессией, выпуск — с общей поставкой после E37.

| Тема | Название | Ярус | Предпосылки | Виды картинок |
|---|---|---|---|---|
| `attributes` | Find it by its signs | 1 | — | `features`, `groups`, `choices` |
| `positions` | Left, right, above, below | 1 | — | `line`, `grid` |
| `views` | Seen from above, from behind | 1 | — | `views`, `cubes`, `choices` |
| `rules` | Follow the rule | 1 | — | `machine`, `states`, `commands` |
| `cutting` | Cut into parts | 1 | — | `cut`, `shade`, `grid` |
| `who-has-what` | Who has what | 2 | `attributes`, `positions` | `puzzlegrid`, `line`, `features` |
| `legs-and-ears` | Legs, ears and wheels | 2 | `count-objects` | `groups` |
| `ciphers` | Secret codes | 3 | `shape-sums` | `codes`, `shapes` |
| `rows-and-columns` | Rows and columns | 3 | `positions`, `number-puzzles` | `puzzlegrid`, `grid` |

Новые предпосылки существующих тем, ярус не меняется: `ordering` ← `positions`; `compare-groups` ← `attributes`; `mirror-and-turn` и `cubes-and-dice` ← `views`; `figure-counting` ← `cutting`; `number-puzzles` ← `rules`; `alternation` ← `rules`. Добавить навык и предпосылку — минорная версия модуля; начатый учеником навык остаётся открытым по R183, закрытый ждёт новые основания; `engine`, `api` и `learner-model` не меняются.

**Общее для задач:**
- задача через репозитории (R166): `modules`, `picture-kit`, `spec`; клоны `.epics/e32/<repo>`, ветка `e32`, общая с E34–E37 — своего выпуска у эпика нет; клоны `modules` и `picture-kit` заводит `xrepo up e32 modules picture-kit` — до того проверить, не переписывает ли он клоны `api`, `engine` и `learner-model`, и если да — окно у сессии E34;
- `spec` — только в своём клоне `.epics/e32/spec-e39` на `e32`: рабочее дерево `.epics/e32/spec` — сессии E34, его не трогать; `git fetch`, `pull --rebase`, push в `e32`; номера R, Д, В, О-, Т- — только после сообщения сессии E34;
- тема — по правилам `sources/olympiad-tasks-1/module.md`, `rules.md` и `../olympiad-tasks/course.md` в `modules`: чтение 1 класса, числа до 20, пять вариантов с ловушкой, доля картинок модуля не ниже 85 %; примеры и задачи — свои, не копии олимпиад, гейт G11;
- коммит `-s` путей задачи и push `e32` — после «годится» автора; учёт — `[x]`, «Сделано», архив `docs/plan/E39.md` (первая сделанная задача заводит его по образцу `E34.md`).

| Status | ID | Task | Who | Plan | Depends on |
|---|---|---|---|---|---|
| [ ] | T493 | `modules`, `spec`: идеи девяти тем и граф навыков | Claude, проверяю я | да | — |
| [ ] | T494 | `picture-kit`: сцены и вопросы решателей для 1 класса | Claude | — | T493 |
| [ ] | T495 | `modules`: эталонные задачи девяти тем | Claude, проверяю я | — | T494 |
| [ ] | T496 | `modules`: пулы пяти новых оснований | Claude, проверяю я | — | T495 |
| [ ] | T497 | `modules`: пулы тем второго и третьего ярусов | Claude, проверяю я | — | T495 |
| [ ] | T498 | `modules`: сборка 3.1.0, гейт `sim` и стенд | Claude, проверяю я | — | T496, T497 |
| [ ] | T499 | Закрытие E39 без выпуска: архив, замер, поставка после E37 | я + Claude | — | T498 |

#### T493. `modules`, `spec`: идеи девяти тем и граф навыков

- **Цель:** у каждой из девяти новых тем есть идея, у графа — новые навыки и предпосылки; ясно, чего не хватает `picture-kit`.
- **Сделать:**
  - `sources/olympiad-tasks-1/topics/<тема>.md` для девяти тем — заголовок и все разделы по `module.md`, пять своих примеров;
  - предпосылки в заголовках семи тем и в `modules/olympiad-tasks-1/skill-graph.yaml`; ярусы в `module.md`;
  - ловушки и способы: `mistakes.md` и `traps.yaml`, `ways.md` и `techniques.yaml`; `gates.json` — слова тем;
  - по каждой теме — какие сцены 1 класса и вопросы решателей нужны от `picture-kit` (например, у `grid` — «слева от», «в строке»): список — тело T494;
  - `spec`: R181 — «about 20 tasks in each of 21 topics» без числа тем; строка E38 в `run/EPICS.md` — уроки всех тем, не 21.
- **Решить при планировании:** вопросы и `read_off` каждой темы; какие типы из исследования уходят в какую тему; не пересекается ли `cutting` с `pieces`, а `views` — с `mirror-and-turn`.
- **Как проверить:** `just tasks-sources`, заголовки проходят `tools/tasks/gates/idea.ts`; автор читает идеи; `just docs-check` в клоне `spec`.
- **Разделы:** R181, R183; `sources/olympiad-tasks-1/module.md` в `modules`.

#### T494. `picture-kit`: сцены и вопросы решателей для 1 класса

- **Цель:** каждый вид, который берут новые темы, рисует и доказывает задачи 1 класса.
- **Сделать:** по списку T493 — сцены `examples/grades/<вид>.json` уровня 1 и `examples/skills.json` (не меньше четырёх сцен на навык), недостающие вопросы решателей в `src/solve/`, тесты; новый вид — только если без него нельзя, и тогда сначала вопрос автору.
- **Как проверить:** `just ci-lint`, `just ci-test`; `modules` видит клон через проводку `xrepo`.
- **Разделы:** `docs/kinds.md` и `docs/architecture.md` в `picture-kit`.

#### T495. `modules`: эталонные задачи девяти тем

- **Цель:** автор видит стиль каждой новой темы до пулов.
- **Сделать:** три–пять эталонных задач на тему, `topics/<тема>.reference.json`; гейты G1–G16, включая ИИ-гейты G10 и G11; страница review.
- **Как проверить:** `just tasks gates --topic <тема>`; автор читает на странице review, вердикт — в `review/<тема>.json`.
- **Стоимость:** агенты — подписка; реальные вызовы модели — нет.
- **Разделы:** `module.md` — «How many tasks», «The author's verdict».

#### T496. `modules`: пулы пяти новых оснований

- **Цель:** около 20 задач в каждой новой теме первого яруса, все трудности от 1 до 5.
- **Сделать:** `topics/<тема>.tasks.json` для `attributes`, `positions`, `views`, `rules`, `cutting`; гейты; тема с отказами больше трети — сначала правка идеи.
- **Как проверить:** `just tasks gates`; автор на странице review — общий «годятся» записывается как G14 «good».
- **Разделы:** `module.md`.

#### T497. `modules`: пулы тем второго и третьего ярусов

- **Цель:** около 20 задач в `who-has-what`, `legs-and-ears`, `ciphers`, `rows-and-columns`.
- **Сделать:** как T496.
- **Как проверить:** как T496.
- **Разделы:** `module.md`.

#### T498. `modules`: сборка 3.1.0, гейт `sim` и стенд

- **Цель:** модуль с новыми темами собран, проходит проверки и виден на карте навыков.
- **Сделать:** `just tasks build olympiad-tasks-1` — версия 3.1.0; доля картинок модуля; `just modules-check` (разница минорная, ничего не удалено), `just tasks-sources`, гейт `sim` на новом графе (клон `sim` — только чтение); стенд `xrepo serve --ai` из `e32`.
- **Как проверить:** проверки выше зелёные; на стенде `http://127.0.0.1:5173` — в первом ярусе десять тем, связи новых оснований видны, задача каждой новой темы открывается с картинкой; снимки — Playwright из контейнера `app`.
- **Разделы:** R181, R183; `format/README.md` — версии модуля.

#### T499. Закрытие E39 без выпуска: архив, замер, поставка после E37

- **Цель:** E39 в архиве, его изменения — в списке общей поставки после E37.
- **Сделать:** описание и таблица — в `docs/plan/E39.md`; замер `just tokens-report --since 2026-12-02 --row` — строка measurements 1.9; сессии E34–E37 — что `modules` и `picture-kit` выходят в общей поставке, `modules` до пина в `api`; урокам E38 — новые темы.
- **Как проверить:** `just docs-check`.
