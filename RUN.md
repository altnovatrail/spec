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

## Table 1. Current epic — E59. Olympiad Maths, grade 3

The last done epic is E56, [docs/plan/E56.md](docs/plan/E56.md).

**Эпик E59, 3 класс олимпиадной математики — задачи и уроки.** В курсе «Olympiad Maths» живые 1 и 2 классы: по 30 тем, задачи и уроки на английском и русском. 3 класс, `novatrail/olympiad-tasks-3`, — заглушка с одной задачей. Эпик пишет 3 класс тем же путём (R181), задачи и уроки вместе, и доводит его до прода. Образец — эпик E54, [docs/plan/E54.md](docs/plan/E54.md).

**Решено автором (2026-12-24):**
- следующий эпик — 3 класс курса «Olympiad Maths», задачи и уроки в одном эпике;
- первая задача, T952, — исследование: какие задачи войдут в 3 класс; остальные задачи эпика созданы по её итогу.

**Решено при разбиении** (рекомендации, автор может поменять):
- путь 2 класса: замыслы тем, решатели и сцены `picture-kit`, эталоны, пулы, ворота, переводы, сборка; карта уроков, работа видов `widgets`, брифы с макетами, уроки по ярусам; стенд; одна отгрузка в конце;
- из строки E59 таблицы 2, куда её записал анализ «Живого модуля» (T427), в эпик перешли две работы, обе до пулов: ворота читают и «случай попроще», подсказку и решение — во 2 классе они после всех ворот были неверны в 106 задачах; записывается каждая попытка написать задачу, а не только последняя, — отсюда цена принятой задачи и доля отказов каждых ворот;
- писатель задач остаётся в `modules` (рекомендация Т-47); связь классов не строится (Д376): граф 3 класса не называет навыков 1 и 2 классов.

**Исследование (2026-12-24)** — типы задач олимпиад 3 класса, 30 работ, 440 разных задач; уровни — оценка читавших:
- «Смарт Кенгуру» 3–4 классов 2021–2026, 120 задач — <https://files.mathkang.ru/2026/3-4_2026.pdf>, `2025/3-4_2025.pdf`, `2024/3-4-2024.pdf`, `2023/3-4-2023.pdf`, `2022/3-4-2022.pdf`, `2021/3-4_2021.pdf`;
- Kangaroo Ecolier 2019–2026, 192 задачи, по одной работе на год: Швеция 2026 (<https://ncm.gu.se/wp-content/uploads/2026/03/Ecolier_problem_ENG.pdf>), Норвегия 2024 (<https://matematikksenteret.no/sites/default/files/attachments/Kenguru/Ecolier%202024%20engelsk.pdf>), Австрия 2019, 2022, 2023 и 2025 и Бразилия 2020 (второй тур) и 2021 — <https://www.matematica.pt/en/docs/kangaroo/enunciados/2025/2025_Ecolier.pdf> и так же по годам; работы Пакистана, Норвегии, Швеции и Австрии тех же лет прочитаны и дважды не сочтены;
- олимпиады самого 3 класса, 128 задач: «2×2» 2022, 2023, 2025 и 2026 (<https://mathbaby.ru/sites/default/files/olimpiada2022_3klass.pdf>, `olimpiada2023_3klass_resh.pdf`, `olimpiada2025_3klass_resh.pdf`, `olimpiada2026_3klass_resh.pdf`), 2024 (<https://nnov.hse.ru/mirror/pubs/share/896533693.pdf>) и осень 2023 (<https://nnov.hse.ru/mirror/pubs/share/867257361.pdf>); «Бельчонок» 2023/24 — финал (<https://dovuz.sfu.ru/upload/iblock/fe7/wekc5cdf3olg4trkga94uvemqfvoxass.pdf>) и отбор (<https://dovuz.sfu.ru/upload/iblock/55a/r995lxzllc8z7j3sqyd1xesekag5p4ga.pdf>); пригласительный тур Всероссийской олимпиады 2020–2024, по 8 задач (<https://vos.olimpiada.ru/upload/files/Arhive_tasks/2024-25/prigl/math/tasks-math-3-prigl-msk-24-25.pdf> и так же за другие годы, 2023 — <https://tasks.olimpiada.ru/upload/files/tasks/72/2022/sol-math-3-prigl-sirius-23-24.pdf>); вступительная работа лицея 1533, 2023 (<https://global.s3.cloud.ru/olmath-files/lit-1533/3kl-2023-v1.pdf>); два школьных тура (<https://infourok.ru/olimpiada-po-matematike-3-klass-7482408.html>, <https://infourok.ru/olimpiada-po-matematike-3-klass-7059551.html>) — только текстом, без картинок;
- задачи MathTrail 3–4 классов — `mathtrail-standalone` 8f61025e, `content/examples`: 267 задач в 12 темах;
- не открылись: полные варианты Math Kangaroo USA 3–4 — на страницах только описание — и работа 3 класса на edu.tatar.ru (404).

По силам третьекласснику 49 % задач, 41 % — уровня 4 класса, 10 % — выше. Картинка у 57 %. Условие — в середине 21 слово у «Кенгуру», 34 у Ecolier, 38 у российских олимпиад; длиннее 70 слов — 11 задач. Трудность — в числе условий и случаев, не в числах: у «Кенгуру» и Ecolier 70 % задач — в пределах 20. Чаще всего: детали, во сколько раз и сравнение, длины, цифры, числовые фигуры, порядок, маршруты, постройки. Правда и ложь — в 10 из 13 олимпиад самого 3 класса, в «Смарт Кенгуру» — ни разу, в Ecolier — две. Единицы измерения («Смарт Кенгуру», 5 задач) и «наибольшее, наименьшее» (18 задач, чаще вторым признаком) — не темы, а вопросы внутри тем. Отложенное E39 и E54: развёртки и кубики — 9 задач, взяты; «наверняка» — 2, у MathTrail 25, взято; переливания — одна, выше 3 класса, у MathTrail около десятка, взяты словом автора; игр с выигрышным ходом нет ни одной — не взяты; фальшивая монета — 2, выше 3 класса, не взята. Обещанное слоганом заглушки — перебор, часы и календарь, фигуры на клетках — взято.

**Решено автором (2026-12-24, T952):**
- 33 темы в три яруса, 10 / 12 / 11, по таблице ниже; её порядок — номера тем в задачах T957–T966. Предложено было 30; переливания, столбы и монеты добавил автор;
- пределы чтения 3 класса — 18 слов в предложении, 70 в условии, числа до 1000, уровень чтения 5; картинка — не меньше чем у 55 % задач;
- автор не читает выборку задач до выпуска: читают агенты, автор проходит класс в проде (R181);
- проверок автора внутри эпика нет: он проверяет всё в проде, когда всё задеплоено, — T969, T981, T1005 и T1030 сняты, «да» на отгрузку дано заранее;
- платный замер — все задачи один раз слепо решает модель другого провайдера, потолок $20 (T963); в тот же день автор его отменил: «решение другим провайдером не требуется».

**Решено в T952** (рекомендации, автор может поменять):
- 21 задача в теме, 5 эталонов и 16 в пуле, — 693 в классе;
- ученик знает таблицу умножения и знаки × и ÷, деление с остатком, половину, треть и четверть, граммы, килограммы и литры, время до минуты; не знает дробей вообще, скорости как формулы и отрицательных чисел;
- из тем 2 класса не идут `balance` — в `shape-sums`, `figure-counting` — в `area` и `matchsticks`, `layers` — в `mirror-and-turn`, `alternation` и `round` — в `remainders`, `ages` — в `compare-groups`; ID `matchsticks`, `sure-to-get` и `rows-and-columns` — из 1 класса.

✦ — темы нет во 2 классе. Частота — сколько из 440 задач на эту тему, сложены влившиеся в неё типы. «Чего нет у `picture-kit`» — по беглому разбору, точный список даёт T954.

| № | Тема | Название | Ярус | Предпосылки | Виды картинок | Чего нет у `picture-kit` | Пример | Частота | Урок: новый шаг | Вид `widgets` |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `equal-groups` | Группы, умножение, делёж | 1 | — | `groups`, `bars` | сцены 3 класса | В 4 коробках по 6 карандашей, раздали поровну троим. Сколько каждому? | 13 | умножить, потом разделить | `bars` |
| 2 | `digits` | Цифры числа | 1 | — | `bits`, `column` | сотни | Самое маленькое трёхзначное число из карточек 3, 0, 7, 5? | 19 | выбирать цифру с первого места | `sums` |
| 3 | `patterns` | Растущие ряды | 1 | — | `growth`, `line`, `necklace` | сцены `growth` младше 6 класса | 1, 3, 5 кубиков… Сколько в 10-й фигуре? | 10 | правило роста вместо счёта подряд | `line` |
| 4 | `attributes` | Признаки и круги | 1 | — | `venn`, `features`, `branches` | — | Из 25 детей 14 плавают, 12 рисуют, 4 — ничего. Сколько делают и то и другое? | 13 | лишние посчитаны дважды | `cards` |
| 5 | `lengths` | Длины и периметр | 1 | — | `plane`, `gauges`, `dotgrid`, `map` | — | Три квадрата со стороной 4 см сложили в полоску. Её периметр? | 20 | внутренние стороны не считаются | `dots` |
| 6 | `area` ✦ | Площадь на клетках | 1 | — | `shade`, `dotgrid`, `grid` | вопрос площади у `dotgrid` | Какая фигура больше, если в ней есть половинки клеток? | 10 | сложить половинки в целые | `cells`, новый режим |
| 7 | `pieces` | Детали | 1 | — | `pieces`, `tangram`, `tiles` | — | Какой кусок закроет дыру в коврике, если его можно повернуть? | 22 | пара деталей с поворотом | `cells` |
| 8 | `mirror-and-turn` | Зеркала, сгибы, слои | 1 | — | `figure`, `fold`, `overlay`, `layers` | — | Лист сложили дважды и отрезали уголок. Что увидим, развернув? | 21 | разворачивать по одному сгибу | `cells` |
| 9 | `views` | Постройки из кубиков | 1 | — | `cubes`, `views`, `solids` | сцены `views` 3 класса | Из куба 3 × 3 × 3 вынули все угловые кубики. Сколько осталось? | 14 | считать слоями | `solids` |
| 10 | `paths` | Маршруты и команды | 1 | — | `grid`, `commands`, `streets` | команды поворота | Робот трижды повторил «вперёд 2, направо». Где он? | 17 | повтор с поворотом | `cells` |
| 11 | `nets` ✦ | Развёртки и кубик | 2 | `views`, `mirror-and-turn` | `net`, `die` | решатель `net` | Развёртку сложили в кубик. Какая грань напротив звезды? | 9 | сложить развёртку вокруг дна | `solids`, новый режим |
| 12 | `compare-groups` | Во сколько раз больше | 2 | `equal-groups` | `bars`, `groups` | вопросы суммы и отношения | Вместе 36 марок, у Ани втрое больше, чем у Бори. Сколько у Бори? | 27 | равные части отрезками | `bars` |
| 13 | `ordering` | Порядок | 2 | `attributes` | `line` | — | Лена раньше Раи, Рая раньше Тима, Оля последняя. Кто третий? | 18 | соединить подсказки в одну цепочку | `line` |
| 14 | `shape-sums` | Весы и фигуры-числа | 2 | `equal-groups` | `balance`, `shapes` | — | Груша и яблоко 300 г, яблоко и слива 200 г, груша и слива 260 г. Сколько весят все три? | 18 | сложить все пары | `balance` |
| 15 | `number-puzzles` | Числовые фигуры | 2 | `digits` | `magic`, `pyramid`, `target` | суммы соседей | Числа 1–5 стоят крестом, обе линии дают 9. Что в центре? | 19 | центр посчитан дважды | `sums` |
| 16 | `rules` | Правила и обратный ход | 2 | `equal-groups`, `patterns` | `machine`, `states` | — | Число умножили на 3, вычли 4, вышло 17. Какое число? | 10 | назад через × и ÷ | `expr` |
| 17 | `clocks` | Часы | 2 | `digits` | `clock`, `timeline` | — | Поезд шёл 2 часа 35 минут и пришёл в 12:10. Когда он вышел? | 9 | назад через целый час | `cycle` |
| 18 | `calendar` | Календарь | 2 | `equal-groups` | `calendar` | — | 1 мая — пятница. Какой день недели 1 июня? | 9 | остаток от целых недель | `cycle` |
| 19 | `cutting` | Разрезания | 2 | `pieces`, `area` | `cut`, `dotgrid`, `grid` | сцены `cut` 3 класса | Разрежь фигуру из 12 клеток на 3 одинаковые части. | 12 | одинаковые части с поворотом | `cells` |
| 20 | `fractions` ✦ | Доли | 2 | `equal-groups`, `area` | `fraction`, `bars` | доля остатка | Съели четверть пирога, потом треть остатка. Сколько осталось? | 10 | доля от остатка, а не от целого | `bars`, новый режим |
| 21 | `matchsticks` ✦ | Спички | 2 | `digits` | `matchsticks`, `countfig` | — | Переложи одну спичку, чтобы равенство стало верным. | 9 | что может стать чем | `dots` |
| 22 | `posts-and-gaps` | Столбы и промежутки | 2 | `lengths`, `equal-groups` | `line`, `necklace` | — | От 1-го фонаря до 5-го 60 м. Сколько от 1-го до 9-го? | 5 | цена одного промежутка | `line` |
| 23 | `remainders` ✦ | Остатки и циклы | 3 | `patterns`, `calendar` | `necklace`, `line`, `round` | вопросы остатка | Бусы: красная, синяя, синяя, жёлтая и снова так же. Какая 50-я? | 10 | важен только остаток | `line` |
| 24 | `coins` | Монеты и цены | 3 | `equal-groups`, `compare-groups` | `coins`, `target` | — | Набери 47 монетами 20, 10, 5 и 2. Сколько монет самое меньшее? | 9 | меньше монет — с самой крупной, и проверить | `tree` |
| 25 | `legs-and-ears` | Два вида | 3 | `equal-groups`, `compare-groups` | `groups` | два вида групп | У 8 велосипедов 20 колёс, есть двух- и трёхколёсные. Сколько трёхколёсных? | 7 | предположить, что все одинаковые | `bars` |
| 26 | `who-has-what` | У кого что | 3 | `attributes`, `ordering` | `puzzlegrid`, `features` | три признака | Трое детей, их питомцы и цвета домиков — по пяти подсказкам. | 9 | две таблицы сразу | `logic` |
| 27 | `missing-digits` | Пропущенные цифры и ребусы | 3 | `digits`, `number-puzzles` | `column`, `codes` | — | АА + А = 48. Какая цифра А? | 13 | перенос и одинаковые буквы | `sums` |
| 28 | `enumeration` | Сколько способов | 3 | `digits`, `ordering` | `streets`, `choices`, `groups` | — | Сколько трёхзначных чисел из цифр 0, 2, 5 без повторов? | 11 | дерево в три уровня с запретом | `tree` |
| 29 | `true-and-false` | Правда и ложь | 3 | `attributes`, `ordering` | `signs` | — | На коробках: «конфета тут», «конфета не тут», «конфета не в первой». Верна одна надпись. Где конфета? | 12 | предположить и найти противоречие | `logic` |
| 30 | `sure-to-get` ✦ | Наверняка | 3 | `attributes`, `compare-groups` | своего вида нет | сцены для решателя `pigeonhole` | 5 красных и 7 синих шаров. Сколько вынуть не глядя, чтобы точно были оба цвета? | 2 | самый неудачный случай | `boxes` |
| 31 | `rows-and-columns` ✦ | По разу в ряду | 3 | `number-puzzles`, `ordering` | `puzzlegrid` | — | Квадрат 4 × 4: в каждой строке и столбце 1, 2, 3, 4 по разу. | 8 | начать, где место только одно | `cells` |
| 32 | `motion` ✦ | Движение и встречи | 3 | `lengths`, `clocks` | `motion`, `lanes` | сцены 3 класса; решатель `lanes` | Между черепахами 60 м, навстречу проходят за минуту 4 м и 6 м. Когда встретятся? | 7 | сближаются на сумму | `line`, новый режим |
| 33 | `pouring` ✦ | Переливания | 3 | `rules`, `compare-groups` | `containers` | вопрос «отмерить столько-то, меньше всего ходов» | Кувшины на 4 и 7 литров и кран. Как отмерить 3 литра? | 1 | записывать каждый ход в таблицу | `moves`, задуман, не построен; решает T970 |

**Общее для задач:**
- задача через репозитории (R166): ветка `e59` в `spec` и в каждом тронутом репозитории, клоны — `xrepo up e59 <репозитории>`, учёт — в `.epics/e59/spec`;
- тексты олимпиад и MathTrail дают идеи, не слова; ничего о ребёнке — ответов, ошибок, имён — в репозиторий;
- эпик не меняет, на чём стоит DPIA: данные, хранение и вызовы ИИ те же, меняется содержимое модуля; кроме T1046 — модели и правило проверки задач с бумаги;
- отчёт задачи кончается промптом следующей сессии.

**Общее для уроков** (T970–T1042, автор может поменять):
- путь уроков 2 класса (E54): карта, бриф и макет в `draft/lesson-3-<тема>/`, просмотр снимков оркестратором до урока, урок `lessons/<тема>.yaml` и векторы вида, закрытие яруса гейтом и стендом; этапы Загадка, Ключ, Развилка, Сам, Узнай, Шкатулка; шаг — касание, которое судит программа; отгрузка одна, T1043;
- урок учит новый шаг олимпиады 3 класса, а не повторяет урок 2 класса той же темы;
- работу `widgets` ставит в таблицу 1 карта T970, по видам; урок ждёт задачу своего вида;
- русские слова урока — без рода ребёнка и наставника.

| Status | ID | Task | Who | Plan | Depends on |
|---|---|---|---|---|---|
| [x] | T952 | `spec`: 3 класс — исследование олимпиад, темы, пределы чтения; задачи эпика по итогу | я + Claude | да | — |
| [x] | T1044 | `modules`, `picture-kit`, `widgets`: разделы у предела размера — разбить по темам до новой работы | Claude | — | T952 |
| [x] | T953 | `modules`: ворота читают «случай попроще», подсказку и решение; каждая попытка записана | Claude | да | T1044 |
| [x] | T954 | `modules`: источник 3 класса — правила, ворота, замыслы тем, каталоги, граф навыков | Claude | — | T953 |
| [x] | T955 | `picture-kit`: сцены и решатели тем 3 класса | Claude | — | T954, T1044 |
| [x] | T1046 | `tutor`, `api`, `infra`: прежний алгоритм проверки задач с бумаги и его цена; Sonnet 5.6 и Opus 5.6 | Claude | — | — |
| [ ] | T956 | `modules`: эталонные задачи тем 3 класса | Claude | — | T955 |
| [ ] | T957 | `modules`: пулы 3 класса — темы 1–6 | Claude | — | T956 |
| [ ] | T958 | `modules`: пулы 3 класса — темы 7–12 | Claude | — | T956 |
| [ ] | T959 | `modules`: пулы 3 класса — темы 13–18 | Claude | — | T956 |
| [ ] | T960 | `modules`: пулы 3 класса — темы 19–23 | Claude | — | T956 |
| [ ] | T961 | `modules`: пулы 3 класса — темы 24–28 | Claude | — | T956 |
| [ ] | T962 | `modules`: пулы 3 класса — темы 29–33 | Claude | — | T956 |
| [-] | T963 | `modules`: слепое решение всех задач моделью другого провайдера, до $20; правка найденного | я + Claude | да | T957–T962 |
| [ ] | T964 | `modules`: перевод 3 класса — общие части и темы 1–11 | Claude | — | T957–T962 |
| [ ] | T965 | `modules`: перевод 3 класса — темы 12–22 | Claude | — | T957–T962 |
| [ ] | T966 | `modules`: перевод 3 класса — темы 23–33 | Claude | — | T957–T962 |
| [ ] | T967 | `modules`: сборка 3 класса — картинки на двух языках, доля, версия | Claude | — | T964–T966 |
| [ ] | T968 | Стенд: обход 3 класса на двух языках, правка найденного | Claude | — | T967 |
| [-] | T969 | Автор проходит 3 класс на стенде | я + Claude | — | T968 |
| [x] | T970 | `spec`: карта уроков 3 класса — шаг каждой темы, вид `widgets`, чего нет | Claude | да | T967 |
| [ ] | T1047 | `widgets`: `bars` — полосы равных частей | Claude | — | T970 |
| [ ] | T1048 | `widgets`: `sums` — число из карточек цифр, столбик из трёх разрядов, числа до 1000 | Claude | — | T970 |
| [ ] | T1049 | `widgets`: `line` — фигура, которая растёт, цена нескольких промежутков, часть из пяти-шести и места до 1000 | Claude | — | T970 |
| [ ] | T1050 | `widgets`: `dots` — внутренние стороны, площадь с половинками, палочка от знака к знаку | Claude | — | T970 |
| [ ] | T1051 | `widgets`: `cells` — программа с поворотами, лист, который раскрывают по одному сгибу | Claude | — | T970 |
| [ ] | T1052 | `widgets`: `solids` — слои и вынутые кубики, развёртка куба | Claude | — | T970 |
| [ ] | T1053 | `widgets`: `balance` — сложить строки и взять половину | Claude | — | T970 |
| [ ] | T1054 | `widgets`: `expr` — коробки × и ÷, числа до 1000 | Claude | — | T970 |
| [ ] | T1055 | `widgets`: `cycle` — часы и минуты в одной сцене, дни через конец месяца | Claude | — | T970 |
| [ ] | T1056 | `widgets`: `tree` — запрет на месте и запретная пара | Claude | — | T970 |
| [ ] | T1057 | `widgets`: `logic` — две таблицы сразу | Claude | — | T970 |
| [ ] | T1058 | `widgets`: `boxes` — желание из двух частей | Claude | — | T970 |
| [ ] | T1059 | `widgets`: новый вид `moves` — переливания и двое на дороге | Claude | — | T970 |
| [ ] | T971 | `spec`: бриф и макет урока 3 класса `equal-groups` | Claude | — | T970 |
| [ ] | T972 | `spec`: бриф и макет урока 3 класса `digits` | Claude | — | T970 |
| [ ] | T973 | `spec`: бриф и макет урока 3 класса `patterns` | Claude | — | T970 |
| [ ] | T974 | `spec`: бриф и макет урока 3 класса `attributes` | Claude | — | T970 |
| [ ] | T975 | `spec`: бриф и макет урока 3 класса `lengths` | Claude | — | T970 |
| [ ] | T976 | `spec`: бриф и макет урока 3 класса `area` | Claude | — | T970 |
| [ ] | T977 | `spec`: бриф и макет урока 3 класса `pieces` | Claude | — | T970 |
| [ ] | T978 | `spec`: бриф и макет урока 3 класса `mirror-and-turn` | Claude | — | T970 |
| [ ] | T979 | `spec`: бриф и макет урока 3 класса `views` | Claude | — | T970 |
| [ ] | T980 | `spec`: бриф и макет урока 3 класса `paths` | Claude | — | T970 |
| [-] | T981 | Автор смотрит макеты уроков основ | я + Claude | — | T971–T980 |
| [ ] | T982 | `widgets` + `modules`: урок 3 класса `equal-groups` | Claude | — | T971, T1047 |
| [ ] | T983 | `widgets` + `modules`: урок 3 класса `digits` | Claude | — | T972, T1048 |
| [ ] | T984 | `widgets` + `modules`: урок 3 класса `patterns` | Claude | — | T973, T1049 |
| [ ] | T985 | `widgets` + `modules`: урок 3 класса `attributes` | Claude | — | T974 |
| [ ] | T986 | `widgets` + `modules`: урок 3 класса `lengths` | Claude | — | T975, T1050 |
| [ ] | T987 | `widgets` + `modules`: урок 3 класса `area` | Claude | — | T976, T1050 |
| [ ] | T988 | `widgets` + `modules`: урок 3 класса `pieces` | Claude | — | T977 |
| [ ] | T989 | `widgets` + `modules`: урок 3 класса `mirror-and-turn` | Claude | — | T978, T1051 |
| [ ] | T990 | `widgets` + `modules`: урок 3 класса `views` | Claude | — | T979, T1052 |
| [ ] | T991 | `widgets` + `modules`: урок 3 класса `paths` | Claude | — | T980, T1051 |
| [ ] | T992 | Закрытие яруса основ: гейт и стенд, без отгрузки | Claude | — | T982–T991 |
| [ ] | T993 | `spec`: бриф и макет урока 3 класса `nets` | Claude | — | T970 |
| [ ] | T994 | `spec`: бриф и макет урока 3 класса `compare-groups` | Claude | — | T970 |
| [ ] | T995 | `spec`: бриф и макет урока 3 класса `ordering` | Claude | — | T970 |
| [ ] | T996 | `spec`: бриф и макет урока 3 класса `shape-sums` | Claude | — | T970 |
| [ ] | T997 | `spec`: бриф и макет урока 3 класса `number-puzzles` | Claude | — | T970 |
| [ ] | T998 | `spec`: бриф и макет урока 3 класса `rules` | Claude | — | T970 |
| [ ] | T999 | `spec`: бриф и макет урока 3 класса `clocks` | Claude | — | T970 |
| [ ] | T1000 | `spec`: бриф и макет урока 3 класса `calendar` | Claude | — | T970 |
| [ ] | T1001 | `spec`: бриф и макет урока 3 класса `cutting` | Claude | — | T970 |
| [ ] | T1002 | `spec`: бриф и макет урока 3 класса `fractions` | Claude | — | T970 |
| [ ] | T1003 | `spec`: бриф и макет урока 3 класса `matchsticks` | Claude | — | T970 |
| [ ] | T1004 | `spec`: бриф и макет урока 3 класса `posts-and-gaps` | Claude | — | T970 |
| [-] | T1005 | Автор смотрит макеты уроков правил | я + Claude | — | T993–T1004 |
| [ ] | T1006 | `widgets` + `modules`: урок 3 класса `nets` | Claude | — | T993, T1052 |
| [ ] | T1007 | `widgets` + `modules`: урок 3 класса `compare-groups` | Claude | — | T994, T1047 |
| [ ] | T1008 | `widgets` + `modules`: урок 3 класса `ordering` | Claude | — | T995 |
| [ ] | T1009 | `widgets` + `modules`: урок 3 класса `shape-sums` | Claude | — | T996, T1053 |
| [ ] | T1010 | `widgets` + `modules`: урок 3 класса `number-puzzles` | Claude | — | T997 |
| [ ] | T1011 | `widgets` + `modules`: урок 3 класса `rules` | Claude | — | T998, T1054 |
| [ ] | T1012 | `widgets` + `modules`: урок 3 класса `clocks` | Claude | — | T999, T1055 |
| [ ] | T1013 | `widgets` + `modules`: урок 3 класса `calendar` | Claude | — | T1000, T1055 |
| [ ] | T1014 | `widgets` + `modules`: урок 3 класса `cutting` | Claude | — | T1001 |
| [ ] | T1015 | `widgets` + `modules`: урок 3 класса `fractions` | Claude | — | T1002, T1047 |
| [ ] | T1016 | `widgets` + `modules`: урок 3 класса `matchsticks` | Claude | — | T1003, T1050 |
| [ ] | T1017 | `widgets` + `modules`: урок 3 класса `posts-and-gaps` | Claude | — | T1004, T1049 |
| [ ] | T1018 | Закрытие яруса правил: гейт и стенд, без отгрузки | Claude | — | T1006–T1017 |
| [ ] | T1019 | `spec`: бриф и макет урока 3 класса `remainders` | Claude | — | T970 |
| [ ] | T1020 | `spec`: бриф и макет урока 3 класса `coins` | Claude | — | T970 |
| [ ] | T1021 | `spec`: бриф и макет урока 3 класса `legs-and-ears` | Claude | — | T970 |
| [ ] | T1022 | `spec`: бриф и макет урока 3 класса `who-has-what` | Claude | — | T970 |
| [ ] | T1023 | `spec`: бриф и макет урока 3 класса `missing-digits` | Claude | — | T970 |
| [ ] | T1024 | `spec`: бриф и макет урока 3 класса `enumeration` | Claude | — | T970 |
| [ ] | T1025 | `spec`: бриф и макет урока 3 класса `true-and-false` | Claude | — | T970 |
| [ ] | T1026 | `spec`: бриф и макет урока 3 класса `sure-to-get` | Claude | — | T970 |
| [ ] | T1027 | `spec`: бриф и макет урока 3 класса `rows-and-columns` | Claude | — | T970 |
| [ ] | T1028 | `spec`: бриф и макет урока 3 класса `motion` | Claude | — | T970 |
| [ ] | T1029 | `spec`: бриф и макет урока 3 класса `pouring` | Claude | — | T970 |
| [-] | T1030 | Автор смотрит макеты уроков трудных задач | я + Claude | — | T1019–T1029 |
| [ ] | T1031 | `widgets` + `modules`: урок 3 класса `remainders` | Claude | — | T1019, T1049 |
| [ ] | T1032 | `widgets` + `modules`: урок 3 класса `coins` | Claude | — | T1020 |
| [ ] | T1033 | `widgets` + `modules`: урок 3 класса `legs-and-ears` | Claude | — | T1021 |
| [ ] | T1034 | `widgets` + `modules`: урок 3 класса `who-has-what` | Claude | — | T1022, T1057 |
| [ ] | T1035 | `widgets` + `modules`: урок 3 класса `missing-digits` | Claude | — | T1023, T1048 |
| [ ] | T1036 | `widgets` + `modules`: урок 3 класса `enumeration` | Claude | — | T1024, T1056 |
| [ ] | T1037 | `widgets` + `modules`: урок 3 класса `true-and-false` | Claude | — | T1025 |
| [ ] | T1038 | `widgets` + `modules`: урок 3 класса `sure-to-get` | Claude | — | T1026, T1058 |
| [ ] | T1039 | `widgets` + `modules`: урок 3 класса `rows-and-columns` | Claude | — | T1027 |
| [ ] | T1040 | `widgets` + `modules`: урок 3 класса `motion` | Claude | — | T1028, T1059 |
| [ ] | T1041 | `widgets` + `modules`: урок 3 класса `pouring` | Claude | — | T1029, T1059 |
| [ ] | T1042 | Закрытие яруса трудных задач: гейт и стенд, без отгрузки | Claude | — | T1031–T1041 |
| [ ] | T1043 | Закрытие эпика: гейт, отгрузка, деплой, учёт, замер | Claude | — | T968, T992, T1018, T1042, T1046 |

#### T956. `modules`: эталонные задачи тем 3 класса

- **Цель:** у каждой из 33 тем пять эталонных задач, прошедших все ворота, с вердиктом `good`.
- **Сделать:** `topics/<тема>.reference.json` из примеров замысла своими словами; ворота-программы, слепое решение, оригинальность — против задач курса и MathTrail —, ворота T953; каждая попытка записана; читает задачу агент, который её не писал, вердикт ставит ведущая сессия; замысел, чьи задачи валятся чаще трети, правится первым.
- **Не делать:** автора не ждать — задачи до выпуска он не читает (R181).
- **Как проверить:** ворота зелёные у всех 165 эталонов; вердикт у каждого; отчёт попыток; `xrepo test modules --epic e59`.
- **Разделы:** T954, T955; T803 — образец; `modules` — `sources/olympiad-tasks-3/module.md`.

#### T957. `modules`: пулы 3 класса — темы 1–6

- **Цель:** у тем 1–6 (`equal-groups`, `digits`, `patterns`, `attributes`, `lengths`, `area`) по 16 задач пула, каждая прошла все ворота и имеет вердикт `good`.
- **Сделать:** `topics/<тема>.tasks.json` — агент на тему, из замысла и эталонов; трудности 1 ×2, 2 ×5, 3 ×5, 4 ×3, 5 ×1; доля картинок — по шапке; ворота, как в T956; каждая попытка записана; читает задачи агент, который их не писал, вердикт ставит ведущая сессия; не прошедшее — правка или `drop` с ID в `retired.json`.
- **Не делать:** выборки автора нет (R181).
- **Как проверить:** ворота зелёные; вердикт у каждой задачи; отчёт долей картинок, трудностей и попыток; `xrepo test modules --epic e59`.
- **Разделы:** T956; T804 — образец.

#### T958. `modules`: пулы 3 класса — темы 7–12

Как T957, темы 7–12: `pieces`, `mirror-and-turn`, `views`, `paths`, `nets`, `compare-groups`.

#### T959. `modules`: пулы 3 класса — темы 13–18

Как T957, темы 13–18: `ordering`, `shape-sums`, `number-puzzles`, `rules`, `clocks`, `calendar`.

#### T960. `modules`: пулы 3 класса — темы 19–23

Как T957, темы 19–23: `cutting`, `fractions`, `matchsticks`, `posts-and-gaps`, `remainders`.

#### T961. `modules`: пулы 3 класса — темы 24–28

Как T957, темы 24–28: `coins`, `legs-and-ears`, `who-has-what`, `missing-digits`, `enumeration`.

#### T962. `modules`: пулы 3 класса — темы 29–33

Как T957, темы 29–33: `true-and-false`, `sure-to-get`, `rows-and-columns`, `motion`, `pouring`.

#### T964. `modules`: перевод 3 класса — общие части и темы 1–11

- **Цель:** граф навыков, ловушки, приёмы, манифест и задачи тем 1–11 — на русском.
- **Сделать:** по `tools/tasks/prompts/translate.md` и словарю `modules` — агент на тему, только после вердикта; новый термин — в словарь, не в перевод одной темы; ворота переводов гонять на черновой сборке темы, как в T809.
- **Как проверить:** ворота переводов зелёные; `xrepo test modules --epic e59`; `/code-review high` выборкой.
- **Разделы:** T957–T962; T809 — образец.

#### T965. `modules`: перевод 3 класса — темы 12–22

Как T964, темы 12–22, без общих частей.

#### T966. `modules`: перевод 3 класса — темы 23–33

Как T964, темы 23–33, без общих частей.

#### T967. `modules`: сборка 3 класса — картинки на двух языках, доля, версия

- **Цель:** `olympiad-tasks-3` собран на двух языках, картинка в условии не меньше чем у 55 % задач, новая major-версия.
- **Сделать:** `just tasks build olympiad-tasks-3`; отчёт картинок и трудностей по темам; `module-kit` — проверка и `diff`; README и документы `modules`; карточка `modules` в `docs/architecture.md` `spec` — 3 класс больше не заглушка.
- **Как проверить:** `just modules-check`; две сборки байт в байт; `xrepo test modules --epic e59`; `/code-review high`.
- **Разделы:** T964–T966; T812 — образец; R181.

#### T968. Стенд: обход 3 класса на двух языках, правка найденного

- **Цель:** ребёнок 3 класса подключает курс и решает его задачи на английском и русском; найденное исправлено.
- **Сделать:** `xrepo up e59 api app canvas`; `xrepo serve e59 --ai`; Playwright из контейнера `app`: страница модуля, карта навыков с ярусами, задачи каждой темы с картинкой и без, варианты, ловушки, подсказки, картинка решения, узкий экран; условие в 70 слов помещается рядом с листом; найденное — правкой или строкой долга.
- **Как проверить:** отчёт обхода; `xrepo test` тронутых.
- **Разделы:** T967; T813 — образец; README оркестратора, раздел о `xrepo`.

#### T1047. `widgets`: `bars` — полосы равных частей

- **Цель:** у `bars` есть режим полос: величина — полоса из равных частей с числом на скобке. На нём стоят уроки `equal-groups`, `compare-groups` и `fractions`.
- **Сделать:** по разделу `bars` карты T970 — режим «полосы»: одна–четыре полосы равных частей в одном масштабе, часть полосы — часть панели; часть с числом рядом с равными; скобка с числом или «?» над полосой, над частями подряд, над разностью и над всеми; числа до 1000. Ходы: разрезать полосу или её остаток на равные части либо по величине куска, с остатком; взять часть; написать число части — его говорят все равные; предположить число, скобка, которая не сходится, обведена. Цель — число «?», точной арифметикой. Сам, по цене: вид голов с карточкой числа, картинка трёхколёсного велосипеда, 20–30 голов.
- **Решить при планировании:** форма сцены полос. На сколько частей режут, называет сцена (рекомендую): при любых 2–5 частях три разреза подряд дают 1 999 состояний, а с числами 15 992, при названных — 36 и 288.
- **Как проверить:** векторы сцен Ключа и Развилки трёх уроков из карты; замер состояний; проверки `widgets` и браузерные тесты вида; снимки на iPad и на 390 CSS px; `/code-review high`.
- **Разделы:** карта T970 — «Numbers to 1000, every kind», `bars`, строки тем; `widgets` — раздел `bars` в `docs/architecture.md`; T819 — образец.
- Ждут: T982, T1007, T1015.

#### T1048. `widgets`: `sums` — число из карточек цифр, столбик из трёх разрядов, числа до 1000

- **Цель:** у `sums` есть число, которое складывают из карточек цифр, и столбик с трёхзначными слагаемыми: на них стоят уроки `digits` и `missing-digits`.
- **Сделать:** по разделу `sums` карты T970 — фигура «число»: два–четыре места, ящик карточек, каждая один раз, 0 не встаёт первым, цели — наибольшее и наименьшее, с условием «чётное» или «нечётное», `fill` и `suppose`; столбик — слагаемые до трёх разрядов, буква пишется сразу во все свои места, буква и «?» в одном столбике. Сам, по цене: числа фигур до 1000, вычитание через 0, колесо, кольцо с суммами соседей, стена умножения; строка вариантов для счёта больше 9 (Д81 `widgets`).
- **Решить при планировании:** «число» — фигура `sums` (рекомендую: ящик цифр и состояние те же) или столбик из одной строки.
- **Как проверить:** векторы сцен Ключа и Развилки двух уроков; замер: стена в три ряда с числами до 1000 на пробном решателе — 19 мс; проверки `widgets`; снимки на iPad и телефоне; `/code-review high`.
- **Разделы:** карта T970 — «Numbers to 1000, every kind», `sums`; `widgets` — раздел `sums`; T819 — образец.
- Ждут: T983, T1035.

#### T1049. `widgets`: `line` — фигура, которая растёт, цена нескольких промежутков, часть из пяти-шести и места до 1000

- **Цель:** `line` показывает ряд, который растёт, говорит цену нескольких промежутков сразу и продолжает длинную часть далеко: на нём стоят уроки `patterns`, `posts-and-gaps` и `remainders`.
- **Сделать:** по разделу `line` карты T970 — вещь-фигура из квадратиков двух цветов (что было и что добавили), её число для правила — счёт квадратиков; числа правила больше 100; скобка над несколькими промежутками с их ценой, данной или «?», и цель — цена другого ряда промежутков; часть из пяти и шести вещей; `at`, `length` и `nth` до 1000. Сам, по цене: растущий шаг и цель «какая стадия»; два пути по кольцу между столбами; много прыжков по кольцу с числами.
- **Решить при планировании:** форма фигуры — клетки в сцене (рекомендую: автор рисует любую) или закрытый список правил роста, как в `picture-kit`.
- **Как проверить:** векторы сцен Ключа и Развилки трёх уроков; прежние векторы — те же ключи; проверки `widgets`; снимки на iPad и телефоне; `/code-review high`.
- **Разделы:** карта T970 — `line`, строки тем; `widgets` — раздел `line`, долги Д88, Д90, Д97 `widgets`.
- Ждут: T984, T1017, T1031.

#### T1050. `widgets`: `dots` — внутренние стороны, площадь с половинками, палочка от знака к знаку

- **Цель:** на `dots` стоят уроки `lengths`, `area` и `matchsticks`.
- **Сделать:** по разделу `dots` карты T970 — у фигуры с длинами внутренние стороны: часть панели, в обход и в периметр не входят; равная сторона, которую говорит периметр (сегодня вид отвергает больше одной неизвестной). Новый режим «площадь»: фигура углами на клетчатой бумаге, целые клетки и половинки — части, ход «сложить две половинки», цель — площадь точной арифметикой, предположение способа счёта; половинок не больше восьми. Палочка переходит с символа на символ и на знак и со знака; места знака — части, как у цифры. Сам, по цене: длина сразу нескольких сторон; угол — половина прямоугольника, две фигуры; убранные палочки, продолженный ряд квадратов.
- **Решить при планировании:** что считается палочкой, которую можно взять с двузначного числа, когда символ исчезает (рекомендую: отказ — символ остаётся символом).
- **Как проверить:** векторы сцен Ключа и Развилки трёх уроков; замер состояний: одна переложенная палочка в восьми символах — 44–229, восемь половинок — 764 способа сложить пары (десять — 9 496, больше предела); прежние векторы — те же ключи; проверки `widgets`; снимки; `/code-review high`.
- **Разделы:** карта T970 — `dots`, строки тем; `widgets` — раздел `dots`, долги Д66, Д80 `widgets`.
- Ждут: T986, T987, T1016.

#### T1051. `widgets`: `cells` — программа с поворотами, лист, который раскрывают по одному сгибу

- **Цель:** на `cells` стоят уроки `paths` и `mirror-and-turn`.
- **Сделать:** по разделу `cells` карты T970 — в полосе команд, в её рамке и в `walk_option` шаг, поворот налево и поворот направо; у идущего видно, куда он смотрит, и это часть состояния. Бумага: ход «раскрыть» — один сгиб за раз, с последнего, отверстия отражаются через него. Сам, по цене: второй прокол и срезанный угол; карточка в зеркале, а потом повёрнутая; цель «на что смотрит»; толстые линии блоков 2 × 2 и знаки < и > в квадрате; копии одной фигуры, которые покрывают поле.
- **Решить при планировании:** стрелки страницы и повороты в одной полосе — запретить (рекомендую) или смешивать; раскрытие до первого прокола.
- **Как проверить:** векторы сцен Ключа и Развилки двух уроков; прежние векторы бумаги и полос — те же ключи; замер состояний (предел вида 3 000); проверки `widgets`; снимки; `/code-review high`.
- **Разделы:** карта T970 — `cells`, строки тем; `widgets` — раздел `cells`, долги Д46, Д51, Д73, Д98 `widgets`.
- Ждут: T989, T991. Близнецы Сам на новых возможностях — ещё T988, T1039: эти уроки могут идти и без неё.

#### T1052. `widgets`: `solids` — слои и вынутые кубики, развёртка куба

- **Цель:** на `solids` стоят уроки `views` и `nets`.
- **Сделать:** по разделу `solids` карты T970 — блок тремя размерами, до 36 кубиков; вырезы, которые называет сцена (углы, туннели), берут ходом; слой поднимают ходом; цели — сколько осталось и сколько не хватает до полного ящика. Новый режим «развёртка»: шесть квадратов с картинкой или цветом, один — дно, ход «согнуть» для квадрата, чей сосед уже стоит, закрытый куб или два квадрата на одной грани, цель — что напротив. Сам, по цене: какая фигура — развёртка; какой куб получится, порядок вокруг угла; наибольшее число кубиков по двум видам.
- **Решить при планировании:** рисунок наполовину сложенной развёртки — куб рядом с листом (рекомендую) или сгибание на месте; вынуть любой кубик — нет: 27 свободных кубиков проходят любой предел.
- **Как проверить:** векторы сцен Ключа и Развилки двух уроков; замер: развёртка — до 32 состояний, с семью вариантами 224; проверки `widgets`; снимки на iPad и телефоне; `/code-review high`.
- **Разделы:** карта T970 — `solids`, строки тем; `widgets` — раздел `solids`, долги Д82, Д83, Д104 `widgets`.
- Ждут: T990, T1006.

#### T1053. `widgets`: `balance` — сложить строки и взять половину

- **Цель:** `balance` решает сцену, где ни одна строка не говорит фигуру сама: на этом стоит урок `shape-sums`.
- **Сделать:** по разделу `balance` карты T970 — ход «сложить» две строки и больше в одну, ход «половина» строки, где всё чётно, снятие строки из суммы; решатель и цели `values` и `weight` для такой сцены (сегодня вид отвечает «rows that tell every shape's number, one row at a time»). Сам, по цене: знак × перед фигурой, числа до 1000 с единицей, те же ходы на чашах, группа против группы.
- **Решить при планировании:** новая строка встаёт рядом с данными (рекомендую: данное не исчезает) или на их место.
- **Как проверить:** векторы: ▲ + ● = 17, ● + ■ = 13, ▲ + ■ = 20 и две строки 2 и 1, 1 и 2; прежние векторы — те же ключи; замер состояний (предел вида 3 000); проверки `widgets`; снимки; `/code-review high`.
- **Разделы:** карта T970 — `balance`, `shape-sums`; `widgets` — раздел `balance`, долги Д44, Д86 `widgets`.
- Ждут: T1009.

#### T1054. `widgets`: `expr` — коробки × и ÷, числа до 1000

- **Цель:** машина `expr` умножает и делит и возвращается назад: на этом стоит урок `rules`.
- **Сделать:** по разделу `expr` карты T970 — коробки «×2»–«×10» и «÷2»–«÷10», каждая обратна другой, деление с остатком отвергается; плитки и коробки + и − до 1000; `suppose` — из чисел, которые называет сцена. Сам, по цене: четыре–шесть коробок, две машины рядом.
- **Решить при планировании:** «double» и «halve» остаются словами или становятся записью ×2 и ÷2 (рекомендую: остаются, 2 класс их читает).
- **Как проверить:** векторы сцен Ключа и Развилки; прежние векторы — те же ключи; замер: перевёрнутая машина с числами до 1000 — 277 мс, `suppose` любого числа от 0 до 1000 проходит предел; проверки `widgets`; снимки; `/code-review high`.
- **Разделы:** карта T970 — «Numbers to 1000, every kind», `expr`; `widgets` — раздел `expr`, долг Д49 `widgets`.
- Ждут: T1011.

#### T1055. `widgets`: `cycle` — часы и минуты в одной сцене, дни через конец месяца

- **Цель:** на `cycle` стоят уроки `clocks` и `calendar` 3 класса.
- **Сделать:** по разделу `cycle` карты T970 — на циферблате прыжок на час и прыжок на пять минут в одной сцене, длительность больше 120 минут рядом с ними; на колесе дней `after` и `before` до года, целые недели свёрнуты, отметка даты, на которой остановились. Сам, по цене: отдельные минуты, «сколько прошло» в часах и минутах; страница двух месяцев.
- **Решить при планировании:** как сцена говорит, что прыжков два вида: список шагов у `hop` (рекомендую) или второй ход.
- **Как проверить:** векторы: 1:15 минус 2 ч 40 мин, 5 марта — вторник и 5 мая; прежние векторы — те же ключи; замер: дни до года — 366 состояний, часы с минутами — до 780; проверки `widgets`; снимки; `/code-review high`.
- **Разделы:** карта T970 — `cycle`, строки тем; `widgets` — раздел `cycle`.
- Ждут: T1012, T1013.

#### T1056. `widgets`: `tree` — запрет на месте и запретная пара

- **Цель:** дерево отрезает запрещённую ветку: на этом стоит урок `enumeration`.
- **Сделать:** по разделу `tree` карты T970 — правило места («не первый») там, где путь берёт не все вещи: сегодня правило стоит только у порядка всех; запретная пара вещей двух уровней; слова и отказы. Сам, по цене: карточка дважды, четверо в ряд; монеты с любым числом и цены до 1000, спрятанная монета.
- **Решить при планировании:** порядок четырёх — 24 конца, предел вида (рекомендую: пустить, если дерево читается на телефоне).
- **Как проверить:** векторы: карточки 0, 2, 6, 9 — 18 чисел, три группы с запретной парой; прежние векторы — те же ключи; проверки `widgets`; снимки дерева на 390 CSS px; `/code-review high`.
- **Разделы:** карта T970 — `tree`, строки тем; `widgets` — раздел `tree`.
- Ждут: T1036.

#### T1057. `widgets`: `logic` — две таблицы сразу

- **Цель:** `logic` держит два списка вещей и подсказку, которая их связывает: на этом стоит урок `who-has-what`.
- **Сделать:** по разделу `logic` карты T970 — второй список со своей таблицей, подсказки между двумя вещами («вместе», «никогда вместе»), вывод через обе таблицы, цель «вещь по вещи», `suppose` одной пары с нарушенным местом в другой таблице, рисунок двух таблиц на iPad и телефоне. Сам, по цене: четверо детей, пять–шесть говорящих, «верны ровно две».
- **Решить при планировании:** таблицы рядом или одна под другой на телефоне. ✓ и ✗ остаются касаниями без состояния (рекомендую): свободные пары в двух таблицах четыре на четыре — 43 681 состояние.
- **Как проверить:** векторы сцен Ключа и Развилки; прежние векторы — те же ключи; проверки `widgets`; снимки; `/code-review high`.
- **Разделы:** карта T970 — `logic`, строки тем; `widgets` — раздел `logic`, долги Д62, Д96 `widgets`.
- Ждут: T1034.

#### T1058. `widgets`: `boxes` — желание из двух частей

- **Цель:** `boxes` доказывает «2 красных и 3 синих наверняка»: на этом стоит урок `sure-to-get`.
- **Сделать:** по разделу `boxes` карты T970 — желание из двух-трёх частей, цвет и счёт у каждой, для целей `unlucky` и `sure`, слова и отказы. Сам, по цене: четвёртый цвет, левая и правая перчатка (буква на шаре).
- **Решить при планировании:** предел шаров при четырёх цветах: `sure` проходит как есть, `unlucky` — пока произведение счетов, увеличенных на один, не больше 5 000 (8, 6, 5 и 4 проходят, четыре по 10 — нет).
- **Как проверить:** вектор: 6 красных, 4 синих, 3 зелёных, желание 2 и 2 — 11, худшая горсть 10; прежние векторы — те же ключи; проверки `widgets`; снимки; `/code-review high`.
- **Разделы:** карта T970 — `boxes`, `sure-to-get`; `widgets` — раздел `boxes`.
- Ждут: T1038.

#### T1059. `widgets`: новый вид `moves` — переливания и двое на дороге

- **Цель:** у `widgets` есть вид `moves` — задача на ходы, где каждый ход пишется строкой: на нём стоят уроки `pouring` и `motion`.
- **Сделать:** по разделу `moves` карты T970 — вид целиком: схема, решатель на ядре поиска, ручки MCP, рисунок, векторы, запись в реестре и в выпуске, раздел в `docs/architecture.md`. Режим «кувшины»: два-три кувшина с вместимостью и тем, что в них, кран или без него, ходы налить, вылить, перелить до пустого или полного; цели — количество за наименьшее число ходов и сколько в кувшине после данных ходов. Режим «дорога»: двое с их скоростью и стороной, ход «минута», расстояние между ними; цели — встреча, догнал, как далеко друг от друга. Журнал ходов — у обоих; два журнала рядом для Развилки. Сам, по цене: три кувшина, поздний старт.
- **Решить при планировании:** журнал — в состоянии или из пути панели (рекомендую второе: состояний тогда 16–36 у двух кувшинов, до 984 у трёх с краном; с журналом в состоянии граф — дерево всех путей); повтор строки журнала — слова, а не отказ.
- **Как проверить:** векторы: 3 и 8 литров, 2 литра за 4 хода; 3 и 5 литров, 4 литра за 6; дорога 84 м, 7 и 5 метров в минуту — 7 минут; погоня 56 м, 9 и 5 — 14; проверки `widgets` и браузерные тесты вида; пакет в сборке выпуска; снимки на iPad и телефоне; `/code-review high`.
- **Разделы:** карта T970 — `moves`, `pouring`, `motion`; карточка `widgets` в `docs/architecture.md` spec; `boxes` в `widgets` — образец небольшого вида; R184.
- Ждут: T1040, T1041.

#### T971. `spec`: бриф и макет урока 3 класса `equal-groups`

- **Цель:** бриф урока `equal-groups` — шаг темы по карте T970 — и его макет.
- **Сделать:** `draft/lesson-3-equal-groups/` по образцу `draft/lesson-2-equal-groups/`: этапы, шаги Ключа, Развилка с ловушками, Сам, Узнай, Шкатулка, карточка взрослого — сценами и числами 3 класса по замыслу и эталонам темы; вид — `bars`; чего виду не хватает — разделом «What this lesson needs that is not there yet».
- **Как проверить:** `just mockup-test`; `just docs-check`; снимки на планшете и телефоне смотрит оркестратор до урока.
- **Разделы:** карта T970; замысел темы `modules`; R189, R193; T820 — образец.

#### T972. `spec`: бриф и макет урока 3 класса `digits`

Как T971: тема `digits`; вид — `sums`; образец — бриф 2 класса той же темы.

#### T973. `spec`: бриф и макет урока 3 класса `patterns`

Как T971: тема `patterns`; вид — `line`; образец — бриф 2 класса той же темы.

#### T974. `spec`: бриф и макет урока 3 класса `attributes`

Как T971: тема `attributes`; вид — `cards`; образец — бриф 2 класса той же темы.

#### T975. `spec`: бриф и макет урока 3 класса `lengths`

Как T971: тема `lengths`; вид — `dots`; образец — бриф 2 класса той же темы.

#### T976. `spec`: бриф и макет урока 3 класса `area`

Как T971: тема `area`; вид — `dots`, новый режим; тема новая, брифа младшего класса нет.

#### T977. `spec`: бриф и макет урока 3 класса `pieces`

Как T971: тема `pieces`; вид — `cells`; образец — бриф 2 класса той же темы.

#### T978. `spec`: бриф и макет урока 3 класса `mirror-and-turn`

Как T971: тема `mirror-and-turn`; вид — `cells`; образец — бриф 2 класса той же темы.

#### T979. `spec`: бриф и макет урока 3 класса `views`

Как T971: тема `views`; вид — `solids`; образец — бриф 2 класса той же темы.

#### T980. `spec`: бриф и макет урока 3 класса `paths`

Как T971: тема `paths`; вид — `cells`; образец — бриф 2 класса той же темы.

#### T982. `widgets` + `modules`: урок 3 класса `equal-groups`

- **Цель:** урок `equal-groups` 3 класса проходится целиком на двух языках.
- **Сделать:** `lessons/equal-groups.yaml` модуля `olympiad-tasks-3` по брифу T971, четыре задачи Сам на виджете — через ворота T953 и с записью попыток, как задачи пула: во 2 классе «случай попроще» был неверен и в 15 задачах Сам —, перевод; у вида — векторы сцен урока и тесты; первый урок модуля заводит `lessons/`, `classes.yaml`, `memo.yaml` и `widgets/` по образцу `olympiad-tasks-2`.
- **Как проверить:** гейты урока и вида; ворота T953 у задач Сам; `xrepo test widgets` и `modules --epic e59`; снимки на iPad и 390 CSS px; `/code-review high`.
- **Разделы:** бриф T971; карта T970; T832 — образец.

#### T983. `widgets` + `modules`: урок 3 класса `digits`

Как T982: тема `digits`, бриф T972.

#### T984. `widgets` + `modules`: урок 3 класса `patterns`

Как T982: тема `patterns`, бриф T973.

#### T985. `widgets` + `modules`: урок 3 класса `attributes`

Как T982: тема `attributes`, бриф T974.

#### T986. `widgets` + `modules`: урок 3 класса `lengths`

Как T982: тема `lengths`, бриф T975.

#### T987. `widgets` + `modules`: урок 3 класса `area`

Как T982: тема `area`, бриф T976.

#### T988. `widgets` + `modules`: урок 3 класса `pieces`

Как T982: тема `pieces`, бриф T977.

#### T989. `widgets` + `modules`: урок 3 класса `mirror-and-turn`

Как T982: тема `mirror-and-turn`, бриф T978.

#### T990. `widgets` + `modules`: урок 3 класса `views`

Как T982: тема `views`, бриф T979.

#### T991. `widgets` + `modules`: урок 3 класса `paths`

Как T982: тема `paths`, бриф T980.

#### T992. Закрытие яруса основ: гейт и стенд, без отгрузки

- **Цель:** 10 уроков яруса собраны и проходятся на стенде.
- **Сделать:** `xrepo gate` тронутых; брифы и макеты — к урокам, как они собраны; стенд `--ai` — каждый урок на `en` и `ru`, обход Playwright из контейнера `app`; найденное — правкой или строкой долга.
- **Не делать:** отгрузки: она одна, T1043.
- **Как проверить:** гейт зелёный; отчёт обхода.
- **Разделы:** T843 — образец.

#### T993. `spec`: бриф и макет урока 3 класса `nets`

Как T971: тема `nets`; вид — `solids`, новый режим; тема новая, брифа младшего класса нет.

#### T994. `spec`: бриф и макет урока 3 класса `compare-groups`

Как T971: тема `compare-groups`; вид — `bars`; образец — бриф 2 класса той же темы.

#### T995. `spec`: бриф и макет урока 3 класса `ordering`

Как T971: тема `ordering`; вид — `line`; образец — бриф 2 класса той же темы.

#### T996. `spec`: бриф и макет урока 3 класса `shape-sums`

Как T971: тема `shape-sums`; вид — `balance`; образец — бриф 2 класса той же темы.

#### T997. `spec`: бриф и макет урока 3 класса `number-puzzles`

Как T971: тема `number-puzzles`; вид — `sums`; образец — бриф 2 класса той же темы.

#### T998. `spec`: бриф и макет урока 3 класса `rules`

Как T971: тема `rules`; вид — `expr`; образец — бриф 2 класса той же темы.

#### T999. `spec`: бриф и макет урока 3 класса `clocks`

Как T971: тема `clocks`; вид — `cycle`; образец — бриф 2 класса той же темы.

#### T1000. `spec`: бриф и макет урока 3 класса `calendar`

Как T971: тема `calendar`; вид — `cycle`; образец — бриф 2 класса той же темы.

#### T1001. `spec`: бриф и макет урока 3 класса `cutting`

Как T971: тема `cutting`; вид — `cells`; образец — бриф 2 класса той же темы.

#### T1002. `spec`: бриф и макет урока 3 класса `fractions`

Как T971: тема `fractions`; вид — `bars`, новый режим; тема новая, брифа младшего класса нет.

#### T1003. `spec`: бриф и макет урока 3 класса `matchsticks`

Как T971: тема `matchsticks`; вид — `dots`; темы во 2 классе нет, образец — бриф 1 класса той же темы.

#### T1004. `spec`: бриф и макет урока 3 класса `posts-and-gaps`

Как T971: тема `posts-and-gaps`; вид — `line`; образец — бриф 2 класса той же темы.

#### T1006. `widgets` + `modules`: урок 3 класса `nets`

Как T982: тема `nets`, бриф T993.

#### T1007. `widgets` + `modules`: урок 3 класса `compare-groups`

Как T982: тема `compare-groups`, бриф T994.

#### T1008. `widgets` + `modules`: урок 3 класса `ordering`

Как T982: тема `ordering`, бриф T995.

#### T1009. `widgets` + `modules`: урок 3 класса `shape-sums`

Как T982: тема `shape-sums`, бриф T996.

#### T1010. `widgets` + `modules`: урок 3 класса `number-puzzles`

Как T982: тема `number-puzzles`, бриф T997.

#### T1011. `widgets` + `modules`: урок 3 класса `rules`

Как T982: тема `rules`, бриф T998.

#### T1012. `widgets` + `modules`: урок 3 класса `clocks`

Как T982: тема `clocks`, бриф T999.

#### T1013. `widgets` + `modules`: урок 3 класса `calendar`

Как T982: тема `calendar`, бриф T1000.

#### T1014. `widgets` + `modules`: урок 3 класса `cutting`

Как T982: тема `cutting`, бриф T1001.

#### T1015. `widgets` + `modules`: урок 3 класса `fractions`

Как T982: тема `fractions`, бриф T1002.

#### T1016. `widgets` + `modules`: урок 3 класса `matchsticks`

Как T982: тема `matchsticks`, бриф T1003.

#### T1017. `widgets` + `modules`: урок 3 класса `posts-and-gaps`

Как T982: тема `posts-and-gaps`, бриф T1004.

#### T1018. Закрытие яруса правил: гейт и стенд, без отгрузки

Как T992, уроки T1006–T1017.

#### T1019. `spec`: бриф и макет урока 3 класса `remainders`

Как T971: тема `remainders`; вид — `line`; тема новая, брифа младшего класса нет.

#### T1020. `spec`: бриф и макет урока 3 класса `coins`

Как T971: тема `coins`; вид — `tree`; образец — бриф 2 класса той же темы.

#### T1021. `spec`: бриф и макет урока 3 класса `legs-and-ears`

Как T971: тема `legs-and-ears`; вид — `bars`; образец — бриф 2 класса той же темы.

#### T1022. `spec`: бриф и макет урока 3 класса `who-has-what`

Как T971: тема `who-has-what`; вид — `logic`; образец — бриф 2 класса той же темы.

#### T1023. `spec`: бриф и макет урока 3 класса `missing-digits`

Как T971: тема `missing-digits`; вид — `sums`; образец — бриф 2 класса той же темы.

#### T1024. `spec`: бриф и макет урока 3 класса `enumeration`

Как T971: тема `enumeration`; вид — `tree`; образец — бриф 2 класса той же темы.

#### T1025. `spec`: бриф и макет урока 3 класса `true-and-false`

Как T971: тема `true-and-false`; вид — `logic`; образец — бриф 2 класса той же темы.

#### T1026. `spec`: бриф и макет урока 3 класса `sure-to-get`

Как T971: тема `sure-to-get`; вид — `boxes`; темы во 2 классе нет, образец — бриф 1 класса той же темы.

#### T1027. `spec`: бриф и макет урока 3 класса `rows-and-columns`

Как T971: тема `rows-and-columns`; вид — `cells`; темы во 2 классе нет, образец — бриф 1 класса той же темы.

#### T1028. `spec`: бриф и макет урока 3 класса `motion`

Как T971: тема `motion`; вид — новый, `moves`, режим «дорога»; тема новая, брифа младшего класса нет.

#### T1029. `spec`: бриф и макет урока 3 класса `pouring`

Как T971: тема `pouring`; вид — по карте T970, вероятно `moves`; тема новая, брифа младшего класса нет.

#### T1031. `widgets` + `modules`: урок 3 класса `remainders`

Как T982: тема `remainders`, бриф T1019.

#### T1032. `widgets` + `modules`: урок 3 класса `coins`

Как T982: тема `coins`, бриф T1020.

#### T1033. `widgets` + `modules`: урок 3 класса `legs-and-ears`

Как T982: тема `legs-and-ears`, бриф T1021.

#### T1034. `widgets` + `modules`: урок 3 класса `who-has-what`

Как T982: тема `who-has-what`, бриф T1022.

#### T1035. `widgets` + `modules`: урок 3 класса `missing-digits`

Как T982: тема `missing-digits`, бриф T1023.

#### T1036. `widgets` + `modules`: урок 3 класса `enumeration`

Как T982: тема `enumeration`, бриф T1024.

#### T1037. `widgets` + `modules`: урок 3 класса `true-and-false`

Как T982: тема `true-and-false`, бриф T1025.

#### T1038. `widgets` + `modules`: урок 3 класса `sure-to-get`

Как T982: тема `sure-to-get`, бриф T1026.

#### T1039. `widgets` + `modules`: урок 3 класса `rows-and-columns`

Как T982: тема `rows-and-columns`, бриф T1027.

#### T1040. `widgets` + `modules`: урок 3 класса `motion`

Как T982: тема `motion`, бриф T1028.

#### T1041. `widgets` + `modules`: урок 3 класса `pouring`

Как T982: тема `pouring`, бриф T1029.

#### T1042. Закрытие яруса трудных задач: гейт и стенд, без отгрузки

Как T992, уроки T1031–T1041.

#### T1043. Закрытие эпика: гейт, отгрузка, деплой, учёт, замер

- **Цель:** 3 класс — задачи и уроки — в проде, эпик в архиве.
- **Сделать:** `xrepo gate`; `xrepo ship` — `picture-kit` и `widgets`, `modules` с их пинами, `tutor` (T1046), `api`, `app`, деплой `infra`, `spec` последним, если эпик не менял формат и протокол виджетов; эпик в `docs/plan/E59.md` по RUN.md, Epics; замер `just tokens-report --since 2026-12-24 --row` — строка measurements 1.9; входящие (правило 13).
- **Показать автору (его слово 2026-12-24), после деплоя:** одна закрытая страница, удобная на планшете и телефоне, — макеты 33 уроков по ярусам, каждое состояние на двух языках и двух устройствах, и все задачи класса по темам: условие, картинка, варианты, ответ, подсказки, решение, русский и английский; ссылка — в отчёте.
- **Как проверить:** проверки и выпуски зелёные; в проде 3 класс подключается, его задачи и уроки проходятся на двух языках.
- **Разделы:** RUN.md, Epics; README оркестратора, раздел о `xrepo`; T815 — образец; Д369.
