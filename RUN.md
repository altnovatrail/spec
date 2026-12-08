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

## Table 1. Current epic — E40

The last done epic is E44, [docs/plan/E44.md](docs/plan/E44.md). Done tasks of E40 — [docs/plan/E40.md](docs/plan/E40.md).

## E40. The interactive lesson on the sheet

**Результат** — урок макета [draft/interactive-lesson/](draft/interactive-lesson/README.md), тема `attributes` модуля `olympiad-tasks-1`, построен и выпущен: шесть этапов — Загадка, Ключ, Развилка, Сам, Узнай, Шкатулка; рассуждение рисуется пером и читается на «Проверить» программой на устройстве, сразу и без ИИ; одиночный выбор — касание; каждый сложный компонент — вид `cards` из `widgets`, одной панелью на листе, его ручки — инструменты MCP. С первой частью E5, чтобы `widgets` строил вид `cards` своим эпиком, не дожидаясь остального:
- **до тега `spec`** (T547–T549): решения урока на листе; `widget-protocol/` 1.1 со схемой ручек; вид `cards` в карточке `widgets`; форма ключа сцены; строка «вид `cards`» для `widgets`; тег `spec`;
- **после тега**: формат 0.7 с векторами чтения отметок, макет урока, `module-kit`, `modules`, `canvas`, `api` и `tutor`, `app`; выпуск — по слову автора.

**Основа** — на 2026-12-04: строка E40 таблицы 2 и бриф `draft/interactive-lesson/README.md` (решения автора в макете: отметки читает программа на устройстве, ИИ — только то, у чего нет места; каждый сложный компонент — вид виджета с ручками MCP, одна панель); R05, R148, R181, R184–R188; строка E5; строки `widgets` В3, В8, В9, В15 (таблица 5); `widgets` на `main` f9ee584 — оболочка по протоколу 1.0, виды `cells` и `line` с решателями, векторами, рисунками, бандлами и ручками `show`, `rewind`, `solve`, пакет `@altnovatrail/widgets`, пробный выпуск v0.2.1 без тега, решатель замерен на Android и iPhone — каждая сцена в пределах секунды.

**Выяснилось при разбиении:**
- протокол 1.0 уже несёт сегмент урока в `init` и `view` — шаги, развилки, подсвеченные части — и части с рамками (`common.schema.json`); ручек как схемы в нём нет, только конверт `call` «из ответа наставника»; у `widgets` своя схема ручек `cores/handles.schema.json` — `name`, `description`, `inputSchema`, `class`;
- ключ `cards` — не число ходов: ответ Сам — карточка D, развилки — набор {A, B}; форма ключа «целое или `"unreachable"`» из В15 подходит видам на ядре поиска, не `cards`;
- слот на состоянии виджета (В3) виду `cards` в E40 не нужен: ответ Сам — слот `choice`; сегмент `interactive`, `classes.yaml` и `class` (В8) нужны `modules` и `module-kit`, не виду — они в формате 0.7 после тега;
- формат говорит «проверка закрыта, каждое поле», а чтение отметок на устройстве требует открытых ожидаемых отметок — `marks` открытые данные урока, не закрытая проверка задачи;
- протокол говорит, что вердикт выносит сервер; вердикт шага разбора — на устройстве: слова протокола и R186 уточняются;
- R184 и строка E5 открывают в сегменте `interactive` все классы ручек, и в детском режиме; макет закрывает `solve` ребёнку — решено ниже;
- R185 — уроки пишет `module-pipeline`; строка E40 — первый урок руками;
- ✓ и ✗ в клетке и кружок на карточке — разные места; роли части в протоколе нет;
- перо поверх виджета из чужого источника (iframe) — ни в одном из одиннадцати вопросов брифа;
- в карточке `widgets` «таблица признаков» стоит в виде `logic`.

**Выяснилось при развёртывании (2026-12-08):**
- `widgets` построил `cards` своим эпиком E9 — выпуск v0.3.0, затем E6 — виды уроков 1 класса, выпуск v0.4.0: T554 и T555 выпуска `cards` больше не ждут, `modules` закрепляет выпуск `widgets`, последний к T555;
- решение урока на листе — R189 (T547), шире брифа: один читатель отметок в `canvas` для любого вида, с петлёй вокруг группы мест и чертой в промежутке из урока `patterns`; шаг ждёт отметок, касания или состояния виджета; подсказка шага — вызов ручки класса `show`; слот задачи на состоянии виджета с векторами сцен и привязка ключа-списка — в той же минорной версии формата, что сегмент `interactive`: пункт про В3 выше этим снят;
- `widget-protocol/` 1.2 добавил части `outline` (В33 `widgets`); формат — 0.6, следующая минорная — 0.7;
- T504 и T506 — в `run/TASKS.md`: прогресс урока и уроки на Home берут T556 и T557.

**Решено автором (2026-12-08):** E40 возвращается в таблицу 1; ветка `e40` в каждом репозитории — от `main`, клоны `.epics/e40/<repo>` сделаны: `spec`, `module-kit`, `canvas`, `modules`, `api`, `tutor`, `app`.

**Решено при разбиении (автономно, по рекомендациям брифа; автор может поправить):**
- вопросы брифа 1–11 — по рекомендации: (1) сегмент `interactive`, лист — хозяин виджета, шаги ждут отметок или касания; (2) E40 несёт первую часть протокола с `cards`, E5 доделывает; (3) новая проверка `marks` в той же минорной версии, внутри разбора без свидетельства; (4) задачи Сам — сцены `cards` с ответом-слотом `choice`; (5) слова Пипа — тексты урока под проверкой утечек; (6) `for_adult` с постоянными частями; (7) шкатулка выводится из пройденных уроков, без новых данных; (8) ответы без свидетельства остаются на устройстве; (9) первый урок — руками в `modules`; (10) строка E38 — после E40, в форме этого урока (T549); (11) у разбора нет лестницы подсказок;
- ручки в уроке — как решено R184 и В9: в сегменте `interactive` открыты все классы, и ребёнку — его сцены не задача; на задаче Сам ребёнку — `show` и `rewind`; кнопка `solve` в макете ребёнку не показывается — это интерфейс, не права;
- ключ сцены — форма доказательства её вида: у видов на ядре поиска — целое или `"unreachable"` (В15), у `cards` — отсортированный список ID частей, что отвечают цели; вид объявляет форму в схеме сцены;
- роль места выводится из ожидаемой отметки, полем протокола не становится;
- перо над панелью: панель не берёт указатель пера — лист передаёт виджету только касание без пера; решает задача `canvas`, протокол не меняется;

**Общее для задач:**
- задача через репозитории (R166): одна ветка `e40` в каждом, клоны `.epics/e40/<repo>`; `spec` — ветка `e40` от `main`; каждую задачу выполняет исполнитель оркестратора в контейнере своего репозитория, учёт и коммиты — у сессии эпика;
- `widgets` в E40 не меняется: `cards` выпущен; чего виду не хватит уроку — строка таблицы 3 `widgets`, решается при планировании задачи, что это найдёт;
- интерфейс: без статичных панелей; ничего не прыгает при изменении ширины; каждая загрузка — скелетон; нажатие, что ждёт сервер, — крышка сразу и окно через 0,3 с (R168); вердикт разбора — сразу, без крышки;
- конец задачи — тест, который без правки падает, проверки по правилам репозитория, `xrepo test <repo> --epic e40`, `docs-check` (`docs-check-repo`), `/code-review high` по диффу клона, один раунд.

| Status | ID | Task | Who | Plan | Depends on |
|---|---|---|---|---|---|
| [x] | T547 | `spec`: решение урока на листе, R184, R185, R186 и R05; форма ключа сцены; словарь; карточки `widgets` и `canvas` | Claude, проверяю я | да | — |
| [x] | T548 | `spec`: `widget-protocol/` 1.1 — схема ручек, вызов из данных урока, вердикт разбора на устройстве | Claude, проверяю я | — | — |
| [x] | T549 | `spec`: строки E5 и E38, тег `spec` для `widgets` | я + Claude | — | T548 |
| [x] | T550 | `spec`: формат 0.7, часть 1 — сегмент `interactive`, проверка `marks`, утечки урока | Claude, проверяю я | да | T549 |
| [x] | T608 | `spec`: формат 0.7, часть 2 — `for_adult`, `classes.yaml` и `class`, техника урока для шкатулки | Claude, проверяю я | да | T550 |
| [x] | T609 | `spec`: формат 0.7, часть 3 — задача на виджете: сцена, слот на состоянии, векторы сцен, ключ, сид, 99 пунктов | Claude, проверяю я | да | T608 |
| [ ] | T610 | `spec`: формат 0.7, часть 4 — виджеты в пакете и индексе: пин бандла, `dangerous_bundle`, отзыв; Д260; строка E5 | Claude, проверяю я | — | T609 |
| [ ] | T611 | `modules`, `api`, `infra`, `spec`: удалить модуль `olympiad-math` — папка, переносчик MathTrail и Go, тесты, каталоги прода и стенда, документы | Claude, проверяю я | — | — |
| [ ] | T551 | `spec`: векторы чтения отметок — штрихи и места на входе, отметки на выходе | Claude, проверяю я | — | T550 |
| [ ] | T552 | `spec`: урок в `draft/mockup/` — состояния шести этапов, конец, телефон | Claude, проверяю я | да | T550, T608 |
| [ ] | T553 | `module-kit`: сцены и шаги урока — проверка, правила, открытый вид; проверка утечек; `marks` | Claude, проверяю я | да | T551, T610 |
| [ ] | T554 | `canvas`: хозяин виджета на листе, чтение отметок по векторам, кольца вердикта, контур `show` | Claude, проверяю я | да | T551, T610 |
| [ ] | T555 | `modules`: `lessons/attributes.yaml` руками, сцены `cards`, четыре задачи Сам, `for_adult`, памятка; минорный выпуск | я + Claude | да | T553 |
| [ ] | T556 | `api` и `tutor`: урок с виджетом — открытый вид, прогресс, ручки `cards` в уроке по правам режима | Claude, проверяю я | да | T555 |
| [ ] | T557 | `app`: экран урока — этапы, панель Пипа, вердикты, подсказки, Сам, Шкатулка, конец; уроки открыты на Home | Claude, проверяю я | да | T552, T554, T556 |
| [ ] | T558 | `spec`: карточки, словарь, privacy и DPIA — по тому, что вышло | Claude | — | T557 |
| [ ] | T559 | Закрытие E40: стенд, урок с ребёнком, гейт, архив, замер, входящие; выпуск — по слову автора | я + Claude | — | T558 |

#### T610. `spec`: формат 0.7, часть 4 — виджеты в пакете и индексе: пин бандла, `dangerous_bundle`, отзыв; Д260; строка E5

- **Цель:** пакет модуля закрепляет бандл вида, а индекс модулей отзывает опасный бандл во всех версиях, что его несут.
- **Сделать:** по R63 и R188 — пин бандла пакетом с файлом бандла и ручками; причина отзыва `dangerous_bundle`; дайджесты бандлов в записи индекса и правило, что отзыв бандла отзывает каждую версию модуля с ним; векторы пакетов и индексов, `format-check`, типы; абзац 0.7 в разделе версий формата — что она добавила; Д260 — фраза о стартовой полосе; Д346 — числа JSON вида, что не пишет канонический текст, — правилом или схемой сцены вида; строка E5 в `run/EPICS.md` — что взято в 0.7.
- **Как проверить:** `just format-check`, `format-check-test`, `types`, затем `types-check`, `docs-check`.
- **Разделы:** `format/README.md` — версии, пакет, индекс модулей, полосы, канонический текст; R63, R188; Д260, Д346; строка E5.

#### T611. `modules`, `api`, `infra`, `spec`: удалить модуль `olympiad-math`

- **Цель:** модуля «Olympiad mathematics, grades 1–6», `novatrail/olympiad-math`, больше нет ни в `modules`, ни в каталогах; олимпиадную математику ведёт курс Olympiad tasks. Выпущенные версии остаются в релизах и накопительном индексе, ни одна не отзывается — как с `grade-3-math`, R15 `modules`.
- **Почему:** модуль больше не нужен, его заменяет курс Olympiad tasks; продуктом никто не пользуется. Задачи и картинки курсу не нужны: курс пишет задачи заново по идеям тем, картинки рисует `picture-kit`; со старыми задачами его сверяла только проверка повторов, а она сверяет и с MathTrail, откуда они перенесены.
- **Решено автором (2026-12-08):**
  - каталог: индекс накопительный, и без списка модулей развёртывания версия 0.6.0 осталась бы текущей — модуль убирают списки: прод — `api_catalog_modules` в `infra`, стенд и `api dev` — список по умолчанию в `api`; новой отметки индекса нет;
  - переносчик MathTrail `tools/port/` уходит вместе с Go из `modules`: `go.mod`, задание Go в CI, CodeQL для Go, вид `go` девконтейнера; пять обязательных проверок Go в правилах ветки `main` `modules` убирает сессия через `gh api` перед мержем, с подтверждением автора.
- **Сделать:**
  - `modules`: удалить `modules/olympiad-math/`, `tools/port/`, `go.mod`, `go.sum`, `.devcontainer/gopls/`, `.claude/rules/port.md`; рецепты `port`, `lesson-pictures`, `template-pictures`, `port-survey`, `ci-*` Go и их шаги CI; тесты, что держатся только на модуле или переносчике, остальные — на другие модули; упоминания в `sources/`, `tools/tasks/prompts/`, комментариях `olympiad-tasks-1`; документы — новое решение в decisions.md по образцу R15, architecture, CLAUDE.md, README, правила `.claude/rules/`;
  - `api`: `internal/learning/release_test.go` и `scripts/dev.sh` — на модули курса; список модулей по умолчанию для `dev` и `dev-app`, если `dev.env` его не задаёт; документы;
  - `infra`: убрать модуль из `api_catalog_modules` в `tofu/production.auto.tfvars`, пример в SELF-HOSTING.md;
  - `spec`: строка `modules` в `docs/repositories.md` и где модуль назван модулем первого приложения или первого среза в `docs/`.
- **Не делать:** `sim`, `engine`, `tutor`, `app`, `canvas`, `skill-map`, `learner-model`, `widgets` — там имя только в тестовых данных и копиях старых релизов; примеры и векторы `format/` и `export/` — синтетические; архивы `docs/plan/` и замеры.
- **Как проверить:** `modules` — `just modules-check`, `just test`, `just tasks-test`, `just tasks-lint`, `docs-check-repo`; `api` — `go test ./...`, `just lint`, `just dev-check`; `infra` — `tofu test`, `just test`; `spec` — `docs-check`; `grep -rn olympiad-math` вне архивов, замеров, примеров и данных тестов пуст.
- **Разделы:** R15 `modules`; `api` architecture — список модулей развёртывания; карточка `modules` в `docs/architecture.md`.

#### T551. `spec`: векторы чтения отметок — штрихи и места на входе, отметки на выходе

- **Цель:** `canvas` читает отметки одинаково на любом устройстве, и это держат векторы.
- **Сделать:** векторы `format/vectors/` — штрихи и места (части и слова) на входе, отметки на выходе: петля, обвод, зачёркивание, подчёркивание, ✓ и ✗ в клетке, петля вокруг группы мест, черта в промежутке, последняя петля — ответ; правила R189 и `readSheet` макета; ✓ двумя штрихами — граница, решают векторы из настоящих детских штрихов (синтетических — по образцу примеров `tutor`); схема вектора.
- **Как проверить:** `just format-check`; векторы проходит эталонная реализация в тесте `spec`.
- **Разделы:** бриф — «How the sheet is read»; R189.

#### T552. `spec`: урок в `draft/mockup/` — состояния шести этапов, конец, телефон

- **Цель:** автор одобряет вид урока до `app`.
- **Сделать:** состояния урока в `draft/mockup/` из макета брифа — шесть этапов, верно и пока нет, подсказка с `show`, Сам, Шкатулка, конец, «Приёмы», «Для взрослого», телефон 390; без «макетных» кнопок брифа; README макета; `just mockup-test`.
- **Мой шаг:** одобрение скриншотов.
- **Разделы:** `draft/interactive-lesson/`; R148.

#### T553. `module-kit`: сцены и шаги урока — проверка, правила, открытый вид; проверка утечек; `marks`

- **Цель:** `modules` собирает урок с виджетом, и гейт его проверяет.
- **Сделать:** формат 0.7 в библиотеке — сегмент `interactive`, `classes.yaml`, `class`, `marks`, `for_adult`; правила гейта по решателю вида из выпуска `widgets`; открытый вид урока; проверка утечек по новым текстам; векторы формата.
- **Как проверить:** тесты `module-kit`, векторы `spec`.

#### T554. `canvas`: хозяин виджета на листе, чтение отметок по векторам, кольца вердикта, контур `show`

- **Цель:** на листе урока стоит виджет одной панелью, перо рисует поверх, отметки читаются сразу.
- **Сделать:** хозяин по протоколу 1.1 под калькой; части виджета — места; касание без пера уходит виджету, перо остаётся листу; чтение отметок по векторам T551; кольца «Пока нет»; контур `show` «Пип показывает»; новый штрих снимает кольца.
- **Как проверить:** тесты `canvas` на векторах, три движка.

#### T555. `modules`: `lessons/attributes.yaml` руками, сцены `cards`, четыре задачи Сам, `for_adult`, памятка; минорный выпуск

- **Цель:** эталонный урок темы `attributes`.
- **Сделать:** урок по макету брифа руками; сцены `cards` с ключами, которые доказывает решатель; четыре задачи Сам — сцены `cards`, ответ `choice`, ловушки и приёмы; `for_adult` и памятка модуля; пин выпуска `widgets`; минорный выпуск; `modules.json` `api` — в T556.
- **Мой шаг:** читаю урок.

#### T556. `api` и `tutor`: урок с виджетом — открытый вид, прогресс, ручки `cards` в уроке по правам режима

- **Цель:** `app` получает урок и его задачи, наставник вызывает ручки `cards`.
- **Сделать:** `api` — открытый вид урока с сегментом `interactive`; открытый вид каталога классов и памятки модуля, раз на пакет, — rpc рядом с `GetTechniques` в `contracts/` `spec`, которого T608 не дала; попытки задач Сам как сейчас, прогресс урока (T504), пин модуля; `contracts/` — сид виджета в попытке задачи на виджете (`StartAttempt`) и состояние виджета в ответе слота `widget` (`Submit`), по формату 0.7; `tutor` — ручки `cards` среди инструментов в уроке по правам детского режима; без новых данных ребёнка (R189).
- **Как проверить:** тесты, `xrepo test`; privacy — ничего нового не уходит.

#### T557. `app`: экран урока — этапы, панель Пипа, вердикты, подсказки, Сам, Шкатулка, конец; уроки открыты на Home

- **Цель:** урок проходится на iPad и телефоне, как в одобренном макете.
- **Сделать:** по состояниям T552; `mockup-compare`; T506 — уроки на Home.
- **Как проверить:** тесты, `mockup-compare` полностью, стенд с проходом по ширине.

#### T558. `spec`: карточки, словарь, privacy и DPIA — по тому, что вышло

- **Цель:** документы `spec` описывают урок, как он вышел.
- **Сделать:** карточки `app`, `canvas`, `widgets`, `module-kit`, `modules`, `api`, `tutor`; словарь; privacy и DPIA — если что-то разошлось; README макета.
- **Как проверить:** `just docs-check`; `just mockup-test`.

#### T559. Закрытие E40: стенд, урок с ребёнком, гейт, архив, замер, входящие; выпуск — по слову автора

- **Цель:** E40 закрыт.
- **Сделать:** стенд `--ai`, проход урока на iPad и телефоне; гейт `xrepo gate --epic e40`; архив `docs/plan/E40.md`; замер строкой measurements; `just inbox`; заметки о выпуске.
- **Мой шаг:** урок с ребёнком; слово на выпуск.
- **Не делать:** выпуск и деплой без слова автора.
