# The interactive lesson «Tiles hold hands»

A brief of 2026-12-05 for an interactive lesson of the course "Olympiad tasks", grade 1: the topic `dominoes` of `olympiad-tasks-1`, "Dominoes and dots". It follows the lessons of [interactive-lesson/](../interactive-lesson/README.md), topic `attributes`, and [lesson-patterns/](../lesson-patterns/README.md), topic `patterns`, in their shape — six stages on the sheet, the reasoning drawn with the pen and read on «Проверить» by a program on the device, a single choice tapped, every complex component one panel of a standard widget kind —, on the kind `cards`, in its mode of domino tiles: a tile is a card of two halves, a chain a group laid end to end, Pip's tiles a group to choose from, and a tile laid in a gap turns round by a tap. Where it differs from the documents, the documents win until a task changes them.

What a lesson on the sheet is, in any kind, is the decision log's entry on the lesson on the sheet; what every widget kind must give a lesson is the entry on `widgets`. This brief says what this lesson needs beyond them, and names each thing the kinds, the reading of marks or the format do not have yet.

## The files

This README is the brief. The lesson's mockup is made at the lesson's planning, once `widgets` has drawn the panel of `cards` with tiles from this brief; where either differs from the documents, the documents win.

## The lesson

About 15 minutes, six stages, Pip leading with a small story: Pip builds a domino snake on the floor, and in a snake the tiles hold hands — the halves that touch show the same dots. The words of the lesson are English, the module's language; the interface is Russian, as `app` is. The technique it gives is `try`, "Try and check", of the module's technique catalog: lay each tile in the gap and check both ends. The traps are the topic's mistakes — `wrong-part`, `half-checked`, `judged-by-look`, `answered-other-question`.

| Stage | What the child does | How | What is checked | Kind | Evidence |
|---|---|---|---|---|---|
| 1 Загадка | which of Pip's three tiles fills the gap of the snake 1\|4, ?\|?, 3\|6 | a tap on a tile, or «Пока не знаю» | nothing | `cards` | none |
| 2 Ключ | four steps on one snake, the marks staying from step to step | pen; step 4 taps | each step, on «Проверить» | `cards` | none |
| 3 Развилка | on a new snake, chooses which tile to try in the gap, sees each one tried, then loops the halves that touch | a tap on an option, then pen | the loops, on «Проверить» | `cards` | none |
| 4 Сам | three or four tasks of the topic; the brief names "which tile fills the gap" of three tiles | pen for the work, a tap for the answer | the answer, by the task's key | `cards` | the tasks' attempts |
| 5 Узнай | which of three tasks is of today's class, without solving it | a tap on a task | the tap | `cards` | none |
| 6 Шкатулка | back to the riddle's snake: loops the halves that touch the gap, circles the tile that fits, then chooses why | pen, then a tap | the marks, on «Проверить» | `cards` | none |

**Ключ**, on "Pip's snake has a gap. Touching halves have the same dots. Which tile fills the gap?" — the snake 3|5, ?|?, 2|6, 6|1, its tiles `t1`, `gap`, `t3`, `t4`, and under it Pip's five tiles, A 3|2, B 5|4, C 2|5, D 1|2, E 5|6. The gap needs a 5 on its left and a 2 on its right: C, turned round.

| Step | Role | The child | Right | A wrong mark and Pip's answer |
|---|---|---|---|---|
| 1 | Заметь | circles the two halves that touch the gap | the right half of `t1`, 5, and the left half of `t3`, 2 | the left half of `t1`, 3 — `wrong-part`: "That half is at the far end of its tile. Which half holds hands with the gap?"; the right half of `t3`, 6 — `wrong-part`, the same words; one only: "The gap has two sides. What touches it on the right?" |
| 2 | Попробуй | crosses out each of Pip's tiles with no half of 5 dots | A and D crossed, no other | C crossed: "Look at C again: it has a 5 — at its other end. A tile can turn round."; B or E crossed: "B has five dots on one half. Keep it for now." |
| 3 | Вывод | crosses out each tile left with no half of 2 dots, and circles the one left | B and E crossed, C circled | B or E circled — the trap `half-checked`, its role chip turning to «Ловушка»: "B holds hands with the 5. Does it hold hands with the 2 on the right?"; A circled: "A has no 5 for the left side." |
| 4 | В тетради | taps the gap, then C — C lies in the gap as 2\|5 —, then taps C in the gap to turn it | the gap holds C, turned: 5\|2 | C as it lies, the joint of `t1` and the gap ringed: "Point at the two halves that touch: 5 and 2. Are they the same? Turn the tile."; another tile: "Which tile did you circle?" |

Step 4 is the notebook's drawing — the snake whole, every joint showing two equal halves —, which the widget lays as the child taps, as `cards` laid the table of signs in the first lesson. It is checked on the widget's state, not on marks.

**The other scenes**, all of `cards`:
- the riddle and Шкатулка: the snake 1|4, ?|?, 3|6, Pip's tiles A 4|1, B 3|4, C 6|3 — the answer B, which fits only turned round, so it looks wrong as it lies (`judged-by-look`), while A fits the left side alone (`half-checked`);
- Развилка: the snake 1|3, ?|?, 3|4, 4|6, Pip's tiles A 3|1, B 4|3, C 3|3. The fork asks "Which tile do you try?": A (the trap `half-checked`: the widget lays A in the gap, faded, the way it meets the 3 on its left, 3|1, and rings the joint on its right, 1 against 3), B (it lays B as 3|4 and rings the right joint, 4 against 3: `wrong-part`, the 4 is the far half of the next tile), C (the double, 3|3: no joint ringed; Pip: "A double! The same dots hold hands on both sides."). After C, the child loops each pair of halves that touch, three joints. A wrong loop round the two halves of one tile: "These two halves are one tile. Loop the halves where two tiles meet."; a joint left: "One more pair touches. Look between the last two tiles.";
- the task of Сам, `dominoes-gap-of-three`: "Juan left a gap in his chain of tiles. Touching halves must match. Which tile fills the gap?" — the chain 5|3, ?|?, 2|4; options A 5|2, B 3|4, C 3|6, D 3|2, E 1|2, the answer D; its traps A and B (`wrong-part`: "Look at the half next to the gap.", "Look at the half that touches the gap."), C (`half-checked`: "Check the tile on the right too.") and E (`half-checked`: "Check the tile on the left too."). The child may circle, cross out and lay a tile in the gap by taps — nothing of it is checked; the answer is. The other tasks of Сам: `dominoes-two-tiles-join`, `dominoes-chain-double` and `dominoes-tile-goes-back`. A task whose slot is `anywhere` is a scene of `cards` with a slot `choice` in the lesson, its options its key and its trap values;
- Узнай, three cards of tasks of `cards`: "Ana's tiles make a snake, and the halves that touch match. How many dots hide under the star?" (the class), "Which basket holds the most fruit?", "Which toy is the heaviest?". The tap on the class shows its signs: tiles end to end, or a row of tiles; halves that touch; a gap, a "?" or a cloud; "which tile fits?", "how many dots?", "which has the most dots?".

## The mechanics, beyond the first lesson

The sheet, the tool bar, «Проверить», the verdicts and their rings, Pip's panel, the stages' pop-over, the end and the phone's layout are the first lesson's, unchanged. What differs:

- **The widget.** Under the tracing paper, one panel of `cards`: the snake, its tiles end to end on one line, flat, a hairline across each tile between its halves, the gap a tile of two dashed halves with a "?" in each; under it, a hairline between, Pip's tiles apart in one line, each with its letter under it from the scene. A half shows its dots as a die lays them, up to six; a blank half shows none. No box of its own for any part.
- **The parts, with their boxes**, by `cards`' names where they exist and in their style where they do not, the IDs the tutor sees and the places the marks are read against: a tile by its card's ID, `"t1"`, `"gap"`, `"C"`; each half, `"half:t1:1"` the left one and `"half:t1:2"` the right one; each joint between two neighbours of the snake, `"join:t1:gap"`, a box centred on the touching edges, as high as a tile and at least 12 CSS px wide; a group, `"snake"`, `"pip"`. A half's label says its dots: "5 dots", "blank", "?".
- **Moves.** A tap on one of Pip's tiles, where the gap is not chosen, is `choose`: the riddle's guess. A tap on the gap chooses it, and a tap on one of Pip's tiles then lays that tile in the gap as it lies, in place of the one laid before — the move `place`; a tap on the tile in the gap turns it round — the move `turn`. In Развилка a tap on an option plays the move `try` it names. Undo takes the last move back. The pen never moves the widget: the panel takes no pointer of the pen.
- **The snake keeps its layout.** A tile laid in the gap takes the gap's box exactly, and a turn swaps its halves within it, so no part moves and no mark has to follow one; a tile laid in the gap stays in Pip's line too, faded, so a mark on it keeps its place.
- **How the sheet is read**, the first lesson's rules and the lesson of patterns', the reader's, held by vectors: a loop that circles, by the first lesson's rule, a part and parts inside it — a basket and its things, a tile and its halves, a row and its shapes — **reads as the one whose area is nearest its own**, never as a group of the inner ones, so a loop round a half reads as the half, even where it covers more than half the tile; a loop round the two halves of a joint **holds a group of places**, the rule of the lesson of patterns.
- **Hints.** «Подсказка» before a verdict gives the step's leading question once and shows a part by `highlight`, never the answer: step 1 the gap, "Which halves touch the gap, on the left and on the right?"; step 2 tile A, "Look at both halves of A: is either a 5?"; step 3 tile B, "B fits the left. Check the right side too."; step 4 the joint of `t1` and the gap, "Do the halves that touch here match?"; Развилка the gap, "Try a tile and check both ends."; Шкатулка the gap, as step 1.
- **The solver's showings**, of the class `solve`, which a child's interface never offers: `show_answer` lays the tile that fits in the gap the right way round, or writes the dots of a "?" or a cloud, and rings the answer's tile among Pip's. In the lesson's segment every class is open, by the decision on handles, and the tutor may call it in a walkthrough; the app gives the child no button for it.
- **The phone**, 390 × 844: the sheet 306 wide beside the tool bar; a half 28 CSS px square, a tile 56 × 28, a snake of four 232 wide and the topic's longest, six, at halves of 24, 288; Pip's five tiles apart in one line, 5 × 56 and four gaps of 6, 304; the dots 4 px across. Every tile a tap chooses, places or turns is 56 × 28, past the 24 × 24 a target needs; on an iPad a half is 44.

## What this lesson needs that is not there yet

Each is said here so that the epics that build it plan it; none is decided by this brief.

1. **A tile as a card**: `{"id": "C", "tile": [2, 5]}`, each half 0 to 6 dots, `"?"` or `"cloud"`, beside a creature and a task's text; drawn as a domino, its dots as a die lays them, as `line` draws a card of dots; its halves parts of their own, `half:<card>:1` and `:2`, within the 64 characters of a part's ID.
2. **The layouts of a group of tiles**: `row`, apart, flat or upright; `chain`, end to end, its joints parts, `join:<card>:<card>`, each with its box; and `ring`, end to end round the edge of a rectangle, which the topic's tasks of a closed ring ask, its bottom side read right to left. The joints' boxes are the same rule as `line`'s gaps, which `widgets` may share.
3. **`place` and `turn`**: `place {at, card}` lays one of the group's tiles in a gap of a chain as it lies, refused on a tile that is no gap, `not-a-gap`, and for a card not in the box group, `not-in-box`; `turn {at}` swaps the halves of the tile laid there, refused where none is. The state adds `laid`, `{"gap": {"card": "C", "turned": true}}`, one JSON for one position, for the step that expects a state — the one the lesson of patterns asked for.
4. **A move that tries, for the fork**: `try {card}` lays the tile in the gap faded, the way round its first half meets the left neighbour where one way does, else as it lies, and rings each joint whose halves differ. It changes the state alone, as `line`'s `suppose` does, so the protocol's view and the format's step stay as they are. A ringed joint is the supposition's breaking, never a verdict on the child.
5. **The goals of tiles**, read off the scene with no search: `{"domino": "most"}` and `"fewest"`, the tile with the most or fewest dots; `"odd-total"`, the one tile whose total differs from the others' — the sign as a number to add, which `cards` lacks today —; `"half"`, the dots of the "?" by the half it touches, a whole number; `"fits"`, the box's tile that fills the gap either way round, its card's ID; `{"domino": "cloud", "total": 12, "same": true}`, the dots under one cloud. Their witness names the halves that touch, or each tile's total, which a hint and `show_answer` read.
6. **The kind.** The topic's tasks fit `cards` as decided: tiles to compare and to choose among are cards and their choice, and a snake is a group laid end to end. A snake also looks like `line`'s places, gaps and Pip's box; it stays on `cards`, since a tile has two halves and turns and a third of the tasks compare tiles apart. Recommended: `cards`, sharing `line`'s frames of gaps and its ring where the code allows.
7. **The reading of marks**: a loop round parts one inside another — a half inside its tile — reads as the one whose area is nearest the loop's; a rule of the reader in `canvas` and vectors in `format/`, the same the lessons of counting and of shapes ask.
8. **Сам's tasks with a slot `anywhere`** — `dominoes-two-tiles-join`, `dominoes-chain-double` — are scenes of `cards` with a slot `choice` in the lesson, their options the key and the trap values: `modules`' to write. The tasks of a cloud and a total are left to Сам of no lesson stage: the lesson teaches the joint, not taking away.

## Where the work falls

- **`spec`**: the vectors of a loop round parts one inside another; nothing else beyond the format's minor version of the first interactive lesson.
- **`widgets`**, its part of `cards` for the lessons of counting and dominoes: the tile as a card, its halves and joints with their boxes, the layouts row, chain and ring, `place`, `turn` and `try`, the goals of tiles and their showings, the panel on an iPad and at 390 CSS px; a release that `modules` pins.
- **`modules`**: `lessons/dominoes.yaml`, its scenes of `cards`, the four tasks of Сам as scenes of `cards`, `for_adult`; by hand to the first lesson's reference, or by `module-pipeline` if it is there by then.
- **`canvas`**: the reading of a loop round parts one inside another. **`app`**, **`api`**, **`tutor`**: nothing beyond the first lesson but the step that expects a state and the new handles of `cards` among the tutor's tools in a lesson.

## The adult's card

- **Today's idea**: in a chain the tiles hold hands — the halves that touch show the same dots —, so a tile for a gap must hold hands on both sides, and may have to turn round.
- **Draw it**: circle the two halves that touch the gap; cross out each tile that misses one side; draw the tile in the gap the right way round.
- **Spot such a task**: domino tiles end to end or in a ring; a gap, a "?" or a cloud; "which tile fits?", "how many dots go here?", "which tile has the most dots?".
- **Ask, don't tell**: "Which half touches the gap?", "Does it hold hands on the other side too?", "Can it turn round?"
- **Mistakes and what to say**: matches the far half of the tile — "Put two fingers on the halves that touch."; checks one side only — "Now the other end."; rules a tile out because it lies the wrong way — "Turn it in your head."; judges a tile by its biggest half — "Count all its dots."
- **Please don't**: lay the tile for the child; point at the matching half; hurry past checking both ends.
- **A game, five minutes, no screen**: play real dominoes — each in turn lays a tile that holds hands, and says the matching number aloud; or hide a tile and ask which fits the gap.
- **How to praise**: the way, not the answer — "You checked both ends."
