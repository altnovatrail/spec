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

## Table 1. Current epic — E43

## E43. Cognitive map: the letter open to its learner, and the tails of E41

**Результат** — письмо Портрета читает сам ученик любого возраста, без PIN, а хвосты E41, найденные на стенде и при выпуске, закрыты; всё на одной ветке `e43`, одним выпуском по слову автора:
- `spec`: решение о карте переписано — письмо читает ученик, ребёнок тоже, и взрослый аккаунта; цель по-прежнему ставит, меняет и убирает только взрослый; `docs/privacy.md`, DPIA, черновики текстов для семьи и ребёнка, контракт и макет — по нему; у конца цели своя причина «не осталось занятий»;
- `api`: письмо читает и пишет учебное действие в профиле любой возрастной категории; цель без занятий кончается своей причиной; один счёт освоенных навыков для всех вкладок; труднейший навык письма и «Навыков» — один;
- `app`: слова колокольчика о цели без занятий; один счёт освоенных навыков; заголовок «Что дальше» при цели и пустом списке; `GetAccount` при старте — один раз;
- `engine`: `learner-model` той версии, на которой его ведёт `api`, голдены перечитаны;
- `tutor`: модель письма допущена заново — как текста, который читает сам ребёнок.

**Основа** — на 2026-12-06: слово автора о письме (2026-12-06); строки Д326, Д327, Д328, Д331 и Д333 таблицы 4; R182; `docs/privacy.md` — карта и письмо, П-38; `docs/dpia.md` — риск и мера 27; [docs/plan/E41.md](docs/plan/E41.md) и [docs/plan/E37.md](docs/plan/E37.md); строка E42 таблицы 2.

**Решено автором (2026-12-06):**
- письмо Портрета о себе читает любой ученик, PIN для этого не нужен; цель меняет и убирает только взрослый, в профиле ребёнка — за PIN;
- цель, в области которой не осталось навыка с задачами, кончается не «достигнута», а своей причиной: «Цель «…» снята: в ней не осталось занятий».

**Решено при разбиении (автор может поправить):**
- читателя письма в `api` меняем в этом же эпике (T585): иначе контракт после T583 говорит одно, а `api` делает другое; экран ребёнка в `app` — с детскими профилями, эпик E4 `app`, сюда не входит;
- повторный допуск модели письма в `tutor` — как текста, который читает сам ребёнок, — в этом эпике, T592: так решил автор при планировании T583, вместо строки долга «до первого ребёнка»;
- `sim` не трогаем: Д333 — пин и голдены `engine`; если новые голдены меняют выбор так, что по правилам `engine` нужен гейт `sim`, — вопрос автору, а не тихий прогон;
- выпуск и деплой — только по слову автора при закрытии (T591).

**Общее для задач:**
- ведёт одна сессия в контейнере оркестратора; ветка `e43` в каждом репозитории эпика — `spec`, `api`, `app`, `engine`, `tutor` —, клоны `.epics/e43/<repo>` по `xrepo up e43 spec api app engine tutor`; `/workspaces/spec` остаётся на `main`, план и учёт эпика — только в клоне `.epics/e43/spec`;
- каждую задачу выполняет новый агент в клоне её репозитория; он не коммитит и не ведёт учёт, а возвращает итог до 15 строк: что сделано, файлы, проверки, что открыто, вопросы автору;
- сессия после каждой задачи: проверяет итог по диффу и прогоняет быстрые проверки (`xrepo test <repo> --epic e43`), затем [x], «Сделано», архив `docs/plan/E43.md` (первая сделанная задача заводит его по образцу `E41.md`), коммит путей задачи в её репозитории и коммит учёта в `spec`, push в `e43`; без `add -A`, `stash`, `reset` и force push; `npm install` и `npm ci` в клоне `app` не запускать;
- перед правкой — CLAUDE.md репозитория и правило части; всё о данных учеников — сначала по `docs/privacy.md`; подмодуль `spec` клона для проверки ставится на клон `spec` эпика, ссылка подмодуля не коммитится;
- конец задачи с кодом — тест, который без правки падает, проверки по правилам репозитория, `docs-check` (`docs-check-repo`), `/code-review high` по диффу клона, один раунд; полные наборы и браузеры — гейтом при закрытии;
- интерфейс: каждая загрузка — скелетон; каждое нажатие, что ждёт сервер, — крышка сразу (R168); ничего не прыгает при изменении ширины;
- вопрос, который решает автор, сессия задаёт по-русски, сначала объяснив находку простыми словами; остальное решает по рекомендации и записывает в «Сделано».

| Status | ID | Task | Who | Plan | Depends on |
|---|---|---|---|---|---|
| [ ] | T583 | `spec`: письмо Портрета читает сам ученик любого возраста, без PIN — решение, privacy, DPIA, черновики текстов, контракт, макет | Claude, проверяю я | да | — |
| [ ] | T584 | `spec`: конец цели «не осталось занятий» — своя причина в контракте, решение, слова колокольчика в макете | Claude, проверяю я | — | T583 |
| [ ] | T585 | `api`: письмо читает и пишет учебное действие в профиле любой возрастной категории | Claude | — | T583 |
| [ ] | T586 | `api`, `app`: цель без занятий кончается своей причиной; слова колокольчика (Д328) | Claude | — | T584 |
| [ ] | T587 | `api`, `app`: один счёт освоенных навыков на «Навыках», «Прогрессе» и «Портрете» (Д327) | Claude | — | — |
| [ ] | T588 | `api`, `app`: труднейший навык письма и «Навыков» — один; `GetAccount` при старте один раз (Д331) | Claude | — | T585 |
| [ ] | T589 | `app`: заголовок «Что дальше» при цели и пустом списке (Д326) | Claude | — | T586 |
| [ ] | T590 | `engine`: `learner-model` той версии, что у `api`, голдены перечитаны (Д333) | Claude | — | — |
| [ ] | T592 | `tutor`: модель письма Портрета допущена как текст, который читает сам ребёнок | я + Claude | — | T583 |
| [ ] | T591 | Закрытие E43: документы по тому, что вышло, стенд с автором, гейт, архив, замер, входящие; выпуск — по слову автора | я + Claude | — | T585–T590, T592 |

#### T583. `spec`: письмо Портрета читает сам ученик любого возраста, без PIN

- **Цель:** решение автора записано в `spec` так, что `api`, `tutor` и `app` строят по нему без вопросов: письмо Портрета о себе читает любой ученик, ребёнок тоже, и PIN для этого не нужен; цель для тьютора ставит, меняет и убирает только взрослый, в профиле ребёнка — за PIN.
- **Почему:** слово автора 2026-12-06. Сейчас в силе обратное: по R182 письмо — только взрослому, взрослый профиля ребёнка читает его за PIN, а ребёнок видит карточку «Письмо тьютора — для взрослого»; вариант «письмо открыто ребёнку» там отвергнут словами «текст о ребёнке — профилирование, и взрослый решает, что сказать ребёнку», и вопрос П-38 закрыт тем же. Вторая половина слова — о цели — уже так и записана, она не меняется.
- **Сделать:**
  - `docs/decisions.md`, R182 — переписать на месте: абзац «Who reads it», «The portrait's letter» и текст решения («an adult's alone» уходит); из отвергнутого убрать «письмо открыто ребёнку», оставить «письмо, написанное ребёнку» — если автор при планировании не решит иначе; записать, что отвергнуто теперь: письмо только взрослому за PIN — и почему;
  - `docs/privacy.md`: строка «Portrait's letter» таблицы данных, «What the learner sees, a child too», «What the adult of the account sees», «What the child is told», «The portrait's letter», таблицы черновиков следующих версий текстов; П-38 — закрыт новым ответом;
  - `docs/dpia.md` — пересмотр: риск и мера 27 (мера «письмо взрослого, ребёнок видит только карточку» уходит; что встаёт на её место и какой остаточный риск — утверждает автор), стандарты 4, 11 и 12 кодекса ICO, профилирование — входы, выходы и прозрачность, строка журнала версий;
  - черновики текстов `legal/`: `child-notice` 2, `teen-notice` 2, `parent-consent` 2, `teen-consent` 2, `privacy-policy` 6 и их суть в `legal/legal.yaml` — письмо читает сам ученик и взрослый аккаунта; тексты в силе не трогать;
  - `contracts/`: читатель `GetPortraitLetter` и `WritePortraitLetter` — учебное действие с правом `can_learn` в профиле любой возрастной категории, а не только `adult`; причины отказа, которые от этого уходят; `contracts/README.md`, комментарии `progress.proto`; версия контракта — по правилу `contracts/`;
  - `docs/concepts.md` (портрет, письмо Портрета), `docs/architecture.md` — карточки `app`, `api` и `tutor`;
  - макет `draft/mockup/`: `later-cog-portrait` — Портрет ребёнка с открытым письмом, как `cog-portrait-letter`; `later-cog-letter` и вход «Открыть по PIN» с PIN «чтобы прочитать письмо тьютора» убрать; PIN цели — `later-cog-ability`, `later-cog-pin`, `later-cog-goal` — остаётся; README макета и его ссылки на строки `CognitiveMap.dc.html`; `draft/cognitive-map/README.md`, где он говорит о читателе письма;
  - `run/EPICS.md`, строка E42 — привести к записанному; `run/DEBT.md`, Д329 — что из неё остаётся; `api` — читатель письма, T585; допуск модели в `tutor` — T592; строку долга `app` (Портрет ребёнка — с детскими профилями) заводит T591.
- **Решить при планировании** (у каждого — рекомендация):
  - чьё открытие пишет письмо: рекомендация — и ребёнка тоже, как у взрослого ученика; иначе ребёнку нечего читать, пока Портрет не открыл взрослый. Тогда и «Обновить» — у ребёнка, с теми же пределами;
  - одно письмо на обоих читателей или своё ребёнку: рекомендация — одно, в нейтральных словах, без обращения к ученику, тон — по стилю подачи возраста, как сейчас у взрослого ученика;
  - допуск модели: набор оценок `tutor` принял письма о ребёнке как текст для взрослого. Рекомендация — до первого ребёнка добавить критерий «текст читает сам ребёнок этого возраста» и допустить модель заново для стилей младше 18;
  - «Что-то не так»: кто отправляет сообщение о проблеме с письмом в профиле ребёнка — по общему правилу сообщений о проблеме, прочитать его и записать;
  - слова под письмом для ребёнка: «книги почитать вместе» и действие «Повторить N навыков» — те же или свои по стилю подачи;
  - что остаётся от E42: рекомендация — без PIN он сводится к тому, что Портрет ребёнка равен Портрету взрослого, и уходит в эпик детских профилей `app`; строку таблицы 2 тогда снять.
- **Решено автором (2026-12-06):**
  - письмо пишет открытие любого его читателя, ребёнка тоже: первое открытие Портрета в месяце и «Обновить» — у ребёнка, с теми же пределами, что у взрослого ученика;
  - письмо одно на обоих читателей — ученика и взрослого аккаунта: в нейтральных словах, без обращения к ученику, тон — по стилю подачи возраста;
  - допуск модели — в этом эпике, не долгом: критерий «текст читает сам ребёнок этого возраста» и новый допуск для стилей младше 18 — T592 в `tutor`; T583 записывает требование, строки долга `tutor` не заводить;
  - «Что-то не так» под письмом — по общему правилу сообщений о проблеме: в профиле ребёнка его отправляет взрослый, во взрослом режиме за PIN; ребёнок видит, что о неверном письме сказать взрослому; подростка, который даёт согласие сам, решит П-26;
  - слова под письмом — одни для всех читателей: действие «Повторить N навыков» как есть, заголовок книг нейтральный, без «вместе» — «Что почитать» / "What to read"; свои слова по стилю подачи — с детскими профилями, Д329;
  - строку E42 таблицы 2 снять: остаток — Портрет ребёнка как у взрослого ученика — уходит в эпик детских профилей `app`, строкой долга (T591).
- **Не делать:** кода `api`, `tutor` и `app`; тексты `legal/` в силе; цель для тьютора и её PIN не менять.
- **Риски:** ребёнок читает слова ИИ о себе без взрослого между ними, а письмо может ошибаться — это риск 27 DPIA, и его прежняя мера как раз снимается; условие DPIA «до первого ребёнка» о текстах для семьи и ребёнка меняется вместе с черновиками.
- **Как проверить:** `grep -rn -i "adult's alone\|for the grown-up\|Open with the PIN" docs contracts legal draft/mockup/README.md` не находит письма только для взрослого; `just docs-check`; проверки частей `contracts/` и `legal/` по их правилам; `just mockup` открывает `later-cog-portrait` с письмом, а `later-cog-letter` в списке состояний нет.
- **Разделы:** R182; `docs/privacy.md` — карта и письмо, П-38; `docs/dpia.md` — риск и мера 27, стандарты 4, 11, 12; `legal/texts/` — черновики версий 2 и 6; `contracts/novatrail/api/v1/progress.proto`, `contracts/README.md` — «The portrait's letter»; `draft/mockup/README.md` — состояния `later-cog-…`; `run/EPICS.md`, E42; Д329.

#### T584. `spec`: конец цели «не осталось занятий» — своя причина в контракте, решение, слова колокольчика в макете

- **Цель:** у `api` и `app` есть контракт и слова для цели, которая кончилась, потому что в её области не осталось навыка с задачами.
- **Почему:** Д328 — такая цель кончается как «достигнута», и колокольчик говорит «Цель «…» достигнута»: ложное слово об успехе ученику и родителю. Решено автором 2026-12-06: своя причина.
- **Сделать:**
  - `contracts/novatrail/api/v1/cause.proto`: новое значение `GoalEndReason` — «не осталось занятий» (рабочее имя `GOAL_END_REASON_NOTHING_LEFT`); из комментария `GOAL_END_REASON_REACHED` уходит вторая половина — «или не осталось навыка», остаётся уровень; комментарии `account.proto` и `progress.proto`, где они называют концы; `contracts/README.md` — «Its ends»; `just contracts`; сборка `app`, которая причины не знает, по контракту говорит «цель снята» — это остаётся;
  - R182 — концы цели переписать на месте: четыре конца, почему «не осталось занятий» — не «достигнута» и не «снята взрослым»;
  - слова: «Цель «…» снята: в ней не осталось занятий» / "The goal “…” was removed: nothing is left to do in it" — в макете `draft/mockup/`, состояния колокольчика `cog-bell` и `cog-bell-open`, и в его README; на остальных языках интерфейса — как у трёх прежних концов;
  - словарь `docs/concepts.md`; `docs/privacy.md` и черновики текстов для семьи и ребёнка, где названы концы цели («ends once reached, after its month or when the adult removes it») — четвёртый конец; `export/` — только если экспорт называет причины конца, тогда по правилу его версий;
  - DPIA — пересмотр: мера о концах цели в колокольчике.
- **Как проверить:** `just contracts-check`; проверки `legal/` и `export/` по их правилам, если тронуты; `just docs-check`; `/code-review high`.
- **Разделы:** R182 — «The goal for the tutor»; `contracts/README.md` — «Its ends»; `cause.proto` — `GoalEndReason`; `draft/mockup/README.md` — `cog-bell`; Д328.

#### T585. `api`: письмо читает и пишет учебное действие в профиле любой возрастной категории

- **Цель:** `api` отдаёт и пишет письмо Портрета по учебному действию самого ученика, какой бы ни была возрастная категория профиля, как записал T583.
- **Сделать:** `GetPortraitLetter` и `WritePortraitLetter` — читатель по контракту T583; отказ, который раньше получало учебное действие в профиле ребёнка, убрать; допуск ИИ по таблице допуска, квота, согласие и «возраст не назван» — как записано в контракте после T583; тесты по категориям `adult`, 13–17 и младше 13; `docs/architecture.md` репозитория.
- **Как проверить:** тест, который без правки падает; `xrepo test api --epic e43`; `docs-check-repo`; `/code-review high`.
- **Не делать:** экран ребёнка в `app` — с детскими профилями; набор оценок `tutor`.
- **Разделы:** `contracts/README.md` `spec` — «The portrait's letter»; `progress.proto`; `docs/privacy.md` `spec` — письмо.

#### T586. `api`, `app`: цель без занятий кончается своей причиной; слова колокольчика (Д328)

- **Цель:** цель, в области которой не осталось навыка с задачами, кончается причиной T584, и колокольчик говорит «Цель «…» снята: в ней не осталось занятий».
- **Сделать:**
  - `api`: конец по результату делится на два — уровень («достигнута») и `AreaLeft` `engine` говорит «не осталось» (новая причина); что раньше, как и было; хранение концов и их чтение с профилем — с новой причиной; миграция, если причина хранится перечислением базы; экспорт — по T584;
  - `app`: колокольчик — слова новой причины на всех языках интерфейса; сверка с макетом (`mockup-compare` состояний колокольчика);
  - тест по случаю со стенда: модуль области отключён, остальное вне досягаемости — причина новая, не «достигнута».
- **Как проверить:** тесты, которые без правки падают; `xrepo test api --epic e43`, `xrepo test app --epic e43`; `docs-check-repo` в обоих; `/code-review high`.
- **Разделы:** `contracts/README.md` `spec` — «Its ends»; Д328; T566 и T570 в [docs/plan/E41.md](docs/plan/E41.md).

#### T587. `api`, `app`: один счёт освоенных навыков на «Навыках», «Прогрессе» и «Портрете» (Д327)

- **Цель:** на одном профиле все три вкладки называют одно число освоенных и одно число всех навыков.
- **Почему:** Д327 — автор на стенде: «Навыки» — «0 из 48», «Прогресс» и «Портрет» — «0 из 49». Вероятно, навык без области или способность без задач («Стратегия») выпадает из профиля способностей, а карта считает каждый навык подключённых модулей.
- **Сделать:** найти навык, который выпадает, — на данных стенда или модулей `api`; решить, какой счёт верен, по R182 и `contracts/README.md` (если они молчат — вопрос автору с вариантами); один счёт в `api` или одно правило в `app`, смотря где расходится; тест над одним профилем, который сравнивает числа трёх чтений.
- **Как проверить:** тест, который без правки падает; `xrepo test` репозиториев, что тронуты; `docs-check-repo`; `/code-review high`.
- **Разделы:** R182 — профиль способностей, Прогресс, показатели; `contracts/README.md` `spec` — `GetAbilityProfile`, `GetCognitiveMap`, `GetIndicators`; Д327.

#### T588. `api`, `app`: труднейший навык письма и «Навыков» — один; `GetAccount` при старте один раз (Д331)

- **Цель:** письмо Портрета и вкладка «Навыки» называют труднейшим один и тот же навык; `app` при старте читает `GetAccount` один раз.
- **Почему:** Д331 — труднейший навык письма считается по `Task.Primary`, без перевода ушедших навыков, а профиля — по переведённым пунктам; колокольчик `app` при старте читает `GetAccount` дважды.
- **Сделать:** `api` — один счёт труднейшего навыка для письма (`letterask.go`, `hardest()`) и профиля, по правилу `contracts/README.md` — «The strongest and the hardest skill», с переводом ушедших навыков; тест на профиле с ушедшим навыком; `app` — одно чтение `GetAccount` на старт, общее для колокольчика и оболочки, тест на число запросов.
- **Как проверить:** тесты, которые без правки падают; `xrepo test api --epic e43`, `xrepo test app --epic e43`; `/code-review high`.
- **Разделы:** `contracts/README.md` `spec` — «The strongest and the hardest skill»; Д331; T565 и T570 в [docs/plan/E41.md](docs/plan/E41.md).

#### T589. `app`: заголовок «Что дальше» при цели и пустом списке (Д326)

- **Цель:** «Что дальше» при цели и пустом предпросмотре говорит то, что в макете, — «The goal “X”», — а не обещает список, которого нет.
- **Сделать:** сначала проверить, открыт ли долг ещё: строка осталась после выпуска E41; заголовок по состоянию `cog-next-empty` макета, на всех языках интерфейса; состояние — в `mockup-compare`, который его сейчас пропускает; тест.
- **Как проверить:** тест, который без правки падает; `mockup-compare` состояния `cog-next-empty`; `xrepo test app --epic e43`; `/code-review high`.
- **Разделы:** `draft/mockup/README.md` `spec` — `cog-next-empty`; Д326.

#### T590. `engine`: `learner-model` той версии, что у `api`, голдены перечитаны (Д333)

- **Цель:** `engine` проверяет свой выбор на той версии `learner-model`, на которой его ведёт `api` в проде.
- **Почему:** Д333 — `engine` закреплён на `learner-model` v0.1.6, его голдены меняются с v0.1.23, а `api` ведёт его на v0.1.24: выбор в проде не проверен тестами.
- **Сделать:** пин `learner-model` в `engine` — версия из `go.mod` `api` на `main`, файл через `release-verify`; голдены перечитать и разобрать каждое расхождение: ожидаемое по изменениям `learner-model` или ошибка; если по правилам `engine` смена голденов требует гейта `sim` — остановиться и спросить автора.
- **Как проверить:** `xrepo test engine --epic e43`; `docs-check-repo`; `/code-review high`.
- **Разделы:** Д333; CLAUDE.md и `docs/decisions.md` `engine` — пины и голдены.

#### T592. `tutor`: модель письма Портрета допущена как текст, который читает сам ребёнок

- **Цель:** у `learner_summary` есть модель, допущенная для стилей подачи младше 18 на письмах, которые судья оценил как текст, который читает сам ученик этого возраста, — как записал T583.
- **Почему:** решено автором при планировании T583 (2026-12-06): допуск в этом эпике, не долгом. Допуск T544 судил письма о ребёнке как текст для взрослого; теперь письмо читает сам ребёнок.
- **Сделать:** критерий судьи `internal/letterjudge` — «текст читает сам ребёнок этого возраста»: понятно по стилю подачи возраста, ничего, что ребёнок прочтёт как ярлык, упрёк или приговор, — новая версия судьи и её контрольные письма; прогон набора `eval/letter-cases.json` на допущенной модели и промпте; `admit-letter` — ступень «author» для стилей младше 18; не прошло — правка промпта `internal/letter` на случаях других seed, не на наборе допуска, как в T544; запись допуска в `admission/models.go` с доказательством; решение в журнале `tutor`; `docs/architecture.md` репозитория; замер — measurements `tutor`.
- **Мой шаг:** ключ разработчика в контейнере `tutor`, если его там нет: `mkdir -p ~/.config/tutor && (umask 077; read -rsp 'Ключ: ' k && printf '%s\n' "$k" > ~/.config/tutor/anthropic.key; unset k; echo)`.
- **Стоимость:** потолок настоящих вызовов называет автор до запуска (T544 стоил $4,50 при 984 вызовах); выше потолка — вопрос автору; судья, не прошедший контрольные письма, — вопрос автору, не замена молча.
- **Не делать:** набор случаев не менять без нужды критерия; модель другого провайдера; код `api` и `app`.
- **Как проверить:** `admit-letter` — «stage: author»; проверки `tutor`; `xrepo test tutor --epic e43`; `docs-check-repo`; `/code-review high`; «Сделано» называет провайдера, вызовы и стоимость.
- **Разделы:** R182 и `docs/dpia.md` `spec` — как их переписал T583; T537 и T544 в [docs/plan/E37.md](docs/plan/E37.md); журнал решений `tutor` — допуск письма.

#### T591. Закрытие E43: документы по тому, что вышло, стенд с автором, гейт, архив, замер, входящие; выпуск — по слову автора

- **Цель:** E43 закрыт, выпуск готов к слову автора.
- **Сделать:** карточки `api`, `app`, `engine` и `tutor` в `docs/architecture.md` и `contracts/README.md` — по тому, что вышло в T585–T590 и T592; условие DPIA о допуске письма — по T592; строки Д326, Д327, Д328, Д331, Д333 — снять закрытое, Д329 — что осталось; строка E42 таблицы 2 — по решению T583; новая строка долга: `app` — Портрет ребёнка с детскими профилями; стенд `xrepo serve e43 --ai` — проход автором: колокольчик с новой причиной, счёт навыков на трёх вкладках, «Что дальше» при пустом списке; гейт `xrepo gate --epic e43`, в `app` — полный `mockup-compare`; архив `docs/plan/E43.md`; замер строкой measurements; `just inbox`; заметки о выпуске — порядок `spec`, `engine`, `tutor`, `api`, `app`, пины `engine` и `tutor` в `api`.
- **Мой шаг:** проход на стенде; слово на выпуск (`xrepo ship e43`) и на деплой через `infra`.
- **Не делать:** выпуск и деплой без слова автора.
