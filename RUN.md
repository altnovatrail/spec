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

## Table 1. Current epic — E54. Olympiad Maths, grade 2

The last done epic is E53, [docs/plan/E53.md](docs/plan/E53.md).

**Эпик E54, 2 класс олимпиадной математики.** В курсе «Olympiad Maths» живой только 1 класс — 30 тем, задачи и уроки на двух языках; 2 класс, `novatrail/olympiad-tasks-2`, — заглушка с одной задачей `hello`. Эпик пишет 2 класс тем же путём, что 1-й (R181): около 30 тем по ≈20 задач, каждую задачу пишет агент из замысла темы, её ключ доказывает решатель `picture-kit`, её проверяют ворота и одобряет автор; задач с картинкой не меньше 70 %; английский и русский; выпуск и прод.

**Решено автором (2026-12-21):** следующий эпик — 2 класс курса «Olympiad Maths».

**Решено автором (2026-12-22):** уроки 2 класса — в этом эпике, а не в E55: эпик задумывался целиком, задачи и уроки; E55 таблицы 2 свёрнут сюда, T818–T885. Задачи уроков и закрытие эпика ведёт другая сессия-оркестратор.

**Решено при разбиении** (рекомендации, автор может поменять):
- путь 1 класса без изменений: замыслы тем, решатели и сцены `picture-kit`, эталоны, пулы, ворота-программы и два агента — слепое решение и оригинальность —, вердикт автора у каждой задачи; переписывается только то, что в R181 и карточках говорит «1 класс»;
- темы выбирает автор по исследованию олимпиад 2 класса — T800, как E39 выбирал новые темы 1 класса; разбиение пулов и переводов по темам ниже — на 30 тем, иное число тем меняет диапазоны T804–T811;
- классы не связываются: граф 2 класса не называет навыков 1 класса, О-30 остаётся открытым.

**Исследование (2026-12-21)** — типы задач олимпиад 2 класса по работам, прочитанным целиком, 21 вариант, 271 задача:
- «Смарт Кенгуру» 2 класса 2021, 2023–2026 — <https://files.mathkang.ru/2026/2_2026.pdf>, `2025/2_2025.pdf`, `2024/2-2024.pdf`, `2023/2-2023.pdf`, `2021/2_2021.pdf`;
- Kangaroo Pre-Ecolier: международный 2021 (<https://www.mentalup.co/img/blog/kangaroo-questions/2021_Grade-1-2.pdf>), Пакистан 2023 (<https://ikmc.kangaroo.org.pk/uploads/ikmc/documents/8-PreEcolier_compressed.pdf>), Швеция Milou 2024 и 2025 (<https://ncm.gu.se/media/namnaren/kanguru/2024/problem_facit/K2024_milou_problem.pdf>, <https://ncm.gu.se/media/namnaren/kanguru/2025/problem_7769/2025_milou_problem.pdf>), Норвегия 2024–2026 (matematikksenteret.no); образцы Math Kangaroo USA 2024 и Noetic 2 класса;
- олимпиада лаборатории «2×2» 2 класса 2023–2025 (<https://mathbaby.ru/sites/default/files/olimpiada2023_2klass_resh.pdf>, `olimpiada2025_2klass_resh.pdf`, 2024 — <https://nnov.hse.ru/mirror/pubs/share/896533498.pdf>), «Бельчонок» 2023/24 (<https://dovuz.sfu.ru/upload/iblock/55d/hvzxe170zzcb5l29ocr3c14qkeemy9h4.pdf>), три школьных тура 2 класса;
- задачи MathTrail 1–2 класса — `mathtrail-standalone` 8f61025e, `content/examples`: 214 задач в 10 темах — суммы-хитрости, перебор, столбы и распилы, порядок, чётность и чередование, «наверняка», календарь, часы, фигуры, кубик;
- не открылись: полные варианты Math Kangaroo USA и Noetic — платные, Эстония — 403, сборники Узоровой и Нефёдовой — только в магазинах.

Чаще всего: повороты и зеркала; длины, линейки и периметр; счёт в картинке; равные группы, удвоение и половина; наложение и слои; детали; больше, меньше, уравнять; порядок и места; разряды и цифры; цепочки действий и обратный ход; лабиринты и маршруты; признаки и круги Венна; пропущенные цифры; равные суммы; весы. Редко: часы и календарь, ноги и головы, столбы, возраст, правда и ложь — у «2×2» каждый год. Ни в одном варианте: переливания, развёртки куба, кости и домино, игры с выигрышным ходом. Числа до 100; умножения нет — повторное сложение по 2, 3, 5 и 10 и половина; условие — 5–30 слов у «Кенгуру», 15–50 у российских олимпиад; картинка у 67 % задач. Для каждой темы у `picture-kit` есть вид, у большинства — со сценами 2 класса; чего нет — в таблице.

**Решено автором (2026-12-21):** 30 тем в три яруса, 11 / 10 / 9, по таблице ниже; её порядок — номера тем в задачах T804–T811; тема, продолжающая тему 1 класса, носит её ID — навыки модулей независимы, — новых тем восемь; пределы чтения 2 класса — 15 слов в предложении, 50 в условии, числа до 100, уровень чтения 4; задач с картинкой не меньше 70 %; новых видов `picture-kit` нет; чего ему недостаёт — недостающие решатели, вопросы и сцены 2 класса в последнем столбце — делает T802. Из тем 1 класса во 2-й не идут `positions`, `dominoes`, `matchsticks`, `sure-to-get`; `count-objects` — в `figure-counting` и `layers`, `cubes-and-dice` — в `views`, `ciphers` — в `missing-digits`, `rows-and-columns` — в `number-puzzles`.

| № | Тема | Название | Ярус | Предпосылки | Виды картинок | Чего нет у `picture-kit` для 2 класса |
|---|---|---|---|---|---|---|
| 1 | `balance` | Balances and swaps | 1 | — | `balance` | — |
| 2 | `digits` | Tens, ones and digits | 1 | — | `bits`, `column` | сцены `bits` 2 класса; вопросы разрядов и цифр; решатель `column` |
| 3 | `patterns` | What comes in place 27 | 1 | — | `necklace`, `line`, `tiles`, `choices` | — |
| 4 | `attributes` | Sorting by signs | 1 | — | `features`, `venn`, `branches` | решатели `venn` и `branches` |
| 5 | `lengths` | Lengths, rulers and perimeter | 1 | — | `gauges`, `plane`, `map`, `dotgrid` | решатели `gauges` и `plane`; вопросы длин у `map` и `dotgrid` |
| 6 | `figure-counting` | Shapes to count | 1 | — | `countfig`, `dotgrid`, `grid` | — |
| 7 | `pieces` | Pieces that fit | 1 | — | `pieces`, `tangram`, `tiles`, `choices` | — |
| 8 | `layers` | What lies on top | 1 | — | `layers`, `overlay` | — |
| 9 | `mirror-and-turn` | Mirrors, folds and turns | 1 | — | `figure`, `fold`, `overlay`, `tiles`, `choices` | вопрос поворота у `tiles` |
| 10 | `views` | Cube buildings and views | 1 | — | `cubes`, `views`, `solids` | сцены `views` 2 класса; решатель `solids` |
| 11 | `paths` | Mazes, routes and arrows | 1 | — | `grid`, `commands`, `streets` | — |
| 12 | `compare-groups` | More, fewer, make it equal | 2 | `digits`, `attributes` | `groups`, `containers` | вопрос «уравнять»; решатель `containers` |
| 13 | `equal-groups` | Equal groups, doubles and halves | 2 | `digits`, `patterns` | `groups`, `fraction` | вопросы равных групп; решатель `fraction` |
| 14 | `ordering` | Places, order and swaps | 2 | `balance`, `lengths` | `line` | вопрос обменов |
| 15 | `shape-sums` | Shapes stand for numbers | 2 | `balance`, `digits` | `shapes`, `balance` | — |
| 16 | `number-puzzles` | Walls, magic and equal sums | 2 | `digits` | `pyramid`, `magic`, `target` | — |
| 17 | `rules` | Number chains, forwards and back | 2 | `digits`, `patterns` | `machine`, `states` | сцены 2 класса; обратный ход |
| 18 | `clocks` | Clock times and durations | 2 | `digits` | `clock` | — |
| 19 | `calendar` | Dates and days of the week | 2 | `digits`, `patterns` | `calendar` | — |
| 20 | `cutting` | Equal parts and squares | 2 | `figure-counting`, `pieces` | `cut`, `shade`, `dotgrid`, `grid` | сцены `cut` и `shade` 2 класса; вопрос равных частей у `dotgrid` и `grid` |
| 21 | `posts-and-gaps` | Posts, gaps and cuts | 2 | `lengths` | `line`, `necklace` | — |
| 22 | `coins` | Prices, coins and points | 3 | `digits`, `equal-groups` | `coins`, `target` | — |
| 23 | `legs-and-ears` | Heads, legs and wheels | 3 | `equal-groups` | `groups` | — |
| 24 | `who-has-what` | Who has what | 3 | `attributes`, `ordering` | `puzzlegrid`, `line`, `features` | сцены `puzzlegrid` 2 класса |
| 25 | `missing-digits` | Missing digits and letter sums | 3 | `number-puzzles`, `shape-sums` | `column`, `codes` | решатель `column`; сцены `codes` 2 класса |
| 26 | `enumeration` | How many ways | 3 | `figure-counting`, `ordering` | `groups`, `streets`, `choices` | — |
| 27 | `alternation` | Even and odd, taking turns | 3 | `patterns`, `equal-groups` | `line`, `necklace`, `round`, `gears` | — |
| 28 | `true-and-false` | Who tells the truth | 3 | `attributes`, `ordering` | `signs` | — |
| 29 | `ages` | How old | 3 | `compare-groups`, `rules` | своего вида нет | решатель по данным |
| 30 | `round` | Places round a circle | 3 | `ordering`, `patterns` | `round` | — |

**Общее для задач:**
- задача через репозитории (R166): ветка `e54` в `spec`, `modules`, `picture-kit` и в каждом репозитории, что тронет стенд; клоны — `xrepo up e54 modules picture-kit`, стенду — ещё `api app canvas`; учёт — в `.epics/e54/spec`;
- одна задача — один коммит `-s` в каждом тронутом репозитории; в `spec` учёт задачи — `[x]`, «Сделано», архив `docs/plan/E54.md` (первая сделанная задача заводит его по образцу `E53.md`) — в том же коммите; коммит путей задачи, без `add -A`, `stash`, `reset` и force push; push сразу после коммита; pull request, выпуск и деплой — только T815;
- правила задач — `sources/olympiad-tasks/course.md` `modules`; пределы чтения и доля картинок 2 класса — его `gates.json` по T800; тексты олимпиад и MathTrail дают идеи, не слова;
- автор смотрит задачи на странице проверки `just tasks review` и отвечает общим словом: «годятся» — вердикт `good` каждой задаче страницы с заметкой «A first look; checked again in use.»; глубокая проверка — в работе с ребёнком; ничего о ребёнке — ответов, ошибок, имён — в репозиторий;
- переводы — агенты по конвейеру и словарю `modules`, содержимое проверяют только ворота переводов, автор их не читает (как в E53);
- эпик не меняет, на чём стоит DPIA: данные, хранение и вызовы ИИ те же, меняется только содержимое модуля;
- отчёт задачи кончается промптом следующей сессии.

**Общее для уроков** (T818–T885, решено при разбиении, автор может поменять):
- путь уроков 1 класса (E38, E49, E50): бриф и макет урока в `draft/` `spec`, затем урок `lessons/<topic>.yaml` модуля `olympiad-tasks-2` и что он просит у `widgets` — ходы, векторы, тесты; механики касания R193, этапы Загадка, Ключ, Развилка, Сам, Узнай, Шкатулка, ловушки формата; шаг урока — касание, которое судит программа, перо — только где ответ не перечислить, и его судит ИИ;
- урок 2 класса учит шаг олимпиады 2 класса своей темы — числа до 100, длиннее цепочка, больше условий —, а не повторяет урок 1 класса той же темы: бриф 1 класса — образец, не текст; у восьми новых тем (`digits`, `lengths`, `layers`, `equal-groups`, `missing-digits`, `true-and-false`, `ages`, `round`) урока 1 класса нет;
- где брифы 2 класса, какой вид `widgets` у каждой темы и чего ему не хватает — карта T818; задачи брифов называют вид 1 класса той же темы, карта его подтверждает или меняет;
- Сам урока — задачи на виджете его вида; русский урока — конвейером перевода и словарём `modules`, как у задач;
- ярусы графа по очереди: брифы яруса, просмотр макетов автором одним разом — T831, T854 и T875, уроки яруса, закрытие яруса гейтом и стендом без отгрузки — T843, T865 и T885; отгрузка задач и уроков — одна, T815;
- по агенту на задачу, не больше 15 одновременно; коммитит оркестратор, по одному.

**Решено автором (2026-12-22):** уроки, закрытие и отгрузку эпика ведёт оркестратор автономно; остановок на карте T818 и просмотрах макетов T831, T854, T875 нет — их смотрит и оценивает оркестратор по снимкам, автор проверяет всё в проде на планшете.

**Общее для задач `widgets`** — T819 и T886–T900 (решено T818):
- одна задача — один вид или два небольших; что сделать — раздел вида в карте `draft/course/lessons-grade-2.md` `spec`, «Key» — обязательно, «Сам» — по цене, отложенное — строкой долга `widgets`; задачи разных видов идут параллельно, каждая в своём worktree `widgets` от `e54`, задачи одного вида — по очереди;
- задача меняет только свой вид: `kinds/<kind>/`, `drawing/<kind>/`, раздел вида в `docs/architecture.md` и строки вида в `run/DEBT.md` `widgets`; общее (`cores/`, `drawing/panel.ts`, `template/`, набор картинок вещей `kinds/line/things.ts`) — только где без этого нельзя, и отчёт это называет;
- у каждой нужды — младшая версия схемы сцены вида, векторы сцен и тесты, отказы виджета на двух языках, части с коробками на iPad и на 390 CSS px, цели не меньше 24 × 24; новые пределы — с замером числа состояний решателя;
- урок ждёт задачу своего вида; что всплывёт в брифе позже, делает задача урока, как в E38.

| Status | ID | Task | Who | Plan | Depends on |
|---|---|---|---|---|---|
| [x] | T800 | `spec`: 2 класс — исследование олимпиад, темы, пределы чтения; R181 на курс | я + Claude | да | — |
| [x] | T801 | `modules`: источник 2 класса — правила, ворота, замыслы тем, каталоги, граф навыков | Claude, проверяю я | — | T800 |
| [x] | T802 | `picture-kit`: сцены и решатели тем 2 класса | Claude | — | T801 |
| [x] | T803 | `modules`: эталонные задачи тем 2 класса | Claude, проверяю я | — | T802 |
| [x] | T804 | `modules`: пулы 2 класса — темы 1–6 | Claude, проверяю я | — | T803 |
| [x] | T805 | `modules`: пулы 2 класса — темы 7–12 | Claude, проверяю я | — | T803 |
| [x] | T806 | `modules`: пулы 2 класса — темы 13–18 | Claude, проверяю я | — | T803 |
| [x] | T807 | `modules`: пулы 2 класса — темы 19–24 | Claude, проверяю я | — | T803 |
| [x] | T808 | `modules`: пулы 2 класса — темы 25–30 | Claude, проверяю я | — | T803 |
| [x] | T809 | `modules`: перевод 2 класса — общие части и темы 1–10 | Claude | — | T804, T805 |
| [x] | T810 | `modules`: перевод 2 класса — темы 11–20 | Claude | — | T805, T806, T807 |
| [x] | T811 | `modules`: перевод 2 класса — темы 21–30 | Claude | — | T807, T808 |
| [x] | T812 | `modules`: сборка 2 класса — картинки на двух языках, доля, версия | Claude | — | T809, T810, T811 |
| [x] | T813 | Стенд: обход 2 класса на двух языках, правка найденного | Claude | — | T812 |
| [x] | T814 | Автор проходит 2 класс на стенде | я + Claude | — | T813 |
| [x] | T818 | `spec`: карта уроков 2 класса — шаг каждой темы, вид `widgets`, чего нет | я + Claude | да | T812 |
| [ ] | T819 | `widgets`: `sums` — столбик и числа до 100 | Claude | да | T818 |
| [ ] | T886 | `widgets`: `balance` — ходы касанием, минус в рядах, счёт до 20 | Claude | — | T818 |
| [ ] | T887 | `widgets`: `line` I — дальнее место, длинный ряд строками, картинки вещей | Claude | — | T818 |
| [ ] | T888 | `widgets`: `cards` — два круга признаков | Claude | да | T818 |
| [ ] | T889 | `widgets`: `dots` — прямоугольники, фигура с длинами сторон, числа до 100 | Claude | да | T818 |
| [ ] | T890 | `widgets`: `cells` I — стопка листов и прозрачные карточки | Claude | да | T818 |
| [ ] | T891 | `widgets`: `solids` — здания больше, план дан, вид больше | Claude | — | T818 |
| [ ] | T892 | `widgets`: `cells` II — буквы на карточке, прогоны рамки, пара фигур, варианты на телефоне | Claude | — | T890 |
| [ ] | T820 | `spec`: бриф и макет урока 2 класса `balance` | Claude | — | T818 |
| [ ] | T821 | `spec`: бриф и макет урока 2 класса `digits` | Claude | — | T818 |
| [ ] | T822 | `spec`: бриф и макет урока 2 класса `patterns` | Claude | — | T818 |
| [ ] | T823 | `spec`: бриф и макет урока 2 класса `attributes` | Claude | — | T818 |
| [ ] | T824 | `spec`: бриф и макет урока 2 класса `lengths` | Claude | — | T818 |
| [ ] | T825 | `spec`: бриф и макет урока 2 класса `figure-counting` | Claude | — | T818 |
| [ ] | T826 | `spec`: бриф и макет урока 2 класса `pieces` | Claude | — | T818 |
| [ ] | T827 | `spec`: бриф и макет урока 2 класса `layers` | Claude | — | T818 |
| [ ] | T828 | `spec`: бриф и макет урока 2 класса `mirror-and-turn` | Claude | — | T818 |
| [ ] | T829 | `spec`: бриф и макет урока 2 класса `views` | Claude | — | T818 |
| [ ] | T830 | `spec`: бриф и макет урока 2 класса `paths` | Claude | — | T818 |
| [ ] | T831 | Автор смотрит макеты уроков основ | я + Claude | — | T820–T830 |
| [ ] | T832 | `widgets` + `modules`: урок 2 класса `balance` | Claude | — | T820, T831, T886, T887 |
| [ ] | T833 | `widgets` + `modules`: урок 2 класса `digits` | Claude | — | T821, T831, T819 |
| [ ] | T834 | `widgets` + `modules`: урок 2 класса `patterns` | Claude | — | T822, T831, T887 |
| [ ] | T835 | `widgets` + `modules`: урок 2 класса `attributes` | Claude | — | T823, T831, T888 |
| [ ] | T836 | `widgets` + `modules`: урок 2 класса `lengths` | Claude | — | T824, T831, T889 |
| [ ] | T837 | `widgets` + `modules`: урок 2 класса `figure-counting` | Claude | — | T825, T831, T889 |
| [ ] | T838 | `widgets` + `modules`: урок 2 класса `pieces` | Claude | — | T826, T831, T892 |
| [ ] | T839 | `widgets` + `modules`: урок 2 класса `layers` | Claude | — | T827, T831, T890 |
| [ ] | T840 | `widgets` + `modules`: урок 2 класса `mirror-and-turn` | Claude | — | T828, T831, T890, T892 |
| [ ] | T841 | `widgets` + `modules`: урок 2 класса `views` | Claude | — | T829, T831, T891 |
| [ ] | T842 | `widgets` + `modules`: урок 2 класса `paths` | Claude | — | T830, T831, T892 |
| [ ] | T843 | Закрытие яруса основ: гейт и стенд, без отгрузки | Claude | — | T832–T842 |
| [ ] | T893 | `widgets`: `bars` I — пачки по десять, ряды строками, уравнять, упаковать и раздать | Claude | да | T818 |
| [ ] | T894 | `widgets`: `line` II — счёт с двух концов, обмены, цена разреза | Claude | — | T887 |
| [ ] | T895 | `widgets`: `sums` II — сетка сумм, стена из четырёх рядов, магические фигуры | Claude | — | T819 |
| [ ] | T896 | `widgets`: `expr` и `tree` — удвоить и пополам; деньги до 100 и сдача | Claude | — | T818 |
| [ ] | T897 | `widgets`: `cycle` — минуты, дни дальше 20, месяцы | Claude | — | T818 |
| [ ] | T844 | `spec`: бриф и макет урока 2 класса `compare-groups` | Claude | — | T818 |
| [ ] | T845 | `spec`: бриф и макет урока 2 класса `equal-groups` | Claude | — | T818 |
| [ ] | T846 | `spec`: бриф и макет урока 2 класса `ordering` | Claude | — | T818 |
| [ ] | T847 | `spec`: бриф и макет урока 2 класса `shape-sums` | Claude | — | T818 |
| [ ] | T848 | `spec`: бриф и макет урока 2 класса `number-puzzles` | Claude | — | T818 |
| [ ] | T849 | `spec`: бриф и макет урока 2 класса `rules` | Claude | — | T818 |
| [ ] | T850 | `spec`: бриф и макет урока 2 класса `clocks` | Claude | — | T818 |
| [ ] | T851 | `spec`: бриф и макет урока 2 класса `calendar` | Claude | — | T818 |
| [ ] | T852 | `spec`: бриф и макет урока 2 класса `cutting` | Claude | — | T818 |
| [ ] | T853 | `spec`: бриф и макет урока 2 класса `posts-and-gaps` | Claude | — | T818 |
| [ ] | T854 | Автор смотрит макеты уроков правил | я + Claude | — | T844–T853 |
| [ ] | T855 | `widgets` + `modules`: урок 2 класса `compare-groups` | Claude | — | T844, T854, T893 |
| [ ] | T856 | `widgets` + `modules`: урок 2 класса `equal-groups` | Claude | — | T845, T854, T893 |
| [ ] | T857 | `widgets` + `modules`: урок 2 класса `ordering` | Claude | — | T846, T854, T894 |
| [ ] | T858 | `widgets` + `modules`: урок 2 класса `shape-sums` | Claude | — | T847, T854, T886 |
| [ ] | T859 | `widgets` + `modules`: урок 2 класса `number-puzzles` | Claude | — | T848, T854, T895 |
| [ ] | T860 | `widgets` + `modules`: урок 2 класса `rules` | Claude | — | T849, T854, T896 |
| [ ] | T861 | `widgets` + `modules`: урок 2 класса `clocks` | Claude | — | T850, T854, T897 |
| [ ] | T862 | `widgets` + `modules`: урок 2 класса `calendar` | Claude | — | T851, T854, T897 |
| [ ] | T863 | `widgets` + `modules`: урок 2 класса `cutting` | Claude | — | T852, T854, T892 |
| [ ] | T864 | `widgets` + `modules`: урок 2 класса `posts-and-gaps` | Claude | — | T853, T854, T894 |
| [ ] | T865 | Закрытие яруса правил: гейт и стенд, без отгрузки | Claude | — | T855–T864 |
| [ ] | T898 | `widgets`: `logic` — больше подсказок и таблички правды | Claude | да | T818 |
| [ ] | T899 | `widgets`: `bars` II — двенадцать голов, шесть ног, год для всех | Claude | — | T893 |
| [ ] | T900 | `widgets`: `line` III — кольцо: напротив, считалка, тарелка | Claude | — | T894 |
| [ ] | T866 | `spec`: бриф и макет урока 2 класса `coins` | Claude | — | T818 |
| [ ] | T867 | `spec`: бриф и макет урока 2 класса `legs-and-ears` | Claude | — | T818 |
| [ ] | T868 | `spec`: бриф и макет урока 2 класса `who-has-what` | Claude | — | T818 |
| [ ] | T869 | `spec`: бриф и макет урока 2 класса `missing-digits` | Claude | — | T818 |
| [ ] | T870 | `spec`: бриф и макет урока 2 класса `enumeration` | Claude | — | T818 |
| [ ] | T871 | `spec`: бриф и макет урока 2 класса `alternation` | Claude | — | T818 |
| [ ] | T872 | `spec`: бриф и макет урока 2 класса `true-and-false` | Claude | — | T818 |
| [ ] | T873 | `spec`: бриф и макет урока 2 класса `ages` | Claude | — | T818 |
| [ ] | T874 | `spec`: бриф и макет урока 2 класса `round` | Claude | — | T818 |
| [ ] | T875 | Автор смотрит макеты уроков трудных задач | я + Claude | — | T866–T874 |
| [ ] | T876 | `widgets` + `modules`: урок 2 класса `coins` | Claude | — | T866, T875, T896 |
| [ ] | T877 | `widgets` + `modules`: урок 2 класса `legs-and-ears` | Claude | — | T867, T875, T899 |
| [ ] | T878 | `widgets` + `modules`: урок 2 класса `who-has-what` | Claude | — | T868, T875, T898 |
| [ ] | T879 | `widgets` + `modules`: урок 2 класса `missing-digits` | Claude | — | T869, T875, T819 |
| [ ] | T880 | `widgets` + `modules`: урок 2 класса `enumeration` | Claude | — | T870, T875 |
| [ ] | T881 | `widgets` + `modules`: урок 2 класса `alternation` | Claude | — | T871, T875, T887 |
| [ ] | T882 | `widgets` + `modules`: урок 2 класса `true-and-false` | Claude | — | T872, T875, T898 |
| [ ] | T883 | `widgets` + `modules`: урок 2 класса `ages` | Claude | — | T873, T875, T899 |
| [ ] | T884 | `widgets` + `modules`: урок 2 класса `round` | Claude | — | T874, T875, T900 |
| [ ] | T885 | Закрытие яруса трудных задач: гейт и стенд, без отгрузки | Claude | — | T876–T884 |
| [ ] | T815 | Закрытие эпика: гейт, отгрузка, деплой, учёт, замер | я + Claude | — | T814, T885 |

#### T819. `widgets`: `sums` — столбик и числа до 100

- **Цель:** у `sums` есть столбик — пример в столбик со скрытыми цифрами и переносом — и числа до 100: на нём стоят уроки `digits` и `missing-digits`, на числах до 100 — и `number-puzzles`.
- **Сделать:** по разделу `sums` карты T818 — режим «столбик» целиком: `+` с двумя-тремя слагаемыми и `−` с двумя, числа из одной-двух клеток, ответ до трёх; клетка — цифра, пустая, «?», звёздочка или буква (одна буква — одна цифра, две буквы — две), место переноса над каждым столбцом (заполняется, в условии не дано); ящик цифр 0–9; столбец и клетка — части; цели — цифра, число, буква, сумма скрытых цифр, число заполнений; `fill` и `suppose`, как у других фигур; рисунок столбика на iPad и на 390 CSS px. Числа всех фигур `sums` — 0–100 (кирпичи, ящик, `fill`, состояние, варианты и ключ, магические суммы, область ядра ограничений), замер числа состояний.
- **Решить при планировании:** форма сцены столбика (строки клеток или числа с масками) — по схеме решателя `column` `picture-kit` как образцу, не копии: сцена вида — своя (R184).
- **Как проверить:** `xrepo test widgets --epic e54`; `/code-review high`.
- **Разделы:** карта T818 — «Numbers to 100, every kind», `sums`; `widgets` — раздел `sums` в `docs/architecture.md`; T684, T693 (E38, E49) — образец. Ждут: T833, T879; T895.

#### T886. `widgets`: `balance` — ходы касанием, минус в рядах, счёт до 20

- **Цель:** у `balance` ходы по весам рисуются и играются касанием, в ряду фигур бывает минус, на чаше — до 20 вещей: на этом стоят уроки `balance` и `shape-sums`.
- **Сделать:** по разделу `balance` карты T818 — ходы `off`, `swap`, `share` касанием, весы заново по состоянию, их ручки (Д44 `widgets`); сцена ходов с целью `count` рядом с вариантами-числами (задача Сам с `choice`); счёт вещи на чаше и в `held` — до 20, в рядах фигур — до 12; минус в ряду фигур — линейное ограничение с отрицательными коэффициентами; `suppose {shape, number}` с кольцом вокруг ряда, который ломается; четыре фигуры в четырёх рядах рядом с ящиком из пяти-шести — замер состояний, иначе ящик из четырёх (решить по замеру).
- **Как проверить:** `xrepo test widgets --epic e54`; `/code-review high`.
- **Разделы:** карта T818 — `balance`; Д44 `widgets`; бриф 1 класса `draft/lesson-shape-sums/`. Ждут: T832, T858.

#### T887. `widgets`: `line` I — дальнее место, длинный ряд строками, картинки вещей

- **Цель:** `line` спрашивает узор на месте за нарисованным рядом и раскладывает длинный ряд строками; в наборе вещей есть картинки урока `balance` — на этом стоят уроки `patterns`, `alternation` и картинки `balance`.
- **Сделать:** по разделу `line` карты T818 — цель `pattern` на месте до 100 за рядом (`at`), счёт до `length` за рядом, вопрос о месте n-й вещи; открытый ряд строками — по копии части или по десять мест в строке, номер последнего места у конца строки, строка — часть, строки между показанными опущены, промежутки — по-прежнему части для `bar`; картинки medal, magnet, die, wood, cookie, sock, truck, scissors в общем наборе вещей (`kinds/line/things.ts`, `drawing/line/pictures.ts`).
- **Как проверить:** `xrepo test widgets --epic e54`; `/code-review high`.
- **Разделы:** карта T818 — `line`; бриф 1 класса `draft/lesson-patterns/`. Ждут: T832, T834, T881; T894.

#### T888. `widgets`: `cards` — два круга признаков

- **Цель:** у `cards` есть два пересекающихся круга признаков — на них стоит урок `attributes`.
- **Сделать:** по разделу `cards` карты T818 — два круга с подписью и итогом каждый, рамка вокруг — для тех, кто вне кругов; область — часть (`in-1`, `in-1-2`, `in-2`, `out`); в области — вещи, карточки с числом, число или «?», область карточки следует из её признаков; число области — заполнение из ящика до 100; цель — сколько в заданных областях; рисунок на iPad и на 390 CSS px. В `docs/architecture.md` `widgets` — что два круга теперь режим `cards`, а `venn` остаётся видом трёх и вложенных кругов, не построенным.
- **Как проверить:** `xrepo test widgets --epic e54`; `/code-review high`.
- **Разделы:** карта T818 — `cards`; бриф 1 класса `draft/interactive-lesson/`. Ждут: T835.

#### T889. `widgets`: `dots` — прямоугольники, фигура с длинами сторон, числа до 100

- **Цель:** `dots` считает прямоугольники и рисует плоскую фигуру с длинами сторон — на этом стоят уроки `figure-counting` и `lengths`.
- **Сделать:** по разделу `dots` карты T818 — цель `count` для `rectangle` (квадрат — тоже прямоугольник) на линиях, бумаге и полосах, до 20 копий на телефоне; режим «плоская фигура»: точки с целыми координатами, сторона — часть с длиной («9 см», «?») и засечками равных сторон, цели `perimeter` и `side-length`, ход «написать длину стороны», ход «вынести ступеньки лесенки» к длинной и высокой сторонам; периметр на клетчатой бумаге; ящик чисел — до 100.
- **Как проверить:** `xrepo test widgets --epic e54`; `/code-review high`.
- **Разделы:** карта T818 — `dots`; бриф 1 класса `draft/lesson-figure-counting/`. Ждут: T836, T837.

#### T890. `widgets`: `cells` I — стопка листов и прозрачные карточки

- **Цель:** стопка листов и прозрачные карточки `cells` нарисованы и играются — на них стоят уроки `layers` и `mirror-and-turn`.
- **Сделать:** по разделу `cells` карты T818 — нарисовать `pile` и `overlay` (Д51 `widgets`): лист — часть, ход `lift` (снять верхний, отказ на накрытом), ряд порядка для заполнения, лист-треугольник, ключ `untold`, где подходят два порядка; прозрачная карточка — часть, фигура в квадрате рядом с цветами, карточка, перевёрнутая или повёрнутая на четверть до наложения.
- **Как проверить:** `xrepo test widgets --epic e54`; `/code-review high`.
- **Разделы:** карта T818 — `cells`; Д51 `widgets`. Ждут: T839, T840; T892.

#### T891. `widgets`: `solids` — здания больше, план дан, вид больше

- **Цель:** `solids` рисует здания 2 класса и их план — на этом стоит урок `views`.
- **Сделать:** по разделу `solids` карты T818 — три ряда, башни до 5, до 20 кубиков; план как картинка условия с данными числами; вид 3 столбца × 5 клеток для раскраски, цель `view` проверяется на состоянии без графа всех раскрасок.
- **Как проверить:** `xrepo test widgets --epic e54`; `/code-review high`.
- **Разделы:** карта T818 — `solids`; бриф 1 класса `draft/lesson-views/`. Ждут: T841.

#### T892. `widgets`: `cells` II — буквы на карточке, прогоны рамки, пара фигур, варианты на телефоне

- **Цель:** у `cells` есть то, что просят уроки `mirror-and-turn`, `paths`, `pieces` и `cutting` сверх стопки и прозрачных карточек.
- **Сделать:** по разделу `cells` карты T818 — знак `letter` на карточке: буква сцены на языке урока, слева, посередине или справа, отражается как знак; каждый прогон рамки повтора — часть, которую тап зачёркивает; `polyomino_fill` с набором и двумя фигурами даёт ключ пары, шесть фигур из шести клеток рядом с доской из 16 — на телефоне; варианты разрезов листа 4 × 4 — на телефоне (замер).
- **Как проверить:** `xrepo test widgets --epic e54`; `/code-review high`.
- **Разделы:** карта T818 — `cells`; брифы 1 класса `draft/lesson-mirror-and-turn/`, `draft/lesson-paths/`, `draft/lesson-pieces/`, `draft/lesson-cutting/`. Ждут: T838, T840, T842, T863.

#### T820. `spec`: бриф и макет урока 2 класса `balance`

- **Цель:** бриф урока `balance` 2 класса — шаг темы по карте T818 — и его макет в `draft/mockup/`.
- **Сделать:** как бриф 1 класса той же темы и его задача (T683, E38): этапы, шаги Ключа, Развилка с ловушками, Сам, Узнай, Шкатулка, карточка взрослого — сценами и числами 2 класса по замыслу и эталонам темы; вид — `balance`, как у 1 класса, если карта не скажет иначе; чего виду не хватает — разделом «What this lesson needs that is not there yet».
- **Как проверить:** `just mockup-test`; `just docs-check`; автор — состояния в браузере, в просмотре яруса.
- **Разделы:** карта T818; замысел темы `modules`; R189, R193; бриф 1 класса `balance`.

#### T821. `spec`: бриф и макет урока 2 класса `digits`

Как T820: тема `digits`; урока 1 класса у темы нет — вид по карте T818.

#### T822. `spec`: бриф и макет урока 2 класса `patterns`

Как T820: тема `patterns`; вид 1 класса — `line`, образец — бриф 1 класса `patterns`.

#### T823. `spec`: бриф и макет урока 2 класса `attributes`

Как T820: тема `attributes`; вид 1 класса — `cards`, образец — бриф 1 класса `attributes`.

#### T824. `spec`: бриф и макет урока 2 класса `lengths`

Как T820: тема `lengths`; урока 1 класса у темы нет — вид по карте T818.

#### T825. `spec`: бриф и макет урока 2 класса `figure-counting`

Как T820: тема `figure-counting`; вид 1 класса — `dots`, образец — бриф 1 класса `figure-counting`.

#### T826. `spec`: бриф и макет урока 2 класса `pieces`

Как T820: тема `pieces`; вид 1 класса — `cells`, образец — бриф 1 класса `pieces`.

#### T827. `spec`: бриф и макет урока 2 класса `layers`

Как T820: тема `layers`; урока 1 класса у темы нет — вид по карте T818.

#### T828. `spec`: бриф и макет урока 2 класса `mirror-and-turn`

Как T820: тема `mirror-and-turn`; вид 1 класса — `cells`, образец — бриф 1 класса `mirror-and-turn`.

#### T829. `spec`: бриф и макет урока 2 класса `views`

Как T820: тема `views`; вид 1 класса — `solids`, образец — бриф 1 класса `views`.

#### T830. `spec`: бриф и макет урока 2 класса `paths`

Как T820: тема `paths`; вид 1 класса — `cells`, образец — бриф 1 класса `paths`.

#### T831. Автор смотрит макеты уроков основ

- **Цель:** автор принимает брифы и макеты 11 уроков яруса основ до самих уроков.
- **Сделать:** `just mockup` — состояния каждого урока на двух языках; замечания — правкой брифа той же задачей или строкой долга.
- **Мой шаг:** просмотреть макеты.
- **Разделы:** T820–T830.

#### T832. `widgets` + `modules`: урок 2 класса `balance`

- **Цель:** урок `balance` в `olympiad-tasks-2` на двух языках.
- **Сделать:** в `widgets` — что бриф T820 записал виду, с векторами и тестами; `lessons/balance.yaml` модуля `olympiad-tasks-2` по брифу — сцены — векторы `widgets` один в один, Сам — задачи на виджете, класс урока, приёмы шкатулки; русский — конвейером перевода и словарём `modules`; гейт `modules`, сборка.
- **Как проверить:** `xrepo test widgets --epic e54`, `xrepo test modules --epic e54`; `/code-review high`.
- **Разделы:** бриф T820; T671, T693 (E38, E49) — образец.

#### T833. `widgets` + `modules`: урок 2 класса `digits`

Как T832: тема `digits`, бриф T821.

#### T834. `widgets` + `modules`: урок 2 класса `patterns`

Как T832: тема `patterns`, бриф T822.

#### T835. `widgets` + `modules`: урок 2 класса `attributes`

Как T832: тема `attributes`, бриф T823.

#### T836. `widgets` + `modules`: урок 2 класса `lengths`

Как T832: тема `lengths`, бриф T824.

#### T837. `widgets` + `modules`: урок 2 класса `figure-counting`

Как T832: тема `figure-counting`, бриф T825.

#### T838. `widgets` + `modules`: урок 2 класса `pieces`

Как T832: тема `pieces`, бриф T826.

#### T839. `widgets` + `modules`: урок 2 класса `layers`

Как T832: тема `layers`, бриф T827.

#### T840. `widgets` + `modules`: урок 2 класса `mirror-and-turn`

Как T832: тема `mirror-and-turn`, бриф T828.

#### T841. `widgets` + `modules`: урок 2 класса `views`

Как T832: тема `views`, бриф T829.

#### T842. `widgets` + `modules`: урок 2 класса `paths`

Как T832: тема `paths`, бриф T830.

#### T843. Закрытие яруса основ: гейт и стенд

- **Цель:** 11 уроков яруса основ собраны и проходятся на стенде.
- **Сделать:** `xrepo gate` тронутых репозиториев; брифы и макеты — к урокам, как они собраны; стенд `--ai` — каждый урок на `en` и `ru`, обход Playwright из контейнера `app`; найденное — правкой или строкой долга. Без отгрузки: она одна, T815.
- **Как проверить:** гейт зелёный; отчёт обхода.
- **Разделы:** T689, T717 (E38, E49) — образец.

#### T893. `widgets`: `bars` I — пачки по десять, ряды строками, уравнять, упаковать и раздать

- **Цель:** `bars` держит числа до 100 пачками по десять и длинными рядами строками, уравнивает три группы, упаковывает и раздаёт — на этом стоят уроки `compare-groups` и `equal-groups`, основа `legs-and-ears` и `ages`.
- **Сделать:** по разделу `bars` карты T818 — пределы: до 24 вещей в группе, 100 всего, 6 групп, ключ до 100 (замер состояний `move` и `add`); пачка по десять — часть и один ход; ряд или полоса длиннее десяти — строками по десять, клетки и промежутки — части; цель `even-out` для трёх-четырёх групп; цель `to-reach` ряда (Сам); ходы `pack {size}` и `deal` в n пустых держателей, цели `total`, `in-each`, `groups {size, round}`; группа с `copies` (Сам).
- **Как проверить:** `xrepo test widgets --epic e54`; `/code-review high`.
- **Разделы:** карта T818 — «Numbers to 100, every kind», `bars`; бриф 1 класса `draft/lesson-compare-groups/`. Ждут: T855, T856; T899.

#### T894. `widgets`: `line` II — счёт с двух концов, обмены, цена разреза

- **Цель:** у `line` есть то, что просят уроки `ordering` и `posts-and-gaps`.
- **Сделать:** по разделу `line` карты T818 — место, считанное с конца, и сколько между двумя местами; номера мест скрыты или с конца; обмен двух названных в `story` и обмен соседей с целью `sorted` (Сам); минуты или метры на разрез или промежуток рядом с шагом и его счётчик; невидимая середина ряда (Сам).
- **Как проверить:** `xrepo test widgets --epic e54`; `/code-review high`.
- **Разделы:** карта T818 — `line`; брифы 1 класса `draft/lesson-ordering/`, `draft/lesson-posts-and-gaps/`. Ждут: T857, T864; T900.

#### T895. `widgets`: `sums` II — сетка сумм, стена из четырёх рядов, магические фигуры

- **Цель:** у `sums` есть сетка с суммами строк и столбцов — на ней стоит урок `number-puzzles`.
- **Сделать:** по разделу `sums` карты T818 — фигура «сетка»: 2–3 × 2–3 клетки, сумма в конце каждой строки и столбца, диагонали по желанию, строка, столбец и диагональ — части, которые тап обводит целиком; стена из 4 рядов, магический квадрат со стороной 3, треугольник со стороной 4, крест с плечом 2 (Сам).
- **Как проверить:** `xrepo test widgets --epic e54`; `/code-review high`.
- **Разделы:** карта T818 — `sums`; бриф 1 класса `draft/lesson-number-puzzles/`, `draft/lesson-rows-and-columns/`. Ждут: T859.

#### T896. `widgets`: `expr` и `tree` — удвоить и пополам; деньги до 100 и сдача

- **Цель:** `expr` удваивает и делит пополам на числах до 100, `tree` платит до 100 монетой 50 и считает сдачу лотком — на этом стоят уроки `rules` и `coins`.
- **Сделать:** по разделам `expr` и `tree` карты T818 — `expr`: плитки 0–100, коробки ±1–50, коробки «удвоить» и «пополам» и обратные им в перевёрнутой машине, подписи — слова сцены; ответ-коробка — ключ части, не текст; `tree`: монета 50 в держателях и полоске, цены и суммы до 100, цель `change`, которую выполняет лоток (с ценой он даёт монету оплаты), без варианта; счёт лотка от цены.
- **Как проверить:** `xrepo test widgets --epic e54`; `/code-review high`.
- **Разделы:** карта T818 — `expr`, `tree`; брифы 1 класса `draft/lesson-rules/`, `draft/lesson-coins/`. Ждут: T860, T876.

#### T897. `widgets`: `cycle` — минуты, дни дальше 20, месяцы

- **Цель:** часы `cycle` идут по пять минут, колесо дней считает дальше 20 — на этом стоят уроки `clocks` и `calendar`.
- **Сделать:** по разделу `cycle` карты T818 — часы поворачиваются по пять минут, короткая стрелка идёт дальше, когда длинная проходит 12; любое время с шагом пять минут; цели `later` и `earlier` в минутах, `how-long` в часах и минутах с ключом `[ч, м]`, `which` и `next` по минутам; прыжки и счёт дней — до ±31; колесо месяцев, листки с месяцем, на странице — сколько таких дней (Сам).
- **Как проверить:** `xrepo test widgets --epic e54`; `/code-review high`.
- **Разделы:** карта T818 — `cycle`; Д63 `widgets`; брифы 1 класса `draft/lesson-clocks/`, `draft/lesson-calendar/`. Ждут: T861, T862.

#### T844. `spec`: бриф и макет урока 2 класса `compare-groups`

Как : тема `compare-groups`; вид 1 класса — `bars`, образец — бриф 1 класса `compare-groups`.

#### T845. `spec`: бриф и макет урока 2 класса `equal-groups`

Как T820: тема `equal-groups`; урока 1 класса у темы нет — вид по карте T818.

#### T846. `spec`: бриф и макет урока 2 класса `ordering`

Как T820: тема `ordering`; вид 1 класса — `line`, образец — бриф 1 класса `ordering`.

#### T847. `spec`: бриф и макет урока 2 класса `shape-sums`

Как T820: тема `shape-sums`; вид 1 класса — `balance`, образец — бриф 1 класса `shape-sums`.

#### T848. `spec`: бриф и макет урока 2 класса `number-puzzles`

Как T820: тема `number-puzzles`; вид 1 класса — `sums`, образец — бриф 1 класса `number-puzzles`.

#### T849. `spec`: бриф и макет урока 2 класса `rules`

Как T820: тема `rules`; вид 1 класса — `expr`, образец — бриф 1 класса `rules`.

#### T850. `spec`: бриф и макет урока 2 класса `clocks`

Как T820: тема `clocks`; вид 1 класса — `cycle`, образец — бриф 1 класса `clocks`.

#### T851. `spec`: бриф и макет урока 2 класса `calendar`

Как T820: тема `calendar`; вид 1 класса — `cycle`, образец — бриф 1 класса `calendar`.

#### T852. `spec`: бриф и макет урока 2 класса `cutting`

Как T820: тема `cutting`; вид 1 класса — `cells`, образец — бриф 1 класса `cutting`.

#### T853. `spec`: бриф и макет урока 2 класса `posts-and-gaps`

Как T820: тема `posts-and-gaps`; вид 1 класса — `line`, образец — бриф 1 класса `posts-and-gaps`.

#### T854. Автор смотрит макеты уроков правил

- **Цель:** автор принимает брифы и макеты 10 уроков яруса правил до самих уроков.
- **Сделать:** `just mockup` — состояния каждого урока на двух языках; замечания — правкой брифа той же задачей или строкой долга.
- **Мой шаг:** просмотреть макеты.
- **Разделы:** T844–T853.

#### T855. `widgets` + `modules`: урок 2 класса `compare-groups`

Как T832: тема `compare-groups`, бриф T844.

#### T856. `widgets` + `modules`: урок 2 класса `equal-groups`

Как T832: тема `equal-groups`, бриф T845.

#### T857. `widgets` + `modules`: урок 2 класса `ordering`

Как T832: тема `ordering`, бриф T846.

#### T858. `widgets` + `modules`: урок 2 класса `shape-sums`

Как T832: тема `shape-sums`, бриф T847.

#### T859. `widgets` + `modules`: урок 2 класса `number-puzzles`

Как T832: тема `number-puzzles`, бриф T848.

#### T860. `widgets` + `modules`: урок 2 класса `rules`

Как T832: тема `rules`, бриф T849.

#### T861. `widgets` + `modules`: урок 2 класса `clocks`

Как T832: тема `clocks`, бриф T850.

#### T862. `widgets` + `modules`: урок 2 класса `calendar`

Как T832: тема `calendar`, бриф T851.

#### T863. `widgets` + `modules`: урок 2 класса `cutting`

Как T832: тема `cutting`, бриф T852.

#### T864. `widgets` + `modules`: урок 2 класса `posts-and-gaps`

Как T832: тема `posts-and-gaps`, бриф T853.

#### T865. Закрытие яруса правил: гейт и стенд

- **Цель:** 10 уроков яруса правил собраны и проходятся на стенде.
- **Сделать:** `xrepo gate` тронутых репозиториев; брифы и макеты — к урокам, как они собраны; стенд `--ai` — каждый урок на `en` и `ru`, обход Playwright из контейнера `app`; найденное — правкой или строкой долга. Без отгрузки: она одна, T815.
- **Как проверить:** гейт зелёный; отчёт обхода.
- **Разделы:** T689, T717 (E38, E49) — образец.

#### T898. `widgets`: `logic` — больше подсказок и таблички правды

- **Цель:** у `logic` до шести подсказок и режим табличек — на этом стоят уроки `who-has-what` и `true-and-false`.
- **Сделать:** по разделу `logic` карты T818 — до шести подсказок или подсказка `one-of` для таблицы; режим табличек: два-четыре сундука, двери или человека с подписью и одной фразой, слова — сцены, смысл — в закрытых терминах вида; приз; правило (все ложны, одна верна, одна ложна, рыцари и лжецы); таблица «случаи × таблички»; `suppose {case}` кладёт ✓ или ✗ каждой табличке и обводит нарушенное правило; цели где, кто, сколько.
- **Как проверить:** `xrepo test widgets --epic e54`; `/code-review high`.
- **Разделы:** карта T818 — `logic`; бриф 1 класса `draft/lesson-who-has-what/`. Ждут: T878, T882.

#### T899. `widgets`: `bars` II — двенадцать голов, шесть ног, год для всех

- **Цель:** у `bars` есть то, что просят уроки `legs-and-ears` и `ages` сверх T893.
- **Сделать:** по разделу `bars` карты T818 — до 12 голов, вещь из 6 частей; ход «год» — по вещи в каждый ряд сразу — и обратный ему; цели `age`, `age-gap`, `sum-of-ages`, `years-until`, `years-ago` на рядах.
- **Как проверить:** `xrepo test widgets --epic e54`; `/code-review high`.
- **Разделы:** карта T818 — `bars`; бриф 1 класса `draft/lesson-legs-and-ears/`. Ждут: T877, T883.

#### T900. `widgets`: `line` III — кольцо: напротив, считалка, тарелка

- **Цель:** кольцо `line` знает «напротив» — на этом стоит урок `round`.
- **Сделать:** по разделу `line` карты T818 — цель и подсказка `opposite` на кольце; считалка (`nth-out`, `last-left`) с `cross_out`, повёрнутая тарелка (`after`), невидимое кольцо с хордами, места, куда прыгун попал на кольце (Сам).
- **Как проверить:** `xrepo test widgets --epic e54`; `/code-review high`.
- **Разделы:** карта T818 — `line`; Д63 `widgets`. Ждут: T884.

#### T866. `spec`: бриф и макет урока 2 класса `coins`

Как : тема `coins`; вид 1 класса — `tree`, образец — бриф 1 класса `coins`.

#### T867. `spec`: бриф и макет урока 2 класса `legs-and-ears`

Как T820: тема `legs-and-ears`; вид 1 класса — `bars`, образец — бриф 1 класса `legs-and-ears`.

#### T868. `spec`: бриф и макет урока 2 класса `who-has-what`

Как T820: тема `who-has-what`; вид 1 класса — `logic`, образец — бриф 1 класса `who-has-what`.

#### T869. `spec`: бриф и макет урока 2 класса `missing-digits`

Как T820: тема `missing-digits`; урока 1 класса у темы нет — вид по карте T818.

#### T870. `spec`: бриф и макет урока 2 класса `enumeration`

Как T820: тема `enumeration`; вид 1 класса — `tree`, образец — бриф 1 класса `enumeration`.

#### T871. `spec`: бриф и макет урока 2 класса `alternation`

Как T820: тема `alternation`; вид 1 класса — `line`, образец — бриф 1 класса `alternation`.

#### T872. `spec`: бриф и макет урока 2 класса `true-and-false`

Как T820: тема `true-and-false`; урока 1 класса у темы нет — вид по карте T818.

#### T873. `spec`: бриф и макет урока 2 класса `ages`

Как T820: тема `ages`; урока 1 класса у темы нет — вид по карте T818.

#### T874. `spec`: бриф и макет урока 2 класса `round`

Как T820: тема `round`; урока 1 класса у темы нет — вид по карте T818.

#### T875. Автор смотрит макеты уроков трудных задач

- **Цель:** автор принимает брифы и макеты 9 уроков яруса трудных задач до самих уроков.
- **Сделать:** `just mockup` — состояния каждого урока на двух языках; замечания — правкой брифа той же задачей или строкой долга.
- **Мой шаг:** просмотреть макеты.
- **Разделы:** T866–T874.

#### T876. `widgets` + `modules`: урок 2 класса `coins`

Как T832: тема `coins`, бриф T866.

#### T877. `widgets` + `modules`: урок 2 класса `legs-and-ears`

Как T832: тема `legs-and-ears`, бриф T867.

#### T878. `widgets` + `modules`: урок 2 класса `who-has-what`

Как T832: тема `who-has-what`, бриф T868.

#### T879. `widgets` + `modules`: урок 2 класса `missing-digits`

Как T832: тема `missing-digits`, бриф T869.

#### T880. `widgets` + `modules`: урок 2 класса `enumeration`

Как T832: тема `enumeration`, бриф T870.

#### T881. `widgets` + `modules`: урок 2 класса `alternation`

Как T832: тема `alternation`, бриф T871.

#### T882. `widgets` + `modules`: урок 2 класса `true-and-false`

Как T832: тема `true-and-false`, бриф T872.

#### T883. `widgets` + `modules`: урок 2 класса `ages`

Как T832: тема `ages`, бриф T873.

#### T884. `widgets` + `modules`: урок 2 класса `round`

Как T832: тема `round`, бриф T874.

#### T885. Закрытие яруса трудных задач: гейт и стенд

- **Цель:** 9 уроков яруса трудных задач собраны и проходятся на стенде.
- **Сделать:** `xrepo gate` тронутых репозиториев; брифы и макеты — к урокам, как они собраны; стенд `--ai` — каждый урок на `en` и `ru`, обход Playwright из контейнера `app`; найденное — правкой или строкой долга. Без отгрузки: она одна, T815.
- **Как проверить:** гейт зелёный; отчёт обхода.
- **Разделы:** T689, T717 (E38, E49) — образец.

#### T815. Закрытие эпика: гейт, отгрузка, деплой, учёт, замер

- **Цель:** 2 класс — задачи и уроки — в проде, эпик в архиве.
- **Сделать:** `xrepo gate`; «да» автора; `xrepo ship` — `picture-kit` и `widgets`, затем `modules` с их пинами (`spec` первым, если уроки меняли формат или протокол виджета), затем `api` с новым `modules.json` и `infra`; `spec` последним, после паузы на учёт; пины `picture-kit` и `modules` в `api` — рукой, где `xrepo` их не играет (Д369, Д373), как в отгрузке E53; деплой `infra`; эпик в `docs/plan/E54.md` по RUN.md, Epics; замер `just tokens-report --since <первый день эпика> --row` — строка measurements 1.9; входящие (правило 13).
- **Как проверить:** проверки и выпуски каждого pull request зелёные; прод — 2 класс подключается, его задачи и уроки проходятся на двух языках.
- **Мой шаг:** «да» на отгрузку.
- **Разделы:** RUN.md, Epics; README оркестратора, раздел о `xrepo`; Д369, Д373.
