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

## Table 1. Current epic — E38. Lessons of grade 1: the foundations

The last done epic is E48, [docs/plan/E48.md](docs/plan/E48.md).

**Эпик E38, ярус основ.** Уроки первого яруса графа навыков `olympiad-tasks-1` в форме урока E40 на листе (R189): `patterns`, `count-objects`, `positions`, `pieces`, `paths`, `cutting`, `balance`, `views`, `rules` (`attributes` есть с E40). Сначала — общие механики тапа для всех уроков класса одним обзором брифов и одна минорная версия формата, затем `module-kit` и `canvas`; рядом — место шкатулки приёмов и карточки взрослого (T650 E46, Д359); затем урок за уроком: бриф и макет по правилу уроков, что не хватает виду в `widgets`, `lessons/<topic>.yaml` в `modules`. Ярусы «rules» и «hard problems» — эпики E49 и E50 `run/EPICS.md`. В прод — один раз, в конце яруса (T689). Решено автором 2026-12-13: ярус основ; механики — один обзор; выпуск — один в конце.

**Общее для задач:**
- задача через репозитории (R166): ветка `e38` в каждом репозитории, который задача трогает; клоны `.epics/e38/<repo>` по `xrepo up e38 <repos…>`, репозиторий добавляется, когда до него доходит задача; план и учёт эпика — в клоне `.epics/e38/spec`, `/workspaces/spec` на `e38` догоняет его `pull --ff-only` после каждого push;
- одна задача — одна сессия и один коммит в `e38` каждого репозитория, который она тронула, с `-s`; в `spec` учёт задачи — `[x]`, «Сделано», архив `docs/plan/E38.md` (первая сделанная задача заводит его по образцу `E48.md`) — в том же коммите; коммит путей задачи, без `add -A`, `stash`, `reset` и force push; push в `e38` сразу после коммита; pull request, выпуск и деплой — только T689;
- бриф урока — `draft/lesson-<topic>/README.md`, по образцу [draft/lesson-patterns/](draft/lesson-patterns/README.md): каждый шаг детерминирован — тапы по частям и вариантам или перо на слове вопроса, вердикт программы на устройстве — или его проверяет только ИИ (Д355); перо на панели — черновик; механики — набор T664 и формат 0.8; макет — `Main.dc.html` и доски состояний урока в той же папке, через `tools/mockup/`, состояния — на одобрение автора; что виду, формату, `canvas` не хватает — разделом брифа «What this lesson needs that is not there yet»;
- урок в `modules` — руками, по эталону `lessons/attributes.yaml` (R185): сцены вида с ключами, шаги, слова Пипа на каждую неверную отметку, подсказки — вызовы класса `show`, Сам — 3–4 задачи темы сценами вида со слотом `choice`, Узнай, Шкатулка, `class`, `technique`, `for_adult`; гейт `modules` (`module-kit check`, проверка утечек); автор проходит урок на стенде `xrepo serve --ai`, лучше с ребёнком;
- конец задачи с кодом — тесты, быстрые проверки (`xrepo test <repo> --epic e38`), `docs-check` (`docs-check-repo`), `/code-review high` по диффу, один раунд; полные наборы, браузеры и `mockup-compare` `app` — гейтом T689;
- интерфейс: каждая загрузка — скелетон; каждое нажатие, что ждёт сервер, — крышка сразу (R168); ничего не прыгает при изменении ширины;
- отчёт задачи кончается промптом следующей сессии: что прочитать, ветка и клоны, что сделано и что дальше.

| Status | ID | Task | Who | Plan | Depends on |
|---|---|---|---|---|---|
| [ ] | T664 | `spec`: механики тапа по всем брифам 1 класса — набор в R189 | Claude, проверяю я | да | — |
| [ ] | T665 | `spec`: формат 0.8 — механики тапа в проверке `marks` | Claude, проверяю я | да | T664 |
| [ ] | T666 | `module-kit`: гейт урока по формату 0.8 | Claude | да | T665 |
| [ ] | T667 | `canvas`: механики тапа формата 0.8 на листе | Claude | да | T665 |
| [ ] | T668 | `spec`: место шкатулки приёмов и карточки взрослого — варианты и макет | Claude, проверяю я | да | — |
| [ ] | T669 | `app`: шкатулка и карточка взрослого на своём месте, Д359 | Claude | да | T668 |
| [ ] | T670 | `widgets`: `line` для урока `patterns` — скрытые места 10–12 | Claude | — | — |
| [ ] | T671 | `modules`: урок `patterns` | я + Claude | да | T666, T667, T670 |
| [ ] | T672 | `spec`: бриф и макет урока `count-objects` | Claude, проверяю я | да | T665 |
| [ ] | T673 | `widgets` + `modules`: урок `count-objects` | я + Claude | да | T671, T672 |
| [ ] | T674 | `spec`: бриф и макет урока `positions` | Claude, проверяю я | да | T665 |
| [ ] | T675 | `spec`: бриф и макет урока `pieces` | Claude, проверяю я | да | T665 |
| [ ] | T676 | `spec`: бриф и макет урока `paths` | Claude, проверяю я | да | T665 |
| [ ] | T677 | `spec`: бриф и макет урока `cutting` | Claude, проверяю я | да | T665 |
| [ ] | T678 | `widgets`: `cells` для уроков `positions`, `pieces`, `paths`, `cutting` | Claude | да | T674, T675, T676, T677 |
| [ ] | T679 | `modules`: урок `positions` | я + Claude | да | T671, T678 |
| [ ] | T680 | `modules`: урок `pieces` | я + Claude | да | T671, T678 |
| [ ] | T681 | `modules`: урок `paths` | я + Claude | да | T671, T678 |
| [ ] | T682 | `modules`: урок `cutting` | я + Claude | да | T671, T678 |
| [ ] | T683 | `spec`: бриф и макет урока `balance` | Claude, проверяю я | да | T665 |
| [ ] | T684 | `widgets` + `modules`: урок `balance` | я + Claude | да | T671, T683 |
| [ ] | T685 | `spec`: бриф и макет урока `views` | Claude, проверяю я | да | T665 |
| [ ] | T686 | `widgets` + `modules`: урок `views` | я + Claude | да | T671, T685 |
| [ ] | T687 | `spec`: бриф и макет урока `rules` | Claude, проверяю я | да | T665 |
| [ ] | T688 | `widgets` + `module-kit` + `modules`: урок `rules` | я + Claude | да | T671, T687 |
| [ ] | T689 | Закрытие яруса основ: гейт, выпуск, деплой, строки E49 и E50 | я + Claude | — | T664–T688 |

#### T664. `spec`: механики тапа по всем брифам 1 класса — набор в R189

- **Цель:** брифы уроков 1 класса ведут ребёнка пером по частям виджета — петли, кресты, черты, ✓ и ✗, связь двух мест, путь по клеткам, две петли на «?» (Д332), а правило уроков (R189) читает перо только на словах вопроса, части берут отметки тапом. Нужен один набор механик тапа на все 28 брифов, чтобы формат, гейт и `canvas` менялись один раз, а не урок за уроком.
- **Сделать:** прочитать в каждом `draft/lesson-<topic>/README.md` таблицы этапов и шагов Ключа, Развилки, Шкатулки — что ребёнок делает и как; для каждого пера на части — чем его заменить тапом, или шаг рисунка, который проверяет только ИИ (Д355); свести в набор механик: что уже есть (`cross_out`, `loop`, `tick`, `tap_on`, `outline`), что нужно `patterns` (черта `bar` в промежутке; одиночный выбор части с вердиктом при тапе; одно кольцо вокруг соседей; отметки другого тапа, что остаются с прошлых шагов; пустой лист — по своим тапам шага) и что нужно остальным (путь по клеткам по порядку, связь двух мест, …) — каждая с вариантами и рекомендацией, отвергнутое — словами. Набор — в R189 на своём месте; строка Д332 — что осталось каждому брифу; шаг рисунка — открытым вопросом или Д355, если ни один урок основ его не просит.
- **Не делать:** правок брифов (их делают задачи уроков); правок формата (T665).
- **Решить при планировании:** механики, у которых нет одной рекомендации, — вопросом автору; где проходит граница R189 по бюджету записи (`docs-check`) — отдельная запись решения или R189 по темам.
- **Как проверить:** таблица «бриф → шаг → механика» в отчёте; `just docs-check`; `/code-review high` не нужен — только текст решения, автор читает построчно.
- **Разделы:** R189, R184; Д332, Д355; брифы `draft/lesson-*/`; бриф `patterns` — «What this lesson needs that is not there yet», пункты 6–10.

#### T665. `spec`: формат 0.8 — механики тапа в проверке `marks`

- **Цель:** формат 0.7 знает тапы `cross_out`, `loop`, `tick`; урокам нужны механики набора T664.
- **Сделать:** минорная версия формата 0.8 (черновик до выпуска `spec`): проверка `marks` и шаг урока — механики T664 (черта `bar` и её рисование программой; одиночный выбор с вердиктом при тапе; одно кольцо вокруг соседей по порядку частей шага; отметки другого тапа, что остаются; прочие по T664); правило `lesson.step-places` и новые правила гейта; схема `lesson.schema.json`; векторы проверки `marks`; образец урока; типы `canvas` (`types/`); переход 0.7 → 0.8 — модуль 0.7 читается как прежде. Решение формата — на месте, R189 без пересказа.
- **Как проверить:** правило частей — `.claude/rules/format.md` и `.claude/rules/types.md` (их проверки зелёные); `just docs-check`; `/code-review high`.
- **Разделы:** R189 (набор T664); `format/README.md` — урок и проверка `marks`; `format/schemas/lesson.schema.json`; векторы `marks`.

#### T666. `module-kit`: гейт урока по формату 0.8

- **Цель:** гейт `modules` принимает и проверяет шаги с механиками формата 0.8.
- **Сделать:** в `module-kit` — чтение формата 0.8, правила новых механик и `lesson.step-places` по тексту формата, векторы `marks` из пакета `spec` клона; модуль 0.7 проходит гейт как прежде.
- **Как проверить:** `xrepo test module-kit --epic e38`; векторы формата 0.8 проходят; `docs-check-repo`; `/code-review high`.
- **Разделы:** `format/README.md` (0.8); T665.

#### T667. `canvas`: механики тапа формата 0.8 на листе

- **Цель:** хозяин виджета в `canvas` ставит и судит отметки механик 0.8.
- **Сделать:** по тексту формата 0.8 и набору T664: черта тапом по промежутку и её рисунок по коробке промежутка; одиночный выбор с вердиктом при тапе, кольцо переходит; одно кольцо вокруг соседних частей по порядку частей шага; отметки другого тапа, что остаются с прошлых шагов, — в ожидаемом; «Лист пуст» — по своим тапам шага; прочие механики T664. Векторы `marks` формата — тестом; карточка `canvas` и его `docs/architecture.md` — по изменению.
- **Как проверить:** `xrepo test canvas --epic e38`; векторы `marks` 0.8; `docs-check-repo`; `/code-review high`.
- **Разделы:** `format/README.md` (0.8); бриф `patterns` — механика листа; T665.

#### T668. `spec`: место шкатулки приёмов и карточки взрослого — варианты и макет

- **Цель:** с E46 конец урока — один экран без «Приёмы» и «Для взрослого» (T627, T663), и шкатулку приёмов пройденных уроков и карточку урока для взрослого не открывает ничто (T650 E46). Им нужно своё место.
- **Сделать:** варианты места — страница уроков модуля (`#/lessons/<module>`), плитка урока на Home, страница модуля или иное — в Claude Artifacts, автор выбирает; затем состояния `draft/mockup` на одобрение (`signs-end-techniques` и `signs-end-adult` сейчас нарисованы поверх конца, который их не открывает) и строки «Differences» макета; что делают кнопки этапов на конце урока (Д359): список без действия или пройденный этап открывается снова.
- **Решить при планировании:** видит ли карточку взрослого профиль ребёнка без PIN; одна точка входа на модуль или на урок.
- **Как проверить:** `just mockup-test`; `just docs-check`; автор — состояния в браузере (`just mockup`).
- **Разделы:** T650 в `docs/plan/E46.md`; Д359; бриф `draft/interactive-lesson/README.md` (конец урока); состояния `signs-end*` в `draft/mockup/README.md`; R189 («The box of techniques»).

#### T669. `app`: шкатулка и карточка взрослого на своём месте, Д359

- **Цель:** код по месту, что выбрал автор в T668.
- **Сделать:** в `app` — шкатулка и карточка взрослого на выбранном месте: `TechniquesPop` и `GrownUpPop` из `src/lesson/interactive/Done.tsx` (есть, покрыты тестами, не показаны), данные — `ListLessons`, каталоги приёмов и классов, `GetMemo`; кнопки этапов на конце урока — по T668 (Д359 закрывается); карточка `app` в `docs/architecture.md` `spec` и решение урока по этапам в `docs/decisions.md` `app` — по месту.
- **Как проверить:** тесты; `xrepo test app --epic e38`; `mockup-compare` новых состояний; `docs-check`; стенд — автор; `/code-review high`.
- **Разделы:** T668; карточка `app` в `docs/architecture.md`; Д359.

#### T670. `widgets`: `line` для урока `patterns` — скрытые места 10–12

- **Цель:** ряд Ключа `patterns` держит место под 12 бусин с шага 1, места 10–12 видны с шага 4 (бриф: «The row keeps its layout»); `line` не умеет скрывать места на шаге (Д77 `widgets`).
- **Сделать:** в `widgets` — скрытые части `line` по протоколу 1.3: места и промежутки за рядом, ряд не сдвигается; векторы и тесты; что ещё урок `patterns` просит у `line` по брифу и состояниям его макета — сверить и доделать; строки `run/DEBT.md` `widgets` — закрыть.
- **Как проверить:** `xrepo test widgets --epic e38`; конформность на трёх движках — гейтом T689; `docs-check-repo`; `/code-review high`.
- **Разделы:** бриф `patterns`; R189 («Hidden parts»); Д77 `widgets`.

#### T671. `modules`: урок `patterns`

- **Цель:** второй интерактивный урок курса — «What comes next» на `line` и `cards` — в `olympiad-tasks-1`.
- **Сделать:** `lessons/patterns.yaml` по брифу и макету `draft/lesson-patterns/` и формату 0.8: два сегмента `interactive` (`line`; Узнай — `cards`), сцены с ключами, шаги Ключа, Развилка с `suppose`, Сам — 3–4 задачи темы сценами `line` со слотом `choice`, Узнай, Шкатулка, подсказки, `class`, `technique` `look-for-pattern`, `for_adult` из брифа; гейт; стенд.
- **Решить при планировании:** как рисуются картинки урока и как доказывается пример (вопрос T115 `modules`); манифест — формат 0.8, версия модуля — у T689.
- **Как проверить:** `xrepo test modules --epic e38` (`module-kit check`, утечки, векторы сцен); стенд `xrepo serve --ai` — автор проходит урок; `/code-review high`.
- **Разделы:** бриф и макет `draft/lesson-patterns/`; `lessons/attributes.yaml` — эталон; R185, R189; T115 `modules`.

#### T672. `spec`: бриф и макет урока `count-objects`

- **Цель:** бриф `count-objects` ведёт ребёнка пером — подчеркнуть, зачеркнуть, обвести число (Д332); урок по правилу уроков и его макет.
- **Сделать:** по механикам T664 и формату 0.8 — шаги брифа `draft/lesson-count-objects/README.md` тапами (или шаг рисунка — ИИ, если T664 так решил), слова Пипа на каждую неверную отметку, подсказки, раздел «What this lesson needs…»; макет `Main.dc.html` и доски состояний по образцу `draft/lesson-patterns/`, на iPad и 390 × 844; состояния — на одобрение автора.
- **Как проверить:** `just mockup-test`; `just docs-check`; автор — состояния в браузере.
- **Разделы:** бриф `count-objects`; бриф и макет `patterns` — образец; R189; T664; Д332.

#### T673. `widgets` + `modules`: урок `count-objects`

- **Цель:** урок `count-objects` в `olympiad-tasks-1`.
- **Сделать:** что T672 записал `cards` в «What this lesson needs…» — в `widgets`, с векторами и тестами; `lessons/count-objects.yaml` по брифу и макету, как T671; гейт; стенд.
- **Как проверить:** `xrepo test widgets --epic e38`, `xrepo test modules --epic e38`; стенд — автор; `/code-review high`.
- **Разделы:** бриф и макет `count-objects`; T671 — образец.

#### T674. `spec`: бриф и макет урока `positions`

- **Цель:** бриф `positions` ведёт ребёнка открытым штрихом по клеткам (Д332); урок по правилу уроков и его макет.
- **Сделать:** как T672, для `draft/lesson-positions/README.md` на `cells`; что `cells` не хватает — разделом «What this lesson needs…» для T678.
- **Как проверить:** как T672.
- **Разделы:** бриф `positions`; T664; T672 — образец задачи; строка 7.75 COORDINATION.md.

#### T675. `spec`: бриф и макет урока `pieces`

- **Цель:** урок `pieces` по правилу уроков и его макет.
- **Сделать:** как T674, для `draft/lesson-pieces/README.md` на `cells`.
- **Как проверить:** как T672.
- **Разделы:** бриф `pieces`; T664; T674.

#### T676. `spec`: бриф и макет урока `paths`

- **Цель:** бриф `paths` ведёт ребёнка путём — открытым штрихом по клеткам (Д332); урок по правилу уроков и его макет.
- **Сделать:** как T674, для `draft/lesson-paths/README.md` на `cells`.
- **Как проверить:** как T672.
- **Разделы:** бриф `paths`; T664; T674.

#### T677. `spec`: бриф и макет урока `cutting`

- **Цель:** урок `cutting` по правилу уроков и его макет.
- **Сделать:** как T674, для `draft/lesson-cutting/README.md` на `cells`.
- **Как проверить:** как T672.
- **Разделы:** бриф `cutting`; T664; T674.

#### T678. `widgets`: `cells` для уроков `positions`, `pieces`, `paths`, `cutting`

- **Цель:** `cells` собран, но часть режимов, нужных четырём урокам, не нарисована или без жеста.
- **Сделать:** по разделам «What this lesson needs…» T674–T677 и долгу `widgets` — вещи и полосы на столе (Д37, Д54), набор на столе (Д39), четверти и танграм (Д46), карточка (Д47), прозрачные карточки и стопка (Д51) — то, что просят эти уроки; цели `cells` для состояний шага 4 ключей `positions` и `cutting` (строка 7.75 COORDINATION.md); векторы сцен; панель на iPad и 390 CSS px.
- **Решить при планировании:** не больше ли это одного ревью — тогда разбить по урокам.
- **Как проверить:** `xrepo test widgets --epic e38`; `docs-check-repo`; `/code-review high`.
- **Разделы:** T674–T677; `run/DEBT.md` `widgets`; строка 7.75 COORDINATION.md.

#### T679. `modules`: урок `positions`

- **Цель:** урок `positions` в `olympiad-tasks-1`.
- **Сделать:** `lessons/positions.yaml` по брифу и макету, как T671; гейт; стенд.
- **Как проверить:** `xrepo test modules --epic e38`; стенд — автор; `/code-review high`.
- **Разделы:** бриф и макет `positions`; T671 — образец.

#### T680. `modules`: урок `pieces`

- **Цель:** урок `pieces` в `olympiad-tasks-1`.
- **Сделать:** как T679, `lessons/pieces.yaml`.
- **Как проверить:** как T679.
- **Разделы:** бриф и макет `pieces`; T671.

#### T681. `modules`: урок `paths`

- **Цель:** урок `paths` в `olympiad-tasks-1`.
- **Сделать:** как T679, `lessons/paths.yaml`.
- **Как проверить:** как T679.
- **Разделы:** бриф и макет `paths`; T671.

#### T682. `modules`: урок `cutting`

- **Цель:** урок `cutting` в `olympiad-tasks-1`.
- **Сделать:** как T679, `lessons/cutting.yaml`.
- **Как проверить:** как T679.
- **Разделы:** бриф и макет `cutting`; T671.

#### T683. `spec`: бриф и макет урока `balance`

- **Цель:** бриф `balance` связывает две чаши штрихом (Д332); урок по правилу уроков и его макет.
- **Сделать:** как T672, для `draft/lesson-balance/README.md` на `balance`; что `balance` не хватает (жест ходов, Д44 `widgets`) — разделом «What this lesson needs…».
- **Как проверить:** как T672.
- **Разделы:** бриф `balance`; T664; T672.

#### T684. `widgets` + `modules`: урок `balance`

- **Цель:** урок `balance` в `olympiad-tasks-1`.
- **Сделать:** в `widgets` — что T683 записал `balance` (жест и ручки ходов, Д44), с векторами и тестами; `lessons/balance.yaml`, как T671; гейт; стенд.
- **Как проверить:** `xrepo test widgets --epic e38`, `xrepo test modules --epic e38`; стенд — автор; `/code-review high`.
- **Разделы:** бриф и макет `balance`; Д44 `widgets`; T671.

#### T685. `spec`: бриф и макет урока `views`

- **Цель:** урок `views` по правилу уроков и его макет.
- **Сделать:** как T672, для `draft/lesson-views/README.md` на `solids`; постройка Ключа — задний ряд 1, 1, 0, передний 3, 0, 1 (строка 3.16 COORDINATION.md).
- **Как проверить:** как T672.
- **Разделы:** бриф `views`; T664; T672; строка 3.16 COORDINATION.md.

#### T686. `widgets` + `modules`: урок `views`

- **Цель:** урок `views` в `olympiad-tasks-1`.
- **Сделать:** в `widgets` — что T685 записал `solids`, с векторами и тестами; `lessons/views.yaml`, как T671 (строка 3.16 COORDINATION.md закрывается в части `views`); гейт; стенд.
- **Как проверить:** `xrepo test widgets --epic e38`, `xrepo test modules --epic e38`; стенд — автор; `/code-review high`.
- **Разделы:** бриф и макет `views`; T671; строка 3.16 COORDINATION.md.

#### T687. `spec`: бриф и макет урока `rules`

- **Цель:** урок `rules` по правилу уроков и его макет.
- **Сделать:** как T672, для `draft/lesson-rules/README.md` на `expr`; что `expr` не хватает (карточки правил, ходы по стрелкам, Д49 `widgets`) — разделом «What this lesson needs…».
- **Как проверить:** как T672.
- **Разделы:** бриф `rules`; T664; T672.

#### T688. `widgets` + `module-kit` + `modules`: урок `rules`

- **Цель:** урок `rules` в `olympiad-tasks-1`.
- **Сделать:** в `widgets` — что T687 записал `expr` (Д49), с векторами и тестами; в `module-kit` — доказательство `expr`, целое число, сопоставляется варианту со знаком: `6` → "+6" (строка 3.17 COORDINATION.md), если урок или его Сам это просят; `lessons/rules.yaml`, как T671; гейт; стенд.
- **Как проверить:** `xrepo test` тронутых репозиториев `--epic e38`; стенд — автор; `/code-review high`.
- **Разделы:** бриф и макет `rules`; Д49 `widgets`; строка 3.17 COORDINATION.md; T671.

#### T689. Закрытие яруса основ: гейт, выпуск, деплой, строки E49 и E50

- **Цель:** девять уроков основ у ребёнка в проде одной поставкой.
- **Сделать:** `xrepo gate` по всем тронутым репозиториям (полные наборы, браузеры, `mockup-compare` `app` целиком); по «да» автора — `xrepo ship`: `spec` (формат 0.8 в силе) → `module-kit` → `canvas` → `widgets` → `modules` (минорная версия `olympiad-tasks-1`, T115 и T117 `modules`) → пин модуля в `api` → `app`; деплой `infra` — по слову автора; строки E49 и E50 `run/EPICS.md` — что дал им ярус основ (механики, формат 0.8, образец урока на новом виде); архив эпика, замер `just tokens-report --since 2026-12-13 --row`, входящие (rule 13).
- **Как проверить:** зелёные проверки каждого pull request; на проде — урок `patterns` открывается и проходится; `just docs-check`.
- **Разделы:** RUN.md, Epics; `tools/orchestrator/README.md` — `xrepo`; COORDINATION.md.
