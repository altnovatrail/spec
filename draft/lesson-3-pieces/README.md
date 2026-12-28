# The interactive lesson «Which pieces fit», grade 3

A brief, and its mockup, for the interactive lesson of the course "Olympiad Maths", grade 3, on the topic `pieces` of `olympiad-tasks-3`, "Pieces that fit". It carries on [lesson-2-pieces/](../lesson-2-pieces/README.md), with its kind, its set of six and its six stages, and teaches grade 3's step: a piece may be turned round and not turned over, so its mirror image is another piece; and the place where few pieces can lie is filled first. By the rule of lessons each step is deterministic: the child taps pieces or lays them, and the program draws the marks and gives the verdict on the device at once, with no AI, at «Проверить» or, for a single choice, at the tap; the pen draws on every step, and no stroke on the panel is read. Which topic stands on which kind is [the map of the lessons of grade 3](../course/lessons-grade-3.md). Where this brief differs from the documents, the documents win until a task changes them.

What a lesson on the sheet is, which marks a tap puts, which parts take them and how a step's marks and states are judged are as in the grade 2 brief: the decision log's entries on the lesson on the sheet, on the taps of a lesson's step and on a step of words, a state of the kind and the marks that stay, and the format's check `marks`. What `cells` is — its scene, parts, moves, goals, panel and handles — is `widgets`' own architecture.

## The files

- `Main.dc.html` — the whole lesson, one component, with its props `device`, `ipad` or `phone`; `lang`, `en` (the default) or `ru`; and `at`, the place in the lesson it opens at: `riddle`, `riddle-picked`, `stages`, `key-1`, `key-1-hint`, `key-1-wrong`, `key-1-right`, `key-2`, `key-2-hint`, `key-2-wrong`, `key-2-right`, `key-3`, `key-3-hint`, `key-3-trap`, `key-3-right`, `key-4`, `key-4-hole`, `key-4-wrong`, `key-4-right`, `fork`, `fork-a`, `fork-c`, `fork-trap`, `fork-right`, `solo`, `solo-wrong`, `solo-right`, `recog`, `recog-right`, `box`, `box-wrong`, `box-trap`, `box-right`, `box-card`, `end`, `end-adult`. Its template is in `<x-dc>`; the lesson's data and its words in both languages, the judge of the check `marks`, the pieces' turns and lays and the class `Component` are in the script after it.
- Eight boards, each importing `Main` at one place: in Russian `Klyuch-lovushka` (`key-3-trap`), `Razvilka` (`fork-a`), `Sam` (`solo-wrong`) and `Konec-vzroslyy` (`end-adult`) on an iPad, `Phone-klyuch` (`key-3-trap`) and `Phone-sam` (`solo`) at 390 × 844; in English `En-klyuch` (`key-2-wrong`) and `En-razvilka` (`fork-a`) on an iPad.
- **Two languages.** The lesson's words are English, the module's source, under `lang="en"`, and Russian as the module's translation would give them under `lang="ru"`, by the dictionary of `olympiad-tasks-3`: a square «клетка», a board «поле», turned round «поворачивать», turned over «переворачивать»; the hole's piece is «заплатка». A piece is «деталь» in the mockup and «фигурка» in the module, whose title is «Какие фигурки подходят»: the topic's terms, its pool and the widget's «фигура» say so. A letter of a piece stays a Latin capital in both. The interface's labels follow the same prop; the mockup's own notes, «макет · …», stay Russian in both. The Russian gives no gender to the child or the tutor.
- The texts are the mockup's, and the module has taken them: the lines, the instructions, the words at «Верно» and for each mistake are `lessons/pieces.yaml`'s; the trick card's title and description are the module's technique catalog's, which gives the technique no example. Two of the mockup's texts the module says otherwise: the adult's drawing rings the two pieces that make the board, as four are left once D and F are crossed out, and the Russian of the Key's second instruction names the top of the mast, the one place the tap lays E from.
- The panel is the mockup's own drawing of `cells`; the look `widgets` lays is its own, and its sizes are below. A mouse is both the pen and the finger: a press that stays put over a part that takes a tap now is a tap, anything else a stroke; «нажать за ребёнка» plays a step's taps or lays, wrong or right. The mockup draws neither «Пока не знаю» on the riddle nor the chip «Ловушка» over a step with no role; `app` gives both.

## The lesson

About 15 minutes, six stages, with a small story: Mira makes a toy boat from pieces cut from squared card, and mends its flag, whose cloth is bright on one side only — which is why nothing may be turned over. The technique it gives is `count-in-order`, "Count in order" («Считай по порядку»): count the board's squares, then each piece's, cross out what cannot fit by its count, then begin at the narrowest place and turn a piece into it, never over. The class is `which-piece-fits`, "Tasks on pieces" («Задачи на фигурки»), the ID and title of grade 2 with signals of its own. The traps are the topic's mistakes: `turn-for-mirror` (the mirror image taken for a turn) and `half-checked` (the count fits, the shape does not), beside `turned-is-different` (the right piece thrown out because it lies turned), `judged-by-look` and `off-by-one`.

| Stage | What the child does | How | What is checked | Kind | Evidence |
|---|---|---|---|---|---|
| 1 Загадка | which of five patches fills the hole of five squares in Mira's flag | a tap on a patch, or «Пока не знаю» | nothing | `cells` | none |
| 2 Ключ | four steps on one boat and one set of six pieces, the crosses, the ring and the piece laid staying from step to step | taps on pieces; steps 2 and 4 lay a piece | steps 1, 2 and 4 at «Проверить», step 3 at the tap | `cells` | none |
| 3 Развилка | supposes that another piece of five takes the place of the right one: lays it and sees what stays bare and what lies outside; then says whether it can | picks in the tutor's panel | the pick, with no score | `cells` | none |
| 4 Сам | four tasks of the topic; the mockup shows the last, the puppet king's crown | taps that lay pieces and the pen, both for the child's own work, and a tap for the answer | the answer, by the task's key | `cells` | the tasks' attempts |
| 5 Узнай | which of three tasks is of today's class, without solving it | a tap on a task | the tap | `cards` | none |
| 6 Шкатулка | the riddle's flag again: crosses out the patches by their count, taps the one that fills the hole, then chooses why | taps, then an option | the crosses at «Проверить», the patch at the tap | `cells` | none |

**Ключ**, on "Make Mira's boat from two pieces. You may turn a piece round, but not turn it over." — a sheet of 3 rows by 5 columns with the holes A2, A3, A5, B2 and B5, so the boat is ten squares: A1 and B1 the mast at the left, A4 the funnel, B3 and B4 the cabin, C1 to C5 the hull. Under it the set of six, each drawn apart with its letter, by rows, `#` a square:

| Piece | Rows | Cells | Squares | What it is |
|---|---|---|---|---|
| A | `.#.` `.##` `##.` | A2, B2, B3, C1, C2 | 5 | the mirror image of B |
| B | `##.` `.##` `.#.` | A1, A2, B2, B3, C2 | 5 | right: turned half round it fills the squares E leaves |
| C | `#..` `##.` `.##` | A1, B1, B2, C2, C3 | 5 | five in stairs |
| D | `###` `###` | A1 to A3, B1 to B3 | 6 | no partner of 4 |
| E | `..#` `..#` `###` | A3, B3, C1, C2, C3 | 5 | right: turned a quarter it stands at the mast |
| F | `###` | A1, A2, A3 | 3 | no partner of 7 |

The set is the polyomino's, `{"polyomino": {"set": […], "flip": false, "pieces": 2}}`, the goal `polyomino_fill`, the key `["figure-b", "figure-e"]`, proven by the kind's solver over 16 states. Only E, and the line F the count has crossed out, reaches the top of the mast without leaving the boat; once E stands there, five squares are left, and A, B and C all have five. No board of the topic's pools of grades 1 to 3 is this boat.

| Step | Role | The child | Right | A wrong tap or state and the lesson's answer |
|---|---|---|---|---|
| 1 | Заметить | "Count the boat's squares, then each piece's. Has a piece no partner to make the boat's number? Cross it out." Taps each such piece; the program crosses it out | crosses on D and F | A, B, C or E crossed: "B has 5 squares, and other pieces have 5 too: 5 and 5 make 10. Keep B for now.", by its letter; D left: "The boat has 10 squares, and D has 6. Which piece has the 4 that would make 10?"; F left: "The boat has 10 squares, and F has 3. Which piece has the 7 that would make 10?"; otherwise: "Cross out each piece that has no partner to make the boat's number." |
| 2 | Проба | "Begin at the hardest place: the mast at the left, two squares tall and one wide. Which piece can stand there? Lay it." Taps a piece, taps it again to turn it a quarter, then taps the mast's top | the state `"polyomino": [["A1", "B1", "C1", "C2", "C3"]]`, E at the mast | nothing laid, the step's own start: «Лист пуст», "Tap a piece, turn it with more taps, then tap the top of the mast.", no mistake counted; E on the funnel, A4, B4, C2, C3, C4: "That is the funnel, and the mast is still bare. Tap E to lift it, turn it, and lay it at the mast."; C on A4, B3, B4, C2, C3: "C lies on the boat, but the mast is still bare. Which piece reaches the top of the mast?"; B on A4, B3, B4, C4, C5: the same words for B; F at the mast, A1, B1, C1, as a crossed piece may still be laid: "F covers the mast, but you crossed it out: no piece has the 7 squares it needs. Which other piece reaches the top?"; both E and B laid: "Both lie well! For now leave the mast alone: tap the other piece to lift it. It comes next."; otherwise: "Cover the mast with one piece of 5 squares, and lay nothing else yet. Tap a piece to lift it." |
| 3 | Вывод | "E stands at the mast, and five squares are left. A, B and C have 5 squares each. Which one fits? Turn each in your mind." A single choice of A, B and C, its ring the program's | a ring on B | A — the trap `turn-for-mirror`, the chip «Ловушка»: "A has its step on the right and its foot on the left. It is the mirror image: it would have to be turned over."; C — the trap `half-checked`: "C has 5 squares, but they go like stairs. Lay it in your mind: the top of the funnel stays bare." |
| 4 | Запись | "Now lay B, as you would draw it in your notebook. Turn it, but keep the same side up." Turns B half round and taps the funnel's top | the state `"polyomino": [["A1", "B1", "C1", "C2", "C3"], ["A4", "B3", "B4", "C4", "C5"]]` | E alone, the step's own start: «Лист пуст», "Tap B, turn it with more taps, then tap the top of the funnel.", no mistake counted; B alone: "B lies well. Now lay E at the mast again."; nothing laid: "The boat is bare. Lay E at the mast, then B on the squares left."; otherwise: "Both pieces must cover every square of the boat. Tap a piece to lift it, and try another way."; a lay the rules refuse, as B not turned yet: the widget's own words under the panel, "The piece does not fit on the board there.", and the state does not change |

- **Step 2 has a goal of its own.** Its state is half the way and does not meet the scene's `polyomino_fill`, which the modules' gate asks of a state unless the step has its own: `"goal": {"polyomino_empty": {}}`, met by every state, with the key 0, the fewest squares left bare. The kind's solver proves it, the vector `pieces-3-key-mast`, and reaches the step's state.
- Step 1 takes the six pieces; step 3 takes A, B and C alone, the pieces no earlier step marked or laid. The crosses of step 1 stand on steps 2 to 4 and the ring of step 3 on step 4, so step 3 expects the crosses again. Steps 3 and 4 open with E laid, a move of their view, so a child who comes to them by the stages' list finds it there.
- No step hides a part: the count at step 1 is the count of every piece, and the panel does not move between steps.
- The praise: "The boat has 10 squares. D has 6 and F has 3: no piece has the 4 or the 7 they need. The others have 5 each."; "E stands at the mast. No other piece of five reaches its top without leaving the boat."; "B! Turn it half round. The funnel is on top, the step on the left, the foot on the right."; "B and E cover the boat: ten squares, none bare, and nothing turned over."

**Three pieces at step 3, not two.** The choice is not between the right piece and its mirror image alone, as C has five squares too: with two left a guess is right every other time, and `half-checked` would have no piece of its own.

**Загадка and Шкатулка** stand on the flag: a sheet of 3 by 5, blue but for the hole A2, A3, B3, C3 and C4, a Z of five; five patches, each a task's option that gives the polyomino one shape with `flip: false`, on a scene that allows no operation of its own, the goal `shape_fills`, the key `option-d`. "Which patch fills the hole in Mira's flag? It may be turned round, but not turned over." The options by rows: A `.##` `.#.` `##.`, the mirror image; B `.##` `##.`, four squares; C `##.` `.##` `..#`, five in stairs; D `..#` `###` `#..`, right, turned a quarter; E `..#` `###` `##.`, six squares.

- Загадка: a tap on a patch is the kind's tap on an option, and `app` keeps the guess, "You chose A. Now let's find out together."
- Шкатулка, step 1: cross out what cannot fit by its count, at «Проверить» — B and E, right. D crossed — the trap `turned-is-different`: "D has 5 squares too. It only lies turned: it is still the same patch."; A or C crossed: "A has 5 squares, as the hole has. Keep it for now."; B left: "Count B's squares. And the hole's?"; E left: "Count E's squares again. And the hole's?"
- Шкатулка, step 2: a single choice of A, C and D — D, right; A, the trap `turn-for-mirror`: "A looks like the hole, but its ends go the other way. It is the mirror image: it would have to be turned over."; C, the trap `half-checked`: "C has 5 squares, but they go like stairs. In the hole three squares stand in a line."
- Then why D, a fork of four: "It has 5 squares, as the hole has" — "A and C have 5 squares too. What else must fit?"; "I counted, then turned the ones left in my mind", right; "It looks most like the hole" — "A looks even more like it, but it is the mirror image. Turn D and see."; "My grown-up knows why already", right as the second.

**Развилка** keeps the boat with E's five cells painted yellow, `marks` of the sheet, and the pieces A, B and C alone, `"pieces": 1`, with `lay_on` beside the polyomino, `{"on": "hole"}`: a painted cell is no cell to fill, so a piece is laid over the five squares left. "E and B make the boat. A and C have 5 squares too. Can A or C take B's place?" Four options in the tutor's panel, the right one third:

| Option | Move | What is seen | Words |
|---|---|---|---|
| Lay A in B's place | `lay_on {"piece": "a"}` | A faded on A4, A5, B3, B4 and C4; rings on C5, bare, and on A5, outside | "One square stays bare, and one lies outside the boat. Turn A any way you like: it is always so." |
| Lay C in B's place | `lay_on {"piece": "c"}` | C faded on A3, B3, B4, C4 and C5; rings on A4, bare, and on A3, outside | "C has 5 squares, but the funnel stays bare, and one square lies outside the boat." |
| No: the count fits, the shape does not | none | the boat as it was | right: "Yes! C has another shape, and A is B turned over. A turn never makes a mirror image." |
| Yes, A: it only needs one more turn | none | the boat as it was | the trap `turn-for-mirror`, the chip «Ловушка»: "A turn is not enough: its step stays on the wrong side. Lay A there and see." |

The scene has the goal `polyomino_fill` and the key `["figure-b"]`. A lay changes nothing but the piece laid over, which the next pick replaces; a fork has no score, and a pick that is not right leaves the step open.

**Сам**, four twins of tasks of the topic, each with a `choice` slot, of the class `which-piece-fits`; the statements, traps, solutions and phrases of leaks are the pool's in both languages, but for the deck's painted side and the sentences of two solutions, the keys' and the crown's, that point to a picture a twin does not have:

| Twin | Of | What it asks | Scene | Key |
|---|---|---|---|---|
| `pieces-cells-robot-cuts-wrong-key` | `pieces-robot-cuts-wrong-key` | which of five keys is not the others turned round | five options of one shape each, `flip: false`, goal `odd_shape` | B |
| `pieces-cells-dog-stickers-on-bag` | `pieces-dog-stickers-on-bag` | which two of five stickers make the dog, all of five squares, two of them mirror images | the dog, ten squares on a sheet of 4 by 4; a set of five, `flip: false`, `"pieces": 2`, goal `polyomino_fill`, key `["figure-b", "figure-d"]` | "B and D", of "A and B", "A and D", "B and D", "B and E", "C and D" |
| `pieces-cells-toy-ship-deck-repair` | `pieces-toy-ship-deck-repair` | which of five pieces of six mends the deck, one of them the mirror image | a painted sheet of 5 by 6 with a hole of six, five options, goal `shape_fills` | D |
| `pieces-cells-puppet-king-crown-spare` | `pieces-puppet-king-crown-spare` | which of five pieces is left over when four cover the crown | the crown, 16 squares on a sheet of 4 by 5 with the holes A2, A4, D1 and D5; the set, `flip: false`, `"pieces": 4`, goal `polyomino_fill`, key `["figure-a", "figure-b", "figure-c", "figure-d"]` | E |

The crown asks what the map calls the count of all the pieces: 21 squares in the set and 16 in the crown, so the piece left over has 5, and only then the shapes decide among three. The goal's key is the four pieces laid, so the `option_keys` of the twin give each letter the four others. The kind's solver proves all four. The pool's deck is brown and its pieces green, which the panel does not draw: a sheet's cell is painted `red`, `blue`, `green` or `yellow` and a figure has the widget's one colour, so the twin's statement says "painted on one side only, and the painted side must be on top" in place of green, and its deck is yellow. Copies of one piece that cover a board are not taken: it is grade 2's idea, and these four carry both of grade 3's, no turning over and the piece left over. The tangram stays on the handwriting sheet, the debt row Д46 of `widgets`.

**Узнай**, three cards of `cards`: "A card is turned a quarter round. What does it look like now?" — "That one turns a whole card with its picture — it is Mirrors, folds and layers."; "Which two pieces make the raft?", right; "How many squares does the pond cover?" — "That one asks how big a shape is — it is Area on squares." The signs of the class: a board or a hole, and pieces drawn apart; "may be turned round, but not turned over"; which piece fits, which two make it; which piece is left over, how many cover it.

## The mechanics, beyond grade 2's lesson

The sheet, the tool bar, the verdicts and their rings, the tutor's panel, the stages' pop-over with «Для взрослого» at its foot, the end, the flat panel of `cells`, its slots, its turns by taps and the widget's words are grade 2's lesson of pieces', unchanged. What differs:

- **A lay in the middle of the Key.** Step 2 lays one piece and is judged, and the piece stays laid: its slot keeps its outline and its letter stands on the boat. The first of two laying steps teaches the move on one piece, and the last lays only the second.
- **Hints.** «Подсказка» gives the step's leading question once and shows parts by `highlight`, never the answer: Загадка and Шкатулка's first step the hole, "Count the squares of the hole. Which patches have as many?" and "How many squares has the hole? And each patch?"; step 1 A1 and A4, "The boat has 2 squares in the top row, 3 in the middle and 5 below. How many in all?"; step 2 A1 and B1, "The mast is long and thin. Which piece has a long straight arm?"; step 3 A4, B3 and C5, "Turn each piece: one square on top, like the funnel. Is its step on the left?"; step 4 `figure-b`, "Turn B half round: then one square stands on top, like the funnel."; Развилка `figure-a`, "Lay A in B's place: which square stays bare?"; Шкатулка's second step `option-a`, `option-c` and `option-d`, "Find three squares in a line. Which way does each end go?"
- **The instructions of the Key are one line on a phone**, so that the boat and the six pieces with their letters stand in sight together: "Tap each piece with no partner.", "Turn a piece, tap the mast's top.", "Tap the piece for the squares left.", "Turn B, tap the funnel's top."
- **The sizes.** The mockup's cells are its own; the kind lays by the panel's width, measured on these scenes, the cell and the panel's height in pixels:

| Scene | Phone, 298 wide | iPad, 640 wide |
|---|---|---|
| the flag, five patches | 28, 340 high, rows of 3 and 2 | 36, 292 high, one row |
| the boat, six pieces | 28, 340 high, two rows of 3 | 30, 256 high, one row |
| Развилка, three pieces | 28, 222 high, one row | 48, 364 high, one row |
| the dog | 24, 376 high | 30, 316 high |
| the keys, no board | 20, 238 high, two rows | 36, 390 high |
| the deck | 20, 348 high | 28, 328 high |
| the crown | 26, 374 high | 36, 364 high |

The kind takes a cell up to 4 pixels smaller where the set then takes a row less, which gives the fork and the keys their height on a phone.

The deck and the keys take no tap on a cell, as their scenes name no move; every other target is 24 by 24 or more.

## What this lesson needs that is not there yet

The lesson is built: `lessons/pieces.yaml` of `olympiad-tasks-3`, its four tasks `pieces-cells-*` and the class `which-piece-fits` stand on `cells` seen flat as it is, its solver, moves and goals. What is still missing, and the lesson does without:

1. **The boat on a phone** (`app` and `widgets`, to look at on the stand): the panel of the Key is 340 high, two rows of three pieces, and a smaller cell gives no fewer rows, so the lower row, with E in it, may lie under the sheet's foot, while the child turns E there and taps the mast above.
2. **The widget's words.** The kind says «фигура» and «доска» in its refusals and the labels of its parts, the lesson «фигурка» and «поле». Both are understood; making them one is a wish, not a need.

## Where the work falls

The lesson is built in `widgets`, whose vectors `pieces-3-*` and the four of Сам, `pieces-` and the pool task's name, are its scenes, and in `modules`; what remains is a look at the Key on a phone. `spec` has nothing beyond this brief and its mockup.

## The adult's card

- **Today's idea**: count the board's squares, then each piece's, and cross out what cannot fit. Then begin at the narrowest place, where few pieces can lie. A piece turned round is the same piece; its mirror image is another one.
- **Draw it**: write the board's count beside it and each piece's count under it; cross out the pieces with no partner; ring the two that make the board; draw both into it in pencil. The drawing: "boat 10 · A 5 · B 5 · C 5 · D 6 · E 5 · F 3", D and F crossed out, B and E ringed.
- **Spot such a task**: a board or a hole, and pieces drawn apart; "which piece fits", "which two make…", "which piece is left over", "how many cover"; "may be turned round, but not turned over".
- **Ask, don't tell**: "How many squares has the board? And all the pieces together?"; "Where is the board narrowest? Which piece can lie there?"; "Is that a turn, or did you turn it over?"
- **Mistakes, and what to say**: takes the mirror image — "Cut it out and keep the same side up. Does it fit now?"; the count fits, the shape does not — "Lay it: does a square stay bare?"; rejects the right piece because it is turned — "Turn it. Is it still the same piece?"; for a piece left over, tries them all — "How many squares are too many?"
- **Please don't**: turn a piece over to make it fit; stop at the count because "the numbers add up"; lay the pieces for the child.
- **A game for 5 minutes, no screen**: colour one side of squared paper and cut out a piece of five squares and its mirror image; turn them on the table, coloured side up, and take turns to say which is which.
- **How to praise**: the way, not the answer — "You began at the narrowest place."
