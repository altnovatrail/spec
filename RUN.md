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

## Table 1. Current epic — E29. Рисовальщик картинок задач

**Результат** — компонент `picture-kit`: программа рисует картинку задачи по сцене — JSON, который пишет ИИ, — с предметами Noto Emoji; решатель темы доказывает ключ по той же сцене. Репозиторий `altnovatrail/picture-kit` заведён по шаблону, с общими проверками и настройками GitHub, и выходит его первый выпуск.

**Основа** — на 2026-11-29, ветка `e29` в `spec` и в `picture-kit` (клоны `.epics/e29`, задача across repositories, R166). Прототип из 14 видов сцен и тема «Весы» с решателем написаны до репозитория и войдут в него первым кодом.

**Расширено автором (2026-11-30):** в этом же эпике — модуль олимпиадных задач и мелкие правки интерфейса; правки интерфейса ведёт вторая сессия, параллельно.

**Решено автором (2026-11-29):** картинки рисует программа, ИИ передаёт JSON; предметы — Noto Emoji; рисовальщик — отдельный версионированный компонент для любого модуля; репозиторий автор создал сам и поручил привести его в порядок и настроить по образцу других, с правом довести до мержа; мерж в `spec` — после закрытия E28 и деплоя.

| Status | ID | Task | Who | Plan | Depends on |
|---|---|---|---|---|---|
| [x] | T420 | `picture-kit` в платформе: карточка, строка репозиториев, R180, Т-43, ID для `release-verify` | Claude, проверяю я | — | — |
| [x] | T421 | Скелет `picture-kit` по шаблону: документы, CI, настройки и правила GitHub | Claude, проверяю я | — | T420, выпуск `spec` |
| [x] | T422 | Первый выпуск `picture-kit`: детализация и первый код по его RUN.md | Claude, проверяю я | да | T421 |
| [x] | T423 | Главная: в карточках ничего не выделяется | Claude, проверяю я | — | — |
| [x] | T424 | Калька: её полоска перемещения не уходит за край экрана | Claude, проверяю я | — | — |
| [x] | T425 | Калька: масштаб тоже не уводит её полоску за край экрана | Claude, проверяю я | — | T424 |
| [x] | T426 | Страница модуля: примеры и ярусы по ширине экрана, слова целиком | Claude, проверяю я | — | — |
| [x] | T428 | Модуль 1 класса «Олимпиадных задач»: решения — PNG при подготовке, решатели тем, доля картинок | Claude, проверяю я | да | — |
| [x] | T429 | `picture-kit`: навыки курса в галерее, пробелы 1 класса, решатели тем, выпуск — по его RUN.md | Claude | — | T428 |
| [ ] | T430 | `modules`: писатель задач — источник, преобразователь, PNG, ворота, страница проверки — по его RUN.md | Claude | — | T428 |
| [ ] | T431 | `modules`: модуль `olympiad-tasks-1` 2.0.0 — 21 тема, эталоны, ≈420 задач, уроки, проверка автором | Claude, проверяю я | — | T429, T430 |
| [ ] | T432 | Модуль 1 класса на стенде и в выпуске: `xrepo gate`, `xrepo ship` | я + Claude | — | T431 |
| [x] | T433 | Страница модуля: «Для кого» — класс модуля, а не возрастная категория | Claude, проверяю я | — | — |
| [x] | T434 | Вход на узком экране: одна форма по центру, без рывков при любой ширине | Claude, проверяю я | — | — |

#### T430. `modules`: писатель задач — источник, преобразователь, PNG, ворота, страница проверки

- **Цель:** в `modules` — программа на TypeScript, которая по источнику модуля пишет его задачи YAML формата и картинки PNG, проверяет каждую задачу воротами и даёт автору страницу проверки.
- **Сделать:** по RUN.md `modules`, задачи T108–T111: TypeScript в репозитории — `package.json` и lock точных версий, Biome, tsc, тесты с покрытием, задача CI, лицензии и исключение растеризатора, `release-verify-npm`; проверка, что PNG одинаков на amd64 и arm64; схема источника, преобразователь, рисование с закреплённым шрифтом; тема «Весы» из черновика — на пять вариантов; ворота-программы и проверка CI «вывод равен преобразователю, у каждой задачи — вердикт автора»; страница проверки `just tasks review` на 127.0.0.1:5181.
- **Как проверить:** `just test`, `just modules-check`; сборка дважды — байт в байт; `xrepo test modules`.
- **Разделы:** R181; карточка `modules`.

#### T431. `modules`: модуль `olympiad-tasks-1` 2.0.0 — 21 тема, эталоны, ≈420 задач, уроки, проверка автором

- **Цель:** модуль 1 класса из 21 темы по ≈20 задач, каждая доказана решателем, прошла ворота и одобрена автором; доля задач с картинкой не меньше 85%.
- **Сделать:** по RUN.md `modules`, задачи T112–T115: каркас 2.0.0 — манифест, граф 21 навыка, `retired_skills` для `hello`, ловушки, приёмы, шаги; 21 замысел темы — автор читает; 3–5 эталонных задач на тему — автор проверяет первыми; генерация пачками по 4–5 тем агентами, слепое решение и проверка на заимствование агентами; проверка автором на странице проверки; 21 урок.
- **Не делать:** модуль `olympiad-math` не трогать; тексты MathTrail и конкурсов не переносить — только идеи; данных учеников ни в каком виде.
- **Как проверить:** ворота зелёные у всех задач; `just modules-check`; отчёт о доле картинок по темам; нет задачи без вердикта автора.
- **Разделы:** R181; темы 1 класса — `sources/olympiad-tasks-1/` `modules`.

#### T432. Модуль 1 класса на стенде и в выпуске

- **Цель:** модуль `olympiad-tasks-1` 2.0.0 и `picture-kit` выпущены, и автор проверил модуль на стенде.
- **Сделать:** стенд `just xrepo serve e29 --ai` на 127.0.0.1:5173 — страница модуля, задачи с картинкой и без, кнопка вариантов и вердикт нажатия, текст ловушки, картинка решения, узкий экран; `xrepo gate`; после «да» автора — `xrepo ship`: `spec`, затем `picture-kit`, затем `modules` с закреплённой версией `picture-kit` и `api` с новым выпуском `modules`.
- **Мой шаг:** проверить модуль на стенде; «да» на выпуск.
- **Как проверить:** `xrepo gate` зелёный; на стенде модуль 2.0.0 подключается и судит нажатие варианта сразу.
- **Разделы:** R181; карточка `modules`.

## Cognitive map — a session beside E29

A session of its own beside E29's orchestrator, by the author's word: its tasks are not E29's; a done one goes to E29's archive, section «Задачи вне эпика, сделанные за его время».

| Status | ID | Task | Who | Plan | Depends on |
|---|---|---|---|---|---|
| [x] | T435 | Когнитивная карта: план реализации всех экранов и разбиение на эпики | Claude, проверяю я | да | — |

### E30. Cognitive map: the mockup

**Результат** — когнитивная карта в интерфейсном макете `draft/mockup/`, через его рантайм `tools/mockup/` и его проверки, каждое состояние одобрено автором до кода `app` (R148): вкладки «Навыки», «Прогресс» и «Портрет», цель для наставника, легенда; на iPad, телефоне и компьютере; скелетон каждой загрузки, пустые состояния, вид ребёнка и цель за PIN взрослого под «Later».

**Основа** — на 2026-11-30: R182, R148, R168, П-38; бриф [draft/cognitive-map/](draft/cognitive-map/README.md); README [draft/mockup/](draft/mockup/README.md). Только `spec`, ветка `e29`, клон `.epics/e29/spec`.

**Решено автором (2026-11-30):** карта — отдельный файл `draft/mockup/CognitiveMap.dc.html`, один компонент с prop `device` (`ipad`, `phone`, `desktop`); `Main.dc.html` открывает его через `<dc-import>` на экране `cog` вместо закрытого пункта навигации. Данные карты — брифа: шесть областей, пять синтетических модулей; README макета называет это отличием от Главной. `draft/cognitive-map/` остаётся как есть — оригинал автора с вариантами третьей вкладки.

**Общее для задач:** строки макета по-английски; стиль, цвета и цели 44 × 44 — по README макета; списки и выбор — за маленькими кнопками с поповерами; каждое новое состояние — строка `tools/mockup/states.mjs`, строка таблицы «Screens and states» и, для новой части, строка таблицы частей шаблона; ничего не прыгает при смене ширины; снимки — через `serve.mjs` и Playwright контейнера `app`, файлы в `/workspaces/.epics`. Очередь «Next» и превью цели — по R182: пункты цели чередуются, повторы и пробы остаются за движком, повтора на третьем месте нет. Первая сделанная задача заводит архив `docs/plan/E30.md` по образцу `E29.md`.

| Status | ID | Task | Who | Plan | Depends on |
|---|---|---|---|---|---|
| [ ] | T436 | Макет: когнитивная карта в рантайме макета — «Навыки», поповер навыка, легенда, скелетон, iPad и телефон | Claude, проверяю я | — | — |
| [ ] | T437 | Макет: цель для наставника — полоса, лист цели, «Next» с причинами, «Make it the goal» | Claude, проверяю я | — | T436 |
| [ ] | T438 | Макет: вкладка «Прогресс» — неделя на карте, график, полоса недель, «истории ещё нет», скелетон | Claude, проверяю я | — | T436 |
| [ ] | T439 | Макет: вкладка «Портрет» — показатели, письмо, книги, Портрет телефона, «портрета ещё нет», скелетоны | Claude, проверяю я | — | T436 |
| [ ] | T440 | Макет: карта ребёнка под «Later» — цель видна, показатели без письма, цель за PIN взрослого | Claude, проверяю я | — | T437, T439 |
| [ ] | T441 | Макет: карта на компьютере, «нет модулей», ширина без рывков, обход автором, закрытие эпика | Claude, проверяю я | да | T438, T440 |

#### T436. Макет: когнитивная карта в рантайме макета — «Навыки», поповер навыка, легенда, скелетон

- **Цель:** пункт навигации «Cognitive map» макета открывает экран карты на iPad и телефоне: заголовок со строкой «… of … mastered · +N this month · N due for review», вкладки, «Next» и «?», мозаика шести областей, поповер навыка — его модули, путь «First master», на чём стоит и что открывает —, легенда — пять состояний, отметка рубрики, ★, кольцо пути, ромб опорного навыка — и скелетон загрузки карты. Полоса цели только показана: её действия — T437.
- **Сделать:** `draft/mockup/CognitiveMap.dc.html` — один компонент из `Main.dc.html` и `Phone.dc.html` брифа, одна логика, раскладка по `device`, как R148 требует от макета; строки по-английски, данные брифа. В `Main.dc.html` пункт `cog` открыт и рисует `<dc-import name="CognitiveMap">` с `device`; строки частей шаблона в README сверить — их держит `just mockup-test`. Рантайм и `states.mjs`: шаг состояния доходит до компонента внутри импорта — хелпер, отдающий его `renderVals`, — с тестом рантайма. Состояния `cog`, `cog-loading`, `cog-skill`, `cog-legend`. README макета: часть шаблона нового файла, состояния, отличие «модули карты — брифа, не Главной».
- **Как проверить:** `just mockup-test`, `just docs-check`; снимки четырёх состояний на iPad и телефоне — автор одобряет.
- **Разделы:** R182, R148, R168; бриф — «The screen», «The states of a skill», ««Навыки» — the map», «The phone», «The look»; README макета — «How to open it», «Screens and states», «Two sizes, and the rules between them»; `.claude/rules/tools.md`.

#### T437. Макет: цель для наставника

- **Цель:** цель на каждой вкладке, на iPad и телефоне: полоса — пункты чипами с номерами, доля освоенного для области или шаги для навыка, «Change»; без цели — «No goal — the tutor leads every subject evenly» и «Set a goal». Лист цели — ↑ ↓ ×, переключатели областей, поиск навыка с подсказками в нескольких шагах от освоенного, превью «The tutor will start with», «Remove goal», «Cancel», «Save»; четвёртый пункт открывает лист. «★ Make it the goal» из поповера навыка. Поповер «Next» — пять задач, у каждой причина.
- **Сделать:** очередь превью и «Next» — по R182: чередование `[1]`, `[1, 2]`, `[1, 2, 1, 3]`, область — её доступные навыки, начатые первыми, затем по глубине, навык — его неосвоенные предпосылки, затем он сам; причины «Goal 1 · Logic», «★ … · step 2 of 3», «Due for review», «Outside the goal», без цели «Suggested by the tutor»; повтора на третьем месте нет. На телефоне лист цели и «Next» — листы снизу. Состояния `cog-goal`, `cog-goal-none`, `cog-goal-sheet`, `cog-skill-goal`, `cog-next`; README.
- **Как проверить:** `just mockup-test`, `just docs-check`; снимки — автор одобряет.
- **Разделы:** R182 — цель для наставника и цель в движке; бриф — ««Цель для наставника» — the goal».

#### T438. Макет: вкладка «Прогресс»

- **Цель:** недельная история на iPad и телефоне: карта выбранной недели строкой на область; график освоенного — вся карта чёрным, выбранная область синим, остальные серым, номер пункта цели на неделе его установки; строка о действии цели; полоса недель — назад, вперёд, ползунок, «Play by week», «+N this week» с именами навыков; пустое «истории ещё нет» для профиля моложе недели; скелетон, пока история пересчитывается.
- **Сделать:** вкладку и её вид на телефоне — неделя карточкой, график 334 × 196, строка на область; проигрывание — через часы рантайма, чтобы `settle()` держал снимок. Состояния `cog-progress`, `cog-progress-week`, `cog-progress-loading`, `cog-progress-empty`; README.
- **Как проверить:** `just mockup-test`, `just docs-check`; снимки — автор одобряет.
- **Разделы:** R182 — история; бриф — ««Прогресс» — the weekly history».

#### T439. Макет: вкладка «Портрет»

- **Цель:** третья вкладка на iPad и, заново, на телефоне: пять плиток показателей — значение, спарклайн, изменение за месяц; письмо «The tutor on November» нейтральным языком, без рода, имена навыков — чипы, открывающие поповер навыка; действия «★ Add to goal: …» и «Review N skills»; «Read together» — книги из списков модулей, каждая со строкой, чем поможет; «Written by AI … · may be wrong — something is wrong here» ведёт в «Report a problem», «Refresh» наверху; пустое «портрета ещё нет»; скелетоны плиток и письма, пока оно пишется по «Refresh».
- **Сделать:** вариант Г, `Combined.dc.html` брифа, как в его `Main.dc.html`; на телефоне одна колонка — плитки по две, под ними письмо и книги. Состояния `cog-portrait`, `cog-portrait-loading`, `cog-portrait-writing`, `cog-portrait-empty`; README, с заметкой: письмо видит только взрослый, пока открыт П-38.
- **Как проверить:** `just mockup-test`, `just docs-check`; снимки — автор одобряет.
- **Разделы:** R182 — показатели, письмо портрета, кто читает портрет; П-38; бриф — ««Портрет» — the third tab».

#### T440. Макет: карта ребёнка под «Later»

- **Цель:** в профиле ребёнка под переключателем «Later», на iPad и телефоне: ребёнок видит карту, «Прогресс», цель без «Change» и «Портрет» из одних показателей, без письма; «Change» и «★ Make it the goal» ведут к PIN взрослого, затем к листу цели; взрослый за PIN видит письмо о ребёнке.
- **Сделать:** prop вида профиля в `CognitiveMap.dc.html` от `Main.dc.html`; PIN — тот, что уже есть в `Main.dc.html`. Состояния `later-cog`, `later-cog-portrait`, `later-cog-pin`, `later-cog-goal`; README.
- **Как проверить:** `just mockup-test`, `just docs-check`; снимки — автор одобряет.
- **Разделы:** R182 — цель для наставника, кто читает портрет; R148 — что ждёт под «Later»; П-38.

#### T441. Макет: компьютер, «нет модулей», ширина без рывков, закрытие эпика

- **Цель:** карта на компьютере 1920 × 1080; пустое «нет подключённых модулей» с путём в Subjects; от 1920 до 320 при сужении окна ничего не прыгает; автор обходит все состояния карты и одобряет; эпик закрыт.
- **Сделать:** `desktop` для состояний карты в `tools/mockup/page.mjs` и `states.mjs`, навигация `Main.dc.html` на компьютере вне входа; состояние `cog-empty`; правила размеров карты в README макета, раздел о двух размерах — колонки областей, листы, поповеры, `clamp()`; прогон ширин Playwright'ом контейнера `app`; в «The files» брифа — строка, что версия макета теперь в `draft/mockup/`; закрытие эпика по разделу Epics: описание и таблица — в `docs/plan/E30.md`, замер `just tokens-report --since 2026-11-30 --row`.
- **Решить при планировании:** на компьютере — ширина эталона 1194 по центру или области в три колонки.
- **Как проверить:** `just mockup-test`, `just docs-check`; снимки компьютера и прогон ширин — автор одобряет; полный обход состояний карты.
- **Разделы:** R148 — устройства; R168; README макета — «Two sizes, and the rules between them».
