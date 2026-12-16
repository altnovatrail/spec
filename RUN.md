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

## Table 1. Current epic — E52. Children's profiles, up to three

The last done epic is E51, [docs/plan/E51.md](docs/plan/E51.md).

**Эпик E52, профили детей и деактивация.** Владелец аккаунта добавляет в свой аккаунт профили своих детей, не больше трёх, рядом со своим профилем владельца. У ребёнка нет своего входа: он — профиль в аккаунте родителя, выбирается на «Кто учится?», а раздел для взрослых закрыт от него PIN (П-13 — свой аккаунт подростка — не трогаем). По выбору автора на холсте T750 профиль ребёнка владелец создаёт сразу — отметкой «я родитель или опекун ребёнка и согласен» по тексту `parent-consent`, без подписанной формы, кода запроса и проверки оператором; подросток с возраста согласия своей страны соглашается сам, в своём профиле; «Add a learner» — на «Кто учится?» за PIN и в «Настройках»; при трёх детях — счётчик под заголовком. Владелец деактивирует весь аккаунт — с ним все профили детей — или профиль одного ребёнка: данные хранятся, учиться и звать ИИ нельзя, вернуть может владелец, через 12 месяцев без возврата — удаление. Основа: контракт `AccountService` (R98) с путём согласия формой (R116, R136), который эпик сворачивает; таблица `consent-age/`; состояния макета «Later · E4 app» — `later-who`, `later-add`, `later-pin`; эпик E4 `app` «Before the first child», чью часть о профилях детей E52 забирает. Порядок: решения (T751, T752) → privacy, `legal/`, DPIA, контракт, состояния `draft/mockup` (T753–T758) → `api` (T759, T760) → `app` (T761–T764) → закрытие (T765). T766 — вне темы эпика, по слову автора: шаг урока, где ребёнок размечает слова; T767–T772 — по выбору автора на её холсте: шаг не показывает частей, на которые нажимают позже, и шаг разметки слов ведёт к тексту; идут первыми из оставшихся.

**Общее для задач:**
- одна ветка `e52` на весь эпик в каждом репозитории, который он трогает; клоны — `xrepo up e52 <repo>…`, когда задаче нужен код другого репозитория; план и учёт эпика — в ветке `e52` `spec`;
- одна задача — один коммит `-s` в `e52` каждого тронутого репозитория; в `spec` учёт задачи — `[x]`, «Сделано», архив `docs/plan/E52.md` (первая сделанная задача заводит его по образцу `E51.md`) — в том же коммите; коммит путей задачи, без `add -A`, `stash`, `reset` и force push; push в `e52` сразу после коммита; pull request, выпуск и деплой — только последняя задача эпика;
- задачи `spec` T751–T758 — в devcontainer `spec`, `/workspaces/spec` на `e52`; задачи `api` и `app` T759–T764 и задачи уроков T768–T772 — задачи через репозитории (R166) в контейнере оркестратора: клоны `xrepo up e52 spec <repo>…` — репозитории задачи (`infra` — в T759, если он тронут), связанные с одним `spec` эпика; план и учёт такой задачи — в клоне `.epics/e52/spec`, задачи `spec` — в `/workspaces/spec`; перед каждой задачей — `git pull --ff-only` ветки `e52` там, где она идёт;
- контракт `v1` только растёт (`contracts/README.md`, версии): что уходит из пути формы, помечается «no longer used» и не удаляется;
- дизайн — сначала макет в Claude Artifacts и выбор автора, затем состояние `draft/mockup` (R148), затем код; экраны деактивации — сразу состоянием `draft/mockup` с одобрением автора по снимкам (T758);
- данные ребёнка — по `docs/privacy.md`; задача, что меняет то, на чём стоит DPIA, пересматривает его (RUN.md, Epics, DPIA);
- отгрузка — новым `xrepo ship` (README оркестратора, раздел о `xrepo`): пины — по `.github/pins.json` каждого репозитория его рецептами; `spec` последним, если эпик не трогает входов его выпуска, с плановым стопом `bookkeeping`, на котором учёт эпика входит в его pull request; перед гейтом эпика с клонами и `modules`, и `widgets` — обход Д368: в контейнере `modules` убрать `node_modules/@altnovatrail/widgets` и `.installed-from`, затем `just _tasks-install`;
- отчёт задачи кончается промптом следующей сессии.

| Status | ID | Task | Who | Plan | Depends on |
|---|---|---|---|---|---|
| [x] | T750 | Макет профилей детей в Claude Artifacts: вид и механика | я + Claude | — | — |
| [ ] | T751 | `spec`: решение — согласие родителя отметкой владельца, предел трёх профилей детей | Claude | да | — |
| [ ] | T752 | `spec`: решение — деактивация аккаунта и профиля ребёнка | Claude | да | — |
| [ ] | T753 | `spec`: `docs/privacy.md` — согласие без формы, предел, деактивация | Claude | да | T751, T752 |
| [ ] | T754 | `spec`: `legal/` — `parent-consent` без формы, политика, `teen-consent`, условия | Claude, проверяю я | да | T751, T752 |
| [ ] | T755 | `spec`: пересмотр DPIA | Claude | — | T753, T754 |
| [ ] | T756 | `spec`: контракт `AccountService` — согласие без формы, предел, деактивация | Claude | да | T751, T752 |
| [ ] | T757 | `spec`: `draft/mockup` — профили детей: «Кто учится?», добавление, счётчик, «Настройки» | я + Claude | да | T751 |
| [ ] | T758 | `spec`: `draft/mockup` — деактивация аккаунта и профиля ребёнка | я + Claude | — | T752, T757 |
| [ ] | T759 | `api` (+ `infra`): согласие отметкой владельца и предел трёх | Claude | да | T756 |
| [ ] | T760 | `api`: деактивация аккаунта и профиля ребёнка | Claude | да | T756, T759 |
| [ ] | T761 | `app`: «Кто учится?» с детьми, добавление ребёнка, PIN, счётчик | Claude | да | T757, T759 |
| [ ] | T762 | `app`: «Настройки» — профили детей, удаление, согласие подростка | Claude | да | T761 |
| [ ] | T763 | `app`: детский режим — минимум до ребёнка: PIN, «Help», возраст заново | Claude | да | T762 |
| [ ] | T764 | `app`: деактивация аккаунта и профиля ребёнка | Claude | да | T758, T760, T762 |
| [ ] | T765 | Закрытие эпика: гейт, стенд, отгрузка, замер | я + Claude | — | T751–T764, T767–T772 |
| [x] | T766 | Урок: шаг разметки слов — без вариантов ответа и понятно, что работать с текстом; варианты в Claude Artifacts | я + Claude | — | — |
| [ ] | T767 | `spec`: R189, R193 — скрытые части шага и шаг разметки слов; макеты уроков | Claude | да | T766 |
| [ ] | T768 | `modules`: count-objects и rules — скрытые части данными | Claude | — | T767 |
| [ ] | T769 | `widgets`: виды прячут коробку Пипа и варианты | Claude | да | T767 |
| [ ] | T770 | `modules`: остальные уроки по таблице T766 | Claude | — | T768, T769 |
| [ ] | T771 | `app` + `canvas`: шаг разметки слов — пунктир под местами, ответ на нажатие мимо слов | Claude | да | T767 |
| [ ] | T772 | `spec` + `module-kit`: правило проверки скрытых частей | Claude | да | T770 |

#### T751. `spec`: решение — согласие родителя отметкой владельца, предел трёх профилей детей

- **Цель:** документы `spec` говорят то, что автор выбрал в T750: профиль ребёнка владелец создаёт сразу, отметкой по тексту `parent-consent`, и профилей детей в аккаунте не больше трёх, — чтобы privacy, `legal/`, DPIA, контракт, макет и код следующих задач стояли на одном решении.
- **Сделать:**
  - переписать на месте R116: согласие ниже возраста согласия страны даёт родитель — владелец аккаунта — отметкой «я родитель или опекун ребёнка и согласен» по версии `parent-consent` в силе, `api` хранит запись согласия с методом «заявление владельца» и версией текста; почему — слово автора: платформа — прототип без чужих детей; отвергнутое — подписанная форма с кодом запроса и проверкой оператором, «ничего не отмечать» (согласие нечем показать, GDPR ст. 7), проверка позже, до первой работы к ИИ; проверяемое согласие COPPA — условие до первого ребёнка не из семьи автора (вопрос П- в T753, DPIA в T755); карта (П-28) — как она там решится;
  - переписать R98 и R136: согласие родителя подтверждено при `RequestChildConsent`, `CreateChildProfile` — сразу за ним, как у подростка; путь формы (`SendConsentForm`, код запроса, состояние формы) не используется; предел — профили детей и согласия без профиля вместе, не больше трёх, профиль владельца не считается; отвергнутое — прежний предел ждущих согласий без предела профилей;
  - переписать R118 (взрослость владельца — заявление «I am 18», форма её больше не подтверждает), R117 (что остаётся от согласия после удаления — без скана), R132 и R141 (тексты семьи: форма уходит из `parent-consent`), R148 (дети выходят из «Later»: «Add a learner» на «Кто учится?» за PIN и строкой в «Настройках», при трёх — счётчик «3 of 3 children. To add another, delete a profile in Settings.»), и каждое решение, что называет форму, скан, код запроса или проверку оператором — `grep -n 'signed form\|request code\|scan\|operator checks' docs/decisions.md`;
  - глоссарий `docs/concepts.md`: child consent, consent request code, account owner; раздел «Learner, adults, age, languages» — когда создаётся профиль ребёнка;
  - `docs/architecture.md`: карточка `api` — без проверки формы оператором и команды `api consents`; карточка `infra` и хранилище оператора — без бакета сканов, если решено ниже; раздел экспорта и удаления; `docs/product.md` (первый срез, дорожная карта) и `docs/repositories.md` (порядок появления: «parental consent») — словами нового решения;
  - строку В91 `run/QUESTIONS.md` не трогать — её уже сняло планирование, ответ — ниже.
- **Решить при планировании:**
  - бакет сканов `<project>-consent-forms`, `API_CONSENT_FORMS_BUCKET`, его срок в `api sweep`: рекомендую — убрать (сканов нет ни одного), в `api` и `infra` — T759;
  - отказ при пределе: прежний `CAUSE_TOO_MANY_CONSENTS` с новым смыслом «мест нет» или новая причина; рекомендую прежний — `app` отвечает на него счётчиком;
  - `CancelChildConsent`: нужен ли, когда ждущих нет (согласие без профиля остаётся, если `app` упал между двумя вызовами); рекомендую оставить — он освобождает место такого согласия.
- **Решено автором (2026-12-16)**, на планировании эпика (вопрос В91): вариант А — отметка владельца по тексту `parent-consent`; `api` хранит запись согласия с методом; риск COPPA — в DPIA, проверяемое согласие — условие до первого ребёнка не из семьи автора, а не шаг E52.
- **Не делать:** privacy, `legal/`, DPIA, контракт, макет — T753–T757; деактивацию — T752.
- **Как проверить:** `just docs-check` — с бюджетами R98, R148 (`tools/docs-check/budgets.json`); `grep` выше не находит формы в силе вне истории; `/code-review high`.
- **Разделы:** R98, R116, R117, R118, R132, R136, R141, R148; `docs/plan/E52.md` — T750, «Решено автором»; `docs/concepts.md` — глоссарий; `docs/architecture.md` — карточки `api`, `infra`; холст https://claude.ai/artifact/NojpRTWTBUG1iKZL6WWU4Y, страница «Механика».

#### T752. `spec`: решение — деактивация аккаунта и профиля ребёнка

- **Цель:** у деактивации, которой нет ни в документах, ни в контракте, ни в коде, есть решение со своим почему и отвергнутым, по которому пишутся privacy, DPIA, контракт, макет, `api` и `app`.
- **Сделать:**
  - новое решение — номер, свободный по вводной журнала на момент записи: владелец деактивирует весь аккаунт — с ним все профили детей — или профиль одного ребёнка; деактивированный хранит данные, но не учится и не зовёт ИИ; открыты — `GetAccount`, возврат, экспорт и удаление; вернуть аккаунт — владелец, свежим входом; вернуть профиль ребёнка — владелец, за PIN; деактивированный профиль ребёнка занимает место в пределе трёх, освобождает его только удаление; через 12 месяцев без возврата — удаление, как неактивного аккаунта, по сроку privacy; отвергнутое — деактивация оператором, хранение без срока, отложенное удаление через 30 дней;
  - глоссарий `docs/concepts.md` — deactivation; `docs/architecture.md` — карточка `api` и раздел экспорта и удаления;
  - R98 — строкой о деактивации, если её методы входят в `AccountService`.
- **Решить при планировании:**
  - виден ли деактивированный профиль ребёнка на «Кто учится?»: рекомендую — приглушённая карточка, за PIN — «Reactivate»; не видно — родитель не найдёт, где вернуть;
  - что видят другие устройства: новая причина отказа (рекомендую) или прежняя `CAUSE_ACCOUNT_GONE` — она стирает данные на устройстве, а их надо сохранить;
  - деактивация профиля ребёнка — свежим входом, как удаление, или за PIN: рекомендую за PIN — данные не теряются;
  - что с профилем владельца при деактивации только детей — ничего.
- **Решено автором (2026-12-16)**, на планировании эпика: деактивирует владелец — весь аккаунт или профиль одного ребёнка; оператор не деактивирует; данные хранятся 12 месяцев, затем удаление, вернуть — владелец; экспорт и удаление открыты.
- **Не делать:** privacy, DPIA, контракт, макет, код — T753, T755, T756, T758, T760, T764.
- **Как проверить:** `just docs-check`; `/code-review high`.
- **Разделы:** R98, R144 (удаление и вход Google), R117; `docs/privacy.md` — сроки хранения (неактивный аккаунт — 12 месяцев); `docs/architecture.md` — экспорт и удаление; `legal/texts/terms-of-use/1.md` — «we may close the account».

#### T753. `spec`: `docs/privacy.md` — согласие без формы, предел, деактивация

- **Цель:** privacy, по которой проверяется всё, что трогает данные ребёнка, говорит о согласии отметкой владельца и о деактивации то же, что решения T751 и T752.
- **Сделать:**
  - «How age is given»: заявка на согласие и `RestateAge` — без кода запроса; взрослость владельца — заявление «I am 18»;
  - «Kinds of data»: строка Consent — без кода запроса, состояния формы и скана, с методом «заявление владельца» и версией текста; строка Account — состояние деактивации и его дата;
  - «Retention periods»: деактивированный аккаунт и профиль — 12 месяцев от деактивации, затем удаление; скан формы — убрать;
  - «Promises in plain words» и «What the texts rest on»: как проверяется согласие, что делает деактивация — ровно то, что скажут тексты T754;
  - открытые вопросы: П-6 и П-1 (закрытые) — их суть словами нового решения; П-28 — переписать: карта стала бы первым проверяемым методом, а не вторым; новый вопрос — номер, свободный по вводной: проверяемое согласие родителя по COPPA до первого ребёнка младше 13 не из семьи автора — варианты (форма, карта, сервис проверки), рекомендация, что он блокирует;
  - US state laws: скан формы как данные о нарушении безопасности — убрать.
- **Решить при планировании:** оставить ли в «Age category» слово «verifiable» для COPPA как требование закона при методе, который его не выполняет; рекомендую — да, с новым вопросом П- рядом: закон не меняется, меняется то, что платформа делает до первого чужого ребёнка.
- **Не делать:** DPIA — T755; тексты `legal/` — T754.
- **Как проверить:** `just docs-check` (бюджеты разделов privacy); `grep -n 'form\|scan\|request code' docs/privacy.md` — только история и закон; `/code-review high`.
- **Разделы:** R116, R117, R118, решение T752; `docs/privacy.md` — разделы выше и «Open questions»; sources 3.3.

#### T754. `spec`: `legal/` — `parent-consent` без формы, политика, `teen-consent`, условия

- **Цель:** тексты, которые владелец видит и принимает, говорят о согласии отметкой и о деактивации то же, что решения, — и новая версия `parent-consent` готова к вступлению в силу до отгрузки, иначе `app` предложит версию 1 о форме.
- **Сделать:**
  - `parent-consent` — черновик версии 2: согласие — отметкой владельца, без формы, кода запроса и проверки оператором; что делает деактивация и удаление;
  - политика конфиденциальности — черновик версии 6: без скана и его срока, без «how consent is checked» формой; деактивация, её срок 12 месяцев, что открыто;
  - `teen-consent` — черновик версии 2: без скана формы родителя;
  - условия использования — новая версия-черновик: владелец может деактивировать аккаунт и профиль ребёнка, вернуть и удалить;
  - `legal.yaml` — краткие изложения `en` и `ru` каждой версии; `just legal-check`.
- **Решить при планировании:** день вступления в силу — рекомендую день отгрузки эпика, автор ставит его в T765; нужна ли новая версия условий или хватит политики — рекомендую новую: деактивация — право владельца по договору.
- **Мой шаг:** прочесть тексты строка за строкой.
- **Не делать:** схему и правила `legal/` — отзывать текст не нужно, его заменяет новая версия; версии в силе — ни байта.
- **Как проверить:** `just legal-check`; `just docs-check`; `/code-review high`.
- **Разделы:** `legal/README.md` — версии; `.claude/rules/legal.md`; R130, R132, R141; `docs/privacy.md` — «What the texts rest on».

#### T755. `spec`: пересмотр DPIA

- **Цель:** DPIA стоит на том, что эпик меняет: метод согласия — заявление владельца вместо формы, предел трёх, деактивация и её срок (RUN.md, Epics, DPIA).
- **Сделать:** `docs/dpia.md` — природа и контекст обработки, обработчики и регион (бакет сканов), законное основание, соразмерность согласия и проверки возраста, соответствие кодексу ICO, риск 5 «согласие подделано» — новая оценка и её принятие, меры 5, 8, 11, условия до первого ребёнка — новый вопрос П- T753, деактивация — хранение 12 месяцев; журнал ревизий — версия 63, одной фразой.
- **Не делать:** подпись и PDF — их нет до первого ребёнка не из семьи автора.
- **Как проверить:** `just docs-check`; `grep -n 'form\|scan' docs/dpia.md` — только история; `/code-review high`.
- **Разделы:** `docs/dpia.md` — его журнал ревизий и «Conditions before the first child»; решения T751, T752; privacy T753; тексты T754.

#### T756. `spec`: контракт `AccountService` — согласие без формы, предел, деактивация

- **Цель:** у `api` и `app` один контракт для согласия отметкой, предела трёх и деактивации, и он остаётся `v1`.
- **Сделать:**
  - `contracts/novatrail/api/v1/account.proto`: `RequestChildConsent` — согласие родителя приходит CONFIRMED, с методом; `SendConsentForm`, `request_code`, `FormState`, `form` — «no longer used», как у прежних полей; комментарии `CreateChildProfile`, `CancelChildConsent`, `RestateAge`, `DeleteProfile` — словами решения; новые методы деактивации и возврата аккаунта и профиля ребёнка, поле состояния в `Account` и `Profile`, отказ деактивированному — по T752;
  - `cause.proto`: предел — по T751; причина деактивации — по T752;
  - `contracts/README.md` — проза о согласии, пределе, удалении и деактивации; `just contracts` — код Go и TypeScript.
- **Решить при планировании:**
  - одна пара методов с полем «что» (аккаунт или профиль) или две пары: рекомендую две — у них разные проверки (свежий вход и PIN);
  - несёт ли экспорт (`export/`) состояние деактивации: рекомендую — нет, экспорт — данные ученика, а не его состояние;
  - не ломает ли смена смысла `RequestChildConsent` пакет (`contracts/README.md`, версии): рекомендую — нет, путь формы не реализован ни одним клиентом, `app` его не звал.
- **Не делать:** `v2`; код `api` и `app` — T759–T764.
- **Как проверить:** `just contracts-check`, `just go-check` по `.claude/rules/contracts.md`; `just docs-check`; `/code-review high`.
- **Разделы:** R98, R136, решения T751, T752; `contracts/README.md`; `.claude/rules/contracts.md`.

#### T757. `spec`: `draft/mockup` — профили детей: «Кто учится?», добавление, счётчик, «Настройки»

- **Цель:** автор одобрил каждое состояние профилей детей до кода (R148), и `app` сверяет себя с ним.
- **Сделать:**
  - «Кто учится?» с 1, 2 и 3 детьми — четыре узкие карточки, при трёх карточки «Add a learner» нет, под заголовком — «3 of 3 children. To add another, delete a profile in Settings.», один текст на iPad и телефоне;
  - добавление по выбору T750: PIN первым шагом у первого ребёнка (`SetPin`), псевдоним, аватар, возраст и страна, язык интерфейса, отметка владельца по `parent-consent`; подросток с возраста согласия — профиль сразу, ждёт своего согласия;
  - «Настройки»: список профилей, строка «Add a learner», закрытая при трёх с тем же текстом, удаление профиля свежим входом;
  - `Main.dc.html`, `tools/mockup/states.mjs`, таблица состояний и ссылки на строки в README макета; прежние `later-add` о форме — убрать;
  - снимки каждого нового состояния на iPad и телефоне — автору.
- **Решить при планировании:** выходят ли `later-who`, `later-add`, `later-pin` из среза «Later» в первый срез с новыми именами — рекомендую да: `app` строит их сейчас, а «Later» остаётся за Pip и прочим E4 `app`.
- **Мой шаг:** одобрить состояния по снимкам.
- **Риски:** строки в `Main.dc.html` сдвигают все ссылки README на строки — `just mockup-test` их ловит.
- **Как проверить:** `just mockup-test`; `just mockup` — каждое новое состояние на iPad и телефоне, без скачков при смене ширины; `just docs-check`; `/code-review high`.
- **Разделы:** R148; `draft/mockup/README.md` — состояния `who`, `settings*`, `later-*`; холст T750, страница «Путь».

#### T758. `spec`: `draft/mockup` — деактивация аккаунта и профиля ребёнка

- **Цель:** автор одобрил экраны деактивации и возврата до кода, сразу в `draft/mockup`.
- **Сделать:** «Настройки» — строки «Deactivate account» и «Deactivate profile» у ребёнка; подтверждение — свежим входом для аккаунта, PIN для профиля (по T752); вход в деактивированный аккаунт — экран с «Reactivate», экспортом и удалением; деактивированный профиль ребёнка на «Кто учится?» — по T752; `Main.dc.html`, `states.mjs`, README макета; снимки автору.
- **Решено автором (2026-12-16)**, на планировании эпика: без холста Claude Artifacts — сразу состояния `draft/mockup`, одобрение по снимкам.
- **Мой шаг:** одобрить состояния по снимкам.
- **Как проверить:** `just mockup-test`; `just mockup` — новые состояния на iPad и телефоне; `just docs-check`; `/code-review high`.
- **Разделы:** решение T752; `draft/mockup/README.md` — `settings*`; T757 — его состояния и имена.

#### T759. `api` (+ `infra`): согласие отметкой владельца и предел трёх

- **Цель:** `api` создаёт профиль ребёнка по отметке владельца и не даёт аккаунту больше трёх профилей детей.
- **Сделать:**
  - `api`: `RequestChildConsent` родителя — сразу CONFIRMED, с методом и версией `parent-consent`; предел — профили детей и согласия без профиля, не больше трёх, в `RequestChildConsent` и `CreateChildProfile` (сейчас — 10 ждущих, `internal/account/consents.go`); `SendConsentForm` — отказ по T756; убрать `internal/forms`, команду оператора `api consents`, конфигурацию бакета сканов и его срок в `api sweep`; миграция; тесты, что без правки падают;
  - `infra`: бакет сканов и переменные `api` — если T751 их убрал;
  - экспорт — по T756.
- **Не делать:** деактивацию — T760.
- **Как проверить:** `xrepo test api --epic e52` (`infra` — так же, если тронут); `docs-check-repo` в каждом тронутом; `/code-review high`.
- **Разделы:** решение T751; контракт T756; `api` — `internal/account/consents.go`, `internal/store/consents.go`, `internal/store/agreements.go`, `internal/forms/`, `cmd/api/operator.go`; карточки `api` и `infra` в `docs/architecture.md`.

#### T760. `api`: деактивация аккаунта и профиля ребёнка

- **Цель:** `api` деактивирует и возвращает аккаунт с профилями детей и профиль одного ребёнка, отказывает деактивированному во всём, кроме открытого, и удаляет его через 12 месяцев.
- **Сделать:** миграция — состояние и дата деактивации у аккаунта и профиля; методы по T756 — свежий вход и PIN по T752; каскад: деактивация аккаунта — все профили детей; отказ деактивированному во всех запросах, кроме `GetAccount`, возврата, экспорта и удаления; удаление через 12 месяцев — в `api sweep`, как неактивного; тесты.
- **Как проверить:** `xrepo test api --epic e52`; `docs-check-repo`; `/code-review high`.
- **Разделы:** решение T752; контракт T756; `api` — `internal/account/deletion.go`, `internal/rpc/refusal.go`, `api sweep`.

#### T761. `app`: «Кто учится?» с детьми, добавление ребёнка, PIN, счётчик

- **Цель:** владелец в `app` добавляет до трёх детей с «Кто учится?» за PIN, как в состояниях T757.
- **Сделать:** `src/account/ChooseScreen.tsx` — карточки детей, «Add a learner» за PIN, счётчик при трёх; поток добавления — `SetPin` у первого ребёнка, псевдоним, аватар, возраст и страна, язык, отметка по `parent-consent`, `RequestChildConsent` и `CreateChildProfile`; подросток — профиль сразу; отказ при пределе — счётчиком; строки во всех языках интерфейса; `mockup-compare` по состояниям T757; строку E4 в `run/EPICS.md` `app` сократить до того, что E52 не взял.
- **Как проверить:** тесты, что без правки падают; `xrepo test app --epic e52` (и `--browser`); `mockup-compare`; `docs-check-repo`; `/code-review high`.
- **Разделы:** состояния T757; контракт T756; `api` T759; `app` — `src/account/`, `src/i18n/`, `src/legal/texts.ts`.

#### T762. `app`: «Настройки» — профили детей, удаление, согласие подростка

- **Цель:** владелец ведёт профили детей в «Настройках», а подросток даёт своё согласие в своём профиле до первой задачи.
- **Сделать:** список профилей, строка «Add a learner» (закрытая при трёх), настройки ребёнка (`UpdateProfile`), удаление свежим входом (`DeleteProfile`) — место освобождается; согласие подростка по `teen-consent` (`GiveOwnConsent`) и его отзыв (`WithdrawOwnConsent`); строки во всех языках; `mockup-compare`.
- **Как проверить:** тесты; `xrepo test app --epic e52`; `mockup-compare`; `docs-check-repo`; `/code-review high`.
- **Разделы:** состояния T757; контракт T756; R136 — согласие подростка.

#### T763. `app`: детский режим — минимум до ребёнка: PIN, «Help», возраст заново

- **Цель:** в профиле ребёнка есть то, без чего ребёнку нельзя учиться по `docs/privacy.md`.
- **Сделать:** PIN при переходе в профиль владельца и в раздел для взрослых (П-17; `later-switch`, `later-grownups`); «Help» — куда обратиться, для младше 18 (`later-help`); возраст заново — раз в год и при поднятом возрасте согласия страны (`RestateAge`); строки во всех языках; `mockup-compare`.
- **Решить при планировании:** что из этого `app` уже умеет; что остаётся за E4 `app` — Pip и прочее «Later».
- **Как проверить:** тесты; `xrepo test app --epic e52`; `mockup-compare`; `docs-check-repo`; `/code-review high`.
- **Разделы:** `docs/privacy.md` — «What depends on the age category», «How age is given», П-17; `draft/mockup/README.md` — `later-switch`, `later-help`, `later-grownups`.

#### T764. `app`: деактивация аккаунта и профиля ребёнка

- **Цель:** владелец в `app` деактивирует и возвращает аккаунт и профиль ребёнка, как в состояниях T758, а другие устройства понимают отказ.
- **Сделать:** строки «Настроек», подтверждение свежим входом или PIN, экран деактивированного аккаунта при входе, деактивированный профиль ребёнка на «Кто учится?»; отказ деактивированному на другом устройстве — без стирания данных; строки во всех языках; `mockup-compare`.
- **Как проверить:** тесты; `xrepo test app --epic e52`; `mockup-compare`; `docs-check-repo`; `/code-review high`.
- **Разделы:** состояния T758; контракт T756; `api` T760.

#### T765. Закрытие эпика: гейт, стенд, отгрузка, замер

- **Цель:** E52 в `main` и в проде.
- **Сделать:** `xrepo gate` по `spec`, `api`, `app` и репозиториям T768–T772 — `modules`, `widgets`, `canvas`, `module-kit` (и `infra`, если тронут); стенд `xrepo serve --ai` — автор проходит путь: три ребёнка, счётчик, удаление, подросток, деактивация и возврат, и уроки count-objects и ordering — «Ключ» без вариантов до шага, что их берёт; версии `legal/` из T754 — в силе до деплоя; тексты `pr-<repo>.md`; учёт — архив, замер `just tokens-report --since 2026-12-16 --row` в measurements 1.9, входящие (rule 13); по «да» автора — `xrepo ship` из клона `.epics/e52/spec`, `spec` первым — эпик меняет контракт; деплой `infra` — по слову автора.
- **Мой шаг:** пройти путь на стенде; день вступления текстов в силу; «да» отгрузке и деплою.
- **Как проверить:** зелёные проверки каждого pull request; `site-check` `app` на проде после деплоя; `just docs-check`.
- **Разделы:** RUN.md, Epics; `tools/orchestrator/README.md` — раздел о `xrepo`; T749 (`docs/plan/E51.md`) — образец закрытия.

#### T767. `spec`: R189, R193 — скрытые части шага и шаг разметки слов; макеты уроков

- **Цель:** решения и макеты уроков говорят то, что автор выбрал на холсте T766, и `modules`, `widgets`, `app`, `canvas` строят по ним.
- **Сделать:**
  - R189: шаг не показывает частей виджета, которые берёт более поздний шаг его этапа, а его собственное нажатие — нет; скрывает их `view.hidden` шага; часть, с которой сравнивает выбор развилки, остаётся; что прячется, говорит вид; отвергнутое — «показывать всё сразу» (ребёнок нажимает числа вместо разметки слов);
  - R193: шаг разметки слов — пунктир под каждым словом вопроса, которое — место, пока оно не отмечено; нажатие или штрих, что не отметили слова, — строка `app` и рамка вопроса, без вердикта и без ошибки; одно правило для всех шагов разметки слов; отвергнутые A, B, E — с причинами из «Решено автором» T766;
  - `format/README.md` — правило автору урока в разделе об интерактивных сегментах;
  - `draft/lesson-count-objects` и `draft/lesson-ordering`: «Ключ», шаги 1 и 2, и выбор «Развилки» без чисел и коробки Пипа, пунктир и ответ на нажатие мимо слов — по копиям холста T766 (`Main.dc.html` с props `rule` и `variant`, в холсте — `project/Main.dc.html`, `project/Ordering.dc.html`); README макетов — состояния и отличия от документов.
- **Решить при планировании:** меняет ли правило в `format/README.md` версию формата — рекомендую нет: схема и чтение уроков не меняются, это правило автору, и `module-kit` проверит его только в T772; имена частей, которые новые виды прячут, — в `format/` или только в `widgets` (по тому, где их перечисляют сейчас).
- **Не делать:** `modules`, `widgets`, код.
- **Как проверить:** проверки макетов уроков по их README; `just docs-check`; `/code-review high`.
- **Разделы:** R189, R193; `format/README.md` — интерактивные сегменты, `view.hidden`; `widget-protocol/` — `view.hidden`; холст https://claude.ai/artifact/2K1FkZXCEADQRrKZ7CjfgX; T766 (`docs/plan/E52.md`) — решение и таблица проверки.

#### T768. `modules`: count-objects и rules — скрытые части данными

- **Цель:** в двух уроках, где вид уже умеет прятать, ребёнок не видит вариантов до шага, что их берёт.
- **Сделать:** `olympiad-tasks-1/lessons/count-objects.yaml` — «Ключ», шаги 1 и 2: `hidden: [n3, n4, n6, n7, n11]`; «Развилка», шаг 1: `n2 n3 n4 n7` к `hidden`; `rules.yaml` — «Ключ», шаг 1: `box-9 box-10 box-15 box-20` к `hidden`; «Шкатулка», шаг 1: `box-7 box-11 box-19`; версия модуля — по правилам `modules`.
- **Не делать:** уроки, где вид прятать не умеет, — T770.
- **Как проверить:** проверки `modules` (`xrepo test modules --epic e52`); стенд — «Ключ» count-objects с шага 1 на iPad и телефоне; `docs-check-repo`; `/code-review high`.
- **Разделы:** T767; таблица проверки T766 (`docs/plan/E52.md`), строки «данные».

#### T769. `widgets`: виды прячут коробку Пипа и варианты

- **Цель:** каждый вид, в уроке которого лишнее видно до шага, умеет его скрыть по `view.hidden`.
- **Сделать:** `line`, `balance`, `cipher`, `cycle`, `tree`, `bars`, `solids`, `dots`, `cells`, `sums`, `boxes`, `logic` — прячут коробку Пипа и варианты, целиком и по одному; `cards` — ещё группу коробки; скрытая часть не занимает места и не берёт нажатия, панель растёт только снизу (R189); тесты каждого вида; выпуск `widgets`.
- **Решить при планировании:** имена частей — одно правило для всех видов (`box`, `opt-<id>`) или своё у каждого — рекомендую одно; что `suppose` развилки показывает в ciphers и number-puzzles.
- **Как проверить:** проверки `widgets` (`xrepo test widgets --epic e52`); тесты соответствия протокола; `docs-check-repo`; `/code-review high`.
- **Разделы:** T767; `widgets` — `kinds/*/parts.ts`; таблица проверки T766, строки «виджет + данные».

#### T770. `modules`: остальные уроки по таблице T766

- **Цель:** правило T767 — во всех уроках `modules`.
- **Сделать:** `hidden` по каждой строке «виджет + данные» таблицы проверки T766, с именами частей из T769; ordering — подсказку шага 1 («Say each name in the box» и подсветку коробки) заменить, раз коробки на шаге нет; compare-groups «Ключ», шаг 1, и views «Ключ», шаг 2: нажатие на скрытый вариант больше не меняет `chosen`; ciphers и number-puzzles «Развилка» — по решению T769 о `suppose`; «оставить» — не трогать; `modules` берёт выпуск `widgets` из T769; версия модуля.
- **Как проверить:** проверки `modules`; стенд — по уроку каждого вида на шаге 1 «Ключа»; `docs-check-repo`; `/code-review high`.
- **Разделы:** T767, T769; таблица проверки T766 (`docs/plan/E52.md`).

#### T771. `app` + `canvas`: шаг разметки слов — пунктир под местами, ответ на нажатие мимо слов

- **Цель:** на шаге разметки слов ребёнок видит, что работать надо с текстом вопроса.
- **Сделать:** `canvas` — пунктир под каждым словом вопроса, которое — место, пока оно не отмечено, и событие «нажатие мимо слов»; `app` — по нему строка «Мимо слов» с текстом из макета count-objects и рамка вопроса, без вердикта, ошибки и учёта; тесты; выпуск `canvas`, `app` берёт его.
- **Решить при планировании:** где живут места слов — в `marks` шага, как сейчас; что считать «мимо слов» — нажатие без штриха над словом или и штрих мимо всех мест — рекомендую оба.
- **Как проверить:** `xrepo test canvas app --epic e52`; `mockup-compare` `app`; стенд — count-objects, ordering, attributes, шаг 1 «Ключа»; `docs-check-repo`; `/code-review high`.
- **Разделы:** T767; `format/README.md` — чтение отметок; `draft/lesson-count-objects/README.md`.

#### T772. `spec` + `module-kit`: правило проверки скрытых частей

- **Цель:** модуль, где шаг показывает часть, которую берёт более поздний шаг его этапа, не проходит проверку.
- **Сделать:** `module-kit` — проверка урока: для каждого этапа — части, которые берут шаги (`tap_on`, ожидаемое состояние), и что каждый более ранний шаг их скрывает; исключение — часть, с которой сравнивает выбор развилки, по пометке в данных; тесты на уроках `modules`; `spec` — правило в `format/` и его тестовые векторы.
- **Решить при планировании:** пометка исключения — поле шага или правило по виду — рекомендую поле шага; ошибка или предупреждение — рекомендую ошибку.
- **Как проверить:** `xrepo test module-kit modules --epic e52` — уроки после T770 проходят, урок без `hidden` падает; `just docs-check`; `/code-review high`.
- **Разделы:** T767, T770; `format/` — тестовые векторы; `module-kit` — проверки уроков.
