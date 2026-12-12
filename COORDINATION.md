# COORDINATION.md — cross-repository plan of NovaTrail

The order of the other repositories' tasks toward the plan's goal, and which waits for which (R76). Tasks live in their repositories' RUN.md (R19); a row names them. An epic of tasks across repositories that spec plans, as E11, keeps them in spec's table 1, with no rows here; the author leads each, not «Сделай эпик E…» (R159). Items follow repositories 6. spec's own plan — [RUN.md](RUN.md). Rules in English, «Порядок» in Russian (R154).

## Rules

The coordinator — a session of `spec` started by «Что дальше по COORDINATION.md?» — reads the other repositories on GitHub, changes none of them, and tells the author which task to run, where and with what phrase. The orchestrator — «Сделай эпик E…» in spec's orchestrator container — runs the tasks and merges their pull requests itself (R156), by [tools/orchestrator/README.md](tools/orchestrator/README.md#сделай-эпик-e).

1. Read [CLAUDE.md](CLAUDE.md), this file, R76 and the decisions the open rows cite.
2. Devcontainer only (RUN.md rule 3).
3. Each open row's status — from GitHub, read only (`.repos/` lags):
   - RUN.md, `run/EPICS.md`: `gh api repos/altnovatrail/<repo>/contents/<file> -H "Accept: application/vnd.github.raw"`;
   - its `spec` tag: `gh api repos/altnovatrail/<repo>/contents/spec --jq .sha` against `gh api repos/altnovatrail/spec/tags`;
   - open pull requests: `gh pr list -R altnovatrail/<repo> --state open`;
   - unrecorded rows «в реестр spec»: `just inbox` (R81); spec triages them (RUN.md rule 13).
4. A task is done when `[x]` on its repository's `main`. A row whose tasks are all done, or `[-]`, is deleted and leaves «Зависит от»; closed rows are in git, `git log -p -S'| 6.18 |' -- COORDINATION.md`. Numbers are never reused: each item names its next free one. `[?]` stays, with its reason.
5. Next task: the first open row whose «Зависит от» is done — repository, task, «Выполни задачу Txx из RUN.md», its container (CLAUDE.md, Environment). Rows waiting only on done ones — any order.
6. A task not yet in its repository: give its session a text in Russian — «Цель», «Сделать», «Как проверить», «Разделы», «Почему» with R76 spec and the row. That session numbers it; write the number into the row.
7. Inside a repository its RUN.md wins: fix the row here. A conflict of order between repositories — a row of [run/QUESTIONS.md](run/QUESTIONS.md).
8. The coordinator never runs other repositories' tasks, edits their files (`.repos/` too), decides for the author — a new decision is a question with options and a recommendation —, or commits (R156).
9. A new question across repositories — spec's register, next free number: О- (product 13), П- (privacy 9), Т- (repositories 8).
10. End with a short report in Russian: rows done, what is next and with what phrase, what waits for what. The file keeps no state.

**Statuses:** `[ ]` open; `[?]` deferred — the author's decision, reason and when to return.

**Citations:** another repository's task — «T01 `module-kit`», its decision — «R03 api»; a `spec` task — «T48»; a row — «строка 3.3».

## Порядок

Цель — первый срез со взрослыми: на `novatrail` учатся автор и взрослые из США по коду `api invite`, с телефона, планшета и компьютера — рукопись, уроки, движок и слова наставника под квотой ИИ платформы, по E3 `app`, и задачи с бумаги ученика, по эпику E11 (RUN.md, таблица 1) (R149, R162). Не входят дети (R147; Д240) и проверки на настоящих устройствах (R146).

Задачи строки идут по RUN.md своего репозитория. «Зависит от» — номера открытых строк; «—» — ждёт только сделанного.

**Пункт 1 — `spec`.** Строк нет. Следующая — 1.24.

**Пункт 2 — `.github`.** Следующая — 2.10.

| Статус | № | Репозиторий | Задачи там | Что нужно | Зависит от |
|---|---|---|---|---|---|
| [ ] | 2.8 | `.github` | задачи нет | вход `typescript.yml` — список дальнейших проверок вызывающего: каждая — `just ci-<имя>` в стадии `toolchain` с флагами браузеров, как `engines`, проверка «TypeScript / <имя>»; минорный релиз (В43 `widgets`, вариант (a)) | — |
| [ ] | 2.9 | `.github` | задачи нет | по анализу measurements 1.20 (R145): записи об обёртке Go, о релизе и о проверках TypeScript — разделить по решениям (обёртка со списком лицензий, покрытие, `same-bits`; ядро релиза, npm, повторы, `previous-file`; проверка лицензий, браузеры стадии) без хроники релизов и проб и без пересказа других записей; запись о кешах и запись об образе — как текст в силе; раздел шаблонов архитектуры — шаблоны и шаги вызывающего, подразделами, без пересказа записей; снять лимиты `docs-budgets.json` | — |

**Пункт 3 — `module-kit` и `modules`.** Следующая — 3.18.

| Статус | № | Репозиторий | Задачи там | Что нужно | Зависит от |
|---|---|---|---|---|---|
| [ ] | 3.14 | `modules` | задачи нет | ссылки на гейт `sim` — на его `docs/README.md`: с ближайшей задачей, что трогает гейт, или с переходом на тег `sim` | — |
| [ ] | 3.15 | `modules` | задачи нет | тема `cubes-and-dice` `olympiad-tasks-1`: пять кубиков, нарисованных зеркально к настоящему, — `die-bottom`, `hidden-faces`, B в `jun-dice-on-mat`, `pedro-adds-hidden`, `walk-to-left-side` — перерисовать, сверив с настоящим кубиком, с их alt; релиз модуля (R184; В34 `widgets`) | — |
| [ ] | 3.16 | `modules` | задачи нет | уроки по брифам `spec`, когда до них дойдёт: в `lessons/ordering.yaml` Развилка — два шага на двух сценах, развилка без цели и обводка с целью `order` и ключом `untold` (В31 `widgets`); в `lessons/views.yaml` постройка Ключа — задний ряд 1, 1, 0, передний 3, 0, 1 (В35 `widgets`) | — |
| [ ] | 3.17 | `module-kit` | задачи нет | гейт сопоставляет доказательство `expr` — целое число — варианту, который пишет его со знаком, `6` → "+6", `-3` → "-3", вместе с минорной версией формата первого интерактивного урока (R184; В36 `widgets`) | — |

**Пункт 4 — `learner-model`, `engine` и `sim`.** Библиотеки меняются через гейт `sim` (R59 sim); справедливость по классу — R157, Д261. Следующая — 4.25.

| Статус | № | Репозиторий | Задачи там | Что нужно | Зависит от |
|---|---|---|---|---|---|
| [ ] | 4.22 | `learner-model` | задачи нет | свои решения в комментариях `.proto` — `R10 learner-model` (R32), релизом | — |
| [ ] | 4.23 | `learner-model` | T491, ветка `e32`: на `main` — своей задачей (Д321) | ссылки на гейт `sim` — на его `docs/README.md`: с ближайшей задачей, что трогает гейт, или с переходом на тег `sim` | — |
| [ ] | 4.24 | `engine` | задачи нет | ссылки на гейт `sim` — на его `docs/README.md`: с ближайшей задачей, что трогает гейт, или с переходом на тег `sim` | — |

**Пункт 5 — `tutor` и `canvas`.** Идут раньше пунктов 3 и 4 (repositories 6). Следующая — 5.27.

| Статус | № | Репозиторий | Задачи там | Что нужно | Зависит от |
|---|---|---|---|---|---|
| [ ] | 5.24 | `canvas` | задачи нет | хозяин виджета — протокол 1.2 с тега `spec`, где он вышел: `outline` части; чтение меток урока на листе — по `outline`, где он есть: середина — центроид многоугольников, точка на части — внутри одного из них; с векторами чтения (R189; В33 `widgets`) | — |
| [ ] | 5.25 | `tutor` | задачи нет | по анализу measurements 1.20 (R145): раздел видов запросов — указатель вместо итоговой таблицы, вызовы задачи с бумаги и рисование взрослого режима — своими разделами, имена констант и типов вместо значений и полей; раздел кода — на библиотеку, eval-раннер и проверки с CI и релизом, команды `tutor-eval` — ссылкой на `usage`; снять лимиты `docs-budgets.json` | — |
| [ ] | 5.26 | `canvas` | задачи нет | по анализу measurements 1.20 (R145): стыковку с `app` — разделить на свойства, события и методы, панель с подписями и темой (подписи — по `src/element/labels.ts`, цвета — по файлу стилей); из движка рисования — хост виджета (без пересказа протокола виджетов), ввод и задачу с бумаги своими разделами; код и инструменты — на код, тесты, пробы и рецепты с CI; маркер строки и задачу модуля на кальке — своими записями, таблицу перебора — в `measurements.md`; записи о вводе и о маркерах — как текст в силе; снять лимиты `docs-budgets.json` | — |

**Пункт 6 — `api`, `app`, `skill-map` и `infra`.** Следующая — 6.47.

| Статус | № | Репозиторий | Задачи там | Что нужно | Зависит от |
|---|---|---|---|---|---|
| [ ] | 6.35 | `infra` | задачи нет | с 2026-11-24: доля попаданий кеша слов наставника в `ai_usage` по `cache_read_tokens` — в отчёт; держится ли среднее `Price` `tutor` — кеш окупается от ≈ 21 % (R131 tutor); далеко от 21 % — строка «в реестр spec» к `tutor`: пересчитать ожидаемые токены | — |
| [ ] | 6.42 | `api` | задачи нет | копии `.proto` `learner-model` — с его релиза | 4.22 |
| [ ] | 6.46 | `app` | задачи нет | по анализу measurements 1.20 (R145): глоссарий — только общие для всех экранов слова, своим разделом, фразы экранов — в словарях `src/i18n`; раздел «что ещё и в каком порядке» — по экранам, без пересказа карточки и контрактов `spec`, вида макета и значений; вход, клиент `api` и режим отладки — из раздела конфигурации развёртывания своими разделами; таблицу цветов — ссылкой на `src/theme/theme.css`; записи о камере и о разделе для взрослых — решение, почему и отвергнутое, без дизайна; снять лимиты `docs-budgets.json` | — |

**Пункт 7 — все репозитории.** Вне порядка repositories 6; `site` возьмёт пункт 8. Следующая — 7.77.

| Статус | № | Репозиторий | Задачи там | Что нужно | Зависит от |
|---|---|---|---|---|---|
| [ ] | 7.74 | `widgets` | задачи нет | свой job `browsers` в `.github/workflows/ci.yml` — убрать: `firefox` и `vectors` — входом `typescript.yml` с релиза `.github`; имена «TypeScript / firefox» и «TypeScript / vectors» те же, ruleset `main` уже их держит (В43 `widgets`) | 2.8 |
| [ ] | 7.75 | `widgets` | задачи нет | цели `cells` для состояний шага 4 ключей уроков `positions`, `cutting` и `mirror-and-turn` — полоса заполнена и пройдена, разрез нарисован, карточка повёрнута без выбранной картинки, — чтобы гейт `modules` доказал ожидаемое состояние шага его своей целью; векторы сцены; релиз (Д332) | — |
| [ ] | 7.76 | `widgets` | задачи нет | по анализу measurements 1.20 (R145): `run/QUESTIONS.md` — убрать 76 строк «В реестр spec», записанных в `run/INBOX.md` `spec`; что ещё делать и чего нет в строках здесь (копия `format/`, руководство, ручки карточек) — строками `run/DEBT.md`; ни одна строка не ждёт доставки `spec` — по правилу самой таблицы 3; снять лимит `run/QUESTIONS.md` | — |
