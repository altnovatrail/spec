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
- **Token savings** (R145): the limits of `docs-check` — [tools/docs-check/budgets.json](tools/docs-check/budgets.json), a raise shows in review, and only for one topic all in force: a section or entry over its limit is first split by topic and loses what it retells; measure at an epic's archive and monthly (`just inbox` reminds, rule 13); a task of analysis goes to `run/TASKS.md` by the threshold of R145, and its planning decides whether it needs an epic; baselines, dates, last analysis — measurements 1.9.

## Table 1. Current epic — E50. Lessons of grade 1: hard problems

The last done epic is E49, [docs/plan/E49.md](docs/plan/E49.md).

**Эпик E50, ярус трудных задач.** Уроки третьего яруса графа навыков `olympiad-tasks-1` в форме урока E40 на листе (R189), по порядку R189 и R184: `alternation` (`line`), `ciphers` (`cipher`), `rows-and-columns` (`cells`), `matchsticks` (`dots`), `enumeration`, `coins` (`tree`), `sure-to-get` (`boxes`). На основах E38 и E49 (`docs/plan/E38.md`, `docs/plan/E49.md`): механики тапа R193 и формат 0.8, шкатулка приёмов и карточка взрослого, форма 22 уроков, `parts.ts` у каждого вида, кроме `tree`. Сначала платформа — что автор взял из открытого в брифах E49: формат 0.9 (`trap` на варианте Развилки и на неверном состоянии, кольца `joined` на одной линии — Д363) и его чтение в `module-kit`, `sim`, `api`, `canvas` и `app`, модули на 0.9; чип «Ловушка» над любым шагом с ловушкой; «Пока не знаю» на Загадке любого вида; курсор клавиш не после тапа; протокол виджета 1.4 — «Отменить» и «Заново» виджета не видны, где ходы не ученика. Затем урок за уроком: бриф и макет по R193 (что брифу осталось — строка Д332), что виду не хватает — в `widgets`, `lessons/<topic>.yaml` в `modules`, проход на стенде. В прод — один раз, в конце яруса (T740): формат 0.9 и протокол 1.4 в силе, новая версия `olympiad-tasks-1` на новой линии выпусков `modules`.

**Решено автором (2026-12-15):** из открытого в брифах E49 — всё в E50: чип «Ловушка» над шагами без роли (вариант (a)); формат 0.9 с `trap` на варианте Развилки и неверном состоянии и словами Д363 — в E50, до уроков (рекомендовано было позже, отдельным эпиком: цепочка читателей формата тяжела для эпика уроков); протокол виджета 1.4 — только «Отменить» и «Заново» (вариант (a)), состояние виджета с `ready` не берётся — слова нетронутого первого шага остаются его инструкцией (вариант (b) брифа `compare-groups`); «Пока не знаю» на Загадке любого вида и курсор клавиш только после клавиш (варианты (a)).

**Общее для задач:**
- задача через репозитории (R166): ветка `e50` в каждом репозитории, который задача трогает; клоны `.epics/e50/<repo>` по `xrepo up e50 <repos…>` (с начала — `spec`, `module-kit`, `sim`, `widgets`, `modules`, `app`, `canvas`, `api`; `infra` — в T740); план и учёт эпика — в клоне `.epics/e50/spec`, `/workspaces/spec` на `e50` догоняет его `pull --ff-only` после каждого push;
- одна задача — один коммит в `e50` каждого репозитория, который она тронула, с `-s`; в `spec` учёт задачи — `[x]`, «Сделано», архив `docs/plan/E50.md` (первая сделанная задача заводит его по образцу `E49.md`) — в том же коммите; коммит путей задачи, без `add -A`, `stash`, `reset` и force push; push в `e50` сразу после коммита; pull request, выпуск и деплой — только T740;
- платформа (T718–T724) — до уроков: читатели формата и протокола работают по клону `spec` (`xrepo` связывает клоны с ним), новый тег `spec` пинят только в T740; `tutor` остаётся на формате 0.7 (Д362);
- бриф урока — `draft/lesson-<topic>/README.md`, по образцу брифов E49 (`draft/lesson-posts-and-gaps/`, `draft/lesson-figure-counting/`, `draft/lesson-dominoes/`): каждый шаг — тапы R193 по частям и вариантам или перо на слове вопроса, вердикт программы на устройстве, — или его проверяет только ИИ (Д355); перо на панели — черновик; у каждого одиночного выбора один верный вариант; слова Пипа на каждую неверную отметку, подсказки; ловушка — `trap` на неверной метке, варианте Развилки или неверном состоянии (формат 0.9); Загадка — с «Пока не знаю»; макет — `Main.dc.html` и доски состояний урока в той же папке, через `tools/mockup/`, на iPad и 390 × 844, словами `app` (роли «Заметить», «Проба», «Вывод», «Запись», вердикт Сам «Выбран ответ: …»); конец урока — шкатулка и карточка взрослого, как у E38; вид — как он есть в клоне `widgets` (`kinds/<kind>/`); что виду, формату, `canvas` или `app` не хватает — разделом «What this lesson needs that is not there yet»; задача брифа убирает свою тему из строки Д332;
- `kinds/tree/parts.ts` — в первой задаче урока на `tree` (T735): гейт `modules` называет части вида только по нему;
- урок в `modules` — руками, по эталону уроков E38 (R185): сцены вида — векторы `widgets` один в один, Ключ одной сценой, где вид прячет части, что шаг называет; Развилка, Узнай, Шкатулка; Сам — четыре задачи темы на виде со слотом `choice` и свой класс, варианты — числа по возрастанию, имена в порядке коробки Пипа; касание листа в Сам — перу (Д360), кроме того, что даст T730; `technique`, `for_adult`; абзац урока — в записи уроков `modules` (R51 `modules` у предела бюджета — новая запись, когда абзац не влезает); гейт `modules` по сборке клона `widgets` (`just release-files v0.0.0 …` в клоне `widgets`), `module-kit check`; урок проходится на стенде `xrepo serve --ai` до конца, на iPad и 390 × 844, страницы с `locale: "ru-RU"`; автор проходит его сам, лучше с ребёнком;
- задача урока владеет и правками `app` и `canvas`, что нашёл её проход на стенде: с тестом, своим коммитом в клоне; что не её — «Открыто» в теле;
- модуль пересобирается при остановленном стенде: открытый проход урока на старой сборке даёт «Нет связи» (CAUSE_PACKAGE_UNKNOWN);
- конец задачи с кодом — тесты, быстрые проверки (`xrepo test <repo> --epic e50`), `docs-check` (`docs-check-repo`), `/code-review high` по диффу задачи, один раунд; полные наборы, браузеры и `mockup-compare` `app` — гейтом T740;
- интерфейс: каждая загрузка — скелетон; каждое нажатие, что ждёт сервер, — крышка сразу (R168); ничего не прыгает при изменении ширины; изменение облика — сначала состояние `draft/mockup/` (R148);
- отчёт задачи кончается промптом следующей сессии: что прочитать, ветка и клоны, что сделано и что дальше.

| Status | ID | Task | Who | Plan | Depends on |
|---|---|---|---|---|---|
| [ ] | T718 | `spec`: формат 0.9 — `trap` на варианте Развилки и неверном состоянии, кольца `joined` на одной линии (Д363) | Claude, проверяю я | да | — |
| [ ] | T719 | `module-kit` + `modules`: формат 0.9 — гейт и перевод модулей | Claude | да | T718 |
| [ ] | T720 | `sim` + `api`: формат 0.9 — чтение | Claude | да | T718, T719 |
| [ ] | T721 | `canvas` + `app`: ловушка 0.9 и чип «Ловушка» над любым шагом | Claude | да | T718 |
| [ ] | T722 | `app`: «Пока не знаю» на Загадке любого вида | Claude | — | — |
| [ ] | T723 | `widgets`: курсор клавиш — только после клавиш | Claude | — | — |
| [ ] | T724 | `spec` + `widgets` + `canvas` + `app`: протокол виджета 1.4 — «Отменить» и «Заново», где ходы не ученика | Claude | да | — |
| [ ] | T725 | `spec`: бриф и макет урока `alternation` | Claude, проверяю я | да | T718 |
| [ ] | T726 | `widgets` + `modules`: урок `alternation` | я + Claude | да | T718–T725 |
| [ ] | T727 | `spec`: бриф и макет урока `ciphers` | Claude, проверяю я | да | T718 |
| [ ] | T728 | `widgets` + `modules`: урок `ciphers` | я + Claude | да | T726, T727 |
| [ ] | T729 | `spec`: бриф и макет урока `rows-and-columns` | Claude, проверяю я | да | T718 |
| [ ] | T730 | `app` + `canvas`: касание пальцем виджета в Сам на `cells` (Д360) | Claude | да | T724, T729 |
| [ ] | T731 | `widgets` + `modules`: урок `rows-and-columns` | я + Claude | да | T726, T729, T730 |
| [ ] | T732 | `spec`: бриф и макет урока `matchsticks` | Claude, проверяю я | да | T718 |
| [ ] | T733 | `widgets` + `modules`: урок `matchsticks` | я + Claude | да | T726, T732 |
| [ ] | T734 | `spec`: бриф и макет урока `enumeration` | Claude, проверяю я | да | T718 |
| [ ] | T735 | `widgets` + `modules`: урок `enumeration`, `parts.ts` вида `tree` | я + Claude | да | T726, T734 |
| [ ] | T736 | `spec`: бриф и макет урока `coins` | Claude, проверяю я | да | T734 |
| [ ] | T737 | `widgets` + `modules`: урок `coins` | я + Claude | да | T735, T736 |
| [ ] | T738 | `spec`: бриф и макет урока `sure-to-get` | Claude, проверяю я | да | T718 |
| [ ] | T739 | `widgets` + `modules`: урок `sure-to-get` | я + Claude | да | T726, T738 |
| [ ] | T740 | Закрытие яруса трудных задач: гейт, выпуск, деплой, строка следующего эпика | я + Claude | — | T718–T739 |

#### T718. `spec`: формат 0.9 — `trap` на варианте Развилки и неверном состоянии, кольца `joined` на одной линии (Д363)

- **Цель:** ловушку можно пометить не только на неверной метке, но и на варианте развилки и на неверном состоянии шага состояния; формат говорит о `joined` то, что рисует `canvas`.
- **Сделать:** минорная версия формата 0.9 (`format/VERSION`, `$id` схем, примеры, векторы, `RELEASE_LINE`): необязательный `trap` у варианта развилки и у записи `wrong_state` — смысл тот же, что у `trap` неверной метки: чип «Ловушка», имя ошибки для карточки взрослого и тьютора; `joined` — «соседи в `tap_on` и на одной линии панели, ряд или столбец, одна на весь ряд» — в тексте формата, в типах `tapJoined` и `keepStep` (`types/canvas/`) и в карточке `canvas` `docs/architecture.md`, Д363 закрывается и удаляется; переход 0.8 → 0.9 — модуль 0.8 переводится сменой версии; решение формата — на месте, R193 без пересказа.
- **Как проверить:** правила частей — `.claude/rules/format.md`, `.claude/rules/types.md` (их проверки зелёные); `just docs-check`; `/code-review high`.
- **Разделы:** Д363; `format/README.md` — урок, развилка, проверка `marks`, `wrong_state`; R193; T665 (E38) — образец; пункт «The chip «Ловушка» outside Ключ» брифов E49 (`draft/lesson-dominoes/`), о ловушке варианта — `draft/lesson-figure-counting/`.
- **Решить при планировании:** где именно стоит `trap` варианта (вариант `suppose` и выбор `untold` развилки — оба ли); нужен ли гейту новое правило (`trap` только у неверного варианта и неверного состояния).

#### T719. `module-kit` + `modules`: формат 0.9 — гейт и перевод модулей

- **Цель:** `module-kit` собирает и проверяет модули 0.9; модули и курс `modules` — на 0.9.
- **Сделать:** в `module-kit` — `FormatVersion` 0.9, копия схем и векторов из клона `spec`, правила `trap` варианта и неверного состояния, `joined` — по одной линии, если гейт его проверяет; новая линия выпусков `module-kit`; в `modules` — модули и курс на 0.9, гейт `tools/widgets/gate.ts` — `trap` и `joined` по 0.9, следующая линия выпусков `modules` (как 0.4 под 0.8); модуль 0.8, переведённый на 0.9, даёт те же вердикты.
- **Как проверить:** `xrepo test module-kit --epic e50`, `xrepo test modules --epic e50`; `module-kit check`, `tasks-lint`, `tasks-test`; `docs-check-repo` обоих; `/code-review high`.
- **Разделы:** формат 0.9 (T718); T666 и T671 (E38) — образец перевода.
- **Решить при планировании:** ставить ли `trap` на варианты Развилки и неверные состояния 22 собранных уроков здесь или одним проходом в T740 вместе с брифами (рекомендация — T740).

#### T720. `sim` + `api`: формат 0.9 — чтение

- **Цель:** гейт `sim` в CI `modules` и `api` читают модули 0.9.
- **Сделать:** `sim` — пакет сборки 0.9, окно выпусков с 0.9 (как T690 E49 — с 0.8), R78 `sim` на месте, `spec` из клона; `api` — чтение 0.9 (R92 `api` переписать на месте; пин `modules.json` — в T740); тесты.
- **Как проверить:** `xrepo test sim --epic e50`, `xrepo test api --epic e50`; `just gate exact` в `sim`; гейт `sim` по модулям клона `modules` на 0.9; `docs-check-repo`; `/code-review high`.
- **Разделы:** T690 (E49), T689 (E38) — переход формата; R78 `sim`, R92 `api`; Д362 — `tutor` остаётся на 0.7.
- **Решить при планировании:** что `api` делает с проходами урока, начатыми на `olympiad-tasks-1` 5.1.0 (формат 0.8), после выката — как при переходе 0.7 → 0.8 в T689 (E38).
- **Не делать:** `SIM_TAG` и `SIM_COMMIT` CI `modules` — их двигает T740 после выпуска `sim`.

#### T721. `canvas` + `app`: ловушка 0.9 и чип «Ловушка» над любым шагом

- **Цель:** ловушку варианта развилки, неверного состояния и неверной метки на шаге без роли ребёнок видит чипом «Ловушка», как ловушку Ключа.
- **Сделать:** `canvas` — вердикт варианта развилки и неверного состояния несёт `trap` по формату 0.9 и типам `canvas`; `app` — чип «Ловушка» над любым шагом, чья неверная метка, вариант или состояние — ловушка, без полоски ролей там, где у шага нет роли (вариант (a) брифов E49); облик чипа без полоски — сначала состояние `draft/mockup/` в клоне `spec` (R148); тесты.
- **Как проверить:** `xrepo test canvas --epic e50`, `xrepo test app --epic e50`; `just mockup-test` в клоне `spec`; `/code-review high`.
- **Разделы:** пункт «The chip «Ловушка» outside Ключ» брифов E49 (`draft/lesson-dominoes/`, `draft/lesson-calendar/`); формат 0.9 (T718); R189.

#### T722. `app`: «Пока не знаю» на Загадке любого вида

- **Цель:** на Загадке любого вида ребёнок может сказать «Пока не знаю», не только на `cards`; брифы E50 ждут эту кнопку.
- **Сделать:** `app` — «Пока не знаю» на каждой Загадке, догадка шага пустая (вариант (a) брифов E49); опция `unsure` сцены `cards` — как решит планирование (читать как то же или убрать); состояние `draft/mockup/`, если меняется облик; тесты.
- **Как проверить:** `xrepo test app --epic e50`; `/code-review high`.
- **Разделы:** пункт ««Пока не знаю» on the riddle» брифов E49 (`draft/lesson-balance/`, `draft/lesson-calendar/`).

#### T723. `widgets`: курсор клавиш — только после клавиш

- **Цель:** после тапа янтарная рамка курсора не стоит на части — её не спутать с оранжевым кольцом неверной метки.
- **Сделать:** панель каждого вида рисует курсор клавиш только после хода клавишами, не после тапа (вариант (a) брифа `dominoes`); работа с клавиатуры — прежняя; решения `widgets` — на месте; тесты.
- **Как проверить:** `xrepo test widgets --epic e50`; `/code-review high`.
- **Разделы:** пункт «The keys' cursor after a tap» брифа `draft/lesson-dominoes/`; то же у `bars`.

#### T724. `spec` + `widgets` + `canvas` + `app`: протокол виджета 1.4 — «Отменить» и «Заново», где ходы не ученика

- **Цель:** на шагах меток и в задачах Сам, где виджет хода не берёт, его «Отменить» и «Заново» не видны.
- **Сделать:** `widget-protocol/` 1.4 — хозяин сообщает виджету, что ходы сейчас не ученика (необязательный параметр или сообщение — по правилу минорной версии), конформные тесты; `widgets` — оболочка прячет свои кнопки у каждого вида с такой панелью, бандлы говорят 1.4; `canvas` — хозяин 1.4 шлёт это на шаге меток и где касание берёт лист, бандл 1.3 грузит по-прежнему; `app` — что нужно хозяину; тесты.
- **Как проверить:** правило `.claude/rules/widget-protocol.md`; `just docs-check`; `xrepo test widgets --epic e50`, `xrepo test canvas --epic e50`, `xrepo test app --epic e50`; `/code-review high`.
- **Разделы:** `widget-protocol/` о версиях; пункт «The widget's «Отменить» and «Заново» on a step that takes no move» брифов `draft/lesson-posts-and-gaps/` и `draft/lesson-ordering/`; Д360 и T730 — палец в Сам делает ходы ученика.

#### T725. `spec`: бриф и макет урока `alternation`

- **Цель:** бриф `alternation` ведёт ребёнка тапами по шестерёнкам `line` (Д332: одиночный выбор при тапе вместо «последняя петля — ответ»); урок по правилу уроков и его макет.
- **Сделать:** как T691 (E49), для `draft/lesson-alternation/README.md` на `line` в режиме шестерёнок; что `line` не хватает — разделом «What this lesson needs…».
- **Как проверить:** `just mockup-test`; `just docs-check`; автор — состояния в браузере.
- **Разделы:** бриф `alternation`; R189, R193; Д332; T691, T692 (E49) — образец; бриф и макет `posts-and-gaps` и `ordering` — уроки на `line`.

#### T726. `widgets` + `modules`: урок `alternation`

- **Цель:** первый урок яруса трудных задач — `alternation` — в `olympiad-tasks-1`, на формате 0.9 и протоколе 1.4.
- **Сделать:** в `widgets` — что бриф записал `line` (шестерёнки), с векторами урока и тестами; `lessons/alternation.yaml`, как T693 (E49); гейт; стенд.
- **Как проверить:** `xrepo test widgets --epic e50`, `xrepo test modules --epic e50`; стенд — автор; `/code-review high`.
- **Разделы:** бриф и макет `alternation`; T693 (E49) — образец.

#### T727. `spec`: бриф и макет урока `ciphers`

- **Цель:** бриф `ciphers` ведёт ребёнка тапами по частям `cipher` (Д332: одиночный выбор при тапе); урок по правилу уроков и его макет — первый на виде `cipher`.
- **Сделать:** как T691 (E49), для `draft/lesson-ciphers/README.md` на `cipher`, как вид собран в клоне `widgets`; что `cipher` не хватает — разделом «What this lesson needs…».
- **Как проверить:** `just mockup-test`; `just docs-check`; автор — состояния в браузере.
- **Разделы:** бриф `ciphers`; R189, R193; Д332; T691 (E49) — образец.

#### T728. `widgets` + `modules`: урок `ciphers`

- **Цель:** урок `ciphers` в `olympiad-tasks-1`.
- **Сделать:** в `widgets` — что бриф записал `cipher`, с векторами и тестами; `lessons/ciphers.yaml`, как T726; гейт; стенд.
- **Как проверить:** `xrepo test widgets --epic e50`, `xrepo test modules --epic e50`; стенд — автор; `/code-review high`.
- **Разделы:** бриф и макет `ciphers`; T726 — образец.

#### T729. `spec`: бриф и макет урока `rows-and-columns`

- **Цель:** бриф `rows-and-columns` ведёт ребёнка тапами по частям `cells` (Д332: одиночный выбор при тапе, группа — часть вида, один тап — шаг и второе действие — свой шаг, две петли, что сходятся на «?»); урок по правилу уроков и его макет.
- **Сделать:** как T695 (E49), для `draft/lesson-rows-and-columns/README.md` на плоской панели `cells`; что `cells` не хватает — разделом «What this lesson needs…»; нужен ли пальцу ход виджета в задачах Сам (Д360) — решение брифа для T730.
- **Как проверить:** `just mockup-test`; `just docs-check`; автор — состояния в браузере.
- **Разделы:** бриф `rows-and-columns`; бриф `positions` — общая основа `cells`; R189, R193; Д332, Д360; T695 (E49) — образец.

#### T730. `app` + `canvas`: касание пальцем виджета в Сам на `cells` (Д360)

- **Цель:** в задаче Сам с ответом `choice` на `cells` касание пальцем двигает виджет, где сцена разрешает ход; перо — по-прежнему черновик.
- **Сделать:** если бриф T729 это просит — `app` (и `canvas`, если касание листа делит он) отдаёт касание пальца виджету в Сам, где сцена разрешает ход, перо — листу; Д360 закрывается и удаляется; тесты. Если бриф не просит — задача `[-]` с причиной из брифа, Д360 остаётся.
- **Как проверить:** `xrepo test app --epic e50`, `xrepo test canvas --epic e50`; `/code-review high`.
- **Разделы:** Д360; бриф T729; T679 (E38); протокол 1.4 (T724).

#### T731. `widgets` + `modules`: урок `rows-and-columns`

- **Цель:** урок `rows-and-columns` в `olympiad-tasks-1`.
- **Сделать:** в `widgets` — что бриф записал `cells` (латинский квадрат, пересечение ряда и столбца), с векторами и тестами; `lessons/rows-and-columns.yaml`, как T726; гейт; стенд.
- **Как проверить:** `xrepo test widgets --epic e50`, `xrepo test modules --epic e50`; стенд — автор; `/code-review high`.
- **Разделы:** бриф и макет `rows-and-columns`; T696 (E49) — урок на `cells`; T726 — образец.

#### T732. `spec`: бриф и макет урока `matchsticks`

- **Цель:** бриф `matchsticks` ведёт ребёнка тапами по палочкам `dots` (Д332: одиночный выбор при тапе, группа держится ходом, один тап — шаг и второе действие — свой шаг); урок по правилу уроков и его макет.
- **Сделать:** как T705 (E49), для `draft/lesson-matchsticks/README.md` на `dots` с палочками и цифрами; что `dots` не хватает — разделом «What this lesson needs…».
- **Как проверить:** `just mockup-test`; `just docs-check`; автор — состояния в браузере.
- **Разделы:** бриф `matchsticks`; бриф и макет `figure-counting` — урок на `dots`; R189, R193; Д332; T705 (E49) — образец.

#### T733. `widgets` + `modules`: урок `matchsticks`

- **Цель:** урок `matchsticks` в `olympiad-tasks-1`.
- **Сделать:** в `widgets` — что бриф записал `dots` (палочки, цифры из палочек), с векторами и тестами; `lessons/matchsticks.yaml`, как T726; гейт; стенд.
- **Как проверить:** `xrepo test widgets --epic e50`, `xrepo test modules --epic e50`; стенд — автор; `/code-review high`.
- **Разделы:** бриф и макет `matchsticks`; T706 (E49) — урок на `dots`; T726 — образец.

#### T734. `spec`: бриф и макет урока `enumeration`

- **Цель:** бриф `enumeration` ведёт ребёнка тапами по узлам `tree` (Д332: одиночный выбор при тапе, группа — часть вида); урок по правилу уроков и его макет — первый на виде `tree`.
- **Сделать:** как T691 (E49), для `draft/lesson-enumeration/README.md` на `tree` в режиме путей, как вид собран в клоне `widgets`; части `tree`, что называют шаги, — для `parts.ts` T735; что `tree` не хватает — разделом «What this lesson needs…».
- **Как проверить:** `just mockup-test`; `just docs-check`; автор — состояния в браузере.
- **Разделы:** бриф `enumeration`; R189, R193; Д332; T691 (E49) — образец.

#### T735. `widgets` + `modules`: урок `enumeration`, `parts.ts` вида `tree`

- **Цель:** урок `enumeration` в `olympiad-tasks-1`; гейт `modules` называет части `tree`.
- **Сделать:** в `widgets` — `kinds/tree/parts.ts` с тестом против панели на всех векторах и состояниях, как T704 (E49) для `logic`; что бриф записал `tree`, с векторами и тестами; `lessons/enumeration.yaml`, как T726; гейт; стенд.
- **Как проверить:** `xrepo test widgets --epic e50`, `xrepo test modules --epic e50`; стенд — автор; `/code-review high`.
- **Разделы:** бриф и макет `enumeration`; T704 (E49) — `parts.ts`; T726 — образец.

#### T736. `spec`: бриф и макет урока `coins`

- **Цель:** бриф `coins` ведёт ребёнка тапами по `tree` в режиме монет (Д332: одиночный выбор при тапе, одно кольцо вокруг соседей); урок по правилу уроков и его макет.
- **Сделать:** как T734, для `draft/lesson-coins/README.md` на `tree` в режиме монет; что `tree` не хватает — разделом «What this lesson needs…».
- **Как проверить:** `just mockup-test`; `just docs-check`; автор — состояния в браузере.
- **Разделы:** бриф `coins`; бриф и макет `enumeration` — тот же вид; R189, R193; Д332, `joined` формата 0.9.

#### T737. `widgets` + `modules`: урок `coins`

- **Цель:** урок `coins` в `olympiad-tasks-1`.
- **Сделать:** в `widgets` — что бриф записал `tree` в режиме монет, с векторами и тестами, части — в `parts.ts` T735; `lessons/coins.yaml`, как T726; гейт; стенд.
- **Как проверить:** `xrepo test widgets --epic e50`, `xrepo test modules --epic e50`; стенд — автор; `/code-review high`.
- **Разделы:** бриф и макет `coins`; T735 — тот же вид.

#### T738. `spec`: бриф и макет урока `sure-to-get`

- **Цель:** бриф `sure-to-get` ведёт ребёнка тапами по частям `boxes` (Д332: одиночный выбор при тапе, вложенные части, что называет шаг); урок по правилу уроков и его макет — первый на виде `boxes`.
- **Сделать:** как T691 (E49), для `draft/lesson-sure-to-get/README.md` на `boxes`, как вид собран в клоне `widgets` (мешок, что играет против ребёнка); что `boxes` не хватает — разделом «What this lesson needs…».
- **Как проверить:** `just mockup-test`; `just docs-check`; автор — состояния в браузере.
- **Разделы:** бриф `sure-to-get`; R189, R193; Д332; T691 (E49) — образец.

#### T739. `widgets` + `modules`: урок `sure-to-get`

- **Цель:** урок `sure-to-get` в `olympiad-tasks-1`.
- **Сделать:** в `widgets` — что бриф записал `boxes`, с векторами и тестами; `lessons/sure-to-get.yaml`, как T726; гейт; стенд.
- **Как проверить:** `xrepo test widgets --epic e50`, `xrepo test modules --epic e50`; стенд — автор; `/code-review high`.
- **Разделы:** бриф и макет `sure-to-get`; T726 — образец.

#### T740. Закрытие яруса трудных задач: гейт, выпуск, деплой, строка следующего эпика

- **Цель:** семь уроков яруса трудных задач, формат 0.9 и протокол виджета 1.4 у ребёнка в проде одной поставкой.
- **Сделать:** `xrepo gate` по всем тронутым репозиториям (полные наборы, браузеры, `mockup-compare` `app` целиком); брифы и макеты — к урокам, как они собраны, одним проходом; `trap` 0.9 на вариантах и состояниях уроков E38 и E49, если T719 отложил; по «да» автора — `xrepo ship`, как в T689 (E38) при смене формата: `spec` первым (формат 0.9 и протокол 1.4 в силе, новая линия выпусков `spec`; читатели пинят новый тег) → `module-kit` → `sim` → `canvas` → `widgets` → `modules` (новая версия `olympiad-tasks-1` на новой линии выпусков; `SIM_TAG` и `SIM_COMMIT` CI `modules` — на выпуск `sim`; `.stand/ship.json` руками, как в E38 и E49) → `app` → `api` (пин `modules.json` и `module-kit`, R92 `api`); деплой `infra` — по слову автора; строка следующего эпика `run/EPICS.md` — что дал ей ярус трудных задач; архив эпика, замер `just tokens-report --since 2026-12-15 --row`, входящие (rule 13).
- **Риски:** `spec` первым — каждый узел пинит новый тег, чего E49 избежал (`ship-plan-e49.md`, «Рекомендация: spec — последним»): `canvas` встаёт на `LEGAL_FILE` (`scripts/legal.ts` — тег и sha256, `tasks/spec-v<tag>/`, `spec_tag` в `justfile`); `go get` `spec` в `sim` и `api` ждёт Go proxy (до 36 раундов); рецепты `AFTER_PIN` `widgets`; строка `spec` в NOTICE `app`; подмодуль `spec` в `infra`; учёт после деплоя (архив, входящие, `[x]`) — второй pull request `spec`, либо учёт до отгрузки, как в T689 (E38); `sim` выпускается раньше узла `modules`, `SIM_TAG` и `SIM_COMMIT` двигаются между ними (окно W1 E49): опубликованный `sim`, что читает до 0.8, откажет выпуску `modules` на 0.9.
- **Как проверить:** зелёные проверки каждого pull request; на проде — урок `alternation` открывается и проходится; `just docs-check`.
- **Разделы:** RUN.md, Epics; `tools/orchestrator/README.md` — `xrepo`; T689 (E38) и T717 (E49) — образец и их остановки; план отгрузки E49 — `ship-plan-e49.md` в наборе оркестратора `.epics/e50/`.
