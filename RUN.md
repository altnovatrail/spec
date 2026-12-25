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

## Table 1. Current epic — E62. Olympiad Maths, grade 4; a wrong task is stopped at once

The last done epic is E59, [docs/plan/E59.md](docs/plan/E59.md).

Course grade 4 and E58 in one epic, across repositories (R166): branch `e62`, clones `.epics/e62/<repo>`.

**Цель.** 4 класс курса «Olympiad Maths», `novatrail/olympiad-tasks-4`: 36 тем, 936 задач и 36 уроков на двух языках. И остановка ошибочной задачи: взрослый сообщает о ней с листа, оператор останавливает её одной командой за минуты, следующий выпуск держит остановку навсегда.

**Исследование (T1060, 2026-12-25).** Прочитано 2894 записи о задачах: 2477 — из 229 работ олимпиад и вступительных испытаний России, Германии, Франции, Испании и Латинской Америки, Британии, Китая и других стран и «Кенгуру», 417 — из MathTrail; работы и адреса — в архиве эпика. Уровня 4 класса на олимпиадах 956 задач; картинка у 45 %; условие — в середине 36 слов, у 90 % — до 65; у половины задач числа до 48, больше 10 000 — у 30. Чаще всего: цифры, перебор, числовые фигуры, длины, ряды, сравнение. Чтецы разных стран ставят уровень с разницей до класса, поэтому темы выбраны и по общей частоте.

**Решено автором (2026-12-25, T1060):**
- 36 тем: 33 по исследованию и ещё игры с ходом, переливания, спички; ярусы — 11, 13 и 12;
- пределы чтения — 20 слов в предложении, 90 в условии, числа до 10 000, уровень чтения 6; картинка — не меньше чем у 55 % задач;
- 26 задач в теме, 5 эталонов и 21 в пуле;
- остановка — оба замка: команда и запись в индексе; ради неё все модули один раз переходят на формат 0.12;
- слова ребёнку — «Её убрали»; урок пропускает остановленную задачу; взрослому — «не считается»; оператору — письмо о каждом сообщении; в колокольчик ребёнка — ничего; политика версии 8 в силе в тот же день;
- долг `app` Д89–Д92 — в эпике, до брифов уроков; автосохранение «Настроек» (T1062) — тоже;
- проверок автора внутри эпика нет; коммиты, выпуски, отгрузка и деплой — без нового вопроса.

**Решено в T1060** (рекомендации, автор может поменять):
- ученик 4 класса знает всё, что 3-го, умножение и деление на однозначное и круглое число, площадь прямоугольника, доли словами, скорость как путь за единицу времени; не знает процентов, десятичных дробей, отрицательных чисел и букв вместо чисел в уравнении;
- вливаются: `pieces` — в `cutting`, `rules` — в `working-backwards`, `who-has-what` — в `ordering`; `sure-to-get`, проценты и среднее как тема — 5 классу;
- исправленная после отзыва задача получает новый ID; шаблон останавливается целиком; следы убираются только при неверном ключе.

✦ — темы нет в 3 классе. Частота — сколько задач уровня 4 на олимпиадах с такой главной темой.

| № | Тема | Название | Ярус | Предпосылки | Виды картинок | Чего нет у `picture-kit` | Пример | Частота | Урок: новый шаг | Вид `widgets` |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `digits` | Цифры числа | 1 | — | `bits`, `column` | четыре места, примета «делится на 2, 5, 10, 3» | Из карточек 0, 3, 5, 8 собери наибольшее четырёхзначное число, которое делится на 5. | 58 | последняя цифра решает первой, потом места по порядку | `sums` |
| 2 | `patterns` | Растущие ряды | 1 | — | `line`, `growth`, `bars` | удвоение, два правила через одно, до 10 000 | 3, 6, 12, 24… Какое по счёту число первым больше 1000? | 43 | удвоение; сумма ряда парами с краёв | `line` |
| 3 | `compare-groups` | Во сколько раз больше | 1 | — | `bars`, `groups` | три величины, «стало поровну» | У Ани марок вдвое больше, чем у Бори, у Веры на 10 больше, чем у Ани, всего 110. Сколько у Бори? | 43 | три величины от одной полоски | `bars` |
| 4 | `lengths` | Длины и периметр | 1 | — | `rects`, `plane`, `bars` | до 10 000, одинаковые части в большой фигуре | Квадрат разрезали на 3 равные полоски, периметр каждой 24 см. Каков периметр квадрата? | 43 | сторону большой фигуры сказать через сторону части | `dots` |
| 5 | `cutting` | Разрезания и детали | 1 | — | `cut`, `pieces`, `tiles`, `dotgrid`, `tangram`, `choices` | переворот части, меньше всего разрезов | Разрежь прямоугольник 4 × 9 на две части и сложи из них квадрат. | 35 | часть можно перевернуть; сначала найди сторону того, что складывают | `cells` |
| 6 | `area` | Площадь | 1 | — | `rects`, `plane`, `dotgrid` | длина на ширину, рамка, один периметр и разные площади | В комнате 8 × 6 м лежит ковёр 5 × 4 м. Сколько пола открыто? | 35 | длина на ширину вместо счёта клеток; рамка — целое без середины | `dots` |
| 7 | `equal-groups` | Группы и цена одного | 1 | — | `groups`, `bars`, `coins` | до 10 000, цена и количество, единицы | 5 тетрадей стоят 120 рублей. Сколько стоят 8 таких тетрадей? | 31 | сначала одна штука, потом сколько спрашивают | `bars` |
| 8 | `mirror-and-turn` | Зеркала, сгибы, повороты | 1 | — | `fold`, `figure`, `layers`, `overlay`, `choices` | сгиб наискось, порядок действий | Квадрат сложили наискось дважды и отрезали уголок. Что увидим, когда развернём? | 25 | сгиб наискось: каждая точка уходит через линию на столько же клеток | `cells` |
| 9 | `views` | Кубики: виды и краска | 1 | — | `blocks`, `views`, `choices` | — | Куб 3 × 3 × 3 покрасили снаружи и распилили. У скольких кубиков окрашены ровно две грани? | 16 | углы, рёбра, грани, середина — у каждого места своя краска | `solids` |
| 10 | `paths` | Маршруты и один росчерк | 1 | — | `graph`, `map`, `streets`, `choices` | обход всех линий, путь с запретом | Какую фигуру нельзя обвести одним росчерком, не проходя линию дважды? | 13 | считать линии в каждой точке: нечётных точек не больше двух | `cells` |
| 11 | `attributes` | Признаки и три круга | 1 | — | `venn`, `features`, `branches` | части больше 100 | 16 детей рисуют, 14 поют, 12 танцуют; ровно два дела у 8 детей, все три — у троих. Сколько детей? | 7 | начинать с середины, где все три круга | `cards` |
| 12 | `number-puzzles` | Числовые фигуры | 2 | `digits` | `magic`, `pyramid` | крест с плечом 3, звезда из 6 | Числа 1–9 стоят крестом: два ряда по 5, сумма каждого 25. Что в центре? | 44 | сумма всех чисел против суммы линий | `sums` |
| 13 | `ordering` | Порядок и кто чем владеет | 2 | `attributes` | `line`, `puzzlegrid`, `round` | второй признак, третий список, круг | Трое детей, у каждого свой питомец и своя шапка. Чья кошка? | 29 | три списка: найденное в одном отвечает в другом | `logic` |
| 14 | `shape-sums` | Фигуры вместо чисел | 2 | `compare-groups` | `balance`, `shapes` | вычесть равенства, обмен «одно на несколько» | 2 яблока и 3 груши весят 1100 г, 2 яблока и 5 груш — 1500 г. Сколько весит яблоко? | 29 | убрать из двух равенств одинаковое — останется разница | `balance` |
| 15 | `fractions` | Доли | 2 | `equal-groups` | `fraction`, `bars` | доли с любым знаменателем и несколько долей, до 10 000 | Три четверти ленты — 36 см. Какова вся лента? | 26 | несколько долей: сначала одна доля, потом целое | `bars` |
| 16 | `working-backwards` ✦ | С конца | 2 | `equal-groups` | `machine`, `states`, `fraction`, `bars` | «половина и ещё один», больше трёх шагов | Вышла половина пассажиров и ещё один, потом снова половина и ещё один, осталось 5. Сколько ехало? | 23 | шаг из двух частей отменяют с последней части | `expr` |
| 17 | `ratio-sharing` ✦ | Делёж частями | 2 | `compare-groups` | `bars` | — | Конфеты поделили 3 к 5, у второго на 14 больше. Сколько всего конфет? | 21 | сколько частей в том, что известно, — и сколько в одной | `bars` |
| 18 | `rows-and-columns` | Строки, столбцы, волшебный квадрат | 2 | `digits` | `puzzlegrid`, `magic` | волшебный квадрат 3 × 3 не с 1–9 | Заполни квадрат 3 × 3, чтобы суммы строк, столбцов и диагоналей были равны. | 22 | две линии через одну клетку: общее убрать, остальное сравнить | `cells` |
| 19 | `calendar` | Календарь | 2 | `equal-groups` | `calendar` | високосный год, день, что встречается пять раз | В месяце пять пятниц и четыре четверга. Какой день недели был первого числа? | 19 | лишние дни месяца после четырёх недель решают, какой день — пятый | `cycle` |
| 20 | `ages` ✦ | Возраст | 2 | `compare-groups` | `ages`, `bars` | сцены 4 класса | Маме 34, дочери 10. Через сколько лет мама будет ровно втрое старше? | 17 | разность не меняется: она и есть полоска | `bars` |
| 21 | `clocks` | Часы | 2 | `equal-groups` | `clock` | ход за час, секунды, часы в зеркале | Часы спешат на 4 минуты в час. В 8:00 их поставили верно. Что они покажут в 14:00? | 17 | ошибка копится: столько минут за каждый час | `cycle` |
| 22 | `posts-and-gaps` | Столбы и промежутки | 2 | `equal-groups` | `line`, `necklace` | обе стороны, несколько брёвен, до 10 000 | Фонари стоят по обе стороны дороги в 120 м через каждые 15 м, и на концах тоже. Сколько их? | 11 | один ряд целиком, потом сколько рядов | `line` |
| 23 | `nets` | Развёртки и кубики | 2 | `views` | `die`, `blocks`, `net`, `cubes`, `choices` | куб катится, стопка кубиков, коробка | Три кубика стоят столбиком, сверху 5 очков. Сколько очков на остальных горизонтальных гранях? | 11 | противоположные грани вместе — 7; куб катят по одному шагу | `solids` |
| 24 | `matchsticks` | Спички | 2 | `digits` | `matchsticks`, `countfig` | две палочки сразу | Переложи две палочки, чтобы равенство стало верным. | 11 | сначала какая палочка лишняя, потом куда её | `dots` |
| 25 | `enumeration` | Сколько способов | 3 | `digits`, `ordering` | `tournament`, `streets`, `map`, `groups`, `branches` | четыре места, порядки пяти, русский у `tournament` | Шесть команд сыграли каждая с каждой по одному разу. Сколько матчей? | 53 | пары считают дважды — потом пополам | `tree` |
| 26 | `divisibility` ✦ | Делимость | 3 | `digits` | `enumerate`, `venn`, `branches` | приметы «делится на» | Какой цифрой закончить 47★, чтобы число делилось и на 2, и на 3? | 31 | сумма цифр решает деление на 3; два признака — два круга | `sums` |
| 27 | `remainders` | Остатки и циклы | 3 | `patterns`, `calendar` | `timeline`, `tiles`, `round`, `choices`, `venn`, `column` | два остатка у одного числа, «снова вместе» | Число меньше 30, при делении на 4 остаток 1, на 5 — остаток 2. Какое оно? | 25 | два ряда по остаткам и первое общее число | `line` |
| 28 | `legs-and-ears` | Два вида вместе | 3 | `equal-groups`, `shape-sums` | `groups` | штраф и пропуск | 20 вопросов: верный ответ +5, неверный −2. Набрано 65. Сколько верных? | 26 | предположи все верные: одна ошибка меняет счёт на 7 | `bars` |
| 29 | `motion` | Движение и работа вместе | 3 | `equal-groups`, `clocks` | `motion`, `bars` | длина поезда, решатель `work` для совместной работы | Поезд длиной 120 м едет 20 м в секунду. За сколько секунд он пройдёт мост в 180 м? | 25 | путь поезда — мост и сам поезд | `moves` |
| 30 | `missing-digits` | Пропущенные цифры и ребусы | 3 | `digits`, `number-puzzles` | `column`, `codes` | произведение, четыре места | 3★ × 7 = 2★6. Найди обе цифры. | 25 | последняя цифра произведения называет множитель | `sums` |
| 31 | `coins` | Монеты: сколько способов | 3 | `equal-groups`, `number-puzzles` | `coins`, `target` | число способов, запас монет | Сколькими способами заплатить 50 рублей монетами 5 и 10, если пятирублёвых только 6? | 21 | считать по самой крупной монете, от большего к меньшему | `tree` |
| 32 | `true-and-false` | Правда и ложь | 3 | `attributes`, `ordering` | `signs` | два предложения у каждого, «и», «или» | У каждого из троих одно предложение верно, другое нет. Кто разбил чашку? | 11 | из двух предложений одно верно: предположи первое | `logic` |
| 33 | `alternation` ✦ | Чередование и «можно ли» | 3 | `patterns` | `parity`, `gears`, `line`, `counters` | вопрос «может ли быть», перевороты, русский у `counters` | 7 стаканов вверх дном, за ход переворачивают два. Можно ли поставить все? | 12 | что не меняется за ход: чёт или нечет | `moves` |
| 34 | `weighings` ✦ | Взвешивания | 3 | `shape-sums` | `balance`, `bits` | «одна из одинаковых другая», сколько взвешиваний хватит, больше 7 вещей | Из 9 монет одна легче. За сколько взвешиваний её точно найти? | 11 | три кучки: и равновесие отвечает | `balance` |
| 35 | `pouring` | Переливания и переправы | 3 | `working-backwards` | `containers`, `river` | до 8 ходов, русский у `river` | Отец и два сына; лодка держит либо отца, либо двух сыновей. Сколько рейсов? | 3 | кто-то возвращается: ход назад — тоже ход | `moves` |
| 36 | `games` ✦ | Игры с ходом | 3 | `remainders` | `piles` | русский, сцены 4 класса | 10 камешков, берут 1 или 2, выигрывает взявший последний. Сколько взять первым? | 0, у MathTrail 8 | оставлять сопернику число, с которого он проигрывает | новый вид |

**Общее для задач:**
- задача через репозитории (R166): ветка `e62` в `spec` и в каждом тронутом репозитории, клоны — `xrepo up e62 <репозитории>`, учёт — в `.epics/e62/spec`; задачи ведёт оркестратор, каждую — свой агент;
- тексты олимпиад и MathTrail дают идеи, не слова; ничего о ребёнке — ответов, ошибок, имён — в репозиторий;
- выпущенные задачи 1–3 классов и их картинки — те же байты; связей между графами классов нет;
- DPIA пересматривает T1065; 4 класс её не меняет.

**Общее для уроков:**
- карта, бриф и макет в `draft/lesson-4-<тема>/`, просмотр снимков оркестратором, урок `lessons/<тема>.yaml` и векторы вида; этапы Загадка, Ключ, Развилка, Сам, Узнай, Шкатулка;
- шаг — касание или выбор, которые судит программа, или его проверяет ИИ; штрихи пера программа не читает;
- русские слова — без рода ребёнка и наставника.

| Status | ID | Task | Who | Plan | Depends on |
|---|---|---|---|---|---|
| [x] | T1060 | `spec`: 4 класс и E58 — исследование олимпиад, темы, пределы чтения, разбор остановки задачи; задачи эпика | я + Claude | да | — |
| [x] | T1062 | `app`, `spec`: страница профиля в «Настройках» сохраняет каждую правку сама | Claude | — | — |
| [x] | T1061 | `spec`, `modules`, `picture-kit`, `widgets`: разделы у предела размера — разбить по темам до новой работы | Claude | — | T1060 |
| [x] | T1063 | `spec`: формат 0.12 — отзыв одной задачи в индексе модулей | Claude | — | T1060, T1061 |
| [x] | T1064 | `spec`: контракты — причина «задача остановлена», сообщение о задаче; экспорт 15 | Claude | — | T1060 |
| [x] | T1065 | `spec`: политика конфиденциальности версии 8, privacy и DPIA — сообщение о задаче и её остановка | Claude | — | T1060, T1061 |
| [x] | T1066 | `spec`: макет — остановленная задача на листе и в уроке, сообщение о задаче, «не считается» | Claude | — | T1062 |
| [x] | T1067 | `module-kit`: читает формат 0.12 и правило отозванных задач | Claude | — | T1063 |
| [x] | T1068 | `modules`: список отозванных задач и рецепт, который его пополняет | Claude | — | T1067 |
| [x] | T1069 | `modules`: все модули и курс — на формате 0.12 | Claude | — | T1068, T1070 |
| [x] | T1070 | `canvas`, `sim`: читают формат 0.12 | Claude | — | T1063 |
| [x] | T1071 | `api`: таблица остановленных задач, модель и счёт без них | Claude | — | T1060 |
| [x] | T1072 | `api`: остановленную задачу никому не дают, открытая попытка закрывается без проверки | Claude | — | T1064, T1071 |
| [ ] | T1073 | `api`: команда `api tasks list | stop` | Claude | — | T1072 |
| [x] | T1074 | `api`: взрослый сообщает о самой задаче | Claude | — | T1064, T1071 |
| [ ] | T1075 | `api`: остановка из индекса модулей | Claude | — | T1067, T1072 |
| [x] | T1076 | `infra`: задание `api-tasks`, письмо о сообщении, документы оператора | Claude | — | T1073, T1074 |
| [ ] | T1077 | `app`: остановленная задача на листе | Claude | — | T1064, T1066 |
| [ ] | T1078 | `app`: остановленная задача в уроке и в примерах | Claude | — | T1077, T1085 |
| [ ] | T1079 | `app`: «Сообщить о задаче» | Claude | — | T1077, T1066 |
| [ ] | T1080 | `app`: «не считается» в «Задачах и ошибках», экспорт 15 | Claude | — | T1064, T1066 |
| [ ] | T1081 | `spec`: решения и карточки — как остановка построена | Claude | — | T1072–T1080 |
| [x] | T1082 | `app`: пройденный шаг урока показывает свой ответ (Д92) | Claude | — | T1060 |
| [x] | T1083 | `app`: проверка высоты и сдвигов каждого шага урока за минуты | Claude | — | T1060 |
| [ ] | T1084 | `app`, `spec`: высокая карточка урока не прячет условие (Д89) | Claude | — | T1082, T1083 |
| [ ] | T1085 | `app`, `canvas`: карточка не прыгает при «Дальше» (Д90) | Claude | — | T1084 |
| [x] | T1086 | `app`: картинка задачи не ждёт простоя страницы (Д91) | Claude | — | T1060 |
| [x] | T1087 | `modules`: источник 4 класса — правила, ворота, замыслы тем, каталоги, граф навыков | Claude | — | T1061 |
| [x] | T1088 | `picture-kit`: числа до 10 000 | Claude | — | T1061 |
| [ ] | T1089 | `picture-kit`: сцены и решатели тем 4 класса | Claude | — | T1087, T1088 |
| [ ] | T1090 | `modules`: эталонные задачи тем 4 класса | Claude | — | T1089 |
| [ ] | T1091 | `modules`: пулы 4 класса — темы 1–6 | Claude | — | T1090 |
| [ ] | T1092 | `modules`: пулы 4 класса — темы 7–12 | Claude | — | T1090 |
| [ ] | T1093 | `modules`: пулы 4 класса — темы 13–18 | Claude | — | T1090 |
| [ ] | T1094 | `modules`: пулы 4 класса — темы 19–24 | Claude | — | T1090 |
| [ ] | T1095 | `modules`: пулы 4 класса — темы 25–30 | Claude | — | T1090 |
| [ ] | T1096 | `modules`: пулы 4 класса — темы 31–36 | Claude | — | T1090 |
| [ ] | T1097 | `modules`: перевод 4 класса — общие части и темы 1–12 | Claude | — | T1091–T1096 |
| [ ] | T1098 | `modules`: перевод 4 класса — темы 13–24 | Claude | — | T1091–T1096 |
| [ ] | T1099 | `modules`: перевод 4 класса — темы 25–36 | Claude | — | T1091–T1096 |
| [ ] | T1100 | `modules`: сборка 4 класса — картинки на двух языках, доля, версия | Claude | — | T1069, T1097–T1099 |
| [ ] | T1101 | `widgets`: числа до 10 000 в `bars`, `moves`, `expr` и где нужно ещё | Claude | — | T1061 |
| [x] | T1102 | `widgets`, `modules`: проверка уроков в Chromium — частями | Claude | — | T1061 |
| [x] | T1103 | `spec`: карта уроков 4 класса — шаг каждой темы, вид `widgets`, чего нет | Claude | — | T1087 |
| [ ] | T1104 | `spec`: бриф и макет урока 4 класса `digits` | Claude | — | T1103, T1084 |
| [ ] | T1105 | `spec`: бриф и макет урока 4 класса `patterns` | Claude | — | T1103, T1084 |
| [ ] | T1106 | `spec`: бриф и макет урока 4 класса `compare-groups` | Claude | — | T1103, T1084 |
| [ ] | T1107 | `spec`: бриф и макет урока 4 класса `lengths` | Claude | — | T1103, T1084 |
| [ ] | T1108 | `spec`: бриф и макет урока 4 класса `cutting` | Claude | — | T1103, T1084 |
| [ ] | T1109 | `spec`: бриф и макет урока 4 класса `area` | Claude | — | T1103, T1084 |
| [ ] | T1110 | `spec`: бриф и макет урока 4 класса `equal-groups` | Claude | — | T1103, T1084 |
| [ ] | T1111 | `spec`: бриф и макет урока 4 класса `mirror-and-turn` | Claude | — | T1103, T1084 |
| [ ] | T1112 | `spec`: бриф и макет урока 4 класса `views` | Claude | — | T1103, T1084 |
| [ ] | T1113 | `spec`: бриф и макет урока 4 класса `paths` | Claude | — | T1103, T1084 |
| [ ] | T1114 | `spec`: бриф и макет урока 4 класса `attributes` | Claude | — | T1103, T1084 |
| [ ] | T1115 | `spec`: бриф и макет урока 4 класса `number-puzzles` | Claude | — | T1103, T1084 |
| [ ] | T1116 | `spec`: бриф и макет урока 4 класса `ordering` | Claude | — | T1103, T1084 |
| [ ] | T1117 | `spec`: бриф и макет урока 4 класса `shape-sums` | Claude | — | T1103, T1084 |
| [ ] | T1118 | `spec`: бриф и макет урока 4 класса `fractions` | Claude | — | T1103, T1084 |
| [ ] | T1119 | `spec`: бриф и макет урока 4 класса `working-backwards` | Claude | — | T1103, T1084 |
| [ ] | T1120 | `spec`: бриф и макет урока 4 класса `ratio-sharing` | Claude | — | T1103, T1084 |
| [ ] | T1121 | `spec`: бриф и макет урока 4 класса `rows-and-columns` | Claude | — | T1103, T1084 |
| [ ] | T1122 | `spec`: бриф и макет урока 4 класса `calendar` | Claude | — | T1103, T1084 |
| [ ] | T1123 | `spec`: бриф и макет урока 4 класса `ages` | Claude | — | T1103, T1084 |
| [ ] | T1124 | `spec`: бриф и макет урока 4 класса `clocks` | Claude | — | T1103, T1084 |
| [ ] | T1125 | `spec`: бриф и макет урока 4 класса `posts-and-gaps` | Claude | — | T1103, T1084 |
| [ ] | T1126 | `spec`: бриф и макет урока 4 класса `nets` | Claude | — | T1103, T1084 |
| [ ] | T1127 | `spec`: бриф и макет урока 4 класса `matchsticks` | Claude | — | T1103, T1084 |
| [ ] | T1128 | `spec`: бриф и макет урока 4 класса `enumeration` | Claude | — | T1103, T1084 |
| [ ] | T1129 | `spec`: бриф и макет урока 4 класса `divisibility` | Claude | — | T1103, T1084 |
| [ ] | T1130 | `spec`: бриф и макет урока 4 класса `remainders` | Claude | — | T1103, T1084 |
| [ ] | T1131 | `spec`: бриф и макет урока 4 класса `legs-and-ears` | Claude | — | T1103, T1084 |
| [ ] | T1132 | `spec`: бриф и макет урока 4 класса `motion` | Claude | — | T1103, T1084 |
| [ ] | T1133 | `spec`: бриф и макет урока 4 класса `missing-digits` | Claude | — | T1103, T1084 |
| [ ] | T1134 | `spec`: бриф и макет урока 4 класса `coins` | Claude | — | T1103, T1084 |
| [ ] | T1135 | `spec`: бриф и макет урока 4 класса `true-and-false` | Claude | — | T1103, T1084 |
| [ ] | T1136 | `spec`: бриф и макет урока 4 класса `alternation` | Claude | — | T1103, T1084 |
| [ ] | T1137 | `spec`: бриф и макет урока 4 класса `weighings` | Claude | — | T1103, T1084 |
| [ ] | T1138 | `spec`: бриф и макет урока 4 класса `pouring` | Claude | — | T1103, T1084 |
| [ ] | T1139 | `spec`: бриф и макет урока 4 класса `games` | Claude | — | T1103, T1084 |
| [ ] | T1179 | `widgets`: `sums` — сетка без названной суммы, признаки делимости, умножение столбиком | Claude | — | T1101 |
| [ ] | T1180 | `widgets`: `line` — пары в ряду чисел и два списка | Claude | — | T1101 |
| [ ] | T1181 | `widgets`: `dots` — периметр части, площадь по длинам, две палочки | Claude | — | T1101 |
| [ ] | T1182 | `widgets`: `dots` — фигура одним росчерком | Claude | — | T1181 |
| [ ] | T1183 | `widgets`: `cells` — сгиб листа наискось | Claude | — | — |
| [ ] | T1184 | `widgets`: `solids` — крашеный брус распилен, кубик катится | Claude | — | — |
| [ ] | T1185 | `widgets`: `cards` — третий круг, части до 1000 | Claude | — | T1101 |
| [ ] | T1186 | `widgets`: `logic` — третий список, две фразы у каждого | Claude | — | — |
| [ ] | T1187 | `widgets`: `balance` — ряд вычесть из ряда | Claude | — | T1101 |
| [ ] | T1188 | `widgets`: `balance` — взвешивание, которое делает ребёнок | Claude | — | T1187 |
| [ ] | T1189 | `widgets`: `bars` — вид, который отнимает | Claude | — | T1101 |
| [ ] | T1190 | `widgets`: `cycle` — двое часов и месяц без первого дня | Claude | — | — |
| [ ] | T1191 | `widgets`: `moves` — лодка и перевороты | Claude | — | T1101 |
| [ ] | T1192 | `widgets`: `moves` — поезд со своей длиной | Claude | — | T1191 |
| [ ] | T1193 | `widgets`: `tree` — таблица способов заплатить | Claude | — | — |
| [ ] | T1194 | `widgets`: новый вид `games` — игра с соперником | Claude | — | — |
| [ ] | T1140 | `widgets` + `modules`: урок 4 класса `digits` | Claude | — | T1104, T1102 |
| [ ] | T1141 | `widgets` + `modules`: урок 4 класса `patterns` | Claude | — | T1105, T1180 |
| [ ] | T1142 | `widgets` + `modules`: урок 4 класса `compare-groups` | Claude | — | T1106, T1102 |
| [ ] | T1143 | `widgets` + `modules`: урок 4 класса `lengths` | Claude | — | T1107, T1181 |
| [ ] | T1144 | `widgets` + `modules`: урок 4 класса `cutting` | Claude | — | T1108, T1102 |
| [ ] | T1145 | `widgets` + `modules`: урок 4 класса `area` | Claude | — | T1109, T1181 |
| [ ] | T1146 | `widgets` + `modules`: урок 4 класса `equal-groups` | Claude | — | T1110, T1102 |
| [ ] | T1147 | `widgets` + `modules`: урок 4 класса `mirror-and-turn` | Claude | — | T1111, T1183 |
| [ ] | T1148 | `widgets` + `modules`: урок 4 класса `views` | Claude | — | T1112, T1184 |
| [ ] | T1149 | `widgets` + `modules`: урок 4 класса `paths` | Claude | — | T1113, T1182 |
| [ ] | T1150 | `widgets` + `modules`: урок 4 класса `attributes` | Claude | — | T1114, T1185 |
| [ ] | T1151 | `widgets` + `modules`: урок 4 класса `number-puzzles` | Claude | — | T1115, T1102 |
| [ ] | T1152 | `widgets` + `modules`: урок 4 класса `ordering` | Claude | — | T1116, T1186 |
| [ ] | T1153 | `widgets` + `modules`: урок 4 класса `shape-sums` | Claude | — | T1117, T1187 |
| [ ] | T1154 | `widgets` + `modules`: урок 4 класса `fractions` | Claude | — | T1118, T1102 |
| [ ] | T1155 | `widgets` + `modules`: урок 4 класса `working-backwards` | Claude | — | T1119, T1102 |
| [ ] | T1156 | `widgets` + `modules`: урок 4 класса `ratio-sharing` | Claude | — | T1120, T1102 |
| [ ] | T1157 | `widgets` + `modules`: урок 4 класса `rows-and-columns` | Claude | — | T1121, T1179 |
| [ ] | T1158 | `widgets` + `modules`: урок 4 класса `calendar` | Claude | — | T1122, T1190 |
| [ ] | T1159 | `widgets` + `modules`: урок 4 класса `ages` | Claude | — | T1123, T1102 |
| [ ] | T1160 | `widgets` + `modules`: урок 4 класса `clocks` | Claude | — | T1124, T1190 |
| [ ] | T1161 | `widgets` + `modules`: урок 4 класса `posts-and-gaps` | Claude | — | T1125, T1102 |
| [ ] | T1162 | `widgets` + `modules`: урок 4 класса `nets` | Claude | — | T1126, T1184 |
| [ ] | T1163 | `widgets` + `modules`: урок 4 класса `matchsticks` | Claude | — | T1127, T1181 |
| [ ] | T1164 | `widgets` + `modules`: урок 4 класса `enumeration` | Claude | — | T1128, T1102 |
| [ ] | T1165 | `widgets` + `modules`: урок 4 класса `divisibility` | Claude | — | T1129, T1179 |
| [ ] | T1166 | `widgets` + `modules`: урок 4 класса `remainders` | Claude | — | T1130, T1180 |
| [ ] | T1167 | `widgets` + `modules`: урок 4 класса `legs-and-ears` | Claude | — | T1131, T1189 |
| [ ] | T1168 | `widgets` + `modules`: урок 4 класса `motion` | Claude | — | T1132, T1192 |
| [ ] | T1169 | `widgets` + `modules`: урок 4 класса `missing-digits` | Claude | — | T1133, T1179 |
| [ ] | T1170 | `widgets` + `modules`: урок 4 класса `coins` | Claude | — | T1134, T1193 |
| [ ] | T1171 | `widgets` + `modules`: урок 4 класса `true-and-false` | Claude | — | T1135, T1186 |
| [ ] | T1172 | `widgets` + `modules`: урок 4 класса `alternation` | Claude | — | T1136, T1191 |
| [ ] | T1173 | `widgets` + `modules`: урок 4 класса `weighings` | Claude | — | T1137, T1188 |
| [ ] | T1174 | `widgets` + `modules`: урок 4 класса `pouring` | Claude | — | T1138, T1191 |
| [ ] | T1175 | `widgets` + `modules`: урок 4 класса `games` | Claude | — | T1139, T1194 |
| [ ] | T1176 | Стенд: обход 4 класса на двух языках, правка найденного | Claude | — | T1100, T1140–T1175 |
| [ ] | T1177 | Стенд: ошибочная задача останавливается сразу | Claude | — | T1069, T1075–T1080 |
| [ ] | T1178 | Закрытие эпика: гейт, отгрузка, деплой, учёт, замер | Claude | — | T1062, T1076, T1081, T1086, T1101, T1176, T1177 |

#### T1073. `api`: команда `api tasks list | stop`

- **Цель:** оператор видит сообщения о задачах и останавливает задачу одной командой за минуты.
- **Сделать:** `stop -module -task -reason [-version]… [-confirm]`: без `-confirm` только считает, что изменится; с ним пишет строки и закрывает открытые попытки; повтор доделывает прерванное; `list` — сообщения без текста и остановки, есть ли каждая в индексе; ни имён, ни ID людей.
- **Не делать:** вернуть или подменить задачу командой нельзя.
- **Как проверить:** тесты команды; прогон на базе разработки, не на проде; `/code-review high`.
- **Разделы:** T1071, T1072.

#### T1075. `api`: остановка из индекса модулей

- **Цель:** копия платформы без команды оператора узнаёт об отзыве из выпуска `modules`.
- **Сделать:** `withdrawn_tasks` индекса сливается с таблицей; ежедневная проверка новейшего индекса называет отозванные задачи.
- **Как проверить:** тесты слияния; `/code-review high`.
- **Разделы:** T1063, T1071.

#### T1077. `app`: остановленная задача на листе

- **Цель:** ребёнок видит спокойную карточку «Её убрали» и идёт дальше.
- **Сделать:** открытая задача, остановленная до ответа, во время проверки и после перезагрузки; выбор движка с остановленной задачей спрашивается заново; тесты.
- **Как проверить:** `just xrepo test app`; снимки; `/code-review high`.
- **Разделы:** T1066, T1072.
- **Решено автором (2026-12-25):** слова — «Её убрали».

#### T1078. `app`: остановленная задача в уроке и в примерах

- **Цель:** урок пропускает остановленную задачу и доходит до конца.
- **Сделать:** пропуск части урока; примеры без остановленных задач по `stopped_task_ids`, и в кэше устройства; тесты.
- **Как проверить:** `just xrepo test app`; `/code-review high`.
- **Разделы:** T1072.

#### T1079. `app`: «Сообщить о задаче»

- **Цель:** взрослый сообщает о задаче прямо с листа.
- **Сделать:** флажок в верхней полосе листа, форма, PIN у ребёнка и подростка, слова позвать взрослого; справка и страница о наставнике; тесты.
- **Как проверить:** `just xrepo test app`; доступность; `/code-review high`.
- **Разделы:** T1066, T1074.

#### T1080. `app`: «не считается» в «Задачах и ошибках», экспорт 15

- **Цель:** взрослый видит, что остановленная задача не считается, и может открыть попытку.
- **Сделать:** строка в «Задачах и ошибках» и у попытки; счётчики без неё; чтение экспорта 15; тесты.
- **Как проверить:** `just xrepo test app`; `/code-review high`.
- **Разделы:** T1074.
- **Решено автором (2026-12-25):** в колокольчик ребёнка об остановке не пишется.

#### T1081. `spec`: решения и карточки — как остановка построена

- **Цель:** документы говорят то, что построено.
- **Сделать:** решения об отзыве, записи выбора и «пройдено своими задачами»; карточки `api`, `app`, `learner-model`, `infra`; где сказано «версия отозвана», сказано и «задача остановлена»; то, что не остановить, — шаг урока без задачи — строкой долга.
- **Как проверить:** `just docs-check`; `/code-review high`.
- **Разделы:** T1063–T1080.

#### T1084. `app`, `spec`: высокая карточка урока не прячет условие (Д89)

- **Цель:** на телефоне 390 × 844 и на iPad видно всё, что нужно шагу.
- **Сделать:** на узком экране вопрос подсказки встаёт на место слов шага, пустое условие не держит высоту; состояние макета; высота, под которую рисуют уроки 4 класса, — числом в `brief-lessons`.
- **Как проверить:** T1083 до и после; снимки; `/code-review high`.
- **Разделы:** Д89; R189, R203.

#### T1085. `app`, `canvas`: карточка не прыгает при «Дальше» (Д90)

- **Цель:** новый шаг появляется сразу на своём месте.
- **Сделать:** новый лист скрыт, пока виджет не сказал размер, не дольше 400 мс; атрибут `canvas`, его тип и использование.
- **Как проверить:** счёт сдвигов T1083; `/code-review high`.
- **Разделы:** Д90.

#### T1089. `picture-kit`: сцены и решатели тем 4 класса

- **Цель:** `picture-kit` рисует и доказывает задачи каждой из 36 тем на двух языках.
- **Сделать:** по списку T1087: одна из одинаковых вещей другая и сколько взвешиваний хватит; «может ли быть» и перевороты; доли с любым знаменателем; два остатка; три списка; два предложения у каждого; катящийся куб и стопка; обход одним росчерком; русский у `piles`, `river` и других; навыки галереи.
- **Не делать:** выпуска нет: он в T1178.
- **Как проверить:** сборка 1–3 классов — те же PNG; `just xrepo test picture-kit`; `/code-review high`.
- **Разделы:** T1087; T955 — образец.

#### T1090. `modules`: эталонные задачи тем 4 класса

- **Цель:** у каждой из 36 тем пять эталонов, прошедших все ворота, с вердиктом `good`, — 180 задач.
- **Сделать:** задачи из примеров замысла своими словами; ворота-программы, ворота помощи, слепое решение, оригинальность; каждая попытка записана; читает агент, который не писал; замысел, чьи задачи валятся чаще трети, правится первым.
- **Как проверить:** ворота зелёные у всех; отчёт попыток; `just xrepo test modules`.
- **Разделы:** T1087, T1089; T956 — образец.

#### T1091. `modules`: пулы 4 класса — темы 1–6

- **Цель:** у тем 1–6 (`digits`, `patterns`, `compare-groups`, `lengths`, `cutting`, `area`) по 21 задаче пула, каждая прошла все ворота и имеет вердикт `good`.
- **Сделать:** агент на тему, из замысла и эталонов; трудности 1 ×3, 2 ×6, 3 ×7, 4 ×4, 5 ×1; доля картинок — по шапке замысла, в классе не меньше 55 %; каждая попытка записана; читает агент, который не писал, вердикт ставит оркестратор; не прошедшее — правка или `drop`.
- **Как проверить:** ворота и вердикт у каждой; отчёт картинок, трудностей и попыток; `just xrepo test modules`.
- **Разделы:** T1090; T957 — образец.

#### T1092. `modules`: пулы 4 класса — темы 7–12

Как T1091: темы `equal-groups`, `mirror-and-turn`, `views`, `paths`, `attributes`, `number-puzzles`.

#### T1093. `modules`: пулы 4 класса — темы 13–18

Как T1091: темы `ordering`, `shape-sums`, `fractions`, `working-backwards`, `ratio-sharing`, `rows-and-columns`.

#### T1094. `modules`: пулы 4 класса — темы 19–24

Как T1091: темы `calendar`, `ages`, `clocks`, `posts-and-gaps`, `nets`, `matchsticks`.

#### T1095. `modules`: пулы 4 класса — темы 25–30

Как T1091: темы `enumeration`, `divisibility`, `remainders`, `legs-and-ears`, `motion`, `missing-digits`.

#### T1096. `modules`: пулы 4 класса — темы 31–36

Как T1091: темы `coins`, `true-and-false`, `alternation`, `weighings`, `pouring`, `games`.

#### T1097. `modules`: перевод 4 класса — общие части и темы 1–12

- **Цель:** граф, ловушки, приёмы, манифест и задачи тем 1–12 — на русском, на «ты», без рода ребёнка.
- **Сделать:** агент на тему, после вердикта; второй агент читает; новый термин — в словарь; знаки × и ÷ — как в 3 классе.
- **Как проверить:** ворота переводов; `just xrepo test modules`.
- **Разделы:** T1091–T1096; T964 — образец.

#### T1098. `modules`: перевод 4 класса — темы 13–24

Как T1097: темы `ordering`, `shape-sums`, `fractions`, `working-backwards`, `ratio-sharing`, `rows-and-columns`, `calendar`, `ages`, `clocks`, `posts-and-gaps`, `nets`, `matchsticks`.

#### T1099. `modules`: перевод 4 класса — темы 25–36

Как T1097: темы `enumeration`, `divisibility`, `remainders`, `legs-and-ears`, `motion`, `missing-digits`, `coins`, `true-and-false`, `alternation`, `weighings`, `pouring`, `games`.

#### T1100. `modules`: сборка 4 класса — картинки на двух языках, доля, версия

- **Цель:** `olympiad-tasks-4` собран на двух языках: 936 задач, картинка в условии не меньше чем у 55 %.
- **Сделать:** сборка; отчёт картинок и трудностей по темам; проверка и `diff` `module-kit`; README и документы; карточка `modules` в `spec` — 4 класс больше не заглушка.
- **Как проверить:** `just modules-check`; две сборки байт в байт; `/code-review high`.
- **Разделы:** R181; T967 — образец.

#### T1101. `widgets`: числа до 10 000 в `bars`, `moves`, `expr` и где нужно ещё

- **Цель:** виды 4 класса держат его числа, выпущенные сцены — те же.
- **Сделать:** скобки `bars`, дорога `moves`, плитки `expr`, столбик `sums`, места `line`; подписи в четыре цифры читаются на телефоне; мера работы решателя.
- **Как проверить:** векторы и снимки; прежние векторы — те же ключи; `/code-review high`.
- **Разделы:** T1054 — образец.

#### T1104. `spec`: бриф и макет урока 4 класса `digits`

- **Цель:** урок описан и нарисован на двух языках до того, как его строят.
- **Сделать:** тема `digits`; название, новый шаг и вид — в таблице описания. `draft/lesson-4-digits/`: бриф — Загадка, Ключ, Развилка, Сам, Узнай, Шкатулка, четыре близнеца Сам со своими ключами; макет, который проходят нажатиями; урок учит новый шаг 4 класса, а не повторяет 3-й.
- **Как проверить:** сцены доказывает решатель вида; на 390 × 844 то, что трогают, и варианты видны вместе, цель касания не меньше 24 точек, русский заголовок до 22 знаков; второй агент читает и правит; снимки смотрит оркестратор; `just docs-check`.
- **Разделы:** T1103; T971 — образец; R189, R193, R203.

#### T1105. `spec`: бриф и макет урока 4 класса `patterns`

Как T1104: тема `patterns`.

#### T1106. `spec`: бриф и макет урока 4 класса `compare-groups`

Как T1104: тема `compare-groups`.

#### T1107. `spec`: бриф и макет урока 4 класса `lengths`

Как T1104: тема `lengths`.

#### T1108. `spec`: бриф и макет урока 4 класса `cutting`

Как T1104: тема `cutting`.

#### T1109. `spec`: бриф и макет урока 4 класса `area`

Как T1104: тема `area`.

#### T1110. `spec`: бриф и макет урока 4 класса `equal-groups`

Как T1104: тема `equal-groups`.

#### T1111. `spec`: бриф и макет урока 4 класса `mirror-and-turn`

Как T1104: тема `mirror-and-turn`.

#### T1112. `spec`: бриф и макет урока 4 класса `views`

Как T1104: тема `views`.

#### T1113. `spec`: бриф и макет урока 4 класса `paths`

Как T1104: тема `paths`.

#### T1114. `spec`: бриф и макет урока 4 класса `attributes`

Как T1104: тема `attributes`.

#### T1115. `spec`: бриф и макет урока 4 класса `number-puzzles`

Как T1104: тема `number-puzzles`.

#### T1116. `spec`: бриф и макет урока 4 класса `ordering`

Как T1104: тема `ordering`.

#### T1117. `spec`: бриф и макет урока 4 класса `shape-sums`

Как T1104: тема `shape-sums`.

#### T1118. `spec`: бриф и макет урока 4 класса `fractions`

Как T1104: тема `fractions`.

#### T1119. `spec`: бриф и макет урока 4 класса `working-backwards`

Как T1104: тема `working-backwards`.

#### T1120. `spec`: бриф и макет урока 4 класса `ratio-sharing`

Как T1104: тема `ratio-sharing`.

#### T1121. `spec`: бриф и макет урока 4 класса `rows-and-columns`

Как T1104: тема `rows-and-columns`.

#### T1122. `spec`: бриф и макет урока 4 класса `calendar`

Как T1104: тема `calendar`.

#### T1123. `spec`: бриф и макет урока 4 класса `ages`

Как T1104: тема `ages`.

#### T1124. `spec`: бриф и макет урока 4 класса `clocks`

Как T1104: тема `clocks`.

#### T1125. `spec`: бриф и макет урока 4 класса `posts-and-gaps`

Как T1104: тема `posts-and-gaps`.

#### T1126. `spec`: бриф и макет урока 4 класса `nets`

Как T1104: тема `nets`.

#### T1127. `spec`: бриф и макет урока 4 класса `matchsticks`

Как T1104: тема `matchsticks`.

#### T1128. `spec`: бриф и макет урока 4 класса `enumeration`

Как T1104: тема `enumeration`.

#### T1129. `spec`: бриф и макет урока 4 класса `divisibility`

Как T1104: тема `divisibility`.

#### T1130. `spec`: бриф и макет урока 4 класса `remainders`

Как T1104: тема `remainders`.

#### T1131. `spec`: бриф и макет урока 4 класса `legs-and-ears`

Как T1104: тема `legs-and-ears`.

#### T1132. `spec`: бриф и макет урока 4 класса `motion`

Как T1104: тема `motion`.

#### T1133. `spec`: бриф и макет урока 4 класса `missing-digits`

Как T1104: тема `missing-digits`.

#### T1134. `spec`: бриф и макет урока 4 класса `coins`

Как T1104: тема `coins`.

#### T1135. `spec`: бриф и макет урока 4 класса `true-and-false`

Как T1104: тема `true-and-false`.

#### T1136. `spec`: бриф и макет урока 4 класса `alternation`

Как T1104: тема `alternation`.

#### T1137. `spec`: бриф и макет урока 4 класса `weighings`

Как T1104: тема `weighings`.

#### T1138. `spec`: бриф и макет урока 4 класса `pouring`

Как T1104: тема `pouring`.

#### T1139. `spec`: бриф и макет урока 4 класса `games`

Как T1104: тема `games`.

#### T1179. `widgets`: `sums` — сетка без названной суммы, признаки делимости, умножение столбиком

- **Цель:** вид умеет то, без чего нет Ключа уроков.
- **Сделать:** раздел вида в «The kinds» карты `draft/course/lessons-grade-4.md`, строки тем и слова на двух языках: сетка 3 × 3 с `equal` решается двумя линиями через общее место; число с данными цифрами, признаки 2, 3, 5, 9, 10 и сумма цифр рядом; столбик со знаком × на одну цифру, перенос до 8. Сам `digits` тоже берёт признак. Ждут: T1157, T1165, T1169. «Сам» карты — по цене, остальное — строка долга `widgets`.
- **Как проверить:** Ключ и Развилка каждой темы — векторы, доказаны решателем; снимки на телефоне и iPad; прежние векторы — те же ключи и состояния; `/code-review high`.
- **Разделы:** T1101 — образец.

#### T1180. `widgets`: `line` — пары в ряду чисел и два списка

Как T1179: ход «Пара» — дуга с суммой, цель — сумма ряда; два списка карточек друг под другом, ход «Следующее число», цель — первое число в обоих. Ждут: T1141, T1166.

#### T1181. `widgets`: `dots` — периметр части, площадь по длинам, две палочки

Как T1179: часть фигуры со своим периметром, сторона в коротких сторонах; площадь фигуры, прямоугольника внутри и дорожки вокруг; переложить ровно две палочки во всём примере. Ждут: T1143, T1145, T1163.

#### T1182. `widgets`: `dots` — фигура одним росчерком

Как T1179: ход — линия от точки к соседней, дважды нельзя; цели — обвести всё, где начать и кончить, меньше всего росчерков (по нечётным точкам). Ждут: T1149.

#### T1183. `widgets`: `cells` — сгиб листа наискось

Как T1179: линии `d1` и `d2` квадратного листа, одна и после другой; лист раскрывают по сгибу, вердикт — дырки открытого листа. Ждут: T1147.

#### T1184. `widgets`: `solids` — крашеный брус распилен, кубик катится

Как T1179: `paint` и ход «Распилить», цель — сколько кубиков с таким числом крашеных граней; дорожка и ход «Катить», цель — грань сверху или снизу на клетке. Ждут: T1148, T1162.

#### T1185. `widgets`: `cards` — третий круг, части до 1000

Как T1179: восемь частей, число в части, `suppose`; взять `/workspaces/.epics/e62-wt/tmp/T1101/cards-1000.patch` (`cores/reduced.ts` теперь `kinds/balance/reduced.ts`) и вместе с видом поменять в `spec` `widget-protocol/examples/handles/valid/cards.yaml`. Ждут: T1150.

#### T1186. `widgets`: `logic` — третий список, две фразы у каждого

Как T1179: три списка по три, один — места в очереди, подсказка связывает любые два; у говорящего две фразы и правило «одна верна, другая нет». Ждут: T1152, T1171.

#### T1187. `widgets`: `balance` — ряд вычесть из ряда

Как T1179: ряд снимается с другого без половины, остаток делится на любое число 2–9; `suppose` числа фигуры в обоих рядах. Ждут: T1153.

#### T1188. `widgets`: `balance` — взвешивание, которое делает ребёнок

Как T1179: 3–12 вещей, одна легче или тяжелее; касанием на чаши, «Взвесить», весы отвечают против ребёнка (`cores/games.ts`), журнал; цель — меньше всего верных взвешиваний. Ждут: T1173.

#### T1189. `widgets`: `bars` — вид, который отнимает

Как T1179: головы с очками `worth` от −9 до 9, ход `swap`, сумма рядом; цель — сколько каких. Ждут: T1167.

#### T1190. `widgets`: `cycle` — двое часов и месяц без первого дня

Как T1179: неверные часы уходят на 5–20 минут за час, ход — час на обоих, таблица; страница месяца, где ребёнок сам ставит 1-е число, цели — первый день и что бывает пять раз. Ждут: T1158, T1160.

#### T1191. `widgets`: `moves` — лодка и перевороты

Как T1179: лодка: кто, сколько весит, кто гребёт, сколько держит, ход «Переправить»; вещи, которых за ход переворачивают ровно столько-то; журнал, ключ — меньше всего ходов или «никогда». Ждут: T1172, T1174.

#### T1192. `widgets`: `moves` — поезд со своей длиной

Как T1179: поезд один на дороге, мост или столб, секунда за секундой; цель — секунды, пока сойдёт последний вагон. Ждут: T1168.

#### T1193. `widgets`: `tree` — таблица способов заплатить

Как T1179: ход «Записать способ» кладёт оплату строкой, повтор и неверная сумма не ложатся; цель — сколько способов. Ждут: T1170.

#### T1194. `widgets`: новый вид `games` — игра с соперником

Как T1179: куча или полоска, сколько можно взять, кто берёт последний; соперник отвечает сразу лучшим ходом, числа помечают плохими; цели — первый ход, плохие числа, выигрыш. Вид целиком: схема, решатель, ручки, рисунок, векторы, реестр, пакет, документы. Ждут: T1175.

#### T1140. `widgets` + `modules`: урок 4 класса `digits`

- **Цель:** урок стоит в модуле на двух языках и проходится от загадки до Шкатулки.
- **Сделать:** тема `digits`, бриф T1104: сцены этапов и четырёх Сам — векторы вида в `widgets`; `lessons/digits.yaml` и перевод в `modules`.
- **Как проверить:** ключи доказаны; проверки модуля; T1083 по этому уроку — ничего не спрятано на телефоне и iPad на двух языках; `/code-review high`.
- **Разделы:** бриф; T982 — образец; `modules` — уроки.

#### T1141. `widgets` + `modules`: урок 4 класса `patterns`

Как T1140: тема `patterns`, бриф T1105.

#### T1142. `widgets` + `modules`: урок 4 класса `compare-groups`

Как T1140: тема `compare-groups`, бриф T1106.

#### T1143. `widgets` + `modules`: урок 4 класса `lengths`

Как T1140: тема `lengths`, бриф T1107.

#### T1144. `widgets` + `modules`: урок 4 класса `cutting`

Как T1140: тема `cutting`, бриф T1108.

#### T1145. `widgets` + `modules`: урок 4 класса `area`

Как T1140: тема `area`, бриф T1109.

#### T1146. `widgets` + `modules`: урок 4 класса `equal-groups`

Как T1140: тема `equal-groups`, бриф T1110.

#### T1147. `widgets` + `modules`: урок 4 класса `mirror-and-turn`

Как T1140: тема `mirror-and-turn`, бриф T1111.

#### T1148. `widgets` + `modules`: урок 4 класса `views`

Как T1140: тема `views`, бриф T1112.

#### T1149. `widgets` + `modules`: урок 4 класса `paths`

Как T1140: тема `paths`, бриф T1113.

#### T1150. `widgets` + `modules`: урок 4 класса `attributes`

Как T1140: тема `attributes`, бриф T1114.

#### T1151. `widgets` + `modules`: урок 4 класса `number-puzzles`

Как T1140: тема `number-puzzles`, бриф T1115.

#### T1152. `widgets` + `modules`: урок 4 класса `ordering`

Как T1140: тема `ordering`, бриф T1116.

#### T1153. `widgets` + `modules`: урок 4 класса `shape-sums`

Как T1140: тема `shape-sums`, бриф T1117.

#### T1154. `widgets` + `modules`: урок 4 класса `fractions`

Как T1140: тема `fractions`, бриф T1118.

#### T1155. `widgets` + `modules`: урок 4 класса `working-backwards`

Как T1140: тема `working-backwards`, бриф T1119.

#### T1156. `widgets` + `modules`: урок 4 класса `ratio-sharing`

Как T1140: тема `ratio-sharing`, бриф T1120.

#### T1157. `widgets` + `modules`: урок 4 класса `rows-and-columns`

Как T1140: тема `rows-and-columns`, бриф T1121.

#### T1158. `widgets` + `modules`: урок 4 класса `calendar`

Как T1140: тема `calendar`, бриф T1122.

#### T1159. `widgets` + `modules`: урок 4 класса `ages`

Как T1140: тема `ages`, бриф T1123.

#### T1160. `widgets` + `modules`: урок 4 класса `clocks`

Как T1140: тема `clocks`, бриф T1124.

#### T1161. `widgets` + `modules`: урок 4 класса `posts-and-gaps`

Как T1140: тема `posts-and-gaps`, бриф T1125.

#### T1162. `widgets` + `modules`: урок 4 класса `nets`

Как T1140: тема `nets`, бриф T1126.

#### T1163. `widgets` + `modules`: урок 4 класса `matchsticks`

Как T1140: тема `matchsticks`, бриф T1127.

#### T1164. `widgets` + `modules`: урок 4 класса `enumeration`

Как T1140: тема `enumeration`, бриф T1128.

#### T1165. `widgets` + `modules`: урок 4 класса `divisibility`

Как T1140: тема `divisibility`, бриф T1129.

#### T1166. `widgets` + `modules`: урок 4 класса `remainders`

Как T1140: тема `remainders`, бриф T1130.

#### T1167. `widgets` + `modules`: урок 4 класса `legs-and-ears`

Как T1140: тема `legs-and-ears`, бриф T1131.

#### T1168. `widgets` + `modules`: урок 4 класса `motion`

Как T1140: тема `motion`, бриф T1132.

#### T1169. `widgets` + `modules`: урок 4 класса `missing-digits`

Как T1140: тема `missing-digits`, бриф T1133.

#### T1170. `widgets` + `modules`: урок 4 класса `coins`

Как T1140: тема `coins`, бриф T1134.

#### T1171. `widgets` + `modules`: урок 4 класса `true-and-false`

Как T1140: тема `true-and-false`, бриф T1135.

#### T1172. `widgets` + `modules`: урок 4 класса `alternation`

Как T1140: тема `alternation`, бриф T1136.

#### T1173. `widgets` + `modules`: урок 4 класса `weighings`

Как T1140: тема `weighings`, бриф T1137.

#### T1174. `widgets` + `modules`: урок 4 класса `pouring`

Как T1140: тема `pouring`, бриф T1138.

#### T1175. `widgets` + `modules`: урок 4 класса `games`

Как T1140: тема `games`, бриф T1139.

#### T1176. Стенд: обход 4 класса на двух языках, правка найденного

- **Цель:** ребёнок 4 класса подключает курс и проходит задачи и уроки на двух языках.
- **Сделать:** `xrepo serve e62 --ai`, до $2 на сессию; страница модуля, карта навыков, задачи каждой темы с картинкой и без, ловушки, подсказки, решения, узкий экран, условие в 90 слов; каждый урок — частями параллельно, один раз; найденное — правкой или строкой долга.
- **Как проверить:** отчёт обхода; проверки тронутых.
- **Разделы:** T968 — образец.

#### T1177. Стенд: ошибочная задача останавливается сразу

- **Цель:** остановка работает целиком на стенде и в базе разработки.
- **Сделать:** открытая задача на листе и в уроке; `wrong_key` — следы ушли, а других задач остались; сообщение взрослого и через PIN; отказ ребёнку на сервере; письмо — по строке журнала; запись индекса после команды.
- **Не делать:** настоящих задач прода не останавливать.
- **Как проверить:** отчёт обхода; найденное исправлено.
- **Разделы:** T1071–T1080.

#### T1178. Закрытие эпика: гейт, отгрузка, деплой, учёт, замер

- **Цель:** 4 класс и остановка задачи — в проде, эпик в архиве.
- **Сделать:** гейт всех тронутых; `just xrepo ship e62 --spec first`: `spec` → `module-kit` → `canvas`, `sim` → `picture-kit`, `widgets` → `modules` → `api` → `app` → `infra`; деплой; проверка прода; учёт вторым pull request из ветки `e62-close`; замер — строка measurements 1.9; входящие; закрытая страница с макетами и задачами для автора; отчёт.
- **Не делать:** тема или урок без зелёных ворот не выпускаются; остановка задачи выпускается только целиком.
- **Как проверить:** Deploy зелёный, `site-check`, `/health` — 200, новые версии `api` и `modules` в журнале.
- **Разделы:** RUN.md, Epics; README оркестратора, раздел о `xrepo`; T1043 — образец.
