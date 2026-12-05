# The interactive lesson «A row is a level balance»

A brief of 2026-12-05 for an interactive lesson of the course "Olympiad tasks", grade 1: the topic `shape-sums` of `olympiad-tasks-1`, "Shapes stand for numbers". It follows the lessons of [interactive-lesson/](../interactive-lesson/README.md), topic `attributes`, and [lesson-patterns/](../lesson-patterns/README.md), topic `patterns`, in their shape — six stages on the sheet, the reasoning drawn with the pen and read on «Проверить» by a program on the device, a single choice tapped, every complex component one panel of a standard widget kind —, on the kind `balance` in its mode of rows of shapes: each row "▲ + ▲ = 8" a level balance, a number a weight of its own, and a shape's number, once found, written into every copy of it. It comes after the lesson of `balance`, its prerequisite, whose balances it reads anew. Where it differs from the documents, the documents win until a task changes them.

What a lesson on the sheet is, in any kind, is the decision log's entry on the lesson on the sheet; what every widget kind must give a lesson is the entry on `widgets`. This brief says what this lesson needs beyond them, and names each thing the kinds, the reading of marks or the format do not have yet. The rows of shapes are the part of `balance` being built — a row as a level balance, a shape's number put in its place, the same taken off both sides, a "?" that is a sum —; its drawing waits for this brief and for the lesson of `balance`'s.

## The files

This README is the brief. The lesson's mockup is made at the lesson's planning, once `widgets` has drawn the panel of `balance` with rows from this brief; where either differs from the documents, the documents win.

## The lesson

About 15 minutes, six stages, Pip leading with a small story: Pip keeps a box of magic shapes, each worth a secret number, and Pip's old balance tells them — every row is a balance that stays level. The words of the lesson are English, the module's language; the interface is Russian, as `app` is. The technique it gives is `swap`, "Swap it", of the module's technique catalog: put in place of a shape the number it is, or take the same shape off both sides, so the row stays true and gets easier. The traps are the topic's mistakes — `number-from-text`, `stopped-early`, `wrong-operation`, `counted-items-not-values`, `missed-case`.

| Stage | What the child does | How | What is checked | Kind | Evidence |
|---|---|---|---|---|---|
| 1 Загадка | which number the heart is: star + star = 12, star + heart = 10, heart = ? | a tap on a number of Pip's box, or «Пока не знаю» | nothing | `balance` | none |
| 2 Ключ | four steps on three rows, the marks staying from step to step | pen; steps 2 and 4 tap | each step, on «Проверить» | `balance` | none |
| 3 Развилка | on a row with a square on both sides, chooses what to take off, sees each choice played out, then circles the square's number | a tap on an option, then pen | the circle, on «Проверить» | `balance` | none |
| 4 Сам | three or four tasks of the topic; the brief names "which number is the star" of a triangle and a star | pen and taps for the work, a tap for the answer | the answer, by the task's key | `balance` | the tasks' attempts |
| 5 Узнай | which of three tasks is of today's class, without solving it | a tap on a task | the tap | `cards` | none |
| 6 Шкатулка | back to the riddle's rows: loops the row to start from, circles the heart's number, then chooses why | pen, then a tap | the marks, on «Проверить» | `balance` | none |

**Ключ**, on "The same shape always stands for the same number. Which number is the star?" — row 1: blue circle + yellow star = 11; row 2: blue circle + blue circle = 8; row 3: yellow star = ?; under the rows Pip's box of numbers, 3, 4, 7, 8, 11, 15.

| Step | Role | The child | Right | A wrong mark and Pip's answer |
|---|---|---|---|---|
| 1 | Заметь | loops the row to start from, the one with one kind of shape | row 2 | row 1: "Row 1 has a circle and a star: two numbers you don't know yet. Which row has one kind?"; row 3: "Row 3 is the question. Where can you start?" |
| 2 | Попробуй | taps a circle, then the circle's number in Pip's box; the widget writes it into every circle | the circle is 4 | 8 — `number-from-text`, the circle ringed: "8 is what two circles make together. Share 8 into two equal piles."; another number: "Two circles of that number: do they make 8?" |
| 3 | Вывод | reads row 1 with the 4 in it, 4 + star = 11, and circles the star's number in Pip's box | 7 | 4 — the trap `stopped-early`, its role chip turning to «Ловушка»: "4 is the circle. The question asks the star."; 11 — `number-from-text`: "11 is row 1's total. What goes with the 4 to make it?"; 15 — `wrong-operation`: "You added. Take the circle's 4 away from 11."; 3 or 8: "Count on from 4 to 11." |
| 4 | В тетради | taps a star, then the star's number; the widget writes it into every star | the circle is 4 and the star 7 | a wrong number ringed: "Row 1: do 4 and that make 11?"; a star with none: "A star still has no number." |

Step 4 is the notebook's drawing — the rows again with each shape's number written inside it, in the order the solution finds them —, which the widget lays as the child fills the shapes, as `cards` laid the table of signs in the first lesson. Steps 2 and 4 are checked on the widget's state, not on marks.

**The other scenes**, all of `balance` but Узнай:
- the riddle and Шкатулка: row 1: orange star + orange star = 12; row 2: orange star + purple heart = 10; row 3: purple heart = ? — the answer 4; Pip's box 2, 4, 6, 10, 12; 6, the star, is the guess of `stopped-early`;
- Развилка: row 1: green square + green square + 3 = green square + 9; row 2: green square = ?; "Which number is the square?". The fork asks "What do you take off?": "a square off the left side" (the widget lays the square taken faded and tips the row's beam down on the right, the "=" ringed), "a square off each side" (it takes one square off both: the row stays level and reads square + 3 = 9), "the 9 off the right side" (it tips the beam down on the left, the "=" ringed). After "a square off each side" the child circles the square's number in Pip's box, 3, 6, 9, 12: 6. A wrong circle — 12, `wrong-operation`: "You added 3 and 9. What goes with 3 to make 9?"; 9, `number-from-text`: "9 is the total. Take the 3 away."; 3: "3 is in the row already. What else is on the left?";
- the task of Сам, `shape-sums-triangle-then-star`: "The same shape always stands for the same number. Which number is the star?" — row 1: blue triangle + 6 = 10; row 2: blue triangle + green star = 13; row 3: green star = ?; options 3, 4, 7, 9, 13, the answer 9; its traps 4 (`stopped-early`: "That is the triangle. Now find the star."), 13 (`number-from-text`: "That is the second row's total."), 3 (`wrong-operation`: "Use the triangle's number in the second row.") and 7 (`wrong-operation`: "Take away the triangle's number instead."). The child may loop, write numbers into shapes by taps and take shapes off — nothing of it is checked; the answer is. The other tasks of Сам: `shape-sums-two-squares`, `shape-sums-square-circle-star` and `shape-sums-three-triangles-and-ten`. Every task of the topic has a slot `anywhere`, so each is a scene of `balance` with a slot `choice` in the lesson, its options its key and its trap values, as here;
- Узнай, three cards of tasks of `cards`: "A heart and a heart make 10. A heart and a square make 9. Which number is the square?" (the class), "Which toy is the heaviest?", "How many dots hide under the cloud?". The tap on the class shows its signs: rows of shapes with + and =; "the same shape is the same number"; "which number is …?", or a row that ends "= ?".

## The mechanics, beyond the first lesson

The sheet, the tool bar, «Проверить», the verdicts and their rings, Pip's panel, the stages' pop-over, the end and the phone's layout are the first lesson's, unchanged. What differs:

- **The widget.** Under the tracing paper, one panel of `balance` in rows: each row as the task draws it, its items in a line — a shape in its colour, a number, the "?" — with "+" between them and "=" between its sides, and under it a thin level beam with its pivot under the "=", so the row reads as the balance of the last lesson; the rows one under another, their numbers "1", "2", "3" at the left; under them, a hairline between, Pip's box of numbers as pills. A shape's number, once put, is written inside every copy of it. No box of its own for any part.
- **The parts, with their boxes**, in the style of the kind's names, the IDs the tutor sees and the places the marks are read against: a row, `"row-2"`; a side, `"row-1-left"`, `"row-1-right"`; an item by its side and its place on it, `"row-1-left-2"`, a shape, a number or the "?"; a row's "=", `"row-1-eq"`; a number of Pip's box, `"number-7"`. A shape's label is its colour and shape, "yellow star", and its number where one is put; a number's, its digits.
- **Moves.** A tap on a number of Pip's box, where no shape is chosen, is `choose`: the riddle's guess. A tap on a shape chooses that shape, every copy of it, and a tap on a number then puts the number in place of the shape — the move `swap`, written into every copy, in place of a number put before. In Развилка a tap on an option plays the move it names, `take` or `suppose`. Undo takes the last move back. The pen never moves the widget: the panel takes no pointer of the pen.
- **The rows keep their layout.** A number is written inside its shape and a shape taken off keeps its box, faded and struck, so no item moves and no mark has to follow one; a supposed tip turns the beam alone, never the items.
- **How the sheet is read**, the first lesson's rules, the reader's, held by vectors, and the one the lessons of counting and dominoes ask: a loop that circles a part and parts inside it — a row and its shapes — reads as the one whose area is nearest its own, so a loop round row 2 reads as the row.
- **Hints.** «Подсказка» before a verdict gives the step's leading question once and shows a part by `highlight`, never the answer: step 1 row 2, "Which row has just one kind of shape?"; step 2 row 2, "Two circles make 8. Share 8 into two equal piles."; step 3 row 1, "Read row 1 with the circle's number in it."; step 4 the star of row 1, "Which number did you circle for the star?"; Развилка the "=" of row 1, "Whatever you take off, does the row stay level?"; Шкатулка row 1, as step 1.
- **The solver's showings**, of the class `solve`, which a child's interface never offers: `show_values` writes each shape's number into it, row by row in the order the solution finds them, starting from the row with one shape unknown; `show_answer` writes the asked number at the "?". In the lesson's segment every class is open, by the decision on handles, and the tutor may call them in a walkthrough; the app gives the child no button for them.
- **The phone**, 390 × 844: the sheet 306 wide beside the tool bar; a shape and a number 28 CSS px, "+" and "=" 14 wide, so the topic's longest row, ten items, six of them shapes and numbers, takes 224; a row 44 high with its beam; the number written inside a shape 12 px bold, in a triangle low in its middle; Pip's box of six numbers, pills of 40 × 36 with gaps of 6, 270; on an iPad a shape is 44. Every shape and number a tap chooses is at least 28 × 28, past the 24 × 24 a target needs.

## What this lesson needs that is not there yet

Each is said here so that the epics that build it plan it; none is decided by this brief.

1. **Rows as level balances, drawn as rows.** The mode of `balance` being built reads a row as a level balance, its numbers weights; this lesson asks it drawn as the task draws it — items, "+" and "=", the "?" — with a level beam under each row, and its parts named as above. A shape is a thing of `line`'s form, `{"shape": "star", "color": "yellow"}`, its colour's mark in no language.
2. **Pip's box of numbers**: a scene member `box: [3, 4, 7, 8, 11, 15]`, each the part `number-<n>`, chosen by a tap where no shape is chosen, beside the options of things and words, which a row has none of.
3. **`swap {shape, number}`**: the number put in place of a shape, written into every copy, in place of one put before; refused for a shape the rows lack, `no-shape`, and a number not in the box, `not-in-box`. The state adds `values`, `{"circle": 4, "star": 7}`, one JSON for one position, for the steps that expect a state; a goal `values`, met where each shape the state names holds its number, so the gate proves the states of steps 2 and 4.
4. **`take {thing, row}`** — the same thing off both sides of a row, which the level balances of the topic `balance` share — and **a move that supposes, for the fork**: `suppose {take, from, row}` takes the thing off one side only, faded, tips the row's beam and rings its "=". It changes the state alone, as `line`'s `suppose` does, where `take` would refuse a row that does not stay level; so the protocol's view and the format's step stay as they are. A tipped beam is the supposition's breaking, never a verdict on the child.
5. **The goals of the rows**: `value`, the number of the shape at the "?", and `row-value`, the sum a row asks, both a whole number; their witness the shapes' numbers in the order the rows give them, which `show_values` lays.
6. **The reading of marks**: a loop round parts one inside another reads as the one whose area is nearest the loop's — a rule of the reader in `canvas` and vectors in `format/`, the same the lessons of counting and dominoes ask.
7. **A lesson of two kinds.** Узнай is `cards`, the other stages `balance`, so the lesson is two segments `interactive` in the author's order, as the lesson of patterns is.
8. **Сам's tasks with a slot `anywhere`** are scenes of `balance` with a slot `choice` in the lesson, their options the key and the trap values: `modules`' to write.

## Where the work falls

- **`spec`**: nothing beyond the vectors the lesson of counting asks and the format's minor version of the first interactive lesson.
- **`widgets`**, its part of `balance`: rows drawn as rows with their beams, Pip's box of numbers, `swap`, `take` and `suppose` on a row, the goals `value`, `row-value` and `values`, the showings `show_values` and `show_answer`, the panel on an iPad and at 390 CSS px; a release that `modules` pins.
- **`modules`**: `lessons/shape-sums.yaml`, its scenes of `balance` and `cards`, the four tasks of Сам as scenes of `balance`, `for_adult`; by hand to the first lesson's reference, or by `module-pipeline` if it is there by then.
- **`canvas`**: the reading of a loop round parts one inside another. **`app`**, **`api`**, **`tutor`**: nothing beyond the first lesson but the step that expects a state, a lesson of two segments, and `balance`'s handles among the tutor's tools in a lesson.

## The adult's card

- **Today's idea**: each row is a level balance — what is before "=" weighs as much as what is after it —; start from the row with one kind of shape, then write its number into every copy and read the next row.
- **Draw it**: loop the row to start from; share its total into equal piles; write the number inside every copy of that shape; cross out a shape that is on both sides.
- **Spot such a task**: rows of shapes with + and =; "the same shape stands for the same number"; "which number is …?", or a row ending "= ?".
- **Ask, don't tell**: "Which row can you start from?", "If two make 8, what is one?", "What is left if you take the same off both sides?"
- **Mistakes and what to say**: gives the total — "That is what they make together. What is one?"; stops at the first shape found — "Which shape does the question ask?"; adds where it should take away — "What goes with the 4 to make 11?"; reads two shapes as 2 — "Each shape is a number, not a 1."
- **Please don't**: tell the number of a shape; do the sharing for the child; hurry past the row to start from.
- **A game, five minutes, no screen**: hide the same number of beans under two cups and say how many in all — the child finds how many under one; then swap roles.
- **How to praise**: the way, not the answer — "You started from the row you could work out."
