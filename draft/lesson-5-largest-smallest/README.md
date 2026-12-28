# The interactive lesson «The limit and an example», grade 5

A brief and a mockup for an interactive lesson of the course "Olympiad Maths", grade 5: the topic `largest-smallest` of `olympiad-tasks-5`, new to the course. Its shape — six stages on the sheet, every complex component one panel of a standard widget kind — is that of grade 3's lesson [lesson-3-sure-to-get/](../lesson-3-sure-to-get/README.md), on the same kind. There the child takes balls out and looks for the worst that can happen; here the child fills boxes, and the question "how small can the largest number be?" falls into two halves: a limit, it cannot be less, and an example that reaches it. Neither half is an answer alone. The lesson stands on the kind `boxes` in its mode of heaps. By the rule of lessons each step is deterministic: the child puts a thing in or takes one out, or picks an option, and the program gives the verdict on the device at once, with no AI, at «Проверить» or, for a pick, at the tap; the pen draws on the sheet, and nothing reads it. Where the brief differs from the documents, the documents win until a task changes them.

What a lesson on the sheet is, in any kind, is the decision log's entry on the lesson on the sheet; what every widget kind must give a lesson is the entry on `widgets`; how a step's state is compared is the format's check `state`. Where the mockup differs from this brief, the brief wins. Which topic of grade 5 stands on which kind, and what each lesson waits on, is [the map of the lessons of grade 5](../course/lessons-grade-5.md).

## The files

- `Main.dc.html` — the whole lesson, one component, with its props `device`, `ipad` or `phone`; `lang`, `en`, the default, or `ru`; and `at`, the place in the lesson it opens at: `riddle`, `riddle-picked`, `riddle-unsure`, `stages`; `key-1`, `key-3` and `key-5`, each with `-wrong`, `-trap`, `-hint`, `-right`; `key-2` with these and `-empty`, the view's own state sent to Check; `key-4` with `-empty`, `-wrong`, `-hint`, `-right`; `fork` and `fork-2`, each with `-wrong`, `-trap`, `-hint`, `-right`; `solo`, `solo-wrong`, `solo-right`; `recog`, `recog-wrong`, `recog-right`; `box` with `-empty`, `-wrong`, `-trap`, `-hint`, `-right`; `box-2` with `-wrong`, `-hint`, `-right`; `box-why`, `box-why-wrong`, `box-why-right`, `box-card`; `end`, `end-tricks`, `end-adult`. The lesson's words and the interface's labels follow `lang`: the English are the module's, the Russian what the module's translation would give. Its template is in `<x-dc>`; the lesson's data — the scenes, each step with its words —, the panel of `boxes` and the class `Component` are in the script after it.
- The other `.dc.html` files — each a board that imports `Main` at one place. In Russian, on an iPad: `Klyuch-lovushka` (`key-2-trap`), `Razvilka` (`fork-trap`), `Sam` (`solo-wrong`), `Konec-vzroslyy` (`end-adult`); at 390 × 844: `Phone-klyuch` (`key-4`), `Phone-sam` (`solo`). In English, on an iPad: `En-klyuch` (`key-5-right`), `En-razvilka` (`fork-2-right`).
- A text this brief does not quote — the tutor's lines, the praise of a step, the hints — is in the mockup, in both languages, for the module's lesson to take.
- The mockup writes Theo «Тео»; the module writes «Тэо», the name's one Russian form in the courses.
- The task the mockup shows in Сам is the third of the four. Its English is the task's own; its Russian, the tutor's line above it and the second and third hints are the mockup's.
- In the mockup a mouse is both the pen and the finger: a press that stays put over a button of the panel is a tap, anything else a stroke; «нажать за ребёнка» makes a step's taps, wrong or right. The panel is the mockup's drawing, laid by the kind's own sizes.

A browser alone shows the files unstyled, as the other drafts; spec's own runtime of `tools/mockup/` renders them.

## The lesson

About 15 minutes, six stages. The lesson's title is "The limit and an example", «Граница и пример», 16 characters. The technique it gives is `bound-then-example`, "First the limit, then an example", «Сначала граница, потом пример», new in the child's box. Its tasks are of the module's class `bound-and-example`, new with grade 5. The traps are the topic's mistakes: the lesson shows `ignored-condition`, `bound-without-example` and `first-found-not-best`. A wrong answer below names the mistake it shows, but only one the lesson flags as a trap turns the chip «Ловушка» on; every other gets the lesson's words alone.

The words are "the fullest box" and "the emptiest box", for the panel names its boxes so, and "all the numbers are different", never "at least" and "at most" in one question. The way is never told in words: no line says that the numbers should stand close together or be shared as evenly as can be. Every story puts things into boxes, for the panel draws boxes with discs and the kind says «ящик».

| Stage | What the child does | How | What is checked | Kind | Evidence |
|---|---|---|---|---|---|
| 1 Загадка, 1 min | the least the fullest of three boxes can hold, 10 shells in all | a tap on a number, or «Пока не знаю» | nothing | `boxes` | none |
| 2 Ключ, 5 min | five steps on 31 marbles in five boxes: try 7, try 8, what that says, an example with 9, the answer | picks, things put into the boxes | steps 2 and 4 at «Проверить», the others at the tap | `boxes` | none |
| 3 Развилка, 2 min | the most the emptiest box can hold: picks a number, sees the boxes it makes, picks again until all fits; then why one more will not do | picks in the tutor's panel | the pick, at the tap | `boxes` | none |
| 4 Сам, 4 min | four tasks of the topic; the mockup shows the third, a pipe sawn into seven pieces | the pen for the child's own work, a tap for the answer | the answer, by the task's key | `boxes` | the tasks' attempts |
| 5 Узнай, 1 min | which two of four tasks are of today's class, without solving them | a ring on each | the rings, at «Проверить» | `cards` | none |
| 6 Шкатулка, 2 min | back to the shells: the limit, the example, then why | things put into the boxes, a pick | the first two at «Проверить», the last at the tap | `boxes` | none |

**Ключ**, on "Nina puts 31 marbles into five boxes. No box is empty, and all the numbers are different. The fullest box is to hold as few as it can. How many marbles are in it?" Three scenes of `{"heaps": {"total": 31, "boxes": 5}}`, one layout: `key_seven`, moves `give` and `take`, goal `{"under": 7}`, 25; `key_limit`, the same moves, goal `{"under": 8}`, 30; `key_example`, the move `give` alone, goal `{"fullest": "least"}`, 9. Each step's view lays the boxes it opens with.

| Step | Role | The view lays | The child | Right | A wrong answer and the lesson's words |
|---|---|---|---|---|---|
| 1 | Проба | 0, 0, 0, 0, 7 | picks the most that all five can hold with 7 in the fullest | 25: "7 + 6 + 5 + 4 + 3 = 25. But Nina has 31 marbles, so 7 is too few." | 35 — the trap `ignored-condition`: "That is 7 in every box. But all the numbers must be different."; 22: "That is 7 + 6 + 5 + 4: only four boxes. One is still empty." |
| 2 | Проба | 3, 4, 5, 6, 7 | makes the fullest 8 and fills the others as full as they may be, at «Проверить» | `{"heaps": [4, 5, 6, 7, 8]}`, meets `under` | 4, 5, 6, 8, 8 — the trap `ignored-condition`: "All 31 are in, but two boxes hold the same number."; 3, 4, 5, 6, 8: "The fullest holds 8 now. Can the others hold more too?"; 3, 5, 6, 7, 8: "Nearly. The box on the left can hold one more."; 4, 5, 6, 7, 9: "The box on the right holds 9. We are trying 8 now: take one out."; the view's own state is «Лист пуст», no mistake counted; otherwise: "The fullest must hold 8, the others as many as they can, and no two the same. Check each box, from the right." |
| 3 | Вывод | 4, 5, 6, 7, 8 | picks what this says about 8 | "8 is too few: one has no room" | "8 will do: only one is left over" — the trap `bound-without-example`: "Nina puts in all 31. Not even one may stay out."; "31 will never fit in five boxes": "Not with 8. But you have not tried a larger number yet." |
| 4 | Проба | 4, 5, 6, 7, 8 | puts the last marble in, with all the numbers different, at «Проверить» | `{"heaps": [4, 5, 6, 7, 9]}`, meets `fullest` | the view's own state is «Лист пуст»; otherwise: "Now two boxes hold the same number. Tap “Undo” and try another box." — every other state of the step has two alike |
| 5 | Запись | 4, 5, 6, 7, 9 | picks the answer | 9 | 7 — the trap `ignored-condition`: "An equal share will not do: all the numbers are different. With 7 there is room for 25 only."; 8 — the trap `bound-without-example`: "With 8 there is room for 30 only. There is no example with 8."; 10 — `first-found-not-best`: "There is an example with 10 too. But is there one with a smaller number?" |

Step 1's view lays the 7 alone, for the line over the boxes counts what is laid: with the row whole it would read "Laid 25 of 31", the answer. Step 4 gives and does not take: with both, four more ways to lay 31 with 9 in the fullest are right, and a step compares one state. The views are laid by `give`, one thing a move, for the scenes have no `suppose`. The scenes have no buttons of five: from the views a child needs five taps and one, and the two rows of buttons saved keep the panel in sight.

**The other scenes**, all of `boxes` but Узнай:

- **Загадка** and **Шкатулка**: "Theo puts 10 shells into three boxes. No box is empty, and all the numbers are different. The fullest box is to hold as few as it can. How many shells are in it?" The riddle's scene, `{"total": 10, "boxes": 3}`, has the options 4, 5, 7, 8 and the move `choose`; the answer is 5, and nothing is judged. Шкатулка keeps the statement and takes three steps.
  1. `box_limit`, moves `give` and `take`, goal `{"under": 4}`; the view lays 0, 0, 4. "Try 4 in the fullest. Fill the others as full as you can.": `{"heaps": [2, 3, 4]}` right, 9 of 10. 3, 3, 4 — the trap `ignored-condition`: "All 10 are in, but two boxes hold the same number."; 1, 3, 4 and 2, 3, 5 have their words, any other row the Key's, with 4 for 8; the view's own state is «Лист пуст».
  2. `box_example`, the move `give`, goal `{"fullest": "least"}`; the view lays 2, 3, 4. The last shell goes in: `{"heaps": [2, 3, 5]}` right, and the two other states have two alike. Two steps and not one, for 10 has two examples with 5, this one and 1, 4, 5; from the limit only this one is reached.
  3. Why 5, on `box_example` with 2, 3, 5 laid, of four: "5 is half of 10" wrong: "Half is not the reason. With 12 shells in three boxes it is 5 as well."; "4 has room for only 9, and 2, 3, 5 make 10" right; "10 shared by 3 is 3, and the rest goes on top" wrong: "That makes 3, 3 and 4. Two of them are alike."; "My grown-up knows why already", «Взрослый уже знает почему», right.

  «Положить в шкатулку» stands on the last step alone, and the stage ends on the card of the trick.
- **Развилка**: "Omar puts 26 marbles into four boxes, and all the numbers are different. Now the emptiest box is to hold as many as it can. How many marbles are in it?" The scene `fork`, `{"total": 26, "boxes": 4}`, the move `suppose`, goal `{"emptiest": "most"}`, 5. The first step is a fork of moves, each option one `suppose`: "6, because 26 ÷ 4 is 6 and some are left over" — `{"emptiest": 6}`, the panel lays 6, 7, 8, 9, "Laid 30 of 26, 4 too many", the trap `bound-without-example`; "5, and then 6, 7 and 8" — 26 of 26, right; "4, and then 5, 6 and 7" — 22 of 26, `first-found-not-best`: "That is 22, and there is room for 4 more. Could the emptiest hold more than 4?". The right option is the example already, so the second step asks for the other half, the limit: the scene `fork_limit`, goal `{"over": 6}`, 30, its view 5, 6, 7, 8 laid by `suppose`; "The emptiest holds 6. What is the least that all four can hold?", 24 — the trap `ignored-condition`: "That is four times 6. But all the numbers must be different."; 26: "That is how many Omar has. How many would the boxes need?"; 30 right: "6 + 7 + 8 + 9 = 30, and Omar has only 26. So 6 is too many, and the answer is 5.".
- **Сам**, four tasks, each the twin of a task of the topic on `boxes`, `largest-smallest-boxes-<slug>`, every text the task's own, its answer a slot `choice`. The scene of each is `heaps` with a goal and no moves: "In all: 58" over the empty boxes, 135 high on a phone and 236 on an iPad, for the pen to write in.

  | Place | Twin of | Difficulty | Scene and goal | Answer, its place |
  |---|---|---|---|---|
  | 1 | `largest-smallest-pea-seeds-in-the-red-pot`: 43 seeds in six pots, the most the red one can get | 1 | 43 in 6, `{"fullest": "most"}` | 28, second |
  | 2 | `largest-smallest-stamps-on-album-pages`: 36 stamps, as many pages as can be | 1 | 36 in 10, `{"used": "most"}` | 8, third |
  | 3 | `largest-smallest-wind-chime-pipes`: a pipe of 58 in seven pieces, the longest as short as it can be | 2 | 58 in 7, `{"fullest": "least"}` | 12, second |
  | 4 | `largest-smallest-shortest-part-of-a-bicycle-tour`: 52 kilometres in four parts, the shortest as long as it can be | 2 | 52 in 4, `{"emptiest": "most"}` | 11, first |

  The third is a reference task; the others are the pool's. Not taken: `largest-smallest-dots-on-clay-snakes`, 61 things where the kind lays 60, and the Key's question with its five boxes again; `largest-smallest-clubs-of-a-school`, no box under 3, and `largest-smallest-sheep-on-a-river-ferry`, no box over 25, limits the scene has no word for; `largest-smallest-honey-of-eight-hives` and `largest-smallest-two-albums-for-an-aunt`, sums over 60 and several boxes asked together; and all the tasks of coins, packs, rectangles, products and cards with digits, which are no heaps.
- **Узнай**, four cards of tasks of `cards`, two of today's class:
  - `th0`: "The mean of 4 numbers is 9. With a fifth number the mean is 10. What is the fifth?" — the neighbour `averages`: "There only one number fits. Nobody asks how large or how small it can be.";
  - `th1`: "44 toy cars stand in 5 rows, no two equally long. How short can the longest row be?", the class;
  - `th2`: "A bag holds 9 red and 9 blue balls. How many must you take, not looking, to be sure of two alike?" — the neighbour `sure-to-get`: "There you look for two that are alike. In today’s tasks no two are.";
  - `th3`: "35 flags stand on 4 towers, on each a different number. How large can the smallest number be?", the class.

  It is a step of marks, a ring on each and «Проверить». The scene has no `choose`; its goal is `{"signs": {"sign": "class", "is": "bound-and-example"}}`, its key `th1` and `th3`. A ring on a wrong card has its words first, a card missed after them: "There are two such tasks. Look for one more with a total and numbers that are all different." The words name no neighbour's lesson, for grade 5's `sure-to-get` is called "The fullest box", which is what the child has just filled here; the card of each neighbour carries its lesson's title as a sign. The right rings show the signs of the class: it says how many there are in all; all the numbers are different; how large or how small can one be; an example must show it.

The kind's own solver has read and proved every scene, and the key of each was found again by trying every way to lay the things: 5 for the riddle; 25, 30 and 9 for the Key; 5 and 30 for the Fork; 9 and 5 for the Box; 28, 8, 12 and 11 for Сам. From the view of each step of state every state the taps reach was walked, and the one expected is the only one of them that meets its goal. Узнай never asks the answers of its cards, 11 and 7, and no line says them.

## The mechanics, beyond grade 3's lesson

The sheet, the tool bar, «Проверить», the verdicts and their rings, the tutor's panel, the stages' pop-over with For the grown-up at its foot, the end and the phone's layout are the lessons', unchanged. What differs:

- **The panel** is `boxes` in its mode of heaps: the widget's Undo and Start again; the line of what is laid, "Laid 30 of 31"; over each box «+1», under it «−1»; the boxes from the emptiest to the fullest, each with its number and its discs, five in a row. Two neighbours alike have an amber ring, and the line says «есть одинаковые». A tap that would break the order is refused in words, "Fewer on the left, more on the right.", so the tutor says "Start on the right". A button the rules would refuse has a dashed edge.
- **The parts, with their boxes**, by the kind's names: the line `"laid"`; a box `"box-1"`, the emptiest, to `"box-5"`; its buttons `"give-1"`, `"take-1"`; a number of the riddle `"option-5"`.
- **Who takes a tap.** Steps 2 and 4 of Ключ, the first two of Шкатулка and the riddle give the pointers over the panel to the widget. Every other step is picked in the tutor's panel: numbers in one row, reasons one under another. `suppose` is never a touch of the child's: only an option of Развилка plays it.
- **The panel keeps its layout.** Where the host takes the touches the buttons, Undo and Start again are unseen and their room stays, so no box of Ключ moves from step to step; steps 4 and 5 have no «−1», and only the panel's foot is higher there. So a scene of a step of picks keeps the moves of its neighbours.
- **The program's marks** are none over `boxes`: a pick is judged in the tutor's panel, a state in words.
- **Hints.** «Подсказка» before a verdict gives the step's leading question once and shows a part by `highlight`, never the answer: the riddle `laid`; Ключ `box-5`, `give-5`, `laid`, `give-4` and `give-5`, `laid`; Развилка `box-1`, `box-2`; Шкатулка `give-2`, then `give-2` and `give-3`; the last step has none.
- **Sizes.** On a phone the panel is 298 wide and 269 high on steps 1 to 3 of Ключ and the first of Шкатулка, 237 where nothing is taken out, 135 in Развилка and 181 on the riddle; on an iPad 398, 352, 236 and 294, 630 wide. The statement of Ключ is five lines in both languages and the blue line two at most, so paper and panel stay together under 480 and nothing scrolls away. The smallest target is a button, 54 by 28. In Развилка all three options stand in sight as the step opens; the three of step 3 of Ключ and the reasons of Шкатулка scroll inside the tutor's panel.

## What this lesson needs that is not there yet

Nothing the child cannot do without. Two things are open:

- **The names of the things.** The panel's words say "box" and "things" in every task, also where a box is a pot, an album page, a piece of a pipe or a part of a tour. In Сам only "In all: 58" is seen and the rest is read to a screen reader; the twins' own statements say what the things are, and the format gives a task in a lesson no line of the tutor's, as the mockup has one.
- **A touch in Сам** (Д360): in a task whose answer is `choice`, `app` gives a touch on the sheet to the pen, not to the widget, and the buttons are not laid. No task of this Сам plays a move, so nothing is lost.

## Where the work fell

- **`widgets`**: the vectors `largest-smallest-5-*` of `boxes`, with no change of the kind: `riddle`, `key-under-seven`, `key-under-eight`, `key-example`, `fork`, `fork-limit`, `box-limit`, `box-example`, and `pea-seeds`, `album-pages`, `wind-chime` and `bicycle-tour` for Сам. The first drafts, with buttons of five and the choice in the panel, stay beside them.
- **`modules`**: `lessons/largest-smallest.yaml` of `olympiad-tasks-5`, the four tasks `largest-smallest-boxes-*` — `pea-seeds`, `album-pages`, `wind-chime`, `bicycle-tour` —, the class `bound-and-example`, the example of the technique `bound-then-example`, and the Russian of them all. The gate of widgets lays a row a learner may reach by giving, box by box from the fullest, for the kind's solver searches only toward its own example.
- **`app`, `api`**: nothing.

## The trick's card

"First show that it cannot be more, or cannot be less. Then build an example that reaches just that number." By hand: "4 + 5 + 6 + 7 + 8 = 30 < 31" and under it "4 + 5 + 6 + 7 + 9 = 31 ✓". When it helps: the total is told and all the numbers are different; how large or how small can one of them be; how many of them can there be. The example has no numbers, for the same card stands beside other lessons' tasks: "Try a number for the fullest box and fill the others as full as you may. Is anything left over? Then the number is too small. Try one more, and show how everything goes in."

## The adult's card

- **Today's idea**: the question "how small can the largest one be" has two halves. The limit: it cannot be less. The example: just that many can be. A limit without an example may promise a number that cannot be, and an example without a limit may not be the best.
- **Draw it**: five boxes in a row, from the emptiest to the fullest. Choose a number for the fullest, write one fewer in each next box, and add up. If it is short of 31, the number is too small: take one more, and show how all of them go in.
- **Spot such a task**: it says how many there are in all; all the numbers are different, and none is zero; it asks how large or how small one of them can be, or how many of them there can be.
- **Ask, don't tell**: "If the fullest holds 8, how many go into all of them?", "Why can it not be less?", "Show me an example. Are all the numbers different?"
- **Mistakes and what to say**: shares evenly and stops, 31 ÷ 5 — "Are two of them alike?"; stops at the limit, 8 — "How do all 31 lie, if the fullest holds 8?"; finds an example and looks no further — "Would one fewer work too?"
- **Please don't**: give a formula; say that the rest goes on top; take an answer without an example.
- **A game, five minutes, no screen**: take 16 buttons and four cups. Share them out so that no cup is empty and all the numbers are different. Each of you tries to have few in the fullest cup. Then prove together that fewer will not do. The answer is 6.
- **How to praise**: both halves, not the answer — "You had an example, and you showed why it cannot be less, too."
