# The interactive lesson «One true, one false», grade 4

A brief and a mockup for the interactive lesson of the course "Olympiad Maths", grade 4, on the topic `true-and-false` of `olympiad-tasks-4`, built as `lessons/true-and-false.yaml` of that module. Its row of the course's map is in [course/lessons-grade-4.md](../course/lessons-grade-4.md). Grade 3's lesson of the topic, [lesson-3-true-and-false/](../lesson-3-true-and-false/README.md), is its model, not its text: there each child said one sentence, and two that quarrel showed where the one lie was. Here each child says two things, one true and one false, and nothing on the sheet tells which. So an answer is supposed, the sentences are read two by two, and the first pair that comes out alike ends the row; the answer whose row goes to its end is the one.

What a lesson on the sheet is, which marks a tap puts, what a single choice is and what every widget kind must give a lesson are the decision log's; how a step's marks are judged is the format's check `marks`. Every step is deterministic: the program judges a mark at «Проверить» and a single choice at the tap, with no AI, and the pen's strokes are the child's own. This brief says what this lesson needs beyond them. Where the mockup differs from the brief, the brief wins.

## The files

- `Main.dc.html` — the whole lesson, one component, with its props `device`, `ipad` or `phone`; `lang`, `en` (the default) or `ru`; and `at`, the place in the lesson it opens at: `riddle`, `riddle-hint`, `riddle-picked`, `riddle-unsure`, `stages`; `key-1` to `key-5`, each also with `-hint`, `-trap`, `-wrong` and `-right`; `fork`, `fork-hint`, `fork-trap`, `fork-wrong`, `fork-way`, `fork-2`, `fork-2-hint`, `fork-2-trap`, `fork-2-wrong`, `fork-right`; `solo`, `solo-wrong`, `solo-right`; `recog`, `recog-wrong`, `recog-right`; `box`, `box-hint`, `box-trap`, `box-1-right`, `box-2`, `box-2-wrong`, `box-right`, `box-why-wrong`, `box-why`, `box-card`; `end`, `end-adult`. `fork-way` is the right way chosen, `fork-right` the right child after it. The lesson's data in both languages, each step's check as the module would write it, and the layout of the kind are in the script after the template.
- Eight boards, each of which imports `Main` at one place. In Russian, on an iPad: `Klyuch-lovushka` (`key-1-trap`), `Razvilka` (`fork-trap`), `Sam` (`solo-wrong`), `Konec-vzroslyy` (`end-adult`); on a phone: `Phone-klyuch` (`key-4-right`), `Phone-sam` (`solo-wrong`). In English, on an iPad: `En-klyuch` (`key-5-right`), `En-razvilka` (`fork-way`).
- A text this brief does not quote — a tutor's line, the praise of a step, the Russian of every line — is in the mockup, for the module's lesson to take.
- The panel is laid by the kind's own sizes at 298 and at 630 CSS px, and its heights are the kind's; the pictures are the picture set's; those it draws on Узнай's cards are stand-ins, and the lesson has none. The pills «макет · …» and «нажать за ребёнка», which makes a step's marks wrong or right, are the mockup's. In the mockup a mouse is both the pen and the finger.
- Of Сам the mockup draws the second task.

## The lesson

About 15 minutes, six stages, with no story: a hidden bell, then a hidden medal. The title is "One true, one false", «Одна правда из двух». The technique it gives is `suppose-and-check`, "Suppose and check", «Предположи и проверь», of the module's technique catalog. Its tasks are of the class `find-who-tells-the-truth`. The traps are the topic's mistakes: `trusted-a-liar`, `rule-unchecked`, `one-clue-only`. Only an entry the lesson flags as a trap turns the chip «Ловушка» on; every other wrong tap gets its own words alone.

The names of the lesson's scenes — Nora, Eli, Tim; Lena, Finn, Tess — are in no task of the topic. Tim is also short enough for the head of a table's row on a phone, where a longer name falls to 9 px. The lesson's scenes repeat no task of the topic, and none of its lines outside Сам holds a leak phrase of the four tasks there.

| Stage | What the child does | How | What is checked | Kind | Evidence |
|---|---|---|---|---|---|
| 1 Загадка, 1 min | guesses who surely does not have the bell, when only Nora speaks | a tap on a name, or «Пока не знаю» | nothing | `logic`, the tellers | none |
| 2 Ключ, 4 min | five steps: supposes Eli, then Tim, crosses both out, supposes Nora to the end of her row, names her | taps of ✓ and ✗, taps of a cross, a tap on a name | steps 1 to 4 at «Проверить», step 5 at the tap | `logic`, the tellers and the table | none |
| 3 Развилка, 2 min | the medal with no table: chooses the way and sees each wrong one played, then taps the child | a pick in the tutor's panel, then a tap on a name | both at the tap | `logic`, the tellers and the bar | none |
| 4 Сам, 5 min | four tasks of the topic | the pen for the child's own work, a tap for the answer | the answer, by the task's key | `logic`, the tellers, three of the four with a table | the tasks' attempts |
| 5 Узнай, 1 min | which of three tasks is like today's, without solving it | a tap on a card | the tap | `cards` | none |
| 6 Шкатулка, 2 min | the riddle again: every row of its small table, the row that breaks, why, the technique | taps of ✓ and ✗, a tap on a row, a pick | the cells at «Проверить», the rest at the tap | `logic`, the tellers and the table | none |

### Ключ

"Now all three speak, and each says one true thing and one false thing. Who has the bell?" — «Теперь говорят все трое, и у каждого одна фраза верна, а другая нет. У кого колокольчик?»

The scene: `truth` with `look` `people`, the prize `bell`, the rule `half-true` with the words "Each says one true and one false thing.", `table`, the options the three children and "It cannot be told", the goal `{"where": "prize"}`, its key `box-nora`. The table has a row for the bell with each child and a column for each sentence, two under each name.

| The bell is with | Nora: "I have the bell." | Nora: "Eli has the bell." | Eli: "I do not have the bell." | Eli: "Tim has the bell." | Tim: "Nora does not have the bell." | Tim: "Eli does not have the bell." | |
|---|---|---|---|---|---|---|---|
| Nora | ✓ | ✗ | ✓ | ✗ | ✗ | ✓ | every pair keeps the rule |
| Eli | ✗ | ✓ | ✗ | ✗ | ✓ | ✗ | Eli's pair is alike: stop |
| Tim | ✗ | ✗ | ✓ | ✓ | ✓ | ✓ | Nora's pair is alike at once: stop |

The program expects only the cells before the stop, and the rest of a broken row takes no tap: to stop is part of the technique.

| Step | Role | The child | Right | A wrong mark and the lesson's answer |
|---|---|---|---|---|
| 1 | Проба | supposes that Eli has the bell and fills four cells of his row, Nora's pair and his own | ✗ ✓ ✗ ✗ | ✓ on "I do not have the bell", the trap `trusted-a-liar`: "That is what Eli says. But in this row the bell is with him!"; any other cell, a question about the sentence it comes from: "Nora says that she has the bell. Who has it in this row?"; an empty cell: "One cell is still empty. Each sentence has a cell of its own." |
| 2 | Проба | supposes that Tim has it and fills Nora's two cells of his row | ✗ ✗ | ✓ on "Eli has the bell", the trap `trusted-a-liar`: "That is what Nora says. But in this row the bell is with Tim."; the other cell and an empty one as in step 1 |
| 3 | Вывод | crosses out in the table everyone who surely does not have the bell: a `cross_out` on the three heads of the rows | `head:in-eli`, `head:in-tim` | Nora crossed too, the trap `rule-unchecked`: "Nora’s row is still empty: nobody has checked it yet."; Tim left: "Look at Tim’s row. Did Nora’s two sentences keep the rule?"; Eli left: "Look at Eli’s row. Did his own two sentences keep the rule?" |
| 4 | Проба | supposes that Nora has it and fills all six cells of her row | ✓ ✗ ✓ ✗ ✗ ✓ | ✓ on "Nora does not have the bell", the trap `trusted-a-liar`: "Tim says that Nora does not have the bell. But in this row she has it!"; every other cell its own question; an empty one: "Nothing is broken here yet, so go to the end of the row." |
| 5 | Вывод | taps the child among the options, a single choice | `box-nora` | `box-eli` and `box-tim`, the trap `trusted-a-liar`: "Nora does say so. But look at Eli’s row: he has two ✗ there." and its like; `box-untold`: "You checked three rows, and two of them are crossed out. How many are left?" |

Step 4 comes after two of three are out, and the tutor says why it is needed: "One child is left, but that is not yet a proof." The row of options stands on step 5 alone; the steps before hide it, and nothing above it moves when it comes.

The supposition is told in words, and the child makes it on the table: the kind's `suppose` would write the signs itself, which is what the child has to do. The signs go into the table's cells and not into squares beside the sentences, as a mark stays for the whole stage, and one sentence is true in one row and false in the next.

### Развилка

"Lena, Finn and Tess play too, and one of them has a medal. Who has it?" The rule is the same, the table is gone, and the tutor says so. Lena: "I do not have the medal.", "Finn does not have the medal."; Finn: "I have the medal.", "Tess does not have the medal."; Tess: "I have the medal.", "Lena has the medal." The scene plays `suppose`, with the goal `{"where": "prize"}` and the key `box-lena`.

| The medal is with | Lena | Finn | Tess | |
|---|---|---|---|---|
| Lena | ✗ ✓ | ✗ ✓ | ✗ ✓ | every pair keeps the rule |
| Finn | ✓ ✗ | ✓ ✓ | ✗ ✗ | Finn's pair is alike |
| Tess | ✓ ✓ | ✗ ✗ | ✓ ✗ | Lena's pair is alike |

First the way, a fork with the kind's options hidden. A supposition lays the medal by the child, a faded ✓ or ✗ by each sentence, a red ring round the first pair alike and its words in the bar:

- "Lena says: not me and not Finn. So Tess has it." — `{"suppose": {"case": "in-tess"}}`, the trap `trusted-a-liar`, "Lena: both are true.", «Лена: обе фразы верны.»: "That trusts Lena twice! But just one of her two sentences is true.";
- "One of Lena’s two is false. So Lena or Finn has it: check both." — words alone, right: "Yes! Her false sentence names the one who has it. Now only two are left to check.";
- "Finn says that he has it. So Finn has it." — `{"suppose": {"case": "in-finn"}}`, the trap `rule-unchecked`, "Finn: both are true.": "Then Finn’s second sentence is true as well: Tess does not have it. Two true ones break the rule."

The right way plays no case, as it leaves two of them open. Then the child, a single choice of the four options: `box-lena`, right, "Lena! With Finn, both of his sentences come out true. With Lena, each child is right just once."; `box-finn`, the trap `rule-unchecked`: "Suppose that Finn has it. Now read both of his sentences: is one of them false?"; `box-tess`, the trap `trusted-a-liar`: "If Tess has it, both of Lena’s sentences are true. The rule allows just one."; `box-untold`, the trap `one-clue-only`: "Two children are left, and you can check them. Suppose that Finn has it and read his two sentences."

### Загадка and Шкатулка

"Nora, Eli and Tim play a game, and one of them has a bell. One of Nora’s two sentences is true, the other is false. Who surely does not have the bell?" — «Нора, Эли и Тим играют, и у кого-то из них колокольчик. Одна фраза Норы верна, другая нет. У кого колокольчика точно нет?» Nora says "I have the bell." and "Eli has the bell."; Eli and Tim say nothing. The rule's words are "Nora: one is true, one is false." The options are the three children.

| The bell is with | "I have the bell." | "Eli has the bell." | |
|---|---|---|---|
| Nora | ✓ | ✗ | it can be |
| Eli | ✗ | ✓ | it can be |
| Tim | ✗ | ✗ | it cannot be |

Nobody says a word about Tim, and he is the only one of whom something is certain: that is the riddle's surprise. The kind has no goal that asks who does not have the prize, and the scene names none: the riddle judges nothing, and Шкатулка's answer is one row of the table by the step's own check. The two scenes have one content: the riddle's with no table, Шкатулка's with `table` and its row of options hidden throughout.

In Загадка the tap is the kind's `choose`, its ring blue, its verdict «Запомнено» with the name. Шкатулка is two steps, a reason and the technique's card:

- a `tick` on the six cells. ✓ on Tim's second cell is the trap `trusted-a-liar`: "That is what Nora says. But in the last row the bell is with Tim."; every other wrong cell has a question about its sentence and its row, an empty one: "One cell is still empty. There are three rows: Nora, Eli and Tim.";
- "Tap the row of the child who surely does not have the bell.", a single choice of the three rows: `row:in-tim`, right, "It is surely not Tim! Nora or Eli? That cannot be told."; the other two: "Here is one ✓ and one ✗: the rule holds, so this can be. Look for a row that cannot.";
- why, a fork of words with an instruction of its own on the sheet, "Choose why it is surely not Tim.", as on a phone the tutor's question goes up out of sight above the four options; the right one is second, and the hint shows Tim's row: "Nobody says a word about him.": "That is so, but it is no reason. What would Nora’s two sentences be if he had the bell?"; "With Tim, both of Nora’s sentences are false.", right: "That’s it: two false sentences at once break the rule, so Tim is out."; "Nora says that Eli has the bell.": "That may be her false sentence. In which row is the rule broken?"; and "My grown-up already knows why", «Взрослый уже знает почему», which is right too. «Положить в шкатулку» stands on this step alone.

The card of the technique has the catalog's words and the drawing of Ключ's table by hand: Nora's row in a ring, the pair alike in the other two in a ring of its own, "stop!" after it, the two names crossed out.

### Сам

Four tasks of the lesson's class on `logic`, each the twin of a task of the topic with an answer slot `choice`, every text of it that task's but the picture, which the widget draws:

| The twin | Its task | Its thought | Table | Key | Difficulty |
|---|---|---|---|---|---|
| `true-and-false-logic-guitar-doors-one-with-or` | `true-and-false-guitar-doors-one-with-or` | four doors, one sign true, one sign with "or" | none | the 4th, door 4 | 1 |
| `true-and-false-logic-parrots-and-the-spoon` | `true-and-false-parrots-and-the-spoon` | four who each say one true and one false thing | a row for each parrot | the 2nd, Tup | 2 |
| `true-and-false-logic-raj-trusts-two-friends` | `true-and-false-raj-trusts-two-friends` | knights and liars, "and" and "or" in a sentence | two rows, `try` on Raj | the 5th, Tia and Eda | 3 |
| `true-and-false-logic-uma-speaks-about-herself` | `true-and-false-uma-speaks-about-herself` | knights and liars, one who speaks of herself | two rows, `try` on Uma | the 5th, Uma and Kai | 4 |

The tutor's opening line names no row and no pair, as the first task has no table and the last two no pairs. The first two teach the lesson's own reading, a sentence at a time and then a pair at a time; the last two carry the same supposition to knights and liars, where a sentence with "and" or "or" has two parts to check. The hint before a verdict names the technique; the first rung is the task's own leading question. In the parrots the second rung supposes Bop and stops at the first pair alike, the third asks which other parrot it can be. After the answer the child picks the technique that helped among "Suppose and check", "Make a table" and "Tick them off".

### Узнай

Three cards of `cards`, all three about a ticket and the same children, so the picture does not give the class away:

- "Ida, Gus and Emil each have a thing, a cap and a seat. The ticket goes with the red cap, the red cap with seat 1. Ida has seat 2, Gus has seat 3. Who has the ticket?", three lists, as its lesson has — "Every clue there is true. It is “Three lists at once”. Look for a task where some words are false.";
- "A ticket is picture side up. Ida and Gus take turns to turn it over, 15 times in all. Is the picture up now?" — "Nobody says anything there, only the turns count. It is “What never changes”.";
- "Ida, Gus or Emil has a ticket. Ida: “I have it. Gus has it.” Gus: “I have it. Emil has it.” Each is right just once. Who has it?" — the class, third. Gus has it: with Ida he would be wrong twice, with Emil she would.

The Russian of the second says «кладут его другой стороной», as «переворачивают» does not fit a card's line on a phone. The tap on the class shows its signs: each says two things; one is true, the other is false; knights and liars; "and" or "or" inside one sentence; who has it? · who tells the truth?

## The numbers, checked

The kind's own solver read every scene of the lesson and of Сам: Ключ gives `box-nora` alone, Развилка `box-lena` alone, the four tasks their keys above; the riddle's scene, with no goal, reads as valid, and its three cases come out as in the table. The tables of ✓ and ✗ above, the signs a supposition draws and the pair it rings are the solver's. A program put every wrong mark, one at a time, into the steps of cells: each has words of its own, none falls to the step's common line.

## The mechanics

- **The parts** are the kind's: `"rule"`, a pair `"says:eli"`, one sentence `"says:eli:1"`, a row of the table `"row:in-eli"`, its head `"head:in-eli"`, a cell `"cell:in-eli:nora:1"`, an option `"box-nora"`. On a phone a cell is 36 by 32, a head 58 by 32, an option 46 by 52; on an iPad a cell is 60 by 44. In the parrots, with eight columns, a cell of a phone is 29 by 32. No target needs widening.
- **The heights** of the panel on a phone: Загадка 268, Ключ 318 and 396 with the options, Развилка 212 and 280, Шкатулка 318; on an iPad 317, 415 and 493, 261 and 329, 415. A fourth child in Ключ would make it 398 and 476 on a phone, past what a step may take, so the silent children stand in Загадка and Шкатулка only.
- **Hints.** «Подсказка» before a verdict asks a question and shows a part by `highlight`, never the answer: the riddle `says:nora`; Ключ `row:in-eli`, `row:in-tim`, `rule`, `row:in-nora`, `rule`; Развилка `says:lena`, then `says:finn`; Шкатулка `row:in-nora`, `rule`, then `row:in-tim`.
- **«Проверить»** judges the cells and the crosses; a single choice is judged at its tap. The third wrong try calls the grown-up. An empty check has `app`'s own lines, one for ✓ and ✗ and one for a cross.
- **The right answer moves**: Ключ first, Развилка's way second and its child first, Узнай third, Шкатулка's row third and its reason second; in Сам fourth, second, fifth and fifth.
- **The phone**, 390 × 844: the sheet scrolls. Ключ and Шкатулка open at the panel's foot, with the table, the sentences, the rule and the step's instruction in sight together; on step 5 of Ключ the row of options takes the instruction's place, and the tutor's line asks the question. The way of Развилка, Сам and Узнай open at the statement's top; in the parrots the child scrolls down to the table, as the statement, four rows of sentences and the table are taller than the sheet.

## What this lesson needs that is not there yet

- **Nothing** for the lesson: its scenes stand among the vectors of `logic` in `widgets` as `true-and-false-4-riddle`, `-key`, `-fork` and `-cases`, the last for Шкатулка, and the four of Сам under the names of their tasks.
- **A touch in the table of Сам**, the debt row Д360: today the child writes ✓ and ✗ there by the pen.
- **Pictures on the cards of Узнай**: the cards are words alone, as in the module's other lessons of the grade.
- **Wishes for the pool alone**: tasks with five or six speakers or with "exactly two are true", the debt row Д116 of `widgets`.

## Where the work falls

- **`widgets`**: the vectors, the bar's Russian words, «обе фразы верны» and «обе фразы неверны», and the lesson's walk in the browser, `template/logic-true-and-false-4.engines.test.ts`; the kind's code is unchanged.
- **`modules`**: `lessons/true-and-false.yaml` of `olympiad-tasks-4`, the class `find-who-tells-the-truth` with its title, "Tasks on truth and lies", «Где правда, а где ложь», its description and signals, the example of the technique, the four tasks of Сам and the Russian. The module's words win over the mockup's where they differ: the two alike in a pair are "two ✓ or two ✗", as a sign, «надпись», is what stands on a door.
- **The format, `canvas` and `app`**: nothing new.

## The adult's card

The mockup gives it in both languages; the English is the module's `for_adult`. Its drawing is the one of the technique's card.

- **Today's idea**: each child says two things: one is true, the other is false, and nobody tells which. So suppose an answer and read the sentences two by two. As soon as one child has two true or two false sentences, that answer is out: stop and suppose the next one. The right answer goes through every pair.
- **Draw it**: a row for each answer you may suppose, and two cells for each speaker. Go along a row, put ✓ or ✗, and stop at the first pair alike. Cross that name out. Ring the row that goes to the end.
- **Spot such a task**: each says two things, one true and one false; knights, who always tell the truth, and liars, who always lie; "and" or "or" inside one sentence: both parts must be checked.
- **Ask, don't tell**: "Suppose that it is with him. Is this sentence true then?", "What does the rule say about a pair? Is this pair all right?", "Has every row been checked?".
- **Mistakes and what to say**: believes both sentences of one child — "How many of them are true by the rule?"; checks one pair and stops — "And the others’ words? Do they fit too?"; names one of two who both fit — "Can you show that it is not the other?"; judges a sentence with "and" by one part — "Is the second part true too?".
- **Please don't**: say which sentence is the true one; make the child finish a row that is broken already; take the first answer that seems to fit without checking the rest.
- **A game, five minutes, no screen**: hide a coin under one of three toys. Each toy says two things about the coin: one true, one false. The child supposes a toy and checks the pairs. Then change places: to think up such a pair is harder than to solve it.
- **How to praise**: the way, not the answer — "You did not guess. You supposed, checked the pairs and stopped in time."
