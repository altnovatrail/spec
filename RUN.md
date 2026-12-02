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

## Table 1. Current epic — E32

The last done epic is E31, [docs/plan/E31.md](docs/plan/E31.md).

### E32. Cognitive map: contracts and data

**Результат** — контракты и данные когнитивной карты в `spec`:
- цель для наставника в профиле и её RPC, запись цели в журнале свидетельств;
- причина «к цели» и превью цели только на чтение;
- RPC карты по всем модулям по областям, её недельной истории и показателей портрета — с тем, чего не отдаёт каждый;
- `docs/privacy.md` и пересмотр DPIA;
- новая версия формата экспорта с целью;
- юридические тексты, сверенные с этим;
- карточки компонентов и строки E33–E35 — с тем, что E32 им оставляет.

**Основа** — на 2026-12-02: R182; П-38; бриф [draft/cognitive-map/](draft/cognitive-map/README.md); макет карты — `draft/mockup/CognitiveMap.dc.html` (E30). Только `spec`, клон `.epics/e32/spec`, ветка `e32` от `main` — общая для всех эпиков карты.

**Решено автором (2026-12-02):**
- история «Прогресса» — 12 последних недель, текущая — последняя;
- конец недели и «дни занятий» — по IANA-поясу устройства, который `app` шлёт в запросе; на сервере пояс не хранится; неделя начинается с понедельника;
- превью «С чего начнёт наставник» (лист цели и «Дальше») — новый метод только на чтение. Он отдаёт первые пять навыков с модулем и пунктом цели, к которым ведёт цель — сохранённая или черновик листа, по функции движка. Он ничего не записывает и не закрывает открытую попытку; «Начать» — обычный `ChooseNext`. Задачи метод не даёт: их выбор зависит от исходов попыток;
- причину «к цели» видит и ребёнок — цель он и так видит; остальные коды причин по-прежнему видит только взрослый;
- выпуска в конце E32 нет: в ветке `e32` идут все эпики когнитивной карты до конца, E32–E37, — клоны других репозиториев по `just xrepo up e32 <repo>`; после проверки всего локально выпускаем всё сразу, в самом конце.

**Решено при разбиении (автор может поправить):**
- `SetGoal` — действие взрослого с правом `can_manage` в любом профиле аккаунта, как `SetModuleLevel`: каждая установка уходит в журнал свидетельств, повтор того же состояния ничего не добавляет; у взрослого ученика цель — его собственная;
- время занятий — от начала попытки до её последнего действия, одна попытка — не дольше 30 минут: так отсекаются паузы;
- окно показателей — 28 дней, изменение — к 28 дням до них, спарклайн — по неделям истории; задачи с рубрикой не входят в «с первой попытки» и «нужна подсказка»;
- кэш истории — только у `api`: удаляется с профилем, не экспортируется, пересобирается по журналу;
- `draft/mockup` в E32 не трогаем: «Дальше» и превью показывают навыки, а не задачи, — это состояние правит E35 до кода `app` (R148).

**Общее для задач:**
- каждую выполняет исполнитель оркестратора в контейнере документов `spec`, в клоне `.epics/e32/spec` на ветке `e32`; перед правкой части — её правило `.claude/rules/`;
- исполнитель не коммитит и не ведёт учёт; [x], «Сделано», архив `docs/plan/E32.md` (первая сделанная задача заводит его по образцу `E31.md`), коммит и push в `e32` — у сессии карты;
- всё о данных учеников сначала сверяется с `docs/privacy.md`;
- конец задачи — проверки её частей, `just docs-check`, `/code-review high` один раунд.

| Status | ID | Task | Who | Plan | Depends on |
|---|---|---|---|---|---|
| [ ] | T466 | Контракты: цель для наставника, причина «к цели», превью цели | Claude, проверяю я | да | — |
| [ ] | T467 | Контракты: карта по областям, недельная история, показатели портрета | Claude, проверяю я | да | T466 |
| [ ] | T468 | `docs/privacy.md` и пересмотр DPIA: цель, кэш истории, показатели | Claude | — | T466, T467 |
| [ ] | T469 | Экспорт: новая версия формата с целью | Claude | — | T466, T468 |
| [ ] | T470 | Юридические тексты: черновик политики конфиденциальности и уведомления — цель и карта | Claude, проверяю я | — | T468, T469 |
| [ ] | T471 | Карточки компонентов и передача E33, E34, E35 | Claude | — | T466, T467, T468, T469, T470 |
| [ ] | T472 | Закрытие E32 без выпуска: архив, замер, входящие, промпт E33 | я + Claude | — | T471 |

#### T466. Контракты: цель для наставника, причина «к цели», превью цели

- **Цель:** в контракте между `app` и `api` есть цель для наставника: её поле в профиле, метод, который её задаёт, причина «к цели» и превью цели только на чтение. Словарь и R182 говорят то же.
- **Сделать:**
  - `Profile.goal` — до трёх пунктов по порядку важности, каждый — код области закрытого списка формата или полный ID навыка;
  - метод установки цели (где ему место — `AccountService` или `ModuleService` — по правилам контракта). Он делает следующее:
    - действие взрослого с `can_manage` в любом профиле аккаунта;
    - отказы `CAUSE_NO_CONSENT` и `CAUSE_AGE_NEEDED`, как у учебного запроса;
    - проверка пунктов: без повторов; область — из списка; навык — из графа текущей версии подключённого модуля;
    - запись в журнал свидетельств и повтор по состоянию без ключа идемпотентности, как у `SetModuleLevel`;
  - что с пунктом, когда модуль отключён или навык ушёл из текущей версии;
  - `REASON_CODE_TO_GOAL`;
  - `ChooseNext` без модуля читает цель. Ответ выбора несёт номер пункта цели, который видит и ребёнок; правило «код причины — только взрослому» получает это исключение;
  - метод превью — первые пять навыков с модулем и пунктом цели для сохранённой цели или черновика. Он ничего не записывает и не закрывает попытку;
  - подраздел «The goal for the tutor» в `contracts/README.md`, правила кодов причин и выбора через модули;
  - `docs/concepts.md`: цель, список кодов причин, устаревшая строка «дневной цели нет», режим через модули снова в ходу;
  - R182 переписывается на месте: превью навыками и причина «к цели» ребёнку; `just contracts`.
- **Решить при планировании:** где запись цели в журнале:
  - (а) факт `novatrail.learnermodel.v1` — его добавит `learner-model` в E33; модель его не читает, а повтор выбора движка по журналу знает цель на тот момент;
  - (б) запись `api` рядом с журналом.

  Рекомендация — (а). Нужен ли отдельный метод чтения цели или хватает `Profile`.
- **Как проверить:** `just contracts`, `contracts-check` (с `buf breaking`), `go-check`, `docs-check`; сгенерированный код совпадает.
- **Разделы:** R182; П-38; бриф — «Цель для наставника», вопросы 2–4; `contracts/README.md` — версии, контракт `app` и `api`: PIN, модули, выбор движка, код причины, поправка уровня; `docs/concepts.md` — движок, словарь; `docs/privacy.md` — виды данных; макет — состояния `cog-goal*`, `cog-next`, `later-cog*`.

#### T467. Контракты: карта по областям, недельная история, показатели портрета

- **Цель:** в контракте есть то, что читают вкладки «Навыки», «Прогресс» и «Портрет»: карта по всем подключённым модулям, её 12 недель и пять показателей — и каждый метод говорит, чего не отдаёт.
- **Сделать:**
  - метод карты по всем подключённым модулям: у каждого — дайджест пакета текущей версии и `SkillState` навыков; графы, ярусы и `skill_areas` `app` берёт по дайджесту, как у карты навыков;
  - метод истории — 12 недель по поясу из запроса, с понедельника. Он отдаёт:
    - состояние каждого навыка на конец каждой недели (или недели смены состояния);
    - недели, когда задан каждый пункт цели;
    - что значит «через текущие версии модулей»;
  - метод показателей. Окно — 28 дней, изменение — к 28 дням до них, недельные ряды — для спарклайнов. Показатели:
    - освоено;
    - с первой попытки;
    - нужна подсказка;
    - дни и минуты занятий: попытка — от начала до последнего действия, не дольше 30 минут;
    - пора повторить — с самым долгим;
  - что выпадает из каждого показателя: рубрика, задачи с бумаги, модули на листе, демо уроков;
  - права и `Action`: ученик на своём экране и взрослый за PIN; ребёнок видит показатели;
  - подраздел README; словарь — история карты, показатель, время занятий.
- **Решить при планировании:** форма истории — снимок на каждую неделю или точки смены; один сервис `ProgressService` или новый; поле «+N за месяц» — в ответе или считает `app`.
- **Как проверить:** `just contracts`, `contracts-check`, `go-check`, `docs-check`.
- **Разделы:** R182; бриф — «Прогресс», «Портрет», вопросы 5, 6; `contracts/README.md` — карта навыков, прогресс; `docs/privacy.md` — виды данных; макет — `cog`, `cog-progress*`, `cog-portrait*`, `cog-fresh`, `cog-empty`.

#### T468. `docs/privacy.md` и пересмотр DPIA: цель, кэш истории, показатели

- **Цель:** `docs/privacy.md` и DPIA говорят о цели, кэше истории и показателях так, как их задали T466 и T467.
- **Сделать:**
  - `docs/privacy.md`, виды данных и сроки:
    - цель — в профиле и в журнале, кто задаёт, что уходит на устройство и что видит ребёнок, причина «к цели» ребёнку;
    - кэш истории — где лежит, когда удаляется, почему не экспортируется;
    - показатели — ничего нового не хранится, но названы времена попыток и ступени подсказок, по которым они считаются;
  - что ребёнку говорят о профилировании (AADC); П-38 остаётся открытым; новый пробел — следующий свободный номер П-;
  - DPIA — версия 49, в журнале:
    - входы модели и движка (цель);
    - риск и мера о модели и движке;
    - оценка профилирования для Колорадо: входы, прозрачность, наблюдение; элемент о состоянии модели и выборе;
  - без вопросов автору о подписях и бумагах.
- **Как проверить:** `just docs-check`.
- **Разделы:** R182; П-38; `docs/privacy.md` — принципы, виды данных, сроки, обещания; `docs/dpia.md` — журнал, риски и меры, профилирование.

#### T469. Экспорт: новая версия формата с целью

- **Цель:** формат экспорта новой версии несёт цель профиля и записи её установки.
- **Сделать:**
  - `export/VERSION` 8 и `types/exportv8`;
  - цель в файле профиля; записи цели — по решению T466: если это факт `novatrail.learnermodel.v1`, текст говорит, с какой версии схемы `learner-model` он приходит;
  - текст говорит, что кэш истории и показатели не экспортируются, и почему;
  - пункт версии 8 и устаревшие упоминания версии 6 в README;
  - примеры, векторы, `just types`.
- **Как проверить:** `just export-check`, `types`, `types-check`, `docs-check`; `release-version` принимает новую версию в новой линии.
- **Разделы:** R182; `export/README.md` — версии, файлы, правила; `docs/privacy.md` — виды данных.

#### T470. Юридические тексты: черновик политики конфиденциальности и уведомления — цель и карта

- **Цель:** тексты для людей говорят о цели, истории карты и показателях не меньше, чем `docs/privacy.md`. Тексты в силе не меняются.
- **Сделать:**
  - черновик `legal/texts/privacy-policy/6.md` и `6.ru.md` (он ещё не в силе), три строки:
    - профиля — цель;
    - учёбы — история карты и показатели из того, что уже собирается;
    - что говорят ребёнку;
  - `child-notice` и `teen-notice` версии 1 в силе. Если им надо назвать цель или карту — новые черновые версии;
  - `legal.yaml` — сути `en`/`ru`; строки `docs/privacy.md` о том, на чём стоят тексты;
  - по-русски — по `tools/translation/README.md`.
- **Как проверить:** `just legal-check`, `translation-check`, `docs-check`.
- **Разделы:** `legal/README.md`; `docs/privacy.md` — обещания простыми словами, на чём стоят тексты.

#### T471. Карточки компонентов и передача E33, E34, E35

- **Цель:** карточки компонентов и строки следующих эпиков говорят, что каждому оставил E32, — ничего не оставлено молча.
- **Сделать:**
  - `docs/architecture.md` — карточки `api`, `engine`, `learner-model`, `sim`, `skill-map`, `app`: что каждый делает для карты и что ему решить;
  - `run/EPICS.md`:
    - E33 — вход цели, очерёдность пунктов, функция превью, причина, факт цели в журнале, модель на момент;
    - E34 — хранение цели и её метод, карта, история с кэшем, показатели, экспорт версии 8;
    - E35 — «Дальше» и превью навыками, правка состояния макета до `app`;
    - E33–E37 — ветка `e32` и общий выпуск в самом конце, после E37;
  - пробелы — в реестры О-, П-, Т-.
- **Как проверить:** `just docs-check`.
- **Разделы:** R182; `docs/architecture.md` — компоненты; `run/EPICS.md`.

#### T472. Закрытие E32 без выпуска: архив, замер, входящие, промпт E33

- **Цель:** E32 закрыт и в архиве на ветке `e32`, без выпуска; следующая сессия знает, что делать.
- **Сделать:**
  - описание и таблица эпика — в `docs/plan/E32.md`, таблица 1 называет E32 последним сделанным; коммит и push в `e32`;
  - строка measurements 1.9: `just tokens-report --since 2026-12-02 --project=-workspaces-spec --row`;
  - `just inbox`, по каждой строке — вопрос автору; кому разбирать В1–В9 `widgets` — решает автор;
  - промпт сессии E33 — задача через репозитории `engine`, `learner-model`, `sim` на той же ветке `e32` (`just xrepo up e32 engine learner-model sim`).
- **Не делать:** `xrepo ship` и мерж в `main` — выпуск всех эпиков карты сразу, после E37 и проверки всего локально.
- **Как проверить:** `just docs-check` зелёный, `e32` запушена.
- **Разделы:** RUN.md — эпики.
