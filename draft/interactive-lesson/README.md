# The interactive lesson on the sheet

A mockup of 2026-12-03 of a lesson the platform does not have yet. It is the first interactive lesson of the course "Olympiad Maths", grade 1, on the topic `attributes` — "Find it by its signs". The child does the lesson with a pen on the sheet, the same sheet a task is solved on. They mark the signs in a question — underline or circle them, any mark —, cross out the creatures that fail a sign, circle the one that is left, and fill a table of ✓ and ✗. When the child presses «Проверить», a program on the device reads the marks at once, with no AI, and the lesson says «Верно» or «Пока нет», with a ring where to look again. The reasoning is drawn. A single choice among options — a guess, the class of a task, the final answer — is a tap. Every component the child works with on the sheet — the cards to choose or to mark, the table of signs, the cards of tasks — is one standard widget, «Карточки», in one panel, with handles over MCP, so that the AI can act on it as the child does.

The author asked for it after reading the research «Урок олимпиадных задач», [course/lesson-research.html](../course/lesson-research.html). The research, the author's eight answers that follow it, and the rule "the reasoning is drawn, a single choice is tapped" are what this lesson is built on. The rule came from the author's two reviews of the mockup, on the same day.

The lesson as `app` draws it is now in the interface mockup, [draft/mockup/](../mockup/README.md) — `Lesson.dc.html` and its states `signs-*` —, in English, read and judged by the module format; this brief stays what it was built on.

This README is the brief for the planning of epic E40 of [run/EPICS.md](../../run/EPICS.md):
- what the mockup shows, and how its mechanics work;
- what the documents already hold for it;
- what the author has decided for it;
- what the documents lack — the open questions, each with options and a recommendation;
- where the work falls.

Where the mockup and the documents differ, the documents win until the epic changes them.

## The files

The sources of a Design canvas, [Урок · Find it by its signs](https://claude.ai/artifact/7BZa9kSoMMmZm9n6FiPYee), private to the author; its Play on the first board goes through the whole lesson.

- `Main.dc.html` — the whole lesson, one component, with its props `device`, `ipad` or `phone`, and `at`, the place in the lesson it opens at: `riddle`, `riddle-picked`, `stages`, `key-1`, `key-2-wrong`, `key-2-hint`, `key-3-trap`, `key-4-right`, `fork`, `fork-trap`, `solo`, `solo-wrong`, `solo-right`, `recog`, `recog-right`, `box`, `box-right`, `box-card`, `end`, `end-adult`, `end-tricks`. Its template is in `<x-dc>`; the data of the lesson, the reading of the sheet and the class `Component` are in the script after it.
- The other `.dc.html` files — each a board that imports `Main` at one place: `Klyuch-zacherkni` (`key-2-wrong`), `Klyuch-podskazka` (`key-2-hint`), `Klyuch-lovushka` (`key-3-trap`), `Klyuch-tablica` (`key-4-right`), `Razvilka` (`fork-trap`), `Sam` (`solo-wrong`), `Uznay` (`recog-right`), `Shkatulka` (`box-right`), `Konec-vzroslyy` (`end-adult`), `Konec-priemy` (`end-tricks`), `Etapy` (`stages`), and on the phone `Phone` (`riddle`), `Phone-klyuch` (`key-3-trap`) and `Phone-vzroslyy` (`end-adult`).
- `canvas.json` — the boards and the canvas's notes, in Russian: `howto`, the path through Play, and `caveats`, what is only a stand-in.

Every place of `at` renders on both devices through spec's own runtime of `tools/mockup/`, with no hole of its template left.

## The lesson

About 15 minutes, in six stages. An adult sits beside the child, but the child can pass the lesson alone. The lesson comes with a small story. The words of the lesson are English, the module's language; the interface is Russian, as `app` is.

| Stage | What the child does | How | What is checked | Evidence for the learner model |
|---|---|---|---|---|
| 1 Загадка | guesses which of five creatures is a Bip, from three Bips and two not-Bips | a tap on a creature, or «Пока не знаю» | nothing: no score | none |
| 2 Ключ | four steps on one sheet, the marks staying from step to step but the strokes on the question, which go as the step moves on, its signs staying under the marker | pen on the question, taps on the cards at steps 2 and 3, taps in the table's cells at step 4 | each step's marks, on «Проверить» | none |
| 3 Развилка | works it out any way on the sheet, then rings every creature with spots and two eyes by a tap; the trap, a spotted one with one eye, shows on the rings the child chose | pen for scratch, taps on the cards | the rings, on «Проверить» | none |
| 4 Сам | three or four tasks of the module, on the sheet; the mockup shows the third: the odd one out of five | pen for the work, a tap for the answer | the answer, by the task's key | the tasks' attempts, as any task |
| 5 Узнай | finds which of three tasks is of today's class, without solving it | a tap on a task | the tap | none |
| 6 Шкатулка | sees the Bips again, taps out every not-Bip, and the program rings the Bip, the one left; then chooses why it is one or tells the adult; keeps the technique | taps on the cards, then a tap | the crosses, on «Проверить» | none |

**The steps of Ключ**, on the question "Which creature has **horns** but **no hat**?", with five creatures A–E: A horns and hat, B horns, C hat, D neither, E horns and hat.

| Step | Role | The child | Right | A wrong mark and the lesson's answer |
|---|---|---|---|---|
| 1 | Заметь | marks the two signs in the question, any way — underline, circle, a wave over the word; a word lights up under the marker as soon as the stroke lands | both `horns` and `no hat` marked | one of them: "Horns, yes. And what does the question say about the hat? Mark that too." |
| 2 | Попробуй | taps every creature without horns: it fades under an even cross, and a second tap brings it back; the pen is scratch | C and D tapped, no other | a horned one tapped, ringed: "A has horns. Tap only the ones without horns." |
| 3 | Вывод | taps every creature with a hat, C and D still out and not tappable; once right, the program rings the one left | A and E tapped, B left and ringed | A or E left — the trap, its role chip turning to «Ловушка»: "A has horns — and a hat as well. One sign is not enough."; B tapped, ringed: "B has no hat. Tap only the ones with a hat." |
| 4 | В тетради | taps every cell of the widget's table, rows A–E, columns `horns` and `no hat`: a tap puts ✓, a second turns it to ✗, a third empties the cell; the pen is scratch | the table of the signs | a wrong cell ringed: "Row A: is A without a hat?"; an empty one: "Some cells are still empty." |

The other scenes, all in the script of `Main.dc.html` by colour and parts:
- the Bips: blue, pink and yellow, striped, two eyes. Not Bips: purple striped with three eyes, and green spotted. The options are A orange striped with three eyes, B blue spotted, C green striped (the Bip), D pink plain, E yellow striped with three eyes and a hat;
- the fork: A orange spotted, B blue spotted, C pink spotted with one eye, D green striped, E yellow striped, F purple striped with three eyes — the answer A and B;
- the task of Сам: A green with a hat, B blue spotted, C pink spotted, D yellow with three legs, E purple with a hat — the answer D. The pairs A–E and B–C are its traps: "E wears a hat too.", "C has spots too.";
- Узнай: "How many apples are on the tree?", "Which basket holds three apples and no pears?" (the class), "Which is heavier: the cat or the rabbit?". The tap on the class shows its signs: several signs at once, a "no" among them, "which one? how many such?", the odd one out or who belongs.

The technique the lesson gives is `mark-off`, "Tick them off", of the module's technique catalog. The traps are the topic's mistakes in `modules`' `sources/olympiad-tasks-1/topics/attributes.md`: one clue only, half checked, a condition ignored, judged by look, off by one, a case missed.

## The mechanics

- **The sheet.**
  - The lesson's stage stands on the tracing paper on a dotted sheet, as a task of the module does in `app`. The tracing paper holds the stage chip, the statement and the instruction with a pen icon.
  - The tool bar at the left holds the pen, the eraser and Undo. The eraser takes a whole stroke it touches.
  - The strokes are kept per stage: those of Ключ stay across its four steps, as on paper.
  - A new stroke takes away the rings of the last verdict.
- **The widget.**
  - Under the tracing paper, a stage with a component holds one panel, the widget «Карточки», `cards`, a standard kind of `widgets`. The panel holds every part of the component, split by hairlines, with no box of its own for any part:
    - in Загадка, the group of Bips, the group of not-Bips and the five options;
    - in Ключ, the five cards and, at step 4, the table of signs: its four steps stand on one scene, the first three hiding the table's columns, and so the table, by their view's `hidden`, the cards staying where they are when it comes;
    - in Развилка, six cards; in Сам, the task's five cards; in Шкатулка, the Bips again;
    - in Узнай, the three cards of tasks and, after the right tap, the signs of the class.
  - A tap on a card is the widget's move: the choice of Загадка and of Узнай.
  - The pen draws over the widget, on the sheet. The widget reports where each of its parts is — a card, a cell, a group —, and those are the places the marks are read against, beside the words of the statement on the tracing paper.
  - Its handles are MCP tools the AI calls on it as the learner acts on it. `show` outlines a part in dashed blue with «Подсказка»; `rewind` takes the step back to its start; `solve` stays shut to a child.
  - In the mockup «Подсказка» calls `show`: on Ключ step 2 the tutor shows card A, at step 3 card A, at step 4 the cells of row A, in Развилка card A, in Загадка and Шкатулка the group of Bips.
- **«Проверить».**
  - It is the primary button of the tutor's panel on a stage drawn with the pen. On an empty sheet it says «Сначала отметь на листе: обведи, зачеркни или подчеркни.» and checks nothing.
  - Otherwise the device reads the marks and the verdict comes at once: no wait, no sweep and no call to a server.
  - «Верно» is green; then the primary button becomes «Дальше», «Следующий шаг» in Ключ. «Пока нет» is orange, with the lesson's words, and an orange ring round each place to look at again. The mark on the sheet is never corrected.
- **Taps on the cards.** At steps 2 and 3 of Ключ a card is a button: a tap that does not move puts the program's crossing on it — the card faded under an even cross —, a second tap takes it off; a card out at step 2 stays out at step 3 and takes no tap. The pen still draws there, as scratch, and no stroke on a card is read. Once step 3 is right, the program rings B, the card left, which stays ringed at step 4. Шкатулка sifts the same way: a tap takes a not-Bip out, a tap on C, the Bip, gives «Пока нет», and once the step is right the program rings C. Only the cards to sift take a tap — on Шкатулка the five under «A to E», never the Bips and not-Bips over them, which are the clue: a tap there does nothing. Each step of taps names the parts that take them, `tap_on`.
- **Rings by a tap.** In Развилка a card is a button too: a tap puts the program's ring round it, green as the ring of B, a second takes it off, and the child rings as many cards as they choose. The pen draws there as scratch — the child's own way, a table or crossings — and no stroke on a card is read. Ringing C, spotted but one-eyed, is the trap: «Пока нет», the trap on the step's chip, and the orange ring round C.
- **Taps in the table.** At step 4 of Ключ a cell of the table is a button: a tap puts the program's ✓ in it, a second turns it to ✗, a third empties it — a cell told by a tap, not by the count of the pen's strokes, which a ✓ drawn in two strokes could fool. The cards stay as steps 2 and 3 left them, taking no tap, and the step judges the cells alone. The pen is scratch there too.
- **How the sheet is read.** By a program on the device, as the author decided; its rule below is the mockup's, in the reader of `Lesson.dc.html`, the platform's in the format and its test vectors. The pen is read on the words of the statement alone, each a box in the sheet's units; on the cards and the table it is scratch, and they take their marks by taps:
  - any stroke on a word — under it, over it, round it or across it: its box shares at least 0.35 of the narrower width with the word, its middle from 0.7 of the word's height over it to 0.9 under it — marks the word, and the word lights up at once; a stroke on more than three words marks none.
- **Taps.** Загадка, Узнай and the answer of Сам take a tap and give their verdict at once, with no «Проверить» and no reading.
  - In Загадка the chosen creature gets a blue ring and «мой выбор», and «Дальше» opens.
  - The answer of Сам sits in the round blue button of the answer options at the sheet's bottom right, as on a task of the module in `app`. It opens the options A–E, and the key checks the one tapped. A wrong option turns orange and struck out, and stays so; its creature on the sheet gets the orange ring.
  - In Узнай the tapped task gets a green or an orange ring; the right one shows the signs of the class.
- **The tutor's panel.**
  - It holds the tutor with "ведёт урок · <stage>", and the button to read aloud.
  - In Ключ it also holds "Шаг n из 4", four bars and the role chip.
  - Then come the lesson's lines, the verdict and the choices, and at the bottom «Подсказка» and the primary button.
  - On the phone, the panel is a sheet from the bottom, 330 high.
- **Hints.**
  - «Подсказка», before a verdict, gives the step's leading question once — on Ключ step 2: "Point at each card and ask: horns?" —, and the tutor shows its part on the widget.
  - In Сам a wrong answer gives the rung of the ladder by the number of wrong answers: 1 "Is there another card like the one you chose?", 2 "Look for a sign that every card has but one.", 3 "Take just two cards. How are they alike?".
  - After the third wrong answer the panel adds «Позови взрослого — решите эту задачу вместе.». The documents win: from the fourth wrong answer the program offers a child to call an adult or to show the solution.
- **Stages.** The line under the lesson's title, «Загадка · 1 из 6», opens a pop-over of the six stages, each with what the child does and its minutes. A stage passed and the current one can be opened from it, afresh; a stage after the current one is shut, a lock in place of its number.
- **Шкатулка.**
  - One question in one voice: the statement «These are Bips. These are not Bips. Which one is a Bip?», the way «Find the Bip: tap away the others, one by one.», and the five cards under «A to E», as in Загадка.
  - The creature the child chose at the start keeps a grey tag «в начале».
  - After «Верно» the child picks why C is a Bip, of three, or presses «Я рассказал(а) взрослому». Either opens «Положить приём в шкатулку».
  - The card of the technique follows: its title, what it does, a drawing of a table in the child's hand, when it helps and an example.
- **The end.**
  - Over the whole screen, with no sheet and no the tutor's panel: the sky of the way in with «Урок пройден» and the six stages ticked, the new technique rising out of the box — its title, «новый» and its picture — with what it does on the box's front under «Приём в шкатулке», and «На главную».
  - Neither the box of techniques nor the adult's card opens from the end. The box — the technique of each lesson of the module passed, in the order of the lessons, each with its picture — opens from «Приёмы» in the top row of the page of the module's lessons. The adult's card opens from «Для взрослого» at the foot of the lesson's stages, the pop-over of the line under its title, at every stage and on the end, with no PIN; on the end the stages are a list with no action. The adult's card holds today's idea, what the child marks in the lesson, how to draw it on paper, how to spot such a task, ask don't tell, frequent mistakes and what to say, please don't, a game of five minutes with no screen, how to praise, and a link to the module's memo.
- **The phone.** It is 390 × 844: the sheet at 68, 72, 306 × 430 beside the tool bar, with smaller cards, a table of 30 + 76 + 76 by 28, and the pop-overs as sheets from the bottom.
- **Only in the mockup.** The buttons «макет · нарисовать за ребёнка», «с ошибкой» and «верно», under the lesson's lines, draw a typical mistake or the right marks on the sheet. In Сам they also choose an answer. The boards use them to show a drawn sheet. So are the grey tag «макет · виджет «Карточки» · MCP» on the panel's edge and the grey line «макет · наставник вызвал у виджета show(A)» in the tutor's panel. The app has none of them.

## What the documents hold

- **Lessons** in the module format: a lesson of `lessons/<id>.yaml`, the skills it teaches and its segments in the author's order: `explanation`, `worked_example` and `task`.
  - A worked example holds pictures on the sheet by areas, but no learner's work.
  - A task segment ends when the task ends.
  - Every text of a lesson goes through the leak check against the keys of the tasks it names.
- **A task on the handwriting sheet** binds an answer slot `anywhere`, `sheet`, `zone` or `choice`. A choice is tapped among text options beside the sheet: Сам's answer is that.
  - No module takes a zone yet.
  - Its traps' texts, its `simpler_case` and the manifest's rung templates are the fallbacks of the ladder.
  - Its `leading_question`, its givens and its techniques are what a hint asked for before a wrong answer gives.
- **The hint ladder**: three rungs by the number of wrong answers, the program choosing the rung and AI only wording it.
- **The technique and trap catalogs** of a module. `olympiad-tasks-1` has `mark-off`.
- **The decisions on interactive lessons.**
  - The official modules get interactive lessons before the beta, one for each skill of the olympiad course, written by `module-pipeline` and checked by the author with a child.
  - A lesson holds a widget as a segment `interactive`, with the walkthrough of a solution and its forks.
  - The classes of problems are a catalog of the module, `classes.yaml`: a class's signals in a statement, its tools and its traps. A task names its class by `class`.
  - All of it comes in a minor version of the format with the first interactive lesson, and the widget protocol is epic E5.
  - The module's check reads a widget's state, and the server repeats none.
- **Widget kinds** live in `widgets`. A kind is a scene of its own schema, not a scene of `picture-kit`, the learner's moves on it, its drawing, its kind solver, and the handles an AI may call with the rights of child and grown-up mode. A handle that would solve a task is refused in child mode; a lesson's segment `interactive`, whose scenes are no task, opens every class.
- **Epic E5** plans the widget protocol: one port, JSON-RPC by JSON Schema, the state, its parts, the seed from the server, a tutor's mark on a part of a widget, and the handles as MCP tools of the classes `show`, `rewind` and `solve`.
- **The pictures** of `olympiad-tasks-1` are scenes of `picture-kit`, JSON drawn as SVG and shipped as PNG in `media/`. Their topic solvers prove a task's key from its scene.
- **Epic E38**, "Lessons of grade 1", planned a lesson per topic as an explanation, a worked example and three tasks.
- **In `app`** the lessons are shut on Home, «The lessons are being remade», and the lesson progress on a module's card waits for its tasks on branch `e32`.
- **In the interface mockup**, `draft/mockup/`: a task of the module on the tracing paper; the round blue button of the answer options and the look of a wrong option; the tool bar. This lesson takes them as they are.

## What the author decided

**Who reads the marks.** The author decided it at the mockup, and on the stand: a step is deterministic or checked by AI alone. A choice among given parts is a tap, and a word of the question is marked with the pen, the marker showing at once what was chosen; a drawing is read by AI alone. The program reads no drawing on a part: on the stand a child crossed A out, circled B and struck C, D and E with one line, and the program read A as out. Of the prototypes of the sifting (https://claude.ai/artifact/S2pGVYxLxQLeWNMPMJN42f) the author chose the tap; the lesson asking card by card, a tray and the pen read by AI were rejected. No step of the lesson reads the pen on the cards now; the reading below is the reader's, which stays in the mockup and in `canvas`:
- A program on the device, in `canvas`, reads the marks made on the places — the widget's parts, a card, a cell, a group, and the statement's words — at «Проверить», as the mockup does.
  - At once and free; the same on every device; held by test vectors.
  - The strokes of a walkthrough need not leave the device.
- AI reads only what has no place — free drawing, a number written — as the work of a task from paper is read now. This lesson has none.
- AI reading every check was rejected: a crop and a call for each «Проверить», nine a lesson, seconds each, and the child's strokes sent to a provider for marks a program reads exactly.

**Every complex component is a widget.** The author decided it at the mockup:
- Any component of a lesson beyond a line of text — a choice among cards, cards to mark, a table of signs, the cards of tasks — is a standard widget kind of `widgets`, its handles MCP tools, so that the AI can act on it as the child does: show a part, take a step back, and in grown-up mode solve.
- On the sheet a component is one panel, not several boxes.
- This lesson needs one kind, «Карточки», `cards`:
  - cards in groups, each card a scene of signs, and options to choose among;
  - a table of signs, its rows the cards and its columns the signs;
  - the kind solver says which card has which sign, and so proves the keys.
- The pen draws over it, and the program reads the marks against its parts. The lesson's lines stay the lesson's texts.
- So the lesson rests on the widget protocol: the host on the sheet, the parts with their boxes, the handles over MCP.
- Rejected:
  - pictures of `picture-kit` with the boxes of their objects, and a table printed on the sheet — the AI could not act on them;
  - each group in a box of its own — the author's word: one panel.

Both decisions are written into `docs/decisions.md` by the epic's first task in `spec`, with the rest of the lesson on the sheet.

## What is missing — the open questions

Each is decided at the epic's planning, in plan mode, with the author.

1. **How the lesson is written in the format.**
   - (a) The segment `interactive`, its widget hosted on the handwriting sheet. Its walkthrough's steps each expect marks or a tap, with the role, instruction, the lesson's line, leading question, the part a hint shows and the words for each wrong mark. Загадка, Узнай and Шкатулка are steps that give no evidence. Сам stays `task` segments.
   - (b) New segments beside `interactive` — `probe` (Загадка), `walkthrough` (Ключ, Развилка), `recognize` (Узнай), `reflect` (Шкатулка) —, each naming its widget scene.
   - (c) An explanation, a worked example and tasks only, as E38 planned.

   *Recommendation: (a).* The decision on interactive lessons already holds a widget and a walkthrough with forks; the sheet becomes the widget's host, and no new kinds of segment are needed. (b) writes four segments that differ only in what they check. (c) has no place for the child's marks or a widget.
2. **How the lesson meets E5.**
   - (a) E40 brings the first part of the widget protocol with the kind `cards`: the host on the sheet, the port, the state, the parts with their boxes, the handles `show` and `rewind`. E5 finishes the rest.
   - (b) E5 first, whole, then E40.

   *Recommendation: (a).* The lesson needs a narrow part, and a protocol made for one real kind is tested by it. E5's row is rewritten at E40's planning.
3. **The check of marks.** A new check kind, `marks`, whose key is the mark expected on each part of the widget and each word of the statement — circled, crossed, a word marked, ✓, ✗ or none —, with a text for each wrong mark, as a check's trap values have. Inside a walkthrough it is evidence of nothing.

   *Recommendation: so, in the same minor version as the segments.* A mark checked on a task with evidence waits for a module that asks.
4. **Сам's tasks.** Their pen marks are not checked; their answer is.
   - (a) Their scene in the widget `cards`, the answer a `choice` slot as now; the AI can show on it.
   - (b) The module's tasks as they are, a picture of `picture-kit` on the sheet.

   *Recommendation: (a)* for the lesson's four tasks, written as scenes of the kind. The module's pool stays pictures until a decision moves it.
5. **The lesson's words.**
   - (a) Texts of the lesson, written with it, searched by the leak check.
   - (b) Words of the tutor's AI at each step.

   *Recommendation: (a).* AI words only the rungs of Сам's tasks, as it does now, and calls the widget's handles when the child asks it in the chat, by the rights of child mode. A walkthrough needs no AI call: what a hint shows is the lesson's data.
6. **The adult's card** — the author chose a field of the lesson and a memo of the module.
   - (a) The field `for_adult`, with fixed parts: idea, draw it, spot such a task, ask don't tell, mistakes and what to say, don't, a game, praise.
   - (b) A free text.

   *Recommendation: (a).* `module-pipeline` writes it part by part, and `app` lays it out. The memo is one file of the module, its open view.
7. **The box of techniques.**
   - (a) Derived from the lessons the learner has passed, each lesson naming the technique it gives: no new data.
   - (b) A list kept per profile.

   *Recommendation: (a).* (b) is new data of a child, to be read against `docs/privacy.md` and the DPIA.
8. **The answers that give no evidence** — Загадка's guess, the walkthrough's marks, Узнай's tap — stay on the device for the lesson's run, sent nowhere. *Recommendation: so.* The lesson progress `api` keeps already says the lesson was passed. If any of them is sent, it is read against `docs/privacy.md` first.
9. **Who writes the lesson.**
    - (a) The first one by hand in `modules`, `lessons/attributes.yaml`, from the topic's idea, as the reference.
    - (b) `module-pipeline` from the start.

    *Recommendation: (a).* `module-pipeline` does not exist yet, and the reference is what it is later held to.
10. **E38.** Its lessons of grade 1 take this lesson's shape, not an explanation, a worked example and three tasks. *Recommendation:* E38's row is rewritten at E40's planning, to follow E40.
11. **The hint ladder in a walkthrough.** A wrong mark in Ключ gives its own text and the step's leading question, with no rungs. *Recommendation: so.* The ladder belongs to tasks with evidence. The mockup's «Позови взрослого» after the third wrong answer follows the documents' rule of the fourth on a task.

## Where the work falls

A task across repositories, one branch `e40` in each, by `xrepo`. Its order and size are the planning's.

- **`spec`.**
  - The decisions: the lesson on the sheet — the walkthrough over a widget, the check `marks` and its reading, `for_adult`, the box — and every complex component a widget. The decision on interactive lessons is rewritten.
  - The format's minor version with its schemas, examples and test vectors: the vectors of the reading of marks, strokes and places in, marks out.
  - The widget protocol's first part, if open question 2 is (a), and E5's row.
  - The glossary terms: mark, place, walkthrough.
  - The cards of `app`, `canvas`, `widgets`, `module-kit` and `modules` in `docs/architecture.md`.
  - The lesson as states of `draft/mockup/`, approved by the author before `app` builds it.
  - E38's row.
- **`widgets`.** The kind `cards`:
  - its scene schema, moves, state and parts with their boxes;
  - its kind solver and scene vectors;
  - its handles `show`, `rewind` and `solve`, with their rights;
  - its drawing on an iPad and a phone, in one panel.
  - The shell's part of the protocol, and a release that `modules` pins.
- **`module-kit`.**
  - The lesson's widget scenes and walkthrough steps: validation, their rules and the open view.
  - The leak check over the new texts.
  - The check `marks`, and the reading of marks, if it lives in the library that `canvas` and `api` share.
- **`modules`.**
  - `lessons/attributes.yaml` with its scenes of `cards`, the four tasks of Сам with their scenes, traps and techniques, and `for_adult` and the module's memo.
  - Read by the author, and checked with a child.
  - A minor version, released, and in `api`'s `modules.json`.
- **`canvas`.**
  - The widget host on the sheet: the widget in one panel under the tracing paper, the pen over it, its parts as places.
  - The reading of marks and its vectors.
  - The rings of a verdict, and the outline of `show`.
- **`app`.**
  - The lesson's screen: the stages and their pop-over, the tutor's panel with steps and roles, the verdicts, the hints that show a part, and the options of Сам as on a task.
  - Шкатулка and the technique's card, and the end over the whole screen; the box of techniques and the adult's card in a place of their own.
  - Home's lessons open for a module that has such a lesson.
- **`api`.** It gives the lesson's open view and its tasks' attempts as now, and the lesson progress of branch `e32`. It gives no new data, unless open question 7 or 8 decides otherwise.
- **`tutor`.** The rungs of Сам's tasks as every task's, and the handles of `cards` among its tools in a lesson, by the rights of child mode.

How it is checked:
- the vectors of the reading of marks, and the scene vectors of `cards`;
- every state of the mockup in `tools/mockup/`;
- the stand of `xrepo` with the lesson walked through on an iPad and a phone, by the author;
- the lesson done by the author with a child before the module's release.
