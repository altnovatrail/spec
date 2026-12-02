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

## Table 1. Current epic — E35

## E35. Cognitive map: the screen of skills and the goal

**Результат** — когнитивная карта в `app` и `skill-map`, на ветке `e32`, без выпуска:
- макет: «Дальше» и превью листа цели — пять навыков `PreviewGoal`, не задачи; правило R182 «две выдачи из трёх к цели, третья — очередь модулей, размещение модуля первым» вместо «Вне цели»; «Дальше» без цели; пункт цели, что не ведёт ни к одному навыку; пункт выбора, которого в цели уже нет;
- `skill-map`: мозаика областей по всем модулям профиля и всплывающее окно навыка по всем модулям;
- `app`: пункт «Cognitive map» навигации, вкладка «Навыки», полоса и лист цели, «Дальше» по всем модулям к цели, легенда — на iPad, телефоне и компьютере, каждая загрузка — скелетон; пояс IANA устройства в каждом запросе карты; «+N» от `window_start`; номер пункта цели по `goal_item`; пин `spec` v0.25.0, типы `@altnovatrail/spec/exportv8` и экспорт версии 8;
- `spec`: карточки `app` и `skill-map`, privacy и DPIA — по тому, что вышло.

**Основа** — на 2026-12-02: строка E35 таблицы 2; R182, R148, R168; E30 — макет карты ([docs/plan/E30.md](docs/plan/E30.md)); E34 — всё в `api` на `e32` ([docs/plan/E34.md](docs/plan/E34.md)): `Profile.goal` и `SetGoal` (`can_manage`), `PreviewGoal` и карта по действию запроса (ученик — `can_learn`, взрослый — `can_view`), `skill_areas` в `GetSkillGraph`, `GetCognitiveMap` с `window_start`, `goal_item` в выборе, пояс IANA в запросе, нигде не записанный; контракт — `contracts/README.md`, подразделы «The goal for the tutor», «The cognitive map», `account.proto`, `learning.proto`, `progress.proto`, `package.proto`, `cause.proto` — и `types/exportv8` выпущены в `spec` v0.25.0 (после него на `e32` менялся только ярус урока); макет — [draft/mockup/CognitiveMap.dc.html](draft/mockup/CognitiveMap.dc.html) (`ST`, `ICON`), `Main.dc.html`, [README макета](draft/mockup/README.md), холсты [draft/cognitive-map/](draft/cognitive-map/README.md); карточки `app`, `skill-map` и `api` в `docs/architecture.md`; `docs/privacy.md` — цель и пояс; мера 7 в `docs/dpia.md` (версия 51); клетки `.nt-cell` и `.nt-cells` `app` (T500). Эпик идёт на ветке многих эпиков `e32` (E34–E37 и соседи E39 и «Home: lesson progress»), своего выпуска нет: всё выходит одной доставкой после E37. E4 `app` — детские профили и PIN раздела для взрослых — не начат.

**Решено автором (2026-12-02):**
- цель в E35 — только в профиле владельца: взрослый ставит её себе сам, без PIN; цель в профиле ребёнка за PIN — строкой E4 `app` (состояния `later-cog-*` макета уже есть);
- «Дальше» без цели: вместо списка — «Цели нет — наставник ведёт все предметы поровну», кнопка «Начать» (выбор по всем модулям) и «Поставить цель»; кнопка «Дальше» видна всегда.

**Решено при разбиении (автор может поправить):**
- `app` и `skill-map` переходят на выпуск `spec` v0.25.0, а не на связку из клона; при доставке — на новый выпуск `spec`; `skill-map` приходит в `app` из клона связкой `xrepo`, при доставке выходит до `app`, и `app` пинится на него;
- «Вне цели» уходит: превью — только навыки к цели с номером пункта; правило двух выдач из трёх — одной строкой пояснения в «Дальше» и в листе;
- мозаика областей и окно навыка — в `skill-map` (R182: их покажет и `site`): новый элемент рядом с `<novatrail-skill-map>`, окно навыка — внутри него, действия «Начать» и «★ Сделать целью» — событиями, их делает `app`;
- вкладки «Прогресс» и «Портрет» видны, но закрыты «Скоро» до E36 и E37;
- коды причин, кроме «к цели», в E35 не показываются нигде: страницы прогресса взрослого нет; ученик видит номер пункта цели у задачи по `goal_item`.

**Общее для задач:**
- задача через репозитории (R166): `spec`, `skill-map`, `app`; `api` — только если найдена ошибка, и тогда правка в нём своей задачей; каждую задачу выполняет исполнитель оркестратора в контейнере своего репозитория, в клоне `.epics/e32/<repo>` на ветке `e32`; подмодуль `spec` клона для проверки — на клон `spec` (`fetch` и `checkout --detach`), ссылка подмодуля не коммитится, кроме пина на тег v0.25.0 в T510 и T512; перед правкой — CLAUDE.md репозитория и его `.claude/rules/`;
- исполнитель не коммитит и не ведёт учёт; [x], «Сделано», архив `docs/plan/E35.md` (первая сделанная задача заводит его по образцу `E34.md`), коммит путей задачи в её репозитории, коммит учёта в `spec` и push в `e32` — у сессии карты после «годится» автора;
- рабочие деревья `.epics/e32/spec-e39`, `spec-home`, `spec-lessons` и чужие правки в клонах — не трогать; перед правкой — `git fetch` и `pull --rebase`;
- интерфейс: без статичных панелей — списки и выбор за маленькими кнопками с поповерами; ничего не прыгает на брейкпойнтах; каждая загрузка — скелетон (R168); всё о данных учеников сначала сверяется с `docs/privacy.md`;
- макет автор смотрит скриншотами, работу `app` — на стенде `xrepo serve --ai` из клона `spec` e32;
- конец задачи — тест, который без правки падает, проверки по правилам репозитория, `xrepo test <repo> --epic e32`, `docs-check` (`docs-check-repo`), `/code-review high` по диффу клона, один раунд.

| Status | ID | Task | Who | Plan | Depends on |
|---|---|---|---|---|---|
| [x] | T508 | `spec`: макет — «Дальше» и превью листа цели — пять навыков, две выдачи из трёх, «Дальше» без цели | Claude, проверяю я | — | — |
| [x] | T509 | `spec`: макет — пункт цели без навыков, пункт выбора вне цели; холсты `draft/cognitive-map/` по R182 | Claude, проверяю я | — | T508 |
| [ ] | T510 | `skill-map`: пин `spec` v0.25.0, мозаика областей по всем модулям | Claude, проверяю я | да | T509 |
| [ ] | T511 | `skill-map`: окно навыка по всем модулям | Claude, проверяю я | — | T510 |
| [ ] | T512 | `app`: пин `spec` v0.25.0, типы `exportv8`, экспорт версии 8 | Claude | — | — |
| [ ] | T513 | `app`: экран «Когнитивная карта» — навигация, вкладка «Навыки», пояс, «+N», легенда, скелетоны | Claude, проверяю я | да | T511, T512 |
| [ ] | T514 | `app`: полоса и лист цели | Claude, проверяю я | — | T513 |
| [ ] | T515 | `app`: «Дальше» по всем модулям к цели, номер пункта у задачи | Claude, проверяю я | — | T514 |
| [ ] | T516 | `spec`: карточки `app` и `skill-map`, privacy и DPIA — по тому, что вышло | Claude | — | T515 |
| [ ] | T517 | Закрытие E35 без выпуска: архив, замер, входящие, промпт E36 | я + Claude | — | T516 |

#### T510. `skill-map`: пин `spec` v0.25.0, мозаика областей по всем модулям

- **Цель:** `skill-map` рисует мозаику областей карты так, чтобы её взяли `app` и `site`.
- **Сделать:** пин `spec` v0.25.0 (пакет и подмодуль); новый элемент рядом с `<novatrail-skill-map>`: входы — графы модулей с `skill_areas`, ответ `GetCognitiveMap`, заголовки областей `format/areas.json`; клетки — `ST` и `ICON` макета; навык двух модулей — одна клетка; навык без состояния (рубрика, без оценки) — из графа; демо, тесты (браузеры, a11y, forced colors, CSP), `docs/architecture.md` и журнал решений `skill-map`.
- **Решить при планировании:** имя и входы элемента; состояние одной клетки навыка двух модулей (рекомендация — дальнее по пути к освоению); как элемент сообщает о выборе клетки.
- **Как проверить:** `just ci` `skill-map`; `xrepo test skill-map --epic e32`; демо — скриншотами автору против состояния `cog` макета.
- **Разделы:** R182; карточка `skill-map` в `docs/architecture.md`; `contracts/README.md` — «The cognitive map».

#### T511. `skill-map`: окно навыка по всем модулям

- **Цель:** по клетке мозаики открывается окно навыка с его состоянием в каждом модуле.
- **Сделать:** окно навыка внутри элемента T510 по состоянию `cog-skill` макета: состояние в каждом модуле, предпосылки, «Начать» и «★ Сделать целью» — событиями, их делает `app`; на телефоне — лист снизу (R148); демо, тесты, документы `skill-map`.
- **Как проверить:** `just ci` `skill-map`; `xrepo test skill-map --epic e32`; демо — скриншотами автору.
- **Разделы:** R182, R148.

#### T512. `app`: пин `spec` v0.25.0, типы `exportv8`, экспорт версии 8

- **Цель:** `app` стоит на контракте карты и пишет экспорт версии 8.
- **Сделать:** `@altnovatrail/spec` и `@altnovatrail/contracts` 0.25.0 (`--save-exact`), `release-verify-npm`, NOTICE; подмодуль `spec` на v0.25.0 с `spec_tag` и строками CLAUDE.md и RUN.md `app`; `src/paper/export.ts` и его тесты — на `exportv8`; правку T505 сессии уроков в `app` не трогать.
- **Как проверить:** `xrepo test app --epic e32`; `just ci-lint`, `ci-test` `app`.
- **Разделы:** `export/README.md` — версия 8.

#### T513. `app`: экран «Когнитивная карта» — навигация, вкладка «Навыки», пояс, «+N», легенда, скелетоны

- **Цель:** ученик и взрослый открывают карту своих навыков по всем модулям.
- **Сделать:** пункт «Cognitive map» навигации открыт; маршрут экрана; вкладка «Навыки» — мозаика `skill-map` (T510, T511) по `GetCognitiveMap` и `GetSkillGraph` с поясом IANA устройства в каждом запросе; «+N за месяц» карты и областей от `window_start`; легенда; вкладки «Прогресс» и «Портрет» закрыты «Скоро»; пустая карта без модулей; скелетон каждой загрузки; iPad, телефон, компьютер; `mockup-compare` состояний `cog`; документы `app`.
- **Решить при планировании:** право запроса — действие ученика или взрослого — по тому, кто открыл карту; как `app` берёт пояс устройства.
- **Как проверить:** `xrepo test app --epic e32`; `just mockup-compare` против клона `spec`; стенд `xrepo serve --ai` — автор смотрит карту; проход по ширине.
- **Разделы:** R182, R148, R168; карточка `app` в `docs/architecture.md`; `contracts/README.md` — «The cognitive map».

#### T514. `app`: полоса и лист цели

- **Цель:** взрослый ставит себе цель для наставника и видит, с чего наставник начнёт.
- **Сделать:** полоса цели над вкладками; лист цели — до трёх пунктов (область или навык), порядок, удаление, поиск навыка «★», превью черновика `PreviewGoal` и пустое превью; «★ Сделать целью» из окна навыка; `SetGoal`; пункт без навыков по T509; навыки, которые цель не берёт (освоенные, без задач, без вердикта), не предлагаются; только профиль владельца (решено автором); `mockup-compare` состояний листа; документы `app`.
- **Как проверить:** `xrepo test app --epic e32`; `just mockup-compare`; стенд — автор ставит, меняет и снимает цель.
- **Разделы:** R182; `contracts/README.md` — «The goal for the tutor».

#### T515. `app`: «Дальше» по всем модулям к цели, номер пункта у задачи

- **Цель:** с карты ученик идёт к цели: видит пять навыков и начинает задачу по всем модулям.
- **Сделать:** «Дальше» — превью `PreviewGoal` с номерами пунктов и строкой о двух выдачах из трёх, без цели — вид T508; «Начать» — `ChooseNext` без модуля, предупреждение, что открытая попытка закроется; «Начать» из окна навыка; номер пункта у задачи по `goal_item`, как он стоит в цели сейчас, или сам пункт, если цель его больше не держит; строка E4 `app` в `run/EPICS.md` `app` — цель в профиле ребёнка за PIN; `mockup-compare`; документы `app`.
- **Как проверить:** `xrepo test app --epic e32`; `just mockup-compare`; стенд `--ai` — автор проходит «Дальше» к цели и без неё; проход по ширине.
- **Разделы:** R182; `contracts/README.md` — «The goal for the tutor», «The engine's choice».

#### T516. `spec`: карточки `app` и `skill-map`, privacy и DPIA — по тому, что вышло

- **Цель:** документы `spec` говорят то, что вышло в `app` и `skill-map` в E35.
- **Сделать:** карточки `app` и `skill-map` в `docs/architecture.md` — что делают и что ещё решить; `docs/privacy.md` — что видит взрослый на карте; DPIA — пересмотр, только если изменилось то, на чём он стоит (детям в E35 ничего не открывается), — сказать в «Сделано»; строки E36 и E37 таблицы 2 — что E35 им оставил.
- **Как проверить:** `just docs-check`.
- **Разделы:** R129, R182.

#### T517. Закрытие E35 без выпуска: архив, замер, входящие, промпт E36

- **Цель:** E35 в архиве, E36 готов к разбиению.
- **Сделать:** описание и таблица — в `docs/plan/E35.md`, таблица 1 называет E35 последним сделанным; задачи соседей вне эпика, сделанные за его время, — в раздел «Задачи вне эпика, сделанные за его время», по их согласию; замер `just tokens-report --since 2026-12-02T21:50 --project=-workspaces-spec --row` — строка measurements 1.9 (соседи в подписи); `just inbox` — по каждой строке вопрос автору; промпт сессии E36 — с разделами о ветке многих эпиков, одной доставке в конце и соседях.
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
| `rules` | Follow the rule | 1 | — | `machine`, `states`, `choices` |
| `cutting` | Cut into parts | 1 | — | `cut`, `shade`, `grid`, `choices` |
| `who-has-what` | Who has what | 2 | `attributes`, `positions` | `puzzlegrid`, `line`, `features` |
| `legs-and-ears` | Legs, ears and wheels | 2 | `count-objects` | `groups` |
| `ciphers` | Secret codes | 3 | `shape-sums` | `codes`, `choices` |
| `rows-and-columns` | Rows and columns | 3 | `positions`, `number-puzzles` | `puzzlegrid`, `grid` |

Новые предпосылки существующих тем, ярус не меняется: `ordering` ← `positions`; `compare-groups` ← `attributes`; `mirror-and-turn` и `cubes-and-dice` ← `views`; `figure-counting` ← `cutting`; `number-puzzles` ← `rules`; `alternation` ← `rules`. Добавить навык и предпосылку — минорная версия модуля; начатый учеником навык остаётся открытым по R183, закрытый ждёт новые основания; `engine`, `api` и `learner-model` не меняются.

**Общее для задач:**
- задача через репозитории (R166): `modules`, `picture-kit`, `spec`; клоны `.epics/e32/<repo>`, ветка `e32`, общая с E34–E37 — своего выпуска у эпика нет; клоны `modules` и `picture-kit` заводит `xrepo up e32 modules picture-kit` — до того проверить, не переписывает ли он клоны `api`, `engine` и `learner-model`, и если да — окно у сессии E34;
- `spec` — только в своём клоне `.epics/e32/spec-e39` на `e32`: рабочее дерево `.epics/e32/spec` — сессии E34, его не трогать; `git fetch`, `pull --rebase`, push в `e32`; номера R, Д, В, О-, Т- — только после сообщения сессии E34;
- тема — по правилам `sources/olympiad-tasks-1/module.md`, `rules.md` и `../olympiad-tasks/course.md` в `modules`: чтение 1 класса, числа до 20, пять вариантов с ловушкой, доля картинок модуля не ниже 85 %; примеры и задачи — свои, не копии олимпиад, гейт G11;
- коммит `-s` путей задачи и push `e32` — после «годится» автора; учёт — `[x]`, «Сделано», архив `docs/plan/E39.md` (первая сделанная задача заводит его по образцу `E34.md`).

| Status | ID | Task | Who | Plan | Depends on |
|---|---|---|---|---|---|
| [x] | T493 | `modules`, `spec`: идеи девяти тем и граф навыков | Claude, проверяю я | да | — |
| [x] | T494 | `picture-kit`: сцены и вопросы решателей для 1 класса | Claude | — | T493 |
| [x] | T495 | `modules`: эталонные задачи девяти тем | Claude, проверяю я | — | T494 |
| [x] | T496 | `modules`: пулы пяти новых оснований | Claude, проверяю я | — | T495 |
| [ ] | T497 | `modules`: пулы тем второго и третьего ярусов | Claude, проверяю я | — | T495 |
| [ ] | T498 | `modules`: сборка 3.1.0, гейт `sim` и стенд | Claude, проверяю я | — | T496, T497 |
| [ ] | T499 | Закрытие E39 без выпуска: архив, замер, поставка после E37 | я + Claude | — | T498 |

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

## Home: lesson progress on a module's card — a session beside E34

**Результат** — на карточке модуля на Home прогресс по урокам рядом с прогрессом по навыкам: переключатель «Навыки | Уроки» справа в шапке меняет полосу клеток, строку под заголовком и счёт ярусов; в режиме «Уроки» клетка — урок: пройден (заливка, галочка), начат (рамка, половина круга; следующий обведён), не начат (белая, книжка), по ярусам — «Foundations · 3/10»; плитка урока — кольцо «3/30», «Пройдено 3 урока из 30», «Этот урок: шаг N из M» и «Все уроки ›»; клик по полосе открывает легенду уроков, как легенду навыков. Пока уроки переделываются, переключатель уже стоит на карточке, «Уроки» в нём закрыты замком с подсказкой «Уроки переделываются», плитка урока закрыта («Скоро»); остальной вид появится, когда уроки откроются. Ветка `e32`, без своего выпуска, с общей поставкой после E37.

**Решено автором (2026-12-02)** — по холсту вариантов (страница «Вместе»): переключатель из варианта 4, плитка урока из варианта 5, легенда уроков по образцу легенды навыков; ярус урока — новое поле ответа `ListLessons`; уроки остаются закрытыми до переделки, R176 не меняется в том, что плитка закрыта; переключатель виден уже сейчас, «Уроки» в нём заблокированы (по скриншоту стенда, тот же день).

**Общее для задач:** задачи через репозитории (R166), `spec`, `api` и `app`; клоны `.epics/e32/spec-lessons`, `.epics/e32/app`, `.epics/e32/api`; ветка `e32`; `.epics/e32/spec`, `spec-e39`, `spec-home` — чужие, не трогать; `api`, `contracts/` и стенд — только после слова сессии E34 (spec-c9); номера R, Д, В, О-, Т- — у неё же. Коммит `-s` и push в `e32` после каждой задачи, `pull --rebase` перед push.

| Status | ID | Task | Who | Plan | Depends on |
|---|---|---|---|---|---|
| [x] | T502 | `spec`: макет — режим «Уроки» на карточке Home, кольцо в плитке урока, легенда уроков | Claude, проверяю я | — | — |
| [x] | T503 | `spec`: контракт — ярус урока в `ListLessons`; R176 — вид прогресса уроков | Claude, проверяю я | да | T502 |
| [ ] | T504 | `api`: ярус урока в `ListLessons` — в поставке, после тега `spec` | Claude | — | T503 |
| [x] | T505 | `app`: переключатель «Навыки \| Уроки», «Уроки» закрыты | Claude, проверяю я | — | T502 |
| [ ] | T506 | `app`: режим «Уроки» — клетки уроков по ярусам, кольцо, легенда уроков — в поставке, после T504 | Claude, проверяю я | да | T504 |

#### T502. `spec`: макет — режим «Уроки» на карточке Home, кольцо в плитке урока, легенда уроков

- **Цель:** макет рисует утверждённый вид прогресса уроков на карточке, чтобы `app` делал по нему.
- **Сделать:** в `draft/mockup/Main.dc.html` — новые состояния «на потом», уроки открыты: `later-home-lessons` (режим «Уроки»: переключатель в шапке, клетки уроков по ярусам, плитка урока с кольцом), `later-home-lessons-dots` (легенда уроков: заголовок, урок под указателем, «Пройден», «Начат» с пометкой о рамке следующего, «Не начат» со счётом, «Все уроки» и «Понятно»), `later-home-skills` (режим «Навыки» с тем же переключателем); `home` и `home-dots` не меняются — уроки закрыты; README макета — строки состояний, контраст новых цветов.
- **Как проверить:** `just docs-check`; тесты макета; скриншоты трёх состояний автору.
- **Разделы:** `draft/mockup/README.md`, R176.
- **Сделано (2026-12-02):** `Main.dc.html` — переключатель «Skills | Lessons» перед картой навыков (на телефоне в её строке), клетки уроков по ярусам (`LESSON_TIER`, состояния passed/begun/new, следующий обведён), плитка урока с кольцом, легенда уроков; демо-переключатель `lessonsOpen`, `home` без изменений; состояния `home-lessons-skills`, `home-lessons`, `home-lessons-dots`; README — строки состояний, контраст графита, рамки и переключателя, ссылки на строки сдвинуты; тесты макета (514) и `docs-check` зелёные; автор проверил скриншоты, «всё хорошо». Затем по слову автора переключатель стоит и в `home` (на каждой карточке с клетками, курс тоже): «Lessons» закрыты замком, подсказка «The lessons are being remade»; README — строки `home` и `home-lessons-skills`, контраст закрытого сегмента.

#### T503. `spec`: контракт — ярус урока в `ListLessons`; R176 — вид прогресса уроков

- **Цель:** `app` раскладывает клетки уроков по ярусам карты навыков, как клетки навыков.
- **Сделать:** поле `tier` в `ModuleLesson` (добавление, `buf breaking` зелёный), описание в комментарии; `contracts/README.md`, если описывает ответ; R176 переписан на месте — переключатель «Навыки | Уроки» на карточке уже сейчас, «Уроки» закрыты, пока уроки переделываются; когда откроются — клетки уроков, кольцо, легенда; `docs/concepts.md` и `docs/architecture.md`, где они называют плитку урока.
- **Решить при планировании:** ярус урока со многими навыками — наибольший ярус его навыков (урок идёт после уроков своих предпосылок) или другой; ярус урока открытого запуска, которого нет в текущей версии.
- **Как проверить:** `just docs-check`, проверки `contracts` по `.claude/rules/contracts.md`.
- **Разделы:** R176, `contracts/novatrail/api/v1/learning.proto`.
- **Сделано (2026-12-02):** `ModuleLesson.tier = 7` — наименьший ярус навыков урока по `skill_tiers` (слово автора «Наименьший»), урок открытого запуска вне текущей версии — по пакету запуска; код сгенерирован; `contracts/README.md` — ярус в описании `ListLessons`; R176 — переключатель «Skills · Lessons» уже сейчас, Lessons закрыт замком, вид уроков после переделки, отвергнуты: скрытый до переделки переключатель и наибольший ярус; карточка `app` в `docs/architecture.md`; `docs-check`, `contracts-check` и `go-check` зелёные.

#### T504. `api`: ярус урока в `ListLessons`

- **Цель:** ответ `ListLessons` несёт ярус каждого урока.
- **Сделать:** `internal/learning/lessons.go` — `tier` по правилу T503; тесты `lessons_test.go`.
- **Как проверить:** `xrepo test api`.
- **Не делать:** до поставки: `api` на `e32` закреплён на теге `spec` без поля `tier` и не соберётся с ним; `spec` не подключается к стенду через go.work (решение записано в `.epics/e32/notes.md`, «Home lessons»). Сначала выходит тег `spec`, закрепление `api` переходит на него, затем T504.

#### T505. `app`: переключатель «Навыки | Уроки», «Уроки» закрыты

- **Цель:** карточка модуля на Home показывает переключатель уже сейчас, как `home` макета: «Навыки» выбраны, «Уроки» закрыты замком с подсказкой «Уроки переделываются».
- **Сделать:** `HomeCard.tsx` — переключатель в `nt-subject-acts` перед картой навыков, на каждой карточке с картой, кроме доски проверки (лист); «Уроки» `disabled` с замком и подсказкой; стили по макету в `theme.css`; слова в i18n (en, ru); тесты `HomeCard` и a11y; `mockup-compare` по `home`.
- **Как проверить:** тесты `HomeCard`, `mockup-compare` по `spec-lessons`; стенд — после слова сессии E34.
- **Не делать:** режим «Уроки» — это T506.
- **Сделано (2026-12-02):** `app` c902077 — `CellsChoice` в `HomeCard.tsx`: `fieldset` «What the squares show», Skills нажата, Lessons `aria-disabled` с замком, описанием и подсказкой «The lessons are being remade», не на листе; стили `.nt-seg` по макету, сегменты 44 px, кнопки шапки переносятся на узкой ширине; слова en/ru; тесты `HomeCard`, `MySubjects`, a11y (867) и `mockup-compare` по `spec-lessons` (home и board, три браузера) зелёные; R79 `app` дополнен. Макет: имя кнопки — её слово, причина — описание. Стенд берёт код клона через vite сам. По слову автора после стенда (app 3e73eab): переключатель высотой с кнопку карты — дорожка 44 px, сегмент — цель 44 px с вложенной белой «гранью»; без подчёркивания выбранного, оно остаётся только в forced colors; макет так же.

#### T506. `app`: режим «Уроки» — клетки уроков по ярусам, кольцо, легенда уроков

- **Цель:** когда уроки откроются, карточка показывает прогресс уроков, как `home-lessons`, `home-lessons-skills` и `home-lessons-dots` макета.
- **Сделать:** `SkillCells.tsx` — режим уроков (клетки по `state` и `tier`, следующий — `tile_lesson`); переключатель T505 открывает «Уроки» при `lessonsOpen()`; легенда уроков; слова в i18n; `mockup-compare` по новым состояниям.
- **Уже сделано (2026-12-02, по слову автора, сессия рядом с E35):** `app` e32 fc27140 — плитка урока с кольцом «3/30», «Пройдено 3 урока из 30», «Этот урок: шаг N из M» (или «M шагов»), «Все уроки ›» и «Продолжить»; выключатель `src/subjects/lessonsOpen.ts`: в сборке уроки закрыты (`LESSONS_OPEN = false`), локальная сборка открывает плитку по `?lessons=open` в адресе — так её видно на стенде. У грейда курса уроков нет — его плитка остаётся «Скоро».
- **Как проверить:** тесты `SkillCells`, `HomeCard`, `MySubjects`, a11y; `mockup-compare`; стенд `xrepo serve --ai` — после слова сессии E34.
- **Не делать:** до поставки: `app` закреплён на `@altnovatrail/contracts` без поля `tier`; после T504 и перехода `app` на новый тег `spec`.

## Home: "Tasks from my paper" in one row — a session beside E35

**Результат** — карточка «Задачи с моей бумаги» на Home — одна строка: камера в синей плитке, название и строка под ним, «Открыть камеру» и две кнопки-иконки — «Из файла» и «История решений» со значком числа сохранённых страниц; на телефоне кнопки переносятся под слова. Пустая правая часть с бледным листом уходит, карточки модулей поднимаются на первый экран.

**Решено автором (2026-12-02)** — по холсту вариантов панели: вариант 4 «Сжать в одну строку»; «Из файла» и «История решений» входят в закрытый список кнопок без подписи — R90 дополнен в своём месте.

**Общее для задач:** `spec` и `app`; клоны `.epics/e32/spec-paper` и `.epics/e32/app`; ветка `e32`; `.epics/e32/spec`, `spec-e39`, `spec-home`, `spec-lessons` — чужие, не трогать. `Main.dc.html` и его README не пушить, пока E35 (spec-fd) не скажет, что T509 запушена; потом `pull --rebase` и проверка ссылок README на строки. `app` — коммит и push до задач E35 в `app` (T512–T515). Коммит `-s`, `pull --rebase` перед push.

| Status | ID | Task | Who | Plan | Depends on |
|---|---|---|---|---|---|
| [x] | T518 | `spec`: макет — «Задачи с моей бумаги» одной строкой; R90 — две кнопки в закрытом списке | Claude, проверяю я | — | — |
| [x] | T519 | `app`: «Задачи с моей бумаги» одной строкой, «Из файла» и «История решений» — иконки, значок числа страниц | Claude, проверяю я | — | T518 |

#### T518. `spec`: макет — «Задачи с моей бумаги» одной строкой; R90 — две кнопки в закрытом списке

- **Цель:** макет рисует выбранный вид карточки, чтобы `app` делал по нему.
- **Сделать:** `draft/mockup/Main.dc.html` — карточка `nt-paper` строкой: плитка камеры, слова, «Open camera», «From a file» и «Solving history» иконками с подсказками и значком числа страниц; окно истории висит под кнопкой справа; число строк файла не меняется. README — строка `home` и закрытый список; R90 — пункт о Home.
- **Как проверить:** `just docs-check`, `just mockup-test`; скриншоты `home` и `home-pages` на iPad и телефоне.
- **Разделы:** R90, `draft/mockup/README.md`.
- **Сделано (2026-12-02):** `spec` e32 053ba09a — карточка строкой, «From a file» и «Solving history» с подсказками, значок «2» с описанием «2 pages», окно истории под кнопкой справа (`homePops`); число строк `Main.dc.html` то же; README — строка `home` и закрытый список; R90 — пункт о Home.

#### T519. `app`: «Задачи с моей бумаги» одной строкой

- **Цель:** Home в `app` рисует карточку как `home` и `home-pages` макета.
- **Сделать:** `MySubjects.tsx` — плитка, слова, «Open camera»; «Из файла» и «История решений» — кнопки закрытого списка (`CAPTIONLESS`, R60 `app`), у истории значок числа страниц, описывающий её; рисунок листа уходит; `theme.css` — строка без ступеней по ширине; `en.ts`, `ru.ts` — новая строка под названием и число страниц; тесты.
- **Как проверить:** тесты `MySubjects`, `YourPages`, a11y, forced colours; `mockup-compare` по `spec-paper`.
- **Разделы:** R60 `app`, R90.
- **Сделано (2026-12-02):** `app` e32 4436731 — `IconButton` и `PopOver` получают `mark`; `from-file` и `solving-history` в `CAPTIONLESS`; описание кнопки истории — «{count} pages kept»; R60, R79 и `architecture.md` `app`; заглушка истории в сравнении с макетом — кнопка-иконка, а `home-tasks-own` уводит указатель с места листа перед сбросом прокрутки (иначе WebKit прокручивал страницу обратно); `mockup-compare` по `spec-paper`: полный прогон — 872 из 873, единственное расхождение (`home-tasks-own` на телефоне в WebKit) исправлено, затем состояния Home в трёх движках — 110 из 110.
