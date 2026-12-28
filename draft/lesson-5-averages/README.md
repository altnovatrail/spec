# The interactive lesson «The mean knows the sum», grade 5

A brief and a mockup for an interactive lesson of the course "Olympiad Maths", grade 5: the topic `averages` of `olympiad-tasks-5`, new to the course. Its shape — six stages on the sheet, every complex component one panel of a standard widget kind — is that of grade 4's lesson [lesson-4-equal-groups/](../lesson-4-equal-groups/README.md), where things that are all alike are told by one of them. Here the things are not alike, and the mean lets the child treat them as if they were: whatever each number is, the mean times how many there are is their sum. So a story of means becomes a story of sums, and a number that joined or left is the difference of two of them. The lesson stands on the kind `bars` in its mode of strips. By the rule of lessons each step is deterministic: the child taps a part of the panel, a number or an option, and the program draws the marks and gives the verdict on the device at once, with no AI, at «Проверить» or, for a single choice, at the tap; the pen draws on the sheet, and nothing reads it. Where the brief differs from the documents, the documents win until a task changes them.

What a lesson on the sheet is, in any kind, is the decision log's entry on the lesson on the sheet; what every widget kind must give a lesson is the entry on `widgets`; how a step's marks are put and judged is the format's check `marks`. Where the mockup differs from this brief, the brief wins. Which topic of grade 5 stands on which kind, and what each lesson waits on, is [the map of the lessons of grade 5](../course/lessons-grade-5.md).

## The files

- `Main.dc.html` — the whole lesson, one component, with its props `device`, `ipad` or `phone`; `lang`, `en`, the default, or `ru`; and `at`, the place in the lesson it opens at: `riddle`, `riddle-picked`, `stages`, `key-1`, `key-1-wrong`, `key-1-trap`, `key-1-hint`, `key-1-right`, `key-2`, `key-2-trap`, `key-2-hint`, `key-2-right`, `key-3`, `key-3-trap`, `key-3-hint`, `key-3-right`, `key-4`, `key-4-trap`, `key-4-hint`, `key-4-right`, `key-5`, `key-5-wrong`, `key-5-hint`, `key-5-right`, `fork`, `fork-trap`, `fork-stop`, `fork-hint`, `fork-right`, `fork-2`, `fork-2-wrong`, `fork-2-hint`, `fork-2-right`, `solo`, `solo-wrong`, `solo-right`, `recog`, `recog-wrong`, `recog-right`, `box`, `box-trap`, `box-right`, `box-2`, `box-2-trap`, `box-2-hint`, `box-2-right`, `box-why`, `box-why-wrong`, `box-card`, `end`, `end-stages`, `end-adult`. The lesson's words and the interface's labels follow `lang`: the English are the module's, the Russian what the module's translation would give. Its template is in `<x-dc>`; the lesson's data — the scenes, each step's check with its words, the judge of the format's check `marks` —, the panel of `bars`, the program's marks drawn over it and the class `Component` are in the script after it.
- The other `.dc.html` files — each a board that imports `Main` at one place. In Russian, on an iPad: `Klyuch-lovushka` (`key-2-trap`), `Razvilka` (`fork-trap`), `Sam` (`solo-wrong`), `Konec-vzroslyy` (`end-adult`); at 390 × 844: `Phone-klyuch` (`key-4-right`), `Phone-sam` (`solo`). In English, on an iPad: `En-klyuch` (`key-5-right`), `En-razvilka` (`fork-right`).
- A text this brief does not quote — the tutor's lines, the praise of a step, the hints — is in the mockup, in both languages, for the module's lesson to take.
- The task the mockup shows in Сам is the brief's own, not the pool's: it holds the place of a task of its sort and shows how the panel stands. The module's lesson takes a task of the topic there, with its own texts. The tutor's line above it is the mockup's: the format gives a task in a lesson no line of its own.
- In the mockup a mouse is both the pen and the finger: a press that stays put over a part that takes a tap now is a tap, anything else a stroke; «нажать за ребёнка» puts a step's taps, wrong or right. The strips are the mockup's drawing, laid by the kind's own sizes.
- The mockup does not draw «Пока не знаю» on the riddle, which `app` gives, nor the first, third and fourth tasks of Сам.

A browser alone shows the files unstyled, as the other drafts; spec's own runtime of `tools/mockup/` renders them.

## The lesson

About 15 minutes, six stages, with a small story: Mira spends a day at a bee farm. The lesson's title is "The mean knows the sum", «Среднее знает сумму», 19 characters. The technique it gives is `sum-from-mean`, "From the mean to the sum", «От среднего к сумме», new in the child's box. Its tasks are of the module's class `level-the-amounts`, new with grade 5. The traps are the topic's mistakes: the lesson shows `parts-miscounted`, `mean-of-means`, `number-from-text` and `stopped-early`. A wrong tap below names the mistake it shows, but only an option the lesson flags as a trap turns the chip «Ловушка» on; every other wrong tap gets the lesson's words alone.

The word is "mean" throughout, as in the module, and «среднее» in Russian; "average" also means "usual" and is not used. The riddle says once what a mean is, for the word is new; no later statement says it again. Every number of the lesson's own scenes is at most 405, and every mean is whole. The hives' numbers behind a mean are never told, and the tutor says so on the Key's first step: the picture draws 15 for each hive because the sum is the same, not because each gave 15.

| Stage | What the child does | How | What is checked | Kind | Evidence |
|---|---|---|---|---|---|
| 1 Загадка, 1 min | what the other of two hives gives, their mean 10 and one of them 12 | a tap on a number, or «Пока не знаю» | nothing | `bars` | none |
| 2 Ключ, 4 min | five steps on four hives and a fifth: the four together, which hives the new mean counts, all five together, the fifth, why it lies so far over the mean | picks, taps on the hives | step 2 at «Проверить», the others at the tap | `bars` | none |
| 3 Развилка, 2 min | picks one of three ways to the mean of two unequal groups and sees whether the 90 still fits, picks again until it does, then why the mean lies nearer 8 | picks in the tutor's panel | the pick, at the tap | `bars` | none |
| 4 Сам, 5 min | four tasks of the topic; the mockup shows the second, a book given away | the pen for the child's own work, a tap for the answer | the answer, by the task's key | `bars` | the tasks' attempts |
| 5 Узнай, 1 min | a task of today's class among four, two of which are, without solving them | a tap on one task | the pick, at the tap | `cards` | none |
| 6 Шкатулка, 2 min | back to the riddle: what the two give together, what the other gives, then why | a pick, a number written, a pick | the second at «Проверить», the rest at the tap | `bars` | none |

**Ключ**, on "Four hives give a mean of 15 jars of honey. With the fifth hive, the mean is 17 jars. How many jars does the fifth hive give?" Three scenes, of which the second and the third keep the first's strip in its place.

- `key`, steps 1 to 3: one strip `hives`, "4 hives, then the fifth", of 4 units told as 15 and a part `more: "same"`, the hive nobody tells; the braces 60 over the four, "?" over the fifth, 85 under the whole.
- `sums`, step 4: the same strip as `five`, and under it `even`, "All five, shared evenly", cut `by` 17, a brace 85 under each.
- `lift`, step 5: `five` with the fifth told, `more: 25`, and `even`.

The strip has another name from step 4 on, so the rings of steps 2 and 3 do not stay on it. The kind reads all three; none has a goal, for no step of the Key expects a state.

| Step | Role | The child | Right | A wrong mark or pick and the lesson's answer |
|---|---|---|---|---|
| 1 | Заметить | picks, in the tutor's panel, how many jars the four give together; the braces 60 and 85 are hidden | 60 | 75 — the trap `parts-miscounted`, its chip «Ловушка»: "75 is 5 × 15. But 15 is the mean of four hives: the fifth is not in it."; 19 — `wrong-operation`: "That adds 4 and 15. But 15 jars are for each of the four hives." |
| 2 | Заметить | rings every hive that the 17 counts; the brace of 60 now stands | the rings on `hives-1` … `hives-4` and `hives-more`, joined into one | the fifth left out — the trap `parts-miscounted`: "The story says “with the fifth hive”. So the 17 counts it too."; one of the four left out: "The first hives have not gone away. The 17 counts each of them."; nothing ringed: «Лист пуст», no mistake counted |
| 3 | Проба | picks how many jars all of them give now; the rings stay | 85 | 68 — the trap `parts-miscounted`: "68 is 4 × 17. Count the hives in the ring again."; 77: "That is 60 and 17. But 17 is the mean of all of them, not the number of the new hive." |
| 4 | Проба | picks how many the fifth hive gives; the strip of five times 17 comes under the first, just as long, both of 85 | 25 | 17 — the trap `number-from-text`: "17 is the mean of all five. With 17 from the fifth, they would give 77, not 85."; 19 — `mean-of-means`: "15 and 19 do have the mean 17. But the 15 stands for four hives: 60 and 19 make 79."; 85 — `stopped-early`: "85 is all five hives. The question is about the fifth alone." |
| 5 | Вывод | picks why 25 is a whole 8 more than 17 | "It lifts each of the other four by 2" | "It came last, so it has the most": "The order changes nothing. Look how much each 15 needs to be 17."; "It lifts the other four by 2 in all": "2 jars lift just one hive from 15 to 17. Four hives need it." |

Step 2 is a ring and not the number 5: "how many hives are there now" is answered by the words alone, while the ring makes the child say which hives the mean is of, and that is the count the trap gets wrong. The second strip comes only at step 4, for its five pieces of 17 would count the hives for the child on steps 2 and 3. The braces 60 and 85 are hidden while a step asks for them; the room they take is the kind's and stays, so nothing moves when they come. The role Запись is not used: the two strips of step 4 are the drawing for the notebook.

**The other scenes**, all of `bars` but Узнай:

- **Загадка** and **Шкатулка**: "Two hives give a mean of 10 jars of honey: so many each, if all the jars were shared out evenly. One hive gives 12 jars. How many does the other give?" The strips `two`, "Two hives", a unit "?" and a part `more: 12`, and `even`, "Shared evenly", cut `by` 10; the braces of 20 under both are hidden on the riddle. The options are 2, 8, 10, 11; the answer is 8, by the goal `value`, and nothing is judged. Шкатулка keeps the statement and takes three steps.
  1. How many the two give together, the numbers and the braces of 20 hidden, three options: 20 right; 22 — the trap `parts-miscounted`: "22 is 12 and 10. But 10 is no hive’s number: it is the mean of both."; 10: "10 is the even share of one hive. There are two of them.".
  2. The scene `box`, `write` with 2, 8, 10, 11, the 20 now standing under `two`: `{"written": 8}` right, by the goal `value`; the view's own state, `{"written": null}`, is «Лист пуст», "Tap a number under the bars: it goes into the part with the “?”."; 10 — the trap `number-from-text`: "10 is the mean of both. 10 and 12 make 22."; 11 — `mean-of-means`: "11 is halfway from 10 to 12. But 11 and 12 make 23, not 20."; 2: "2 is how much 12 is over the mean. 2 and 12 make only 14.".
  3. Why, of four, the 8 kept in the strip and the numbers hidden: "The mean of 10 and 12 is the answer" wrong; "The mean is always one of the numbers" wrong; "Both give 2 × 10 = 20, and 20 − 12 = 8" right; "My grown-up knows why already", «Взрослый уже знает почему», right, with the third's words.

  «Положить в шкатулку» stands on the last step alone, and the stage ends on the card of the trick.
- **Развилка**: "Six small hives give a mean of 8 jars of honey. Three large hives give a mean of 14 jars. What is the mean for all nine hives?" The strips `small`, cut `by` 8, `large`, cut `by` 14, and `nine`, "All nine, shared evenly", of 9 units, the "?" over the first and the brace 90 under all. A strip cut by a size needs its whole told, so the 42 of `large` and what `nine` has more than `small`, 42 too, are braces the view hides. The first step is a fork of moves, "How do you find the mean for all nine?", each option one `suppose` of the unit: "Halfway between 8 and 14" — an 11 in each of the nine, the 90 red, the trap `mean-of-means`: "Halfway is 11, and nine hives with 11 would give 99 jars. But they gave 48 + 42 = 90."; "All the jars, shared by 9 hives" — a 10 in each and the 90 standing: right; "All the jars, shared by 2 groups" — a 45 in each, the 90 red, `parts-miscounted`: "90 ÷ 2 = 45 is the share of a group. Nine hives with 45 would give 405 jars.". The 90 is told, by the brace and the tutor's line, for the fork is about whom to share it among; the sum 48 + 42 is in every verdict. The second step, on `nine` with the unit told as 10, is a choice of why 10 lies nearer 8 than 14: "There are more small hives" right; "The mean is always near the smaller": "Not always: with 3 small hives and 6 large ones it would be 12, nearer to 14."; "The small hives are named first": "The order changes nothing: all nine give 90 jars all the same.".
- **Сам**, four tasks of `bars` with a slot `choice`, `averages-bars-<slug>`, the options in rising order. Three are twins of tasks of the topic, every text the task's own; the fourth is written for the lesson, for no task of the topic lies on strips without its picture telling the first step.
  1. **One joins**, both means told, its number asked, difficulty 2: `averages-singers-and-their-conductor`, seven of 11 and eight of 14, 35, the last of five options. The strips `before`, of n units told as the first mean, and `after`, a whole `into` n + 1 equal parts, `one` of them told as the new mean, the "?" over what `after` has more.
  2. **One leaves**, both means told, its number asked, difficulty 2: `averages-heaviest-pumpkin-on-the-cart`, six of 11 and five of 9, 21, the last of five; the same with `before` the longer. The mockup shows a task of this sort with numbers of its own.
  3. **One joins with its number told**, the new mean asked, difficulty 2: `averages-sixth-tower-of-blocks`, five of 8 and one of 20, 10, the first of five; the number stands over what `after` has more, the "?" over `one` of its parts. Its leak phrases hold "mean is 10", and 10 is the answer of Развилка too: so no line of the lesson says "the mean is 10", «среднее — 10» or "10 blocks".
  4. **One number changes by a told amount**, the new mean asked, difficulty 3: `averages-thinner-book-on-the-shelf`, eight books of a mean of 35 pages, one swapped for a book of 24 pages fewer, 32, the third of five. Both strips have eight parts, the 24 over what `before` has more.

  The goal of each is `value`. Each scene has the operation `take`, though no task asks to cross out a part: without it the kind draws one part of a whole crossed out from the start. A strip has at most 10 parts, so no task counts more than ten after the change. A scene tells nothing the statement does not: a sum the child must find is no brace of the picture.

  Not taken, of the reference tasks: `averages-shells-in-beach-baskets`, four numbers in sight and their mean, no step from a mean; `averages-passengers-in-the-pink-boat`, a mean told as a line across the strips, which the mode has not; `averages-tails-of-two-kites-that-landed`, two groups end to end in one strip of two sizes of parts, which the mode has not either, and with a strip for each group the scene would have to tell their sums, the task's own first step; `averages-book-bus-in-the-hills`, where how many there are is asked; `averages-tickets-for-one-more-puppet-show`, two "if" about one next show, off the lesson. Not taken, of the topic's pool: `averages-slip-in-the-notes-on-birds`, whose brace would tell the 54 between 82 and 28, the task's own first step.
- **Узнай**, four cards of tasks of `cards`, two of them right, and one tap answers — a single choice, `pick: one`, whose `places` expect a loop on both `th1` and `th3`, either of which is right:
  - `th0`: "Ida gives Leo 9 marbles, and now each has 30. How many did Leo have at first?" — "There marbles pass from one child to the other, and no mean is told. It is “Start from ‘now’”.";
  - `th1`: "6 short films have a mean of 10 minutes. With a long one the mean is 14. How long is the long film?", right;
  - `th2`: "Four different whole numbers make 30 together. How large can the largest of them be?" — "It asks how large one number can be. It is “The limit and an example”.";
  - `th3`: "4 short trains have a mean of 5 coaches, 2 long ones a mean of 11. What is the mean for all six?", right.

  A state with both cards picked would not do: on this stage `app` judges a state at each move, with no «Проверить», so the first of two right cards would be "Not yet" and a mistake counted. So the instruction says "Tap one", and the praise that there is one more like it. The scene has no `choose` and no goal. The verdict shows the class's signs: a mean is told; one joins or leaves; two groups come together; the answer is one exact number.

## The mechanics, beyond grade 4's lesson

The sheet, the tool bar, «Проверить», the verdicts and their rings, the tutor's panel, the stages' pop-over with For the grown-up at its foot, the end and the phone's layout are the lessons', unchanged. What differs:

- **The parts, with their boxes**, by the kind's names: the strips `"hives"`, `"five"`, `"even"`, `"two"`, `"small"`, `"large"`, `"nine"`; a unit `"hives-3"`; the part beside the units `"hives-more"`; a brace `"brace-1"` by its place in the scene's list; a number to write `"number-8"`; an option `"option-8"`.
- **Who takes a tap.** Step 2 of Ключ and Узнай give a tap on a part to the program; the second step of Шкатулка and the riddle give the pointers over the panel to the widget; every other step is picked in the tutor's panel. `suppose` is never a touch of the child's: only an option of Развилка plays it.
- **The program's marks** are drawn over the panel, never by the widget: a green ring round the parts tapped, joined where they are neighbours, an orange one round what is wrong. The red brace round a number that a supposed one breaks is the widget's own.
- **What a step hides** by its view: `brace-1` and `brace-3` on step 1 of Ключ, `brace-3` on steps 2, 3 and 5, `brace-4` on step 4; `brace-3` and `brace-4` in Развилка, with `brace-1` on its second step; `brace-2` and `brace-3` on the riddle and the first step of Шкатулка, `brace-3` on its other two, the numbers on its first and last. A number the kind must be told and the child must find is told in the scene and hidden by the view.
- **Hints.** «Подсказка» before a verdict gives the step's leading question once and shows a part by `highlight`, never the answer: the riddle both strips; Ключ `hives-1` to `hives-4`, `hives`, `hives`, `five-more`, `five-1` to `five-4`; Развилка `brace-2`, then `small` and `large`; Шкатулка `even`, `two-1`; the last step has none.
- **Sizes.** The panel is 316 high at most on a phone, 298 wide, and 414 on an iPad, 630 wide, both in Развилка. The one step that taps parts of a strip has the smallest target of the lesson, a hive of 15 on a phone, 51 wide in the kind's layout and 46 on the smaller sheet. On the phone the statement and the strips of every step stand in sight together, the sheet drawn smaller where they are taller than its room; the tutor's panel scrolls on the last step of Ключ, on both steps of Развилка and on the four reasons of Шкатулка.

## What this lesson needs that is not there yet

Nothing: the lesson is built. Two wishes to `bars`, which no scene waits on: the line of the mean across the strips, with its number or a "?", for the tasks whose picture is that line; and a strip of two runs of equal parts, each run of its own size, with a way to say that two strips are equally long and tell no number, for two groups put together.

## Where the work falls

- **`widgets`**: the lesson's scenes and the four of Сам among the vectors of `bars`, Узнай's among those of `cards`, with no change of their code.
- **`modules`**: `lessons/averages.yaml` of `olympiad-tasks-5`, the four tasks `averages-bars-*`, the class, the technique's example, and the Russian of them all.
- **`app`, `api`**: nothing.
- **A touch in Сам** (Д360): in a task whose answer is `choice`, `app` gives a touch on the sheet to the pen, not to the widget. No task of this Сам plays a move, so nothing is lost.

## The trick's card

"A mean times how many there are gives the sum. Find the sum before and the sum after, and see what changed." By hand: "5 × 17 − 4 × 15 = 25". When it helps: a mean is told; one joins or leaves; two groups come together. The example has no numbers, for the same card stands beside other lessons' tasks: "The mean of two hives tells how much both give. Take away what you know of one, and the other is left."

## The adult's card

- **Today's idea**: the mean is what each would have if all were shared out evenly. It says little about each number, but it knows their sum: the mean times how many there are. So turn every mean into a sum first, and compare the sums, never the means.
- **Draw it**: a bar of four parts of 15 with an empty part beside them, the fifth hive; under it a bar of five parts of 17, just as long. The empty part is 85 without the 60. 5 × 17 − 4 × 15 = 85 − 60 = 25.
- **Spot such a task**: it says "a mean of"; one joins or leaves, or two groups come together; it asks for one number, or for the new mean.
- **Ask, don't tell**: "How many does this mean count?", "How many is that in all?", "What changed in the sum?"
- **Mistakes and what to say**: takes the mean of two means — "Are the two groups equally large?"; multiplies 17 by 4, not by 5 — "How many hives are there now?"; answers 17 — "If the fifth gave 17, what would all of them give?"; stops at the sum, 85 — "Is that all the hives, or one?"
- **Please don't**: name the sum, "do 17 times 5"; give a formula for the mean; say that a mean is always halfway.
- **A game, five minutes, no screen**: take some buttons and three cups. One of you fills them in secret with a mean of 5, and shows two of the cups. The other says how many are in the third. Then swap.
- **How to praise**: the way, not the answer — "You found how many there are in all, and only then what the fifth one has."
