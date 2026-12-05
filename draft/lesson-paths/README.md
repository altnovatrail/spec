# The interactive lesson «Mazes, paths and commands»

A brief of 2026-12-05 for an interactive lesson of the course "Olympiad tasks", grade 1: the topic `paths` of `olympiad-tasks-1`, "Mazes, paths and commands". It follows the lessons of [interactive-lesson/](../interactive-lesson/README.md) and [lesson-patterns/](../lesson-patterns/README.md) in their shape — six stages on the sheet, the reasoning drawn with the pen and read on «Проверить» by a program on the device, a single choice tapped, every complex component one panel of a standard widget kind —, and stands on the flat panel of `cells`, its things in cells and its reading of a way, that the brief of `positions`, [lesson-positions/](../lesson-positions/README.md), sets out: here a board with a walker, rocks and a strip of arrows.

What a lesson on the sheet is, in any kind, is the decision log's entry on the lesson on the sheet; what every widget kind must give a lesson is the entry on `widgets`. This brief says what this lesson needs beyond them and the brief of `positions`, and names each thing the kind, the reading of marks or the format do not have yet.

## The files

This README is the brief. The lesson's mockup is made at its planning, once the panel of `cells` is drawn from it; where either differs from the documents, the documents win until a task changes them.

## The lesson

About 15 minutes, six stages, Pip leading with a small story: Pip writes strips of arrows for its robot, its snail and its hedgehog, and learns that a strip can end at the right square and still step on a rock on the way. The words of the lesson are English, the module's language; the interface is Russian, as `app` is. The technique it gives is `draw`, "Draw it", of the module's technique catalog: draw the way square by square on the board, crossing out each arrow as it is done, and read the answer there. The traps are the topic's mistakes — `stopped-early`, `skipped-a-step`, `off-by-one`, `ignored-condition`, `first-found-not-best`, `judged-by-look`.

| Stage | What the child does | How | What is checked | Kind | Evidence |
|---|---|---|---|---|---|
| 1 Загадка | which of three strips brings the robot to the gift with no step on a rock | a tap on a strip, or «Пока не знаю» | nothing | `cells` | none |
| 2 Ключ | four steps on one board and one strip, the marks staying from step to step | pen; step 4 taps | each step, on «Проверить» | `cells` | none |
| 3 Развилка | chooses the hedgehog's first step past two rocks, sees each played out with the steps left, then draws the short way | a tap on an option, then pen | the way, on «Проверить» | `cells` | none |
| 4 Сам | three or four tasks of the topic; the brief names "which strip takes the duck to the bread" | pen and taps for the work, a tap for the answer | the answer, by the task's key | `cells` | the tasks' attempts |
| 5 Узнай | which of three tasks is of today's class, without solving it | a tap on a task | the tap | `cards` | none |
| 6 Шкатулка | back to the riddle: draws each strip's way, crosses out the strips that meet a rock or stop short, circles the one that reaches the gift, then chooses why | pen, then a tap | the marks on the strips, on «Проверить» | `cells` | none |

**Ключ**, on "Pip's snail does every arrow of the strip, one square for each: right, right, down, down, left. On which flower does it stop?" — a sheet of 3 rows by 4 columns, the snail on A1, a clover on C1, a tulip on C2, a rose on C3, a sunflower on B2 and a cactus on A4; under the board the strip of five arrows, → → ↓ ↓ ←. The answer is the tulip, `["thing-tulip"]`; the scene's goal is `strip_end`, the strip `{"from": "A1", "figure": {"picture": "snail"}, "arrows": ["right", "right", "down", "down", "left"]}`.

| Step | Role | The child | Right | A wrong mark and Pip's answer |
|---|---|---|---|---|
| 1 | Заметь | draws the snail's way for the first arrow and crosses that arrow out | a way from A1 to A2; `arrow-1` crossed | a way to B1: "This arrow points right."; the arrow not crossed: "Cross the arrow out, so you know it is done." |
| 2 | Попробуй | goes on for the next three arrows, crossing each out as it is done | the way on through A3 and B3 to C3; `arrow-2` to `arrow-4` crossed, `arrow-5` not | an arrow left not crossed, ringed — `skipped-a-step`: "Was this arrow done?"; the way off by a square: "Which way does arrow 3 point?" |
| 3 | Вывод | does the last arrow and circles the flower the snail stops on | the way on to C2, `arrow-5` crossed, a loop round C2 | round C3 — the trap `stopped-early`, its role chip turning to «Ловушка»: "Is every arrow crossed out? One is left: left."; round B2 — `skipped-a-step`: "Do both down arrows."; round C1 — `off-by-one`: "There is just one left arrow." |
| 4 | В тетради | plays the strip: taps ▶ for each arrow, and the snail walks the way the child drew | the strip played to its end, the snail on C2 | not played to the end: "Tap ▶ until every arrow is done." |

Step 4 is acting it out on the widget, as the topic's "How to explain" has a finger walk the board: the snail follows the arrows over the child's own drawing. It is checked on the widget's state, as the fourth step of the lesson of patterns is: the state the lesson writes is `{"marks": {}, "strip_at": 5}`.

**The other scenes**, all of `cells`:
- the riddle and Шкатулка: a sheet of 3 rows by 4 columns, the robot on C1, the gift on A4, rocks on B2 and C3; three strips, A ↑ ↑ → → →, B → ↑ ↑ → →, C ↑ ↑ → →. "Which strip brings the robot to the gift without stepping on a rock?" — the answer A, `["option-a"]`; its traps B — `ignored-condition`: "It ends at the gift, but look at its second square." — and C — `stopped-early`: "C stops one square short.". In Шкатулка the child may draw each strip's way on the board — the step reads only the strips —, crosses out B and C, and circles A; a wrong mark: B circled — `ignored-condition`: "Check every square of B's way, not only where it ends."; C left: "Where does C's way end?". After «Верно» the child picks why, of three — "I walked every square and looked for rocks", "It ended at the gift", "It was the shortest" —, or presses «Я рассказал(а) взрослому»;
- Развилка: a sheet of 3 by 3, the hedgehog on B1, the apple on B3, rocks on B2 and C2. "The hedgehog steps up, down, left or right, never onto a rock. What is the fewest steps to the apple?" — the goal `step_on {"cell": "B3"}`, its key 4. The fork asks "Which way first?": "Down" (the trap `first-found-not-best`: the widget moves the hedgehog to C1 and shows the fewest steps left from there, numbered along the way, and Pip says "From here it takes five more: six in all. Try the other way."), "Up" (the widget moves it to A1 and numbers the three steps left). After the right one, the child draws the short way from the hedgehog to the apple; a wrong way: through B2 — `ignored-condition`: "A rock stands there. Go round it."; down and round — `first-found-not-best`: "That way is longer. Which is the short one?";
- the task of Сам that the brief names, `paths-duck-bread-strip`: a board of 3 rows by 4 columns, the duck on row 1, column 4, the bread on row 3, column 2, rocks on row 2, column 3 and row 3, column 4; "The duck wants the bread. It must keep off the rocks. Which strip of arrows takes it there?", options A ↓ ← ← ↓, B ← ← ↓, C ↓ ↓ ← ←, D ← ← ← ↓ ↓, E ← ← ↓ ↓; the key as the task has it, its traps `ignored-condition`, `stopped-early` and `off-by-one` with the task's own words. Beside it `paths-bee-flower-strip`, `paths-frog-toy-rooms` and `paths-penguin-open-board`. The child may draw ways and cross out arrows — nothing of it is checked; the answer is;
- Узнай, three cards of tasks of `cards`: "Which strip of arrows brings the cat to the fish?" (the class), "Which piece fills the hole?" (the lesson of pieces'), "Who is third from the left?" (the lesson of positions'). The tap on the class shows its signs: a board of squares and a walker; arrows, walls with gaps, rocks; "where does it stop", "which can it reach", "which strip", "the fewest steps".

## The mechanics, beyond the first lesson

The sheet, the tool bar, «Проверить», the verdicts and their rings, Pip's panel, the stages' pop-over, the end and the phone's layout are the first lesson's, unchanged; the flat panel, its things, the reading of a cell and of a way are the brief of `positions`'. What differs:

- **The widget.** One flat panel of `cells`: the board at its top, the walker drawn as its picture on its cell, rocks as rocks; under the board the strip, its arrows in one line, a frame a bracket round its arrows with its count, "×3", and ▶ at its end only where the step plays it; in the riddle the three strips one under another, each with its letter at its left. No box of its own for any part.
- **The parts, with their boxes**: a cell, `"B3"`; an arrow of the strip by its place in the strip as drawn, `"arrow-3"`, a frame's arrows by the frame's place and their own, `"arrow-2-1"`; a strip of the options, `"option-b"`, its box its row of arrows and its letter; the button `"strip-play"`; the walker, `"figure"`. A cell's label says "rock", "tulip", "empty", an arrow's "arrow 3, down".
- **Moves.** In the riddle a tap on a strip chooses it, `choose`. In step 4, ▶ plays the next arrow, the move `strip` the kind has; the shell's undo takes it back. In Развилка an option is played as the move `step {to}` of the walker, the piece the scene gives, and the step's view shows `show_best_path` from where it then stands. The pen never moves the widget.
- **How the sheet is read**: the brief of `positions`' rules — a loop circles a cell, a way is the cells an open stroke passes —, and an open stroke half inside an arrow's box crosses it out, as a card is crossed out. Each way of the riddle's three is drawn on one board: in Шкатулка the step reads only the marks on the strips, and the ways on the board are the child's working.
- **Hints.** «Подсказка» before a verdict gives the step's leading question once and shows a part by `highlight`, never the answer: step 1 `arrow-1`, "Which way does the first arrow point? Move your finger one square that way."; step 2 `arrow-3`, "Say each arrow aloud as you draw it."; step 3 `arrow-5`, "Is every arrow crossed out?"; step 4 `strip-play`, "Tap ▶ once for each arrow."; Развилка B2, "The rock is in the way. Which way round is shorter?"; Шкатулка B2, "Where are the rocks? Does a way step on one?"
- **The solver's showings**, of the class `solve`, which a child's interface never offers: `show_way` draws the strip's way with each square numbered as it is reached; `show_best_path` numbers the fewest steps of a piece to its goal; `show_answer` rings the cell the strip ends on, or the strip that reaches the goal with no rock. In the lesson's segment every class is open; the app gives the child no button for them.
- **The phone**, 390 × 844: the panel 298 wide; cells of 40 CSS px — the board of 3 by 4 160 by 120, of 3 by 3 120 by 120 —, things and the walker 32; the strip's arrows 40 by 40, so a strip of up to 7 arrows lies in one line, and one of 8 to 12 in two; the riddle's strips at 32 an arrow, 160 with their letter; every target 24 by 24 or more. On an iPad, at 640, cells of 64 and arrows of 48.

## What this lesson needs that is not there yet

Each is said here so that the epics that build it plan it; none is decided by this brief.

1. **The flat panel of `cells`, things drawn, the reading of a cell and of a way** — as the brief of `positions` asks them; the walker's pictures among the things: the robot, the snail, the hedgehog, the duck, the bee, the frog, the penguin, a rock.
2. **The strip drawn on the flat panel**: its arrows in one line under the board, a frame a bracket with its count, ▶, each arrow a part with its box for a cross, the figure walking its cells as ▶ plays, a step of a piece time; and its handle `strip {}`. The layer has the strip; its drawing waits for this brief.
3. **The options of strips** — which strip of a task's options reaches the goal with no rock, which `widgets` builds now with its rocks —: each strip drawn as a row of arrows with its letter, the part `option-<id>`, the tap `choose`.
4. **The walker as a piece drawn as its picture.** A piece of `cells` is a disc with its glyph; the fork moves the hedgehog by `step`, so a piece takes a look of a thing in a cell, `{"picture": "hedgehog"}`, as the strip's figure does. *Recommendation:* a member `figure` of a piece's parameters, by a minor version; the alternative, a strip of one arrow for each option, would make a fork's option a strip the scene does not have.
5. **A fork's option with a showing.** The option is the move `step {to}`, and the view after it shows `show_best_path` from there — numbered squares to the goal, the count of steps left said in Pip's line, which the lesson writes. A step's view already names what to show; nothing new in the format, but `modules`' gate holds that the showing has a goal and a graph in the limits.
6. **The kind solver's showings** `show_way` of `strip_end` and `show_answer` of the options of strips, and `highlight` on an arrow, a strip of the options and ▶.
7. **The key's form needs nothing new.** The thing the strip ends on is the thing's part, `["thing-tulip"]`; a strip of the options its option's part, `["option-a"]`; the fewest steps a whole number.
8. **Rooms with gaps** — walls drawn on the flat panel as the table draws them, bands on the sides between cells, a gap a side with no band —: `paths-frog-toy-rooms` of Сам needs them, and `widgets` builds the rooms now.

## Where the work falls

- **`spec`**: nothing beyond the brief of `positions`; the lesson's states in `draft/mockup/` when it is built.
- **`widgets`**, its part of `cells` for lessons: the strip drawn and played by ▶, the options of strips drawn and tapped, the walker as a picture, rocks and rooms on the flat panel, the showings and the highlights, the parts named as above, on an iPad and at 390 CSS px.
- **`modules`**: `lessons/paths.yaml`, its scenes of `cells` and `cards`, Сам's four tasks as scenes of `cells`, `for_adult`.
- **`canvas`**: nothing beyond the brief of `positions`.
- **`app`**, **`api`**, **`tutor`**: nothing beyond the lesson of patterns.

## The adult's card

- **Today's idea**: walk the way square by square — every square, not only where it ends —, and cross out each arrow as it is done.
- **Draw it**: put a finger on the walker; draw one square for each arrow; cross the arrow out; for the fewest steps, try each first step and count the squares, the start no step.
- **Spot such a task**: a board of squares and a walker; arrows, walls with gaps, rocks; "where does it stop", "which can it reach", "which strip", "the fewest steps".
- **Ask, don't tell**: "Which arrow is next?", "Is that square a rock?", "Is every arrow crossed out?", "Could it go another way first?"
- **Mistakes and what to say**: stops one arrow short — "Is every arrow crossed out?"; skips an arrow in the middle — "Say each arrow aloud as you go."; looks only where a strip ends — "Walk it: does it step on a rock?"; counts the start square — "Standing still is no step."; takes the first way found — "Try going the other way first."
- **Please don't**: move your finger for the child; count the steps aloud for them; say which strip is safe.
- **A game, five minutes, no screen**: draw a 4 by 4 grid and put a coin on it; one says arrows — "up, up, right" — and the other moves the coin; then put a button on a square as a rock and write a strip that goes round it.
- **How to praise**: the way, not the answer — "You checked every square of the way."
