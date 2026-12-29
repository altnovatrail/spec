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
- Mac у автора есть: на нём разбираются ошибки с самого iPad.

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
- Как есть `app` на iPhone не открывается: Firebase сразу грузит скрипт Google, а тот не знает адреса `capacitor:`. Без `browserPopupRedirectResolver` открывается (T1311).
- Не работают: `persist()` (T1314), ссылка `download` (T1316), окно входа (T1313), `api` с адресом `capacitor://localhost` (T1312).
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
| [ ] | T1311 | `app`: проект `ios/` — сборка внутри, адрес, CSP, лицензии, проверка на симуляторе в CI | Claude | да | T1308 |
| [ ] | T1312 | `api`, `infra`: `api` отвечает и сайту, и приложению — второй адрес в CORS | Claude | — | T1308 |
| [ ] | T1313 | `app`, `infra`: вход через Google системным окном, выход и удаление аккаунта | я + Claude | да | T1311 |
| [ ] | T1314 | `app`: незаконченная работа не пропадает, когда система чистит место | Claude | да | T1311 |
| [ ] | T1315 | `app`: старая сборка на устройстве — экран «Обновите приложение» вместо перезагрузки | Claude | да | T1311 |
| [ ] | T1316 | `app`: камера и фото, сохранение экспорта, внешние ссылки | Claude | — | T1311 |
| [ ] | T1317 | `app`: озвучка и микрофон взрослого | Claude | да | T1311 |
| [ ] | T1318 | `spec`: значок, экран запуска и макет приложения на iPhone и iPad | я + Claude | — | T1308 |
| [ ] | T1319 | `app`: экран по макету — вырез, клавиатура, поворот, половина экрана iPad, жесты пера | Claude | — | T1311, T1318 |
| [ ] | T1320 | `spec`: приватность, DPIA и юридические тексты для приложения | Claude, проверяю я | — | T1313, T1314, T1315, T1316, T1317 |
| [ ] | T1321 | `app`: файлы выпуска для iOS | Claude | — | T1313, T1314, T1315, T1316, T1317, T1319 |
| [ ] | T1322 | `infra`: сборка, подпись и отправка в TestFlight | Claude | да | T1310, T1312, T1313, T1321 |
| [ ] | T1323 | Обход приложения на симуляторах iPad и iPhone, правка найденного | Claude | — | T1312, T1321 |
| [ ] | T1324 | Отгрузка, деплой, первая сборка в TestFlight | я + Claude | — | T1320, T1322, T1323 |
| [ ] | T1325 | Приложение на iPad и iPhone автора, правка найденного, закрытие эпика | я + Claude | — | T1324 |

T1309, T1311, T1312 и T1318 можно начинать: друг друга они не ждут.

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
  - новое окружение GitHub в `infra` для работы на macOS, открыто только `main`; имена секретов; `gh secret set`, где значение вводит автор и в чат оно не попадает;
  - внутренняя группа TestFlight, снимки и отзывы из приложения для неё выключены (R211).
- **Мой шаг:** пройти эти шаги; добавить в группу себя и, если есть, взрослых из самой компании — с наименьшей ролью, Marketing или Developer. Родных и друзей не из компании соглашение Apple во внутреннюю группу не пускает (sources 15.4). Детей туда не добавлять: ребёнок занимается на устройстве взрослого.
- **Как проверить:** `gh secret list` показывает имена секретов; день, когда кончается сертификат, записан для T1322; проверочный запрос ключом — в T1322.
- **Разделы:** R208, R210, R211; sources 15.3, 15.5; `docs/architecture.md` `infra` — секреты и окружения.

#### T1311. `app`: проект `ios/` — сборка внутри, адрес, CSP, лицензии, проверка на симуляторе в CI

- **Цель:** из дерева `app` одной командой на macOS собирается приложение, которое открывает `app` на симуляторе, и CI держит это там, где правка трогает оболочку.
- **Сделать:**
  - `ios/` по R208: Capacitor 9 только из npm — код на Swift лежит в самом пакете `@capacitor/ios`, и версию держит один `package-lock.json`; Swift Package Manager, без CocoaPods; iPhone и iPad, все ориентации, с iOS 26; `ITSAppUsesNonExemptEncryption` = `NO`; Bundle ID и имя — значения сборки, а не зашиты;
  - одно место в `src/`, которое знает, что `app` открыт в приложении; остальной код спрашивает его, а не систему;
  - Firebase в приложении стартует без `browserPopupRedirectResolver`: с ним `app` на iPhone навсегда остаётся на «Loading» (проба). На сайте всё как было;
  - `/deployment.json` кладётся рядом со сборкой до подписи и не входит в неё, как на сайте; без него — экран «This app isn't set up». Оболочка на пропавший файл отвечает ошибкой сети, а не 404, и сейчас `app` говорит «No connection» — поправить. `isLoopback` сейчас принимает `capacitor://localhost` за адрес своей машины — тоже поправить, по случаям `deployment/vectors/reading/` из ветки `e13` `spec`;
  - CSP: у сайта верхний слой шлёт хостинг, а в приложении заголовка нет — страница получает полную политику из `csp.json` с адресами своего `/deployment.json` вторым `<meta>`, без `frame-ancestors`. Вставляет один скрипт, чтобы `infra` взяла его же (T1322);
  - мост к системе отвечает только странице `app` — отдельный тест. Чужой iframe видит `webkit.messageHandlers.bridge`, и отправка в него не даёт ошибки, поэтому тест проверяет, что ответа нет, а не что моста не видно;
  - лицензии частей на Swift — в проверку лицензий и в `NOTICE` (R12): Capacitor — MIT, внутри него Cordova — прочесть её файл;
  - CI по R210: работа на Linux смотрит на diff, и машину `xcode-27` занимает только правка `ios/`, места в `src/` про оболочку, `csp.json` или версий Capacitor. На ней — сборка и короткий тест на одном iPhone: `app` открылся, прочёл конфигурацию, показал вход. Проверка не обязательная;
  - полный проход — iPad и iPhone, iOS 27 и, на `macos-26`, iOS 26 — кнопкой, `workflow_dispatch`; тесты в него добавляют T1313–T1319;
  - номер сборки Xcode сверяется первым шагом, иначе остановка: на `xcode-27` — 27.2, 27B52, на `macos-26` — 26.6, 17F113; сборка — до запуска симулятора, иначе машина перегружена. Заготовка — проба T1307 в `/workspaces/.epics/e13/probe/ios/`: проект, запуск, сертификат, заглушка, тесты касаний;
  - рецепты `just` и абзац в README: как собрать на своём Mac.
- **Не делать:** вход, камеру, голос, значок — свои задачи.
- **Как проверить:** `just ci`; работа CI на macOS в pull request или по ветке; тест виджета; сайт — та же сборка, что до задачи, кроме нового места в `src/`; `/code-review high`.
- **Разделы:** R12, R34, R48, R85, R208, R210; таблица T1307; Т-8.

#### T1312. `api`, `infra`: `api` отвечает и сайту, и приложению — второй адрес в CORS

- **Цель:** `api` принимает запросы с адреса приложения, и ни с какого третьего.
- **Сделать:** сейчас `API_APP_ORIGIN` — один точный адрес со схемой веба, и `capacitor://localhost` он отвергает: `checkOrigin` в `internal/config/serve.go` берёт только `http` и `https`. Сами правила CORS менять не нужно: на заглушке, которая повторяет `cors.go`, прошли обычный, потоковый ответ и GET без preflight. Сделать короткий список точных адресов; ответ называет тот адрес, с которого пришли; звёздочки и образцов нет. Адрес приложения нужен и там, где `api` стоит на одном адресе с сайтом: для оболочки он всегда чужой. `infra` — значение в `tofu/api.tf` и описание для своей копии в `SELF-HOSTING.md`. Проверить остальные места, где `api` смотрит на адрес страницы.
- **Почему безопасно:** адрес `capacitor://localhost` одинаков у всех приложений на Capacitor. Доступ даёт не он, а токен входа в заголовке; cookie `api` не ставит (в его коде их нет, 2026-12-29).
- **Как проверить:** тесты `internal/server` и `internal/config`: сайт, приложение, чужой адрес, пустой список; `just ci` в обоих; `/code-review high`.
- **Разделы:** R208; `contracts/README.md` — CORS; `internal/server/cors.go`, `internal/config/serve.go` `api`; `tofu/api.tf` `infra`; R129 — DPIA не меняется, сказать в «Сделано».

#### T1313. `app`, `infra`: вход через Google системным окном, выход и удаление аккаунта

- **Цель:** в приложении человек входит через Google окном системы, остаётся вошедшим после перезапуска и может выйти и удалить аккаунт, как на сайте.
- **Сделать:**
  - вход по R209: AppAuth-iOS 3.1.0, закреплён ревизией в `Package.resolved`, открывает окно системы; мост на Swift отдаёт странице токен Google, а она — Firebase `signInWithCredential`; `app` не грузит скрипт Google и скрытый iframe. Проба: на заглушке `signInWithCredential` работает и вход живёт после перезапуска, настоящий сервер Google отвечает этому адресу; `window.open` в оболочке даёт `null`, и сегодняшняя кнопка крутится без конца;
  - `src/signin/service.ts` остаётся узким интерфейсом: приложение — ещё одна его реализация, экраны не меняются;
  - свежий вход перед удалением аккаунта и отзыв связи с Google (`src/signin/revoke.ts`) — в приложении тоже;
  - `infra`: приложение iOS в проекте Firebase и клиент Google для iOS; что нельзя сделать из `tofu` — шаг автора. Client ID для iOS — в списке выкладки `infra`, а не в `/deployment.json`: формат `deployment/` не меняется (R208);
  - ошибки: закрытое окно, нет сети, вход не разрешён — теми же словами, что на сайте.
- **Мой шаг:** клиент Google для iOS в проекте разработки, по списку Claude.
- **Как проверить:** тесты реализации входа на заглушке; на симуляторе — вход токеном разработки; настоящее окно Google — T1325. `just ci`; `/code-review high`.
- **Разделы:** R208, R209; sources 15.8; Д8 `app`; `docs/architecture.md` `app` — служба входа; `tofu/sign_in.tf`, `tofu/firebase.tf` `infra`.

#### T1314. `app`: незаконченная работа не пропадает, когда система чистит место

- **Цель:** ученик не теряет незаконченную работу и свои страницы с бумаги от того, что на iPad кончилось место, или знает, что это возможно.
- **Решить при планировании:** (а) данные `app` остаются в IndexedDB, если T1307 и источник показали, что `persist()` в приложении держит; (б) то, чего нет на сервере, — незаконченная работа, страницы с бумаги — пишется ещё и в файлы приложения. Проба: `persist()` отвечает `false`, поэтому рекомендация — (б), и только для этого списка: второе хранилище для всего — две правды об одной работе.
- **Сделать:** выбранное; своя часть на Swift — только если нет готовой с подходящей лицензией (R208); резервные копии iCloud — данные учеников в них не попадают, пометкой файлов; удаление профиля и «Erase everything» стирают и новое место; страница «This device» в приложении не говорит о Safari, семи днях и «Home Screen».
- **Как проверить:** тесты хранилища в трёх движках, как сейчас; на симуляторе — запись, перезапуск, стирание, пустая IndexedDB при целых файлах; `just ci`; `/code-review high`.
- **Разделы:** R208; privacy 4; Д13 `app`; `docs/architecture.md` `app` — хранилище на устройстве; `src/adults/DevicePage.tsx`.

#### T1315. `app`: старая сборка на устройстве — экран «Обновите приложение» вместо перезагрузки

- **Цель:** когда сервер ушёл вперёд, приложение прямо говорит обновить его, и ни одна работа не теряется.
- **Почему:** сейчас, если `api` ответил «не знаю такого», `app` предлагает перезагрузить страницу. На сайте это берёт новую сборку, а в приложении — ту же старую, по кругу.
- **Решить при планировании:** узнаёт ли приложение о новой сборке только по отказу `api`, или ещё и заранее. Рекомендация: только по отказу; лишний запрос и новое поле контракта — к E65. Сверх контракта `api` для старой сборки ничего не держит (R211).
- **Сделать:** в приложении на месте перезагрузки — экран с кнопкой, которая открывает TestFlight, и словами, что обновление может появиться не сразу: `api` выкладывается, не дожидаясь сборки; те же слова там, где экспорт просит новую версию; работа уже сохранена до показа экрана, экран её не стирает; когда срок сборки вышел, приложение не откроет сама система — что увидит человек, записать в справку для автора. Слова — на английском и русском.
- **Как проверить:** тесты обоих видов отказа — `unimplemented` и неизвестная версия формата — на сайте и в приложении; `just ci`; `/code-review high`.
- **Разделы:** R211; `src/boot/Screens.tsx`, `src/export/ExportWindow.tsx`; R168 — ожидание ответа.

#### T1316. `app`: камера и фото, сохранение экспорта, внешние ссылки

- **Цель:** задачу можно снять с бумаги, экспорт — сохранить, а ссылка наружу не уводит из приложения.
- **Сделать:**
  - камера — своя, та же, что на сайте: проба её показала, с подставной камерой симулятора, 3840 × 2160. Слова запроса на камеру и на фото — на двух языках, правдивые и короткие;
  - отказ в доступе — те же слова `app`, и путь в настройки системы;
  - экспорт профиля и аккаунта и файлы режима отладки — через системное окно «Поделиться»: ссылка `download` в оболочке молча ничего не делает, а `navigator.share` с файлом открывает окно с «Save to Files», без частей на Swift; файл не остаётся во временной папке;
  - ссылка на чужой сайт открывается в Safari, а не внутри; ссылки `app` остаются внутри. С `target=_blank` так уже есть — остаётся тест.
- **Не делать:** доступ ко всей медиатеке; сохранение фото с работой в «Фото» — на них может быть имя ребёнка.
- **Как проверить:** тесты в браузерах и на симуляторе: выбор фото, экспорт, ссылка; настоящая камера — T1325; `just ci`; `/code-review high`.
- **Разделы:** таблица T1307; R165; `src/paper/Camera.tsx`, `src/export/ExportWindow.tsx`, `src/debug/DebugButton.tsx`.

#### T1317. `app`: озвучка и микрофон взрослого

- **Цель:** репетитор говорит вслух, а взрослый диктует вопрос, и звук не уходит туда, о чём не сказано в политике.
- **Решить при планировании:** распознавание речи браузера в оболочке есть (`webkitSpeechRecognition`), но на симуляторе оно подставное: проба не показала, работает ли оно на устройстве и уходит ли звук к Apple. Выбор — (а) распознавание системы Apple, только на самом устройстве; (б) микрофона в приложении пока нет, кнопка скрыта. Рекомендация — (а) для языков, которые устройство распознаёт само, для остальных — (б): тогда звук устройство не покидает. Для (а) сначала ищется готовая часть с подходящей лицензией, своя на Swift — если её нет (R208).
- **Сделать:** выбранное; у ребёнка микрофон закрыт, как на сайте (П-5); озвучка — голоса по правилу `app`; на симуляторе их 68, все на устройстве, английский и русский есть, список приходит не сразу; звук при беззвучном режиме и после звонка. Слова запроса на микрофон — на двух языках.
- **Как проверить:** тесты `src/voice/` с заглушкой распознавания; на симуляторе — голоса; настоящая речь — T1325; `just ci`; `/code-review high`.
- **Разделы:** R118, R173, R208; П-5, П-35; Т-13; sources 5.6; Д5, Д18 `app`; `src/voice/`.

#### T1318. `spec`: значок, экран запуска и макет приложения на iPhone и iPad

- **Цель:** автор выбрал значок и видел, как `app` стоит на экране без рамки браузера.
- **Сделать:** три варианта значка, свои, без чужих картинок и шрифтов, в мелком и крупном виде, светлый и тёмный; экран запуска — оболочка главного экрана без текста, не белый лист и не вертушка; состояния макета `draft/mockup` для приложения: верх под вырезом и часами, низ над полосой жеста, клавиатура над полем репетитора, половина экрана iPad. Ничего не прыгает при смене размера.
- **Мой шаг:** выбрать значок.
- **Как проверить:** снимки состояний просмотрены; `just mockup-test`, `just docs-check`; лицензии картинок.
- **Разделы:** R148; `draft/mockup/README.md`; О-16 — знак NovaTrail ещё не проверен, значок без чужого сходства.

#### T1319. `app`: экран по макету — вырез, клавиатура, поворот, половина экрана iPad, жесты пера

- **Цель:** ни одна кнопка не спрятана под вырезом, часами, полосой жеста или клавиатурой, и система не перехватывает перо и пальцы на листе.
- **Сделать:** отступы по безопасной области (сейчас заголовок и карточка «No connection» лежат под часами), `viewport-fit=cover` без изменений на сайте; клавиатура в поле репетитора и на экранах входа; поворот и окно любого размера на iPad — лист, масштаб и незаконченный штрих на месте; рукописный ввод системы, двойное касание, меню выделения и свайп «назад» на листе выключены, вне листа — как в системе; значок и экран запуска из T1318; тёмная тема строки состояния.
- **Как проверить:** снимки на симуляторах — самый маленький iPhone, который берёт iOS 26, большой iPhone, iPad mini и iPad 13″, обе ориентации; `just mockup-compare` по новым состояниям; размеры целей 44 × 44; `just ci`; `/code-review high`.
- **Разделы:** R148, R208; Д53, Д69, Д79 `app`; `src/theme/theme.css`.

#### T1320. `spec`: приватность, DPIA и юридические тексты для приложения

- **Цель:** документы говорят правду о приложении до того, как его поставят.
- **Сделать:**
  - что Apple узнаёт о взрослом: аккаунт тестировщика, установки, сбои и статистику, от которых нельзя отказаться (sources 15.3, 15.4). Снимки и отзывы из приложения для группы выключены, но письмо со снимком тестировщик послать может: сказать, что работу ребёнка туда не кладут;
  - дети в сборке TestFlight на устройстве взрослого — против условий TestFlight по нашему чтению, риск принял автор (R211): в DPIA — отдельной строкой риска, до первой сборки;
  - `docs/privacy.md` — строки данных и получателей; `docs/dpia.md` — пересмотр по R129, версия в журнале;
  - `legal/` — новая версия политики и условий, если слова в силе о «браузере» неверны для приложения: хранение на устройстве, распознавание речи, вход. На английском и русском, в силу в день деплоя;
  - файл приватности приложения и ответы App Store Connect о данных — списком для T1322;
  - вход через Google в приложении: получатель тот же — проверить слова.
- **Мой шаг:** прочесть новые тексты.
- **Как проверить:** `just legal-check`; `just docs-check`; `/code-review high`.
- **Разделы:** R118, R129, R140, R211; sources 15.3, 15.4, 15.10; privacy 3.4, 4; П-35; sources 5.6; T1313, T1314, T1316, T1317.

#### T1321. `app`: файлы выпуска для iOS

- **Цель:** выпуск `app` даёт `infra` всё, из чего собирается приложение, подписанным и с суммами.
- **Сделать (R208):** к архиву сайта — второй подписанный архив, проект `ios/` той же версии с кодом Capacitor и `Package.resolved`, без сборки сайта внутри: в нём названа сумма архива сайта этого выпуска. Сборка берёт только закреплённые ревизии. Версия приложения — версия выпуска; номер сборки не отсюда, его даёт запуск деплоя `infra`; `NOTICE` и `LICENSE`; `release-verify` принимает новый файл — если его правила надо расширить, правка в `spec`; пути выпуска в `release.yml`; контракт сборки в `docs/architecture.md`.
- **Как проверить:** пробный выпуск в pull request; сборка приложения из одних файлов выпуска, без дерева `app`; тесты архива; `just ci`; `/code-review high`.
- **Разделы:** R77, R85, R208; `scripts/archive.ts`, `scripts/release.ts`, `.github/workflows/release.yml` `app`.

#### T1322. `infra`: сборка, подпись и отправка в TestFlight

- **Цель:** строка в `deploy/production.json` — и сборка приложения стоит в TestFlight, без рук и без Mac автора.
- **Сделать:**
  - список выкладки — выпуск `app` для iOS с суммами обоих архивов, Bundle ID, имя и Client ID Google для iOS; сайт и приложение могут стоять на разных выпусках, но `infra` предупреждает;
  - работа `deploy.yml` на `xcode-27`, без симулятора (R210): номер сборки Xcode 27.2, 27B52, — первым шагом; `release-verify` обоих архивов и сверка суммы сайта; `/deployment.json` платформы и полная CSP вторым `<meta>`; архив, подпись своим сертификатом и профилем, отправка ключом с ролью Developer, ожидание обработки, внутренняя группа;
  - `tools/deploy-check/reading.mjs` принимает `capacitor://localhost` за адрес своей машины — поправить по случаям `deployment/vectors/reading/`, и файл для приложения проверять с этим адресом;
  - день, когда кончается сертификат, деплой читает из него самого и предупреждает заранее;
  - секреты — только у этой работы, в своём окружении, только с `main`; в журнал не попадают; временная связка ключей удаляется;
  - номер сборки — номер запуска `deploy.yml`: он только растёт, а повтор запуска его не меняет и вторую сборку того же номера не создаёт; отказ Apple — понятная строка в журнале;
  - `SELF-HOSTING.md`: своя копия собирает приложение со своим аккаунтом, именем и `/deployment.json`;
  - ответ о шифровании уже в `Info.plist` (T1311); файл приватности — из T1320.
- **Решить при планировании:** чем отправлять — средствами Xcode или запросами к App Store Connect API; лишних инструментов с чужим кодом не брать, если хватает этих.
- **Как проверить:** на pull request — сборка без подписи; тесты скриптов на заглушке App Store Connect; настоящая отправка — T1324; `just ci`; `/code-review high`.
- **Разделы:** R77, R85, R208, R210; sources 15.5; `.github/workflows/deploy.yml`, `tools/deploy/` `infra`; T1310.

#### T1323. Обход приложения на симуляторах iPad и iPhone, правка найденного

- **Цель:** до первой сборки у автора приложение пройдено целиком на симуляторе.
- **Сделать:** `app` с ветки `e13` на стенде с заглушкой репетитора, без платных вызовов; симулятор на GitHub достаёт сервер на той же машине по `https://localhost` с сертификатом от `simctl keychain add-root-cert`. Сам `api` там без секрета не стартует — ему нужен ключ сервисного аккаунта Firebase, — поэтому ответы стенда записываются в контейнере и отдаются заглушкой; заготовка — `/workspaces/.epics/e13/probe/ios/`. Пройти: первый вход, профиль ребёнка и PIN, главная, предметы, задача на листе, задача с фото, урок каждого вида шага с виджетом, карта навыков, раздел взрослого, экспорт, стирание, юридические страницы, справка; два языка, iPad и iPhone, обе ориентации, фон и возврат. Найденное — правкой или строкой долга. Кроме обхода — полный проход тестов кнопкой (R210).
- **Не вышло:** ошибка, при которой теряется работа или нельзя войти, останавливает отгрузку.
- **Как проверить:** список пройденного со снимками; `just ci` тронутых.
- **Разделы:** таблица T1307; T1305 — образец обхода, в [архиве E63](docs/plan/E63.md).

#### T1324. Отгрузка, деплой, первая сборка в TestFlight

- **Цель:** всё выпущено, сайт в проде работает как прежде, а сборка лежит в TestFlight у внутренней группы.
- **Сделать:** `just docs-check --room`; `xrepo gate`; полный проход на macOS кнопкой в GitHub, `gate` его в контейнере не проходит (R210); «да» автора; `xrepo ship`; деплой: `api` с двумя адресами раньше приложения; `site-check` прода; отправка сборки; сборка видна в TestFlight.
- **Мой шаг:** «да» на отгрузку и деплой — один вопрос на всё, если автор не дал слова раньше.
- **Не вышло:** отказ Apple при отправке — правка и новый номер сборки; красный деплой — остановка и вопрос.
- **Как проверить:** выпуски и их проверки; `site-check` без ошибок; номер и состояние сборки в App Store Connect.
- **Разделы:** R166; T1306 — образец закрытия, в [архиве E63](docs/plan/E63.md).

#### T1325. Приложение на iPad и iPhone автора, правка найденного, закрытие эпика

- **Цель:** автор занимается в приложении на своих устройствах, и найденное исправлено.
- **Сделать:** список проверок на одну страницу, на русском: поставить и открыть; вход через Google и вход после перезапуска; лист пером — нажим, ластик, ладонь, наведение; фото задачи; диктовка и озвучка, беззвучный режим; урок с виджетом; половина экрана и поворот; экспорт; самолётный режим и возврат; обновление на вторую сборку без потери работы. Что закрылось — строки долга `app` Д5, Д7, Д8, Д53, Д59 — удалить. Найденное — правкой и второй сборкой; большое — вопрос автору.
- **Мой шаг:** пройти список на iPad и iPhone. Ошибку, которую не видно по описанию, разобрать на Mac веб-инспектором Safari, по шагам Claude.
- **Сделать — закрытие:** архив `docs/plan/E13.md`, замер эпика, `run/`, строки E64 и E65 поправлены по тому, что узнали; ветки и клоны — по слову автора.
- **Как проверить:** вторая сборка стоит поверх первой, и работа на месте; `just docs-check`.
- **Разделы:** RUN.md, Epics; T1306 — образец.
