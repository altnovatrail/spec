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
  - *A task across repositories* (R166): a task of table 1 that names its repositories, with no row of COORDINATION.md; one branch, the epic's name, in each, all the code there. One session in the orchestrator's container, `.devcontainer/orchestrator/`, works in the clones `.epics/<epic>/<repo>`, which every container mounts at `/workspaces/.epics`; the host's clones stay on `main`. `xrepo up <epic> <repos…>` makes the clones, `spec` among them, and wires them to that one `spec` and to each other outside git; `xrepo test` runs a repository's quick checks in its container (R156); `xrepo serve` is the stand of `api`, `app` and `canvas`, where the author checks the change by hand. Each finished change is committed and pushed — a branch's push runs no CI. Then `xrepo gate`: the full CI of each touched repository in its container, with the coverage of the changed lines (R48). After the author's «да», `xrepo ship`: the pull requests by the graph of dependencies, side by side where none waits for another, each merged on green checks and released, one round of CI each; `spec` first where the epic changed what its release gives the others — the dependents' pins moved to its release —, else last, pinned by none, after a planned stop for the epic's bookkeeping, which then goes in its pull request (`--spec first|last` over it); `infra` last where the change reaches the deployment, before `spec` last. `xrepo down` ends it. A design change is first a state of `draft/mockup`, approved by the author (R148). A task of one of those repositories runs beside it on the host's clone, but none of spec, whose folder the orchestrator's window opens; `xrepo sync` merges `main` into the epic's branch.
- **A done epic** goes to `docs/plan/<epic>.md` (R59 canvas-api): bodies and gist sentences are there already (rule 9); move its description and table of tasks verbatim; questions and debt stay in `run/`; measure — `just tokens-report --since <first day of the epic> --row` — as a row of measurements 1.9 (R145); table 1 names it as the last done epic. Never read an archive whole: take the task cited.
- **DPIA** ([docs/dpia.md](docs/dpia.md), R129): a task that changes what it rests on — a kind of data or retention, a provider or processor, an AI capability or route, opening an age, a country or a feature to children — reviews it; its «Сделано» names the review, the DPIA's log the version. Also before the beta, before the public launch and at least yearly.
- **Token savings** (R145): the limits of `docs-check` — [tools/docs-check/budgets.json](tools/docs-check/budgets.json), a raise shows in review, and only for one topic all in force: a section or entry over its limit is first split by topic and loses what it retells; measure at an epic's archive and monthly (`just inbox` reminds, rule 13); a task of analysis goes to `run/TASKS.md` by the threshold of R145, and its planning decides whether it needs an epic; baselines, dates, last analysis — measurements 1.9.

## Table 1. Current epic — E56. Open questions and technical debt

The last done epic is E54, [docs/plan/E54.md](docs/plan/E54.md).

**Эпик E56, открытые вопросы и техдолг.** После E54 в таблице 3 `spec` 11 вопросов к автору, в таблице 4 — 113 строк долга, вне эпика — 14 задач; часть строк уже закрыта другими репозиториями, а таблица этого не знает. Эпик сверяет строки с кодом, получает ответы автора и делает то, что можно сделать сейчас: то, что видит ребёнок, — первым, затем отгрузка и проверки, затем долги репозиториев.

**Решено автором (2026-12-22):** эпик об открытых вопросах и техдолге, ветка `e56`; описания эпиков таблицы 2 приведены к нынешнему состоянию — E5, E8, E17, — и в неё добавлен E57, второй предмет.

**Решено автором (2026-12-22):** эпик делает по максимуму — все открытые вопросы и весь техдолг, которые можно сделать сейчас, во всех репозиториях, а не только в таблицах `spec`.

**Что значит «сейчас»** (рекомендация, автор может поменять):
- «при следующем изменении этого места», «своей задачей», «с переходом на тег» — берём: этот эпик и есть такой случай;
- «когда попросит урок», «когда понадобится классу старше» — не берём: делать пришлось бы наугад; больше всего таких строк у `widgets`;
- ждёт не нас — первого ребёнка вне семьи, юриста, 100 учеников, стадий 3–4 — остаётся со сроком, но что можно подготовить заранее, готовим;
- нужны руки автора — устройства, настройки GitHub, bestpractices.dev, вход в прод — одним списком автору, чтобы сделать за один раз;
- нужны деньги — платные прогоны моделей, Д265 и Д280 «до 2027-01-17» среди них, — одним вопросом с общей ценой.

**Решено при разбиении** (рекомендации, автор может поменять):
- сначала сверка (T902) и ответы автора (T903): остальные задачи берут из своих строк только то, что после них открыто; строка, закрытая сверкой, из задачи уходит;
- В93 — вариант 2, В94 — А, В95 — А, В92 — 1, как рекомендует таблица 3; автор подтверждает их в T903, до того T904–T907 не начинаются;
- долги и вопросы других репозиториев — около 200 строк долга в их `run/DEBT.md` и строки их `run/QUESTIONS.md` — берёт задача своего репозитория, T910–T914 и T916; строку закрывает она же, в таблице того репозитория;
- объём задач репозиториев до сверки не известен: T902 делит задачу больше одного ревью и добавляет новые в таблицу 1;
- формат и выгрузка меняются в одной новой линии `spec` — T906 и T907 вместе, один выпуск, один переход модулей.

**Общее для задач:**
- задача через репозитории (R166): ветка `e56`, клоны — `xrepo up e56 <репозитории>`; учёт — в клоне `spec`; `/workspaces/spec` после каждого push — `git pull --ff-only`;
- одна задача — один коммит `-s` в каждом тронутом репозитории, учёт задачи в том же коммите `spec`; закрытая строка удаляется, «Сделано» её называет; архив `docs/plan/E56.md` заводит первая сделанная задача;
- pull request, выпуски и деплой — только T915;
- отчёт задачи кончается промптом следующей сессии.

| Status | ID | Task | Who | Plan | Depends on |
|---|---|---|---|---|---|
| [ ] | T902 | `spec`: сверка таблицы 4, задач вне эпика и открытых вопросов с кодом репозиториев | Claude, проверяю я | — | — |
| [ ] | T903 | Ответы автора: таблица 3 и реестры О-, П-, Т- | я + Claude | да | T902 |
| [ ] | T904 | `api`, `app`: задача с пятью числами проверяется нажатием, когда лист читать нельзя | Claude, проверяю я | да | T903 |
| [ ] | T905 | `api`: вводная фраза перед «случаем попроще» | Claude | — | T903 |
| [ ] | T906 | `spec`, `canvas`, `module-kit`, `modules`: цель касания на телефоне — новая версия формата | Claude | да | T903 |
| [ ] | T907 | `spec`, `api`, `app`: следующая версия выгрузки — деактивация и взрослый режим | Claude | да | T903 |
| [ ] | T908 | `spec`: долги `xrepo` — гейт, пины, отгрузка | Claude | да | T902 |
| [ ] | T909 | `spec`: `docs-check`, проверка формата, тесты макета, отставшие тексты | Claude | — | T902 |
| [ ] | T910 | `app`: долги экранов | Claude | — | T902 |
| [ ] | T911 | `api`, `spec`: отказы контракта, открытые попытки страницы, мёртвая схема | Claude | да | T902 |
| [ ] | T912 | `tutor`: режим отладки, журналы прогонов, формат открытых видов | Claude | — | T902 |
| [ ] | T913 | `learner-model`, `engine`, `sim`: «освоено» по всем решённым задачам, гейт `sim` | Claude | да | T902 |
| [ ] | T914 | `widgets`, `picture-kit`, `canvas`, `modules`: дубль вариантов, чёрное ребро, части видов | Claude | да | T902 |
| [ ] | T916 | `infra`, `.github`, `skill-map`, `module-kit`: их долги, что можно сделать сейчас | Claude | да | T902 |
| [ ] | T915 | Закрытие эпика: гейт, отгрузка, деплой, учёт, замер | я + Claude | — | T904–T914, T916 |

#### T902. `spec`: сверка таблицы 4, задач вне эпика и открытых вопросов с кодом репозиториев

- **Цель:** каждая строка `run/DEBT.md`, `run/TASKS.md` и открытых реестров О-, П-, Т- говорит только то, что ещё открыто, и у каждого долга и вопроса всех репозиториев есть место: задача этого эпика или причина, почему не сейчас.
- **Почему:** выборочная сверка 2026-12-22 по `main` на GitHub нашла устаревшее: группа `shared-workflows` (Д88) есть в `dependabot.yml` всех 13 проверенных репозиториев; `CLAUDE_CODE_PLUGIN_DIRS` (Д248) — у всех шести Go-репозиториев; `.github` в `release.yml` (Д334) отстаёт только у `engine`, `learner-model`, `skill-map`; Д297 называет `exportv4`, а в `types/` уже `exportv13`.
- **Сделать:**
  - читающие агенты по группам репозиториев, каждый — JSON правок с доказательством (файл и коммит); закрытия перепроверяет сама сессия;
  - строку `spec`, закрытую целиком, удалить, закрытую частью — урезать;
  - таблицы 3 и 4 других репозиториев прочитать целиком; каждую строку всех репозиториев разложить по «Что значит «сейчас»» эпика: в задачу, автору руками, на деньги, ждёт, уже сделана;
  - строки «сейчас» вписать номерами в тела T904–T914 и T916; задачу больше одного ревью разделить;
  - два списка автору: что сделать руками за один раз и что стоит денег, с ценой;
  - 14 задач `run/TASKS.md`: взятая эпиком остаётся там до «Сделано», сделанная или ненужная — закрыть;
- **Не делать:** код и таблицы других репозиториев не менять: строку закрывает задача её репозитория.
- **Как проверить:** `just docs-check`; список закрытых строк с доказательствами — автору.
- **Разделы:** `run/DEBT.md`; `run/TASKS.md`; `run/INBOX.md`; `docs/product.md`, `docs/privacy.md`, `docs/repositories.md` — открытые вопросы.

#### T903. Ответы автора: таблица 3 и реестры О-, П-, Т-

- **Цель:** у каждого вопроса, который можно решить сейчас, в `spec` и в других репозиториях, есть ответ автора, записанный там, где он действует.
- **Сделать:** вопросы — автору по-русски, простыми словами, по несколько за раз, с вариантами и рекомендацией:
  - В92–В95 — от них зависят T904–T907;
  - В83–В89 — решено исполнителем по рекомендации, автору осталось подтвердить: одним списком;
  - реестры: Т-42 — тетрадь и шаги решения в формате, которые никто не рисует; Т-38 — `just inbox` и ветки эпиков; О-26 — лестница подсказок при закрытой панели; П-26 — жалоба от самого ученика; О-2 — десятичная запятая; О-28, О-29, О-32 — обновление класса курса. О-1 — в эпике E57;
  - таблицы 3 других репозиториев: строки, которые T902 назвала открытыми; «решено исполнителем» — одним списком на подтверждение;
  - платные прогоны и ручные шаги — списками из T902;
  - ответ — решение, документ или строка долга; строка вопроса удаляется.
- **Не делать:** вопросы, которые ждут юриста, денег или стадий 3–4, не поднимать: О-5, О-14, О-15, П-5, П-13, П-28, П-30, П-39, Т-13, Т-25, Т-41.
- **Мой шаг:** ответить.
- **Как проверить:** `just docs-check`; в таблице 3 нет отвеченных строк.
- **Разделы:** `run/QUESTIONS.md`; открытые вопросы `docs/product.md`, `docs/privacy.md`, `docs/repositories.md`.

#### T904. `api`, `app`: задача с пятью числами проверяется нажатием, когда лист читать нельзя

- **Цель:** ребёнок до 13 лет без ИИ решает весь курс: в темах `digits`, `figure-counting`, `shape-sums`, `ages` и `posts-and-gaps` 2 класса у него есть задачи.
- **Почему:** В93, вариант 2: `api` даёт такому ребёнку только задачи `choice`; нажатие откроет 394 задачи 2 класса и 316 задач 1 класса.
- **Сделать:** `api` — задача с ответом-числом и пятью вариантами допускается к выдаче и проверяется по нажатому варианту, когда чтение листа не допущено; вердикт и ловушки — программой, как сейчас; `app` — кнопки вариантов принимают ответ в этом случае; `contracts/` — только если нынешнего поля выбора не хватает; документы и глоссарий, где сказано, что такую задачу пишут.
- **Решить при планировании:** откуда `app` узнаёт, что задача решается нажатием; что с задачей, начатой до смены допуска; считает ли модель знаний нажатие из пяти так же, как `choice`.
- **Риски:** открывает детям больше задач — пересмотреть DPIA (R129).
- **Как проверить:** тесты `api` и `app`; стенд, профиль до 13 лет без ИИ: пять тем не пусты, верный и неверный ответ, подсказки.
- **Разделы:** В93; `docs/privacy.md`; `docs/dpia.md`; `docs/architecture.md` — карточки `api`, `app`; `admission/`.

#### T905. `api`: вводная фраза перед «случаем попроще»

- **Цель:** третья подсказка без слов модели не читается как описание картинки задачи.
- **Почему:** В94, вариант А.
- **Сделать:** `api` ставит перед `simpler_case` фразу на языке профиля — «Сначала попробуй похожую задачу попроще:» и её английскую пару — для всех модулей; озвучивание читает её вместе с текстом; правило «говори о других людях и вещах» — в подсказке автора `modules`, если его там ещё нет.
- **Как проверить:** тесты `api` на двух языках; стенд — третья подсказка без ИИ в задаче 2 класса.
- **Разделы:** В94; `docs/architecture.md` — карточка `api`; `modules` — `tools/tasks/prompts/write.md`.

#### T906. `spec`, `canvas`, `module-kit`, `modules`: цель касания на телефоне — новая версия формата

- **Цель:** касание на шаге урока попадает в цель не меньше 24 px экрана и на телефоне.
- **Почему:** В95, вариант А: 24 единицы бумаги на телефоне — около 11 px, и касание мимо молчит (`alternation` 2 класса).
- **Сделать:** текст формата, векторы касаний и схема — цель 24 единицы бумаги или 24 px экрана, что больше, соседние цели разводит ближайшая середина; новая версия формата в новой линии `spec`; `canvas` — по масштабу листа; `module-kit` читает новую версию; `modules` — переход всех модулей; T507 — векторы случайности в npm-пакете той же линией.
- **Решить при планировании:** как вектор несёт масштаб; меняет ли это проверки `lesson.step-places` и границы для видов `cells` и `line`.
- **Как проверить:** `just format-check`, `just types-check`, `just docs-check`; тесты `canvas`; стенд на 390 px и на ширине iPad — уроки `alternation`, `posts-and-gaps`, `patterns`.
- **Разделы:** В95; [текст формата](format/README.md); T507; `.claude/rules/format.md`.

#### T907. `spec`, `api`, `app`: следующая версия выгрузки — деактивация и взрослый режим

- **Цель:** владелец видит в выгрузке всё, что `api` о нём хранит: когда деактивированы учётная запись и профиль, когда их удалят, и на какой попытке действовал взрослый режим; прогресс помечает такую попытку.
- **Почему:** В92, вариант 1; T377 — ответ автора на В89 и В90 `api`.
- **Сделать:** сверить T377 с нынешней версией выгрузки (`export/VERSION`) — часть его полей могла уже уйти; затем новая версия части `export/`: текст, схемы, примеры, векторы, типы; флаг попытки в `AttemptRecord`; `api` пишет, `app` читает и помечает попытку; Д302 — если его строки про выгрузку ещё открыты.
- **Как проверить:** проверки частей `export/`, `contracts/`, `types/` по их правилам; тесты `api` и `app`; выгрузка со стенда читается проверкой `spec`.
- **Разделы:** В92; T377; Д302; `docs/privacy.md`; [`export/`](export/README.md); `.claude/rules/export.md`.

#### T908. `spec`: долги `xrepo` — гейт, пины, отгрузка

- **Цель:** отгрузка этого эпика идёт без ручных шагов, которые понадобились в E53 и E54.
- **Сделать:** Д370 — гейт при `spec` первым: этому эпику он нужен (T906, T907); Д373 — `picture-kit` в `xrepo` и `docs-check-repo` каждого репозитория в гейте; Д374 — `ship` сам переоткрывает pull request, чей коммит потерял SonarCloud; Д341 — кеш `vitest` у `app`; Д349 — гейт на сборках клонов `module-kit` и `canvas`, когда меняется формат; Д369 — если при этом закрывается дёшево.
- **Решить при планировании:** порядок — Д370 и Д349 до T915 обязательны; Д369 — делать или оставить.
- **Как проверить:** тесты `tools/orchestrator`; `xrepo gate` на клонах `e56`.
- **Разделы:** Д341, Д349, Д369, Д370, Д373, Д374; [README оркестратора](tools/orchestrator/README.md); `.claude/rules/tools.md`.

#### T909. `spec`: `docs-check`, проверка формата, тесты макета, отставшие тексты

- **Цель:** проверки `spec` ловят то, что сейчас пропускают, а тексты не отстают от решений.
- **Сделать:** `docs-check` — Д276, Д298, T332, T546; `format-check` — Д347; тесты — Д371, часть с макетом разбить, чтобы CI был короче; шаблон — T331; тексты — Д296 (автор сохраняет в форме), Д297, Д315 без переписывания R05, T773.
- **Как проверить:** `just docs-check`, `just docs-check-test`, `just format-check`, `just mockup-test`, `just new-repo-test`; `docs-check-repo` на клонах эпика.
- **Разделы:** Д276, Д296, Д297, Д298, Д315, Д347, Д371; T331, T332, T546, T773.

#### T910. `app`: долги экранов

- **Цель:** экраны `app` не держат известных мелких сбоев.
- **Сделать:** Д323 — пилюля навыка, что не догрузилась: сначала воспроизвести; Д324 — накрытие у «Connect» карты навыков; Д336 — колокольчик и двойной `GetAccount`; Д339 — два состояния макета в сравнении; Д357 — всплывающее окно пометки по макету; Д356 — «of 3» у лестницы из двух, с полем контракта; Д312 — почему задач нет, со словами `skill-map`; собственные строки `run/DEBT.md` и `run/QUESTIONS.md` репозитория, которые T902 отнесла к «сейчас».
- **Как проверить:** тесты `app`, `mockup-compare`; стенд.
- **Разделы:** Д312, Д323, Д324, Д336, Д339, Д356, Д357; [макет](draft/mockup/README.md).

#### T911. `api`, `spec`: отказы контракта, открытые попытки страницы, мёртвая схема

- **Цель:** `api` отвечает отказами, которые называет контракт, и не копит то, чего никто не читает.
- **Сделать:** Д245, Д246, Д247 — сверить с `api` и доделать; Д281 — сколько открытых попыток держит страница с бумаги: контракт, `api`, `app`; Д330 — миграция, снимающая `goal_items`, если порог отката позволяет; Д335 — жалоба на письмо, которого нет; Д344 — тест на границе секунды; Д345 — поля `level_low` и `level_high`: убрать или оставить до новой версии пакета, правила buf не дают удалить их внутри `v1`; собственные строки `run/DEBT.md` и `run/QUESTIONS.md` репозитория, которые T902 отнесла к «сейчас».
- **Решить при планировании:** Д281 — предел или закрытие прежних попыток при новом «Start».
- **Как проверить:** `just contracts-check`; тесты `api`, миграция вперёд и назад.
- **Разделы:** Д245, Д246, Д247, Д281, Д330, Д335, Д344, Д345; `.claude/rules/contracts.md`.

#### T912. `tutor`: режим отладки, журналы прогонов, формат открытых видов

- **Цель:** слова и данные `tutor` не отстают от решений `spec`, а журнал прогона на заглушке не сойдёт за настоящий.
- **Сделать:** Д293; Д325 — `-stub` в журнале и отказ правил допуска; Д340 — набор письма без противоречия; Д362 — открытые виды нынешней версии формата; Д364 — `module-kit` в `.github/pins.json`; Д86 — что осталось; собственные строки `run/DEBT.md` и `run/QUESTIONS.md` репозитория, которые T902 отнесла к «сейчас».
- **Не делать:** платных вызовов моделей.
- **Как проверить:** тесты `tutor`; `docs-check-repo`.
- **Разделы:** Д86, Д293, Д325, Д340, Д362, Д364.

#### T913. `learner-model`, `engine`, `sim`: «освоено» по всем решённым задачам, гейт `sim`

- **Цель:** движок и симулятор считают навык освоенным тогда же, когда его считает освоенным платформа.
- **Сделать:** Д342 — `engine` не берёт задачу навыка, освоенного всеми решёнными задачами; Д343 — то же правило в `sim` и справедливость по нему; Д321 — гейт `learner-model` на нынешнем теге `sim`; Д213 — `wasip1` в CI `engine`, если ещё открыто; `.github` в `release.yml` `engine`, `learner-model` и `skill-map` — остаток Д334; собственные строки `run/DEBT.md` и `run/QUESTIONS.md` этих репозиториев, которые T902 отнесла к «сейчас».
- **Решить при планировании:** меняет ли правило критерии `sim`; если суд справедливости не проходит — стоп и вопрос автору.
- **Как проверить:** тесты трёх репозиториев; гейт `sim` — в фоне.
- **Разделы:** Д213, Д316, Д321, Д334, Д342, Д343; `docs/dpia.md` — справедливость.

#### T914. `widgets`, `picture-kit`, `canvas`, `modules`: дубль вариантов, чёрное ребро, части видов

- **Цель:** задача на виджете показывает варианты один раз, кубики нарисованы целиком, а гейт `modules` не теряет проверку частей молча.
- **Сделать:** T817 — дубль ряда вариантов; T816 — ребро у вида спереди `views`; Д348 — `parts()` в `exports` `widgets`, гейт `modules` падает без него; Д354, Д358 — касания `canvas`, если воспроизводятся на стенде; собственные строки `run/DEBT.md` и `run/QUESTIONS.md` этих репозиториев, которые T902 отнесла к «сейчас».
- **Решить при планировании:** T817 — кто убирает ряд: `app`, `widgets` или сборка `modules`; какие опубликованные картинки меняет T816.
- **Как проверить:** тесты репозиториев; список изменённых PNG; стенд на широком и узком экране.
- **Разделы:** T816, T817; Д348, Д354, Д358, Д360.

#### T916. `infra`, `.github`, `skill-map`, `module-kit`: их долги, что можно сделать сейчас

- **Цель:** у четырёх репозиториев, которых нет в других задачах эпика, не остаётся долга, который можно закрыть сейчас.
- **Сделать:** строки «сейчас» их `run/DEBT.md` и `run/QUESTIONS.md` по T902; из таблицы 4 `spec` — Д208, архив сборки `app` несёт `NOTICE` и `LICENSE`, и Д249, порядок действий при утечке в `BREACH.md`.
- **Решить при планировании:** одна задача или по одной на репозиторий.
- **Не делать:** ничего, что стоит денег или меняет прод, без слова автора.
- **Как проверить:** проверки каждого репозитория; `docs-check-repo`.
- **Разделы:** Д208, Д249; `docs/privacy.md` — утечка.

#### T915. Закрытие эпика: гейт, отгрузка, деплой, учёт, замер

- **Цель:** сделанное — в проде, эпик — в архиве.
- **Сделать:** `xrepo gate --epic e56 --spec first`; «да» автора; `xrepo ship`; деплой `infra`; архив `docs/plan/E56.md`, замер `just tokens-report --since <первый день эпика> --row`, входящие (правило 13); `/workspaces/spec` вернуть на свежий `main` без правок.
- **Мой шаг:** «да» на отгрузку; проверка в проде.
- **Как проверить:** проверки и выпуски зелёные; `site-check` — в порядке.
- **Разделы:** RUN.md, Epics; [README оркестратора](tools/orchestrator/README.md).
