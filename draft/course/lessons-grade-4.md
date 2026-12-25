# The lessons of grade 4: the map

For the session that writes or changes a lesson of grade 4 of `olympiad-tasks-4`, its brief or a kind of `widgets` it stands on. Each topic's row says what its lesson teaches beyond grade 3 — for a topic new to the course, its first step —, on which widget kind it stands, what that kind lacks and which tasks stay out of the lesson; each kind's section gathers what the lessons ask of it, each need once. Read «For every row», «Numbers to 10 000, every kind», your topic's row and its kind's section. The words, numbers and scenes of a lesson are in its file `lessons/<topic>.yaml` and its brief `draft/lesson-4-<topic>/`; the idea of a topic and its catalog of mistakes are the module's sources. It is a draft, like the rest of `draft/`: where it differs from the documents, the documents win.

## For every row

- **The lesson's way** is that of grades 1 to 3: Загадка, Ключ, Развилка, Сам, Узнай, Шкатулка; each component one panel of a standard kind; each step a tap or a choice judged by a program, or a state of the widget the step expects at «Проверить». A lesson of grade 4 teaches one thought that opens a class of olympiad problems, and grade 3's step is used in it, never taught again.
- **Touches.** No lesson of grade 4 needs a touch beyond the taps of a lesson's step — cross out, ring, joined ring, tick, bar, hop — and the moves of its kind. No step is a drawing that AI checks, and none waits for an AI.
- **A number** is picked in the tutor's panel as a single choice, or written by a move of the kind. A kind holds the picture and the state, not every number of the chain.
- **The numbers here** are the lesson's own, chosen so that no example of the topic's idea is the same task, and worked out before they were written; where a thought has a few small cases alone — nine things on a balance, a small heap of a game —, the numbers are everybody's and the story is the lesson's own. The brief checks them against the topic's pool too, for the leak check, and takes others of the same form where the pool has them. Texts keep the module's limits of reading: 20 words a sentence, 90 a statement, numbers to 10 000. A part of a whole is a word, to a tenth; no ratio sign, percent, decimal or number below zero: a wrong answer "takes points away" and the score stays above zero. Money is coins of no real currency.
- **The Riddle** is asked before the thought is known, with a guess and no verdict; its numbers are small enough that the Box can give the whole reason. **The Box** asks the Riddle again on the Key's kind, then why: the right reason is the row's Step in a sentence, the wrong ones its Fork's trap and one more mistake of the topic. Its card is the row's technique, an ID of `ways.md`.
- **The Fork** plays its options as moves from the step's position, a few told in words alone; a single choice follows it. Its trap is a mistake of the topic, named here by its ID in `mistakes.md`.
- **Узнай** stands on `cards`: four tasks, two of this class; the row names the neighbours the other two are taken from, which look alike and ask another thought.
- **The kind** is the one the Riddle, the Key, the Fork and the Box stand on.
- **Сам** is four twins of the topic's tasks on the lesson's kind, each with a `choice` slot. The pool was being written when this map was, so a row names the four ideas; the lesson picks the tasks and names its twins `<topic>-<kind>-<slug>`.
- **Off** names the ideas of the topic that stay on the handwriting sheet because the kind does not draw them or they ask another step.
- **Lacks** says what the kind does not have at the release the map was read against, `kinds/` of `widgets` on the epic's branch with numbers to 10 000 in: «Key» is needed by the Key or the Fork and a lesson cannot go without it; «Сам» is wanted for twins alone and may wait as a row of `widgets`' `run/DEBT.md`. «Nothing» means the Key and the Fork go today: the scenes of the Key, or scenes of their form, were proven by the kind's solver as it stands.
- **The panel**: an iPad of 1180 × 820 and a phone of 390 × 844, where the sheet under the statement leaves about 230 points of height and a panel 298 wide; what is touched and the options are in sight together, a target is at least 24 × 24, and no step moves what stands. A thing that comes later has its room from the first step.

## Numbers to 10 000, every kind

A limit is raised only where a lesson asks it, and the scene's own numbers choose the domain: a scene to 1000 keeps its key, its proof and its count of states. The limits of states are 5,000 for `line`, `bars`, `boxes`, `tree`, `sums`, `expr`, `logic`, `cycle`, `dots` and `solids`, 3,000 for `cells`, `cards` and `balance`, and 20,000 for a game.

- **Seven kinds take them**: `sums`, `expr`, `moves`, `bars`, `line`, `balance` and `dots`. Four digits are read on a phone in each.
- **`sums`** past 1000 reads a figure's lines as equations, so a wall of thousands is cheap. A wall or a magic figure with numbers from about 200 to 1000 in which two open places must be found together is still refused as past the limit of work: choose tens, or thousands.
- **`bars`**: a part with a four-digit number is no thinner than a ninth of the longest strip, a seventh beside a brace by all the strips; so at most eight or six such parts in a strip.
- **`balance`** past 1000 tells its rows through one another; three shapes in three rows are proven.
- **`cards`** holds circles whose parts are at most 100 until the third circle comes, which takes them to 1000.
- **`tree`, `cycle`, `cells`, `logic`, `solids`** hold no such number and need none: a coin's face has three digits, and a year is 365 or 366 days.

## Tier 1 — foundations

### `digits`

- **Grade 3:** `sums`, three places filled from the front; a condition changes the choice as late as it can.
- **Step:** a rule for the end speaks first: try each digit that may stand last, build the best number for each from the front, compare the two. Technique `last-digit-first`.
- **Riddle:** the smallest even number of 0, 3, 4 and 7: 3074, where the smallest of all, 3047, is odd.
- **Key:** the smallest even number of the cards 2, 5, 9, 8: 1 pick the cards that may stand last, 2 and 8; 2 with 2 last, single choice of the first card, each `suppose` laying the rest: 5892; 3 with 8 last (state: 2598); 4 single choice of the smaller, 2598.
- **Fork:** `missed-case` — the largest odd number of 2, 5, 7, 8: 8527 with the 7 last, never tried with the 5 —, beside `ignored-condition`, 8752: each played by `suppose` of the last card, 8725 with the 5; then the card of the hundreds, 7, which says why.
- **Kind:** `sums`, the figure number.
- **Lacks:** nothing.
- **Off:** cards struck out of a row, beads on rods, a sum of digits, how many digits are written.
- **Сам:** the smallest odd of four with one odd card; the smallest that 10 shares; the largest even with two cards alike; the largest that 5 shares, four of five cards.
- **Узнай:** beside `divisibility`, whose test is the sum of the digits, and `enumeration`, which asks how many numbers.

### `patterns`

- **Grade 3:** `line`, a row that grows by one step or by a growing one, a far stage.
- **Step:** a long row is added up by pairs from its ends: every pair makes the same, so one pair times the pairs. Technique `pair-the-ends`.
- **Riddle:** six buckets with 6, 10, 14, 18, 22 and 26 balls: 96 in all, 3 pairs of 32.
- **Key:** eight numbers, 4, 7, 10 and on to 25: 1 single choice of what the first and the last make, 29, before their arc; 2 the same of the second and the last but one, 29 again; 3 the rest joined (move `pair`, state: four pairs); 4 single choice of the pairs, 4 (8 the trap); 5 single choice of the sum, 116 (232 the trap).
- **Fork:** `middle-unpaired` — 5, 8, 11, 14, 17: 66 with three pairs, 44 with the middle left out, 55 with it added alone —, each played by `suppose` as its pairs.
- **Kind:** `line`, number cards on places, the goal `pattern`.
- **Lacks:** Key — two places joined as a pair, and the goal of the row's sum. Сам — a row that doubles or trebles, and the first place above a bound.
- **Off:** figures of matches; the largest stage that so many tiles build, whose stages the panel does not hold.
- **Сам:** four sums by pairs: the last number found first; a row that falls; an odd count, its middle alone; forty numbers, too many to write out.
- **Узнай:** beside `remainders`, a row that repeats, and `working-backwards`, a chain of steps.

### `compare-groups`

- **Grade 3:** `bars`, two amounts with their difference, a chain of three with their sum.
- **Step:** three amounts, the third told by the second, are all said by one and the same bar, and what is over it is taken off first. Technique `draw-bars`.
- **Riddle:** Dot has 3 times as many as Zip, Max as many as both together, 72 in all: 8 parts of 9, Dot 27.
- **Key:** Leo has 3 times as many as Tim, Nora 4 more than Leo, 88 in all: 1 single choice of Nora's parts, 3 and a piece; 2 ring the piece of 4; 3 single choice of what the equal parts make, 84; 4 single choice of the parts, 7 (3 the trap `parts-miscounted`); 5 a part's number written (move `write`, state: 12); 6 single choice of Nora's, 40 (36 `stopped-early`).
- **Fork:** `extra-not-taken-off` — one, two, and two parts with 10 more, 85 in all: 85 ÷ 5 = 17 and 75 ÷ 3 = 25 against 75 ÷ 5 = 15 —, each played by `suppose` of the unit: the brace by all breaks.
- **Kind:** `bars`, strips. **Lacks:** nothing.
- **Off:** a gift or a loss with "times as many" before and after, whose bars are cut anew.
- **Сам:** one, two and six parts with their sum; one, three and five with a difference; "as many as the other two together", with two extras; the third told by the second, its extra three times over.
- **Узнай:** beside `ratio-sharing`, where nobody has one part, and `legs-and-ears`, where a miss takes a point away; two of the four cards are of the class.

### `lengths`

- **Grade 3:** `dots`, equal squares in a figure, the sides inside it, a side told by the perimeter.
- **Step:** a side the task does not tell is said by the short sides of a part, so the way round a part tells the whole. Technique `side-in-parts`.
- **Riddle:** a square cut into 2 equal strips; round one strip is 42 cm; round the square, 56.
- **Key:** a square cut into 3 equal strips; round one strip is 56 cm: 1 single choice of how many short sides the long one is, 3; 2 the strip walked round, its sides said in short sides, 3, 1, 3, 1 (state); 3 single choice of them all, 8; 4 single choice of a short side, 7; 5 single choice of the square's side, 21 (`stopped-early` gives it for the end); 6 its perimeter, 84.
- **Fork:** `inner-sides-counted` — round the square is 72 cm, round one of its three strips? 24 by sharing the way round, against 48 —, `suppose` laying the sides each counts.
- **Kind:** `dots`, the plane figure.
- **Lacks:** Key — a part of the figure with its perimeter, told or asked, and a side written as so many short sides.
- **Off:** a road with two ways that overlap, which is a line; kilometres; squares of different sizes in a rectangle.
- **Сам:** four tiles in a big rectangle; a notch in a side; a notch in each of two sides; a square of six tiles.
- **Узнай:** beside `area`, the squares inside, and `posts-and-gaps`, points on a side.

### `cutting`

- **Grade 3:** `cells`, options of a cut held against the squares of a part, turned but never turned over.
- **Step:** first the count says which pieces can make the board, then the shape, and a piece may be turned over. Technique `find-the-side`.
- **Riddle:** a wall with a hole of five squares and four pieces: the one that fits only turned over.
- **Key:** a board of 4 by 4 and four pieces of 7, 9, 9 and 8 squares, two make it: 1 single choice of the squares of the board, 16; 2 cross out the piece whose count finds no partner, the 8; 3 the 7 laid where it hides two stars (state); 4 the first 9 tried in words, a square stays bare; 5 the second 9 turned over and laid (state: the board full).
- **Fork:** `turned-is-different` — the piece thrown out because it lies as in a mirror —, beside `squares-not-counted`, two pieces of 8 and 9: each laid as its move leaves it.
- **Kind:** `cells`, a set of pieces laid on a sheet, `flip` true. The Key's scene is proven, and the same scene with `flip` false has no answer. **Lacked,** and has now: pieces in one line, so that a phone shows a set of four with its board; the goal of the piece left over, whose key is that piece.
- **Off:** the fewest cuts of a slab laid in piles; a cut like a stair with one part slid; four mats of five on a phone.
- **Сам:** a hole and its piece; two of five for a board; a figure in two equal parts, one turned over, by options; the piece not needed, by its count.
- **Узнай:** beside `area`, a number of squares, and `mirror-and-turn`, a sheet that is folded.

### `area`

- **Grade 3:** `dots`, squares and halves counted on squared paper.
- **Step:** the squares are in rows, so length times width; and a frame is the whole without its middle. Technique `box-round`, beside `length-times-width`.
- **Riddle:** a room of 7 by 5 metres with a rug of 4 by 3: 23 square metres bare.
- **Key:** a path 1 metre wide round a bed of 7 by 4: 1 ring the two ends of the long side where the path lies; 2 single choice of the whole length, 9 (8 the trap); 3 of the whole width, 6; 4 the whole, 54; 5 the bed, 28; 6 the path, 26.
- **Fork:** `frame-one-side` — a path 1 wide round a sandpit of 6 by 3: 7 × 4 − 18 = 10 against 8 × 5 − 18 = 22 —, beside `perimeter-for-area`, 18: each `suppose` lays the outer rectangle it reckons with.
- **Kind:** `dots`, the plane figure with its lengths.
- **Lacks:** nothing of the kind; touches in Сам.
- **Off:** rectangles of one perimeter in a list; a side twice as long.
- **Сам:** a wall without its window; a stage with a gap; the border of a quilt; the side of stone steps.
- **Узнай:** beside `lengths`, the way round, and `cutting`, the piece that fits.

### `equal-groups`

- **Grade 3:** `bars`, one group from several, boxes to fill and what is left.
- **Step:** when nobody tells the price of a group alone, the difference of two purchases is so many things: find one from it. Technique `one-first`.
- **Riddle:** 6 notebooks cost 50 more than 4 such notebooks; what do the 4 cost? 100.
- **Key:** 7 boxes of pegs hold 42 more than 4 such boxes: 1 ring the boxes that make the 42, three; 2 a pick of what gives one box, 42 ÷ 3 (42 ÷ 7 the trap `wrong-operation`); 3 the number written in every part (move `write`, state: 14); 4 single choice of the 7 boxes, 98 (42 `stopped-early`).
- **Fork:** `added-for-scaled` — 5 cups cost 120, so 8 cost 123 —, beside `stopped-early`, 24: each played by `suppose` at the "?"; then 192.
- **Kind:** `bars`, strips. **Lacks:** nothing.
- **Off:** packs of two sizes and the cheapest way; workers and hours, two things that change.
- **Сам:** some of several equal groups; metres turned into centimetres once; the difference of two purchases, and one is asked; the difference, one, then the larger number.
- **Узнай:** beside `shape-sums`, two kinds of things, and `ratio-sharing`; two of the four cards are of the class.

### `mirror-and-turn`

- **Grade 3:** `cells`, paper folded along straight lines and opened one fold at a time.
- **Step:** across a slanting fold a hole goes straight at the line and as many squares beyond it: row and column change places. Technique `square-by-square`.
- **Riddle:** a square of 4 by 4 folded corner onto corner, a hole in row 3, column 1: which of three open sheets? The other hole in row 1, column 3.
- **Key:** a sheet of 6 by 6 folded along both slanting lines, one hole through four layers: 1 single choice of the last fold among the sides of the small triangle; 2 ring the square where the second hole will come; 3 the last fold opened, the hole inside the ring (state); 4 single choice of the holes there will be, 4 (2 the trap `one-fold-only`); 5 the first fold opened (state: four holes).
- **Fork:** `slanted-as-straight` — the hole copied along its row, as over an upright line —, against row and column changed: each laid by `suppose` as the open sheet it makes.
- **Kind:** `cells`, paper that opens fold by fold.
- **Lacks:** nothing.
- **Off:** a snipped tip of the triangle; the order of a mirror and a turn, which grade 3's card played; a pile seen from behind.
- **Сам:** one slanting fold and two holes; a straight fold and a slanting one; two slanting folds, with two holes and with one.
- **Узнай:** beside `cutting`, pieces turned over, and `nets`, a solid that is folded.

### `views`

- **Grade 3:** `solids`, a block counted by layers, with corners off and tunnels through it.
- **Step:** a painted block sawn apart: the place of a cube — corner, edge, middle of a face, inside — says how many of its faces are painted. Technique `sort-by-place`.
- **Riddle:** a cube of 3 by 3 by 3, painted all over and sawn: how many small cubes have no paint? 1.
- **Key:** a block of 4 by 3 by 3 painted all over: 1 a corner cube in a frame, single choice of its painted faces, 3; 2 pick the cubes along one long edge between its corners, two; 3 single choice of all with two painted faces, 16 (24 the trap `edge-with-corners`); 4 the block sawn apart (state); 5 single choice of those with none, 2, and the sum told: 8, 16, 10 and 2 make 36.
- **Fork:** `ignored-condition` — the cube of 3 by 3 by 3 stands on a table and its bottom has no paint; how many have exactly one painted face? 6 as if painted all over, 9 —, `suppose` colouring the cubes each counts.
- **Kind:** `solids`, the block.
- **Lacks:** nothing. The fewest cubes three pictures allow has no goal, and Сам does not ask it.
- **Off:** shapes glued of cubes and their faces.
- **Сам:** exactly three, the bottom plain; exactly one; none; exactly two, the bottom plain.
- **Узнай:** beside `nets`, a die that rolls, and `area`, a frame round a photo.

### `paths`

- **Grade 3:** `cells`, a robot's program and a shortest walk with a stop.
- **Step:** one stroke: count the lines at each point; a point with an odd number can only be the start or the end, so a figure has none of them or two. Technique `count-the-lines`.
- **Riddle:** a house, a square with both diagonals and a roof: the smallest number of strokes. One, from a foot.
- **Key:** two squares side by side, six points and seven lines: 1 single choice of the lines at a corner, 2; 2 pick the points with an odd number, two; 3 single choice of where the stroke starts, one of them; 4 the figure drawn (state: seven lines, none twice); 5 single choice of where it ended, the other.
- **Fork:** `started-at-even` — the same stroke begun at a corner gets stuck with a line left —, beside `judged-by-look`, a square with both diagonals and no point where they cross, which "looks easy" and has four odd points: each played as its stroke so far.
- **Kind:** `dots`, points and lines — not `cells`, whose walkers step from square to square and whose cell has no count of lines: a drawing of points with the lines between them, no line crossed unnamed, is the scene of `dots` as it stands.
- **Off:** maps with lengths, round trips, walks that gather the most.
- **Сам:** how many points are odd; where the row starts and ends; which new line brings the walk home; the fewest strokes with six odd points.
- **Узнай:** beside `enumeration`, how many ways, and `lengths`, how long a way.

### `attributes`

- **Grade 3:** `cards`, two circles with a neither, from the middle to a part.
- **Step:** three circles are filled from the middle outwards, each part once. Technique `middle-first`.
- **Riddle:** 14 kites have a tail and a bow, 6 of them stars too: how many have only a tail and a bow? 8.
- **Key:** 29 draw, 13 draw and sing, 10 draw and dance, 6 do all three; how many only draw? 1 the 6 written where all three meet (state); 2 single choice of those who draw and sing alone, 7 (13 the trap `three-counted-in-two`), written; 3 draw and dance alone, 4, written (state); 4 single choice of those who only draw, 12.
- **Fork:** `shared-once` beside `three-counted-in-two` — lists of 18, 15 and 11, 7 children on exactly two and 5 on all three: 44, 32 with the middle off once, 27 —, each `suppose` laying a way in the parts; then how many extra names the 5 give, 10.
- **Kind:** `cards`, the circles.
- **Lacks:** Key — a third circle, with its eight parts.
- **Off:** the fewest who must be in all three; trees of questions; two circles inside a third.
- **Сам:** exactly one, read off the parts; a part of just two, from a whole circle; a whole circle, from the middle and two pairs; all three, from the lists and exactly two.
- **Узнай:** beside `ordering`, who has what, and `divisibility`, a count by two tests.

## Tier 2 — rules

### `number-puzzles`

- **Grade 3:** `sums`, the middle of a cross of five from its two lines.
- **Step:** all the numbers against all the lines: what is too many are the places that lie on two lines; and those left must still fit. Technique `all-against-lines`.
- **Riddle:** a cross with the cards 2, 4, 6, 8 and 10, the row 16 and the column 18: the middle, 34 − 30 = 4.
- **Key:** a triangle of six circles, the cards 2, 4, 6, 8, 10 and 12, each side 24: 1 single choice of the cards together, 42; 2 of the three sides together, 72; 3 pick the circles counted twice, the corners; 4 pick the cards of the corners, 8, 10 and 12, the three that make 30; 5 two middles given, the rest filled (state: every side 24).
- **Fork:** the cards 3 to 8, each side 15, 7 and 8 in place: first `half-checked`, one side made right and the next not, played by `suppose` of the top card, 3, 4 or 5, the place that breaks ringed; then `shared-once`, a choice in words: the corners make 45 − 33 = 12, against 33 ÷ 3 = 11 for a side.
- **Kind:** `sums`, the magic figures. **Lacks:** nothing: the sum of a side is told and the corners are asked; two middles given make the filling one. Сам — a star of five or six points.
- **Off:** the largest sum the lines can have; walls, which grade 3 had.
- **Сам:** a cross of tens; a cross whose lines have two sums; the last corner of a triangle; a wall of thousands with a hole low down.
- **Узнай:** beside `rows-and-columns`, a square whose sum nobody tells, and `shape-sums`.

### `ordering`

- **Grade 3:** `line`, one row from its clues; `logic`, two lists for the same children, in the lesson of who has what.
- **Step:** three lists for the same children, a place one of them: what one list finds answers in the next. Technique `make-a-table`.
- **Riddle:** the kite goes with the green scarf, the green scarf with second place; Pia is first, Tom's scarf is not green: who has the kite? Nils, whom no clue names.
- **Key:** Ida, Jo and Kai, a cat, a dog and an owl, a red, a blue and a white cap, first, second and third in a queue. The owl's child wears the red cap; the red cap is third; Ida's cap is blue; Jo is not third; Ida has no cat; the dog's child is not first. 1 single choice of what two nameless clues share, the red cap; 2 Ida's row: the red cap, the owl and third place crossed; 3 the same three crossed for Jo and ticked for Kai; 4 the cat and the dog, then first and second place, filled for Ida and Jo; 5 single choice of who is first, Jo.
- **Fork:** what "Eva is not first" tells about the mouse, which goes with the green ball, and the green ball with first place: `tables-not-joined`, nothing, beside `one-clue-only`, it is Sam's: each played by `suppose` of a pair, the places that break ringed; then the ball of the fox's child.
- **Kind:** `logic`, lists — not `line`: a place is a list like the others here, and the clues join lists.
- **Lacks:** Key — a third list with its table, one of the lists its places in a row. Сам — a list of words.
- **Off:** a round table and houses in a row, which `line` draws and which are another thought; four children with three lists.
- **Сам:** two lists with a clue that names no child; three lists with a place; three lists and no place among them; "It cannot be told" with three lists.
- **Узнай:** beside `true-and-false`, where a sentence may be false, and `attributes`, how many.

### `shape-sums`

- **Grade 3:** `balance`, three pairs added and halved.
- **Step:** two rows at once, no shape alone: cross out what stands in both, and the shapes left are worth the difference. Technique `cross-out-the-same`.
- **Riddle:** a star and a square make 20, the star and three squares 36: what is the square? 8.
- **Key:** two ▲ and three ● make 96, two ▲ and seven ● make 144: 1 single choice of the row that stands whole inside the other; 2 the first row taken off the second (state: four ● and 48); 3 the rest shared by four (state: ● and 12); 4 back in the first row, single choice of ▲, 30.
- **Fork:** `compared-unlike` — two diamonds and a heart make 50, three diamonds and two hearts 80: the 30 are a diamond and a heart together, not a diamond alone —, a wrong pick played by `suppose` of the diamond in both rows: 30 breaks both; then the diamond, 20.
- **Kind:** `balance`, rows of shapes.
- **Lacks:** a unit beside a number of a row, so a statement of Сам says that it is in grams.
- **Off:** pans with weights in kilograms and grams.
- **Сам:** one pear more; a row with "+" and one with "−"; two rows with things that weigh; a row taken twice.
- **Узнай:** beside `legs-and-ears`, where the number of things is told, and `equal-groups`.

### `fractions`

- **Grade 3:** `bars`, a half, a third or a quarter, and the whole from one of them.
- **Step:** several parts are known: first ask how many equal parts the number is, then one part, then the whole. Technique `draw-bars`.
- **Riddle:** two thirds of the paper stars are 20: how many in all? 30.
- **Key:** two fifths of a box of lanterns hang in the hall, 48 are left: 1 the bar cut into five and two parts crossed out (moves `cut` and `take`, state); 2 single choice of the parts that are the 48, 3 (5 the trap); 3 single choice of one part, 16; 4 of the whole, 80.
- **Fork:** `one-part-for-several` — three eighths are 120: 8 × 120 = 960 against 120 ÷ 3 × 8 = 320 —, each way to one part played by `suppose` of the unit, 120, 15 or 40.
- **Kind:** `bars`, strips. **Lacks:** nothing: a strip of equal units holds any name to a tenth, and a cut makes two to five parts. Сам — a cut into six to ten.
- **Off:** two parts of one whole compared; a jar and its honey.
- **Сам:** several parts of an amount; the part named from the rest; the whole from how many more there are of one part; the whole from what is left.
- **Узнай:** beside `ratio-sharing`, "2 parts to 7", and `working-backwards`, a half and some more; two of the four cards are of the class.

### `working-backwards` (new)

- **Grade 3:** none; the lesson of rules undid a machine of two boxes.
- **Step:** a step of two parts, "half, and 3 more", is undone from its last part: first the 3 come back, then the double; and the last round of the story goes first. Technique `work-backwards`.
- **Riddle:** half the apples are taken and then 2 more; 7 are left: how many were there? 18.
- **Key:** half of the birds fly off and 3 more, then half of the rest and 1 more; 5 are left. 1 pick what happened last, "1 more"; 2 the last round as two boxes, ÷2 and −1, turned (state: +1, then ×2); 3 single choice of the birds before it, 12; 4 the first round as its own two boxes, ÷2 and −3, turned (state); 5 single choice of the birds at first, 30.
- **Fork:** `half-and-more-swapped` — half and 4 more go, 10 are left: 10 × 2 + 4 = 24 against (10 + 4) × 2 = 28 —, beside `not-undone`, 12: each played by `suppose` of the first number, run forwards.
- **Kind:** `expr`, the chain and its turned boxes. **Lacks:** nothing: a round is a scene of its own, as a chain has four places to fill at most and a phone holds three boxes. Сам — four to six boxes in two lines.
- **Off:** gifts among friends, a line of numbers for each; a third that went, as two thirds that stayed.
- **Сам:** a machine of three boxes past 1000; half and some more after a step before it; half less some; a hidden middle box, met from both ends.
- **Узнай:** beside `fractions`, a part with nothing more, and `patterns`.

### `ratio-sharing` (new)

- **Grade 3:** none; "3 times as many" was `compare-groups`.
- **Step:** nobody holds one part: ask how many parts the known number covers — all, one share, or those ahead — and come down to one. Technique `draw-bars`.
- **Riddle:** 70 nuts are shared 3 parts to 4: the smaller share is 30.
- **Key:** for every 2 blue tiles there are 5 yellow ones, 42 more yellow than blue; how many in all? 1 ring the parts by which yellow is ahead, three; 2 single choice of the way to one part, 42 ÷ 3 (÷ 5 and ÷ 7 the trap `parts-miscounted`); 3 the number written in every part (state: 14); 4 single choice of the parts in all, 7; 5 of the tiles, 98.
- **Fork:** `one-part-for-several` — 3 parts to 5, the first has 48: 48 in a part against 16 —, beside `parts-miscounted`, 48 ÷ 8: each played by `suppose` of the unit; then the other's stamps, 80, with `equal-shares` among the options.
- **Kind:** `bars`, strips. **Lacks:** nothing.
- **Off:** two sentences joined by the thing they share; a change that keeps one number.
- **Сам:** shares from the whole; the whole from one share; the whole from the difference; three things in a mixture.
- **Узнай:** three cards, one of this class, beside `compare-groups`, where the smallest is one part, and `fractions`.

### `rows-and-columns`

- **Grade 3:** `cells`, four things once in every row, column and sum.
- **Step:** in a magic square with no sum told, two lines that share a place: cross the place out, and what is left of one equals what is left of the other. Technique `cross-out-the-same`.
- **Riddle:** a row of ?, 9 and 6 and a column of the same ?, 4 and a gap make the same: the gap is 11.
- **Key:** a magic square of three whose first row is a gap, 10 and 12 and whose first column goes on 8 and "?": 1 tap the place both lines share, which crosses it out; 2 single choice of what is left of the row, 22; 3 the "?" filled, 14 (state); 4 and 5 the middle, shared by the diagonal of 14 and 12 and the middle row, crossed out, and the "?" at the row's end filled, 18 (state); 6 single choice of the sum, 39, from the six tiles that are clean.
- **Fork:** `wrong-part` — 12 and 3 stand beside the corner 20, 7 below it: the 20 both lines share is taken for the answer, against 12 + 3 − 7 = 8 —, beside `reversed-relation`, 22: each played by `suppose` in the place, the two lines written out; then which number was not needed, 20.
- **Kind:** `sums`, the magic grid — not `cells`: the verdict is the sums of lines, which `sums` solves and `cells` does not, and the crooked blocks that would need `cells` are another thought and stay off.
- **Lacks:** Key — a grid whose lines make one sum that is not told.
- **Off:** squares with crooked blocks, towers seen from the sides, squares of 4 and 5.
- **Сам:** one gap by two lines; the sum from nine numbers in equal steps; one gap by three pairs of lines; the middle from the ends of a diagonal, then a gap by two lines.
- **Узнай:** three cards, one of this class, beside `number-puzzles`, a figure whose sum is told, and `ordering`.

### `calendar`

- **Grade 3:** `cycle`, dates across the ends of other months than February, by whole weeks.
- **Step:** four whole weeks give every weekday four times; the days left over, the 29th on, decide which comes a fifth, and they are the weekdays of the 1st, 2nd and 3rd. Technique `whole-parts-off`.
- **Riddle:** a month of 30 days begins on a Wednesday: which weekdays come five times? Wednesday and Thursday.
- **Key:** a month of 30 days has five Mondays and four Sundays: 1 single choice of the days in four weeks, 28; 2 ring the dates left, 29 and 30; 3 single choice of how many weekdays come five times, 2; 4 the 1st set under a weekday so that Monday comes five times and Sunday four (state: Monday); 5 single choice of the other weekday that comes five times, Tuesday.
- **Fork:** `four-of-each` — February of a leap year begins on a Friday, which weekdays come five times: none, "as four weeks have" —, against the 29th, a fifth Friday; beside `leap-day-forgotten` and `month-length`, Friday and Saturday: each played as the page of 28 days, of 29 and of 30.
- **Kind:** `cycle`, a month's page; the Riddle its wheel. **Lacks:** nothing.
- **Off:** nothing: a weekday a year on, with 29 February between or not, is whole weeks off a year, which the wheel plays for Сам.
- **Сам:** a weekday a year back; the first day from what comes more often; a weekday some days back over the end of February; the first day from two weekdays that make ten.
- **Узнай:** beside `remainders` and `clocks`.

### `ages` (new)

- **Grade 3:** none in the course; grade 2 kept the gap.
- **Step:** the gap never changes, so in the year asked it is so many bars of the younger. Technique `gap-stays`.
- **Riddle:** Mum is 32 and Tim 6: in how many years is she twice as old? 20; the gap is just one part.
- **Key:** Gran is 57 and Sam 9; in how many years is she 4 times as old? 1 the gap chosen (state: 48); 2 pick what it is that year, "still 48"; 3 ring the parts that are the gap, three; 4 the number written in every part (state: 16; 12 the trap `parts-miscounted`, 19 `now-for-then`); 5 single choice of the years, 7 (16 the trap `now-for-then`).
- **Fork:** `parts-miscounted` — Dad is 51 and Nina 21; how many years ago was he 3 times as old: 30 ÷ 3 = 10 against 30 ÷ 2 = 15 —, beside `now-for-then`, 51 ÷ 3 = 17: each played by `suppose` of the unit, the brace of the gap breaks.
- **Kind:** `bars`, strips: a scene of now, and one of then with the gap on its brace. **Lacks:** nothing.
- **Off:** the talk of "when I was as old as you are"; a child not yet born.
- **Сам:** an age some years on; how many years ago; the gap told by "when she was born", the sum of two ages asked; three ages from their sum.
- **Узнай:** beside `compare-groups`, amounts that do not grow, and `calendar`.

### `clocks`

- **Grade 3:** `cycle`, a clock wrong by a fixed number of minutes, times over noon.
- **Step:** the error grows: count the hours since the clock was right, then so many minutes for each. Technique `make-a-table`.
- **Riddle:** a clock gains 5 minutes each hour and was right at 8:00: what does it show at 11:00? 11:15, among 11:05 and 10:45.
- **Key:** a clock gains 10 minutes each hour and was right at 11:00; what does it show at 4:00? 1 one hour goes on both clocks (state: 12:00 and 12:10); 2 single choice of how far it is wrong after two, 20; 3 of the hours to 4:00, 5 (7 the trap `past-twelve`); 4 of what it shows, 4:50; 5 the hours hopped to 4:00 as the check (state: five).
- **Fork:** `drift-once` — it loses 5 minutes each hour, right at 7:00; at 1:00 12:55 against 12:30 —, beside `reversed-relation`, 1:30: each wrong time laid on the wrong clock by `suppose`; then the way back, 1:25 on the clock and 2:00 in truth.
- **Kind:** `cycle`, the dial and two clocks that part, with their table.
- **Lacks:** nothing. How much a clock gains, read off two faces, and two wrong clocks drawn together have no scene, and Сам does without.
- **Off:** a clock in a mirror, seconds, two towns.
- **Сам:** what a clock shows that gains; the real time from what a slow one shows, over midnight and between two lines of the table; when two wrong clocks are so far apart.
- **Узнай:** beside `motion`, a train over a bridge, and `patterns`, a row that is added up.

### `posts-and-gaps`

- **Grade 3:** `line`, one row or one ring, the worth of a gap.
- **Step:** one row or one log is worked out to the end, and only then taken as many times as there are. Technique `one-row-first`.
- **Riddle:** 6 snowmen stand on one side of a path and as many on the other, 2 lanterns between every two neighbours: how many lanterns? 20.
- **Key:** a road of 56 metres, a tree every 8 metres on both sides, at both ends too: 1 a hop on each gap of one side, seven; 2 the posts of that side put (state: eight); 3 single choice of one side's trees, 8 (7 the trap `points-for-gaps`); 4 of the trees in all, 16 (15 and 14 the traps).
- **Fork:** `logs-as-one` — 5 poles are sawn into 40 pieces in all: 39 cuts against 5 × 7 = 35, as 16 is the Key's answer —, the one long pole told in words, one of the five played by its cuts.
- **Kind:** `line`, posts and cuts, with `rows`, how many rows alike the statement has, and `hops`, a row of posts hopped over. **Lacks:** nothing: the panel draws one row, and the solver counts them all.
- **Off:** a field with unlike sides.
- **Сам:** baskets on both sides of a bridge; flashes of a lighthouse; posts on both sides of a road; the pieces of all the logs back to one log, and its cuts paid.
- **Узнай:** one card of the class beside `lengths`, sides with no points, and `motion`.

### `nets`

- **Grade 3:** `solids`, a net folded square by square, what lies across.
- **Step:** a die rolled from square to square: four faces go round, two stay; the die is written anew after every roll, and opposite faces make 7. Technique `faces-in-twos`.
- **Riddle:** a die with 1 on top, 2 in front and 3 on the right rolls once to the right: what is on top? 4.
- **Key:** the same die rolls right, right and away: 1 roll it once (state), to square 2; 2 pick the two faces that stayed, the front and the back; 3 single choice of the lowest face, 3; 4 single choice of the top after one more roll, 6, "the top and the bottom have changed places"; 5 single choice of the top after the roll away, 2, the left and the right staying. The right pick rolls the die.
- **Fork:** another die, 6 on top, 2 in front and 4 on the right, rolls towards the child and then to the right: the top after each roll, 5 and 3. `wrong-way-turn` — 2, then 4, the die turned the other way —, beside `opposite-for-next`, 1, then 2: each laid by `suppose` as the die it makes.
- **Kind:** `solids`, the die on a track.
- **Lacks:** nothing: `solids` has the track, the roll, the goals of a face on a square and the tower of dice.
- **Off:** paper for a box; the sixth square of a net; dice glued side by side.
- **Сам:** the top at the end; the face printed on a square; the prints added; a tower by sevens.
- **Узнай:** beside `views`, painted cubes, and `mirror-and-turn`.

### `matchsticks`

- **Grade 3:** `dots`, one stick moved, a sign among those that give or take.
- **Step:** two sticks move: first which can be spared, a sign among them, only then where they go. Technique `spare-stick-first`.
- **Riddle:** 1 + 1 = 0: two sticks moved make it true. 7 − 1 = 6.
- **Key:** 3 + 4 = 3, two sticks moved: 1 tap what can give one stick and still be read, the plus; 2 tap the digit its stick goes to, the first 3, a 9; 3 single choice of what the last 3 must become, 5; 4 both sticks moved by hand (state: 9 − 4 = 5, two moves). It has no other answer, and none with one stick.
- **Fork:** `sign-forgotten` — 3 + 3 = 2: sticks moved in the digits alone, the plus never touched —, beside `wrong-number-moved`, 3 + 3 = 6, which adds a stick: each `suppose` laying its two sticks; then 3 − 3 = 0; and the true sum these sticks cannot lay, 3 + 3 = 6.
- **Kind:** `dots`, digits and signs.
- **Lacks:** nothing: the goal `move-two` is built.
- **Off:** the largest number by two sticks; squares and triangles counted; boards with sticks taken away.
- **Сам:** four sums of two-digit numbers mended by two sticks, two of them through the sign.
- **Узнай:** beside `missing-digits`, letters for digits, and `digits`.

## Tier 3 — hard problems

### `enumeration`

- **Grade 3:** `tree`, a branch cut off, places with a rule.
- **Step:** each with each is counted from both sides, so all the pairs are halved. Technique `halve-the-pairs`.
- **Riddle:** four friends hug, each two once: 6.
- **Key:** five players meet, each two once; three matches are over: 1 one player's branch grown (state), its 4 matches; 2 single choice of all the ends, 20; 3 one match framed, single choice of the same one on the other player's branch; 4 single choice of the matches, 10 (20 the trap `double-count`); 5 of those still to come, 7.
- **Fork:** four friends, a postcard from each to each, 12, which goes one way and is not halved: `with-itself`, 4 × 4 = 16, beside half of 4 × 3, 6, as with the matches: the branch grown shows none to oneself; then the number.
- **Kind:** `tree`, one group and its sets. **Lacks:** nothing with five or fewer; for a task on pairs in Сам, one branch drawn for all that are alike, for six to eleven.
- **Off:** pairs in Сам, orders of five, walks through a town, tables of matches.
- **Сам:** four places with two cards; four-digit numbers with no 0 in front; the same and odd; three boxes with two rules, by options.
- **Узнай:** beside `digits`, the largest even number of cards, and `coins`, ways to pay.

### `divisibility` (new)

- **Grade 3:** none.
- **Step:** the last digit tells for 2, 5 and 10, the sum of the digits for 3 and 9; two tests are put one after another. Technique `last-digit-first`, beside `add-the-digits`.
- **Riddle:** 2?5 buttons, which three children share with none left; the middle digit is 1, 3, 6 or 8: 8.
- **Key:** the digit that ends 53★ so that 2 and 3 share the number: 1 cross out the digits that fail the test of 2, the odd ones; 2 single choice, in words, of what is put aside when 9 of each ten and 99 of each hundred are given out, 8, the digits known added; 3 pick those of 0, 2, 4, 6 and 8 that make a sum 3 can share, 4 alone; 4 the digit laid (state: 534).
- **Fork:** `ones-digit-decides` — 4★3 shared by 9, "it ends in 3, so any will do" —, beside `half-checked`, 453, which 3 shares and 9 does not: each played by `suppose` of the digit, its sum written; then 2, and why no digit makes 18.
- **Kind:** `sums`, the figure number.
- **Lacks:** nothing. Сам — no condition that all the digits are different: the box leaves out the digits given.
- **Off:** numbers up to a bound that pass a test, two circles of tests; rows of 4 and of 6.
- **Сам:** a last digit by 9; the largest number that starts with 5, by 9; the smallest of three of five cards that 6 shares; the first and the last digit of four by 5 and 9.
- **Узнай:** beside `remainders`, where something is left over, and `digits`.

### `remainders`

- **Grade 3:** `line`, a part that repeats, a far place by whole parts.
- **Step:** two leftovers, two lists, and the first number that stands in both. Technique `two-lists`.
- **Riddle:** a boat leaves every 6 minutes, another every 8, both at 0: when together again? 24.
- **Key:** in rows of 5 there are 3 left over, in rows of 6 there is 1: 1 single choice of the next number of the fives, 8; 2 both lists gone on, in any order (state: 3, 8, 13, 18 and 1, 7, 13, 19); 3 a ring on the number in each list; 4 single choice, 13 (30 the trap `stopped-early`).
- **Fork:** `product-not-least` — every 6 and every 9 days: 54 against 18 —, beside `wrong-rule`, 15: each played by `suppose` of the number, held against both lists; the right way, the first number in both, told in words; then single choice of the number, 18.
- **Kind:** `line`, a new form, two lists of numbers one under the other — not two jumpers on one row of places, whose 20 places are under a finger's width on a phone, where five cards of a list are not.
- **Lacks:** Key — the two lists and the goal of the first number in both.
- **Off:** jumps round a ring; tiles of two parts at once; last digits of a long product.
- **Сам:** two boats from 0; one that starts later; two leftovers within bounds; three leftovers alike short, by options.
- **Узнай:** beside `divisibility`, nothing left over, and `patterns`.

### `legs-and-ears`

- **Grade 3:** `bars`, heads all of one kind, then as many swapped as the total asks; both kinds add.
- **Step:** one kind takes away, so a swap costs what it did not bring and what it takes. Technique `suppose-all`.
- **Riddle:** 5 throws, 3 points for a hit, 1 off for a miss, 7 points in the end: how many misses? 2.
- **Key:** 9 throws, 6 points for a hit, 1 off for a miss, 26 points: 1 all supposed hits, single choice of the points, 54; 2 single choice of the points lost, 28; 3 one hit made a miss by the view, single choice of what it cost, 7 (6 the trap `penalty-forgotten`); 4 as many swapped as make 26 (move `swap`, state: four misses); 5 single choice of the hits, 5 (4 the trap `answered-other-question`).
- **Fork:** `penalty-forgotten` — 11 questions, 3 for a right answer, 2 off for a wrong one, 18 points: 15 ÷ 3 = 5 wrong against 15 ÷ 5 = 3 —, each played as so many swaps, the points beside; and 15 ÷ 1, grade 3's own way by the difference, in words alone.
- **Kind:** `bars`, heads in place of things.
- **Lacks:** Key — a kind of so many points, one that takes away, the swap and the total. Сам — a kind that brings nothing.
- **Off:** a difference of two totals; "6 more of one than of the other"; more than 24 heads.
- **Сам:** rides up and down; water poured in and taken out; rounds won and lost; a quiz of 24 questions with four left out.
- **Узнай:** beside `shape-sums`, no number of things told, and `coins`.

### `motion`

- **Grade 3:** `moves`, two on a road, minute by minute.
- **Step:** a train is long: to get off a bridge its front goes the bridge and the train's own length. Technique `draw`.
- **Riddle:** a train of 80 metres goes 20 metres a second: how long does it take past a post? 4 seconds.
- **Key:** a train of 90 metres, 30 metres a second, a bridge of 180: 1 pick where the front is when the last carriage leaves the bridge, a train's length past it; 2 single choice of its way, 270 (180 the trap `train-as-point`); 3 single choice of the seconds, 9 (6 the trap); 4 played second by second until it is off (state: 9).
- **Fork:** `train-as-point` — a train of 100, a bridge of 300, 25 metres a second: 12 seconds, the whole train still on the bridge, against 16 —, each played as its seconds; then single choice of the metres of the last 4 seconds, 100, the train's own length.
- **Kind:** `moves`, a train.
- **Lacks:** Key — a mover with a length, alone on the road, and a bridge or a post to pass.
- **Off:** taps and painters, a ring, the length of a train from two times.
- **Сам:** past a post; over a bridge; the bridge's length from the seconds; the train's length from the seconds over a bridge.
- **Узнай:** beside `clocks`, times of day, and `lengths`.

### `missing-digits`

- **Grade 3:** `sums`, columns of three places, letters, the ten carried.
- **Step:** in a product by one digit the last digit names the few digits that can be hidden, and the front decides. Technique `last-digit-first`.
- **Riddle:** 7 times a digit ends in 1: which digit? 3.
- **Key:** 3? × 6 = 2★2: 1 pick the digits that 6 takes to a number ending in 2, 2 and 7; 2 the 2 laid, single choice of 32 × 6, 192: the front comes to 1 (182 the trap `missed-carry`); 3 the 7 and what is carried, 4, written (state); 4 single choice of the tens, 22 (18 the trap `missed-carry`); 5 the column filled (state: 37 × 6 = 222).
- **Fork:** `half-checked` — 7? × 4 = 3★4: 71 gives 284, right at the end and wrong in front, against 76 —, beside `missed-carry`, neither digit: each digit played by `suppose`, the column that breaks ringed; then a tap on the column that chose, the hundreds.
- **Kind:** `sums`, the column.
- **Lacks:** nothing.
- **Off:** words of four letters and their codes; how many ways the stars can be filled.
- **Сам:** a hidden digit on top; the hidden factor; a letter three times in a sum; a difference of four places over a 0.
- **Узнай:** beside `matchsticks`, digits of sticks, and `divisibility`.

### `coins`

- **Grade 3:** `tree`, the fewest coins, the largest first.
- **Step:** the ways to pay are counted by the largest coin: as many as go, one fewer each time, down to none. Technique `largest-coin-first`.
- **Riddle:** 50 in coins of 20 and 10: how many ways? 3.
- **Key:** 45 in coins of 10 and 5, as the pool asks the ways to make 40: 1 single choice of the most tens, 4; 2 that way kept by the view and three tens laid, single choice of the fives, 3; 3 the rest of the table, down to no ten (state: five lines); 4 single choice of the ways, 5 (4 the trap `missed-case`, no ten left out).
- **Fork:** `ignored-condition` — 30 from a purse of three tens and three fives: 4 lines, of which one ten with four fives and no ten with six cannot be paid —, beside `double-count`: each played as its line on the tray; then 2.
- **Kind:** `tree`, coins.
- **Lacks:** nothing: the table and the goal how many ways are built.
- **Off:** darts; prices no coins make; the amounts a few coins make.
- **Сам:** two kinds, plenty of both; a purse that runs out; the fewest coins of a purse, which grade 3's goal proves; three kinds, plenty of each.
- **Узнай:** beside `enumeration`, orders and pairs, and `legs-and-ears`.

### `true-and-false`

- **Grade 3:** `logic`, one plain sentence each, opposites, how many lie.
- **Step:** each says two things, one true and one false: suppose the first, follow it through the pairs, and stop when a pair comes out alike. Technique `suppose-and-check`.
- **Riddle:** one speaker of three, Nora: "I have the bell. Eli has the bell." One is true: who surely does not have it? Tim, of whom nobody speaks.
- **Key:** Nora, Eli and Tim, one of them has the bell, each says one true and one false thing. Nora: I have it; Eli has it. Eli: I do not have it; Tim has it. Tim: Nora does not have it; Eli does not have it. 1 suppose Eli and tick or cross four cells of his row of the table: his own two are both false; 2 suppose Tim: Nora's are both false; 3 cross out Eli and Tim; 4 suppose Nora and fill her whole row: every pair keeps the rule; 5 single choice, Nora.
- **Fork:** a medal and no table: `trusted-a-liar` — both of Lena's sentences taken for true, so Tess —, beside `rule-unchecked`, Finn's first one alone: each played by `suppose`, the pair that breaks ringed; then the child, Lena.
- **Kind:** `logic`, tellers and what they say.
- **Lacks:** nothing.
- **Off:** rings of seven and more; an order of four racers.
- **Сам:** four doors with one sign true, one of them with "or"; a hidden thing by pairs; knights and liars with "and" and "or"; knights and liars, one who speaks of herself.
- **Узнай:** beside `ordering`, where every clue is true, and `alternation`.

### `alternation`

- **Grade 3:** none; grades 1 and 2 had things in turn and gears on `line`.
- **Step:** look for what never changes: when two are turned over at a move, the number that stand is always even, so an odd number never comes. Technique `odd-or-even`.
- **Riddle:** 3 cups stand upside down, two are turned at each move: can all stand? No, never.
- **Key:** 5 cups upside down, exactly two turned at each move: 1 two turned (state), 2 stand; 2 two more, so that 4 stand (state); 3 the log of four moves read, 0, 2, 4, 4, 2, and single choice of what a move can do to the number, 2 more, 2 fewer or the same; 4 single choice of whether 5 can come, never.
- **Fork:** `few-tries-enough` — 4 cups, three at each move, "tried twice, never" —, against four moves, 0, 3, 2, 1 and 4 standing: each played as its log; then single choice of why odd numbers come here too.
- **Kind:** `moves`, a new mode, things turned over. It is truly needed: `line` turns no thing over, and the verdict "never" is the core of search's.
- **Lacks:** nothing: the kind has the mode.
- **Off:** sums of odd numbers, swaps of neighbours, rings of gears.
- **Сам:** the fewest moves, four at a move and seven; which number can come; which never can.
- **Узнай:** beside `games`, two players, and `true-and-false`.

### `weighings` (new)

- **Grade 3:** none; grade 2 read two weighings given.
- **Step:** a balance has three answers: three heaps, and level speaks of the one beside; and "sure" is the unluckiest answer. Technique `three-heaps`.
- **Riddle:** 3 rings, one lighter: how many weighings are sure to find it? 1.
- **Key:** 9 rings, one lighter: 1 three rings laid on each pan (state); 2 weighed, the balance answers, single choice of how many can still be the light one, 3; 3 cross out the others; 4 one against one of those (state), weighed; 5 single choice of the fewest weighings that are sure, 2.
- **Fork:** `two-heaps-only` — 8 rings, four on each pan leave 4 and then two more weighings —, against three on each, which leave 3 at most, beside `lucky-case`, one on each: each played as its first weighing with the answer that leaves the most.
- **Kind:** `balance`, a new mode, the learner's own weighing. It is truly needed: today the weighings are given and read. The answer against the learner is the core of games', which `boxes` shares.
- **Lacks:** Key — the mode. Сам — weights on both pans.
- **Off:** how many weights weigh how many masses; more than 12 things one by one.
- **Сам:** the fewest weighings for 4 and for 7 things, on the panel; for 20, on the sheet, past what the panel holds; two weighings given, who is it, on the sheet with the task's picture.
- **Узнай:** beside `shape-sums`, what a thing weighs, and `games`.

### `pouring`

- **Grade 3:** `moves`, two jugs and a tap, a line for every move.
- **Step:** somebody must bring the boat back, and a way back is a move too: send first who can bring it back. Technique `log-moves`.
- **Riddle:** three friends, a boat for two: how many crossings? 3.
- **Key:** a bear and three rabbits; the boat holds the bear alone, or one or two rabbits: 1 single choice of who goes first, two rabbits (the bear the trap `first-found-not-best`); 2 crossed (state); 3 one rabbit back (state); 4 the bear over, the other rabbit back (state); 5 the three rabbits over (state: all across); 6 single choice of the crossings, 7 (4 the trap `nobody-comes-back`).
- **Fork:** `nobody-comes-back` — five friends and a boat for three: 2, as if the boat came back alone —, against 3, each played as its log; beside `first-found-not-best`, two at a time in the boat for three, told in words; then single choice of the fewest, 3.
- **Kind:** `moves`, a new mode, the boat. It is truly needed: a jug has litres and no side of a river.
- **Lacks:** Key — the mode. Сам — a rule of who may not be left together.
- **Off:** pourings of six to eight moves, whose step grade 3 taught; three jugs.
- **Сам:** seven alike in a boat for three; one heavy and four light; two heavy and three light, in a boat for three and in one for two.
- **Узнай:** beside `working-backwards`, a story undone, and `alternation`.

### `games` (new)

- **Grade 3:** none.
- **Step:** begin at the end: find the numbers from which every move helps the other, and always leave one of them. Technique `leave-a-bad-number`.
- **Riddle:** 4 stones, one or two at a time, the last one wins: how many do you take first? 1.
- **Key:** 7 stones, one or two at a time, the last one wins, so that the greedy first move loses: 1 single choice of what whoever finds 1 or 2 does, takes them all; 2 mark 3 as bad (state); 3 mark the next, 6 (state); 4 single choice of the first move, 1; 5 the game played to its end against the opponent (state: the last stone taken).
- **Fork:** 8 stones, one to four at a time: `greedy-move`, four taken, and the opponent takes the rest; `ignored-condition`, 6 left as in the old game; against three, which leave 5 — each played with the opponent's best answer —; then whether 3 and 6 are bad under the new rule: neither.
- **Kind:** `games`, new. It is truly needed: in `moves` nobody answers and the verdict is the fewest moves; here every move of the child is answered, and the verdict is who can be sure to win.
- **Off:** a rook on a board; games that only look like games.
- **Сам:** the first move of a heap; the bad numbers to 14; a heap that is bad to begin with; a rule of 1, 4 and 5. Their statements tell the rule, which the pool's picture has on a card.
- **Узнай:** beside `alternation`, moves with nobody against you, and `remainders`.

## The kinds

What the lessons ask of each kind, the topics after it. «Key» is required, «Сам» goes by its cost, and what a kind puts off is a row of `run/DEBT.md` of `widgets`. The members and moves named here are a proposal: the kind's own names win, and a released scene keeps its key, its states and its look. How a kind does it is in `widgets`' `docs/architecture.md`, its limits in `kinds/<kind>/`. The six additions the epic foresaw — an opponent that answers, a weighing of the child's own, a third circle, a painted cube sawn, a boat, cups turned over — are each needed by a Key: no kind can show the step without it.

### `sums`

- **Key, the grid with no sum told** — `rows-and-columns`. Scene: a `magic` grid of 3 by 3 with `diagonals` and `equal`, true, in place of `sum` and `sums`: every line makes one sum, which the panel does not write. The child fills places from the box, and `suppose` lays a number and writes out the two lines that then differ. Verdict: the goals `value` and `fill` as now, by the lines as equations against each other; the witness names the two lines, the place they share and what is left of each. Refused where the numbers given leave the asked place open.
- **Key, tests of a number** — `divisibility`. Scene: `number` with some places given and one or more open, the box the digits; a condition that names one or two of 2, 3, 5, 9 and 10, beside odd and even; `digit_sum`, true, which writes the sum of the digits laid beside the number, "5 + 3 + 4 = 12". The child fills the place or supposes a digit; a supposition writes each test with its number and rings the one that fails. Verdict: the goal `value` of an open place, where one digit alone passes, and `largest` and `smallest` with the same tests — which also serves Сам of `digits`, shared by 5.
- **Key, a product in a column** — `missing-digits`. Scene: `column` with the sign ×, a number of two or three places over one digit, a product to four places, "?", `*` and letters as in a sum, carries 0 to 8 written small. Moves and goals as in a sum; the witness goes from the ones and lists the digits each end leaves.
- **Сам:** a star of five or six points — `number-puzzles`; a column of four places over a 0, which stands today.
- **Words:** "The lines are equal", "Can be shared by 3: yes / no", "carried" — «Суммы равны», «Делится на 3: да / нет», «в уме».

### `line`

- **Key, pairs of a row** — `patterns`. Scene: an open row of up to ten number cards with one step, `holds` as now. Move `pair`, two places joined by an arc over the row with their sum on it, a second tap parting them; `suppose` lays all the pairs of an option at once, a middle joined with itself ringed. Goal `pattern` with `total`, the row's sum; met by the number chosen, or, for a step, by every pair from the ends joined and the middle, if there is one, left alone. The solver lists the pairs from the ends inward alone, so ten cards are six states.
- **Key, two lists** — `remainders`. Scene: two rows of cards one under the other, each a label, its first number and its step — "in rows of 5, 3 over": 3, 8, 13 —, with room for five cards on a phone and eight on an iPad, one card at least given. Move `next`, the row's next number laid. `suppose` holds a number against both lists. Goal: the first number that stands in both, within bounds where the scene names them; its witness both lists to it. The panel never says that a number is in both: the learner rings it. A state for each pair of lengths, under a hundred.
- **Сам:** a row that is doubled or trebled, and the first place whose number passes a bound — `patterns`; three lists — `remainders`; a second row of posts drawn — `posts-and-gaps`.
- **Words:** "Pair", "Next number", "In rows of 5: 3 left over" — «Пара», «Следующее число», «По 5: остаётся 3».

### `dots`

- **Key, a part of a figure** — `lengths`. Scene: `plane` with one `part`, an outline over the figure's corners and inner sides, drawn tinted; a perimeter told of the part or of the whole; and sides in units: `write` puts "3" for three short sides on a side whose length nobody tells. Goals: the perimeter of the whole from the part's, and of the part from the whole's, by the unit; the witness the short sides round each and what one is.
- **Key, the area by lengths** — `area`. Scene: a `plane` figure whose sides run across and down, its lengths written in metres, to 100, drawn to scale; one or two rectangles `inside` it, apart, with lengths of their own; or a `path` of one width round a rectangle, its strip tinted. Goals: the area of the whole, of what is inside, and between; the key exact, to 10 000; the witness each rectangle, length by width. `suppose` lays the outer rectangle an option reckons with. Squares are drawn faintly while a side has no more than 12.
- **Key, two sticks** — `matchsticks`. Scene: a text of sticks across which `move` and `move-one` go today, with the count of sticks to move, 2; `suppose` of two sticks stands. Goal: the one sum of the box, or the one text, that exactly two sticks make true; the reading refuses a sum one stick mends, or two answers without a box. The proof is read off the text with no graph, since a graph of sticks passes the limits.
- **Key, the stroke** — `paths`. Scene: `points` and `lines` as now, 4 to 9 points and to 14 lines, with the operation `draw`. A tap on a point sets the pencil down, a tap on a neighbour draws the line there; a line drawn twice is refused, "This line is drawn", and so is a point no line leads to; the shell's undo takes a line back. A point is a target of 24 at least and stays in its place. State: the lines drawn and the point the pencil stands at, none once every line is drawn, so any right stroke is the same state. Goals: the figure drawn whole in one stroke; the two points where a stroke can start; the fewest strokes. Verdict of the last two by the odd points, with no search; of the first by the state, every line once, its key the count of lines, or "unreachable".
- **Сам:** a line added between two points, `paths`; which of several figures — by its odd points.
- **Words:** "Draw from here", "This line is drawn", "area", "path" — «Веди отсюда», «Эта линия уже есть», «площадь», «дорожка».

### `cells`

- **Key** — `mirror-and-turn`. Scene: `paper` that opens fold by fold, with the lines `d1`, from the top left corner, and `d2`, from the top right, beside `v` and `h`, on a square sheet alone. Folded along one the paper is a triangle, along both a smaller one with four layers; a second slanting line only after the first, along the triangle's own middle. A punch goes through every layer; one on the fold's own squares is refused, as it is half a square. The child opens the last fold, then the next. Verdict as now: the holes of the open sheet, by which square lies on which; `suppose` lays an option's open sheet with the wrong holes ringed.
- **Сам:** a slanting fold with a straight one, the paper laid folded and punched from the start, a square hole and a cross — `mirror-and-turn`. A snipped tip, squares with crooked blocks and piles from behind wait.
- **Words:** "Unfold" stands; "slanting fold" — «сгиб наискось».
- `cutting` has what it asked: pieces laid in one line on a phone, and the goal of the piece left over.

### `solids`

- **Key, paint** — `views`. Scene: `block`, 36 cubes at most as now, with `paint`, the faces that have it, all six or fewer, a face unpainted drawn plain and named under the picture; `saw`, a move that draws the cubes apart, by layers, each with its painted faces, and back; `suppose` tints every cube an option counts. Goal `painted`, how many cubes have exactly so many painted faces, 0 to 3; the witness by place — corners, edges, middles, inside — with their sum. Cubes in sight are parts, a hidden one once its layer is lifted.
- **Key, the die that rolls** — `nets`. Scene: one die with its top, front and right told, opposite faces making 7, on a `track` of 2 to 7 squares side by side, corners allowed, seen from above and a little from the front. Move `roll`, to the next square of the track, or back; the die's faces in sight are drawn anew, the rolls listed beside. `suppose` lays another die on the next square. Goals: the top, or the lowest face, at a square; the sum of the prints. State: the square it stands on; the witness the faces at each.
- **Сам:** a tower of two to four dice with the lying faces asked — `nets`; the fewest cubes three pictures allow — `views`.
- **Words:** "Saw apart", "no paint", "Roll" — «Распилить», «без краски», «Катить».

### `balance`

- **Key, a row off a row** — `shape-sums`. Scene: rows of shapes with the place for a new row, as `join` has it. Moves: a row taken off the new one with no half before it, refused where it does not hold it; `share`, what is left of one shape shared by its number, 2 to 9, refused with two shapes left. The state names the rows in, the rows off and the share; the same solver tells a shape so. `suppose` of a shape's number in every row stands.
- **Key, a weighing of the learner's** — `weighings`. Scene: 3 to 12 things alike, by letters, one of them lighter or heavier; how many weighings the log has room for. Moves: a thing to the left pan, the right pan or beside; `weigh`, refused while the pans hold unlike numbers or none. The balance answers against the learner: of the three answers, the one that leaves the most things possible, level before a tilt when equal, by the core of games; what is cleared may be weighed again. The log writes each weighing and its answer, and does not cross out what is cleared: the learner does. Goals: the fewest weighings that are sure; how many can still be the one; the thing found within so many weighings. State: the things on each pan and the weighings made with their answers; the solver counts only how many things are possible and how many cleared, so its graph is small.
- **Сам:** a row taken two or three times — `shape-sums`; weights on both pans — `weighings`.
- **Words:** "Weigh", "Level", "The left pan is lower" — «Взвесить», «Поровну», «Левая чаша ниже».

### `bars`

- **Key** — `legs-and-ears`. Scene: heads, 4 to 12, all of the first kind at the start, with two kinds told by cards of points: a kind may bring points or take some away, `worth` from 9 off to 9 on, drawn "+5" and "−1", never as a number below zero of its own; the total told. Move `swap`, a head made the other kind, a tap again giving it back; the total beside changes with it, shown or not as the scene says. A total below zero is refused as the scene is read. Goal: how many of a kind make the total, the key by arithmetic, one answer; met by so many swapped or by the option.
- **Сам:** a third kind that brings nothing — `legs-and-ears`; a cut into six to ten parts — `fractions`; the same unknown piece in two strips — `equal-groups`.
- **Words:** "hit", "miss", "points" from the scene; "In all" — «Всего».
- `compare-groups`, `equal-groups`, `fractions`, `ratio-sharing` and `ages` ask nothing.

### `cycle`

- **Key, two clocks that part** — `clocks`. Scene: a right clock and a wrong one, set alike at the start, the wrong one gaining or losing 5, 10, 15 or 20 minutes each hour. Move: an hour on, or back, for both at once, to 12; a table under them writes the hour and what each shows, a line an hour. `suppose` turns the wrong clock's hands to an option's time. Goals: what the wrong clock shows at a real time, and the real time by what it shows, each `[4, 50]`; the witness the table. State: the hours gone.
- **Key, the 1st set by the learner** — `calendar`. Scene: a month's `page` of 28 to 31 days with no `first`, and its facts: weekdays that come five times, weekdays that come four. Move `begin`, the 1st laid under a weekday, the dates following it; a page not begun lays its rows empty in the same room. Goals: the weekday of the 1st the facts leave, one alone; the weekdays that come five times on a page begun, sorted by the week. State: the weekday.
- **Сам:** single minutes — `clocks`; the end of February, on the wheel as it stands — `calendar`.
- **Words:** "Right clock", "Wrong clock", "The 1st is a …" — «Верные», «Неверные», «1-е число — …».

### `cards`

- **Key** — `attributes`. Scene: a third circle beside two, eight parts with the outside, each a part with its box and a number's place, on a phone too, in a box 298 wide; counts to 1000, for which the example of handles in spec's `widget-protocol/examples/handles/valid/cards.yaml` changes with the kind. Totals told of a circle, of two circles that share, of all three, of exactly one or two, of none. Moves and goals of two circles: a number filled in a part, a part chosen, `suppose` of the counts; one part or one sum of parts asked. The solver reads the parts as unknowns of the totals.
- **Сам:** numbers sorted by three signs into the eight parts — `attributes`.
- Узнай of every lesson asks nothing.

### `logic`

- **Key, a third list** — `ordering`. Scene: `who` of three names and three lists of three, one of which may be the places of a row; clues join any two lists or a name with one. A table for each list, side by side on an iPad, one under another on a phone. Moves `fill` and `suppose` as with two lists; goals from a name or from any list to any other. Three names in three lists have 216 worlds, read whole.
- **Key, two sentences** — `true-and-false`. Scene: a teller's `says` one or two sentences, each a part of its own with its square; the rule "one of each two is true". The case table gives a column to each sentence. `suppose` of a case writes every sentence true or false and rings the first pair that comes out alike. Goals and terms as now.
- **Сам:** a list of words — `ordering`; "and" and "or" in one sentence, five or six tellers — `true-and-false`.
- **Words:** "One is true, one is false" — «Одно верно, другое нет».

### `tree`

- **Key** — `coins`. Scene: coins as now, a strip or a purse, with `ways`, true: a table under the tray with a line for each payment kept, a column for each coin. Move `keep`, the tray's payment written as a line and the tray emptied; refused where it is not the price, "Not the price", or stands already, "This way is there". `suppose` lays an option's line. Goals: how many ways, the core of enumeration's count, met by the option or by every line kept; for a step, a payment with so many of the largest coin. The solver keeps lines from the most of the largest coin down alone, so the graph is a line's length each.
- **Сам:** sacks in place of coins — `coins`; one branch drawn for all alike, to eleven players — `enumeration`.
- **Words:** "Keep this way", "Ways" — «Записать способ», «Способы».

### `moves`

- **Key, the boat** — `pouring`. Scene: two or three sorts of passengers, 7 at most in all, each with a load and whether it can row; what the boat holds, by number and by load; the bank they stand on. Moves: a tap seats a passenger or lets one out, `cross` takes the boat over, refused empty, with nobody who rows, or over its load. State: who is on each bank, who sits in the boat and where it is. A line of the log for each crossing. Goal: all across, the key the fewest crossings, or "unreachable".
- **Key, things turned over** — `alternation`, on the same log. Scene: 3 to 8 things in a row, cups, cards or lamps, which of them stand at the start, how many are turned at each move. Move `turn`, exactly so many tapped and then turned; fewer or more refused. State: which stand. A line of the log for each move: how many stand. Goal: all stand, the key the fewest moves or "unreachable", "never" in the options; eight things have 256 states.
- **Key, a train** — `motion`. Scene: a road with one mover that has a `length`, and a bridge from place to place or a post; seconds for minutes. The road's move, a second on or back, and its log of where the front and the end are. `suppose` plays an option's seconds. Goal: the seconds from the front at the bridge to the end off it.
- **Сам:** pairs who may not be left together — `pouring`; two trains — `motion`.
- **Words:** "Cross", "Turn over", "never", "seconds" — «Переправить», «Перевернуть», «никогда», «секунды».

### `games` (new)

- **Key** — `games`. Not a mode of `moves`: there a move changes a few numbers and the verdict is the fewest moves by the core of search; here every move of the child is answered by an opponent, and the verdict is who can be sure to win, by the core of games. Scene: a heap of up to 30 things, or a strip of cells with a counter; how many may be taken, a list of 1 to 4 numbers; whether the last one wins or loses; who begins; `table`, a row of numbers from 0 under the heap to mark. Moves: `take`, the opponent answering in the same turn by the core's best reply — from a number bad for it, the smallest take —, so one state follows one move and a lesson can expect it; `mark`, a number of the table bad or not. State: what is left, whose turn it is, the numbers marked. A log writes each round, what both took. Goals: the first move that is sure to win, one alone; the bad numbers to a bound; the game won. `suppose` plays an option's first move with the answer to it, and the reply after.
- **Сам:** two heaps, the strip, a list with gaps as 1, 3 and 4.
- **Words:** "Take 2", "The other takes 1", "bad number" — «Взять 2», «Соперник взял 1», «плохое число».
- `widgets` brings a new kind whole: its schema, solver, handles, drawing, vectors, registry, bundle and documents; `modules` lays the bundle beside its lesson.

### `expr`, `boxes`, `cipher`

- `expr` asks nothing for `working-backwards`; a chain of four to six boxes waits for Сам. `boxes` and `cipher` serve no lesson of grade 4.

## The module

- **The briefs** live in `draft/lesson-4-<topic>/`, beside those of the younger grades: the brief in its `README.md`, its mockup in its `.dc.html` files.
- **The lesson** is `lessons/<topic>.yaml` of `modules/olympiad-tasks-4/`, its ID the topic's. Beside it stand `classes.yaml`, `memo.yaml` and, in `widgets/`, the bundle, its file and the handles of each kind the module's lessons use, from the one release of `widgets` that `modules` pins.
- **The title** in Russian has 22 characters at most.
- **The class.** `classes.yaml` of `olympiad-tasks-4` is the module's own catalog, a class for each lesson. A topic that carries on a topic of a younger grade keeps that lesson's class ID, for the dictionary of translations holds one name; its title, description and signals are grade 4's own, its techniques and traps from grade 4's catalogs. The classes, «new» one that no younger grade has:

| Topic | Class | Topic | Class |
|---|---|---|---|
| `digits` | `count-tens-and-ones` | `calendar` | `count-on-the-calendar` |
| `patterns` | `what-comes-next` | `ages` | `keep-the-age-gap` |
| `compare-groups` | `compare-by-pairs` | `clocks` | `count-on-the-clock` |
| `lengths` | `add-the-lengths` | `posts-and-gaps` | `count-the-gaps` |
| `cutting` | `cut-into-parts` | `nets` | `fold-the-net` |
| `area` | `count-the-squares` | `matchsticks` | `lay-the-sticks` |
| `equal-groups` | `count-equal-groups` | `enumeration` | `count-the-ways` |
| `mirror-and-turn` | `turn-or-mirror` | `divisibility` | `share-with-none-left` (new) |
| `views` | `see-from-each-side` | `remainders` | `count-what-is-left` |
| `paths` | `follow-the-way` | `legs-and-ears` | `count-the-legs` |
| `attributes` | `find-by-signs` | `motion` | `close-the-gap` |
| `number-puzzles` | `fill-the-figure` | `missing-digits` | `find-the-hidden-digits` |
| `ordering` | `put-in-order` | `coins` | `pay-with-coins` |
| `shape-sums` | `shapes-stand-for-numbers` | `true-and-false` | `find-who-tells-the-truth` |
| `fractions` | `take-a-part` | `alternation` | `every-other-one` |
| `working-backwards` | `follow-the-rule` | `weighings` | `follow-the-balances` |
| `ratio-sharing` | `share-in-parts` (new) | `pouring` | `pour-and-measure` |
| `rows-and-columns` | `fill-by-rows-and-columns` | `games` | `leave-a-bad-number` (new) |

- **Сам** is four tasks of the module, as grade 3's: each written by hand as the twin of a task of the topic, its statement and numbers kept, its scene one of the lesson's kind, with the lesson's `class` and a `choice` slot whose `option_keys` map the kind solver's proof to each option; the task writes no key of its scene, which `modules`' gate proves. A task under «Off» has no twin.
- **A touch in Сам** stays as the younger grades have it, the debt row Д360: the answer is `app`'s buttons beside the sheet, and the widget's panel is the child's draft.
