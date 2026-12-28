# The interactive lesson «Once in every row», grade 3

A brief, and its mockup, for the interactive lesson of the course "Olympiad Maths", grade 3, on the topic `rows-and-columns` of `olympiad-tasks-3`, "Once in every row". Grade 2 has no lesson of the topic. This one carries on grade 1's, [lesson-rows-and-columns/](../lesson-rows-and-columns/README.md), with its kind, a square to fill on the flat panel, and takes its shell from [lesson-2-pieces/](../lesson-2-pieces/README.md). It teaches grade 3's step: begin where only one can go, seldom at the "?", and read a clue that is no number, a frame's sum, which tells which numbers stand in it while a line that crosses it tells where. By the rule of lessons each step is deterministic: the child taps, and the program draws the marks and gives the verdict on the device at once, with no AI; the pen draws on every step but the riddle, and no stroke is read. Which topic stands on which kind is [the map of the lessons of grade 3](../course/lessons-grade-3.md). Where this brief differs from the documents, the documents win until a task changes them.

What a lesson on the sheet is, which marks a tap puts, which parts take them and how a step's marks and states are judged are the decision log's entries on the lesson on the sheet, on the taps of a lesson's step and on a step of words, a state of the kind and the marks that stay, and the format's check `marks`. What `cells` is — its scene, parts, moves, goals, panel and handles — is `widgets`' own architecture.

## The files

- `Main.dc.html` — the whole lesson, one component, with its props `device`, `ipad` or `phone`; `lang`, `en` (the default) or `ru`; and `at`, the place in the lesson it opens at: `riddle`, `riddle-picked`, `stages`, `key-1`, `key-1-hint`, `key-1-wrong`, `key-1-trap`, `key-1-right`, `key-2`, `key-2-hint`, `key-2-wrong`, `key-2-trap`, `key-2-right`, `key-3`, `key-3-hint`, `key-3-trap`, `key-3-right`, `key-4`, `key-4-hint`, `key-4-half`, `key-4-trap`, `key-4-right`, `fork`, `fork-trap`, `fork-either`, `fork-right`, `fork-2`, `fork-2-trap`, `fork-2-right`, `solo`, `solo-wrong`, `solo-right`, `recog`, `recog-right`, `box`, `box-trap`, `box-2`, `box-2-trap`, `box-right`, `box-card`, `end`, `end-adult`. Its template is in `<x-dc>`; the scenes, the lesson's words in both languages, the checks, the judge of the check `marks`, the panel's geometry and the class `Component` are in the script after it.
- Eight boards, each importing `Main` at one place: in Russian `Klyuch-lovushka` (`key-3-trap`), `Razvilka` (`fork-trap`), `Sam` (`solo-wrong`) and `Konec-vzroslyy` (`end-adult`) on an iPad, `Phone-klyuch` (`key-3-trap`) and `Phone-sam` (`solo`) at 390 × 844; in English `En-klyuch` (`key-2-trap`) and `En-razvilka` (`fork-either`) on an iPad.
- **Two languages.** The lesson's words are English, the module's source, under `lang="en"`, and Russian as the module's translation would give them under `lang="ru"`: a row «строка», a column «столбец», a dashed frame «пунктирная рамка», a place «место», never «клетка»; a twin of Сам keeps its pool task's Russian, which calls the places of a frame «клетки». The title is «По разу в ряду», the technique «Начни там, где подходит одно». The interface's labels follow the same prop; the mockup's own notes, «макет · …», stay Russian in both. The Russian gives no gender to the child or the tutor.
- The texts are the mockup's, and the module took them: the lines, the instructions, the words at «Верно» and for each mistake are `lessons/rows-and-columns.yaml`'s. It words one otherwise, "Only 3 can go here." for "Only 3 is left.", as "3 is left" gives away a task of the pool, and its Russian writes a number by its digit, «число 3» for «тройка». The trick card's title and description are the module's technique catalog's; it has no example, whose numbers would be keys of the module's tasks, and the mockup's stands in the adult's card.
- The panel is the mockup's own drawing of `cells`; the look `widgets` lays is its own, and its sizes are below. A mouse is both the pen and the finger: a press that stays put over a part that takes a tap now is a tap, anything else a stroke; «нажать за ребёнка» plays a step's taps, wrong or right. The mockup does not draw «Пока не знаю» on the riddle; `app` gives it.

## The lesson

About 15 minutes, six stages, with a small story at both ends: Nora lays a mosaic of stars, circles, hearts and triangles. The technique it gives is `start-where-one-fits`, "Start where only one fits": find a place where only one thing can still go, and fill it; then look again, now another place has only one. The class is `fill-by-rows-and-columns`, with a title and signals of grade 3's own. The traps are the topic's mistakes: `half-checked` (a number that fits the row and not the column, or the sum and not the row), beside `stopped-early` (begins at the "?" and stops there) and `ignored-condition` (puts one number twice in a row).

| Stage | What the child does | How | What is checked | Kind | Evidence |
|---|---|---|---|---|---|
| 1 Загадка | which shape goes at the "?" of the mosaic | taps the "?", then a shape, or «Пока не знаю» | nothing | `cells` | none |
| 2 Ключ | four steps on one square of numbers with a frame of a sum, the rings and the numbers put staying from step to step | a pick in the tutor's panel; a tap on a place; a tap on a number; at step 4 numbers put on places | steps 1 to 3 at the pick or the tap, step 4 at «Проверить» | `cells` | none |
| 3 Развилка | another square, its frame on end: which of its two numbers is on top, played on the square; then the number at the "?" | a pick in the tutor's panel, then a tap on a number | the pick and the tap, with no score | `cells` | none |
| 4 Сам | four tasks of the topic; the mockup shows the third, the magnet board | taps that fill places and the pen, both for the child's own work, and a tap for the answer | the answer, by the task's key | `cells` | the tasks' attempts |
| 5 Узнай | which of three tasks is of today's class, without solving it | a tap on a task | the tap | `cards` | none |
| 6 Шкатулка | the mosaic again: the place where only one shape can go, then the shape at the "?", then why | taps, then an option | at the tap | `cells` | none |

**Ключ**, on "Each row and each column has the numbers 1 to 4 once. The frame adds up to 6. Which number goes at the question mark?" The square, `·` an empty place, B1 and B2 in the frame `f1` of 6, the "?" at C4:

| | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| A | · | · | 2 | 1 |
| B | · | · | 1 | · |
| C | 1 | · | 4 | ? |
| D | · | 1 | 3 | · |

It has one filling, 3 4 2 1, 4 2 1 3, 1 3 4 2, 2 1 3 4, and the key is 2. At the start B4 alone has one candidate, a number its row, its column and the frame leave it, 3, and only through the frame: without its sum the square has four fillings, and the "?" takes 2 or 3. A longer look finds two more places sure — a 3 of the first column fits A1 alone, a 4 of the last D4 alone —, and no square of this form is without such a place. So step 2 asks where the row and the column leave one number, and its words for a wrong place say what they leave: never that a second number can go there.

| Step | Role | The child | Right | A wrong pick, tap or state and the lesson's answer |
|---|---|---|---|---|
| 1 | Заметить | "The dashed frame holds two places of one row. Which two numbers in it make 6?" Picks one of three in the tutor's panel | "2 and 4", the third: "Yes! 2 and 4 make 6. Which of them is first, we do not know yet." | "1 and 5": "1 and 5 make 6, but there is no 5 here: only 1, 2, 3 and 4."; "3 and 3", the trap `ignored-condition`: "3 and 3 make 6, but both places are in one row. Can a row have 3 twice?" |
| 2 | Проба | "So the frame takes 2 and 4. Do not begin at the ?. Where do the row and the column leave only one number?" A single choice of the nine empty places, its ring the program's | a ring on B4: "Yes! This row has a 1, and the frame takes 2 and 4. Only 3 can go here." | C4, the "?", the trap `stopped-early`: "2 or 3 can still go at the ?. Do not stop here: where can only one number go?"; B1 or B2: "The frame takes 2 and 4, but it does not say which is first. Look beside it."; A1 or A2: "Its row and its column still leave two numbers there: 3 or 4. Where do they leave only one?"; C2 the same with 2 or 3; D1 or D4 with 2 or 4 |
| 3 | Вывод | "The 3 is in. Now look at the ? again: along its row, then up its column. Which number goes there?" The view puts 3 on B4; a single choice of the row of options | a ring on `box-two`: "2! The row has 1 and 4, and the column has 1 and the new 3." | `box-three`, the trap `half-checked`: "3 fits the row. Now look up the column: the new 3 stands right above."; `box-one`: "The row begins with a 1 already."; `box-four`: "The row has a 4 already, right beside the ?." |
| 4 | Запись | "Now fill the whole square, as you would in your notebook. Each new number opens the next place." The view puts 3 on B4 and 2 on C4; the child fills the seven places left | the state `"filled": {"A1": "three", "A2": "four", "B1": "four", "B2": "two", "B4": "three", "C2": "three", "C4": "two", "D1": "two", "D4": "four"}`: "Each row and each column has 1, 2, 3 and 4 once, and the frame makes 6." | B4 and C4 alone, the step's own start: «Лист пуст», "Tap an empty place, then a number below the square.", no mistake counted; the whole square with the frame turned round, 2 on B1 and 4 on B2, the trap `half-checked`: "The frame makes 6. But look down the first column: 2 is there twice."; otherwise: "Each row and each column needs 1, 2, 3 and 4 once. Is a place still empty, or a number there twice?" |

- Steps 1 and 2 hide the row of options, `"hidden": ["box"]`, as nothing is put yet; the square stands where it stood when the row comes.
- The ring on B4 stands on steps 3 and 4 and the ring on `box-two` on step 4, so step 3 expects the first again; the ring round the 2 says nothing of what step 4 puts next. The fills of steps 3 and 4 are moves of their views, so a child who comes by the stages' list finds them there.
- At step 4 one place opens after another, D4 4, C2 3, D1 2, B1 4, B2 2, A1 3, A2 4; the child may take them in any order. Another number put on a place replaces the one there.

**Why the square is filled last.** Step 3 asks the number at the "?" and step 4 the whole square, rather than a state of two places filled first: a state of a step has to meet the scene's goal `latin`, a half-filled square does not, and the flat panel has no move that takes a number off again, so a child with one number too many could not come back to a half-way state. The place that is filled at step 2 is played by step 3's view.

**Загадка and Шкатулка** stand on the mosaic, a square of four shapes, "Each row and each column of the mosaic has a star, a circle, a heart and a triangle. Which shape goes at the question mark?":

| | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| A | · | heart | star | ? |
| B | · | · | · | · |
| C | · | · | · | star |
| D | heart | star | circle | · |

At the "?" a circle or a triangle can go; the row and the column leave one shape at D4 alone, the triangle, and then the circle at the "?". The longer look finds B1, the fourth star, and the hearts of B4 and C3 as well, so the words here too speak of the row and the column. The options are star, circle, heart, triangle.

- Загадка: a shape put on the "?" is the guess, and `app` keeps it, "You chose the triangle. Now let's find out together."
- Шкатулка, step 1, a single choice of the ten empty places with the row of options hidden: D4, right: "Yes! This row has a heart, a star and a circle. Only the triangle is left."; A4, the "?", the trap `stopped-early`: "A circle or a triangle can still go at the ?. Begin where only one can go."; A1, B2, C1 or C2: "Its row and its column still leave two shapes there: a circle or a triangle."; B3 or C3: the same with a heart or a triangle; B1 or B4: "Its row and its column still leave three shapes there. Look for a line with one empty place."
- Шкатулка, step 2, the view puts the triangle on D4; a single choice of the row of options: the circle, right: "The circle! The row has a heart and a star, and the column has the new triangle."; the triangle, the trap `half-checked`: "The triangle fits the row. Now look down the column: the new triangle is at the bottom."; the star: "The row has a star already."; the heart: "The row has a heart already."
- Step 3, why the circle, a fork of four, its view with the triangle and the circle in their places: "Its row has room for a circle" — "The row has room for a triangle too. What ruled the triangle out?"; "I began where only one shape could go", right: "That's it — one sure place opens the next."; "The square has few circles" — "How many there are does not decide. Which line of the ? got a new shape?"; "My grown-up knows why already", right as the second.

**Развилка**, a square whose frame `f1` of 7 stands on end, C3 and D3, the "?" at C1: "Each row and each column has the numbers 1 to 4 once. The frame adds up to 7. Which number goes at the question mark?"

| | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| A | · | 4 | · | · |
| B | · | · | · | 4 |
| C | ? | 3 | · | 2 |
| D | · | · | · | · |

Its one filling is 2 4 1 3, 3 1 2 4, 1 3 4 2, 4 2 3 1, the key 1. Step 1, "7 is 3 and 4. This frame stands on end: one place is above the other. Which number is on top?", hides the row of options and gives three options in the tutor's panel, the right one second:

| Option | Move | Words |
|---|---|---|
| 3 on top, 4 below | `fill {"at": "C3", "thing": "three"}` | the trap `half-checked`, the chip «Ловушка»: "The sum is right. Now look along the row: a 3 stands right beside the new one." |
| 4 on top, 3 below | `fill {"at": "C3", "thing": "four"}` | right: "Yes! The row has a 3 already, so 4 is on top and 3 goes below." |
| Either way: both make 7 | none | `one-clue-only`: "The sum lets both. But a row crosses the frame: does it let both?" |

An option plays one move, so the top number alone is put, and the next pick replaces it. Step 2, whose view puts 4 on C3 and 3 on D3, "The frame is filled: 4 on top, 3 below. Which number goes at the ? now?", is a single choice of the row of options: 1, right: "1! The row has 3, 4 and 2 now, so only 1 is left."; 4, the trap `half-checked`: "4 fits the column. But the frame has put a 4 in this row."; 3: "The row has a 3 already, right beside the ?."; 2: "The row has a 2 already, at its end." A fork has no score, and a pick that is not right leaves the step open.

**Сам**, four twins of tasks of the topic, each with a `choice` slot, of the class `fill-by-rows-and-columns`; the statements, traps, solutions and phrases of leaks are the pool's:

| Twin | Of | What it asks | Scene | Key |
|---|---|---|---|---|
| `rows-and-columns-cells-toy-car-park` | `rows-and-columns-toy-car-park` | a square of four toys, five given; the bottom row opens the "?" | the things bicycle, bus, car and tractor, by name, as its options stand too | the bicycle |
| `rows-and-columns-cells-pool-lockers` | `rows-and-columns-pool-lockers` | a square of numbers, six given; the row below opens the "?" | the numbers 1 to 4 | 3 |
| `rows-and-columns-cells-magnet-board` | `rows-and-columns-magnet-board` | four given and a frame of three places, B4, C4 and D4, that makes 7; the place it leaves out opens the rest | the same, one frame | 1 |
| `rows-and-columns-cells-number-quilt` | `rows-and-columns-number-quilt` | two given and three frames of two places, 4, 5 and 5 | the same, three frames | 3 |

All four fill in the same way, `fill` with the four things as the row of options, the goal `latin`, and an option that says it cannot be told, the last. The kind's solver proves them, and the right option stands first, third, first and third. What the map names beside them — thick lines for blocks of 2 by 2, signs < and > between places — is a debt row of `widgets` still, and the lesson does not wait for it: a second and a third frame stand in their place. Towers seen from the edge and two places asked together stay off, as in the map.

**Узнай**, three cards of `cards`: "Three friends have a red, a blue and a yellow kite. Whose is the red one?" — "That one matches friends with their things — it is Who has what."; "Numbers 1 to 5 stand in a cross. Both lines add up to 9. What is in the middle?" — "There the lines have the same sum, and a number stands only once — it is Number figures."; "Each row and column has a cup, a jug, a bowl and a spoon once. Which one is missing?", right, the third. The signs of the class: a square of places, some of them empty; "each row and each column has … once"; a dashed frame with its sum; which goes at the question mark.

## The mechanics, beyond grade 1's lesson

The sheet, the tool bar, the verdicts and their rings, the tutor's panel, the stages' pop-over with «Для взрослого» at its foot and the end are grade 2's lesson of pieces', unchanged; the flat panel of `cells` with a square, its row of options and its fill by two taps, a place and then a thing, is grade 1's lesson of the topic. What differs:

- **Four by four, with numbers and a frame.** A number is a card of the kind, `{"card": 3}`; the frame is dashed round its places, its sum on a pill in the first one's corner. Grade 1's pointing, a row and a column ringed whole and their things crossed out, is gone: the child looks along both lines without marks.
- **Candidates are not shown**, on the sheet or by a move: the lesson asks the child to see that a place takes one number, and the words name what still fits a wrong place.
- **Hints.** «Подсказка» gives the step's leading question once and shows parts by `highlight`, never the answer: Загадка A4, "Two shapes still fit at the ?. Is there another place where only one fits?"; Ключ step 1 `frame-f1`, "Which two different numbers from 1 to 4 make 6?"; step 2 `row-B`, "This row has a 1, and the frame takes 2 and 4. What is left?"; step 3 `row-C` and `column-4`, "Point along the row, then up the column. Which number is in neither?"; step 4 `column-4`, "Which line has only one empty place now? Begin there."; Развилка step 1 `row-C`, "The top place of the frame is in the row of the ?. What does that row have already?", and step 2 `row-C`, "Read along the row of the ?. What does it have now?"; Сам `frame-f1`, "Trick: Start where only one fits — is there a place that the frame leaves out?"; Шкатулка step 1 A4, "Two shapes still fit at the ?. Look for a line with only one empty place.", and step 2 `row-A` and `column-4`, "Look along the row, then down the column: something new stands there."
- **Short statements and instructions of one line on a phone**, so that the whole square and its row of options stand in sight together: "Choose the pair in the tutor's panel.", "Tap the place where only one can go.", "Tap the number for the ?.", "Tap an empty place, then a number."
- **The sizes.** The kind lays the mockup's cells for a square of four whose scene shows no candidates, as all of this lesson's; a scene that shows them keeps 64 and 96, as three small things need the room. The cell and the panel's height in pixels, with the row of options and without it:

| | Phone, 298 wide | iPad, 630 wide |
|---|---|---|
| a square of four | 48, 256 and 206 high | 80, 398 and 346 high |
| the same with candidates | 64 | 96 |

An option is 46 by 40 on both; every target is over 24 by 24.

## What this lesson needs that is not there yet

The lesson is built: in `widgets` the square of four and the scenes, the vectors `rows-and-columns-3-riddle`, whose scene the last stage has too, `rows-and-columns-3-key`, `rows-and-columns-3-fork` and the four of Сам by the names of their pool tasks; in `modules` the lesson `lessons/rows-and-columns.yaml` of `olympiad-tasks-3`, its four tasks `rows-and-columns-cells-*`, the class `fill-by-rows-and-columns` and their Russian. What is left:

1. **Wishes, not needs** (`widgets`): a ring round the line that a wrong fill breaks; the kind says nothing of a line with a number twice, so the words name the line. The flat panel has no move that empties a place; the lesson does without it.
2. **To look at in `app`**: on an iPad the answers of the magnet board, once opened, lie over the row of numbers, longest in Russian, six lines. On a phone the magnet board's statement leaves room for two rows of the square, and the child scrolls the sheet to the rest; and at step 1 of the Key and of the fork the options stand in the tutor's panel under its line, and on a phone the child scrolls the panel to them, as in every fork.

## Where the work falls

`modules` and `widgets`, as above; `spec` has nothing beyond this brief and its mockup, and `app`, `api`, `canvas` and `tutor` nothing.

## The adult's card

- **Today's idea**: begin where only one can go, which is seldom at the question mark. Fill that place and look again: it opens the next. A frame's sum tells which numbers stand in it; a line that crosses the frame tells where each one stands.
- **Draw it**: draw the square; beside the frame write its two numbers; ring the place where only one number can go, write it in, then look along its row and its column again. The drawing: "6 = 2 + 4 → 1, 2, 4 → 3 → ? = 2", the 3 ringed; the module tells it in words.
- **Spot such a task**: a square with empty places; "each row and each column has … once"; a dashed frame with a small sum.
- **Ask, don't tell**: "Is there a place where only one can go?"; "Which two numbers make this sum in one row?"; "What did the new number change?"
- **Mistakes, and what to say**: checks the row and forgets the column — "It fits the row. And the column?"; puts 3 and 3 in a frame of 6 — "Can one row have 3 twice?"; says it cannot be told — "Not here yet. Is there another place where it can?"; takes the sum alone — "Which line crosses the frame? What does it say?"
- **Please don't**: point at the place to begin; let the child guess and rub out; say the number at the question mark.
- **A game for 5 minutes, no screen**: draw a square of 4 by 4 and take four each of four small things, buttons, beans, coins, paper clips; take turns to put one down, with no row and no column holding the same thing twice. Who gets stuck first?
- **How to praise**: the way, not the answer — "You began where only one could go."
