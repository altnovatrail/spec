# The interactive lesson «A side in parts»

A brief, and its mockup, for the interactive lesson of the course "Olympiad Maths", grade 4, on the topic `lengths` of `olympiad-tasks-4`, "Lengths and perimeter". It carries on [lesson-3-lengths/](../lesson-3-lengths/README.md), "Hidden sides", with its kind and its six stages, and teaches grade 4's step: a side the task does not tell is said by the short sides of a part, so the way round one part tells the whole, and the whole tells the part. That a cut inside is no edge is grade 3's step: the lesson uses it, in its traps, and does not teach it again. By the rule of lessons each step is deterministic: the child taps sides, numbers and options, and the program draws the marks and gives the verdict on the device at once, with no AI, at «Проверить» or, for a single choice, at the tap; the pen draws on every step of Ключ, Развилка, Сам and Шкатулка, and no stroke is read. Where it differs from the documents, the documents win until a task changes them.

What a lesson on the sheet is, which marks a tap puts, which parts take them and how a step's marks are judged are the decision log's entries on the lesson on the sheet and on the taps of a lesson's step, and the format's check `marks`. What `dots` is — its scene, parts, moves, goals, panel and handles — is `widgets`' own architecture.

## The files

- `Main.dc.html` — the whole lesson, one component, with its props `device`, `ipad` or `phone`; `lang`, `en` (the default) or `ru`; and `at`, the place in the lesson it opens at: `riddle`, `riddle-picked`, `riddle-hint`, `stages`; for each step of Ключ, 1 to 6, `key-1`, `key-1-hint`, `key-1-wrong`, `key-1-right` and so on, and `key-6-trap`; `key-2-side`, a side tapped and waiting for its number, and `key-said`, a refusal of the widget; `fork`, `fork-hint`, `fork-trap`, `fork-over`, `fork-right`, `fork-2`, `fork-2-hint`, `fork-2-wrong`, `fork-2-trap`, `fork-2-right`; `solo`, `solo-wrong`, `solo-right`; `recog`, `recog-wrong`, `recog-right`; `box`, `box-hint`, `box-wrong`, `box-one-right`, `box-2`, `box-trap`, `box-right`, `box-why`, `box-card`; `end`, `end-stages`, `end-adult`. Its template is in `<x-dc>`; the lesson's data, its words in both languages, the judge of the check `marks` and the class `Component` are in the script after it.
- Eight boards, each importing `Main` at one place: in Russian `Klyuch-lovushka` (`key-6-trap`), `Razvilka` (`fork-trap`), `Sam` (`solo-wrong`) and `Konec-vzroslyy` (`end-adult`) on an iPad, `Phone-klyuch` (`key-2-wrong`) and `Phone-sam` (`solo-wrong`) at 390 × 844; in English `En-klyuch` (`key-2-right`) and `En-razvilka` (`fork-right`) on an iPad.
- **Two languages.** The lesson's words are English, the module's source, under `lang="en"`, and Russian as the module's translation would give them under `lang="ru"`; the interface's labels follow the same prop, by `app`'s own words, and so do the widget's refusals and the unit of a length. The mockup's own notes, «макет · …», stay Russian in both. The Russian gives no gender to the child or the tutor.
- The panel is the mockup's own drawing of `dots`, the figure where the kind lays it; the look `widgets` gives it is its own. A mouse is both the pen and the finger: a press that stays put over a part that takes a tap now is a tap, anything else a stroke; «нажать за ребёнка» plays a step's taps, wrong or right. The mockup draws neither «Пока не знаю» on the riddle nor the chip «Ловушка» over a step with no role; `app` gives both.

## The lesson

About 15 minutes, six stages, with a small story: Ravi cuts square cards into strips for a paper chain. The technique it gives is `side-in-parts`, "Say a side by its parts" («Собери сторону из частей»). The traps are the topic's mistakes: `inner-sides-counted`, the parts' perimeters added up or the whole's shared among them, beside `two-sides-only`, `stopped-early`, `area-for-perimeter` and `wrong-operation`. The class is `add-the-lengths`, "Tasks on the way round a figure" («Задачи на путь вокруг фигуры»), the ID and title of the younger grades with signals of its own. The title, "A side in parts", «Сторона по частям», is the lesson's own and has 17 characters in Russian.

| Stage | What the child does | How | What is checked | Kind | Evidence |
|---|---|---|---|---|---|
| 1 Загадка | the perimeter of a square cut into two strips, the way round one told | a tap on a number, or «Пока не знаю» | nothing | `dots`, plane figure | none |
| 2 Ключ | six steps on a square of three strips, from the way round one strip to the way round the square | a pick, a number said on each side, four taps on numbers | step 2 at «Проверить», the others at the tap | `dots`, plane figure | none |
| 3 Развилка | back from the square to a strip: chooses what to share the 72 among and sees the sides it counts; then the perimeter of one strip | a pick in the tutor's panel, then a tap on a number | the pick and the number, each at its tap | `dots`, plane figure | none |
| 4 Сам | four tasks of the topic; the mockup shows the first, the ball courts | the pen for the child's own work, and a tap for the answer | the answer, by the task's key | `dots`, plane figure | the tasks' attempts |
| 5 Узнай | which of three tasks is of today's class, without solving it | a tap on a task | the tap | `cards` | none |
| 6 Шкатулка | the riddle's square again: says the sides of a strip in short ones, taps the perimeter, then chooses why | a number said on each side, a tap on a number, a pick | the numbers at «Проверить», the rest at the tap | `dots`, plane figure | none |

**The figure.** Every scene is one plane figure of `dots` drawn to scale, `"scaled": true`: its corners in order clockwise, a corner on a straight stretch too where a cut ends; `inner`, the cuts, each by its two ends, drawn as the edge is; `part`, one of the equal strips, tinted, as the list of its sides in order round it. No length stands on it: the statement tells a perimeter alone, and that is the lesson's point. One word means one thing to the child: a strip's short side and long side; the square's side; a cut.

### Ключ

"Ravi cuts a square card into 3 equal strips. The perimeter of one strip is 56 cm. What is the perimeter of the square?" The figure: corners (0, 0), (4, 0), (8, 0), (12, 0), (12, 12), (8, 12), (4, 12), (0, 12); `inner-1` from (4, 0) to (4, 12), `inner-2` from (8, 0) to (8, 12); the part `["side-1", "inner-1", "side-7", "side-8"]`, the strip on the left.

| Step | Role | The child | Right | A wrong tap or state and the lesson's answer |
|---|---|---|---|---|
| 1 | Заметить | picks in the tutor's panel how many short sides make a long one, of 2, 3 and 4, which stand in one row; each option plays the move `measure` on `inner-1`, so the number stands on the cut | 3, "Yes, 3 lie along the top, and the long side is just as long." | 2: "Count along the top of the square: there are more short sides than 2."; 4, the square's sides counted: "The square has 4 sides. But how many short sides lie along just one of them?" |
| 2 | Проба | taps a side of the tinted strip, then its number in the row 1, 2, 3, 4, for the three sides left | the state `{"measured": [1, 3, 1, 3]}` | the view's own state, `{"measured": [null, 3, null, null]}`: «Лист пуст», "Tap a side of the tinted strip, then a number in the row."; the six states on the way there, each number said right and one or two sides with none: "Right so far. Give each side of the tinted strip its number."; any other: "A short side is 1. A long side is 3 short ones." |
| 3 | Вывод | taps how many short sides go round the strip, a single choice as steps 4 to 6 are | 8, "8 short sides go once all round the strip." | 4: "The strip has 4 sides, but a long one is 3 short sides."; 6: "That is the two long sides. Add the two short ones."; 12: "That is all round the square. Go round the tinted strip alone." |
| 4 | Проба | taps the length of a short side | 7, "56 ÷ 8 = 7. One short side is 7 cm." | 14, for 56 ÷ 4: "That is 56 shared among 4 sides. But the sides of the strip are not equal."; 28, for 56 ÷ 2: "That is half of the way round. How many short sides share the 56?"; 48, for 56 − 8: "Taking 8 away does not help: the 8 short sides share the 56 cm." |
| 5 | Вывод | taps the length of a side of the square | 21, "3 short sides of 7 cm: a side of the square is 21 cm." | 14: "That is 2 short sides. Count them along the top of the square."; 24: "24 is 3 times 8. But a short side is 7 cm long."; 28: "That is a long side and a short side together." |
| 6 | Запись | taps the perimeter of the square | 84, "84: the square has 4 sides of 21 cm. The cuts inside do not count." | 168 — the trap `inner-sides-counted`: "That is three strips of 56 cm. But the cuts are inside: they are not the edge of the square."; 42: "That is only two sides of the square. Go all the way round."; 441, for 21 × 21: "That many small squares cover the card. The perimeter goes round it." |

The scenes. All of Ключ lays one figure at one place, so nothing moves from step to step, and every one of its scenes plays `measure`, so the numbers 1, 3, 1, 3 stay on the sides to the end:

- `key`, steps 1 and 2: the row 1, 2, 3, 4; the goal `{"shorts": {}}`, its key 8, which the state of step 2 meets. Step 1 hides the row, `hidden: ["box"]`, which takes the panel's foot; step 2's view plays `{"measure": {"side": "inner-1", "shorts": 3}}`.
- `key_round`, step 3: the row 1, 4, 6, 8, 12, 3, the same goal and key. A scene that plays `measure` must hold in its row each number a side is, so the 1 and the 3 stand at its ends and the step hides them, `hidden: ["box-1", "box-3"]`: the four options stay in the middle.
- `key_short`, `key_side` and `key_square`, steps 4 to 6: the rows 7, 14, 28, 48; 14, 21, 24, 28; and 42, 84, 168, 441, each between a 1 and a 3 hidden so. They have no goal, as the kind takes no goal of a length beside `measure`; what a scene without `measure` proves of 56 is 7, 21 and 84.

Steps 3 to 6 say `others: ignored`: a ring round 8 stays from step 3 for the stage, on a number the later rows do not have. So no row holds the right number of a step before it: 7 is no option of step 5, nor 21 of step 6.

Step 1 is a pick and no ring in the row, for a ring round 3 would stay on the row of step 2, where 3 is a number to say.

### Развилка

"Ravi cuts another square card into 3 equal strips. This time the perimeter of the square is 72 cm. What is the perimeter of one strip?" Ключ's figure, the unit "cm", the row 24, 36, 48, 72; the operation `suppose`; the goal `{"perimeter": {"of": "part", "whole": 72}}`, its key 48. Two steps:

- "What do we share the 72 cm among: strips or short sides?", a fork of three, the row hidden, its options of 12 characters at most, which `app` lays in one row, so that a phone holds all three in sight after a wrong pick too; each option is the move `suppose` with the sides it counts, which the widget lays as a violet band along each:
  - "3 strips", «3 полоски», — the trap `inner-sides-counted`, the three sides of the strip that lie on the edge, `side-1`, `side-7`, `side-8`: "The 72 cm go only round the edge of the square. This strip has a side inside too, and nobody counted it.";
  - "12 sides", «12 сторон», (right), the edge, `side-1` to `side-8`: "Yes! 12 short sides go round the square, and 72 ÷ 12 = 6. One short side is 6 cm.";
  - "8 sides", «8 сторон», Ключ's number taken over, the strip's four sides: "8 short sides go round one strip. But 72 cm is the way round the whole square.";
- the perimeter of one strip, a single choice at the tap, the view laying the strip's four sides: 48 is right, "48: 8 short sides of 6 cm. One long side was hidden inside the square."; 24 — the trap: "That is 72 shared among 3 strips. But the 72 never counted the sides inside."; 36: "That is only the two long sides. Add the two short ones, 6 cm each."; 72: "That is the way round the square. Look at the tinted strip alone."

### Загадка and Шкатулка

"Ravi makes a paper chain. He cuts a square card into 2 equal strips. The perimeter of one strip is 42 cm. What is the perimeter of the square?" The figure: corners (0, 0), (6, 0), (12, 0), (12, 12), (6, 12), (0, 12); `inner-1` from (6, 0) to (6, 12); the part `["side-1", "inner-1", "side-5", "side-6"]`. In Загадка the row is 28, 42, 56, 84, the move `choose`, the goal `{"perimeter": {"part": 42}}`, its key 56; nothing is judged. Шкатулка has two scenes on the same figure, laid at one place:

- `box`, step 1: each side of the strip said in short ones, the row 1, 2, 3, the goal `{"shorts": {}}`, its key 6: the state `{"measured": [1, 2, 1, 2]}`, "1 and 2, 1 and 2: 6 short sides go round the strip."; the view's own, four times `null`: «Лист пуст» with Ключ's words; the fourteen states on the way there: Ключ's "Right so far …"; any other: "A short side is 1. Look along the top: how many short sides make a long one?";
- `box_square`, step 2: the row 1, 28, 42, 56, 84, 2, its 1 and 2 hidden, no goal, a single choice: 56 is right, "56: 8 short sides of 7 cm."; 84 — the trap `inner-sides-counted`: "That is two strips of 42 cm. But the cut is inside: it is not the edge of the square."; 42: "That is the way round one strip. The square is larger."; 28: "That is only two sides of the square. Go all the way round.";
- then why, a fork of four words with no move: "Two strips go round 42 and 42." — "That makes 84: it counts the cut twice, and the cut is not on the edge."; "The square is 8 short sides of 7 cm." (right) — "That’s it — say every side in short sides, then go round the edge."; "I guessed." — "A guess is a start! Check it: say each side in short sides."; "My grown-up knows why already", «Взрослый уже знает почему», right as the second.

Then the card of the technique: the module's title and description of `side-in-parts`, and the example the mockup shows, the square of three strips. The button «Положить в шкатулку» stands on this last step alone.

### Сам

Four tasks of `tasks/`, each the twin of a task of the pool with every text and field of it, on a scene of `dots` with no row and no move, its answer a `choice` of the task's five numbers in the task's own order:

| Place | Task | The twin of | Key | The scene |
|---|---|---|---|---|
| 1 | `lengths-dots-run-round-four-courts`, which the mockup shows | the reference task `lengths-run-round-four-courts`, difficulty 1, four equal tiles in a rectangle | 320, the third of five | corners (0, 0), (5, 0), (10, 0), (10, 3), (10, 6), (5, 6), (0, 6), (0, 3); four cuts to the middle (5, 3), from the top, the right, the foot and the left; the part `["side-1", "inner-1", "inner-4", "side-8"]`; "m"; the goal `{"perimeter": {"part": 160}}` |
| 2 | `lengths-dots-fence-round-flower-bed` | the pool task `lengths-fence-round-flower-bed`, difficulty 2, a rectangle with a place for a bench cut in one side | 62, the fourth of five | corners (0, 0), (18, 0), (18, 10), (0, 10), (0, 7), (3, 7), (3, 3), (0, 3); "10 m" on `side-2`, "18 m" on `side-3`, one tick on `side-5` and `side-7`, "3 m" on `side-7`; the goal `{"perimeter": {}}` |
| 3 | `lengths-dots-walk-round-school-hall` | the pool task `lengths-walk-round-school-hall`, difficulty 3, a rectangle with a notch in each of two sides | 98, the first of five | corners (0, 0), (9, 0), (9, 4), (15, 4), (15, 0), (24, 0), (24, 16), (0, 16), (0, 11), (5, 11), (5, 6), (0, 6); "16 m" on `side-6`, "24 m" on `side-7`, one tick on `side-2` and `side-4` with "4 m" on the first, two ticks on `side-9` and `side-11` with "5 m" on the first; the goal `{"perimeter": {}}` |
| 4 | `lengths-dots-six-mats-square-carpet` | the reference task `lengths-six-mats-square-carpet`, difficulty 4, a square of six equal tiles | 720, the second of five | corners round a square of 6 by 6 at every 2 across and at 3 down; seven cuts to and between (2, 3) and (4, 3); the part `["side-1", "inner-1", "inner-3", "side-10"]`; "cm"; the goal `{"perimeter": {"part": 300}}` |

All four have passed their gates; should a text of the pool change after all, its scene, key and place are read again. They carry the lesson's step to a figure of unlike sides: a wall with no number is told by the walls across from it. If either falls, its place wants a task of the same difficulty on one plane figure with square corners — a notch, a stair or a joined rectangle —, its answer not where another of the four has it.

The solver of `dots` proves each key above, and the proof is the option itself, so `option_keys` maps each option to its own number. The right answer stands third, fourth, first and second: no place repeats and none is the last. The strip asked from the square, the first idea of the map's row, is not among the four: Развилка does it, and a square of three strips would be a scene of the lesson's own. The mockup shows a wrong answer with `app`'s «Пока нет» and «Убран ответ» over the option struck out, the trap's words and the ladder's next rung; the first two rungs are the task's leading question and simpler case, its third the mockup's. The Russian of the courts is the mockup's until the pool is translated. The English leak phrases of the four tasks — "320 m", "62 m", "98 m", "720 cm", and their numbers in words — stand in no text of the lesson.

The other three reference tasks do not fit the kind: a cable car's line and a sheet before and after its fold are no plane figure, and a rectangle of six unlike squares is off by the map.

### Узнай

Three cards of `cards`, the class in the middle: "A rug is 6 m long and 4 m wide. How many squares of 1 m does it cover?" — "That one counts the squares a rug covers — it is Area."; "A square garden is cut into 5 equal beds. The perimeter of one bed is 48 m. How long is the fence round the garden?" — the class, "Yes! Equal parts make a square, and the question goes from the way round one bed to the way round them all."; "Lamps stand every 5 m along a road of 60 m, at both ends too. How many lamps are there?" — "That one counts the gaps between lamps — it is Posts and gaps." The values of the sign are the module's topics "Area" («Площадь») and "Posts and gaps" («Столбы и промежутки») and this class; when those two lessons stand, their real titles are looked up in `lessons/`. The tap on the class shows its signs under «Как узнать: Tasks on the way round a figure»: a square or a rectangle cut into equal parts; the perimeter of one part, or of the whole; a side you need has no number, which holds for the notched figures of Сам too; how long is the edge, the fence, the ribbon?

One card is the class and not two, as the map has it for every row: a card is judged at each tap, and the first of two right ones would read «Пока нет». Three cards also stand side by side on a phone.

### The numbers

They are the map's: 42 and 56 for two strips, 56 and 84 for three, 72 and 48 back. By hand: a strip of three is 1 + 3 + 1 + 3 = 8 short sides, 56 ÷ 8 = 7, 3 × 7 = 21, 4 × 21 = 84; back, 72 ÷ 12 = 6, 8 × 6 = 48; a strip of two is 6 short sides, 42 ÷ 6 = 7, and the square 8 of them, 56. None is a number of the topic's idea or of a reference task: the idea cuts a square into three strips of 24 with 36 round it and into four of 60 with 96, and the simpler case of the carpet two cards of 18 with 24. None is the key of a pool task as the pool stands. One of them, `lengths-card-into-three-bookmarks`, asks Развилка's question of a sheet twice as large, 96 for a strip: it stays in the pool, the lesson's step with other numbers, and is no task of Сам. The pool may change yet, and is compared with these numbers again before the lesson is written. The 56 of the riddle's answer is also what Ключ tells of its strip; nothing says there that it answers the riddle.

## The mechanics, beyond the grade 3 lesson

The sheet, the tool bar, «Проверить», the verdicts and their rings, the tutor's panel, the stages' pop-over with «Для взрослого» at its foot, the end and the phone's layout are the grade 3 lesson's, unchanged. What differs:

- **A number said on a side.** Each side of the tinted strip has a place on its middle, 24 by 24 on a phone and 32 on an iPad, dashed while it is empty. A tap on the side or its place chooses it, a tap on a number of the row writes it there; another number takes its place, and the very same lets it go. The widget refuses a number with no side before it, "First tap a side, then a number.", and a side the strip has not, "Tap a side of the tinted part."; its line for that lies at the panel's foot from step 2 to step 6, so nothing moves.
- **Who takes a tap.** Step 2 of Ключ and step 1 of Шкатулка wait on the widget's moves, and so does the riddle; steps 3 to 6 of Ключ, step 2 of Развилка and step 2 of Шкатулка on marks, a ring round a number, and the widget gets none; step 1 of Ключ and of Развилка on a pick in the tutor's panel.
- **What a step hides.** The row whole on step 1 of Ключ and step 1 of Развилка: it lies at the panel's foot, so no part shown moves when it comes. In the rows of Ключ's steps 3 to 6 and of Шкатулка's step 2, the two numbers of short sides at the ends.
- **Hints.** «Подсказка» gives the step's leading question once and shows a part by `highlight`, never the answer: the riddle `inner-1`, "This line is a cut. Is it on the edge of the square?"; Ключ's steps `side-1` to `side-3`, `side-8`, `part`, `side-1`, `side-4` and `side-4`; Развилка's `inner-1` twice; Шкатулка's `side-1` with `side-2`, then `side-1`. The words are in the mockup's steps.
- **The phone**, 390 × 844: the sheet 306 wide beside the tool bar, the panel 298; the figure 130 by 130, 25 from the panel's top in Ключ and Шкатулка and 55 in Загадка and Развилка, where the kind keeps the room of the lengths a tutor may show; the panel with its row 251 high at most, so that the sides and the numbers stand in sight together. The instruction of every step on the figure is one line in both languages, so the panel keeps its place from step to step; the three options of Ключ's step 1 and of Развилка's lie in sight in one row, and the four reasons of Шкатулка begin in sight and scroll to the last. A verdict, a hint or the words of an option take the place of the lesson's opening words, and in Шкатулка the question why that of «Верно». Every target is 24 by 24 or more; the middles of a strip's two long sides are 43 apart.

## What this lesson needs that is not there yet

- **For Сам, in `widgets`: a perimeter told, written on the figure.** The pool's tasks say "P is the perimeter of one court", and only their picture tells how much; `dots` holds the number in its goal and draws it nowhere. A member of `plane` for the part, as `"told": true`, writes "P = 160 m" in the middle of the part, on two lines where one is too wide, as the mockup draws it: the part of the courts is 99 by 59 on a phone and that of the mats 60 by 90, so both hold it, and a part that holds neither form is refused. Without it the twin's sentence would have to become "The perimeter of one court is 160 metres.", another text that goes through the gates of a task anew.
- **For Сам, in `modules`: the two tasks of the pool**, in the topic's file with their gates passed, and the Russian of all four, whose leak phrases are compared with the lesson's.
- **Vectors of `dots`** for the lesson's scenes: those of the riddle, `key`, the fork and the courts' form stand as `lengths-4-riddle`, `lengths-4-key`, `lengths-4-fork` and `lengths-4-four-tiles`, with rows and lengths of their own; `key_round`, `key_short`, `key_side`, `key_square`, `box`, `box_square` and the four of Сам are new. All of them read, and the keys here are proven, by the kind as it stands.
- **Wanted, not needed: a goal of a length beside `measure`.** Then the scenes of steps 4 to 6 would carry the keys 7, 21 and 84 for `modules`' gate to prove, where the vectors `lengths-4-key-short` and `lengths-4-key-round` prove 7 and 84 now. It costs a rule of what the scene's numbers answer, and changes nothing the child sees; a row of `widgets`' `run/DEBT.md` if it is put off.
- **`canvas`, `app`, `api`, `tutor` and the format**: nothing new.

## Where the work falls

- **`widgets`**: the perimeter told on the figure and the vectors above.
- **`modules`**: `lessons/lengths.yaml` of `olympiad-tasks-4`, the class `add-the-lengths` in grade 4's words, the four tasks of Сам and the Russian of all.
- **To look at in the lesson itself**, on a phone: the last of the four reasons of Шкатулка lie under the edge of the tutor's panel and come by scrolling; the widget's refusal in Russian, «Сначала нажми на сторону, потом на число.», takes two lines; the open answer list of Сам covers the foot of the sheet.

## The adult's card

It opens from «Для взрослого» at the foot of the lesson's stages, at every stage and on the end, with no PIN; on the end the stages are a list with no action.

- **Today's idea**: no length of a side is told, only the way round one part. A long side can be said in short ones: in a square cut into 3 equal strips it is 3 short sides. Then the way round the strip is 8 short sides and the way round the square 12, so one perimeter tells the other.
- **How to draw it on paper**: draw the square with its strips and write on each side how many short sides it is; add the numbers round one strip, 1 + 3 + 1 + 3 = 8.
- **Spot such a task**: the class's signals, as Узнай shows them.
- **Ask, don't tell**: "Which sides lie across from the long one?", "How many short sides is this side?", "How many short sides go all the way round?", "Is this line on the edge of the square?".
- **Mistakes and what to say**: adds up whole strips — "Is the cut on the edge of the square?"; shares the square's perimeter among the strips — "Which side of the strip did the 72 leave out?"; takes one long and one short side for the whole way — "Have you come back to where you began?"; gives a side for the perimeter — "What does the question ask for?".
- **Please don't**: say how many short sides the long one is; write the numbers on the sides for the child; give a rule with letters.
- **A game, five minutes, no screen**: fold a square sheet into 4 equal strips. Each of you guesses how many short sides go round one strip and how many go round the open sheet. Then check with the short side of a strip: 10 and 16.
- **How to praise**: the way, not the answer — "You found the long side with no ruler."
