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

## Table 1. Current epic — E63. Olympiad Maths, grade 5

The last done epic is E62, [docs/plan/E62.md](docs/plan/E62.md).

**Эпик E63, 5 класс олимпиадной математики — задачи и уроки.** В курсе «Olympiad Maths» живые 1–4 классы: задачи и уроки на английском и русском. 5 класс, `novatrail/olympiad-tasks-5`, — заглушка с одной задачей. Эпик пишет 5 класс тем же путём (R181), задачи и уроки вместе, и доводит его до прода. Образцы — эпики 4 и 3 классов, [docs/plan/E62.md](docs/plan/E62.md) и [docs/plan/E59.md](docs/plan/E59.md).

**Решено автором (2026-12-27):**
- следующий эпик — 5 класс курса «Olympiad Maths»: задачи, уроки и развёртывание в прод в одном эпике;
- первая задача, T1195, — исследование: какие задачи войдут в 5 класс. Задачи ищутся не меньше чем в 10 ведущих математических странах, среди них США, Китай, Россия, Индия, Германия и страны Латинской Америки. Автор запускает её отдельной командой;
- остальные задачи эпика создаёт T1195 по своему итогу, и после неё всё выполняется автономно, до прода;
- вся работа идёт в одной ветке эпика, `e63`; каждая задача — коммит в эту ветку.

**Решено при разбиении** (рекомендации, автор может поменять):
- в репозитории, который задача тронула, она оставляет один коммит в `e63`; учёт — в `.epics/e63/spec`. Рабочие деревья агентов живут только на этой машине, их ветки на GitHub не уходят. Pull request — один на репозиторий, при отгрузке; учёт закрытия, если `spec` выходит первым, идёт из той же `e63`;
- `/workspaces/spec` остаётся на `main`: RUN.md эпика до отгрузки — в `/workspaces/.epics/e63/spec`;
- проверок автора внутри эпика нет: он проходит класс в проде. Всё, что нужно от автора, спрашивает T1195.

| Status | ID | Task | Who | Plan | Depends on |
|---|---|---|---|---|---|
| [ ] | T1195 | `spec`: 5 класс — исследование олимпиад не меньше чем 10 стран, темы, пределы чтения; задачи эпика по итогу | я + Claude | да | — |

#### T1195. `spec`: 5 класс — исследование олимпиад не меньше чем 10 стран, темы, пределы чтения; задачи эпика по итогу

- **Цель:** автор выбрал, какие задачи войдут в 5 класс, — темы с ярусом, предпосылками и картинками, пределы чтения, долю картинок, число задач, — и ответил на всё, что понадобится дальше. По этому выбору в таблице 1 стоят остальные задачи эпика: задачи модуля, уроки и развёртывание. После неё эпик идёт до прода без вопросов к автору.
- **Где:** контейнер оркестратора, клон `/workspaces/.epics/e63/spec`, ветка `e63`. Клоны `modules`, `picture-kit`, `widgets` — `just xrepo up e63 …`.
- **Сделать — исследование.** Агенты читают по странам, каждый свою часть; сессия сводит.
  - **Страны.** Обязательны США, Китай, Россия, Индия, Германия и Латинская Америка — не меньше трёх её стран. К ним столько других, чтобы стран вышло не меньше 10, а лучше 14–16: Япония, Южная Корея, Сингапур, Британия, Франция, Венгрия, Польша, Румыния, Болгария, Иран, Турция, Вьетнам, Канада, Австралия. Латинская Америка в числе десяти — одна позиция.
  - **Страна засчитана**, если прочитаны целиком хотя бы две её работы для этого возраста и не меньше 30 задач. «Кенгуру» и другие международные конкурсы считаются отдельно и страну не заменяют. Не открылось — назвать, что и почему, и взять другую работу или другую страну. Обязательную страну заменить нельзя: если открытых работ нет, это вопрос автору.
  - **С чего начать.** Названия — по памяти, адреса не проверены: Россия — «Смарт Кенгуру» 5–6, школьный и муниципальный этапы Всероссийской олимпиады, ЮМШ, «Формула Единства», Турнир Архимеда; США — MOEMS, Math League 5, AMC 8 (верхняя граница), Math Kangaroo 5–6; Китай — 希望杯, 华杯赛, 迎春杯 для 5 класса, HKMOS и IMAS рядом с ним; Индия — NMTC, уровень 5–6 классов, и SOF IMO 5; Германия — Mathematik-Olympiade 5, Adam-Ries-Wettbewerb, Bolyai 5; Латинская Америка — OBMEP Mirim и Nível 1 (Бразилия), Ñandú (Аргентина), OMMEB (Мексика), Olimpiada Recreativa (Венесуэла), OLCOMEP (Коста-Рика); Британия — PMC, UKMT JMC; Франция — FFJM, категория CM; Румыния и Болгария — национальные олимпиады 5 класса; Венгрия — Zrínyi, Bolyai; Япония — 算数オリンピック; Сингапур — SMOPS, SASMO; Австралия — AMC Upper Primary; Канада — конкурсы CEMC (верхняя граница).
  - **Уже прочитано.** Для 4 класса записаны 716 олимпиадных задач уровня 5 и 95 таких задач MathTrail — `/workspaces/.epics/e62/research/`, вне git; адреса — в архиве E62, T1060. Первым делом скопировать папку в `/workspaces/.epics/e63/research/e62/`. Эти задачи входят в счёт частоты, но не заменяют чтения работ самого 5 класса: они собраны из работ для младших.
  - **Возраст.** Класс у стран разный: сравнивать по возрасту, 10–12 лет, и записывать, для какого класса работа.
  - **Общая мерка уровня.** В E62 чтецы разных стран расходились в уровне до целого класса. Поэтому сначала все чтецы оценивают одни и те же 20 задач, сессия сводит расхождения в правило, и только потом они читают свои части.
  - **Запись о задаче** — по образцу `research/brief.md` набора E62, и ещё страна: тема, вторая тема, уровень, картинка, число слов, наибольшее число, действия, идея одной фразой своими словами. Повторы между работами считаются один раз.
  - **Задачи MathTrail** 5–6 классов — `/workspaces/.epics/e54-mathtrail/content/examples`: 272 задачи; какие уже записаны, сказано в `mathtrail.md`.
  - **По каждому типу:** как часто встречается, в скольких странах, доля с картинкой, длина условия, числа и действия; что уровня 5 класса, что ниже, что оставить 6-му.
  - **Преемственность:** что из 36 тем 4 класса продолжается, что вливается, что уходит, что ново. Отдельно проверить отложенное на 5 класс — «наверняка» и принцип Дирихле, проценты, среднее, теорию делимости, логические таблицы — и обещание заглушки: «Pigeonholes, divisibility and logic tables». Инварианты, раскраски и доказательства обещаны 6 классу.
- **Сделать — темы:** предложение автору, 30–36 тем в три яруса (R181), таблицей по образцу описания E62: ID, название, ярус, предпосылки, виды `picture-kit` и чего им не хватает, пример задачи своими словами, частота и число стран, новый шаг урока сверх урока 4 класса, вид `widgets` и есть ли он.
- **Решить при планировании — вопросы автору.** Все — одной сессией, диалогом, по-русски, с рекомендацией; находка объяснена простыми словами в самом вопросе. После них эпик автора не спрашивает.
  1. Темы и ярусы — по таблице.
  2. Пределы чтения. Предложение `course.md` в `modules`: 22 слова в предложении, 110 в условии, уровень чтения 7, у чисел предела нет. Нужен ли предел чисел — сказать по исследованию.
  3. Доля картинок: у R181 для 5 класса 35 %; 4 классу автор поднял долю до 55 %.
  4. Число задач в теме: в 4 классе — 26, 5 эталонов и 21 в пуле.
  5. Что умеет ученик: обыкновенные и десятичные дроби, проценты, отрицательные числа, буква вместо числа. Если войдут десятичные дроби, русскому тексту нужна запятая (R195, Д375): это новая версия формата, `module-kit` и `tutor`, и `spec` отгружается первым. Сказать цену и рекомендацию.
  6. Какой долг взять в эпик: Д93–Д95 `app`, Д137–Д144 `widgets` и что ещё найдётся в `run/DEBT.md` этих репозиториев по листу урока и нужным видам.
  7. Старые папки `.epics` — `e59`, `e62`, `e62-wt`, `e62-wrel`, `shots-T832`: какие удалить. Занято 22 ГБ, свободно 135. Сначала посмотреть, что внутри, и забрать набор инструментов и исследование; `e54-mathtrail` нужен эпику.
  8. Одно слово на всю автономную часть: коммиты и push в `e63`, pull request, merge на зелёных проверках, выпуски, `xrepo ship`, деплой в прод и один повтор деплоя, который упал от временного сбоя чужого сервера; закрытая страница с макетами и задачами. На деплое E62 стоял, потому что повтор не был разрешён заранее.
  9. Сколько эпик стоит — до его начала: E62 вышел в $1 358 по прайсу, 5 класс оценить по выбранному числу тем и задач.
- **Сделать — документы:** исследование, решения автора и таблица тем — в описание эпика; прочитанные работы с адресами — в тело этой задачи, по образцу T1060; R181 — на 5 класс; карточка `modules` в `docs/architecture.md`, `docs/concepts.md`, `docs/product.md`, `docs/repositories.md` — где речь о 1–4 классах, и только то, что верно до выхода класса.
- **Сделать — задачи эпика,** следующими свободными номерами, строкой и телом каждая, по образцу E62:
  - набор инструментов: `/workspaces/.epics/e62/KIT.md` и его файлы — в `/workspaces/.epics/e63`, переделаны на 5 класс и проверены `check-kit.sh`;
  - разделы у предела размера: `just docs-check --room` здесь, `docs-check-repo --room` в `modules`, `picture-kit`, `widgets`; что эпик вытолкнет за предел, получает задачу на разбивку по темам до новой работы (R145);
  - задачи модуля: источник и замыслы тем, сцены и решатели `picture-kit`, эталоны, пулы и переводы пачками тем, сборка;
  - уроки: карта, работа `widgets` по видам, бриф с макетом и урок для каждой темы;
  - выбранный долг и, если он нужен, формат;
  - обход класса на стенде на двух языках;
  - закрытие: гейт, отгрузка, деплой, проверка прода, учёт, замер, закрытая страница.
- **Сделать — готовность к автономной работе.** Проверить каждую новую задачу:
  - «Who» — Claude, «Plan» — «—» или план утверждает оркестратор; шага автора и вопроса ему нет;
  - её вход — файл в ветке `e63` или в `/workspaces/.epics/e63`, а не в этой сессии;
  - сказано, как поступить, если не вышло: тема или урок без зелёных ворот не выпускаются и названы в отчёте, остальное идёт дальше;
  - зависимости без циклов, у каждой темы есть пул, перевод, бриф и урок — сверить скриптом;
  - срок допусков `tutor` (Д33 `tutor`) — 2027-01-17: если эпик трогает `tutor` или `api`, отгрузка успевает раньше, или в эпике есть задача на этот срок.
- **Сделать — передача:** журнал `/workspaces/.epics/e63/notes.md`, промпт автономной сессии `/workspaces/.epics/e63/next-session-prompt.md` — полный, по образцу E62, со словом автора из вопроса 8 — и команда запуска в отчёте.
- **Не делать:** сами задачи модуля, замыслы, уроки и код; связь классов (Д376); ни одной фразы олимпиад или MathTrail — только идеи; ничего о проекте и авторе — на чужие сайты; закрытые, платные и защищённые от роботов страницы не обходить; папки `eval/` модулей не читать.
- **Мой шаг:** ответить на вопросы 1–9 и утвердить план.
- **Как проверить:** список стран с числом работ и задач у каждой — не меньше 10 засчитанных, обязательные среди них; у каждой выбранной темы есть место в задачах модуля и в уроках; сверка скриптом; `just docs-check`; `/code-review high`; коммит и push в `e63`.
- **Разделы:** R166, R178, R181, R189, R193, R195; Д375, Д376; Т-47; T1060, T1178 и описание эпика — `docs/plan/E62.md`; T952 — `docs/plan/E59.md`; `draft/course/lessons-grade-4.md`; `modules` — `sources/olympiad-tasks/course.md`, `sources/olympiad-tasks-4/module.md`.
