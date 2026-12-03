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

## Table 1. Current epic — E36

## E36. Cognitive map: progress and the portrait's indicators

**Результат** — вкладки «Прогресс» и «Портрет» когнитивной карты, на ветке `e36` от `main`, своим выпуском:
- макет: состояния `cog-progress*` и `cog-portrait*` без письма, которых ещё нет, — неделя без нового, ошибка чтения, проигрывание, Портрет без письма, дни и минуты при коротком окне; одобрены автором до кода (R148);
- `skill-map`: карта недели рядом с `<novatrail-skill-mosaic>` — по его клеткам, правилу состояний и `mosaicCounts`;
- `app`: вкладка «Прогресс» — карта на неделе, график, полоса недель и её проигрывание; вкладка «Портрет» без письма — пять индикаторов, «дни в неделю» и «минуты в день» по `window_days`; пустые состояния — одна неделя истории, нет `previous`; без серий, норм, напоминаний и сравнений; ребёнок видит индикаторы; запросы вкладок берут пояс карты и запасной UTC (`src/cognitive/read.ts`); каждое состояние сверено с макетом;
- долг Д317, Д318 и Д322 закрыт; `spec`: карточки `app` и `skill-map`, privacy и DPIA — по тому, что вышло.

**Основа** — на 2026-12-03: строка E36 таблицы 2 (из неё — этот результат); R182, R148, R168; E30 — макет карты ([docs/plan/E30.md](docs/plan/E30.md)); E34 — `GetMapHistory` (`goal_items` и их `set_at`, кэш после первого чтения) и `GetIndicators` в `api` ([docs/plan/E34.md](docs/plan/E34.md)), в проде с `api` v0.1.92; E35 — мозаика, цель и «Дальше» ([docs/plan/E35.md](docs/plan/E35.md)), доставлены 2026-12-03: `spec` v0.25.1, `skill-map` v0.1.32, `app` v0.1.72; контракт — `contracts/README.md`, «The history of the map» и «The indicators».

**Решено автором (2026-12-03, разбиение):**
- на Портрете в E36 нет письма и ничего на его месте — только пять индикаторов; блок письма с книгами добавит E37;
- «минуты в день» — минуты окна, делённые на дни практики окна: сколько в те дни, когда занимался;
- карта недели — строки областей, клетки в состоянии той недели, освоенные за неделю в кольце, строка нажимается — в `skill-map`; график «Освоено навыков», полоса недель, ползунок и проигрывание — в `app`.

**Решено при разбиении (автор может поправить):**
- «дни в неделю»: при `window_days` ≥ 7 — дни × 7 / `window_days`, округлённо; при меньшем окне — «N дней на этой неделе», как в `cog-portrait-empty`; нет `previous` — нет изменения за месяц, слова по `cog-portrait-empty`;
- неделя, в которой ничего не освоено: «Ничего нового за неделю», без колец; ошибка чтения вкладки — «Нет связи.» `#D70015` и «Повторить», как `cog-next-error`, шапка, полоса цели и «Дальше» стоят;
- проигрывание: шаг 0,8 с, на последней неделе останавливается; касание ползунка или недели — пауза; при `prefers-reduced-motion` шаги без переходов; кнопка доступна с клавиатуры и называет своё состояние;
- Д317 — в макете, `skill-map` и `app` вместе, иначе `mockup-compare` падает; Д318 — в задаче макета; Д322 — малой задачей `app`;
- dependabot — попутно своим подписанным коммитом, не мержем его головы (DCO): `skill-map` #80, #78 — в T524, `app` #145, #144, #142 — в T525; `canvas` E36 не трогает;
- при выпуске `skill-map` выходит до `app`, `app` пинится на него и на новый выпуск `spec` с макетом E36.

**Общее для задач:**
- задача через репозитории (R166): `spec`, `skill-map`, `app`; `api` — только если найдена ошибка, и тогда правка в нём своей задачей; каждую задачу выполняет исполнитель оркестратора в контейнере своего репозитория, в клоне `.epics/e36/<repo>` на ветке `e36`; подмодуль `spec` клона для проверки — на клон `spec` (`git -C spec fetch /workspaces/.epics/e36/spec HEAD && git -C spec checkout --detach FETCH_HEAD`), ссылка подмодуля не коммитится; перед правкой — CLAUDE.md репозитория и правило части;
- исполнитель не коммитит и не ведёт учёт; [x], «Сделано», архив `docs/plan/E36.md` (первая сделанная задача заводит его по образцу `E35.md`), коммит путей задачи в её репозитории, коммит учёта в `spec` и push в `e36` — у сессии карты после «годится» автора; в коммит — только свои пути, без `add -A`, `stash`, `reset` и force push;
- интерфейс: без статичных панелей — списки и выбор за маленькими кнопками с поповерами; ничего не прыгает при изменении ширины; каждая загрузка — скелетон; каждое нажатие, что ждёт сервер, — крышка сразу и окно через 0,3 с (R168); всё о данных учеников сначала сверяется с `docs/privacy.md`;
- макет автор смотрит скриншотами, работу `app` — на стенде `xrepo serve --ai` из клона `spec` e36, с проходом по ширине;
- конец задачи — тест, который без правки падает, проверки по правилам репозитория, `xrepo test <repo> --epic e36`, `docs-check` (`docs-check-repo`), `/code-review high` по диффу клона, один раунд.

| Status | ID | Task | Who | Plan | Depends on |
|---|---|---|---|---|---|
| [ ] | T531 | `spec` и `app`: метки «Адаптивный» и «Эволюционирует» высотой с «1 класс»; значки меток на iPad рядом | Claude, проверяю я | — | — |
| [ ] | T522 | `spec`: макет «Прогресс» — неделя без нового, ошибка чтения, проигрывание, компьютер; Д317 и Д318 в макете | Claude, проверяю я | — | — |
| [ ] | T523 | `spec`: макет «Портрет» без письма — пять индикаторов, дни и минуты при коротком окне, без `previous`, ошибка | Claude, проверяю я | — | T522 |
| [ ] | T524 | `skill-map`: карта недели рядом с `<novatrail-skill-mosaic>`; рамка Д317 | Claude, проверяю я | да | T523 |
| [ ] | T525 | `app`: вкладка «Прогресс» — история, полоса недель, проигрывание, карта недели | Claude, проверяю я | да | T524 |
| [ ] | T526 | `app`: график «Освоено навыков» и что сделала цель | Claude, проверяю я | — | T525 |
| [ ] | T527 | `app`: вкладка «Портрет» — пять индикаторов | Claude, проверяю я | — | T526 |
| [ ] | T528 | `app`: Д317 в клетке и легенде карты, Д322 — крышка «Практиковать» на карте модуля | Claude | — | T527 |
| [ ] | T529 | `spec`: карточки `app` и `skill-map`, privacy и DPIA — по тому, что вышло | Claude | — | T528 |
| [ ] | T530 | Закрытие E36 с выпуском: стенд, гейт, ship и деплой по слову автора, архив, замер, входящие, промпт E37 | я + Claude | — | T529 |

#### T531. `spec` и `app`: метки «Адаптивный» и «Эволюционирует» высотой с «1 класс»; значки меток на iPad рядом

- **Цель:** заголовок курса на Home ровный: метки вида курса и выбор класса одной высоты, а значки меток в тесном ряду стоят рядом.
- **Сделать:** заливка меток «Адаптивный» (`data-kind="adaptive"`) и «Эволюционирует» (`data-kind="evolving"`) — той же высоты, что серая пилюля «1 класс» (`button.nt-grade-pill`), там, где они стоят рядом: на карточке Home и в заголовке курса; цель касания 44 остаётся. В тесном ряду (`[data-tight]`, значки без слов — iPad) значки стоят рядом, на обычном промежутке ряда: прозрачные поля по бокам кнопки, что дают ширину 44, не раздвигают их — поля перекрываются или уходят в отрицательные отступы. Сначала макет `draft/mockup/Main.dc.html` и его README (R148), затем `app` `src/theme/theme.css` по нему; `mockup-compare` сходится; проход по ширине — ничего не прыгает.
- **Как проверить:** `just docs-check` и тесты макета в `spec`; `xrepo test app --epic e36`; `just mockup-compare` против клона `spec`; скриншоты автору — iPad (значки) и компьютер (слова), до и после.
- **Разделы:** R148, R168; README макета — строки Home о метках вида и выборе класса.
- **Решено автором (2026-12-03):** задача — в начале E36; T522 уже шёл, T531 — сразу после него.

#### T522. `spec`: макет «Прогресс» — неделя без нового, ошибка чтения, проигрывание, компьютер; Д317 и Д318 в макете

- **Цель:** у каждого состояния вкладки «Прогресс», которое построит `app`, есть одобренный вид.
- **Сделать:** в `draft/mockup/CognitiveMap.dc.html` и README макета — неделя, в которой ничего не освоено («Ничего нового за неделю», без колец); ошибка чтения истории («Нет связи.», «Повторить»; шапка, полоса цели и «Дальше» стоят); проигрывание — остановка на последней неделе, пауза от касания ползунка или недели, `prefers-reduced-motion` без переходов, имя кнопки для экранного чтеца; вид на компьютере; карта недели и график — как их разделили `skill-map` и `app` (решение автора выше); Д317 — рамка клетки без оценки `#8E8E93` и строка таблицы контраста README; Д318 — «Начать новую задачу?» у «Практиковать» при открытой задаче и смена профиля, закрывающая открытую задачу, как в `app`.
- **Как проверить:** `just docs-check`; тесты макета; скриншоты состояний на iPad, телефоне и компьютере — автору (через контейнер `app`).
- **Разделы:** R182, R148, R168; `contracts/README.md` — «The history of the map»; README макета — строки `cog-progress*`; `run/DEBT.md` — Д317, Д318.
- **Риски:** README макета ссылается на строки `CognitiveMap.dc.html` по номерам — добавленные строки сдвигают их, ни одна проверка этого не ловит; сверить ссылки после правки.

#### T523. `spec`: макет «Портрет» без письма — пять индикаторов, дни и минуты при коротком окне, без `previous`, ошибка

- **Цель:** Портрет, каким его построит E36, нарисован и одобрен до кода.
- **Сделать:** в `CognitiveMap.dc.html` и README макета — Портрет без письма, его действий и книг: пять индикаторов на iPad, телефоне и компьютере; «дни в неделю» и «минуты в день» по `window_days` (правило выше), короткое окно, нет `previous`; скелетон; ошибка чтения; ребёнок видит те же индикаторы; состояния с письмом (`cog-portrait`, `-writing`, `-report`, `later-cog-portrait`, `later-cog-letter`) остаются и помечаются как E37.
- **Как проверить:** `just docs-check`; тесты макета; скриншоты автору.
- **Разделы:** R182; `contracts/README.md` — «The indicators»; `docs/privacy.md` — что видит ученик на когнитивной карте.
- **Не делать:** письма и его места: его нет в E36 (решение автора выше).

#### T524. `skill-map`: карта недели рядом с `<novatrail-skill-mosaic>`; рамка Д317

- **Цель:** `skill-map` рисует карту одной недели истории так, чтобы её взяли `app` и `site`.
- **Сделать:** новый элемент или режим рядом с `<novatrail-skill-mosaic>` — строка на область, её номер в цели или буква, счёт на той неделе и клетки в состоянии той недели по правилу состояний и `mosaicCounts`, освоенные за неделю — в кольце; строка нажимается, выбор — событием, которое обрабатывает `app`; скелетон; доступность и forced colors; демо-состояния; рамка клетки без оценки `#8E8E93` (Д317) в мозаике; документы `skill-map`; dependabot #80 и #78 — своим подписанным коммитом.
- **Решить при планировании:** отдельный элемент или атрибут мозаики; входы — неделя `GetMapHistory` и предыдущая неделя для колец, или готовый список освоенных за неделю.
- **Как проверить:** `xrepo test skill-map --epic e36`; демо-состояния скриншотами автору.
- **Разделы:** R182; карточка `skill-map` в `docs/architecture.md`; `contracts/README.md` — «The history of the map»; `docs/architecture.md` репозитория `skill-map` — отложенная там карта недели (weekly view).

#### T525. `app`: вкладка «Прогресс» — история, полоса недель, проигрывание, карта недели

- **Цель:** ученик видит, как его карта росла неделя за неделей.
- **Сделать:** вкладка «Прогресс» открыта; `GetMapHistory` по действию ученика, с поясом карты и запасным UTC (`src/cognitive/read.ts`); полоса недель — «Проиграть по неделям» и «Пауза», неделя назад и вперёд, ползунок двенадцати недель с номерами, что дала неделя; карта недели из `skill-map` (T524), строка области выбирает её на графике; скелетон, пустое состояние (одна неделя истории — «Истории пока нет», «Открыть Навыки»), ошибка с «Повторить»; iPad, телефон, компьютер; слова i18n; `mockup-compare` состояний `cog-progress*`; документы `app`; dependabot #145, #144 и #142 — своим подписанным коммитом.
- **Решить при планировании:** когда читать историю — при открытии вкладки или заранее; что вкладка хранит между переключениями.
- **Как проверить:** `xrepo test app --epic e36`; `just mockup-compare` против клона `spec`; стенд `xrepo serve --ai` — сначала проверить вживую, что `api` v0.1.92 отдаёт историю и индикаторы, затем автор смотрит «Прогресс»; проход по ширине.
- **Разделы:** R182, R168; карточка `app` в `docs/architecture.md`; `contracts/README.md` — «The cognitive map», «The history of the map».

#### T526. `app`: график «Освоено навыков» и что сделала цель

- **Цель:** на графике видно, сколько освоено по всей карте и по области и что изменилось с тех пор, как появилась цель.
- **Сделать:** график «Освоено навыков» — вся карта чёрным, выбранная область синим, остальные серым; пункты цели с номерами на неделе, когда их поставили, по `goal_items`, пункты одной недели — одной меткой; выбранная неделя пунктиром с двумя точками; счёт недели под графиком; строка «что сделала цель» для пункта-области («в цели с …: +N навыков. За M недель до того — +K»); телефон — 334 × 196; доступное описание графика; `mockup-compare`.
- **Как проверить:** `xrepo test app --epic e36`; `mockup-compare`; стенд — автор.
- **Разделы:** R182; `contracts/README.md` — «The history of the map»; README макета — `cog-progress`, `cog-progress-week`.

#### T527. `app`: вкладка «Портрет» — пять индикаторов

- **Цель:** ученик, ребёнок тоже, и взрослый видят пять индикаторов за 28 дней.
- **Сделать:** вкладка «Портрет» открыта; `GetIndicators` по действию ученика, с поясом карты и запасным UTC; «Освоено навыков» (тот же счёт, что «+N за месяц» карты), «Верно с первой попытки», «Понадобилась подсказка», «Практика» — дни в неделю и минуты в день (правило выше), «Пора повторить» и самое давнее; у каждого — значение, спарклайн по `weeks`, изменение за месяц от `previous`; короткое окно, нет `previous`; без серий, норм, напоминаний и сравнений; скелетон, ошибка; iPad, телефон, компьютер; i18n; `mockup-compare` состояний Портрета без письма; документы `app`.
- **Как проверить:** `xrepo test app --epic e36`; `mockup-compare`; стенд — автор; проход по ширине.
- **Разделы:** R182; `contracts/README.md` — «The indicators»; `docs/privacy.md` — что видит ученик на когнитивной карте, без давления в числах.
- **Не делать:** письма, «Обновить», книг — E37.

#### T528. `app`: Д317 в клетке и легенде карты, Д322 — крышка «Практиковать» на карте модуля

- **Цель:** клетка без оценки различима, а «Практиковать» на карте модуля не ждёт молча.
- **Сделать:** Д317 — рамка `#8E8E93` в легенде когнитивной карты и везде, где `app` рисует клетку без оценки сам, вместе с `skill-map` (T524) и макетом (T522); Д322 — «Практиковать» в `SkillMapScreen` берёт крышку сразу и окно через 0,3 с, как когнитивная карта; тесты.
- **Как проверить:** `xrepo test app --epic e36`; `mockup-compare`.
- **Разделы:** R168; `run/DEBT.md` — Д317, Д322.

#### T529. `spec`: карточки `app` и `skill-map`, privacy и DPIA — по тому, что вышло

- **Цель:** документы `spec` описывают то, что E36 построил.
- **Сделать:** карточки `app` и `skill-map` в `docs/architecture.md` — что делают и что ещё решить (Прогресс и Портрет решены, письмо — E37); privacy и DPIA — сверить с тем, что видит ребёнок и взрослый, менять только если разошлось; строки Д317, Д318 и Д322 из `run/DEBT.md` убрать; строку E37 в `run/EPICS.md` дополнить тем, что E36 оставил.
- **Как проверить:** `just docs-check`.
- **Разделы:** R182; карточки `app` и `skill-map`; `docs/privacy.md`; `docs/dpia.md`.

#### T530. Закрытие E36 с выпуском: стенд, гейт, ship и деплой по слову автора, архив, замер, входящие, промпт E37

- **Цель:** E36 в проде и в архиве, E37 готов к разбиению.
- **Сделать:** стенд целиком `xrepo serve --ai` — автор смотрит Прогресс и Портрет; `xrepo gate --epic e36`; до ship — то, что гейт не ловит: полный `just mockup-compare` в `app`, `docs-check-repo` на новом теге, SonarCloud по `api/issues/search?pullRequest=N`; по слову автора — `xrepo ship e36` (`spec`, `skill-map`, `app`) и деплой через `infra`; описание и таблица — в `docs/plan/E36.md`, таблица 1 называет E36 последним сделанным; замер `just tokens-report --since 2026-12-03T17:04 --project=-workspaces-spec --row` — строкой measurements; `just inbox`, по строке — вопрос автору; промпт E37 по образцу промпта E36.
- **Как проверить:** зелёные проверки PR и Deploy, `site-check`; `just docs-check`.
- **Мой шаг:** слово на ship и деплой; проверка на стенде.
