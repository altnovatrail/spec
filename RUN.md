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

**Эпик E56, открытые вопросы и техдолг.** Сверка T902 прочла 496 строк — таблицы 3 и 4 всех 15 репозиториев, задачи вне эпика, реестры О-, П-, Т-: закрыто 102, в задачи 170, вопросов автору 56, руками автора 30, на деньги 18, ждут 120; место каждой, закрытия с доказательствами, вопросы и списки автору — в [архиве эпика](docs/plan/E56.md), «Сверка T902». Эпик получает ответы автора и делает то, что можно сделать сейчас: то, что видит ребёнок, — первым, затем отгрузка и проверки, затем долги репозиториев.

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
- ответы автора T903 (2026-12-22) вписаны в тела задач, весь список — в [архиве эпика](docs/plan/E56.md), «Ответы автора»; T903 добавила T427, T946 и T947;
- долги и вопросы других репозиториев — около 200 строк долга в их `run/DEBT.md` и строки их `run/QUESTIONS.md` — берёт задача своего репозитория; строку, и закрытую сверкой тоже, удаляет она же, в таблице того репозитория;
- T902 разделила задачи больше одного ревью и добавила T917–T945; строки таблицы 1 — в порядке: ответы, задачи со сроком, что видит ребёнок, отгрузка и проверки, документы, репозитории;
- сроки: T293 `widgets` в T923 — до 2027-01-04, платный прогон T935 и деплой после него — до 2027-01-17, новый ключ Anthropic — до 2027-01-31;
- формат и выгрузка меняются в одной новой линии `spec` — T906 и T907 вместе, один выпуск, один переход модулей;
- номер с именем репозитория, «Д17 `tutor`», — строка его `run/`; без имени — строка `spec`; «COORDINATION 2.8» — строка «Порядка».

**Общее для задач:**
- задача через репозитории (R166): ветка `e56`, клоны — `xrepo up e56 <репозитории>`; учёт — в клоне `spec`; `/workspaces/spec` после каждого push — `git pull --ff-only`;
- одна задача — один коммит `-s` в каждом тронутом репозитории, учёт задачи в том же коммите `spec`; закрытая строка удаляется, «Сделано» её называет;
- pull request, выпуски и деплой — только T915;
- отчёт задачи кончается промптом следующей сессии.

| Status | ID | Task | Who | Plan | Depends on |
|---|---|---|---|---|---|
| [x] | T902 | `spec`: сверка таблицы 4, задач вне эпика и открытых вопросов с кодом репозиториев | Claude, проверяю я | — | — |
| [x] | T903 | Ответы автора: таблица 3 и реестры О-, П-, Т- | я + Claude | да | T902 |
| [ ] | T904 | `api`, `app`: задача с пятью числами проверяется нажатием, когда лист читать нельзя | Claude, проверяю я | да | T903 |
| [ ] | T905 | `api`: вводная фраза перед «случаем попроще» | Claude | — | T903 |
| [ ] | T923 | `spec`, `widgets`: замер токенов — порог, бюджеты, дорогие сессии | Claude | да | T902 |
| [ ] | T934 | `tutor`: подготовка платного прогона — наборы и правила допуска | Claude | да | T903 |
| [ ] | T935 | `tutor`: платный прогон семи записей допуска — до 2027-01-17 | я + Claude | — | T934 |
| [ ] | T919 | `spec`: проверка формата, тесты и мёртвый код макета | Claude | — | T902 |
| [ ] | T906 | `spec`, `canvas`, `module-kit`, `modules`: цель касания на телефоне — новая версия формата | Claude | да | T903, T919 |
| [ ] | T946 | Тетрадь и шаги решения уходят из формата: `spec`, `module-kit`, `api`, `canvas`, `tutor` | Claude | да | T906 |
| [ ] | T907 | `spec`, `api`: следующая версия выгрузки — деактивация и взрослый режим | Claude | да | T903 |
| [ ] | T917 | `app`: выгрузка данных профиля и учётной записи | Claude, проверяю я | да | T907 |
| [ ] | T925 | `app`, `api`, `spec`: экран задачи и урока — что мешает ребёнку | Claude | да | T903 |
| [ ] | T910 | `app`: главная, предметы, вход взрослого и мелочи оболочки | Claude | — | T903 |
| [ ] | T929 | `app`, `api`: подросток сам решает о своих данных | Claude, проверяю я | да | T903, T917 |
| [ ] | T930 | `app`: работы ученика на сервере | Claude, проверяю я | да | T917 |
| [ ] | T931 | `app`: портрет ребёнка и конец его цели | Claude, проверяю я | да | T903 |
| [ ] | T947 | `app`: попытки ребёнка для взрослого — в Настройках, за PIN | Claude, проверяю я | да | T907, T917, T924 |
| [ ] | T932 | `spec`, `app`: телефон доверия страны ребёнка в «Помощи» | Claude, проверяю я | да | T903 |
| [ ] | T914 | `widgets`, `app`, `modules`: варианты один раз, касания, части видов | Claude | да | T903 |
| [ ] | T938 | `picture-kit`, `modules`: картинки — рёбра, подписи, варианты; один просмотр | Claude, проверяю я | да | T903 |
| [ ] | T939 | `canvas`: ошибки ввода и страница образцов | Claude | да | T903, T906, T946 |
| [ ] | T908 | `spec`: долги `xrepo` — гейт, пины, отгрузка | Claude | да | T902 |
| [ ] | T918 | `spec`: гейт на сборках `module-kit` и `canvas` из клонов эпика | Claude | да | T908 |
| [ ] | T926 | `app`: сравнение с макетом — время в CI и что оно не держит | Claude | — | T902 |
| [ ] | T927 | `app`: проход `just walk` по уроку этапами и настоящему `api` | Claude | — | T902 |
| [ ] | T928 | `app`: урок этапами сходится с макетом | Claude | да | T903, T926 |
| [ ] | T909 | `spec`: `docs-check`, шаблон, отставшие тексты | Claude | — | T902 |
| [ ] | T920 | `spec`: брифы уроков говорят то, что на экране | Claude | — | T902 |
| [ ] | T921 | `spec`: метка «В реестр spec» — по-английски | Claude | — | T902 |
| [ ] | T922 | `spec`: записи `sources` для внешних фактов | Claude | — | T902 |
| [ ] | T924 | `spec`, `app`: юридические тексты говорят то, что делает платформа | Claude, проверяю я | да | T903 |
| [ ] | T911 | `api`: мёртвая схема одной миграцией, тесты | Claude | — | T902 |
| [ ] | T933 | `api`, `app`, `spec`: отказы контракта и открытые попытки страницы | Claude | да | T903 |
| [ ] | T912 | `tutor`: версия формата, пины, остановка каскада | Claude | — | T906, T946 |
| [ ] | T913 | `engine`, `learner-model`, `sim`: «освоено» в `engine`, пины, тексты | Claude | — | T902 |
| [ ] | T936 | `sim`: «освоено» по всем решённым задачам и справедливость по нему | Claude | да | T913 |
| [ ] | T937 | `sim`: цель кончается так же, как на платформе | Claude | да | T936 |
| [ ] | T916 | `infra`, `skill-map`: их долги, что можно сделать сейчас | Claude | — | T903 |
| [ ] | T942 | `infra`: порядок при утечке и ответы на запросы о данных | Claude, проверяю я | да | T903 |
| [ ] | T943 | `.github` и его вызывающие: проверки браузеров, путь Dockerfile, журнал | Claude | да | T902 |
| [ ] | T940 | `canvas`: журнал решений и архитектура — по коду | Claude | да | T939 |
| [ ] | T941 | `modules`: задание CI на общем действии, журнал без хроники | Claude | да | T938 |
| [ ] | T944 | `tutor`, `app`: архитектура разделена по темам | Claude | — | T902 |
| [ ] | T945 | Девять репозиториев: значок OpenSSF Best Practices | я + Claude | — | T903 |
| [ ] | T427 | «Живой модуль»: анализ требований и серия эпиков | Claude, проверяю я | да | T903 |
| [ ] | T915 | Закрытие эпика: гейт, отгрузка, деплой, учёт, замер | я + Claude | — | T427, T904–T914, T916–T947 |

#### T904. `api`, `app`: задача с пятью числами проверяется нажатием, когда лист читать нельзя

- **Цель:** ребёнок до 13 лет без ИИ решает весь курс: в темах `digits`, `figure-counting`, `shape-sums`, `ages` и `posts-and-gaps` 2 класса у него есть задачи.
- **Почему:** ответ автора — нажатие на одно из пяти чисел: `api` даёт такому ребёнку только задачи `choice`; нажатие откроет 394 задачи 2 класса и 316 задач 1 класса.
- **Сделать:** `api` — задача с ответом-числом и пятью вариантами допускается к выдаче и проверяется по нажатому варианту, когда чтение листа не допущено; вердикт и ловушки — программой, как сейчас; `app` — кнопки вариантов принимают ответ в этом случае; `contracts/` — только если нынешнего поля выбора не хватает; документы и глоссарий, где сказано, что такую задачу пишут; Д76 `app` — кнопки подсказок, которые такому ребёнку не помогают; Д312 — экран говорит, почему у навыка нет задач; О-25, ответ автора — выключатель «отвечать нажатием» в профиле, его ставит взрослый: новое поле профиля, `docs/privacy.md` и DPIA.
- **Решить при планировании:** откуда `app` узнаёт, что задача решается нажатием; что с задачей, начатой до смены допуска; считает ли модель знаний нажатие из пяти так же, как `choice`.
- **Риски:** открывает детям больше задач — пересмотреть DPIA (R129).
- **Как проверить:** тесты `api` и `app`; стенд, профиль до 13 лет без ИИ: пять тем не пусты, верный и неверный ответ, подсказки.
- **Разделы:** Д312; Д76 `app`; О-25; `docs/privacy.md`; `docs/dpia.md`; `docs/architecture.md` — карточки `api`, `app`; `admission/`.

#### T905. `api`: вводная фраза перед «случаем попроще»

- **Цель:** третья подсказка без слов модели не читается как описание картинки задачи.
- **Почему:** ответ автора: в 2 классе около 300 из 725 таких текстов говорят о вещах самой задачи с другими числами — рядом с рисунком в 18 листьев «У Руми 6 листьев».
- **Сделать:** `api` ставит перед `simpler_case` фразу на языке профиля — «Сначала попробуй похожую задачу попроще:» и её английскую пару — для всех модулей; озвучивание читает её вместе с текстом; правило «говори о других людях и вещах» — в подсказке автора `modules`, если его там ещё нет.
- **Как проверить:** тесты `api` на двух языках; стенд — третья подсказка без ИИ в задаче 2 класса.
- **Разделы:** `docs/architecture.md` — карточка `api`; `modules` — `tools/tasks/prompts/write.md`.

#### T923. `spec`, `widgets`: замер токенов — порог, бюджеты, дорогие сессии

- **Цель:** порог анализа видит задачи в субагентах, а поднятые пределы имеют причину; до замера эпика в T915.
- **Сделать:**
  - T293 `widgets` — первым, до 2027-01-04: журналы его E6 Claude Code хранит 30 дней;
  - T545 с В18 `widgets` — субагенты в `tokens-report` и пороге; T240 — все подъёмы пределов `spec` после 2026-11-18;
  - Д270, Д275 — измерить, если журналы целы, иначе удалить с причиной.
- **Как проверить:** тесты `tokens-report`, `just docs-check`.
- **Разделы:** T240, T545; Д270, Д275; `docs/measurements.md`, первый раздел.

#### T934. `tutor`: подготовка платного прогона — наборы и правила допуска

- **Цель:** прогон, который подтвердит семь записей допуска до 2027-01-17, можно запустить одной командой.
- **Сделать:**
  - наборы и правила допуска, которых нет: поиск задач — Д21 `tutor`, условие и проверка — Д22 `tutor`, слова к бумаге — Д24 `tutor`, рисунок — Д26 `tutor`; дробь столбиком — Д18 `tutor`;
  - Д23 `tutor` — прогон всей цепочкой; Д325 — `-stub` в журнале и отказ правил; Д340 — письма набора без противоречий;
  - промпт до прогона: Д28 `tutor` — строка о сочинениях; Д302 — причина «не читается» и напечатанный ответ, который не утечка;
  - больше одного ревью: бумага — первым коммитом, рисунок и письмо — вторым.
- **Решить при планировании:** тетрадь (Д17 `tutor`): T946 убирает её из формата по ответу автора — мерить её (≈ $0,3) или убрать запись `CallWorkbook` до 2027-01-17.
- **Как проверить:** тесты `tutor`; весь прогон — на заглушке, без платных вызовов.
- **Разделы:** Д265, Д280, Д302, Д307, Д325, Д340; Д18, Д21–Д24, Д26, Д28 `tutor`.

#### T935. `tutor`: платный прогон семи записей допуска — до 2027-01-17

- **Цель:** с 2027-01-18 тест допуска `tutor` не краснеет, а каждая запись стоит на прогоне, новом слове автора или убрана.
- **Сделать:**
  - ответ автора — платный прогон, один, по порядку: судья слов (Д29 `tutor`); тетрадь на Haiku (Д17 `tutor`) и дроби; поиск, условие, проверка; слова; рисунок; письмо;
  - записи допуска по отчётам; Д265, Д280, Д307 и Д30 `infra` закрыть;
  - развёртывание с новым `tutor` — до 2027-01-18: если T915 позже, выпуск раньше эпика — вопрос автору.
- **Стоимость:** ≈ $16, потолок $30 — «да» автора есть (2026-12-22); выше потолка — новый вопрос. Необязательные Д300, Д222 и Д337 автор сейчас не берёт.
- **Как проверить:** отчёты прогона; тест допуска на дату после 2027-01-17.
- **Разделы:** Д265, Д280, Д307; Д17, Д29 `tutor`; `admission/`.

#### T919. `spec`: проверка формата, тесты и мёртвый код макета

- **Цель:** проверка формата ловит правила между частями до того, как T906 поменяет формат, а тесты макета не держат CI `spec` двадцать минут.
- **Сделать:**
  - Д347 — какие правила между частями модуля `format-check` не проверяет; первым, до T906;
  - Д371 — тесты макета разбить по устройствам на свои файлы;
  - Д309 — убрать из `Main.dc.html` код старой задачи, до которого не дойти; объяснение и разобранный пример не трогать, номера строк в README макета поправить.
- **Как проверить:** `just format-check`, `just mockup-test`, `just docs-check`; время частей «Tests» в CI — после T915.
- **Разделы:** Д309, Д347, Д371; `.claude/rules/format.md`.

#### T906. `spec`, `canvas`, `module-kit`, `modules`: цель касания на телефоне — новая версия формата

- **Цель:** касание на шаге урока попадает в цель не меньше 24 px экрана и на телефоне.
- **Почему:** ответ автора, правило на все устройства: 24 единицы бумаги на телефоне — около 11 px, и касание мимо молчит (`alternation` 2 класса).
- **Сделать:** текст формата, векторы касаний и схема — цель 24 единицы бумаги или 24 px экрана, что больше, соседние цели разводит ближайшая середина; новая версия формата в новой линии `spec`; `canvas` — по масштабу листа; `module-kit` читает новую версию; `modules` — переход всех модулей; T507 с В11 `widgets` — векторы случайности в npm-пакете той же линией; Д264 с Д22 `module-kit` — вектор вердикта по одному чтению; В37 `module-kit` — подтверждён автором, строку убрать.
- **Не делать:** тетрадь и шаги решения — T946; запятая в дробях (Д375) и ссылка на навык младшего класса (Д376) решены, но делаются позже.
- **Решить при планировании:** как вектор несёт масштаб; что со старыми копиями в `canvas` (Д5 `canvas`); меняет ли это проверки `lesson.step-places` и границы для видов `cells` и `line`.
- **Как проверить:** `just format-check`, `just types-check`, `just docs-check`; тесты `canvas`; стенд на 390 px и на ширине iPad — уроки `alternation`, `posts-and-gaps`, `patterns`.
- **Разделы:** Д264; Д22, В37 `module-kit`; [текст формата](format/README.md); T507; `.claude/rules/format.md`.

#### T946. Тетрадь и шаги решения уходят из формата: `spec`, `module-kit`, `api`, `canvas`, `tutor`

- **Цель:** формат не держит вида `workbook` и файла `solving-steps.yaml`, которые никто не рисует и не ведёт.
- **Почему:** ответ автора (2026-12-22): все читатели формата и так переходят на новую версию в T906, второй раз не придётся.
- **Сделать:** новая версия формата той же линией, что T906: текст, схемы, примеры, `page.yaml`, векторы страниц и клеток, типы; `module-kit`, `api`, `canvas` (около 81 файла) и `tutor` (около 90) — убрать чтение, код и тесты; `contracts/` — `WorkbookWork`, клетки протокола eval и их векторы: что `buf` не даёт удалить, пометить «No longer used»; решения журнала и документы, что ещё описывают тетрадь.
- **Решить при планировании:** делить ли по репозиториям — вместе больше одного ревью; что с записью допуска `CallWorkbook` у `tutor` и её прогоном в T935: если тетрадь уходит, мерить её незачем; остаются ли измерения тетради в `docs/measurements.md` записями.
- **Как проверить:** `just format-check`, `just types-check`, `just contracts-check`, `just docs-check`; тесты четырёх репозиториев; `just modules-check` на клоне `modules`.
- **Разделы:** R41, R51, R57, R175; [текст формата](format/README.md); `.claude/rules/format.md`, `.claude/rules/contracts.md`.

#### T907. `spec`, `api`: следующая версия выгрузки — деактивация и взрослый режим

- **Цель:** владелец видит в выгрузке всё, что `api` о нём хранит: когда деактивированы учётная запись и профиль, когда их удалят, и на какой попытке действовал взрослый режим; прогресс помечает такую попытку.
- **Почему:** ответ автора на В92 — обе даты, деактивации и удаления; T377 — ответ автора на В89 и В90 `api`.
- **Сделать:** T377 — по сверке не сделано ничего: снять пять мёртвых полей, добавить время взрослого режима попытки; новая версия части `export/`: текст, схемы, примеры, векторы, типы; флаг попытки в `AttemptRecord`; `api` пишет; `app` читает и помечает попытку в T917; Д302 — слова «Проверить» в жалобах и рамка задания в выгрузке; Д54 `api` — язык, на котором ученик читал задачу, если дёшево; закрытые этим В89, В90, В92 `api` — удалить.
- **Как проверить:** проверки частей `export/`, `contracts/`, `types/` по их правилам; тесты `api`; выгрузка со стенда читается проверкой `spec`.
- **Разделы:** Д54, В89, В90, В92 `api`; T377; Д302; `docs/privacy.md`; [`export/`](export/README.md); `.claude/rules/export.md`.

#### T917. `app`: выгрузка данных профиля и учётной записи

- **Цель:** взрослый сохраняет из `app` архив со всем, что платформа хранит о профиле или учётной записи; сейчас экрана выгрузки нет вовсе.
- **Сделать:**
  - Д180 и Д233 — архив по части `export/`: `manifest.json`, `api.zip` байт в байт, данные устройства, страницы с бумаги, работы по одной через `GetWork`, перезапуск при смене; сразу на новой версии T907;
  - Д302, рамка задания — `app` хранит её у страницы: после перезагрузки «Проверить» уходит без правила над задачей; это видит ребёнок, начать с неё;
  - Д72 `app` — сохранить копию предлагают перед удалением и деактивацией;
  - пометка попытки взрослого режима — T947: экрана попыток сейчас нет.
- **Как проверить:** тесты `app`; архив со стенда читается проверкой `spec`; макет экрана одобрен.
- **Разделы:** Д180, Д233, Д302; Д72 `app`; [`export/`](export/README.md); `docs/privacy.md`.

#### T925. `app`, `api`, `spec`: экран задачи и урока — что мешает ребёнку

- **Цель:** на телефоне и iPad условие, варианты и подсказка видны целиком, а сделанное не пропадает.
- **Сделать:**
  - плашка наставника в уроке: Д70 `app` — закрывает варианты на телефоне, Д79 `app` — конец первой строки на iPad, Д81 `app` — вариант развилки выглядит обрезанным;
  - Д69 `app` — «Сам» на виджете теряет сделанное после перезагрузки; Д80 `app` — «Сам», закрытая на другом устройстве, застревает;
  - Д75 `app` — панель закрывает задачу, а верный ответ уводит её с экрана;
  - Д323 — у пилюли навыка нет состояния сбоя (`SkillPill`); Д77 `app` — пилюля назвала не ту задачу, варианты мельче 30 px;
  - Д356 — «of 3» у лестницы из двух: поле контракта, `api`, `app`;
  - ответы автора: Д46 `api` — на четвёртой ошибке ребёнка закрытая панель открывается сама, с последней подсказкой и предложением позвать взрослого, `api` отдаёт слова третьей ступени; штрихи взрослого режима уходят к ИИ без порядка и направления, под номерами запроса, — `app`, комментарий `SheetStroke` в `contracts/`, `docs/privacy.md`, DPIA; строки «наставник — ИИ» на панели не будет, справки ребёнка достаточно.
- **Как проверить:** тесты `app`; стенд на 390 px и на ширине iPad; что не воспроизвелось — остаётся в строке.
- **Разделы:** Д323, Д356; Д69, Д70, Д75, Д77, Д79, Д80, Д81 `app`; Д46 `api`; R82, R174; `docs/dpia.md`, риск 25.

#### T910. `app`: главная, предметы, вход взрослого и мелочи оболочки

- **Цель:** экраны вокруг задачи не держат известных мелких сбоев, а взрослый режим закрыт настоящим PIN.
- **Сделать:**
  - PIN: Д305 — взрослый режим по PIN учётной записи, а не 5555; Д78 `app` — взрослый без заданного PIN не попадает в свой профиль;
  - Д324 — накрытие у «Connect» карты навыков; Д336 — колокольчик и двойной `GetAccount`; Д62 `app` — с главной сразу к классу; Д63 `app` — чему учит модуль;
  - Д221 — отозвать связь с Google после удаления учётной записи: меняет `csp.json`; Д310 — «Доступность» о мелких вариантах; Д71 `app` — предел времени теста;
  - ответы автора: Д46 `app` — страница о безопасности открывается строкой в «Помощи» меню профиля; Д57 `app` — лицензия в «Информации» страницы модуля ведёт на полный текст; В64 `app` — запрос Google, который блокирует наша защита, проверка сайта считает нормой во всех браузерах; Д44 `app` — оставить как есть, закрыть; T94 `app` — закрыть, в таблице и в `run/TASKS.md`;
  - убрать закрытые строки `app`: Д39, Д42 (и запись 2.7 его `sources`), Д55, В71, В72, В76.
- **Как проверить:** тесты `app`, `mockup-compare`; стенд.
- **Разделы:** Д221, Д305, Д310, Д324, Д336; Д44, Д46, Д57, Д62, Д63, Д71, Д78, В64 `app`; [макет](draft/mockup/README.md).

#### T929. `app`, `api`: подросток сам решает о своих данных

- **Цель:** ребёнок и подросток видят свой текст, а подросток, который сам даёт согласие, решает о хранении работ.
- **Сделать:**
  - Д168 — `child-notice` и `teen-notice` на экране ученика, для ребёнка — голосом; переключатель хранения — в профиле подростка;
  - Д183 — выгрузка перед отзывом согласия, `SetWorkStorage` подростком; «Сообщить о проблеме» остаётся только у взрослого — ответ автора;
  - Д201 — отдельный экран согласия на необязательное: отказ заметнее, повторно не спрашивать год; нужна ли запись в `api`, решить при планировании;
  - Д204 — подросток подтверждает или отзывает то, что включил взрослый.
- **Как проверить:** макет одобрен; тесты `app`; стенд — профили 10, 13 и 16 лет.
- **Разделы:** Д168, Д183, Д201, Д204; `docs/privacy.md`, `docs/dpia.md`.

#### T930. `app`: работы ученика на сервере

- **Цель:** взрослый видит и стирает сохранённые работы, а начатая работа открывается на другом устройстве.
- **Сделать:**
  - Д26 и Д36 `app` — список работ, удаление одной, честная отметка «на сервере»; методы `api` готовы; сначала макет;
  - Д27 `app` — `GetWork` при открытии начатой работы на другом устройстве; если вместе больше ревью — отдельным коммитом.
- **Как проверить:** тесты `app`; стенд — два браузера с одним профилем.
- **Разделы:** Д26, Д27, Д36 `app`; `docs/privacy.md`.

#### T931. `app`: портрет ребёнка и конец его цели

- **Цель:** в профиле ребёнка есть письмо портрета, которое обещают документы, а взрослый узнаёт, что цель ребёнка закончилась.
- **Сделать:** Д329 — письмо, «Обновить», книги, PIN перед «Здесь что-то не так», строка в колокольчике взрослого; пока ИИ для ребёнка не допущен, экран говорит это словами.
- **Как проверить:** макет одобрен; тесты `app`; стенд — ребёнок с целью.
- **Разделы:** Д329; `docs/privacy.md`, `docs/dpia.md`.

#### T947. `app`: попытки ребёнка для взрослого — в Настройках, за PIN

- **Цель:** взрослый видит, что ребёнок решал, почему ему дали эти задачи и какие ошибки повторяются.
- **Почему:** ответ автора на Д56 `app` (2026-12-22): на странице ребёнка в Настройках, за PIN.
- **Сделать:** сначала состояние макета на одобрение автору; затем `app` — попытки, причины выбора задач, повторяющиеся ошибки, пометка попытки взрослого режима по флагу T907; поправка уровня — когда тексты T924 в силе; DPIA — мера 7 и родительский контроль снова на экране.
- **Решить при планировании:** хватает ли нынешних методов `api`; если вместе больше одного ревью, поправка уровня — своим коммитом.
- **Как проверить:** макет одобрен; тесты `app`, `mockup-compare`; стенд — профиль ребёнка с попытками.
- **Разделы:** Д56 `app`; T377; Д259; `docs/privacy.md`, `docs/dpia.md`.

#### T932. `spec`, `app`: телефон доверия страны ребёнка в «Помощи»

- **Цель:** в «Помощи» ребёнка стоит телефон доверия его страны — условие DPIA до первого ребёнка вне семьи.
- **Сделать:** Д73 `app` — какие страны первыми, где живёт список, записи `sources` из первоисточников, состояние макета, строка для страны без записи.
- **Как проверить:** `just docs-check`; тесты `app`; список прочитан автором.
- **Разделы:** Д73 `app`; `docs/dpia.md`.

#### T914. `widgets`, `app`, `modules`: варианты один раз, касания, части видов

- **Цель:** задача на виджете показывает варианты один раз, касания не теряются, а гейт `modules` не теряет проверку частей молча.
- **Сделать:**
  - T817 — дубль ряда вариантов у 73 задач «Сам»; взвесить с Д360;
  - Д348 — `parts()` в `exports` `widgets`, гейт `modules` падает без него;
  - `widgets`: Д70 — ладонь и правая кнопка; Д101 — лишние кнопки в «Загадках»; Д100 — порядок вещей на чаше; Д89 — замер графов `sums`; Д102 — мелкие цели и слова на телефоне, после T906; Д61 — фигурка идёт по клеткам плавно, 250 мс на клетку, при ▶ и при шаге: ответ автора;
  - таблица 3 `widgets` (COORDINATION 7.76): убрать 70 строк, на которые `spec` ответил, — В37–В42, В44–В107 —, и записанные В16, В18–В20; В108 — с переходом на тег; pull request Dependabot 25.
- **Решить при планировании:** T817 — кто убирает ряд: `app` говорит виджету, что это не урок (рекомендация), или сборка `modules`.
- **Как проверить:** тесты репозиториев; стенд на широком и узком экране, по задаче каждого вида.
- **Разделы:** T817; Д348, Д360; Д61, Д70, Д89, Д100–Д102, В108 `widgets`.

#### T938. `picture-kit`, `modules`: картинки — рёбра, подписи, варианты; один просмотр

- **Цель:** картинки, которые читаются не так, исправлены одной новой версией модулей и одним просмотром автора.
- **Сделать:**
  - T816 — чёрное ребро: сначала пустые клетки; меняет 93 сцены `views`;
  - Д8 `picture-kit` — подпись под `states`; Д7 `picture-kit` — имена 2 класса в таблице имён;
  - Д20 `modules` — варианты четырёх задач `pieces` в ряд; Д18 `modules` — длина цепи шестерёнок, функцию отдаёт `picture-kit`;
  - COORDINATION 3.15 — пять кубиков `cubes-and-dice`, нарисованных зеркально: сверить с настоящим;
  - ответы автора: Д4 и Д6 `picture-kit` — перерисовать то, что читается не так, и в опубликованных задачах; описание часов говорит, где стрелки, а не время; T02 — описание видов остаётся в пакете, T05 — белый фон и в тёмной теме, T07 — новый вид или предмет — минорная версия, перерисовка — патч: записать решения, карточка `spec` уже говорит то же; T04 `picture-kit` — записать, что шрифт — Golos Text; T08 `picture-kit` — закрыть эпик детализации.
- **Как проверить:** тесты `picture-kit`; список изменённых PNG — автору страницей; `just modules-check`.
- **Разделы:** T816; Д4, Д6, Д7, Д8 `picture-kit`; Д18, Д20 `modules`.

#### T939. `canvas`: ошибки ввода и страница образцов

- **Цель:** касания и штрихи на листе не теряются, а CI `canvas` не краснеет сам по себе.
- **Сделать:**
  - Д30 `canvas` — тест, что снова уронил `main` 2026-12-22: первым;
  - Д354, Д358 — штрихи при быстром «Дальше», точка на помеченной строке: воспроизвести;
  - Д15 `canvas` — семь находок ревью; Д29 `canvas` — свой предел времени у тестов на векторах;
  - Д45 — фраза взрослому: сеанс ребёнка — только на последнем выпуске страницы;
  - Д28 и Д31 `canvas` — копии `modules` и `module-kit` на нынешний формат, после T906; Д4 `canvas` — задачи замера из выпуска `modules`, а не из файла `tutor`: ответ автора, меняет R71 `canvas`;
  - Д32 `canvas`, ответ автора — высокая задача на телефоне открывается целиком, но слова не мельче 12 px, остальное листается; короткие — как сейчас;
  - находка CodeQL 30 — с причиной; убрать закрытые В87, В90 и В91 `canvas`, В87 подтверждён автором.
- **Как проверить:** тесты `canvas` в трёх движках; стенд.
- **Разделы:** Д45, Д354, Д358; Д4, Д15, Д28–Д32 `canvas`.

#### T908. `spec`: долги `xrepo` — гейт, пины, отгрузка

- **Цель:** отгрузка этого эпика идёт без ручных шагов, которые понадобились в E53 и E54.
- **Сделать:** Д370 — гейт при `spec` первым: этому эпику он нужен (T906, T907); первым; Д373 — `picture-kit` в `xrepo` и `docs-check-repo` каждого репозитория в гейте; Д374 — `ship` сам переоткрывает pull request, чей коммит потерял SonarCloud; Д341 — кеш `vitest` у `app`.
- **Не делать:** Д349 — T918; Д369 — ждёт остановки отгрузки на такой связи.
- **Как проверить:** тесты `tools/orchestrator`; `xrepo gate` на клонах `e56`.
- **Разделы:** Д341, Д370, Д373, Д374; [README оркестратора](tools/orchestrator/README.md); `.claude/rules/tools.md`.

#### T918. `spec`: гейт на сборках `module-kit` и `canvas` из клонов эпика

- **Цель:** эпик, который меняет формат, проходит гейт до выпуска `module-kit` и `canvas`; без этого T915 не отгрузит T906.
- **Сделать:**
  - Д349 — `modules-check`, `eval-match` и тесты синтетических образцов берут `module-kit` и генератор `canvas` из клонов: `PATH`, `CANVAS_LIB`;
  - COORDINATION 3.17 — сопоставляет ли гейт ключ `6` варианту «+6»: проверить на `main` `module-kit`, если нет — сделать.
- **Как проверить:** тесты `tools/orchestrator`; `xrepo gate` на клонах с T906.
- **Разделы:** Д349, Д369; [README оркестратора](tools/orchestrator/README.md).

#### T926. `app`: сравнение с макетом — время в CI и что оно не держит

- **Цель:** задание Mockup не упирается в предел: в E54 оно шло 43,5 минуты из 50, следующий pull request может оборваться.
- **Сделать:**
  - Д74 `app` — разделить задание, обязательно до T915; новые имена проверок — автору для ruleset (Д40 `app`);
  - Д67 `app` с Д357 — окно пометки по макету, флажок — из иконок, что уже в `app`: ответ автора;
  - Д339 — состояния `cog-next-loading` и `cog-next-error`; Д58 `app` — три состояния старого урока;
  - Д54 `app` — тесты, что падают под нагрузкой: воспроизвести или сузить строку.
- **Как проверить:** `mockup-compare` целиком; время частей в CI.
- **Разделы:** Д339, Д357; Д40, Д54, Д58, Д67, Д74 `app`.

#### T927. `app`: проход `just walk` по уроку этапами и настоящему `api`

- **Цель:** автоматический проход идёт по тем экранам, что видит ребёнок, а не по старому уроку.
- **Сделать:** Д61 `app` — проход по уроку этапами; Д14 `app` — задача с ответом нажатием; Д22 `app` — отказ своего ключа и лимит; Д35 `app` — хранение работ на настоящем `api`.
- **Как проверить:** `just walk` на `api` `just dev-app` — зелёный.
- **Разделы:** Д14, Д22, Д35, Д61 `app`.

#### T928. `app`: урок этапами сходится с макетом

- **Цель:** сравнение держит состояния урока этапами, а расхождения исправлены или записаны.
- **Сделать:** Д65 `app` — отдать виджет тесту, снимать `until` по одному состоянию; «Позови взрослого» после четырёх ошибок и пометка «мой выбор» есть только в макете: при планировании показать автору снимки, он решит, делать или убрать.
- **Как проверить:** `mockup-compare`; стенд.
- **Разделы:** Д65 `app`; [макет](draft/mockup/README.md).

#### T909. `spec`: `docs-check`, шаблон, отставшие тексты

- **Цель:** проверки `spec` ловят то, что сейчас пропускают, а тексты не отстают от решений.
- **Сделать:**
  - `docs-check` — Д276, Д298; T332 с В17 `skill-map` и В59 `learner-model`; T546 с В19 `widgets`;
  - шаблон — T331 с В89 `canvas`: Playwright 1.65.2;
  - тексты — Д296 (автор сохраняет в форме), Д297, Д315 без переписывания R05;
  - Д278 — холст макета на claude.ai: обновить один раз сейчас, с абзацем о нём в README макета, — ответ автора; дальше не обновлять без слова; четыре pull request Dependabot (277, 278, 279, 292) — своими коммитами.
- **Как проверить:** `just docs-check`, `just docs-check-test`, `just new-repo-test`; `docs-check-repo` на клонах эпика.
- **Разделы:** Д276, Д278, Д296, Д297, Д298, Д315; T331, T332, T546.

#### T920. `spec`: брифы уроков говорят то, что на экране

- **Цель:** бриф урока не называет частей, которые шаг прячет, и рассказчика, которого больше нет.
- **Сделать:** T773 — что прячет каждый шаг, только в README; Д372 — реплики от первого лица: сколько их, посчитать, править теми же файлами.
- **Как проверить:** `just docs-check`, `just mockup-test`.
- **Разделы:** T773; Д372.

#### T921. `spec`: метка «В реестр spec» — по-английски

- **Цель:** документы репозиториев не держат русского текста, которого требуют правила `spec`.
- **Сделать:** T330 — метка, шаблон, `tools/inbox` с обеими метками на переходное время, RULES.md; В46 `.github` — его задачей T943.
- **Как проверить:** `just inbox-test`, `just new-repo-test`, `just docs-check`.
- **Разделы:** T330; R81, R154.

#### T922. `spec`: записи `sources` для внешних фактов

- **Цель:** у каждого внешнего факта документов есть запись с адресом, датой и цитатой.
- **Сделать:**
  - T282 — 17 фактов без записи, список — в архиве эпика; остальные из 35 запись уже имеют или отпали;
  - Д274 — цитаты из строк реестров — в записи.
- **Как проверить:** `just docs-check`; каждая цитата прочитана в первоисточнике.
- **Разделы:** T282; Д274; `docs/sources.md`, первый раздел.

#### T924. `spec`, `app`: юридические тексты говорят то, что делает платформа

- **Цель:** тексты в силе не говорят неправды: политика 6 обещает, что вопросов наставнику своими словами нет, и что задачу с листа проверяет программа.
- **Сделать:**
  - ответ автора — в этом эпике, одна новая версия каждого текста: Д301 — судит ИИ; Д304 с П-35 — вопрос наставнику, речь взрослого, куда её шлёт браузер, по условиям Google и Apple; Д279 — фото страницы; взрослый режим;
  - `child-notice` 2 и `teen-notice` 2 — в силу: Д259, Д313;
  - день вступления — самый ранний по правилам `legal/`, без вопроса автору; DPIA — пересмотр.
- **Как проверить:** `just legal-check`, `just docs-check`; тексты прочитаны автором.
- **Не делать:** жалоба подростка — остаётся у взрослого; форма добровольца не меняется: ответы автора.
- **Разделы:** Д259, Д279, Д301, Д304, Д313; П-35; `.claude/rules/legal.md`.

#### T911. `api`: мёртвая схема одной миграцией, тесты

- **Цель:** база `api` не держит столбцов и таблиц, которые никто не читает, а тесты не краснеют сами.
- **Сделать:**
  - одна миграция `contract:` — `goal_items` с триггером (Д330) и мёртвые столбцы Д49, Д52, Д53 `api`; `goal_skill` — только следующим выпуском: нынешний прод его ещё выбирает;
  - Д345 — поля `level_low` и `level_high`: пометить «No longer used» и не заполнять, удалить их внутри `v1` buf не даёт;
  - Д344 — тест на границе секунды; Д43 `api` — записать замер и закрыть; pull request Dependabot 178 и 179 — своими коммитами.
- **Как проверить:** тесты `api`, миграция на копии нынешней схемы; `just contracts-check`.
- **Разделы:** Д330, Д344, Д345; Д43, Д49, Д52, Д53 `api`; `.claude/rules/contracts.md`.

#### T933. `api`, `app`, `spec`: отказы контракта и открытые попытки страницы

- **Цель:** `api` не копит того, чего никто не читает, и отказывает там, где обещает контракт.
- **Сделать:**
  - Д281 — новый «Start» называет попытки, которые заменяет, и `api` закрывает их (рекомендация), без нового отказа;
  - Д335 — жалоба на письмо, которого нет: `CAUSE_NOT_FOUND`; Д169 — оператору: куда сообщать об угрозе ребёнку;
  - Д40 `api` — проверка чужих ключей в обход предела; Д41 `api`, ответ автора — запасной текст из-за лимита своего ключа не записывать, следующий запрос той же подсказки снова идёт к модели; в `app` — кнопка «спросить ещё раз»; убрать подтверждённый В87 `api`;
  - Д165 — причина в тексте отказа `api countries allow`: представители, а не DPIA; сама строка ждёт.
- **Как проверить:** `just contracts-check`; тесты `api` и `app`.
- **Разделы:** Д165, Д169, Д281, Д335; Д40, Д41, В87 `api`; `.claude/rules/contracts.md`.

#### T912. `tutor`: версия формата, пины, остановка каскада

- **Цель:** данные `tutor` не отстают от формата, а пустой лист не спрашивает самую дорогую модель.
- **Сделать:** Д362 — открытые виды нынешней версии формата, после T906; Д364 — `module-kit` в `.github/pins.json`; Д27 `tutor` — уверенное «нечитаемо» останавливает каскад, как уже останавливает «ответа нет»; Д153 — фраза: имена на листах ищет человек, до прогона и без ИИ; В98 `tutor` — вернуть побайтную сверку копий; pull request Dependabot 237.
- **Не делать:** платных вызовов моделей.
- **Как проверить:** тесты `tutor`; `docs-check-repo`.
- **Разделы:** Д153, Д362, Д364; Д27, В98 `tutor`.

#### T913. `engine`, `learner-model`, `sim`: «освоено» в `engine`, пины, тексты

- **Цель:** движок не даёт задачу навыка, который платформа считает освоенным, а три репозитория стоят на нынешних выпусках.
- **Сделать:**
  - Д342 — `engine` не берёт задачу навыка, освоенного всеми решёнными задачами;
  - Д334 — `.github` v0.1.38 у `engine` и `learner-model` (правки их pull request Dependabot 108 и 109), `skill-map` — в T916; гейт `learner-model` — на нынешний тег `sim`; COORDINATION 4.23 и 4.24 — ссылки на README `sim`;
  - Д17 и Д18 `sim` — замеры и источники на свои места; Д24 `learner-model` — пустые записи журнала, после T332; В29 `sim`, ответ автора — эпик E10 `sim` в архив, вместе с отложенными T72 и T73;
  - убрать закрытые: Д9 и В59 `learner-model`, В38 `sim`; подтверждённые автором — В30, В35, В36 `sim`.
- **Как проверить:** тесты трёх репозиториев; гейт `sim` — в фоне.
- **Разделы:** Д334, Д342; Д24 `learner-model`; Д17, Д18, В29 `sim`.

#### T936. `sim`: «освоено» по всем решённым задачам и справедливость по нему

- **Цель:** симулятор считает навык освоенным тогда же, когда платформа, и DPIA судит по этому правилу.
- **Сделать:**
  - Д343 с Д21 `sim` — счётчик решённых задач; Д13 `sim` — поправка уровня взрослым, как в `api`; критерий — до прогона;
  - новые числа — в `docs/dpia.md`; если суд справедливости не проходит — стоп и вопрос автору.
- **Как проверить:** тесты `sim`; гейт — в фоне.
- **Разделы:** Д343; Д13, Д21 `sim`; `docs/dpia.md` — справедливость.

#### T937. `sim`: цель кончается так же, как на платформе

- **Цель:** проверка цели в симуляторе не приблизительна.
- **Сделать:**
  - Д22 `sim` с Д316 — конец цели по `AreaLeft` и уровню области, свод — как в `api`; новое правило цели — по порядку `sim`;
  - модули базы не менять, пока не наполнится 3 класс: ответ автора на Д19 `sim`.
- **Как проверить:** тесты `sim`; гейт — в фоне.
- **Разделы:** Д316; Д19, Д22 `sim`.

#### T916. `infra`, `skill-map`: их долги, что можно сделать сейчас

- **Цель:** у двух репозиториев не остаётся долга, который можно закрыть сейчас.
- **Сделать:**
  - `infra`: Д37 с Д285 — рецепт права режима отладки; находки CodeQL 15 и 16 — причина в журнале; запросы SQL для Д32 — автору готовыми; убрать В61 и подтверждённые автором В58–В60; Д38 — документы, когда автор удалит бакет сканов;
  - `skill-map`: Д16 — демо на нынешнем формате, после T906; В11 — записать решённое; `.github` v0.1.38 (Д334) и остальные pull request Dependabot; Д12 — сверить версию Claude Code в контейнере; убрать Д14, В16, В17 и подтверждённый автором В15.
- **Не делать:** ничего, что стоит денег или меняет прод, без слова автора.
- **Как проверить:** проверки каждого репозитория; `docs-check-repo`.
- **Разделы:** Д285, Д334; Д32, Д37, Д38 `infra`; Д12, Д16, В11 `skill-map`.

#### T942. `infra`: порядок при утечке и ответы на запросы о данных

- **Цель:** в день утечки или запроса оператор действует по написанному, а не читает законы.
- **Сделать:**
  - Д249 с Д25 `infra` — `BREACH.md`: сроки, письма, ведомства и замещающее уведомление — по самым строгим законам штатов; непрочитанные правила писем — прочитать, записями `sources`; Д22 `infra` — статьи 33 и 34 GDPR;
  - Д206 — порядок запросов о данных: сроки, отказ, апелляция; журнал — в закрытом бакете оператора, без имени ребёнка, хранится год: ответ автора;
  - не покупать телефонный номер: он нужен только при утечке.
- **Как проверить:** `docs-check-repo`; тексты прочитаны автором.
- **Разделы:** Д206, Д249; Д22, Д25 `infra`; `docs/privacy.md` — утечка.

#### T943. `.github` и его вызывающие: проверки браузеров, путь Dockerfile, журнал

- **Цель:** репозитории не держат своих копий шагов CI, а все проверки `widgets` могут стать обязательными.
- **Сделать:**
  - COORDINATION 2.8 и 7.74 с Д55 и В43 `widgets` — вход дальнейших проверок в `typescript.yml`, `widgets` снимает свой job; семь имён — автору для ruleset;
  - путь Dockerfile в действии `toolchain` — Д13 `engine`, Д14 `sim` и копия в `ci.yml` `learner-model`; Д12 `.github` — цели arm64 рядом;
  - Д14 `.github` и COORDINATION 2.9 — журнал решений: что в силе, без хроники; В46 `.github`; три pull request Dependabot о `codeql-action` — одним коммитом.
- **Решить при планировании:** `.github` выходит раньше вызывающих — порядок отгрузки в T915.
- **Как проверить:** CI вызывающих на ветке; `docs-check-repo`.
- **Разделы:** Д12, Д14, В46 `.github`; Д55, В43 `widgets`; Д13 `engine`; Д14 `sim`.

#### T940. `canvas`: журнал решений и архитектура — по коду

- **Цель:** решения и архитектура `canvas` говорят то, что делает код.
- **Сделать:**
  - Д17–Д20 `canvas` — R01–R41, первым коммитом; Д21–Д25 `canvas` — R42–R89 и архитектура, вторым; COORDINATION 5.26 — разделы архитектуры, вместе с Д25;
  - Д20 `canvas` сама отстала: формат уже 0.10;
  - решений не менять: спорное — вопрос автору.
- **Если эпик велик** — уходит первой вместе с T941 и T944: ребёнок разницы не увидит.
- **Как проверить:** `docs-check-repo`.
- **Разделы:** Д17–Д25 `canvas`; COORDINATION 5.26.

#### T941. `modules`: задание CI на общем действии, журнал без хроники

- **Цель:** CI `modules` не держит копии общих шагов, а журнал — переходов на теги.
- **Сделать:**
  - T83 `modules` — общее действие `toolchain`, нынешний тег `.github`; T91 `modules` — записи о переходах, двумя частями;
  - Д12 `modules` с COORDINATION 3.14 — ссылки на README `sim`; тело T117 `modules` — убрать, сделана; В42 `modules` — убрать: автор оставил документы и форму добровольца как есть.
- **Как проверить:** CI `modules` на ветке; `docs-check-repo`.
- **Разделы:** T83, T91, T117, Д12, В42 `modules`.

#### T944. `tutor`, `app`: архитектура разделена по темам

- **Цель:** сессия читает нужный раздел архитектуры, а не весь документ.
- **Сделать:** COORDINATION 5.25 — `tutor`: виды запросов, код; COORDINATION 6.46 — `app`: глоссарий, экраны, вход; снять поднятые пределы `docs-budgets.json`.
- **Как проверить:** `docs-check-repo`.
- **Разделы:** COORDINATION 5.25, 6.46; measurements 1.20.

#### T945. Девять репозиториев: значок OpenSSF Best Practices

- **Цель:** значок есть у всех репозиториев с кодом.
- **Сделать:**
  - Д34 — `.bestpractices.json` по образцу `spec` для `canvas`, `modules`, `widgets`, `engine`, `learner-model`, `sim`, `skill-map`, `infra`, `.github`; Д6 `canvas`, Д26 `infra`;
  - файлы — до шага автора, значок в README — после него.
- **Мой шаг:** завести девять проектов на bestpractices.dev и сохранить ответы по ссылкам из задачи.
- **Как проверить:** значок открывается; `docs-check-repo`.
- **Разделы:** Д34; Д6 `canvas`; Д26 `infra`.

#### T427. «Живой модуль»: анализ требований и серия эпиков

- **Цель:** замысел «Живого модуля» разобран на требования: что уже решено, что противоречит решениям spec, что открыто, — а работа разложена на серию эпиков в таблице 2 с порядком и зависимостями, так что автор выбирает, с какого начать.
- **Почему:** документ «Живой модуль» (29 ноября) продолжает «Эволюционирующие модули» (28 ноября) и меняет то, что пишет автор модуля: замысел темы прозой вместо задач по схеме; задачи собирает ИИ при сборке за воротами; вердикт по-прежнему ставит программа; конвейер по агрегатам телеметрии переписывает замысел, сначала с допуском автора, потом сам в ограждениях. В spec из него не записано ничего: ни понятий, ни вопросов В1–В8, ни эпиков. По слову автора (2026-11-30) документ сохранён в `draft/course/live-module.html`, а анализ — эта задача.
- **Сделать:**
  - прочитать `draft/course/README.md` целиком, `draft/course/discussion.html` (вопросы Q1–Q10, ступени 0–5) и `draft/course/live-module.html` (В1–В8, ступени 0–4, таблица «Что задевает решения spec»);
  - сверить с решениями, которые документ задевает, — R02, R04, R07 и таблица допуска, R09, R60, R61, R80, R178, формат модуля 0.5 — и с `docs/privacy.md` и `docs/dpia.md`: для каждого — остаётся в силе, меняется (как) или противоречит (чем); что меняется — не переписывать, а вынести автору;
  - свести Q1–Q10 и В1–В8 с О-31 и решёнными О-28–О-30, О-32: что уже есть в реестре, что дублирует, что новое; новое — открытыми вопросами О- в `docs/product.md` (и П- в `docs/privacy.md`, где речь о данных учеников), с вариантами и рекомендацией из документов;
  - выписать требования по компонентам: `spec` (формат исходника — тема, `module.md`, `rules.md`; поле происхождения задачи в пакете), сборщик (заказ, генератор, ворота, `build/`; где живёт — вопрос Т-), `modules` (пилот), `api` и `app` (жалоба «Ошибка в задаче?», карантин, ночной отчёт, метка способа), `tutor` (метка способа, «How to explain»), измерения (цена принятой задачи, доля отказов ворот, доля неверных ключей);
  - предложить серию эпиков — строками таблицы 2, `run/EPICS.md`, с результатом и основой у каждого, в порядке ступеней документа: что открывает следующую, что идёт параллельно; что задевает другие репозитории — строкой «Порядок» COORDINATION.md после решения автора;
  - показать автору итог одним документом (artifact): требования, расхождения с решениями, вопросы с рекомендациями, серия эпиков; решения автора — в эту задачу, «Решено автором (дата)».
- **Как проверить:** каждый пункт таблицы «Что задевает решения spec» и каждый из Q1–Q10 и В1–В8 назван в итоге с ответом: решено, вопрос О-/П-/Т- с номером, или эпик, который его решает; `just docs-check` зелёный.
- **Не делать:** кода и правок формата; не переписывать решения до слова автора; данных учеников ни в каком виде — примеры синтетические.
- **Решено автором (2026-11-30):** пилот ступени 0 — в E29: модуль `olympiad-tasks-1` 2.0.0 пишут агенты из замыслов тем при подготовке, автор одобряет каждую задачу (R181, T428–T432); исходник модуля в `modules` — предварительный, вход для этой задачи.
- **Решено автором (2026-12-22):** анализ — сейчас, в E56, а не при выборе следующего эпика. О-28, О-29, О-30 и О-32 решены: все версии курса ставятся сами, версии на профиль нет, классы связывает прямая ссылка курса (Д376), классы подключает сам ребёнок; открыт О-31. Где документ предлагает иное — выпуск на долю учеников, своя версия у профиля, — это расхождение с решением, его и показать.
- **Решить при планировании:** связь с эпиком E29 — заготовка модуля олимпиадных задач E29 и есть `olympiad-tasks-1`, который В8 предлагает пилотом, а `picture-kit` — частный случай «ИИ пишет сцену, программа рисует и проверяет»: брать ли пилот в E29 или в первый эпик серии.
- **Разделы:** `draft/course/README.md`; `draft/course/discussion.html`; `draft/course/live-module.html`; О-28–О-32; R02, R04, R07, R09, R60, R61, R80, R178, R180; `docs/privacy.md`, `docs/dpia.md`; `format/`.

#### T915. Закрытие эпика: гейт, отгрузка, деплой, учёт, замер

- **Цель:** сделанное — в проде, эпик — в архиве.
- **Сделать:** до гейта — T908, T918 и Д74 `app` (T926) сделаны; `xrepo gate --epic e56 --spec first`; «да» автора; `xrepo ship`; один проход `api sweep` старым образом, раз меняется версия формата (Д27 `api`), затем деплой `infra` — до 2027-01-18, пока в силе допуск моделей (T935); архив `docs/plan/E56.md`, замер `just tokens-report --since <первый день эпика> --row`, входящие (правило 13); `/workspaces/spec` вернуть на свежий `main` без правок.
- **Мой шаг:** «да» на отгрузку; проверка в проде.
- **Как проверить:** проверки и выпуски зелёные; `site-check` — в порядке.
- **Разделы:** RUN.md, Epics; [README оркестратора](tools/orchestrator/README.md).
