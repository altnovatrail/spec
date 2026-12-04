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

## Table 1. Current epic — E41

## E41. Cognitive map: the tab Skills as a profile of abilities, one goal

**Результат** — вкладка «Навыки» когнитивной карты по макету [draft/cognitive-map-skills/](draft/cognitive-map-skills/README.md), на ветке `e36` вместе с невыпущенными E36 и E37, одним выпуском E36, E37 и E41 по слову автора:
- `spec`: R182 переписан — «Навыки» как профиль способностей, одна цель-область, её конец по результату и по месяцу, читатели; решения о колокольчике, иконках, крышке и «Дальше» — по нему; словарь, `docs/privacy.md` и DPIA — ребёнок видит профиль и уведомления о цели; контракты, экспорт версии 10; состояния `draft/mockup/`, одобренные автором до кода (R148);
- `engine`: цель — одна область; `sim`: оценка цели с одной областью;
- `api`: чтение профиля способностей по модулям; одна цель — сохранение, снятие старых целей, конец по результату, по месяцу и вручную, концы цели в профиле;
- `skill-map`: цель — одна ★ без номеров;
- `app`: вкладка — строка на способность, окно способности, фильтр модулей, лист навыков; одна цель из окна способности, полоса цели со сроком; уведомление о конце цели в колокольчике; лист цели и весь его код удалены.

**Основа** — на 2026-12-04: строка E41 таблицы 2 (из неё — этот результат); макеты и бриф [draft/cognitive-map-skills/](draft/cognitive-map-skills/README.md), холст «Точные науки: модули добавляются»; R182, R148, R168, R140, R90, R78, R176, R135; `docs/privacy.md` — что видит ученик на когнитивной карте; `docs/dpia.md`; `format/areas.yaml`; E33 — цель в `engine` и `api` ([docs/plan/E33.md](docs/plan/E33.md)); E36 и E37 — карта и письмо на ветке `e36` ([docs/plan/E36.md](docs/plan/E36.md), [docs/plan/E37.md](docs/plan/E37.md)).

**Выяснилось при разбиении:**
- агрегатов по способности нет нигде: `api` отдаёт состояния навыков; доли «с первой попытки» и «с подсказкой» — по профилю (`GetIndicators`) и по навыку внутри письма (`letterask.go`, `hardest()`); «месяц назад» — из замера начала окна (`cognitive.go`, `window_start`); ни одно чтение карты не берёт фильтр модулей;
- уведомлений на сервере нет: колокольчик `app` (`Shell.tsx`, `Bell()`) читает только юридические тексты, «просмотрено» — в localStorage; R140 и DPIA говорят «без уведомлений»;
- в `app` только профиль взрослого владельца; детские профили и PIN профиля — позже;
- код цели: `app` — `GoalSheet.tsx`, `goal.ts`, около 500 строк CSS листа, `GoalBar`, `NextButton`, `PreviewList` и `usePreview` с черновиком листа, `goalSign()` над задачей, отметки пунктов в Прогрессе (`chart.ts`), «★ В цель» письма, ★ навыка в мозаике; `skill-map` — номера цели в мозаике и в недельном виде, событие `skillgoal`; `api` — `goal_items` до трёх пунктов (миграции 0035–0038), `SetGoal`, `PreviewGoal` с черновиком, экспорт; `engine` — очередь пунктов [1], [1,2], [1,2,1,3] и пункты-навыки; `sim` — оценки `goal-1` и `goal-2`, популяции `T-none`, `T-area`, `T-skill`; экспорт версии 9 — `goal` до трёх пунктов;
- `learner-model` не меняется: факт «цель задана» хранит до трёх пунктов, старые факты журнала читаются и дальше, снятая цель — `GoalSet(nil, at)`;
- «Алгоритмы и планирование» на макете — иллюстрация будущей области: в `format/areas.yaml` её нет, E41 областей не добавляет;
- бюджеты разделов `app` в `docs/architecture.md` почти полны; клонов `engine` и `sim` в `.epics/e36` нет.

**Решено автором (2026-12-04, разбиение):**
- читают все: ученик, ребёнок тоже, и взрослый; цель ставит и снимает только взрослый — у ребёнка за PIN, когда появятся детские профили; ребёнок видит цель и уведомления о её конце;
- цель одна — способность или никакой, ставится только «★ Сделать целью» в окне способности; кнопки «Задать цель» в полосе нет; сохранённые цели при переходе снимаются все;
- цель кончается по результату — способность «уверенно» или в ней не осталось навыка в пределах досягаемости, что раньше, — и через месяц после постановки, жёсткий предел; в полосе цели — срок: «★ Стратегия · 58 из 100 · до 4 января»;
- конец цели — уведомление в колокольчике, только внутри приложения, без push и почты: «Цель «Стратегия» достигнута», «Цель «Стратегия» снята: прошёл месяц», «Цель «Стратегия» снята»; его видят ребёнок в своём профиле и родитель в своём;
- «Навыки: N из M» в окне способности открывает лист навыков способности по модулям — название и состояние, нажатие ведёт на карту навыков модуля;
- «Дальше» остаётся; уходит только предпросмотр в листе цели — вместе с листом;
- метки «сильная сторона» и «зона роста» считаются среди способностей, видимых при фильтре;
- только точные науки; без «Подключить модуль» и без строк новостей о модулях.

**Решено при разбиении (автор может поправить):**
- числа считает `api`: новое чтение `GetAbilityProfile` — по каждой паре «способность × модуль»: уровень 0–100, задачи, уровень в начале окна, освоено и всего навыков, доли с первой попытки и с подсказкой, сильнейший и труднейший навык с ловушкой; `app` складывает выбранные модули сам, взвешивая по задачам, — фильтр без запроса и без крышки;
- уровень — среднее оценок навыков области, у которых есть журнал, взвешенное задачами; полоса уверенности — из неопределённости модели по навыкам области, без новой постоянной; пороги — в R182, их берут и `api`, и `app`; слова: «уверенно» от 80, «хорошо» от 65, «развивается» от 50, ниже — «складывается»; «мало данных» — меньше 20 задач; «новая способность» — нет уровня месяц назад; бледная часть модуля — меньше 15 задач;
- цель достигнута: уровень от 80 и не «мало данных», либо `engine` в области ничего не даёт; конец проверяет `api` после каждого ответа и при чтении цели, месяц — по сроку при чтении; без расписания и без `infra`;
- концы цели хранит `api` — область, причина, когда — и отдаёт с профилем; «просмотрено» — как у юридических текстов; уведомление взрослому о цели ребёнка в профиле взрослого — с детскими профилями, строкой долга при закрытии;
- профиль рисует `app`, не `skill-map`: числа приходят готовыми, графа навыков в нём нет; мозаика остаётся в `skill-map`, без цели, вкладка её больше не берёт;
- «★ В цель» письма Портрета убирается: цель ставится только из окна способности;
- слова и числа одни для всех возрастов, ловушка труднейшего навыка видна и ребёнку — её же называет подсказка наставника; слова по стилю подачи возраста — с детскими профилями, строкой долга при закрытии;
- `engine`: цель — одна область, очередь пунктов и пункты-навыки удалены; `sim` — оценка `goal-3` без `T-skill`.

**Общее для задач:**
- задача через репозитории (R166): `spec`, `engine`, `sim`, `api`, `skill-map`, `app`; каждую задачу выполняет исполнитель оркестратора в контейнере своего репозитория, в клоне `.epics/e36/<repo>` на ветке `e36`; `engine` и `sim` — `xrepo up e36 engine sim` перед первой их задачей; подмодуль `spec` клона для проверки — на клон `spec` (`git -C spec fetch /workspaces/.epics/e36/spec HEAD && git -C spec checkout --detach FETCH_HEAD`), ссылка подмодуля не коммитится; перед правкой — CLAUDE.md репозитория и правило части; всё о данных учеников — сначала по `docs/privacy.md`;
- исполнитель не коммитит и не ведёт учёт; [x], «Сделано», архив `docs/plan/E41.md` (первая сделанная задача заводит его по образцу `E37.md`), коммит путей задачи и коммит учёта в `spec`, push в `e36` — у сессии карты после «годится» автора; без `add -A`, `stash`, `reset` и force push; `npm install` и `npm ci` в клоне `app` не запускать;
- интерфейс: без статичных панелей; ничего не прыгает при изменении ширины; каждая загрузка — скелетон; каждое нажатие, что ждёт сервер, — крышка сразу и окно через 0,3 с (R168); текста — минимум;
- макет автор смотрит скриншотами, работу `app` — на стенде `xrepo serve e36 --ai` из клона `spec` e36, с проходом по ширине;
- конец задачи — тест, который без правки падает, проверки по правилам репозитория, `xrepo test <repo> --epic e36`, `docs-check` (`docs-check-repo`), `/code-review high` по диффу клона, один раунд.

| Status | ID | Task | Who | Plan | Depends on |
|---|---|---|---|---|---|
| [ ] | T560 | `spec`: R182 переписан — профиль способностей, одна цель-область, её конец, читатели; решения о колокольчике, иконках, крышке и «Дальше»; словарь; privacy и DPIA | Claude, проверяю я | — | — |
| [ ] | T561 | `spec`: контракты — цель одной областью со сроком, концы цели, `GetAbilityProfile`, `PreviewGoal` без черновика, история; экспорт версии 10 | Claude, проверяю я | — | T560 |
| [ ] | T562 | `spec`: макет `draft/mockup/` — новая вкладка «Навыки», окно, фильтр, лист навыков, полоса цели со сроком, колокольчик, вид ребёнка; состояния листа цели убраны | Claude, проверяю я | — | T560 |
| [ ] | T563 | `engine`: цель — одна область; очередь пунктов и пункты-навыки удалены | Claude | — | T561 |
| [ ] | T564 | `sim`: оценка `goal-3` с одной областью, справедливость по классам, гейт | Claude | — | T563 |
| [ ] | T565 | `api`: `GetAbilityProfile` — способность × модуль, начало окна, доли, сильнейший и труднейший навык | Claude, проверяю я | да | T561 |
| [ ] | T566 | `api`: одна цель — `SetGoal`, снятие старых целей, конец по результату, месяцу и вручную, концы цели в профиле, экспорт версии 10 | Claude, проверяю я | да | T563, T565 |
| [ ] | T567 | `skill-map`: цель — одна ★ без номеров в недельном виде; цель из мозаики убрана | Claude | — | T561 |
| [ ] | T568 | `app`: вкладка «Навыки» — строки, окно способности, фильтр модулей, лист навыков, скелетон | Claude, проверяю я | да | T562, T565 |
| [ ] | T569 | `app`: одна цель — ★ в окне способности, полоса со сроком; лист цели и весь его код удалены | Claude, проверяю я | — | T566, T567, T568 |
| [ ] | T570 | `app`: уведомления о конце цели в колокольчике | Claude | — | T569 |
| [ ] | T571 | `spec`: карточки компонентов, словарь, privacy и DPIA — по тому, что вышло | Claude | — | T564, T570 |
| [ ] | T572 | Закрытие E41: стенд с автором, гейт, архив, замер, входящие; выпуск E36, E37 и E41 — по слову автора | я + Claude | — | T571 |

#### T560. `spec`: R182 переписан — профиль способностей, одна цель-область, её конец, читатели; решения о колокольчике, иконках, крышке и «Дальше»; словарь; privacy и DPIA

- **Цель:** новая вкладка и одна цель описаны решением и проверены по `docs/privacy.md` и DPIA до того, как их напишет код.
- **Сделать:** R182 — «Навыки» как профиль способностей по решениям эпика: строка на область по подключённым модулям, уровень, его слово и полоса, отметка месяц назад, части модулей, метки, окно способности, лист навыков, фильтр модулей, пороги; читают все, цель ставит только взрослый; цель — одна область, «★ Сделать целью» в окне, срок — месяц, конец по результату, по месяцу и вручную, уведомление о конце; что убрано и почему, что отвергнуто — три пункта цели, цель-навык, лист цели, мозаика на вкладке, бессрочная цель, профиль в `skill-map`. По нему: R140 и R90 — уведомление о конце цели в колокольчике, только в приложении; R78 — без ↑ ↓ × листа цели; R168 — крышка «Сохраняем цель…» только у ★ окна; R176 — «Дальше» к одной цели; R135 и R107 — пункт цели. Словарь — способность, уровень способности, профиль способностей, цель для наставника, конец цели. `docs/privacy.md` — профиль виден ребёнку, «No pressure in the numbers» для уровней и слов, концы цели как данные, их срок и экспорт. DPIA — профилирование, видимое ребёнку, уведомление, строка риска и меры, версия журнала.
- **Как проверить:** `just docs-check`; бюджет R182 (`tools/docs-check/budgets.json`); `/code-review high`.
- **Разделы:** R182, R140, R90, R78, R168, R176, R135, R107; `docs/concepts.md` — область, когнитивная карта, цель для наставника; `docs/privacy.md` — что видит ученик на когнитивной карте; `docs/dpia.md` — профилирование, риски и меры; [draft/cognitive-map-skills/README.md](draft/cognitive-map-skills/README.md).
- **Не делать:** контрактов и макета — T561 и T562; подписей и юридической бумажной работы — до первого ребёнка их нет.

#### T561. `spec`: контракты — цель одной областью со сроком, концы цели, `GetAbilityProfile`, `PreviewGoal` без черновика, история; экспорт версии 10

- **Цель:** у `api`, `engine` и `app` один контракт новой вкладки и одной цели.
- **Сделать:** `cause.proto` — `Goal`: одна область, когда поставлена и до какого дня; пункт-навык и номер пункта уходят по правилам `contracts/` (поле в резерв, не переиспользуется); конец цели — область, причина (достигнута, прошёл месяц, снята), когда. `account.proto` — `SetGoal`: одна область или никакой, только взрослый; профиль несёт цель и последние концы цели. `learning.proto` — `PreviewGoal` без черновика. `progress.proto` — `GetAbilityProfile`: для каждой пары «область × модуль» уровень, задачи, уровень в начале окна, освоено и всего навыков, доли с первой попытки и с подсказкой, сильнейший и труднейший навык с ловушкой; `GetMapHistory` — одна цель; `PortraitLetter` без действия «в цель». `contracts/README.md` — по ним. `export/` версии 10 — цель одной областью, концы цели, примеры и векторы.
- **Как проверить:** проверки `contracts/` и `export/` по их правилам (`buf`, примеры, векторы); `just docs-check`; `/code-review high`.
- **Разделы:** R182; `contracts/README.md` — цель, когнитивная карта, история карты, индикаторы; `export/README.md`; `.claude/rules/contracts.md`, `.claude/rules/export.md`.

#### T562. `spec`: макет `draft/mockup/` — новая вкладка «Навыки», окно, фильтр, лист навыков, полоса цели со сроком, колокольчик, вид ребёнка; состояния листа цели убраны

- **Цель:** автор одобрил каждое состояние вкладки до кода (R148), и `app` сверяет себя с ним.
- **Сделать:** в `draft/mockup/CognitiveMap.dc.html` вкладка «Навыки» по [draft/cognitive-map-skills/](draft/cognitive-map-skills/README.md) — строки, окно способности с «★ Сделать целью» и «Навыки: N из M», лист навыков, фильтр «Все модули · N» с ручным выбором, «мало данных», «новая способность», один модуль, скелетон, телефон и планшет без прыжков по ширине; полоса цели со сроком и без цели; колокольчик с тремя видами конца цели (`Main.dc.html`); вид ребёнка — без «★ Сделать целью». Убраны состояния листа цели, ★ навыка, «★ В цель» письма, номера пунктов в Прогрессе; `tools/mockup/states.mjs` и `draft/mockup/README.md` — по ним, со строками контраста. Автор смотрит скриншоты.
- **Как проверить:** `just mockup` — каждое новое состояние; проверки макета по его README; `just docs-check`; скриншоты автору.
- **Разделы:** R182, R148, R168; [draft/mockup/README.md](draft/mockup/README.md); [draft/cognitive-map-skills/README.md](draft/cognitive-map-skills/README.md).
- **Риски:** README макета ссылается на строки `Main.dc.html` — добавленные строки сдвигают все ссылки, проверки этого нет: сверить руками.

#### T563. `engine`: цель — одна область; очередь пунктов и пункты-навыки удалены

- **Цель:** `engine` ведёт к одной области и говорит, когда в ней нечего дать.
- **Сделать:** `Input.Goal` — одна область или никакой; удалены очередь [1], [1,2], [1,2,1,3], пункты-навыки и их проверки (`goal.go`: `goalQueue`, `goalTurn`, `skillList`, проверки числа и повторов); остаются две очереди из трёх к цели, сначала размещение, причина «к цели»; на выходе — «в области ничего в пределах досягаемости» (пустой `areaList`), по нему `api` снимает цель; предпросмотр — пять навыков одной области. Золотые файлы и свойства — заново; `ci-contracts` против `cause.proto` клона `spec`.
- **Как проверить:** `ci-lint`, `ci-test`, `ci-contracts`, `same-bits`; `xrepo test engine --epic e36`; `docs-check-repo`; `/code-review high`.
- **Разделы:** R182 — цель в `engine`; `engine` — `docs/architecture.md` и его решения о цели.

#### T564. `sim`: оценка `goal-3` с одной областью, справедливость по классам, гейт

- **Цель:** цель одной областью не делает хуже ни ученикам без цели, ни классам.
- **Сделать:** популяции `T-none` и `T-area`, `T-skill` удалена; справедливость по классам `TD-grade1/3/5` против `D-grade1/3/5`; меры времени до цели и модулей вне неё — с концом цели по результату; прогон с кандидатом `engine` клона, `evaluations/goal-3/` — `evaluation.json` и отчёт; гейт `exact`; итог — строкой `docs/measurements.md` `sim`.
- **Как проверить:** `ci-lint`, `ci-test`, `same-bits`; гейт; `xrepo test sim --epic e36`; `docs-check-repo`; `/code-review high`.
- **Разделы:** `sim` — `docs/architecture.md`, цель; оценки `goal-1` и `goal-2`.
- **Риски:** прогон долгий — в фон, ждать уведомления.

#### T565. `api`: `GetAbilityProfile` — способность × модуль, начало окна, доли, сильнейший и труднейший навык

- **Цель:** у вкладки есть все её числа одним чтением.
- **Сделать:** `GetAbilityProfile` по контракту T561: области навыков из пакетов (`SkillAreas`); уровень — среднее оценок навыков области с журналом, взвешенное задачами; уровень в начале окна — из замера `cognitive.go`; освоено и всего; доли с первой попытки и с подсказкой из попыток (`store/practice.go`) по области и модулю; сильнейший навык, труднейший с ловушкой — по правилу `hardest()` письма (`letterask.go`), вынесенному в общее; права чтения как у `GetCognitiveMap`; тесты на журнале синтетических учеников.
- **Как проверить:** `ci-lint`, `ci-test`, `ci-vuln`, `ci-licenses`; `xrepo test api --epic e36`; `docs-check-repo`; `/code-review high`.
- **Разделы:** R182; `contracts/README.md` — когнитивная карта; `api` — `docs/architecture.md`, чтения карты.
- **Решить при планировании:** считать ли из кэша истории карты или заново при каждом чтении — по замеру времени чтения на профиле с 1000 попыток.

#### T566. `api`: одна цель — `SetGoal`, снятие старых целей, конец по результату, месяцу и вручную, концы цели в профиле, экспорт версии 10

- **Цель:** цель в `api` — одна область со сроком, кончается сама и оставляет след для колокольчика.
- **Сделать:** `SetGoal` — одна область или никакой, только взрослый, срок — месяц от постановки; миграция: `goal_items` → одна область со сроком, все сохранённые цели сняты — факт «цель снята» в журнал профиля; концы цели — своя таблица (область, причина, когда), удаляются с профилем, входят в экспорт версии 10; конец по результату — после каждого ответа и при чтении цели (уровень от 80 и не «мало данных», либо `engine` в области ничего не даёт), по месяцу — при чтении, по сроку; снятие вручную — конец с причиной «снята»; профиль несёт цель и концы цели; `PreviewGoal` без черновика; выбор к цели — по `engine` T563; письмо без действия «в цель».
- **Как проверить:** `ci-lint`, `ci-test`, `ci-vuln`, `ci-licenses`; `xrepo test api --epic e36`; `docs-check-repo`; `/code-review high`.
- **Разделы:** R182; `contracts/README.md` — цель; `export/README.md`; `api` — `docs/architecture.md`, цель и хранилище.
- **Решить при планировании:** номер миграции и её пометка `contract:` — пол отката `api` поднимается, в заметки выпуска.

#### T567. `skill-map`: цель — одна ★ без номеров в недельном виде; цель из мозаики убрана

- **Цель:** `skill-map` знает одну цель-область и не держит кода цели, которого больше нет.
- **Сделать:** недельный вид отмечает область цели ★ без номера; `weekCounts` и `mosaicCounts` берут одну область; у мозаики убраны свойство цели, `goal-edit`, событие `skillgoal`, «Цель N» и «на пути к цели», их строки, демо и тесты.
- **Как проверить:** `ci-lint`, `ci-test`, `ci-engines`; `just demo-build`; `xrepo test skill-map --epic e36`; `docs-check-repo`; `/code-review high`.
- **Разделы:** R182; `skill-map` — `docs/architecture.md`.

#### T568. `app`: вкладка «Навыки» — строки, окно способности, фильтр модулей, лист навыков, скелетон

- **Цель:** вкладка «Навыки» — профиль способностей макета T562 вместо мозаики.
- **Сделать:** чтение `GetAbilityProfile`; сложение выбранных модулей по задачам, полоса, слова, метки среди видимых; строка на область — уровень, полоса, отметка месяц назад, изменение, части модулей; окно способности — уровень по модулям, доли, сильнейший и труднейший навык, «Навыки: N из M»; лист навыков — по модулям, нажатие на карту навыков модуля; фильтр «Все модули · N» с ручным выбором, выбор хранится на устройстве; скелетон; мозаика с вкладки убрана; строки ru и en; тесты и состояния `mockup-compare`.
- **Как проверить:** `just ci`; `just mockup-compare` полностью; `xrepo test app --epic e36`; `docs-check-repo`; `/code-review high`; стенд `--ai` с проходом по ширине.
- **Разделы:** R182, R168; `app` — `docs/architecture.md`, когнитивная карта и таблицы строк; [draft/mockup/README.md](draft/mockup/README.md).
- **Решить при планировании:** где живёт сложение модулей — чистый модуль с узловыми тестами; бюджеты разделов `app` в `docs/architecture.md` — сократить или поднять.

#### T569. `app`: одна цель — ★ в окне способности, полоса со сроком; лист цели и весь его код удалены

- **Цель:** в `app` одна цель, и ничего от листа цели не осталось.
- **Сделать:** «★ Сделать целью», «★ Сделать целью вместо прежней» и «Убрать цель» в окне способности — только взрослому, с крышкой «Сохраняем цель…»; полоса цели — «★ Стратегия · 58 из 100 · до 4 января» и без цели; удалены `GoalSheet.tsx`, части `goal.ts` листа, черновик `usePreview`, CSS листа и многопунктной полосы, ★ навыка, «★ В цель» письма, номера пунктов в Прогрессе (`chart.ts`) и над задачей (`goalSign()`), их строки, тесты и состояния `mockup-compare`; «Дальше» — к одной цели; `skill-map` клона T567.
- **Как проверить:** `just ci`; `just mockup-compare` полностью; `grep` по `GoalSheet`, `goal-sheet`, `sheet-` пуст; `xrepo test app --epic e36`; `docs-check-repo`; `/code-review high`; стенд `--ai`.
- **Разделы:** R182, R168, R176; `app` — `docs/architecture.md`, когнитивная карта.

#### T570. `app`: уведомления о конце цели в колокольчике

- **Цель:** ученик и взрослый узнают о конце цели в приложении, без push и почты.
- **Сделать:** колокольчик (`Shell.tsx`, `Bell()`) показывает концы цели профиля рядом с юридическими: «Цель «Стратегия» достигнута», «Цель «Стратегия» снята: прошёл месяц», «Цель «Стратегия» снята»; красная точка и «просмотрено» — как у юридических; нажатие ведёт на «Навыки»; строки ru и en; тесты и состояния `mockup-compare`.
- **Как проверить:** `just ci`; `just mockup-compare` полностью; `xrepo test app --epic e36`; `docs-check-repo`; `/code-review high`; стенд — цель снята вручную и по сроку.
- **Разделы:** R182, R90, R140; `app` — `docs/architecture.md`, колокольчик.

#### T571. `spec`: карточки компонентов, словарь, privacy и DPIA — по тому, что вышло

- **Цель:** документы `spec` говорят то, что сделано.
- **Сделать:** карточки `app`, `api`, `engine`, `skill-map`, `sim` в `docs/architecture.md`; словарь; `docs/privacy.md` и DPIA — по тому, что вышло в T565–T570; бриф [draft/cognitive-map-skills/README.md](draft/cognitive-map-skills/README.md) — что ушло в документы; Д319 — заметки холста карты о цели.
- **Как проверить:** `just docs-check`; `/code-review high`.
- **Разделы:** R182; `docs/architecture.md` — компоненты; `docs/privacy.md`; `docs/dpia.md`.

#### T572. Закрытие E41: стенд с автором, гейт, архив, замер, входящие; выпуск E36, E37 и E41 — по слову автора

- **Цель:** E41 закрыт, выпуск E36, E37 и E41 готов к слову автора.
- **Сделать:** стенд `--ai` — проход вкладки автором; гейт `xrepo gate --epic e36`; архив `docs/plan/E41.md`; замер строкой measurements; `just inbox`; заметки о выпуске — порядок `spec`, `learner-model` не меняется, `engine`, `sim`, `skill-map`, `tutor`, `api`, `app`, пины `engine` в `api` и `sim`, пол отката `api` — в документ отката `infra`; строки долга — уведомление взрослому о цели ребёнка и слова профиля по стилю подачи возраста, обе с детскими профилями.
- **Мой шаг:** проход вкладки на стенде; слово на выпуск (`xrepo ship e36`) и на деплой через `infra`.
- **Не делать:** выпуск и деплой без слова автора.
