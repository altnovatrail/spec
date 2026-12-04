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

## Table 1. Current epic — E37

## E37. Cognitive map: the portrait's letter by AI

**Результат** — письмо Портрета когнитивной карты, на ветке `e36` вместе с работой E36, одним выпуском E36 и E37 по слову автора:
- `spec`: П-38 решён — письмо только взрослому; R182 по решениям ниже; `docs/privacy.md` и DPIA для текста об ученике; черновики юридических текстов; способность `learner_summary` в таблице допуска; контракт письма; экспорт с письмом; макет состояний письма, одобренный автором до кода (R148);
- `tutor`: `learner_summary` — вход из агрегатов, промпт, схема, проверки формы, запись о цене, eval-набор и допущенная модель;
- `api`: письмо месяца при первом открытии Портрета, «Обновить» по правилам, хранение последнего письма, книги из списков модулей, заглушка, экспорт, жалоба на письмо;
- `app`: письмо под пятью индикаторами — навыки чипами, книги, действия «★ В цель» и «Повторить N навыков», «здесь что-то не так» в «Сообщить о проблеме», «Обновить», скелетоны и пустые состояния; каждое состояние сверено с макетом.

**Основа** — на 2026-12-04: строка E37 таблицы 2 (из неё — этот результат; её заметки о выпуске частью устарели — см. ниже); R182, R148, R168; П-38; `admission/`; `docs/privacy.md` — что видит ученик на когнитивной карте, «No pressure in the numbers»; `docs/dpia.md`; `legal/`; E30 — макет карты, состояния письма уже нарисованы ([docs/plan/E30.md](docs/plan/E30.md)); E31 — книги в формате, `reading-list.yaml` ([docs/plan/E31.md](docs/plan/E31.md)); E34 — `GetIndicators` в `api` ([docs/plan/E34.md](docs/plan/E34.md)); E36 — Портрет с пятью индикаторами и пустым местом письма, на ветке `e36` ([docs/plan/E36.md](docs/plan/E36.md)).

**Выяснилось при разбиении:**
- `tutor` — библиотека внутри `api`, без своего RPC; способность строится по образцу `correct_answer_words`: промпт, схема, отпечаток, запись о цене (`price.go`), допущенные модели (`admission/models.go`), eval-набор и `tutor-eval`;
- в `api` нет ни ежемесячного задания, ни хранилища письма; единственное расписание — ежедневный `sweep`; `infra` допускает по расписанию только ежедневные задания;
- `ReportProblem` требует `attempt_id`, у `TutorReply` нет значения для письма;
- `formatv0.ReadingList` лежит в пакетах, но `api` его не читает;
- в `app` нет детских профилей и PIN профиля — только профиль владельца, взрослый: письмо в E37 видит взрослый ученик о себе; карточка «письмо для взрослого» и PIN (`later-cog-*`) — с детскими профилями;
- пины `engine` и `learner-model` выпусками сделаны в E33, E37 их не меняет; пол отката `api` в `infra` — v0.1.92 (миграции цели и истории); Д316 к выпуску E37 не привязан.

**Решено автором (2026-12-04, разбиение):**
- П-38 — первый вариант: письмо только взрослому — взрослый ученик читает своё, письмо о ребёнке — взрослый профиля за PIN; ребёнок видит индикаторы и карточку «письмо для взрослого»; `learner_summary` открыт всем четырём возрастным категориям — пишется о ребёнке для взрослого;
- письмо месяца пишется при первом открытии Портрета в новом месяце — без расписания и без `infra`; ничего не пишется о том, кого никто не читает;
- «Обновить» — только если после письма были новые задачи, и не чаще раза в сутки; иначе кнопка закрыта и под ней сказано почему;
- хранится только последнее письмо профиля, новое заменяет старое, удаляется с профилем, входит в экспорт — новая версия формата `export/`.

**Решено при разбиении (автор может поправить):**
- «Портрета пока нет», пока профилю меньше 28 дней или в окне меньше 10 задач с оценкой;
- ИИ закрыт (допуск, квота): последнее письмо стоит, «Обновить» закрыта с причиной; письма не было — карточка «письму нужен ИИ наставника»;
- что письмо говорит: три абзаца из чисел журнала — что идёт лучше всего, где трудно, с его ловушкой, один совет; без норм, рейтингов, сравнений, ярлыков и прогнозов; без пола ученика и без обращения к нему; тон — по стилю подачи возраста; навыки — по ID, `app` рисует их чипами; книги — только из списков модулей профиля, по ID, с «почему»;
- «здесь что-то не так» — `ReportProblem` с письмом вместо попытки;
- модель — самая дешёвая из прошедших eval; потолок настоящих вызовов eval — $3, выше — вопрос автору;
- `infra` в E37 нет; Д316 остаётся, его возврат — пин `modules` с `skill_areas`; Д324 E37 не берёт — `SkillMapScreen` не трогается.

**Общее для задач:**
- задача через репозитории (R166): `spec`, `tutor`, `api`, `app`; каждую задачу выполняет исполнитель оркестратора в контейнере своего репозитория, в клоне `.epics/e36/<repo>` на ветке `e36`; `tutor` — `xrepo up e36 tutor`; подмодуль `spec` клона для проверки — на клон `spec` (`git -C spec fetch /workspaces/.epics/e36/spec HEAD && git -C spec checkout --detach FETCH_HEAD`), ссылка подмодуля не коммитится; перед правкой — CLAUDE.md репозитория и правило части; всё о данных учеников — сначала по `docs/privacy.md`;
- исполнитель не коммитит и не ведёт учёт; [x], «Сделано», архив `docs/plan/E37.md` (первая сделанная задача заводит его по образцу `E36.md`), коммит путей задачи и коммит учёта в `spec`, push в `e36` — у сессии карты после «годится» автора; без `add -A`, `stash`, `reset` и force push; `npm install` и `npm ci` в клоне `app` не запускать;
- интерфейс: без статичных панелей; ничего не прыгает при изменении ширины; каждая загрузка — скелетон; каждое нажатие, что ждёт сервер, — крышка сразу и окно через 0,3 с (R168);
- макет автор смотрит скриншотами, работу `app` — на стенде `xrepo serve e36 --ai` из клона `spec` e36, с проходом по ширине;
- конец задачи — тест, который без правки падает, проверки по правилам репозитория, `xrepo test <repo> --epic e36`, `docs-check` (`docs-check-repo`), `/code-review high` по диффу клона, один раунд.

| Status | ID | Task | Who | Plan | Depends on |
|---|---|---|---|---|---|
| [ ] | T533 | `spec`: П-38 решён; R182, privacy и DPIA для письма; черновики юридических текстов | Claude, проверяю я | — | — |
| [ ] | T534 | `spec`: `learner_summary` в таблице допуска; контракт письма; экспорт с письмом | Claude, проверяю я | — | T533 |
| [ ] | T535 | `spec`: макет письма по решениям — «Обновить» закрыта, ИИ закрыт, порог, запись при открытии, жалоба | Claude, проверяю я | — | T534 |
| [ ] | T536 | `tutor`: `learner_summary` — вход, промпт, схема, проверки формы, цена | Claude, проверяю я | да | T535 |
| [ ] | T537 | `tutor`: eval-набор письма и допуск модели | Claude, проверяю я | — | T536 |
| [ ] | T538 | `api`: письмо месяца — агрегаты, книги, запись при открытии, «Обновить», хранение, заглушка | Claude, проверяю я | да | T537 |
| [ ] | T539 | `api`: письмо в экспорте и жалоба на письмо | Claude | — | T538 |
| [ ] | T540 | `app`: письмо на Портрете — текст с чипами, книги, «Обновить», скелетоны и пустые состояния | Claude, проверяю я | да | T539 |
| [ ] | T541 | `app`: действия письма — «★ В цель», «Повторить N навыков», «здесь что-то не так» | Claude, проверяю я | — | T540 |
| [ ] | T542 | `spec`: карточки, словарь, privacy и DPIA — по тому, что вышло | Claude | — | T541 |
| [ ] | T543 | Закрытие E37: стенд, гейт, архив, замер, входящие, промпт следующего эпика; выпуск E36 и E37 — по слову автора | я + Claude | — | T542 |

#### T533. `spec`: П-38 решён; R182, privacy и DPIA для письма; черновики юридических текстов

- **Цель:** письмо Портрета обработано по `docs/privacy.md` и DPIA до того, как его напишет код.
- **Сделать:** П-38 закрыт по решению автора, в регистре — его решение; R182 — «Письмо Портрета» и «Кто читает портрет» по решениям выше: письмо пишется при первом открытии Портрета в новом месяце и по «Обновить» по её правилу, хранится последнее, удаляется с профилем, входит в экспорт; порог «Портрета пока нет»; путь при закрытом ИИ; что письмо говорит и чего не говорит. `docs/privacy.md` — письмо как вид данных: что читает способность, что не читает (работу ученика), кто видит, срок, экспорт, удаление; что сказано ребёнку; «No pressure in the numbers» для письма. DPIA — процесс, профилирование по AADC, строка риска и меры, условия до первого ребёнка, версия журнала. Черновики `legal/` — следующая версия политики приватности и согласий и уведомлений называют письмо: кто читает, из чего пишется, что оно может ошибаться и как сообщить.
- **Как проверить:** `just docs-check`; проверки `legal/` по его правилу; бюджет R182 (`tools/docs-check/budgets.json`); `/code-review high`.
- **Разделы:** R182; П-38; `docs/privacy.md` — что видит ученик на когнитивной карте; `docs/dpia.md` — профилирование, риски и меры, условия до первого ребёнка; `legal/README.md`.
- **Не делать:** подписей и юридической бумажной работы — до первого ребёнка их нет; ввода черновиков в силу.

#### T534. `spec`: `learner_summary` в таблице допуска; контракт письма; экспорт с письмом

- **Цель:** у `tutor`, `api` и `app` есть один контракт письма.
- **Сделать:** `admission/` — способность `learner_summary`, открытая четырём категориям, с основанием в privacy, следующая версия 0.y таблицы, векторы; `contracts/` — письмо в `ProgressService`: чтение, которое пишет письмо месяца при первом открытии в новом месяце (или отдельный вызов записи — выбрать и назвать почему), «Обновить» с причиной отказа (нет новых задач, уже сегодня, ИИ закрыт, «Портрета пока нет»), письмо — абзацы с ID навыков и областей, книги по ID из списков модулей с «почему», дата, число задач и эссе; `ReportProblem` — письмо вместо попытки; `export/` — новая версия: письмо в `api.zip`; `contracts/README.md`; карточки `tutor` и `api` в `docs/architecture.md`.
- **Как проверить:** `just docs-check`; проверки `admission/`, `contracts/`, `export/` и типов по их правилам; `/code-review high`.
- **Разделы:** R182; `admission/README.md`; `contracts/README.md` — «The indicators»; `export/README.md`; карточки `tutor`, `api`.

#### T535. `spec`: макет письма по решениям — «Обновить» закрыта, ИИ закрыт, порог, запись при открытии, жалоба

- **Цель:** каждое состояние письма, которое построит `app`, одобрено автором до кода (R148).
- **Сделать:** сверить `cog-portrait-letter*`, `-writing`, `-report`, `-letter-empty` с решениями; добавить: письмо пишется при открытии (первое открытие в месяце), «Обновить» закрыта с причиной — нет новых задач, уже сегодня —, ИИ закрыт с письмом и без него, ошибка записи; `later-cog-*` — оставить как вид детских профилей; README макета — строки состояний, различия с документами, контраст.
- **Как проверить:** `just docs-check`; `just mockup-test`; скриншоты на iPad, телефоне и компьютере — автору (через контейнер `app`).
- **Разделы:** R182, R148, R168; README макета — строки `cog-portrait*`, `later-cog-*`.
- **Риски:** README макета ссылается на строки `CognitiveMap.dc.html` по номерам — сверить после правки.

#### T536. `tutor`: `learner_summary` — вход, промпт, схема, проверки формы, цена

- **Цель:** `tutor` пишет письмо из агрегатов по контракту.
- **Сделать:** по образцу `correct_answer_words`: запрос из агрегатов — индикаторы, навыки по состояниям, ловушки, цель, кандидаты книг, язык, стиль подачи возраста —, без работы ученика; промпт, версия, отпечаток; схема ответа — абзацы с ID навыков, книги по ID с «почему»; проверки формы — только известные ID, книги только из кандидатов, без слов пола, норм, сравнений; вид вызова и запись о цене; допуск через таблицу допуска; эталонные запросы.
- **Как проверить:** `go test` с `-update` по эталонам, проверки `tutor` по его правилу; `xrepo test tutor --epic e36`; `/code-review high`.
- **Разделы:** R182; карточка `tutor`; `admission/README.md`.
- **Решить при планировании:** кандидаты книг — все книги модулей профиля или отобранные `api` по навыкам письма; длина письма.

#### T537. `tutor`: eval-набор письма и допуск модели

- **Цель:** модель письма выбрана по замеру.
- **Сделать:** синтетический eval-набор — профили разных возрастов, языков, с целью и без, с бедным и богатым журналом; судья слов; прогон моделей от дешёвой; допущенная модель с доказательством; цена письма.
- **Как проверить:** прогон `tutor-eval`; проверки `tutor`; «Сделано» называет провайдера, вызовы и стоимость.
- **Стоимость:** настоящие вызовы ключом разработчика, потолок $3; выше — вопрос автору.
- **Разделы:** карточка `tutor`.

#### T538. `api`: письмо месяца — агрегаты, книги, запись при открытии, «Обновить», хранение, заглушка

- **Цель:** `api` отдаёт письмо по контракту.
- **Сделать:** миграция хранилища последнего письма профиля, каскад с профилем; агрегаты из журнала и ловушек за окно индикаторов; книги из `reading-list.yaml` модулей профиля; запись при первом открытии в новом месяце и по «Обновить» по её правилу; порог; допуск, квота и цена через `tutor`; заглушка в `tutorstub`.
- **Как проверить:** тесты `api` по его правилу; `xrepo test api --epic e36`; стенд с заглушкой и с `--ai`; `/code-review high`.
- **Разделы:** R182; `contracts/README.md`; карточка `api`; `docs/privacy.md` — письмо.

#### T539. `api`: письмо в экспорте и жалоба на письмо

- **Цель:** письмо входит в экспорт и принимает жалобу.
- **Сделать:** письмо в `api.zip` новой версии `export/`; `ReportProblem` с письмом.
- **Как проверить:** тесты `api`; векторы `export/`; `xrepo test api --epic e36`; `/code-review high`.
- **Разделы:** `export/README.md`; `contracts/README.md`.

#### T540. `app`: письмо на Портрете — текст с чипами, книги, «Обновить», скелетоны и пустые состояния

- **Цель:** письмо стоит на Портрете под пятью индикаторами, как в макете.
- **Сделать:** письмо — абзацы, навыки и области чипами (открывают окно на «Навыках»), книги рядом или под ним, строка «Написано ИИ … · может ошибаться»; скелетон чтения, «пишет…» при записи, «Портрета пока нет», «Обновить» с крышкой и причиной закрытия, ИИ закрыт, ошибка; i18n; `mockup-compare`; проход по ширине.
- **Как проверить:** тесты `app`; `mockup-compare` против клона `spec`; стенд `--ai`; `/code-review high`.
- **Разделы:** R182, R168; README макета — `cog-portrait*`; карточка `app`.

#### T541. `app`: действия письма — «★ В цель», «Повторить N навыков», «здесь что-то не так»

- **Цель:** из письма можно действовать.
- **Сделать:** «★ В цель» — как ★ окна навыка, под крышкой (R168), полная цель — «Цель полна — изменить»; «Повторить N навыков» — «Навыки» на окне навыка, ждущего дольше всех, по `selected` мозаики; «здесь что-то не так» — «Сообщить о проблеме» с текстом письма; экспорт новой версии, если `app` пишет его типы.
- **Как проверить:** тесты `app` (с фальшивыми таймерами — `fireEvent`); `mockup-compare`; стенд; `/code-review high`.
- **Разделы:** R182, R168; README макета — `cog-portrait-letter`, `cog-portrait-report`.

#### T542. `spec`: карточки, словарь, privacy и DPIA — по тому, что вышло

- **Цель:** документы `spec` описывают письмо, как оно вышло.
- **Сделать:** карточки `app`, `api`, `tutor` в `docs/architecture.md` — карточка `app` на пределе бюджета, строки письма берут место из неё; словарь — письмо Портрета; privacy и DPIA — по тому, что вышло; макет — различия с документами.
- **Как проверить:** `just docs-check`; `just mockup-test`.
- **Разделы:** карточки; `tools/docs-check/budgets.json`.

#### T543. Закрытие E37: стенд, гейт, архив, замер, входящие, промпт следующего эпика; выпуск E36 и E37 — по слову автора

- **Цель:** E37 закрыт, выпуск E36 и E37 готов к слову автора.
- **Сделать:** стенд `--ai` — проход; гейт `xrepo gate --epic e36`; архив `docs/plan/E37.md`; замер строкой measurements; `just inbox`; заметки о выпуске — порядок `spec`, `skill-map`, `tutor`, `api`, `app`, пин `spec` в `api`, пол отката `api` v0.1.92 — в документ отката `infra`, исполнителем `infra` в этой задаче; Д316 — возврат на пин `modules` с `skill_areas`; строка следующего эпика с тем, что E37 оставил — вид ребёнка и PIN с детскими профилями; промпт.
- **Мой шаг:** слово на выпуск (`xrepo ship e36`) и на деплой через `infra`.
- **Не делать:** выпуск и деплой без слова автора.
