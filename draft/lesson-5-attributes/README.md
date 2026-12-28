# The interactive lesson «Count who cannot»

A brief and a mockup for an interactive lesson of the course "Olympiad Maths", grade 5: the topic `attributes` of `olympiad-tasks-5`, "Circles that overlap". It follows the grade-4 lesson of the topic, [lesson-4-attributes/](../lesson-4-attributes/README.md), in its shape — six stages on the sheet, every complex component one panel of a standard widget kind — and by the rule of lessons: each step is deterministic, the child tapping a part of the panel, a number or an option, and the program giving the verdict on the device at once, with no AI; the pen draws on the sheet, and no stroke is read. In grade 4 the middle was told and the child went outwards from it. In grade 5 nobody has written down who is in the middle, and the task asks for the smallest number that can be there. So the child turns the question round: counts those who can NOT do each thing, sees that they are at most the sum of these numbers, so that at least the rest can do everything — and then shows by an example that it can be just so many. Where it differs from the documents, the documents win until a task changes them.

What a lesson on the sheet is, what every widget kind must give it and how a step is judged are the decision log's and the format's. This brief says what this lesson adds, and names what is still missing.

## The files

- `Main.dc.html` — the whole lesson, one component, with its props `lang`, `en` (the default) or `ru`; `device`, `ipad` or `phone`; and `at`, the place it opens at: `riddle`, `riddle-picked`, `riddle-hint`, `stages`; `key-1`, `key-2` with `-wrong`, `-hint`, `-right`; `key-3`, `key-4` with `-trap`, `-wrong`, `-hint`, `-right`; `key-5` with `-wrong`, `-hint`, `-right`; `fork`, `fork-trap`, `fork-wrong`, `fork-hint`, `fork-1-right`, `fork-2` with `-trap`, `-wrong`, `-hint`, `fork-right`; `solo` with `-wrong`, `-hint`, `-right`; `recog` with `-wrong`, `-missed`, `-hint`, `-right`; `box`, `box-wrong`, `box-hint`, `box-1-right`, `box-2` with `-trap`, `-wrong`, `-hint`, `-right`, `box-3`, `box-3-trap`, `box-3-wrong`, `box-right`, `box-card`; `end`, `end-stages`, `end-adult`. Its template is in `<x-dc>`; the scenes, each step's check and every word in both languages are in the script after it.
- Eight boards, each importing `Main` at one place. On an iPad in Russian: `Klyuch-lovushka` (`key-3-trap`), `Razvilka` (`fork-trap`), `Sam` (`solo-wrong`), `Konec-vzroslyy` (`end-adult`). On a phone, 390 × 844, in Russian: `Phone-klyuch` (`key-4-trap`), `Phone-sam` (`solo-wrong`). On an iPad in English: `En-klyuch` (`key-5-right`), `En-razvilka` (`fork-1-right`).
- Every word of the lesson is in `lessons/attributes.yaml` of `olympiad-tasks-5` and its translation; where `Main` or this brief says it otherwise, those win.
- In the mockup a mouse is both the pen and the finger: a press that stays put over a part that takes a tap is a tap, anything else a stroke; «нажать за ребёнка» does a step's taps, wrong or right, and is no part of the lesson. «Пока не знаю» of the riddle is not drawn; `app` gives it.

## Two languages

English is the module's source; the Russian is the module's translation: the title «Считай, кто не умеет», 20 characters, the technique «Считай тех, у кого нет», the class «Задачи на общую часть», the circles «говорят», «свистят», «плавание», «коньки», «велосипед», «линейка», «ластик», «клей», the word beside a circle «не умеют», the boxes «12 попугаев», «45 роботов», «24 пенала». A circle's Russian name is one short word: beside it stand its total and, on a phone, the edge of the circle. The title is neither the topic's nor the younger lesson's. «Умеют не всё» is said of those who lack at least one thing, «умеют всё» of the middle; «самое меньшее» and «самое большее» stand for "at least" and "at most" throughout. The Russian names no gender of the child or the tutor. The blue lines of Развилка are «В скольких всё? Попробуй число.» and «Сколько самое большее неполных?», each a question where the English asks one. The Russian of Сам is the topic's own translation, with circles named «лестница», «флаг» and «хвост колечком»; the mockup's words for the wagons are a draft that it replaced.

## The lesson

About 15 minutes, six stages, with no story: parrots in a park, robots, pencil cases. The technique is `count-those-without`, "Count those who do not"; the class is `find-by-signs`, its title in grade 5 "Tasks on the shared part". The traps are the topic's mistakes `stopped-early`, `answered-other-question`, `shared-once` and `kind-too-narrow`. A wrong answer is given its mistake's words; only one the lesson flags as a trap turns the chip «Ловушка» on, marked **trap** below.

| Stage | What the child does | How | What is checked | Kind | Evidence |
|---|---|---|---|---|---|
| 1 Загадка | guesses how many parrots at least can both talk and whistle | a tap on an option, or «Пока не знаю» | nothing | `cards`, two circles in a box | none |
| 2 Ключ | five steps: those who cannot, the most of them, the fewest who can, the example, why not one fewer | taps on "cannot", a ring on a part, three picks in the tutor's panel | step 1 at «Проверить», the others at the tap | `cards`, three circles in a box | none |
| 3 Развилка | tries how many pencil cases have all three things, sees which way breaks the circles, then counts what is missing | picks in the tutor's panel | each pick | `cards`, three circles in a box | none |
| 4 Сам | four tasks of the topic; the mockup shows the second | the pen for the child's own work, a tap for the answer | the answer, by the task's key | `cards`, three circles | the tasks' attempts |
| 5 Узнай | which two of four tasks are of today's class, without solving them | a ring on each | the two rings, at «Проверить» | `cards` | none |
| 6 Шкатулка | the riddle's parrots: those who cannot, the example filled by hand, then why 5 | two taps, a fill of three parts, then an option | the first two at «Проверить», the reason at the tap | `cards`, two circles in a box | none |

**Ключ**, on "Of 45 robots, 39 can swim, 37 can skate and 34 can cycle. What is the smallest number that can do all three?" The panel: a box "45 robots" and in it the circles "swim" 39, "skate" 37 and "cycle" 34; beside each circle the word "cannot", which a tap completes. By hand: 45 − 39 = 6, 45 − 37 = 8, 45 − 34 = 11; 6 + 8 + 11 = 25; 45 − 25 = 20. The example: 11 in "swim" and "skate" alone, 8 in "swim" and "cycle" alone, 6 in "skate" and "cycle" alone, 20 in the middle, nothing else; the circles 39, 37 and 34 come out, and 45 in all.

| Step | Role | The child | Right | A wrong answer and the lesson's words |
|---|---|---|---|---|
| 1 | Заметить | taps "cannot: ?" beside each circle, and the number is written there | the state `{"chosen": [], "missed": ["circle-1", "circle-2", "circle-3"]}` — "6, 8 and 11! 45 − 39, 45 − 37 and 45 − 34: each time, those outside the circle." | the start itself, no mistake counted: "Tap “cannot: ?” beside a circle."; one or two of them: "There is still a “?”. Tap there too." |
| 2 | Вывод | picks how many at most cannot do it all: 11, 14, 25 | 25 — "25! 6 + 8 + 11, when all of them are different robots. It cannot be more." | 11: "11 is the fewest: the 6 and the 8 are then among them. We want the most."; 14: "6 + 8 leaves out the 11 who cannot cycle." |
| 3 | Вывод | picks how many at least can do it all: 20, 25, 34 | 20 — "20! 45 − 25: all the others can do everything." | 25, **trap** `stopped-early`: "25 is those who cannot do it all. We look for the others."; 34, `answered-other-question`: "34 is the most there can be. We look for the fewest." |
| 4 | Проба | the 20 stand in the middle, and each of the others lacks just one thing: taps the part where the 11 who cannot cycle stand | the part `in-1-2` — "Yes! Inside “swim” and “skate”, and outside “cycle”." | `in-3`, **trap** `answered-other-question`: "Here they can only cycle! And the 11 cannot cycle."; the others below |
| 5 | Вывод | the example stands drawn in every part; picks why it cannot be 19 | "Then 26 cannot do it all, but the most is 25" — "That’s it! Fewer than 20 cannot be, and the picture shows 20. You need both." | "The picture shows 20, not 19": "The picture shows that 20 can be. It does not show that 19 cannot."; "34 can cycle, and that is more than 19": "34 can cycle, but not all of them have to swim and skate too." |

Step 1 asks nobody to subtract by picking: the kind writes the number itself, as the thought of the step is to count those who can not, and the difference is a younger grade's. Its praise says where each number came from. A second tap on a written number does nothing.

Steps 2, 3 and 5 are forks of the format, their options in the tutor's panel, the right one the last pick, each option with words alone and no move. Rejected: the numbers in a row under the circles, on which the Key in Russian is 437 high on a phone; and a move that writes the pick in the middle, as a part that can be filled makes the panel 22 higher for every step.

Step 4 is the check `marks` with `tap: loop` and `pick: one`, judged at the tap. Its other words: `in-1` and `in-2`: "Here they can only swim, so they lack two things. The 11 lack just one.", and so with "skate"; `in-1-3` and `in-2-3`: "This part is inside “cycle”. And the 11 cannot cycle."; the middle: "These 20 can do everything. And the 11 cannot cycle."; `out`: "Out here they can do none of the three. The 11 lack just one."

Step 5 opens on the example with every part told: "The 8 and the 6 stand the same way, and each circle adds up. So 20 can be! Why not 19?" The words are few, as a phone shows the three long options in what they leave of the tutor's panel, and the child scrolls to the last. The two halves of the answer thus stand apart: the picture shows that 20 can be, the count of those who cannot shows that 19 can not. The child fills an example by hand in Шкатулка, on two circles. Rejected: the same fill in the Key, three slots and a row of numbers more, too high for a phone; and the example laid as a way that is tried, which is 434 high on a phone in Russian and moves the circles.

The Key has three scenes, the same picture in the same place; each step after the first opens with all three circles in `missed`:

- `key`, steps 1 to 3: the "?" in the middle, the goal the least of `in-1-2-3`, proven 20. Step 1 has a goal of its own, `{"misses": ["circle-1", "circle-2", "circle-3"]}`, 25, which none of its partial states meets.
- `key_where`, step 4: 20 told in the middle, the goal `in-1-2`, proven 11: with 20 there no way but the one is left.
- `key_example`, step 5: every part told, `out` 0 too; the goal all the parts, 45.

**The other scenes**, all circles in a box but Узнай's cards:

- **Загадка**: "12 parrots live in a park. 8 can talk and 9 can whistle. What is the smallest number that can do both?" The "?" in the middle, the options 1, 5, 7, 8. The answer, not told now, is 5, and Шкатулка comes back to it; 1 is the difference of the two numbers, 7 those who lack something, 8 the most there can be. The guess is kept: "You chose {n}. Now let’s find out together." The goal is the least of `in-1-2`.
- **Развилка**: "Of 24 pencil cases, 19 have a ruler, 18 a rubber and 20 glue. What is the smallest number with all three?" No part is told; the goal is the least of the middle, proven 9. By hand: 5, 6 and 4 lack something, 15 at most, 24 − 15 = 9. Two steps, both forks.
  - First, "How many with all three? Try a number.": each option plays a way of the scene, `suppose`, in the order `in-1`, `in-1-2`, `in-2`, `in-1-3`, `in-1-2-3`, `in-2-3`, `in-3`, `out`, and the widget marks what the way breaks. 9, right, lays 0, 4, 0, 6, 9, 5, 0, 0 and breaks nothing: "9! Every circle adds up, and there are 24 in all."; 33, **trap** `shared-once`, lays 33 in the middle and 0 elsewhere, the circles marked "33, not 19", "33, not 18", "33, not 20" and the box "33, not 24": "19 + 18 + 20 − 24 = 33: more than all 24! Taking 24 off once is enough for two circles, not for three."; 18, `answered-other-question`, lays 1, 0, 0, 0, 18, 0, 2, 3 and breaks nothing either: "18 can be: every number fits. But that is the most, and we look for the fewest." A way that breaks nothing is thus not yet the answer, and the words say so.
  - Then "How many pencil cases at most lack something?", on the right way, from "9 can be. But why not fewer? Count what is missing: the ruler, the rubber, the glue.": 15 right, "15! 5 + 6 + 4. So at least 24 − 15 = 9 have all three."; 11, **trap** `kind-too-narrow`: "5 + 6 leaves out the 4 with no glue."; 57: "57 is the things that are there. Count where one is missing."
- **Сам**, four tasks in this order, each the twin of a reference task of the topic with the class and a slot `choice`, one of each difficulty from 2 to 5:

  | The twin | Of | Asks | Answer, its place |
  |---|---|---|---|
  | `attributes-cards-clay-pots-none-of-three` | `attributes-clay-pots-none-of-three` | those outside all three, from all who lack one sign | 6, first |
  | `attributes-cards-railway-wagons-fewest-all-three` | `attributes-railway-wagons-fewest-all-three` | the fewest with all three, the Key's own thought | 28, fifth |
  | `attributes-cards-camp-tents-lamp-rug-no-flag` | `attributes-camp-tents-lamp-rug-no-flag` | the fewest with two signs and not the third, some with none | 16, second |
  | `attributes-cards-wooden-dragons-at-least-two` | `attributes-wooden-dragons-at-least-two` | the fewest with two signs or three | 30, third |

  Every word, option and trap is the task's own. The scenes: the pots' circles "handle", "lid" and "pattern" with no totals, the parts `in-2` 9, `in-3` 12 and `in-2-3` 7 told, the "?" in `out`, and a total in words, "no handle" 34, over these three and `out`; the wagons' 43, 40 and 41 in a box "48 wagons", the "?" in the middle, the goal the least; the tents' 31, 29 and 7 in a box "40 tents", `out` 3, the "?" in `in-1-2`, the goal its least; the dragons' 38, 34 and 32 in a box "45 dragons", no "?", the goal the least of the three parts of two and the middle together. The tasks that hide their picture get it in the twin: the circles with the numbers of the statement and nothing the child has to find. The mockup shows the second, its options in the task's order 35, 20, 40, 33, 28, and the first try 20 struck out: "Those wagons may miss something." The fifth reference task, creatures sorted by signs, is what grade 4 has taught.
- **Узнай**, four cards one under another, two of today's class, the first and the fourth: "30 boats lie in a bay. 26 have a sail and 23 have a lamp. How many boats at least have both?" (19); "50 cakes: 46 have cream, 41 have nuts and 45 have a cherry. What is the smallest number with all three?" (32). Between them `sure-to-get`, "17 balls lie in 5 boxes. How many balls at least are in the fullest box?", which says "at least" too, and `ordering`, "Asha, Ben and Cleo each play a different game: chess, tennis or football. Ben does not play chess. Cleo plays football. Who plays chess?", where someone does not do a thing. Two cards are the answer, so they are rings: the check `marks` with `tap: loop` and no `pick`, judged at «Проверить». The scene has no `choose` and no goal; the kind reads it. No ring: "Tap a task: that puts a ring round it."; the second card: "There balls are shared out among boxes. Nothing there has two signs at once. It is “The fullest box”."; the third: "There each child has one thing. That one asks who has what. It is “Suppose it is so”.", the titles of grade 5's lessons `sure-to-get` and `ordering`, «Самый полный ящик» and «Предположим, что так»; one of the two missing: "One more asks how few can have everything." The right pair says "Yes! Both tell how many have each thing, and ask how few can have them all." and shows the class's signs: "two or three things, and how many have each", "how many there are in all", "nobody wrote down who has them all", "“at least”, “the smallest number”".
- **Шкатулка**: the riddle's parrots in three steps.
  1. The scene `box_cannot`, the riddle's with the word "cannot": the child taps it at both circles, the state `{"chosen": [], "missed": ["circle-1", "circle-2"]}`: "4 cannot talk, and 3 cannot whistle." Its goal is both names, 7. The start and one of the two have the words of the Key's step 1.
  2. The scene `box`: slots in `in-1`, `in-1-2`, with the "?", and `in-2`, the row 3, 4, 5, 7, 8, both circles in `missed`. "Now the example, with as few in the middle as can be: the 4 and the 3 are all different parrots." Right is `filled` `in-1` 3, `in-1-2` 5, `in-2` 4, beside both in `missed`: "3 + 5 + 4 = 12, and both circles are right. So 5 can be!" The step has a goal of its own, `{"regions": ["in-1", "in-1-2", "in-2"], "bound": "most"}`, 12, met by this filling alone of all the row allows; the scene's goal, the least of `in-1-2`, would be met by 5 with the other slots empty. Wrong states, each beside both in `missed`: the start itself, no mistake counted, "Tap an empty part, then its number in the row under the circles."; 3, 7, 4, **trap** `stopped-early`: "7 is those who cannot do both: 3 + 4. The others stand in the middle."; 3, 8, 4: "3 + 8 + 4 is 15 parrots, and there are 12."; 4, 5, 3, and 4 and 3 with the middle empty: "The 4 cannot talk, so they only whistle. Change the two places."; 5 alone: "5 is right. Now those who can do just one thing."; 3 alone and 4 alone: "3 is right. Fill the other two parts.", and so with 4; 3 and 4: "Both are right. How many of the 12 are left for the middle?"; 3 and 5: "Right so far. Now those who only whistle."; 5 and 4: "Right so far. Now those who only talk."; any other: "The 3 who cannot whistle only talk, and the 4 who cannot talk only whistle. The rest stand in the middle."
  3. "Why 5?", on the example filled, the row hidden, of four: "8 can talk, so 8 can do both", wrong, `answered-other-question`: "8 is the most there can be. We look for the fewest."; "4 + 3 = 7: those are the ones", wrong, **trap** `stopped-early`: "Those 7 cannot do both. How many are left?"; "At most 7 cannot do both: 12 − 7 = 5", right; "My grown-up knows why now", right. The right ones: "That’s it: count those who cannot, and take them off the whole." «Положить в шкатулку» stands on this step alone.

  The Fork's trap is not among the reasons: for two circles, adding both and taking the whole off once is right.

**What differs from the map of grade 5's lessons.** The Key's numbers are the map's; its 45 children became robots, as the topic's idea says "cannot" of toys and never of a child. The riddle's 10 children of whom 8 swim and 7 skate became parrots, 12, 8 and 9: with the map's numbers those who lack something are 5 and those who do both are 5 too, so the commonest mistake gave the right number; and those who swim and skate would be taken for the Key's. The Fork's 24, 18, 17 and 19 became 19, 18 and 20 pencil cases: with the map's, those who lack something are 18, the number of the first list, and the answer 6 is that of the first task of Сам. The most there can be, 18, is marked `answered-other-question` and not `bound-without-example`: an example does reach it. The Key's example is asked by one part and then shown, and filled by hand in Шкатулка. Of the map's thoughts for Сам, two circles told by who cannot, the most with none of the signs, and each picked exactly two are left to the module's pool, which holds them.

None of the scenes repeats a task of the topic, and none of the lesson's words says the answer of one with its thing: "6 pots", "28 wagons", "16 tents", "30 dragons". Every scene here, the twins' included, was read and proven by the kind's own solver in both languages with the answers above, and the three ways of Развилка break what the brief says they do.

## The mechanics, beyond the first lessons

The sheet, the tool bar, «Проверить», the verdicts, the tutor's panel, the stages' pop-over and the answer's button of Сам are the younger lessons', unchanged. The end of the lesson and the card of the technique are `app`'s own, which win over the mockup's. What differs:

- **The parts' names** are the kind's: `in-1`, `in-2`, `in-3`, `in-1-2`, `in-1-3`, `in-2-3`, `in-1-2-3`, `out`; the circles `circle-1` to `circle-3`; the count of those outside a circle `miss-1` to `miss-3`; a number of the row `number-<n>`, the row itself `box`.
- **Who takes a tap.** Step 1 of Ключ and steps 1 and 2 of Шкатулка give the sheet's taps to the widget; on step 4 of Ключ a tap rings a part. Загадка's tap is the move `choose`. On every fork the widget takes no tap, and the sheet is the pen's.
- **On Развилка** the numbers a way lays are dashed: they are tried, not known. The next pick starts from the bare circles again.
- **Nothing jumps.** The circles and their names keep their places on all five steps of Ключ, over its three scenes, and on all three of Шкатулка; the row of numbers is under them, and where a step has none the panel ends earlier. The blue line of every step is one line on a phone, in Russian too, so the panel does not move.
- **Sizes**, of the kind itself, English and Russian, on a phone 298 wide and on an iPad 630 wide:

  | Scene | Phone | iPad |
  |---|---|---|
  | Загадка | 266, 270 | 367, 367 |
  | Ключ, every step | 337, 363 | 392, 427 |
  | Развилка | 307, 299 | 408, 408 |
  | Узнай | 285, 300 | 220, 322 |
  | Шкатулка 1 | 248, 248 | 291, 312 |
  | Шкатулка 2, with the row | 322, 322 | 397, 418 |
  | Шкатулка 3 | 270, 270 | 321, 342 |
  | Сам | 281 to 322 | 392 to 406 |

  All are within the greatest heights of a panel but the Key in Russian on a phone, 363 against 350: the statement takes four lines on a phone in `app`'s player and three on an iPad, and with one blue line every step still stands on the sheet whole, as the player's walk of all the steps on two iPads and a phone shows. Make the Key's Russian statement no longer than it is: "45 роботов: 39 плавают, 37 катаются на коньках, 34 — на велосипеде. Сколько самое меньшее умеют всё?" The mockup draws the same arrangement a little smaller; the kind's sizes hold.
- **Hints**, «Подсказка» before a verdict, one question and a highlight, never the answer:

  | Where | Highlight | The question |
  |---|---|---|
  | Загадка | `circle-1`, `circle-2` | "Can the 8 and the 9 all be different parrots?" |
  | Ключ 1 | `miss-1` | "There are 45 robots, and 39 can swim. How many are left?" |
  | Ключ 2 | `miss-1`, `miss-2`, `miss-3` | "When are there more of them: when a robot is in two numbers, or when all are different?" |
  | Ключ 3 | `in-1-2-3` | "Who is left when those 25 go away?" |
  | Ключ 4 | `circle-3` | "Are the 11 inside this circle or outside it?" |
  | Ключ 5 | `miss-1`, `miss-2`, `miss-3` | "If only 19 can do it all, how many cannot?" |
  | Развилка 1 | `circle-1` | "How many of the 24 have no ruler?" |
  | Развилка 2 | `circle-1` | "5 have no ruler. How many have no rubber, and how many no glue?" |
  | Узнай | — | "Where can one thing have two or three signs at once?" |
  | Шкатулка 1 | `miss-1` | "There are 12 parrots, and 8 can talk. How many are left?" |
  | Шкатулка 2 | `in-1` | "Who can only talk: the 4 or the 3?" |
  | Шкатулка 3 | `miss-1`, `miss-2` | "How many at most cannot do both?" |

## What this lesson needs that is not there yet

- **Touches in Сам**, the debt row Д360: `app` gives a touch on the sheet of a task whose answer is a choice to the pen, so the scenes of Сам are to look at and to draw over. The lesson is built without it.

Nothing is missing of the kind: every scene is of modes it has.

## Where the work falls

The lesson is built by this brief; each part stands here:

- `modules`: `lessons/attributes.yaml` of `olympiad-tasks-5`, its scenes `riddle`, `key`, `key_where`, `key_example`, `fork`, `recognize`, `box_cannot` and `box`, the four twins of Сам, the class `find-by-signs` with its title in grade 5, an example in words for the technique `count-those-without`, and the Russian translation.
- `widgets`: the vectors `attributes-5-*` of `cards`, which hold the lesson's scenes and those of the four tasks of Сам, and a walk of the lesson on the test host. The kind itself took nothing new.
- `app`: nothing of its own; the touches of Сам by Д360.

## The adult's card

- **Today's idea**: nobody wrote down who can do everything, and it is hard to count them. So count those who cannot: 6, 8 and 11. They are 25 at most, when they are all different robots, so at least 20 of the 45 can do it all. The answer has two halves: it cannot be less, and a drawing shows that it can be just so.
- **How to draw it on paper**: a frame for all the robots and three circles in it, each over the other two. The 20 go in the middle. The 11 who cannot cycle stand in "swim" and "skate", outside the third circle; the 8 and the 6 the same way. Then add up each circle. The drawing is the Key's.
- **How to spot such a task**: two or three things, and how many have each of them; how many there are in all; "at least how many have everything?", "the smallest number".
- **Ask, don't tell**: "How many cannot do it?", "Can they all be different robots?", "Can you draw it with just that number?"
- **Frequent mistakes, and what to say**: gives those who lack something, 25 — "Are these the ones who can, or the ones who cannot?"; gives the largest number, 34 — "Do all who cycle have to swim too?"; adds the three lists and takes the whole off once — "Is that more than there are robots?"; stops at "it cannot be less" — "And can it be just so many?"
- **Please don't**: give the rule "add, then take off twice", as it says nothing about why; fill in the drawing for the child; compare what real children can and cannot do.
- **A game for 5 minutes, no screen**: lay 10 spoons in a row. Put a red scrap of paper under 8 of them and a blue one under 7, so that as few spoons as you can have both. How many is that? Then play it again for as many as you can.
- **How to praise**: the way, not the answer — "You turned the question round, and you checked it with a drawing."
