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

Course grade 5 in one epic, across repositories (R166): branch `e63`, clones `.epics/e63/<repo>`.

**Цель.** 5 класс курса «Olympiad Maths», `novatrail/olympiad-tasks-5`, сейчас заглушка с одной задачей: 36 тем, 936 задач и 36 уроков на двух языках, в проде. И старые недоделки листа урока, виджетов и сцен, найденные в прошлых классах.

**Исследование (T1195, 2026-12-27).** Прочитаны работы 18 стран и регионов — Британия, Австралия, Венгрия, Эстония, Болгария, Польша, Латвия, Франция, Румыния, Германия, Чехия, Индия, Сингапур, Россия, США, Канада, Китай с Гонконгом и Тайванем, Латинская Америка — и «Кенгуру»: 145 работ, 1519 задач; отдельно 272 задачи MathTrail. Работы и адреса — в архиве эпика. Уровня 5 класса 663 задачи. Картинка у 35 %; условие — в середине 41 слово, у 95 % — до 85; числа больше 10 000 — в 35 задачах. 500 задач обходятся знаниями 4 класса; дроби нужны в 24, буква — в 24, десятичные — в 17, проценты — в 15. Ограничения: Индия — один конкурс, Австралия — почти один, Болгария — 2007 год, целые работы материкового Китая — не новее 2016-го.

**Решено автором (2026-12-27, T1195):**
- все 36 тем таблицы, ярусы — 11, 13 и 12; из них 13 новых;
- пределы чтения — 22 слова в предложении, 110 в условии, уровень чтения 7; числа в тексте до 1 000 000, у решателей и сцен — до 10 000; картинка — не меньше чем у 45 % задач;
- 26 задач в теме, 5 эталонов и 21 в пуле;
- ученик знает ещё запись `3/4`, проценты и букву вместо цифры или числа в равенстве; ответ целый или один из вариантов. Десятичные дроби и отрицательные числа — 6 классу; формат не меняется;
- долг: ускорить CI `widgets` (Д124), пределы видов, которые мешают темам, узкие таблицы и карточки на телефоне (Д143, Д144), `app` Д93–Д95; и ещё Д89 `app` — спрятанные строки старых уроков, — плот вместо лодки, волк с козой, две кучи: Д142, Д134, Д129 `widgets`;
- вся работа — в одной ветке `e63`, задача — один коммит в каждом тронутом репозитории; проверок автора внутри эпика нет, он проходит класс в проде;
- одно слово на всё до прода: коммиты и push в `e63`, pull request, merge на зелёных проверках, выпуски, `xrepo ship`, деплой, проверка прода, закрытая страница с макетами и задачами — и один повтор деплоя, который упал от временного сбоя чужого сервера; второй сбой или другая причина — остановка и вопрос;
- потолка цены нет; ждали $1 400–1 550, итог — в отчёте.

**Решено в T1195** (рекомендации, автор может поменять):
- вливаются: `equal-groups` и `ages` — в `compare-groups`, `working-backwards` — в `fractions`, `rows-and-columns` — в `number-puzzles`, `calendar` — в `remainders`, `legs-and-ears` — в `excess-deficit`, `coins` — в `enumeration`, `nets` — в `views`; тема, которая продолжается, держит ID 4 класса (R181);
- уходят `mirror-and-turn`, `posts-and-gaps`, `matchsticks`, `pouring`, `games`: своего шага 5 класса у них нет;
- углы, координаты, вероятность, раскраски, инварианты и доказательства — 6 классу;
- предел 10 000 — у решателей, которые перебирают все числа; где судят по цифрам или уже доказано больше, как `bars` до 100 000, — предел кода;
- `spec` отгружается первым: формат и контракты не меняются, но макет меняется, а CI `app` сверяет экраны с макетом своего пина `spec`;
- строки долга `widgets`, которых темы не касаются, — Д37–Д40, Д106, Д110, Д114, Д125, Д126, Д131 — остаются.

✦ — темы нет в 4 классе. Частота — задач уровня 5 на олимпиадах с такой главной темой и в скольких странах из 18.

| № | Тема | Название | Ярус | Предпосылки | Виды картинок | Чего нет у `picture-kit` | Пример → ответ | Частота | Урок: новый шаг | Вид `widgets` |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `digits` | Цифры и запись числа | 1 | — | `enumerate`, `bits`, `column` | число как десятки и единицы, условие на произведение цифр | Двузначное число ровно в 4 раза больше суммы своих цифр. Сколько таких чисел? → 4 | 37 · 16 | двузначное число — это 10 раз первая цифра и ещё вторая | `sums` |
| 2 | `patterns` | Растущие ряды и фигуры | 1 | — | `pattern`, `growth`, `line` | растущие разности, фигурные числа | 2, 5, 10, 17, 26… Какое число стоит на 20-м месте? → 401 | 24 · 11 | смотреть, как растут сами прибавки; нечётные подряд складываются в квадрат | `line` |
| 3 | `compare-groups` | Больше, меньше, поровну | 1 | — | `bars`, `groups`, `ages` | четыре величины, две перемены подряд | В трёх коробках 96 карандашей. Из первой во вторую переложили 8, из второй в третью — 5, и стало поровну. Сколько было в первой? → 40 | 16 · 11 | записать «было» и «стало» двумя строками и идти от поровну | `bars` |
| 4 | `lengths` | Длины и периметры | 1 | — | `rects`, `plane`, `bars` | прямоугольник из разных квадратов | Квадрат со стороной 30 см разрезали двумя прямыми поперёк и вдоль на 4 прямоугольника. Чему равна сумма их периметров? → 240 | 17 · 10 | каждый разрез считается дважды; стороны — через самый маленький квадрат | `dots` |
| 5 | `area` | Площадь | 1 | — | `rects`, `plane`, `dotgrid` | треугольник как половина, наклонная фигура в рамке, доля площади | Точку внутри прямоугольника 12 × 8 см соединили с концами обеих длинных сторон. Какова площадь двух треугольников у этих сторон вместе? → 48 | 37 · 9 | треугольник — половина прямоугольника с той же высотой | `dots` |
| 6 | `cutting` | Разрезания и замощения | 1 | — | `cut`, `pieces`, `tiles`, `tangram`, `choices` | меньше всего частей, счёт клеток как довод | На какое наименьшее число квадратов можно разрезать по клеткам прямоугольник 5 × 6? → 5 | 25 · 7 | сосчитать клетки: сколько частей может быть, и только потом рисовать | `cells` |
| 7 | `views` | Кубики: виды, развёртки, краска | 1 | — | `blocks`, `views`, `net`, `die`, `cubes` | меньше всего кубиков по видам, дырка с краской | Куб покрасили снаружи и распилили на равные кубики. Без краски вышло 27. У скольких кубиков окрашена ровно одна грань? → 54 | 24 · 12 | обратный ход: по внутренним кубикам найти размер всего куба | `solids` |
| 8 | `attributes` | Пересечения и круги | 1 | — | `venn`, `features` | самое большее и самое меньшее в общей части | Из 30 детей 25 умеют плавать, 24 — кататься на коньках, 22 — на велосипеде. Сколько самое меньшее умеют всё? → 11 | 10 · 7 | считать тех, кто не умеет: их вместе не больше суммы | `cards` |
| 9 | `averages` ✦ | Среднее | 1 | — | `bars`, `groups` | вопрос «среднее» у решателя | Среднее пяти чисел — 14. Одно число убрали, и среднее стало 12. Какое число убрали? → 22 | 15 · 9 | от среднего сразу к сумме: среднее × сколько чисел | `bars` |
| 10 | `fractions` | Доли и доля остатка | 1 | — | `fraction`, `bars`, `states` | запись 3/4, знаменатели больше 10, сложение долей | Съели треть конфет, потом четверть остатка, потом половину того, что осталось. Осталось 9. Сколько было? → 36 | 22 · 10 | каждая доля — от своего целого; идти с конца | `bars` |
| 11 | `paths` | Точки и линии | 1 | — | `graph`, `map`, `streets` | «есть ли такая компания» по числу знакомых | В компании 9 человек. Может ли каждый быть знаком ровно с пятью из них? → нет | 13 · 9 | сложить знакомых у всех: каждая пара сосчитана дважды | `dots` |
| 12 | `number-puzzles` | Числовые фигуры | 2 | `digits` | `magic`, `pyramid`, `puzzlegrid` | произведения на линиях | Числа 1–6 стоят в кружках треугольника, по три на каждой стороне, суммы сторон равны. Какая сумма самая большая? → 12 | 38 · 14 | углы входят в две стороны: сумма сторон — это все числа и ещё углы | `sums` |
| 13 | `ordering` | Логические таблицы | 2 | `attributes` | `puzzlegrid`, `line`, `round` | пять мест, четыре списка, условие «если» | Аня прибежала раньше Бори, но позже Веры. Гена — сразу за Борей. Дима — раньше Ани, но не первым. Кто прибежал третьим? → Аня | 18 · 10 | предположение: взять один случай и довести до противоречия | `logic` |
| 14 | `shape-sums` | Равенства с фигурами и буквами | 2 | `compare-groups` | `balance`, `shapes` | буква вместо числа, сложить все равенства | Ручка и блокнот стоят 50, блокнот и линейка — 70, ручка и линейка — 60. Сколько стоят все три вещи вместе? → 90 | 16 · 10 | сложить все равенства: каждая вещь вошла дважды | `balance` |
| 15 | `ratio-sharing` | Отношения | 2 | `compare-groups`, `fractions` | `bars` | знак 3 : 5, перемена отношения | Красных и синих шаров было 3 : 5. Добавили 12 красных, и стало поровну. Сколько шаров было сначала? → 48 | 9 · 6 | что не меняется — то и мерка для обоих отношений | `bars` |
| 16 | `divisibility` | Признаки делимости | 2 | `digits` | `enumerate`, `venn` | признаки 4, 8, 11, 25 | Какую цифру поставить вместо звёздочки в 7★32, чтобы число делилось на 11? → 8 | 21 · 14 | признаки 4 и 8 — по последним цифрам, 11 — по цифрам через одну | `sums` |
| 17 | `primes-and-factors` ✦ | Простые числа и множители | 2 | `digits` | `enumerate` | подсказка «простое», число делителей, дерево множителей | Возрасты троих детей — три числа подряд, их произведение 2184. Сколько лет старшему? → 14 | 24 · 13 | разложить на простые и собрать нужные множители | `cells` |
| 18 | `remainders` | Остатки | 2 | `patterns` | `timeline`, `enumerate`, `calendar`, `round` | остаток суммы и произведения | Одно число при делении на 7 даёт остаток 5, другое — 4. Какой остаток даст их произведение? → 6 | 30 · 13 | считать остатками вместо самих чисел | `cycle` |
| 19 | `excess-deficit` ✦ | Избыток и недостаток | 2 | `compare-groups` | `bars`, `groups` | нет | Если сажать по 4 на лавку, шестеро останутся стоять; если по 5 — останется 3 свободных места. Сколько детей? → 42 | 13 · 7 | сравнить два расклада: разница на одной лавке и разница во всём | `bars` |
| 20 | `figure-counting` ✦ | Сколько фигур | 2 | `patterns` | `countfig` | русский, счёт по размерам | Сколько всего прямоугольников в сетке 3 × 4, если считать и большие? → 60 | 12 · 8 | фигуру задают две линии туда и две поперёк: выбрать пары | `cells` |
| 21 | `volume` ✦ | Объём | 2 | `views`, `area` | `blocks`, `tanks` | русский у `tanks`, брусок со сторонами больше 8 | В аквариуме с дном 50 × 40 см вода поднялась на 3 см, когда в неё опустили камень. Каков объём камня в кубических сантиметрах? → 6000 | 10 · 8 | слой за слоем: дно, умноженное на высоту | `solids` |
| 22 | `clever-counting` ✦ | Удобный счёт | 2 | `patterns` | `line`, `growth` | длинные суммы со знаками через один | Сосчитай: 100 − 98 + 96 − 94 + … + 4 − 2. → 50 | 20 · 11 | перегруппировать: пары, общий множитель, соседние убираются | `line` |
| 23 | `clocks` | Часы | 2 | `patterns` | `clock` | двое неверных часов сразу | Одни часы спешат на 3 минуты в час, другие отстают на 2. В полдень их поставили верно. Через сколько часов они разойдутся ровно на час? → 12 | 5 · 2 | две ошибки складываются: разница растёт на 5 минут в час | `cycle` |
| 24 | `percents` ✦ | Проценты | 2 | `fractions` | `pie`, `bars` | русский у `pie`, подпись «20 %» у `bars`, подняли и снизили | Цену 400 подняли на 20 %, а потом новую цену снизили на 20 %. Какой стала цена? → 384 | 14 · 8 | процент — от того целого, что сейчас, а не от прежнего | `bars` |
| 25 | `enumeration` | Сколько способов | 3 | `digits`, `ordering` | `enumerate`, `streets`, `coins`, `branches` | правило умножения, ответы больше 100, порядок не важен | Сколько есть четырёхзначных чисел, у которых все цифры нечётные и разные? → 120 | 50 · 16 | умножать выборы по местам; если порядок не важен — делить | `tree` |
| 26 | `gcd-lcm` ✦ | Общие делители и кратные | 3 | `primes-and-factors` | `timeline`, `enumerate` | почти ничего | Лист 84 × 60 см режут без остатка на равные квадраты, самые большие из возможных. Сколько выйдет квадратов? → 35 | 11 · 8 | сторона — общий делитель; встреча — общее кратное | `line` |
| 27 | `squares-and-powers` ✦ | Квадраты и степени | 3 | `remainders`, `primes-and-factors` | `enumerate`, `growth` | последняя цифра у суммы степеней, подсказка «квадрат» | Семёрку умножили саму на себя: в произведении 50 семёрок. Какой цифрой оно кончается? → 9 | 14 · 7 | последние цифры ходят по кругу | `cycle` |
| 28 | `missing-digits` | Ребусы | 3 | `digits`, `divisibility` | `column`, `codes` | два неизвестных множителя, деление столбиком | АБ × 6 = ВВВ, разные буквы — разные цифры. Какое число АБ? → 37 | 22 · 13 | ВВВ — это 111, взятое В раз: разложить и подобрать | `sums` |
| 29 | `largest-smallest` ✦ | Самое большое и самое маленькое | 3 | `averages`, `number-puzzles` | `magic`, `rects`, `enumerate` | граница и пример в разборе | Сумма пяти разных натуральных чисел — 50. Каким самым маленьким может быть наибольшее из них? → 12 | 20 · 11 | сначала граница: меньше нельзя, потом пример: так можно | `sums` |
| 30 | `sure-to-get` ✦ | Наверняка: принцип ящиков | 3 | `remainders` | `groups` | n вещей по m ящикам | В школе 370 детей. Какое самое большое число детей, о котором можно сказать наверняка: столько родилось в одном месяце? → 31 | 9 · 8 | разложить поровну по ящикам — и ещё одну | `boxes` |
| 31 | `motion` | Навстречу и вдогонку | 3 | `ratio-sharing` | `motion`, `bars` | остановки, средняя скорость | Пешеход вышел в 8:00 и идёт 5 км в час. В 10:00 за ним выехал велосипедист, 15 км в час. В котором часу он догонит? → 11 | 9 · 5 | скорость сближения: что меняется между ними за час | `moves` |
| 32 | `work-rate` ✦ | Работа вместе | 3 | `fractions`, `ratio-sharing` | `bars` | рисунок долей работы за час | Один насос наполняет бак за 6 часов, другой — за 3. За сколько часов наполнят вместе? → 2 | 3 · 3 | какая доля работы готова за один час | `bars` |
| 33 | `true-and-false` | Рыцари и лжецы | 3 | `ordering` | `signs` | список фраз о самом списке, самое большее лжецов | За столом пятеро: рыцари говорят правду, лжецы лгут. Первый сказал: «Среди нас ровно один лжец», второй — «ровно два», и так до пятого. Сколько лжецов? → 4 | 12 · 6 | фразы спорят друг с другом: верной может быть только одна | `logic` |
| 34 | `alternation` | Чётность и «можно ли» | 3 | `paths`, `divisibility` | `parity`, `counters` | чётность суммы и произведения | На доске числа от 1 до 10. За ход стирают два и пишут их разность. Может ли последним остаться 0? → нет | 10 · 7 | найти, у чего чётность за ход не меняется | `moves` |
| 35 | `weighings` | Взвешивания | 3 | `shape-sums` | `balance`, `bits` | неизвестно, легче или тяжелее | Из 5 монет одна фальшивая, но неизвестно, легче она или тяжелее. За какое наименьшее число взвешиваний узнать, легче или тяжелее? → 2 | 2 · 2 | каждый исход весов — свой ответ: сосчитать, сколько исходов хватит | `balance` |
| 36 | `tournaments` ✦ | Турниры | 3 | `paths`, `figure-counting` | `tournament` | рассуждение об очках больше 6 команд | Шесть команд сыграли каждая с каждой по разу: победа — 3 очка, ничья — по 1. Всего набрали 41 очко. Сколько было ничьих? → 4 | 4 · 4 | считать очки всех сразу: матч даёт 3 или 2 | `tree` |

**Общее для всех задач:**
- задача через репозитории (R166): учёт — в `.epics/e63/spec`, `/workspaces/spec` остаётся на `main`; задачи ведёт оркестратор, каждую — свой агент в своём рабочем дереве, ветки агентов на GitHub не уходят; набор — `/workspaces/.epics/e63/KIT.md`, журнал — `notes.md` там же;
- «Не вышло» в теле говорит, как поступить; где его нет — отложить, сделать всё независимое, вернуться, и только потом строка в `run/DEBT.md` или `run/QUESTIONS.md` и в отчёт. Тема или урок без зелёных ворот не выпускаются, остальное идёт дальше;
- тексты олимпиад и MathTrail дают идеи, не слова; ничего о ребёнке в репозиторий; папки `eval/` не читает никто;
- выпущенные задачи 1–4 классов и их картинки — те же байты, кроме двух с плотом (T1232); связей между графами классов нет (Д376);
- DPIA 5 класс не меняет: новых данных, провайдеров и возрастов нет.

**Общее для уроков:**
- карта, бриф и макет в `draft/lesson-5-<тема>/`, просмотр снимков оркестратором, урок `lessons/<тема>.yaml` и векторы вида; этапы Загадка, Ключ, Развилка, Сам, Узнай, Шкатулка;
- шаг — касание или выбор, которые судит программа, или его проверяет ИИ; штрихи пера программа не читает;
- русские слова — на «ты», без рода ребёнка и наставника.

| Status | ID | Task | Who | Plan | Depends on |
|---|---|---|---|---|---|
| [x] | T1195 | `spec`: 5 класс — исследование олимпиад не меньше чем 10 стран, темы, пределы чтения; задачи эпика по итогу | я + Claude | да | — |
| [ ] | T1196 | `spec`: набор инструментов эпика — первый прогон на настоящих клонах | Claude | — | T1195 |
| [ ] | T1197 | `spec`, `modules`, `widgets`: разделы у предела размера — разбить по темам до новой работы | Claude | — | T1195 |
| [ ] | T1198 | `widgets`: проверка векторов в CI — новые доли (Д124) | Claude | — | T1196, T1197 |
| [ ] | T1199 | `modules`: источник 5 класса — правила, ворота, замыслы тем, каталоги, граф навыков | Claude | — | T1196, T1197 |
| [ ] | T1200 | `picture-kit`: числа, проценты и русский язык сцен 5 класса | Claude | — | T1196, T1197 |
| [ ] | T1201 | `picture-kit`: сцены и решатели тем 5 класса | Claude | — | T1199, T1200 |
| [ ] | T1202 | `modules`: эталонные задачи тем 5 класса | Claude | — | T1201 |
| [ ] | T1203 | `modules`: пулы 5 класса — темы 1–6 | Claude | — | T1202 |
| [ ] | T1204 | `modules`: пулы 5 класса — темы 7–12 | Claude | — | T1202 |
| [ ] | T1205 | `modules`: пулы 5 класса — темы 13–18 | Claude | — | T1202 |
| [ ] | T1206 | `modules`: пулы 5 класса — темы 19–24 | Claude | — | T1202 |
| [ ] | T1207 | `modules`: пулы 5 класса — темы 25–30 | Claude | — | T1202 |
| [ ] | T1208 | `modules`: пулы 5 класса — темы 31–36 | Claude | — | T1202 |
| [ ] | T1209 | `modules`: перевод 5 класса — общие части и темы 1–12 | Claude | — | T1203, T1204 |
| [ ] | T1210 | `modules`: перевод 5 класса — темы 13–24 | Claude | — | T1205, T1206 |
| [ ] | T1211 | `modules`: перевод 5 класса — темы 25–36 | Claude | — | T1207, T1208 |
| [ ] | T1212 | `modules`: сборка 5 класса — картинки на двух языках, доля, версия | Claude | — | T1209–T1211 |
| [ ] | T1213 | `app`: лист урока и задачи на телефоне — мелкие подписи и строки под верхней полосой (Д93, Д94) | Claude | — | T1196 |
| [ ] | T1214 | `app`, `spec`: варианты открыты сразу, когда условие на них ссылается (Д95) | Claude | — | T1213 |
| [ ] | T1215 | `widgets`: три таблицы `logic` и карточки `cards` на телефоне (Д143, Д144) | Claude | — | T1198 |
| [ ] | T1216 | `widgets`, `modules`, `app`: уроки 1–3 классов без спрятанных строк на телефоне (Д89) | Claude | — | T1213, T1215 |
| [ ] | T1217 | `spec`: карта уроков 5 класса — шаг каждой темы, вид `widgets`, чего нет | Claude | — | T1199 |
| [ ] | T1218 | `widgets`: `bars` — части до 10 и полоска с процентами (Д136) | Claude | — | T1198, T1217 |
| [ ] | T1219 | `widgets`: `bars` — доли работы за час, пунктир нехватки (Д135) | Claude | — | T1198, T1217, T1218 |
| [ ] | T1220 | `widgets`: `cells` — дерево множителей, счёт фигур выбором линий, замощение (Д111) | Claude | — | T1198, T1217 |
| [ ] | T1221 | `widgets`: `dots` — треугольник, рамка, счёт линий у точек (Д141) | Claude | — | T1198, T1217 |
| [ ] | T1222 | `widgets`: `solids` — меньше всего кубиков, слои и вода (Д130) | Claude | — | T1198, T1217 |
| [ ] | T1223 | `widgets`: `cards` — три круга по трём итогам (Д139) | Claude | — | T1198, T1217, T1215 |
| [ ] | T1224 | `widgets`: `line` — удвоение и растущие прибавки (Д137) | Claude | — | T1198, T1217 |
| [ ] | T1225 | `widgets`: `sums` — равные линии без суммы, звезда, два скрытых множителя (Д132, Д133) | Claude | — | T1198, T1217 |
| [ ] | T1226 | `widgets`: `balance` — начало взвешивания и сложение равенств (Д119, Д138) | Claude | — | T1198, T1217 |
| [ ] | T1227 | `widgets`: `logic` — слова в списках и пять рассказчиков (Д115, Д116) | Claude | — | T1198, T1217, T1215 |
| [ ] | T1228 | `widgets`: `cycle` — круг остатков, минуты, двое неверных часов: Д63, Д121, Д128 | Claude | — | T1198, T1217 |
| [ ] | T1229 | `widgets`: `boxes` — вещи по ящикам, левые и правые (Д113) | Claude | — | T1198, T1217 |
| [ ] | T1230 | `widgets`: `tree` — умножение веток и таблица матчей (Д127) | Claude | — | T1198, T1217 |
| [ ] | T1231 | `widgets`: `moves` — два поезда и поздний старт (Д140) | Claude | — | T1198, T1217 |
| [ ] | T1232 | `widgets` + `modules`: `games`, `moves` — две кучи, плот, волк и коза: Д129, Д134, Д142 | Claude | — | T1198, T1217, T1231 |
| [ ] | T1233 | `spec`: бриф урока `digits` | Claude | — | T1217, T1213 |
| [ ] | T1234 | `spec`: бриф урока `patterns` | Claude | — | T1217, T1213 |
| [ ] | T1235 | `spec`: бриф урока `compare-groups` | Claude | — | T1217, T1213 |
| [ ] | T1236 | `spec`: бриф урока `lengths` | Claude | — | T1217, T1213 |
| [ ] | T1237 | `spec`: бриф урока `area` | Claude | — | T1217, T1213 |
| [ ] | T1238 | `spec`: бриф урока `cutting` | Claude | — | T1217, T1213 |
| [ ] | T1239 | `spec`: бриф урока `views` | Claude | — | T1217, T1213 |
| [ ] | T1240 | `spec`: бриф урока `attributes` | Claude | — | T1217, T1213 |
| [ ] | T1241 | `spec`: бриф урока `averages` | Claude | — | T1217, T1213 |
| [ ] | T1242 | `spec`: бриф урока `fractions` | Claude | — | T1217, T1213 |
| [ ] | T1243 | `spec`: бриф урока `paths` | Claude | — | T1217, T1213 |
| [ ] | T1244 | `spec`: бриф урока `number-puzzles` | Claude | — | T1217, T1213 |
| [ ] | T1245 | `spec`: бриф урока `ordering` | Claude | — | T1217, T1213 |
| [ ] | T1246 | `spec`: бриф урока `shape-sums` | Claude | — | T1217, T1213 |
| [ ] | T1247 | `spec`: бриф урока `ratio-sharing` | Claude | — | T1217, T1213 |
| [ ] | T1248 | `spec`: бриф урока `divisibility` | Claude | — | T1217, T1213 |
| [ ] | T1249 | `spec`: бриф урока `primes-and-factors` | Claude | — | T1217, T1213 |
| [ ] | T1250 | `spec`: бриф урока `remainders` | Claude | — | T1217, T1213 |
| [ ] | T1251 | `spec`: бриф урока `excess-deficit` | Claude | — | T1217, T1213 |
| [ ] | T1252 | `spec`: бриф урока `figure-counting` | Claude | — | T1217, T1213 |
| [ ] | T1253 | `spec`: бриф урока `volume` | Claude | — | T1217, T1213 |
| [ ] | T1254 | `spec`: бриф урока `clever-counting` | Claude | — | T1217, T1213 |
| [ ] | T1255 | `spec`: бриф урока `clocks` | Claude | — | T1217, T1213 |
| [ ] | T1256 | `spec`: бриф урока `percents` | Claude | — | T1217, T1213 |
| [ ] | T1257 | `spec`: бриф урока `enumeration` | Claude | — | T1217, T1213 |
| [ ] | T1258 | `spec`: бриф урока `gcd-lcm` | Claude | — | T1217, T1213 |
| [ ] | T1259 | `spec`: бриф урока `squares-and-powers` | Claude | — | T1217, T1213 |
| [ ] | T1260 | `spec`: бриф урока `missing-digits` | Claude | — | T1217, T1213 |
| [ ] | T1261 | `spec`: бриф урока `largest-smallest` | Claude | — | T1217, T1213 |
| [ ] | T1262 | `spec`: бриф урока `sure-to-get` | Claude | — | T1217, T1213 |
| [ ] | T1263 | `spec`: бриф урока `motion` | Claude | — | T1217, T1213 |
| [ ] | T1264 | `spec`: бриф урока `work-rate` | Claude | — | T1217, T1213 |
| [ ] | T1265 | `spec`: бриф урока `true-and-false` | Claude | — | T1217, T1213 |
| [ ] | T1266 | `spec`: бриф урока `alternation` | Claude | — | T1217, T1213 |
| [ ] | T1267 | `spec`: бриф урока `weighings` | Claude | — | T1217, T1213 |
| [ ] | T1268 | `spec`: бриф урока `tournaments` | Claude | — | T1217, T1213 |
| [ ] | T1269 | `widgets` + `modules`: урок `digits` | Claude | — | T1233, T1202, T1198 |
| [ ] | T1270 | `widgets` + `modules`: урок `patterns` | Claude | — | T1234, T1202, T1224 |
| [ ] | T1271 | `widgets` + `modules`: урок `compare-groups` | Claude | — | T1235, T1202, T1198 |
| [ ] | T1272 | `widgets` + `modules`: урок `lengths` | Claude | — | T1236, T1202, T1221 |
| [ ] | T1273 | `widgets` + `modules`: урок `area` | Claude | — | T1237, T1202, T1221 |
| [ ] | T1274 | `widgets` + `modules`: урок `cutting` | Claude | — | T1238, T1202, T1220 |
| [ ] | T1275 | `widgets` + `modules`: урок `views` | Claude | — | T1239, T1202, T1222 |
| [ ] | T1276 | `widgets` + `modules`: урок `attributes` | Claude | — | T1240, T1202, T1223 |
| [ ] | T1277 | `widgets` + `modules`: урок `averages` | Claude | — | T1241, T1202, T1198 |
| [ ] | T1278 | `widgets` + `modules`: урок `fractions` | Claude | — | T1242, T1202, T1218 |
| [ ] | T1279 | `widgets` + `modules`: урок `paths` | Claude | — | T1243, T1202, T1221 |
| [ ] | T1280 | `widgets` + `modules`: урок `number-puzzles` | Claude | — | T1244, T1202, T1225 |
| [ ] | T1281 | `widgets` + `modules`: урок `ordering` | Claude | — | T1245, T1202, T1227 |
| [ ] | T1282 | `widgets` + `modules`: урок `shape-sums` | Claude | — | T1246, T1202, T1226 |
| [ ] | T1283 | `widgets` + `modules`: урок `ratio-sharing` | Claude | — | T1247, T1202, T1218 |
| [ ] | T1284 | `widgets` + `modules`: урок `divisibility` | Claude | — | T1248, T1202, T1225 |
| [ ] | T1285 | `widgets` + `modules`: урок `primes-and-factors` | Claude | — | T1249, T1202, T1220 |
| [ ] | T1286 | `widgets` + `modules`: урок `remainders` | Claude | — | T1250, T1202, T1228 |
| [ ] | T1287 | `widgets` + `modules`: урок `excess-deficit` | Claude | — | T1251, T1202, T1219 |
| [ ] | T1288 | `widgets` + `modules`: урок `figure-counting` | Claude | — | T1252, T1202, T1220 |
| [ ] | T1289 | `widgets` + `modules`: урок `volume` | Claude | — | T1253, T1202, T1222 |
| [ ] | T1290 | `widgets` + `modules`: урок `clever-counting` | Claude | — | T1254, T1202, T1198 |
| [ ] | T1291 | `widgets` + `modules`: урок `clocks` | Claude | — | T1255, T1202, T1228 |
| [ ] | T1292 | `widgets` + `modules`: урок `percents` | Claude | — | T1256, T1202, T1218 |
| [ ] | T1293 | `widgets` + `modules`: урок `enumeration` | Claude | — | T1257, T1202, T1230 |
| [ ] | T1294 | `widgets` + `modules`: урок `gcd-lcm` | Claude | — | T1258, T1202, T1198 |
| [ ] | T1295 | `widgets` + `modules`: урок `squares-and-powers` | Claude | — | T1259, T1202, T1228 |
| [ ] | T1296 | `widgets` + `modules`: урок `missing-digits` | Claude | — | T1260, T1202, T1225 |
| [ ] | T1297 | `widgets` + `modules`: урок `largest-smallest` | Claude | — | T1261, T1202, T1198 |
| [ ] | T1298 | `widgets` + `modules`: урок `sure-to-get` | Claude | — | T1262, T1202, T1229 |
| [ ] | T1299 | `widgets` + `modules`: урок `motion` | Claude | — | T1263, T1202, T1231 |
| [ ] | T1300 | `widgets` + `modules`: урок `work-rate` | Claude | — | T1264, T1202, T1219 |
| [ ] | T1301 | `widgets` + `modules`: урок `true-and-false` | Claude | — | T1265, T1202, T1227 |
| [ ] | T1302 | `widgets` + `modules`: урок `alternation` | Claude | — | T1266, T1202, T1198 |
| [ ] | T1303 | `widgets` + `modules`: урок `weighings` | Claude | — | T1267, T1202, T1226 |
| [ ] | T1304 | `widgets` + `modules`: урок `tournaments` | Claude | — | T1268, T1202, T1230 |
| [ ] | T1305 | Стенд: обход 5 класса на двух языках, правка найденного | Claude | — | T1212, T1214, T1216, T1232, T1269–T1304 |
| [ ] | T1306 | Закрытие эпика: гейт, отгрузка, деплой, учёт, замер | Claude | — | T1305 |

#### T1196. `spec`: набор инструментов эпика — первый прогон на настоящих клонах

- **Цель:** каждый скрипт набора `/workspaces/.epics/e63/KIT.md` проверен делом до первого агента, а не только `check-kit.sh`.
- **Сделать:** клоны `xrepo up e63 modules picture-kit widgets app`, а `api` и `canvas` — к стенду T1305; контейнеры — `env.sh box` у каждого; рабочее дерево `mkwt.sh`, пробный коммит в нём и слияние `merge-part.sh` в пробную ветку, не в `e63`; `wf-args.mjs` для каждого workflow; `t.sh gates` и `t.sh blind` на готовой задаче 4 класса; макет урока 4 класса через `shoot-brief.sh`; `check-lesson.sh` на уроке 4 класса; `gate.sh` вхолостую; публикация пустой закрытой страницы — собирать её вне `.epics`, в папке сессии. Сломанное чинится в наборе.
- **Не вышло:** страница не публикуется — записать в `notes.md` команду `/add-dir`, которую набрать автору, и идти дальше: страница нужна только закрытию.
- **Как проверить:** `check-kit.sh`; строка о каждом скрипте в `notes.md`; клоны чистые.
- **Разделы:** R166; `/workspaces/.epics/e63/KIT.md`.

#### T1197. `spec`, `modules`, `widgets`: разделы у предела размера — разбить по темам до новой работы

- **Цель:** 5 класс пишется в документы, не упираясь в пределы; пределы не подняты.
- **Сделать:** замеры `--room` на 2026-12-27. `spec`: R193 — 90 %, R189, R184, часть «What app does» карточки `app` — 89 %. `modules`: R53 — 98 %, R50 — 97 %, R51 — 95 %, R49 — 91 %, R67 — 83 %. `widgets`: карточка `moves` в архитектуре — 91 %, R142, R132, R148, правило `template`. Раздел делится по темам и теряет пересказ; смысл в силе не меняется, ссылки и номера живы. `picture-kit` разбивки не просит.
- **Не делать:** `budgets.json` и `docs-budgets.json` не поднимать.
- **Не вышло:** запись, которую нельзя сжать без потери правила, делится на две.
- **Как проверить:** `just docs-check`, в других — `docs-check-repo`; `--room` до и после; `/code-review high`.
- **Разделы:** R145; T1061 — образец.

#### T1198. `widgets`: проверка векторов в CI — новые доли (Д124)

- **Цель:** под векторы 36 новых уроков есть место: каждая доля CI занимает меньше половины своего предела.
- **Сделать:** `vectors-even` шла 842 с из 1200, `test` — 757, `vectors` — 752: доли режутся заново по замерам, рецепт и имя во входе `checks` у каждой; сама проверка следит, что ни один вектор не пропущен; строка Д124 уходит.
- **Не вышло:** если новую обязательную проверку нужно вписать в настройки GitHub — настройки не менять, доли держать внутри прежних имён.
- **Как проверить:** время долей до и после локально; `just xrepo test widgets`; `/code-review high`.
- **Разделы:** `widgets` — Д124; T1102 — образец.

#### T1199. `modules`: источник 5 класса — правила, ворота, замыслы тем, каталоги, граф навыков

- **Цель:** `sources/olympiad-tasks-5/` — источник модуля по образцу 4-го, и каждый из 36 замыслов прочёл агент, который его не писал.
- **Сделать:** `module.md`, `rules.md`, `gates.json` — пределы и знания из описания эпика; `course.md` — 5 класс «decided», 45 % картинок, 26 задач. Замысел каждой темы из таблицы: что ученик умеет, пять примеров с доказанным ключом, чем отличается от темы 4 класса, где слились темы — что взято; граница с соседями: `averages` и `largest-smallest`, `gcd-lcm` и `remainders`, `patterns` и `clever-counting`. Каталоги ошибок и способов на двух языках; граф 36 навыков без `hello`, ярусы — по самой длинной цепочке предпосылок, как считает `module-kit`: 11, 13, 12; ловушки, приёмы, манифест, слоган; правила слов для `3/4`, `20 %`, `3 : 5`, буквы вместо числа. Список того, чего нет у `picture-kit`, — `lacks-*.json`.
- **Вход:** `/workspaces/.epics/e63/research/` — `proposal.md`, `continuity.md`, `<часть>.md`; `plan/topics.mjs`.
- **Не вышло:** пример без доказанного ключа заменяется; тема, на пять примеров которой не хватает идей, названа в `notes.md` и получает идеи из записей уровня 6.
- **Как проверить:** ворота замыслов; граф без циклов; `just xrepo test modules`; замыслы принимает оркестратор; `/code-review high`.
- **Разделы:** описание эпика; R181; T1087 — образец.

#### T1200. `picture-kit`: числа, проценты и русский язык сцен 5 класса

- **Цель:** сцена говорит по-русски и держит числа, которые нужны темам 5 класса.
- **Сделать:** русский у `pie` и `tanks` (Д2); подпись `20 %` у `bars`; `3/4` в подписи; доли со знаменателем больше 10 у `fraction`; брусок `blocks` со сторонами больше 8 — подписями, без отдельных кубиков; `enumerate` — ответ больше 100, число до 1 000 000 там, где решатель судит по цифрам, а не перебором; `column` — до шести цифр. Что нужно ещё, говорит `research/continuity.md`, где пределы в коде.
- **Не делать:** общий предел 10 000 не поднимать: решатели перебирают все числа до него. Картинки 1–4 классов не меняются ни на байт.
- **Не вышло:** предел, который держит решатель, остаётся, и замысел темы обходит его — строкой в `notes.md`.
- **Как проверить:** сборка 1–4 классов даёт те же PNG; `just xrepo test picture-kit`; `/code-review high`.
- **Разделы:** R181 — решатели; T1088 — образец.

#### T1201. `picture-kit`: сцены и решатели тем 5 класса

- **Цель:** `picture-kit` рисует и доказывает задачи каждой из 36 тем на двух языках.
- **Сделать:** столбец «Чего нет» таблицы тем и `lacks-*.json` из T1199: принцип ящиков — n вещей по m ящикам; вопрос «среднее»; подсказки «простое», «квадрат», произведение цифр, число делителей; остаток суммы и произведения; доли работы за час; остановка и средняя скорость; двое неверных часов; меньше всего кубиков по видам; фальшивая монета, о которой неизвестно, легче она или тяжелее; логическая таблица на пятерых; очки турнира рассуждением. Навыки галереи `examples/skills.json`: 32 старых навыка 5 класса — на 36 тем, не меньше 4 сцен на каждую.
- **Не вышло:** вопрос, который решатель не доказывает, замысел заменяет другим; тема без единого доказуемого вопроса не выпускается и названа.
- **Как проверить:** сборка 1–4 классов — те же PNG; `just xrepo test picture-kit`; `/code-review high`.
- **Разделы:** T1199; T1089 — образец.

#### T1202. `modules`: эталонные задачи тем 5 класса

- **Цель:** у каждой из 36 тем пять эталонов, прошедших все ворота, с вердиктом `good`, — 180 задач.
- **Сделать:** задачи из примеров замысла своими словами; ворота-программы, ворота помощи, слепое решение, оригинальность; каждая попытка записана; читает агент, который не писал; замысел, чьи задачи валятся чаще трети, правится первым.
- **Не вышло:** задача после шести правок — `drop` и новая; тема без пяти эталонов ждёт правки замысла, остальные идут дальше.
- **Как проверить:** ворота зелёные у всех; отчёт попыток; `just xrepo test modules`.
- **Разделы:** T1199, T1201; T1090 — образец.

#### T1203. `modules`: пулы 5 класса — темы 1–6

- **Цель:** у тем 1–6 (`digits`, `patterns`, `compare-groups`, `lengths`, `area`, `cutting`) по 21 задаче пула, каждая прошла все ворота и имеет вердикт `good`.
- **Сделать:** агент на тему, из замысла и эталонов; трудности 1 ×3, 2 ×6, 3 ×7, 4 ×4, 5 ×1; доля картинок — по шапке замысла, в классе не меньше 45 %, и после каждого пула доля класса пересчитана; каждая попытка записана; читает агент, который не писал, вердикт ставит оркестратор; не прошедшее — правка или `drop`.
- **Не вышло:** тема, у которой меньше 21 задачи пула, не выпускается и названа, остальные идут дальше.
- **Как проверить:** ворота и вердикт у каждой; отчёт картинок, трудностей и попыток; `just xrepo test modules`.
- **Разделы:** T1202; T1091 — образец.

#### T1204. `modules`: пулы 5 класса — темы 7–12

Как T1203: темы `views`, `attributes`, `averages`, `fractions`, `paths`, `number-puzzles`.

#### T1205. `modules`: пулы 5 класса — темы 13–18

Как T1203: темы `ordering`, `shape-sums`, `ratio-sharing`, `divisibility`, `primes-and-factors`, `remainders`.

#### T1206. `modules`: пулы 5 класса — темы 19–24

Как T1203: темы `excess-deficit`, `figure-counting`, `volume`, `clever-counting`, `clocks`, `percents`.

#### T1207. `modules`: пулы 5 класса — темы 25–30

Как T1203: темы `enumeration`, `gcd-lcm`, `squares-and-powers`, `missing-digits`, `largest-smallest`, `sure-to-get`.

#### T1208. `modules`: пулы 5 класса — темы 31–36

Как T1203: темы `motion`, `work-rate`, `true-and-false`, `alternation`, `weighings`, `tournaments`.

#### T1209. `modules`: перевод 5 класса — общие части и темы 1–12

- **Цель:** граф, ловушки, приёмы, манифест и задачи тем 1–12 — на русском, на «ты», без рода ребёнка.
- **Сделать:** агент на тему, после вердикта; второй агент читает; новый термин — «среднее», «простое число», «множитель», «кратное», «остаток», «процент», «отношение» — сначала в словарь; знаки × и ÷ — как в 4 классе; десятичной дроби в тексте нет.
- **Не вышло:** тема без зелёного перевода не выпускается ни на одном языке и названа.
- **Как проверить:** ворота переводов; `just xrepo test modules`.
- **Разделы:** R195; T1203; T1097 — образец.

#### T1210. `modules`: перевод 5 класса — темы 13–24

Как T1209: темы `ordering`, `shape-sums`, `ratio-sharing`, `divisibility`, `primes-and-factors`, `remainders`, `excess-deficit`, `figure-counting`, `volume`, `clever-counting`, `clocks`, `percents`.

#### T1211. `modules`: перевод 5 класса — темы 25–36

Как T1209: темы `enumeration`, `gcd-lcm`, `squares-and-powers`, `missing-digits`, `largest-smallest`, `sure-to-get`, `motion`, `work-rate`, `true-and-false`, `alternation`, `weighings`, `tournaments`.

#### T1212. `modules`: сборка 5 класса — картинки на двух языках, доля, версия

- **Цель:** `olympiad-tasks-5` собран на двух языках: 936 задач, картинка в условии не меньше чем у 45 %.
- **Сделать:** сборка; отчёт картинок и трудностей по темам; старший номер версии: навык `hello` уходит; памятка взрослому `memo.yaml` на двух языках — на неё ссылается карточка взрослого в каждом уроке; проверка и `diff` `module-kit`; README и документы; карточка `modules` в `docs/architecture.md` `spec` и другие его документы — 5 класс больше не заглушка.
- **Не вышло:** тема без зелёных ворот вынимается из графа вместе с уроком, связи соседей чинятся, она названа в отчёте.
- **Как проверить:** `just modules-check`; памятка есть на двух языках; две сборки байт в байт; задачи и картинки 1–4 классов — те же байты, кроме двух с плотом из T1232; `/code-review high`.
- **Разделы:** R181; T1100 — образец.

#### T1213. `app`: лист урока и задачи на телефоне — мелкие подписи и строки под верхней полосой (Д93, Д94)

- **Цель:** на телефоне 390 × 844 вердикт не сжимает лист до букв в 6–8 точек, а открытые варианты не уводят первые строки условия под верхнюю полосу.
- **Сделать:** `src/lesson/interactive/picture.ts`, `src/paper/aside.ts` — нижняя граница и для синей строки, и для журнала виджета; камера листа оставляет условие в кадре, когда снизу есть место; состояние макета, если вид меняется; высоты панели в `brief-lessons.md` набора — по новому замеру: их держат брифы.
- **Не вышло:** если буквам и виджету вместе нет места, прокручивается панель, а не сжимается лист; остаток — строкой долга с числами.
- **Как проверить:** обход шагов T1083 до и после — новых скрытых частей и сдвигов нет; снимки смотрит оркестратор; `just xrepo test app`; `/code-review high`.
- **Разделы:** `app` — Д93, Д94; R189; T1084 — образец.

#### T1214. `app`, `spec`: варианты открыты сразу, когда условие на них ссылается (Д95)

- **Цель:** условие «Какое из этих чисел…» стоит вместе с числами, а не с закрытой кнопкой.
- **Сделать:** признак считает программа `app` по самой задаче — вариантами отвечают, а условие говорит об «этих» числах, словах, фигурах; формат модуля не меняется; одинаково на двух языках; состояние макета в `draft/mockup` `spec`. R177 говорит обратное — варианты всегда за кнопкой, один вид у всех задач: его запись переписывается на месте, потому что автор взял Д95 в эпик (2026-12-27). Меняется только это: у остальных задач кнопка остаётся.
- **Не вышло:** признак, который ошибается на готовых задачах, сужается до точных оборотов каждого языка; остальные задачи остаются за кнопкой, их число — строкой Д95. Открывать варианты у всех задач нельзя: это отвергнуто в R177.
- **Как проверить:** проверка признака на всех задачах 1–4 классов, список сверен глазами; тесты; `just xrepo test app`, `just mockup-test`; `/code-review high`.
- **Разделы:** `app` — Д95; R148, R177.

#### T1215. `widgets`: три таблицы `logic` и карточки `cards` на телефоне (Д143, Д144)

- **Цель:** на телефоне клетка таблицы не уже 24 точек, а слова карточки идут на всю её ширину.
- **Сделать:** на узком листе — две таблицы сверху, третья под ними; слова карточки — под рисунком; ключи и состояния прежних сцен те же.
- **Не вышло:** если трём таблицам нет высоты — одна таблица на виду, две другие по кнопкам; не вышло и так — уроки 5 класса держатся двух таблиц, Д143 остаётся.
- **Как проверить:** снимки уроков `ordering` и карточек 1–4 классов до и после; прежние векторы — те же ключи; `just xrepo test widgets`; `/code-review high`.
- **Разделы:** `widgets` — Д143, Д144.

#### T1216. `widgets`, `modules`, `app`: уроки 1–3 классов без спрятанных строк на телефоне (Д89)

- **Цель:** у шагов из `walk/sweep/known.txt` `app` на 390 × 844 видно всё условие.
- **Сделать:** сцена не выше 400 точек листа под условием в четыре строки, 340 — у развилки: ниже сцена или короче слова шага, на двух языках; новые версии трёх модулей; строки уходят из `known.txt`, Д89 — из долга.
- **Не делать:** задачи и картинки 1–3 классов — те же байты; ключ шага не меняется.
- **Не вышло:** шаг, который не ужать без потери смысла, остаётся в `known.txt` и назван.
- **Как проверить:** обход шагов этих уроков в трёх окнах на двух языках; ключи доказаны; проверки модулей; `/code-review high`.
- **Разделы:** `app` — Д89.

#### T1217. `spec`: карта уроков 5 класса — шаг каждой темы, вид `widgets`, чего нет

- **Цель:** у каждой из 36 тем известно, чему учит её урок сверх 4 класса, на каком виде он стоит и какими сценами.
- **Сделать:** `draft/course/lessons-grade-5.md`: шаг, Ключ, Развилка, вид, Сам; разделы видов — сцены, действия и цели для задач T1218–T1232; классы уроков; строки README. Чего нет ни в одной задаче `widgets`, вписывается в тело задачи своего вида. Карточка `widgets` в `docs/architecture.md` — режимы 5 класса.
- **Не вышло:** шаг, который вид не держит, заменяется другим шагом той же темы, а не новым видом.
- **Как проверить:** у каждой темы — вид, и у каждой нужной доработки — задача; `just docs-check`; `/code-review high`.
- **Разделы:** описание эпика; R184, R189, R193; `draft/course/lessons-grade-4.md`; T1103 — образец.

#### T1218. `widgets`: `bars` — части до 10 и полоска с процентами (Д136)

- **Цель:** вид держит сцены уроков своих тем и доказывает их ключи; прежние сцены и ключи те же.
- **Сделать:** полоска режется на 2–10 частей, одна неизвестная часть общая у двух полосок (Д136); подписи долей `3/4` и процентов `20 %`; «подняли, потом снизили» — новое целое; отношение двух полосок до и после перемены.
- **Не вышло:** режим, который не проходит предел работы решателя или не помещается на 390 × 844, сужается до сцен карты; не помещается и так — урок берёт другой шаг, строка долга остаётся.
- **Как проверить:** векторы и снимки новых сцен на двух языках; прежние векторы — те же ключи; `just xrepo test widgets`; `/code-review high`.
- **Разделы:** T1217; `widgets` — `run/DEBT.md`, названные строки; T1181 — образец.
- **Ждут:** `fractions`, `ratio-sharing`, `percents`.

#### T1219. `widgets`: `bars` — доли работы за час, пунктир нехватки (Д135)

Как T1218: бак или работа — одна полоска, у каждого своя доля за час, цель — сколько часов вместе; два расклада с лишними и с нехваткой пунктиром; второй факт у двух видов вместо общей суммы (Д135). Ждут: `excess-deficit`, `work-rate`.

#### T1220. `widgets`: `cells` — дерево множителей, счёт фигур выбором линий, замощение (Д111)

Как T1218: дерево множителей: число делится, пока не останутся простые; решето не вычёркивает само число; прямоугольник в сетке задают две линии туда и две поперёк, и счёт — произведение; поле, которое закрывают копии одной фигуры (Д111). Ждут: `cutting`, `primes-and-factors`, `figure-counting`.

#### T1221. `widgets`: `dots` — треугольник, рамка, счёт линий у точек (Д141)

Как T1218: треугольник как половина прямоугольника, наклонная фигура в рамке; число линий у каждой точки и их сумма; цель-длина рядом с `measure` (Д141). Ждут: `lengths`, `area`, `paths`.

#### T1222. `widgets`: `solids` — меньше всего кубиков, слои и вода (Д130)

Как T1218: цель «меньше всего» по двум и трём видам (Д130); сколько брусков влезет в коробку; объём слоями, вода поднимается; обратный ход краски — от внутренних кубиков к размеру. Ждут: `views`, `volume`.

#### T1223. `widgets`: `cards` — три круга по трём итогам (Д139)

Как T1218: границы общей части — из равенств, а не перебором, при итогах до 1000 (Д139); цель «самое меньшее в общей части». Ждут: `attributes`.

#### T1224. `widgets`: `line` — удвоение и растущие прибавки (Д137)

Как T1218: правило «в столько раз» рядом с «на столько», вопрос «первое больше…» (Д137); вторая строка — прибавки между соседями. Ждут: `patterns`.

#### T1225. `widgets`: `sums` — равные линии без суммы, звезда, два скрытых множителя (Д132, Д133)

Как T1218: линии, о которых сказано только, что они равны, на треугольнике, кресте и звезде (Д133); `??? × ? = 1701` — сначала последние цифры (Д132); признаки 4, 8, 11, 25; разложение `111 × В`. Ждут: `number-puzzles`, `divisibility`, `missing-digits`.

#### T1226. `widgets`: `balance` — начало взвешивания и сложение равенств (Д119, Д138)

Как T1218: взвешивание с уже сделанными ходами и цель «сколько вещей хватит на столько взвешиваний» (Д138), монета, о которой неизвестно, легче она или тяжелее; число с единицей и `3 ×` перед фигурой, сумма равенств делится на любое число (Д119). Ждут: `shape-sums`, `weighings`.

#### T1227. `widgets`: `logic` — слова в списках и пять рассказчиков (Д115, Д116)

Как T1218: вещь со словом у головы столбца, подсказка «одна из нескольких» (Д115); до пяти рассказчиков, правило «ровно столько верных» (Д116); предположение, которое ребёнок ставит и снимает. Ждут: `ordering`, `true-and-false`.

#### T1228. `widgets`: `cycle` — круг остатков, минуты, двое неверных часов: Д63, Д121, Д128

Как T1218: круг на любое число от 3 до 12 — остатки и последние цифры степеней (Д63); шаг в одну минуту (Д121); двое неверных часов и цель «на сколько минут в час» (Д128). Ждут: `remainders`, `clocks`, `squares-and-powers`.

#### T1229. `widgets`: `boxes` — вещи по ящикам, левые и правые (Д113)

Как T1218: n вещей раскладывают по m ящикам как можно ровнее, цель — сколько наверняка окажется в одном; левая и правая вещь одного цвета (Д113). Ждут: `sure-to-get`.

#### T1230. `widgets`: `tree` — умножение веток и таблица матчей (Д127)

Как T1218: одна ветка за все такие же, со счётом веток (Д127), порядок не важен — деление; таблица матчей до шести команд: победа, ничья, очки всех вместе. Ждут: `enumeration`, `tournaments`.

#### T1231. `widgets`: `moves` — два поезда и поздний старт (Д140)

Как T1218: второй поезд со своей длиной (Д140); второй путник выходит позже; скорость сближения подписана. Ждут: `motion`.

#### T1232. `widgets` + `modules`: `games`, `moves` — две кучи, плот, волк и коза: Д129, Д134, Д142

Как T1218: две кучи в `games` (Д129); пары, которых нельзя оставлять вдвоём на берегу (Д134); `"look": "raft"` со своими словами и рисунком (Д142). Темы 5 класса их не ждут. Две задачи Сам урока `pouring` 4 класса, о пингвинах и о коровах, получают плот: это новая версия `olympiad-tasks-4`, остальные её задачи — те же байты.

#### T1233. `spec`: бриф урока `digits`

- **Цель:** урок описан и нарисован на двух языках до того, как его строят.
- **Сделать:** тема `digits`, образец — `draft/lesson-4-digits/`; название, новый шаг и вид — в таблице описания, сцены — в карте. `draft/lesson-5-digits/`: бриф — Загадка, Ключ, Развилка, Сам, Узнай, Шкатулка, четыре близнеца Сам со своими ключами; макет, который проходят нажатиями; урок учит новый шаг 5 класса, а не повторяет 4-й.
- **Не вышло:** шаг, который не помещается на телефоне, заменяется более узким той же темы; бриф без принятого макета не идёт в урок, тема названа в `notes.md`.
- **Как проверить:** сцены доказывает решатель вида, а сцены режима, которого ещё нет, — скрипт брифа, и решатель снова в задаче урока; на 390 × 844 то, что трогают, и варианты видны вместе, цель касания не меньше 24 точек, русский заголовок до 22 знаков; второй агент читает и правит; снимки смотрит оркестратор; `just docs-check`.
- **Разделы:** T1217; R189, R193; T1104 — образец.

#### T1234. `spec`: бриф урока `patterns`

Как T1233; образец — `draft/lesson-4-patterns/`.

#### T1235. `spec`: бриф урока `compare-groups`

Как T1233; образец — `draft/lesson-4-compare-groups/`.

#### T1236. `spec`: бриф урока `lengths`

Как T1233; образец — `draft/lesson-4-lengths/`.

#### T1237. `spec`: бриф урока `area`

Как T1233; образец — `draft/lesson-4-area/`.

#### T1238. `spec`: бриф урока `cutting`

Как T1233; образец — `draft/lesson-4-cutting/`.

#### T1239. `spec`: бриф урока `views`

Как T1233; образец — `draft/lesson-4-views/`.

#### T1240. `spec`: бриф урока `attributes`

Как T1233; образец — `draft/lesson-4-attributes/`.

#### T1241. `spec`: бриф урока `averages`

Как T1233; образец — `draft/lesson-4-equal-groups/`.

#### T1242. `spec`: бриф урока `fractions`

Как T1233; образец — `draft/lesson-4-fractions/`.

#### T1243. `spec`: бриф урока `paths`

Как T1233; образец — `draft/lesson-4-paths/`.

#### T1244. `spec`: бриф урока `number-puzzles`

Как T1233; образец — `draft/lesson-4-number-puzzles/`.

#### T1245. `spec`: бриф урока `ordering`

Как T1233; образец — `draft/lesson-4-ordering/`.

#### T1246. `spec`: бриф урока `shape-sums`

Как T1233; образец — `draft/lesson-4-shape-sums/`.

#### T1247. `spec`: бриф урока `ratio-sharing`

Как T1233; образец — `draft/lesson-4-ratio-sharing/`.

#### T1248. `spec`: бриф урока `divisibility`

Как T1233; образец — `draft/lesson-4-divisibility/`.

#### T1249. `spec`: бриф урока `primes-and-factors`

Как T1233; образец — `draft/lesson-4-divisibility/`.

#### T1250. `spec`: бриф урока `remainders`

Как T1233; образец — `draft/lesson-4-remainders/`.

#### T1251. `spec`: бриф урока `excess-deficit`

Как T1233; образец — `draft/lesson-4-legs-and-ears/`.

#### T1252. `spec`: бриф урока `figure-counting`

Как T1233; образец — `draft/lesson-2-figure-counting/`.

#### T1253. `spec`: бриф урока `volume`

Как T1233; образец — `draft/lesson-4-views/`.

#### T1254. `spec`: бриф урока `clever-counting`

Как T1233; образец — `draft/lesson-4-patterns/`.

#### T1255. `spec`: бриф урока `clocks`

Как T1233; образец — `draft/lesson-4-clocks/`.

#### T1256. `spec`: бриф урока `percents`

Как T1233; образец — `draft/lesson-4-fractions/`.

#### T1257. `spec`: бриф урока `enumeration`

Как T1233; образец — `draft/lesson-4-enumeration/`.

#### T1258. `spec`: бриф урока `gcd-lcm`

Как T1233; образец — `draft/lesson-4-remainders/`.

#### T1259. `spec`: бриф урока `squares-and-powers`

Как T1233; образец — `draft/lesson-4-calendar/`.

#### T1260. `spec`: бриф урока `missing-digits`

Как T1233; образец — `draft/lesson-4-missing-digits/`.

#### T1261. `spec`: бриф урока `largest-smallest`

Как T1233; образец — `draft/lesson-4-number-puzzles/`.

#### T1262. `spec`: бриф урока `sure-to-get`

Как T1233; образец — `draft/lesson-3-sure-to-get/`.

#### T1263. `spec`: бриф урока `motion`

Как T1233; образец — `draft/lesson-4-motion/`.

#### T1264. `spec`: бриф урока `work-rate`

Как T1233; образец — `draft/lesson-4-ratio-sharing/`.

#### T1265. `spec`: бриф урока `true-and-false`

Как T1233; образец — `draft/lesson-4-true-and-false/`.

#### T1266. `spec`: бриф урока `alternation`

Как T1233; образец — `draft/lesson-4-alternation/`.

#### T1267. `spec`: бриф урока `weighings`

Как T1233; образец — `draft/lesson-4-weighings/`.

#### T1268. `spec`: бриф урока `tournaments`

Как T1233; образец — `draft/lesson-4-enumeration/`.

#### T1269. `widgets` + `modules`: урок `digits`

- **Цель:** урок стоит в модуле на двух языках и проходится от Загадки до Шкатулки.
- **Сделать:** тема `digits`, бриф T1233, вид `sums`: сцены этапов и четырёх Сам — векторы вида в `widgets`; `lessons/digits.yaml` и перевод в `modules`.
- **Не вышло:** урок без зелёных ворот не выпускается и назван; задачи темы выходят без него, если их ворота зелёные.
- **Как проверить:** ключи доказаны; проверки модуля; обход шагов этого урока — ничего не спрятано на телефоне и iPad на двух языках; `/code-review high`.
- **Разделы:** бриф; `modules` — уроки; T1140 — образец.

#### T1270. `widgets` + `modules`: урок `patterns`

Как T1269; бриф T1234, вид `line`.

#### T1271. `widgets` + `modules`: урок `compare-groups`

Как T1269; бриф T1235, вид `bars`.

#### T1272. `widgets` + `modules`: урок `lengths`

Как T1269; бриф T1236, вид `dots`.

#### T1273. `widgets` + `modules`: урок `area`

Как T1269; бриф T1237, вид `dots`.

#### T1274. `widgets` + `modules`: урок `cutting`

Как T1269; бриф T1238, вид `cells`.

#### T1275. `widgets` + `modules`: урок `views`

Как T1269; бриф T1239, вид `solids`.

#### T1276. `widgets` + `modules`: урок `attributes`

Как T1269; бриф T1240, вид `cards`.

#### T1277. `widgets` + `modules`: урок `averages`

Как T1269; бриф T1241, вид `bars`.

#### T1278. `widgets` + `modules`: урок `fractions`

Как T1269; бриф T1242, вид `bars`.

#### T1279. `widgets` + `modules`: урок `paths`

Как T1269; бриф T1243, вид `dots`.

#### T1280. `widgets` + `modules`: урок `number-puzzles`

Как T1269; бриф T1244, вид `sums`.

#### T1281. `widgets` + `modules`: урок `ordering`

Как T1269; бриф T1245, вид `logic`.

#### T1282. `widgets` + `modules`: урок `shape-sums`

Как T1269; бриф T1246, вид `balance`.

#### T1283. `widgets` + `modules`: урок `ratio-sharing`

Как T1269; бриф T1247, вид `bars`.

#### T1284. `widgets` + `modules`: урок `divisibility`

Как T1269; бриф T1248, вид `sums`.

#### T1285. `widgets` + `modules`: урок `primes-and-factors`

Как T1269; бриф T1249, вид `cells`.

#### T1286. `widgets` + `modules`: урок `remainders`

Как T1269; бриф T1250, вид `cycle`.

#### T1287. `widgets` + `modules`: урок `excess-deficit`

Как T1269; бриф T1251, вид `bars`.

#### T1288. `widgets` + `modules`: урок `figure-counting`

Как T1269; бриф T1252, вид `cells`.

#### T1289. `widgets` + `modules`: урок `volume`

Как T1269; бриф T1253, вид `solids`.

#### T1290. `widgets` + `modules`: урок `clever-counting`

Как T1269; бриф T1254, вид `line`.

#### T1291. `widgets` + `modules`: урок `clocks`

Как T1269; бриф T1255, вид `cycle`.

#### T1292. `widgets` + `modules`: урок `percents`

Как T1269; бриф T1256, вид `bars`.

#### T1293. `widgets` + `modules`: урок `enumeration`

Как T1269; бриф T1257, вид `tree`.

#### T1294. `widgets` + `modules`: урок `gcd-lcm`

Как T1269; бриф T1258, вид `line`.

#### T1295. `widgets` + `modules`: урок `squares-and-powers`

Как T1269; бриф T1259, вид `cycle`.

#### T1296. `widgets` + `modules`: урок `missing-digits`

Как T1269; бриф T1260, вид `sums`.

#### T1297. `widgets` + `modules`: урок `largest-smallest`

Как T1269; бриф T1261, вид `sums`.

#### T1298. `widgets` + `modules`: урок `sure-to-get`

Как T1269; бриф T1262, вид `boxes`.

#### T1299. `widgets` + `modules`: урок `motion`

Как T1269; бриф T1263, вид `moves`.

#### T1300. `widgets` + `modules`: урок `work-rate`

Как T1269; бриф T1264, вид `bars`.

#### T1301. `widgets` + `modules`: урок `true-and-false`

Как T1269; бриф T1265, вид `logic`.

#### T1302. `widgets` + `modules`: урок `alternation`

Как T1269; бриф T1266, вид `moves`.

#### T1303. `widgets` + `modules`: урок `weighings`

Как T1269; бриф T1267, вид `balance`.

#### T1304. `widgets` + `modules`: урок `tournaments`

Как T1269; бриф T1268, вид `tree`.

#### T1305. Стенд: обход 5 класса на двух языках, правка найденного

- **Цель:** ребёнок 5 класса подключает курс и проходит задачи и уроки на двух языках.
- **Сделать:** `xrepo serve e63 --ai`, до $2 на сессию; один замороженный стенд, шесть агентов по шести темам, каждый под своим тестовым счётом: страница модуля, карта навыков, задачи каждой темы с картинкой и без, ловушки, подсказки, решения, узкий экран, условие в 110 слов, проценты и `3/4` на листе; каждый урок — один раз; два старых урока каждого тронутого вида. Найденное — правкой или строкой долга.
- **Не вышло:** ошибка в ключе останавливает тему до правки; не исправлено — тема не выпускается.
- **Как проверить:** отчёт обхода; ключи пересчитаны вручную; проверки тронутых.
- **Разделы:** `prompt-walk.md` набора; T1176 — образец.

#### T1306. Закрытие эпика: гейт, отгрузка, деплой, учёт, замер

- **Цель:** 5 класс — в проде, эпик в архиве.
- **Сделать:** подпись всех коммитов ветки; гейт всех тронутых; `just xrepo ship e63 --spec first`: `spec` → `picture-kit`, `widgets` → `modules` → `api` → `app` → `infra`; деплой; проверка прода; учёт вторым pull request `spec` из ветки `e63-close`; архив эпика; замер — строка measurements 1.9; входящие; закрытая страница с макетами и задачами для автора; отчёт с расходом: потолка нет, ждали $1 400–1 550.
- **Решено автором (2026-12-27):** всё это — без нового вопроса, и один повтор деплоя, который упал от временного сбоя чужого сервера. Второй сбой или другая причина — остановка и вопрос автору.
- **Срок:** три записи допуска `tutor` действуют до 2027-01-17 (Д33 `tutor`). Эпик `tutor` не меняет, а `api` берёт его готовый выпуск, поэтому отгрузку срок не держит; если выпуск `tutor` всё же понадобится после этого дня — вопрос автору: прогон платный.
- **Не делать:** тема или урок без зелёных ворот не выпускаются; рабочие папки e63 удаляет автор или следующий эпик с его слова.
- **Как проверить:** Deploy зелёный, `site-check`, `/health` — 200, новые версии `api` и `modules` в журнале.
- **Разделы:** RUN.md, Epics; README оркестратора, раздел о `xrepo`; T1178 — образец.
