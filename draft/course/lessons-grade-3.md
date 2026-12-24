# The lessons of grade 3: the map

For the session that writes or changes a lesson of grade 3 of `olympiad-tasks-3`, its brief or a kind of `widgets` it stands on. Each topic's row says what its lesson teaches beyond grade 2 — for a topic new to the course, its first step —, on which widget kind it stands, what that kind lacks and which tasks stay out of the lesson; each kind's section gathers what the lessons ask of it, each need once. Read «For every row», «Numbers to 1000, every kind», your topic's row and its kind's section. The words, numbers and scenes of a lesson are in its file `lessons/<topic>.yaml` and its brief `draft/lesson-3-<topic>/`; the idea of a topic and its catalog of mistakes are the module's sources. It is a draft, like the rest of `draft/`: where it differs from the documents, the documents win.

## For every row

- **The lesson's way** is that of grades 1 and 2: Загадка, Ключ, Развилка, Сам, Узнай, Шкатулка; each component one panel of a standard kind; each step a tap or a choice judged by a program, or a state of the widget the step expects at «Проверить». A lesson of grade 3 teaches grade 3's olympiad step — numbers to 1000, × and ÷, two or three thoughts one after another, more conditions.
- **Touches.** No lesson of grade 3 needs a touch beyond the taps of a lesson's step — cross out, ring, joined ring, tick, bar, hop — and the moves of its kind. No step is a drawing that AI checks.
- **A number** is picked in the tutor's panel as a single choice, or written by a move of the kind. A kind holds the picture and the state, not every number of the chain.
- **The Key's numbers** are the lesson's own, chosen here so that no example of the topic's idea has them; the brief checks them against the topic's pool too, for the leak check. Texts keep the module's limits of reading: 18 words a sentence, 70 a statement, numbers to 1000; a half, a third and a quarter are words; no real currency.
- **The Fork** plays its options as moves from the step's position, a few told in words alone; a single choice follows it. Its trap is a mistake of the topic, named here by its ID in `mistakes.md`.
- **The Box** asks the Riddle again on the Key's kind, then why; its card is the row's technique, an ID of `ways.md`.
- **The kind** is the one the Key, the Fork and the Box stand on. Узнай stands on `cards`.
- **Сам** is four twins of the topic's tasks on the lesson's kind, each with a `choice` slot. The pool was being written when this map was, so a row names the four ideas; the lesson picks the tasks and names its twins `<topic>-<kind>-<slug>`.
- **Off** names the ideas of the topic that stay on the handwriting sheet because the kind does not draw them or they ask another step.
- **Lacks** says what the kind does not have at the release the map was read against, `kinds/` of `widgets` on the epic's branch: «Key» is needed by the Key or the Fork and a lesson cannot go without it; «Сам» is wanted for twins alone and may wait as a row of `widgets`' `run/DEBT.md`. «Nothing» means the scenes of the Key and the Fork, or scenes of their form, were proven by the kind's solver as it stands.

## Numbers to 1000, every kind

A limit is raised only where a lesson asks it. What a solver pays was measured on scenes with the limit moved; the limits of states are 5,000 for `line`, `bars`, `boxes`, `tree`, `sums`, `expr`, `logic`, `cycle`, `dots` and `solids`, 3,000 for `cells`, `cards` and `balance`, and 20,000 for a game.

- **`sums` — cheap.** Numbers are domains of the core of constraints, not states: a wall of three rows with numbers to 1000 is proven in 19 ms, a cross of cards to 100 in 6 ms, as at 100. A figure holds three-digit numbers, a column three-digit operands.
- **`tree` coins — cheap.** The states are the coins on the tray, whatever is written on them: a purse and six kinds of coin with a price of 865 take 76 ms, a tray of eight. Coins of any whole number and prices to 1000 are for Сам alone.
- **`expr` — cheap, but for a supposed number.** Chains with boxes to ±500 and tiles to 1000 are proven, a turned machine of two boxes in 277 ms. `suppose` of any number from 0 to 1000 passes the limit of states: the scene names the few numbers a fork supposes.
- **`balance`, `line`, `dots`, `bars` strips — exact arithmetic.** The key is read off the scene, so a larger number adds no state. `line` keeps the row drawn short and reaches a place to 1000 by its rule.
- **`cycle` — small.** A peg has one state a day, 366 for a year; the dial by single minutes 720, and with the hours and minutes hopped counted apart 780.
- **`moves` — small.** Two jugs have 16 to 36 states, three with a tap to 984, three with no tap to 40; a road has one state a minute.
- **`boxes`** needs no larger number: four colours are proven as they are for the fewest that is sure, and for the unluckiest handful while the product of the counts, each with one added, stays within 5,000 — 8, 6, 5 and 4 fit, 10 of each do not.
- **`cards`, `cells`, `logic`, `solids`** keep their limits. Counts of two circles stay within 100.

## Tier 1 — foundations

### `equal-groups`

- **Grade 2:** `bars`, packing and dealing, no ×, the rest needs one more box.
- **Step:** two operations one after the other — find all the things, or one group, then go on — and say what the rest does. Technique `draw-bars`. Key on "4 trays hold 9 buns each; all go into bags of 5: how many bags for all?": 1 single choice of all the buns, 36 (13 the trap `wrong-operation`); 2 the bar of 36 cut by fives (move `cut`, state: 7 parts and a rest of 1); 3 ring the part that is no full bag; 4 single choice of the bags, 8 (7 the trap `rest-left-out`).
- **Fork:** `wrong-operation` and `stopped-early` — "3 boxes hold 60 pens; how many do 7 such boxes hold?", 140, against 64, 60 and the 4 more boxes, and 20, one box —, each played by `suppose` of the "?" or of a unit on the two bars; then the number.
- **Kind:** `bars`, the new mode strips.
- **Lacks:** Key — the mode strips: a bar of equal units with its number, `cut` by a size with a rest, the number of a unit.
- **Off:** groups of two sizes drawn whole.
- **Сам:** shared again among others; one group, then other groups; a bus for all with a rest; the full days alone, where the rest does not count.

### `digits`

- **Grade 2:** `sums`, the column, place value to 100.
- **Step:** the first place weighs most: ask what each place may hold, from the hundreds, and let a condition change the choice as late as it can. Technique `first-place-first`. Key on the cards 4, 1, 0, 7, "the smallest three-digit number": 1 single choice of the place that decides most, the hundreds; 2 single choice of its card, 1; 3 single choice of the tens, 0; 4 the last card laid (state: 104).
- **Fork:** `last-place-first` beside `leading-zero` — the smallest odd number from 6, 0, 9, 5: 509, against 605, which keeps the 5 for the ones, and 059 —, played by `suppose` of a card in the hundreds; then the card of the ones, 9, single choice.
- **Kind:** `sums`, the new figure number: places to fill from digit cards.
- **Lacks:** Key — the figure number: two to four places, a box of digit cards each used once, a 0 refused in the first place, the goals largest and smallest, odd or even.
- **Off:** the abacus; a digit counted from 1 to a number; the largest less the smallest, whose two numbers a column would show.
- **Сам:** the largest of five cards; the smallest with a 0 among them; the largest odd; the smallest odd with two cards alike. The smallest even is the Riddle's and the Box's.

### `patterns`

- **Grade 2:** `line`, a row that repeats, a far place in whole copies.
- **Step:** a row that grows: what stays, what is added, how many times it was added — one fewer than the stage. Technique `look-for-pattern`. Key on a figure of 4, 7, 10 tiles, "how many tiles has stage 15?": 1 joined ring of the tiles that stage 2 added; 2 a hop on each gap from stage 1 to stage 5, four of them; 3 single choice of the times the step is added by stage 15, 14; 4 single choice of the tiles, 46 (49 the trap `off-by-one`).
- **Fork:** `doubled-the-place` — stage 5 has 16, so stage 10 has 32 —, beside `wrong-rule`, 40: each played by `suppose` near the row's start, where it does not hold; the right way played as five more steps to stage 10; then a single choice of the count, 31.
- **Kind:** `line`, things on places, the goal `pattern` by number.
- **Lacks:** nothing: a figure of squares as a thing, those added in a colour of their own and those only drawn, its count its number for the rule; numbers to 1000; a step that grows; the goal the stage that has so many; a hop over a gap between two figures.
- **Off:** figures of matches and dots, whose shapes the look does not draw; all the stages added.
- **Сам:** a far stage of a figure; a row of seats told by numbers; the stage that has so many; a staircase whose step grows.

### `attributes`

- **Grade 2:** `cards`, two circles, the middle or the neither in one step.
- **Step:** the middle is on the way: from two totals to a part, or to a whole circle never told. Technique `middle-first`. Key on 46 children, 24 ski, 10 of them skate too, 6 do neither, "how many skate?": 1 ring the part of those who do neither; 2 pick the children in the circles, 40; 3 pick those who only skate, 16; 4 the last empty part's number written (state: 14 beside the 16); 5 pick all who skate, 26 (16 the trap `kind-too-narrow`, 32 `neither-forgotten`).
- **Fork:** `shared-once` — two totals that come to more than the children, the extra taken as those left over, not as the middle — beside `neither-forgotten`, each laid by `suppose` as the parts' counts.
- **Kind:** `cards`, the mode two circles.
- **Lacks:** nothing: a whole circle, a circle's own part, exactly one of the two and the most of the neither are proven today.
- **Off:** trees of questions; a number in the wrong part (Д84 of `widgets`); a grid of creatures.
- **Сам:** a whole circle; a circle's own part; exactly one of the two; the most who do neither.

### `lengths`

- **Grade 2:** `dots`, the plane figure walked round, a staircase pushed out.
- **Step:** where shapes touch, the sides go inside and are edge no longer; count the sides left, or go back from them to one side. Technique `count-in-order`. Key on three equal squares in an L, a side 5 m: 1 cross out each side that has gone inside, two of them; 2 walk round the edge (move `walk`, state); 3 single choice of the sides on the edge, 8; 4 single choice of the perimeter, 40 (60 the trap `inner-sides-counted`).
- **Fork:** `inner-sides-counted` backwards — two squares in a row go round in 66 cm: 6 sides of 11, so one square goes round in 44, against 33, the 66 shared by two —, beside the side inside counted too, 66 shared among 7 lines; each played as the sides it counts; then a single choice of the perimeter.
- **Kind:** `dots`, the plane figure.
- **Lacks:** nothing for the lesson: inner sides are parts of their own, never walked nor counted, and an equal side is told by the whole perimeter. Left out of Сам: the way round one square as a goal (Д123 of `widgets`), a length told of a run of sides ("36 cm along the top").
- **Off:** the map of roads; metres and centimetres in one figure.
- **Сам:** a row of two squares; three boards joined; back from the edge to a side of a rectangle; two squares in an L.

### `area` (new)

- **Step:** the area is the squares a shape covers: count the whole ones, then put the halves together in twos. Technique `halves-to-wholes`. Key on a boat of 9 whole squares and 6 halves: 1 cross out every whole square as it is counted; 2 join the halves two by two (move `join`, state); 3 single choice of the wholes they make, 3; 4 single choice of the area, 12 (15 the trap `halves-as-wholes`, 9 `halves-left-out`).
- **Fork:** `halves-as-wholes` beside `halves-left-out` on a slanted figure of 7 whole squares and 4 halves, 9 against 11 and 7, each played as the parts it counts, ringed; then the area.
- **Kind:** `dots`, the new mode area: a figure with corners on squared paper. Not `cells`, whose quarters of a square are not drawn and whose cell holds one colour: a half would be a second form of cell in every reader of the kind, while `dots` has the figure by its corners and the lattice's cells as parts.
- **Lacks:** Key — the figure on a lattice, its whole squares and halves as parts, `join`, the goal `area` by exact arithmetic, the ways of counting to suppose. Сам — the box round a figure, a corner of 1 by 2 or 1 by 3 half of its box; two figures and how much larger one is.
- **Off:** areas with no squares drawn; squares of all sizes on a board; the thick-lined beds.
- **Сам:** a house with a roof; a figure with halves on every side; how much larger; a corner that is half of a rectangle.

### `pieces`

- **Grade 2:** `cells`, two pieces that make a shape of 16 squares at most.
- **Step:** a piece may turn and not turn over, so its mirror image is another piece; and the count of all the pieces says which is left over. Technique `count-in-order`. Key on a boat of 10 squares and six pieces, "which two make it? A piece may not be turned over": 1 cross out the pieces that have no partner to make 10; 2 a piece laid at the narrow end (state); 3 single choice of three pieces of five, one the right one's mirror image, one whose count alone fits; 4 both laid (state).
- **Fork:** `turn-for-mirror` beside `half-checked` — the count fits, the shape does not —, played by `lay_on`.
- **Kind:** `cells`, the flat panel of pieces, `flip: false`.
- **Lacks:** nothing: a pair out of six with a piece and its mirror image in the set, and four pieces of five over 20 squares, are proven today. Four pieces laid near the limit of 3,000 states: a board whose pieces lock at a corner stands, a loose one does not.
- **Сам:** the piece that is not the others turned; two of five that make a shape; a hole of six squares; the piece left over when four cover the board.
- **Off:** the tangram (Д46 of `widgets`).
- **Сам:** a hole and a mirror image; a pair of five; the piece left over; the odd one among turned copies.

### `mirror-and-turn`

- **Grade 2:** `cells`, one move of a card, one hole through two folds.
- **Step:** two things one after the other, undone from the last to the first: a sheet folded twice opens one fold at a time, and each hole is copied across its fold. Technique `open-fold-by-fold`. Key on a sheet of 4 by 6 folded top onto bottom, then left onto right, a star punched through on no fold: 1 single choice of the layers under the punch, 4; 2 the last fold opened (move `unfold`, state: 2 stars); 3 cross out the pictures whose stars are not mirrored across that fold; 4 the first fold opened (state: 4 stars); 5 single choice of the open sheet.
- **Fork:** `one-fold-only`, played as the last fold opened, beside `missed-case`, a hole in one layer of the four, told in words; the right one played as both folds opened; then the picture.
- **Kind:** `cells`, paper on the flat panel.
- **Lacks:** nothing: `unfold`, one fold at a time from the last, the holes copied across it, and the way back; paper only shown; a second punch, a snipped corner; a card mirrored and then turned.
- **Off:** clear cards with half squares; a slanting fold; the piles, whose step is grade 2's.
- **Сам:** a sheet folded twice the same way, two corners snipped; two holes through two folds; two corners snipped, one at a fold; a card mirrored, then turned.

### `views`

- **Grade 2:** `solids`, a building of 20 cubes and its views.
- **Step:** count by layers, a layer a times table fact, and count what is not there: cubes taken out, a tunnel, the cubes that fill a box. Technique `layer-by-layer`. Key on a block 4 wide, 3 deep, 2 high without its 4 upper corners: 1 single choice of the cubes in the bottom layer, 12; 2 the top layer lifted off (move `lift`, state); 3 single choice of the cubes left in it, 8; 4 single choice of all, 20 (a smaller count of those in sight the trap `counted-only-seen`).
- **Fork:** `double-count` — a block 4 wide, 3 deep, 3 high, a tunnel from front to back and one from side to side that cross: 30 left, against 29, the shared cube taken twice, and 32, only the mouths —, played as the tunnels taken; then the count.
- **Kind:** `solids`, the building.
- **Lacks:** nothing in the kind: a block by its three sizes to 36 cubes, the corners and tunnels a scene names, the layers that lift, all or those named, and the goals how many are left, how many fill the box and which layers are lifted are there. The state holds which named cuts are taken and which layers lifted, 128 at most for four cuts and three layers, never any cube: 27 free cubes would pass every limit. Сам — a touch on the panel (Д360).
- **Off:** the fewest cubes of two views; five buildings to choose among.
- **Сам:** a building by layers; a box to fill; corners taken; two tunnels at different heights, which share no cube.

### `paths`

- **Grade 2:** `cells`, a strip of arrows with a frame that repeats.
- **Step:** a walker that turns: "step" goes the way it faces, a turn changes the way and not the square, and a frame with a turn runs on in a new way each time. Technique `point`. Key on a robot that faces up, a frame of "step, turn right, step" run twice, then one step: 1 the first run walked (state: the square and the way); 2 single choice of the square its next step leads to, the one to the right, not the one up the page; 3 the second run walked (state); 4 single choice of the thing it ends on.
- **Fork:** `frame-once` beside `way-not-turned` — a frame of "step, step, turn left" run 6 times: four runs come home, so it ends where 2 do —, played by `walk_option` of 1, 2 and 4 runs to find when it is home; then the thing that 6 runs end on.
- **Kind:** `cells`, the flat panel of ways.
- **Lacks:** Key — the items step, turn left and turn right in a strip and its frame, a walker drawn with the way it faces, the same in `walk_option`; today an arrow names a side of the page. Сам — the goal what it faces at the end.
- **Off:** streets with blocks and barriers; friends who meet.
- **Сам:** a program with two turns; a frame, then more commands; a frame that comes home; a safe program among five.

## Tier 2 — rules

### `nets` (new)

- **Step:** a net's square becomes a face: make one square the bottom, stand its neighbours up as walls, and see what comes to lie on top. Technique `round-the-base`. Key on a net with a bend, a picture on each square, "which is opposite the rocket?": 1 the neighbours of the bottom folded up (move `fold`, state); 2 single choice of the square that still has to come over the top; 3 it is folded and the cube closed (state); 4 single choice of the picture opposite the rocket.
- **Fork:** `opposite-for-next` — the square that touches the snowman on the paper — beside `wrong-part`, across a corner from it, each played as that square folded beside the snowman's; then the picture.
- **Kind:** `solids`, the new mode net.
- **Lacks:** Key — the mode net: six squares on squared paper with a picture or a colour each, one named the bottom, `fold` of a square whose neighbour is already placed, the cube closed or two squares on one face, the goal opposite. At most 32 states of folds, 224 beside seven options. Сам — which shape is a net, a square of six whose cube does not close (`six-squares-enough`); which cube a net makes, the order round a corner (`folded-inside-out`).
- **Off:** nets with no row of three in five coloured options.
- **Сам:** opposite in a row of four; opposite past a bend; a die's hidden faces, which the kind has; which shape folds into a cube.

### `compare-groups`

- **Grade 2:** `bars`, rows paired, half the gap moves.
- **Step:** "times as many" is a number of equal parts; count the parts the told number covers — all of them for a sum, the extra ones for a difference. Technique `draw-bars`. Key on "Mia has 4 times as many shells as Ben. That is 33 more than Ben has": 1 joined ring of the parts Mia has more, the brace of 33 hidden; 2 a pick of how many parts are 33, 3 (4 the trap `parts-miscounted`); 3 a part's number written, 11 in every part (state); 4 single choice of Mia's shells, 44.
- **Fork:** `more-for-times` beside `parts-miscounted` — "4 times as many, 60 together": 12 and 48, against 28 and 32, 4 more, and against 60 in four parts —, played by `suppose` of a part's number; then a single choice of the number, 48.
- **Kind:** `bars`, the new mode strips.
- **Lacks:** nothing: the mode strips, with a part of its own number beside the units and a brace a step hides.
- **Off:** ages told at two moments; a gift that makes two equal.
- **Сам:** a sum and "times"; a difference and "times"; "times" and some more; three bars.

### `ordering`

- **Grade 2:** `line`, a long queue counted from both ends.
- **Step:** join clues through the name they share, whatever way round they are told, and see that a name no clue speaks of takes the place left. Technique `chain`. Key on a queue of five, Kit last; "Leo is right in front of Sam. Sam is right in front of Eva. Leo is not first. Where is Nia?": 1 the name in both clues marked by the pen; 2 the three joined names laid (move `fill`, state); 3 single choice of the only place left, beside "It cannot be told"; 4 the name laid there (state).
- **Fork:** `one-clue-only` beside `guessed-undecided` — a queue open in one spot and sure at the place asked, against "It cannot be told" —, played as whole lines supposed; then the answer.
- **Kind:** `line`, the queue by clues.
- **Lacks:** nothing. With `fill` one of five names is given, as five free places pass the limit of states; six names stand with `choose`.
- **Off:** cards swapped (Д90 of `widgets`); the length of a line from two children who have passed one another.
- **Сам:** a chain of five told in a mixed turn; a "right in front of" and a "not"; one who passes another; an open place, where it cannot be told.

### `shape-sums`

- **Grade 2:** `balance`, rows of shapes read one after another.
- **Step:** no row can be read alone, so the rows are added first: three pairs together hold every shape twice. Technique `add-all-pairs`. Key on ▲ + ● = 17, ● + ■ = 13, ▲ + ■ = 20: 1 the three rows joined into one (move `join`, state: two of each, 50); 2 the row halved (move `halve`, state: one of each, 25); 3 single choice of the row to take off to leave ■; 4 single choice of ■, 8.
- **Fork:** `pairs-not-halved` beside `wrong-operation` — a diamond, a star and a circle in rows of 22, 25 and 33, all three together 80, 47 or 40 —, each option played on the three rows joined; then the number.
- **Kind:** `balance`, rows of shapes.
- **Lacks:** nothing in the kind for the lesson: `join`, `halve`, the goal `joined` of what the new row holds and numbers to 1000 are there. Сам — a touch on the panel (Д360). A sign × before a shape, a unit beside a number, and several of one thing against several of another, halved or shared, wait (Д119 of `widgets`).
- **Off:** four shapes over four rows (Д86 of `widgets`); a kilogram beside grams.
- **Сам:** a weight beside three things alike; three pairs, all together; three pairs, one of them; two rows added and halved twice.

### `number-puzzles`

- **Grade 2:** `sums`, a grid and a wall, the line with one empty place.
- **Step:** a place on two lines is counted twice: what the lines make less what the cards make is the shared place. Technique `middle-first`. Key on a cross, the cards 1, 3, 5, 7, 9, both lines 17: 1 ring the place on both lines; 2 single choice of all the cards, 25; 3 single choice of the two lines, 34; 4 single choice of the middle, 9; 5 the cross filled (state).
- **Fork:** `shared-once` — a wall of three rows, 41 on top, 12 and 9 at the ends of the bottom: 10, against 20, the middle brick counted once —, played by `suppose` of the brick, the brick that breaks ringed; then how many times the top counts it, single choice.
- **Kind:** `sums`, the figures cross and wall.
- **Lacks:** nothing. Left to the pool's own tasks — a wheel of three lines, a ring whose box is the sum of its two circles, a wall of times.
- **Off:** a star of five points; a square with the nine cards told.
- **Сам:** a cross of nine circles with a full line; a wall down from the top, to 560; a triangle with a full side and an empty corner; the middle of a cross from its five numbers.

### `rules`

- **Grade 2:** `expr`, the machine that doubles, halves and adds, turned back.
- **Step:** the way back through × and ÷: the last box is undone first, each by its opposite. Technique `work-backwards`. Key on "? → × 3 → − 14 → 40": 1 single choice of the box to undo first; 2 the middle tile filled going back (state: 54); 3 single choice of what went in, 18; 4 the turned machine, + 14 and ÷ 3 (state).
- **Fork:** `undid-from-the-start` beside `not-undone`, played by `suppose` of a number the scene names, the tile out ringed; then the box to undo first.
- **Kind:** `expr`, the chain and the turned machine.
- **Lacks:** Key — boxes "×2" to "×10" and "÷2" to "÷10", each the other's opposite, a ÷ that leaves a rest refused; tiles and boxes to 1000; the numbers to suppose named by the scene. Сам — four to six boxes; two machines side by side.
- **Off:** rule cards and walks along arrows (Д49 of `widgets`).
- **Сам:** a machine back through two boxes; through three; a story of sharing told back; a hidden box.

### `clocks`

- **Grade 2:** `cycle`, the dial by five minutes, forwards across an hour.
- **Step:** hours and minutes back through a whole hour, for an hour has 60 minutes and not 100. Technique `through-the-hour`. Key on "the clock shows 1:15, the walk took 2 hours 40 minutes": 1 the hours taken back (state: 11:15); 2 the minutes back to the whole hour, a hop each five (state: 11:00); 3 single choice of the minutes still to go, 25; 4 the clock turned to the start (state: 10:35).
- **Fork:** `hour-as-hundred` — 11:15 less 40 as 10:75 — beside `past-sixty`, 11:35, played as the clock turned back; the first in words alone, as no clock shows it; then the time.
- **Kind:** `cycle`, the dial.
- **Lacks:** Key — hops of an hour and of five minutes in one scene, a duration past 120 minutes asked beside them. Сам — single minutes; how long in hours and minutes from single minutes.
- **Off:** the line of time and the bus that comes again; clocks that are fast or slow, in single minutes until they stand.
- **Сам:** hours and minutes on; hours and minutes back; back past 12; how long.

### `calendar`

- **Grade 2:** `cycle`, a wheel of days to 31 days on, months hopped.
- **Step:** the days left over of whole weeks, across a month's end: a month moves the weekday on by what its days leave. Technique `whole-parts-off`. Key on "5 March is a Tuesday; which day of the week is 5 May?": 1 single choice of the days March leaves over, 3; 2 the peg moved on by them (state: Friday, 5 April); 3 single choice of April's, 2; 4 the peg moved on (state: Sunday).
- **Fork:** `month-length`, every month four whole weeks, beside `quotient-for-rest`, on by the 8 weeks, each played as the peg's way; then the day.
- **Kind:** `cycle`, the wheel of days.
- **Lacks:** Key — `after` and `before` past 31 days, whole weeks folded, to a year; a mark on the wheel for a date reached. Сам — a page of two months, a date some days on across the month's end.
- **Off:** the day of the 1st told by how many Sundays there are.
- **Сам:** a number of days on, past two months; the same date a month on; a month back; the last Thursday of a month.

### `cutting`

- **Grade 2:** `cells`, four parts of a square cake, the cut chosen.
- **Step:** three parts of a figure with steps, each lying another way round: the count first, then the shape, a part turned the same part. Technique `count-in-order`. Key on a cheese of 15 squares for three mice: 1 single choice of the squares in a part, 5; 2 cross out the cuts whose parts differ in count; 3 cross out the cut with a part of another shape; 4 the figure cut as the option left (state).
- **Fork:** `half-checked` — as many squares, one part of another shape —, played by `lay_on`, then `turned-is-different`, which part differs, a step of its own.
- **Kind:** `cells` seen flat.
- **Lacks:** nothing: three parts that lie turned, among four cuts, a mirror image refused, are proven today.
- **Off:** half squares and dot paper (Д46 of `widgets`); two parts laid together as a square.
- **Сам:** the squares of a part; the cut in three, no part turned; the cut in four, each part turned; the cut in four with a thing in each.

### `fractions` (new)

- **Step:** a half, a third or a quarter of what is left: the whole changes, so cut only what is left. Technique `draw-bars`. Key on "90 buttons; Maya takes a third, Theo a third of what is left": 1 the bar cut in three and one part crossed out (move `cut` and `take`, state); 2 single choice of what is left, 60; 3 the rest cut in three, one part taken (state); 4 single choice of what is left now, 40 (30 the trap `rest-taken-as-whole`).
- **Fork:** `rest-taken-as-whole` on the way back — "a quarter is gone, 12 are left: how many at first?", 16, against 15, a quarter of the 12 added —, played by `suppose` of one part; then the whole.
- **Kind:** `bars`, the new mode strips.
- **Lacks:** Key — the mode strips: `cut` of a bar or of its rest into the equal parts the scene names, `take`, a brace over what is left. The scene names each cut's parts: with any of two to five at three levels the graph has 1,999 states and 15,992 beside the numbers, with named ones 36 and 288.
- **Off:** figures cut in unequal parts; a share of a drawn grid to colour.
- **Сам:** back to the whole after one part; a part of what is left; two parts, both of the whole; two parts of one whole compared.

### `matchsticks` (not in grade 2)

- **Grade 1:** `dots`, a stick moved inside one digit.
- **Step:** ask what can become what: one stick goes from a symbol to another, a sign among them. Technique `try`. Key on "9 − 4 = 7", one stick moved to make it true: 1 single choice of what − becomes with a stick more, +; 2 cross out the digits that can give no stick and stay a digit; 3 the stick moved from the 9 to the sign (state: 3 + 4 = 7); 4 single choice of the sum.
- **Fork:** `not-one-move` — a true sum two moves away — beside `half-checked`, one move and a sum still false, each option played as its sticks moved; then the sum.
- **Kind:** `dots`, texts of sticks.
- **Lacks:** Key — a stick moved between two symbols and to or from a sign, a sign's sticks and free places parts as a digit's are; today `move` refuses two places that are not of one number. With one stick moved at most a text of eight symbols has 44 to 229 states. Сам — sticks taken away, the squares left; a row of squares gone on with.
- **Off:** triangles in a triangle; the fewest sticks to take.
- **Сам:** a stick inside a digit, over a ten; from digit to digit; from a sign to a digit; the sticks of a longer row of squares.

### `posts-and-gaps`

- **Grade 2:** `line`, one gap told, gaps and cuts counted.
- **Step:** several gaps are told together: find the worth of one first, then of the gaps asked. Technique `one-gap-first`. Key on "from the 1st tree to the 5th is 36 metres; how far is it to the 12th?": 1 a hop on each gap from the 1st to the 5th, four; 2 single choice of one gap, 9; 3 single choice of the gaps to the 12th, 11; 4 single choice of the metres, 99 (108 the trap `points-for-gaps`).
- **Fork:** `doubled-the-place` — a log in 3 pieces takes 12 minutes, so in 6 pieces 24 —, played as the cuts of both logs; 5 cuts of 6 minutes are 30; then the minutes.
- **Kind:** `line`, posts, a log, a ring.
- **Lacks:** Key — a brace over several gaps with their worth, given or "?", and the goal the worth of another run of gaps. Сам — the two ways round between two posts of a ring.
- **Off:** a square garden with a post at each corner; posts moved from a line into a ring.
- **Сам:** trees from the 1st to the last; from the 3rd to the 7th; a log's minutes; the other way round a lake.

## Tier 3 — hard problems

### `remainders` (new)

- **Step:** whole parts change nothing, only what is left over decides, whether the place is 50 or 950. Technique `whole-parts-off`. Key on five fruit that repeat, "which is at place 138?": 1 joined ring of one part; 2 single choice of the whole parts, 27; 3 single choice of what is left over, 3 (27 the trap `quotient-for-rest`); 4 single choice of the fruit.
- **Fork:** `no-rest-is-first` — place 140 ends a part, so its fruit is the last and not the first — beside `quotient-for-rest`, played by `suppose` of a place of the part; then the fruit of place 141, as the ring of 140 has shown its own.
- **Kind:** `line`, things on places and the ring. It carries on from grade 2's `alternation` and `round`.
- **Lacks:** nothing: a part of up to six things, a place and a length to 1000, a row that goes on with no goal, a question of a thing with no row of options, so many passes round a ring.
- **Off:** a part that repeats told in words with nothing drawn; which jump comes first to a pad.
- **Сам:** what stands at a far place; nothing left over; how many of one kind; a ball passed round a ring.

### `coins`

- **Grade 2:** `tree`, change counted up.
- **Step:** the biggest coin first can fail: try one big coin fewer, and keep the best. Technique `try`. Key on a purse of one 50, four 20s and five 2s, a thing for 80: 1 the biggest coins laid first (state: 50, 20 and five 2s); 2 single choice of their number, 7; 3 the tray without the 50 (state: four 20s); 4 single choice of the fewest, 4.
- **Fork:** `greedy-coin` beside `first-found-not-best` — 61 from coins of 50, 20, 2 and 1: 50 first takes seven coins, three 20s and a 1 are four —, played as coins taken; then the number.
- **Kind:** `tree`, coins.
- **Lacks:** nothing: both scenes are proven today with coins of 1, 2, 5, 10, 20 and 50 and prices to 100. Сам — coins of any whole number, prices to 1000; a hidden coin of a purse.
- **Off:** darts; packs of two sizes.
- **Сам:** the fewest, the big coin first right; the fewest, where it fails, twice; the change of two things.

### `legs-and-ears`

- **Grade 2:** `bars`, 2 legs a head, the rest handed out by twos.
- **Step:** suppose all of one kind, then share what is missing by the difference of the two, not by the legs of one. Technique `suppose-all`. Key on ladybirds of 6 legs and frogs of 4, 12 heads, 62 legs: 1 single choice of the legs if all were frogs, 48; 2 single choice of the legs one change adds, 2; 3 two legs more given to a head until all are there (move `grow`, state: 7 heads); 4 single choice of the ladybirds, 7.
- **Fork:** `full-for-difference` — 9 ducks and ladybirds, 42 legs: 24 are missing, and a change adds 4, so 6 ladybirds, against 4, the 24 shared by a ladybird's 6 legs —, played as `grow` of 4, 6 and 8 heads; then the number.
- **Kind:** `bars`, heads and parts.
- **Lacks:** nothing: heads of 4 and 6 legs and of 2 and 6 are proven today, 12 heads and a whole of 100 at most. Сам — a kind told by a number card, as bunches and tickets; a picture of a tricycle; 20 to 30 heads.
- **Off:** points won and lost; a third kind in sight.
- **Сам:** ladybirds and frogs; a difference of 1 with the pictures there are; a difference of 2 or 3; the kind with fewer legs asked.

### `who-has-what`

- **Grade 2:** `logic`, one table of four by four with a hidden "no".
- **Step:** two tables at once, a clue that joins two things and names no child carried from one to the other. Technique `make-a-table`. Key on three children, a pet and a house each, "The turtle lives in the green house": 1 single choice of the clue that names no child; 2 the clues of children into both tables (`tick`); 3 a child with another house gets ✗ at the turtle, a child with another pet ✗ at the green house (`tick`, the trap `tables-not-joined`); 4 ✓ on the one place left, carried back into the other table; 5 single choice of the pet.
- **Fork:** `tables-not-joined` beside `one-clue-only`, played as `suppose` of a pair, the place that breaks ringed in the other table; then the answer.
- **Kind:** `logic`, the table.
- **Lacks:** Key — a second list with a table of its own beside the first, clues between two things ("goes with", "never with"), a goal that asks one list by the other. ✓ and ✗ stay taps with no state, and a fork supposes one pair: pairs supposed freely in both tables of four would be 43,681 states. Сам — four children in both tables on a phone.
- **Off:** creatures by their signs.
- **Сам:** three children, a clue that joins; one "no"; "goes with" and "never with"; four children and an "or".

### `missing-digits`

- **Grade 2:** `sums`, a column of two places, one ten carried.
- **Step:** the ten carried and the same letter in two columns used together, in three places. Technique `ones-first`. Key on "1AA + A6 = 2?3": 1 single choice of the column to start from; 2 A and the ten carried written (state: 7 in each place of A); 3 single choice of the hidden digit, 5 (4 the trap `missed-carry`); 4 the hidden digit and the hundred carried written (state: 177 + 76 = 253).
- **Fork:** `letter-two-ways` — a digit that fits the ones and breaks the tens — beside `missed-carry`, played by `suppose` of a digit for the letter, the column that fails ringed; then a single choice of the column that tells the digit without trying, the hundreds.
- **Kind:** `sums`, the column.
- **Lacks:** nothing for the Key and the Fork. A count of fillings or a sum of digits past 9 has no row of options (Д81 of `widgets`), and the lesson asks none.
- **Off:** codes; "It cannot be told".
- **Сам:** a hidden digit of three places; a take-away over a 0; one letter in two numbers; two letters.

### `enumeration`

- **Grade 2:** `tree`, three groups, a rule that takes ends away.
- **Step:** three places filled one after another, a branch that breaks the rule cut off at once: a 0 never stands first. Technique `grow-a-tree`. Key on the cards 0, 2, 4, 8, "how many three-digit numbers, no card twice?": 1 cross out the branch that may not grow; 2 the branch of 2 grown to its ends (state); 3 single choice of its ends, 6; 4 single choice of all, 18 (24 the trap `leading-zero`).
- **Fork:** `ignored-condition` beside `wrong-operation` — a clown's three hats, two things to hold, two rides, one hat never with the umbrella —, the tree played with and without the branch; then the count.
- **Kind:** `tree`, ways.
- **Lacks:** nothing.
- **Off:** walks through a town; ways to pay; pairs among seven friends.
- **Сам:** a number from four cards with no 0; a number from cards with a 0; four in a row, one not at an end; three groups with a pair that never goes together.

### `true-and-false`

- **Grade 2:** `logic`, the prize supposed in each box in turn.
- **Step:** look first how two sentences stand to each other: opposites hold one truth and one lie whatever happens, so the lie is found before the prize. Technique `suppose-and-check`. Key on four children, one of them lies, two of the sentences opposites: 1 joined ring of the two sentences that cannot both be true; 2 single choice of where the one lie is — "one of these two"; 3 tick the children who then surely tell the truth; 4 single choice of the child who has the prize.
- **Fork:** `trusted-a-liar` beside `rule-unchecked`, played as `suppose` of a case, the count of lies that breaks the rule ringed; then the child.
- **Kind:** `logic`, the mode of signs; the Riddle and the Box on knights and liars.
- **Lacks:** nothing: four tellers with opposites under one false sentence, and a chain closed by "three of us lie", are proven today. Сам — five or six tellers; "exactly two are true"; two rows of boxes.
- **Off:** the most or the fewest liars; a ring of children who say the same.
- **Сам:** opposites and one lie; two signs alike and one truth; a chain of three; a chain closed by a count.

### `sure-to-get` (not in grade 2)

- **Grade 1:** `boxes`, the unluckiest handful for one wish.
- **Step:** a wish of two parts fails in two ways: lay out both unlucky handfuls and keep the larger. Technique `worst-case`. Key on 6 red, 4 blue, 3 green, "2 red and 2 blue for sure": 1 the unluckiest handful short of blue taken (move `out`, state: 6, 3 and 1); 2 single choice of its number, 10; 3 the handful short of red taken (state: 1 red, 4 blue and 3 green; a scene of its own, whose goal is red alone); 4 single choice of how many are enough, 11 (9 the trap `wrong-worst`).
- **Fork:** `wrong-worst` beside `lucky-case`, played as balls taken out for each option; then the tray of the colour that came last, single choice.
- **Kind:** `boxes`, the bag.
- **Lacks:** nothing for the lesson. Beyond it — a left and a right glove.
- **Off:** kinds of different colours; bags past 24 balls.
- **Сам:** three alike of four colours; one of each of three colours; a wish of two parts; five alike where two colours run out.

### `rows-and-columns` (not in grade 2)

- **Grade 1:** `cells`, a square of 3 by 3.
- **Step:** begin where only one can go, seldom at the "?", and read a clue that is no number: two places of a row that make 6 are 2 and 4. Technique `start-where-one-fits`. Key on a square of 4 by 4 with a frame of a sum: 1 single choice of the two numbers in the frame; 2 ring the place where only one can go; 3 it is filled, and the next it opens (move `fill`, state); 4 single choice of the number at the "?".
- **Fork:** `half-checked` — a number that fits the row and not the column —, beside `one-clue-only`, played by `fill`, the line that breaks ringed; then the number.
- **Kind:** `cells`, the square to fill on the flat panel, numbers 1 to 4.
- **Lacks:** nothing for the Key and the Fork: a square with a frame is proven today. Сам — thick lines for blocks of 2 by 2, signs < and > between two cells.
- **Off:** towers seen from the edge; two places asked together.
- **Сам:** a square of things; a square of numbers with few given; blocks, or a second frame; signs, or a frame that makes 7.

### `motion` (new)

- **Step:** two movers at once: ask what one minute does to the gap — both speeds take it away when they come towards each other, only the difference when one follows. Technique `close-the-gap`. Key on "84 metres apart, towards each other, 7 and 5 metres a minute": 1 single choice of what the gap loses in a minute, 12; 2 two minutes run (move `minute`, state: the log says 72, then 60); 3 single choice of the minutes until they meet, 7 (12 the trap `one-mover-only`); 4 the road run to the meeting (state).
- **Fork:** `chase-as-meeting` — a dog 56 metres behind, 9 against 5 metres a minute: 14 minutes, against 4, the speeds added —, played as minutes run; then the minutes.
- **Kind:** `moves`, the mode road. Not `line`: a road has no places to fill and no rule of a row; what changes is two numbers, one minute a move, written in a log, which is the state, the move and the verdict of `moves`.
- **Lacks:** Key — the kind, with its mode road: two movers with their speeds and sides, the gap, `minute`, the log, the goals meet, catch up and how far apart.
- **Off:** who of four comes first; a speed asked back from the meeting; once round a lake.
- **Сам:** two who go apart; towards each other; how far apart before they meet; one follows the other.

### `pouring` (new)

- **Step:** only empty and full are sure; write what each jug holds after every move, and never come back to a line that is there. Technique `log-moves`. Key on jugs of 3 and 8 litres and a tap, "2 litres in the fewest moves": 1 the big jug filled and poured into the small one (state: 5 and 3); 2 single choice of what stays in the big jug; 3 the small one emptied and filled again (state: 2 and 3); 4 single choice of the moves, 4.
- **Fork:** `first-found-not-best` beside `poured-past-full` — 4 litres with jugs of 3 and 5: the big jug first takes 6 moves, the small one first 8 —, played as moves, the two logs side by side; then the number.
- **Kind:** `moves`, the mode jugs. Not `bars`, whose rows with room hold things that are counted, moved one by one, where a jug is poured until one is empty or the other full; nor `expr`, whose chain is one number and has no choice of a move.
- **Lacks:** Key — the kind, with its mode jugs: two or three jugs with what they hold, a tap or none, `fill`, `empty`, `pour`, the log, the goals an amount in the fewest moves and what a jug holds after the moves told.
- **Off:** two tanks made equal, `compare-groups`' step; an amount that never comes, which is an argument and not a way.
- **Сам:** three moves followed; 2 moves; 4 moves, the small jug first; three jugs and no tap.

## The kinds

What the lessons ask of each kind, the topics after it. «Key» is required, «Сам» goes by its cost, and what a kind puts off is a row of `run/DEBT.md` of `widgets`. How a kind does it is in `widgets`' `docs/architecture.md`, its limits in `kinds/<kind>/`.

### `bars`

- **Key:** the mode strips — one to four bars of equal units drawn to one scale, a unit a part; a fixed part with its number; a brace with a number or "?" over a bar, a run of parts, a difference or all the bars; numbers to 1000. Moves: `cut` of a bar or its rest into the equal parts, or by the size, that the scene names; `take`, a part crossed out or given back; `write`, a unit's number said by every equal unit; `suppose` of a unit's or the whole's number, the brace that breaks ringed. The goal `value` of the one "?", by exact arithmetic — `equal-groups`, `compare-groups`, `fractions`.
- **Сам:** a fixed part beside units; a kind of heads told by a number card, a picture of a tricycle, 20 to 30 heads in lines — `compare-groups`, `legs-and-ears`.

### `sums`

- **Key:** the figure number — two to four places filled from digit cards, no 0 first, the goals `largest` and `smallest` with odd or even — `digits`. Operands of three places in a column, a letter in all its places at once, a letter beside a "?" — `missing-digits`.
- **Сам:** numbers to 1000 in every figure; a take-away over a 0; a wheel, a ring whose box is the sum of its circles, a wall of times — `number-puzzles`, `missing-digits`; a row of options for a count past 9 (Д81) — `missing-digits`.

### `line`

- **Key:** a thing drawn as a small figure of squares in two colours, its count its number for the rule; numbers past 100 — `patterns`. A brace over several gaps, its worth given or asked — `posts-and-gaps`. A part of five or six things; `at`, `length` and `nth` to 1000 — `remainders`.
- **Сам:** a step that grows and the stage of a count — `patterns`; the two ways round a ring — `posts-and-gaps`; many jumps round a numbered ring — `remainders`. `ordering` asks nothing.

### `dots`

- **Key:** inner sides of a plane figure, and an equal side told by the perimeter — `lengths`. The mode area: a figure on squared paper, whole squares and halves as parts, `join`, the goal `area`, eight halves at most, as eight have 764 pairings and ten 9,496 — `area`. A stick moved between symbols and signs — `matchsticks`.
- **Сам:** a length of a run of sides — `lengths`; a corner that is half of its box, two figures compared — `area`; sticks taken away, a row gone on with — `matchsticks`.

### `cells`

- **Key:** `unfold`, one fold at a time — `mirror-and-turn`. Step and turns in a strip, a frame and `walk_option`, a walker that shows the way it faces — `paths`.
- **Сам:** a second punch, a snipped corner, a card mirrored and then turned — `mirror-and-turn`; what the walker faces — `paths`; blocks and signs in a square to fill — `rows-and-columns`. `cutting` and `pieces` ask nothing.
- **Waits:** the tangram and quarters of cells (Д46); a trail on a board larger than 5 by 5 (Д98).

### `solids`

- **Key:** a block by its sizes, cuts the scene names, `lift` of a layer, the goals how many are left and how many fill the box — `views`. The mode net: `fold`, the cube closed, the goal opposite — `nets`.
- **Сам:** which shape is a net, which cube a net makes — `nets`; the most cubes two views allow — `views`.

### `balance`

- **Key:** `join` and `halve` of rows of shapes, the goals of a scene no row of which tells a shape alone — `shape-sums`.
- **Сам:** × before a shape, numbers to 1000 with a unit, `join` and `halve` on pans — `shape-sums`.
- **Waits:** four shapes beside the options (Д86).

### `expr`

- **Key:** boxes × and ÷ and their opposites, numbers to 1000, the numbers supposed named by the scene — `rules`.
- **Сам:** more than three boxes, two machines — `rules`.
- **Waits:** rule cards and walks (Д49).

### `cycle`

- **Key:** hops of an hour and of five minutes in one scene, a duration past two hours — `clocks`. `after` and `before` to a year, a date marked — `calendar`.
- **Сам:** single minutes — `clocks`; a page of two months — `calendar`.

### `tree`

- **Key:** a rule of a place on a way that lays fewer things than there are; a pair of two levels that never go together — `enumeration`.
- **Сам:** a card used twice, four in a row — `enumeration`; coins of any number, prices to 1000, a hidden coin — `coins`.

### `logic`

- **Key:** a second list with its table, clues between two things, a goal from list to list — `who-has-what`.
- **Сам:** four children in two tables on a phone — `who-has-what`; five or six tellers, "exactly two are true" — `true-and-false`.

### `boxes`

- **Key:** a wish of two or three parts — `sure-to-get`.
- **Сам:** a fourth colour, L and R on a ball — `sure-to-get`.

### `moves` (new)

- **Key:** the kind. Its state is a few whole numbers, its move one named change of them, its verdict the fewest moves by the core of search; a log beside the picture gives each move a line. Mode jugs — `pouring`; mode road — `motion`. A line already in the log is said to be there, and the move stands, so that a child sees the loop.
- **Сам:** three jugs, a late start of a mover — `pouring`, `motion`.
- Only `widgets` changes for a new kind: its registry, its bundle and its documents; `modules` lays the bundle beside its lesson.

### `cards`

- Nothing — `attributes`, and Узнай of every lesson.

`cipher` serves no lesson of grade 3.

## The module

- **The briefs** live in `draft/lesson-3-<topic>/`, beside those of grades 1 and 2: the brief in its `README.md`, its mockup in its `.dc.html` files.
- **The lesson** is `lessons/<topic>.yaml` of `modules/olympiad-tasks-3/`, its ID the topic's. Beside it stand `classes.yaml`, `memo.yaml` and, in `widgets/`, the bundle, its file and the handles of each kind the module's lessons use, from the one release of `widgets` that `modules` pins.
- **The class.** `classes.yaml` of `olympiad-tasks-3` is the module's own catalog, a class for each lesson. A topic that carries on a topic of a younger grade keeps that lesson's class ID, for the dictionary of translations holds one name; its title, description and signals are grade 3's own, its techniques and traps from grade 3's catalogs. The classes, «new» one that no younger grade has:

| Topic | Class | Topic | Class |
|---|---|---|---|
| `equal-groups` | `count-equal-groups` | `clocks` | `count-on-the-clock` |
| `digits` | `count-tens-and-ones` | `calendar` | `count-on-the-calendar` |
| `patterns` | `what-comes-next` | `cutting` | `cut-into-parts` |
| `attributes` | `find-by-signs` | `fractions` | `take-a-part` (new) |
| `lengths` | `add-the-lengths` | `matchsticks` | `lay-the-sticks` |
| `area` | `count-the-squares` (new) | `posts-and-gaps` | `count-the-gaps` |
| `pieces` | `which-piece-fits` | `remainders` | `count-what-is-left` (new) |
| `mirror-and-turn` | `turn-or-mirror` | `coins` | `pay-with-coins` |
| `views` | `see-from-each-side` | `legs-and-ears` | `count-the-legs` |
| `paths` | `follow-the-way` | `who-has-what` | `match-by-clues` |
| `nets` | `fold-the-net` (new) | `missing-digits` | `find-the-hidden-digits` |
| `compare-groups` | `compare-by-pairs` | `enumeration` | `count-the-ways` |
| `ordering` | `put-in-order` | `true-and-false` | `find-who-tells-the-truth` |
| `shape-sums` | `shapes-stand-for-numbers` | `sure-to-get` | `sure-whatever-comes` |
| `number-puzzles` | `fill-the-figure` | `rows-and-columns` | `fill-by-rows-and-columns` |
| `rules` | `follow-the-rule` | `motion` | `close-the-gap` (new) |
| | | `pouring` | `pour-and-measure` (new) |

- **Сам** is four tasks of the module, as grade 2's: each written by hand as the twin of a task of the topic, its statement and numbers kept, its scene one of the lesson's kind, with the lesson's `class` and a `choice` slot whose `option_keys` map the kind solver's proof to each option; the task writes no key of its scene, which `modules`' gate proves. A task under «Off» has no twin.
- **A touch in Сам** stays as grades 1 and 2 have it, the debt row Д360: the answer is `app`'s buttons beside the sheet, and the widget's panel is the child's draft.
