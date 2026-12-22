# The lessons of grade 2: the map

For the session that changes a lesson of grade 2 of `olympiad-tasks-2`, its brief or a kind of `widgets` it stands on. Each topic's row says what its lesson teaches beyond grade 1, on which widget kind it stands and which tasks stay out of it; each kind's section gathers what the lessons ask of it. Read the opening, your topic's row and its kind's section. The words, numbers and scenes of a lesson are in its file `lessons/<topic>.yaml` and its brief `draft/lesson-2-<topic>/`. It is a draft, like the rest of `draft/`: where it differs from the documents, the documents win.

## For every row

- **The lesson's way** is grade 1's: Загадка, Ключ, Развилка, Сам, Узнай, Шкатулка; each component one panel of a standard kind; each step a tap or a choice judged by a program, or a state of the widget the step expects. A lesson of grade 2 teaches grade 2's olympiad step — numbers to 100, a longer chain, more conditions.
- **Touches.** No lesson of grade 2 needs a touch beyond the set of taps of a lesson's step: every swap, lift, pack, deal, fill, paint, push and year below is a move of its kind, and the step expects its state at «Проверить». No step is a drawing that AI checks.
- **The Key's numbers** are the lesson's own: no task of the module has them, for the leak check, and they keep the module's limits of reading — 15 words a sentence, 50 a statement, numbers to 100.
- **The Fork** plays its options as moves from the step's position, a few told in words alone; a single choice follows it, but in `cutting`, `pieces`, `paths` and `true-and-false`.
- **The Box** asks the Riddle again on the Key's kind, then why; its card is the row's technique.
- **The kind** is the one the Key, the Fork and the Box stand on. Узнай stands on `cards`.
- **Сам** is four tasks of the topic on the lesson's kind, each with a `choice` slot, named here by their slugs, `<topic>-<kind>-<slug>`; the module's section below says how they are written.
- **Off** names the tasks of the topic that stay on the handwriting sheet because the kind does not draw them or they ask another step; its counts are over the topic's 21 tasks, 16 of the pool and 5 references.

## Tier 1 — foundations

### `balance`

- **Grade 1:** `balance`, technique `chain` — the tipped pans read, two balances joined through the shared thing.
- **Step:** level balances read together: put in a thing's place what balances it, across two or three balances, take the same thing off both pans, count each copy ("2 melons"). Technique `swap`. Key on "how many oranges weigh as much as 2 watermelons?": 1 ring the fruit that links the balances, on each; 2 swap one watermelon on the balance asked, then the link (move `swap`, state); 3 single choice of one watermelon's count; 4 the second watermelon swapped too (state).
- **Fork:** the things beside the one asked taken off both pans, against `missed-case` — off one pan — and `wrong-operation` — more put on the other.
- **Kind:** `balance`, the scenes of moves (`swap`, `off`, `suppose`) with the goal `count` beside number options.
- **Off:** the ball unlike the others (3, Д43 of `widgets`).
- **Сам:** `trophies-medals`, `magnet-bell-die-key`, `lorry-buses-cars`, `clock-lantern-dice` — two counts by swaps, the lightest and the heaviest, which cannot be told.

### `digits` (new)

- **Step:** place value to 100: a digit's place says its worth, twelve ones are a ten and two, the ten carried is written over the tens. Technique `ones-first`. Key on 49 + 24, both digits of the sum hidden: 1 ring the ones column; 2 fill the result's ones and the carry over the tens from the box of digits (state); 3 single choice of the tens digit; 4 the tens written (state).
- **Fork:** `missed-carry` on three numbers whose ones make two tens — no ten carried, or one.
- **Kind:** `sums`, the mode column.
- **Off:** the abacus and the digit cards (14): no kind draws rods or cards made into numbers.
- **Сам:** `sum-boxes`, `ones-after-carry`, `paper-boats`, `hidden-tens` — three sums and a take-away.

### `patterns`

- **Grade 1:** `line`, things on places, technique `look-for-pattern`.
- **Step:** jump to a far place in whole copies — place 25 is 8 copies of 3 and one more —, count a thing along 27 to 62 places, find the place of the nth thing. Technique `count-in-steps`. Key on "5, 1, 7, 5, 1, 7 …, which is the 25th?": 1 ring the part (joined ring); 2 the row laid a copy a line, each line's last place number shown — tap the line that holds place 25 (single choice); 3 single choice of the number at place 25; 4 fill the last two lines, places 22 to 27 (state).
- **Fork:** `ones-digit-only` (place 52 read as place 2) or `off-by-one` (just after a line ends), as `suppose` of a place on the row in lines.
- **Kind:** `line`, things on places (`choose`, `fill`, `suppose`, goal `pattern`), the row in lines.
- **Off:** a stretch of a ring among strings (2); tiles that turn or change colour (5).
- **Сам:** `fence-posts`, `toy-queue`, `picnic-kiwi`, `shape-snake` — a far place, two counts along a row, the place of the 11th kiwi.

### `attributes`

- **Grade 1:** `cards`, technique `mark-off` — the table of signs.
- **Step:** two signs at once in two overlapping circles: the middle belongs to both, two totals count the middle twice, "or" counts a thing with both once. Technique `middle-first`. Key on 18 children, a cat 10, a dog 7, 4 outside: 1 ring the middle region; 2 single choice of how many are inside the circles, 14; 3 single choice of the middle's count, 3 (17 the trap `double-count`); 4 every region's number written, middle first (state). No number is written before the middle is known.
- **Fork:** `double-count` — 14 and 9 with the middle left in both —, each way laid by `suppose` as the regions' counts.
- **Kind:** `cards`, the mode two circles.
- **Off:** the trees of yes-and-no questions (6); a number in the wrong circle (1, Д84 of `widgets`).
- **Сам:** `numbers-has-two`, `picnic-spots-or-horns`, `whistle-or-cartwheel`, `juggle-skip-whole-club` — three on circles, one on creature cards with none.

### `lengths` (new)

- **Step:** the perimeter is every side once all round; a side with ticks takes its twin's length; a staircase's steps pushed out make a rectangle. Technique `count-in-order`. Key on an arrow sign with lengths and tick-equal sides: 1 ring each side whose length is given; 2 walk the ladybird round, every side in turn from a corner (move `walk`, state); 3 single choice of the perimeter; 4 the lengths told by the ticks written (state).
- **Fork:** `stopped-early` — on a staircase, only the two marked sides added — or `missed-case`, each option pushing the steps out to the long and tall sides; then the side as long as all the steps across.
- **Kind:** `dots`, the mode plane figure.
- **Off:** the rulers (7); the map of roads (4).
- **Сам:** `tape-round-drawing`, `six-sided-badge`, `garden-missing-side`, `stepped-playground`.

### `figure-counting`

- **Grade 1:** `dots`, technique `count-in-order`.
- **Step:** rectangles, a square counted among them, turned squares, listed by the line a shape starts from. Technique `list-in-order`. Key on a strip of four cells, 10 rectangles: 1 keep each rectangle from the left side (copies, state); 2 those from the second line (state); 3 single choice of the total; 4 the rest kept in order (state).
- **Fork:** `kind-too-narrow` — the long rectangle counted, the squares not —, on bands whose sides and square corners `check` lays; then the rectangle that is no square.
- **Kind:** `dots`, lines, paper with copies and bands. The lesson counts and keeps ten at most.
- **Off:** the eight bands of `bands-turned-rectangles`: the kind takes six.
- **Сам:** `flag-of-stripes`, `lines-from-one-corner`, `tiles-in-an-l`, `dot-paper-step-shape`.

### `pieces`

- **Grade 1:** `cells`, polyomino with tiles, technique `try`.
- **Step:** boards to 16 squares, pieces to 6, five or six to choose, two pieces that make a shape, a piece turned over only where the statement allows. Technique `count-in-order`. Key on "which two pieces make the boat?": 1 cross out the board's squares as they are counted; 2 cross out the pieces that have no partner to make the count; 3 ring the two pieces of the pair (at «Проверить»); 4 both pieces laid on the board (state).
- **Fork:** `half-checked` — the count fits, the shape does not —, played by `lay_on`.
- **Kind:** `cells`, the flat panel of pieces.
- **Off:** the tangram (4, Д46 of `widgets`).
- **Сам:** `playroom-floor-open-hole`, `corner-pieces-on-steps`, `desk-two-of-six`, `yard-hole-turned-over`.

### `layers` (new)

- **Step:** join many "lies on" facts into one order from the bottom, see when two sheets never touch ("It cannot be told"), read the top colour of clear cards. Technique `work-backwards`. Key on a pile of five sheets, "which went down second?": 1 tap the sheet nothing lies on (single choice); 2 lift the top sheets one by one into the order row until two are left (move `lift`, state); 3 single choice of the sheet at the place asked; 4 the last two lifted, the row whole (state).
- **Fork:** two sheets that never touch, either of which lifts — both moves are right —, then the first one down: "It cannot be told", against either sheet named.
- **Kind:** `cells`, its `pile` in the Key and the Fork, its `overlay` of clear cards in the Riddle and the Box.
- **Off:** sheets told by a letter (2, Д99 of `widgets`); the piles whose key is "It cannot be told", a phrase the lesson says.
- **Сам:** `felt-board-third`, `wall-posters-fourth`, `three-clear-cards-pile`, `clear-cards-blue-half`.

### `mirror-and-turn`

- **Grade 1:** `cells`, the card turned and mirrored, technique `act-it-out`.
- **Step:** a word in a mirror reads from the other end, a quarter turn back, two folds and a hole, a clear card turned over. Technique `point` — follow one mark at a time. Key on "a mirror at the right of the card TOY", with a dot and a yellow square: 1 cross out the pictures where the dot is not where the mirror puts it; 2 cross out where the word still reads the old way; 3 single choice of the picture by the yellow square; 4 the card laid by the mirror (state).
- **Fork:** `wrong-way-turn` on a quarter turn back, options as moves of the card; then its picture.
- **Kind:** `cells`, the card on the flat panel.
- **Off:** round cards cut in parts (2); tiles that turn (5).
- **Сам:** `word-in-mirror`, `quarter-back`, `clear-card-page`, `two-folds`.

### `views`

- **Grade 1:** `solids`, technique `draw`.
- **Step:** buildings of three rows and up to 20 cubes; a side view's column is as tall as its row's tallest, never the stacks added; behind swaps left and right; a plan's numbers. Technique `draw`. Key on a plan of 3 × 3 numbers: 1 tap the stack that makes the first column from the left side (single choice); 2 paint the view from the left (state; the trap `added-the-column`); 3 single choice of the view from behind; 4 paint the view from the right (state).
- **Fork:** `back-not-swapped` or `wrong-side-view` — from which side a picture was drawn, played by `look` —, then the stack of its left column.
- **Kind:** `solids`, the building, its plan and its views.
- **Off:** cylinders, cones, pyramids and flat faces (8); a stack's height read off a view (1, Д82 of `widgets`).
- **Сам:** `eyes-level-three-rows`, `cat-on-the-shelf-looks-down`, `bisi-draws-from-the-left`, `friend-sits-opposite` — front, above, left, behind.

### `paths`

- **Grade 1:** `cells`, technique `draw`.
- **Step:** a repeat frame runs its arrows its number of times; a program can end on the goal and still step on a rock. Technique `mark-off`. Key on one strip, an arrow, a frame run 3 times, an arrow: 1 walk the first arrow and one run (state of the trail); 2 walk the other two runs (state); 3 single choice of the fruit it ends on; 4 cross out every arrow and run done, a frame's own arrows crossed out being the trap `frame-once`.
- **Fork:** `ignored-condition` — a program that ends on the carrot but steps on a rock, played by `walk_option`, the walker stopped at the rock.
- **Kind:** `cells`, the flat panel of ways, a frame's runs its parts.
- **Off:** routes along a town's streets (8).
- **Сам:** `koala-leaf-two-gaps`, `frog-hop-then-frame`, `piglet-long-way-round`, `dog-ball-wall-frame` — two mazes, two programs.

## Tier 2 — rules

### `compare-groups`

- **Grade 1:** `bars`, rows paired, technique `point`.
- **Step:** a thing that moves leaves one group and joins the other, so half the gap moves to make two equal; three groups made equal with the fewest moved. Technique `act-it-out`. Key on "Ann 14 shells, Ben 6: how many does Ann give?": 1 pair the rows (move `pair`, state); 2 ring Ann's extras (joined ring); 3 move one shell to Ben, the gap 2 smaller (move `move`, state); 4 single choice of how many Ann gives in all.
- **Fork:** `whole-difference` — the whole gap given, the gap reversed — beside `reversed-relation`, played as `move` of boxes of ten.
- **Kind:** `bars`, rows by group, goals `difference`, `same` and `even-out`.
- **Off:** containers — jugs and cups (4).
- **Сам:** `birds-fly-across`, `stones-for-a-path`, `lemon-box-given`, `strawberry-boxes-even`.

### `equal-groups` (new)

- **Step:** count the groups and the things in a group apart and never mix them; share out equally; the rest needs one more box. No ×: "3 bags of 5" is 5 and 5 and 5. Technique `count-in-steps`. Key on "22 eggs, a box holds 6: how many boxes for all?": 1 ring one box's worth (joined ring); 2 pack the full boxes (move `pack`, state: 3 boxes, 4 left); 3 single choice of the boxes, the full ones alone the trap; 4 the eggs left packed too (state).
- **Fork:** 24 cherries for 3 plates, dealt a round at a time (move `deal`) until none is left; then the count, against `wrong-operation` — the plates and the cherries added — and `groups-for-things`.
- **Kind:** `bars`, rows by group; a row of the statement is a group.
- **Off:** halves and quarters of a tile (4).
- **Сам:** `pears-three-friends`, `pencil-boxes-five`, `lake-boats`, `apples-into-bags`.

### `ordering`

- **Grade 1:** `line`, a queue by clues, technique `chain`.
- **Step:** longer lines to 20, counted from both ends with the child once; the children between two; a swap moves two at once. Technique `draw`. Key on "15 children, Ari 3rd from the front, Lou 5th from the back: how many between?": 1 tap Ari's place (single choice); 2 tap Lou's, counted from the back (single choice); 3 ring the children between (joined ring); 4 single choice of the count.
- **Fork:** `off-by-one` — one of the two counted in, or both —, played as `suppose` of the run ringed.
- **Kind:** `line`, the open queue, counts from both ends.
- **Off:** cards swapped (3, Д90 of `widgets`); the race's passes, grade 1's step.
- **Сам:** `hall-from-front`, `train-queue-length`, `cake-turtle-joins`, `park-walk-between`.

### `shape-sums`

- **Grade 1:** `balance`, rows of shapes with the box, technique `swap`.
- **Step:** numbers to 100, minus as well as plus, the same shape off both sides. Technique `swap`. Key on "circle + circle = 30; square − circle = 8; square = ?": 1 single choice of the row to start from; 2 the circle's number written (state); 3 single choice of the square's number; 4 the square's number written (state).
- **Fork:** `wrong-operation` — the circle taken as 16 − 5 — beside `number-from-text`, played as a supposed number with the row that breaks ringed.
- **Kind:** `balance`, rows of shapes with the box, three shapes at most.
- **Off:** pans of shapes, the step of `balance` (6); a "?" that is a sum of shapes; four shapes over four rows (Д86 of `widgets`).
- **Сам:** `seventy-take-away-square`, `circle-less-a-square`, `triangle-on-both-sides`, `two-stars-make-a-row`.

### `number-puzzles`

- **Grade 1:** `sums`, the wall, technique `try`.
- **Step:** numbers to 100; fill first the line with one empty place; work down a wall as well as up. Technique `point`. Key on a grid of 3 × 3 boxes, a total at each row's and column's end: 1 ring the line with one empty box; 2 fill it (state); 3 ring the line through the "?" that has one empty box left; 4 single choice of the "?".
- **Fork:** `wrong-part` — the line read beside the "?" —, played as a number supposed in the box, the line that does not add up ringed; then the line to read.
- **Kind:** `sums`, the figure grid.
- **Off:** targets with rings and pegs (9); the magic square, the cross and the triangle, which ask tries the lesson does not teach.
- **Сам:** `table-two-by-two`, `wall-down-from-top`, `jamal-four-rows`, `table-three-by-three`.

### `rules`

- **Grade 1:** `expr`, the machine chain, technique `work-backwards`.
- **Step:** numbers to 100 across tens through two or three boxes, boxes that double or halve, and back from the end, the last box undone first. Technique `work-backwards`. Key on "? → +18 → □ → double → 60": 1 single choice of the box the number met last; 2 the middle tile filled going back (state); 3 single choice of what went in; 4 the turned machine, each box its opposite (state).
- **Fork:** `undid-from-the-start` or `stopped-early`, played by `suppose` of a number, the tile out ringed; then the box to undo first.
- **Kind:** `expr`, the chain and the turned machine.
- **Off:** walks along arrows and rule cards (8, Д49 of `widgets`); a rule used twice (1).
- **Сам:** `ducks-fly-off-pond`, `covered-tile-halve`, `uma-three-boxes-back`, `shells-found-halved-gift`.

### `clocks`

- **Grade 1:** `cycle`, the dial of whole hours and half past, technique `count-in-order`.
- **Step:** the long hand tells minutes in fives; past 55 minutes comes the next hour; a duration across an hour. Technique `count-in-order`. Key on "starts at 2:45, lasts 25 minutes": 1 tap the number the long hand points at (single choice); 2 a hop on each gap the long hand passes, five of them (`hop`); 3 single choice of the clock at the end; 4 the clock turned five minutes at a time (state).
- **Fork:** `past-sixty` — the hour kept as the long hand goes back past 12 — beside `off-by-one`, played as the clock turned back 30 minutes from 9:05; then the hour.
- **Kind:** `cycle`, the dial, by five minutes.
- **Сам:** `kite-went-up`, `bike-ride-hour-on`, `woods-walk-how-long`, `pony-rides-row`.

### `calendar`

- **Grade 1:** `cycle`, the wheel of days, technique `look-for-pattern`.
- **Step:** far counts — 25 days after today, three weeks on —; whole weeks land on the same day; after December comes January. Technique `look-for-pattern`. Key on "yesterday was Thursday; what day is 25 days after today?": 1 tap today on the wheel (single choice); 2 the whole weeks in 25 days, picked in the panel and played by the peg; 3 a hop on each of the 4 days left; 4 the peg hopped by «+7» and «+1» from yesterday (state).
- **Fork:** `stopped-early` — a month of 31 days "is four weeks" — beside `off-by-one`, played as the peg moved 28, 30 and 31; then the day.
- **Kind:** `cycle`, the wheel of days; in Сам the wheel of months and the page too.
- **Сам:** `kite-show-tomorrow-sheet`, `bike-ride-nine-days-before`, `swim-badge-five-months`, `farm-visit-hidden-names`.

### `cutting`

- **Grade 1:** `cells` seen flat, cuts by taps on sides, technique `count-in-order`.
- **Step:** four equal parts, not only two; equal parts match in shape, not only in squares; a part turned is the same part. Technique `count-in-order`. Key on "a 4 × 4 cake, four parts of one shape, a strawberry on each": 1 the squares in a part, picked in the panel; 2 cross out the cuts whose parts differ in shape; 3 single choice of the cut with a strawberry on each part; 4 the cake cut as that option (state).
- **Fork:** `half-checked` — four parts of 4 squares, of two shapes —, played by `lay_on`.
- **Kind:** `cells` seen flat.
- **Off:** half squares (2), shading along diagonals (3) and cuts on dot paper (2), Д46 of `widgets`.
- **Сам:** `gift-tags-four-friends`, `card-three-game-tiles`, `pizza-tomato-each`, `letter-i-four-parts`.

### `posts-and-gaps`

- **Grade 1:** `line`, posts and bars in gaps, technique `draw`.
- **Step:** the gap rule with metres or minutes a gap or a cut; cuts are one fewer than pieces. Technique `draw`. Key on "a log sawn into 8 pieces, 3 minutes a cut": 1 saw the log (move `cut`, state); 2 single choice of the cuts; 3 single choice of the minutes, which the panel does not count; 4 the way back — saw a like log for 12 minutes, from the left end (state).
- **Fork:** `points-for-gaps` on cuts — the minutes given to each of 7 pieces — beside `off-by-one`, played as `suppose` of 7, 6 and 5 cuts; then the minutes.
- **Kind:** `line`, posts, a log or a pole, and a ring.
- **Off:** a ring and an open line in one scene (2); a row whose middle is not drawn (1, Д90 of `widgets`).
- **Сам:** `fence-panels`, `goats-pen`, `duck-rocks`, `bean-stakes`.

## Tier 3 — hard problems

### `coins`

- **Grade 1:** `tree`, coins, technique `try`.
- **Step:** money to 100 with coins of 20 and 50; change counted up from the price to the money paid, across a ten (36 → 40 → 50). Technique `work-backwards`. Key on "a drum costs 36, Ravi pays with 50": 1 single choice of the number to count from, the price; 2 coins taken to the tray up to the next ten (move `take`, state); 3 coins taken on to the money paid (state); 4 single choice of the change.
- **Fork:** `smaller-from-larger` — "5 take away 1 is 4, and 8 stays" — beside `wrong-operation`, 50 + 18, both words alone; counting up plays the first coin; then the change.
- **Kind:** `tree`, coins.
- **Off:** darts (6).
- **Сам:** `yo-yo`, `two-purses`, `kite`, `ola-and-sven` — two of change, two of a difference.

### `legs-and-ears`

- **Grade 1:** `bars`, parts, technique `count-in-steps`.
- **Step:** heads and legs to 100 and up to 12 heads: every head 2 legs first, then the legs left over 2 at a time. Technique `draw`. Key on "hens and rabbits, 10 heads, 28 legs", a sock a leg on a bar: 1 a bar after the 2 socks of every head; 2 a bar after each two of the socks left; 3 «+2» once for each two (move `grow`, state); 4 single choice of the rabbits.
- **Fork:** `same-parts-for-all` — 2 more to every head —, played as `grow` of 8, 4 and 3 heads; then the count of those who kept 2 legs, against `reversed-relation` and `wrong-operation`, half the legs.
- **Kind:** `bars`, parts: heads behind a fence, `grow`, the goal `heads`, the bar of the whole.
- **Сам:** `ladybirds-under-a-leaf`, of six legs, `ducks-and-sheep-barn`, `hens-and-rabbits-garden`, `goats-and-hens-farm`.

### `who-has-what`

- **Grade 1:** `logic`, the table, technique `make-a-table`.
- **Step:** a table of four by four, a "no" told without the word ("the child with the lantern lends it to Olga"), "this or that" ("the drum or the book"). Technique `chain`. Key on a 4 × 4 table: 1 mark the word that hides a "no" (a step of words); 2 every clue into the table, the hidden "no" as ✗, "the drum or the book" as ✗ on the other two (`tick`); 3 ✗ on the rest of the ✓'s row and column; 4 ✓ on the one cell left of a row, link by link, until the table is full; 5 single choice of the name.
- **Fork:** `ignored-condition` — the hidden "no" read as no clue — beside `reversed-relation`, played as `suppose` of a pair; then the answer.
- **Kind:** `logic`, the table.
- **Off:** the racket, no picture of the set (1, Д96 of `widgets`); the undecided picnic (1).
- **Сам:** `farm-leila-feeds`, `dress-up-lucia`, `baking-pie`, `houses-felix-left-end` — three tables and a row of houses.

### `missing-digits`

- **Grade 1:** none of its own; `ciphers` on `cipher` came into it.
- **Step:** a sum or difference in columns with hidden digits: start from the ones, see the ten carried or taken, then the tens; no number starts with 0; the same letter is the same digit. Technique `ones-first`. Key on "?_ + 57 = 81": 1 single choice of the column to start from; 2 the ones and the carry filled (state); 3 single choice of the digit; 4 the digit written (state).
- **Fork:** `missed-carry` — the ten the ones took forgotten — beside `wrong-operation`, on the take-away "?5 − 46 = 39", played as `suppose` of a digit; then the digit too small for the one under it.
- **Kind:** `sums`, the mode column, as `digits`.
- **Off:** codes (8); a count of fillings or a sum of hidden digits (2, Д81 of `widgets`); fruits for letters (2).
- **Сам:** `take-away-tens-hidden`, `rubbed-off-tens-carry`, `letters-a-five-b-one`, `stickers-given-away`.

### `enumeration`

- **Grade 1:** `tree`, ways, technique `list-in-order`.
- **Step:** a third group doubles the list or more — every pair with every thing of the third —, up to 24 ways; a rule takes some away. Technique `list-in-order`. Key on "2 heroes, 2 places, 2 finds": 1 single choice of the group that grows from the root; 2 grow each hero by the places, the finds at their ends (state); 3 tap the end of a story told (single choice); 4 single choice of the count.
- **Fork:** `missed-case` — the third group adds nothing — beside `wrong-operation`, 4 + 4, both words alone; the right option grows one pair by its four finds; then the count.
- **Kind:** `tree`, ways.
- **Off:** walks on streets (5); numbers from cards with a 0, a digit twice or a rule of value (3); picks of six friends (1), a group holding five at most.
- **Сам:** `lunch-box`, `road-vehicles`, `camp-cards`, `day-out` — two and three groups, orders with a rule, cards sent each way.

### `alternation`

- **Grade 1:** `line`, gears, technique `look-for-pattern`.
- **Step:** count far without walking every place: a long row of two things by turns grouped in pairs, the one left over the first kind's. Technique `pair-up`. Key on "23 tiles, red and yellow by turns, red first; how many red?", ten a line: 1 ring the first pair (joined ring); 2 a bar after every pair of the top line (`bar`); 3 single choice of the tile left without a pair; 4 single choice of the count.
- **Fork:** `stopped-early` — 24 pairs of 49 lamps, the last one left out — beside `odd-for-even`, played as `suppose` of a place; then the count.
- **Kind:** `line`, the open row by turns in lines, goal `pattern` with `turns`.
- **Off:** belts, a gear apart from the chain and jumps round a ring, which ask no pairs.
- **Сам:** `sheep-goats`, `garland-stars`, `hopscotch`, `scarf-77`.

### `true-and-false` (new)

- **Step:** suppose — put the prize in a box, read every sign true or false, check the rule ("exactly one sign is true"), cross out a case that breaks it. Technique `try`. Key on three chests: 1 single choice of the line that is surely true, the rule; 2 suppose the prize in chest 1 — ✓ or ✗ for each sign in its row of the table of cases (`tick`); 3 the same for chests 2 and 3; 4 cross out each case whose ✓ are not exactly one; 5 single choice of the chest.
- **Fork:** `trusted-a-liar` — a sentence believed — beside `rule-unchecked`, played as `suppose` of a case under another rule, exactly one lying.
- **Kind:** `logic`, the mode of signs; the Riddle and the Box on knights and liars.
- **Off:** `crown-chests-one-false`, whose leak phrase the Key's sign says.
- **Сам:** `robot-doors-one-true`, `drum-one-is-lying`, `nobody-lies-says-ken`, `rocket-doors-two-fit`, which cannot be told.

### `ages` (new)

- **Step:** the gap between two ages never changes; a sum of ages grows by one for each person every year. Technique `make-a-table`. Key on "Mia 11, Tom 5: how much older will Mia be in 4 years?": 1 cross out each of Mia's candles with one of Tom's under it; 2 «+1» four times, a candle to every row (move `year`, state); 3 cross out the new matches; 4 single choice of the gap, against `gap-changes`.
- **Fork:** `years-once` — a sum of two ages grown by the years once —, each option three years played; then in how many years the sum is 19.
- **Kind:** `bars`, rows in bands of ten, a row a person; crosses, not `pair` — two rows of 11 and 5 pass the kind's pairings.
- **Off:** an age told through another's or through another year, as its candles would show the answer; a gap asked for the present.
- **Сам:** `tortoise-tup-six-years`, `ama-ravi-gap-back-then`, `three-children-sum-back`, `rafe-eli-sum-years-ago`.

### `round` (new)

- **Step:** a ring has no end: a count goes past the last place to the first; the place opposite is half the ring away; a jump lands so many places on, the start not counted. Technique `count-in-order`. Key on "12 seats round a table: who is opposite seat 9?": 1 half of the ring, picked in the panel; 2 a hop on each gap from 9 round past 12 (`hop`); 3 single choice of the seat; 4 the hops the other way round, as many.
- **Fork:** `off-by-one` — the start counted as the first hop — beside `ring-as-line`, 9 + 5, played as `jump` on a ring of 10; then the hoop.
- **Kind:** `line`, the ring. Not `cycle`, whose circles are the dial and the wheel of days.
- **Off:** a plate that turns and clues round a table, each an idea of its own.
- **Сам:** `dance-ring-opposite`, `ball-passes`, `kite-game-fifth`, `big-wheel-cabins`.

## The kinds

What the lessons ask of each kind beyond grade 1, the topics after it: a change of the kind keeps it. How a kind does it is in `widgets`' `docs/architecture.md`, its limits in `kinds/<kind>/`. «Waits» is what the kind lacks and no lesson waits on, with its debt row of `widgets`.

### `sums`

- The mode column: a sum of two or three numbers or a difference, a cell a digit, empty, "?", a star or a letter, a carry place over each column a ten can go to, the box of digits — `digits`, `missing-digits`.
- The figure grid, a sum at each line's end, a line a part — `number-puzzles`.
- A wall of 4 rows, for Сам — `number-puzzles`.
- **Waits:** a count past 9 asked of a column (Д81).

### `bars`

- Rows in bands of ten or in lines, a long bar in lines — `compare-groups`, `equal-groups`, `legs-and-ears`, `ages`; packs of ten, a pack one part — `compare-groups`, `ages`.
- The goal `even-out`, the fewest moved to make groups equal, and for Сам `to-reach`, a row brought to a number — `compare-groups`.
- `pack` and `deal`, the goals `total`, `in-each` and `groups`; a group with `copies`, "5 boxes like this one", for Сам — `equal-groups`.
- 12 heads; for Сам a thing of six legs — `legs-and-ears`.
- `year`, one more to every row at once or one fewer; the goals `age`, `age-gap`, `sum-of-ages`, `years-until`, `years-ago` — `ages`.
- **Waits:** a pack opened (Д93); the answer shown on the new goals with more than its option ringed (Д94).

### `line`

- A far place, a count to a `length` and the nth thing's place past the row drawn; `suppose` of a place — `patterns`, `alternation`.
- A long row in lines, a line a part, lines between left out, the gaps still parts for `bar` — `patterns`, `alternation`.
- Counts from both ends, the things between two places, `suppose` of a run; a story that swaps two names, for Сам — `ordering`.
- Minutes or metres a cut or a gap; a line drawn as a log or a pole; `suppose` of cuts — `posts-and-gaps`.
- On a ring, the goals `opposite` and `lands`; for Сам `counted_out` with `cross_out`, a ring `unseen` with chords — `round`.
- **Waits:** letters, names and posts on a row in lines (Д88); a row's middle not drawn, a swap of things with no names (Д90); a count out of ten places or more beside options (Д97).

### `cells`

- The pile: a leaf a part, `lift` refused on a covered leaf, the order row, the key `untold` where two orders fit — `layers`.
- Clear cards, a card turned over or a quarter before it is laid — `layers`, `mirror-and-turn`.
- A word on a card, in the lesson's language, mirrored as a sign is — `mirror-and-turn`.
- A frame's runs as parts, `run-<n>-<k>`; `walk_option`; `step` beside a strip with a frame — `paths`.
- A pair of pieces that fills a board, six pieces beside it on a phone — `pieces`.
- Options of 4 × 4 sheets beside the sheet on a phone — `cutting`.
- **Waits:** the tangram and quarters of cells (Д46); a trail on a board larger than 5 × 5 (Д98); a leaf's letter (Д99).

### `dots`

- Rectangles counted, a square among them, on lines, paper and bands; the member `first` of `count`; `check`, which rings the first corner that is not square — `figure-counting`.
- The mode plane figure: sides with lengths and ticks, `walk`, `write` and `push`, the goals `perimeter` and `side-length` — `lengths`.
- **Waits:** the lengths told one after another in an answer shown (Д80).

### `balance`

- `swap` and `off` played by touch on balances of things, `suppose` of one pan changed, a scene of moves beside number options, a pan's count past 9 — `balance`.
- Minus in a row of shapes; `suppose` of a shape's number, the row that fails ringed — `shape-sums`.
- **Waits:** a letter on a ball (Д43); moves on rows of shapes (Д44); four shapes beside the options (Д86).

### `cycle`

- The clock by five minutes, the hour moving on past 12; `later`, `earlier`, `how-long`, `which` and `next` in minutes; `suppose` of a turn with the hour kept — `clocks`.
- The peg to 31 days, whole weeks folded; for Сам the wheel of months — `calendar`.

### `expr`

- Boxes that double and halve, and their opposites on the turned machine — `rules`.
- **Waits:** rule cards and walks along arrows (Д49).

### `tree`

- A coin of 50, prices and totals to 100; change met by the tray, counted on from the price — `coins`.
- Three levels of ways, a tree part grown, a node that alone may grow, ends a rule takes away — `enumeration`.

### `cards`

- The mode two circles: a region a part (`in-1`, `in-1-2`, `in-2`, `out`), its things, number cards, count or "?", `suppose` of the regions' counts, the goal of the count in some regions — `attributes`.
- **Waits:** a card placed against its signs (Д84); a creature in a circle (Д85).

### `logic`

- Up to six clues, `one-of` for a table among them; `suppose` of pairs — `who-has-what`.
- The mode of signs: tellers with a sentence each, a prize, a rule — exactly one true, exactly one false, all false, knights and liars —, the table of cases, `suppose` of a case, the goals where, which and how many — `true-and-false`.
- **Waits:** the pictures of a gem and a racket (Д96).

### `solids`

- Three rows, towers to 5, up to 20 cubes; the plan given with its numbers; a view painted on 3 columns by 5; `look` from a side — `views`.
- **Waits:** a "?" on a plan (Д82); hints on a large grid painted out of order (Д83).

`boxes` and `cipher` serve no lesson of grade 2.

## The module

- **The briefs** live in `draft/lesson-2-<topic>/`, beside grade 1's `draft/lesson-<topic>/`: the brief in its `README.md`, its mockup in its `.dc.html` files.
- **The lesson** is `lessons/<topic>.yaml` of `modules/olympiad-tasks-2/`, its ID the topic's. Beside it stand `classes.yaml`, `memo.yaml` and, in `widgets/`, the bundle, its file and the handles of each kind the module's lessons use, from the one release of `widgets` that `modules` pins.
- **The class.** `classes.yaml` of `olympiad-tasks-2` is the module's own catalog, a class for each lesson. A topic that carries on a topic of grade 1 keeps that lesson's class ID, as it keeps the topic's: an ID names nothing beyond its module, and the dictionary of translations holds one name. Its title, description and signals are grade 2's own, its techniques and traps from grade 2's catalogs. The classes, «new» one that grade 1 does not have:

| Topic | Class | Topic | Class |
|---|---|---|---|
| `balance` | `follow-the-balances` | `rules` | `follow-the-rule` |
| `digits` | `count-tens-and-ones` (new) | `clocks` | `count-on-the-clock` |
| `patterns` | `what-comes-next` | `calendar` | `count-on-the-calendar` |
| `attributes` | `find-by-signs` | `cutting` | `cut-into-parts` |
| `lengths` | `add-the-lengths` (new) | `posts-and-gaps` | `count-the-gaps` |
| `figure-counting` | `count-the-figures` | `coins` | `pay-with-coins` |
| `pieces` | `which-piece-fits` | `legs-and-ears` | `count-the-legs` |
| `layers` | `see-what-lies-on-top` (new) | `who-has-what` | `match-by-clues` |
| `mirror-and-turn` | `turn-or-mirror` | `missing-digits` | `find-the-hidden-digits` (new) |
| `views` | `see-from-each-side` | `enumeration` | `count-the-ways` |
| `paths` | `follow-the-way` | `alternation` | `every-other-one` |
| `compare-groups` | `compare-by-pairs` | `true-and-false` | `find-who-tells-the-truth` (new) |
| `equal-groups` | `count-equal-groups` (new) | `ages` | `keep-the-age-gap` (new) |
| `ordering` | `put-in-order` | `round` | `count-round-the-ring` (new) |
| `shape-sums` | `shapes-stand-for-numbers` | | |
| `number-puzzles` | `fill-the-figure` | | |

- **Сам** is four tasks of the module, as grade 1's: each written by hand as the twin of a task of the topic, its statement and numbers kept, its scene one of the lesson's kind, with the lesson's `class` and a `choice` slot whose `option_keys` map the kind solver's proof to each option; the task writes no key of its scene, which `modules`' gate proves. A task under «Off» has no twin. `ages`, whose tasks have no scene in the pool, has twins whose scenes the lesson's task writes on `bars`.
- **A touch in Сам** stays as grade 1 has it, the debt row Д360: the answer is `app`'s buttons beside the sheet, and the widget's panel is the child's draft; a lesson whose Сам means the finger to move the widget says so in its brief, as grade 1's do. No lesson of grade 2 needs more: every answer of Сам is a choice. That the panel's row of options may repeat the answer's buttons is the open task on the double row of options in `run/TASKS.md`, which no lesson waits on.
