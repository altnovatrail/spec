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

## Table 1. Current epic — E29. Рисовальщик картинок задач

**Результат** — компонент `picture-kit`: программа рисует картинку задачи по сцене — JSON, который пишет ИИ, — с предметами Noto Emoji; решатель темы доказывает ключ по той же сцене. Репозиторий `altnovatrail/picture-kit` заведён по шаблону, с общими проверками и настройками GitHub, и выходит его первый выпуск.

**Основа** — на 2026-11-29, ветка `e29` в `spec` и в `picture-kit` (клоны `.epics/e29`, задача across repositories, R166). Прототип из 14 видов сцен и тема «Весы» с решателем написаны до репозитория и войдут в него первым кодом.

**Расширено автором (2026-11-30):** в этом же эпике — модуль олимпиадных задач и мелкие правки интерфейса; правки интерфейса ведёт вторая сессия, параллельно.

**Решено автором (2026-11-29):** картинки рисует программа, ИИ передаёт JSON; предметы — Noto Emoji; рисовальщик — отдельный версионированный компонент для любого модуля; репозиторий автор создал сам и поручил привести его в порядок и настроить по образцу других, с правом довести до мержа; мерж в `spec` — после закрытия E28 и деплоя.

| Status | ID | Task | Who | Plan | Depends on |
|---|---|---|---|---|---|
| [x] | T420 | `picture-kit` в платформе: карточка, строка репозиториев, R180, Т-43, ID для `release-verify` | Claude, проверяю я | — | — |
| [x] | T421 | Скелет `picture-kit` по шаблону: документы, CI, настройки и правила GitHub | Claude, проверяю я | — | T420, выпуск `spec` |
| [x] | T422 | Первый выпуск `picture-kit`: детализация и первый код по его RUN.md | Claude, проверяю я | да | T421 |
| [x] | T423 | Главная: в карточках ничего не выделяется | Claude, проверяю я | — | — |
| [x] | T424 | Калька: её полоска перемещения не уходит за край экрана | Claude, проверяю я | — | — |
| [x] | T425 | Калька: масштаб тоже не уводит её полоску за край экрана | Claude, проверяю я | — | T424 |
| [x] | T426 | Страница модуля: примеры и ярусы по ширине экрана, слова целиком | Claude, проверяю я | — | — |
| [x] | T428 | Модуль 1 класса «Олимпиадных задач»: решения — PNG при подготовке, решатели тем, доля картинок | Claude, проверяю я | да | — |
| [x] | T429 | `picture-kit`: навыки курса в галерее, пробелы 1 класса, решатели тем, выпуск — по его RUN.md | Claude | — | T428 |
| [ ] | T430 | `modules`: писатель задач — источник, преобразователь, PNG, ворота, страница проверки — по его RUN.md | Claude | — | T428 |
| [ ] | T431 | `modules`: модуль `olympiad-tasks-1` 2.0.0 — 21 тема, эталоны, ≈420 задач, проверка автором | Claude, проверяю я | — | T429, T430 |
| [ ] | T432 | Модуль 1 класса на стенде и в выпуске: `xrepo gate`, `xrepo ship` | я + Claude | — | T431 |
| [x] | T433 | Страница модуля: «Для кого» — класс модуля, а не возрастная категория | Claude, проверяю я | — | — |
| [x] | T434 | Вход на узком экране: одна форма по центру, без рывков при любой ширине | Claude, проверяю я | — | — |
| [x] | T442 | Без вопроса «Начатая задача закроется» перед новой задачей | Claude, проверяю я | — | — |
| [x] | T443 | Калька новой задачи — в правом верхнем углу экрана, целиком | Claude, проверяю я | — | — |
| [x] | T444 | Картинка задачи модуля на кальке — по центру | Claude, проверяю я | — | — |
| [x] | T445 | Варианты ответа на кальке: синяя круглая кнопка, затем полоса чипов | Claude, проверяю я | — | — |
| [x] | T446 | Кнопка вариантов не мельче 32 px, панель масштаба кальки — над нижними панелями | Claude, проверяю я | — | T445 |
| [x] | T447 | Окошко со звездой от «Решать» и «Следующая задача» до задачи | Claude, проверяю я | — | — |
| [ ] | T448 | Нажатие варианта ответа — без карточки «Читаем вашу работу» | Claude, проверяю я | — | — |
| [ ] | T449 | Карточка вердикта не закрывает варианты ответа | Claude, проверяю я | — | — |
| [ ] | T450 | Задача модуля на телефоне — читаемого размера | Claude, проверяю я | да | — |
| [ ] | T451 | «Решать» после выбора навыка — задача этого навыка | Claude, проверяю я | — | — |
| [ ] | T453 | Следующий навык открывается и по пройденным задачам предпосылки: `api`, `engine`, `skill-map`, `app` | Claude, проверяю я | да | T452 |

#### T448. Нажатие варианта ответа — без карточки «Читаем вашу работу»

- **Цель:** вариант ответа проверяется по ключу, без модели; ученик не должен видеть, будто его работу читают.
- **Выяснилось на стенде (T116 `modules`, 2026-12-01):** после нажатия верного варианта `SubmitWork` идёт 2–3 с, и всё это время карточка «Reading your work… A picture of the work goes to be read»; у неверного (≈1 с) — так же. В макете `module-task-option-correct` и `module-task-option-wrong` вердикт приходит сразу.
- **Сделать:** `app`: пока идёт проверка нажатия варианта — не карточка чтения работы, а то, что решит планирование (нажатый чип в состоянии ожидания или нейтральная строка без слов о картинке); тесты; макет — только если его вид меняется.
- **Решить при планировании:** что видно эти 1–3 с; почему проверка по ключу идёт секунды — если дело в `api`, это отдельная строка.
- **Как проверить:** тесты `app` в трёх движках; снимок стенда — нажатие варианта на iPad.
- **Разделы:** макет — состояния `module-task-option-*`; `app` `src/paper/Solve.tsx` (карточка вердикта).

#### T449. Карточка вердикта не закрывает варианты ответа

- **Цель:** после нажатия варианта все чипы видны: ученик видит, какой зачёркнут, и может нажать другой.
- **Выяснилось на стенде (T116 `modules`, 2026-12-01):** iPad 1194 × 834, высокая задача (`pieces-boat-bow`): карточка «Not yet» ложится на полосу чипов и закрывает два левых — снимок `/workspaces/.epics/e29/shots-ui/t116/ipad-3-wrong.png`.
- **Сделать:** `app`/`canvas`: карточка и полоса вариантов не пересекаются ни при какой высоте задачи и ширине экрана — кто уступает место, решить по макету; тесты раскладки.
- **Как проверить:** тесты раскладки в трёх движках; снимки стенда — высокая задача на iPad горизонтально и вертикально и на телефоне.
- **Разделы:** макет — `module-task-option-wrong`; T445, T446.

#### T450. Задача модуля на телефоне — читаемого размера

- **Цель:** на телефоне первоклассник читает условие и различает детали картинки без масштабирования.
- **Выяснилось на стенде (T116 `modules`, 2026-12-01):** 390 × 844 — калька вписана примерно в 0,4: текст условия ≈ 9–10 px, детали картинки (птицы на яблоне) ≈ 10 px — `/workspaces/.epics/e29/shots-ui/t116/phone-2-options.png`.
- **Сделать:** при планировании — вариант с автором (калька шире экрана по высоте, другой перенос текста, нижний предел масштаба на телефоне, картинка крупнее текста); затем `canvas`/`app` и состояние макета на телефоне.
- **Решить при планировании:** какой размер текста условия на телефоне — нижняя граница; как это сочетается с калькой «целиком в правом верхнем углу».
- **Как проверить:** снимки стенда на 390 × 844 и 414 × 896; тесты раскладки.
- **Разделы:** T443, T446; макет — `module-task` на телефоне.

#### T451. «Решать» после выбора навыка — задача этого навыка

- **Цель:** ученик выбрал навык и нажал «Решать» — получает задачу этого навыка.
- **Выяснилось на стенде (T116 `modules`, 2026-12-01):** выбран «Counting in a picture», «Solve» открыл начатую раньше задачу навыка «Which piece fits» (`GetOpenAttempt`); пилюля навыка при этом показывает выбранный.
- **Сделать:** `app` (и `api`, если нужно): начатая задача другого навыка закрывается без вопроса, как после T442, и начинается задача выбранного; начатая задача того же навыка продолжается; тесты.
- **Как проверить:** тесты `app`; на стенде — выбрать навык при начатой задаче другого и нажать «Solve».
- **Разделы:** T442; макет — `home-tasks-own`.

#### T453. Следующий навык открывается и по пройденным задачам предпосылки

- **Цель:** ученик, который все задачи навыка решил и больше половины — верно с первой попытки, идёт к следующим навыкам, даже если модель навык ещё не освоила: на карте они «можно начинать», и движок их даёт.
- **Основа:** R183 и поле `tasks_passed` `SkillState` — T452; сценарий стенда — T116 `modules`: 43 верных ответа на `count-objects` модуля `olympiad-tasks-1` 2.0.0, а «Posts and gaps» закрыт.
- **Сделать:**
  - `api`: счёт «задачи пройдены» по своим записям попыток — задачи текущей версии, где навык основной, по возрастной категории профиля, шаблон — одна задача; поле `tasks_passed` в `GetSkillMap` и то же — в сводке выдач движку; копии `contracts` — с выпуска `spec`; тесты;
  - `engine`: сводка выдач несёт «задачи пройдены»; правило «открыт» засчитывает предпосылку модуля, освоенную или с пройденными задачами; тест по сценарию стенда; гейт `sim`, как для любой правки правила;
  - `skill-map`: правило состояний (`skillStates`) — «можно начинать», когда каждая предпосылка освоена или её задачи пройдены; тесты; выпуск;
  - `app`: новый `skill-map` и `contracts`; тесты;
  - решения `engine`, `skill-map` и `api` о правиле «открыт» — под R183.
- **Решить при планировании:** порядок выпусков (`spec` → `engine` и `skill-map` → `api` → `app`) и войдёт ли задача в отгрузку T432 или пойдёт следующей; нужна ли `sim` своя мера — сколько учеников застревают на навыке с малым пулом.
- **Как проверить:** тесты и проверки каждого репозитория; гейт `sim`; на стенде — профиль с тремя ошибками на `count-objects`, затем верные ответы по всем его задачам: «Posts and gaps» становится «можно начинать» на карте, и «Решать» модуля его даёт.
- **Разделы:** R183, R104; `docs/concepts.md` — предпосылки, сводка выдач; карточки `engine`, `skill-map`, `api` в `docs/architecture.md`; `contracts/README.md` — карта навыков.

#### T430. `modules`: писатель задач — источник, преобразователь, PNG, ворота, страница проверки

- **Цель:** в `modules` — программа на TypeScript, которая по источнику модуля пишет его задачи YAML формата и картинки PNG, проверяет каждую задачу воротами и даёт автору страницу проверки.
- **Сделать:** по RUN.md `modules`, задачи T108–T111: TypeScript в репозитории — `package.json` и lock точных версий, Biome, tsc, тесты с покрытием, задача CI, лицензии и исключение растеризатора, `release-verify-npm`; проверка, что PNG одинаков на amd64 и arm64; схема источника, преобразователь, рисование с закреплённым шрифтом; тема «Весы» из черновика — на пять вариантов; ворота-программы и проверка CI «вывод равен преобразователю, у каждой задачи — вердикт автора»; страница проверки `just tasks review` на 127.0.0.1:5181.
- **Как проверить:** `just test`, `just modules-check`; сборка дважды — байт в байт; `xrepo test modules`.
- **Разделы:** R181; карточка `modules`.

#### T431. `modules`: модуль `olympiad-tasks-1` 2.0.0 — 21 тема, эталоны, ≈420 задач, проверка автором

- **Цель:** модуль 1 класса из 21 темы по ≈20 задач, каждая доказана решателем, прошла ворота и одобрена автором; доля задач с картинкой не меньше 85%.
- **Сделать:** по RUN.md `modules`, задачи T112–T114: каркас 2.0.0 — манифест, граф 21 навыка, `retired_skills` для `hello`, ловушки, приёмы, шаги; 21 замысел темы — автор читает; 3–5 эталонных задач на тему — автор проверяет первыми; генерация пачками по 4–5 тем агентами, слепое решение и проверка на заимствование агентами; проверка автором на странице проверки. Уроки (T115 `modules`) — не здесь: по слову автора 2026-11-30 — эпик E38 таблицы 2.
- **Не делать:** модуль `olympiad-math` не трогать; тексты MathTrail и конкурсов не переносить — только идеи; данных учеников ни в каком виде.
- **Как проверить:** ворота зелёные у всех задач; `just modules-check`; отчёт о доле картинок по темам; нет задачи без вердикта автора.
- **Разделы:** R181; темы 1 класса — `sources/olympiad-tasks-1/` `modules`.

#### T432. Модуль 1 класса на стенде и в выпуске

- **Цель:** модуль `olympiad-tasks-1` 2.0.0 и `picture-kit` выпущены, и автор проверил модуль на стенде.
- **Сделать:** стенд `just xrepo serve e29 --ai` на 127.0.0.1:5173 — страница модуля, задачи с картинкой и без, кнопка вариантов и вердикт нажатия, текст ловушки, картинка решения, узкий экран; `xrepo gate`; после «да» автора — `xrepo ship`: `spec`, затем `picture-kit`, затем `modules` с закреплённой версией `picture-kit` и `api` с новым выпуском `modules`.
- **Мой шаг:** проверить модуль на стенде; «да» на выпуск.
- **Как проверить:** `xrepo gate` зелёный; на стенде модуль 2.0.0 подключается и судит нажатие варианта сразу.
- **Разделы:** R181; карточка `modules`.

## Cognitive map — a session beside E29

A table of its own (the author's word, 2026-11-30): the cognitive-map session runs its epics here, beside E29's table 1, one at a time; a done epic goes to `docs/plan/<epic>.md` and this section leaves with the last.

### E31. Cognitive map: areas and books in the format

**Результат** — формат модуля 0.6: у каждого навыка — область из закрытого списка `spec` со словами на языках интерфейса, запасная — область предмета модуля; у модуля — список книг для навыка или области. Читатели модулей — `module-kit`, `tutor`, `sim`, `canvas`, `api` — читают 0.6; официальные модули — на 0.6, с областями всех навыков и книгами, выпущены.

**Основа** — на 2026-12-01: R182; бриф [draft/cognitive-map/](draft/cognitive-map/README.md); порядок новой версии формата — [docs/repositories.md](docs/repositories.md); как шёл формат 0.5 — E28 (T381–T394). Формат 0.5 выпущен с v0.23.0, поэтому 0.6 — в новой линии `spec`.

**Решено автором (2026-12-01):**
- задача через репозитории (R166) на ветке `e31`, клоны `.epics/e31` от `main`: `spec`, `module-kit`, `tutor`, `sim`, `canvas`, `api`; `modules` — только после выпуска E29 (T432), затем `xrepo sync`, `gate`, `ship`. В клоне `e29` формат не трогаем: там `module-kit` собран против клона `spec`, и 0.6 сломала бы модуль 1 класса;
- учёт эпика — этот раздел и архив `docs/plan/E31.md` — на ветке `e29`; клон `e31` RUN.md не правит;
- области — семь кодов: `logic`, `numbers`, `space`, `language`, `strategy`, `creativity`, `science`; запасная область предмета: `mathematics` → `numbers`, `writing` → `language`, `physics` → `science`;
- книги — отдельный необязательный файл модуля `reading-list.yaml`: у книги название, автор, чем помогает (на языке модуля), навыки и/или области; без ссылок и цен;
- книги официальных модулей предлагает Claude, проверяет автор: реальные книги, каждая сверена с каталогом библиотеки; для `olympiad-math`, `olympiad-tasks-1`, `english-essays`; заглушки `olympiad-tasks-2`…`6` и `check-board` — без списка.

**Решено при разбиении (автор может поправить):** поле навыка — `area`; в словаре — «area» (область навыков), участок листа урока остаётся «sheet area»; закрытый список — часть формата: коды — перечень в `common.schema.json`, слова `en`/`ru` и запасная область предмета — `format/areas.yaml` со своей схемой; новая область — минорная версия формата; правило «книга называет известный навык или область» — правило формата с векторами, его проверяет `module-kit`.

**Общее для задач:** каждую выполняет исполнитель оркестратора в контейнере своего репозитория, в клоне `.epics/e31/<repo>` на ветке `e31`; перед правкой части — её правило `.claude/rules/`; готовая правка — коммит и push в `e31` после проверок; учёт ([x], «Сделано», архив) ведёт сессия карты на `e29`. Конец задачи — проверки её частей, `just docs-check` в `spec`, `/code-review high` один раунд.

| Status | ID | Task | Who | Plan | Depends on |
|---|---|---|---|---|---|
| [ ] | T454 | Области: закрытый список со словами и запасной областью предмета; словарь когнитивной карты | Claude, проверяю я | — | — |
| [ ] | T455 | Формат 0.6: `area` навыка, `reading-list.yaml`, правила, примеры, векторы, типы | Claude, проверяю я | да | T454 |
| [ ] | T456 | `module-kit` читает формат 0.6 | Claude | — | T455 |
| [ ] | T457 | `tutor`: файл открытых задач формата 0.6 | Claude | — | T455 |
| [ ] | T458 | `sim`: чтение пакетов формата 0.6 | Claude | — | T455 |
| [ ] | T459 | `canvas`: формат 0.6 — элемент и генератор образцов | Claude | — | T456 |
| [ ] | T460 | `modules`: все модули на 0.6, область каждого навыка | Claude, проверяю я | — | T456, T457, T432 |
| [ ] | T461 | `modules`: книги `olympiad-math`, `olympiad-tasks-1`, `english-essays` | Claude, проверяю я | — | T460 |
| [ ] | T462 | `api`: `module-kit` и пакеты формата 0.6 | Claude | — | T456, T460 |
| [ ] | T463 | Выпуск E31: `xrepo gate`, `xrepo ship`, копии `tasks/` в `canvas`, закрытие эпика | я + Claude | — | T458, T459, T461, T462 |

#### T454. Области: закрытый список со словами и запасной областью предмета; словарь когнитивной карты

- **Цель:** в `spec` есть закрытый список областей — семь кодов со словами `en` и `ru` и запасная область каждого предмета, — и словарь знает термины когнитивной карты.
- **Сделать:** `xrepo up e31 spec` (если клона ещё нет); `format/areas.yaml` и его схема в `format/schemas/` — код, слова `en`/`ru`, для каждого предмета `mathematics`, `physics`, `writing` — его запасная область; проверка `tools/format-check`: каждый предмет назван ровно раз, каждая область — со словами на всех языках интерфейса; файл — в выпуске `spec` (Go-модуль, npm-пакет, как формат); словарь `docs/concepts.md` — cognitive map, area, goal for the tutor, portrait, indicator, reading list, book; пункт «The areas» R182 — где живёт список и как он растёт. Версию формата и поле навыка не трогать — T455.
- **Как проверить:** `just format-check`, `format-check-test`, `types-check`, `go-check`, `docs-check`; тест проверки падает на области без `ru` и на предмете без запасной.
- **Разделы:** R182; бриф — «The screen», «Навыки»; `format/README.md` — соглашения, версии; `docs/concepts.md` — словарь.

#### T455. Формат 0.6: `area` навыка, `reading-list.yaml`, правила, примеры, векторы, типы

- **Цель:** формат модуля 0.6 описывает область навыка и список книг модуля, и `spec` выпускает его в новой линии.
- **Сделать:** `format/VERSION` и `$id` всех схем → 0.6; `skill-graph.schema.json` — необязательное `area` (код из списка T454); `reading-list.schema.json` — книга: `title`, `author`, `helps` (на языке модуля), `skills` и/или `areas`, хотя бы одно; без ссылок и цен; файл необязателен; `format/README.md` — пункт версии 0.6 (что даёт и почему модуль 0.5 читается так же), разделы навыков и нового файла, запасная область; правила с векторами — книга называет известный навык модуля или код области, повтор книги; примеры `valid`/`invalid`; векторы `manifest.format-version` → 0.7 и 0.5; пакет — где лежит список книг (векторы `packages`); `just types`; карточки `module-kit` и `modules` в `docs/architecture.md`.
- **Решить при планировании:** как пакет и индекс модулей несут область навыка — уже разрешённую по запасной или как в исходнике; что проверяет `spec`, а что `module-kit`.
- **Как проверить:** `just format-check`, `format-check-test`, `types`, `types-check`, `go-check`, `docs-check`; `just release-version` принимает новую линию.
- **Разделы:** R182, R44; `format/README.md` — версии, навыки, пакеты, правила; `docs/repositories.md` — новая версия формата; E28, T381.

#### T456. `module-kit` читает формат 0.6

- **Цель:** `module-kit` проверяет и собирает модули 0.6 — область навыка с запасной по предмету, список книг в пакете и его правила, — и все векторы `spec` 0.6 проходят.
- **Сделать:** `xrepo up e31 module-kit`; копии схем `internal/schema/schemas/` = `spec` клона (`TestSchemasAreSpecs`); `FormatVersion` → 0.6; область навыка — функция, отдающая область с запасной; `reading-list.yaml` — чтение, правила T455, место в пакете; CLI; тесты; документы `module-kit`; пин `spec` — при выпуске.
- **Как проверить:** `xrepo test module-kit` (`just ci-test`, `ci-lint`); векторы `spec` без пропусков; тест, что без правки падает (модуль 0.6 с `area` и книгами прочитан).
- **Разделы:** `format/README.md` клона `spec` — 0.6; `module-kit/docs/architecture.md`; E28, T382.

#### T457. `tutor`: файл открытых задач формата 0.6

- **Цель:** `tutor` пишет файл открытых задач `eval/open-tasks.json` формата 0.6, чтобы `modules` и `canvas` взяли его на 0.6.
- **Сделать:** `xrepo up e31 tutor`; `openview.ModuleFormatVersion` → 0.6; `just open-tasks` заново — меняется только строка версии; Go-модуль `spec` клона; тесты; документы `tutor`.
- **Как проверить:** `xrepo test tutor`; дайджесты открытых видов те же.
- **Разделы:** `format/README.md` — версии, открытый вид; E28, T389.

#### T458. `sim`: чтение пакетов формата 0.6

- **Цель:** `sim` читает пакеты сборки 0.6, а опубликованные — 0.6 или 0.5 на время перехода, чтобы gate в CI `modules` прошёл на модулях 0.6.
- **Сделать:** `xrepo up e31 sim`; `internal/pack` — версия формата; область и книги `sim` не читает; синтетика и тесты на 0.6; документы `sim`; пин в `modules` — при выпуске.
- **Как проверить:** `xrepo test sim`; тест, что без правки падает (пакет 0.6 прочитан).
- **Разделы:** `format/README.md` — версии, пакеты; `sim/docs/architecture.md`; E28, T388.

#### T459. `canvas`: формат 0.6 — элемент и генератор образцов

- **Цель:** элемент и генератор образцов `canvas` читают модули 0.6; копии `tasks/` переходят на выпуски 0.6 в T463.
- **Сделать:** `xrepo up e31 canvas`; версия формата и типы `@altnovatrail/spec` клона; генератор образцов на модуле 0.6; тесты; документы `canvas`.
- **Как проверить:** `xrepo test canvas`.
- **Разделы:** `format/README.md` — версии, открытый вид; E28, T387, T390.

#### T460. `modules`: все модули на 0.6, область каждого навыка

- **Цель:** все официальные модули — формата 0.6, у каждого навыка — область, и автор согласен с разметкой.
- **Сделать:** после выпуска E29 (T432): `xrepo up e31 modules` от свежего `main`; `module_format_version: "0.6"` во всех манифестах, мажорная часть версии каждого модуля +1; `area` навыкам `olympiad-math`, `olympiad-tasks-1`, `english-essays`, `check-board`, где область отличается от запасной предмета; заглушки 2–6 — запасная; `module-kit` и `tutor` клона в CI; таблица «навык → область» для автора в отчёте.
- **Мой шаг:** проверить области навыков по таблице.
- **Как проверить:** `xrepo test modules` (`modules-check`); индекс модулей собирается.
- **Разделы:** R182; `format/README.md` — 0.6, навыки; карточка `modules`; E28, T383.

#### T461. `modules`: книги `olympiad-math`, `olympiad-tasks-1`, `english-essays`

- **Цель:** у трёх модулей — списки реальных книг для навыков или областей, одобренные автором.
- **Сделать:** `reading-list.yaml` трёх модулей — английские книги, у каждой название, автор, чем помогает; каждая сверена с каталогом библиотеки (Library of Congress или Open Library) — ссылка на запись в отчёте, не в модуле; без ссылок на магазины и цен; книги для детей начальной школы и для взрослого рядом — по аудитории модуля.
- **Мой шаг:** проверить списки.
- **Как проверить:** `xrepo test modules`; правила списка книг проходят.
- **Разделы:** R182 — «The reading list»; `format/README.md` — список книг.

#### T462. `api`: `module-kit` и пакеты формата 0.6

- **Цель:** `api` читает модули 0.6 через новый `module-kit`.
- **Сделать:** `xrepo up e31 api`; `module-kit` клона через `go.work`; правки чтения, где они нужны; стенд из клона `modules`; тесты; документы `api`; `modules.json` и пин `module-kit` — при выпуске.
- **Как проверить:** `xrepo test api`; `xrepo serve e31 --ai`: модули 0.6 подключаются, задачи решаются.
- **Разделы:** `docs/repositories.md` — новая версия формата; E28, T384.

#### T463. Выпуск E31: `xrepo gate`, `xrepo ship`, копии `tasks/` в `canvas`, закрытие эпика

- **Цель:** формат 0.6 и все его читатели выпущены, официальные модули 0.6 в индексе, `api` на них; эпик закрыт.
- **Сделать:** `xrepo sync` с `main` после E29; `xrepo gate`; после «да» автора `xrepo ship` по порядку новой версии формата: `spec` (новая линия) → `module-kit`, `tutor` → `modules` → `sim` → `api`, `canvas` (копии `tasks/` на выпуски 0.6); затем архив `docs/plan/E31.md`, раздел убран (последний эпик — и раздел), замер `just tokens-report --since 2026-12-01 --project=-workspaces-spec --row` строкой в measurements 1.9; следующий — E32.
- **Мой шаг:** «да» на выпуск.
- **Как проверить:** `xrepo gate` зелёный; выпуски вышли; модули 0.6 в индексе `api`.
- **Разделы:** R166; `docs/repositories.md` — новая версия формата.
