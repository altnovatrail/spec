# TASKS.md — tasks outside an epic of spec

Open tasks outside the current epic, each as its body, in Russian (R154, R155).

- Never read whole: a session reads only its own task — `grep -n '^#### T' run/TASKS.md` lists them, `awk '/^#### T117\./{p=1;print;next} /^#### /{p=0} p' run/TASKS.md` gives one body.
- A new task outside an epic goes here as a body, its number the one free when it is written down (RUN.md, Citations). When done, the body leaves for the archive (RUN.md rule 9).

## Tasks outside an epic

#### T117. Набор `child-sample` — в силу

- **Цель:** набор `child-sample` — `child-sample-notice` и `child-sample-form` — в силе, и страница образцов `canvas` открывает сеансы детей, когда закрытый бакет оператора стоит в его собственном проекте (R125; Д240).
- **Сделать:** вычитать тексты против R124–R126, R133 и R137–R141 — как T111 наборы для взрослых: «Who we are» и «Why we may» — ст. 6(1)(a) и 8, проверка, как у профиля ребёнка, — путь отзыва, почта на Gmail и запрос без данных ребёнка; снять пометки *Draft*; перевести тексты и набор в `in_force` с датой; DPIA — пересмотр по R129.
- **Когда:** бакет есть; ждём, пока `infra` перенесёт его в отдельный проект, куда не входит её CI (Д240), перед первым детским образцом: до того тексты в силе описывали бы хранилище, которого нет (R141).
- **Мой шаг:** вычитать и утвердить.
- **Как проверить:** `just legal-check`; `just docs-check`; `/code-review high`.
- **Разделы:** privacy 4, 7; R124–R126, R133, R139, R141; Д240; T99, T111, T112.

#### T330. Документы без русского текста: метка «для реестров spec» по-английски, цитаты spec — по-английски

- **Сверка T902 (2026-12-22):** цитат русского текста `spec` в `docs/sources.md` репозиториев больше нет — осталась метка и правило RULES.md; строк с меткой 93, из них 77 у `widgets`, почти все записаны в `run/INBOX.md` и уходят раньше, чем метка меняется.
- **Цель:** в `docs/` любого репозитория NovaTrail нет русского текста, который требуют правила `spec`: метка строки таблицы 3 для `spec` — английская, а записи `docs/sources.md`, цитирующие русский текст `spec`, — по-английски.
- **Почему:** В46 `.github`, разбор входящих 2026-11-26 — ответ автора: «русские цитаты не нужны, всё на английском» (вариант (a) с цитатами без исключения).
- **Сделать:**
  - английская метка, например «For spec's registers», вместо «В реестр spec» — RULES.md, шаблон (`repo-template/files/RUN.md`, `run/QUESTIONS.md`), RUN.md и `run/` `spec`, `tools/inbox/` (`MARK` и его тесты: на переходное время — обе метки, старая уходит, когда её не останется ни в одной таблице 3), решения, которые её называют;
  - запись `docs/sources.md`, цитирующая русский текст `spec` (COORDINATION.md «Порядок», старые решения, тела задач), — на нынешний английский текст `spec`, а где его нет — на английский пересказ, помеченный как пересказ; правило RULES.md о цитатах на языке источника — исключение для текстов NovaTrail;
  - другие репозитории берут правило своим следующим переходом на тег; `.github` — своей задачей по В46.
- **Как проверить:** `just inbox-test`, `just new-repo-test`, `just docs-check`; `just inbox` видит строки с обеими метками.
- **Разделы:** RULES.md — язык и метка; R81, R154; В46 `.github`.
