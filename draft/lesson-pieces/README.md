# The interactive lesson «Which piece fits»

A brief of 2026-12-05 for an interactive lesson of the course "Olympiad tasks", grade 1: the topic `pieces` of `olympiad-tasks-1`, "Which piece fits". It follows the lessons of [interactive-lesson/](../interactive-lesson/README.md) and [lesson-patterns/](../lesson-patterns/README.md) in their shape — six stages on the sheet, the reasoning drawn with the pen and read on «Проверить» by a program on the device, a single choice tapped, every complex component one panel of a standard widget kind —, and stands on the flat panel of `cells` that the brief of `positions`, [lesson-positions/](../lesson-positions/README.md), sets out: here a board of tiles with a hole, and a set of pieces beside it.

What a lesson on the sheet is, in any kind, is the decision log's entry on the lesson on the sheet; what every widget kind must give a lesson is the entry on `widgets`. This brief says what this lesson needs beyond them and the brief of `positions`, and names each thing the kind, the reading of marks or the format do not have yet.

## The files

This README is the brief. The lesson's mockup is made at its planning, once the panel of `cells` is drawn from it; where either differs from the documents, the documents win until a task changes them.

## The lesson

About 15 minutes, six stages, Pip leading with a small story: Pip mends the floor of its toy house with pieces cut from squared paper, and each hole wants one piece — maybe turned. The words of the lesson are English, the module's language; the interface is Russian, as `app` is. The technique it gives is `try`, "Try and check", of the module's technique catalog: count the squares first, cross out what cannot fit, then lay the last pieces on the hole, turning them a quarter at a time. The traps are the topic's mistakes — `half-checked`, `wrong-shape`, `turned-is-different`, `judged-by-look`, `off-by-one`.

| Stage | What the child does | How | What is checked | Kind | Evidence |
|---|---|---|---|---|---|
| 1 Загадка | which of four pieces fills the corner hole of Pip's mat | a tap on a piece, or «Пока не знаю» | nothing | `cells` | none |
| 2 Ключ | four steps on one floor and one set, the marks staying from step to step | pen; step 4 taps | each step, on «Проверить» | `cells` | none |
| 3 Развилка | of four pieces, chooses which to lay on A, sees each laid in its best turn, then circles the odd one | a tap on an option, then pen | the circle, on «Проверить» | `cells` | none |
| 4 Сам | three or four tasks of the topic; the brief names "which piece fills the hole of the garden path" | pen and taps for the work, a tap for the answer | the answer, by the task's key | `cells` | the tasks' attempts |
| 5 Узнай | which of three tasks is of today's class, without solving it | a tap on a task | the tap | `cards` | none |
| 6 Шкатулка | back to the riddle's mat: crosses out the hole's squares as it counts them, crosses out the pieces that cannot fit, circles the one that does, then chooses why | pen, then a tap | the marks, on «Проверить» | `cells` | none |

**Ключ**, on "Pip lays a floor for its toy house. Four squares are missing. A piece may be turned. Which piece fills the hole?" — a sheet of 3 rows by 4 columns, yellow tiles on A1 to A4, B1, B3, B4 and C1, the hole the free cells B2, C2, C3 and C4; beside it Pip's set, each piece drawn apart with its letter: A three squares in a line, lying; B four squares, a T, upright; C four squares, a long arm of three upright with one more at the bottom left; D five squares, a block of four with one more under its left column. The answer is C, turned a quarter the way clock hands go, `["option-c"]`.

| Step | Role | The child | Right | A wrong mark and Pip's answer |
|---|---|---|---|---|
| 1 | Заметь | crosses out each empty square of the hole as it counts it | B2, C2, C3 and C4 crossed, no other | a tile crossed: "That square has a tile. Count only the empty ones."; one left: "Is every empty square crossed?" |
| 2 | Попробуй | crosses out each piece that has not as many squares as the hole | A and D crossed, no other | B crossed: "B has four squares too. Keep it for now."; C crossed — `turned-is-different`: "Count C's squares. Lying another way does not change them."; D left: "Count D's squares again." |
| 3 | Вывод | circles the piece that fills the hole, turned if it must be | a loop round C | round B — the trap `half-checked`, its role chip turning to «Ловушка»: "B has four squares, but lay it on the hole in your mind: one square sticks out."; round a piece crossed out: "That one has the wrong number of squares." |
| 4 | В тетради | lays C in the hole: taps C, taps it again to turn it a quarter, then taps the hole's first square | C laid on B2, C2, C3 and C4 | nothing laid: "Tap C, turn it, then tap the hole."; a piece refused over a tile: the bar's words, "It covers a tile. Turn it and try again." |

Step 4 is the notebook's drawing: the piece drawn into the hole, as a child draws its squares on the board in pencil. It is checked on the widget's state, as the fourth step of the lesson of patterns is: the state the lesson writes is the tiles as the scene gives them and `"polyomino": [["B2", "C2", "C3", "C4"]]`. The set's turn as the child taps it is the panel's, not the state's, so any way of turning that lays C there is the one state.

**The other scenes**, all of `cells`:
- the riddle and Шкатулка: Pip's mat, a sheet of 3 by 3, blue tiles but on the hole B2, B3 and C3, a corner of three; the set A three in a line, B a corner of three drawn the other way round, C two squares, D a block of four. "Which piece fills the hole in Pip's mat?" — the answer B, turned half round; its traps A — `half-checked`: "Three squares, but the hole turns a corner." —, C and D — `wrong-shape`: "Count the squares of the hole.". In Шкатулка the child crosses out B2, B3 and C3, crosses out C and D, and circles B; a wrong mark: A circled — `half-checked`: "Three squares, but does A turn a corner?"; a tile crossed: as step 1. After «Верно» the child picks why, of three — "I counted the squares, then turned it in my mind", "It looked like the hole", "It was the same colour" —, or presses «Я рассказал(а) взрослому»;
- Развилка: four pieces of four squares, each drawn apart: A a long arm of three upright with one more at the bottom right; B the same piece turned a quarter; C the same piece turned half round; D a T. "Three of these are one piece, only turned. Which one is not?" The fork asks "Which piece shall Pip lay on A?": "B" and "C" (the trap `turned-is-different`: the widget lays the piece over A in the turn that covers it, no square left over, and Pip says "Turned, it covers A. It is the same piece."), "D" (the widget lays D over A in its best turn and rings the square that sticks out and the one left bare: "However D turns, it never covers A."). After the right one, the child circles D; a wrong circle, B or C: "That one covered A when it turned. Which one never did?";
- the task of Сам that the brief names, `pieces-garden-path-hole`: a garden path of 3 rows of 5 green tiles, the middle three of row 2 missing, "A piece may be turned. Which piece fills the hole exactly?", options A a corner of three, B two in a row, C three in a line, D four in a line, E a block of four; the key as the task has it, its traps `half-checked` and `wrong-shape` with the task's own words. Beside it `pieces-corner-tiles-rug`, `pieces-four-squares-own-shape` and `pieces-box-lid-pair`. The child may cross out and circle on the sheet and lay pieces by taps — nothing of it is checked; the answer is;
- Узнай, three cards of tasks of `cards`: "Which piece fills the gap in the wall?" (the class), "Who sits just left of the cat?" (the lesson of positions'), "How many apples are on the tree?". The tap on the class shows its signs: a board or a picture with a gap; pieces drawn apart, maybe turned; "which piece fits", "how many pieces cover", "which is not like the others", "which two".

## The mechanics, beyond the first lesson

The sheet, the tool bar, «Проверить», the verdicts and their rings, Pip's panel, the stages' pop-over, the end and the phone's layout are the first lesson's, unchanged; the flat panel, its cells and the reading of a cell are the brief of `positions`'. What differs:

- **The widget.** One flat panel of `cells`: the board at its top, tiles painted, the hole's cells bare; under it Pip's set, each piece in a slot of its own as many cells across as its longest side, drawn at the board's cell size so a piece and the hole compare by eye, its letter under it. No box of its own for any part.
- **The parts, with their boxes**: a cell, `"B2"`, its square; a piece of the set, `"option-c"`, its box the bounding box of its cells as drawn in its slot; a laid figure is the cells it covers. A cell's label says "tile" or "empty", a piece's "C, four squares".
- **Moves.** A tap on a piece of the set chooses it, `choose`, the choice of Загадка and the start of a lay; in step 4 a tap on the chosen piece turns it a quarter the way clock hands go, in its slot, and a tap on a free cell lays it there, its first square in reading order on that cell, the move `lay {cells}` the polyomino has, refused over a tile or off the board. Undo lifts it. In Развилка an option is played as the move `lay_on {piece, on}`. The pen never moves the widget.
- **How the sheet is read**: the first lessons' rules on cells and on the set's pieces — a loop circles a piece, an open stroke half inside its box crosses it out, an open stroke inside a cell crosses the cell out. A crossed cell keeps its mark when a piece is laid over it.
- **Hints.** «Подсказка» before a verdict gives the step's leading question once and shows a part by `highlight`, never the answer: step 1 the cell B2, "Start at this empty square. Which empty squares touch it?"; step 2 `option-a`, "How many squares has A? And the hole?"; step 3 `option-b` and `option-c`, "Lay each in your mind on the hole, turning it a quarter at a time."; step 4 `option-c`, "Turn C until its long arm lies along the bottom."; Развилка `option-a`, "Which piece could lie on A with no square left over?"; Шкатулка B2, as step 1.
- **The solver's showings**, of the class `solve`, which a child's interface never offers: `show_answer` rings the piece the goal asks; `show_cover` lays it faded on the hole in the turn that fills it. In the lesson's segment every class is open, by the decision on handles; the app gives the child no button for them.
- **The phone**, 390 × 844: the panel 298 wide; the board's cells and the set's cells 32 CSS px — the floor 128 by 96, the mat 96 by 96 —; the set in two rows of two slots of 96, 204 wide with a gap of 12, a piece's box at least 32 by 32; every target 24 by 24 or more. On an iPad, at 640, cells of 48 and the set in one row of four slots, 612 wide.

## What this lesson needs that is not there yet

Each is said here so that the epics that build it plan it; none is decided by this brief.

1. **The flat panel of `cells`, no names on it, the tap drawn, the reading of a cell** — as the brief of `positions` asks them; nothing more.
2. **Pip's set beside the board.** The options of a task and the covering by a set of pieces, which `widgets` builds now, need their drawing: each piece in a slot of its own under the board, at the board's cell size, its letter under it, the part `option-<id>` with its box, and the tap that chooses it. *Recommendation:* the set at the board's cell size — the topic's mistake of a piece of the right shape but another size is judged by eye —; the alternative, smaller pieces to save room, would teach a size the board does not have.
3. **A tile no piece covers.** The hole is the free cells among tiles; the polyomino lies over paint knowing nothing of it, so a piece laid over a tile would stand. *Recommendation:* a piece of a set is refused on a painted cell, `tile`, where the scene's board says its paint is tiles; the alternative, leaving it to the expected state to catch, gives the child no word at the tap.
4. **Laying a set's piece by touch**: a tap chooses it, each tap on it turns it a quarter the way clock hands go in its slot, a tap on a free cell lays it with its first square there — the drawing's, the turn kept by the panel and never in the state, the move `lay {cells}` as the polyomino has it; `polyomino_lay {cells}` the handle.
5. **The move `lay_on {piece, on}`**: a piece of the set laid over another piece, or over the hole, in the turn — never a turn over, as grade 1 asks — that covers it with the fewest squares left over or bare, faded, those squares ringed; the state keeps `"laid_on": {"piece": "b", "on": "a"}`, a second in place of the first. The fork's option, a showing made a move of the kind's state; `cutting` lays one part on another by the same move.
6. **The kind solver's showings** `show_answer` and `show_cover` of the goals of a set, and `highlight` on a piece of the set: an outline round its box.
7. **The key's form needs nothing new.** The answer is a piece, its key its option's part, `["option-c"]`; a pair, two parts sorted, `["option-c", "option-e"]`, the form `cards` has; a count a whole number.
8. **Not in this lesson.** The pieces of a tangram — a gap of a triangle or a slanting square, four of the topic's tasks — need a cell cut into quarters, which `widgets` builds after; they stay on the handwriting sheet until then.

## Where the work falls

- **`spec`**: nothing beyond the brief of `positions`; the lesson's states in `draft/mockup/` when it is built.
- **`widgets`**, its part of `cells` for lessons: Pip's set drawn beside the board, its tap and its lay by touch; a tile no piece covers; `lay_on`; the showings; the parts named as above, on an iPad and at 390 CSS px.
- **`modules`**: `lessons/pieces.yaml`, its scenes of `cells` and `cards`, Сам's four tasks as scenes of `cells`, `for_adult`.
- **`canvas`**, **`app`**, **`api`**, **`tutor`**: nothing beyond the brief of `positions`.

## The adult's card

- **Today's idea**: count the squares first and cross out what cannot fit; then lay the last pieces on the hole, turning them — a turned piece is the same piece.
- **Draw it**: cross out the squares of the hole as you count them; write the count beside each piece; cross out the wrong counts; draw the last piece's squares into the hole in pencil.
- **Spot such a task**: a board or a picture with a gap; pieces drawn apart, some turned; "which piece fits", "how many pieces cover", "which is not like the others", "which two".
- **Ask, don't tell**: "How many squares has the hole?", "And this piece?", "Turn it a quarter in your mind. Does it fit now?"
- **Mistakes and what to say**: right count, wrong shape — "Lay it on the hole: does a square stick out?"; rejects the right piece because it is turned — "Turn it. Is it still the same piece?"; picks by colour — "Does the colour change the squares?"; a piece one square too big — "Count both again."
- **Please don't**: turn the piece for the child; skip the counting because the shape "looks right"; flip a piece over — in these tasks pieces only turn.
- **A game, five minutes, no screen**: cut three pieces of three and four squares from squared paper; one lays a "floor" with a hole, the other finds the piece and turns it in; then swap.
- **How to praise**: the way, not the answer — "You counted before you tried."
