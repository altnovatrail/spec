# The interactive lesson «Two rows, two shapes», grade 4

A brief and a mockup for an interactive lesson of the course "Olympiad Maths", grade 4: the topic `shape-sums` of `olympiad-tasks-4`, "Shapes for numbers", to be built as `lessons/shape-sums.yaml` of that module. It follows grade 3's lesson of the topic, [lesson-3-shape-sums/](../lesson-3-shape-sums/README.md), in its shape — six stages on the sheet, every complex component one panel of a standard widget kind — and by the rule of lessons: each step is deterministic, the child tapping rows, a button, a number, a card or an option, and the program drawing the marks and giving the verdict on the device at once, with no AI; the pen draws on the sheet, and no stroke is read. Grade 3's lesson added three rows and took half. This one takes grade 4's step: two rows hold the same two shapes in unlike numbers, so what stands in both is crossed out, and what is left makes the whole difference. It stands on the kind `balance` in its mode of rows of shapes. Where it differs from the documents, the documents win until a task changes them.

What a lesson on the sheet is, in any kind, is the decision log's entry on the lesson on the sheet; what every widget kind must give a lesson is the entry on `widgets`; how a step's marks are put and judged is the format's check `marks`. This brief says what this lesson asks beyond them. Which topic of grade 4 stands on which kind, and what each lesson waits on, is [the map of the lessons of grade 4](../course/lessons-grade-4.md).

## The files

- `Main.dc.html` — the whole lesson, one component, with its props `device`, `ipad` or `phone`; `lang`, `en`, the default, or `ru`; and `at`, the place in the lesson it opens at: `riddle`, `riddle-picked`, `stages`; `key-1` to `key-4`, each also with `-hint`, `-wrong` and `-right`, and `key-4-trap`; `fork`, `fork-trap`, `fork-over`, `fork-right`, `fork-2`, `fork-2-trap`, `fork-2-right`; `solo`, `solo-wrong`, `solo-right`; `recog`, `recog-wrong`, `recog-right`; `box`, `box-wrong`, `box-2`, `box-2-trap`, `box-right`, `box-card`; `end`, `end-stages`, `end-adult`. The lesson's words and the interface's labels follow `lang`: the English are the module's, the Russian what the module's translation would give. Its template is in `<x-dc>`; the scenes, each step's check, the judge of the format's check `marks`, the panel laid by the kind's sizes and the class `Component` are in the script after it.
- The other `.dc.html` files — eight boards, each `Main` at one place. In Russian, on an iPad: `Klyuch-lovushka` (`key-4-trap`), `Razvilka` (`fork-trap`), `Sam` (`solo-wrong`), `Konec-vzroslyy` (`end-adult`); at 390 × 844: `Phone-klyuch` (`key-2-right`) and `Phone-sam` (`solo`). In English, on an iPad: `En-klyuch` (`key-3`) and `En-razvilka` (`fork-right`).
- The words the mockup shows are proposals of the lesson's, which its file may word otherwise; it then wins. The first hint of Сам is the task's own leading question, its other two are the mockup's. The shapes and the fruit are stand-ins; `balance` draws its own.
- In the mockup a mouse is both the pen and the finger: a press that stays put over a part that takes a tap now is a tap, anything else a stroke. «нажать за ребёнка» plays a step wrong or right. On a phone the mockup's tutor panel shows its last words alone, a hint or a verdict in place of the step's line, as `app` does.

## The lesson

About 15 minutes, six stages, with a small story: Omar hid a number in each shape. The technique it gives is new to the box: `cross-out-the-same`, "Cross out the same", «Вычеркни одинаковое», of the module's technique catalog. Its tasks are of the module's class `shapes-stand-for-numbers`. Its title is "Two rows, two shapes", «Два ряда, две фигуры», 20 characters, which names what the rows look like and not what to do with them, and is neither younger lesson's; the class is labelled by the topic's title, "Shapes for numbers", «Фигуры вместо чисел». The class's signals: two totals for the same things · no thing is told alone · what is one of them?

The traps are the topic's mistakes. The one the lesson turns on is `compared-unlike`, the whole difference given to one shape though two unlike ones are left: Развилка has it. `stopped-early`, several alike given where one is asked, is the trap of Ключ's last step and of Шкатулка's. Only what the lesson flags as a trap turns the chip «Ловушка» on; every other wrong tap or state gets its words alone.

| Stage | What the child does | How | What is checked | Kind | Evidence |
|---|---|---|---|---|---|
| 1 Загадка | guesses which number the square is | a tap on a number among the options, or «Пока не знаю» | nothing | `balance` | none |
| 2 Ключ | four steps: finds the row that stands whole inside the other, takes it off, shares what is left, chooses the number | a single choice of a row; taps on the rows; a tap on the button "Share"; a single choice of a number | steps 1 and 4 at the tap; steps 2 and 3, what the new row holds, at «Проверить» | `balance` | none |
| 3 Развилка | says what makes the difference of the two rows: one shape, or two unlike ones together; then the number | a pick in the tutor's panel that plays its move, then a tap on a number | the pick, then the number at the tap | `balance` | none |
| 4 Сам | four tasks of the topic; the mockup shows the first | the pen, for the child's own work, and a tap for the answer | the answer, by the task's key | `balance` | the tasks' attempts |
| 5 Узнай | which two of four tasks are of today's class, without solving them | taps on two cards | the pair, at «Проверить» | `cards` | none |
| 6 Шкатулка | the riddle's rows again: takes a row off, taps the square's number, says why, keeps the trick | the widget's taps, a single choice, an option | the new row at «Проверить», the number and the option at the tap | `balance` | none |

**The new row** stands under the task's rows and above the "?" row, empty at first, "new row", «новый ряд». With `"join": "less"` the first row tapped goes into it, and another row tapped comes off it, if the new row holds that row whole; a second tap on either gives it back. The widget gathers the shapes that are left and works out their number: the step is what to take off, not the taking away. The row that is in wears its number on violet, the row taken off in a violet ring. The button "Share", «Поделить», at the right of the "?" row, shares what is left by the number of its shapes, 2 to 9, and rests while two unlike shapes are left.

**Ключ**, "Same shape, same number. Which number is the triangle?" — row 1: 2 red triangles + 3 blue circles = 96; row 2: 2 triangles + 7 circles = 144; row 3: the triangle = ?; the options 12, 24, 30, 36, 60. The circle is 12, the triangle 30. The options stay hidden on steps 1–3, and the button stands on step 3 alone.

| Step | Role | The child | Right | A wrong tap or state and the lesson's answer |
|---|---|---|---|---|
| 1 | Заметить | "No row tells one shape alone. Compare them: which row stands whole inside the other?" A single choice between rows 1 and 2, judged at the tap | `row-1`: "Yes! Two triangles and three circles stand in both rows." | `row-2`: "Row 2 has seven circles, and row 1 has only three. Row 2 does not fit in it." |
| 2 | Проба | "Cross out what stands in both. Tap the long row: it goes into the new row. Then tap the other: it comes off." The moves `{"join":2}`, `{"join":1}` | the state `{"rows":[2],"off":[1],"shared":1}`, a goal of the step's own, `joined` 4 circles. "The triangles stood in both rows, and they are gone. Four circles are left: 144 − 96 = 48." | nothing in the new row, the state the step opened with: «Лист пуст», no mistake counted, "Tap the long row: it goes into the new row."; row 1 first: "A long row does not come off a short one. Tap row 1 again, then start with row 2."; row 2 whole: "Row 2 is in the new row now. Tap row 1 to take it off." |
| 3 | Проба | "Four circles make 48, and they are all alike. What does one make? Tap “Share”." The move `{"share":true}` | the same state with `"shared":4`, a goal of the step's own, `joined` 1 circle. "48 ÷ 4 = 12, so one circle is 12." | not shared, the state the step opened with: «Лист пуст», "The new row still holds four circles. Tap “Share”."; row 1 given back: "The triangles are back. Tap row 1 to take it off, then tap “Share”."; the new row empty: "The new row is empty. Tap row 2, then row 1, then “Share”."; row 1 alone, the words of step 2 |
| 4 | Вывод | "Go back to row 1: it makes 96, and a circle is 12. Which number is one triangle?" A single choice among the options, judged at the tap | `number-30`: "30! Three circles are 36, and 96 − 36 = 60 is two triangles. One triangle is half of 60." | 60, the trap `stopped-early`: "60 is two triangles together. The question asks for one."; 24: "24 is half of 48. But 48 is four circles, not two triangles."; 36 and 12, `answered-other-question`: "36 is the three circles of row 1. What do the triangles make?", "12 is the circle. The question asks for the triangle." |

The states named are all the kind can reach in steps 2 and 3: it refuses row 2 off row 1 and says so itself. Step 1 has a scene of its own with the same look, so that its ring does not stay on row 1 in step 2, where row 2 is tapped first. The hints: 1 "Count the triangles and circles in each row. Which row has nothing extra?", the left sides of both rows ringed; 2 "Row 1 stands whole inside row 2. Which of them goes into the new row first?", the new row ringed; 3 "Four circles are four equal parts of 48. What is one part?", the new row ringed; 4 "Three circles make 36. What is left of 96 for the two triangles?", the two triangles of row 1 ringed.

The numbers are not the map's 84 and 132. With those the triangle was 24, and 48 was both the four circles and the two triangles of row 1: half of the first 48 gave the right answer by a wrong thought, and no word could tell the two apart. With 96 and 144 the two triangles are 60, and 24, that wrong half, is an option with words of its own. The map's five steps are four: two triangles and one triangle are one question, in which the two are the trap. The map's ring round what stands in both is the tap on the row that stands whole inside the other: which 3 of 7 circles alike are "the same" no program can judge.

**Развилка**, "Same shape, same number. Which number is the diamond?" — row 1: 2 purple diamonds + a pink heart = 50; row 2: 3 diamonds + 2 hearts = 80; row 3: the diamond = ?; the options 10, 15, 20, 30. The diamond is 20, the heart 10. The scene has `"suppose": "number"` and no place for a new row, which the kind does not allow beside it.

- Step 1, "Row 2 makes 30 more. What makes the 30?", a fork of three, picked in the tutor's panel:
  - "30 is one diamond", the move `suppose` of the diamond at 30 — the trap `compared-unlike`. It writes 30 on every diamond and breaks both rows, each marked "doesn’t fit", «не сходится», so the words speak of both: "Then the diamonds alone make 60 and 90: too many for both rows.";
  - "30 is a diamond and a heart together" — right, told in words alone, its move `choose` of 30, a number the step hides, so that the panel shows the clean rows again after another pick: "Cross out the same: row 2 has one diamond and one heart more.";
  - "A diamond and a heart are 15 each", the move `suppose` of the diamond at 15 — `wrong-operation`, sharing among things not alike; it breaks both rows too: "Then the rows make 45 and 75, not 50 and 80. The two shapes are not equal."
- Step 2, "A diamond and a heart together are 30. Which number is one diamond?", a single choice at the tap: `number-20`, "20! Row 1 has one diamond more than that: 50 − 30 = 20. The heart is 10, and both rows are true."; 30, the trap again: "30 is a diamond and a heart together. The question asks for one diamond."; 15: "15 is half of 30. But a diamond and a heart are not the same number."; 10: "10 is the heart. The question asks for the diamond."
- The hints: 1 "Count the diamonds in each row, and then the hearts. What does row 2 have more of?", the left sides of both rows ringed; 2 "Cross out a diamond and a heart in row 1: they are 30 of the 50. What is left?", that diamond and heart ringed.

**Загадка and Шкатулка**, the same rows in two scenes, the first with no place for a new row, the second with it: "Same shape, same number. Which number is the square?" — row 1: a yellow star + a green square = 20; row 2: the star + 3 squares = 36; row 3: the square = ?; the options 8, 10, 12, 16. The square is 8, the star 12.

- Загадка: "Omar hid a number in each shape. Which number is the square? Just try — there is no score." Its hint: "No row has the square alone. Choose the number that seems right." The guess is a tap on a number, answered «Запомнено».
- Шкатулка, step 1, "The riddle’s rows again! Cross out what stands in both.": the state `{"rows":[2],"off":[1],"shared":1}`, a goal of the step's own, `joined` 2 squares, at «Проверить»; the button "Share" stays hidden, since a half taken here would show the answer of step 2. "The star is gone, and only squares are left: 36 − 20 = 16." The wrong states have the words of Ключ's step 2.
- Step 2, "The squares that are left make 16. Which number is one square?", a single choice: `number-8`, "8! The squares are alike: 16 ÷ 2 = 8. The star is 12, and both rows are true."; 16, the trap `stopped-early`: "16 is all the squares that are left. The question asks for one."; 10: "10 is half of 20. But a star and a square are not the same number."; 12: "12 is the star. The question asks for the square."
- Why 8, of four: "Without the same shapes, two squares are left for the 16" right; "Row 2 makes 16 more than row 1" and "A star and a square make 20" wrong, each true and no reason; "My grown-up knows why now", «Взрослый уже знает почему», right. Then the card of the trick, with "144 − 96 = 48 → 48 ÷ 4 = 12": an arrow and no dot between the two, since a dot between numbers is read as a multiplication.

The shapes are the scenes' own: red triangles and blue circles in Ключ, a star and a square in Загадка, a diamond and a heart in Развилка. The map has ▲ and ● in all three with other numbers each time, against the lesson's own first words, "same shape, same number".

**Сам**, four twins of tasks of the topic, each with the task's statement, numbers and traps, its scene the kind's rows, and a slot `choice` of the task's five options in rising order. Where a row's numbers are weights, the statement says too: "A row is a balance, and its number is in grams." They stand in this order:

| Twin | Of the task | What it asks | Answer, its place |
|---|---|---|---|
| `shape-sums-balance-picnic-basket-pear` | the reference `shape-sums-picnic-basket-pear`, difficulty 1 | a basket, a lemon and 2 pears 720, with 3 pears 870: one pear | 150, the 1st of 5 |
| `shape-sums-balance-chalk-diamond-minus-heart` | the pool's `shape-sums-chalk-diamond-minus-heart`, difficulty 2 | a row with "+", 450, and one with "−", 110: the heart | 170, the 1st |
| `shape-sums-balance-lanterns-for-evening-walk` | the pool's `shape-sums-lanterns-for-evening-walk`, difficulty 3 | 2 lanterns and 2 candles 720, with 6 candles 1000: the whole way of Ключ, one lantern | 290, the 3rd |
| `shape-sums-balance-toy-safe-number` | the reference `shape-sums-toy-safe-number`, difficulty 5 | a square and 3 circles 710, 2 squares and a circle 820: row 1 taken twice, the last row's number | 470, the 4th |

The kind's solver proves the first three as they stand. The fourth waits on the kind, as said below; until then its place is held by the pool's `shape-sums-rainy-day-triangles-and-circle`, difficulty 3, a row with "−" and one with two triangles, 190, which it proves. The two pool tasks and the fallback have passed the three gates that AI runs, the simpler case, the blind solver and originality. The fallback's options in rising order put its answer first. The lanterns' second balance is "1 kg" in the task; the row writes 1000, so the twin's solution starts without its first sentence, "1 kilogram is 1000 grams."

The scenes of Сам have no place for a new row: the way is the child's, on the sheet with the pen, and the options stand there as a draft; the answer goes in `app`'s button. The mockup shows the first. Its wrong answers have the task's words: 180 "The basket, lemon and pears weigh different amounts.", 290 "The basket and the lemon weigh something too.", 360 "Do not leave out the basket and lemon.", 420 "That is the basket and lemon together.". Its ladder: "Which things stand on both balances?"; "Cross them out in both rows. What is left in row 2?"; "Only one pear is left. It is the whole difference of 870 and 720.".

**Узнай**, a scene of `cards` with `"choose": {"many": true}`, four cards, two of them of the class; the state of both chosen and no other is right, judged at «Проверить» in whatever order they were tapped:

- "Rita buys 12 pens and rulers. A pen costs 5 coins, a ruler costs 3. She pays 48 coins. How many pens?" — "With 12 pens and rulers you know how many things there are — it is Two kinds together.", the topic `legs-and-ears`;
- "2 pens and 3 rulers cost 64 coins. 2 pens and 5 rulers cost 84 coins. How much is a ruler?" — the class;
- "5 rulers cost 60 coins. How much do 8 rulers cost?" — "5 rulers for 60 coins are things of one kind — it is Groups and the price of one.", the topic `equal-groups`;
- "A bus and 2 cars in a line take 20 metres. The bus and 5 cars take 32 metres. How long is a car?" — the class.

Pens and rulers stand in three of the four, so the things do not tell the class and the bus shows it can be anything. Right: "Yes! Two totals in each, and one thing stands in both the same."; one of the two alone: "That one is like today’s. There is one more: look for two totals."; none chosen: «Лист пуст», "Tap the two tasks that are like today’s." The hint: "Look for two totals, and for a thing that stands in both.".

Every sentence of the lesson is 20 words at most. No row of the riddle, Ключ, Развилка, Шкатулка or the cards is a row of a task of the topic, and the phrases that give away the four keys of Сам, "150 grams", "170", "290 grams", "470", stand in no line of the lesson outside the task that asks them.

## The mechanics, beyond the lesson of grade 3

The sheet, the tool bar, «Проверить», the verdicts and their rings, the tutor's panel, the stages' pop-over, the end and the adult's card are grade 3's, unchanged. What differs is on the widget's panel:

- **The row that comes off.** Two rows play two parts, so their numbers wear two marks, a violet disc and a violet ring; the new row's place is as large as the longest row, so nothing below it moves whatever it holds.
- **The phone**, 390 × 844: the panel is 298 wide. A row of nine shapes does not fit it at the kind's least size, 24, and goes on in a second line led by its sign: "+ ● + ● = 144" stands under the first five circles, "= 80" of Развилка under its row. The lesson's words therefore never say "at the end of the row". Ключ's panel is 217 px high and 266 with the options, Развилка's 194 and 247, each in sight whole under a statement of two lines, three in Russian. On an iPad, 630 wide, every row stands in one line, and Ключ's panel is 334 and 411 high.
- **The words on a phone.** A hint and a wrong answer of Ключ and a wrong pick of Развилка are two lines each in both languages: a third hides an option or falls under the panel's edge. The tutor's line above Развилка's options is one line, so that the words of all three stand in sight before a pick.
- **Узнай on a phone.** Four cards of text, two in a row, fill the sheet to its edge in Russian; the class's signals, shown after the right pair, are reached by a scroll.
- **The targets** are whole rows, the button, the pills and the cards; no shape takes a tap.

## What this lesson needs that is not there yet

- **The vectors of `balance`.** `shape-sums-4-riddle`, `-key`, `-key-four-circles`, `-key-one-circle` and `-fork` hold the map's numbers and looks; the lesson's own replace them, and a sixth, Шкатулка's rows with `"join": "less"` and the goal `joined` 2 squares, joins them. The kind itself needs no change for Загадка, Ключ, Развилка and Шкатулка.
- **A row taken two or three times in the kind's telling**, Д119 of `widgets`: `shape-sums-balance-toy-safe-number` cannot be read without it, since the solver finds no way to the last row. The telling alone is needed, no move of the child's.
- **A unit beside a number of a row**, Д119 of `widgets` too: until then a statement of Сам says that the numbers are grams.
- **The names of two other lessons.** The cards name `legs-and-ears` and `equal-groups` by their topics' titles. Grade 4's lesson of `equal-groups` has its topic's title by its brief; that of `legs-and-ears` is briefed as "Gives and takes away", which does not fit pens and rulers, so the words keep the topic's title, "Two kinds together".

`app` gives a touch on the sheet of a task whose answer is a choice to the pen, the debt row Д360. This lesson does not wait on it: its scenes of Сам take no tap.

## Where the work falls

- `widgets`: the vectors, and the telling of a row taken several times.
- `modules`: the lesson, its four twins and its translation, and the class `shapes-stand-for-numbers` in the module’s file of classes, which is not there yet; the technique `cross-out-the-same` and the traps are.
- `app`, the format and the protocol: nothing.

## The adult's card

- **Today's idea**: two rows hold the same two shapes, and no row tells one of them alone. Put one row under the other and cross out what stands in both. What is left makes the whole difference of the two numbers. If the shapes left are alike, share the difference among them. Then go back to the first row for the other shape.
- **Draw it**: write the rows one under the other, shape under shape, and cross out what stands in both — "144 − 96 = 48 → 48 ÷ 4 = 12 → 3 × 12 = 36 → 96 − 36 = 60 → 60 ÷ 2 = 30".
- **Spot such a task**: two totals for the same things; no thing is told alone; what is one of them?
- **Ask, don't tell**: "What stands in both rows?", "What does the long row have more of?", "Are the shapes that are left alike?"
- **Mistakes and what to say**: gives the whole difference to one shape, though two different ones are left — "What does this row have more of?"; shares a row's number among all its shapes — "Are these shapes alike?"; stops at 48 or at 60 — "How many shapes make this number?"; gives the number of the other shape — "Which shape does the question ask for?"
- **Please don't**: say what to cross out; say how many shapes will be left; take away or share for the child.
- **A game, five minutes, no screen**: think of a price for an apple and a price for a pear. Say what 1 apple and 2 pears cost together, and then 1 apple and 5 pears. The child finds both prices. Then swap roles.
- **How to praise**: the way, not the answer — "First you looked for what is the same, and only then you counted."
