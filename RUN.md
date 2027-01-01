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

Course grade 6 in one epic, across repositories (R166): branch `e67`, clones `.epics/e67/<repo>`.

**Цель.** 6 класс, последний в курсе «Olympiad Maths», `novatrail/olympiad-tasks-6`, сейчас заглушка с одной задачей: 40 тем по 5 типов, 1200 задач и 40 уроков на двух языках, в проде. Плюс русская десятичная запятая и старые недоделки листа урока, рисунков и счётчика расхода.

**Исследование (T1330, 2027-01-01).** Прочитаны работы 24 стран — Китай с Гонконгом, США, Южная Корея, Британия, Сингапур, Вьетнам, Япония, Иран, Италия, Польша, Таиланд, Тайвань, Румыния, Израиль, Венгрия, Россия, Украина, Канада, Болгария, Индия, Австралия, Турция, Германия, Латинская Америка — и «Кенгуру»: 674 работы, 2579 задач, из них 1002 уровня 6 класса. Картинка — у 32 % таких задач; условие — в середине 50 слов, у 95 % — до 110; предложение — в середине 24 слова, у 95 % — до 37. Тип — один ключевой шаг решения, который не сводится к шагу другого. Типов вышло 346: 275 встретились в двух странах и больше, 71 редкий; 223 — новые после 5 класса. В 5 классе по той же мерке 112 твёрдых типов, с сомнительными — до 154. Каталог, работы и адреса — в [архиве эпика](docs/plan/E67.md).

**Решено автором (2027-01-01, T1330):**
- 40 тем по 5 типов — таблица ниже, ярусы 14, 20 и 6. Типов 200, из них 130 новых после 5 класса;
- 6 задач на тип — эталон и 5 в пуле, 30 в теме, 1200 в классе;
- урок у каждой темы, 40;
- пределы чтения — 25 слов в предложении, 130 в условии, уровень чтения 8; предела чисел нет; картинка — не меньше чем у 40 % задач;
- ученик знает дроби, проценты, отношения, степени, букву в равенстве, градусы; узнаёт десятичные дроби, числа ниже нуля, π, координаты и шанс. Строим русскую десятичную запятую. Доказательство спрашивают пятью вариантами с причиной — «Нельзя: …», «Можно: …»;
- долг: `app` Д65, Д95–Д98; `picture-kit` Д10–Д13; `modules` Д25, Д26; счётчик расхода `tools/tokens`; `tutor` Д33 — первым, до 2027-01-17;
- одно слово на всё до прода: коммиты и push в `e67`, pull request, merge на зелёных проверках, выпуски, `xrepo ship`, деплой, проверка прода, закрытая страница с макетами и задачами — и один повтор деплоя, который упал от временного сбоя чужого сервера; второй сбой или другая причина — остановка и вопрос;
- проверок автора внутри эпика нет, он проходит класс в проде; E66 не ждёт E67;
- потолка цены нет; ждали около $3 400, итог — в отчёте.

**Решено в T1330** (рекомендации, автор может поменять):
- тема — навык и урок; её пять типов в пуле поровну и вперемешку. Прогон `sim`: навык оценивается за 7–8 задач, ученик встречает 4–5 типов из 5, один тип подряд — в 3–5 % случаев, а если ID стоят пачками — в 21–23 % (measurements 6.1). `engine` не меняется;
- тема, которая продолжается, держит ID 5 класса (R181): их 17. Остальные 19 тем 5 класса — знания: их шаги входят в задачи, своих тем у них нет;
- ярус считает `module-kit` по самой длинной цепочке предпосылок, поэтому `wheels` ждёт `right-triangle`, а не `circles`, и `games` — `colourings`, а не `invariants`: иначе вышел бы четвёртый ярус;
- перекладывание спичек в работах не встретилось, кратчайший путь через зеркало — только старше: своих типов у них нет;
- 146 типов вне тем — запас: из него берётся замена типу, который не вышел;
- шаг урока с несколькими верными состояниями — в той же версии формата, что и запятая; она и `tutor` выпускаются раньше эпика, из ветки `e67a`;
- `spec` отгружается первым: меняются формат и макет.

✦ — темы нет в 5 классе. **Выделен** тип, которому учит урок. О чём каждая тема, примеры, ответы и частота типов — в архиве, решения — в `/workspaces/.epics/e67/research/cat/catalogue.json`.

| № | Тема | Название | Ярус | Предпосылки | Типы | Вид урока |
|---|---|---|---|---|---|---|
| 1 | `digits` | Цифры и их вес | 1 | — | **`digits-with-weights`**, `weight-of-place`, `carry-in-front`, `block-as-one-letter`, `digits-keep-remainder-nine` | `sums` |
| 2 | `primes-and-factors` | Простые множители | 1 | — | **`prime-needs-a-partner`**, `neighbours-share-nothing`, `even-exponents`, `divisors-by-exponents`, `repeated-block` | `cards` |
| 3 | `remainders` | Остаток знает всё | 1 | — | **`remainder-names-the-odd-one`**, `rule-runs-round`, `one-short-everywhere`, `divisor-in-the-difference`, `friday-the-thirteenth` | `cards` |
| 4 | `into-a-product` ✦ | Спрятанный прямоугольник | 2 | `primes-and-factors`, `name-the-unknown` | **`hidden-product`**, **`add-one-and-factor`**, `difference-of-squares-factors`, `middle-times-count`, `sum-is-a-product` | `cells` |
| 5 | `clever-counting` | Не считай в лоб | 1 | — | **`doubling-sum`**, `nines-round-less-one`, `missing-to-one`, `difference-of-squares`, `split-into-a-difference` | `bars` |
| 6 | `decimals` ✦ | Тайны запятой | 3 | `name-the-unknown`, `whole-only` | **`shifted-point`**, **`endless-contains-itself`**, `rounding-interval`, `whole-and-part`, `mean-tells-the-count` | `bars` |
| 7 | `below-zero` ✦ | По обе стороны нуля | 1 | — | **`cancel-across-zero`**, `count-the-minuses`, `flip-takes-twice`, `aim-then-mend`, `both-sides-of-a-point` | `line` |
| 8 | `whole-only` ✦ | Только целые | 2 | `name-the-unknown`, `remainders` | **`squeeze-between`**, `two-unknowns-whole`, `largest-impossible-sum`, `share-must-be-whole`, `missing-from-a-sum` | `bars` |
| 9 | `number-puzzles` | Числа в клетках | 2 | `primes-and-factors` | **`overlap-drops-out`**, `cover-by-known-sums`, `one-from-each-row`, `strictest-clue-first`, `exponents-add` | `sums` |
| 10 | `angles` ✦ | Охота на углы | 1 | — | **`outer-angle`**, `full-turn-outside`, `half-of-the-sum`, `angle-under-a-letter`, `sum-of-grid-angles` | `dots` |
| 11 | `isosceles` ✦ | Равные стороны, равные углы | 2 | `angles` | **`equal-angles-equal-sides`**, `zigzag-of-equal-sticks`, `equal-distances-right-angle`, `regular-neighbours`, `extend-to-a-triangle` | `dots` |
| 12 | `right-triangle` ✦ | Прямоугольный треугольник | 2 | `angles`, `area` | **`pinwheel`**, **`three-four-five`**, `half-of-equilateral`, `area-told-twice`, `other-diagonal` | `cells` |
| 13 | `area` | Площадь не меняется | 1 | — | **`slide-the-vertex`**, `strip-between-parallels`, `sum-of-heights`, `two-rectangles-one-triangle`, `midpoints-from-a-point` | `dots` |
| 14 | `area-ratios` ✦ | Во сколько раз больше? | 2 | `area` | **`carry-the-areas`**, `share-of-both-sides`, `areas-across`, `scale-area`, `small-copy` | `dots` |
| 15 | `circles` ✦ | Круглое исчезает | 3 | `right-triangle` | **`bulge-fills-hollow`**, `moons`, `square-of-the-radius`, `touching-circles`, `double-cover` | `dots` |
| 16 | `wheels` ✦ | Колёса и следы | 3 | `right-triangle` | **`sizes-do-not-matter`**, `follow-the-centre`, `gears-share-teeth`, `rope-round-the-corner`, `swept-by-turning` | `dots` |
| 17 | `symmetry` ✦ | Зеркала и повороты | 2 | `angles` | **`unfold-the-bounces`**, `any-line-through-the-centre`, `turn-the-corner-triangle`, `mirror-in-a-slanted-line`, `mirror-on-the-wall` | `cells` |
| 18 | `coordinates` ✦ | Точка и два числа | 2 | `below-zero`, `motion` | **`coordinates-apart`**, `centre-is-halfway`, `motion-graph`, `graph-of-the-gap`, `area-under-speed` | `line` |
| 19 | `views` | Тайны куба | 3 | `right-triangle` | **`unfold-and-go-straight`**, `slice-a-cube`, `surface-by-six-views`, `hide-the-large-faces`, `count-through-corners` | `solids` |
| 20 | `colourings` ✦ | Раскрась и докажи | 2 | `paths` | **`paint-it-yourself`**, `three-paints-and-stripes`, `odd-and-even-on-a-board`, `through-every-room`, `unroll-the-moves` | `cells` |
| 21 | `invariants` ✦ | Что не меняется | 3 | `colourings`, `digits` | **`three-kinds-at-once`**, `watch-the-marked-places`, `digits-change-places`, `as-many-there-as-back`, `it-only-grows` | `moves` |
| 22 | `impossible` ✦ | Так не бывает! | 2 | `remainders` | **`the-total-must-be-even`**, `remainders-of-squares`, `one-of-a-row-divides`, `what-the-largest-cannot`, `not-all-can-be-less` | `sums` |
| 23 | `games` ✦ | Кто победит? | 3 | `colourings` | **`answer-in-pairs`**, `losing-places`, `nothing-depends-on-play`, `spoil-what-all-need`, `two-threats-at-once` | `games` |
| 24 | `true-and-false` | Рыцари и лжецы | 1 | — | **`same-or-different`**, `both-cases-agree`, `lying-days`, `where-the-lies-end`, `the-ring-falls-into-threes` | `logic` |
| 25 | `who-knows-what` ✦ | Кто что знает | 2 | `true-and-false` | **`i-do-not-know`**, `if-then`, `a-question-you-know`, `every-label-lies`, `all-but-me` | `logic` |
| 26 | `weighings` | Хитрые проверки | 1 | — | **`each-cut-at-most-doubles`**, `own-set-of-answers`, `mix-on-the-pans`, `powers-as-weights`, `catch-the-hidden` | `line` |
| 27 | `pouring` ✦ | Вёдра, часы, переправы | 1 | — | **`the-slowest-go-together`**, `two-sandglasses`, `what-can-be-poured`, `back-from-the-goal`, `gather-then-give-out` | `moves` |
| 28 | `paths` | Точки и линии | 1 | — | **`few-neighbours-first`**, `who-clashes-with-whom`, `count-from-both-sides`, `who-knows-everyone`, `rings-of-places` | `line` |
| 29 | `enumeration` | Выбрать или расставить? | 1 | — | **`set-fixes-order`**, `repeated-letters`, `share-alike-things`, `keep-apart`, `place-in-ordered-list` | `cards` |
| 30 | `where-to-start` ✦ | С чего начать счёт? | 2 | `enumeration` | **`dates-month-first`**, **`count-by-last-step`**, `free-ones-fix-rest`, `before-and-after`, `no-one-in-own-place` | `cards` |
| 31 | `count-in-groups` ✦ | Считай пачками | 2 | `enumeration` | **`half-by-symmetry`**, `both-counted-twice`, `parity-patterns`, `sum-of-all-numbers`, `place-after-striking-out` | `tree` |
| 32 | `figure-counting` | Сколько фигур? | 2 | `enumeration` | **`count-by-the-middle`**, `count-by-turning`, `figures-by-points`, `rectangle-by-diagonals`, `gaps-round-a-circle` | `tree` |
| 33 | `chance` ✦ | Какой шанс? | 2 | `enumeration`, `area` | **`chance-as-share`**, `chance-by-weights`, `chance-in-steps`, `chance-by-area`, `share-for-best-chance` | `tree` |
| 34 | `sure-to-get` | Обязательно найдётся | 2 | `remainders` | **`cut-into-boxes`**, `guarantee-backwards`, `chains-every-other`, `votes-to-be-sure`, `running-totals` | `cells` |
| 35 | `averages` | Вокруг середины | 2 | `name-the-unknown` | **`balance-of-mixtures`**, `both-means-rise`, `all-pair-sums`, `median-pushes`, `median-with-unknown` | `balance` |
| 36 | `percents` | Проценты от чего? | 2 | `name-the-unknown` | **`change-of-product`**, `profit-and-loss`, `mix-two`, `dilute-again`, `join-the-charts` | `cells` |
| 37 | `name-the-unknown` ✦ | Назови буквой | 1 | — | **`carry-the-letter`**, `one-thing-two-ways`, `equal-shares`, `sum-of-ages-grows`, `count-yourself-out` | `expr` |
| 38 | `motion` | В путь! | 1 | — | **`time-won`**, `up-is-down-back`, `one-bicycle-for-two`, `count-oncoming`, `ways-as-speeds` | `moves` |
| 39 | `chases` ✦ | Погони и встречи | 2 | `motion` | **`from-the-water`**, `round-track`, `points-of-meeting`, `hands-chase`, `mean-runner` | `moves` |
| 40 | `work-rate` | Работа и запас | 2 | `name-the-unknown` | **`growing-grass`**, `person-days`, `all-finish-together`, `swap-the-tyres`, `turn-the-rate-over` | `bars` |

**Общее для всех задач:**
- задача через репозитории (R166): учёт — в `.epics/e67/spec`, `/workspaces/spec` остаётся на `main`; задачи ведёт оркестратор, каждую — свой агент в своём рабочем дереве, ветки агентов на GitHub не уходят; набор — `/workspaces/.epics/e67/KIT.md`, журнал — `notes.md` там же;
- «Не вышло» в теле говорит, как поступить; где его нет — отложить, сделать всё независимое, вернуться, и только потом строка в `run/DEBT.md` или `run/QUESTIONS.md` и в отчёт. Тема или урок без зелёных ворот не выпускаются, остальное идёт дальше;
- тексты олимпиад и MathTrail дают идеи, не слова; ничего о ребёнке в репозиторий; папки `eval/` не читает никто;
- выпущенные задачи 1–5 классов и их картинки — те же байты, кроме названных в T1337, T1354 и T1358; связей между графами классов нет (Д376);
- DPIA 6 класс не меняет: новых данных, провайдеров и возрастов нет.

**Общее для уроков:**
- карта, бриф и макет в `draft/lesson-6-<тема>/`, просмотр снимков оркестратором, урок `lessons/<тема>.yaml` и векторы вида; этапы Загадка, Ключ, Развилка, Сам, Узнай, Шкатулка;
- шаг — касание или выбор, которые судит программа, или его проверяет ИИ; штрихи пера программа не читает;
- русские слова — на «ты», без рода ребёнка и наставника.

| Status | ID | Task | Who | Plan | Depends on |
|---|---|---|---|---|---|
| [x] | T1330 | `spec`: 6 класс — исследование олимпиад ведущих стран, не меньше 72 типов задач; задачи эпика по итогу | я + Claude | да | — |
| [ ] | T1331 | `spec`: набор инструментов эпика — из набора E63, первый прогон на настоящих клонах | Claude | — | — |
| [ ] | T1332 | `tutor`: допуски модели до 2027-01-17 — закрыть Д33 | Claude | — | — |
| [ ] | T1333 | `spec`, `module-kit`, `tutor`: русская десятичная запятая и несколько верных состояний шага — версия формата, ранний выпуск | Claude | — | T1332 |
| [ ] | T1334 | `spec`: счётчик расхода видит агентов Workflow — `tools/tokens` и строки замеров | Claude | — | — |
| [ ] | T1335 | `spec`, `picture-kit`, `widgets`: разделы у предела размера и доли CI — место до новой работы | Claude | — | — |
| [ ] | T1336 | `modules`: источник 6 класса — правила, ворота, замыслы 40 тем, каталоги, граф навыков | Claude | — | T1331, T1335 |
| [ ] | T1337 | `picture-kit`: запятая, минус, буква и слова сцен — и долг Д10–Д13 | Claude | — | T1331, T1335 |
| [ ] | T1338 | `picture-kit`: сцены и решатели — числа и текстовые задачи 6 класса | Claude | — | T1336, T1337 |
| [ ] | T1339 | `picture-kit`: сцены и решатели — геометрия 6 класса | Claude | — | T1336, T1337 |
| [ ] | T1340 | `picture-kit`: сцены и решатели — логика, игры, подсчёт и шанс 6 класса | Claude | — | T1336, T1337 |
| [ ] | T1341 | `modules`: эталонные задачи 6 класса — по одной на тип | Claude | — | T1338–T1340 |
| [ ] | T1342 | `modules`: пулы 6 класса — темы 1–5 | Claude | — | T1341 |
| [ ] | T1343 | `modules`: пулы 6 класса — темы 6–10 | Claude | — | T1341 |
| [ ] | T1344 | `modules`: пулы 6 класса — темы 11–15 | Claude | — | T1341 |
| [ ] | T1345 | `modules`: пулы 6 класса — темы 16–20 | Claude | — | T1341 |
| [ ] | T1346 | `modules`: пулы 6 класса — темы 21–25 | Claude | — | T1341 |
| [ ] | T1347 | `modules`: пулы 6 класса — темы 26–30 | Claude | — | T1341 |
| [ ] | T1348 | `modules`: пулы 6 класса — темы 31–35 | Claude | — | T1341 |
| [ ] | T1349 | `modules`: пулы 6 класса — темы 36–40 | Claude | — | T1341 |
| [ ] | T1350 | `modules`: перевод 6 класса — общие части и темы 1–10 | Claude | — | T1333, T1342, T1343 |
| [ ] | T1351 | `modules`: перевод 6 класса — темы 11–20 | Claude | — | T1333, T1344, T1345 |
| [ ] | T1352 | `modules`: перевод 6 класса — темы 21–30 | Claude | — | T1333, T1346, T1347 |
| [ ] | T1353 | `modules`: перевод 6 класса — темы 31–40 | Claude | — | T1333, T1348, T1349 |
| [ ] | T1354 | `modules`: слова задач 1–5 классов — Д25, Д26 и Д95 `app` | Claude | — | T1337 |
| [ ] | T1355 | `modules`: сборка 6 класса — картинки на двух языках, доля, версия | Claude | — | T1350–T1354, T1358 |
| [ ] | T1356 | `app`, `canvas`, `widgets`: одна метка «Подсказка», и она не лежит на подписи (Д65, Д98) | Claude | — | T1331 |
| [ ] | T1357 | `app`: варианты шага на телефоне видны все (Д96) | Claude | — | T1356 |
| [ ] | T1358 | `app`, `modules`: шаг урока принимает каждое верное состояние (Д97) | Claude | — | T1333, T1357 |
| [ ] | T1359 | `spec`: карта уроков 6 класса — шаг каждой темы, вид `widgets`, чего нет | Claude | — | T1336 |
| [ ] | T1360 | `widgets`: `dots` — углы, равные стороны, обход | Claude | — | T1359 |
| [ ] | T1361 | `widgets`: `dots` — площадь при движении вершины и доли площади | Claude | — | T1359 |
| [ ] | T1362 | `widgets`: `dots` — дуги, круги и след | Claude | — | T1359 |
| [ ] | T1363 | `widgets`: `cells` — прямоугольник как произведение | Claude | — | T1359 |
| [ ] | T1364 | `widgets`: `cells` — раскраска, отражение, выстрелы | Claude | — | T1359 |
| [ ] | T1365 | `widgets`: `line` — ниже нуля, две прямые, правило соседей | Claude | — | T1359 |
| [ ] | T1366 | `widgets`: `bars` — десять долей, наименьшая длина, запас и прирост | Claude | — | T1359 |
| [ ] | T1367 | `widgets`: `sums` — вес места, окно по ряду, сколько раз вошло | Claude | — | T1359 |
| [ ] | T1368 | `widgets`: `cards` — кучки с произведением, остатки, порядок по выбору | Claude | — | T1359 |
| [ ] | T1369 | `widgets`: `logic` — одинаковые и разные, «не знаю» | Claude | — | T1359 |
| [ ] | T1370 | `widgets`: `tree` — пары, случаи по середине, шанс | Claude | — | T1359 |
| [ ] | T1371 | `widgets`: `moves` — три счётчика, мост, два прогона, вид с воды | Claude | — | T1359 |
| [ ] | T1372 | `widgets`: `games` — места вместо кучи, парный ответ | Claude | — | T1359 |
| [ ] | T1373 | `widgets`: `balance` — качели средних | Claude | — | T1359 |
| [ ] | T1374 | `widgets`: `expr` — машина с буквой | Claude | — | T1359 |
| [ ] | T1375 | `widgets`: `solids` — коробка разворачивается | Claude | — | T1359 |
| [ ] | T1376 | `spec`: брифы уроков — темы 1–5 | Claude | — | T1357, T1359 |
| [ ] | T1377 | `spec`: брифы уроков — темы 6–10 | Claude | — | T1357, T1359 |
| [ ] | T1378 | `spec`: брифы уроков — темы 11–15 | Claude | — | T1357, T1359 |
| [ ] | T1379 | `spec`: брифы уроков — темы 16–20 | Claude | — | T1357, T1359 |
| [ ] | T1380 | `spec`: брифы уроков — темы 21–25 | Claude | — | T1357, T1359 |
| [ ] | T1381 | `spec`: брифы уроков — темы 26–30 | Claude | — | T1357, T1359 |
| [ ] | T1382 | `spec`: брифы уроков — темы 31–35 | Claude | — | T1357, T1359 |
| [ ] | T1383 | `spec`: брифы уроков — темы 36–40 | Claude | — | T1357, T1359 |
| [ ] | T1384 | `widgets` + `modules`: урок `digits` | Claude | — | T1341, T1367, T1376 |
| [ ] | T1385 | `widgets` + `modules`: урок `primes-and-factors` | Claude | — | T1341, T1368, T1376 |
| [ ] | T1386 | `widgets` + `modules`: урок `remainders` | Claude | — | T1341, T1368, T1376 |
| [ ] | T1387 | `widgets` + `modules`: урок `into-a-product` | Claude | — | T1341, T1363, T1376 |
| [ ] | T1388 | `widgets` + `modules`: урок `clever-counting` | Claude | — | T1341, T1366, T1376 |
| [ ] | T1389 | `widgets` + `modules`: урок `decimals` | Claude | — | T1333, T1341, T1366, T1377 |
| [ ] | T1390 | `widgets` + `modules`: урок `below-zero` | Claude | — | T1341, T1365, T1377 |
| [ ] | T1391 | `widgets` + `modules`: урок `whole-only` | Claude | — | T1341, T1366, T1377 |
| [ ] | T1392 | `widgets` + `modules`: урок `number-puzzles` | Claude | — | T1341, T1367, T1377 |
| [ ] | T1393 | `widgets` + `modules`: урок `angles` | Claude | — | T1341, T1360, T1377 |
| [ ] | T1394 | `widgets` + `modules`: урок `isosceles` | Claude | — | T1341, T1360, T1378 |
| [ ] | T1395 | `widgets` + `modules`: урок `right-triangle` | Claude | — | T1341, T1363, T1378 |
| [ ] | T1396 | `widgets` + `modules`: урок `area` | Claude | — | T1341, T1361, T1378 |
| [ ] | T1397 | `widgets` + `modules`: урок `area-ratios` | Claude | — | T1341, T1361, T1378 |
| [ ] | T1398 | `widgets` + `modules`: урок `circles` | Claude | — | T1341, T1362, T1378 |
| [ ] | T1399 | `widgets` + `modules`: урок `wheels` | Claude | — | T1341, T1362, T1379 |
| [ ] | T1400 | `widgets` + `modules`: урок `symmetry` | Claude | — | T1341, T1364, T1379 |
| [ ] | T1401 | `widgets` + `modules`: урок `coordinates` | Claude | — | T1341, T1365, T1379 |
| [ ] | T1402 | `widgets` + `modules`: урок `views` | Claude | — | T1341, T1375, T1379 |
| [ ] | T1403 | `widgets` + `modules`: урок `colourings` | Claude | — | T1341, T1364, T1379 |
| [ ] | T1404 | `widgets` + `modules`: урок `invariants` | Claude | — | T1341, T1371, T1380 |
| [ ] | T1405 | `widgets` + `modules`: урок `impossible` | Claude | — | T1341, T1367, T1380 |
| [ ] | T1406 | `widgets` + `modules`: урок `games` | Claude | — | T1341, T1372, T1380 |
| [ ] | T1407 | `widgets` + `modules`: урок `true-and-false` | Claude | — | T1341, T1369, T1380 |
| [ ] | T1408 | `widgets` + `modules`: урок `who-knows-what` | Claude | — | T1341, T1369, T1380 |
| [ ] | T1409 | `widgets` + `modules`: урок `weighings` | Claude | — | T1341, T1358, T1365, T1381 |
| [ ] | T1410 | `widgets` + `modules`: урок `pouring` | Claude | — | T1341, T1371, T1381 |
| [ ] | T1411 | `widgets` + `modules`: урок `paths` | Claude | — | T1341, T1365, T1381 |
| [ ] | T1412 | `widgets` + `modules`: урок `enumeration` | Claude | — | T1341, T1368, T1381 |
| [ ] | T1413 | `widgets` + `modules`: урок `where-to-start` | Claude | — | T1341, T1368, T1381 |
| [ ] | T1414 | `widgets` + `modules`: урок `count-in-groups` | Claude | — | T1341, T1370, T1382 |
| [ ] | T1415 | `widgets` + `modules`: урок `figure-counting` | Claude | — | T1341, T1370, T1382 |
| [ ] | T1416 | `widgets` + `modules`: урок `chance` | Claude | — | T1341, T1370, T1382 |
| [ ] | T1417 | `widgets` + `modules`: урок `sure-to-get` | Claude | — | T1341, T1364, T1382 |
| [ ] | T1418 | `widgets` + `modules`: урок `averages` | Claude | — | T1341, T1373, T1382 |
| [ ] | T1419 | `widgets` + `modules`: урок `percents` | Claude | — | T1341, T1363, T1383 |
| [ ] | T1420 | `widgets` + `modules`: урок `name-the-unknown` | Claude | — | T1341, T1374, T1383 |
| [ ] | T1421 | `widgets` + `modules`: урок `motion` | Claude | — | T1341, T1371, T1383 |
| [ ] | T1422 | `widgets` + `modules`: урок `chases` | Claude | — | T1341, T1371, T1383 |
| [ ] | T1423 | `widgets` + `modules`: урок `work-rate` | Claude | — | T1341, T1366, T1383 |
| [ ] | T1424 | Стенд: обход 6 класса на двух языках, правка найденного | Claude | — | T1355, T1358, T1384–T1423 |
| [ ] | T1425 | Закрытие эпика: гейт, отгрузка, деплой, учёт, замер | Claude | — | T1334, T1424 |

#### T1331. `spec`: набор инструментов эпика — из набора E63, первый прогон на настоящих клонах

- **Цель:** каждый скрипт набора `/workspaces/.epics/e67/KIT.md` переделан на 6 класс и проверен делом до первого агента.
- **Сделать:** скопировать набор E63 из `~/.claude/novatrail-orchestrator/epics/e63/` (без его `notes.md`, `decisions/`, `results/`, `research/`); имена, номера задач, пределы и темы — в одном `env.sh`, темы печатает `plan/topics.mjs`; модель — 5 класс. Новое: 5 типов в теме, 1 эталон и 5 задач пула на тип, проверка «типы поровну и вперемешку», вариант ответа с причиной, `30` вместо `26`. Потом пробный круг, как в T1196: клоны, рабочее дерево, пробное слияние в пробную ветку, ворота на готовой задаче 5 класса, макет и проверка её урока, пустая закрытая страница — из папки сессии, не из `.epics`.
- **Не вышло:** сломанное чинится в наборе; страница не публикуется — строка в `notes.md`, эпик идёт дальше.
- **Как проверить:** `check-kit.sh`; строка о каждом скрипте в `notes.md`; клоны чистые.
- **Разделы:** R166; T1196 — образец.

#### T1332. `tutor`: допуски модели до 2027-01-17 — закрыть Д33

- **Цель:** `TestAdmitted` проходит и после 2027-01-17, `tutor` можно выпускать.
- **Сделать:** три записи `admission.Admitted`, как предлагает Д33: строка промпта проверки — два ответа, ни один не зачёркнут, это `unreadable`; предел слов после верного ответа сказан в промпте твёрже; `admissionJudge` — на Opus 5.6 · `high`. Прогоны на свежих наборах, результат — в `docs/measurements.md` `tutor`, срок и слово автора из записей уходят; дороже проверка ученику не становится — сравнить цену вызова до и после.
- **Где:** отдельные клоны `xrepo up e67a spec module-kit tutor`, ветка `e67a` от `main`, чтобы выпуск вышел раньше эпика: он — в следующей задаче; учёт — только в `e67`.
- **Предел:** на все прогоны — $6 вместе с повтором, вдвое больше оценки Д33; автор взял эту работу в эпик 2027-01-01.
- **Не вышло:** порог не взят со второй попытки — записи остаются до 2027-01-17, выпуск из следующей задачи выходит раньше этого дня, остаток — строкой Д33 и в отчёт.
- **Как проверить:** прогоны с числами; `just xrepo test tutor`; `/code-review high`.
- **Разделы:** `tutor` — Д33.

#### T1333. `spec`, `module-kit`, `tutor`: русская десятичная запятая и несколько верных состояний шага — версия формата, ранний выпуск

- **Цель:** русский текст с `1,5` проходит ворота, ответ `1,5` не утекает в подсказках, ключ остаётся `1.5`; шаг урока может принять больше одного верного состояния.
- **Сделать — формат:** новая версия: в языке, который пишет запятую, запись числа и проверка утечек читают `1,5` как одно число, список чисел через запятую пишется с пробелом; английский — как был. Там же — шаг урока называет несколько верных состояний списком (Д97 `app`). Векторы, примеры и схемы; старые модули читаются как раньше. Решение о переводах в `docs/decisions.md` переписать на месте, Д375 убрать.
- **Сделать — код:** `module-kit` и `tutor` на новой версии: ворота, утечки, слова наставника. Грепом по `api`, `app`, `canvas`, `widgets`, `picture-kit`, `modules` найти всех, кто читает или пишет число с точкой, и вписать найденное в тела их задач.
- **Сделать — выпуск раньше эпика:** срок — 2027-01-17. Клоны и ветка `e67a` прошлой задачи, `just xrepo ship e67a --spec first`; потом `xrepo sync e67`. Учёт — только в `e67`.
- **Не делать:** верность шага целью виджета не судить: на устройстве решатель не запускается.
- **Не вышло:** выпуск не успевает до срока — в прод идёт без `tutor` то, что от него не зависит, и вопрос автору в `run/QUESTIONS.md`. Запятая не проходит ворота — тема `decimals` и десятичные ответы ждут, остальные темы идут с целыми ответами.
- **Как проверить:** векторы формата; пакеты 1–5 классов собираются байт в байт; `just xrepo test` каждого; `/code-review high`; три выпуска на GitHub, `release-verify`.
- **Разделы:** R195; Д375; `app` — Д97.

#### T1334. `spec`: счётчик расхода видит агентов Workflow — `tools/tokens` и строки замеров

- **Цель:** `just tokens-report` считает всех агентов сессии, и строки прошлых эпиков верны.
- **Сделать:** `transcriptsOf` в `tools/tokens/transcripts.mjs` читает и `subagents/workflows/**`; тест; пересчитать строки эпиков, где были такие агенты. Ожидается по прайсу: E59 — около $1 945, E62 — $2 422, E63 — $2 519 вместо $1 166, $1 359 и $1 396; сказать и в тексте под таблицей, что изменилось.
- **Не вышло:** записи старого эпика уже удалены — его строка остаётся с пометкой, что агенты Workflow в неё не вошли.
- **Как проверить:** `just tokens-test`; пересчёт E63 сходится с `research/price.md`; `just docs-check`; `/code-review high`.
- **Разделы:** R145; measurements 1.9; `/workspaces/.epics/e67/research/price.md`.

#### T1335. `spec`, `picture-kit`, `widgets`: разделы у предела размера и доли CI — место до новой работы

- **Цель:** 6 класс пишется в документы и векторы, не упираясь в пределы; пределы не подняты.
- **Сделать:** по `--room` на 2027-01-01: `picture-kit` — раздел «The solvers of the first kinds», 90 %; `widgets` — R142, 87 %, и правило `template`, 80 %; `spec` — R181, R184, R189, R193 и карточки `modules`, `widgets`, `app`, если они выше 80 %. Раздел делится по темам и теряет пересказ, смысл в силе не меняется. `widgets`: замер долей проверки векторов в CI; доля, которой 40 новых уроков не оставят места до половины предела, режется заново внутри прежних имён.
- **Не делать:** `budgets.json` и `docs-budgets.json` не поднимать; настройки GitHub не менять.
- **Не вышло:** запись, которую нельзя сжать без потери правила, делится на две.
- **Как проверить:** `just docs-check`, в других — `docs-check-repo`; `--room` до и после; время долей; `/code-review high`.
- **Разделы:** R145; T1197, T1198 — образцы.

#### T1336. `modules`: источник 6 класса — правила, ворота, замыслы 40 тем, каталоги, граф навыков

- **Цель:** `sources/olympiad-tasks-6/` — источник модуля по образцу 5-го; каждый из 40 замыслов прочёл агент, который его не писал.
- **Сделать:** `module.md`, `rules.md`, `gates.json` — пределы и знания из описания эпика; `course.md` — 6 класс «decided». Замысел темы: пять её типов, у каждого — ключевой шаг, свой пример с доказанным ключом и граница с соседями (`near` каталога); чем тема отличается от темы 5 класса. Тип записан у каждой задачи; новая проверка ворот: в теме 5 типов по 6 задач, и среди задач одной трудности в порядке ID один тип не стоит дважды подряд: `engine` смотрит на ID только у равных задач. Поэтому в ID перед названием стоит номер — сначала по трудности, внутри неё типы по кругу. Правило вариантов с причиной: «Нельзя: …», «Можно: …» — пять вариантов, хотя бы два на каждой стороне, чтобы сторона не выдавала ответ. У каждого варианта в источнике записан факт, на который он ссылается; верен один — с верной стороной и фактом, из которого она следует, остальные факты ложны или её не доказывают. Это проверяют решатель и чтец. Каталоги ошибок и способов на двух языках; граф 40 навыков без `hello`, ярусы 14, 20, 6 — так их и должна посчитать программа; манифест, слоган; список `lacks-*.json` того, чего нет у `picture-kit`.
- **Вход:** `/workspaces/.epics/e67/research/cat/topics.json`, `catalogue.json` (поля `key`, `example`, `solution`, `near`, `kit`, `solver`), `<часть>.md` рядом; запас — 146 типов `reserve`.
- **Не вышло:** тип, для которого не выходит доказуемый пример, заменяется типом той же семьи из запаса, замена — в `notes.md`; темой с четырьмя типами класс не выпускается.
- **Как проверить:** ворота замыслов; новая проверка падает на испорченном пуле; граф без циклов; `just xrepo test modules`; `/code-review high`.
- **Разделы:** описание эпика; R181; T1199 — образец.

#### T1337. `picture-kit`: запятая, минус, буква и слова сцен — и долг Д10–Д13

- **Цель:** сцена показывает `1,5` по-русски и `1.5` по-английски, числа ниже нуля и выражение с буквой; недостатки рисунков 5 класса закрыты.
- **Сделать:** десятичное число и минус в подписях и на осях всех видов, которые назвало поле `kit` каталога (чего попросят ещё замыслы — в задачах сцен); выражение `5 + 2b` в клетке; степени `2⁵`. Долг: засечки по размеру квадрата у `rects`, линия среднего у `bars`, подписи гирь, пустые места `groups` (Д10); слова `cubes`, `signs`, `calendar` (Д11); `ages` на четверых (Д12); слова `rects` и `plane` (Д13). Подпись, согласованная с предметом, — «красная», «синяя», — для Д25 `modules`.
- **Не делать:** байты выпущенных картинок 1–5 классов не менять. Где Д10 или Д13 иначе не закрыть, меняются только названные в строке долга картинки, и их список — в «Сделано».
- **Не вышло:** часть строки, которая не закрывается без смены выпущенных картинок сверх списка, остаётся в долге.
- **Как проверить:** сборка 1–5 классов — те же PNG, кроме списка; `just xrepo test picture-kit`; `/code-review high`.
- **Разделы:** `picture-kit` — Д10–Д13; R181, решатели; T1200 — образец.

#### T1338. `picture-kit`: сцены и решатели — числа и текстовые задачи 6 класса

- **Цель:** `picture-kit` рисует и доказывает задачи каждого типа этих тем на двух языках.
- **Сделать:** темы `digits`, `primes-and-factors`, `remainders`, `into-a-product`, `clever-counting`, `decimals`, `below-zero`, `whole-only`, `number-puzzles`, `averages`, `percents`, `name-the-unknown`, `motion`, `chases`, `work-rate`. Чего нет — поля `kit.lacks` и `solver` каталога и `lacks-*.json`: точные дроби и периодическая дробь, произведение вместо суммы в квадрате, рисунок двух кучек с произведением, ряд по правилу с хвостом, уравнение с буквой, два рассказа о запасе и притоке, сосуд с двумя жидкостями. Перед новым решателем искать готовый в другом виде. Навыки галереи — на 40 тем, не меньше сцены на тип.
- **Не вышло:** вопрос, который решатель не доказывает, замысел заменяет другим того же типа; нет такого — типом из запаса.
- **Как проверить:** сборка 1–5 классов — те же PNG; каждый ответ решателя сверен перебором в тесте; вопрос «можно ли» решатель отвечает вместе с фактом, который это доказывает, и судит факт каждого варианта; `just xrepo test picture-kit`; `/code-review high`.
- **Разделы:** T1201 — образец.

#### T1339. `picture-kit`: сцены и решатели — геометрия 6 класса

Как T1338: темы `angles`, `isosceles`, `right-triangle`, `area`, `area-ratios`, `circles`, `wheels`, `symmetry`, `coordinates`, `views`, `figure-counting`. Углы с длинами сторон рядом, обход с поворотами, подобные фигуры в одном масштабе, любой четырёхугольник, катящийся круг и след отрезка, оси с отрицательными числами и ломаная «время — путь», развёртка коробки с отрезком, склейка уголком. Число π хранится знаком, ответ с ним — вариант, не число.

#### T1340. `picture-kit`: сцены и решатели — логика, игры, подсчёт и шанс 6 класса

Как T1338: темы `colourings`, `invariants`, `impossible`, `games`, `true-and-false`, `who-knows-what`, `weighings`, `pouring`, `paths`, `enumeration`, `where-to-start`, `count-in-groups`, `chance`, `sure-to-get`. Игра на кольце и на карточках, покрытие с раскраской, ходы по трём счётчикам, случаи «не знаю», круг до 21 говорящего, двое песочных часов, мост с временем у каждого, номер слова по алфавиту, раздача одинаковых вещей, шанс по шагам и по площади, наименьший набор проверок. Решатель-перебор кончает меньше чем за секунду, иначе счёт рассуждением.

#### T1341. `modules`: эталонные задачи 6 класса — по одной на тип

- **Цель:** у каждого из 200 типов есть эталон, прошедший все ворота, с вердиктом `good`.
- **Сделать:** агент на тему: пять задач из замысла своими словами; ворота-программы, ворота помощи, слепое решение, оригинальность; каждая попытка записана; читает агент, который не писал, и отдельно отвечает: нужен ли здесь именно ключевой шаг типа или задача решается в обход. Тема, чьи задачи валятся чаще трети, правит замысел первой.
- **Не вышло:** задача после шести правок — `drop` и новая; тип без эталона заменяется из запаса, остальные темы идут дальше.
- **Как проверить:** ворота зелёные у всех; отчёт попыток; `just xrepo test modules`.
- **Разделы:** T1336; T1202 — образец.

#### T1342. `modules`: пулы 6 класса — темы 1–5

- **Цель:** у тем `digits`, `primes-and-factors`, `remainders`, `into-a-product`, `clever-counting` по 25 задач пула, по пять на тип; каждая прошла ворота и имеет вердикт `good`.
- **Сделать:** агент на тему, из замысла и эталонов; трудности 1 ×3, 2 ×7, 3 ×8, 4 ×5, 5 ×2, и у каждого типа — не меньше трёх разных; внутри типа меняются сюжет и ход, а не только числа; доля картинок — по шапке замысла, в классе не меньше 40 %; доказательство спрашивают вариантами с причиной; каждая попытка записана; читает агент, который не писал, вердикт ставит оркестратор.
- **Не вышло:** тип, у которого пять задач не набираются, заменяется из запаса вместе с эталоном; тема меньше чем с 30 задачами не выпускается и названа.
- **Как проверить:** ворота и вердикт у каждой; типы поровну и вперемешку; отчёт картинок, трудностей и попыток; `just xrepo test modules`.
- **Разделы:** T1341; T1203 — образец.

#### T1343. `modules`: пулы 6 класса — темы 6–10

Как T1342: темы `decimals`, `below-zero`, `whole-only`, `number-puzzles`, `angles`.

#### T1344. `modules`: пулы 6 класса — темы 11–15

Как T1342: темы `isosceles`, `right-triangle`, `area`, `area-ratios`, `circles`.

#### T1345. `modules`: пулы 6 класса — темы 16–20

Как T1342: темы `wheels`, `symmetry`, `coordinates`, `views`, `colourings`.

#### T1346. `modules`: пулы 6 класса — темы 21–25

Как T1342: темы `invariants`, `impossible`, `games`, `true-and-false`, `who-knows-what`.

#### T1347. `modules`: пулы 6 класса — темы 26–30

Как T1342: темы `weighings`, `pouring`, `paths`, `enumeration`, `where-to-start`.

#### T1348. `modules`: пулы 6 класса — темы 31–35

Как T1342: темы `count-in-groups`, `figure-counting`, `chance`, `sure-to-get`, `averages`.

#### T1349. `modules`: пулы 6 класса — темы 36–40

Как T1342: темы `percents`, `name-the-unknown`, `motion`, `chases`, `work-rate`.

#### T1350. `modules`: перевод 6 класса — общие части и темы 1–10

- **Цель:** граф, ловушки, приёмы, манифест и задачи тем `digits`, `primes-and-factors`, `remainders`, `into-a-product`, `clever-counting`, `decimals`, `below-zero`, `whole-only`, `number-puzzles`, `angles` — на русском, на «ты», без рода ребёнка.
- **Сделать:** агент на тему, после вердикта; второй агент читает; новый термин — «угол», «медиана», «вероятность», «координата», «инвариант», «раскраска» — сначала в словарь, детским словом, если оно есть; десятичная дробь — с запятой, минус — знаком «−»; причина в варианте звучит по-русски, а не калькой.
- **Не вышло:** тема без зелёного перевода не выпускается ни на одном языке и названа.
- **Как проверить:** ворота переводов; `just xrepo test modules`.
- **Разделы:** R195; T1209 — образец.

#### T1351. `modules`: перевод 6 класса — темы 11–20

Как T1350: темы `isosceles`, `right-triangle`, `area`, `area-ratios`, `circles`, `wheels`, `symmetry`, `coordinates`, `views`, `colourings`.

#### T1352. `modules`: перевод 6 класса — темы 21–30

Как T1350: темы `invariants`, `impossible`, `games`, `true-and-false`, `who-knows-what`, `weighings`, `pouring`, `paths`, `enumeration`, `where-to-start`.

#### T1353. `modules`: перевод 6 класса — темы 31–40

Как T1350: темы `count-in-groups`, `figure-counting`, `chance`, `sure-to-get`, `averages`, `percents`, `name-the-unknown`, `motion`, `chases`, `work-rate`.

#### T1354. `modules`: слова задач 1–5 классов — Д25, Д26 и Д95 `app`

- **Цель:** формулировки, которые нашли прошлые обходы, исправлены в новых версиях модулей.
- **Сделать:** Д25 — слова 4 класса; Д26 — «английское слово» в русских шифрах 1–4 классов и слова 5 класса; Д95 `app` — 15 вопросов 1–4 классов спрашивают «Какое из этих…», «Which of these…», и варианты открываются сразу. Изменённая задача проходит ворота помощи, слепого решения и чтения заново.
- **Не делать:** ключи и ID не меняются; картинки — только у `equal-groups-two-paper-snakes` и `fractions-lamps-on-a-string`, где Д25 правит подписи; остальные задачи — те же байты.
- **Не вышло:** задача, которую правка портит, остаётся прежней и названа в строке долга.
- **Как проверить:** `diff` `module-kit` — только названные задачи; признак `asksOfThese` `app` берёт все 15; `just xrepo test modules`; `/code-review high`.
- **Разделы:** `modules` — Д25, Д26; `app` — Д95.

#### T1355. `modules`: сборка 6 класса — картинки на двух языках, доля, версия

- **Цель:** `olympiad-tasks-6` собран на двух языках: 40 тем, 1200 задач, картинка в условии не меньше чем у 40 %.
- **Сделать:** сборка; отчёт картинок, трудностей и типов по темам; старший номер версии: навык `hello` уходит; `memo.yaml` на двух языках; проверка и `diff` `module-kit`; README и документы; `sim` на готовом пакете, во временном клоне, — сравнить с `research/sim.md`; карточка `modules` в `docs/architecture.md` `spec` и другие его документы — 6 класс больше не заглушка.
- **Не вышло:** тема без зелёных ворот вынимается из графа вместе с уроком, связи соседей чинятся, она названа в отчёте.
- **Как проверить:** `just modules-check`; две сборки байт в байт; 1–5 классы — те же байты, кроме исключений из «Общее для всех задач»; `/code-review high`.
- **Разделы:** R181; T1212 — образец.

#### T1356. `app`, `canvas`, `widgets`: одна метка «Подсказка», и она не лежит на подписи (Д65, Д98)

- **Цель:** на подсказке часть рисунка обведена и подписана один раз, подпись под меткой видна.
- **Сделать:** кто метит показанную часть — хозяин или виджет, — говорит текст протокола; второй рисунок уходит (Д65). Метка «Подсказка» ищет свободное место рядом с частью (Д98), и обход шагов `walk/sweep` проигрывает лист, на котором ученик уже писал. Состояния макета — в `draft/mockup` `spec`.
- **Не вышло:** свободного места нет — метка полупрозрачна до первого касания; остаток — строкой Д98 с примерами.
- **Как проверить:** снимки подсказок всех видов на двух языках, iPad и телефон; `just xrepo test` тронутых, `just mockup-test`; `/code-review high`.
- **Разделы:** `app` — Д65, Д98; R189, R193.

#### T1357. `app`: варианты шага на телефоне видны все (Д96)

- **Цель:** на 390 × 844 у Ключа и Развилки видно, сколько вариантов, без вытягивания панели.
- **Сделать:** числа и короткие варианты — рядом, по два; длинные — ниже, с видимым краем и счётом; высоты панели в `brief-lessons.md` набора — по новому замеру, по ним пишутся брифы. Варианты с причиной в задачах 6 класса — до двух строк: проверить и их на листе задачи. Состояния макета.
- **Не вышло:** три длинных варианта не помещаются — рисунок виджета сжимается до своего предела, остаток остаётся строкой Д96.
- **Как проверить:** обход шагов 5 класса до и после: новых скрытых частей и сдвигов нет; `just xrepo test app`, `just mockup-test`; `/code-review high`.
- **Разделы:** `app` — Д96; T1213 — образец.

#### T1358. `app`, `modules`: шаг урока принимает каждое верное состояние (Д97)

- **Цель:** другое верное взвешивание в Ключе и Шкатулке `weighings` 5 класса слышит «верно».
- **Сделать:** `src/lesson/interactive/Walk.tsx` сравнивает состояние с каждым из списка нового формата; следующий шаг начинается с того, что положил ученик, если список это позволяет, иначе с авторского. Ворота `modules` доказывают каждое состояние списка решателем вида. Урок `weighings` 5 класса получает списки.
- **Не вышло:** шаг, где верных состояний больше восьми, остаётся с одним и словами «так тоже верно».
- **Как проверить:** обход этого урока всеми верными путями; `just xrepo test app`, `just xrepo test modules`; `/code-review high`.
- **Разделы:** `app` — Д97; T1333.

#### T1359. `spec`: карта уроков 6 класса — шаг каждой темы, вид `widgets`, чего нет

- **Цель:** у каждой из 40 тем известно, чему учит её урок, на каком виде он стоит и какими сценами.
- **Сделать:** `draft/course/lessons-grade-6.md` по образцу 5 класса: шаг — тип, выделенный в таблице тем, Загадка, Ключ, Развилка, вид, Сам, Узнай; Сам берёт и другие типы темы; разделы видов — сцены с числами и ключами, действия и цели. Чего нет ни в одной задаче `widgets`, вписывается в тело задачи своего вида. Строка README; карточка `widgets` в `docs/architecture.md`.
- **Не вышло:** шаг, который вид не держит, заменяется вторым типом темы, а не новым видом.
- **Как проверить:** у каждой темы — вид, у каждой доработки — задача; числа сцен сверены перебором; `just docs-check`; `/code-review high`.
- **Разделы:** описание эпика; R184, R189, R193; `draft/course/lessons-grade-5.md`; T1217 — образец.

#### T1360. `widgets`: `dots` — углы, равные стороны, обход

- **Цель:** вид держит сцены уроков своих тем и доказывает их ключи; прежние сцены и ключи те же.
- **Сделать:** величина угла у вершины и перенос угла к соседу; буква на угле; метки равных сторон и углов; правильные фигуры стороной к стороне; ходок, который обходит фигуру и складывает повороты. Углы считает решатель, на глаз ничего не судится.
- **Не вышло:** режим, который не проходит предел работы решателя или не помещается на 390 × 844, сужается до сцен карты; не помещается и так — урок берёт другой тип темы, строка долга остаётся.
- **Как проверить:** векторы и снимки новых сцен на двух языках; прежние векторы — те же ключи; `just xrepo test widgets`; `/code-review high`.
- **Разделы:** T1359; `widgets` — `run/DEBT.md`, строки вида; поле `widget.lacks` каталога; T1221 — образец.
- **Ждут:** `angles`, `isosceles`.

#### T1361. `widgets`: `dots` — площадь при движении вершины и доли площади

Как T1360: вершина ходит по прямой, параллельной стороне, площадь стоит; отрезок внутри фигуры режет её в отношении, равные куски одного цвета; точки на сторонах по долям. Ждут: `area`, `area-ratios`.

#### T1362. `widgets`: `dots` — дуги, круги и след

Как T1360: фигура с дугами на клетках, кусочек переносят в вырез; полуокружности на отрезке, точки деления двигают, длина стоит; площадь и длина с π знаком. Ждут: `circles`, `wheels`.

#### T1363. `widgets`: `cells` — прямоугольник как произведение

Как T1360: стороны — неизвестные или цена и число, площадь известна; полоски и уголок приставляют и снимают; стороны тянут на проценты; четыре треугольника перекладывают в рамке. Ждут: `into-a-product`, `right-triangle`, `percents`.

#### T1364. `widgets`: `cells` — раскраска, отражение, выстрелы

Как T1360: раскраска рукой и по остатку, счёт цветов под плиткой, треугольные клетки; шар по диагонали с отскоком и отражённый лист; выстрелы по доске и корабль, который ещё может уцелеть. Ждут: `symmetry`, `colourings`, `sure-to-get`.

#### T1365. `widgets`: `line` — ниже нуля, две прямые, правило соседей

Как T1360: прямая с нулём посередине, пары гаснут; две прямые для двух координат сразу; правило для соседей («сумма — квадрат») и линии к возможным соседям; разрез стопки, который удваивает куски. Ждут: `below-zero`, `coordinates`, `weighings`, `paths`.

#### T1366. `widgets`: `bars` — десять долей, наименьшая длина, запас и прирост

Как T1360: полоски в 1 и 10 долей с десятичным числом; полоски с наименьшей длиной и общим итогом; 1, 2, 4, 8 и лишняя единица; два рассказа «запас и прирост по дням». Ждут: `clever-counting`, `decimals`, `whole-only`, `work-rate`.

#### T1367. `widgets`: `sums` — вес места, окно по ряду, сколько раз вошло

Как T1360: карточки цифр с весами мест и общей суммой; рамка на три клетки едет по ряду; таблица «число — в скольких суммах» с чётностью итога. Ждут: `digits`, `number-puzzles`, `impossible`.

#### T1368. `widgets`: `cards` — кучки с произведением, остатки, порядок по выбору

Как T1360: две кучки с произведением под каждой; остатки под карточками и две доли; выбранные цифры сами встают по порядку; цифры в местах дня и месяца. Ждут: `primes-and-factors`, `remainders`, `enumeration`, `where-to-start`.

#### T1369. `widgets`: `logic` — одинаковые и разные, «не знаю»

Как T1360: связи «одинаковые — разные» между говорящими; таблица случаев, где каждая реплика вычёркивает строки; реплика «что ответит другой». Ждут: `true-and-false`, `who-knows-what`.

#### T1370. `widgets`: `tree` — пары, случаи по середине, шанс

Как T1360: два порядка, что различаются обменом, как пара; случаи по средней цифре с разным числом ветвей; таблица всех пар с отметкой удачных и долей, доли на ветвях. Ждут: `count-in-groups`, `figure-counting`, `chance`.

#### T1371. `widgets`: `moves` — три счётчика, мост, два прогона, вид с воды

Как T1360: два счётчика убывают, третий растёт, остатки подписаны; мост с временем у каждого; дорога с обычным и новым днём друг под другом; переключатель «с берега — с воды». Здесь же Д145, если его просит карта. Ждут: `invariants`, `pouring`, `motion`, `chases`.

#### T1372. `widgets`: `games` — места вместо кучи, парный ответ

Как T1360: поле с местами и запретом соседей, подсветка парного места, соперник отвечает лучшим ходом. Ждут: `games`.

#### T1373. `widgets`: `balance` — качели средних

Как T1360: груз — размер группы, плечо — отклонение от среднего; проценты на плечах. Ждут: `averages`.

#### T1374. `widgets`: `expr` — машина с буквой

Как T1360: плитки держат выражение с буквой, как `5 + 2b`; в конце два выражения одной величины равны. Ждут: `name-the-unknown`.

#### T1375. `widgets`: `solids` — коробка разворачивается

Как T1360: грани коробки ложатся в плоскость, отрезок через сгиб — прямая; длины — целые или варианты. Дырка сквозь куб (Д147) — только если просит карта. Ждут: `views`.

#### T1376. `spec`: брифы уроков — темы 1–5

- **Цель:** каждый урок описан и нарисован на двух языках до того, как его строят.
- **Сделать:** агент на урок; темы и образцы в `draft/`: `digits` — `lesson-5-digits`, `primes-and-factors` — `lesson-5-primes-and-factors`, `remainders` — `lesson-5-remainders`, `into-a-product` — `lesson-5-area`, `clever-counting` — `lesson-5-clever-counting`. `draft/lesson-6-<тема>/`: бриф — Загадка, Ключ, Развилка, Сам, Узнай, Шкатулка, четыре близнеца Сам со своими ключами; макет, который проходят нажатиями; урок учит ключевой шаг своего типа, а не повторяет 5-й класс. Бриф сливается сразу, как готов: его урок не ждёт соседей.
- **Не вышло:** шаг, который не помещается на телефоне, заменяется более узким; бриф без принятого макета не идёт в урок, тема названа в `notes.md`.
- **Как проверить:** сцены доказывает решатель вида, а сцены режима, которого ещё нет, — скрипт брифа, и решатель снова в задаче урока; на 390 × 844 то, что трогают, и варианты видны вместе, цель касания не меньше 24 точек, русский заголовок до 22 знаков; второй агент читает и правит; снимки смотрит оркестратор; `just docs-check`.
- **Разделы:** T1359; R189, R193; T1233 — образец.

#### T1377. `spec`: брифы уроков — темы 6–10

Как T1376; темы и образцы: `decimals` — `lesson-5-percents`, `below-zero` — `lesson-5-clever-counting`, `whole-only` — `lesson-5-largest-smallest`, `number-puzzles` — `lesson-5-number-puzzles`, `angles` — `lesson-5-area`.

#### T1378. `spec`: брифы уроков — темы 11–15

Как T1376; темы и образцы: `isosceles` — `lesson-5-lengths`, `right-triangle` — `lesson-5-squares-and-powers`, `area` — `lesson-5-area`, `area-ratios` — `lesson-5-ratio-sharing`, `circles` — `lesson-5-area`.

#### T1379. `spec`: брифы уроков — темы 16–20

Как T1376; темы и образцы: `wheels` — `lesson-5-lengths`, `symmetry` — `lesson-5-cutting`, `coordinates` — `lesson-5-paths`, `views` — `lesson-5-views`, `colourings` — `lesson-5-cutting`.

#### T1380. `spec`: брифы уроков — темы 21–25

Как T1376; темы и образцы: `invariants` — `lesson-5-alternation`, `impossible` — `lesson-5-alternation`, `games` — `lesson-4-games`, `true-and-false` — `lesson-5-true-and-false`, `who-knows-what` — `lesson-5-ordering`.

#### T1381. `spec`: брифы уроков — темы 26–30

Как T1376; темы и образцы: `weighings` — `lesson-5-weighings`, `pouring` — `lesson-4-pouring`, `paths` — `lesson-5-paths`, `enumeration` — `lesson-5-enumeration`, `where-to-start` — `lesson-5-enumeration`.

#### T1382. `spec`: брифы уроков — темы 31–35

Как T1376; темы и образцы: `count-in-groups` — `lesson-5-enumeration`, `figure-counting` — `lesson-5-figure-counting`, `chance` — `lesson-5-tournaments`, `sure-to-get` — `lesson-5-sure-to-get`, `averages` — `lesson-5-averages`.

#### T1383. `spec`: брифы уроков — темы 36–40

Как T1376; темы и образцы: `percents` — `lesson-5-percents`, `name-the-unknown` — `lesson-5-shape-sums`, `motion` — `lesson-5-motion`, `chases` — `lesson-5-motion`, `work-rate` — `lesson-5-work-rate`.

#### T1384. `widgets` + `modules`: урок `digits`

- **Цель:** урок стоит в модуле на двух языках и проходится от Загадки до Шкатулки.
- **Сделать:** вид `sums`, бриф — `draft/lesson-6-<тема>/`: сцены этапов и четырёх Сам — векторы вида в `widgets`; `lessons/<тема>.yaml` и перевод в `modules`.
- **Не вышло:** урок без зелёных ворот не выпускается и назван; задачи темы выходят без него, если их ворота зелёные.
- **Как проверить:** ключи доказаны; проверки модуля; обход шагов этого урока — ничего не спрятано на телефоне и iPad на двух языках; `/code-review high`.
- **Разделы:** бриф; `modules` — уроки; T1269 — образец.

#### T1385. `widgets` + `modules`: урок `primes-and-factors`

Как T1384; вид `cards`.

#### T1386. `widgets` + `modules`: урок `remainders`

Как T1384; вид `cards`.

#### T1387. `widgets` + `modules`: урок `into-a-product`

Как T1384; вид `cells`.

#### T1388. `widgets` + `modules`: урок `clever-counting`

Как T1384; вид `bars`.

#### T1389. `widgets` + `modules`: урок `decimals`

Как T1384; вид `bars`.

#### T1390. `widgets` + `modules`: урок `below-zero`

Как T1384; вид `line`.

#### T1391. `widgets` + `modules`: урок `whole-only`

Как T1384; вид `bars`.

#### T1392. `widgets` + `modules`: урок `number-puzzles`

Как T1384; вид `sums`.

#### T1393. `widgets` + `modules`: урок `angles`

Как T1384; вид `dots`.

#### T1394. `widgets` + `modules`: урок `isosceles`

Как T1384; вид `dots`.

#### T1395. `widgets` + `modules`: урок `right-triangle`

Как T1384; вид `cells`.

#### T1396. `widgets` + `modules`: урок `area`

Как T1384; вид `dots`.

#### T1397. `widgets` + `modules`: урок `area-ratios`

Как T1384; вид `dots`.

#### T1398. `widgets` + `modules`: урок `circles`

Как T1384; вид `dots`.

#### T1399. `widgets` + `modules`: урок `wheels`

Как T1384; вид `dots`.

#### T1400. `widgets` + `modules`: урок `symmetry`

Как T1384; вид `cells`.

#### T1401. `widgets` + `modules`: урок `coordinates`

Как T1384; вид `line`.

#### T1402. `widgets` + `modules`: урок `views`

Как T1384; вид `solids`.

#### T1403. `widgets` + `modules`: урок `colourings`

Как T1384; вид `cells`.

#### T1404. `widgets` + `modules`: урок `invariants`

Как T1384; вид `moves`.

#### T1405. `widgets` + `modules`: урок `impossible`

Как T1384; вид `sums`.

#### T1406. `widgets` + `modules`: урок `games`

Как T1384; вид `games`.

#### T1407. `widgets` + `modules`: урок `true-and-false`

Как T1384; вид `logic`.

#### T1408. `widgets` + `modules`: урок `who-knows-what`

Как T1384; вид `logic`.

#### T1409. `widgets` + `modules`: урок `weighings`

Как T1384; вид `line`.

#### T1410. `widgets` + `modules`: урок `pouring`

Как T1384; вид `moves`.

#### T1411. `widgets` + `modules`: урок `paths`

Как T1384; вид `line`.

#### T1412. `widgets` + `modules`: урок `enumeration`

Как T1384; вид `cards`.

#### T1413. `widgets` + `modules`: урок `where-to-start`

Как T1384; вид `cards`.

#### T1414. `widgets` + `modules`: урок `count-in-groups`

Как T1384; вид `tree`.

#### T1415. `widgets` + `modules`: урок `figure-counting`

Как T1384; вид `tree`.

#### T1416. `widgets` + `modules`: урок `chance`

Как T1384; вид `tree`.

#### T1417. `widgets` + `modules`: урок `sure-to-get`

Как T1384; вид `cells`.

#### T1418. `widgets` + `modules`: урок `averages`

Как T1384; вид `balance`.

#### T1419. `widgets` + `modules`: урок `percents`

Как T1384; вид `cells`.

#### T1420. `widgets` + `modules`: урок `name-the-unknown`

Как T1384; вид `expr`.

#### T1421. `widgets` + `modules`: урок `motion`

Как T1384; вид `moves`.

#### T1422. `widgets` + `modules`: урок `chases`

Как T1384; вид `moves`.

#### T1423. `widgets` + `modules`: урок `work-rate`

Как T1384; вид `bars`.

#### T1424. Стенд: обход 6 класса на двух языках, правка найденного

- **Цель:** ребёнок 6 класса подключает курс и проходит задачи и уроки на двух языках.
- **Сделать:** `xrepo serve e67 --ai`, до $2 на сессию; один замороженный стенд, восемь агентов по пяти темам, каждый под своим тестовым счётом: страница модуля, карта навыков с 40 узлами, задача каждого типа, ловушки, подсказки, решения, узкий экран, условие в 130 слов, `1,5`, `−3` и варианты с причиной на листе; каждый урок — один раз; два старых урока каждого тронутого вида. Найденное — правкой или строкой долга.
- **Не вышло:** ошибка в ключе останавливает тему до правки; не исправлено — тема не выпускается.
- **Как проверить:** отчёт обхода; ключи пересчитаны вручную; проверки тронутых.
- **Разделы:** `prompt-walk.md` набора; T1305 — образец.

#### T1425. Закрытие эпика: гейт, отгрузка, деплой, учёт, замер

- **Цель:** 6 класс — в проде, эпик в архиве.
- **Сделать:** подпись всех коммитов ветки; SonarCloud и CodeQL — по диффу до отгрузки; гейт всех тронутых; `just xrepo ship e67 --spec first`: `spec` → `picture-kit`, `widgets`, `canvas` → `modules` → `api` → `app` → `infra`; деплой; проверка прода; учёт вторым pull request `spec` из ветки `e67-close`; архив эпика; замер — строка measurements 1.9; входящие; закрытая страница с макетами и задачами для автора; отчёт с расходом: потолка нет, ждали около $3 400.
- **Решено автором (2027-01-01):** всё это — без нового вопроса, и один повтор деплоя, который упал от временного сбоя чужого сервера. Второй сбой или другая причина — остановка и вопрос автору.
- **Срок:** если Д33 `tutor` не закрыт, `tutor` после 2027-01-17 не выпускается: `api` берёт его готовый выпуск.
- **Не делать:** тема или урок без зелёных ворот не выпускаются; рабочие папки e67 удаляет автор или следующий эпик с его слова.
- **Как проверить:** Deploy зелёный, `site-check`, `/health` — 200, новые версии `api` и `modules` в журнале.
- **Разделы:** RUN.md, Epics; README оркестратора, раздел о `xrepo`; T1306 — образец.
