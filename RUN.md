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
- **Next epic.** Once table 1 is all checked: the inbox (rule 13); the author picks the next epic from `run/EPICS.md` and splits it with Claude in plan mode into tasks of one review each, into table 1 and this file. The planning runs `just docs-check --room` once, in another repository of the epic `just -f spec/justfile docs-check-repo --room`: what the epic would push over its budget of size gets a task (R145).
- **Grouping** (R159; RULES.md, How we work): the plan takes the grouping with the fewest pull requests; a pull request of its own only where a dependency needs it.
  - *A batch*: tasks of one repository in a row, none needing another's release — one branch `<epic>-<repo>`, as `e16-spec`. Where the executor commits (rule 7), a task is one commit with its bookkeeping, «Сделано» naming «ветка …», pushed, with no pull request and no checks. The last runs every local check of the batch's parts, `/code-review high` over the batch, opens one pull request, writes its number into every «Сделано», and waits on CI; the merge is a merge commit. The batch ends early at a task whose release another needs, one after which a container is rebuilt (`.devcontainer/`), or one waiting on the author. A single task has a branch of its own.
  - *A task across repositories* (R166): a task of table 1 that names its repositories, with no row of COORDINATION.md; one branch, the epic's name, in each, all the code there. One session in the orchestrator's container, `.devcontainer/orchestrator/`, works in the clones `.epics/<epic>/<repo>`, which every container mounts at `/workspaces/.epics`; the host's clones stay on `main`. `xrepo up <epic> <repos…>` makes the clones, `spec` among them, and wires them to that one `spec` and to each other outside git; `xrepo test` runs a repository's quick checks in its container (R156); `xrepo serve` is the stand of `api`, `app` and `canvas`, where the author checks the change by hand. Each finished change is committed and pushed — a branch's push runs no CI. Then `xrepo gate`: the full CI of each touched repository in its container, with the coverage of the changed lines (R48). After the author's «да», `xrepo ship`: the pull requests by the graph of dependencies, side by side where none waits for another, each merged on green checks and released, one round of CI each; `spec` first where the epic changed what its release gives the others — the dependents' pins moved to its release —, else last, pinned by none, after a planned stop for the epic's bookkeeping, which then goes in its pull request (`--spec first|last` over it); `infra` last where the change reaches the deployment, before `spec` last. `xrepo down` ends it. A design change is first a state of `draft/mockup`, approved by the author (R148). A task of one of those repositories runs beside it on the host's clone, but none of spec, whose folder the orchestrator's window opens; `xrepo sync` merges `main` into the epic's branch.
- **A done epic** goes to `docs/plan/<epic>.md` (R59 canvas-api): bodies and gist sentences are there already (rule 9); move its description and table of tasks verbatim; questions and debt stay in `run/`; measure — `just tokens-report --since <first day of the epic> --row` — as a row of measurements 1.9 (R145); table 1 names it as the last done epic. Never read an archive whole: take the task cited.
- **DPIA** ([docs/dpia.md](docs/dpia.md), R129): a task that changes what it rests on — a kind of data or retention, a provider or processor, an AI capability or route, opening an age, a country or a feature to children — reviews it; its «Сделано» names the review, the DPIA's log the version. Also before the beta, before the public launch and at least yearly.
- **Token savings** (R145): the limits of `docs-check` — [tools/docs-check/budgets.json](tools/docs-check/budgets.json), a raise shows in review, and only for one topic all in force: a section or entry over its limit is first split by topic and loses what it retells; measure at an epic's archive and monthly (`just inbox` reminds, rule 13); a task of analysis goes to `run/TASKS.md` by the threshold of R145, and its planning decides whether it needs an epic; baselines, dates, last analysis — measurements 1.9.

## Table 1. Current epic — E67. Olympiad Maths, grade 6

The last done epic is E13, [docs/plan/E13.md](docs/plan/E13.md).

**Эпик E67, 6 класс олимпиадной математики — задачи и уроки.** Последний класс курса «Olympiad Maths»: `novatrail/olympiad-tasks-6`, сейчас заглушка с одной задачей. Эпик пишет его тем же путём, что 1–5 классы (R181), задачи и уроки вместе. Образец — [docs/plan/E63.md](docs/plan/E63.md).

**Решено автором (2027-01-01):**
- следующий эпик — 6 класс: задачи и уроки в одном эпике;
- разнообразие важнее числа задач одного типа: в 6 классе уже можно давать разное, а не заучивать. Типов задач — не меньше чем вдвое больше, чем в 5 классе, то есть от 72;
- пока в эпике одна задача, T1330, — обширное исследование в интернете: что дают на олимпиадах 6 класса не меньше чем в 10 ведущих странах;
- что станет типом — отдельная тема со своим уроком или тип внутри темы — автор решает по итогу T1330.

**Решено при разбиении** (рекомендации, автор может поменять):
- остальные задачи эпика пишет T1330 после ответов автора;
- одна ветка `e67`; в каждом тронутом репозитории задача — один коммит; pull request — один на репозиторий, при отгрузке;
- RUN.md эпика до отгрузки — в `/workspaces/.epics/e67/spec`;
- E66 не ждёт конца E67: придёт номер D-U-N-S — автор решает, вести ли его рядом.

| Status | ID | Task | Who | Plan | Depends on |
|---|---|---|---|---|---|
| [ ] | T1330 | `spec`: 6 класс — исследование олимпиад ведущих стран, не меньше 72 типов задач; задачи эпика по итогу | я + Claude | да | — |

#### T1330. `spec`: 6 класс — исследование олимпиад ведущих стран, не меньше 72 типов задач; задачи эпика по итогу

- **Цель:** автор выбрал, какие типы задач войдут в 6 класс и как они лягут в темы и уроки, и ответил на всё, что нужно дальше. По этому выбору в таблице 1 стоят остальные задачи эпика.
- **Где:** контейнер оркестратора, `/workspaces/.epics/e67/spec`, ветка `e67`. Клоны `modules`, `picture-kit`, `widgets` — `just xrepo up e67 …`. Рабочие файлы — `/workspaces/.epics/e67/research/`, вне git.
- **Что такое тип.** Один ключевой шаг решения, который не сводится к шагу другого типа. Другой сюжет, другие числа или больше шагов — тот же тип. Этой же меркой пересчитать 5 класс по замыслам его 36 тем и назвать число автору: порог 72 посчитан от тем.
- **Сделать — исследование.** Агенты читают по странам, сессия сводит.
  - **Страны.** Не меньше 10 ведущих, цель — 16–20. Ведущая — из верхней части командного зачёта Международной математической олимпиады за последние 10 лет; список проверить на её сайте и записать. Обязательны Китай, США, Россия, Индия, Германия и Латинская Америка (одна позиция, не меньше трёх стран). Первыми из остальных — те, кого не было в E63: Япония, Южная Корея, Вьетнам, Иран, Турция, Украина. Потом Сингапур, Тайвань, Британия, Румыния, Венгрия, Польша, Болгария, Франция, Канада, Австралия.
  - **Страна засчитана**, если целиком прочитаны хотя бы две её работы для 11–13 лет и записано не меньше 30 задач. «Кенгуру» и другие международные конкурсы — отдельно, страну не заменяют. Не открылось — назвать, что и почему, и взять другую работу. Обязательную страну не заменять: нет открытых работ — вопрос автору.
  - **С чего начать** (по памяти, адреса не проверены): Россия — школьный и муниципальный этапы Всероссийской олимпиады, ЮМШ, «Формула Единства», Турнир Архимеда, Матпраздник; США — MATHCOUNTS, AMC 8, MOEMS, Math League 6; Китай — 希望杯, 华杯赛, 迎春杯; Гонконг и Тайвань — HKMO, IMAS, IMSO; Япония — 算数オリンピック, вступительные работы сильных школ; Корея — KMC, KJMO; Вьетнам — ViOlympic, городские олимпиады; Иран — отборы школ для одарённых; Турция — TÜBİTAK; Индия — NMTC, IOQM как верхняя граница; Германия — Mathematik-Olympiade 6, Bolyai; Латинская Америка — OBMEP Nível 1, Ñandú, OMMEB; Британия — UKMT JMC и JMO; Румыния и Болгария — национальные олимпиады 6 класса; Венгрия — Varga Tamás, Zrínyi; Франция — FFJM; Канада — Gauss; Австралия — AMC Junior.
  - **Уже прочитано.** Исследование E63 — `~/.claude/novatrail-orchestrator/epics/e63/research/`: около 246 олимпиадных задач уровня 6 и 27 таких задач MathTrail. Скопировать первым делом в `research/e63/`. В частоту они входят, но работ самого 6 класса не заменяют: собраны из работ для 5-го.
  - **Общая мерка.** Все чтецы сначала оценивают одни и те же 20 задач, сессия сводит расхождения в правило, и только потом они читают свои части. `brief.md`, `calib.md`, `check-records.mjs`, `tally.mjs` E63 переделать на 6 класс.
  - **Запись о задаче** — как в E63 и ещё тип: ключевой шаг одной фразой своими словами. Повторы между работами — один раз.
  - **Искать разное.** Чтец отдельно отмечает типы, которых нет в 1–5 классах. Когда части прочитаны, сессия смотрит, где типов мало, и посылает второй круг: за редкими типами и в страны, где они встретились.
  - **Обещанное 6 классу** проверить поимённо: инварианты, раскраски, первые доказательства, углы, координаты, вероятность, десятичные и отрицательные числа. И ушедшее из 5 класса: игры, переливания, симметрия, спички.
- **Сделать — каталог типов:** не меньше 72, с запасом для выбора — лучше 90–100. У каждого: ID, название, ключевой шаг, пример своими словами с ответом, частота и число стран, картинка, нужные знания, что нового после 5 класса, вид `picture-kit` и `widgets` и чего им не хватает. Тип берётся, если встретился в двух странах; редкий, но яркий — с пометкой. Похожие пары проверяет агент, который каталог не писал: сливаются — считать одним. Не набралось 72 — не дробить ради числа, сказать автору, сколько есть.
- **Сделать — два варианта устройства класса,** каждый с числом тем, уроков и задач и с ценой:
  - **А.** Тип — тема: от 72 навыков и уроков, задач в теме вдвое меньше, около 12–14;
  - **Б.** Темы крупнее, 36–40, в каждой 2–3 типа и больше; урок на тему; типы в пуле поровну, и это проверяет программа.
  - Для обоих посмотреть: читается ли карта навыков `app` с 72 узлами на телефоне; как `engine` выбирает задачу внутри навыка и не даст ли подряд один тип; хватает ли 12–14 задач, чтобы оценить навык, — прогоном `sim`, если он это умеет.
- **Решить при планировании — вопросы автору,** одной сессией, диалогом, по-русски, с рекомендацией и объяснением простыми словами в самом вопросе:
  1. Вариант А или Б; какие типы войдут; ярусы.
  2. Сколько задач на тип и всего; сколько эталонов.
  3. Урок у каждой темы — по умолчанию да. Меньше — только словом автора.
  4. Пределы чтения: предложение `course.md` — 25 слов в предложении, 130 в условии, уровень чтения 8, предела чисел нет.
  5. Доля картинок: у R181 для 6 класса 25 %; 4 и 5 классам автор поднял её до 55 % и 45 %.
  6. Десятичные дроби, отрицательные числа, буквы, первые доказательства. Русской десятичной запятой нужна новая версия формата (Д375): сказать цену. Доказательство — как его спросить, если ответ — число или вариант.
  7. Какой долг взять в эпик: строки `app`, `widgets`, `modules`, `picture-kit`, которых касаются лист урока и нужные виды.
  8. Одно слово до прода: коммиты, pull request, merge на зелёных проверках, выпуски, `xrepo ship`, деплой, один повтор деплоя после временного сбоя чужого сервера, закрытая страница.
  9. Цена до начала: E63 — 36 тем, 936 задач, 36 уроков и старый долг — вышел в $1 396.
- **Сделать — документы:** итог исследования, решения автора и каталог — в описание эпика; прочитанные работы с адресами — в тело этой задачи, как в T1195; R181 — на 6 класс: в ней сейчас 30–36 тем и 21–26 задач в теме; `course.md` в `modules` — задаче эпика, не этой.
- **Сделать — задачи эпика** свободными номерами, по образцу E63: набор инструментов, разбивка разделов у предела размера, источник и замыслы, сцены и решатели, эталоны, пулы, переводы, карта уроков, работа `widgets`, брифы, уроки, выбранный долг, сборка, обход на стенде, закрытие. Проверок автора внутри эпика нет. У каждой: вход — файл, а не эта сессия; сказано, что делать, если не вышло; зависимости без циклов — сверить скриптом.
- **Срок:** допуски `tutor` (Д33 `tutor`) кончаются 2027-01-17, и после этого `tutor` не выпустить. Если эпик его трогает, закрыть Д33 раньше — задачей эпика.
- **Сделать — передача:** `/workspaces/.epics/e67/notes.md` и полный промпт следующей сессии `next-session-prompt.md`.
- **Не делать:** задачи модуля, замыслы, уроки и код; фразы олимпиад и MathTrail — только идеи; ничего о проекте и авторе — на чужие сайты; закрытые, платные и защищённые от роботов страницы не обходить; папки `eval/` модулей не читать.
- **Мой шаг:** ответить на вопросы 1–9 и утвердить план.
- **Как проверить:** таблица стран с числом работ и задач — не меньше 10 засчитанных, обязательные среди них; каталог — не меньше 72 типов, каждый со своим ключевым шагом и записями, на которых стоит, сверка скриптом; `just docs-check`; `/code-review high`; коммит и push в `e67`.
- **Разделы:** R166, R178, R181, R189, R193, R195; Д375, Д376; Т-47; T1195 и описание эпика — `docs/plan/E63.md`; `draft/course/lessons-grade-5.md`; `modules` — `sources/olympiad-tasks/course.md`, `sources/olympiad-tasks-5/module.md`.
