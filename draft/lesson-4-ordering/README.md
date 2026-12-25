# The interactive lesson «Three lists at once», grade 4

A brief and a mockup for the interactive lesson of the course "Olympiad Maths", grade 4, on the topic `ordering` of `olympiad-tasks-4`, to be built as `lessons/ordering.yaml` of that module. Its row of the course's map is in [course/lessons-grade-4.md](../course/lessons-grade-4.md). Grade 3's lesson of who has what, [lesson-3-who-has-what/](../lesson-3-who-has-what/README.md), is its model, not its text: grade 3 gave every child a thing from each of two lists, and one clue with no name joined the two tables; grade 4 gives a third list, the child's place in the queue, and two clues with no name that share a thing — "The child with the owl wears the red cap", "The child in the red cap is third". Together they are a chain through all three tables: a child with another cap has no owl and is not third, so one cross becomes three, and when one child is left for the chain, that child gets all its ticks. The place is a list like the others, and what the pets tell answers a question about the places. The lesson keeps the shape of the younger ones, six stages on the sheet, and the rule of lessons: each step is deterministic, the child tapping cells, heads or an option, and the program drawing the marks and giving the verdict on the device at once, with no AI, at «Проверить» or, for a single choice, at the tap. The kind is `logic`, its tables, with the third list. Where the brief differs from the documents, the documents win until a task changes them.

What a lesson on the sheet is, which marks a tap puts, what a single choice is and what every widget kind must give a lesson are the decision log's; how a step's marks are judged is the format's check `marks`. This brief says what this lesson needs beyond them.

## The files

- `Main.dc.html` — the whole lesson, one component, with its props `device`, `ipad` or `phone`; `lang`, `en` (the default) or `ru`; and `at`, the place in the lesson it opens at: `riddle`, `riddle-picked`, `riddle-unsure`, `stages`, `key-1`, `key-1-hint`, `key-1-wrong`, `key-1-right`, `key-2`, `key-3` and `key-4`, each with `-hint`, `-trap`, `-missed` and `-right`, `key-5`, `key-5-hint`, `key-5-trap`, `key-5-right`, `fork`, `fork-hint`, `fork-trap`, `fork-one-clue`, `fork-1-right`, `fork-2`, `fork-2-hint`, `fork-2-wrong`, `fork-right`, `solo`, `solo-wrong`, `solo-right`, `recog`, `recog-wrong`, `recog-right`, `box`, `box-hint`, `box-trap`, `box-2`, `box-2-trap`, `box-right`, `box-card`, `end`, `end-adult`. The lesson's data in both languages — each step's check of marks as the module would write it, the fork's suppositions — are in the script after the template.
- Eight boards, each of which imports `Main` at one place: `Klyuch-lovushka-ru` (`key-2-trap`), `Razvilka-ru` (`fork-trap`), `Sam-ru` (`solo-wrong`), `Konec-vzroslyy-ru` (`end-adult`), on a phone `Phone-klyuch-ru` (`key-3-trap`) and `Phone-sam-ru` (`solo-wrong`), and in English `Klyuch` (`key-4-right`) and `Razvilka` (`fork-1-right`).
- The pictures and the beads of the colours are copied from the picture set of `widgets`, and the tables have the sizes the kind gives them. The pills «макет · …» and «нажать за ребёнка», which makes a step's marks wrong or right, are the mockup's.

English is the module's source, Russian what its translation gives: the lesson is «Три списка сразу», the technique «Составь таблицу». The Russian names no gender of the learner or the tutor.

## The lesson

About 15 minutes, six stages, three small scenes, each a queue: toys and scarves, pets and caps, toys and balls. The technique it gives is `make-a-table`, "Make a table": a list, a table, and what one table finds answers in the next. The class is `put-in-order`, its signs written again for grade 4. The traps are the topic's mistakes: `tables-not-joined`, the main one, `one-clue-only`, `ignored-condition`, `answered-other-question`.

| Stage | What the child does | How | What is checked | Kind | Evidence |
|---|---|---|---|---|---|
| 1 Загадка | guesses who has the kite | a tap on a name, or «Пока не знаю» | nothing | `logic`, three tables | none |
| 2 Ключ | five steps: the thing two clues share, one child's crosses along the chain, the chain given to one child, the pets that tell the places, the answer | a tap on a head, taps of ✓ and ✗, a tap on a name | steps 1 and 5 at the tap, 2–4 at «Проверить» | `logic`, three tables | none |
| 3 Развилка | chooses what "Eva is not first" tells about the mouse, sees in which table a wrong reading breaks, then taps the ball | a pick, then a tap on an option | both at the tap | `logic`, three tables | none |
| 4 Сам | four tasks of the topic | the pen in the tables, a tap for the answer | the answer, by the task's key | `logic`, two and three tables | the tasks' attempts |
| 5 Узнай | which task is like today's | a tap on a card | the card | `cards` | none |
| 6 Шкатулка | the riddle again: three columns, the name, why, the technique | taps of ✓ and ✗, a tap on a name, a pick | the marks, the name, the reason | `logic`, three tables | none |

### Ключ

"Ida, Jo and Kai stand in a queue. Each has one pet and one cap. The tables show the pets, the caps and the places. The child with the owl wears the red cap. The child in the red cap is third. Ida's cap is blue. Jo is not third. The cat is not Ida's. The child with the dog is not first. Who is first?" — «Ида, Джо и Кай стоят в очереди. У каждого один питомец и одна кепка. В таблицах — питомцы, кепки и места. Ребёнок с совой — в красной кепке. Ребёнок в красной кепке — третий. У Иды синяя кепка. Джо — не на третьем месте. Кошка не у Иды. Ребёнок с собакой — не первый. Кто первый?»

The scene `key`: `who` Ida, Jo, Kai; the first list the cat, the dog, the owl; the second red, blue, white; the third the places, cards 1, 2 and 3 with the IDs `first`, `second` and `third`; the clues the owl goes with red, red goes with third, Ida has blue, Jo has not third, Ida has not the cat, the dog never goes with first; the options the three names; the goal asks a child by a thing, `whose` of `first`, its key `box-jo`. One way fits: Ida the dog, blue, second; Jo the cat, white, first; Kai the owl, red, third. No clue can be dropped: without any one of them the kind's solver answers "It cannot be told".

| Step | Role | The child | Right | A wrong mark and the lesson's answer |
|---|---|---|---|---|
| 1 | Заметить | taps, at the heads of the tables, the thing that two of the three clues with no name share | `head:red`, a single choice; its ring stays and marks the chain | the owl: "The owl is in one of the three clues. What does it go with there?"; third place: "Third place is in two clues, but one of them names Jo. What does it go with in the other?"; the dog or first place: "The dog and first place are in one clue with no name, and in no other. Look at the other two."; the cat or blue: "That clue names Ida. Look only at the clues with no name."; white or second place: "No clue speaks of it." |
| 2 | Проба | Ida's row: fills the caps and carries the cross of the red one along the chain | ✓ Ida–blue; ✗ Ida–red, Ida–white, Ida–owl, Ida–third | ✓ Ida–owl, the trap `tables-not-joined`: "The child with the owl wears the red cap. And which cap is Ida's?"; ✓ Ida–third, and the cross of either left out, the same trap: "Ida's cap is not red. Which pet goes with the red cap? Carry the ✗ there.", and so for the place; ✓ on another cap: "A clue tells the colour of Ida's cap. Read it again."; ✗ Ida–cat, which is true: "True, a clue says so! That one comes later. Take this ✗ off for now: here only what goes with the red cap."; any other mark: "Nothing shows that yet. Here only what goes with the red cap." |
| 3 | Проба | Jo and Kai at the owl, the red cap and third place: the whole chain to one child | ✗ Jo–third, Jo–red, Jo–owl; ✓ Kai–third, Kai–red, Kai–owl | ✓ Jo–red or Jo–owl, or their crosses left out, the trap `tables-not-joined`: "The owl goes with the red cap, and the red cap with third place. Can that be Jo?"; a tick of Kai left out, the same trap: "A ✓ goes along the chain too. What goes with third place?"; ✓ Jo–third: "One clue speaks of Jo's place. Read it again."; ✗ for Kai: "Then nobody is third. Can that be?", and so for the cap and the owl |
| 4 | Вывод | Ida and Jo at the cat, the dog, first and second place: the pets, then the places | ✗ Ida–cat, Jo–dog, Ida–first, Jo–second; ✓ Ida–dog, Jo–cat, Ida–second, Jo–first | ✓ Ida–first or Jo–second, ✗ Ida–second, the trap `tables-not-joined`: "The child with the dog is not first. And who has the dog?"; ✗ Ida–first left out, the same trap: "Now it is known who has the dog. Which place is closed for that child?"; ✓ Ida–cat: "A clue says the cat is not Ida's. Read it again."; ✗ where the last cell stands: "Then nobody has the cat. Can that be?"; a cell left empty: "Look down the column of first place. Who is left?" |
| 5 | Запись | taps who is first, a single choice | `box-jo` | `box-ida`, the trap `answered-other-question`: "Ida has the dog, and that child is not first. Who is?"; `box-kai`: "Kai wears the red cap, and that child is third. Who is first?" |

Every wrong mark a tap can put has its own entry in the mockup's data; the table gives those that teach. Step 1 is a step of `loop` with `pick: one` on the nine heads, steps 2–4 are steps of `tick`, step 5 a step of `loop` on the options, and all of them are the check `marks`: the program keeps the marks, no step reads the widget's state, so no step needs a goal of its own; the scene's goal is the answer of step 5. The marks stay, and each step expects those before it. `tap_on` is Ida's nine cells in step 2, the six cells of Jo and Kai under the chain in step 3, the eight of Ida and Jo in step 4: the instruction names the same cells in words, so a child who goes on in thought is not told "not yet" for a true mark elsewhere, and no wrong tick is left to stand unsaid. Kai's and Jo's cells that nobody asks for stay empty. The options are hidden on steps 1–4 by the view's `hidden`, `["box"]`, and the tables stay in place when they come.

**Against the map.** The map's Key ended "the cat's child is first" and asked who has the cat, and then who is second. With that clue two others are not needed for the second question, the owl's and Jo's, and the clue about first place is not needed for the first one: the third table stood beside the thought. "The child with the dog is not first" and "Who is first?" keep the names, the things, the clues before it and every step, need all six clues, and make the last table the one that answers. The map's step 2 took Ida and Jo together; here Ida's row and the chain's columns are two steps, as each is a carry through three tables. Its step 1, the crosses at once, has before it the finding of the chain.

### Развилка

"Eva, Sam and Leo stand in a queue. Each has one toy and one ball. The tables show the toys, the balls and the places. The child with the mouse has the green ball. The child with the green ball is first. Eva is not first. Sam's ball is purple. The frog is not Eva's. What colour is the ball of the child with the fox?" — the toys the frog, the mouse, the fox, the balls orange, green, purple, the places. In every way that fits, Leo has the mouse, green and first, Sam purple, Eva the fox and orange; whether Eva or Sam is second cannot be told, and the question does not need it. No clue can be dropped.

The first scene, `fork`, has no goal, its options hidden, and four of the five clues: the one about the frog is left for the second, so that the right supposition does not show whose the fox is before the question asks it. On `fork` the lesson asks what "Eva is not first" tells about the mouse. Each option is the move `suppose` of one pair, laid faded:

1. "Nothing: it is about places, not toys. The mouse can be Eva's." — `{"suppose": {"pairs": {"eva": "mouse"}}}`, the trap `tables-not-joined`, each table read by itself: the faded ✓ stands in the toys, and second and third place in Eva's row are ringed, with "Nothing is left for Eva." under the places: "The mouse goes with the green ball, and the green ball with first place. So 2 and 3 fall away, and a clue closes 1 for Eva. No place is left for her!"
2. "The mouse is not Eva's. The balls show it is not Sam's either. It is Leo's." — `{"suppose": {"pairs": {"leo": "mouse"}}}`, right: five faded ticks stand, Leo's mouse, green and first, Sam purple, Eva orange, and nothing is ringed: "Yes! “Not first” went from the places to the balls and on to the toys. One clue is still waiting: the one about the frog."
3. "The mouse is not Eva's. So it is Sam's." — `{"suppose": {"pairs": {"sam": "mouse"}}}`, the trap `one-clue-only`: Sam–purple is ringed in the balls, with "Nothing is left for Sam." under them: "The mouse is not Eva's, true. But it goes with the green ball, and Sam's is purple: one clue is not enough."

Then the tables are clear again and the scene `fork_answer`, with all five clues, asks the task's question, a thing by a thing, a single choice of green, orange, purple and "We can't tell": `box-orange`; `box-untold`, the trap `tables-not-joined`: "Find who has the fox. Then carry that ✓ from the toys to the balls."; `box-purple`, the trap `ignored-condition`: "The purple ball is Sam's. Read the clue about the frog: which toy is left for Eva?"; `box-green`: "The green ball goes with the mouse. And who has the fox?"

The map's Fork named the traps and no scene. The kind's vector of it has a duck where the lesson has the mouse: the duck of the picture set is white, and at the 22 points of a phone's head only its beak and the water are seen.

### Загадка and Шкатулка

"Pia, Tom and Nils stand in a queue for the slide. Each has one toy and one scarf. The tables show the toys, the scarves and the places. The child with the kite wears the green scarf. The child in the green scarf is second. Pia is first. Tom's scarf is not green. Who has the kite?" — the toys a kite, a robot, a drum, the scarves green, yellow, white, the places; the options are Pia, Nils, Tom, the key `box-nils`. No clue names Nils. Four ways fit, and Nils has the kite in all of them. No clue can be dropped. The map's riddle asked who has not the owl, with two lists; the kind has no question of who has not, and it is Ключ's own second step, so the riddle is a chain of its own.

In Загадка a tap on a name is kept, with no verdict. Шкатулка is played on the same scene, two steps and a choice:

- **Three columns**, a step of `tick` on the nine cells of the kite, the green scarf and second place, the options hidden: ✗ Pia–second and ✗ Tom–green from the clues, both carried along the chain, Pia–green, Pia–kite, Tom–kite, Tom–second, and ✓ Nils–kite, Nils–green, Nils–second. ✓ for Pia at the kite or the scarf, for Tom at the kite or the place, or their crosses left out, is the trap `tables-not-joined`: "The kite goes with the green scarf, and the green scarf with second place. Can that be Pia?"
- **The name**, a single choice: `box-nils`; `box-pia`, the trap `tables-not-joined`: "Pia is first. And which place goes with the kite?"; `box-tom`, the same trap: "Tom's scarf is not green. And which scarf goes with the kite?" The praise says that whose the robot is cannot be told, and that nobody asked.
- **Why**, a fork of words after "Why Nils, and not Pia or Tom? Tell your grown-up — or choose the reason.": "No clue names Nils, so the kite is left for Nils.": "A name left out proves nothing. Which things go with the kite?"; "The kite, the green scarf and second place go together. Neither Pia nor Tom can have them.", right; "Tom's scarf is not green, and that is enough.": "That clue closes the kite for Tom alone. And what closes it for Pia?"; "My grown-up already knows why.", «Взрослый уже знает почему.», right too.

The card of `make-a-table` is the module's, and Ключ is its example: "The owl goes with the red cap, and the red cap with third place. Ida's cap is blue: so no owl, and not third." The mockup draws it by hand, the chain ringed at the heads.

### Сам

Four tasks of the class written on `logic`, each the twin of a pool task with an answer slot `choice`: its statement, options and their order, key, traps, techniques, leading question and leak phrases are that task's. None of the topic's five reference tasks fits the kind — two are round tables, one a line with friends between, one has floors that stand one just above another, one four children with neighbours —, so all four come from the pool.

| Task | Its twin | Difficulty | What it holds | Key |
|---|---|---|---|---|
| `ordering-logic-toy-wheels-race-gate` | `ordering-toy-wheels-race-gate` | 1 | two lists, the ride and the place at the finish, one clue that names no child | the tractor, third of five |
| `ordering-logic-toy-boats-ivo-sail` | `ordering-toy-boats-ivo-sail` | 2 | three lists, colour, picture and place; the shared thing is second place, once with a "not" | the fox, fourth of five |
| `ordering-logic-football-shoes-drinks` | `ordering-football-shoes-drinks` | 2 | three lists and no place: sport, drink and shoes; two clues with no name that share nothing, joined through the children | Lucia, fifth of five |
| `ordering-logic-trip-home-magnet-open` | `ordering-trip-home-magnet-open` | 3 | three lists; the shared thing is the green bag; two ways are left | "It cannot be told", fourth of five |

The four scenes were read and proved by the kind as it stands, with the same keys — in the last two with other pictures in the place of the three the set does not have, named below. "None of the three", "Nothing" and "Nobody" are the option `box-none`, "It cannot be told" is `box-untold`. On a phone the options of the first and the last take two rows, and the panel is 280 high.

All four have passed every gate of the pool. If one still leaves it, or its pictures do not come, its place wants a task of the same difficulty with three children, two or three lists of three, at most six clues of the kinds "has", "has not", "one of", "goes with" and "never goes with", things that are pictures of the set, beads or places, and a question from a child to a thing, a thing to a child or a thing to a thing; the key not fourth where the second and the last both keep theirs. The other tasks of the pool stay on the handwriting sheet with no twin: lines and round tables, "just before", "somewhere in front of", four children, ages and heights.

A leak phrase of the last task is "cannot be told", and the leak check of a lesson reads every line of it, the words of its scenes and the adult's card too. So no line of the lesson says it: in Развилка the option `box-untold` is "We can't tell", «Не узнать», and the adult's card says the same. Only the tasks of Сам say "It cannot be told".

The mockup draws the second place, `ordering-logic-toy-boats-ivo-sail`: its statement, options, words of a mistake, leading question and simpler case are the task's; the second hint and the praise are the mockup's own, and so is the Russian, until the topic's translation is there.

The lesson's own scenes repeat no story and no key of these tasks. Ida, Kai, Eva, Pia and Nils are also names in other tasks of the topic, none of them a twin here; the lists and the questions there are others.

### Узнай

Three cards of `cards`; the class is the third:

- "Of 20 children, 12 swim, 9 sing and 5 do both. How many do neither?" — "From the middle out": "That one asks how many are in two circles.";
- "Each of three children says two sentences: one true, one false. Who has the medal?" — "One true, one false": "There one sentence of each child is not true. Today every clue is true.";
- "Three children each have a cake, a drink and a table. The honey cake goes with milk. Milk is on table 2. Whose is table 1?" — the class; it is only recognized, not solved.

The map would have two cards of the class among four; a single choice is judged at one tap, so one card is right, as in the lessons already out. The right tap shows the signs of the class: the same children and several lists, one thing of each; a place, a table or a day is a list too; two clues with no name share a thing, the milk; who is first? · what goes with the …?

## The mechanics

- **The layout** is the kind's. The names stand once, at the left; the three tables stand side by side on a phone too, and a child's row is one line through all three, so a cross is carried along the row, never up and down the sheet. On a phone names 44 wide, cells 26 by 40, 6 between the tables, in a panel of 298; on an iPad names 100, cells 51 by 52, 18 between, in 630. A cell of 26 is over the 24 a target needs, and why there are no more than three children. The panel is 240 high on a phone and 298 on an iPad with the options, 12 more for the supposition's line.
- **The parts**: a cell `cell:ida:owl`, `cell:ida:red` or `cell:ida:third`, a head `head:red`, a row `row:ida` through the three tables, a column `col:third`, the options `box` and `box-jo`. An ID is used once in the three lists.
- **The places** are cards with their numbers, 1, 2 and 3; the words of the statement say "first", "second", "third".
- **The scarves, caps, balls and cups** are told by their colour alone, a bead at the head of the column with its mark, so a colour is never told by colour only; the white bead has an edge.
- **The program's marks** are the younger lessons': ✓ green, ✗ red, an orange ring in a cell with a wrong mark, a green ring round a head or an option; the fork's faded ticks, the red rings and the words under a table are the widget's own.
- **Hints** before a verdict ask a question and show a part, never the answer: the riddle `col:kite`; Ключ — step 1 words alone, step 2 `row:ida`, step 3 `col:third`, step 4 `row:ida`, step 5 `col:first` —; Развилка `row:eva` twice; Шкатулка `row:pia`, then `col:kite`. The third wrong try calls the grown-up.
- **The phone.** Statement and tables do not fit the sheet together: the sheet opens at the statement where the text is new, with the heads of the tables in sight for step 1 of Ключ, but for Загадка, which opens at its options, and goes to the tables on a step that taps cells. The three nameless clues stand in sight above the tables on every step of Ключ. The statement says "The tables show the pets, the caps and the places" in place of three lists of words.

## What this lesson needs that is not there yet

- **Of the kind, nothing for Загадка, Ключ, Развилка and Шкатулка**: the solver of `logic` as it stands proves the keys above, that no clue can be dropped, and what each supposition of Развилка lays and rings.
- **The lesson's scenes among the kind's vectors**: `ordering-4-key` takes the clue "the dog never goes with first" and the question "who is first" in place of "the cat goes with first" and "who has the cat"; `ordering-4-key-second` has no place in the lesson and goes; `ordering-4-fork` takes the mouse in place of the duck; `ordering-4-riddle` and `ordering-4-fork-answer` are new.
- **Three pictures of the set for Сам**: a train, for `ordering-trip-home-magnet-open`; a hockey stick and a glass of water, for `ordering-football-shoes-drinks`. Without them the two places want other tasks, of the kind described there. A list of words, the debt row Д115 `widgets`, would hold them too, but a phone's column of 26 has no room for a word.
- **The pool of the topic, merged**: whoever writes the twins takes their texts, options and the Russian from the pool as it then stands, and checks them against the lesson's scenes once more.
- **The titles in Узнай.** The answers name the lessons of `attributes` and `true-and-false` by the titles of their briefs, «Три круга от середины» and «Одна правда из двух» in Russian; whoever writes this lesson takes them from the two lessons as they then stand.
- **The class** `put-in-order` of grade 4 is written with the lesson, its signs above.
- **A touch in Сам**, the debt row Д360: in a task whose answer is `choice`, `app` gives a touch on the sheet to the pen, not to the widget, so the child writes ✓ and ✗ by hand.

## Where the work falls

- `widgets`: the vectors and the three pictures.
- `modules`: `lessons/ordering.yaml`, the class, the four twins, the Russian.
- `app`: Д360, for every kind but `cells`, and not for this lesson alone.

## The adult's card

- **Today's idea**: each child has one thing from each of three lists: a pet, a cap and a place in the queue. Two clues name no child but share a thing: "The child with the owl wears the red cap" and "The child in the red cap is third". So the owl, the red cap and third place are one chain. Who has another cap has no owl and is not third: one cross becomes three. And when one child is left for the chain, that child gets all three ticks.
- **Draw it**: three tables side by side with the same names: the pets, the caps, the places. Ring the chain at their heads. Then carry every cross and every tick along it, from table to table.
- **Spot such a task**: the same children and two or three lists, one thing of each for every child; a place in a queue, a day or a floor is a list like any other; clues that name no child and share a thing: "the honey cake goes with milk", "milk is on table 2".
- **Ask, don't tell**: "Which clues name no child? What do they share?", "This cap is not Ida's. What else is not Ida's, then?", "You put a tick. Which table can it go on to?", "Do we need this empty cell for the question?"
- **Mistakes and what to say**: solves each table by itself and says "We can't tell" — "Which clue speaks to two tables at once?"; stops at one clue — "That closes it for one child. What about the others?"; drops a "not" — "Read this clue again. Is it a tick or a cross?"; names the child of another place — "Which place does the question ask about?"
- **Please don't**: fill a table for the child; point at the thing the clues share; say the answer.
- **A game, five minutes, no screen**: three people each take one spoon, fork or cup, one napkin of their own colour and one place at the table: 1, 2 or 3. One more person looks away, then hears clues, two of them with no name: "The cup is with the red napkin." "The red napkin is at place 2." Who has the cup? Then change over.
- **How to praise**: the way, not the answer — "You carried one cross through three tables. That is how a chain of clues works."
