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
| [ ] | T1309 | Аккаунт Apple Developer на ALT EdTech LLC | я + Claude | — | — |
| [ ] | T1310 | Приложение и тестировщики в App Store Connect, ключ выкладки в секретах `infra` | я + Claude | — | T1308, T1309 |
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
| [ ] | T1322 | `infra`: сборка, подпись и отправка в TestFlight | Claude | да | T1310, T1312, T1313, T1321 |
| [ ] | T1323 | Обход приложения на симуляторах iPad и iPhone, правка найденного | Claude | — | T1312, T1321 |
| [ ] | T1324 | Отгрузка, деплой, первая сборка в TestFlight | я + Claude | — | T1320, T1322, T1323 |
| [ ] | T1325 | Приложение на iPad и iPhone автора, правка найденного, закрытие эпика | я + Claude | — | T1324 |

Можно начинать T1309 и T1323: друг друга они не ждут. Тексты о приложении (T1320) автор ещё не читал: В98, до отгрузки T1324. Значок автор ещё не выбрал (В97): новый — одно слово в `icon.json` и `just ios-icon` в `app`.

#### T1309. Аккаунт Apple Developer на ALT EdTech LLC

- **Цель:** у компании есть действующий аккаунт Apple Developer Program.
- **Почему сейчас:** домен, номер D-U-N-S и проверка компании идут без нас, а без аккаунта нет TestFlight. Код его не ждёт.
- **Чего требует Apple** (sources 15.2): сайт компании открыт всем и работает, его домен — компании; страница в соцсети, заглушка регистратора и «minimal content» не подходят; рабочая почта — на домене компании; имя — юридическое, не торговое.
- **Сделать, по порядку:**
  - домен компании — не домен продукта, его ждёт О-16: Claude предлагает свободные имена и где купить, покупает автор;
  - сайт компании с настоящим содержанием — кто мы, что такое NovaTrail, контакты, ссылки на политику и условия: Claude пишет текст и вёрстку, где сайт живёт, решается здесь же. Адреса и телефона в репозитории нет, их вписывает автор;
  - почта на домене — шаги от Claude;
  - список шагов заявки по страницам Apple: что приготовить, что вводить, где чаще всего отказывают; юридическое имя и адрес — буква в букву как в регистрации компании. Сам Claude ничего не заполняет.
- **Мой шаг:** купить домен, завести на нём почту, открыть сайт; узнать или запросить номер D-U-N-S компании; Apple Account с двухфакторной защитой; [подать заявку](https://developer.apple.com/programs/enroll/) от организации и оплатить; принять соглашения.
- **Стоимость:** $99 в год; домен и почта — цены назвать до покупки.
- **Не вышло:** Apple отказала — вернуться с её словами. Запасной путь — аккаунт на себя, но тогда продавцом в магазине значится имя автора: только по его слову.
- **Как проверить:** в App Store Connect видна компания ALT EdTech LLC. Номеров, писем и адресов в репозитории нет.
- **Разделы:** sources 15.2; Т-41; О-16.

#### T1310. Приложение и тестировщики в App Store Connect, ключ выкладки в секретах `infra`

- **Цель:** `infra` может подписать и отправить сборку, а автор — поставить её себе.
- **Сделать:** Claude — точные шаги и команды (R210):
  - Bundle ID `com.altedtech.novatrail` и приложение NovaTrail в App Store Connect;
  - сертификат для распространения и профиль App Store: запрос на сертификат делается в контейнере, закрытый ключ не покидает машины автора иначе как в секрет;
  - командный ключ App Store Connect API с ролью Developer — его хватает для отправки; скачать его можно один раз;
  - новое окружение GitHub в `infra` для работы на macOS — `production-ios`, открыто только `main` — и шесть секретов ровно с такими именами, их ждёт код (T1322): `IOS_CERTIFICATE` — файл `.cer` в base64; `IOS_CERTIFICATE_KEY` — закрытый ключ к нему, PEM без пароля; `IOS_PROFILE` — файл `.mobileprovision` в base64; `APP_STORE_CONNECT_KEY` — текст файла `.p8`; `APP_STORE_CONNECT_KEY_ID`; `APP_STORE_CONNECT_ISSUER_ID`. Команды — `openssl` для запроса на сертификат и `gh secret set`, где значение вводит автор и в чат оно не попадает, — готовы в `SELF-HOSTING.md` `infra`, последний раздел; номер команды Apple отдельно не нужен, код берёт его из профиля;
  - внутренняя группа TestFlight, снимки и отзывы из приложения для неё выключены (R211), автоматическая раздача сборок включена («Enable automatic distribution»); без группы работа iOS откажет ещё до сборки.
- **Мой шаг:** пройти эти шаги; добавить в группу себя и, если есть, взрослых из самой компании — с наименьшей ролью, Marketing или Developer. Родных и друзей не из компании соглашение Apple во внутреннюю группу не пускает (sources 15.4). Детей туда не добавлять: ребёнок занимается на устройстве взрослого.
- **Как проверить:** `gh secret list` показывает имена секретов; день, когда кончается сертификат, код читает сам; ключ и сертификат первый раз проверит работа iOS в T1324 — до сборки, первыми шагами.
- **Разделы:** R208, R210, R211; sources 15.3, 15.5; `docs/architecture.md` `infra` — секреты и окружения.

#### T1322. `infra`: сборка, подпись и отправка в TestFlight

- **Цель:** строка в `deploy/production.json` — и сборка приложения стоит в TestFlight, без рук и без Mac автора.
- **Сделать:**
  - список выкладки — в блок `ios`, где по схеме уже есть Bundle ID, имя и Client ID Google (T1313), добавить выпуск `app` для iOS с суммами обоих архивов, `app_<версия>.tar.gz` и `app-ios_<версия>.tar.gz`; второй — и в `files` блока `app` в `.github/pins.json`, где сейчас только `app_*.tar.gz`, и в `FILES` у `tools/deploy-check/pin.mjs`: без этого `xrepo ship` его не скачает; эти три значения в `deploy/production.json` уже стоят; сайт и приложение могут стоять на разных выпусках, но `infra` предупреждает;
  - работа `deploy.yml` на `xcode-27`, без симулятора (R210): номер сборки Xcode 27.2, 27B52, — первым шагом; `release-verify` обоих архивов — `spec` v0.38.3 принимает и новый, правок и нового тега `spec` для этого не нужно — и сверка суммы архива сайта с `site.sha256` в `release.json` архива `ios`; как собирать из двух архивов — раздел о приложении iOS в `docs/architecture.md` `app`; папка сайта с `/deployment.json` платформы и полной CSP — скриптом `scripts/shell.ts` из архива `ios/`, на Linux, как в `ios.yml` `app`; Bundle ID, имя и Client ID — значения сборки `APP_BUNDLE_ID`, `APP_NAME` и `APP_GOOGLE_CLIENT_ID`: без последнего приложение соберётся, но скажет, что вход не настроен; сборку для устройств делает `ios/archive.sh` из архива: AppAuth по `Package.resolved`, версия из `release.json`, номер сборки — `CURRENT_PROJECT_VERSION`, без подписи; на Mac архив `ios` передавать запакованным, иначе скрипт потеряет право на запуск; подпись своим сертификатом и профилем — при выгрузке, `xcodebuild -exportArchive`: в настройках сборки профиль лёг бы и на пакет Capacitor. Выгрузку неподписанного архива ещё никто не пробовал: проверить первой, запасной путь — `codesign` самим `infra`, без нового выпуска `app`; отправка ключом с ролью Developer, ожидание обработки, внутренняя группа;
  - `tools/deploy-check/reading.mjs` принимает `capacitor://localhost` за адрес своей машины — поправить по случаям `deployment/vectors/reading/`, и файл для приложения проверять с этим адресом;
  - день, когда кончается сертификат, деплой читает из него самого и предупреждает заранее;
  - секреты — только у этой работы, в своём окружении, только с `main`; в журнал не попадают; временная связка ключей удаляется;
  - номер сборки — номер запуска `deploy.yml`: он только растёт, а повтор запуска его не меняет и вторую сборку того же номера не создаёт; отказ Apple — понятная строка в журнале;
  - `SELF-HOSTING.md`: своя копия собирает приложение со своим аккаунтом, именем и `/deployment.json`;
  - ответ о шифровании уже в `Info.plist` (T1311);
  - файл приватности `ios/App/App/PrivacyInfo.xcprivacy` уже в проекте `app` (T1320) и в архив `ios` попадает сам; здесь — проверить, что он лежит в собранном `App.app`: `plutil -extract NSPrivacyTracking raw` отвечает `false`. Apple отклоняет сборку с неверным файлом при отправке: тогда правка в `app` и новый номер сборки;
  - ответы App Store Connect о данных (App Privacy) — готовым списком, те же, что в файле. Вводит автор или Admin, App Manager: ключ с ролью Developer их не вводит. Apple требует их для магазина; нужны ли они внутренней группе, не пишет (sources 15.14), — если страница их не просит, оставить до E65:
    - «Do you or your third-party partners collect data from this app?» — да;
    - для задач приложения (App Functionality): Name; Email Address; Photos or Videos; Customer Support; Other User Content; User ID; Other Diagnostic Data;
    - для задач приложения и для подбора следующей задачи (App Functionality, Product Personalization): Product Interaction; Other Data Types;
    - у каждого: связано с человеком (linked) — да, слежка (tracking) — нет;
    - что за этими словами: имя и почта — вход через Google; фото — страницы и картинки работ у поставщика ИИ; Customer Support — сообщения о проблеме; Other User Content — работы, ответы и вопросы наставнику; User ID — аккаунт и профиль; Other Diagnostic Data — IP-адрес в журналах Google; Product Interaction — попытки, уроки и время; Other Data Types — возрастная категория, страна, настройки, карта навыков и письмо о ней;
    - нет: звук (речь распознаёт само устройство), место, контакты, здоровье, покупки, реклама, идентификатор устройства. Сбои и статистику собирает сама Apple, за них разработчик не отвечает; отвечать ли о них в магазине (Crash Data) — решает E65;
    - адрес политики приватности (Privacy Policy URL) Apple требует у всех приложений: страница политики на сайте.
- **Решить при планировании:** чем отправлять — средствами Xcode или запросами к App Store Connect API; лишних инструментов с чужим кодом не брать, если хватает этих.
- **Как проверить:** на pull request — сборка без подписи; тесты скриптов на заглушке App Store Connect; настоящая отправка — T1324; `just ci`; `/code-review high`.
- **Разделы:** R77, R85, R208, R210; sources 15.5, 15.15; `.github/workflows/deploy.yml`, `tools/deploy/` `infra`; T1310.
- **Сделано к проверке на Mac (2026-12-30), задача открыта:** ветка `e13` `infra`. Решение — R41 `infra`, описание — раздел о приложении iOS в его `docs/architecture.md`, шаги для людей — последний раздел `SELF-HOSTING.md`.
  - Список: в блоке `ios` можно назвать выпуск и оба архива с суммами, все три значения сразу или ни одного. Проверка списка принимает архивы через `release-verify`, сверяет архив сайта с `release.json` проекта и читает `deployment.json` для адреса `capacitor://localhost`; первый выпуск вписывает `just pin-ios <тег> <папка>`, дальше `pin-app` поднимает блок вместе с `app` сам. В самом `deploy/production.json` выпуска ещё нет, и до него деплой идёт как прежде: работы iOS пропущены, в журнале строка об этом.
  - `deploy.yml`: работы `iOS / web` (Linux: проверка архивов и страница приложения) и `iOS / TestFlight` (Mac: сборка, подпись, отправка, ожидание Apple до 45 минут) — после `api` и виджетов. Выпуск в списке есть, а окружения или секрета нет — `api` и сайт уже выложены, красные только эти работы, и они называют, чего не хватает. Запуск кнопкой — вход `ios`.
  - Отправка — запросами к App Store Connect API, без `altool` и чужих инструментов. Подпись — `codesign`, а не `-exportArchive`: выгрузка отказала раньше подписи, на самодельном профиле («Profile is missing the required UUID property»), и до профиля Apple её не проверить, а путь `codesign` проверен целиком.
  - Проверено на Mac (measurements 5.2 `infra`), с сертификатом, созданным на месте и там же удалённым: сборка из двух архивов прохода `app` 52712742119, подпись, чтение её прав, упаковка `.ipa`. На pull request то же делает `.github/workflows/ios.yml`, без секретов; для слияния он не обязателен. Временного в ветке не осталось: пробы шли с отдельной ветки, она удалена.
  - Не проверено: настоящие сертификат, профиль и ключ; всё, что отвечает Apple, — тесты идут на заглушке, написанной по её документации; хватает ли командному ключу роли Developer для отправки, не делом, а только словом Apple (sources 15.15).
  - Осталось до закрытия: окружение, секреты и группа (T1310); выпуск `app` с архивом iOS в списке и первая настоящая отправка (T1324). `xrepo ship` первый выпуск сам не впишет, это делает `just pin-ios` — нарочно: пока у Apple не всё готово, каждый деплой с выпуском в списке был бы красным, а следующий выкладывал бы всё заново. Mac может не найтись: через 15 минут GitHub работу отменяет, её перезапускают «Re-run failed jobs»; пока она ждёт, следующий деплой стоит в очереди.
  - Обзор кода нашёл две вещи, обе исправлены: следующий выпуск `app` сам включил бы сборку iOS до готовности Apple; сборка проекта видела файлы GitHub, через которые могла бы подставить программу шагам с секретами.
  - Отложено: Д41 `infra` — сборка уходит без символов, и отчёт о сбое оболочки в TestFlight покажет адреса вместо имён функций.

#### T1323. Обход приложения на симуляторах iPad и iPhone, правка найденного

- **Цель:** до первой сборки у автора приложение пройдено целиком на симуляторе.
- **Сделать:** `app` с ветки `e13` на стенде с заглушкой репетитора, без платных вызовов; симулятор на GitHub достаёт сервер на той же машине по `https://localhost` с сертификатом от `simctl keychain add-root-cert`. Сам `api` там без секрета не стартует — ему нужен ключ сервисного аккаунта Firebase, — поэтому ответы стенда записываются в контейнере и отдаются заглушкой; заготовка — `/workspaces/.epics/e13/probe/ios/`. Пройти: первый вход, профиль ребёнка и PIN, главная, предметы, задача на листе, задача с фото, урок каждого вида шага с виджетом, карта навыков, раздел взрослого, экспорт, стирание, юридические страницы, справка; два языка, iPad и iPhone, обе ориентации, фон и возврат. Найденное — правкой или строкой долга. Кроме обхода — полный проход тестов кнопкой (R210).
- **Не вышло:** ошибка, при которой теряется работа или нельзя войти, останавливает отгрузку.
- **Как проверить:** список пройденного со снимками; `just ci` тронутых.
- **Разделы:** таблица T1307; T1305 — образец обхода, в [архиве E63](docs/plan/E63.md).
- **Сделано к проходу на симуляторах (2026-12-30), задача открыта:** ветка `e13` `app`. Решение — R108 `app`, описание — раздел об обходе в его `docs/architecture.md`.
  - Обход написан один раз и идёт двумя руками: WebKit в контейнере и XCTest на симуляторе. Десять частей на двух языках: вход по коду, ребёнок с согласием и PIN, главная с предметами, картой навыков и справкой, задача, урок «Порядок по подсказкам» с виджетом и всеми видами шагов, страница с бумаги, раздел взрослого с выгрузкой, юридические страницы, половина экрана iPad, стирание аккаунта. Повороты — на каждом экране, где они что-то меняют.
  - Ответы `api` записаны со стенда с заглушкой репетитора, платных вызовов не было. В записи только придуманные профили; тест ищет в ней токены, ключи, коды и адреса. Обход проверяет приложение, а не `api`: на неверный запрос заглушка может дать верный ответ.
  - Пройдено в WebKit контейнера в размерах iPad и iPhone, на английском и русском: все части, без замечаний. Там нет клавиатуры, окон системы и настоящего ухода в фон — это покажет симулятор.
  - Исправлено: на юридических страницах блок «Коротко» был белым по белому, на сайте в проде тоже, с 2026-12-17; карточка задачи и шага урока после поворота телефона туда и обратно оставалась вдвое меньше, если на листе есть запись, — на сайте тоже; после «Проверить» без ответа и поворота лист оставался сдвинут вбок — это и была первая половина Д101 `app`.
  - Ничего, что теряет работу или не даёт войти, обход не нашёл.
  - Отложено: Д100 (телефон боком: карточка урока с записью и нижняя кнопка панели инструментов). Д101 закрыт, см. ниже.
  - Обзор кода нашёл четыре ошибки, все исправлены: долгое окно системы обрывало весь обход; ошибки страницы терялись между снимками; следующий шаг урока мог получить размер прошлого; на телефоне боком строка поля репетитора («Остановлено…») обрезалась и без клавиатуры.
  - Первый проход на симуляторах, прогон 52732236848 (2026-12-30): на iPad с iOS 26.5 прошли 15 частей из 19; обе машины с iOS 27.2 не дождались места. Ничего, что теряет работу, не найдено; одно «Нет связи» на главной сразу после запуска — причина не выяснена.
  - По снимкам исправлено в `app`: запись уезжала с карточки задачи, когда открывалась клавиатура, — холст сдвигал карточку, а не запись; теперь карточка с записью не двигается никогда, к ней подходит сам лист, и вид возвращается прежним; картинка на проверку от этого не меняется. Окно репетитора на iPad боком с клавиатурой больше не заходит на верхний ряд. Подсказка кнопки идёт за кнопкой после поворота.
  - Ошибки самого обхода исправлены: страна ищется по коду, а не по имени; в окне на пол-экрана нажатия шли мимо окна, поэтому «Решать» и не открыла лист; предупреждение Xcode о приоритете потоков не считается ошибкой. Для «Нет связи» обход теперь пишет каждый запрос с ответом и временем и причину от браузера, нажимает «Повторить» и оставляет замечание.
  - Вопрос автору — В82 `app`: вкладка «Навыки» у нового профиля без решённых задач показывает одну шапку таблицы; слов для этого в макете нет.
  - Вторая попытка того же прогона (iPhone и iPad с iOS 27.2) подтвердила уход записи и добавила четыре находки, все исправлены в `app`. Телефон, повёрнутый туда и обратно, оставлял карточку мелкой, а черту ученика — вне экрана: по снимкам видны только итоговые размеры окна, а потеря прежнего вида воспроизводится, когда размер окна и раскладка страницы меняются не в один момент; теперь размер берётся у раскладки и слушаются оба события. Карточка урока без записи на телефоне боком укладывается заново целиком; с записью она размера не меняет и видна с начала, низ — прокруткой (Д100).
  - Черта под словом в уроке отмечала слово строкой ниже — неверный ответ ребёнку: рамка слова была во всю строку. Рамки опущены, черта между строками принадлежит слову над ней.
  - «The cards didn't load» — срок холста: виджет обязан ответить за 10 с от постановки на лист; машина прохода была перегружена, на других частях те же виджеты загрузились. Решение за автора: молчащий виджет один раз загружается заново сам, а затем рядом со словами об ошибке стоит «Повторить»; «Дальше» остаётся.
  - Независимый обзор правок нашёл ошибки, исправлены с тестами: вид листа, выбранный учеником при открытом репетиторе, терялся после поворота туда и обратно; записью считалась и стёртая; карточка урока, уменьшенная до записи, уходила от штриха при повороте; виджету, который не нужен шагу, негде было нажать «Повторить». Решено за автора: пока карточка видна не меньше прежнего, новая ширина окна прокрутку не трогает; промежуток между строками до заглавных букв нижней — слова над ним, штрих по буквам — их слова.
  - Прогон 52757928713 (35f073f): iPad с iOS 26.5 — 19 из 19, iPhone с iOS 27.2 — 16 из 18, iPad с iOS 27.2 машину не получил. На iOS 27.2 первый за прогон виджет урока не загрузился и в этот раз (3 из 3), и за 20 с двух попыток ни один его запрос до сервера не дошёл; почему — неизвестно. Теперь `app` грузит молчащий виджет заново до минуты и держит его страницу открытой вне экрана, чтобы начатое браузером не терялось; обход пишет соединения, запросы и кадры виджета, жмёт «Повторить» и считает часть упавшей, только если и это не помогло. Запрос дерева экрана, на который XCTest не успел ответить, повторяется один раз.
  - Варианты ответа, раскрываясь, закрывают написанное под карточкой, на сайте тоже; в картинке на проверку запись есть (тест). Записано долгом Д103, срок виджета в холсте — Д104.
  - Прогон 52783652397 (25885fd): iPad с iOS 26.5 — 19 из 19, iPhone с iOS 27.2 — 18 из 18, iPad с iOS 27.2 — 14, пять частей на русском не пройдены: не хватило времени, а работа при этом была зелёной. Первый виджет на iOS 27.2 загрузился сразу, через 0,5 и 1,4 с: прежние неудачи похожи на перегрузку машины, но это не доказано.
  - Обход исправлен: непройденная часть его валит. Время ушло на застрявший симулятор: после поворота его собственный экран, SpringBoard, не затихал, и XCTest ждал минуту перед каждым нажатием; выход домой и обратно, повороты и новый запуск приложения в журнале его не вылечили. Теперь после четырёх таких минут подряд обход останавливается и говорит, что застрял симулятор, а не приложение; на машине GitHub симулятор стирается, и обход идёт сначала, один раз, в оставшееся время. На настоящем застрявшем симуляторе это не проверено — только на подставных командах в тесте.
  - Пустой лист при открытии урока. На снимке это короткое ожидание размера виджета, 0,4 с и сколько добавит перегруженная машина. Но найдена и настоящая пустота: пока по сети идёт описание виджета, на листе ничего не было, сколько бы это ни длилось. Теперь там заглушка карточки: верхний и правый край — где у карточки, с точностью до 8 px, левый в широком окне — до 32, его задаёт высота текста.
  - iPhone с iOS 27.2 в начале прогона говорил «This device has no voice for English», а позже голоса у него были. WebKit сначала отвечает пустым списком и отдаёт голоса потом; пустой список теперь полминуты значит «ещё не известно», кнопка ждёт без этих слов, и список перечитывается и без события браузера.
  - Код приглашения с клавиатурой на iPhone: имя «NovaTrail» останавливалось на часах. Теперь оно уходит с экрана целиком, как только карточка поднимается.
  - iPhone с iOS 27.2, en/task: после возвращения из фона первая «Hint» ничего не дала, `GetHint` и `GetQuota` оборваны через 30 с, и XCTest не дождался самого приложения; второе нажатие прошло. В ru/task и на iPad такого нет. Наш Swift после возвращения главный поток не занимает. Нажатие «Hint» при включённой озвучке первым делом обращается к синтезу речи, а его WebKit ведёт в главном потоке приложения: это возможная причина, не доказанная. Код не менялся, проверка на устройстве — в T1325.
  - Прогон 52832312365: iPhone с iOS 27.2 — 17 частей из 18, iPad с iOS 27.2 — 17 из 19, iPad с iOS 26.5 машины не получил. На обеих машинах с 27.2 приложение замирает на первой «Hint» после возвращения из фона, потом минут десять всё идёт медленно, а дальше быстро, и весь русский круг тоже. Причина не доказана; догадка — первая озвучка на новом симуляторе.
  - Чтобы её проверить, обход теперь до первой части говорит по слову на каждом языке и пишет в начало `walk.txt`, сколько это заняло; страница сообщает о своих остановках, о ненарисованных кадрах и о долгих вызовах синтеза; раз в полминуты в `ps.log` пишутся нагрузка и самые занятые программы; если нажатие ждёт дольше 20 с, снимается, чем заняты потоки приложения (`sample-*.txt`). Остановки в пределы ожиданий не входят, до 10 минут на язык, и каждая дольше 10 с видна в `walk.txt` со знаком «?». Приложение не менялось: данных, что такое бывает на устройстве, нет, проверка — в T1325. На симуляторе всё это ещё не запускалось.
  - Осталось: последний проход, `gh workflow run ios.yml --ref e13 -f pass=walk`, до зелёного на всех трёх машинах. Правки под клавиатуру проверены в трёх движках с клавиатурой, которую изображает тест, а не на устройстве; код на Swift в контейнере не собирается.
  - Д101 `app` закрыт по слову автора «поправь сразу этот тест» (2026-12-30): виноват был не тест, а `app`. Пока окно меняет размер, `app` не даёт холсту двигать бумагу, — и так же отменял самую первую раскладку, если браузер сообщал размер окна с опозданием: бумага оставалась на черновом месте, мелкая и не с того края, а варианты ответа — вдвое крупнее. На занятом устройстве это могло быть и у ученика. Черновое место больше не бережётся; новый тест вызывает опоздание сам, без нагрузки, и без правки падает во всех трёх движках. По дороге найдено и записано долгом Д105: размер варианта холст считает один раз, при открытии, и в окне, ставшем уже, вариант мельче пальца.

#### T1324. Отгрузка, деплой, первая сборка в TestFlight

- **Цель:** всё выпущено, сайт в проде работает как прежде, а сборка лежит в TestFlight у внутренней группы.
- **Сделать:** `just docs-check --room`; `xrepo gate`; пробный выпуск в pull request `app` — первый с двумя архивами: оба, `SHA256SUMS` и три подписи (T1321 проверила их локально, без настоящей подписи); полный проход на macOS кнопкой в GitHub, `gate` его в контейнере не проходит (R210); «да» автора; `xrepo ship`, порядок: `app` раньше `infra`, потому что список `infra` называет архив `ios` уже вышедшего выпуска; `spec` раньше `api`: из его тега `api` берёт юридические тексты; для файлов выпуска новый `spec` не нужен, `release-verify` не менялся; деплой: `api` с двумя адресами и политикой версии 9 раньше приложения; `site-check` прода; отправка сборки — в `infra` `just pin-ios <тег app> <папка>`, где в папке `SHA256SUMS` и оба архива выпуска, отдельным pull request после зелёного деплоя сайта: его проверка `iOS` соберёт приложение на Mac, а слияние отправит; сборка видна в TestFlight.
- **Условие отгрузки — новые тексты (T1320):** автор прочёл политику версии 9 на двух языках и риски 32–34 в DPIA (В98). Пока не прочёл, отгрузки нет: с версией 8 в силе политика о приложении говорит неправду, а версию в силе уже не поправить, только выпустить следующую. Затем в `spec`, до его выпуска, вписать день деплоя по UTC — сейчас он неизвестен, и версия 9 стоит черновиком:
  - `legal/legal.yaml`, версия 9 политики: `status: in_force` вместо `draft` и строка `in_force_since: "ГГГГ-ММ-ДД"`, как у версии 8;
  - `legal/texts/privacy-policy/9.md` и `9.ru.md`, начало: месяц в «This version was last updated in December 2026» и «в декабре 2026 года», если деплой не в декабре;
  - слова о черновике и о том, что автор текстов не читал, — в `docs/privacy.md` (абзац «The privacy policy, version 9») и `docs/dpia.md` (последняя версия журнала и подпись); строку В98 и список под ней убрать;
  - `just legal-check`, `just docs-check`. Деплой не в тот же день — дату поправить до выпуска `spec`. Выпуск ушёл, а деплой сдвинулся — это не беда: дата раньше деплоя только значит, что сайт показал текст позже.
  - Политика обещает показать новую версию до того, как она начнёт действовать. В день деплоя заранее её не увидит никто — так было и с версиями 7 и 8, пока учатся только дети семьи автора; чтобы показать заранее, в `in_force_since` ставят день позже, а первую сборку отправляют не раньше этого дня.
  - Заново согласия никто не даёт: у версии 9 нет `news`, и `app` с `api` ничего не спрашивают — правок в них для этого нет.
- **И до первой сборки:** снимки и отзывы из приложения для группы выключены (T1310) — политика это уже обещает.
- **Мой шаг:** прочесть тексты (В98); «да» на отгрузку и деплой — один вопрос на всё, если автор не дал слова раньше.
- **Не вышло:** отказ Apple при отправке — правка и новый номер сборки; если он из-за `NSSpeechRecognitionUsageDescription`, которой в приложении нет намеренно (T1317), — добавить её с правдивыми словами на двух языках; красный деплой — остановка и вопрос.
- **Как проверить:** выпуски и их проверки; `site-check` без ошибок; номер и состояние сборки в App Store Connect.
- **Разделы:** R166; T1306 — образец закрытия, в [архиве E63](docs/plan/E63.md).

#### T1325. Приложение на iPad и iPhone автора, правка найденного, закрытие эпика

- **Цель:** автор занимается в приложении на своих устройствах, и найденное исправлено.
- **Сделать:** список проверок на одну страницу, на русском: поставить и открыть; вход через Google и вход после перезапуска; лист пером — нажим, ластик, ладонь, наведение; фото задачи — вопрос системы о камере и его слова на обоих языках, отказ и «Открыть Настройки», сам снимок: у симулятора камеры нет (T1316); открывают ли «Открыть Настройки» страницу приложения с камерой и микрофоном — симулятор и после отказа открывает общий список, и если устройство делает так же, дописать рядом с кнопкой путь «Приложения → NovaTrail»; долгое нажатие на снимок страницы не показывает меню с «Сохранить в Фото»: на симуляторе меню нет и там, где оно разрешено (T1319); диктовка на обоих языках (T1317): вопрос системы о микрофоне и его слова, отказ и «Открыть Настройки», первая загрузка модели, знаки препинания, наушники, звонок и уход в фон посреди фразы, вторая диктовка подряд; попадает ли в поле ответ, который звучит во время диктовки, — если да, включить подавление эха (`setVoiceProcessingEnabled`); озвучка в беззвучном режиме и после звонка; урок с виджетом; половина экрана и поворот; экспорт через «Поделиться» в «Файлы», файл открывается; самолётный режим и возврат; обновление на вторую сборку без потери работы; кнопка «Открыть TestFlight» открывает сам TestFlight, а не его страницу в магазине: на симуляторе его нет (T1315); погасить первую сборку в App Store Connect и посмотреть, что покажет система при запуске, — Apple этого не пишет, — и дописать это в раздел о приложении на iPad в `docs/README.md` `app`; в настройках iPad хранилище приложения — что стирает система, симулятор не показал (T1314). Что закрылось — строки долга `app` Д5, Д7, Д8, Д53, Д59 — удалить. Найденное — правкой и второй сборкой; большое — вопрос автору.
- **Ещё в список, по обходу T1323:** открыть задачу с включённой озвучкой, свернуть приложение на 20 секунд, вернуться и сразу нажать «Подсказка» — ответ должен прийти с первого нажатия, а экран не замирать (на симуляторах iPhone и iPad с iOS 27.2 первая «Подсказка» замирала на минуты); сразу после установки и первого запуска посмотреть, работает ли «Озвучить», и заметить, через сколько секунд начинается самая первая озвучка и не замирает ли экран до неё; то же — после перезагрузки устройства.
- **Мой шаг:** пройти список на iPad и iPhone. Ошибку, которую не видно по описанию, разобрать на Mac веб-инспектором Safari, по шагам Claude.
- **Сделать — закрытие:** архив `docs/plan/E13.md`, замер эпика, `run/`, строки E64 и E65 поправлены по тому, что узнали; ветки и клоны — по слову автора.
- **Как проверить:** вторая сборка стоит поверх первой, и работа на месте; `just docs-check`.
- **Разделы:** RUN.md, Epics; T1306 — образец.
