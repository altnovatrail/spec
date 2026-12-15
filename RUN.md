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

## Table 1. Current epic — E51. A faster, steadier ship

The last done epic is E50, [docs/plan/E50.md](docs/plan/E50.md).

**Эпик E51, отгрузка быстрее и ровнее.** `xrepo ship` доводит эпик от `spec` до прода без остановок, которые человек чинит руками там, где починка известна, и быстрее: сбои инфраструктуры перезапускает сам; пины, что выпуск требует от следующего репозитория, поднимает сам — каждый репозиторий говорит в своём файле, что поднять на чей выпуск; независимые узлы идут рядом; `spec` первым — только при смене формата или протокола виджета; бинарники macOS arm64 `module-kit` не держат слияние; тест по всем векторам вида получает свой предел времени до гейта. Основа — отгрузка E50 (T740, «Сделано (отгрузка)», `docs/plan/E50.md`): шесть ожиданий раннера macOS arm64 у `module-kit`, зависший статус `Go / toolchain` у `sim`, таймауты тестов `dots` у `widgets` под нагрузкой хоста и шесть окон пинов руками (W0–W5), как в E38 и E49; устройство `ship` — `tools/orchestrator/README.md`, раздел о `xrepo`, и R166.

**Общее для задач:**
- задача через репозитории (R166): ветка `e51` в каждом репозитории, который задача трогает; клоны `.epics/e51/<repo>` — `xrepo up e51 spec` в T741, каждая следующая задача добавляет свои (`xrepo up e51 <repo>…`); план и учёт эпика — в клоне `.epics/e51/spec`, не в `/workspaces/spec`;
- код `tools/orchestrator/` эпика живёт в клоне `spec`, и `just xrepo` эпика, когда задаче он нужен, — из этого клона; собственный клон оркестратора и `/workspaces/spec` остаются на прежнем `ship` до T749;
- одна задача — один коммит с `-s` в `e51` каждого репозитория, который она тронула; в `spec` учёт задачи — `[x]`, «Сделано», архив `docs/plan/E51.md` (первая сделанная задача заводит его по образцу `E50.md`) — в том же коммите; коммит путей задачи, без `add -A`, `stash`, `reset` и force push; push в `e51` сразу после коммита; pull request, выпуск и деплой — только T749;
- до T749 ни одна задача не трогает настоящий GitHub сверх push в `e51`: поведение `ship` проверяется на выдуманном мире `tools/orchestrator/test/world.mjs` и выдуманном GitHub `test/github.mjs`;
- задача, что меняет поведение `ship` или `pin`, переписывает на месте раздел о `xrepo` README оркестратора и R166; долг, что она закрыла, удаляет из `run/DEBT.md` и называет в «Сделано»;
- конец задачи — тесты, `just orchestrator-test` при правке `tools/orchestrator/`, `xrepo test <repo> --epic e51` в других репозиториях, `just docs-check` (`docs-check-repo`), `/code-review high` по диффу задачи, один раунд; полные наборы — гейтом T749;
- отчёт задачи кончается промптом следующей сессии: что прочитать, ветка и клоны, что сделано и что дальше.

| Status | ID | Task | Who | Plan | Depends on |
|---|---|---|---|---|---|
| [ ] | T741 | `spec`: `ship` сам перезапускает сбои инфраструктуры | Claude | да | — |
| [ ] | T742 | `spec` + `widgets` + `modules`: файл пинов репозитория и его исполнение в `ship` | Claude | да | — |
| [ ] | T743 | `canvas` + `app` + `infra`: пины выпуска `spec` и деплоя — по файлу | Claude | да | T742 |
| [ ] | T744 | `modules` + `api`: пины цепочки `module-kit` → `modules` → `api` — по файлу | Claude | да | T742 |
| [ ] | T745 | `spec`: `ship` ведёт независимые узлы рядом | Claude | да | T741, T742 |
| [ ] | T746 | `spec`: `spec` в отгрузке первым — только при смене формата или протокола | Claude | да | T745 |
| [ ] | T747 | `module-kit`: бинарники macOS arm64 — вне проверок, которых ждёт слияние | я + Claude | да | — |
| [ ] | T748 | `widgets`: свой предел времени у теста по всем векторам вида — проверкой до гейта | Claude | — | — |
| [ ] | T749 | Закрытие эпика: гейт, отгрузка новым `ship`, замер | я + Claude | — | T741–T748 |

#### T741. `spec`: `ship` сам перезапускает сбои инфраструктуры

- **Цель:** сбой, который не про код, не останавливает отгрузку: `ship` перезапускает его сам, несколько раз, и останавливается только на падении, которое повторяется.
- **Сделать:** в `tools/orchestrator/ship.mjs` — в ожидании проверок pull request (`awaitChecks`) и прогонов `main` на коммите слияния (`awaitMain`):
  - задание, которому не досталось раннера (GitHub: «The job was not acquired by Runner…», отменено без единого шага), — `gh run rerun <run> --failed`, до предела попыток, с паузой;
  - проверка `in_progress` или `queued`, когда её прогон уже закончился (`DCO / sign-off` spec #229, `Go / toolchain` `sim` в E50), — перезапуск этого задания, `gh run rerun <run> --job <id>`;
  - любое другое падение — один перезапуск упавших заданий; упало снова — стоп, как сейчас, со ссылкой и концом лога в `.stand/ship-<repo>-<n>-failed.json`;
  - каждый перезапуск — в узле `.stand/ship.json` (`reruns`: проверка, причина, попытка, итог); итог `ship` называет флейки — что прошло на повторе, — и отчёт сессии заводит им долг в их репозитории;
  - тесты в `test/ship.test.mjs` на `test/github.mjs`: каждый вид сбоя, предел попыток и стоп за ним, возобновление после стопа.
- **Решить при планировании:**
  - предел и пауза для задания без раннера — рекомендую 3 попытки через 5 минут: нехватка раннеров у GitHub длится от минут до часов, и дальше ждать лучше по вопросу автору; отказ — без предела: `ship` висит часами без знака;
  - как отличить «без раннера» от отмены человеком — по аннотации проверки (`check-runs/<id>/annotations`) или по пустым `steps` задания; что надёжнее на выдуманном GitHub и на настоящем, решает планирование по документации REST API GitHub (ссылка на версию);
  - перезапускать ли любое другое падение — рекомендую: да, один раз (повтор стоит один прогон CI, а флейк будит сессию); отказ — перезапуск только по списку известных флейков: список стареет и сам требует правки руками.
- **Не делать:** порядок и параллельность узлов — T745, T746; гейт `gate.mjs` — без изменений.
- **Как проверить:** `just orchestrator-test`; `just docs-check`; `/code-review high`.
- **Разделы:** `tools/orchestrator/README.md` — раздел о `xrepo`, шаги проверок и слияния `ship`, и шаг 4 слияния в разделе «Сделай эпик E…» (то же правило для оркестратора); R166; Д257; «Сделано (отгрузка)» T740 (`docs/plan/E50.md`).

#### T742. `spec` + `widgets` + `modules`: файл пинов репозитория и его исполнение в `ship`

- **Цель:** что поднять на выпуск другого репозитория, говорит сам зависимый репозиторий, в своём файле; `ship` исполняет это по `SHA256SUMS` выпуска, принятому `release-verify`, и сам больше не знает частностей репозиториев.
- **Сделать:**
  - `spec`: контракт файла пинов — на каждый репозиторий-источник: какие файлы его выпуска нужны (имена в его `SHA256SUMS`), рецепт `just` зависимого, что их кладёт и пишет пины, и пути, которые рецепт пишет; схема файла в `tools/orchestrator/` и проверка его при `ship`;
  - `ship.mjs`: после выпуска источника — `SHA256SUMS` и подпись в `.stand/release-<dependent>-<repo>/`, `release-verify` в контейнере зависимого, названные файлы скачаны и сверены с суммами (как `keptOf` сейчас), рецепт в контейнере зависимого с тегом и папкой, пути — в коммит `Pin <repo> <tag>`; рецепт упал или файл не в суммах — стоп до записи;
  - `dependsOn` и `orderOf` читают и файл пинов: зависимость по пину считается, как по `go.mod`, `package.json` и подмодулю (`api` → `modules`, `modules` → `module-kit`, `canvas`, `sim`, `infra` → `api`, `app`);
  - `KEPT` и `AFTER_PIN` уходят из `ship.mjs` в файлы пинов `modules` (копия `SHA256SUMS` `widgets` и его бандлы) и `widgets` (рецепты `widget-protocol`, `random-vectors`, `protocol-types` на выпуск `spec`) — поведение то же;
  - тесты на выдуманном мире: рецепт пишет пины, файл не в суммах — стоп, рецепт упал — стоп, порядок по файлу; README оркестратора и R166.
- **Решить при планировании:**
  - где файл — рекомендую `.github/pins.json`, рядом с `.github/codecov.yml`, который гейт уже читает; отказ — только рецепты `justfile`: `ship` не узнает зависимость, не запустив `just`;
  - рецепт зависимого или декларативная замена «файл, шаблон, значение» — рекомендую рецепт: зависимый знает свои файлы (`scripts/legal.ts`, `Dockerfile`, `modules.json`), их проверяют его тесты, и только рецепт умеет положить файлы в контейнер (T744); отказ — шаблоны: хрупки к форматированию и не умеют шагов;
  - нужен ли файл в `repo-template/` — рекомендую нет: файл необязателен, репозиторий без пинов его не держит.
- **Не делать:** пины `canvas`, `app`, `infra`, `modules`, `api` сверх того, что делали `KEPT` и `AFTER_PIN`, — T743, T744.
- **Как проверить:** `just orchestrator-test`; `xrepo test widgets --epic e51`, `xrepo test modules --epic e51`; `just docs-check`, `docs-check-repo` в `widgets` и `modules`; `/code-review high`.
- **Разделы:** `tools/orchestrator/README.md` — раздел о `xrepo`, `pin` и `ship`; `pinOne`, `keptOf`, `KEPT`, `AFTER_PIN`, `dependsOn`, `orderOf` в `tools/orchestrator/ship.mjs`; R166.

#### T743. `canvas` + `app` + `infra`: пины выпуска `spec` и деплоя — по файлу

- **Цель:** выпуск `spec` и выпуски `api` и `app` больше не останавливают `ship` ради правки руками: `LEGAL_FILE` `canvas`, строки `NOTICE` `app`, `deploy/production.json` `infra`.
- **Сделать:**
  - `canvas`: на выпуск `spec` — `LEGAL_FILE` в `scripts/legal.ts` (тег и sha256) и `tasks/spec-<tag>/legal-3.tar.gz` с подписью, старая папка убрана; рецепт и запись в файле пинов T742; тест (Д294);
  - `app`: на любой пин пакета `@altnovatrail` — все его строки `NOTICE` заново по lock-файлу, вложенные версии тоже (Д295); `renotice` уходит из `ship.mjs`, если решено рецептом;
  - `infra`: на выпуск `api` и `app` — `deploy/production.json` (`release`, `archive.name`, `archive.sha256`; `deployment` не трогается) по файлам выпуска, затем `deploy-check` (Д282); `ship` больше не останавливается перед `infra` ради правки — `undeployed` уходит, остаётся проверка, что файл называет каждый выпуск;
  - README оркестратора и R166 — без «the session raises it».
- **Решить при планировании:**
  - у выпуска `app` нет `SHA256SUMS` — только архив и его `.sigstore.json`: (a) выпуск `app` публикует подписанный `SHA256SUMS`, как остальные, — рекомендую: механизм T742 один для всех; (b) `ship` берёт digest ассета GitHub и проверяет подпись архива `release-verify` — исключение в механизме;
  - где бежит рецепт `infra`, у которого контейнер не поднят: в контейнере `spec`, как `deploy-check` в E43, или контейнер `infra`;
  - `NOTICE` — рецепт `app` (`scripts/notice.ts`, что сейчас только проверяет, пишет) или правка `renotice` в `ship.mjs` — рекомендую рецепт `app`: правило `NOTICE` — его, и его тест его держит.
- **Как проверить:** `xrepo test canvas --epic e51`, `xrepo test app --epic e51`; `just deploy-check` клона `infra`; `just orchestrator-test`; `/code-review high`.
- **Разделы:** Д282, Д294, Д295; `undeployed` и `renotice` в `tools/orchestrator/ship.mjs`; README оркестратора, раздел о `xrepo`, `pin` и `ship`.

#### T744. `modules` + `api`: пины цепочки `module-kit` → `modules` → `api` — по файлу

- **Цель:** выпуски `module-kit`, `canvas`, `sim` и `modules` поднимают пины следующих в `ship` сами — окна W1–W4 отгрузки E50.
- **Сделать:**
  - `modules`: на выпуск `module-kit` — его версия и суммы архивов по архитектурам в `.devcontainer/Dockerfile`; на выпуск `canvas` — версия и сумма генератора `canvas`; на оба — их проверенные файлы в контейнере `modules`, чтобы повторный гейт `ship` шёл на них (Д349); на выпуск `sim` — `SIM_TAG` и `SIM_COMMIT` CI `modules`;
  - `api`: на выпуск `modules` — `modules.json` (`release` и sha256 `module-index.json`), затем `just ci-modules`; решение `api`, что называет выпуск модулей (R92 `api`), переписать так, чтобы оно называло файл, а не значение, — тогда пин его не трогает;
  - записи в файлах пинов T742; тесты рецептов в репозиториях; README оркестратора и R166.
- **Решить при планировании:**
  - файлы в контейнере `modules`: (a) рецепт кладёт проверенные файлы выпуска на место тех, что поставил `Dockerfile`, — рекомендую: секунды, без сокета; (b) пересборка контейнера `orchestrator rebuild modules` внутри `ship` — минуты и сокет Docker; (c) гейт `modules` на сборках клонов (`PATH`, `CANVAS_LIB`) — только до выпуска, после него `ship` гейтит без проводки;
  - другие зависимые `module-kit` с версией в файлах (`tutor`: золотой `internal/report/testdata/reading-stub.jsonl`) — запись в их файле пинов в этой задаче или долг их репозитория; рекомендую долг: `tutor` не в эпике.
- **Как проверить:** `xrepo test modules --epic e51`, `xrepo test api --epic e51`; `just orchestrator-test`; `docs-check-repo` в `modules` и `api`; `/code-review high`.
- **Разделы:** Д349; «Сделано (отгрузка)» T740 — остановки `modules` и `api`; R92 `api`.

#### T745. `spec`: `ship` ведёт независимые узлы рядом

- **Цель:** репозитории, зависящие только от `spec` (`sim`, `canvas`, `widgets`, `module-kit`), отгружаются одновременно; цепочки `module-kit` → `modules` → `api` и `canvas` → `app` — по порядку; `infra` — последним.
- **Сделать:** в `ship.mjs` — граф по `dependsOn` с файлами пинов T742: узел начинает, когда каждый его источник `done`; ожидание проверок, слияния и выпуска — параллельно; повторный гейт без проводки — по одному, очередью: гейты рядом валят браузерные тесты под нагрузкой хоста; `.stand/ship.json` держит несколько узлов в работе, возобновление — с места каждого; итог — все стопы сразу; тесты на выдуманном мире и времени: два независимых узла идут рядом, зависимый ждёт, стоп одного, возобновление; README оркестратора и R166 («one at a time» — по графу).
- **Решить при планировании:**
  - стоп одного узла: давать ли независимым дойти до выпуска — рекомендую да: их выпуск нужен всё равно, а каждый стоп будит сессию; отказ — стоп всего;
  - предел одновременных узлов — рекомендую без предела: в отгрузке E50 рядом шли бы четыре.
- **Как проверить:** `just orchestrator-test`; `just docs-check`; `/code-review high`.
- **Разделы:** `orderOf`, `shipOne`, `ship` в `tools/orchestrator/ship.mjs`; README оркестратора, раздел о `xrepo`, `gate` и `ship`; R166.

#### T746. `spec`: `spec` в отгрузке первым — только при смене формата или протокола

- **Цель:** эпик, который не меняет того, что зависимые читают из выпуска `spec`, отгружает `spec` последним, и никто не пинит его новый тег (E49 сделал так руками); иначе — первым, как сейчас.
- **Сделать:** `orderOf` — `spec` первым, если дифф клона `spec` от `origin/main` трогает пути, что читают зависимые (решить ниже); иначе последним; явный ключ сессии, что меняет выбор; повторный гейт без проводки у зависимого, что всё же требует нового `spec`, — стоп с этой причиной; тесты; README оркестратора и R166 («spec first»).
- **Решить при планировании:**
  - какие пути — пункт эпика называет формат и протокол виджета, но зависимые читают из выпуска и `contracts/`, `types/` (пакеты npm, модули Go) и части `parts/`: рекомендую — первым, если дифф трогает вход любого упаковщика выпуска `spec` (npm, Go, `parts/`), иначе последним; отказ — только `format/` и `widget-protocol/`: смена контракта уйдёт к `api` без выпуска и встанет на его повторном гейте;
  - последним — после `infra`: тогда учёт после деплоя (`[x]`, архив, входящие) идёт в тот же pull request `spec`, без второго; рекомендую да, ценой повторного гейта `spec` (только `docs-check`) после учёта.
- **Как проверить:** `just orchestrator-test`; `just docs-check`; `/code-review high`.
- **Разделы:** `orderOf` в `tools/orchestrator/ship.mjs`; R166; «Риски» T740 (`docs/plan/E50.md`) — почему E49 отгрузил `spec` последним.

#### T747. `module-kit`: бинарники macOS arm64 — вне проверок, которых ждёт слияние

- **Цель:** нехватка у GitHub раннеров macOS arm64 не держит слияние `module-kit` (E50: шесть ожиданий на pull request и одно на `main`).
- **Сделать:** `.github/workflows/ci.yml` `module-kit`: в матрице `binaries-run` на pull request — без `darwin_arm64`; сводная проверка `Binaries` остаётся с тем же именем, и набор правил ветки не меняется; запуск `darwin_arm64` — по варианту автора; при надобности `release.yml`; документы `module-kit`, что говорят о запуске каждого бинарника до слияния, и его решение об этом — переписать.
- **Мой шаг:** выбрать вариант:
  - (a) на push в `main`, до выпуска: выпуск ждёт `darwin_arm64`; непроверенный бинарник не выходит, но нехватка держит выпуск, а с ним `modules` и `api` в `ship`;
  - (b) ночью, по расписанию, на `main` и последнем выпуске: выпуск не ждёт; падение — issue и долг; бинарник для macOS arm64 может до ночи выйти без запуска на своей системе. Рекомендую (b): `darwin_amd64` бежит на каждом pull request и покрывает код macOS, бинарник Go собран без cgo, а (a) оставляет ожидание в цепочке `ship`.
- **Как проверить:** `xrepo test module-kit --epic e51`; `actionlint`, если он есть в контейнере; `docs-check-repo`; `/code-review high`; прогон CI — в T749.
- **Разделы:** `.github/workflows/ci.yml` и `release.yml` `module-kit`; «Сделано (отгрузка)» T740.

#### T748. `widgets`: свой предел времени у теста по всем векторам вида — проверкой до гейта

- **Цель:** тест, что проходит все векторы вида, не падает по пределу Vitest по умолчанию, 5 секунд, под нагрузкой хоста, а такой тест без своего предела ловит проверка `widgets` у `xrepo test`, не гейт и не CI (E50: два теста `dots`, `widgets` 98b9d95).
- **Сделать:** проверка в `widgets` — каждый `test` и `it`, что читает все векторы вида (`vectorsWithStart`, `sampleOfEngines`, обход `kinds/<kind>/vectors/`), задаёт свой `timeout`; поставить предел каждому, что она найдёт; правило — в документе `widgets`, где сказано, как писать тесты.
- **Решить при планировании:**
  - статическая проверка по исходникам тестов — рекомендую: дёшево и падает сразу; отказ — замер доли от предела под нагрузкой: точнее, но долго и шумно;
  - предел — одна минута, как у `dots`, или по числу векторов — рекомендую минуту: число векторов растёт, а правило должно оставаться одним;
  - такие же тесты в `modules`, `canvas`, `app` — найти поиском и записать долгом их репозиториев; рекомендую не чинить их в этой задаче.
- **Как проверить:** `xrepo test widgets --epic e51`; `docs-check-repo`; `/code-review high`.
- **Разделы:** `widgets` 98b9d95 (`drawing/dots/handles.test.ts`, `drawing/sample.fixture.ts`).

#### T749. Закрытие эпика: гейт, отгрузка новым `ship`, замер

- **Цель:** изменения E51 в `main` и в проде, отгруженные самим новым `ship`, и замер того, что он дал против E50.
- **Сделать:** `xrepo gate` по всем тронутым репозиториям; тексты `pr-<repo>.md`; учёт эпика — архив, замер `just tokens-report --since <день начала T741> --row` в measurements 1.9, входящие (rule 13) — до отгрузки или в pull request `spec`, если он последний (T746); по «да» автора — `xrepo ship` из клона `.epics/e51/spec`: независимые узлы рядом (T745), цепочки по порядку, пины по файлам (T742–T744), сбои — перезапуском (T741), `spec` последним — формат и протокол не меняются (T746); деплой `infra` — по слову автора; каждая остановка руками — запись: что, почему, задача или долг. Замер отгрузки — время от первого pull request до деплоя, остановки руками, перезапуски — новой записью `docs/measurements.md`, база — отгрузка E50 по «Сделано (отгрузка)» T740.
- **Риски:** первый настоящий прогон нового `ship` — его остановки чинятся в клоне `spec`, коммитом и `ship` снова; пины выпуска `spec` (T743, `canvas`) этой отгрузкой не проверяются, если `spec` идёт последним; собственный клон оркестратора получает новый `ship` только после слияния `spec` и `orchestrator sync`.
- **Как проверить:** зелёные проверки каждого pull request; `site-check` `app` на проде, если был деплой; `just docs-check`.
- **Разделы:** RUN.md, Epics; `tools/orchestrator/README.md` — раздел о `xrepo`; T740 (`docs/plan/E50.md`) — образец закрытия и его остановки.
