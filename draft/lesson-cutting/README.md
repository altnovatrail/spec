# The interactive lesson «Cut into parts»

A brief of 2026-12-05 for an interactive lesson of the course "Olympiad tasks", grade 1: the topic `cutting` of `olympiad-tasks-1`, "Cut into parts". It follows the lessons of [interactive-lesson/](../interactive-lesson/README.md) and [lesson-patterns/](../lesson-patterns/README.md) in their shape — six stages on the sheet, the reasoning drawn with the pen and read on «Проверить» by a program on the device, a single choice tapped, every complex component one panel of a standard widget kind —, and stands on the flat panel of `cells` that the brief of `positions`, [lesson-positions/](../lesson-positions/README.md), sets out, and on the move that lays one figure on another that the brief of `pieces`, [lesson-pieces/](../lesson-pieces/README.md), asks for: here a bar to share, its cuts to choose among, and the cut made on the sheet.

What a lesson on the sheet is, in any kind, is the decision log's entry on the lesson on the sheet; what every widget kind must give a lesson is the entry on `widgets`. This brief says what this lesson needs beyond them and those two briefs, and names each thing the kind, the reading of marks or the format do not have yet.

## The files

This README is the brief. The lesson's mockup is made at its planning, once the panel of `cells` is drawn from it; where either differs from the documents, the documents win until a task changes them.

## The lesson

About 15 minutes, six stages, Pip leading with a small story: Pip shares a cake and a chocolate bar with its friend Mo, fairly — the same shape for each, and a cherry or a nut on each part. The words of the lesson are English, the module's language; the interface is Russian, as `app` is. The technique it gives is `count-in-order`, "Count in order", of the module's technique catalog: count the squares of each part row by row first, then check the shape, then what lies on each part. The traps are the topic's mistakes — `half-checked`, `wrong-shape`, `turned-is-different`, `off-by-one`, `judged-by-look`, `ignored-condition`.

| Stage | What the child does | How | What is checked | Kind | Evidence |
|---|---|---|---|---|---|
| 1 Загадка | which of three cuts shares Pip's cake fairly, a cherry on each part | a tap on a cut, or «Пока не знаю» | nothing | `cells` | none |
| 2 Ключ | four steps on one bar and four cuts, the marks staying from step to step | pen; step 4 taps | each step, on «Проверить» | `cells` | none |
| 3 Развилка | on a mat cut into three parts, chooses which part to lay on A, sees each laid in its best turn, then circles the part like A | a tap on an option, then pen | the circle, on «Проверить» | `cells` | none |
| 4 Сам | three or four tasks of the topic; the brief names "which way of breaking the arch biscuit is right" | pen and taps for the work, a tap for the answer | the answer, by the task's key | `cells` | the tasks' attempts |
| 5 Узнай | which of three tasks is of today's class, without solving it | a tap on a task | the tap | `cards` | none |
| 6 Шкатулка | back to the riddle's cake: crosses out the cuts that fail, circles the fair one, then chooses why | pen, then a tap | the marks, on «Проверить» | `cells` | none |

**Ключ**, on "Pip and Mo share this chocolate bar along the lines. The two parts must be the same shape, and each must have a nut. A part may be turned. Which cut is right?" — a sheet of 3 rows by 4 columns, nuts on A2 and C2; beside it four cuts, each a small copy of the bar with its cut drawn thick: A the left two columns and the right two; B row A with B1 and B2, and the rest; C row A with B1 to B3, and the rest; D rows A and B of columns 1 to 3, and the rest. The answer is B, `["option-b"]`: six squares each, one part the other turned half round, a nut on each.

| Step | Role | The child | Right | A wrong mark and Pip's answer |
|---|---|---|---|---|
| 1 | Заметь | crosses out each cut whose two parts have not as many squares | C crossed, no other | A, B or D crossed: "Count its parts row by row: are they six and six?"; C left — `wrong-shape`: "Count C's parts again: seven and five." |
| 2 | Попробуй | of the cuts left, crosses out each whose parts are not one shape | D crossed | B crossed — `turned-is-different`: "Turn one part of B half round in your mind. Does it lie on the other?"; D left — `half-checked`: "Six and six, but is D's part a block or a step?" |
| 3 | Вывод | circles the cut whose parts each have a nut | a loop round B | round A — the trap `half-checked`, its role chip turning to «Ловушка»: "A's parts are one shape, but where are both nuts?"; round a cut crossed out: "That one failed a check already." |
| 4 | В тетради | cuts the bar on the sheet as B: taps each side the cut runs along | the five sides of B's cut, no other | a side not of B's cut ringed: "Does B's line run here?"; a side missing: "The bar is not in two parts yet." |

Step 4 is the notebook's drawing: the cut drawn on the bar itself, the bar falling into its two parts. It is checked on the widget's state, as the fourth step of the lesson of patterns is: the state the lesson writes is the sides `h1:3`, `h1:4`, `v2:B`, `h2:1` and `h2:2` under `"cut"`, in the order the kind keeps them.

**The other scenes**, all of `cells`:
- the riddle and Шкатулка: Pip's cake, a sheet of 2 rows by 3 columns, cherries on A1 and A3; three cuts: A row A and row B; B A1, A2 and B1, and the rest; C column 1, and the rest. "Pip and Mo share the cake along the lines: two parts of one shape, a cherry on each. Which cut is right?" — the answer B, `["option-b"]`; its traps A — `half-checked`: "Same shape, but where are the cherries?" — and C — `wrong-shape`: "Count the squares of each part.". In Шкатулка the child crosses out A and C and circles B; a wrong mark: A circled — `half-checked`: "Same shape, but does each part have a cherry?"; B crossed — `turned-is-different`: "Turn one part half round. Does it lie on the other?". After «Верно» the child picks why, of three — "Same squares, same shape, a cherry each", "The parts look the same", "Each part has a cherry" —, or presses «Я рассказал(а) взрослому»;
- Развилка: Pip's mat, a sheet of 3 by 3 cut into three parts, each with its letter: A on A1, A2 and B1; B on A3, B2 and B3; C on row C. "Which part is the same shape as part A?" The fork asks "Which part shall Pip lay on A?": "B" (the widget lifts B and lays it on A turned half round, no square left over: "Turned, B covers A."), "C" (the trap `half-checked`: the widget lays C on A in its best turn and rings the square that sticks out and the one left bare: "Three squares too, but it never covers A."). After the right one, the child circles B's letter; a wrong circle, C: "C has three squares, but lay it on A: does it cover it?";
- the task of Сам that the brief names, `cutting-arch-biscuit-share`: a biscuit of an arch, four squares in row 1 and the two end squares of row 2; "Kofi and Yuna share this biscuit. They break it along the lines into two parts of one shape. A part may be turned. Which way is right?", options A to E, five ways of breaking it into two parts; the key as the task has it, its traps `wrong-shape` and `off-by-one` with the task's own words. Beside it `cutting-stamps-tear`, `cutting-toffee-tray-biggest` and `cutting-paper-three-parts`. The child may cross out, circle and cut by taps — nothing of it is checked; the answer is;
- Узнай, three cards of tasks of `cards`: "Which cut gives two parts of the same shape?" (the class), "Which piece fills the gap?" (the lesson of pieces'), "Which bead comes next?" (the lesson of patterns'). The tap on the class shows its signs: one shape cut along the lines of its squares; "how many pieces", "the biggest piece", "parts of the same shape", "each gets one", "which cut".

## The mechanics, beyond the first lesson

The sheet, the tool bar, «Проверить», the verdicts and their rings, Pip's panel, the stages' pop-over, the end and the phone's layout are the first lesson's, unchanged; the flat panel, its things and the reading of a cell are the brief of `positions`'. What differs:

- **The widget.** One flat panel of `cells`: the bar or the cake at its top, its things — cherries, nuts, a part's letter — in their cells; under it the cuts of the options, each a small copy of the sheet with its cut drawn as a thick line, its two parts tinted apart, its letter under it. A cut made on the sheet is a slit, the parts drawn a little apart, as the table draws a cut. No box of its own for any part.
- **The parts, with their boxes**: a cell, `"B2"`; a side between two cells by the grid's lines, `"v2:B"`, `"h1:3"`, as the kind names it; a cut of the options, `"option-b"`, its box its small copy and its letter; a part's letter, `"thing-b"`, its cell's box. A cell's label says "nut", "empty"; a cut's, "B, two parts".
- **Moves.** In the riddle a tap on a cut chooses it, `choose`. In step 4 a tap near a side between two cells cuts it, the move `cut {side}` the kind has, along `side`; undo takes it back. In Развилка an option is played as the move `lay_on` of the brief of `pieces`, given a part of the sheet by the letter it holds, `{"lay_on": {"part": "b", "on": "a"}}`. The pen never moves the widget.
- **How the sheet is read**: the first lessons' rules on the cuts of the options — a loop circles a cut, an open stroke half inside its box crosses it out —, and the brief of `positions`' on cells, a letter's cell circled for its part.
- **Hints.** «Подсказка» before a verdict gives the step's leading question once and shows a part by `highlight`, never the answer: step 1 `option-c`, "Count each part of C row by row."; step 2 `option-d`, "Is each part of D a block, or a step?"; step 3 the cells A2 and C2, "Where are the nuts? Is there one on each part?"; step 4 `option-b`, "Follow B's thick line on the bar."; Развилка `thing-a`, "Which part could lie on A with no square left over?"; Шкатулка A1 and A3, "Where are the cherries?"
- **The solver's showings**, of the class `solve`, which a child's interface never offers: `show_parts` tints each part of the sheet as it is cut in a colour of its own, the topic's "colour each piece"; `show_answer` rings the cut the goal asks. Neither says a count. In the lesson's segment every class is open; the app gives the child no button for them.
- **The phone**, 390 × 844: the panel 298 wide; cells of 40 CSS px — the bar 160 by 120, the cake 120 by 80, the mat 120 by 120 —; the cuts of the options at 20 a cell, two rows of two, each 80 by 60 with its letter, 204 wide; a side takes a tap within 10 CSS px of it, off the cells' middles; every target 24 by 24 or more. On an iPad, at 640, cells of 64 and the options at 28 a cell in one row.

## What this lesson needs that is not there yet

Each is said here so that the epics that build it plan it; none is decided by this brief.

1. **The flat panel of `cells`, things drawn, the reading of a cell** — as the brief of `positions` asks them; the things of this lesson among them: a cherry, a nut, a strawberry and a part's letter.
2. **The cuts of a task's options** — which cut gives parts of one shape and what lies on each, which `widgets` builds now —: each drawn as a small copy of the sheet, its cut thick, its parts tinted apart, its things drawn small; the part `option-<id>`; the tap `choose`.
3. **A cut by touch on the flat panel**: a tap near a side cuts it, as on the table; a slit drawn, the parts apart; the handle `cut {side}`. *Recommendation:* a tap, as the table has it; the alternative, a drag along the line, would take a stroke that the pen draws on the same sheet.
4. **A part's letter** — a thing in a cell of the part, as `widgets` recommends for the parts with letters —, drawn as a letter, its cell the place a circle for the part is read on.
5. **`lay_on` for a part of the sheet**: the move the brief of `pieces` asks, given a part by the letter it holds — the cells joined to its cell across sides no cut, wall or hole parts —, laid on another part in the turn that covers it most, faded, the squares left over or bare ringed. One move with two forms, a set's piece and a part.
6. **The kind solver's showings** `show_parts` and `show_answer`, and `highlight` on a cut of the options and on a letter.
7. **The key's form needs nothing new.** A cut of the options is its option's part, `["option-b"]`; the count of pieces, of squares in the biggest, of the ways to cut, a whole number.
8. **Not in this lesson.** Which colour covers more of a square cut by diagonals and halves of squares — three of the topic's tasks — needs a cell cut into quarters, which `widgets` builds after; they stay on the handwriting sheet until then.

## Where the work falls

- **`spec`**: nothing beyond the brief of `positions`; the lesson's states in `draft/mockup/` when it is built.
- **`widgets`**, its part of `cells` for lessons: the cuts of the options drawn and tapped, the cut by touch on the flat panel, the letters of parts, `lay_on` for parts, the showings and the highlights, the parts named as above, on an iPad and at 390 CSS px.
- **`modules`**: `lessons/cutting.yaml`, its scenes of `cells` and `cards`, Сам's four tasks as scenes of `cells`, `for_adult`.
- **`canvas`**, **`app`**, **`api`**, **`tutor`**: nothing beyond the brief of `positions`.

## The adult's card

- **Today's idea**: fair parts have as many squares, the same shape — a part turned round is the same part —, and the same things on each; and the pieces of a cut are counted, not its lines.
- **Draw it**: count the squares of each part row by row and write the count in it; colour each piece in its own colour, then count the colours; draw the cut on the shape.
- **Spot such a task**: one shape cut along the lines of its squares; "how many pieces", "the biggest piece", "parts of the same shape", "each gets one", "which cut".
- **Ask, don't tell**: "How many squares has each part?", "Cut it out in your head and lay one on the other. Turn it if you must.", "Has each part its cherry?"
- **Mistakes and what to say**: as many squares but another shape — "Lay one on the other."; a turned part taken as another shape — "Turn it half round."; forgets the cherries — "Has each part one?"; counts the lines, not the pieces — "Colour each piece and count the colours."; picks the piece that looks biggest — "Count its squares."
- **Please don't**: cut it for the child; say "they look the same"; skip the counting of squares.
- **A game, five minutes, no screen**: draw a 2 by 4 bar on squared paper, cut it into two parts with scissors and lay one on the other; then try a cut that gives as many squares but two shapes.
- **How to praise**: the way, not the answer — "You counted, then checked the shape, then the cherries."
