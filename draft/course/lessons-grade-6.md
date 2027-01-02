# The lessons of grade 6: the map

For the session that writes or changes a lesson of grade 6 of `olympiad-tasks-6`, its brief or a kind of `widgets` it stands on. Each topic's row says which step its lesson teaches, on which lesson of a younger grade it stands — or what came before, for a topic that is new —, its scenes, the widget kind, what that kind lacks and which tasks stay out of the lesson; each kind's section gathers what the lessons ask of it, each need once. Read «For every row», «Numbers, every kind», your topic's row and its kind's section. The words, numbers and scenes of a lesson are in its file `lessons/<topic>.yaml` and its brief `draft/lesson-6-<topic>/`; the idea of a topic and its catalog of mistakes are the module's sources. It is a draft, like the rest of `draft/`: where it differs from the documents, the documents win.

## For every row

- **The lesson's way** is that of grades 1 to 5: Загадка, Ключ, Развилка, Сам, Узнай, Шкатулка; each component one panel of a standard kind; each step a tap or a choice judged by a program, or a state of the widget the step expects at «Проверить». A lesson teaches the key step of one type of its topic, the one marked for the lesson in the module's table of types, not the whole topic; the step of the younger lesson it stands on is used, never taught again.
- **Touches.** No lesson of grade 6 needs a touch beyond the taps of a lesson's step — cross out, ring, joined ring, tick, bar, hop — and the moves of its kind. No step is a drawing that AI checks, and none waits for an AI.
- **A number** is picked in the tutor's panel as a single choice, or written by a move of the kind. A kind holds the picture and the state, not every number of the chain.
- **The numbers here** are the lesson's own. A program tried every case of every scene named here, and a scene with a second answer was not kept; where several states are right — three ways to lay an example —, the row says so and the step takes each. No Riddle, Key, Fork or twin has the numbers of an example of the topic's idea in a task of the same type. The brief checks them against the topic's pool too, for the leak check, and takes others of the same form where the pool has them.
- **The Riddle** is asked before the thought is known, with a guess and no verdict; its numbers are small enough that the Box can give the whole reason. **The Box** asks the Riddle again on the Key's kind, then why: the right reason is the row's Step in a sentence, the wrong ones its Fork's trap and one more mistake of the topic. Its card is the row's technique, an ID of `ways.md`.
- **The Fork** plays its options as moves from the step's position, a few told in words alone; a single choice follows it. Its trap is a mistake of the topic, named here by its ID in `mistakes.md`.
- **A bound and its example.** Six lessons — `whole-only`, `colourings`, `sure-to-get`, `weighings`, `views` and `pouring` — end only when both halves stand: why it can be no better, a single choice, and one that reaches it, a state. Where several examples do, the step lists every one as right, which it can for 64 states at most; a scene with more lays some of the pieces itself first.
- **"Never" has a reason.** In `colourings`, `invariants`, `impossible` and `true-and-false` "it cannot be" is an answer, and the next step asks what forbids it; "I tried and it did not come out" is one of the wrong reasons.
- **Узнай** stands on `cards`: four tasks, two of this class; the row names the neighbours the other two are taken from, which look alike and ask another thought.
- **The kind** is the one the Riddle, the Key, the Fork and the Box stand on.
- **Сам** is four twins of the topic's tasks on the lesson's kind, each with a `choice` slot, other types of the topic among them. The pool was not written when this map was, so a row names four ideas with numbers that were tried; the lesson picks the tasks of the pool nearest to them and names its twins `<topic>-<kind>-<slug>`.
- **Off** names the types of the topic that stay on the handwriting sheet because the kind does not draw them or they ask another step.
- **Lacks** says what the kind does not have at the release the map was read against, `kinds/` of `widgets` as grade 5 left it: «Key» is needed by the Riddle, the Key or the Fork and a lesson cannot go without it; «Сам» is wanted for twins alone and may wait as a row of `widgets`' `run/DEBT.md`.
- **The panel** is an iPad of 1180 × 820 and a phone of 390 × 844; the greatest heights of each stage are in the epic's brief for lessons and hold for every scene here. On a phone at most ten tapped places stand in one line and a grid has at most nine tapped columns; a longer row turns onto a second line. What is touched and the options are in sight together, a target is at least 24 × 24, and no step moves what stands. A thing that comes later has its room from the first step.

## Numbers, every kind

- **Whole numbers** stay to 10 000 in a scene, as before. The limits of states are those of each kind.
- **Below zero** a number has the sign −, set close to it and never torn from it. It is new to `line`, whose numbers begin at 0 today.
- **A decimal** is never a number of a scene's data that a proof works with. Where a scene shows one — `decimals` alone —, its key is led in whole tenths or hundredths, or stands on the options by their IDs, and the one shared function of `widgets` writes it, 1.5 or 1,5 by the language. No other lesson shows one.
- **π** is a sign, never 3.14: a length or an area is a whole number of π, "12π", or a whole number of squares. A chance is a fraction in lowest terms, `1/6`; a percent `20 %` with its space; an angle whole degrees, `50°`; a ratio `2 : 1`.
- **A letter** for an unknown is b, n or x in a chain, and a capital for a digit or a point. Letters alike in both alphabets that read differently, such as B and P, are not set beside their Russian twins.
- **A rule before a search.** The verdict goes by the thought of the lesson wherever it can: sums of weights, gaps by threes, two orders that differ by an exchange, boxes that cut a board, both pans of a lever. The learner's state is checked against the rule, whatever it is. A search stays small by its scene: 45 states of three counters, 256 sets of squares left free, 32 cases of five tellers.
- **Words of the grade:** prime, factor, divisor, remainder, mean, percent, probability as "chance", area, angle, parallel, decimal. Not in a child's text: invariant, lever, coordinates of a vector, permutation, theorem names, equation.

## Tier 1 — foundations

### `digits`

- **Grade 5:** `sums`, a number of two digits is ten times its first digit and its second.
- **Step:** when one number is written again with its front or its end struck out, each digit stands in several numbers; add up what one digit is worth in all its places, and begin with the heaviest. Technique `add-the-worth`.
- **Riddle:** a number of two digits and its first digit make 50: the number? 46.
- **Key:** ABC, AB and A, the ends struck out one by one, make 745: 1 single choice of what A is worth in all, 111 (100 the trap `place-counted-once`); 2 of B, 11, and of C, 1; 3 pick the greatest A that fits, 6, for 666, and 777 is too much; 4 single choice of what is left, 79; 5 B and C laid under their weights (state: 7 and 2), 79 = 7 × 11 + 2; 6 the three numbers written, 672, 67 and 6.
- **Fork:** `digit-for-value` — now the front is struck out, ABC, BC and C make 186: 169, the Key's weights once more —, beside `place-counted-once`, 182, against 142: the weights are 100, 20 and 3; each is laid by `suppose` and the three numbers make 247, 266 and 186; then why, C now stands in all three.
- **Kind:** `sums`, a new figure of weights. **Lacks:** Key — cards of digits under the weights of their places, the numbers they make and the sum.
- **Off:** `block-as-one-letter` past three digits, a story of bars; `digits-keep-remainder-nine`, whose thought is the rest by nine.
- **Сам:** a number and its two or three digits make 372: 357; cards 1, 3, 6 and 8 read two by two along the row, the greatest sum 185, `weight-of-place`; AB + AA = CAC, `carry-in-front`: 92 and 99 make 191; a 2 taken from the front of a number of three digits to its end makes it 135 larger: 237, `block-as-one-letter`.
- **Узнай:** beside `whole-only`, amounts that only fit between bounds, and `invariants`, where digits change places.

### `primes-and-factors`

- **Grade 5:** `cells`, a tree down to the primes and the primes put into trays.
- **Step:** in two heaps with equal products each prime lies equally often, so in all cards together it lies an even number of times; the prime left without a partner names the card that must go. Technique `count-each-prime`.
- **Riddle:** cards 3, 4, 11 and 12; one is put aside and the rest make two heaps with equal products: which? 11.
- **Key:** cards 2, 5, 8, 9, 10, 18 and 22: 1 the primes of 18 written under it (state), 2, 3 and 3; 2 pick the prime that lies in one card alone, 11; 3 single choice of the card that goes, 22 (18 and 5 the wrong ones); 4 single choice of the product of a heap, 360; 5 the heaps laid (state: 2, 10 and 18 against 5, 8 and 9, in either heap).
- **Fork:** `odd-exponent-square` — cards 2, 3, 6, 8, 9 and 24: no card need go, for 2 and 3 each lie in four cards —, beside `factor-lost`, 6, as if 24 had two twos, against 3: the twos are 8, the threes 5; the heaps 2, 8 and 9 against 6 and 24 make 144 each; then why, a prime is counted as often as it stands in a card, not once a card.
- **Kind:** `cards`. **Lacks:** Key — the primes of a card under it, and two heaps with the product of each.
- **Off:** `divisors-by-exponents` and `repeated-block`, whose thoughts are others.
- **Сам:** cards 3, 4, 5, 8, 14, 20 and 21: 4 goes, 840 each; two neighbours whose primes together are 2 five times, 3 and 11: 32 and 33, `neighbours-share-nothing`; the least number that makes 360 a square, 10, `even-exponents`; the cards 1 to 10: 7 goes.
- **Узнай:** beside `into-a-product`, a story that must first become a product, and `remainders`, an odd card out named by a sum.

### `remainders`

- **Grade 5:** `cycle`, the rest of a sum on a ring.
- **Step:** if one took so many times as much as the other, all that was taken falls into equal shares, so the rest of the whole sum names the thing that stayed. Technique `work-with-rests`.
- **Riddle:** bags of 2, 3, 5 and 9 kg; two people take three of them, equally much: which stays? 9.
- **Key:** crates of 9, 14, 16, 20, 21 and 26 kg; two people took five, one twice as much as the other: 1 single choice of into how many equal shares the five fall, 3; 2 the rests by three under the crates (state: 0, 2, 1, 2, 0, 2); 3 single choice of the rest of all, 106, 1; 4 pick the crate that stayed, 16 (14 the trap `short-for-over`); 5 the two shares laid (state: 9 and 21 make 30, 14, 20 and 26 make 60).
- **Fork:** `half-checked` — 9, 10, 12, 23, 25 and 28, one took four times as much: 23, by three as before, for 84 is left and goes by 3 —, beside `short-for-over`, 28, against 12: four shares and one are five, 107 leaves 2; the shares are 19 and 76.
- **Kind:** `cards`. **Lacks:** Key — the rest of each card under it, and two shares with their sums, one so many times the other.
- **Off:** `rule-runs-round` and `friday-the-thirteenth`, which stand on a ring and a wheel.
- **Сам:** 7, 8, 11, 13, 16, 19 and 20 for three who take the same: 13 stays, 27 each; 6, 11, 13, 17, 22 and 24, three times as much: 17; 29, 42 and 68 leave the same rest by a number larger than 1: 13, `divisor-in-the-difference`; which of 53, 59, 65, 71 and 83 is one short by 4, by 6 and by 9: 71, `one-short-everywhere`.
- **Узнай:** beside `primes-and-factors`, equal products, and `impossible`, a total that forbids.

### `clever-counting`

- **Grade 5:** `line`, a long row in pairs with its signs.
- **Step:** in a row where each number is double the one before, lend one more piece as large as the first: two equal pieces close into the next, again and again, and the row becomes one number less the lent piece. Technique `add-what-is-missing`.
- **Riddle:** 1 + 2 + 4 + 8 + 16? 31.
- **Key:** 5 + 10 + 20 + 40 + 80 + 160: 1 the helper picked, 5 (1 the trap of the Riddle's row); 2 the pieces closed one after another (state: all closed, one piece of 320); 3 single choice of that piece, 320; 4 of the sum, 315 (320 the trap `one-not-taken-off`, 155 `stopped-early`); 5 pick in words why the helper is as large as the first piece.
- **Fork:** `one-not-taken-off` — 6 + 12 + 24 + 48 + 96: 192 —, beside 191, a helper of 1 as in the Riddle, against 186: with a helper of 1 the first two pieces, 1 and 6, do not close, and the panel rings them.
- **Kind:** `bars`. **Lacks:** Key — a strip whose pieces double, with a helper put before it, two equal pieces closing into one.
- **Off:** `nines-round-less-one`, `difference-of-squares` and `split-into-a-difference`, whose pictures are others.
- **Сам:** 4, 8 and so on, eight numbers: 512 the last, 1020 in all; 1/2 + 1/4 + … + 1/64: 63/64, a strip of 64 told in parts of one; the largest of 12/13, 23/25, 35/38 and 47/51 by what each lacks to one, 12/13, `missing-to-one`; a box that holds 3 coins on the first day and is given double each day, ten days: 3069.
- **Узнай:** beside `weighings`, where doubling bounds the pieces, and `averages`, a sum from its mean.

### `below-zero`

- **Grade 5:** no lesson stood below zero; a row was summed by pairs on `line`.
- **Step:** in a row that runs through zero each number and the one as far on the other side make 0, so only the tail that has no partner is left. Technique `cross-out-the-same`.
- **Riddle:** −2 + −1 + 0 + 1 + 2 + 3? 3.
- **Key:** a row of whole numbers begins with −3 and its sum is 15; the last one? 1 pick the partner of −3, 3; 2 all pairs put out (state: 1, 2 and 3 with theirs); 3 single choice of the sum up to 3, 0; 4 the row led on (state: to 6), the sum 4, 9, 15; 5 single choice of the last number, 6 (5 the trap `missed-case`, 1 to 5 alone make 15 too); 6 of how many numbers there are, 10.
- **Fork:** `zero-not-counted` — the row from −2 makes 12; how many numbers? 7 —, beside `stopped-early`, 3, the tail 3, 4 and 5 alone, against 8: −2 to 5, each place tapped once.
- **Kind:** `line`. **Lacks:** Key — a line that begins below zero, partners that go out together, a row led on with its sum.
- **Off:** `count-the-minuses`, signs of a product; `flip-takes-twice` and `aim-then-mend`, chains of signs.
- **Сам:** −12 to 15: 42; from −25 on, the sum 53: the last is 27; from −7 by twos, the sum 20: the last is 11; A is 6 from the point 3, B is 4 from A and lies below zero: −7, `both-sides-of-a-point`.
- **Узнай:** beside `clever-counting`, a row that doubles, and `coordinates`, steps there and back.

### `angles`

- **Grade 5:** no lesson; figures had sides and areas alone.
- **Step:** the outer angle of a triangle is what the two far inner angles make together: both fill the same half turn beside the third. Technique `add-a-line`.
- **Riddle:** two corners of a triangle have 70° and 60°; the third side is led on: what is the angle outside? 130°.
- **Key:** a bent arrow, D inside the triangle ABC; the angles at A, B and C of the arrow are 50°, 20° and 30°; the blunt one at D? 1 the line BD led on to AC (state: E on AC); 2 ring the two far corners of the angle at E, A and B; 3 single choice of the angle at E, 70°; 4 of the one at D, from E and C, 100° (70° the trap `stopped-early`); 5 pick in words what the blunt angle is, all three together.
- **Fork:** `outer-for-inner` — outside 115°, a far corner 48°; the other far corner? 65°, the one beside —, beside `wrong-operation`, 163°, against 67°: each laid by `suppose` as an angle carried to the outer one, which it does not fill, overfills, fills.
- **Kind:** `dots`. **Lacks:** Key — corners with their angles, a side led on, an angle carried to another corner.
- **Off:** `sum-of-grid-angles`, slanting lines on squared paper.
- **Сам:** a star of five tips, four of them 30°, 40°, 35° and 45°: 30°; a walker round a figure turns so that each corner inside has 160°: 18 sides, `full-turn-outside`; a corner of 70°, the other two halved: the halves meet at 125°, `half-of-the-sum`; an outer angle of 96°, one far corner three times the other: 24°, `angle-under-a-letter`.
- **Узнай:** beside `isosceles`, equal angles that tell sides, and `name-the-unknown`, a letter for an amount.

### `area`

- **Grade 5:** `dots`, a triangle is half of its rectangle, its tip on the side across.
- **Step:** a tip that slides along a line parallel to the base keeps the area, so move it to where the area is plain. Technique `slide-along`.
- **Riddle:** two parallel lines 4 cm apart, a base of 6 on one, the tip anywhere on the other, far out too: how large? 12.
- **Key:** two squares stand side by side on one line, the left one of 6, the right one's side is not told; a triangle has the diagonal of the left one and the far upper corner of the right one: 1 the diagonal of the right square drawn (state); 2 single choice: the two diagonals are parallel; 3 the tip slid along it to the corner both squares share (state); 4 single choice of the area, 18 (36 the trap `triangle-not-halved`); 5 the right square made 4, 7 and 9: pick what changes in the area, nothing.
- **Fork:** `judged-by-look` — a figure with parallel sides of 10 and 6, 8 apart, both diagonals; the lower triangle of the crossing has 25, the left one? "more than the right one, for it leans" —, beside `stopped-early`, 40, against 15: the two triangles on the base of 10 both have 40, and without the 25 each leaves 15.
- **Kind:** `dots`. **Lacks:** Key — a tip that slides along any line parallel to the base, past the base too, and along a diagonal of the lattice.
- **Off:** nothing; its harder tasks stay on the sheet for their letters.
- **Сам:** a ribbon cut in a zigzag into five triangles, 10 and 14 on one edge, 7 and 9 on the other: 8, `strip-between-parallels`; two rectangles with a corner in common, 26 by 12 and one side 13: the other side 24, `two-rectangles-one-triangle`; a point 6 and 9 away from two sides of 20 each: the two triangles together 150, `sum-of-heights`; the middles of four sides joined to a point inside, three beds of 13, 17 and 20, the 17 across from the one asked: 16, `midpoints-from-a-point`.
- **Узнай:** beside `area-ratios`, areas passed on by shares, and `right-triangle`, a square on a slanting side.

### `true-and-false`

- **Grade 5:** `logic`, sentences that count the liars.
- **Step:** "he is a liar" joins two who are different, "he is a knight" two who are alike, whoever says it; so the islanders fall into two groups before anybody knows which one lies. Technique `pair-up`.
- **Riddle:** A says "B is a liar", B says "C is a liar": what is sure of A and C? They are alike.
- **Key:** Ada: "Ben is a liar"; Ben: "Cem is a knight"; Cem: "Dot is a liar"; Dot: "Eli is a liar"; Eli: "Ada is a liar"; three of them lie: 1 single choice for the first sentence: alike or different, different; 2 the other four ties set (state); 3 the groups coloured (state: Ada and Dot against Ben, Cem and Eli, either colour); 4 single choice of how many can lie, 2 or 3; 5 pick the liars, Ben, Cem and Eli.
- **Fork:** `ring-as-line` — five stand in a ring, each says "the next one is a liar"; how many lie? 2 —, beside `rule-unchecked`, 3, against "it cannot be": the ties go round and the fifth meets the first in the same colour; the panel rings the tie that breaks; with four in a ring it can be, two lie.
- **Kind:** `logic`. **Lacks:** Key — ties "alike" and "different" between tellers, drawn in a ring, two groups coloured.
- **Off:** `lying-days`, `where-the-lies-end` and `the-ring-falls-into-threes`: a table of days, a row of places and a ring of more than five.
- **Сам:** A: "B is a liar", B: "C is a liar", C: "D is a knight", one of the four lies: B; five say "at most 1, 2, 3, 4, 5 of us are knights": 3 are, `both-cases-agree`; five in a ring, each says "both my neighbours are liars": 2 knights; four, A: "B is a liar", B: "C is a knight", C: "D is a liar", D: "A is a knight": two knights, whichever group they are.
- **Узнай:** beside `who-knows-what`, where nobody lies and "I do not know" tells, and `paths`, who fits beside whom.

### `weighings`

- **Grade 5:** `balance`, a weighing has three answers.
- **Step:** one cut, however the pieces are stacked, makes at most twice as many pieces; this bound counts the cuts, and halving reaches it. Technique `halve-the-cases`.
- **Riddle:** a strip of 4 squares, pieces may be laid on each other before a cut: how few cuts to single squares? 2.
- **Key:** a strip of 12 squares: 1 single choice of the most pieces after one cut, 2; 2 of after three, 8; 3 pick what follows, three are not enough; 4 the stack cut (state: 12 single squares in four cuts, as 6 and 6, all 3, then 1 and 2, all 1; any halving that does it counts); 5 single choice, 4 (11 the trap `one-at-a-time`).
- **Fork:** `stopped-early` — a number from 1 to 25 is found by questions with yes or no: 4, for 16 is not far —, beside `one-at-a-time`, 24, against 5: 4 questions part 16 cases, 5 part 32; the numbers stand as a strip, each question cuts what is left.
- **Kind:** `line`. **Lacks:** Key — a strip cut in a stack, every piece at one blow, with the most there can be after each.
- **Off:** `mix-on-the-pans` and `powers-as-weights`, which ask for pans and weights.
- **Сам:** a number from 1 to 50: 6 questions; a strip of 30 squares: 5 cuts; 12 jars, one glows, cards with drops from several, all read at once: 4 cards, `own-set-of-answers`; a kitten in a row of 5 boxes goes to a neighbouring box every night: 6 looks make sure of it, `catch-the-hidden`.
- **Узнай:** beside `sure-to-get`, a board cut into boxes, and `clever-counting`, a sum that doubles.

### `pouring`

- **Grade 4:** `moves`, somebody must bring the boat back; the grade-5 course had none.
- **Step:** two slow ones who cross together cost one slow crossing; it pays when two quick ones are ready to bring the boat back, and both plans are added up before one is chosen. Technique `make-a-table`.
- **Riddle:** a boat for two, three people need 1, 2 and 5 minutes; how soon are all across? 8.
- **Key:** 2, 4, 9 and 12 minutes: 1 single choice of what 9 and 12 cost together, 12; 2 the plan "the quickest takes each" played (state: all across, 29); 3 pick who goes first so that a quick one waits on the far side, 2 and 4; 4 the other plan played (state: all across in 26: 4, 2, 12, 4, 4); 5 single choice of the best, 26; 6 pick in words why not the first, 9 is paid for.
- **Fork:** `first-found-not-best` — 2, 7, 8 and 9: the slow together, as in the Key, 32 —, beside `nobody-comes-back`, 16, against 28: the quickest takes each; then why: the slow together save 8 and one way back of 2, and 7 is paid three times in place of once, 14 more for 10 less.
- **Kind:** `moves`. **Lacks:** Key — riders with a time each, a crossing as long as the slower one's, a log that adds.
- **Off:** `two-sandglasses`, `back-from-the-goal` and `gather-then-give-out`, whose pictures are others.
- **Сам:** 1, 5, 6 and 7: 20; 1, 3, 6, 8 and 12: 29; three people 3, 5 and 10: 18; a full tank of 20 litres and jugs of 9 and 6: which of 4, 5, 8 and 9 litres can never be measured, 4, `what-can-be-poured`.
- **Узнай:** beside `motion`, a day set beside a usual day, and `work-rate`, two who work at once.

### `paths`

- **Grade 5:** `dots`, half the sum of the lines at the points.
- **Step:** the card with the fewest neighbours must stand at an end or between its only two, so the row is built from it. Technique `fewest-choices-first`.
- **Riddle:** cards 1 to 4 in a row, neighbours differ by 2 or more: which stand at the ends? 2 and 3, the row 2, 4, 1, 3.
- **Key:** cards 1, 3, 6, 8, 10, 13 and 15, two neighbours always make a square number: 1 the lines from 1 drawn (state: to 3, 8 and 15); 2 all lines drawn (state), each card writes its number of neighbours; 3 pick the cards with one neighbour, 8 and 13 (1 the trap `started-at-the-free-one`); 4 the row laid from 8 (state: 8, 1, 15, 10, 6, 3, 13, or back); 5 single choice of the card in the middle, 10.
- **Fork:** `started-at-the-free-one` — 2, 3, 6, 8, 9 and 12, of two neighbours one goes into the other; the ends? 2 and 12, which fit most —, beside `stopped-early`, 2 and 3, the neighbours of the ends, against 8 and 9: 8 fits beside 2 alone, 9 beside 3 alone; 2, 6, 12, 3 and 2, 12, 6, 3 both stand between them, and the ends are the same.
- **Kind:** `line`. **Lacks:** Key — cards with a rule for neighbours, lines to all that fit, a row laid along them.
- **Off:** `who-clashes-with-whom`, envelopes, and drawings of graphs.
- **Сам:** 1 to 8, neighbours differ by 4 or 5: 4 and 5 at the ends; 25 children, each girl has danced with 4 boys and each boy with 6 girls: 15 girls, `count-from-both-sides`; six friends, five of them know 1, 2, 3, 4 and 5 of the others: the sixth knows 3, `who-knows-everyone`; rings of 4 and of 6 places turned at once: all at home after 12 turns, `rings-of-places`.
- **Узнай:** beside `where-to-start`, the narrowest place of a date, and `true-and-false`, ties between people.

### `enumeration`

- **Grade 5:** `tree`, choices multiplied, then shared by the orders.
- **Step:** if the rule fixes the order — each digit larger than the one before —, every set of digits gives just one number, so count sets. Technique `choose-the-places`.
- **Riddle:** numbers of two digits from 1, 2, 3 and 4, the second larger: how many? 6.
- **Key:** numbers of three digits from 1 to 6, each digit larger than the one before: 1 three cards picked in any order, and they stand up by themselves (state: three cards); 2 single choice of how many such numbers these three give, 1; 3 of how many ways to pick three one after another, 120; 4 pick what one set is counted in them, 6 times; 5 single choice, 20 (120 the trap `order-counted`); 6 of those that begin with 3, 3.
- **Fork:** `leading-zero` — each digit smaller than the one before, from 0 to 5: 10, no 0 at all —, beside `order-counted`, 100, against 20: the 0 stands last of itself, and the cards fall into 5, 3, 0 on the panel.
- **Kind:** `cards`. **Lacks:** Key — cards picked that stand in order by themselves, rising or falling, and the count of sets.
- **Off:** nothing as a type; long tasks stay on the sheet.
- **Сам:** two red beads among four blue ones in a row: 15, `repeated-letters`; 7 equal nuts for three squirrels, each gets one at least: 15, `share-alike-things`; three children on 7 chairs, no two side by side, chairs alone counted: 10, `keep-apart`; the numbers of 1, 2, 3 and 4 written in order: 3142 is the 14th, `place-in-ordered-list`.
- **Узнай:** beside `count-in-groups`, orders in pairs, and `chance`, cases that are told as a share.

### `name-the-unknown`

- **Grade 5:** no lesson; an unknown amount was a strip on `bars`.
- **Step:** give the unknown a letter, carry it through each step — every box is a number and so many letters —, and set two ways to say one amount equal. Technique `name-it`.
- **Riddle:** 2, ?, ?, 12, each number from the third on is the two before it together: the second? 5.
- **Key:** the first number is 5, the sixth 50, each from the third on is the two before it: 1 the second named x (state); 2 the third built, 5 + x; 3 the fourth, 5 + 2x (state; 5 + x + x is the same); 4 the fifth and the sixth, 10 + 3x and 15 + 5x; 5 single choice of what says the same as 50, 15 + 5x = 50 (15 + 4x the trap `parts-miscounted`); 6 single choice of x, 7; the row 5, 7, 12, 19, 31, 50 stands.
- **Fork:** `parts-miscounted` — twice a number and 5 more is the number and 17; 4, as if there were three of it —, beside `wrong-operation`, 22, against 12: each is put in place of x, and the two machines show 13 and 21, 49 and 39, 29 and 29.
- **Kind:** `expr`. **Lacks:** Key — tiles with a number and so many letters, added as tiles, and two machines that must show one amount.
- **Off:** `equal-shares` and `count-yourself-out`, whose stories are strips; `sum-of-ages-grows` with somebody not yet born.
- **Сам:** a wall of numbers, 3, x and 5 at the bottom, 30 on top: 11, `one-thing-two-ways`; the first 4, the sixth 47: the second 7; five equal packs and 4 loose ones are as many as three packs and 18: 7 in a pack; Mum is three times and in 12 years twice as old: the child is 12 now.
- **Узнай:** beside `whole-only`, where the amount is only bounded, and `averages`, a total from a mean.

### `motion`

- **Grade 5:** `moves`, the gap between two after each hour.
- **Step:** set today beside a usual day: the minutes won are the piece of road that the car did not drive, there and back, so the meeting was half of them before the usual one. Technique `against-a-usual-day`.
- **Riddle:** the car turned round 5 minutes before the place where it turns every day: how much sooner was it home? 10 minutes.
- **Key:** a car is at school at 14:00 every day; today Ira set out on foot at 13:20, met it on its way, and was home 12 minutes sooner: 1 ring the piece of road the car did not drive; 2 single choice of how often it is driven on a usual day, twice; 3 of the minutes one way, 6; 4 the meeting set on today's road (state: 13:54); 5 single choice of how long Ira walked, 34 (28 the trap `there-not-back`).
- **Fork:** `there-not-back` — the car leaves home 24 minutes late, Tim walks towards it from 8:00, when it usually comes, and they are home 10 minutes late; he walked 10 minutes —, beside `one-mover-only`, 24, against 17: 14 are won, 7 one way, so they met at 8:17.
- **Kind:** `moves`, the road. **Lacks:** Key — two days one under the other, a car that turns back where it meets, its clock at each point.
- **Off:** `one-bicycle-for-two`, whose road has three pieces.
- **Сам:** sets out an hour earlier, home 16 minutes sooner: 52 minutes on foot; up a hill at 2 km an hour, back at 6, 4 hours in all: 6 km one way, `up-is-down-back`; buses leave both towns every 15 minutes and need 40: one meets 5 on the road, beside the one leaving with it, `count-oncoming`; in 100 metres A beats B by 20; A starts 20 metres behind: B is 4 metres short, `ways-as-speeds`.
- **Узнай:** beside `chases`, seen from one who moves, and `percents`, parts of a changed whole.

## Tier 2 — rules

### `into-a-product`

- **Grade 5:** `cells`, a tree of factors; no lesson made a product of a sum.
- **Step:** a product with both its sides added lacks only one corner to be a rectangle again; put the corner on, and the whole number's factors tell the sides. Technique `add-what-is-missing`.
- **Riddle:** two numbers, their product and both of them added make 14: which? 2 and 4.
- **Key:** a bed has a path 1 m wide along two sides, the corner where they would meet is left out; bed and path cover 76: 1 the corner put on (state), 77; 2 single choice of the sides of the whole, 7 and 11; 3 the strips taken off (state: 6 and 10); 4 single choice of the bed, 60 (77 the trap `shift-not-undone`); 5 pick why 1 by 77 is no bed, one side of it would be 0.
- **Fork:** `shift-not-undone` — the path is 2 m wide, 87 in all: 7 by 13 —, beside `half-checked`, 6 by 9, a corner of 1 as before, against 5 by 11: the corner is 4, 91 = 7 × 13; `suppose` of 6 by 9 covers 84.
- **Kind:** `cells`, a new scene of a rectangle by its sides. **Lacks:** Key — strips along two sides and a corner put on, sides chosen by factors.
- **Off:** `middle-times-count`, a row, and `sum-is-a-product`, a box: other pictures. The other type marked in the table, `hidden-product`, is a twin: it asks less than the corner does.
- **Сам:** every boy gave every girl 4 cards, 260 in all, more than one boy and more than one girl: 5 and 13, `hidden-product`; a product and both its sides 118: 6 and 16; two squares differ by 45: 3 ways, sides 2, 6 and 22 of the smaller, `difference-of-squares-factors`; a product less both its sides is 14, both sides above 2: 4 and 6.
- **Узнай:** beside `area`, a rectangle that is only seen, and `primes-and-factors`, products that are told.

### `whole-only`

- **Grade 5:** `boxes`, different heaps share out a total.
- **Step:** "more than twice as many" gives each kind a least whole number; the least of all is nearly the whole told, so there is room for one more thing alone, and it fits in one place. Technique `squeeze`.
- **Riddle:** 8 fish, at least 2 of them blue, more than twice as many red: how many red? 6.
- **Key:** at least 3 owls, more than twice as many crows as owls, more than twice as many sparrows as crows, 26 in all: 1 single choice of the fewest crows, 7 (6 the trap `bound-included`); 2 of the fewest sparrows, 15; 3 the strips laid at their least (state: 3, 7 and 15), 25; 4 the one left put where it breaks no rule (state: on the sparrows); 5 single choice of the sparrows, 16; 6 pick why not on the crows, 8 of them ask for 17.
- **Fork:** `bound-without-example` — at least 5 lemons, more than four times as many limes, 29 in all: 21 limes, the least, and three fruits are left over —, beside `half-checked`, 25, with 4 lemons alone, against 24: a sixth lemon asks for 25 limes, 31 in all.
- **Kind:** `bars`. **Lacks:** Key — strips with a least length each, a total, and pieces still to be placed.
- **Off:** `two-unknowns-whole`, `largest-impossible-sum` and `missing-from-a-sum`, which stand on rows of sums.
- **Сам:** at least 2, more than 3 times, more than 3 times, 32 in all: 2, 7 and 23; fewer than 60 children, 3/8 swim and 2/5 run: 40, and 9 do neither, `share-must-be-whole`; 20 beads, more than twice as many red as blue: at most 6 blue; three kinds of 50 stamps, each more than twice the one before: at most 6 of the first.
- **Узнай:** beside `name-the-unknown`, amounts tied exactly, and `digits`, the heaviest first.

### `number-puzzles`

- **Grade 5:** `sums`, lines that are only equal.
- **Step:** two neighbouring threes with one sum share two cells, so the two cells they do not share are equal, and a clue jumps three places at once. Technique `cross-out-the-same`.
- **Riddle:** four boxes, the first three hold as many as the last three, 5 in the first: the fourth? 5.
- **Key:** a row of nine cells, any three neighbours make 20, 4 in the second, 7 in the sixth; the seventh? 1 the frame laid over cells 1 to 3, then moved by one (state); 2 pick the two cells that left and came, 1 and 4, and what they are, equal; 3 the clue 7 carried by threes (state: cells 3, 6 and 9); 4 the clue 4 carried (state: 2, 5 and 8); 5 single choice of the seventh, 9 (4 the trap `one-clue-only`).
- **Fork:** `one-clue-only` — ten cells, any four neighbours make 22, 3 in the first, 5 in the third, 8 in the sixth; the tenth? 3, carried by threes from the first —, beside `stopped-early`, 6, the cell still missing from a four, against 8: a frame of four carries by four, 6 to 10.
- **Kind:** `sums`. **Lacks:** Key — a row of cells under a frame that moves, a clue carried to its equals.
- **Off:** `one-from-each-row`, `strictest-clue-first` and `exponents-add`, which fill grids.
- **Сам:** eleven cells, threes of 17, 4 in the second, 6 in the seventh: the ninth 7; seven cells, threes of 12, 31 in all: the middle one 7, `cover-by-known-sums`; a ring of eight, threes of 15: every cell 5; seven cells whose threes multiply to 60, 3 in the first, 5 in the sixth: the second 4.
- **Узнай:** beside `digits`, sums of places, and `impossible`, a total that cannot be.

### `isosceles`

- **Grade 5:** `dots`, sides told by sides; no lesson had angles.
- **Step:** two equal angles give two equal sides, so angles are found first and a length falls out of them. Technique `angle-by-angle`.
- **Riddle:** a triangle has 40° at A and 70° at B, AB is 9 cm: which other side is known? AC, 9.
- **Key:** ABCD with opposite sides parallel, AB 6, BC 10, 100° at A; the line that halves this angle meets BC at E; EC? 1 single choice of half the angle, 50°; 2 the angle carried to E across the parallels (state); 3 ring the two equal angles of the triangle ABE, at A and at E; 4 pick the two equal sides, BA and BE; 5 single choice of EC, 4 (6 the trap `stopped-early`, 5 `judged-by-look`).
- **Fork:** `top-for-foot` — 30° at A, 120° at B, AB 7: AC is 7 too —, beside "it cannot be told", against BC: the third angle is 30°, and the sides that are equal lie across from the equal angles; `suppose` ticks AC, and the two angles across from the ticks are 30° and 120°.
- **Kind:** `dots`. **Lacks:** Key — ticks on equal sides, arcs on equal angles, an angle carried across parallels.
- **Off:** `equal-distances-right-angle`, whose thought is the right angle; drawings with more than twelve lines.
- **Сам:** sticks of one length laid in a zigzag between two rails that meet at 14°: the angles at the rails grow 14°, 28°, 42°, `zigzag-of-equal-sticks`; a square with an equal-sided triangle on top, its tip joined to the two lower corners: 30°, `regular-neighbours`; six corners of 120°, four sides 3, 5, 4 and 6 in order: the other two 2 and 7, 27 round, `extend-to-a-triangle`; a rectangle 12 by 7, two lines that halve the lower corners meet the upper side: 2 apart.
- **Узнай:** beside `angles`, an angle from angles, and `circles`, sides that are radii.

### `right-triangle`

- **Grade 5:** no lesson; a slanting side was never measured.
- **Step:** four equal right triangles round a slanting square fill a straight frame; moved together, they leave the two squares on the short sides, so these two make the slanting one. Technique `squares-on-the-sides`.
- **Riddle:** a square stands aslant on squared paper, its side goes 2 across and 3 up: how large is it? 13 squares.
- **Key:** the same with 3 and 5: 1 the frame round it (state), 8 by 8, 64; 2 single choice of the four triangles together, 30 (60 the trap `triangle-not-halved`); 3 of the slanting square, 34; 4 the triangles moved into two rectangles (state), two straight squares are left; 5 single choice of these, 9 and 25; 6 pick what was shown, 9 + 25 = 34.
- **Fork:** `legs-added` — a slanting square with the sides of 2 and 7: 81, the side 9 —, beside `stopped-early`, 28, the triangles alone, against 53: here the triangles lie inside, round a hole of 5 by 5, 28 and 25, and 4 + 49 says the same.
- **Kind:** `cells`, the rectangle by its sides with four triangles. **Lacks:** Key — a slanting square in its frame, triangles that move together.
- **Off:** `half-of-equilateral`, `area-told-twice` and `other-diagonal`, which stand on figures without cells. The other type marked in the table, `three-four-five`, is a twin: a way told by the two squares.
- **Сам:** a frame of 9 by 9, the slanting square in it 41: the short sides 4 and 5; a ladder 5 from the wall, 12 high: 13, `three-four-five`; a robot goes 15 east and 8 north, straight back: 17; a slanting square of 25 whose two short sides differ by 1: one triangle has 6.
- **Узнай:** beside `views`, a straight way over a box, and `area`, pieces that are not aslant.

### `area-ratios`

- **Grade 5:** `dots`, half of a rectangle.
- **Step:** triangles with one tip and their bases on one line have areas like their bases; with an extra line an area is passed on, piece by piece, to the whole. Technique `pass-it-on`.
- **Riddle:** a line from the tip to the middle of the base; the left part has 10: the right? 10.
- **Key:** D cuts BC so that BD is half of DC, E is the middle of AD, the triangle BDE has 4: 1 single choice of ABE, 4, the same tip B; 2 of ABD, 8; 3 the area passed on to ADC (state: 16 written), DC is two of BD; 4 single choice of the whole, 24 (16 the trap `unequal-parts`, each piece a 4); 5 the line EC drawn (state), the pieces 4, 4, 8 and 8.
- **Fork:** `one-side-share` — a triangle of 6, one side led on to twice its length, the other to three times: 18 —, beside `added-for-scaled`, 30, against 36: with an extra line one triangle of 6 becomes 12, then 36.
- **Kind:** `dots`. **Lacks:** Key — points at shares of a side, an area passed on by the parts of a base, equal pieces in one colour.
- **Off:** `scale-area` with a volume, which stands on `bars`.
- **Сам:** all three sides of a triangle of 4 led on by their own length: the large one 28; K takes three quarters of one side, L two thirds of the other: the corner is half, `share-of-both-sides`; a figure with four corners cut by its diagonals into 6, 9, 12 and one more, going round: 8, `areas-across`; two small copies of 9 and 25 on the parallel sides of a figure: the whole 64, `small-copy`.
- **Узнай:** beside `area`, a tip that slides, and `percents`, both sides changed by a share.

### `symmetry`

- **Grade 5:** no lesson; grade 1 laid a mirror, grade 4 folded a sheet.
- **Step:** instead of a ball that bounces, mirror the table: the broken way becomes one straight line over mirrored sheets, and where it ends names the corner. Technique `unfold-it`.
- **Riddle:** a table of 1 by 2 squares, a ball runs from the lower left corner along the diagonals: into which corner? The lower right, after 1 bounce.
- **Key:** 2 rows by 5: 1 the ball run to its first bounce (state), on the upper side; 2 the sheet mirrored up and the way led on straight (state); 3 single choice of how many squares the straight way crosses until it meets a corner, 10; 4 pick the sheets, 5 up and 2 across; 5 single choice of the corner, upper left, an odd number up, an even one across (upper right the trap `bounce-forgotten`); 6 of the bounces, 5.
- **Fork:** `bounce-forgotten` — 3 by 4: the upper left corner, every sheet turned but once —, beside `judged-by-look`, the upper right, across from the start, against the lower right: 12 squares, 4 sheets up and 3 across, 5 bounces; the ball is run for each.
- **Kind:** `cells`. **Lacks:** Key — a ball on the diagonals that bounces, a sheet mirrored beside itself.
- **Off:** `mirror-in-a-slanted-line`, which `cells` does not fold.
- **Сам:** 4 by 7: 28 squares, 9 bounces, the upper left; two lamps 3 and 5 from a wall, 15 apart along it, the shortest way by the wall: 17, `mirror-on-the-wall`; a sheet of 5 by 5 without its middle cut in two by any line through the centre: 12 each, `any-line-through-the-centre`; a sheet of 24 squares in four pieces that turn into each other: 6 each, `turn-the-corner-triangle`.
- **Узнай:** beside `colourings`, a board where a colour decides, and `views`, a box laid flat.

### `coordinates`

- **Grade 5:** no lesson; `line` had one line at a time.
- **Step:** steps across and steps up do not help each other, so the way home needs both lines to close, each by itself. Technique `each-way-apart`.
- **Riddle:** a robot goes 1 m, turns left or right, goes 1 m and so on: after how few steps can it be back? 4.
- **Key:** its steps are 1, 2, 3 and so on, a quarter turn after each: 1 the steps sorted to two lines (state: 1, 3, 5 and 7 across, 2, 4 and 6 up); 2 single choice: can 1 and 3 close, no; 3 the signs set across (state: 1 and 7 one way, 3 and 5 the other, or turned over); 4 up (state: 2 and 4 against 6); 5 single choice of the fewest steps, 7 (4 the trap `axes-mixed`, 1 + 4 = 2 + 3).
- **Fork:** `coordinates-swapped` — always to the left, steps 1 to 6; where is it? (4, 3) —, beside `axes-mixed`, 7 from the start, against (3, 4): across 1 − 3 + 5, up 2 − 4 + 6; a cross on each line, then the point.
- **Kind:** `line`. **Lacks:** Key — two lines at once, numbers below zero, a step with its sign.
- **Off:** `motion-graph`, `graph-of-the-gap` and `area-under-speed`, which are graphs.
- **Сам:** the centre of a half turn is (1, 2), a corner (−3, 5): it goes to (5, −1), `centre-is-halfway`; always to the left, steps 1 to 10: (5, 6); the robot of the Key walks on past 7: home after 8 too; (2, 3) turned by half round the start: (−2, −3).
- **Узнай:** beside `below-zero`, one line that cancels, and `symmetry`, a mirror in place of a turn.

### `colourings`

- **Grade 5:** `cells`, the most copies on a sheet, shown by a laying.
- **Step:** paint the field yourself so that every piece takes as many of each colour, and count the colours: what is too many stays bare. Technique `paint-it`.
- **Riddle:** a triangle of 4 small ones, side 2; how many diamonds of two small triangles can lie in it? 1.
- **Key:** a triangle of side 4, 16 small ones: 1 those that stand on a side painted (state: 10); 2 single choice of what each diamond covers, one of each colour; 3 of how many of the other colour there are, 6; 4 of the most diamonds, 6 (8 the trap `fits-so-possible`); 5 two diamonds lie in two corners, four more laid (state: any of the 44 ways that reach six).
- **Fork:** `fits-so-possible` — a board of 3 by 5, a walk over all squares from the one beside a corner: it can be, 15 is no reason against —, beside `few-tries-enough`, "no, I tried", against "no: 8 and 7, and the walk begins on the colour of the 7"; from a corner a walk is played and done.
- **Kind:** `cells`. **Lacks:** Key — small triangles as cells, painted by hand, the colours counted, diamonds laid.
- **Off:** `three-paints-and-stripes`, where two paints are not enough, and `unroll-the-moves`, a graph of moves.
- **Сам:** a triangle of side 5: 15 and 10, 10 diamonds; a board of 4 by 4 without two opposite corners: 6 dominoes at most; the numbers 1 to 9 on 3 by 3, neighbours one odd and one even, 1 in the middle: the corners make 24, `odd-and-even-on-a-board`; a walk through all 9 rooms of 3 by 3 from a corner, from the middle, but never from the middle of a side, `through-every-room`.
- **Узнай:** beside `invariants`, what a move leaves, and `sure-to-get`, a board cut into boxes.

### `impossible`

- **Grade 5:** `sums`, lines that are equal, the corners counted twice.
- **Step:** add up all that is told; each number is in it equally often, so the total must share out by that, and if it does not, there is no such thing. Technique `odd-or-even`.
- **Riddle:** three cards, taken in twos they make 3, 5 and 7: are there such whole numbers? No.
- **Key:** five numbers in a ring, the sums of neighbours 8, 11, 9, 12 and 13: 1 single choice of how many sums each number is in, 2; 2 the tally filled (state: 2 under each); 3 single choice of the total, 53; 4 pick what follows, never, for 53 has no half; 5 one sum changed, 13 to 10: the total 50, and the numbers laid (state: 2, 6, 5, 4 and 8).
- **Fork:** `fits-so-possible` — four cards, taken by threes 20, 22, 25 and 27: "they can be, 94 is even" —, beside `few-tries-enough`, "no, I tried many", against "no: each is in three sums, and 94 leaves 1 by three".
- **Kind:** `sums`. **Lacks:** Key — numbers and sums with lines between them, a tally of how often each is counted, "never" as an answer.
- **Off:** `remainders-of-squares`, `one-of-a-row-divides`, `what-the-largest-cannot` and `not-all-can-be-less`, whose reasons are others.
- **Сам:** five cards in twos make 126 in all: never, for each is in four; four cards in twos 11, 13, 14, 16, 17 and 18: never, 89 by three; three cards in twos make 9, 12 and 15: they can, 3, 6 and 9; four cards by threes make 99 in all, one three 24: the fourth card 9.
- **Узнай:** beside `number-puzzles`, sums that do tell a cell, and `colourings`, a colour that forbids.

### `who-knows-what`

- **Grade 5:** `logic`, a case supposed and taken back.
- **Step:** "I do not know" is a clue: cross out every case in which the speaker would know, and go on with those left. Technique `stand-in-their-shoes`.
- **Riddle:** cards 1, 2 and 3, Ida sees one: "I do not know whose is larger, mine or Jon's": her card? 2.
- **Key:** cards 1 to 6, Ida has one, Jon another: 1 pick the cards with which Ida would know, 1 and 6; 2 after "I do not know" crossed out (state), 2 to 5 left; 3 Jon heard it and does not know either: pick the cards with which he would know now, 1, 2, 5 and 6; 4 crossed out (state); 5 single choice of what Jon can have, 3 or 4 (2 to 5 the trap `silence-tells-nothing`).
- **Fork:** `silence-tells-nothing` — two of the cards 1 to 5 lie hidden, Kim is told their sum and says "I do not know the two": any sum from 3 to 9 —, beside `knows-too-much`, 6 alone, against 5, 6 and 7: a sum of 3, 4, 8 or 9 is made in one way.
- **Kind:** `logic`. **Lacks:** Key — a table of cases that a sentence "I do not know" crosses out, row by row.
- **Off:** `if-then`, cards to turn, `a-question-you-know`, a liar's answers, and `all-but-me`, a story of bars.
- **Сам:** cards 1 to 7, the first does not know: 5 left; two of the cards 1 to 6, the sum does not tell them: 5 to 9, five sums; three in a row, two blue caps and three white, the last and the middle one do not know: the first has white; three boxes, every label wrong, two red, two blue, one of each: red from the box "one of each" puts the two blue in the box "two red", `every-label-lies`.
- **Узнай:** beside `true-and-false`, where a sentence may be false, and `weighings`, questions that halve.

### `where-to-start`

- **Grade 5:** `tree`, places filled one after another from the first.
- **Step:** begin with the place that leaves the fewest choices: the month before the day, the hour before the minutes. Technique `fewest-choices-first`.
- **Riddle:** how many days of a year are written with two equal numbers, like 05.05? 12.
- **Key:** the four cards 0, 1, 2 and 3 lie as a date, day and month: 1 single choice of the place to begin with, the month; 2 the months these cards can make (state: 01, 02, 03, 10 and 12); 3 single choice of the days for 03, 2: 12 and 21; 4 the table filled (state): 23.01, 13.02, 12.03, 21.03, 23.10, 03.12 and 30.12; 5 single choice, 7 (8 the trap `month-length`, with 31.02).
- **Fork:** `ignored-condition` — the cards 1, 2, 3 and 6 on a clock with four digits: 24, every order —, beside `started-at-the-free-one`, 9, the minutes alone, against 6: the hour first, 12, 13, 16, 21 and 23, and after 16 two ways to lay the minutes.
- **Kind:** `cards`. **Lacks:** Key — places of a day and a month, or of an hour and minutes, that refuse what cannot be, a list of what was found.
- **Off:** `count-by-last-step` and `free-ones-fix-rest`, which are fields of `cells`; the first is marked in the table too, and a lesson on two kinds would be two lessons.
- **Сам:** dates whose four digits make 2 in all: 4; times of a day that read the same from both ends: 16; 4 hats, nobody has their own: 9, `no-one-in-own-place`; five jobs, the first three in their order, the other two in theirs: 10, `before-and-after`.
- **Узнай:** beside `paths`, the card with few neighbours, and `enumeration`, sets that stand in order.

### `count-in-groups`

- **Grade 5:** `tree`, one branch for all alike.
- **Step:** every order has a partner that differs by one exchange, and just one of the two keeps the rule, so it is half of all. Technique `pair-with-its-mirror`.
- **Riddle:** Ann, Bo and Cy stand in a row, Ann somewhere before Bo: in how many ways? 3.
- **Key:** Ana, Ben, Cem and Dot, Ana somewhere before Ben: 1 single choice of all orders, 24; 2 an order tapped, and its partner with Ana and Ben exchanged laid beside (state); 3 single choice of how many of a pair keep the rule, 1; 4 of the ways, 12 (6 the trap `missed-case`, Ana right before Ben); 5 Cem before Dot too: fours in place of pairs (state), 6.
- **Fork:** `mirror-of-itself` — a red and a blue die, the red one shows more: 18 of 36 —, beside `stopped-early`, 36, against 15: 6 throws are their own partners; the panel leaves them without an arc.
- **Kind:** `tree`. **Lacks:** Key — leaves joined in pairs by an exchange, leaves that are their own partner.
- **Off:** `place-after-striking-out`, a row.
- **Сам:** two dice, the red one shows at least as much as the blue: 21, the pairs of one number go with the half; from 1 to 40, those that neither 2 nor 5 goes into: 16, `both-counted-twice`; two cards from 1 to 7, an odd sum: 12, `parity-patterns`; all numbers of three digits from 2, 3 and 5 added: 2220, `sum-of-all-numbers`.
- **Узнай:** beside `figure-counting`, cases by the middle, and `enumeration`, one number for a set.

### `figure-counting`

- **Grade 5:** `cells`, a rectangle by its lines.
- **Step:** when both ends depend on the middle, fix the middle: its cases are few, each is one multiplication, and the cases are added. Technique `fix-the-middle`.
- **Riddle:** 1, 2 and 3 in a row, the largest in the middle: how many numbers? 2.
- **Key:** numbers of three digits from 1 to 5 whose middle digit is larger than both others, which may be alike: 1 single choice of the digit to fix, the middle; 2 the case 5 opened (state), 4 by 4; 3 single choice of it, 16; 4 the cases 4, 3 and 2 (state: 9, 4 and 1); 5 single choice, 30 (16 the trap `missed-case`).
- **Fork:** `pairs-not-halved` — towns A, B, C and D, roads A–B, A–C, A–D and B–C; how many pairs of roads meet in a town? 10 —, beside `kind-too-narrow`, 4, against 5: A has 3 pairs, B and C one each, D none.
- **Kind:** `tree`. **Lacks:** Key — cases by the middle with branches of different number, a product at each, the sum.
- **Off:** `count-by-turning`, `figures-by-points` and `gaps-round-a-circle`, drawings that the tree does not hold.
- **Сам:** right triangles with their sides along the lines of 2 by 4 dots: 24, by the corner with the right angle; numbers of three digits from 1 to 4, the middle smaller than both others: 14; four towns, a road between any two: 12 pairs of roads that meet; eight posts round a ring: 6 rectangles, `rectangle-by-diagonals`.
- **Узнай:** beside `count-in-groups`, halves, and `right-triangle`, a figure measured and not counted.

### `chance`

- **Grade 5:** no lesson; `tree` counted ways.
- **Step:** a chance is a part of cases that come equally often; the sums do not, the pairs of faces do, so lay the table of pairs and count in it. Technique `equal-cases`.
- **Riddle:** two coins are thrown: what part of the throws shows one of each? 1/2.
- **Key:** two dice, the sum 10 or more: 1 single choice of the cases that come equally often, 36 pairs (11 sums the trap `unequal-cases`); 2 the lucky ones tapped in the table (state: 6 cells); 3 single choice of how many make 10, 3, with 4 and 6 twice and 5 and 5 once; 4 of the chance, 1/6 (3/11 the trap `unequal-cases`, 1/5 `part-to-part`); 5 a throw played twelve times, to look at only.
- **Fork:** `unequal-cases` — two red and two blue balls, two taken at once, both of one colour: 1/2, either alike or not —, beside `stopped-early`, 2/3, the chance of two colours, against 1/3: 6 pairs, 2 of them alike.
- **Kind:** `tree`. **Lacks:** Key — a table of all pairs with the lucky ones marked, a part of the whole.
- **Off:** `chance-by-area` and `share-for-best-chance`, a field and two bags.
- **Сам:** two dice whose product is 12: 1/9; three red and two blue balls, two taken, both red: 3/10, `chance-in-steps`; a wheel whose three colours are like 4 to 2 to 1: the largest 4/7, `chance-by-weights`; three coins, just two heads: 3/8.
- **Узнай:** beside `enumeration`, a count without a part, and `sure-to-get`, what must come.

### `sure-to-get`

- **Grade 5:** `boxes`, things shared out as evenly as can be.
- **Step:** cut the board into pieces of which each must hold a shot, or can hold one thing alone: their number is the bound, and a picture that reaches it ends the proof. Technique `boxes-evenly`.
- **Riddle:** a strip of 6 squares hides a ship of 3: how few shots are sure to hit it? 2.
- **Key:** a board of 4 by 4, a ship of 3, along or across: 1 strips of 3 laid, as many as fit (state: 5, one square bare, one of 16 ways); 2 single choice of what each strip asks, a shot of its own; 3 of the fewest shots at least, 5 (6 no bound, 4 the trap `half-checked`); 4 five shots set so that no ship survives (state: one of the four ways there are); 5 pick why both halves are needed.
- **Fork:** `rest-left-out` — pots on a board of 3 by 7, no two touch, not even at a corner; the most? 5, for 21 holds five squares of 2 by 2 —, beside `half-checked`, 11, sides alone, against 8: the strips at the edge are boxes too, 2 rows of boxes by 4, and eight pots stand.
- **Kind:** `cells`. **Lacks:** Key — shots on a board and a ship that still fits, boxes laid by the learner, things that do not touch.
- **Off:** `guarantee-backwards`, `chains-every-other`, `votes-to-be-sure` and `running-totals`, whose boxes are no board.
- **Сам:** 4 by 4, a ship of three squares round a corner: 8 shots; the pots on 5 by 7: 12; 3 by 5, a ship of 2: 7; 5 by 5, a ship of 4: 6.
- **Узнай:** beside `colourings`, colours that count pieces, and `games`, a board with an opponent.

### `averages`

- **Grade 5:** `bars`, a mean told is a sum.
- **Step:** two groups balance at the mean of all: so many above, so many below, so the sizes stand the other way round than the distances. Technique `balance-the-mean`.
- **Riddle:** the small ones weigh 10 kg on the mean, the large ones 20, all together 12: which group is larger? The small ones.
- **Key:** 30 children, the girls are 14 on the mean, the boys 20, all 16 points: 1 the distances written (state: 2 and 4); 2 single choice of what stays level, girls × 2 and boys × 4; 3 of the groups, 2 girls for each boy; 4 the groups set (state: 20 and 10), the beam level; 5 single choice of the girls, 20 (10 the trap `lever-swapped`, 15 `mean-of-means`).
- **Fork:** `lever-swapped` — juice of 30 % and of 5 % give 20 litres of 15 %; of the strong one 12 —, beside `mean-of-means`, 10, against 8: 15 up and 10 down, 8 × 15 = 12 × 10; each is set and the beam tilts.
- **Kind:** `balance`. **Lacks:** Key — a beam that turns at the mean, groups as weights at their distance.
- **Off:** `both-means-rise`, one child who changes groups, and `all-pair-sums`, `median-pushes` and `median-with-unknown`, cards and sums.
- **Сам:** 60 and 30 points, all 40, 18 people: 6 have 60; nuts at 12 and 15 coins, a mixture of 24 kg at 14: 8 of the cheaper; 4 % and 10 % to 12 litres of 6 %: 8 of the weaker; five adults of 40 on the mean and children of 10, all together 12: 70 children.
- **Узнай:** beside `percents`, a change of a product, and `chance`, parts of unlike weight.

### `percents`

- **Grade 5:** `bars`, a percent of the whole of now.
- **Step:** an area is a product: change both sides and the changes are multiplied, not added; take a rectangle of 100 and see. Technique `take-a-hundred`.
- **Riddle:** a square grows by 10 % one way and loses 10 % the other: larger, smaller or the same? Smaller, 99 of 100.
- **Key:** one side 50 % longer, the other 40 % shorter: 1 the first side pulled (state), 150 of 100; 2 the second pulled (state), 90; 3 pick what the 40 % were taken of, the 150; 4 single choice of the change, 10 % smaller (10 % larger the trap `percents-added`, 90 % `answered-other-question`); 5 in the other order, 60 first: the same 90.
- **Fork:** `percents-added` — a shop sells 20 % more cups and takes in 80 % more money; the price of a cup? 60 % higher —, beside `answered-other-question`, 150 % higher, against 50 %: the money is cups by price, 120 × 150 = 180 × 100, and 120 × 160 is 192; 150 is the new price of 100, told in words alone.
- **Kind:** `cells`, the rectangle by its sides, pulled by percents. **Lacks:** Key — sides pulled by 10 % or 5 %, the old outline kept.
- **Off:** `profit-and-loss`, `mix-two`, `dilute-again` and `join-the-charts`, stories of strips and vessels.
- **Сам:** both sides 10 % shorter: 19 % smaller; 25 % longer and 20 % narrower: the same; 40 % more people work 50 % fewer hours each: 30 % less work; the price rises by 25 %, the money stays: 20 % less is bought.
- **Узнай:** beside `averages`, a mixture, and `work-rate`, people by days.

### `chases`

- **Grade 5:** `moves`, the gap between two.
- **Step:** the stream carries the boat and the hat alike, so look from the water: the hat stands still, and the way back takes as long as the way there. Technique `let-one-stand-still`.
- **Riddle:** a ball falls from a boat on a river; the boat rows on for 5 minutes, then turns and rows as hard: how long back to the ball? 5 minutes.
- **Key:** under a bridge a hat falls from a boat going up the river; after 15 minutes it is missed, the boat turns and meets the hat 900 m below the bridge: 1 the view from the water (state), the hat stands; 2 single choice of the minutes back, 15; 3 of all minutes the hat floated, 30; 4 the view from the bank (state), 900 m; 5 single choice of the stream, 30 m in a minute (60 the trap `now-for-then`, 15 minutes alone).
- **Fork:** `stream-forgotten` — two rowers, equally strong, leave a raft at once, one up and one down the river, and turn after 10 minutes: the one who comes back down the stream is first —, beside its turned-over twin, the other is first, against both at once: from the raft both are 10 minutes out and 10 back.
- **Kind:** `moves`, the road as a river. **Lacks:** Key — a stream, a thing that floats, the view from the bank or from the water.
- **Off:** `points-of-meeting` and `hands-chase`, a ring and a dial.
- **Сам:** a stream of 50 m a minute, missed after 8 minutes: caught after 16, 800 m below; round a track in 10 and in 15 minutes, in opposite ways: they meet after 6, `round-track`; two go 60 and 100 m a minute, one who stays in the middle between them: 80, `mean-runner`; two boats 1200 m apart, each 120 m a minute in still water, one down and one up: 5 minutes, whatever the stream.
- **Узнай:** beside `motion`, a day beside a usual day, and `coordinates`, steps that cancel.

### `work-rate`

- **Grade 5:** `bars`, parts of one job in an hour.
- **Step:** two stories of one store that is refilled differ by what came in during the days more; that tells the growth, and the growth the store at first. Technique `compare-two-plans`.
- **Riddle:** a tub holds 12 litres, 1 runs in a day, 3 are taken: for how many days is it enough? 6.
- **Key:** water runs into a pit evenly; 6 pumps empty it in 8 hours, 9 pumps in 4; 11 pumps? 1 single choice of the pieces of work of the first story, 48; 2 of the second, 36; 3 pick where the 12 more came from, 4 hours more of running in; 4 the growth cut off both strips (state: 3 an hour), the same store stays, 24; 5 single choice of how many pumps hold the water running in, 3; 6 of the hours for 11, 3.
- **Fork:** `growth-forgotten` — a meadow grows evenly; 6 goats eat it bare in 12 days, 7 in 9; 9 goats? 7 days, from 63 —, beside `stopped-early`, 4, the store 36 by all nine, against 6: 3 goats eat what grows, 6 the store.
- **Kind:** `bars`. **Lacks:** Key — two strips "store and growth by days" to one scale, the growth cut off both.
- **Off:** `all-finish-together`, a table.
- **Сам:** 5 people need 12 days: 6 people need 10, `person-days`; 9 cows 8 days, 12 cows 5 days: 4 a day, 40 at first; tyres last 20 on one axle and 30 on the other, thousands of km, and are swapped in time: 24, `swap-the-tyres`; half a way at 4 km an hour and half at 12: 6 on the whole, `turn-the-rate-over`.
- **Узнай:** beside `pouring`, a plan of crossings, and `percents`, a product of two changes.

## Tier 3 — hard problems

### `decimals`

- **Grade 5:** no lesson; `bars` had parts of a strip, never a decimal.
- **Step:** the point one place on makes ten times as much, so the mistake is nine of ten equal shares, and both numbers together are eleven. Technique `draw-bars`.
- **Riddle:** a number and the same digits with the point one place to the right make 16.5 together: the number? 1.5.
- **Key:** a scale lost its point and shows ten times as much, 30.6 kg too much: 1 the right amount cut off the wrong strip (state: one share of ten); 2 single choice of how many shares the mistake is, 9 (10 the trap `parts-miscounted`); 3 of one share, 3.4; 4 pick what the scale shows, 34; 5 the check, 34 − 3.4 = 30.6.
- **Fork:** `parts-miscounted` — the right number and the wrong one are 19.8 together: 2.2, nine shares as in the Key —, beside 1.98, ten shares, against 1.8: each is set as one share, and the two strips make 24.2, 21.78 and 19.8.
- **Kind:** `bars`. **Lacks:** Key — strips of 1 and of 10 equal shares, decimals written by the language.
- **Off:** `endless-contains-itself`, marked in the table too: two lines of endless digits crossed out stand on `expr`, and its story is another; `rounding-interval`, `whole-and-part` and `mean-tells-the-count`, which ask for a squeeze.
- **Сам:** a number grew by 41.4: 4.6; both together 69.3: 6.3; the point two places on, 247.5 more: 2.5; a price typed ten times too small, 37.8 too little: 42.
- **Узнай:** beside `percents`, a part of a hundred, and `name-the-unknown`, one amount in letters.

### `circles`

- **Grade 5:** no lesson; `dots` had straight sides alone.
- **Step:** a round piece that stands out is as large as the one bitten in; move it into the hollow, and what is left is straight. Technique `cut-and-move`.
- **Riddle:** a square of 4 by 4, a half circle bitten in on the left, an equal one stands out on the right: how many squares does it cover? 16.
- **Key:** a sheet of 6 by 4; a half circle of radius 2 bitten in on the left, one standing out on the right, one of radius 1 out above and one bitten in below: 1 pick the bulge that fills the left hollow (radius 1 refused, with its radius written); 2 it is moved (state); 3 the small one too (state); 4 single choice of the area, 24; 5 pick whether the radius was needed, no, only that the two are equal.
- **Fork:** `stopped-early` — a square of side 6, half circles of radius 2 bitten in left and right, two standing out above and below: smaller than 36, for two bites were counted and one bulge —, beside `judged-by-look`, about 30, against 36: each bulge turns into a hollow.
- **Kind:** `dots`. **Lacks:** Key — arcs as sides of a figure, a round piece moved and turned into a hollow.
- **Off:** `double-cover`, pieces that overlap.
- **Сам:** a strip of 8 by 5, a wave cut on both long sides alike: 40; a right triangle with short sides 5 and 12, the two moons on them: 30, `moons`; a square of 18 in a circle: 9π, `square-of-the-radius`; three circles touch each other, their centres 7, 8 and 9 apart: radii 3, 4 and 5, `touching-circles`.
- **Узнай:** beside `wheels`, lengths of arcs, and `right-triangle`, squares on sides.

### `wheels`

- **Grade 5:** no lesson; a way round was made of straight sides.
- **Step:** every half circle is as many times longer than the line under it as any other, so many small ones over one line are as long together as the one large. Technique `regroup`.
- **Riddle:** two ways from one end of a line of 10 m to the other, one large half circle or two over 4 m and 6 m: which is longer? They are equal.
- **Key:** a line of 12 cut into 2, 4 and 6, a half circle over each, one large below: 1 single choice of the large one, 6π; 2 the small ones written (state: 1π, 2π and 3π); 3 single choice of them together, 6π; 4 the points slid to 3, 4 and 5 (state), pick what changed, nothing; 5 single choice of the way there and back, 12π.
- **Fork:** `radius-for-diameter` — a line of 8, one half circle above, two below over 3 and 5; all the way round? 16π, 8 taken as a radius —, beside `more-circles-longer`, 12π, the lower way twice as long, against 8π.
- **Kind:** `dots`. **Lacks:** Key — half circles over a line whose points slide, lengths with the sign π.
- **Off:** `follow-the-centre` and `gears-share-teeth`, which turn on a ring.
- **Сам:** a line of 18 cut into five pieces, a half circle on each: 9π; a goat on a rope of 5 m at the outer corner of a shed of 4 by 3: 20π of grass, `rope-round-the-corner`; a stick turns by a quarter about a point 6 from its near end and 10 from its far one, in one line with both: it sweeps 16π, `swept-by-turning`; a line of 14, arcs above and below: 14π round.
- **Узнай:** beside `circles`, areas with round sides, and `paths`, a way that is counted.

### `views`

- **Grade 5:** `solids`, a cube wrapped from the inside out.
- **Step:** lay two faces of the box flat: the shortest way over them is one straight line, and there are three ways to lay them, so all three are compared. Technique `unfold-it`.
- **Riddle:** a box of 3, 2 and 2; an ant goes over the outside from a corner to the one farthest from it: how short a way? 5.
- **Key:** a box of 6, 5 and 3: 1 two faces laid flat (state), the way straight across both; 2 single choice of its two short sides for the best laying, 6 and 8; 3 of its square, 100; 4 the other two laid (state: 106 and 130 written beside); 5 single choice of the shortest, 10 (14 the trap `legs-added`, 6 + 5 + 3).
- **Fork:** `first-found-not-best` — a box of 15, 12 and 8: across one face and then along an edge, 17 + 12 = 29 —, beside `legs-added`, 35, against 25, a square of 625, where 673 and 793 are the other two.
- **Kind:** `solids`. **Lacks:** Key — a box whose two faces lie flat, a straight way over the fold, the three layings compared by their squares.
- **Off:** `slice-a-cube` and `count-through-corners`, a cut and a count of edges.
- **Сам:** a box of 6, 4 and 4: 10; a room of 15, 5 and 3, a fly walks from corner to corner: 17; towers of 3, 1, 1 and 1 cubes on 2 by 2: 24 squares outside, the bottom too, `surface-by-six-views`; three dice glued in a row: 54 points at most outside, `hide-the-large-faces`.
- **Узнай:** beside `right-triangle`, a slanting way on a plane, and `symmetry`, a way made straight.

### `invariants`

- **Grade 5:** `moves`, a board of numbers whose sum keeps odd or even.
- **Step:** neither the sum nor one kind tells anything; the gap between two kinds stays or changes by three, so the rests of the gaps by three decide. Technique `watch-what-stays`.
- **Riddle:** two beads of different colours are changed for two of the third; 1, 1 and 4: can all become one colour? Yes.
- **Key:** 2 red, 4 blue and 9 green: 1 a change played (state: 1, 3, 11); 2 single choice of the gap of red and blue before and after, 2 and 2; 3 of green and red, 7 and then 10, three more; 4 the rests of the gaps by three written (state: 2, 2, 1), none is 0; 5 single choice: never; 6 a start of 1, 4 and 7, all gaps go by three, played to one colour (state: 12 alike, 4 changes at best).
- **Fork:** `one-move-judged` — 1, 2 and 8, which colour can be left alone? The third, for there is most of it —, beside `few-tries-enough`, none, against the first: 2 and 8 are 6 apart and can go down together; played, 11 of the first after 8 changes.
- **Kind:** `moves`. **Lacks:** Key — three counters, two go down and one goes up, the gaps with their rests.
- **Off:** `watch-the-marked-places`, `digits-change-places`, `as-many-there-as-back` and `it-only-grows`, each on another picture.
- **Сам:** 3, 6 and 10: the third alone can be left, 19; two beads go and one of the third comes, 4, 5 and 6: the last bead has the middle colour; 3, 5, 8 and 10, two numbers wiped and their sum less 1 written: 23 in the end, whatever the order; 2, 5 and 8: the fewest changes to one colour are 5.
- **Узнай:** beside `impossible`, a total that forbids, and `games`, where somebody answers.

### `games`

- **Grade 4:** `games`, leave a bad number in a heap; the grade-5 course had none.
- **Step:** split the board into pairs so that the partner of a square is never beside it; whoever answers in the pair always has a move and makes the last one. Technique `answer-in-the-pair`.
- **Riddle:** five squares in a row, two players cover one each in turn, never beside a covered one; who cannot move loses: where should the first begin? In the middle.
- **Key:** eight squares in a ring, the same rule, you are second; the other covers square 3: 1 pick the squares that are out now, 2, 3 and 4; 2 single choice of the partner of 3, across the ring, 7; 3 it is covered (state), no other answer wins; 4 the game played to its end against the best moves (state: the other cannot move); 5 single choice of why your move is always there, the partners are four apart and the board looks alike from both.
- **Fork:** `pair-broken` — a board of 2 rows by 4, you are second again: pairs over the upright middle line, 2 with 3, which touch —, beside pairs over the level one, 2 with 6, which touch too, against pairs by half a turn, 2 with 7: after the other covers 2, 3 and 6 are out already; 8, the farthest square, loses (`own-turn-only`).
- **Kind:** `games`. **Lacks:** Key — a board of places that bars its neighbours, partners lit, an opponent with the best answer.
- **Off:** `nothing-depends-on-play`, where no answer matters, `spoil-what-all-need` and `two-threats-at-once`, boards with lines to fill.
- **Сам:** a row of 9: begin with the fifth; a ring of 12, the other covers 3: answer 9; the board of 2 by 4, the other covers 3: the partner is 6; two heaps of 7 and 4, take any number from one: take 3 and leave pairs, `losing-places`.
- **Узнай:** beside `symmetry`, a half turn without an opponent, and `invariants`, moves that nobody plans.

## The kinds

What the lessons ask of each kind, the topics after it. «Key» is required, «Сам» goes by its cost, and what a kind puts off is a row of `run/DEBT.md` of `widgets`. The members and moves named here are a proposal: the kind's own names win, and a released scene keeps its key, its states and its look. How a kind does it is in `widgets`' `docs/architecture.md`, its limits in `kinds/<kind>/`. Every number below was worked out by a program that tries each case, not yet by a kind; a kind's own solver proves it again. No kind is new, and `cycle`, `boxes` and `cipher` ask nothing for a lesson. A scene is drawn at the sizes of «For every row», and a mode that does not fit a phone is narrowed to the scenes named here before anything else is given up.

### `sums`

- **Key, weights of places** — `digits`. Scene `weights`: two or three letters, two or three numbers made of one row of them by striking out the front or the end, their sum, to 10 000. A row of weights, one over each letter, written by the learner or told; a card for each digit. Moves: `weigh`, a letter's weight picked among four; `lay`, a digit under its weight; `take`, back. The panel writes what each letter makes and the sum so far. State: the weights and the digits. Goals: a letter, the number, the sum; the key by the weights from the heaviest on, and a scene with two fillings is refused. Key's scene: ABC + AB + A = 745, weights 111, 11 and 1: 6, 7, 2. Fork's scene: ABC + BC + C = 186, weights 100, 20 and 3: 1, 4, 2; `suppose` of 169 makes 247, of 182 makes 266.
- **Key, a frame over a row** — `number-puzzles`. Scene `window`: 4 to 11 cells, 11 on two lines of a phone, a frame over 3 or 4 neighbours with one sum, two or three clues. Moves: `slide`, the frame by one cell, the cell that leaves and the one that comes framed in one colour; `carry`, a known number to the cell a frame's length on or back. State: the numbers written, the frame. Goals: a cell, all cells; the key by the cells' places within a frame, no search. Key's scene: nine cells, threes of 20, 4 in the second, 7 in the sixth: 9, 4, 7 three times. Fork's scene: ten cells, fours of 22, 3, 5 and 8 in the first, third and sixth: 3, 8, 5, 6 again and again, the tenth 8; `suppose` of 3 or 6 there breaks the last four, 17 and 20.
- **Key, how often in the sums** — `impossible`. Scene `tally`: 3 to 5 numbers, unknown, in a ring or a row of cards, the sums of neighbours, or of all twos or threes, told. Moves: `count`, one more under a number, for each sum it lies in, the lines lit; `lay`, a number on a card. State: the tally, the numbers. Goals: the total; `possible`, yes or never, by whether the total shares out by the tally and then by the numbers it gives; the numbers, where they are. Key's scene: 8, 11, 9, 12 and 13: 53, twice each: never; with 10 in place of 13: 50, and 2, 6, 5, 4, 8 alone. Fork's scene: by threes 20, 22, 25 and 27: 94, three times each: never. Riddle's scene: 3, 5 and 7: 15.
- **Сам:** a ring as a window, eight cells of threes; a product in place of the sum; two numbers read in a row of digits.
- **Words:** "is worth 111", "Move the frame", "equal cells", "counted in 2 sums", "never" — «весит 111», «Сдвинуть рамку», «равные клетки», «входит в 2 суммы», «никогда».

### `cards`

- **Key, two heaps with one product** — `primes-and-factors`. Scene `heaps`: 4 to 10 number cards, 1 to 100, a tray beside them and two heaps. Moves: `primes`, a card's primes written under it, one tap; `put`, a card into a heap or the tray, or back. Each heap writes its product, to 10 000, or "too large". State: where the cards lie; the heaps as a set. Goals: the card that goes, the product, heaps that are equal. The verdict by the primes: the card whose loss leaves each an even number of times, then the splits of the rest, 255 at most. Key's scene: 2, 5, 8, 9, 10, 18 and 22: 22 goes, 360. Fork's scene: 2, 3, 6, 8, 9 and 24: 3 goes, 144 each; 6 taken out leaves seven twos, and the panel rings the one without a partner.
- **Key, shares told by rests** — `remainders`. The same scene with sums: `times`, how many times as much the second heap is, 1 to 4, or three heaps alike; `by`, the number of shares. Move `rest`, a card's rest by that number under it. Goals: the card that stays, each share. Key's scene: 9, 14, 16, 20, 21 and 26, twice as much: by 3, rests 0, 2, 1, 2, 0, 2: 16 stays, 30 and 60. Fork's scene: 9, 10, 12, 23, 25 and 28, four times as much: by 5, rests 4, 0, 2, 3, 0, 3: 12 stays, 19 and 76. A rest's number never stands where a card's own does.
- **Key, cards that stand up by themselves** — `enumeration`. Scene `set`: 4 to 7 digit cards, how many are picked, 2 to 4, `rising` or `falling`. Move `pick`, a card into the set or out of it; the set stands in its order at once. State: the set. Goals: the number made, how many numbers, how many begin with a digit; counted as sets, a 0 in front refused by the rule and not by a list. Key's scene: 1 to 6, three, rising: 20, those with 3 in front 3. Fork's scene: 0 to 5, three, falling: 20; 10 without the 0, 100 numbers of any order.
- **Key, places of a date** — `where-to-start`. Scene `places`: four digit cards and four places, day and month or hours and minutes, the days of each month in a year of 365. Moves: `lay`, a card on a place, refused where no date or time can come of it, with the reason; `keep`, what stands written into the list. State: the places, the list as a set. Goals: how many, the months or hours that can be, the whole list. Key's scene: 0, 1, 2 and 3: months 01, 02, 03, 10, 12, seven dates. Fork's scene: 1, 2, 3 and 6 on a clock: 12:36, 13:26, 16:23, 16:32, 21:36, 23:16. On a phone the list stands in two columns.
- **Сам:** three heaps alike; the count of a card's own primes beside a square; a set kept in the list.
- **Words:** "Show the primes", "product", "left over by 3", "day", "month", "hours", "minutes" — «Показать простые», «произведение», «остаток от деления на 3», «день», «месяц», «часы», «минуты».

### `cells`

- **Key, a rectangle by its sides** — `into-a-product`, `right-triangle`, `percents`. Scene `sides`: one rectangle drawn by its two sides, not by cells, each a number, unknown or 100; what it covers told or worked out. Three ways to change it:
  - `strips`: strips of one width, 1 to 3, on two sides, and the corner between them. Moves `corner`, on or off; `sides`, a pair of factors picked; `strip`, both strips off or on. Goals: the whole, a side, the inner rectangle; the key by the factors of the whole with its corner, both sides above the width. Key's scene: 76 and 1: 77, 7 by 11, inside 6 by 10. Fork's scene: 87 and 4: 91, 7 by 13, inside 5 by 11; `suppose` of 6 by 9 covers 84.
  - `frame`: a slanting square in a straight frame by its two short sides, 1 to 15, four triangles outside it or inside. Moves `frame`; `move`, all triangles into two rectangles and back. Goals: the frame, the triangles, the slanting square, a short side. Key's scene: 3 and 5: 64, 30, 34, and 9 and 25 when moved. Fork's scene: 2 and 7, the triangles inside: 28, the hole 25, 53.
  - `percent`: each side pulled by percents, −50 to 100, the old outline dashed. Move `pull`, a side by 10, or by 5 where the scene says so. Goals: what it covers of 100 at first, the change. Key's scene: 150 by 60: 90 of 100. Fork's scene: 120 by 150: 180; `suppose` of 160 covers 192. Сам: 125 by 80: 100. Nothing is drawn to 1 percent: 110 by 90 is 99 by the number.
- **Key, a field of small triangles** — `colourings`. Scene `triangle`: a triangle of side 2 to 5 cut into small ones, each a cell, 25 at most, or a board to 5 by 5 as now. Moves: `paint`, a cell in one of two colours, or all that stand alike at one tap; `lay`, a diamond on two neighbours. The panel counts each colour and what a piece covers of it. State: the paint, the pieces as a set. Goals: a colour's count, the most pieces — the smaller colour where a laying reaches it —, a laying of so many, with pieces that lie from the start. Key's scene: side 4: 10 and 6, six diamonds; 187 ways in all, 44 once two corners are laid, and a step takes 64 at most. On the board a walk over all squares from a start, as `path` has it, with the goal `possible`: 3 by 5 from the square beside a corner never, from a corner it can be.
- **Key, a ball that bounces** — `symmetry`. Scene `bounce`: a table of 1 to 4 rows by 2 to 7, a start in a corner. Moves: `run`, to the next side; `unfold`, the sheet mirrored beyond the side just met, the way led on straight. State: the bounces played, run or unfolded. Goals: the corner, the bounces, the squares crossed; the key by the least number both sides go into, sheets odd or even. Key's scene: 2 by 5: 10 squares, 5 sheets up and 2 across, upper left, 5 bounces. Fork's scene: 3 by 4: 12, 4 and 3, lower right, 5. Riddle's scene: 1 by 2: lower right, 1. Unfolded, the field is square and its cells shrink once, before the first sheet is laid; 4 by 7 stays folded on a phone.
- **Key, shots and boxes** — `sure-to-get`. Scene `shots`: a board to 5 by 7, a ship of 2 to 4 squares in line or three round a corner; or pots that do not touch, `apart`, sides alone or corners too. Moves: `shoot`, a square marked; `box`, a strip of the ship's size laid; `pot`. A ship that still fits is drawn dashed at «Проверить». State: marks, boxes and pots, as sets. Goals: the fewest shots, the most boxes, the most pots; met by any set that leaves no ship, or any pots that do not touch. The verdict checks the learner's own set and holds its number against the scene's bound, which the solver proves once by boxes and an example, never by all sets. Key's scene: 4 by 4, a ship of 3: 5 boxes, 5 shots. Fork's scene: 3 by 7, corners too: 8 boxes of 2 by 2, 8 pots; 5 and 11 refused. Riddle's scene: a strip of 6, a ship of 3: 2.
- **Сам:** a ship round a corner, 4 by 4: 8; pots on 5 by 7: 12; the shortest way by a wall, both ends mirrored: 17; a number square with odd and even neighbours.
- **Words:** "Put the corner on", "Move the triangles", "Pull the side", "Run to the side", "Mirror the table", "Shoot", "here a ship still fits" — «Добавить уголок», «Сдвинуть треугольники», «Потянуть сторону», «До борта», «Отразить стол», «Выстрел», «здесь корабль ещё поместится».

### `dots`

- **Key, corners with angles** — `angles`, `isosceles`. Scene `angles`: 3 to 9 points, to 12 lines, each corner told in whole degrees, a letter, or not at all; `equal`, sides ticked alike; `parallel`, lines marked. The drawing stands from the scene's points and is true to its angles; no verdict reads it. Moves: `prolong`, a side led on to a line; `carry`, a known angle to a corner it is equal to, across parallels, at a base or across a point; `tick`, a side as equal; `fill`, an angle's number. State: what is led on, carried, ticked and written. Goals: an angle, a side, the pair of equal sides; the key by exact sums of half turns and triangles, and a scene whose angles do not settle is refused. Key's scenes: the arrow 50, 20 and 30: 70, then 100; the parallelogram 100, 6 by 10: 50, 50 and 80, so 6, and 4 left. Fork's scenes: outside 115, a far one 48: 67, `suppose` of 65 and 163 fills too little and too much; 30 and 120, a side of 7: the equal one is BC.
- **Key, a tip that slides** — `area`. Scene `slide` as `triangle` has it, with the tip on a line led on past the base to either side, or on a diagonal parallel to the base; two or three triangles on one base. Moves `slide`, by whole places; `parallel`, the line drawn. State: the line, the tip's place. Goals: an area, equal or not; exact halves of whole numbers. Key's scene: squares of 6 and 7 side by side, to be changed to 4 and 9: 18 each time; 36 is the whole square. Fork's scene: 10 and 6, 8 apart: 40 and 40, the crossing 25, 15 and 15, 9. Riddle's scene: base 6, lines 4 apart, tips at 0, 3 and 20, the far one reached by an arrow: 12.
- **Key, an area passed on** — `area-ratios`. Scene `shares`: a triangle, one or two points on its sides or inside, each by a share with parts of 1 to 4, lines between them; one piece told. Moves: `line`, one more from a point to a corner; `pass`, a piece's number to the next by the parts of their common base. State: the lines, the numbers written. Goals: a piece, the whole; the key by exact shares. Key's scene: parts 1 and 2, then the middle, 4: 4, 8, 16, 24; with the second line 4, 4, 8, 8. Fork's scene: a side twice, a side three times as long, 6: 12, then 36. Pieces alike share a colour and a pattern.
- **Key, round pieces** — `circles`. Scene `arcs`: a rectangle to 8 by 8 on squared paper, to four half circles on its sides, each in or out, of radius 1 to 3, none overlapping. Moves `fit`, a bulge into a hollow of its radius, turned as it must be, refused at another; `back`. State: what is filled. Goals: what the figure covers, in squares, or "more", "less", "the same" as the sheet; the key counts radii in against radii out. Key's scene: 6 by 4, radii 2 and 1, one in and one out of each: 24. Fork's scene: 6 by 6, two of radius 2 in, two out: 36. Riddle's scene: 4 by 4, one in and one out: 16.
- **Key, half circles over a line** — `wheels`. Scene `halves`: a line of 4 to 24, up to four dividing points above and below, a half circle on every piece. Moves `slide`, a point by 1; `write`, a half circle's length. State: the points, what is written. Goals: a side's way, the way round, which is longer; lengths kept as half numbers of π, drawn as "6π", "π" for one. Key's scene: 12 as 2, 4 and 6, then 3, 4 and 5: 6π each way, 12π. Fork's scene: 8, below 3 and 5: 8π. Riddle's scene: 10, 4 and 6: equal; a piece of an odd length has half a π, which the panel does not write: `write` stands for even pieces alone.
- **Сам:** a walker round a figure who adds his turns, 20° at each, 18 sides — `angles`; a zigzag of sticks between two rails, 14° — `isosceles`; the moons on a right triangle, 30 — `circles`; a rope round a corner, three quarters, a quarter and a quarter — `wheels`; four pieces between the diagonals — `area-ratios`.
- **Words:** "Lead the side on", "Carry the angle", "equal sides", "Slide the tip", "Pass the area on", "Fit it in", "half circle" — «Продолжить сторону», «Перенести угол», «равные стороны», «Сдвинуть вершину», «Передать площадь», «Вставить в вырез», «полуокружность».

### `line`

- **Key, through zero** — `below-zero`. Scene: a `row` whose first place may be below zero, −50 at the least, to 60 places told and 12 drawn, two lines on a phone past ten. Moves `pair`, a place and its partner put out together; `next`, one more number at the end, the sum written. State: the pairs, the end. Goals: the sum, the last number, how many; the key by the tail past the partners. Key's scene: from −3, the sum 15: 6, ten numbers. Fork's scene: from −2, 12: eight numbers. Riddle's scene: −2 to 3: 3. A zero is a place with a number like any other.
- **Key, two lines at once** — `coordinates`. Scene `axes`: a line across and one up, steps given by turns to one and the other, 4 to 10, each with its length. Moves `sign`, a step to one way or the other; `step`, one more step. Each line writes where it stands; beside them the way is drawn on squares. State: the signs, the count of steps. Goals: where it ends, home or not, the fewest steps; met by any signs that close both. Verdict by each line's own sums, 16 and 8 at most at seven steps. Key's scene: steps 1, 2, 3 …: never with fewer than 7; 1 + 7 = 3 + 5, 2 + 4 = 6. Fork's scene: always left, 1 to 6: (3, 4). Riddle's scene: steps of 1: 4.
- **Key, a stack cut** — `weighings`. Scene `stack`: a strip of 4 to 64 squares. Move `cut`, every piece at one blow, each into halves as near as they come, or at a place of the learner's for a piece of 3 to 12; the pieces lie under each other after it, and the count beside "at most". State: the lengths of the pieces, as a set with their counts, and the cuts. Goals: the fewest cuts, the most pieces; the key by doubling, the example by halving. Key's scene: 12: 2, 4, 8, 16: 4 cuts. Fork's scene: 25 numbers, a question leaves the larger half: 5; 4 questions part 16. Past 16 pieces they are told by length and number, not drawn singly.
- **Key, who fits beside whom** — `paths`. Scene `beside`: 4 to 8 number cards, a rule for two neighbours — the sum is a square, one goes into the other, they differ by one of two numbers or by so much at least —, places of a row. Moves `link`, a line from a card to one it fits with, refused where it does not; `all`, the lines of a card at once; `lay`, a card on the next place at either end. Each card writes its number of lines. State: the lines, the row; a row and its mirror are one. Goals: the ends, a place, the row; the key by the rows that keep the rule, built from the card with the fewest lines. Key's scene: 1, 3, 6, 8, 10, 13 and 15, squares: one row, ends 8 and 13. Fork's scene: 2, 3, 6, 8, 9 and 12: two rows, ends 8 and 9 in both; a goal that asks a place where they differ is refused. The cards stand in a ring of two lines on a phone, and their lines cross no card.
- **Сам:** A and B by their distances from a point, both sides tried: −7; a row of boxes with a kitten that moves, 5 boxes, 6 looks; rows by twos through zero.
- **Words:** "Put the pair out", "Next number", "across", "up", "Cut the stack", "at most 8 pieces", "fits beside" — «Убрать пару», «Следующее число», «вбок», «вверх», «Разрезать стопку», «не больше 8 кусков», «подходит рядом».

### `bars`

- **Key, pieces that double** — `clever-counting`. Scene `doubling`: 4 to 10 pieces on one strip, the first told, each twice the one before, 5 120 the last at most. Moves `help`, a piece picked among three and set in front; `close`, two equal neighbours into one. State: the helper, how many are closed. Goals: the one piece, the sum; refused to close where the two are not alike. Key's scene: 5 to 160: 320, 315. Fork's scene: 6 to 96, a helper of 6: 192, 186. Small pieces keep 24 points and the strip says that it is not to scale.
- **Key, one share and ten** — `decimals`. Scene `tenfold`: two strips, 1 and 10 equal shares, or 1 and 100 told as one and 99 more; what is told is the gap or both together, in tenths. Moves `mark`, the shares that the told number covers; `share`, a number to a share. State: the shares marked, the number by its option. Goals: a share, the other strip; the key in whole tenths or hundredths, refused where a share is none. Key's scene: gap 30.6: 9 shares, 3.4 and 34. Fork's scene: together 19.8: 11 shares, 1.8 and 18. Riddle's scene: 16.5: 1.5. The one function that writes a decimal by the language stands beside the other words, for the panel, the buttons, the options and the spoken description alike.
- **Key, the least there can be** — `whole-only`. Scene `least`: two or three strips, the first at least so many, each more than so many times the one before, 50 in all at most. Moves `one`, a unit more or less on a strip; each strip writes its least as the one before stands. State: the lengths. Goals: a length, the least in all, what is still to be placed; the key by every filling of the total, one alone. Key's scene: at least 3, twice, twice, 26: 3, 7, 16; the least 25. Fork's scene: at least 5, four times, 29: 5 and 24; the least 26, and a sixth asks for 31.
- **Key, store and growth** — `work-rate`. Scene `store`: two stories, 1 to 12 who take one piece a day each, 2 to 16 days; the store and the growth told or asked. Two strips to one scale, the store of one colour, the growth of each day behind it. Moves `growth`, 0 to 12 a day set for both at once, its days laid off both ends; `takers`, for the third story, those set apart who take the growth. State: the growth, those set apart. Met when both stores are alike. Goals: the growth, the store, the days of a third story; the key by the two differences, refused where a day is no whole number. Key's scene: 6 by 8 and 9 by 4: 3, 24; 11: 3. Fork's scene: 6 by 12 and 7 by 9: 3, 36; 9: 6; 63 by 9 is 7, 36 by 9 is 4. Riddle's scene: 12, 1 in, 3 out: 6.
- **Сам:** fractions of a strip of 64; shares of 3/8 and 2/5 on one strip of 40; the point two places on.
- **Words:** "Put a helper in front", "Close two alike", "share", "at least", "the store", "grows in a day" — «Добавить помощника», «Сложить два равных», «доля», «не меньше», «запас», «прирастает за день».

### `logic`

- **Key, alike and different** — `true-and-false`. Scene `ties`: 2 to 5 tellers in a row or a ring, each says of another "a liar" or "a knight". Moves `tie`, alike or different between the two; `group`, a colour for a teller, which goes on along the ties. State: the ties, the colours up to an exchange of both. Goals: who is alike, how many lie, who lies where the number is told, `possible`; the key by the 32 cases. Key's scene: liar, knight, liar, liar, liar round the ring: Ada and Dot against Ben, Cem and Eli; three lie. Fork's scene: five times "the next is a liar": never, the last tie ringed. Riddle's scene: two sentences on three: A and C alike.
- **Key, "I do not know"** — `who-knows-what`. Scene `cases`: one card of 3 to 8, or two of 3 to 7 told by their sum, as cells; one or two sentences "I do not know", of whose is larger or which two they are. Moves `cross`, a case; `next`, the following sentence heard, once the first is done. State: the cases crossed. Goals: what is left for a speaker, how many. The key by rounds: a case goes if its speaker would know among those left. Key's scene: 1 to 6: 2 to 5, then 3 and 4. Fork's scene: sums of two of 1 to 5: 3 to 9, left 5, 6, 7. Riddle's scene: 1 to 3: 2. A wrong cross is ringed at «Проверить» alone.
- **Сам:** "both my neighbours are liars"; caps in a row, seen from behind; "what would the other answer" as a sentence of two tellers.
- **Words:** "alike", "different", "I do not know", "would know" — «одинаковые», «разные», «не знаю», «ответ был бы известен».

### `tree`

- **Key, orders in pairs** — `count-in-groups`. Scene `partners`: the orders of 3 or 4 names, 24 cards in a grid of four columns, or the 36 pairs of two dice as a table, and a rule, one before another or one more than the other. Moves `swap`, a card and its partner joined; `all`, every pair at once; a second rule makes fours. State: joined or not, by which exchange. Goals: all, the ways that keep the rule, those that are their own partner. Key's scene: 24, 12, with the second rule 6. Fork's scene: 36, 6 on the slanting line, 15. Riddle's scene: 6 orders, 3.
- **Key, cases by the middle** — `figure-counting`. Scene `middle`: 3 places, digits of a row 1 to 3 up to 1 to 6, the middle larger or smaller than both ends, alike or not; or towns and their roads, the middle a town. Moves `open`, a case; `ends`, how many choices each end has. Each case writes its product and the strip under them the sum; its branches are folded, "4 × 4". State: the cases open and their numbers. Goals: a case, all. Key's scene: 1 to 5: 16, 9, 4, 1: 30. Fork's scene: roads AB, AC, AD, BC: 3, 1, 1, 0: 5. Riddle's scene: 1 to 3, all different: 2.
- **Key, a part of equal cases** — `chance`. Scene `table`: two throws or two draws, 2 to 6 down and across, a cell a case; balls drawn at once leave the slanting line and one half out. Moves `lucky`, a cell marked, or all of one sum. The fraction under it in lowest terms, "6 of 36". State: the cells marked. Goals: the cases, the lucky ones, the chance. Key's scene: two dice, 10 or more: 6 of 36, 1/6. Fork's scene: two red, two blue, two taken: 2 of 6, 1/3. Riddle's scene: two coins: 1/2. A phone's table has cells of 40 points.
- **Сам:** shares on the branches of a tree of two steps, multiplied along and added, 3/10; weights 4, 2 and 1; the sum of a place's digits over all orders; the corner of a right triangle as the middle, on dots.
- **Words:** "Exchange the two", "their own partner", "Open a case", "4 ways at each end", "lucky cases", "6 of 36" — «Поменять местами», «сам себе пара», «Открыть случай», «по 4 с каждой стороны», «удачные случаи», «6 из 36».

### `moves`

- **Key, two down and one up** — `invariants`. Scene `counters`: three colours, 20 in all at most, what comes, 1 or 2 of the third. Move `change`, the two that go tapped; the gaps between the colours under them, and `rests`, each by 3. State: the three numbers. Goals: `one-colour`, never, or which; the fewest changes; the last bead. Key by the search over all threes, 45 that 15 beads come to here, 231 at most for 20. Key's scene: 2, 4 and 9: never; 1, 4 and 7: can, 4 changes. Fork's scene: 1, 2 and 8: the first alone, 11, in 8 changes. Riddle's scene: 1, 1 and 4. A log of 8 lines scrolls inside its own room on a phone, the last line in sight.
- **Key, a boat with times** — `pouring`. Scene: the river as now, each rider with `minutes`, 1 to 20; a crossing takes the slowest aboard. Moves as now; `ways`, two plans played side by side with their sums. The log writes each crossing's minutes and the sum. State as now and the minutes gone. Goals: `across`, all over in so many minutes; the fewest, by the shortest way through at most 64 positions of five riders and the boat. Key's scene: 2, 4, 9 and 12: 26, the quickest with each 29. Fork's scene: 2, 7, 8 and 9: 28, the slow together 32. Riddle's scene: 1, 2 and 5: 8.
- **Key, today under a usual day** — `motion`. Scene: two roads one under the other, a house and a school, a car there and back on both, a walker on the second; its usual time one way not told; the minutes won at the end told. Moves `meet`, the place of the meeting by a minute, the car turns there; each road writes its clock. State: the meeting. Goals: the minutes won, the clock of the meeting, the minutes on foot; key: half of the minutes won. Key's scene: 14:00, 13:20, 12 sooner: 13:54, 34. Fork's scene: 24 late at the start, 10 late at the end: 14 won, 8:17, 17. Riddle's scene: 5 minutes before the end: 10.
- **Key, seen from the water** — `chases`. Scene: the road as a river with its stream, 10 to 60 m a minute; a thing that floats; one or two boats, each up or down, which turn at a told minute. Moves `hour`, a minute or five on or back; `view`, the bank or the water, where the picture slides under what floats. State: the minute, the view. Goals: the minutes back, all minutes, metres from the bridge, the stream. Key's scene: turns after 15, 900 m: 30 minutes, 30 m a minute, with a boat of 90 or of any strength above the stream. Fork's scene: two boats from a raft, 10 minutes out: both back at 20. Riddle's scene: 5 and 5. The boat's own strength is written nowhere, for the key does not need it.
- **The mean speed of a way there and back**, a debt row of grade 5, and a mover that stops are not asked: no lesson of grade 6 reads a mean off the log. The row stays.
- **Сам:** jugs of 9 and 6 beside a full tank of 20; two numbers wiped and their sum less 1; one who stays in the middle between two.
- **Words:** "Change two", "the gap", "left over by 3", "minutes", "a usual day", "today", "from the bank", "from the water" — «Обменять двух», «разность», «остаток от деления на 3», «минут», «обычный день», «сегодня», «с берега», «с воды».

### `games`

- **Key, places that bar their neighbours** — `games`. Scene `places`: a row or a ring of 5 to 12 squares, or a board of 2 rows by 4, a covered square bars those beside it; who cannot move loses; `first`, who begins, and moves already made. Moves `cover`, a free square, answered at once by the opponent with the best move, or the slowest loss; `partner`, the pair of a square lit, by half a turn, over the upright or the level line. State: the squares covered. Goals: `answer`, a move that wins, any of them; `win`, the game played to its end; the key by the 4 096 sets at most of a ring of 12. Key's scene: a ring of 8, 3 is covered: 7 alone wins. Fork's scene: 2 by 4, 2 is covered: 7 and 4 both win, 8 loses, so the Fork asks for the rule and not for a square; only half a turn never pairs neighbours. Riddle's scene: a row of 5: 3.
- **Сам:** a row of 9: 5; a ring of 12 after 3: 9; two heaps of 7 and 4, as now: 3 from the larger.
- **Words:** "Cover a square", "its partner", "no free square is left", "Your turn" — «Занять клетку», «её пара», «свободных клеток нет», «Твой ход».

### `balance`

- **Key, a beam at the mean** — `averages`. Scene `lever`: two groups, their means, 0 to 100, and the mean of all, or its place; how many in all, 100 at most; an amount in people, kg, litres, or a mean in percent. Moves `distance`, a group's distance written; `shift`, one from a group to the other, the total kept. The beam tilts by people × distance. State: the distances, the groups. Goals: a group, the mean of all, how many for one of the other; the key by the two products, refused where they come out in no whole number. Key's scene: 14 and 20, 16, 30: 20 and 10, 40 on each side. Fork's scene: 30 % and 5 %, 15 %, 20 litres: 8 and 12, 120 on each side; 12 and 8 is 180 against 80. Riddle's scene: 10 and 20, 12: the group at 10 is larger, 4 to 1, no number told.
- **Сам:** nothing beyond the scene; the debt rows of weights on both pans are not asked.
- **Words:** "the mean of all", "2 below", "4 above", "level" — «среднее всех», «на 2 ниже», «на 4 выше», «ровно».

### `expr`

- **Key, a letter in the boxes** — `name-the-unknown`. Scene `letter`: 3 to 6 boxes in a row, each a number, a letter or "so many and so many letters", or two machines of 2 to 4 boxes side by side; the last box told. Moves `name`, the letter on a box; `add`, two boxes joined into the next, tiles of ones and tiles of the letter apart; `put`, a number in place of the letter, in all boxes at once. State: the boxes built, the number put. Goals: a box as an expression, by its two counts and not by its writing; the letter; a box as a number; the key by one exact division. Key's scene: 5, x …, 50: 5 + x, 5 + 2x, 10 + 3x, 15 + 5x; 7. Fork's scene: 2x + 5 and x + 17: 12; 4 shows 13 and 21, 22 shows 49 and 39. Riddle's scene: 2, x, 2 + x, 2 + 2x = 12: 5. Counts to 100, no minus before a letter.
- **Сам:** a wall of numbers with one letter; "in 12 years" added to both.
- **Words:** "Name it x", "Add the two", "Put 7 for x", "the same amount" — «Назвать x», «Сложить две», «Подставить 7 вместо x», «одно и то же число».

### `solids`

- **Key, a box laid flat** — `views`. Scene `box`: three lengths, 1 to 15; two corners across. Moves `flat`, a pair of faces that share an edge unfolded, three pairs; `way`, the straight line over the fold. Each laying writes its two short sides and the number of their squares. State: the layings opened, the one chosen. Goals: a laying's square, the shortest way where its square is a square of a whole number, else which laying; exact whole numbers alone, no root written. Key's scene: 6, 5 and 3: 100, 106, 130: 10. Fork's scene: 15, 12 and 8: 625, 673, 793: 25; 29 and 35 are drawn along the edges. Riddle's scene: 3, 2 and 2: 25, 5.
- **A hole through a painted cube**, a debt row of grade 5, is not asked. The row stays.
- **Сам:** a building's six views, 3, 1, 1 and 1: 24, as the views stand today, added up; three dice in a row: 54.
- **Words:** "Lay two faces flat", "straight over the edge", "6 and 8" — «Развернуть две грани», «прямо через ребро», «6 и 8».

## The module

- **The briefs** live in `draft/lesson-6-<topic>/`, beside those of the younger grades: the brief in its `README.md`, its mockup in its `.dc.html` files.
- **The lesson** is `lessons/<topic>.yaml` of `modules/olympiad-tasks-6/`, its ID the topic's. Beside it stand `classes.yaml`, `memo.yaml` and, in `widgets/`, the bundle, its file and the handles of each kind the module's lessons use, from the one release of `widgets` that `modules` pins.
- **The title** in Russian has 22 characters at most.
- **The class.** `classes.yaml` of `olympiad-tasks-6` is the module's own catalog, a class for each lesson. A topic that carries on a topic of a younger grade keeps that lesson's class ID, for the dictionary of translations holds one name; its title, description and signals are grade 6's own, its techniques and traps from grade 6's catalogs. `games` and `pouring` keep grade 4's, for grade 5 had no such topic. The classes, «new» one that no younger grade has:

| Topic | Class | Topic | Class |
|---|---|---|---|
| `digits` | `count-tens-and-ones` | `symmetry` | `unfold-the-way` (new) |
| `primes-and-factors` | `split-into-factors` | `coordinates` | `close-both-lines` (new) |
| `remainders` | `count-what-is-left` | `colourings` | `paint-to-count` (new) |
| `clever-counting` | `count-the-clever-way` | `impossible` | `show-it-cannot-be` (new) |
| `below-zero` | `cancel-to-zero` (new) | `who-knows-what` | `hear-what-is-not-known` (new) |
| `angles` | `carry-the-angles` (new) | `where-to-start` | `start-at-the-narrowest` (new) |
| `area` | `count-the-squares` | `count-in-groups` | `pair-the-orders` (new) |
| `true-and-false` | `find-who-tells-the-truth` | `figure-counting` | `count-the-figures` |
| `weighings` | `follow-the-balances` | `chance` | `part-of-equal-cases` (new) |
| `pouring` | `pour-and-measure` | `sure-to-get` | `sure-whatever-comes` |
| `paths` | `follow-the-way` | `averages` | `level-the-amounts` |
| `enumeration` | `count-the-ways` | `percents` | `count-by-hundredths` |
| `name-the-unknown` | `give-it-a-letter` (new) | `chases` | `look-from-the-mover` (new) |
| `motion` | `close-the-gap` | `work-rate` | `work-together` |
| `into-a-product` | `make-a-rectangle` (new) | `decimals` | `count-the-equal-shares` (new) |
| `whole-only` | `squeeze-between-bounds` (new) | `circles` | `fill-the-hollow` (new) |
| `number-puzzles` | `fill-the-figure` | `wheels` | `add-up-the-arcs` (new) |
| `isosceles` | `sides-from-angles` (new) | `views` | `see-from-each-side` |
| `right-triangle` | `square-on-the-slant` (new) | `invariants` | `follow-the-gaps` (new) |
| `area-ratios` | `pass-the-area-on` (new) | `games` | `leave-a-bad-number` |

- **Сам** is four tasks of the module, as grade 5's: each written by hand as the twin of a task of the topic, its statement and numbers kept, its scene one of the lesson's kind, with the lesson's `class` and a `choice` slot whose `option_keys` map the kind solver's proof to each option; the task writes no key of its scene, which `modules`' gate proves. A task under «Off» has no twin. A twin whose scene the kind does not draw leaves its place to another task of the topic, not to a picture of its own.
- **A touch in Сам** stays as the younger grades have it, the debt row Д360: the answer is `app`'s buttons beside the sheet, and the widget's panel is the child's draft.
