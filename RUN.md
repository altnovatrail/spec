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

## Table 1. Current epic — E47. Small UI bugs

The last done epic is E46, [docs/plan/E46.md](docs/plan/E46.md).

**Эпик E47.** Мелкие ошибки интерфейса. Задачи автор добавляет по одной, по ходу эпика: новая — следующей строкой таблицы и своим телом ниже.

**Общее для задач:**
- ветка `e47` в каждом репозитории, который задача трогает; клоны `.epics/e47/<repo>` по `xrepo up e47 <repos…>`, репозиторий добавляется, когда до него доходит задача; план и учёт эпика — в клоне `.epics/e47/spec`, `/workspaces/spec` на `e47` догоняет его `pull --ff-only` после каждого push;
- тело задачи говорит, где ошибка (экран, состояние, ширина, устройство), что видно и что ожидалось; до правки ошибка воспроизводится — на стенде или тестом, который без правки падает;
- одна задача — одна сессия и один коммит в `e47` каждого репозитория, который она тронула, с `-s`; в `spec` учёт задачи — `[x]`, «Сделано», архив `docs/plan/E47.md` (первая сделанная задача заводит его по образцу `E46.md`) — входит в тот же коммит; коммит путей задачи, без `add -A`, `stash`, `reset` и force push; push в `e47` сразу после коммита;
- правка, которая меняет вид, — сначала состояние `draft/mockup`, которое одобрил автор, затем код; где документ или макет расходится с кодом, побеждает документ;
- конец задачи с кодом — тест, который без правки падает, быстрые проверки (`xrepo test <repo> --epic e47`), `docs-check` (`docs-check-repo`), `/code-review high` по диффу, один раунд; полные наборы и браузеры, `mockup-compare` `app` — гейтом при закрытии эпика; выпуск и деплой — по слову автора, одним `xrepo ship` и одним деплоем изменений T652, T653 и T654 вместе, когда сделаны все три;
- интерфейс: каждая загрузка — скелетон; каждое нажатие, что ждёт сервер, — крышка сразу (R168); ничего не прыгает при изменении ширины;
- отчёт задачи кончается промптом следующей сессии: что прочитать, ветка и клоны, что сделано и что дальше.

| Status | ID | Task | Who | Plan | Depends on |
|---|---|---|---|---|---|
| [x] | T652 | `spec`, `infra`, `app`: уроки открыты в проде — домен виджетов вторым сайтом Firebase Hosting, блокировка урока удалена | я + Claude | да | — |
| [ ] | T653 | `tutor`, `api`, `spec`: письмо наставника предлагает книжки с картинками из списка модуля — запрет в промпте снят | Claude | да | — |
| [ ] | T654 | `spec`, `app`: кольца на плитках урока и задач на Home — цифры не вылезают и не повторяют строку справа; варианты на холсте Claude | я + Claude | да | — |

#### T653. Письмо наставника: книжки с картинками не запрещены

- **Ошибка:** в проде (`novatrail.web.app/#/cognitive-map`, «Портрет») в письме наставника нет блока «Что почитать», хотя у навыков письма есть книги в списке чтения модуля: «Which is heavier» (`balance`) — «Equal, Shmequal», «Which piece fits» (`pieces`) — «Grandfather Tang's Story». На стенде блок есть, но его книга «The Moscow Puzzles» — из списка модуля `olympiad-math`, которого больше нет: письмо стенда написано 4 декабря, до T611.
- **Почему так:** `api` предлагает книги верно (`bookCandidates` в `internal/learning/letterask.go`), а промпт письма `tutor` с версии 5 запрещает модели их брать: «Offer a book only when … it fits … the learner: a history, a picture book or a course for specialists or for another age does not fit, whatever it serves. Offer none when no book fits.» Список `olympiad-tasks-1` по R46 `modules` — книжки с картинками для ребёнка первого класса и одна книга для взрослого, поэтому модель отбрасывает все и письмо остаётся без книг. Вывод из кода и данных: запрос и ответ модели в проде не прочитаны — подтверждает его воспроизведение.
- **Цель:** письмо наставника ребёнку предлагает книжки с картинками его возраста из списка модуля, где они служат навыку или области письма.
- **Решено автором (2026-12-12):** правится промпт `tutor`; запрет на книжки с картинками убирается совсем; что книга для другого возраста или для специалистов не подходит — остаётся.
- **Сделать:**
  - воспроизвести: письмо по запросу с книгами `olympiad-tasks-1` на текущей версии промпта не предлагает ни одной — случай набора eval письма `tutor` и прогон с реальной моделью (стоимость — в «Сделано»);
  - `tutor`: новая версия промпта письма (`internal/letter/letter.go`, `Version`, `testdata`), без «a picture book» в списке того, что не подходит; книжка с картинками подходит ребёнку, для чьего возраста она написана; случай с книжками с картинками первого класса в `eval/letter-cases.json` — модель предлагает подходящую; замер и допуск новой версии по правилу eval `tutor`;
  - `api`: переход на релиз `tutor` с новой версией;
  - `spec`: где текст о книгах письма говорит то же, что старый промпт, — карточки `tutor` и `api` в `docs/architecture.md`, `admission/`, если он называет версию промпта письма.
- **Решить при планировании:** нужна ли книге для взрослого из списка 1 класса («Math from Three to Seven») место в письме, которое читает сам ученик — рекомендация: нет, это «другой возраст», как сейчас; её место — вопрос, если автор захочет.
- **Как проверить:** случай eval, который на старой версии даёт «Books offered: none», на новой предлагает книгу; `xrepo test tutor` и `api`, `just docs-check`; на стенде — «Обновить» письма профиля, у которого решены задачи `balance` или `pieces`, показывает «Что почитать».
- **Разделы:** `tutor` `internal/letter/`, `eval/letter-cases.json`, `.claude/rules/eval.md`, `admission/`; `api` `internal/learning/letterask.go`; `modules` `modules/olympiad-tasks-1/reading-list.yaml` (R46 `modules`); `docs/architecture.md` (карточки `tutor`, `api`).

#### T654. Кольца на плитках Home: без цифр, что вылезают и повторяются

- **Ошибка:** на Home у карточки модуля кольцо плитки урока («1/1») и кольцо плитки задач («34/613») пишут счёт внутри кольца; два трёхзначных числа, как «118/650», вылезают за кольцо. И счёт в кольце повторяет строку справа от него — «Пройден 1 урок из 1», «Решено 34 задачи из 613».
- **Цель:** на плитках урока и задач нет ни вылезающих цифр, ни повтора строки: вместо счёта в кольце — то, что выберет автор из вариантов, или вместо колец — что-то другое.
- **Сделать:**
  - варианты на холсте Claude (Artifact), каждый на обеих плитках, на широком экране и на телефоне, с крайними счётами — «0/1», «1/1», «34/613», «118/650», «613/613» — и с их скелетонами, например: кольцо без текста, только дуга; кольцо с процентом или значком (галочка, когда всё сделано); тонкая полоса прогресса под строкой вместо кольца; иконка плитки с дугой прогресса по её краю; без кольца вообще, только строка; автор выбирает;
  - `spec`: выбранное — в состояниях `home`, `home-lessons`, `home-course-signs` и в телефоне `draft/mockup/`, в его README; карточка `app` в `docs/architecture.md`, где Home описывает кольцо пройденных уроков и решённых задач;
  - `app`: `WayRing`, `LessonRing` и `TasksRing` в `src/subjects/HomeCard.tsx` и их стили — по выбранному; тест, который до правки падает на «118/650».
- **Решить при планировании:** какой вариант — автор; оставить ли счёт в кольце для читалки экрана, если он уходит с экрана — рекомендация: строка справа уже говорит его, кольцо скрыто от читалки.
- **Как проверить:** тест `app` на счёт «118/650»; `xrepo test app`, `just docs-check`, проверки макета; на стенде — Home на ширине телефона и широкой, без прыжков при изменении ширины.
- **Разделы:** `draft/mockup/` (README, `home`, `home-lessons`, `home-course-signs`); `docs/architecture.md` (карточка `app`, Home); `app` `src/subjects/HomeCard.tsx`, `src/subjects/states.ts` (`tileTasksOf`).
