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

## Table 1. Current epic — E46. Lessons of a module, refined

The last done epic is E45, [docs/plan/E45.md](docs/plan/E45.md).

**Эпик E46.** Доработка уроков модуля: урок по этапам на листе (E40), его этапы, виджеты, проверка, подсказки, шкатулка и место уроков на Home и на странице модуля. Задачи автор добавляет по одной, по ходу эпика: новая — следующей строкой таблицы и своим телом ниже.

**Общее для задач:**
- E40 и E45 ещё не выпущены, и уроки проверяются на их стенде, поэтому E46 идёт на ветке `e40` в клонах `.epics/e40/<repo>`, а выпускается одним `xrepo ship` вместе с ними; репозиторий, которого там нет, добавляет `xrepo up e40 <repo>`; план и учёт эпика ведутся только в клоне `.epics/e40/spec`;
- тело задачи говорит, что в уроке не так или чего не хватает (экран, этап, шаги, что ожидалось); ошибка до правки воспроизводится — на стенде или тестом, который без правки падает;
- одна задача — одна сессия и один коммит в `e40` каждого тронутого репозитория, с `-s`; в `spec` в тот же коммит входит учёт задачи: `[x]`, «Сделано», архив `docs/plan/E46.md` (первая сделанная задача заводит его по образцу `E45.md`); коммитятся пути задачи, без `add -A`, `stash`, `reset` и force push; push в `e40` — сразу после коммита;
- правка дизайна — сначала состояние `draft/mockup`, которое одобрил автор, затем код; урок — данные модуля, не код: что меняет его содержание, правится в `lessons/` модуля в `modules` по формату;
- шаг урока либо детерминирован — тапы, выборы и штрих пером на слове вопроса, который выбирает слово под маркер, — и вердикт выносит программа сразу, без модели; либо его ответ — рисунок, и его проверяет только ИИ; рисунка пера на частях виджета программа не читает, перо на каждом шаге — ещё и черновик; одиночный выбор — касание, без «Дальше» по касанию; сложный компонент урока — вид виджета с ручками MCP, одной панелью на листе;
- задача с кодом кончается быстрыми проверками (`xrepo test <repo> --epic e40`), `docs-check` (`docs-check-repo`) и `/code-review high` по диффу, в один раунд; полные наборы и браузеры проверяет гейт `xrepo gate --epic e40` при закрытии эпика; выпуск и деплой — только по слову автора;
- в интерфейсе каждая загрузка показывает скелетон, каждое нажатие, которое ждёт сервер, сразу показывает крышку (R168), и ничего не прыгает при изменении ширины;
- отчёт задачи кончается промптом следующей сессии: что прочитать, ветка и клоны, что сделано и что дальше.

| Status | ID | Task | Who | Plan | Depends on |
|---|---|---|---|---|---|
| [x] | T626 | `spec`, `app`: этапы урока по этапам открываются по порядку — пройденные и достигнутый заново, следующие под замком; раньше открывался любой | Claude | — | — |
| [ ] | T627 | `spec`, `app`, по ответам и другие: вопросы автора по интерфейсу урока — по одному, на стенде; каждый объясняется, а что не так, правится | я + Claude | — | — |
| [x] | T628 | `spec`, `widgets`, `app`, `modules`: шаг урока скрывает часть виджета — в «Ключе» таблица признаков только на шаге 4, а не с шага 1 | Claude | да | — |
| [x] | T629 | `spec`, `canvas`: зачёркивание карточки читается как зачёркивание её группы — шаг 2 «Ключа» не пройти | Claude | да | — |
| [x] | T630 | `spec`, `canvas`, `app`, `modules`: шаг 1 «Ключа» — любая отметка пером на слове вопроса отмечает его, и слово загорается сразу; подчёркивание первокласснику не даётся | Claude | да | — |
| [x] | T631 | `spec`, `canvas`, `app`: при переходе к следующему шагу этапа штрихи на словах вопроса уходят, слова остаются под маркером; пометки на частях виджета остаются | Claude | да | T630 |
| [x] | T632 | `spec`, `canvas`, `app`, `modules`, `module-kit`: правило уроков — шаг детерминирован или его проверяет только ИИ; шаги 2 и 3 «Ключа» — тап убирает карточку, «Проверить» судит программа, оставшуюся она обводит сама | Claude | да | — |
| [ ] | T633 | `spec`, `canvas`, `app`, `modules`: шаг 4 «Ключа» — ✓ и ✗ в клетках таблицы тапом по кругу, без чтения пера | Claude | — | T632 |
| [ ] | T634 | `spec`, `canvas`, `app`, `modules`: «Развилка» — тап кладёт кольцо на карточку; шаг 1 «Шкатулки» — тап убирает, как в «Ключе» | Claude | — | T632 |
| [ ] | T635 | `spec`, `canvas`, `module-kit`: чтение рисунка пера на частях виджета уходит из уроков — остаётся только отметка слова | Claude | — | T633, T634 |
| [ ] | T636 | `spec`: бриф и макет урока `patterns` и строка E38 — по правилу уроков, шаги-отборы тапом | Claude | — | T632 |
| [x] | T637 | `spec`: место ошибки — маркер под строкой, по нажатию окошко с лестницей подсказки; макет, R82, контракт | Claude | да | — |
| [ ] | T638 | `canvas`, `app`, `api`, `learner-model`, `spec`: маркер строки и окошко-лестница в коде; рамка ошибки задачи модуля доходит до листа | Claude | да | T637 |
| [ ] | T639 | `spec`: задача модуля с вариантами — после ошибки одна попытка, и она последняя; неверный вариант убран, остальные перемешаны и синие; вторая ошибка закрывает задачу до следующего раза; макет, решения, контракт | Claude | да | T637 |
| [ ] | T640 | `canvas`, `app`, `api`, `learner-model`, `spec`: последняя попытка задачи с вариантами в коде | Claude | да | T638, T639 |

#### T627. Вопросы автора по интерфейсу урока

- **Цель:** автор смотрит урок по этапам на стенде `e40` (`xrepo serve --ai`) и задаёт вопросы по его интерфейсу — по одному, по ходу сессии: почему экран, этап, виджет, подсказка или шкатулка выглядят или ведут себя так. Ответ на каждый — по коду, макету `draft/mockup` и решениям, с тем, что выбор даёт и что потерял бы другой; где интерфейс расходится с ними или с ожиданием автора — правка.
- **Сделать:** на каждый вопрос: показать, где это задано (файл, состояние макета, решение) и почему, простыми словами; если автор решил менять — правка в этой же задаче, когда она мала (одна правка кода с тестом, дизайн — сначала состояние макета, которое автор одобрил; содержание урока — `lessons/` модуля в `modules`); большая — строкой следующей задачи E46 с её телом, вопрос без ответа — строкой `run/QUESTIONS.md`. Решение, которое меняется, переписывается в своём месте (`docs/decisions.md` того репозитория, карточка в `docs/architecture.md`). «Сделано» — перечень вопросов: ответ одной фразой и что поправлено или куда ушло.
- **Не делать:** правок без слова автора; переделки урока целиком; выпуска и деплоя.
- **Как проверить:** по каждой правке — быстрые проверки тронутого репозитория (`xrepo test <repo> --epic e40`), `mockup-test` для макета, `docs-check` (`docs-check-repo`); стенд — автор. `/code-review high` по диффу задачи в конце, один раунд, если правки не малые.
- **Разделы:** бриф `draft/interactive-lesson/README.md`; состояния урока в `draft/mockup/README.md`; R189 и решения урока по этапам в `docs/decisions.md` `spec` и `app`; карточка `app` в `docs/architecture.md`.
- **Решено автором (2026-12-10):** 1) таблица признаков в «Ключе» видна с шага 1 — расхождение данных урока с брифом (одна сцена `key` на четыре шага); автор выбрал поле вида шага в формате, скрывающее часть виджета, — задача T628. 2) шаг 1 «Ключа» («подчеркни два признака») не работает: первоклассник отмечает как угодно, а что отмечать нужно текст, неочевидно; из пяти прототипов (https://claude.ai/artifact/EwgibbVRddb1Y31fJN5Z3p, исходник `.epics/e40/.stand/walk/t627/key-step1.html`) автор выбрал «мягкое перо» — задача T630. 3) на шаге 2 «Ключа» штрихи шага 1 по словам вопроса закрывают вопрос: внутри этапа пометки остаются от шага к шагу, как записано в брифе. Автор выбрал: при переходе к следующему шагу штрихи на словах уходят, а слова остаются под маркером; зачёркивания карточек остаются до конца этапа — задача T631.

#### T633. Клетки таблицы «Ключа» тапом

- **Цель:** на шаге 4 «Ключа» ребёнок ставит ✓ или ✗ пером в 10 клетках, и программа отличает ✓ от ✗ по числу штрихов — рисунок, которого по правилу T632 программа не читает. Автор выбрал (2026-12-10): тап по клетке по кругу — пусто → ✓ → ✗ → пусто.
- **Сделать:** формат — тап в клетке даёт `tick`, затем `cross`, затем снимает; `canvas` — круг меток программы в клетке, ✓ и ✗ рисует программа; `modules` — шаг 4 по полю тапа; макет `signs-key-4-*` на одобрение автора, бриф; тесты.
- **Не делать:** чтения ✓ и ✗ пером; выпуска.
- **Как проверить:** `xrepo test canvas|app --epic e40`, `format-check`, `mockup-test`, `docs-check`, `docs-check-repo`; стенд скриптом: таблица заполняется тапами, неверная клетка в кольце, пустая — «Some cells are still empty». `/code-review high`.
- **Разделы:** R189; формат — шаги урока; R95 `canvas`; бриф; `attributes.yaml`.

#### T634. «Развилка» и «Шкатулка» тапом

- **Цель:** в «Развилке» ребёнок обводит пером каждую карточку с пятнами и двумя глазами, в шаге 1 «Шкатулки» зачёркивает не-Бипов и обводит Бипа — программа читает рисунок. Автор выбрал (2026-12-10): в «Развилке» тап кладёт кольцо программы на карточку, второй снимает, выбрать можно несколько, ловушка C остаётся; в «Шкатулке» — как в «Ключе» (T632): тап убирает, оставшуюся C программа обводит сама.
- **Сделать:** формат — тап, кладущий `loop`; `canvas` — кольцо программы по тапу; `modules` — шаги по полю тапа; макет `signs-fork-*` и `signs-box-*` на одобрение автора, бриф; тесты.
- **Не делать:** выпуска.
- **Как проверить:** как T633; стенд: «Развилка» — тап по C даёт ловушку, A и B — «Верно»; «Шкатулка» — тапы по A, B, D, E — «Верно» и кольцо на C. `/code-review high`.
- **Разделы:** R189; формат; R95 `canvas`; бриф; `attributes.yaml`.

#### T635. Чтение рисунка пера на частях уходит из уроков

- **Цель:** после T632–T634 ни один шаг урока не ждёт рисунка на частях виджета, а читатель штрихов (петля, зачёркивание, ✓, ✗, черта в промежутке) остаётся в формате, векторах, `canvas` и макете. Остаётся только отметка слова штрихом (T630, T631).
- **Сделать:** формат — раздел чтения меток сводится к правилу слова, векторы `vectors/marks/` частей и `mark-vector.schema.json` — по нему; `tools/format-check/marks.mjs`; `canvas` `src/core/places.ts` и его тесты; копия читателя в `Lesson.dc.html`; `module-kit` — копия схемы; R189, R95; Д351, Д352, Д354 — закрыть или переписать.
- **Не делать:** правила слова; выпуска.
- **Как проверить:** `xrepo test canvas --epic e40` (и браузеры по `places`), `format-check`, `mockup-test`, `docs-check`, `docs-check-repo`; стенд — урок проходится целиком. `/code-review high`.
- **Разделы:** формат — чтение меток; R189; R95 `canvas`; `run/DEBT.md` Д351–Д354.

#### T636. Урок `patterns` по правилу уроков

- **Цель:** бриф и макет урока `patterns` (`draft/lesson-patterns/`, эпик E38) ведут ребёнка пером: обвести повторяющуюся часть, черта в промежутке, обвести бусину коробки — рисунок, который программа по правилу T632 не читает.
- **Сделать:** бриф и макет: часть — тап по каждой бусине, соседние выбранные — одним кольцом; промежуток — тап ставит и снимает черту; бусина коробки — тап, одиночный выбор, вердикт сразу; «Развилка» и «Шкатулка» — теми же приёмами; что `line` и `canvas` для этого должны — в бриф; строка E38 в `run/EPICS.md` («the marks read on the device»). Состояния — на одобрение автора.
- **Не делать:** кода; выпуска.
- **Как проверить:** `mockup-test`, `docs-check`.
- **Разделы:** `draft/lesson-patterns/README.md`; R189; строка E38.

#### T638. Маркер строки и окошко-лестница в коде

- **Цель:** то, что T637 решил и макет показал, работает на стенде: на задаче с бумаги и на задаче модуля, в уроке тоже, после «Пока нет» в режиме «Показать где» под строкой первой ошибки лежит маркер, нажатие открывает окошко с лестницей.
- **Сделать:** `canvas` — пометка «маркер строки» (`LineMarkerMark`) на слое тьютора вместо волнистой линии, строка по штрихам полосы рамки, касание без штриха (`markpress`) и переменная `--novatrail-canvas-line-marker` вместо `--novatrail-canvas-wavy`; прямоугольник картинки штрихов задачи модуля на листе, чтобы рамку модели можно было наложить (единственное, чего нет в типах `canvas` после T637); `app` — рамка задачи модуля переводится на лист, окошко у маркера с «Объясни иначе» и «Ещё подсказка», в ожидании слов — знак «Наставник пишет…», без скелетона и крышки; слова ступени в режиме «Показать где» запрашиваются сразу после «Пока нет», и неверный вариант в уроке шлёт штрихи листа; `api` — `MARK_KIND_LINE_MARKER` вместо волнистой линии и рамки, `RaiseRung` (отказ `CAUSE_NOT_CURRENT` с `current_rung`) и счётчик ступеней по кнопке в evidence, а `learner-model` — его поле в evidence попытки, «Показать где» по умолчанию у каждого профиля, детского и взрослого, где `api` даёт другое; тесты каждого. Планирование может разбить задачу по репозиториям.
- **Не делать:** выпуска.
- **Как проверить:** `xrepo test canvas|app|api --epic e40`, `docs-check`, `docs-check-repo`; стенд `--ai` скриптом: задача модуля с ошибкой в первой строке → «Пока нет» → маркер под строкой → окошко → «Ещё подсказка» до третьей ступени; то же на задаче с бумаги. `/code-review high`.
- **Разделы:** T637; R82; R168; `src/paper/Solve.tsx`, `src/paper/moduleTask.ts` `app`; слой тьютора `canvas`.

#### T639. Задача с вариантами: последняя попытка — макет и решения

- **Цель:** ребёнок, ошибившись в задаче с вариантами, перестаёт тыкать все варианты подряд: сейчас неверный зачёркивается, остальные по-прежнему нажимаются, повтор ничего не стоит, и перебор гарантированно даёт «Верно» и решённую задачу (цена правила «освоено по задачам» в его решении).
- **Решено автором (2026-12-11):** вариант A — после первой ошибки одна попытка, и она последняя; вид — вариант 3 холста https://claude.ai/artifact/E5vF4sNfyymv4b71zPNCAy («Ошибка убрана, попытка синяя»): неверный вариант исчезает из полосы и остаётся в панели «Пока нет» зачёркнутым чипом «Убран ответ …»; оставшиеся перемешаны, каждый белый с кольцом `#0071E3` и текстом `#0058B8`, полоса `#EEF4FF`, над ними две точки (использованная оранжевая `#FF9500`, оставшаяся — кольцо `#0071E3`) и «Ещё одна попытка — последняя»; в панели вопрос ступени и «Подсказка». Вторая ошибка: все варианты на 0,4, второй неверный зачёркнут оранжевым, точки серые, «Попытки закончились»; панель «Пока не получилось — эта задача вернётся позже», кнопка «Следующая задача»; ключ не показывается. Верный ответ второй попыткой — «Верно», как сейчас.
- **Сделать:** макет — состояния `module-task-option-wrong`, `module-task-option-correct`, `module-choice-wrong`, новое состояние второй ошибки, и `signs-solo-wrong` урока, если правило идёт и в урок, на одобрение автора; решения и `docs/concepts.md`: попытки задачи с вариантами, лестница подсказок на ней, исход попытки, закрытой второй ошибкой, и её возврат; контракт — причина закрытия попытки в `attempt.proto`, если нужна.
- **Решить при планировании:** какие задачи — только те, где каждая ячейка — выбор касанием, или и смешанные; при двух вариантах повтора нет (вторая попытка выигрывала бы наверняка); исход попытки — новый («попытки закончились») или «оставлена» с ошибками, и что это для `learner-model` (неудача); как задача возвращается — `engine` снова даёт её позже, когда; задача урока и шаги-развилки урока — в правиле или нет (рекомендация: задача урока да, развилка нет — она учит, а не проверяет); категория `adult` — то же правило (рекомендация: да); «Подсказка» до ошибки и «объясни иначе» не меняются; с четвёртой ошибки «позвать взрослого» на таких задачах не наступает.
- **Не делать:** кода; выпуска.
- **Как проверить:** `mockup-test`, `buf lint` и `buf breaking` по правилу `contracts`, если тронут, `docs-check`; `/code-review high`.
- **Разделы:** T637 — строится на его тексте: R82 и R69, `attempt.proto` (`RaiseRung`, маркер строки), состояния «Пока нет» задачи модуля и `signs-solo-wrong`; R82; правило «освоено по задачам» и его цена; лестница подсказок и исходы попытки в `docs/concepts.md`; карточки `canvas`, `app`, `api`, `engine`, `learner-model`; `draft/mockup/README.md`; `contracts/novatrail/api/v1/attempt.proto`.

#### T640. Последняя попытка задачи с вариантами в коде

- **Цель:** то, что T639 решил и макет показал, работает на стенде: задача модуля с вариантами после первой ошибки даёт одну последнюю попытку, после второй закрывается до следующего раза.
- **Сделать:** `canvas` — полоса вариантов: неверный убран, остальные перемешаны и в цвете последней попытки, после второй ошибки ни один не нажимается; `app` — панель «Пока нет» с убранным ответом и точками попыток, панель «Пока не получилось» и «Следующая задача», крышка на каждом нажатии (R168), без прыжков по ширине; `api` — вторая ошибка закрывает попытку с исходом T639, ключ не уходит на устройство, задача возвращается по T639; `learner-model` — исход, если T639 его ввёл; тесты каждого.
- **Не делать:** выпуска.
- **Как проверить:** `xrepo test canvas|app|api|learner-model --epic e40`, `docs-check`, `docs-check-repo`; стенд `--ai` скриптом: задача с вариантами → неверный → полоса синяя без него → неверный → «Пока не получилось», ключа нет в ответах `api`; верный второй попыткой → «Верно». `/code-review high`.
- **Разделы:** T639; R82; R168; полоса вариантов `canvas`; `src/paper/Solve.tsx`, `src/paper/moduleTask.ts` `app`; закрытие попытки `api`.
