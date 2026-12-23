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
- нужны деньги — платные прогоны моделей — одним вопросом с общей ценой.

**Решено при разбиении** (рекомендации, автор может поменять):
- сначала сверка (T902) и ответы автора (T903): остальные задачи берут из своих строк только то, что после них открыто; строка, закрытая сверкой, из задачи уходит;
- ответы автора T903 (2026-12-22) вписаны в тела задач, весь список — в [архиве эпика](docs/plan/E56.md), «Ответы автора»; T903 добавила T427, T946 и T947;
- долги и вопросы других репозиториев — около 200 строк долга в их `run/DEBT.md` и строки их `run/QUESTIONS.md` — берёт задача своего репозитория; строку, и закрытую сверкой тоже, удаляет она же, в таблице того репозитория;
- T902 разделила задачи больше одного ревью и добавила T917–T945; строки таблицы 1 — в порядке: ответы, задачи со сроком, что видит ребёнок, отгрузка и проверки, документы, репозитории;
- сроки сняты: новые `tutor` и `api` и новый ключ Anthropic, без срока действия, в проде с 2026-12-23 (T948);
- формат и выгрузка меняются в одной новой линии `spec` — T906 и T907 вместе, один выпуск, один переход модулей;
- номер с именем репозитория, «Д17 `tutor`», — строка его `run/`; без имени — строка `spec`; «COORDINATION 2.8» — строка «Порядка».

**Общее для задач:**
- задача через репозитории (R166): ветка `e56`, клоны — `xrepo up e56 <репозитории>`; учёт — в клоне `spec`; `/workspaces/spec` после каждого push — `git pull --ff-only`;
- одна задача — один коммит `-s` в каждом тронутом репозитории, учёт задачи в том же коммите `spec`; закрытая строка удаляется, «Сделано» её называет;
- pull request, выпуски и деплой — только T915;
- отчёт задачи кончается промптом следующей сессии.

| Status | ID | Task | Who | Plan | Depends on |
|---|---|---|---|---|---|
| [x] | T948 | `tutor`, `api`, `infra`: ранний выпуск — допуск моделей прогоном в прод до 2027-01-17 | Claude | — | T935 |
| [x] | T902 | `spec`: сверка таблицы 4, задач вне эпика и открытых вопросов с кодом репозиториев | Claude, проверяю я | — | — |
| [x] | T903 | Ответы автора: таблица 3 и реестры О-, П-, Т- | я + Claude | да | T902 |
| [x] | T904 | `api`, `app`: задача с пятью числами проверяется нажатием, когда лист читать нельзя | Claude, проверяю я | да | T903 |
| [x] | T905 | `api`: вводная фраза перед «случаем попроще» | Claude | — | T903 |
| [x] | T923 | `spec`, `widgets`: замер токенов — порог, бюджеты, дорогие сессии | Claude | да | T902 |
| [x] | T934 | `tutor`: подготовка платного прогона — наборы и правила допуска | Claude | да | T903 |
| [x] | T935 | `tutor`: платный прогон шести записей допуска — до 2027-01-17 | я + Claude | — | T934 |
| [x] | T919 | `spec`: проверка формата, тесты и мёртвый код макета | Claude | — | T902 |
| [x] | T906 | `spec`, `canvas`, `module-kit`, `modules`: цель касания на телефоне — новая версия формата | Claude | да | T903, T919 |
| [x] | T946 | Тетрадь и шаги решения уходят из формата: `spec`, `module-kit`, `api`, `canvas`, `tutor` | Claude | да | T906 |
| [x] | T907 | `spec`, `api`: следующая версия выгрузки — деактивация и взрослый режим | Claude | да | T903 |
| [x] | T917 | `app`: выгрузка данных профиля и учётной записи | Claude, проверяю я | да | T907 |
| [x] | T925 | `app`, `api`, `spec`: экран задачи и урока — что мешает ребёнку | Claude | да | T903 |
| [x] | T910 | `app`: главная, предметы, вход взрослого и мелочи оболочки | Claude | — | T903 |
| [x] | T929 | `app`, `api`: подросток сам решает о своих данных | Claude, проверяю я | да | T903, T917 |
| [ ] | T930 | `app`: работы ученика на сервере | Claude, проверяю я | да | T917 |
| [ ] | T931 | `app`: портрет ребёнка и конец его цели | Claude, проверяю я | да | T903 |
| [ ] | T947 | `app`: попытки ребёнка для взрослого — в Настройках, за PIN | Claude, проверяю я | да | T907, T917, T924 |
| [x] | T932 | `spec`, `app`: телефон доверия страны ребёнка в «Помощи» | Claude, проверяю я | да | T903 |
| [x] | T914 | `widgets`, `app`, `modules`: варианты один раз, касания, части видов | Claude | да | T903 |
| [x] | T938 | `picture-kit`, `modules`: картинки — рёбра, подписи, варианты; один просмотр | Claude, проверяю я | да | T903 |
| [x] | T939 | `canvas`: ошибки ввода и страница образцов | Claude | да | T903, T906, T946 |
| [x] | T908 | `spec`: долги `xrepo` — гейт, пины, отгрузка | Claude | да | T902 |
| [x] | T918 | `spec`: гейт на сборках `module-kit` и `canvas` из клонов эпика | Claude | да | T908 |
| [x] | T926 | `app`: сравнение с макетом — время в CI и что оно не держит | Claude | — | T902 |
| [ ] | T927 | `app`: проход `just walk` по уроку этапами и настоящему `api` | Claude | — | T902 |
| [ ] | T928 | `app`: урок этапами сходится с макетом | Claude | да | T903, T926 |
| [x] | T909 | `spec`: `docs-check`, шаблон, отставшие тексты | Claude | — | T902 |
| [x] | T920 | `spec`: брифы уроков говорят то, что на экране | Claude | — | T902 |
| [x] | T921 | `spec`: метка «В реестр spec» — по-английски | Claude | — | T902 |
| [x] | T922 | `spec`: записи `sources` для внешних фактов | Claude | — | T902 |
| [ ] | T924 | `spec`, `app`: юридические тексты говорят то, что делает платформа | Claude, проверяю я | да | T903 |
| [x] | T911 | `api`: мёртвая схема одной миграцией, тесты | Claude | — | T902 |
| [ ] | T933 | `api`, `app`, `spec`: отказы контракта и открытые попытки страницы | Claude | да | T903 |
| [x] | T912 | `tutor`: версия формата, пины, остановка каскада | Claude | — | T906, T946 |
| [x] | T913 | `engine`, `learner-model`, `sim`: «освоено» в `engine`, пины, тексты | Claude | — | T902 |
| [x] | T936 | `sim`: «освоено» по всем решённым задачам и справедливость по нему | Claude | да | T913 |
| [x] | T937 | `sim`: цель кончается так же, как на платформе | Claude | да | T936 |
| [x] | T916 | `infra`, `skill-map`: их долги, что можно сделать сейчас | Claude | — | T903 |
| [x] | T942 | `infra`: порядок при утечке и ответы на запросы о данных | Claude, проверяю я | да | T903 |
| [x] | T943 | `.github` и его вызывающие: проверки браузеров, путь Dockerfile, журнал | Claude | да | T902 |
| [x] | T940 | `canvas`: журнал решений и архитектура — по коду | Claude | да | T939 |
| [x] | T941 | `modules`: задание CI на общем действии, журнал без хроники | Claude | да | T938 |
| [x] | T944 | `tutor`, `app`: архитектура разделена по темам | Claude | — | T902 |
| [ ] | T945 | Девять репозиториев: значок OpenSSF Best Practices | я + Claude | — | T903 |
| [x] | T427 | «Живой модуль»: анализ требований и серия эпиков | Claude, проверяю я | да | T903 |
| [ ] | T949 | `spec`, `api`, `app`: новое согласие, когда меняется текст | Claude, проверяю я | да | T924, T929 |
| [ ] | T950 | `spec`, `app`, `infra`: в «Помощи» нет телефонов доверия | Claude | да | T932 |
| [ ] | T915 | Закрытие эпика: гейт, отгрузка, деплой, учёт, замер | я + Claude | — | T427, T904–T914, T916–T950 |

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
- **Разделы:** Д56 `app`; Д259; `docs/privacy.md`, `docs/dpia.md`.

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

#### T924. `spec`, `app`: юридические тексты говорят то, что делает платформа

- **Цель:** тексты в силе не говорят неправды: политика 6 обещает, что вопросов наставнику своими словами нет, и что задачу с листа проверяет программа.
- **Сделать:**
  - ответ автора — в этом эпике, одна новая версия каждого текста: Д301 — судит ИИ; Д304 с П-35 — вопрос наставнику, речь взрослого, куда её шлёт браузер, по условиям Google и Apple; Д279 — фото страницы; взрослый режим;
  - `child-notice` 2 и `teen-notice` 2 — в силу: Д259, Д313;
  - T942: в «How long we keep it» политики — строка о журнале запросов о данных: «The record that you made a request about your data, and how we answered it — the dates, the kind of request and the result, with no name, address or ID | 1 year after our answer»;
  - T907: политика называет и язык, на котором ученик читал задачу, — `api` хранит его у каждого ответа на задачу модуля;
  - T904: среди настроек профиля политика называет и новую — «Отвечать нажатием», как называет режим подсказок: её ставит взрослый, к ИИ она не уходит, причину никто не спрашивает;
  - день вступления — самый ранний по правилам `legal/`, без вопроса автору; DPIA — пересмотр.
- **Как проверить:** `just legal-check`, `just docs-check`; тексты прочитаны автором.
- **Не делать:** жалоба подростка — остаётся у взрослого; форма добровольца не меняется: ответы автора.
- **Часть 1 (2026-12-23):** черновики `privacy-policy` 7 с переводом, `terms-of-use` 3, `parent-consent` 3, `teen-consent` 3, `storage-consent` 2, `child-notice` 2, `teen-notice` 2: каждая неправда сверена с кодом, непостроенное не обещано. П-35 закрыт по первоисточникам, DPIA — версия 79, новые Д389–Д391.
- **Часть 2 (2026-12-23):** телефонов помощи и экстренных номеров нет ни в одном черновике, остаётся взрослый, которому ученик доверяет; слова T929 вошли; о 18 годах — ничего (Д392); у `teen-consent` 3, `storage-consent` 2, `child-notice` 2 и `teen-notice` 2 есть русский перевод. Осталось: слова после T930, T931, T947 с кнопкой Д390 (готовы, вставляет сборщик черновиков), обещания, которые выполнит T949, прочтение автором, день вступления — следующий день UTC после деплоя, последним шагом.
- **Разделы:** Д259, Д279, Д301, Д304, Д313; П-35; `.claude/rules/legal.md`.

#### T933. `api`, `app`, `spec`: отказы контракта и открытые попытки страницы

- **Цель:** `api` не копит того, чего никто не читает, и отказывает там, где обещает контракт.
- **Сделать:**
  - Д281 — новый «Start» называет попытки, которые заменяет, и `api` закрывает их (рекомендация), без нового отказа;
  - Д335 — жалоба на письмо, которого нет: `CAUSE_NOT_FOUND`; Д169 — оператору: куда сообщать об угрозе ребёнку;
  - Д40 `api` — проверка чужих ключей в обход предела; Д41 `api`, ответ автора — запасной текст из-за лимита своего ключа не записывать, следующий запрос той же подсказки снова идёт к модели; в `app` — кнопка «спросить ещё раз»; убрать подтверждённый В87 `api`;
  - Д302, часть `api` — причина «не читается» из `SlotChecked.Reason` `tutor` вместо одной «неразборчиво»; поле контракта для `SlotChecked.Printed`, напечатанных на странице чисел, чтобы их знали и следующие слова наставника;
  - Д165 — причина в тексте отказа `api countries allow`: представители, а не DPIA; сама строка ждёт;
- **Сделано (2026-12-23), контракт, выгрузка 14 и `api`:** всё, что выше, кроме `app`; Д169, Д335, Д384, Д385, Д391 и Д40, Д41, В87 `api` закрыты. Лимит проверок ключа считает и отказы провайдера в вызовах ИИ; запасной текст не пишется и при отклонённом ключе.
- **Осталось — `app`:** «спросить ещё раз», причины «не читается» на бумаге, `replaces`, новые поля выгрузки 14 и два замечания обхода стенда — по списку `logs/T933-app.md` папки эпика; им закрываются Д281 и Д302.
- **Как проверить:** `just contracts-check`; тесты `api` и `app`.
- **Разделы:** Д165, Д169, Д281, Д302, Д335; Д40, Д41, В87 `api`; `.claude/rules/contracts.md`.

#### T945. Девять репозиториев: значок OpenSSF Best Practices

- **Цель:** значок есть у всех репозиториев с кодом.
- **Сделать:**
  - Д34 — `.bestpractices.json` по образцу `spec` для `canvas`, `modules`, `widgets`, `engine`, `learner-model`, `sim`, `skill-map`, `infra`, `.github`; Д6 `canvas`, Д26 `infra`;
  - файлы — до шага автора, значок в README — после него. Файл `infra` готов, e43ea05: 52 Met, 11 N/A, 4 Unmet, все обязательные закрыты; ждут пять — `canvas`, `modules`, `widgets`, `sim`, `skill-map`.
- **Мой шаг:** завести девять проектов на bestpractices.dev и сохранить ответы по ссылкам из задачи.
- **Как проверить:** значок открывается; `docs-check-repo`.
- **Разделы:** Д34; Д6 `canvas`; Д26 `infra`.

#### T949. `spec`, `api`, `app`: новое согласие, когда меняется текст

- **Цель:** когда меняется юридический текст, приложение спрашивает заново: владельца — о политике и условиях, родителя — о согласии на ребёнка, подростка, который согласился сам, — о его согласии.
- **Почему:** это обещают политика, условия и согласие, а экрана нет (Д389); новое согласие родителя называет фото страниц и вопросы ребёнка своими словами. Ответ автора 2026-12-23: делать сейчас, в E56.
- **Сделать:**
  - сначала макет на одобрение автору: принять новые тексты; согласие заново по каждому ребёнку, первым — что нового, простыми словами; то же для подростка; что видит ребёнок, пока родитель не ответил, — вариантами;
  - `contracts/` — какие версии приняты, запрос принять новые, запрос согласия заново; `api` — прежнее согласие остаётся записью; `app` — экраны; колокольчик говорит и о следующей версии согласий;
  - отказаться и выгрузить данные так же легко, как согласиться; заранее ничего не выбрано;
  - `docs/decisions.md`, `docs/privacy.md`, `docs/dpia.md`; слова черновиков T924, которые это обещают.
- **Решить до кода:** учится ли ребёнок, пока родитель не ответил, — вопрос автору вместе с макетом.
- **Как проверить:** макет одобрен; `just contracts-check`; тесты `api` и `app`, `mockup-compare`; стенд — учётная запись со старыми версиями текстов.
- **Разделы:** Д389; `logs/T929-notes.md` папки эпика, конец; `docs/privacy.md`, `docs/dpia.md`; `.claude/rules/contracts.md`, `.claude/rules/legal.md`.

#### T950. `spec`, `app`, `infra`: в «Помощи» нет телефонов доверия

- **Цель:** ребёнок не видит ни телефонов доверия, ни экстренного номера; остаётся «расскажи взрослому, которому доверяешь».
- **Почему:** ответ автора 2026-12-23 — «вообще не показывать»; он отменяет выбранное в T932.
- **Сделать:**
  - `app` — убрать `helplines.ts`, номера, строку «Опасность прямо сейчас?» и подсказку о переводчике из «Помощи», `spokenNumber`, если он больше никому не нужен, их тесты, стили, комментарий `index.html`; R63;
  - `spec` — макет; R127; `docs/privacy.md`; `docs/dpia.md` — меры 3 и 17 и условие до первого ребёнка; карточка `app` в `docs/architecture.md`; `docs/sources.md`, часть 13 и её чтение раз в квартал; срок в `tools/inbox`; правила `.claude/rules/`; CLAUDE.md;
  - черновики T924 — `privacy-policy` 7, `parent-consent` 3, `teen-consent` 3, `child-notice` 2, `teen-notice` 2 и их суть: телефон доверия не обещать;
  - `infra` — SELF-HOSTING, шаг 6, BREACH, CHANGELOG, архитектура: страна больше не ждёт телефонов доверия.
- **Порядок:** действующие тексты обещают номера, пока не вступят новые: новые тексты и приложение без номеров выходят одним деплоем, в T915.
- **Как проверить:** `docs-check`, `mockup-test`, `legal-check`; тесты `app`, `mockup-compare`; поиск номеров и слов «телефон доверия», «helpline» по трём репозиториям.
- **Разделы:** R127; R63 `app`; `docs/privacy.md`, `docs/dpia.md`; `.claude/rules/legal.md`.

#### T915. Закрытие эпика: гейт, отгрузка, деплой, учёт, замер

- **Цель:** сделанное — в проде, эпик — в архиве.
- **Сделать:** до гейта — T908, T918 и Д74 `app` (T926) сделаны; `xrepo gate --epic e56 --spec first`; «да» автора; `xrepo ship`; один проход `api sweep` старым образом, раз меняется версия формата (Д27 `api`), затем деплой `infra`; архив `docs/plan/E56.md`, замер `just tokens-report --since <первый день эпика> --row`, входящие (правило 13); `/workspaces/spec` вернуть на свежий `main` без правок.
- **Ранний выпуск — T948, сделан 2026-12-23:** `tutor` v0.1.80 и `api` v0.1.107 в проде, `main` после них влит в `e56` в `tutor`, `api` и `infra`: перед гейтом проверить, что это так. Здесь выходит то, что в них сделано потом. Журналы прогона до `xrepo down` перенести из клона: `logs/T915-ship.md` папки эпика.
- **С переходом на выпуск `spec` 0.37 (T946):** `tutor` — новые копии векторов утечек в `internal/leak/testdata/leaks` вместе с подмодулем и без поля `Line` в `leak_test.go`; с новым `CANVAS_TAG` — убрать из `canvas-fetch` отбор образцов тетради и слова о нём в журнале и архитектуре; до перехода с `GOWORK=off` там красны `TestPatterns`, `TestExamplesFollowTheRules` и `TestExamples`, поэтому раньше `spec` ветку `tutor` не вливать. `sim` — `go.mod` и `gate.json` на 0.37, иначе красны `TestFormat` и `TestSchema`. `app` — `@altnovatrail/canvas`, `@altnovatrail/spec`, файл блокировки и подмодуль. Стенд T904, пять мест в её «Сделано», [архив](docs/plan/E56.md), — до отгрузки.
- **Порядок отгрузки по T943:** `xrepo ship` сам ставит `.github` v0.1.39 после `spec` и до его вызывающих и сам поднимает в них все ссылки на `altnovatrail/.github`, и временные с пометкой «e56, before v0.1.39». Руками: `gh release verify v0.1.39 -R altnovatrail/.github`, а в pull request `learner-model`, `sim`, `engine`, `widgets` и `modules` до слияния — что `grep -rn 'before v0.1.39' .github/workflows` ничего не находит. Ветку `e56` `.github` до слияния не удалять.
- **Выгрузка (T917):** `app` выходит после `api` с версией 14 и `TUTOR_REPLY_CHECK`: старому `api` он выгрузку не соберёт и предложит перезагрузку, а жалоба на слова «Проверить» получит `invalid_argument`. `ci-licenses` в `app` красный, пока подмодуль `spec` не встал на 0.37: `scripts/export-part.ts --check` сверяет с ним схемы и векторы `src/export`; изменится `export/` до выпуска — `node scripts/export-part.ts <spec>/export`, затем `biome check --write src/export`.
- **Виджеты (T914):** `widgets` выходит раньше `modules`: в 0.6.4 нет `kinds/<вид>/parts`, и CI `modules` на `e56` красный, пока он не встал на новый выпуск. В заметки выпуска `widgets` — состояния `balance` перечисляют вещи чаши по ID; сцены изданных задач уже в этом порядке. После слияния `widgets` закрыть его pull request Dependabot 25 (rolldown 1.5.1 взят своим коммитом); с ним закрыта строка 7.76 COORDINATION, В108 из его `run/QUESTIONS.md` уже убран. Линия `widgets` теперь 0.7, его пакеты говорят по протоколу 1.6: `app` берёт их только с `canvas` этого эпика, старый откажет; строки `run/INBOX.md`, которых у него больше нет, убирает разбор входящих.
- **Шаги автора по старому бакету сканов и `bootstrap.sh`:** `logs/T915-author.md` папки эпика. До деплоя `api` обязателен только запрос к `consent_forms`: 0 строк, иначе миграция `0050` остановит деплой; удаление бакета деплой не держит. `bootstrap.sh` с остальным не связан, но нужен до первой записи в `requests/`, иначе записи не сотрутся через 365 дней. Когда автор скажет «бакет сканов удалён» — в `infra` `git apply` файла `logs/T916-d38.patch`, он закрывает Д38; когда скажет «bootstrap прошёл» — убрать пункт (1) из Д39 `infra`.
- **План OpenTofu до слияния `infra` (T916):** pull request его не показывает (Д40 `infra`).
  - `git -C /workspaces/.epics/e56/infra diff --stat origin/main...HEAD -- 'tofu/*.tf' 'tofu/*.tfvars' tofu/backend.hcl tofu/.terraform.lock.hcl` — на e43ea05 пусто; повторить после того, как `xrepo ship` поднимет список: `production.auto.tfvars` может измениться;
  - последний `Deploy` на `main`, 90af7dc, изменил только версию ключа: перед ним проект совпадал с `main`. `Deploy` руками на `main` без частей — не показ: он сразу применяет план;
  - план, который удаляет или заменяет ресурс, `ci-tf-apply` остановит до изменений, и задание `Configuration` покраснеет: прочесть названные ресурсы, а не запускать с `destroy` вслепую. Если среди них сервис или задание `api`, в том же запуске выбрать и `api`. На настоящем деплое отказ ещё не проверялся.
- **Pull request `infra`:** в `CHANGELOG.md` «Next, not on `main` yet» получает дату и номер этого pull request.
- **После слияния — `skill-map`, хвост T916:**
  - Д16: когда `spec` и `modules` с форматом 0.11 выпущены, назвать их теги и формат в `scripts/demo-data.ts` и адреса в `scripts/demo-data.test.ts`, запустить `just demo-pin` и `just demo-build`, посмотреть страницу, удалить строку Д16;
  - Д12: `docker exec -u vscode -w /workspaces/skill-map focused_buck bash -lc 'git pull --ff-only && git submodule update --init spec'`, затем в контейнере оркестратора из `/workspaces/spec` — `just orchestrator rebuild skill-map`. Команда удаляет `focused_buck`, у нового контейнера другое имя; ни сессии Claude Code, ни проверок в нём в это время быть не должно. `claude --version` в новом — `CLAUDE_CODE_VERSION` из Dockerfile: удалить строку Д12;
  - после пересборки удалить образ, которым шли браузерные тесты: `docker image rm novatrail-e56-t916-skill-map`.
- **До гейта (T918):** `logs/T915-gate-findings.md` папки эпика — что красно и чем лечится: копии и версия формата в `tutor` — T912, браузеры в контейнере `skill-map`; там же — что зелёный гейт пропускает и почему. `app` — одним, без других гейтов рядом.
- **Наставник над листом (T925):** `canvas` выходит раньше `app` — новое свойство `zoom`, без него окно у широкой карточки открывается снизу; `api` раньше `app` — новое поле `last_rung`, без него лестница из двух подсказок зовётся «of 3». На стенде с `--ai`: урок «Сам» в двух вкладках одного профиля — решить в первой, «Проверить» во второй: задача закончена, и открывается следующая; четвёртая ошибка ребёнка в Safari с озвучкой — подсказка, затем предложение позвать взрослого.
- **`tutor` (T912):** до отгрузки его пины не двигать: нужен формат 0.11, которого нет ни в одном выпуске. Порядок — `spec`, `module-kit`, `tutor`; версию `module-kit` в его эталонном журнале ставит `just pin-module-kit` из `.github/pins.json`; `CANVAS_TAG` остаётся v0.1.6 (Д31 `tutor`). Три отставших комментария о порядке штрихов в его Go — `logs/T912-from-T925.md` папки эпика, с этой же веткой. Когда `e56` `tutor` на `main` — убрать В98 из `run/INBOX.md`.
- **`docs-check` (T909):** новые проверки ни один репозиторий не красят; необязательные правки в них — `logs/T909-findings.md` папки эпика. После слияния `spec` закрыть его pull request Dependabot 277, 278, 279, 292 и 293: взяты своими коммитами.
- **Холст макета (Д278)** — один раз, когда T930, T931, T947 и T928 сделаны и `just mockup-test` зелёный:
  - холст — <https://claude.ai/artifact/Vt9G8W392cMTTMykiByrcb>, slug `e9e3e7da-9e78-4a23-a8d1-0a26033ee6b4`, личный автора; инструменты — MCP-сервер `claude-artifacts`;
  - до отправки в `draft/mockup/canvas.json` — доска в `boards` и место в `order` для `Desktop`, `CognitiveMap` и `Lesson` (есть только `Main`, `Paper`, `Phone`): размеры — их `$preview`, промежуток 80 px, без наложений;
  - `list_files` — версия для `base_version`; прочесть `project/Main.dc.html` холста: правка автора, которой нет в `draft/mockup/`, — вопрос ему, не перезапись;
  - `publish_files` с `slug`, `base_version` и `mode: patch`: шесть `.dc.html` и `canvas.json` из `draft/mockup/` как `project/<файл>`; README не отправлять, остальные файлы холста не трогать;
  - открыть холст и Play; исправить абзац о холсте в `draft/mockup/README.md` и слова о Д278 в R148, удалить строку Д278.
- **Мой шаг:** посмотреть `shots/T925.html` — окно наставника, экраны без ИИ, строка о цели; «да» на отгрузку; до деплоя эпика — прочитать номера в «Помощи» ребёнка (T932), `shots/T932.html` папки эпика: 988, 1-800-448-3000, 911; посмотреть `shots/T914.html` — числа на маленьких часах; Д38 `infra` и этот запрос; `tofu/bootstrap.sh`; ответ значка `spec` в форме bestpractices.dev — `logs/T945/author-steps.md` (T909); проверка в проде, на iPhone — номер в «Помощи» ребёнка не стал ссылкой.
- **Как проверить:** проверки и выпуски зелёные; `site-check` — в порядке.
- **Разделы:** RUN.md, Epics; [README оркестратора](tools/orchestrator/README.md).
