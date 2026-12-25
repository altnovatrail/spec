# The interactive lesson «All the ways to pay», grade 4

A brief and a mockup for an interactive lesson of the course "Olympiad Maths", grade 4: the topic `coins` of `olympiad-tasks-4`, "Coins: how many ways". Its form is that of grade 3's lesson of the topic, [lesson-3-coins/](../lesson-3-coins/README.md) — six stages on the sheet, every complex component one panel of a standard widget kind — and so is the rule of lessons: each step is deterministic, the child taking coins to the tray by the widget's own taps or tapping a number, and the program giving the verdict on the device at once, with no AI, at «Проверить» or, for a single choice, at the tap; the pen draws on the sheet, and nothing reads it. Grade 3 looked for the shortest payment. Here the child finds every payment and is sure that none is missing: by the largest coin, as many as go, then one fewer each time, down to none. Where the brief differs from the documents, the documents win until a task changes them.

What a lesson on the sheet is, in any kind, is the decision log's entry on the lesson on the sheet; what every widget kind must give a lesson is the entry on `widgets`; how a step's marks are put and judged is the format's check `marks`. Where the mockup differs from this brief, the brief wins. Which topic of grade 4 stands on which kind is [the map of the lessons of grade 4](../course/lessons-grade-4.md).

## The files

- `Main.dc.html` — the whole lesson, one component, with its props `device`, `ipad` or `phone`; `lang`, `en`, the default, or `ru`; and `at`, the place in the lesson it opens at: `riddle`, `riddle-picked`, `riddle-hint`, `stages`, `key-1` to `key-4`, each with its `-hint`, `-wrong` and `-right`, `key-3-trap`, `key-3-refused`, a way kept twice, `key-4-trap`, `fork`, `fork-hint`, `fork-trap`, `fork-order`, `fork-right`, `fork-2`, `fork-2-trap`, `fork-2-right`, `solo`, `solo-wrong`, `solo-right`, `recog`, `recog-wrong`, `recog-right`, `box`, `box-trap`, `box-1-right`, `box-2`, `box-2-trap`, `box-right`, `box-why-wrong`, `box-card`, `end`, `end-stages`, `end-adult`. The lesson's words and the interface's labels follow `lang`: the English are the module's, the Russian what the module's translation would give. In the script are the scenes, each step's check of marks or of the widget's state, the fork's options, the judge of the format's check `marks`, the panel of `tree` laid by the kind's sizes and the class `Component`.
- Eight boards, each importing `Main` at one place. In Russian on an iPad: `Klyuch-lovushka` (`key-4-trap`), `Razvilka` (`fork-trap`), `Sam` (`solo-wrong`), `Konec-vzroslyy` (`end-adult`); in Russian at 390 × 844: `Phone-klyuch` (`key-3-trap`), `Phone-sam` (`solo`); in English on an iPad: `En-klyuch` (`key-3-right`), `En-razvilka` (`fork-right`).
- A text this brief does not quote — the tutor's lines, the praise of a step, the Russian of a quoted line — is in the mockup, in both languages.
- In the mockup a mouse is both the pen and the finger: a press that stays put over a part that takes a tap now is a tap, anything else a stroke; «нажать за ребёнка» puts a step's taps or coins, wrong or right. The pictures of Узнай's cards are stand-ins. The mockup draws one task of Сам, the second.

A browser alone shows the files unstyled, as the other drafts; spec's own runtime of `tools/mockup/` renders them.

## The lesson

About 15 minutes, six stages, with a small story: Rita, «Рита», buys a magnet, a candle and a postcard, and pays each exact price. The title is the lesson's own, "All the ways to pay", «Все способы заплатить», 21 characters: the topic's, "Coins: how many ways", «Монеты: сколько способов», is over the 22 a phone's header holds. The technique is `largest-coin-first`, "Count by the largest coin", «Считай по крупной монете», a new trick of the box; the class is `pay-with-coins`, "Coins and prices", «Монеты и цены», which grade 3 has too. The traps are the topic's mistakes `missed-case` — the way with none of the largest coin left out — and `ignored-condition` — a way the purse cannot pay; `double-count` and `counted-items-not-values` have their words without the chip «Ловушка».

One word means one thing to the child: a way is how many coins of each kind are paid, whatever their order; a line is a way written in the table, a column a kind of coin; to keep a way is to write it in the table — «способ», «строка», «записать». A coin is named by its number, "a 10", «монета по 10», as the tasks of the topic do. No currency, no formula, no word combination.

| Stage | What the child does | How | What is checked | Kind | Evidence |
|---|---|---|---|---|---|
| 1 Загадка, 2 min | how many ways pay 50 in coins of 20 and 10 | a tap on a number, or «Пока не знаю» | nothing | `tree` | none |
| 2 Ключ, 5 min | four steps on a candle of 45 in 10s and 5s: the most 10s, the 5s when one 10 goes, the rest of the table, the number of ways | a tap on a number, twice; coins to the tray and into the table; a tap | step 3 at «Проверить», the others at the tap | `tree` | none |
| 3 Развилка, 2 min | the same with a purse of three 10s and three 5s: chooses how to count now and sees one line of that way, then taps the number | a pick in the tutor's panel, then a tap on a number | the pick, then the number at the tap | `tree` | none |
| 4 Сам, 4 min | four tasks of the topic; the mockup shows the second, the cactus | the pen for the child's own table, a tap for the answer | the answer, by the task's key | `tree` | the tasks' attempts |
| 5 Узнай, 1 min | which of three tasks is of today's class, without solving it | a tap on a task | the tap | `cards` | none |
| 6 Шкатулка, 1 min | back to the magnet: fills the whole table alone, taps the number of ways, then why | coins to the tray and into the table, a tap, a pick | the table at «Проверить», the others at the tap | `tree` | none |

### Ключ

"A candle costs 45. Rita pays the exact price with coins of 10 and 5. She has plenty of both, and may use one kind or both. How many different ways are there?" — «Свеча стоит 45. Рита платит без сдачи монетами по 10 и 5. Тех и других у неё много, можно взять один вид или оба. Сколько есть разных способов?» Three scenes laid alike, so nothing moves between them but the options: `{"coins": {"strip": [10, 5], "tray": 10, "table": 7}, "moves": ["take", "keep"], "goal": {"coins": {"ask": "ways", "price": 45}}}`, the key 5, each with options of its own:

- `most`, step 1: 3, 4, 5, 9, the 4 of the ID `most`;
- `next`, step 2: 1, 2, 3, 5;
- `lines`, steps 3 and 4: 4, 5, 7, 9, hidden on step 3.

The table has two lines more than there are ways, so its length does not tell the answer.

| Step | Role | The child | Right | A wrong mark or state and the lesson's answer |
|---|---|---|---|---|
| 1 | Заметить | taps the most 10s that fit into 45 | `option-most`, the 4 | 3: "Three 10s make 30. Does one more 10 fit into 45?"; 5: "Five 10s make 50. That is more than 45."; 9: "That is how many 5s make 45. How many 10s fit?" |
| 2 | Проба | the view has kept the first line, 4 and 1, and laid three 10s in the tray; taps how many 5s pay the rest | `option-3` | 1: "Three 10s and one 5 make only 35. The candle costs 45."; 2, the 5s that came and not the one there before: "Two 5s take the place of the 10. But one 5 was there already."; 5: "Five 5s make 25, and 30 is in the tray. That is too much." |
| 3 | Запись | the view has kept 4 and 1, 3 and 3; the child pays with two 10s, one and none, and keeps each | the state `{"taken": {}, "kept": [[4, 1], [3, 3], [2, 5], [1, 7], [0, 9]]}`, which meets the scene's goal | the state as the view lays it, the first entry: «Лист пуст», no mistake counted, "Tap the 10 twice, then 5s until the tray makes 45. Then tap “Keep this way”."; the next way left in the tray and not kept, an entry each after two, three and four lines: "45 exactly! Now tap “Keep this way”, and it goes into the table."; without `[0, 9]` — the trap `missed-case`: "And with no 10 at all? Can the 5s pay 45 alone?"; without `[1, 7]` or `[2, 5]`: "The 10s go 4, 3, 2 and then 0. Which number is missing?", or its like; `[2, 5]` alone added: "That is a new line! Now one 10 fewer again."; any other, five lines with a coin left in the tray among them: "Each time take one 10 fewer, down to none, and keep every way. At the end the tray is empty." |
| 4 | Вывод | taps how many ways there are | `option-5` | 4 — the trap `missed-case`: "Look at the last line. No 10 at all, and it still pays 45. It counts too!"; 7: "The table has empty lines too. Count only the lines with numbers."; 9 — `counted-items-not-values`: "9 is how many 5s the last way takes. Count the ways: each line is one." |

The rings of step 1 and 2 stay to the end of the stage, and a part that holds one takes no later tap: so the 4 of step 1 has an ID of its own, and the 4 of step 4, its trap, is free; steps 2 and 4 say `others: ignored`, for their scenes lack those parts. The widget itself refuses a tray that is not the price, "That is not the price. Count the tray again.", and a way kept already, "This way is in the table already.", with its line ringed in red: neither is a mistake of the step. The table sorts itself from the most 10s to none, so a child who kept the ways out of order sees the hole.

### Развилка

"A postcard costs 30. Rita pays the exact price with coins from this purse. She may use one kind or both. How many different ways are there?" — «Открытка стоит 30. Рита платит без сдачи монетами из этого кошелька. Можно взять один вид или оба. Сколько есть разных способов?» One scene for both steps: `{"coins": {"holders": [{"id": "purse", "look": "purse", "coins": [10, 10, 10, 5, 5, 5]}], "tray": 6, "table": 5}, "moves": ["take", "keep", "suppose"], "goal": {"coins": {"ask": "ways", "price": 30}}}` with the options 1, 2, 3 and 4, the key 2.

- Step 1 hides the options and is a fork of moves, "How do you count the ways now?", each option one `suppose`, a line laid on the tray whether or not the purse has it; a coin the purse lacks is dashed:
  - "Count every line down to no 10, as before" — the trap `ignored-condition`, `{"suppose": [1, 4]}`: "Look at the line with one 10. It needs four 5s, and the purse has three. The dashed 5 is not there!";
  - "Count 10, 10, 5, 5 and 5, 5, 10, 10 as two ways" — `double-count`, `{"suppose": [2, 2]}`: "The tray holds two 10s and two 5s either way. Another order is not a new way.";
  - "The same lines, but only those the purse can pay" — right, `{"suppose": [3, 0]}`: "Yes! Go down the same lines, and check the purse each time. Three 10s are there: the first line stays."
- Step 2 is a single choice at the tap, the line 3 and 0 kept by the view; no coin moves there, so the tutor says to go on "in your head or with the pen": 2 right; 4 — the trap `ignored-condition`: "That is with plenty of 5s. One 10 needs four of them, and no 10 needs six."; 1 — `missed-case`: "One line is in the table. Can the purse pay with two 10s and some 5s?"; 3: "One of your lines cannot be paid. How many 5s does one 10 need beside it?"

### Сам

Four tasks of the class, each the twin of a task of the topic, its statement, key, options and order, traps, techniques, leading question, simpler case and leak phrases kept, its scene `tree` in the mode of coins, its slot `choice`. The keys stand fourth, first, third and fourth:

| Task | Twin of | Difficulty | The scene | Key |
|---|---|---|---|---|
| `coins-tree-concert-benches-long-and-short` | `coins-concert-benches-long-and-short`, of the reference tasks: two sizes, plenty of both, the whole told by 6s and 3s | 1 | the strip 6 and 3, the price 42, a table of 10 lines | 8 |
| `coins-tree-cactus-list-of-ways-from-purse`, which the mockup shows | `coins-cactus-list-of-ways-from-purse`, of the reference tasks: a purse that runs out | 2 | the cactus at 60, the purse of five 10s and eight 5s, a table of 6 lines | 4 |
| `coins-tree-lantern-fewest-from-purse` | `coins-lantern-fewest-from-purse`: the fewest coins of a purse, grade 3's question with grade 4's numbers | 3 | the lantern at 270, the purse 90 twice, 60 three times, 10 six times, a tray of 8, the goal `fewest` | 4 |
| `coins-tree-radio-hour-plans` | `coins-radio-hour-plans`: three sizes | 3 | the strip 12, 8 and 5, the price 60, a table of 9 lines | 7 |

The scenes that ask the ways have no tray — it would have to hold every way's coins, and 14 benches do not go into 10 slots —, so the table is one the child writes in with the pen, its lines more than the ways; their move is `choose`, and in child mode the widget leaves the options off the panel, for the answer's buttons say them. The lantern and the radio are of the pool, which has passed the gates of help, of the blind answer and of originality, G17, G10 and G11.

Off the lesson, on the handwriting sheet: the tasks of difficulty 4 of the pool, whose notes are of 1000 and more, over the kind's largest number, or which ask what the kind does not — the amounts a few coins make, a price no coins pay; sacks, which the kind would draw as coins, the debt row Д126 `widgets`.

No line of the lesson writes a leak phrase of these four tasks, nor, but for "two ways", of any other of the topic as the pool has them now, in English, in digits or in words; the Russian phrases come with the translation of the pool, and the leak check of the lesson reads both.

### Узнай

Three cards of tasks of `cards`, the class the third; one tap answers, as in every lesson built, so the map's four cards with two of the class are not taken:

- "Coins of 1, 2, 5, 10 and 20 lie on a table. You take any two of them. How many different pairs can it be?" — "There you pick two coins, and no sum has to come out — it is “Each with each”.";
- "In a game a hit brings 10 and a miss takes 5 away. After 12 throws you have 75. How many were hits?" — "There a miss takes away, and only one answer fits — it is “Gives and takes away”.";
- "24 eggs go into full boxes of 6 and of 4. How many ways are there to choose the boxes?" — the class: "Yes! The boxes are like coins: two sizes, one whole, and “how many ways?”"

Two cards show coins and are not of the class, and the one of the class has none: the things do not give it away. The two titles are those of the briefs of `enumeration` and `legs-and-ears` of grade 4, «Каждый с каждым» and «Даёт и отнимает», and each card asks its lesson's own thought: whoever builds the lesson reads the titles again in `lessons/*.yaml`. The tap on the class shows its signs: coins, boxes or boards of two or three sizes; one whole to make exactly; how many different ways; plenty of coins, or only those in the purse; the smallest number of coins from a purse; which price can never be paid.

### Загадка and Шкатулка

"A magnet costs 50. Rita pays the exact price with coins of 20 and 10. She has plenty of both, and may use one kind or both. How many different ways are there?" — «Магнит стоит 50. Рита платит без сдачи монетами по 20 и 10. Тех и других у неё много, можно взять один вид или оба. Сколько есть разных способов?» Загадка lays the magnet on its shelf over its tag, the strip 20 and 10 and the options 2, 3, 4 and 5, its move `choose`, its goal the ways to pay the magnet, the key 3; nothing is judged. The tutor says at once that the same coins in another order are the same way: without it a guess of 8 would be right too.

Шкатулка lays a scene of its own, `box`: `{"coins": {"strip": [20, 10], "tray": 6, "table": 5}, "moves": ["take", "keep"], "goal": {"coins": {"ask": "ways", "price": 50}}}` with the same options. The magnet stands in the statement and not on a shelf, which would push the tray under the edge of a phone's sheet.

1. The whole table, the options hidden, nothing laid by the view: `{"taken": {}, "kept": [[2, 1], [1, 3], [0, 5]]}`, which meets the goal. Nothing kept, the view's own state, «Лист пуст»: "How many 20s fit into 50 at the most? Take them first. When the tray makes 50, tap “Keep this way”."; the next way left in the tray, an entry each after no line, one and two: "50 exactly! Now tap “Keep this way”."; `[[2, 1]]`: "The first line is there. Now one 20 fewer."; without `[0, 5]` — the trap `missed-case`: "And with no 20 at all? Can the 10s pay 50 alone?"; without `[1, 3]`: "The 20s go 2 and then 0. Which number is missing?"; without `[2, 1]`: "Is one 20 the most? See if two of them fit into 50."; any other: "Go by the 20s: the most, then one fewer, down to none. Keep every way. At the end the tray is empty."
2. How many ways, a single choice: 3 right; 2 — the trap `missed-case`: "Look at the last line. No 20 at all, and it still pays 50. It counts too!"; 4: "Count the lines with numbers. Another order of the coins is not a new way."; 5: "Not every line is filled. Count only the lines with numbers."
3. Why, a pick of four: "2: with no 20 it is not a way" — the trap `missed-case`; "3: two 20s, one or none, and 10s pay the rest", right; "4: 20 first and 20 last are two ways" — `double-count`; "My grown-up knows why already", «Взрослый уже знает почему», right, with the second's words.

Then the card of the trick, "one more for your box", with the Key's five lines written across: 10: 4 3 2 1 0, and under it 5: 1 3 5 7 9.

## The numbers, checked

- **Ключ is 45, not the map's 40.** A task of the pool, `coins-hourglass-small-coins`, asks the ways to make exactly 40 of 10s and 5s, its answer 5: the lesson would show it whole. 45 keeps the five ways, and the odd 5 is never missing from a line, so no way is of 10s alone.
- **Ключ is of four steps, not the map's five.** The map keeps the first line and then the second by a state each. A state a step expects has to meet a goal of the scene or of the step, and the kind has none for a table filled in part; so the first two lines are asked as numbers, the most 10s and the 5s beside three of them, and the state is the whole table.
- Развилка and Загадка keep the map's numbers, 30 from three 10s and three 5s, and 50 in 20s and 10s. No task or reference task of the topic repeats the numbers of the three problems.
- Every scene of `tree` above, the four of Сам among them, was given to the kind's own solver as it stands and proven to its key; each move of the views and of Развилка is legal; the states expected meet the goals, and those the steps answer as wrong do not.
- The egg boxes make 24 in 3 ways, the five coins make 10 pairs, and the 12 throws are 9 hits and 3 misses.
- Every sentence is of 20 words at most, every statement of the lesson's own of 33, every number under 1000.

## The mechanics, beyond grade 3's lesson

The sheet, the tool bar, «Проверить», the verdicts and their rings, the tutor's panel, the stages' pop-over with For the grown-up at its foot, the end and the phone's layout are the younger grades', unchanged. What differs:

- **The panel** is `tree` in its mode of coins with the table of ways: at the left the strip, one coin of each kind that never runs out, or the purse; past a hairline the tray in two lines, and under it the button "Keep this way", «Записать способ»; at the right the table, a column under each kind of coin and a line for each way; the options at the foot.
- **The parts**, by the kind's names: `strip-10` and `strip-5`; `holder-purse` and its coins `purse.1` to `purse.6`; `tray`; `keep`; `ways` and its lines `way-1` to `way-7`; `good-magnet` and `tag-magnet`; an option, `option-3`, `option-most`.
- **A way is kept** by the button, quiet while the tray is empty: the tray empties and its counts stand as a line, zero in grey. «Отменить» takes back the last coin or the last line. Where the child makes no moves — the steps of a single choice and the fork — the button and the widget's bar are hidden, their room kept, so nothing jumps.
- **A line supposed** by the fork lies on the tray and is not kept; the coins the purse has leave dashed rings in it, a coin it lacks is a dashed violet one on the tray.
- **Who takes a tap.** The steps that wait on the widget's state — step 3 of Ключ, the first of Шкатулка — and the riddle's guess give the pointers over the panel to the widget; a step that waits on marks gives a tap on a number to the program, which draws the green ring, and an orange one round it where the number is wrong.
- **Hints** show a part by `highlight`, never the answer: the riddle `tag-magnet`; Ключ's steps `strip-10`, `tray`, `ways` and `ways`; Развилка `holder-purse` on both steps; Шкатулка `ways` on both. The words are in the mockup.
- **The phone**, 390 × 844: the panel 298 wide, a coin 32, an option 44 × 36, the button 160 × 36: no target is under 32. The panel is 181 high on Загадка, 318 on Ключ with its options and 272 without, 300 and 346 on Развилка, 243 and 289 on Шкатулка, 228 on Сам; the purse stands in two lines there. The coins, the tray, the table and the options stand in sight together on every step, the last lines of the statement and its instruction above them; the statement scrolls. On an iPad the panel is 630 wide and at most 448 high, and nothing scrolls.

## What this lesson needs that is not there yet

- **Nothing of the kind `tree`** holds the lesson up: the table, `keep`, `suppose` and the goal `ways` are built. Its vector `coins-4-key` has the map's 40; the scenes above are to stand beside it: the Key's three, the fork, the box, and those of Сам, among them the first ways scene with a table and no tray.
- **Wishes for the kind, which do not hold the lesson**: a goal for a payment with a given number of the largest coin, or for a table filled in part, with which the map's five steps could be kept as states; notes over 999, for a twin of difficulty 4; a coin drawn as a sack or a box, Д126 `widgets`.
- **A kept ring whose part the scene of a later step does not have**, as in grade 3's lesson: the rings of steps 1 and 2 of Ключ. `app` draws nothing for such a ring; to be looked at in the lesson itself.
- **A touch in Сам**, the debt row Д360: the lantern's scene plays `take`, and `app` gives a touch on the sheet to the pen there; the answer's buttons are enough, and the pen rings coins and writes in the table.

## Where the work falls

- **`widgets`**: the vectors and the lesson's walk in the browser.
- **`modules`**: `lessons/coins.yaml` of `olympiad-tasks-4`, the class `pay-with-coins` of grade 4 with its description and signals, the technique `largest-coin-first` of the catalog, the four tasks of Сам and the Russian.
- **The format, `canvas` and `app`**: nothing new.
- **To look at in the lesson itself**: on a phone the four reasons of "why" do not all fit in the tutor's panel, and what a pick of the fork says pushes the first options out of sight, as in the younger lessons.

## The adult's card

- **Today's idea**: to find every way to pay and miss none, go by the largest coin: first as many as fit, then one fewer each time, down to none. The smaller coins pay the rest. Where the coins come from a purse, cross out the lines it cannot pay.
- **Draw it**: a column for each kind of coin, and a line for each way; quicker still, the 10s in a row on top and the 5s under them: 4 3 2 1 0 over 1 3 5 7 9.
- **Spot such a task**: coins, boxes or boards of two or three sizes; one whole to be made exactly; "How many different ways are there?"
- **Ask, don't tell**: "How many big coins can you take at the most?", "And with one fewer?", "Does the purse have enough coins for this line?"
- **Mistakes and what to say**: forgets the way with no big coin at all — "What if you take none of them?"; counts 10, 5, 5 and 5, 5, 10 as two ways — "Are the coins different, or only their order?"; uses more coins than the purse holds — "Show me them in the purse."; looks for ways here and there — "How can you be sure that none is missing?"; says the number of coins, not of ways — "How many lines has your table?"
- **Please don't**: dictate the lines of the table; say which way is missing; ask for a formula, for the table is enough.
- **A game, five minutes, no screen**: take buttons of two sizes, a big one 10 points, a small one 5. Name a number from 20 to 60 that you reach in 5s. Take turns to lay a new way to make it. Whoever cannot, loses; then check with a table whether you found them all.
- **How to praise**: the order, not the answer — "You go down one coin at a time, so nothing gets lost."
