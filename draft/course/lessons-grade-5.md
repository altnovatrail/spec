# The lessons of grade 5: the map

For the session that writes or changes a lesson of grade 5 of `olympiad-tasks-5`, its brief or a kind of `widgets` it stands on. Each topic's row says what its lesson teaches beyond grade 4 — for a topic grade 4 does not have, what the course had before, or its first step —, on which widget kind it stands, what that kind lacks and which tasks stay out of the lesson; each kind's section gathers what the lessons ask of it, each need once. Read «For every row», «Numbers to 10 000, every kind», your topic's row and its kind's section. The words, numbers and scenes of a lesson are in its file `lessons/<topic>.yaml` and its brief `draft/lesson-5-<topic>/`; the idea of a topic and its catalog of mistakes are the module's sources. It is a draft, like the rest of `draft/`: where it differs from the documents, the documents win.

## For every row

- **The lesson's way** is that of grades 1 to 4: Загадка, Ключ, Развилка, Сам, Узнай, Шкатулка; each component one panel of a standard kind; each step a tap or a choice judged by a program, or a state of the widget the step expects at «Проверить». A lesson of grade 5 teaches one thought that opens a class of olympiad problems, and grade 4's step is used in it, never taught again.
- **Touches.** No lesson of grade 5 needs a touch beyond the taps of a lesson's step — cross out, ring, joined ring, tick, bar, hop — and the moves of its kind. No step is a drawing that AI checks, and none waits for an AI.
- **A number** is picked in the tutor's panel as a single choice, or written by a move of the kind. A kind holds the picture and the state, not every number of the chain.
- **The numbers here** are the lesson's own, worked out before they were written and compared with the five examples of the topic's idea, so that no Key and no Fork is one of them. The brief checks them against the topic's pool too, for the leak check, and takes others of the same form where the pool has them. Texts keep the module's limits of reading; a scene's numbers go to 10 000, though a task's text may go to a million. A part is written `3/4`, a percent `20 %` with its space, a ratio `3 : 5`, a hidden digit `★`; no decimal, no number below zero, no speed as "km/h" but "60 km in an hour". Mean, prime, factor, divisor, multiple and remainder are words of the grade; invariant, colouring, proof and the shortened names of the largest divisor and the least multiple are not. Money is coins of no real currency.
- **The Riddle** is asked before the thought is known, with a guess and no verdict; its numbers are small enough that the Box can give the whole reason. **The Box** asks the Riddle again on the Key's kind, then why: the right reason is the row's Step in a sentence, the wrong ones its Fork's trap and one more mistake of the topic. Its card is the row's technique, an ID of `ways.md`.
- **The Fork** plays its options as moves from the step's position, a few told in words alone; a single choice follows it. Its trap is a mistake of the topic, named here by its ID in `mistakes.md`.
- **A bound and its example.** Seven lessons — `cutting`, `attributes`, `number-puzzles`, `largest-smallest`, `sure-to-get`, `views` and `weighings` — end only when both halves stand: why it can be no better, a single choice, and one that reaches it, a state. Where several examples do, the step expects the property, not one of them.
- **Узнай** stands on `cards`: four tasks, two of this class; the row names the neighbours the other two are taken from, which look alike and ask another thought.
- **The kind** is the one the Riddle, the Key, the Fork and the Box stand on.
- **Сам** is four twins of the topic's tasks on the lesson's kind, each with a `choice` slot. The pool was not written when this map was, so a row names four ideas; the lesson picks the tasks and names its twins `<topic>-<kind>-<slug>`.
- **Off** names the ideas of the topic that stay on the handwriting sheet because the kind does not draw them or they ask another step.
- **Lacks** says what the kind does not have at the release the map was read against, `kinds/` of `widgets` as grade 4 left it: «Key» is needed by the Riddle, the Key or the Fork and a lesson cannot go without it; «Сам» is wanted for twins alone and may wait as a row of `widgets`' `run/DEBT.md`. «Nothing» means the Key and the Fork go today: their scenes, or scenes of their form, were proven by the kind's solver as it stands.
- **The panel**: an iPad of 1180 × 820 and a phone of 390 × 844. On a phone the panel is 298 wide and at most 380 high for the Riddle and Узнай, 400 for a tapped step, 340 for the Fork — 250 with four long choices — and 340 for the last step of the Box; on an iPad 400, 510, 470 for the Fork, 480 for Узнай and 400 for the Box. What is touched and the options are in sight together, a target is at least 24 × 24, and no step moves what stands. A thing that comes later has its room from the first step.

## Numbers to 10 000, every kind

The limits stay as grade 4 set them: no lesson of grade 5 asks a number past 10 000 of a scene, and the limits of states are those of each kind. What is new and costs:

- **A mode whose verdict is a rule** lists no states of what the learner may lay: lines at points by the sum and the degrees, rectangles by pairs of lines, things in boxes by rounds, a branch for all branches like it, a table of matches by its count of draws. The learner's state is checked against the rule, whatever it is.
- **A mode whose verdict is a search** stays small by its scene: 314 boards of seven numbers, 729 results of four teams, 32 cases of five tellers, 576 orders of four names in two lists, the splits of seven primes among two trays.
- **Numbers that share out** are the author's: a cut, a split of a ratio, a percent and a half of a rectangle are refused where a part would be no whole number.

## Tier 1 — foundations

### `digits`

- **Grade 4:** `sums`, the rule for the last place speaks first.
- **Step:** a number of two digits is ten times its first digit and its second, so a rule on the whole number becomes a rule on its digits. Technique `split-tens-ones`.
- **Riddle:** a number that ends in 3 falls by 27 when its digits change places: its first digit? 6, for 63.
- **Key:** a number and both its digits added make 102: 1 single choice of what the first digit is worth in all, 11 of it (10 the trap `digit-for-value`); 2 of the second, 2 of it; 3 pick the first digits that leave an even rest below 20 under 102, 8 alone; 4 the column filled (state: 87, 8 and 7); 5 single choice of how any number of two digits is written, 10 × A + B.
- **Fork:** `digit-for-value` — a 5 written behind a number makes it 230 larger: 23, as if the number only moved, against 25 —, beside `answered-other-question`, 255, words alone; the number starts with 2, and 23 and 25 are laid by `suppose` in the column, which works out 212 and 230; then why, the number was taken ten times and 5 more.
- **Kind:** `sums`, the column with letters. **Lacks:** nothing.
- **Off:** cards struck out of a row, digits counted in the pages of a book, a counter whose number reads the same from both ends.
- **Сам:** a 0 written behind a number; a digit struck out at the end; how many numbers of two digits grow by so much when turned; how many of three digits are so many times what is left without the first.
- **Узнай:** beside `missing-digits`, a written sum with holes, and `divisibility`, a digit chosen so that a number shares out.

### `patterns`

- **Grade 4:** `line`, a row of one step added by pairs from its ends.
- **Step:** when the numbers have no one step, look at the row of the steps; odd numbers one after another, from 1, make a square. Technique `look-for-pattern`.
- **Riddle:** 3, 4, 6, 9, 13: which comes next? 18.
- **Key:** 4, 7, 12, 19, 28, the number at place 11: 1 the steps written (state: 3, 5, 7, 9); 2 single choice of the next step, 11 (9 the trap `wrong-rule`); 3 pick in words what each number is less 3, the squares 1, 4, 9, 16, 25; 4 on that row, a single choice of the number at place 11, 121; 5 of the number, 124 (121 the trap `stopped-early`, 103 `off-by-one`).
- **Fork:** `doubled-the-place` — 2, 3, 5, 8, 12, place 10: twice place 5, 24 —, beside `wrong-rule`, 4 more each time, 32, against 2 and the nine steps 1 to 9, 47: each played by `suppose` at place 10; then what the nine steps make, 45.
- **Kind:** `line`, number cards on places.
- **Lacks:** nothing.
- **Off:** houses of cards and other figures whose stages must be drawn; two rows in one.
- **Сам:** a growing row to a far place, its steps told in words, then found; the place of a number; the first number past a bound.
- **Узнай:** beside `clever-counting`, one long sum, and `remainders`, a row that repeats.

### `compare-groups`

- **Grade 4:** `bars`, three amounts said by one and the same bar.
- **Step:** write "before" and "after" as two lines and start from "after", where all have the same; each move goes back at both its places, the last one first. Technique `work-backwards`.
- **Riddle:** two baskets hold 50 pears; 7 go from the first to the second, and they are equal; how many had the second? 18 (25 and 32 the wrong ones).
- **Key:** three shelves, 120 books; 14 go from the first to the second, then 6 from the second to the third, and all are equal; the second at first? 1 single choice of each now, 40; 2 of the first at first, 54; 3 pick the two moves that touched the second; 4 single choice with the last one back, 46; 5 with the first one back, the 14 that came marked off the bar of 46, 32; 6 single choice of the third, 34, and the three make 120.
- **Fork:** `stopped-early` — three jars, 90 beads; 9 go from the first to the second, 15 from the second to the third, then equal; the second at first: 45, the 9 never given back —, beside `reversed-relation`, 24, against 36: each played by `suppose` of the unit, the brace of 45 breaks.
- **Kind:** `bars`, strips. **Lacks:** nothing.
- **Off:** ages at two times, whose strips stand on an axis; an amount that falls short of whole parts.
- **Сам:** two moves among three; the last move told first; two equal rests after buying; three gifts, one "twice as many".
- **Узнай:** beside `ratio-sharing`, where neither is one part, and `excess-deficit`, one amount shared in two ways.

### `lengths`

- **Grade 4:** `dots`, a side said by the short sides of a part.
- **Step:** a straight cut makes two new edges, so all the ways round together are the way round the whole and every cut twice. Technique `mark-off`, a tick for every edge.
- **Riddle:** a card of 6 by 4 cut across, 4 long; how long are the edges of both parts together? 28 (20 the way round the card).
- **Key:** a sheet of 12 by 9 cm, two cuts down and one across: 1 single choice of the way round the sheet, 42; 2 the parts pulled away and a cut's length, 9 (state: apart, 9); 3 ring the edges a cut down has made, two of 9; 4 single choice of what all the cuts are, 30; 5 a pick of what they add, 60; 6 of all the ways round, 102 (72 the trap `shared-once`).
- **Fork:** `shared-once` — two cuts side by side, and all the ways round are 40 more than the sheet's: a cut 20 —, against 10: each played by `suppose` as the cut's length, the edges added up; then why, two cuts have four edges.
- **Kind:** `dots`, `plane`.
- **Lacks:** Сам — a rectangle of squares told by the smallest.
- **Off:** two mats that lie partly over each other; a cord round posts.
- **Сам:** parts of a cut sheet, from the whole and back; the width from all the edges; a rectangle of squares, 24 by 15; equal tiles laid two ways.
- **Узнай:** beside `area`, what lies inside, and `cutting`, which cut to make.

### `area`

- **Grade 4:** `dots`, length times width, a frame the whole without its middle.
- **Step:** a triangle with its tip on the side across is half of the rectangle, wherever the tip lies. Technique `half-the-rectangle`.
- **Riddle:** a sheet of 6 by 4 and a triangle on its long side, the tip on the side across: how many squares? 12.
- **Key:** base 10, height 6: 1 the height drawn (state), two rectangles, 4 by 6 and 6 by 6; 2 single choice of the triangle's half of the first, 12; 3 of the second, 18; 4 of the triangle, 30 (60 the trap `triangle-not-halved`); 5 the tip slid to a corner (state), single choice of the area now, 30.
- **Fork:** `judged-by-look` — on one base of 12, both 7 high, a triangle with its tip over a corner and one with it above 4: "the leaning one is larger" —, beside `triangle-not-halved`, 84, against 42 and 42: each played as the slide of the tip; then the area, 42.
- **Kind:** `dots`, `plane` with a triangle.
- **Lacks:** Key — a triangle in its rectangle, the height, the tip that slides. Сам — a slanting triangle in its frame.
- **Off:** a point inside a rectangle joined to its corners, two triangles that lie over each other, a coloured part written as `3/8`.
- **Сам:** a triangle by its rectangle; a rectangle by its triangle; a slanting triangle in its frame, 24; which of five triangles covers another area.
- **Узнай:** beside `lengths`, the way round, and `volume`, layers.

### `cutting`

- **Grade 4:** `cells`, the count of squares says which pieces can make a board.
- **Step:** count the squares: how many parts there can be at most; only then draw, for the count allows and the drawing shows. Technique `count-in-order`.
- **Riddle:** how many dominoes lie on 3 by 3 squares at most? 4.
- **Key:** a sheet of 5 by 5, stickers of 2 by 3: 1 single choice of the squares, 25; 2 of the stickers there can be, 4 and a square over (5 the trap `squares-not-counted`); 3 the top right corner covered beside a sticker laid already (state: two lie); 4 the two lower corners (state: four lie; the mirror has its own words); 5 a ring on the square left bare, the middle one.
- **Fork:** `few-tries-enough` — 4 by 4 and corners of 3 squares: four laid and no room, "so 4" —, beside `squares-not-counted`, 6, against 16 = 5 × 3 + 1, 5; then two more laid beside three, five in all.
- **Kind:** `cells`, pieces on a sheet, the most copies.
- **Lacks:** nothing.
- **Off:** a figure cut into three parts that make a square; cuts through a stack.
- **Сам:** the right cut into five flags, and into six plots round a pond; the fewest square tiles of 5 by 6; the most postcards of 2 by 3 on 5 by 7.
- **Узнай:** beside `area`, how much a figure covers, and `alternation`, numbers wiped on a board.

### `views`

- **Grade 4:** `solids`, a painted block sawn: the place of a cube says its painted faces.
- **Step:** the way back: from the cubes without paint to the edge inside, one layer round it, and the whole cube is known. Technique `sort-by-place`.
- **Riddle:** a painted cube is sawn, and just one small cube has no paint; how many small cubes are there? 27.
- **Key:** 8 small cubes have no paint; how many have exactly two painted faces? 1 single choice of the edge inside, 2 (8 the wrong one); 2 a layer put round (state: wrapped); 3 single choice of the whole edge, 4 (3 the trap `inside-forgotten`, a layer on one side alone); 4 pick the cubes with two painted faces along one edge, two; 5 single choice of all, 24 (32 and 48 the trap `edge-with-corners`).
- **Fork:** `first-found-not-best` — the fewest cubes, from the front 3, 1, 2, from the left 2, 3, 1: 12, both views added, or 14, every place filled —, against 6, one tower for both views: the two wrong ones each played as its building with its two views; then the child builds the house of 6.
- **Kind:** `solids`, a block and its views.
- **Lacks:** nothing. The count of all the small cubes has no goal, and the Riddle does without.
- **Off:** nets with numbers at a corner; a die in the hand.
- **Сам:** the edge of the whole from 27 bare cubes; those with two painted faces from the same; the most cubes for two views; the fewest for two others.
- **Узнай:** beside `volume`, layers with no paint, and `cutting`, squares on a sheet.

### `attributes`

- **Grade 4:** `cards`, three circles filled from the middle outwards.
- **Step:** count those who have NOT: together they are at most the sum, so at least the others have everything; and draw the example. Technique `count-those-without`.
- **Riddle:** of 12 parrots 8 talk and 9 whistle; how many at least do both? 5.
- **Key:** 45 robots, 39 swim, 37 skate, 34 cycle; how many at least do all three? 1 beside each circle those who cannot (state: 6, 8, 11); 2 single choice of how many lack something at most, 25; 3 of the least that do all, 20; 4 the example, 20 in the middle, each robot that lacks something lacking one thing: the part where the 11 stand, by a tap, and then 8 and 6 drawn the same way; 5 single choice of why not 19: 26 would lack something, and the three numbers make 25.
- **Fork:** `shared-once` — 24 pencil cases, 19 with a ruler, 18 with a rubber, 20 with glue: the lists added and the 24 taken off once, 33, more than there are —, beside `answered-other-question`, 18, the most there can be, against 5, 6 and 4, so 9: each laid by `suppose`; then the sum of those that lack something, 15.
- **Kind:** `cards`, three circles in a box.
- **Lacks:** Key — the number of those who cannot, written beside a circle; the scenes are proven today. Сам — totals to 1000, the most in exactly two.
- **Off:** creatures sorted by signs, which grade 4 has.
- **Сам:** those outside all three; the fewest with all three; the fewest with two and not the third, some with none; the fewest with two or three.
- **Узнай:** beside `sure-to-get`, the unluckiest sharing, and `ordering`, who has the thing.

### `averages` (new)

- **Before:** none; equal shares were `equal-groups`.
- **Step:** a mean tells a sum: the mean times how many there are, whatever the numbers are. Technique `sum-from-mean`.
- **Riddle:** two numbers have the mean 10, and one is 12; the other? 8.
- **Key:** four numbers have the mean 15; a fifth comes, and the mean is 17; which is it? 1 single choice of what the four make, 60; 2 a ring round everything the 17 counts, the fifth with the four; 3 of what they make now, 85 (68 the trap `parts-miscounted`); 4 of the fifth, 25 (17 the trap `number-from-text`, 19 `mean-of-means`, 85 `stopped-early`); 5 single choice, in words, of why it is 8 more than 17: it lifts the other four too, by 2 each.
- **Fork:** `mean-of-means` — six small hives have the mean 8, three large ones 14: 11 —, and the 90 shared by the 2 groups, 45, against 48 + 42 = 90 shared by 9, 10: each played by `suppose` of the unit, nine units of 11 make 99; then why it lies nearer 8, the small ones are more.
- **Kind:** `bars`, strips of equal units. **Lacks:** nothing.
- **Off:** means of groups that share a member, two "if" about one next game.
- **Сам:** one joins, its number asked; one leaves, its number asked; one joins with its number told, the new mean asked; one is swapped for another by a told amount, the new mean asked.
- **Узнай:** beside `compare-groups`, where things pass over, and `largest-smallest`, how large ONE can be.

### `fractions`

- **Grade 4:** `bars`, several parts are known, then one part, then the whole.
- **Step:** each part has its own whole: ask "a part of what?" at every step, and go back from the last rest. Technique `log-moves`.
- **Riddle:** 24 nuts; a half is eaten, then a third of the rest; how many are left? 8 (4 the wrong one, a half and a third of 24 taken).
- **Key:** 3/8 of the tickets are sold on Monday, 1/3 of the rest on Tuesday, 100 are left: 1 the strip cut into 8 and 3 taken (state); 2 the rest cut into 3 and 1 taken (state); 3 single choice of the parts of the rest that are the 100, 2; 4 of the rest, 150 (300 the wrong one, the 100 for one part); 5 of an eighth, 30; 6 of the whole, 240.
- **Fork:** `rest-taken-as-whole` — half the balloons are sold in the morning, a third of the rest after lunch, 20 are left: a half and a third of ALL leave a sixth, 120 —, beside `skipped-a-step`, 40, the third left out, against 60: each played by `suppose` of the whole; then what the third is taken of, the 30.
- **Kind:** `bars`, a strip cut again and again.
- **Lacks:** nothing.
- **Off:** a part and a few more at each step; two parts of one whole put together; a middle passed by so much.
- **Сам:** two parts one after another, with the rest told; the same with the second part told; the first part from the last number; three times a part of the rest. All four are the lesson's own: no task of the pool lies on one bar.
- **Узнай:** beside `percents`, whose whole changes, and `ratio-sharing`, parts of two amounts.

### `paths`

- **Grade 4:** `dots`, one stroke and the points with an odd number of lines.
- **Step:** add the lines at all points: each line is counted at both its ends, so the lines are half the sum, and an odd sum can never be. Technique `halve-the-pairs`.
- **Riddle:** three friends, and each shakes hands with both others; how many handshakes? 3 (6 the wrong one).
- **Key:** five children shake hands with 4, 3, 3, 2 and 2 of the others: 1 single choice of the sum, 14; 2 of in how many numbers one line is counted, in two; 3 single choice of the lines, 7 (14 the trap `pairs-not-halved`); 4 the lines drawn (state: each point has its number); 5 single choice of whether 4, 3, 3, 2 and 1 can be, never, for 13 is odd.
- **Fork:** `odd-for-even` — seven children, each shakes hands with exactly 3 others: "yes, each has six to choose from" —, beside `pairs-not-halved`, yes, 21 lines, against 7 × 3 = 21, which has no half, never: each played as its lines, one point left short; then the same with eight children, 12 lines, drawn by the option.
- **Kind:** `dots`, points and lines.
- **Off:** the least net of roads, colours of a map, the shortest drive through every street.
- **Сам:** lines by the points, twice, all alike and one joined to all; the fewest strokes of a star, by its points with an odd number of lines; one point's number from the others'.
- **Узнай:** beside `tournaments`, points scored, and `enumeration`, ways to choose.

## Tier 2 — rules

### `number-puzzles`

- **Grade 4:** `sums`, a triangle whose sides' sum is told: what is too many are the corners.
- **Step:** no sum is told, only that the lines are equal: the largest cards go where they count twice, the sum must share out, and the rest must fit. Technique `all-against-lines`.
- **Riddle:** 1, 2 and 3 stand in the corners of a triangle, 4, 5 and 6 go between them, and all sides are equal; which card goes between 1 and 2? 6, for a side makes 9.
- **Key:** the cards 2 to 7, the largest side: 1 single choice of all the cards, 27; 2 pick the places counted twice, the corners; 3 pick the three largest cards, 5, 6 and 7; 4 on the triangle with them laid, single choice of the three sides together, 45; 5 of a side, 15 (18 the corners, `stopped-early`); 6 the middles filled (state: 4, 2 and 3), for a bound is only an answer with its example.
- **Fork:** `bound-without-example` — a cross with 1, 3, 4, 5 and 7, both lines equal: the 7 in the middle, "the largest counts twice" —, beside the 5, against the 4, which leaves 16, 8 and 8: each played by `suppose` in the middle, 13 and 15 have no half; then single choice of why only the 4 fits: only 20 + 4 shares in two.
- **Kind:** `sums`, the magic figures.
- **Lacks:** Key — a triangle and a cross whose lines are only equal, the largest and the smallest line. Сам — a star.
- **Off:** frames that tell sums in a square; products along the lines.
- **Сам:** a star half laid; the smallest side of a triangle; the largest line of a cross of nine; the smallest side of a triangle of four a side.
- **Узнай:** beside `shape-sums`, equalities of things, and `largest-smallest`, numbers in no figure.

### `ordering`

- **Grade 4:** `logic`, three lists for the same children.
- **Step:** when no clue gives the next step, suppose one of two cases and follow it to the end: if two things cannot both be, the other case is true. Technique `suppose-and-check`.
- **Riddle:** Ida, Jo and Kai stand in a row; if Ida is first, Jo is second; Jo is third; who is first? Kai.
- **Key:** Ana, Ben, Cy and Dot in a row; Ana is first or second; Ben comes right after Ana; Dot is not last; if Ana is first, Cy is third: 1 single choice of what has just two cases, Ana's place, whose option supposes Ana first; 2 the row filled after her (state: Ana, Ben, Cy, Dot); 3 single choice of the clue that breaks, Dot is last; 4 single choice of what is known now, Ana is second, whose option takes the case back and crosses it out; 5 the row filled (state: Dot, Ana, Ben, Cy); 6 single choice of who is first, Dot.
- **Fork:** `reversed-relation` — "If Mia has the kite, Leo has the drum. Leo has the drum", so Mia has the kite —, beside `guessed-undecided`, Eva has it, against "it cannot be told": both orders played by `suppose`, each keeps every clue; then which clue more would tell it, "Eva has the ball", which leaves the kite to Mia.
- **Kind:** `logic`, names and places.
- **Lacks:** Key — a case supposed and taken back; the clues "one of two", "right after", "if … then"; "it cannot be told"; words at the head of a column.
- **Off:** six round a table, four lists of four, whose tables no phone holds.
- **Сам:** a row of five with one "if"; two lists and "one of two"; whose place is sure though the row is not; a case that breaks at its second step.
- **Узнай:** beside `true-and-false`, where a sentence may be false, and `attributes`, how many.

### `shape-sums`

- **Grade 4:** `balance`, two rows at once, what stands in both crossed out.
- **Step:** add ALL the equalities: every thing stands in the sum equally often, so one of each is known before any of them. Technique `add-all-pairs`.
- **Riddle:** x + x + y = 14 and x + y + y = 13; what is x + y? 9.
- **Key:** x + y + z = 60, y + z + k = 66, z + k + x = 72, k + x + y = 54: 1 all four rows joined (state: 252); 2 single choice of how often each letter stands there, 3 (4, the rows, the trap `parts-miscounted`; 2 a miscount too); 3 the sum shared (state: x + y + z + k and 84); 4 the first row taken off (state: k and 24); 5 single choice of x, 18, by the second row.
- **Fork:** `parts-miscounted` — two pencils and a notebook cost 70, a pencil and two notebooks 80; one of each: 150 halved, 75 —, beside 10, the notebook's lead, `wrong-operation`, against 50: each played by `suppose` of the sum of one of each; then what a pencil costs, 20, where 50 is the trap `stopped-early`.
- **Kind:** `balance`, rows.
- **Lacks:** Key — all rows joined at once, a share by the number each thing stands there, letters for shapes, one of each as the question. Сам — a unit, "3 ×" before a shape.
- **Off:** a basket whose weight is asked with a fruit that cannot be known.
- **Сам:** four things, three in each parcel; x and y in two rows; both pans with a number; one thing from the sum of all.
- **Узнай:** beside `number-puzzles`, places on two lines, and `excess-deficit`, one amount in two plans.

### `ratio-sharing`

- **Grade 4:** `bars`, how many parts the known number covers.
- **Step:** two ratios in one story have parts of two sizes: find what does not change, and cut it into as many parts in both. Technique `draw-bars`.
- **Riddle:** there are 1 cat to 2 dogs; 3 cats come, and there are as many cats as dogs; how many dogs? 6.
- **Key:** red to blue 2 : 3; 27 red come, and it is 7 : 6; how many beads were there at first? 1 single choice of what has not changed, the blue ones; 2 every part of "before" cut in 2 (state: 4 : 6); 3 single choice of the parts that came, 3 (5 the trap `parts-miscounted`, read off 2 and 7 uncut); 4 of a part, 9 (27 the trap `one-part-for-several`); 5 of all at first, 90 (45 the trap `parts-miscounted`, 117 those after).
- **Fork:** `parts-miscounted` — Lena to Tom 7 : 2; she gives him 14, and it is 2 : 1; how many have both? 14 taken for one of the three parts, 42, words alone —, beside 84, the row after cut in 2, 6 parts against 9, and against both together the same, 9 parts and 9, one small part 14, 126: each number plays its cut by `split`; then what stayed the same, both together.
- **Kind:** `bars`, two rows of strips.
- **Lacks:** Key — two ratios before and after, what stays, every part cut in so many, the sign `3 : 5`.
- **Off:** three amounts by two ratios; a mixture with more water.
- **Сам:** a ratio of three with the gap of two of them told; some leave, the other stays; both together stay; the gap stays, 3 : 1 and 8 : 5.
- **Узнай:** beside `fractions`, parts of one whole, and `compare-groups`, "all have the same".

### `divisibility`

- **Grade 4:** `sums`, the last digit for 2, 5 and 10, the sum of the digits for 3 and 9.
- **Step:** for 4 the last two digits decide, for 8 the last three; for 11 the sums of every second digit are equal or 11 apart; the test on the end goes first. Technique `last-digit-first`, beside `add-the-digits`.
- **Riddle:** 31★ bricks, the last digit 0, 2, 4 or 8, which four carts share equally: 2.
- **Key:** 52★ that 4 and 11 share: 1 cross out the digits that fail the test of 4, by 2★: 0, 4 and 8 stay; 2 single choice of what the first and the last digit must make beside the 2, 2 or 13; 3 the 8 laid (state: 528, 5 + 8 = 13); 4 single choice of the line that tells why not 520, 5 − 2 = 3, beside 20 ÷ 4 = 5 and 5 + 2 = 7.
- **Fork:** `ones-digit-decides` — 753★ shared by 8, "it ends in 8" —, beside `wrong-part`, 2, two digits read, for 8 shares 32 but not 532, against 6: each a digit with its reason, played by `suppose`, the last three written out; then which digit was not needed, the 7.
- **Kind:** `sums`, the figure number.
- **Lacks:** nothing.
- **Off:** numbers of five and six digits, circles of two tests, how many numbers pass.
- **Сам:** the largest of three cards by 4, 952; a digit by 11, 6; the largest of four of five cards by 75, 8250; the smallest by 72, 5904.
- **Узнай:** beside `remainders`, something left over, and `digits`, a rule on the digits with no sharing.

### `primes-and-factors` (new)

- **Before:** none; grade 4 shared by one digit.
- **Step:** split the number into primes, then put them together into the factors the task wants. Technique `factor-tree`.
- **Riddle:** three children's ages multiply to 110, and nobody is 1; how old is the oldest? 11.
- **Key:** two numbers below 30 multiply to 546: 1 a 2 split off (state: 2 and 273); 2 the tree finished (state: 2, 3, 7, 13); 3 single choice of what the 13 can stand with, 2 alone, for 39 is past 30 (`half-checked`); 4 the primes put into two trays (state: 26 and 21); 5 single choice of the smaller, 21.
- **Fork:** `half-checked` — two numbers multiply to 400, and neither ends in 0: 80 and 5 —, beside `factor-lost`, 8 and 25, against 16 and 25: each played as its trays, the 0 ringed, a 2 left on the tree; then why, a 2 and a 5 in one tray make a 0.
- **Kind:** `cells`, a tree and its trays.
- **Lacks:** Key — the tree of factors, the trays with their rule. Сам — a sieve that leaves the prime itself.
- **Off:** how many divisors a number has, the smallest number with so many.
- **Сам:** two numbers in a row by their product; a hidden number in a tree; three ages by product and sum; which numbers to 100 are prime, by the sieve.
- **Узнай:** beside `divisibility`, a test with no tree, and `gcd-lcm`, what two numbers share.

### `remainders`

- **Grade 4:** `line`, two lists for two rests.
- **Step:** the rest stands in place of the number: add or multiply the rests, and share once more. Technique `work-with-rests`.
- **Riddle:** two heaps leave 4 and 3 over in fives; what do both leave together? 2.
- **Key:** by 9 one number leaves 7, another 5: 1 a jump of 5 round the ring, after the one of 7 that lies there (state: jumps 7 and 5); 2 single choice of what the sum leaves, 3 (12 the trap `rests-not-reduced`); 3 the product as 5 jumps of 7, played (state: five jumps, by 7, 5, 3, 1, 8); 4 single choice of what the product leaves, 8; 5 of the two numbers to check with, 16 and 14: 30 leaves 3, 224 leaves 8.
- **Fork:** `rests-not-reduced` — on trays of 8 three batches of rolls leave 7, 4 and 2: 13 —, beside `quotient-for-rest`, 1, the new full tray, against 5: each supposed on the ring of 8, where 13 is no place; then how many more make the last tray full, 3.
- **Kind:** `cycle`, a ring.
- **Lacks:** Key — a ring of 3 to 12 places, jumps by a number.
- **Off:** a number that leaves the same in fours, sixes and nines.
- **Сам:** the rest of a sum of three; of a product of two; a weekday of a later date in a leap year; the rest of a product of three.
- **Узнай:** beside `gcd-lcm`, "together again", and `squares-and-powers`, a last digit.

### `excess-deficit` (new)

- **Before:** none; two kinds with one total were `legs-and-ears`.
- **Step:** set the two plans one under the other: the gap for one child, the gap for all, and how often the first goes into the second. Technique `compare-two-plans`.
- **Riddle:** with one apple each, 2 are left; with two each, 3 are missing; how many children? 5.
- **Key:** 5 sweets each leave 8, for 7 each 6 are missing: 1 single choice of how many more each gets, 2; 2 pick the pieces that make the gap for all, the 8 left and the 6 missing; 3 single choice of the gap, 14 (2 the trap `rest-taken-from-short`); 4 the children laid until both strips end alike (state: 7); 5 single choice of the sweets, 43.
- **Fork:** two rests — 3 each leave 17, 5 each leave 1: 18 shared by 2, 9, the thought of the Key carried over —, beside `answered-other-question`, 41, the things, against 16 shared by 2, 8: each played by `suppose` of the children, the ends apart by 2; then when the two are added, one over and one short, and when taken from each other.
- **Kind:** `bars`, two plans.
- **Lacks:** Key — two plans one under the other, a child more in both, the shortage dashed. Сам — two kinds told by a fact between them.
- **Off:** an empty bench, extra things for some, kinds that go in sets.
- **Сам:** a rest and a shortage; two shortages; the price from two purchases; 14 heads, the rabbits' legs 20 more than the hens'.
- **Узнай:** beside `compare-groups`, things that pass over, and `averages`, shared evenly once.

### `figure-counting` (not in grades 3 and 4)

- **Grade 2:** `cells`, figures counted one by one, by their size.
- **Step:** a rectangle is made by two upright lines and two level ones: count the pairs of each and multiply. Technique `two-lines-each-way`.
- **Riddle:** three squares in a row; how many rectangles, the large ones too? 6.
- **Key:** a grid of 2 rows by 4: 1 the four lines round one rectangle painted yellow (state: those four, for a step compares one state); 2 single choice of the upright lines, 5 (4, the columns, the wrong one); 3 of their pairs, 10 (20 the trap `pairs-not-halved`); 4 of the pairs of level lines, 3; 5 of the rectangles, 30 (8 the trap `only-small`, 13 the pairs added).
- **Fork:** `pairs-not-halved` — a grid of 3 by 3: 4 × 3 and 4 × 3, 144 —, beside `only-small`, 9, against 6 × 6, 36: each played as the lines it picks, the same rectangle twice; then how many times the 144 counts one rectangle, 4.
- **Kind:** `cells`, a grid by its lines; the Riddle on `dots`, for the numbered ends of the lines would show the way before the guess.
- **Lacks:** nothing.
- **Off:** triangles from a corner, squares aslant on dots, a grid with a corner gone.
- **Сам:** the rectangles of 2 by 6, 63, and of 3 by 5, 90; the squares of 3 by 6, 32; the rectangles of 5 by 4 that leave a painted cell out, 102.
- **Узнай:** beside `enumeration`, choices of people, and `patterns`, a figure that grows.

### `volume` (new)

- **Before:** none; blocks counted by layers were `views`.
- **Step:** a box is counted in layers: the bottom, taken as many times as it is high; what sinks in water is worth the layer it lifts. Technique `layer-by-layer`.
- **Riddle:** a stone sinks in a tank with a bottom of 10 by 10 cm, and the water rises by 1 cm; how many cubes of 1 cm is the stone worth? 100.
- **Key:** a bottom of 40 by 20 cm, water 7 cm, with a stone 12 cm: 1 the stone let down (state); 2 single choice of how far it rose, 5 (7, 12 and 19 the wrong ones); 3 one layer lifted out (state); 4 single choice of its cubes, 800; 5 of the stone, 4000 (800 the trap `area-for-volume`, 5600 the water alone, 9600 the water too, `stopped-early`).
- **Fork:** `double-side-double-area` — a cube with an edge of 2 holds 8 small cubes, one with an edge of 4 holds 16 —, beside 32, a side doubled twice, against 64: 16 and 32 laid by `suppose` as so many of the small block; then how many small blocks fill the large one, 8.
- **Kind:** `solids`, a tank and a block.
- **Lacks:** nothing.
- **Off:** a box told by three faces, a block that stands out of the water.
- **Сам:** cubes that fill a chest, 60; how far a stone lifts the water, 3; water poured into a narrow tank, 21, and onto water, 16.
- **Узнай:** beside `area`, one layer, and `views`, painted cubes.

### `clever-counting` (new)

- **Before:** grade 4 added a row of one step by pairs from its ends.
- **Step:** look before you count: put neighbours together, each with its own sign, and count the pairs and what stays alone. Technique `regroup`.
- **Riddle:** 9 − 8 + 7 − 6 + 5 − 4: how much? 3.
- **Key:** 50 − 45 + 40 − 35 and on to 10 − 5: 1 single choice of what the first two leave, 5, before any arc says it; 2 of what the next two leave, 5 (75 the trap `minus-as-plus`); 3 the rest joined (state: five pairs); 4 single choice of the pairs, 5 (10 the numbers); 5 of the whole, 25 (275 the trap `minus-as-plus`).
- **Fork:** `middle-unpaired` — 21 − 19 + 17 − 15 + 13 − 11 + 9 − 7 + 5: 8, the last one forgotten —, beside 3, the last one taken off, against 13: each played as its pairs, the 5 ringed; then single choice of the whole, 13.
- **Kind:** `line`, a row of cards with signs.
- **Lacks:** nothing.
- **Off:** a common factor, two brackets one from the other, two pluses and two minuses in turn: they are read, not laid.
- **Сам:** a row with signs, an even count; an odd count; neighbours that make one number; a row by pairs from its ends whose count is found first.
- **Узнай:** beside `patterns`, which number stands at a place, and `averages`, a mean.

### `clocks`

- **Grade 4:** `cycle`, a right clock and a wrong one, so many minutes for each hour.
- **Step:** two clocks go wrong at once: ask what one hour does to BOTH; the errors add when one gains and one loses. Technique `one-minute-together`.
- **Riddle:** one clock gains 2 minutes an hour, another loses 1; how far apart are they after 3 hours? 9 minutes.
- **Key:** right at 9:00, one gains 4 an hour, the other loses 2; they show 4:28 and 3:46: 1 single choice of how far apart they are, 42; 2 single choice of what an hour does, 6, which plays it: 10:04 and 9:58 (4 the trap `one-mover-only`); 3 of the hours, 7; 4 the hours played (state: seven); 5 single choice of the true time, 4:00.
- **Fork:** `one-mover-only` — both gain, 11 and 3 minutes; apart after 4 hours: 44 —, beside `drift-once`, 8, and 56, the Key's sum carried over, against 32: each laid by `suppose` on the two clocks; then why taken from each other, both run the same way.
- **Kind:** `cycle`, clocks that part.
- **Lacks:** Сам — a hop of a minute, the gain read off two faces.
- **Off:** when both are right again after days, the hands of one clock.
- **Сам:** the real time when two slow clocks are so far apart; the hours until one that gains and one that loses are; the real time, and when both were set, by two wrong faces.
- **Узнай:** beside `motion`, a gap between two movers, and `remainders`, days round a week.

### `percents` (new)

- **Before:** none; tenths were `fractions`.
- **Step:** a percent is of the whole of now: after each change the strip is a new whole and is cut anew. Technique `one-hundredth-first`.
- **Riddle:** 40 stickers; 50 % go, then 50 % of the rest; how many stay? 10 (0 the wrong one).
- **Key:** a price of 600 goes up by 20 %, then down by 10 %: 1 the strip cut into parts of 20 % and one put on (state: 720); 2 single choice of what 10 % is taken from, the 720; 3 the new strip cut into parts of 10 %, one taken off (state: 648); 4 single choice of the 10 %, 72 (60 the trap `percent-of-the-old`); 5 of the price, 648 (660 the trap).
- **Fork:** `reversed-relation` — 20 % off, and the price is 440; before? 528, 20 % of the 440 put back —, beside 460, twenty coins put back, against 440 as four parts of 20 %, 550: each played by `suppose` of the first price; then what percent the 440 is, 80.
- **Kind:** `bars`, a strip and its changes.
- **Lacks:** nothing.
- **Off:** what percent one amount is of another, water that dries, votes in a circle.
- **Сам:** what is left after 30 %; by how much a price went down, from the price now; up, then down; the first number from the last, down and then up.
- **Узнай:** beside `fractions`, one whole and its rest, and `ratio-sharing`, two amounts.

## Tier 3 — hard problems

### `enumeration`

- **Grade 4:** `tree`, all with all, and the pairs halved.
- **Step:** multiply the choices place by place; if the order does not matter, share by the orders of one set. Technique `multiply-by-places`.
- **Riddle:** 3 stickers of animals and 4 of plants, one of each on a cover; how many covers? 12 (7 the wrong one).
- **Key:** a flag of three stripes, five colours, all different: 1 single choice of the colours left for the second stripe, 4; 2 the second and the third place opened (state); 3 single choice of the flags, 60 (12 the trap `choices-added`); 4 the flags of red, green and blue framed (state); 5 single choice of how many they are, 6.
- **Fork:** `order-counted` — a set of three marbles of the five colours: 60 —, beside `choices-added`, 12, against 60 shared by 6, 10: each played as the ends it counts, six of them framed as one set; then what makes the flag another thing, its stripes have places.
- **Kind:** `tree`, choices by places.
- **Lacks:** nothing.
- **Off:** shortest ways through streets, amounts from a purse, "at least one", counted by those without.
- **Сам:** four places, nothing used up; four stripes of six colours, all different; a number whose first digit has a rule, filled first; three lamps of nine, in any order.
- **Узнай:** beside `figure-counting`, pairs of lines, and `tournaments`, matches with points.

### `gcd-lcm` (new)

- **Before:** grade 4 found the first number in two lists of steps.
- **Step:** ask first whether the number goes INTO those told or they go into IT: a largest shared divisor, or the first shared multiple. Technique `two-lists`.
- **Riddle:** ribbons of 12 and 8 cm cut into equal pieces, as long as can be, nothing left; how long is a piece? 4 cm.
- **Key:** planks of 72 and 48 cm cut into equal pieces, as long as can be; how many pieces? 1 single choice of what a piece's length does, goes into both; 2 the divisors of each written from the largest (state: 72, 36, 24, 18 and 48, 24, 16, 12); 3 a ring on the number in both, 24; 4 single choice of the pieces of the first plank, 3; 5 of all the pieces, 5 (24 the trap `answered-other-question`).
- **Fork:** `factor-for-multiple` — a lighthouse blinks every 12 seconds, another every 20; together again after 4 —, beside `product-not-least`, 240, against the first number both go into: a wrong one held by `suppose` against both lists; then the number tapped, 60.
- **Kind:** `line`, two lists.
- **Lacks:** nothing.
- **Off:** a sheet cut into squares, a cube of bricks, how often in an hour, rests taken off first.
- **Сам:** two towers of one height, 180; bags of discs and ribbons, as many of each, 9; beds all alike of three plants, 20 in a bed; a square of posters, 35.
- **Узнай:** beside `remainders`, something left over, and `primes-and-factors`, one number.

### `squares-and-powers` (new)

- **Before:** grade 4 took whole parts off a row that repeats.
- **Step:** only the last digit is multiplied on, and the last digits go round a ring: take off the whole rounds. Technique `whole-parts-off`.
- **Riddle:** ten twos multiplied, 2 × 2 × … × 2; what is the last digit? 4.
- **Key:** 53 taken 34 times: 1 single choice of why × 3 is enough, the 50 part ends in 0; 2 the last digits written until the first comes again (state: 3, 9, 7, 1); 3 single choice of the factors the whole rounds leave over, 2; 4 of the last digit, 9 (7 the trap `off-by-one`); 5 all 34 counted on the ring as a check (state: 34).
- **Fork:** `no-rest-is-first` — 47 taken 40 times: 40 is ten whole rounds, nothing left, "so the first, 7" —, beside 0, the last digit of 47 × 40, against the last of the ring, 1: each laid beside the whole count; then the digit after 41 of them, 7.
- **Kind:** `cycle`, a ring.
- **Lacks:** nothing. Put off: the last digit of two or three products together.
- **Off:** squares between two numbers, tiles added to a square, a square among numbers by its tree.
- **Сам:** a last digit with a rest, 4; with none, 6; of two products multiplied, 8; of three products added, 2.
- **Узнай:** beside `remainders`, rests of a sum, and `patterns`, squares that grow.

### `missing-digits`

- **Grade 4:** `sums`, a product by one digit, the last digit names the few that can be hidden.
- **Step:** a number of one digit three times is that digit times 111, and 111 is 3 × 37: take the product apart, then fit the factors. Technique `factor-tree`.
- **Riddle:** ? × 1★ = 91: which digit is at the question mark? 7, for 7 × 13.
- **Key:** AB × CB = DDD, letters alike are digits alike, and AB is the smaller number: 1 single choice of what DDD is, 111 × D; 2 the 111 taken apart (state: 3 × 37 × D); 3 single choice of what one factor can be, 37 or 74, the praise ruling out 74; 4 single choice of the other for 37, a number of two digits that ends in 7 and is 3 × D, 27; 5 the figure filled (state: 27 × 37 = 999, the smaller first).
- **Fork:** `half-checked` — ??? × ? = 2359: 3 at the end, for 3 × 3 is 9 —, beside 9, for 9 × 1 is 9, against 7, the one that goes in, 337: each played by `suppose` of the last factor, the rest ringed; then how one sees that only 7 fits: the whole product shared, not its end.
- **Kind:** `sums`, two factors and their product.
- **Lacks:** Key — both factors hidden, 111 taken apart. Сам — a product with its two rows.
- **Off:** a division written out, which is read from below.
- **Сам:** `★A × 7 = A★8`; `★4 × 12` and one digit three times; `★8 × 3★ = 1584`; `1A × BC = AAA`.
- **Узнай:** beside `digits`, a number by the sum of its digits, and `divisibility`, one number shared.

### `largest-smallest` (new)

- **Before:** none; grade 4 asked the largest rectangle with no reason.
- **Step:** two halves: a bound — it cannot be less —, and an example that reaches it. Technique `bound-then-example`.
- **Riddle:** 10 shells in three boxes, none empty and no two the same; what is the least the fullest can hold? 5.
- **Key:** five different numbers make 31; the least the largest can be? 1 single choice of the most they make with 7 the largest, 25; 2 with 8, 30 (state: 4, 5, 6, 7, 8); 3 single choice of what that says, 8 is too little; 4 from there the last thing goes in, an example with 9 (state: 4, 5, 6, 7, 9); 5 single choice, 9 (7 the trap `ignored-condition`, five numbers that may be alike; 8 `bound-without-example`).
- **Fork:** `bound-without-example` — four different numbers make 26, the most the smallest can be: 6, for 26 shared by 4 is 6 and a rest —, beside `first-found-not-best`, 4, against 5: each played as its heaps, so 5 shows its example, 5, 6, 7, 8; then the bound: with 6 the four make 30 at least.
- **Kind:** `boxes`, heaps with nothing alike. **Lacks:** nothing.
- **Off:** the largest rectangle, the fewest coins, the cheapest packs.
- **Сам:** the least largest of six; the most the smallest can be; how many different numbers make 50 at most; the most one can have when the others are different.
- **Узнай:** beside `averages`, one exact number, and `sure-to-get`, where numbers may be alike.

### `sure-to-get` (not in grade 4)

- **Grade 3:** `boxes`, the unluckiest handful from a bag.
- **Step:** share the things out evenly, the unluckiest sharing: some box holds that many, and one more if anything is left. Technique `boxes-evenly`.
- **Riddle:** 50 children; how many at least were born in one and the same month, for sure? 5.
- **Key:** 20 balls lie in 6 boxes; what does some box hold for sure? 1 one into every box, three times (state: 18); 2 single choice of what is still in the hand, 2; 3 the two put in (state: two boxes hold 4); 4 single choice of what is sure, 4 (3 the trap `rest-left-out`, 20 `lucky-case`); 5 the fewest balls for a sure 5 laid (state: 25; 30 the trap `off-by-one`).
- **Fork:** `off-by-one` — 42 children and 7 notes: 6 and "always one more", 7 —, beside `lucky-case`, all 42 on one note, told in words, against 6, for nothing is left over: the first and the last played as their rounds; then from how many children on 7 are sure, 43.
- **Kind:** `boxes`, things into boxes.
- **Lacks:** Key — things put in by rounds, what is sure, the fewest that make it sure. Сам — left and right things of a colour.
- **Off:** boxes that must be found first, as remainders or pairs; cards whose number helps.
- **Сам:** birds on trees, what is sure; the fewest buttons for a sure 4 by weekdays; caps with nothing left over; balls of three colours for three friends.
- **Узнай:** beside `attributes`, those who cannot, and `largest-smallest`, no two alike.

### `motion`

- **Grade 4:** `moves`, a train and a bridge.
- **Step:** do not watch the two, watch the gap: what one hour does to it, in each stretch of the time. Technique `close-the-gap`.
- **Riddle:** a walker goes 6 km in an hour; an hour later a runner follows, 12 km in an hour; how long does the runner run? One hour.
- **Key:** a lorry leaves at 6:00, 60 km in an hour; a car follows at 8:00, 90 km in an hour: 1 two hours played (state: the gap 120); 2 single choice of what the next hour does to the gap, 30 less (150 the trap `chase-as-meeting`); 3 of the hours of the car, 4; 4 of the time, 12:00 (10:00 the trap `now-for-then`, four hours from 6:00); 5 played to the end (state: they are level).
- **Fork:** `now-for-then` — 480 km; a bus at 8:00, 80 km in an hour, towards it a tractor at 11:00, 40 km in an hour: 15:00, 480 shared by 120 from 11:00 on, as if both left then with the whole way between them —, beside 12:00 and 17:00, 240 shared by 40, against 13:00: each played as its hours; then what the gap did each hour before 11:00, 80 less.
- **Kind:** `moves`, a road with two movers.
- **Lacks:** nothing.
- **Off:** a turn at the ends and a second meeting; a road told by the gap at its end; the mean speed there and back, which the kind does not tell.
- **Сам:** a chase with a late start, 20 minutes; the gap at a told hour, 18 km; a meeting with a late start, 14:00; two trains, the length of one asked, 330 m.
- **Узнай:** beside `work-rate`, parts of a job, and `clocks`, minutes between two faces.

### `work-rate` (new)

- **Before:** grade 4 added litres each minute.
- **Step:** times cannot be added; what is done in one hour can: cut the job into parts that both times share, and add the parts of an hour. Technique `one-minute-together`.
- **Riddle:** two pumps alike each fill a pool in 6 hours; both together? 3 hours.
- **Key:** one pump fills the tank in 4 hours, another in 12: 1 the tank cut so that both do whole parts in an hour (state: 12 parts); 2 single choice of the first pump's parts an hour, 3 (4 the trap `number-from-text`); 3 of both together, 4; 4 the hours played (state: full after 3); 5 single choice, 3 hours (16 the trap `times-added`, 8 the middle of the two).
- **Fork:** `times-added` — 12 hours and 24 hours: 36, or 18, the middle —, beside `one-mover-only`, 12, against 8: each played as its hours, the tank full long before; then why it must be less than 12, the first alone needs that.
- **Kind:** `bars`, one job in parts.
- **Lacks:** Key — a job cut in parts, what each does in an hour. Сам — one that starts late, one that empties.
- **Off:** three told two by two, workers' days.
- **Сам:** two times; three times; a drain left open, 6 hours; one starts and the other joins.
- **Узнай:** beside `motion`, a way and a gap, and `fractions`, a part taken once.

### `true-and-false`

- **Grade 4:** `logic`, each says one true and one false thing.
- **Step:** sentences that speak of the count: at most one count is true, so suppose a count and let it count itself. Technique `suppose-and-check`.
- **Riddle:** Zip says "Dot lies", Dot says "We both lie"; how many lie? One, Dot.
- **Key:** five say how many of the five lie: exactly 1, 2, 3, 3 and 5: 1 single choice of how many different counts can be true, one at most; 2 suppose 5 lie and tap the one who speaks the truth then, the last, so not 5; 3 suppose 2 and mark all five, one true and four false; 4 single choice of whether 2 fits, no: four lie; 5 suppose 3 and mark all five, the third and the fourth true; 6 check 1 and 4 in the head and tap how many lie, 3.
- **Fork:** `rule-unchecked` — four say "at least 1, 2, 3, 4 of us lie": 3, as if at most one were true —, beside 4, `trusted-a-liar`, the last one believed, against 2: each played by `suppose` of the count, the sentences it makes true ticked; then why two different counts are true at once.
- **Kind:** `logic`, tellers.
- **Lacks:** Key — five tellers, sentences on the count of liars, a count supposed.
- **Off:** friends in rows who all call their neighbours liars; a sheet whose sentences speak of the sheet.
- **Сам:** exactly one of four is wrong; two pairs who call each other liars and an "at least"; two who say opposite things in other words; two counts and an "or" among five.
- **Узнай:** beside `ordering`, where every clue is true, and `weighings`, answers of a balance.

### `alternation`

- **Grade 4:** `moves`, cups turned two at a time, the number that stands is even.
- **Step:** find what a move cannot change: two numbers and their difference are both odd or both even in sum, so the sum of the board stays odd or stays even. Technique `odd-or-even`.
- **Riddle:** 1, 2 and 3 on a board; two are wiped and their difference is written, until one is left; can it be 1? Never.
- **Key:** 2, 3, 5, 6 and 9 on the board: 1 single choice of the sum, 25; 2 two named numbers wiped, 9 and 6 (state: four numbers), the log writes the new sum; 3 the two threes (state: three numbers); 4 single choice of what the sums in the log have in common, all odd; 5 of whether 4 can be the last, never; 6 the board played to one number (state: one is left), and it is odd.
- **Fork:** `few-tries-enough` — 1 to 7, "two tries ended in 4 and 6, so 0 never comes" —, beside `odd-for-even`, "0 is not odd, so never", against 28, even, and a way that ends in 0: each played as its log; then which of 1, 2, 3 and 5 can also be the last, 2.
- **Kind:** `moves`, a board of numbers.
- **Lacks:** nothing.
- **Off:** dominoes on a board of two colours, a knight's jumps, sheets cut into four.
- **Сам:** cards that a robot swaps for their difference; chalk numbers, which can never be the last; a machine that makes a card of the sum and 2 more; clouds, where odd or even leaves two options and size decides.
- **Узнай:** beside `paths`, roads that join villages, and `clever-counting`, a sum with signs.

### `weighings`

- **Grade 4:** `balance`, three heaps, one thing known to be lighter.
- **Step:** each way the weighings can come out stands for one answer: count the ways, and choose a weighing where each of them tells something. Technique `grow-a-tree`, beside `worst-case`.
- **Riddle:** three rings, one of another weight, nobody knows lighter or heavier; how many weighings find it for sure? 2.
- **Key:** six rings, one of another weight; is it lighter or heavier? 1 two against two (state), weighed; 2 level: single choice of where the odd one is, among the two beside; 3 those two against two true ones, single choice of what a lower pan says, heavier; 4 the other way, the first weighing tilted: the two of the lower pan against each other (state); 5 single choice of what level says now, the odd one is lighter; 6 single choice of the fewest weighings, 2 (1 the trap `misread-balance`, "a tilt tells it").
- **Fork:** `lucky-case` — ten lanterns, one lighter: 2 weighings, as for nine, the tenth hoped to be a true one —, beside `first-found-not-best`, 5, one against one in turn, against 3, for two weighings come out in 9 ways and there are ten lanterns: each played as its first weighing with the worst answer; then for how many lanterns two are enough, 9.
- **Kind:** `balance`, things alike.
- **Off:** weights on both pans, bags with one coin more from each.
- **Сам:** which of five after two weighings; how many of eleven can still be odd after two; which of ten after three; the fewest more for which of eleven and its kind, one weighing given.
- **Узнай:** beside `shape-sums`, what things weigh, and `true-and-false`, who can be wrong.

### `tournaments` (new)

- **Before:** grade 4 halved the matches of all against all.
- **Step:** count the points of ALL teams at once: a match gives 3, a draw only 2. Technique `points-of-all`.
- **Riddle:** three teams, each plays each, 3 points for a win, no draw; how many points in all? 9.
- **Key:** five teams, 27 points in all, 3 for a win, 1 each for a draw; how many draws? 1 single choice of the matches, 10 (20 the trap `pairs-not-halved`); 2 of the points with no draw, 30; 3 the match of the Foxes and the Bees made a draw (state), a point gone; 4 single choice of the draws, 3; 5 the check: two named matches more made draws, all have 27 (state).
- **Fork:** `draw-as-win` — four teams, three draws, the Foxes 7, the Bees 4, the Cats 3; the Dogs? 18 less 14, 4 —, beside `one-clue-only`, 0, "the others took all", against 15 less 14, 1: each laid as a table, a number told that it does not keep ringed; then the three matches left filled in, the one table that fits (state).
- **Kind:** `tree`, a table of matches.
- **Lacks:** nothing more: the table of matches is built.
- **Off:** groups and a knock-out, the most points one can still have.
- **Сам:** one team's points with 2 for a win; the draws of four teams by the points of each; one team's points, the draws to be found first, twice.
- **Узнай:** beside `enumeration`, two chosen for two places, and `paths`, lines at a point.

## The kinds

What the lessons ask of each kind, the topics after it. «Key» is required, «Сам» goes by its cost, and what a kind puts off is a row of `run/DEBT.md` of `widgets`. The members and moves named here are a proposal: the kind's own names win, and a released scene keeps its key, its states and its look. How a kind does it is in `widgets`' `docs/architecture.md`, its limits in `kinds/<kind>/`. Every number below was worked out by a program that tries each case, or by the kind's solver as it stands; a kind's own solver proves it again. No kind is new. A scene is drawn at the sizes of «For every row», and a mode that does not fit a phone is narrowed to the scenes named here before anything else is given up.

### `bars`

- **Key, a part of the rest, to tenths** — `fractions`. Scene: a strip cut as now, each cut into 2 to 10 parts, the parts of all cuts together 24 at most, and a cut written on its brace as a part, `3/8`, `1/3`, a line between two numbers. Key's scene: a whole cut into 8, 3 taken; the rest cut into 3, 1 taken; 100 left. Moves `cut` and `take` as now, state: the cuts made and the parts taken. Goals, each `value`: a part of the rest 50, the rest 150, an eighth 30, the whole 240. The Fork's scene, 1/2 and then 1/3 with 20 left, is proven today: 60; `suppose` of the whole lays 120 and 40, and the brace of what is left breaks.
- **Key, two ratios of one story** — `ratio-sharing`. Scene `ratio`: two rows, "before" and "after", each two strips of equal parts, 1 to 10 in a strip; what stays the same — one of the two, both together, or the gap between them —; what came, went or passed over, its number told. The parts of one row need not be as large as those of the other, and the panel says so. Move `split`, every part of a row cut into 1 to 5; the rows stand to one scale once what stays has as many parts in both, and only then do they line up. State: the two cuts. Goals: a small part; both together before or after; one of the two. Key's scene: red to blue 2 : 3, 8 red more, then 5 : 6, blue stays: before cut in 2, 4 : 6; one part 8; 80 at first. Fork's scene: 5 : 1, then 12 pass from the first to the second, 2 : 1, both together stay: after cut in 2, 4 : 2; one part 12; 72 in all. Refused where the change is no whole number of parts. The sign is written `3 : 5`.
- **Key, a percent of the whole of now** — `percents`. Scene `percent`: a strip with its number, and one or two changes in order, each up or down by a percent; a strip under it for each change made. Moves: `cut`, the strip of now into 2, 4, 5 or 10 parts, each part labelled with its percent, "20 %"; `add` or `take`, so many of these parts put on or taken off, which lays the next strip, as long as what came out, uncut, "100 %" at its end. State: the cuts and the parts moved. Goals: a part, what a change is worth, a strip's number; either the first or the last number is told. Key's scene: 600, up 20 %, down 10 %: 120, 720, 72, 648; `suppose` of 660 takes 60 off, ten percent of the first strip, and rings the strip it was cut from. Fork's scene: down 20 %, 240 after; before? 300; `suppose` of 288 — 20 % of the 240 put back on — cuts a strip whose fifth is no whole number, and the panel says only that 240 does not come out.
- **Key, two plans** — `excess-deficit`. Scene `plans`: how many each gets in each plan, 1 to 12; a rest or a shortage of each, 0 to 40; the names of who gets and what. Two strips one under the other, a group for each child: a rest is a solid piece after the last group, a shortage the last piece dashed. Move `group`, a child more or fewer in both plans at once, 1 to 12. State: the children. Met when both plans use one number of things, a line through both ends. Goals: the children; the things; the gap in all. The key by the two differences; refused where they do not share out, or the plans are alike. Key's scene: 5 each and 8 over, 7 each and 6 short: gap 14, 2 a child, 7 children, 43 sweets. Fork's scene: 3 each and 17 over, 5 each and 1 over: 16 between the two rests, 8 children, 41; 9 children leave the ends 2 apart. The scale is that of 12 children from the first step.
- **Key, a job by its parts** — `work-rate`. Scene `job`: one strip, the whole job, no number on it; two or three workers, each with the hours it needs alone, 2 to 24, one of them may empty instead of fill, one may start some hours late. Moves: `cut`, the strip into so many parts, chosen among four to six numbers; `hour`, an hour on or back, which colours what each does in it. An hour is refused while a worker does no whole number of parts in it, and says whose. State: the parts and the hours gone. Goals: a worker's parts in an hour; the hours together, 24 at most; the key by exact parts, one for every cut that serves. Key's scene: 4 hours and 12 hours, cuts 4, 8, 12 and 16: in 12 parts 3 and 1 an hour, 3 hours. Fork's scene: 12 and 24, in 24 parts 2 and 1: 8 hours; `suppose` of 18 or 36 runs the hours past the end of the strip. The strip holds 36 parts at most.
- **Сам:** `points` with a fact between the two kinds in place of the total — `excess-deficit`: 14 heads, hens and rabbits, the rabbits' legs 20 more than the hens': 8 rabbits; one unknown part the same in two strips — `averages`, `compare-groups`; a job where one starts late, or a drain is open: 4 hours to fill, 12 to empty, 6 hours; the gap that stays, `ratio-sharing`: 2 : 5, 9 more to each, 5 : 8, 21 at first.
- **Words:** "Cut into 8", "Cut every part in 2", "One more child", "one hour on", "left over", "not enough", "before", "after" — «Разрезать на 8», «Каждую часть — на 2», «Ещё один ребёнок», «час вперёд», «осталось», «не хватает», «было», «стало».
- `compare-groups` and `averages` ask nothing.

### `cells`

- **Key, a tree of factors** — `primes-and-factors`. Scene `factors`: a number, 4 to 10 000, at the top of a tree; two to four empty trays; a rule for the trays: each below a bound, or none ends in 0, or none is 1, or their numbers in a row. Moves: `split`, a leaf into a prime of the row 2, 3, 5, 7, 11, 13 and what is left, refused where it does not go in; a leaf that is prime is framed, and splits no more; `gather`, a framed leaf put into a tray or back, once every leaf is framed, the tray writing its product. State: the leaves, as a set, and the trays, as a set. Goals: the tree done; the number in a tray, or the larger, by the one sharing-out that keeps the rule; the verdict by the splits of the primes among the trays, some dozens. Key's scene: 546 in two trays, both below 30: 2, 3, 7, 13; 21 and 26. Fork's scene: 400 in two, neither ends in 0: 16 and 25; 80 and 5 or 20 and 20 played as trays that break the rule, 8 and 25 as a 2 left on the tree. Riddle's scene: 110 in three, none 1: 2, 5, 11. Seven leaves at most, on a phone in four levels.
- **Key, a rectangle by its lines** — `figure-counting`. Scene `lines`: a grid of 1 to 6 rows by 2 to 6, its lines as parts, the ends of the lines standing out as targets. Move `line`, two upright and two level lines chosen, a third of a kind giving back the first; the rectangle between them is tinted. A small table beside: pairs of upright lines, pairs of level ones. State: the lines chosen. Goals: the pairs of a kind; `rectangles`, all of them; `squares`, by their sizes; `holding`, those that hold a marked cell. Verdict by the counts of lines, no search. Key's scene: 2 rows by 4: 5 upright lines, 10 pairs; 3 level, 3 pairs; 30. Fork's scene: 3 by 3: 6 and 6, 36; 144 is every pair taken in both orders, 9 the small ones alone.
- **The most copies on a sheet** — `cutting` — stands today: `polyomino` with one shape and the goal `polyomino_most`. Key's scene: 5 by 5, pieces of 2 by 3: 4, a pinwheel, C3 bare. Fork's scene: 4 by 4, strips of 1 by 3: 5, one corner bare. A lesson's step expects "four pieces lie", for a pinwheel turns two ways.
- **Сам:** the fewest squares a sheet falls into, a goal of its own: 4 by 7, 3 by 8 and 5 by 7 each 5 — `cutting`; a field covered by copies of a crooked piece the learner turns; a sieve that leaves the number itself standing and frames the primes, to 100 — `primes-and-factors`; squares of a grid, 2 by 5: 14; rectangles that hold the middle of 3 by 3: 16.
- **Words:** "Split", "prime", "Put together", "upright lines", "level lines", "pairs" — «Разложить», «простое», «Собрать», «линии вниз», «линии поперёк», «пары».

### `dots`

- **Key, a sheet cut apart** — `lengths`. Scene: a `plane` rectangle with its two lengths and one to four straight cuts across it, each from side to side, at whole places. Move `apart`, the parts drawn away from each other and back, each cut now two sides, tinted. `measure` as now. State: apart or whole, and the numbers written. Goals: `perimeters`, the ways round all the parts together; `cut`, a cut's length from how much more they make than the way round the sheet, with the count of cuts told; `whole`, a side of the sheet or the way round it, from all of them. Key's scene: 12 by 9, cuts down at 4 and 8, one across at 4: 42 and twice 30, 102; the six parts make 16, 16, 16, 18, 18 and 18. Fork's scene: two cuts side by side, all the ways round 40 more than the sheet's: a cut 10; `suppose` of 20 makes 80 more. The goal of a length stands beside `measure`: a number of the row is said to go on a side, or to answer.
- **Key, half of a rectangle** — `area`. Scene: a triangle on the base of a rectangle, its top on the side across, lengths told. Moves: `height`, the line from the top down to the base, which cuts the rectangle in two, and each in halves; `slide`, the top along its side by whole places. State: the line drawn or not, the place of the top. Goals: the area of the triangle, of the rectangle, of a half; the key exact. Key's scene: base 10, height 6, the top above 4: 24 and 36, halves 12 and 18, 30; slid to 0 or 10, 30 again. Fork's scene: base 12, height 7, two triangles, tops at 0 and at 4: both 42; 84 is the rectangle. A scene whose goal is a half is refused where that half is no whole number; where the tip only slides past such a place, the halves are written nowhere, and the whole triangle's area stands.
- **Key, the lines at each point** — `paths`. Scene `degrees`: 3 to 9 points in a ring, up to 12 where no line is drawn, each with the number of lines it wants, or one number for all. Move `link`, a line between two points, a second one taking it off; no point joined to itself, none twice. Each point writes "2 of 3". State: the lines. Goals: the count of lines, half the sum; `possible`, yes or never. The verdict by the sum, odd or even, and by the rule that each point's lines must find others to go to, never by trying graphs; met by any lines that give each point its number. Key's scene: 4, 3, 3, 2, 2: 14 ends, 7 lines, and lines that do it. Fork's scenes: 7 points, 3 each: 21, never; and 8 points, 3 each: 12 lines, the view drawing one way.
- **Сам:** a slanting triangle in its frame, `frame`, the corners tinted and taken off: (0, 0), (9, 2), (3, 6) in 9 by 6: 54 − 9 − 12 − 9 = 24 — `area`; a rectangle of squares told by the smallest, 1, 1, 2, 3 and 5 of them, the smallest 3 cm: 24 by 15, 78 round — `lengths`; one point's number asked, the lines told — `paths`.
- **Words:** "Pull apart", "Draw the height", "Join", "2 of 3 lines", "never" — «Раздвинуть», «Провести высоту», «Соединить», «2 линии из 3», «никогда».

### `solids`

- **Key, from the inside out** — `views`. Scene: `block` whose size is not told; how many small cubes have no paint, a cube's number: 1, 8, or 27, which is wrapped and never sawn. The panel draws the bare cubes alone. Move `wrap`, one layer of painted cubes laid round on every side, drawn see-through, and off again; `saw` as now, but to 64 cubes, where today a sawn block has 36 at most. State: bare or wrapped, sawn or not. Goals: the edge inside, the edge of the whole, `painted` as now with 0 to 3 faces. Key's scene: 8 bare: 2 along an edge, 4 with the layer, 24 with exactly two painted faces — the count 24 on a block of 4 by 4 by 4 not sawn is proven today —; `suppose` tints 48, the edges with their corners once for each, and 32, 24 with the 8 corners.
- **Key, the fewest cubes** — `views`. Scene: two or three views, up to 4 by 4 places, each to 4 high, no building drawn. Moves: a cube on a place, or off; the views of what stands are drawn beside those told and light up as they come right. State: the heights. Goal `fewest`, read by a search of the heights, beside `most`. Fork's scene: from the front 3, 1, 2, from the left 2, 3, 1: 6, a tower serving both views; 12 adds the views, 14 is the most.
- **Key, water by layers** — `volume`. Scene `tank`: a bottom of two lengths, water so high, room above; a stone, or nothing. Moves: `sink`, the stone let down, the water rising to its new height, and out again; `layer`, one layer of 1 cm lifted out beside, with its count of cubes. State: the stone in or out, a layer out or not. Goals: a layer, the stone, the water, how far it rises, how deep it stands poured into a second tank; the key exact, to 10 000. Key's scene: 40 by 20 cm, 7 cm, then 12: a layer 800, the stone 4000; 9600 is all that stands under the new line.
- **Key, a cube twice as long** — `volume`. Scene: two blocks beside each other, to 80 small cubes in both, `layer` taking a block apart by layers as `saw` does, past its 36 cubes too; goal `cubes`, how many a block holds. Fork's scene: edge 2 holds 8, edge 4 holds 64; 16 and 32 are laid by `suppose` as 2 and as 4 of the small block.
- **Сам:** how many bricks of 3 by 2 by 2 fill 6 by 4 by 4, laid a layer at a time: 8 — `volume`; a hole through a painted cube of 3, its faces counted — `views`.
- **Words:** "Put a layer round", "the cubes without paint", "Let the stone down", "one layer" — «Обложить слоем», «кубики без краски», «Опустить камень», «один слой».

### `cards`

- **Key, those who cannot** — `attributes`. Scene: three circles with their totals, the box's total, and no part told. Move `miss`, a tap on a circle's name that writes beside it how many are outside it. State: which are written, and the parts filled. Goal: the least, or the most, in the middle as now, its key from the sums and not from a search of the counts, so that totals reach 1000; the witness the parts of one example. Key's scene, proven today without `miss`: 45 children, 39, 37 and 34: 6, 8 and 11 cannot, 25 at most, 20 at least; the example 11, 8 and 6 in the parts of two, 20 in the middle, nothing else. Fork's scene, proven today: 24, 18, 17 and 19: 6, 7 and 5 cannot, 18; 6; 30 adds the three lists and takes the box off once, 17 is the most.
- **Сам:** the most in exactly two; none who can do nothing told, 20 with 15, 14 and 9: 0 at least, and why the count gives no less.
- **Words:** "cannot: 6", "at least", "at most" — «не умеют: 6», «самое меньшее», «самое большее».

### `line`

- **Key, the row of the steps** — `patterns`. Scene: the open row as now, with `steps`, a second row whose cards stand between the places. Move `step`, the next step written, from the left; `suppose` of a number as now. State: the steps written. Goals: `pattern` as now, and the step after a place. Key's scene: 4, 7, 12, 19, 28: 3, 5, 7, 9; place 11: 124, proven today; options 103, 121 and 124. Fork's scene: 2, 3, 5, 8, 12: place 10: 47, proven today; 24 doubles place 5, 32 goes on by 4.
- **Key, a row with signs** — `clever-counting`. Scene: a row of 4 to 12 number cards, + and − in turn, the first with none. Move `pair`, two neighbours joined under one arc with what they leave, the sign of each kept; a second tap parts them. State: the pairs. Goal: the row's value; the solver lists the pairs from the left alone, so twelve cards are seven states. Key's scene: 50 − 45 + 40 − 35 + 30 − 25 + 20 − 15 + 10 − 5: five pairs of 5, 25; 275 takes every sign for a plus. Fork's scene: 21 − 19 + 17 − 15 + 13 − 11 + 9 − 7 + 5: four pairs of 2, and the 5 alone, 13; 8 leaves it out, 3 takes it off. On a phone the row stands in two lines, no pair cut by the turn.
- **Key, divisors from the largest** — `gcd-lcm`. Scene: `lists` as now, a list told by a number whose divisors it holds, the largest first, four cards of room. Move `next` as now. Goal `common`, the first card in both, or by `want` how many times it goes into one list's number, or their sum or product. State: the lengths of both lists. Key's scene: 72, 36, 24, 18 and 48, 24, 16, 12: 24; then 3 and 2 pieces, 5. Fork's scene, proven today: by 12 and by 20: 60; 4 and 240 held against both lists by `suppose`.
- **Сам:** a row that doubles or trebles beside one that steps; the first place whose number passes a bound; three lists.
- **Words:** "the steps", "Next step", "leaves 5", "divisors of 72" — «прибавки», «Следующая прибавка», «остаётся 5», «делители числа 72».

### `sums`

- **Key, lines that are only equal** — `number-puzzles`. Scene: `equal`, true, on the triangle of three a side and on the cross, as the grid has it: no sum told. Moves as now; the lines write their sums as they fill. Goals: `value` of a place; `largest` and `smallest` for the sum of a line, by the cards that stand on two lines, the key an example with every card laid. Key's scene: a triangle, cards 2 to 7: 27, and the corners once more, 18 at most, 45: 15 a side; 5, 6 and 7 in the corners, 4 between 5 and 6, 2 between 6 and 7, 3 between 7 and 5. Fork's scene: a cross, cards 1, 3, 4, 5 and 7, its middle asked: 4, with 1 and 7, 3 and 5: 12 a line; 7 in the middle leaves 13, 5 leaves 15, neither shares in two.
- **Key, tests by the end and by turns** — `divisibility`. Scene: `number` as now, the tests 4, 8, 11 and 25 beside 2, 3, 5, 9 and 10, two at most; `alternating`, true, which writes the two sums of every other digit, "5 + 8 = 13 and 2", and their gap. A supposition writes what each test reads: the last two digits for 4 and 25, the last three for 8. Key's scene: 52★, by 4 and by 11: 0, 4 and 8 end it for 4, 528 alone for both. Fork's scene: 753★ by 8: 536 is 67 eights, so 6; 8 and 2 fail, "538", "532" ringed.
- **Key, two hidden factors** — `missing-digits`. Scene `product`: two factors in one line, each of one to three places with digits, `?`, `*` and letters, and their product, to four places. Moves: a digit laid as in a column; `take-apart`, for a product of one digit three times, writes it as 3 × 37 × the digit. Goals `value`, `letter`, `number`, `fill` as in a column. The verdict tries the last digits first, then the factors that go in, never each digit of each place. A clue may say which factor is the smaller. Key's scene: AB × CB = DDD, AB the smaller: 27 × 37 = 999, one answer; without the clue 37 × 27 is another. Fork's scene: ??? × ? = 2359: 1, 3, 7 and 9 may end it, only 7 goes in: 337; 3 and 9 leave a rest.
- **Сам:** a star of six points, cards 1 to 12, a line 26, half of it laid; the least side of the triangle of 2 to 7, 12; a product written with its two rows; a division read from below.
- **Words:** "Every second digit", "the last three digits", "The lines are equal" — «Цифры через одну», «последние три цифры», «Суммы равны».
- `digits` asks nothing.

### `balance`

- **Key, all rows at once** — `shape-sums`. Scene: rows of shapes or of small letters x, y, z, k, up to four kinds in up to four rows, each kind as often as the others in all the rows together. Moves: `join`, every row into the new one, by one tap for each; `share`, the new row by how often each kind stands in it, 2 to 9, on the button; a row off it as now. State as now. Goals: a kind; `together`, one of each. Key's scene: x + y + z = 60, y + z + k = 66, z + k + x = 72, k + x + y = 54: 252, each three times: 84; k = 24. Fork's scene: 2 pens and a pad 70, a pen and 2 pads 80: 150, each three times: 50 for one of each; 75 halves.
- **Key, lighter or heavier, nobody knows** — `weighings`. Scene: `alike` as now, 3 to 12 things, `odd` "unknown". A thing has two answers of its own; the panel writes under each "could be lighter", "could be heavier", or "true" once cleared. The balance answers against the learner as now. `made`, weighings already in the log with their answers, so that a step can start from a tilt or from level. Goals: `kind`, whether it is lighter or heavier; `which`; the fewest weighings for each. State as now, with the two answers; the solver counts how many things may be only light, only heavy, both or neither. Key's scene: 6 rings, the kind asked: 2 against 2, 2 beside; level: the two beside against two true ones; tilted: the two of the lower pan against each other, a tilt says heavier, level says lighter: 2 weighings. One is not enough: a tilt alone says no kind. Fork's scene, proven today: 10 lanterns, one lighter: two weighings have 9 answers, 3 weighings.
- **Сам:** the most things so many weighings serve: 9 for two, one lighter; two weighings given and who can still be odd; which of 4, kind unknown: 2; a number with a unit on a row and `3 ×` before a shape — `shape-sums`.
- **Words:** "Add all the rows", "Share by 3", "could be lighter", "could be heavier", "true" — «Сложить все строки», «Разделить на 3», «может быть легче», «может быть тяжелее», «настоящее».

### `logic`

- **Key, a case supposed** — `ordering`. Scene: `who` of three to five names and one or two lists, a list's things by words as by looks, a word at the head of its column; clues beside today's: one of several, "Ana is first or second"; right after; if one, then another. Moves: `assume`, a tick set as supposed, in another colour, everything filled after it in the same; `drop`, the supposed tick and all after it taken back and its cell crossed. `fill` as now. A clue that breaks is ringed only by «Проверить» and by `suppose`. State: the table and what is supposed. Goals as now, and "it cannot be told". Key's scene: Ana, Ben, Cy and Dot in a row; Ana is first or second; Ben comes right after Ana; Dot is not last; if Ana is first, Cy is third. Supposed Ana first: Ben second, Cy third, so Dot is last, which a clue forbids; dropped: Dot, Ana, Ben, Cy, one order, and each clue is needed. Fork's scene: Mia, Leo and Eva, a kite, a drum and a ball; "If Mia has the kite, Leo has the drum. Leo has the drum.": Mia's thing cannot be told, both orders kept. Five names have 120 worlds, four in two lists 576.
- **Key, sentences that count the liars** — `true-and-false`. Scene: 2 to 5 tellers, a sentence "exactly n of us lie", "at least n of us lie", beside those on one teller, each a part. Moves: `suppose` of a count, which ticks the sentences it makes true and counts the others; `mark`, a teller true or a liar. State: the marks. Goals: how many lie; who. 32 cases. Key's scene: five say exactly 1, 2, 3, 3 and 5: 3 lie; 4 would need one true and nobody says 4, 5 would make the fifth true. Fork's scene: four say at least 1, 2, 3 and 4: 2 lie; 3 is what "exactly" gives. Riddle's scene: Zip says "Dot lies", Dot says "We both lie": Dot alone lies.
- **Сам:** one wrong among five sentences on a race; tellers of whom exactly two are right.
- **Words:** "Suppose", "Take it back", "It cannot be told", "Exactly 3 of us lie" — «Предположим», «Убрать предположение», «Сказать нельзя», «Среди нас ровно 3 лжеца».

### `cycle`

- **Key, a ring of remainders** — `remainders`. Scene `ring`: 3 to 12 places, 0 at the top; what is laid is told as rests. Move `jump`, on by a number, each jump an arc in its colour, the place it lands on the rest. State: the jumps. Goals: the rest of a sum, of so many jumps alike, of a chain of both. Key's scene: 9 places, rests 7 and 5: sum: 7 and 5 on, 3, and 12 is no place; product: 5 jumps of 7: 7, 5, 3, 1, 8. Fork's scene: 5 places, 4, 3 and 4 left over: 4, 2, 1: 1; 11 is all of them, 2 the full rows they make.
- **Key, the ring of last digits** — `squares-and-powers`. Scene `ring` with `times`, a digit 2 to 9: places are empty until written. Move `times`, the last digit multiplied on and its last digit laid on the next place, the ring closed where the first comes again; `jump` by whole rounds. State: the places written, the rounds jumped. Goals: the length of the ring; the last digit at a place to 10 000. Key's scene: 17 taken 35 times: 7, 9, 3, 1; 32 are whole rounds, the third place, 3. Fork's scene: 8 taken 20 times: 8, 4, 2, 6; nothing left over, so the last place, 6; 8 is the first. The lesson takes others, 53 taken 34 times and 47 taken 40 times.
- **Key, two wrong clocks** — `clocks`. Scene: `drift` with two clocks, each gaining or losing 1 to 20 minutes an hour, in single minutes; the true time hidden or told. Move `hour` as now, on both; the table writes both and how far apart. Goals: the minutes apart after so many hours; the hours by the two faces; the true time. State: the hours gone. Key's scene: right at 9:00, one gains 4, one loses 2, they show 4:28 and 3:46: 42 apart, 6 an hour, 7 hours, 4:00. Fork's scene: both gain, 8 and 3, after 4 hours: 20 apart; 44 adds, 32 lets one go wrong, 5 is one hour.
- **Сам:** a hop of a single minute on a clock, 8:37 less 19: 8:18; how much a clock gains an hour, read off two faces; both clocks right again on one face.
- **Words:** "Jump on 7", "left over", "Times 7", "last digit", "apart: 42 minutes" — «Прыжок на 7», «остаток», «Умножить на 7», «последняя цифра», «между ними 42 минуты».

### `boxes`

- **Key, things into boxes** — `sure-to-get`. Scene `spread`: 2 to 60 things alike, 2 to 12 boxes with names or without. Moves: `round`, one into every box, and back; `put`, one into a box, one a round at most in a box once the rounds are done, refused past the things there are. State: the rounds, and how many boxes hold one more; which boxes is no matter. Goals: `sure`, what some box holds however they lie; `least`, the fewest things that make so many sure. Verdict by the even sharing; the solver lists the rounds alone. Key's scene: 22 balls, 6 boxes: 3 rounds are 18, 4 more go in, 4 sure; for a sure 5: 4 rounds and one, 25. Fork's scene: 42 children, 7 weekdays: 6 rounds and nothing over, 6; 7 adds one that is not there. Riddle's scene: 50 children, 12 months: 5.
- **Key, different heaps** — `largest-smallest`. Scene `heaps`: 3 to 6 boxes in a row, their total told, no two alike, none empty. Moves `give` and `take`, one thing in or out of a box, or five; the total laid is written, two boxes alike are ringed. State: the counts as a set. Goals: the least or the most the fullest can hold; the most the emptiest can hold; the most boxes used; each met by an example laid and its number chosen; the most all can hold with so many in the fullest, the least with so many in the emptiest; the key by the row of numbers one after another, the example by the core of enumeration. Key's scene: 5 numbers, 31 together: up to 8 they make 30 at most, so 9: 1, 6, 7, 8, 9 or another example with 9. Fork's scene: 4 numbers, 26 together, the largest smallest: 5, 6, 7, 8: 5; 6 needs 30, though 26 shared by 4 is 6 and a rest.
- **Сам:** left and right things of a colour — `sure-to-get`: 3 black and 2 white pairs of gloves, a pair of one colour: 6, the five of one hand first; the letter of the hand on the thing, a wish of a pair.
- **Words:** "One into every box", "Some box holds at least …", "two alike" — «По одному в каждый ящик», «В каком-то ящике не меньше …», «два одинаковых».

### `tree`

- **Key, choices multiplied** — `enumeration`. Scene `choices`: two to four places, each with 1 to 12 choices, the choices told by a group and by whether one is used up; one branch is drawn at each place, the others folded, "× 5". Moves: `open`, the next place, with a choice of how many go on from here; `same`, the ends that hold one set framed together, where the scene says that the order does not matter. State: the places open, the frame. Goals: the ends; the sets, the ends shared by the orders of one. Key's scene: a flag of 3 stripes, 5 colours, all different: 5, 4, 3: 60; 12 adds. Fork's scene: a set of 3 of the 5 marbles: 6 orders of each, 10; 60 counts the orders.
- **Key, a table of matches** — `tournaments`. Scene `matches`: 3 to 6 teams, a square table, each match two cells that fill together; points for a win and a draw, 3 and 1 or 2 and 1; told: the total, or points of some teams, the count of draws. Moves: a match set to a win of one, of the other, or a draw, a tap going round. The points of each team and of all are written. State: the matches set. Goals: `matches`; `total` with no draw; `draws` from the total; `points` of a team. Verdict of the first three by the counts; of a team's points by all results of four teams, 729, no larger table asked. Key's scene: 5 teams, 10 matches, 30 with no draw, 27: 3 draws; the state any three draws. Fork's scene: 4 teams, 6 matches, 2 draws, so 16 points: Ants 9, Bees 4, Cats 2, the Dogs 1, and one table of results does it; 3 gives a draw three points in all.
- **Сам:** a place filled first by its rule; two cases added; one branch for eleven players; a knock-out, a match for each team that goes home.
- **Words:** "Open the next place", "all the other branches are alike", "win", "draw", "points in all" — «Открыть следующее место», «остальные ветки такие же», «победа», «ничья», «очков у всех».

### `moves`

- **Key, a board of numbers** — `alternation`. Scene `board`: 3 to 7 whole numbers, 1 to 99; what two of them become, their difference or their sum and so many more. Move `wipe`, two numbers tapped, both gone and the difference written; the log keeps the sum of the board after each. State: the numbers left, as a set. Goal `last`: whether a number can be the last one, "never" an option; the key by the search over all boards. Key's scene: 2, 3, 5, 6 and 9: 25; the last is 1, 3, 5, 7 or 9, never 0 or 4: 62 boards. Fork's scene: 1 to 7: 28; 0 can be the last: 314 boards; `suppose` plays a way to 0, and one to 2.
- **What the gap does** — `motion`. The Key's and the Fork's roads are proven today with `waits`: a lorry of 60 km an hour and 2 hours later a car of 90: they are level 6 hours after the lorry starts; 480 km, a tractor of 40 and 3 hours later a bus of 80 towards it: 6 hours after the tractor starts. Asked beside it: `clock`, the hour the first starts, so that the log writes 6:00, 7:00; and `gap`, the way between the two drawn with its number after each hour and "30 less an hour" under it. Neither changes a state.
- **Сам:** two trains that pass each other, each with its length: 120 m at 20 m a second towards 180 m at 30: 300 m, 50 a second, 6 seconds — `motion`; the mean speed of a way there and back told by the log: 60 km at 15, back at 30: 6 hours, 20 km an hour.
- **Without a lesson of this grade**, for tasks of grade 4: riders who may not stay together, a wolf, a goat and a cabbage: 7 crossings; a raft with its own look and words.
- **Words:** "Wipe two, write the difference", "the sum of the board", "the gap", "never" — «Стереть два, записать разность», «сумма на доске», «между ними», «никогда».

### `games`, `expr`, `cipher`

- No lesson of grade 5 stands on them. `games` takes a second heap, any number from one of the two, for tasks of grade 4: 3 and 5, the last one wins: 2 from the larger leaves 3 and 3, and the same is done after every move. `expr` and `cipher` ask nothing.

## The module

- **The briefs** live in `draft/lesson-5-<topic>/`, beside those of the younger grades: the brief in its `README.md`, its mockup in its `.dc.html` files.
- **The lesson** is `lessons/<topic>.yaml` of `modules/olympiad-tasks-5/`, its ID the topic's. Beside it stand `classes.yaml`, `memo.yaml` and, in `widgets/`, the bundle, its file and the handles of each kind the module's lessons use, from the one release of `widgets` that `modules` pins.
- **The title** in Russian has 22 characters at most.
- **The class.** `classes.yaml` of `olympiad-tasks-5` is the module's own catalog, a class for each lesson. A topic that carries on a topic of a younger grade keeps that lesson's class ID, for the dictionary of translations holds one name; its title, description and signals are grade 5's own, its techniques and traps from grade 5's catalogs. `figure-counting` keeps grade 2's, `sure-to-get` grade 3's. The classes, «new» one that no younger grade has:

| Topic | Class | Topic | Class |
|---|---|---|---|
| `digits` | `count-tens-and-ones` | `excess-deficit` | `compare-two-plans` (new) |
| `patterns` | `what-comes-next` | `figure-counting` | `count-the-figures` |
| `compare-groups` | `compare-by-pairs` | `volume` | `fill-by-layers` (new) |
| `lengths` | `add-the-lengths` | `clever-counting` | `count-the-clever-way` (new) |
| `area` | `count-the-squares` | `clocks` | `count-on-the-clock` |
| `cutting` | `cut-into-parts` | `percents` | `count-by-hundredths` (new) |
| `views` | `see-from-each-side` | `enumeration` | `count-the-ways` |
| `attributes` | `find-by-signs` | `gcd-lcm` | `share-or-meet` (new) |
| `averages` | `level-the-amounts` (new) | `squares-and-powers` | `follow-the-last-digit` (new) |
| `fractions` | `take-a-part` | `missing-digits` | `find-the-hidden-digits` |
| `paths` | `follow-the-way` | `largest-smallest` | `bound-and-example` (new) |
| `number-puzzles` | `fill-the-figure` | `sure-to-get` | `sure-whatever-comes` |
| `ordering` | `put-in-order` | `motion` | `close-the-gap` |
| `shape-sums` | `shapes-stand-for-numbers` | `work-rate` | `work-together` (new) |
| `ratio-sharing` | `share-in-parts` | `true-and-false` | `find-who-tells-the-truth` |
| `divisibility` | `share-with-none-left` | `alternation` | `every-other-one` |
| `primes-and-factors` | `split-into-factors` (new) | `weighings` | `follow-the-balances` |
| `remainders` | `count-what-is-left` | `tournaments` | `count-all-the-points` (new) |

- **Сам** is four tasks of the module, as grade 4's: each written by hand as the twin of a task of the topic, its statement and numbers kept, its scene one of the lesson's kind, with the lesson's `class` and a `choice` slot whose `option_keys` map the kind solver's proof to each option; the task writes no key of its scene, which `modules`' gate proves. A task under «Off» has no twin.
- **A touch in Сам** stays as the younger grades have it, the debt row Д360: the answer is `app`'s buttons beside the sheet, and the widget's panel is the child's draft.
