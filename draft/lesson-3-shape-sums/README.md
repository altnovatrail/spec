# The interactive lesson «Three pairs of shapes», grade 3

A brief and a mockup for an interactive lesson of the course "Olympiad Maths", grade 3: the topic `shape-sums` of `olympiad-tasks-3`, "Balances and shape numbers". It follows grade 2's lesson of the topic, [lesson-2-shape-sums/](../lesson-2-shape-sums/README.md), in its shape — six stages on the sheet, every complex component one panel of a standard widget kind — and by the rule of lessons: each step is deterministic, the child tapping rows, a button, a number or an option, and the program drawing the marks and giving the verdict on the device at once, with no AI; the pen draws on the sheet, and no stroke is read. Grade 2's lesson began at the row with one kind of shape and read the others after it. This one takes grade 3's step: no row can be read alone, so the rows are added first; three pairs added hold every shape twice, half of that sum is one of each, and the row without the shape asked, taken off, leaves it. It stands on the kind `balance` in its mode of rows of shapes. Where it differs from the documents, the documents win until a task changes them.

What a lesson on the sheet is, in any kind, is the decision log's entry on the lesson on the sheet; what every widget kind must give a lesson is the entry on `widgets`; how a step's marks are put and judged is the format's check `marks`. This brief says what this lesson asks beyond them. Which topic of grade 3 stands on which kind, and what each lesson waits on, is [the map of the lessons of grade 3](../course/lessons-grade-3.md).

## The files

- `Main.dc.html` — the whole lesson, one component, with its props `device`, `ipad` or `phone`; `lang`, `en`, the default, or `ru`; and `at`, the place in the lesson it opens at: `riddle`, `riddle-picked`, `stages`; `key-1` to `key-4`, each also with `-hint`, `-wrong` and `-right`, and `key-4-trap`; `fork`, `fork-trap`, `fork-over`, `fork-right`, `fork-2`, `fork-2-trap`, `fork-2-right`; `solo`, `solo-wrong`, `solo-right`; `recog`, `recog-wrong`, `recog-right`; `box`, `box-wrong`, `box-2`, `box-2-trap`, `box-right`, `box-card`; `end`, `end-stages`, `end-adult`. The lesson's words and the interface's labels follow `lang`: the English are the module's, the Russian what the module's translation would give. Its template is in `<x-dc>`; the scenes, each step's check, the judge of the format's check `marks`, the panel laid by the kind's sizes and the class `Component` are in the script after it.
- The other `.dc.html` files — eight boards, each `Main` at one place. In Russian, on an iPad: `Klyuch-lovushka` (`key-4-trap`), `Razvilka` (`fork-trap`), `Sam` (`solo-wrong`), `Konec-vzroslyy` (`end-adult`); at 390 × 844: `Phone-klyuch` (`key-1-wrong`) and `Phone-sam` (`solo`). In English, on an iPad: `En-klyuch` (`key-2`) and `En-razvilka` (`fork-right`).
- The words the mockup shows are proposals of the lesson's, which its file may word otherwise; it then wins. The first hint of Сам is the task's own leading question, its other two are the mockup's. The shapes are stand-ins; `balance` draws its own.
- In the mockup a mouse is both the pen and the finger: a press that stays put over a part that takes a tap now is a tap, anything else a stroke. «нажать за ребёнка» plays a step wrong or right. On a phone the mockup's tutor panel shows its last words alone, a hint or a verdict in place of the step's line, as a panel scrolled to its end would.

## The lesson

About 15 minutes, six stages, with a small story: Mia hid a number in each shape, and now every row has two kinds of them. The technique it gives is new to the box: `add-all-pairs`, "Add all the pairs", «Сложи все пары», of the module's technique catalog. Its tasks are of the module's class `shapes-stand-for-numbers`. Its title is "Three pairs of shapes", «Три пары фигур», which names what the rows look like and not what to do with them, since the riddle stands under it; the cards of Узнай label the class by the topic's title, "Balances and shape numbers", «Весы и фигуры-числа». The class's signals: three things, told two at a time · no row can be read alone · what are all three? · what is one of them?

The traps are the topic's mistakes. The one the lesson turns on is `pairs-not-halved`, the sum of the rows taken for one of each shape: Развилка has it. `stopped-early`, all three given where one is asked, is the trap of Ключ's last step and of Шкатулка's. Only what the lesson flags as a trap turns the chip «Ловушка» on; every other wrong tap or state gets its words alone.

| Stage | What the child does | How | What is checked | Kind | Evidence |
|---|---|---|---|---|---|
| 1 Загадка | guesses which number the star is | a tap on a number among the options, or «Пока не знаю» | nothing | `balance` | none |
| 2 Ключ | four steps: adds the three rows, takes half, chooses the row to take off, chooses the number | taps on the rows and on the button "Half" of the widget, then two single choices | steps 1 and 2, what the new row holds, at «Проверить»; steps 3 and 4 at the tap | `balance` | none |
| 3 Развилка | says what makes one of each shape: the whole sum, the sum without a row or half of it; then the number | a pick in the tutor's panel that plays its move, then a tap on a number | the pick, then the number at the tap | `balance` | none |
| 4 Сам | four tasks of the topic; the mockup shows the third | taps and the pen, both for the child's own work, and a tap for the answer | the answer, by the task's key | `balance` | the tasks' attempts |
| 5 Узнай | which of three tasks is of today's class, without solving it | a tap on a task | the tap | `cards` | none |
| 6 Шкатулка | the riddle's rows again: adds and halves in one step, taps the star's number, says why, keeps the trick | the widget's taps, a single choice, an option | the new row at «Проверить», the number and the option at the tap | `balance` | none |

**The new row** is what the lesson adds to the panel. Under the task's rows, above the "?" row, stands a place for the sum, empty at first, "the added rows go here". A tap on a row of the task joins it to the new row, and a second tap takes it out: the new row holds the shapes of the rows added, gathered by kind, and their total, which the widget works out — the step is what to add, not the adding. A row that is in wears its number on violet, the tint of the new row. The button "Half", «Половина», at the right of the "?" row, takes half of the new row where every count and the total are even, and gives the half back at a second tap. The task's own rows never change. On a halved row a tap on a task's row takes it off.

**Ключ**, scene `key`: "Same shape, same number. Which number is the square?" — row 1: a red triangle + a blue circle = 17; row 2: the circle + a green square = 13; row 3: the triangle + the square = 20; row 4: the square = ?; the options 5, 8, 12, 25, 33. The triangle is 12, the circle 5, the square 8. The options stay hidden on steps 1–3, and the button stands on step 2 alone, so a step's targets stand in sight together on a phone and none offers what a later one takes. The one move that runs ahead is a tap on a row once the half is taken, which takes the row off: step 2 has words for it.

| Step | Role | The child | Right | A wrong tap or state and the lesson's answer |
|---|---|---|---|---|
| 1 | Заметить | "No row tells one shape alone. So add the rows: tap them one by one." Taps the rows into the new row | rows 1, 2 and 3 joined: two of each, 50. "Yes! Look at the new row: every shape is there twice. Together they make 50." | nothing added, the state the step opened with: «Лист пуст», no mistake counted, "Tap the rows one after another. Each goes into the new row."; two rows, three states: "Here the circle is twice, the others once. Row 3 is not in yet.", and so for the triangle and row 2, the square and row 1; one row, three states: "That is row 1 alone. Add the other two rows to it." |
| 2 | Проба | "Two triangles, two circles, two squares: 50. What do one of each make?" Taps "Half" | the three rows joined and halved: one of each, 25. "Yes: one triangle, one circle and one square make 25." | the row not halved, the state the step opened with: «Лист пуст», "The new row still holds two of each. Tap “Half” under it."; halved and a row taken off, three states: "Row 1 is taken off. Tap it again: you need all three shapes now.", and so for rows 2 and 3; any other, a row taken out of the sum: "A row is out again. Tap it to put it back, then tap “Half”." |
| 3 | Проба | "One of each makes 25. Which row do you take off so that the square alone is left?" A single choice among rows 1–3, judged at the tap | `row-1`: "Yes: row 1 has no square. Take it off, and only the square is left." | row 2: "Row 2 has the square in it. Without row 2, the triangle is left."; row 3: "Row 3 has the square in it. Without row 3, the circle is left." |
| 4 | Вывод | "All three make 25, and row 1 makes 17 of it. Which number is the square?" A single choice among the options, judged at the tap | `number-8`: "8! 25 − 17 = 8. Check: the circle is 5 and the triangle is 12, so every row is true." | 25, the trap `stopped-early`: "25 is all three shapes together. The question asks for the square alone."; 33, `pairs-not-halved`: "33 is 50 − 17. But 50 holds every shape twice. Take 17 off the half, 25."; 5 and 12, `answered-other-question`: "5 is the circle. The question asks for the square.", "12 is the triangle. …" |

Step 3 only rings the row: the widget does not take it off, since the new row would then read "the square = 8" and step 4 would ask nothing. The ring stays on row 1 in step 4, which expects it again. The hints: 1 "A row you add goes into the new row below. How many rows are there to add?"; 2 "Two of each are two equal sets. One set is half of 50."; 3 "Look in each row for the square. Which row does not have it?"; 4 "Cover the triangle and the circle in the new row. What is left of 25?". The halving of 50 is the widget's, so the step asks no fact outside the times tables.

**Развилка**, scene `fork`: "Same shape, same number. What do all three make?" — row 1: a purple diamond + a yellow star = 22; row 2: the star + an orange circle = 25; row 3: the diamond + the circle = 33; row 4: the diamond + the star + the circle = ?; the options 22, 40, 47, 80. The diamond is 15, the star 7, the circle 18. Both steps open with the three rows already joined, 80, which the view plays: an option of a fork plays one move, and the choice here is what to do with the sum.

- Step 1, "The rows make 80. Get one of each!", a fork of three, picked in the tutor's panel:
  - "80: the whole new row", told in words alone, for the panel shows that row — the trap `pairs-not-halved`: "Count the shapes: every one is there twice. 80 is two of each, not one.";
  - "47: the new row without row 3", the move that takes row 3 out — `wrong-operation`, taking away where the sum is to be shared: "One diamond and one circle are gone, but the star is still there twice.";
  - "40: half of the new row", the move `halve` — right: "One diamond, one star, one circle: 40.".
- Step 2, the number, a single choice at the tap on the scene as the step opened, not as the right pick left it, which would show the answer: `number-40`, "40! The new row holds two of each shape, so one of each is half of 80."; 80, the trap again: "80 holds every shape twice. Take half of it."; 47: "47 is rows 1 and 2 together. The star is there twice."; 22, `missed-case`: "22 is row 1 alone. The circle is not in it.".

**Загадка and Шкатулка**, the same rows in two scenes, `riddle` with no place for a new row and `box` with it: "Same shape, same number. Which number is the star?" — row 1: a yellow star + a pink heart = 13; row 2: the heart + a blue moon = 11; row 3: the star + the moon = 16; row 4: the star = ?; the options 4, 7, 9, 20, 29. The star is 9, the heart 4, the moon 7. Here the row to take off is the second, not the first as in Ключ.

- Загадка: "Mia hid a number in each shape. Which number is the star? Just try — there is no score." The guess is a tap on a number, answered «Запомнено».
- Шкатулка, step 1, "The riddle’s rows again! Now make one star, one heart and one moon.": the state of the three rows joined and halved, 20, at «Проверить». Joined and not halved: "Every shape is there twice, 40 in all. Now take half."; halved and a row taken off, three states, in the words of Ключ's step 2; nothing added: «Лист пуст», "Tap the rows one after another. Then tap “Half”."; any other: "Not every row is in the new row yet. Which one is still out?".
- Step 2, "One of each makes 20. Take off the row with no star. What is left?", a single choice: `number-9`, "9! All three make 20, and row 2 takes 11 of it: 20 − 11 = 9."; 20, the trap `stopped-early`: "20 is all three shapes together. The question asks for the star alone."; 29, `pairs-not-halved`: "29 is 40 − 11. But 40 holds every shape twice. Take 11 off 20."; 4 and 7, the heart and the moon.
- Why 9, of four: "Two of each make 40, one of each 20. The heart and the moon take 11, so 9 is left" right; "All three rows make 40" and "13 is more than 11" wrong, each true and no reason; "My grown-up knows why now", «Взрослый уже знает почему», right. Then the card of the trick.

**Сам**, four twins of tasks of the topic, each with the task's statement, numbers and traps, its scene the kind's rows and a slot `choice` of the task's five options, in this order:

| Twin | Of the task | What it asks | Answer |
|---|---|---|---|
| `shape-sums-balance-melons-in-kilograms` | `shape-sums-melons-in-kilograms` | three melons and 3 kg against 10 kg and 8 kg: a weight beside things alike | 5 |
| `shape-sums-balance-one-of-each-shape` | `shape-sums-one-of-each-shape` | rows of 41, 52 and 47, all three together | 70 |
| `shape-sums-balance-secret-code-diamond` | `shape-sums-secret-code-diamond` | rows of 24, 19 and 17, one of the three | 6 |
| `shape-sums-balance-triangles-and-moons` | `shape-sums-triangles-and-moons` | three triangles and a moon 100, a triangle and three moons 60: two rows added, halved twice | 30 |

The mockup shows the third. Its scene has the new row, the button and the options at once, all the child's own work, unchecked; the answer goes in `app`'s button. Its wrong answers have the task's words: 11 "That is the heart. Look for the diamond.", 13 "That is the moon. Look for the diamond.", 30 "That is all the shapes together. Go on.", 36 "Your sum holds each shape more than once.". Its ladder: "Which rows give a total, and can you read any of them alone?"; "Add all three rows. How many times is each shape there?"; "Take half. Then take off the row that has no diamond.". Until the debt row Д360 is closed, `app` gives a touch on the sheet of a task whose answer is a choice to the pen, so the panel's taps of Сам wait on it.

**Узнай**, scene `recognize` of `cards`, three cards that all weigh crates, so that the way of telling is what differs: "One crate weighs 3 times as much as another. Both weigh 24 kg. How much is the light one?" — "There one crate is 3 times the other — it is How many times as many."; "Red and blue crates weigh 8 kg. Blue and green, 9 kg. Red and green, 11 kg. What do all three weigh?" — the class; "There are 7 crates. Each weighs 4 kg. What do they all weigh?" — "There the crates are all alike — it is Groups, times and sharing.". The hint: "Look for three things and a number for every two of them.".

Every number of the lesson's texts is 100 at most and every sentence 18 words at most; no row of the riddle, Ключ, Развилка or Шкатулка is a row of a task of the topic, and none of its three sets of totals, 17, 13 and 20; 22, 25 and 33; 13, 11 and 16, is a task's or an example's of the topic's idea. The keys of Сам in the words their tasks forbid — "six", "seventy", "make 70", "5 kg", "thirty", "triangle is 30" — stand in no line of the lesson.

## The mechanics, beyond the lesson of grade 2

The sheet, the tool bar, «Проверить», the verdicts and their rings, the tutor's panel, the stages' pop-over, the end and the adult's card are grade 2's, unchanged. What differs is on the widget's panel:

- **The parts.** The new row is a part of its own, `sum` in the mockup, with its sides and items as a row's, `sum-left-3`; it has no number, so the "?" row keeps its own, 4. The button is the part `halve`. The names are the widgets task's to settle, and the lesson takes them.
- **Nothing moves.** The place of the new row stands from the first state as wide as all the rows added, and the button's place is beside the "?" row, so a tap changes what the place holds and no other line shifts. The panel grows at its bottom alone, when a step shows the options.
- **The targets** are whole rows, the button and the pills. Where a scene has the new row, no number is written into a shape and a shape takes no tap: the row under the finger is what moves.
- **The phone**, 390 × 844: the panel is 298 wide. Its five lines, the button and the options take 250 px and stand in sight together under a statement of two lines and an instruction of one, with a shape of 26, a sign's room of 13, a line 35 high with 3 between two, the button 100 × 32 and a pill 40 × 34. The new row in full, six shapes and a total, is 260 wide beside the 20 of the rows' numbers. So a statement of this lesson is two short sentences and an instruction one line. In Сам the task's own statement is longer, five lines in Russian: `app`'s answer button then lies beside the "?" row, so "Half" stands to the left of it there, clear of the button, and the options, the child's draft, reach under the sheet's edge. On an iPad the panel is 630 and the kind's sizes stand: a shape 44, a line 68, the button 150 × 48.
- **The Fork on a phone**: the tutor's line above the options is one short sentence, so that the words of all three options stand in sight before a pick, the third's lower edge at the fold.

## What this lesson needs that is not there yet

What the map names for the kind `balance`, and this lesson cannot go without:

- `join`, a row of the task into the new row and out again, two rows or more; `halve` of a row whose every count and total are even; a row taken off the new row, halved or not;
- a goal on a scene no row of which tells a shape alone: the number of one shape, and of all three together, `weight`.

What the map does not name:

- **A goal of a state.** Steps 1 and 2 of Ключ and step 1 of Шкатулка expect what the new row holds, and a step's expected state must meet its scene's goal or its own: the kind needs a goal such as "two of each" and "one of each" in the new row, with its proof. `values`, the numbers written, does not say it.
- **The place of the new row before it holds anything**, a part from the first state, and its shapes gathered by kind whatever the order of the taps.
- **Hiding**: a step hides the button `halve`, as it hides the options.
- **No number written beside the new row.** Three shapes that may each hold one of five numbers, times the number chosen, times what the new row holds, is some 15,000 states, past the kind's limit of 3,000; with no number written it is under a hundred. A scene with `join` has no `swap`.
- **Five lines on a phone laid closer**, as the sizes above, or the options fall under the fold.
- **The gesture**: a tap on a row and the button "Half", with the button's word in both languages.

For Сам alone, by its cost: numbers past 99 in rows, totals and the options — 140, 93, 100 and 160 —, two halvings one after the other, and a unit beside a number, "kg", with three things alike shared by 3. Without the last, the melons' rows are drawn for the pen, and the answer is still the task's button. If numbers past 99 do not come, two of the four twins wait: `one-of-each-shape` and `triangles-and-moons`.

## Where the work falls

- **`widgets`**: the kind `balance`, all of the section above, with the scenes `key`, `fork`, `riddle`, `box` and the four of Сам among its vectors.
- **`modules`**: the lesson `lessons/shape-sums.yaml`, its class in `classes.yaml`, the four twins, the Russian translation; the leak check over the words above.
- **`app`**: nothing new; Д360 for the panel's taps in Сам.

## The adult's card

- **Today's idea**: three shapes are told in pairs, and no row can be read alone. Add all three rows: every shape is then there twice. Half of that sum is one of each shape. Take off the row that does not have the shape asked, and that shape is left.
- **Draw it**: write the three rows one under another, add them, and ring two equal sets of shapes — "17 + 13 + 20 = 50 → 50 ÷ 2 = 25 → 25 − 17 = 8".
- **Spot such a task**: three things, told two at a time; no row can be read alone; what are all three? · what is one of them?
- **Ask, don't tell**: "Is there a row you can read alone?", "How many times does each shape stand in the new row?", "Which row has no square?"
- **Mistakes and what to say**: gives the whole sum, 50 — "How many triangles are in that sum?"; takes a row off before taking half — "Is there one of each shape here, or two?"; stops at all three, 25 — "Does the question ask for all three, or for one?"; guesses number after number — "What do all three rows tell together?"
- **Please don't**: say that every shape is there twice; name the row to take off; do the adding or the halving for the child.
- **A game, five minutes, no screen**: hide buttons under three cups. Say how many are under the first and the second together, under the second and the third, and under the first and the third. The child finds how many there are in all, then under each cup. Then swap roles.
- **How to praise**: the way, not the answer — "You looked for a row to read alone, and when there was none, you added them all."
