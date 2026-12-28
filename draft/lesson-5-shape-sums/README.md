# The interactive lesson «One of each», grade 5

A brief and a mockup for an interactive lesson of the course "Olympiad Maths", grade 5: the topic `shape-sums` of `olympiad-tasks-5`. It follows grade 4's lesson of the topic, [lesson-4-shape-sums/](../lesson-4-shape-sums/README.md), in its shape — six stages on the sheet, every complex component one panel of a standard widget kind — and by the rule of lessons: each step is deterministic, the child tapping rows, a button, a number, a card or an option, and the program drawing the marks and giving the verdict on the device at once, with no AI; the pen draws on the sheet, and no stroke is read. Grade 3's lesson added three rows of pairs and took half; grade 4's took one row off another. This one takes grade 5's step: letters stand for the numbers, no row tells one of them, and the sum of all the rows is shared by how often each letter stands in it, which is neither always 2 nor the number of rows. It stands on the kind `balance`, in its rows beside a box, with the place of a new row that shares by itself, `"join": "share"`. Where it differs from the documents, the documents win until a task changes them.

What a lesson on the sheet is, in any kind, is the decision log's entry on the lesson on the sheet; what every widget kind must give a lesson is the entry on `widgets`; how a step's marks are put and judged is the format's check `marks`. This brief says what this lesson asks beyond them. Where the mockup differs from this brief, the brief wins. Which topic of grade 5 stands on which kind, and what each lesson waits on, is [the map of the lessons of grade 5](../course/lessons-grade-5.md).

## The files

- `Main.dc.html` — the whole lesson, one component, with its props `device`, `ipad` or `phone`; `lang`, `en`, the default, or `ru`; and `at`, the place in the lesson it opens at: `riddle`, `riddle-picked`, `stages`; `key-1` to `key-5`, each also with `-hint`, `-wrong` and `-right`, and `key-2-trap`; `fork`, `fork-hint`, `fork-trap`, `fork-wrong`, `fork-right`, `fork-2`, `fork-2-hint`, `fork-2-trap`, `fork-2-right`; `solo`, `solo-wrong`, `solo-right`; `recog`, `recog-wrong`, `recog-right`; `box`, `box-wrong`, `box-2`, `box-2-trap`, `box-right`, `box-card`; `end`, `end-stages`, `end-adult`. The lesson's words and the interface's labels follow `lang`: the English are the module's, the Russian what the module's translation would give. Its template is in `<x-dc>`; the scenes, each step's check, the panel laid by the kind's sizes and the class `Component` are in the script after it.
- The other `.dc.html` files — eight boards, each `Main` at one place. In Russian, on an iPad: `Klyuch-lovushka` (`key-2-trap`), `Razvilka` (`fork-trap`), `Sam` (`solo-wrong`), `Konec-vzroslyy` (`end-adult`); at 390 × 844: `Phone-klyuch` (`key-4-wrong`) and `Phone-sam` (`solo`). In English, on an iPad: `En-klyuch` (`key-3`) and `En-razvilka` (`fork-right`).
- A text this brief does not quote is in the mockup, in both languages, for the module's lesson to take; its file may word it otherwise and then wins. The task shown in Сам is the topic's own, a reference task, its Russian the mockup's until the topic is translated; the first hint is the task's leading question, the other two are the mockup's. The pictures of the pencil and the notebook are stand-ins; `balance` draws its own.
- In the mockup a mouse is both the pen and the finger: a press that stays put over a part that takes a tap now is a tap, anything else a stroke. «нажать за ребёнка» plays a step wrong or right. On a phone the tutor's panel shows its last words alone, a hint or a verdict in place of the step's line, as `app` does.

## The lesson

About 15 minutes, six stages, with a small story: Vera hid a number behind each letter. Its title is "One of each", «Каждого по одному», 18 characters: what the sharing leaves in the new row. The technique it gives is `add-all-pairs`, "Add all the pairs", «Сложи все пары», which grade 3's lesson gave for a sum of pairs and a half; grade 5's words for it are below. Its tasks are of the module's class `shapes-stand-for-numbers`, whose title in grade 5 is proposed as "Things and letters for numbers", «Вещи и буквы вместо чисел». The class's signals: several equalities, none tells one thing alone · each thing stands in them equally often · what are all together, or one of them?

The letters are x, y, z and k, set in italics as a book prints them. The statement says each time what they are: "Same letter, same number.", «Одинаковые буквы — одно число.»

The traps are the topic's mistakes. The one the lesson turns on is `parts-miscounted`, sharing by a number the child sees instead of the number of times each thing stands in the sum: by the 4 rows in Ключ, by the 2 rows in Развилка. `stopped-early` is the trap of Развилка's second step, and `pairs-not-halved`, the sum given unshared, that of Шкатулка's. Only what the lesson flags as a trap turns the chip «Ловушка» on; every other wrong tap or state gets its words alone.

| Stage | What the child does | How | What is checked | Kind | Evidence |
|---|---|---|---|---|---|
| 1 Загадка | guesses what x + y is | a tap on a number among the options, or «Пока не знаю» | nothing | `balance` | none |
| 2 Ключ | five steps: adds all the rows, says how often each letter stands in the sum, shares, takes one row off, finds a letter alone | taps on the rows; a pick in the tutor's panel; a tap on the button "Share"; a tap on a row; a single choice of a number | steps 1, 3 and 4, what the new row holds, at «Проверить»; steps 2 and 5 at the tap | `balance` | none |
| 3 Развилка | says by what the sum of two rows is shared; then what one thing costs | a pick in the tutor's panel that plays its move, then a tap on a number | the pick, then the number at the tap | `balance` | none |
| 4 Сам | four tasks of the topic; the mockup shows the first | the pen, for the child's own work, and a tap for the answer | the answer, by the task's key | `balance` | the tasks' attempts |
| 5 Узнай | which two of four tasks are of today's class, without solving them | a ring on each card, then «Проверить» | the two rings | `cards` | none |
| 6 Шкатулка | the riddle's rows again: adds both, taps the number of x + y, says why, keeps the trick | the widget's taps, a single choice, an option | the new row at «Проверить», the number and the option at the tap | `balance` | none |

**The new row** stands under the task's rows and above the "?" row, empty at first, with the kind's words "the added rows go here", «сюда складываются ряды». A row tapped goes into it, a second tap takes it out. The widget gathers the letters by kind and adds the totals; what the child decides is which rows go in. "Share", «Поделить», shares the new row by how often each letter stands in it, once that is the same for all; it writes no number, so the number stays the child's question of step 2. From a shared row a tap on a task's row takes that row off, and a second tap gives it back. A row that is in wears its number on violet, a row taken off in a violet ring.

**Ключ**, "Same letter, same number. What is x + y + z + k?" — row 1: x + y + z = 60; row 2: y + z + k = 66; row 3: z + k + x = 72; row 4: k + x + y = 54; row 5, the "?". All four rows make 252, one of each letter 84; x = 18, y = 12, z = 30, k = 24. Three scenes with the same four rows, so that the "?" row always asks what the step asks: `key`, the "?" of x + y + z + k, steps 1 to 3; `key-k`, "k = ?", step 4; `key-x`, "x = ?", step 5.

| Step | Role | The child | Right | A wrong tap or state and the lesson's answer |
|---|---|---|---|---|
| 1 | Заметить | "No row tells one letter alone. So add all the rows: tap them one by one." The moves `{"join":1}` to `{"join":4}`, in any order | the state `{"rows":[1,2,3,4],"off":[],"shared":1}`, a goal of the step's own, `joined` 3 of each letter. "All four rows are in the new row. Together they make 252." | nothing in the new row, the state the step opened with: «Лист пуст», no mistake counted, "Tap the rows one after another. Each goes into the new row."; one row left out: "Row 3 is not in yet. Tap it too.", with that row's number; two or three left out: "Some rows are not in yet. Add all four." |
| 2 | Заметить | "Look at the new row. How many times does each letter stand there?" A pick of three in the tutor's panel | "3 times": "Yes: every letter stands in three rows of the four. So 252 is three times x + y + z + k." | "4 times", the trap `parts-miscounted`: "There are 4 rows. But count the x: one of the rows has none."; "2 times": "Count the x in the new row once more: there are more than two." |
| 3 | Проба | "Three of each letter make 252. And one of each? Tap “Share”." The move `{"share":true}` | the same rows with `"shared":3`, a goal of the step's own, `joined` 1 of each letter. "252 ÷ 3 = 84. Now it is one of each letter: x + y + z + k = 84." | not shared, the state the step opened with: «Лист пуст», "The new row still holds three of each letter. Tap “Share”."; shared and a row taken off: "The share is right, but row 2 is taken off. Tap it again to put it back.", with that row's number; any row out of the sum: "A row is out again. Tap it to put it back, then tap “Share”." |
| 4 | Проба | "All four letters make 84. Take off one row so that k is left alone." The move `{"join":1}` on the shared row | the state `{"rows":[1,2,3,4],"off":[1],"shared":3}`, a goal of the step's own, `joined` 1 k. "Row 1 has no k, so k is what is left: 84 − 60 = 24." | nothing taken off, the state the step opened with: «Лист пуст», "All four letters are still there. Tap the row to take off."; row 2, 3 or 4 off: "Row 2 has a k, so k went away too. Tap row 2 again, then find the row with no k.", with that row's number |
| 5 | Вывод | "Now find x the same way, on your own. All four letters make 84." A single choice among 12, 18, 24 and 30, judged at the tap | `number-18`: "18! Row 2 has no x in it: 84 − 66 = 18." | each wrong number is 84 without a row that has an x: 24 "24 is 84 without row 1. But row 1 has an x in it."; 12, the same of row 3; 30, of row 4 |

A row taken off by mistake on step 3 or 4 leaves another letter with its number in the new row: row 2 leaves x and its 18, before step 5 asks for them. The kind writes that number by itself, and any letter asked last would have such a row; on step 5 a tap on row 2 is a way to the answer, not a leak. The mockup's wrong states take row 3 off, which leaves y.

Steps 1, 3 and 4 have 16, 21 and 5 states the child can reach, and one of each is right; every other has words of its own above or the step's last ones. The numbers are hidden on steps 1 to 4, and the button stands on step 3 alone, so that nothing shares before the count is made. The hints: 1 "A row you tap goes into the new row. How many rows are there?", the new row ringed; 2 "Count the x first. Then count the y, the z and the k.", the new row ringed; 3 "Three of each are three equal parts of 252. What is one part?", the new row ringed; 4 "Cover k in the new row. Which row holds the letters that are left?", the k ringed; 5 "Cover x in the new row. Which row holds the other letters? Take its number off 84.", the x ringed.

**Развилка**, "Each kind has one price, in coins. What do a pencil and a notebook cost together?", «У одинаковых вещей одна цена, в монетах. Сколько стоят вместе карандаш и тетрадь?» — row 1: 2 pencils + a notebook = 70; row 2: a pencil + 2 notebooks = 80; row 3, the "?". The step opens with both rows already added: three of each make 150. A pencil is 20, a notebook 30.

- Step 1, "Both rows make 150. And one of each?", a fork of three, picked in the tutor's panel, each option the move `suppose` of what one of each comes to. The panel writes the number at the "?" and sets three of it against the new row:
  - "75 coins: half of 150" — the trap `parts-miscounted`; the panel writes "3 × 75 = 225, not 150": "There are two rows. But how many pencils are in the new row?";
  - "50 coins: 150 shared by 3" — right, "3 × 50 = 150": "Three pencils and three notebooks cost 150. One of each costs 150 ÷ 3 = 50.";
  - "10 coins: 80 − 70" — `wrong-operation`, "3 × 10 = 30, not 150": "A notebook is 10 dearer than a pencil. We need both together."
- Step 2, "How many coins does one pencil cost on its own?", on the scene `fork-pencil`, the new row shared to a pencil and a notebook for 50; a single choice at the tap: `number-20`, "20! Row 1 has one pencil more than that: 70 − 50 = 20. A notebook costs 30."; 50, the trap `stopped-early`: "50 is a pencil and a notebook together. The question asks for a pencil."; 30: "30 is the notebook: 80 − 50. The question asks for a pencil."; 35: "35 is half of 70. But three things cost 70, and they are not alike."
- The hints: 1 "Count the pencils in the new row, and then the notebooks.", the new row ringed; 2 "Cover a pencil and a notebook in row 1: they cost 50 of the 70. What is left?", the two ringed.

**Загадка and Шкатулка**, the same rows in two scenes, the first with no place for a new row, the second with it: "Same letter, same number. What is x + y?" — row 1: x + x + y = 14; row 2: x + y + y = 13; row 3: x + y = ?; the options 1, 9, 13, 27. x is 5, y is 4, both together 9.

- Загадка: "Vera hid a number behind each letter. What do x and y make together? Just try — there is no score." Its hint: "No row holds just x + y. Which number seems right?" The guess is answered «Запомнено».
- Шкатулка, step 1, "The riddle’s rows again! Add them both.": the state `{"rows":[1,2],"off":[],"shared":1}`, a goal of the step's own, `joined` 3 of each letter, at «Проверить»; the button "Share" stays hidden, since a share taken here would show the answer of step 2. "Both rows are in the new row: 14 + 13 = 27." Its wrong states: none in, «Лист пуст», with the words of Ключ's step 1; one row in: "Row 2 is not in yet. Tap it too."
- Step 2, "The new row makes 27. And x + y, one of each?", a single choice: `number-9`, "9! 27 ÷ 3 = 9, and both rows are true: x is 5, y is 4."; 27, the trap `pairs-not-halved`: "27 is both rows together. How many times does x stand there?"; 13: "13 is row 2. It has x + y and one more y."; 1: "1 is how much more x is than y. The question asks for both together." The hint: "Count the x in the new row, and then the y. Share 27 by that number."
- Why 9, of four: "27 is three times x + y" right; "x is 1 more than y" and "There are two rows" wrong, each true and no reason; "My grown-up knows why already", «Взрослый уже знает почему», right. Then the card of the trick, with "252 ÷ 3 = 84 → 84 − 60 = 24".

**The card of the trick.** The technique's words in the catalog, "Each thing stands in two of them, so half of that sum is all the things together.", are false for a thing that stands there three times. Grade 5's: "Add up all the pairs, or all the rows. See how often each thing stands in the sum, and share by that: it is one of each.", «Сложи все пары или все ряды. Посмотри, сколько раз каждая вещь стоит в сумме, и подели на это: будет каждой по одной.» Its example: "Two pencils and a notebook, a pencil and two notebooks: add both rows. Each is there three times, so a third of the sum is one of each."

**Сам**, four twins of tasks of the topic, each with the task's statement, numbers, options in the task's own order, traps and every other text, its scene the kind's rows, and a slot `choice` of the five options. They stand in this order:

| Twin | Of the task | What it asks | Answer, its place |
|---|---|---|---|
| `shape-sums-balance-buttons-in-three-jars`, which the mockup shows | the reference `shape-sums-buttons-in-three-jars`, difficulty 1 | x + y = 53, y + n = 68, x + n = 59: all three together | the third of five |
| `shape-sums-balance-honey-on-both-pans` | the reference `shape-sums-honey-on-both-pans`, difficulty 2 | 4 pots and 150 against a pot and 870: one pot | the first |
| `shape-sums-balance-two-long-paper-strips` | the pool's `shape-sums-two-long-paper-strips`, difficulty 2 | 2 × x + y = 77, y + 2 × n = 61, no letter alone to be known: x + y + n, 69 | the third |
| `shape-sums-balance-three-bills-at-toy-stall` | the reference `shape-sums-three-bills-at-toy-stall`, difficulty 4 | three rows of four things, each thing four times in all: x + y | the second |

The honey's row holds grams, and a row writes no unit, so its statement says besides: "The row is a balance, and its numbers are in grams." In the strips and the bills the statement writes "2 × x" and the row x + x, which the kind draws; the words of the task are not changed for it.

Two references are not taken, since the kind refuses them: `shape-sums-code-circle-and-square`, which asks for two things that no row and no share tells apart, and `shape-sums-things-for-the-school-play`, whose rows hold things on both sides. Of the pool, `shape-sums-robot-in-three-of-four-weighings`, difficulty 3, is the whole way of Ключ and would stand third in place of the strips; the kind refuses its four toys in hundreds of grams, past the core's limit of work. The other tasks of difficulty 3 that add all the rows do not fit either: `shape-sums-toy-tortoise-steps` has a pentagon, which the kind does not draw, and its key 84 is a number of Ключ; `shape-sums-prizes-for-sports-day` turns on a weight in kilograms, and a row writes no unit. `shape-sums-toys-in-two-bags`, difficulty 4, the kind reads and proves, 630, with its football named `football`; its panel is 319 high on a phone, too tall under a statement of its length, so it is the spare.

The scenes of Сам have no place for a new row: the way is the child's, on the sheet with the pen, and the numbers stand there as a draft; the answer goes in `app`'s button. The mockup's ladder: "In how many of the three sums does the letter x stand?"; "Add all three sums. How often does each letter stand there?"; and the sum and the count told.

**Узнай**, a scene of `cards` with `"choose": {"many": true}`, four cards, two of them of the class; the check is `marks` with `tap` of `loop`, a ring on each of the two and on no other, judged at «Проверить» in whatever order they were tapped. "Two of these tasks are like today’s. No need to solve them — just tap both."

- "The cards 1 to 5 lie on a cross. Its row and its column make the same. Which card can lie in the middle?" — "On the cross the middle card lies on two lines at once — it is “Lines that are equal”.", «Линии дают поровну», the lesson of `number-puzzles`;
- "The same letter is the same number. x + y = 21, y + z = 27, x + z = 24. What is x + y + z?" — the class;
- "With 4 apples for each child, 7 are left over. With 5 for each, 3 are missing. How many children are there?" — "There the same apples are shared out in two ways — it is “For one and for all”.", «На одного и на всех», the lesson of `excess-deficit`;
- "2 tables and a bench weigh 44 kg. A table and 2 benches weigh 40 kg. What do a table and a bench weigh together?" — the class.

One of the two is letters and the other is things, so the letters do not tell the class. Right: "Yes! Several equalities in each, and none of them tells one thing alone."; one of the two alone: "One is found! There is one more: look for several equalities."; no ring: «Лист пуст», with `app`'s own words. The hint: "Look for several equalities with the same things in them."

No row of the riddle, Ключ, Развилка, Шкатулка or the cards is a row of a reference task or of a task of the pool, and no line of the lesson outside Сам holds a phrase that gives away a key of its four tasks.

## The mechanics, beyond the lesson of grade 4

The sheet, the tool bar, «Проверить», the verdicts and their rings, the tutor's panel, the stages' pop-over, the end and the adult's card are grade 4's, unchanged. What differs is on the widget's panel:

- **The row that is shared.** The new row's place is as large as the longest sum from the start, so nothing under it moves when 252 becomes 84 and 84 becomes 24. On a phone the twelve letters of 252 go on in a second line led by its sign; on an iPad they stand in one.
- **The panel keeps its place.** The statements of the steps of a stage take as many lines as one another and the blue line is one line, in both languages.
- **The phone**, 390 × 844: the panel is 298 wide. Ключ's is 301 high on steps 1 to 3, 266 on step 4 and 315 with the numbers, Развилка's 198 and 212, Загадка's 215, Шкатулка's 212 with the numbers, each whole in sight under a statement of two or three lines. The three options of Ключ's step 2 do not fit under it at once and scroll in the tutor's panel: the first and a part of the second stand in sight.
- **The iPad**, 630 wide: Ключ's 378 and 451 high, Развилка's 394 and 411, Загадка's 331. Шкатулка's last question is 411, 11 over the 400 the lessons keep to there; under its statement of one or two lines it stands whole, with its options, in every state of the mockup.
- **The formulas** never break inside: a statement goes to the next line before x + y + z, in the mockup by spaces that do not break, which the lesson's file writes too.
- **The targets** are whole rows, the button, the numbers and the cards; no letter takes a tap.

Every sentence of the lesson's own is 20 words at most.

## What this lesson needs that is not there yet

1. **The kind's telling before its search, for four things in hundreds.** With it the robot's task takes the third place and the lesson has a task of difficulty 3. `balance` refuses the scene in `read`, though its rows tell the robot in the very steps of Ключ; and with smaller numbers it tells it only where the scene has a place for a new row. The lesson does not wait on it.
2. **Vectors of the lesson's scenes that `widgets` has not**: `key-x`, `fork-pencil`, `box`, the steps' own goals and the four twins. The kind as built reads and proves each of them; the vectors it has are the riddle, Ключ's first scene, the k of step 4 and Развилка's first step.
3. **The technique's words** above, its example and its picture, whose three pairs still say "two of them"; **the class's title** and its signals in grade 5's `classes.yaml`; and all of them in Russian.
4. **A unit beside a number of a row**, Д119 of `widgets`: until then the honey's statement says that the numbers are grams.

`app` gives a touch on the sheet of a task whose answer is a choice to the pen, the debt row Д360. This lesson does not wait on it: its scenes of Сам take no tap.

## Where the work falls

- `widgets`: the vectors of item 2; the telling of item 1, where the kind is opened again.
- `modules`: the lesson `lessons/shape-sums.yaml`, its four twins, the class and the technique in their catalogs, the translation of all of them.
- `app` and `canvas`: nothing.

## What differs from the map

- The trap of Ключ's step 2 and of the 75 is `parts-miscounted`, not `pairs-not-halved`: the topic calls the half of a sum that holds each thing three times a miscount, and keeps the other name for a sum left unshared, which is Шкатулка's trap.
- Ключ has three scenes, not one, that differ in the "?" row and the numbers beside it alone.
- Развилка's second step asks what a pencil costs. The map's, how many of each both rows hold, is answered by the panel itself, which writes "3 × 75".
- The things are pencils and notebooks, which the kind draws, not pens and pads.
- 63 is no option of Ключ: it is the key of the bills.

## The adult's card

- **Today's idea**: there are several equalities, and none of them tells one letter alone. Add them all. Then count how often each letter stands in the sum: here it is three times, not two. Share the sum by that number, and you have one of each letter. Now a row that lacks one letter tells you that letter.
- **Draw it**: write the rows one under another and add them. Ring one of each letter in the sum, again and again: how many rings are there? — "60 + 66 + 72 + 54 = 252 → 252 ÷ 3 = 84 → 84 − 60 = 24".
- **Spot such a task**: several equalities, none tells one thing alone; each thing stands in them equally often; what are all together, or one of them?
- **Ask, don't tell**: "What if we add all the rows?", "How many times does x stand there? And y?", "Which row has no k?"
- **Mistakes and what to say**: shares by the number of rows, by 2 or by 4 — "How many times does x stand there?"; answers 252, the whole sum — "Is each letter there only once?"; takes off a row that has the letter asked — "Is there a k in this row?"; stops at 84 when one letter is asked — "Does the question ask for all the letters, or for one?"
- **Please don't**: say by what number to share; name the row to take off; add or share for the child.
- **A game, five minutes, no screen**: think of a price for an apple and a price for a pear. Say what 2 apples and 1 pear cost, and then 1 apple and 2 pears. The child says what one apple and one pear cost together. Then swap roles.
- **How to praise**: the way, not the answer — "You counted how often each letter stands there, and only then you shared."
