# The interactive lesson «Who has what», grade 3

A brief and a mockup for the interactive lesson of the course "Olympiad Maths", grade 3, on the topic `who-has-what` of `olympiad-tasks-3`. Grade 2's lesson of the topic, [lesson-2-who-has-what/](../lesson-2-who-has-what/README.md), is its model, not its text: grade 2 filled one table of four by four, with a "no" hidden in a word; grade 3 gives every child two things, from two lists, so two tables stand side by side with the names once, and one clue names no child — "The turtle lives in the green house." It joins the tables: a child with another house has no turtle, a child with another pet does not live there, and the tick found in one table is carried into the other. The lesson keeps the shape of the younger ones, six stages on the sheet, and the rule of lessons: each step is deterministic, the child tapping cells or an option, and the program drawing the marks and giving the verdict on the device at once, with no AI, at «Проверить» or, for a single choice, at the tap. The kind is `logic`, its table, with the second list the map of grade 3's lessons asks of it. Where the brief differs from the documents, the documents win until a task changes them.

What a lesson on the sheet is, which marks a tap puts, what a single choice is and what every widget kind must give a lesson are the decision log's; how a step's marks are judged is the format's check `marks`. This brief says what this lesson needs beyond them.

## The files

- `Main.dc.html` — the whole lesson, one component, with its props `device`, `ipad` or `phone`; `lang`, `en` (the default) or `ru`; and `at`, the place in the lesson it opens at: `riddle`, `riddle-picked`, `riddle-unsure`, `stages`, `key-1`, `key-1-hint`, `key-1-wrong`, `key-1-right`, `key-2`, `key-2-hint`, `key-2-wrong`, `key-2-missed`, `key-2-right`, `key-3`, `key-3-hint`, `key-3-trap`, `key-3-missed`, `key-3-right`, `key-4`, `key-4-hint`, `key-4-trap`, `key-4-right`, `key-5`, `key-5-hint`, `key-5-trap`, `key-5-right`, `fork`, `fork-hint`, `fork-trap`, `fork-one-clue`, `fork-1-right`, `fork-2`, `fork-2-wrong`, `fork-right`, `solo`, `solo-wrong`, `solo-right`, `recog`, `recog-wrong`, `recog-right`, `box`, `box-trap`, `box-2`, `box-2-trap`, `box-right`, `box-card`, `end`, `end-adult`. The lesson's data in both languages — each step's check of marks as the module would write it, the fork's suppositions — are in the script after the template.
- Eight boards, each of which imports `Main` at one place: `Klyuch-lovushka-ru` (`key-3-trap`), `Razvilka-ru` (`fork-trap`), `Sam-ru` (`solo-wrong`), `Konec-vzroslyy-ru` (`end-adult`), on a phone `Phone-klyuch-ru` (`key-4-trap`) and `Phone-sam-ru` (`solo-wrong`), and in English `Klyuch` (`key-4-right`) and `Razvilka` (`fork-1-right`).
- The pictures and the beads of the colours are copied from the picture set of `widgets`. The pill «макет · виджет «Логика» · MCP» and «нажать за ребёнка», which makes a step's marks wrong or right, are the mockup's.

English is the module's source, Russian what its translation gives: the class is «У кого что», the technique «Составь таблицу». The Russian names no gender of the learner or the tutor.

## The lesson

About 15 minutes, six stages, three small scenes: pets and houses, stickers and notebooks, balls and caps. The technique it gives is `make-a-table`, "Make a table": two lists, two tables, and the clue that goes from one to the other. The class is `match-by-clues`, its signs written again for grade 3. The traps are the topic's mistakes: `tables-not-joined`, the main one, `one-clue-only`, `ignored-condition`, `answered-other-question`.

| Stage | What the child does | How | What is checked | Kind | Evidence |
|---|---|---|---|---|---|
| 1 Загадка | guesses who has the red cap | a tap on a name, or «Пока не знаю» | nothing | `logic`, two tables | none |
| 2 Ключ | five steps: the clue with no name, the clues about children, that clue carried into both tables, the tick carried back, the answer | a pick in the tutor's panel, taps of ✓ and ✗, a tap on a pet | steps 1 and 5 at the tap, 2–4 at «Проверить» | `logic`, two tables | none |
| 3 Развилка | chooses what the clue about the star tells of Sara, sees in which table a wrong reading breaks, then taps the sticker | a pick, then a tap on an option | both at the tap | `logic`, two tables | none |
| 4 Сам | four tasks of the topic; the mockup shows the second, the fruit | the pen in the tables, a tap for the answer | the answer, by the task's key | `logic`, two tables | the tasks' attempts |
| 5 Узнай | which task is like today's | a tap on a card | the card | `cards` | none |
| 6 Шкатулка | the riddle again: two columns, the name, why, the technique | taps of ✓ and ✗, a tap on a name, a pick | the marks, the name, the reason | `logic`, two tables | none |

### Ключ

"Rita, Lukas and Omid each have one pet and one house. The tables show the pets and the colours of the houses. Rita lives in the yellow house. The turtle lives in the green house. Lukas has the cat. Which pet lives in the white house?" — «У Риты, Лукаса и Омида по одному питомцу и по одному домику. В таблицах — питомцы и цвета домиков. Рита живёт в жёлтом домике. Черепаха живёт в зелёном домике. У Лукаса кошка. Какой питомец живёт в белом домике?»

The scene `key`: `who` Rita, Lukas, Omid; the first list the parrot, the cat, the turtle; the second green, yellow, white; the clues Rita has yellow, the turtle goes with green, Lukas has the cat; the options the three pets; the goal asks a pet by a house, its key `box-cat`. One way fits: Rita the parrot and yellow, Lukas the cat and white, Omid the turtle and green. No clue can be dropped.

| Step | Role | The child | Right | A wrong mark and the lesson's answer |
|---|---|---|---|---|
| 1 | Заметить | taps, of the three clues in the tutor's panel, the one that names no child | "The turtle lives in the green house." | either other: "This clue names a child, Rita. It goes straight into the houses. Which clue names no child?", and so for Lukas and the pets |
| 2 | Проба | puts in the two clues about children and closes the row and the column of each ✓ | ✓ Rita–yellow, ✓ Lukas–cat; ✗ Rita–green, Rita–white, Lukas–yellow, Omid–yellow, Lukas–parrot, Lukas–turtle, Rita–cat, Omid–cat | a tick left out, the trap `one-clue-only`: "One clue tells which pet Lukas has. Where is its tick?"; a tick beside the right one: "The clue gives Lukas another pet. Read it again."; ✗ for a "yes": "That clue says “yes”. Which mark means “yes”?"; a second tick in a taken column: "There is one cat, and Lukas has it."; ✗ Rita–turtle or Lukas–green, which is true: "True! That is the next step. Take this ✗ off for now: first the two clues about children."; a row or a column left open: "The cat is taken. Look down its column." |
| 3 | Проба | carries the clue with no name into both tables: crosses out who cannot have the turtle and who cannot live in the green house | ✗ Rita–turtle, ✗ Lukas–green | ✓ Rita–turtle, the trap `tables-not-joined`: "Rita lives in the yellow house. And in which house does the turtle live?"; ✓ Lukas–green, the same trap: "The turtle lives in the green house. And which pet does Lukas have?"; one left out, the same trap: "Rita's house is yellow. Carry that into the pets: can the turtle be Rita's?"; ✗ Omid–turtle or Omid–green: "Then nobody has the turtle. Can that be?"; ✓ there: "True, and it comes next. First show why: cross out who cannot have them."; any other: "This clue speaks of the turtle and the green house alone. Look at those two columns." |
| 4 | Вывод | puts ✓ where one cell is left, carries it into the other table and fills both | ✓ Omid–turtle, Omid–green, Rita–parrot, Lukas–white; ✗ Omid–parrot, Omid–white | ✓ Omid–white, or ✗ or nothing at Omid–green, the trap `tables-not-joined`: "The turtle lives in the green house. And who has the turtle?" — with the tick of the turtle put and Omid–green left empty, "The turtle is Omid's. Carry that tick: in which house does the turtle live?" —; ✓ Omid–parrot: "Look down the turtle's column first. Who is left for it?"; ✗ where the last cell stands: "Then Rita has no pet. Can that be?"; a cell left empty: "Look at Rita's row in the pets. Which pet is left?" |
| 5 | Запись | taps the pet of the white house, a single choice | `box-cat` | `box-turtle`, the trap `answered-other-question`: "The turtle lives in the green house. Whose is the white one?"; `box-parrot`: "The parrot is Rita's, and Rita's house is yellow. Whose is the white one?" |

Step 1 is a fork of words with no move, not a mark on the statement: three whole sentences are the options, and a tap chooses one. Steps 2–4 are steps of `tick`, and the marks stay: step 2 takes taps on all eighteen cells, step 3 on the eight still open, step 4 on the last six. `tap_on` is every open cell, so it never shows where the marks go. The first entry of `wrong` that matches speaks; entries for a wrong mark stand before those for a missing one. Step 4 is everything that follows, not the first tick alone: a child who goes on would else get "not yet" for a true mark. The options are hidden on steps 1–4 by the view's `hidden`, `["box"]`, and the tables stay in place when they come.

### Развилка

"Sara, Arjun and Tess each put one sticker on one notebook. The tables show the stickers and the colours of the notebooks. The star is not on the green notebook. Sara's notebook is green. Arjun has the moon. Arjun's notebook is not purple. Which sticker is on the purple notebook?" — the stickers the sun, the moon, the star, the notebooks orange, green, purple. The clue with no name is a "never with". One way fits: Sara the sun and green, Arjun the moon and orange, Tess the star and purple. No clue can be dropped.

The first scene, `fork`, has no goal, its options hidden, and three of the four clues: the one about Arjun's notebook is left for the second, so that the right supposition does not show the purple notebook before the question asks it. On `fork` the lesson asks what the clue about the star tells about Sara. Each option is the move `suppose` of one pair, laid faded:

1. "Nothing: Sara is not named in it. The star can be Sara's." — `{"suppose": {"pairs": {"sara": "star"}}}`, the trap `tables-not-joined`: the faded ✓ stands in the stickers, and the place that breaks, Sara–green, is ringed in the notebooks, with "Nothing is left for Sara." under that table: "Look at the notebooks: Sara's is green, and the star is not on the green one. The clue names no child, but it speaks of Sara too."
2. "The star is not Sara's. So the moon is Sara's." — `{"suppose": {"pairs": {"sara": "moon"}}}`, the trap `one-clue-only`, the faded ✓ of Arjun's clue, Arjun–moon, ringed: "The star is not Sara's, true. But Arjun has the moon: one clue is not enough."
3. "The star is not Sara's. The moon is Arjun's, so the sun is Sara's." — `{"suppose": {"pairs": {"sara": "sun"}}}`, right: four ticks follow — Sara the sun and green, Arjun the moon, Tess the star —, nothing is ringed, and whose the orange and the purple notebooks are stays open: "Yes! The clue went from the notebooks into the stickers. One clue is still waiting: the one about Arjun's notebook."

Then the tables are clear again and `fork-answer`, with all four clues, asks the task's question, a single choice: `box-star`; `box-moon`, the trap `ignored-condition`: "The moon is Arjun's. Read the clue about Arjun's notebook again."; `box-sun`: "The sun is Sara's. What colour is Sara's notebook?"

### Загадка and Шкатулка

"Malik, Priya and Bruno each have one ball and one cap. The tables show the balls and the colours of the caps. The child with the football has the red cap. Priya's cap is not red. Bruno does not have the football. Who has the red cap?" — the balls a football, a basketball, a tennis ball, the caps red, green, white; the options are the names, the key `box-malik`. No clue names Malik. Four ways fit, and Malik has the red cap in all of them: the other cells cannot be told, and the question does not need them. No clue can be dropped.

In Загадка a tap on a name is kept, with no verdict. Шкатулка is two steps and a choice:

- **Two columns**, a step of `tick` on the six cells of the football and of the red cap, the options hidden: ✗ Priya–red, Bruno–football, then the two carried across, Priya–football, Bruno–red, and ✓ Malik–football, Malik–red. ✓ Priya–football or Bruno–red, or either left empty, is the trap `tables-not-joined`: "The child with the football has the red cap. Can that be Priya?"
- **The name**, a single choice: `box-malik`; `box-bruno`, the trap `tables-not-joined`: "The red cap goes with the football. Does Bruno have it?"; `box-priya`: "Read the clue about Priya's cap again."
- **Why**, a fork of words: "No clue names Malik, so the red cap is Malik's.": "A name left out proves nothing. Which clue speaks of a ball and a cap at once?"; "The football goes with the red cap. Neither Priya nor Bruno can have them.", right; "Priya and Bruno don't like red.": "No clue says what they like. Which clue led you from the balls to the caps?"; "My grown-up knows why.", «Взрослый уже знает почему.», right too.

The card of `make-a-table` has the two tables of Ключ drawn by hand, the turtle and the green house ringed together, one arrow for the cross carried to the pets and one for the tick carried to the houses.

### Сам

Four tasks of the class written on `logic`, each the twin of a pool task with an answer slot `choice`: its statement, options and their order, key, traps, techniques, leading question and leak phrases are that task's. The key stands first, second, third and fifth.

| Task | Its twin | Difficulty | What it holds | Key |
|---|---|---|---|---|
| `who-has-what-logic-park-toy-bags` | `who-has-what-park-toy-bags` | 1 | three children, one clue that joins | the kite |
| `who-has-what-logic-fruit-green-bowl`, in the mockup | `who-has-what-fruit-green-bowl` | 2 | one "no"; the fruit of a bowl; whose it is cannot be told | the banana |
| `who-has-what-logic-cherry-cake-candle` | `who-has-what-cherry-cake-candle` | 3 | "goes with" and "never with", two "no" of children | Mina |
| `who-has-what-logic-book-about-horses` | `who-has-what-book-about-horses` | 4 | four children, an "or" on the second list | "It cannot be told" |

The heads of a table hold no words, so the cakes are the pictures `honey`, `lemon` and `cherry`, the books `horse`, `ship`, `star` and `bee`, each with its name, "the honey cake", "the book about horses". "Nothing", "No fruit" and "Nobody" are the option `box-none`, "It cannot be told" is `box-untold`. The beach bucket of the pool stays out, as the picture set has no feather and no cork, and so do the creatures told by their signs, which the map leaves out. The lesson's own scenes repeat no task, reference or worked example of the topic, and take no name from its tasks.

### Узнай

Three cards of `cards`; the class is the second:

- "Ella is ahead of Kenji in a queue. Yuki is right behind Kenji. Who is last?" — "Order from clues";
- "Each of three children has one fruit and one cup. The child with the pear has the red cup. Who has the green cup?" — the class; it is only recognized, not solved;
- "One of three children has the ball. Only one of them tells the truth. Who has the ball?" — "True and false".

The right tap shows the signs of the class: the same children and two lists, one thing of each; a clue with no name, the pear goes with the red cup; clues has · has not · does not go with; who has the …? · what goes with the …?

## The mechanics

- **The layout.** The names stand once, at the left; the two tables stand side by side, and a child's row is one line through both. This holds on a phone too: names 50 wide, cells 39 by 40, 8 between the tables, in a panel of 298; on an iPad names 100, cells 80 by 52, 18 between, in 630. Four children on a phone give cells of about 29 by 40, over the 24 a target needs. One table under the other was rejected: the names would stand twice, the panel would be taller than the sheet in sight, and the row that carries a clue would be broken in two.
- **The parts**: a cell `cell:rita:turtle` or `cell:rita:yellow`, a row `row:rita` through both tables, a column `col:turtle` or `col:white`, the options `box` and `box-cat`. An ID is used once in the two lists.
- **The houses, notebooks and caps** are told by their colour alone, a bead at the head of the column with its mark, so a colour is never told by colour only. The lesson's own scenes keep clear of blue, whose bead has a mark like ✗.
- **The program's marks** are the younger lessons': ✓ green, ✗ red, an orange ring in a cell with a wrong mark, a green ring round an option; the fork's faded ticks and broken red ring are the widget's own.
- **Hints** before a verdict ask a question and show a part, never the answer: the riddle `col:red`; Ключ — step 1 words alone, steps 2 and 3 `row:rita`, step 4 `col:turtle`, step 5 `col:white` —; Развилка `row:sara`, then `row:arjun`; Шкатулка `row:priya`, then `col:red`. The third wrong try calls the grown-up. On a phone the hint of a step whose options stand in the tutor's panel shows the panel from its top, as the hint stands above them.
- **The options**: a name takes 84 of the panel on a phone and 104 on an iPad, so that three names do not stand crowded; on a phone the words of an option, "It cannot be told", take two lines and leave each picture 32 and more.
- **The phone.** Statement and tables do not fit the sheet together: the sheet opens at the statement where the text is new, but for Загадка, which opens at its options, and goes to the tables on a step that taps them. The statement says "The tables show the pets and the colours of the houses" in place of two lists of words, which made it longer on a phone.

## What this lesson needs that is not there yet

The map of grade 3's lessons gives `logic` the second list with its table, the clues between two things, "goes with" and "never with", a goal from list to list, and `suppose` of one pair with the place that breaks ringed in the other table. The lesson needs these as well:

1. **A goal that asks a child by a thing of the second list**, "Who has the red cap?", with the names among the options: Загадка and Шкатулка.
2. **The clues of a child on the second list**: `has`, `not` and `one-of` for a colour, as for the first list.
3. **The names once, and a row through both tables**: `row:rita` highlighted as one part; `col:` and `cell:` for either list, the IDs unique across the two.
4. **The supposition's drawing**: in the ringed cell the faded tick that a clue tells, Sara–green or Arjun–moon; the line "Nothing is left for Sara." under the table where the story breaks; with the right pair, only the ticks that follow, in both tables, the cells the clues leave open empty.
5. **`hidden` `["box"]`, `box-none` and `box-untold`** on a scene of two tables, `box-none` with the word of the task when the goal asks for a thing.
6. **Another mark for blue at the head of a table.** The blue bead has a white ✗-like cross, which reads as a mark of the table; all four tasks of Сам have a blue column.
7. **The vectors**: `who-has-what-3-riddle`, `-key`, `-fork` with its three clues and three suppositions, `-fork-answer`, and the four of Сам. The answers above are checked by a search over all the ways, not by the kind, which has no second list yet.
8. **A touch in Сам**, the debt row Д360: a touch on a table goes to the pen there, so the child writes ✓ and ✗ by hand.

Nothing new in the format, `api`, `tutor`, `canvas` or `app`.

## Where the work falls

`widgets` gives the second list of `logic` and points 1–7; `modules` the lesson `lessons/who-has-what.yaml` of `olympiad-tasks-3`, the four twins of Сам and the Russian translation. `spec` has nothing beyond this brief and its mockup.

## The adult's card

- **Today's idea**: each child has one thing from each of two lists: a pet and a house. One clue names no child: "The turtle lives in the green house." It joins the two tables. Whoever has another house has no turtle, and whoever has another pet does not live in the green house. When one child is left for the turtle, that child gets the green house too.
- **Draw it**: two tables side by side with the same names: pets in one, houses in the other. First the clues about children. Then ring the two halves of the clue with no name and carry it across: a cross into the pets, a tick into the houses.
- **Spot such a task**: the same children and two lists, one thing of each for every child; a clue that names no child, "the pear is in the red bowl"; a question from list to list, "which pet lives in the white house?"
- **Ask, don't tell**: "Which clue names no child?", "This child has another house. What does that tell about the pets?", "In which row or column is one cell left?", "What does this tick tell the other table?"
- **Mistakes and what to say**: fills each table by itself and gets stuck — "Which clue speaks to both tables?"; answers from one clue — "Which clues have you not used yet?"; drops a "not" — "Read this clue again. Is it a tick or a cross?"; names the pet of another house — "Which house does the question ask about?"; thinks that an empty cell means a mistake — "Do we need it for this question?"
- **Please don't**: fill a table for the child; point at the clue with no name; say the answer.
- **A game, five minutes, no screen**: three people each hide one spoon, fork or cup, and each picks one colour of napkin. Give clues in turn, one of them with no name: "The cup is under the red napkin." Who has what? Then the child makes up the clues.
- **How to praise**: the way, not the answer — "You carried the clue from one table into the other. That is how two tables work."
