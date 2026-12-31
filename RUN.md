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

## Table 1. Current epic — E13. The iOS app

The last done epic is E63, [docs/plan/E63.md](docs/plan/E63.md).

The iOS app in one epic, across repositories (R166): branch `e13`, clones `.epics/e13/<repo>`.

**Цель.** NovaTrail стоит приложением на iPad и iPhone автора: ставится и обновляется через TestFlight, вход через Google, задачи, уроки, бумага, перо, камера и голос работают не хуже, чем в Safari. Приложение — тонкая оболочка вокруг той же подписанной сборки `app`, которая стоит на сайте. App Store — эпик E65, Android и установка сайта из браузера — эпик E64.

**Решено автором (2026-12-29):**
- прежний E13, «iOS and Android apps», разбит на два эпика: E13 — iOS, он идёт сейчас; E64 — Android;
- эпик кончается в TestFlight: приложение стоит у автора и своей команды. App Store — отдельная строка, E65, к публичному запуску;
- установки сайта из браузера в этом эпике нет, сразу приложение; она уходит в E64;
- аккаунт Apple Developer оформляется на компанию, ALT EdTech LLC; сейчас его нет. $99 в год платит автор;
- Mac у автора есть: на нём разбираются ошибки с самого iPad;
- проверяет автор прежде всего на iPad. В задачах, обходе T1323 и проверке T1325 iPad идёт первым, и найденное на нём правится раньше; iPhone остаётся поддержанным. Короткий проход в CI — по-прежнему на iPhone: на нём `app` однажды навсегда остался на «Loading», а iPad открывался (R210).

**Решено при разбиении** (рекомендации, автор может поменять):
- оболочка — Capacitor, лицензия MIT; отдельный код под каждую платформу отвергнут и раньше. Своего кода на Swift — только то, чего нет в готовых частях с подходящей лицензией (R12);
- сборка `app` лежит внутри приложения. Открывать в оболочке сайт по адресу нельзя: документация Capacitor пишет о `server.url` «This is not intended for use in production»;
- проект оболочки живёт в `app`, папка `ios/`: версии её частей на JavaScript и на Swift меняются вместе. `/deployment.json` кладёт, подписывает и отправляет в TestFlight `infra`, как она уже делает с сайтом (R85): одна сборка служит и платформе, и чужой копии. Новый репозиторий отвергнут: третье место для одной версии;
- собирает приложение GitHub на своей macOS, для открытых репозиториев это бесплатно; Mac автора — только для разбора ошибок. Выпуск не зависит от одной машины;
- сначала проба, T1307, потом решения, T1308: самое рискованное — чужой для веба адрес страницы, хранилище, виджеты и голос внутри оболочки — видно только на работающей сборке;
- «Войти с Apple» (Т-41) здесь нет: правило 4.8 App Review требует его рядом с Google в магазине. Внутренним тестировщикам он по нашему чтению не нужен, словами Apple этого не пишет (R211);
- проверка автора одна, на готовой сборке в TestFlight, T1325: перо, камеру и голос симулятор не показывает. Кроме неё от автора нужны: решения, имя и идентификатор приложения (T1308), аккаунт и ключ (T1309, T1310), клиент Google в проекте разработки (T1313), выбор значка (T1318), чтение юридических текстов (T1320) и «да» на отгрузку (T1324);
- вся работа — в одной ветке `e13`; в репозитории, который задача тронула, она оставляет один коммит; учёт — в `.epics/e13/spec`, `/workspaces/spec` остаётся на `main`. Pull request — один на репозиторий, при отгрузке.

**Прочитано при разбиении (2026-12-29).** Записи по самим страницам — sources 15.
- [Capacitor](https://capacitorjs.com/docs/ios): вышла 9.2.1; «iOS 16+ is supported. Xcode 27.0+ is required.» Страница открывается с адреса `capacitor://localhost`, `https` там поставить нельзя ([настройки](https://capacitorjs.com/docs/config)). С 9.2.0 чужие iframe не получают моста к системе — так и нужно виджетам.
- [Хранилище](https://capacitorjs.com/docs/guides/storage): система может стереть localStorage и IndexedDB оболочки, когда на устройстве мало места.
- [Google](https://developers.google.com/identity/protocols/oauth2/policies): вход через страницу внутри приложения запрещён, а клиент типа «web» приложению не подходит — нужен свой клиент для iOS.
- [App Review](https://developer.apple.com/app-store/review/guidelines/): 4.2 — не «a repackaged website»; 2.5.2 и 4.7 — код, который приложение скачивает, а виджеты скачиваются; 5.1.2(i) — согласие на передачу личных данных ИИ; 2.2 — бете место в TestFlight.
- [Сборка](https://developer.apple.com/news/upcoming-requirements/): Apple принимает сборки Xcode 26 и новее; у GitHub есть машина с меткой `xcode-27`.
- [TestFlight](https://developer.apple.com/testflight/): своих тестировщиков до 100, внешних до 10 000.

**Проверено пробой (T1307, 2026-12-29)** на симуляторах iPad и iPhone; таблица — measurements 14 app и [архив E13](docs/plan/E13.md).
- Оболочка подходит: страница открывается, IndexedDB и вход живут после перезапуска и обновления, работают запросы к `api`, виджет со своего домена, камера, выбор фото, голоса.
- Как есть `app` на iPhone не открывается: Firebase сразу грузит скрипт Google, а тот не знает адреса `capacitor:`. Без `browserPopupRedirectResolver` открывается: так и сделано (T1311).
- Не работает ссылка `download`: файлы отдаёт системное окно «Поделиться» (T1316). `persist()` отвечает `false`: вместо него у незаконченной работы есть вторая копия (T1314). `api` с адресом `capacitor://localhost` и вход через Google уже сделаны (T1312, T1313).
- Распознавание речи в оболочке есть, но на симуляторе подставное; настоящее, перо, камеру и чистку места покажет только устройство (T1325).
- Машин macOS у GitHub не хватает, и симулятор их перегружает: проверка в CI — по R210.

**Решено в T1308 (2026-12-29), утверждено автором:** R208 — оболочка, выпуск, адрес, версии; R209 — вход; R210 — macOS, CI, подпись; R211 — TestFlight.
- Имя — NovaTrail, Bundle ID — `com.altedtech.novatrail`.
- Дети занимаются в приложении на устройстве взрослого. Условия TestFlight детям до 13 лет им пользоваться не разрешают (sources 15.4): это риск, принятый автором, в DPIA его вносит T1320.
- Для аккаунта Apple нужны домен компании, содержательный сайт на нём и рабочая почта на домене (sources 15.2). Домена нет, автор его купит — T1309.

**Не проверено:** касаются ли сборки для своих законы штатов о магазинах — прочитаны Техас, Луизиана и Юта, о TestFlight ни один не говорит; закон Калифорнии не прочитан, сайт ответил 403 (sources 15.10). Перечитывает E65.

| Status | ID | Task | Who | Plan | Depends on |
|---|---|---|---|---|---|
| [x] | T1307 | `app`: проба — сборка `app` в оболочке Capacitor на симуляторе iPad и iPhone; что работает, что нет | Claude | да | — |
| [x] | T1308 | `spec`: как устроено приложение iOS — источники, решения, документы | я + Claude | да | T1307 |
| [?] | T1309 | Аккаунт Apple Developer на ALT EdTech LLC | я + Claude | — | — |
| [?] | T1310 | Приложение и тестировщики в App Store Connect, ключ выкладки в секретах `infra` | я + Claude | — | T1308, T1309 |
| [x] | T1311 | `app`: проект `ios/` — сборка внутри, адрес, CSP, лицензии, проверка на симуляторе в CI | Claude | да | T1308 |
| [x] | T1312 | `api`, `infra`: `api` отвечает и сайту, и приложению — второй адрес в CORS | Claude | — | T1308 |
| [x] | T1313 | `app`, `infra`: вход через Google системным окном, выход и удаление аккаунта | я + Claude | да | T1311 |
| [x] | T1314 | `app`: незаконченная работа не пропадает, когда система чистит место | Claude | да | T1311 |
| [x] | T1315 | `app`: старая сборка на устройстве — экран «Обновите приложение» вместо перезагрузки | Claude | да | T1311 |
| [x] | T1316 | `app`: камера и фото, сохранение экспорта, внешние ссылки | Claude | — | T1311 |
| [x] | T1317 | `app`: озвучка и микрофон взрослого | Claude | да | T1311 |
| [x] | T1318 | `spec`: значок, экран запуска и макет приложения на iPhone и iPad | я + Claude | — | T1308 |
| [x] | T1319 | `app`: экран по макету — вырез, клавиатура, поворот, половина экрана iPad, жесты пера | Claude | — | T1311, T1318 |
| [x] | T1320 | `spec`: приватность, DPIA и юридические тексты для приложения | Claude, проверяю я | — | T1313, T1314, T1315, T1316, T1317 |
| [x] | T1321 | `app`: файлы выпуска для iOS | Claude | — | T1313, T1314, T1315, T1316, T1317, T1319 |
| [?] | T1322 | `infra`: сборка, подпись и отправка в TestFlight | Claude | да | T1310, T1312, T1313, T1321 |
| [x] | T1323 | Обход приложения на симуляторах iPad и iPhone, правка найденного | Claude | — | T1312, T1321 |
| [x] | T1326 | `spec`, `app`: «Навыки» нового профиля — карточка со словами вместо пустой таблицы | Claude | — | — |
| [ ] | T1327 | `spec`, `canvas`, `app`: варианты ответа не ложатся на написанное под карточкой | Claude | — | T1326 |
| [ ] | T1328 | Отгрузка и деплой сайта и `api` с ветки, без сборки iOS; закрытие эпика | Claude | — | T1323, T1327 |
| [?] | T1324 | Отгрузка, деплой, первая сборка в TestFlight | я + Claude | — | T1320, T1322, T1323, T1326, T1328 |
| [?] | T1325 | Приложение на iPad и iPhone автора, правка найденного, закрытие эпика | я + Claude | — | T1324 |

**Отложено автором (2026-12-31):** T1309, T1310, T1322, T1324 и T1325 ждут аккаунта Apple, а он — номера D-U-N-S. Они ушли в эпик E66 ([run/EPICS.md](run/EPICS.md)), их тела — в [архиве](docs/plan/E13.md), раздел «Отложено в E66». E13 кончается на T1328: всё, что можно без Apple, сделано и стоит на сайте. Тексты о приложении (T1320) автор прочёл и одобрил, значок выбрал — «тропа», тот же, что стоит (2026-12-31).

#### T1327. `spec`, `canvas`, `app`: варианты ответа не ложатся на написанное под карточкой

- **Цель:** ребёнок видит всё, что написал, и после того как раскрыл варианты ответа.
- **Почему:** варианты раскрываются вниз, и белая карточка закрывает написанное прямо под ней. На проверку работа уходит целиком, но сам ребёнок её не видит и пишет заново (Д103 `app`, найдено обходом T1323; на сайте то же).
- **Решено автором (2026-12-31):** место под варианты есть на карточке с самого начала, пустое, кроме кнопки: там никто не пишет, и раскрытые варианты ни на что не ложатся. Карточка от этого выше.
- **Сделать:** сначала макет в `spec` — состояния задачи модуля с кнопкой вариантов — и строка его README; затем код там, чья это часть: место вариантов рисует `canvas`. Можно обойтись одним `app`, не обходя `canvas` снаружи, — обойтись. Проверить: iPad и телефон, стоя и на боку; длинное условие с картинкой; много вариантов в два ряда; задачу, где варианты открыты сразу, и задачу без вариантов — у них ничего не меняется; урок «Решаем сам»; картинку на проверку; начатую раньше задачу с работой на листе. Раскрытие не двигает ни карточку, ни лист.
- **Если правится `canvas`:** тем же выпуском закрыть Д105 `app` (размер варианта считается один раз, и до раскладки листа), если это близко к той же правке; Д102 и Д104 не трогать.
- **Не делать:** не менять вид самих вариантов.
- **Как проверить:** тест, что написанное под карточкой видно и после раскрытия, падает без правки; макет против `app` в трёх движках; `just docs-check`, `ci-lint` и `ci-test` тронутых; строка Д103 убрана.
- **Разделы:** Д103, Д105 `app`; `draft/mockup/README.md`, состояния `module-task`, `module-task-options`, `module-choice`, `signs-solo-options`.

#### T1328. Отгрузка и деплой сайта и `api` с ветки, без сборки iOS; закрытие эпика

- **Цель:** правки ветки, нужные сайту, стоят в проде, пока аккаунт Apple ждёт номера.
- **Почему:** в ветке исправлено то, что есть и в проде: «Коротко» на юридических страницах — белым по белому; карточка задачи после поворота телефона туда и обратно вдвое меньше; варианты ответа поверх написанного (T1327). T1324 после этого короче.
- **Слово автора (2026-12-31):** слияние, отгрузка и деплой — на этот раз, на одну отгрузку. Сборки iOS в нём нет.
- **Сделать:** `just docs-check --room`; `xrepo gate`; пробный выпуск в pull request `app` — первый с двумя архивами; `xrepo ship`; деплой: `api` раньше сайта; `site-check` прода. В блок `ios` файла `deploy/production.json` `infra` выпуск не вписывать: без него работы iOS пропущены.
- **Не делать:** политику версии 9 в силу не ставить: она черновик до первой сборки (T1324). Проверить, что сайт и `api` показывают версию 8 и согласий заново не просят.
- **Сделать — закрытие:** архив `docs/plan/E13.md`, замер эпика, `run/`, строка E66 — по тому, что вышло при отгрузке; ветки и клоны — по слову автора.
- **Не вышло:** красный деплой — остановка и вопрос автору.
- **Как проверить:** выпуски и их проверки; `site-check` без ошибок; работы iOS в деплое пропущены; юридическая страница в проде читается.
- **Разделы:** R166; T1324.

