# The interactive lesson «From the middle out»

A brief and a mockup for an interactive lesson of the course "Olympiad Maths", grade 4: the topic `attributes` of `olympiad-tasks-4`, "Signs and three circles". It follows the grade-3 lesson of the topic, [lesson-3-attributes/](../lesson-3-attributes/README.md), in its shape — six stages on the sheet, every complex component one panel of a standard widget kind — and by the rule of lessons: each step is deterministic, the child tapping a part of the panel, a number or an option, and the program giving the verdict on the device at once, with no AI; the pen draws on the sheet, and no stroke is read. Grade 3 had two circles, and what they share was one part. In grade 4 there are three, and the number told of a pair hides the middle inside it: "13 draw and sing" counts those who dance too. So the child fills the parts from the very middle outwards, each part once, and on three lists sees why the middle comes off twice. Where it differs from the documents, the documents win until a task changes them.

What a lesson on the sheet is, what every widget kind must give it and how a step is judged are the decision log's and the format's. This brief says what this lesson adds, and names what is still missing.

## The files

- `Main.dc.html` — the whole lesson, one component, with its props `lang`, `en` (the default) or `ru`; `device`, `ipad` or `phone`; and `at`, the place it opens at: `riddle`, `riddle-picked`, `riddle-hint`, `stages`; `key-1` with `-wrong`, `-hint`, `-right`; `key-2` with the same three; `key-3` with `-trap`, `-wrong`, `-hint`, `-right`; `key-4` with `-trap`, `-hint`, `-right`; `key-5` with `-trap`, `-wrong`, `-hint`, `-right`; `fork`, `fork-trap`, `fork-wrong`, `fork-hint`, `fork-1-right`, `fork-2`, `fork-2-trap`, `fork-2-hint`, `fork-right`; `solo` with `-wrong`, `-hint`, `-right`; `recog` with `-wrong`, `-missed`, `-hint`, `-right`; `box`, `box-trap`, `box-hint`, `box-right`, `box-why-trap`, `box-card`; `end`, `end-stages`, `end-adult`. Its template is in `<x-dc>`; the scenes, each step's check and every word in both languages are in the script after it.
- Eight boards, each importing `Main` at one place. On an iPad in Russian: `Klyuch-lovushka` (`key-3-trap`), `Razvilka` (`fork-trap`), `Sam` (`solo-wrong`), `Konec-vzroslyy` (`end-adult`). On a phone, 390 × 844, in Russian: `Phone-klyuch` (`key-4-trap`), `Phone-sam` (`solo-wrong`). On an iPad in English: `En-klyuch` (`key-5-trap`), `En-razvilka` (`fork-1-right`).
- The words this brief does not give, the tutor's opening line of each step among them, are in `Main` until `lessons/attributes.yaml` of `olympiad-tasks-4` and its translation are written; then those win.
- In the mockup a mouse is both the pen and the finger: a press that stays put over a part that takes a tap is a tap, anything else a stroke; «нажать за ребёнка» does a step's taps, wrong or right, and is no part of the lesson. «Пока не знаю» of the riddle is not drawn; `app` gives it.

## Two languages

English is the module's source; the Russian is the module's translation: the title «Три круга от середины», 21 characters, the technique «Начни с общего», the circles «рисуют», «поют», «танцуют», «хвост», «бант», «звёзды», «шахматы», «лепка», «музыка», the totals «рисуют и поют», «все три», «ровно в двух»; the Key’s line of the middle is «всё», as its statement says «делают всё» and «все три» would take the totals to one more line. The English title is short for the same reason, the bar of stages beside it on a phone, and neither is the topic's title or the younger lesson's. A label under the circles is at most three words, or on a phone the totals take a third line. The Russian names no gender of the child or the tutor. The Russian of Сам is the mockup's own until the topic's translation is there.

## The lesson

About 15 minutes, six stages, with no story: kites, children who draw, sing and dance, three clubs. The technique is `middle-first`, "Start with what is shared"; the class is `find-by-signs`. The traps are the topic's mistakes `three-counted-in-two`, `double-count` and `shared-once`. A wrong answer is given its mistake's words; only one the lesson flags as a trap turns the chip «Ловушка» on, marked **trap** below.

| Stage | What the child does | How | What is checked | Kind | Evidence |
|---|---|---|---|---|---|
| 1 Загадка | guesses how many kites have only a tail and a bow | a tap on an option, or «Пока не знаю» | nothing | `cards`, three circles | none |
| 2 Ключ | five steps from the middle to a circle's own part | a tap on a part, two fills from the row of numbers, two picks in the tutor's panel | steps 1, 3 and 5 at the tap, steps 2 and 4 at «Проверить» | `cards`, three circles | none |
| 3 Развилка | tries how many children stand on three lists, sees which circle breaks, then counts the extra names of the middle | picks in the tutor's panel | each pick | `cards`, three circles | none |
| 4 Сам | four tasks of the topic; the mockup shows the second | the pen for the child's own work, a tap for the answer | the answer, by the task's key | `cards`, three circles | the tasks' attempts |
| 5 Узнай | which two of four tasks are of today's class, without solving them | a ring on each | the two rings, at «Проверить» | `cards` | none |
| 6 Шкатулка | the riddle's circles: writes the middle and the part above it, then says why | a fill of two parts, then an option | the parts at «Проверить», the reason at the tap | `cards`, three circles | none |

**Ключ**, on "29 children draw. 13 of them sing too, and 10 of them dance too. 6 children do all three. How many only draw?" The panel: the circle "draw" with its total 29, the circles "sing" and "dance" with none; under them, in words, the `totals` "draw and sing" 13, of `in-1-2` and `in-1-2-3`, "draw and dance" 10, of `in-1-3` and `in-1-2-3`, and "all three" 6, of the middle alone: a slot shows no number of its own, so the middle is told by a total of one part. The "?" stands in the circle's own part. By hand: 13 − 6 = 7, 10 − 6 = 4, 29 − 6 − 7 − 4 = 12; 12 + 7 + 4 + 6 = 29.

| Step | Role | The child | Right | A wrong answer and the lesson's words |
|---|---|---|---|---|
| 1 | Заметить | taps the part where these 6 stand: a single choice among the seven parts, judged at the tap, a ring round it | `in-1-2-3` — "Yes: this part lies inside all three circles. We start here." | `in-1`, `in-2`, `in-3`: "These children only draw. Who does all three?", and so for "sing" and "dance"; `in-1-2`: "This part is outside the circle “dance”. Find the one inside all three.", and so for `in-1-3`, "sing", and `in-2-3`, "draw" |
| 2 | Проба | taps the middle, then its number in the row 4, 6, 7, 10, 13 | the state `{"chosen": [], "filled": {"in-1-2-3": 6}}` — "6 children in the middle: the first number is written." | the start itself, «Лист пуст», no mistake counted: "Tap the middle, then its number in the row under the circles."; 13 in the middle: "13 draw and sing. How many do all three?"; 10: "10 draw and dance. How many do all three?"; 6 in `in-1-2`: "6 is right, but this part is outside “dance”. Move it to the middle.", and so in `in-1-3`; any other: "Only the middle for now: how many do all three? Leave the other parts empty." |
| 3 | Вывод | picks how many stand in the part above the middle: 7, 13, 19 | 7 — "7! 13 − 6: the middle comes off first." | 13, **trap** `three-counted-in-two`: "The 6 in the middle draw and sing too: they are among the 13."; 19, `double-count`: "13 + 6 counts the 6 twice: they are among the 13." |
| 4 | Запись | taps the last empty part, then its number | the state with 6, 7 and 4 in `in-1-3` — "4! 10 − 6: the middle comes off here too." | as below |
| 5 | Вывод | picks how many only draw: 6, 12, 18 | 12 — "12! 29 − 6 − 7 − 4: each part comes off once." | 6, **trap** `double-count`: "29 − 13 − 10 takes the 6 in the middle off twice."; 18: "29 − 7 − 4 leaves the 6 in the middle in. They sing and dance too." |

Step 4 opens on 6 in the middle and 7 in `in-1-2`. Its wrong states, each beside those two: the start itself, «Лист пуст», no mistake counted, "Tap the empty part, then its number in the row under the circles."; 10 in `in-1-3`, **trap** `three-counted-in-two`: "The 6 in the middle are among the 10 too. Take them off."; 13: "13 draw and sing. Here we want “draw and dance”."; 6: "6 stand in the middle already. How many of the 10 are left?"; 7: "7 draw and sing. Here we want “draw and dance”."; any other state: "Leave the 6 and the 7 in their parts. Then take the 6 off the 10."

Steps 3 and 5 are forks of the format, their options in the tutor's panel, the right one the last pick. The picks 7 and 13 play the move `fill` of `in-1-2`, those of step 5 the `fill` of `in-1`, from the step's position, so a wrong number stands where it would go; 19 has words alone, as the row of five numbers has no room for it. Rejected: the options under the circles, which with the row of numbers do not stand in sight on a phone.

The Key has two scenes, `key` for steps 1 to 4 and `key_own` for step 5, the same picture in the same place:

- `key`: the slots `in-1-2`, `in-1-3`, `in-1-2-3`, the "?" given in `in-1`; the row 4, 6, 7, 10, 13; the goal "the regions `in-1-2`, `in-1-3` and `in-1-2-3`", proven 17. Step 4's expected state meets it, and none of its wrong states does, as a goal of parts reads each part. Step 2 has a goal of its own, the middle alone, 6. The kind refuses the goal `in-1` here: no tap fills it.
- `key_own`: a fourth slot, `in-1`, with the "?"; the row 4, 6, 7, 12, 18, hidden; the position 6, 7 and 4 filled in; the goal `in-1`, proven 12.

Two scenes because the row holds five numbers beside four slots, and the lesson needs seven: the trap 10 of step 4 and the numbers 12 and 18 of step 5. And on step 4 the child has one place left to fill, not two. Steps 1, 3 and 5 hide the row, `box`.

**The other scenes**, all of the mode three circles but Узнай's cards:

- **Загадка**: "14 kites have a tail and a bow. 6 of them have stars too. How many have only a tail and a bow?" Circles "tail", "bow", "stars", none with a total; the total "tail and bow" 14; 6 in the middle, the "?" in `in-1-2`; the options 6, 8, 14, 20. The answer, not told now, is 8; 14 is the trap, the whole pair; 6 is the middle, 20 the sum. The guess is kept: "You chose {n}. Now let’s find out together."
- **Развилка**: "On three lists are 18 names for chess, 15 for clay and 11 for music. 7 children are on exactly two lists, and 5 are on all three. How many children are there?" Circles "chess" 18, "clay" 15, "music" 11, the middle 5, the total "exactly two" 7, the six other parts empty; the goal all seven parts, proven 27. How the 7 share out among the three pairs is open, and the sum is not: the way drawn is one of several. Two steps, both forks.
  - First, "How many children? Try a number.": each option plays a way of the scene, `suppose`, in the order `in-1`, `in-1-2`, `in-2`, `in-1-3`, `in-2-3`, `in-3`, and the widget marks each total the way breaks. "27", right, lays 8, 3, 5, 2, 2, 2 and breaks nothing: "27! 44 − 7 − 5 − 5: now every circle has its own number."; "32", **trap** `three-counted-in-two`, lays 13, 3, 5, 2, 2, 2, the chess circle marked "23, not 18": "32 is 44 − 7 − 5. But chess has 23, not 18. The 5 are read three times: take them off once more."; "44", **trap** `shared-once`, lays 18, 0, 15, 0, 0, 11, the circles marked "23, not 18", "20, not 15", "16, not 11" and the total "0, not 7": "44 is all the names. Then no circle is right: some children are read two or three times." The parts of that last way hold 49, not 44: 44 is the sum of the lists, and the words say so, never that the parts make it.
  - Then "How many extra names do the 5 give?", on the right way, from "44 names, but 27 children: 17 names are extra. The 7 on two lists give 7 of them.": 10 right, "10: three names each, so two of them are extra. 7 + 10 = 17."; 5, **trap** `three-counted-in-two`: "That is one extra name for each. But each is on three lists."; 15: "15 is all their names. One name of each child is not extra." This step shows why the middle comes off twice, which 27 alone does not.
- **Сам**, four tasks in this order, each the twin of a reference task of the topic with the class and a slot `choice`, one of each difficulty from 1 to 4:

  | The twin | Of | Asks | Answer, its place |
  |---|---|---|---|
  | `attributes-cards-masks-one-thing-each` | `attributes-masks-one-thing-each` | exactly one of three, read off the parts | 22, fourth |
  | `attributes-cards-biscuits-honey-and-seeds` | `attributes-biscuits-honey-and-seeds` | a part of just two, from a whole circle | 11, second |
  | `attributes-cards-dog-show-roll-over` | `attributes-dog-show-roll-over` | a whole circle, from the middle and two pairs | 28, fifth |
  | `attributes-cards-postcards-castle-boat-bird` | `attributes-postcards-castle-boat-bird` | all three, from the lists and "exactly two" | 4, first |

  Every word, option and trap is the task's own. The scenes: the masks' seven parts with their numbers, the goal the three own parts; the biscuits' circle "honey" 34, the parts 13, 6 and 4, the "?" in `in-2-3`; the dogs' 9 and 5, the totals "roll over and spin" 13 and "roll over and catch" 11 in words, the goal the four parts of the circle — the statement's "two more numbers" are the 9 and the 5 —; the postcards' three circles 24, 19 and 14, a box "37 cards" with `out` 0, the total "exactly two" 12, the "?" in the middle. The postcards' task hides its picture; its twin draws the circles, with no part told but the 0 outside. The mockup shows the second, its options in the task's order 15, 11, 21, 23, 7, and the first try 15 struck out: "Some of those biscuits have nuts too." The fifth reference task, the fewest who have all three, is a thought this lesson does not teach.
- **Узнай**, four cards, two of today's class, the first and the third: "15 scarves have red and blue in them. 6 of these have green too. How many have red and blue, but no green?"; "Three clubs have 20, 16 and 12 names on their lists. 9 children are in exactly two, 3 are in all three. How many children is that?" (33); beside them `ordering`, "Nina, Leo and Yusuf have a cat, a dog and a bird. Nina has no cat. The dog is Leo’s. Whose is the cat?", and `divisibility`, "How many of the numbers from 1 to 40 can be shared by 3 and also by 4, with none left?". Two cards are the answer, so they are rings: the check `marks` with `tap: loop` and no `pick`, judged at «Проверить», as a tap judged at once would call the first of the two a mistake. The scene has no `choose` and no goal; the kind reads it. No ring: «Лист пуст», "Tap a task: that puts a ring round it."; a wrong ring speaks first: "There each child has one pet. That one asks who has what.", "Two tests, but no groups are counted yet. That one looks for the numbers."; one of the two missing: "One is right. One more tells how many are in two groups and in three." The right pair says "Yes! Both tell how many are in two groups, and how many in all three." and shows the class's signs. The words name no neighbouring lesson by its title.
- **Шкатулка**: the riddle's kites, the middle now a slot too and told by a second total, "all three" 6; the slots `in-1-2`, with the "?", and `in-1-2-3`; the row 6, 8, 14, 20. One step on the state `{"chosen": [], "filled": {"in-1-2": 8, "in-1-2-3": 6}}`, with a goal of its own, both parts, 14, as the scene's asks `in-1-2` alone and 8 without the middle meets it: "14 − 6 = 8 kites have a tail and a bow, but no stars." Wrong states: nothing written, «Лист пуст»: "Tap the middle, then its number in the row under the circles."; 6 in the middle alone: "The middle is right. Now the rest of the 14."; 6 and 14, **trap** `three-counted-in-two`: "The 6 have stars too: they stand in the middle already. Take them off the 14."; 14 above the middle alone, **trap** too: "Some of the 14 have stars too. Write the middle first."; 6 and 20: "The 6 are among the 14 already. Take them off, do not add them."; 14 in the middle alone: "14 have a tail and a bow. How many have all three?"; the two swapped: "The two numbers have changed places: 6 kites have all three."; 8 alone: "8 is right. The middle is still empty: write it too."; any other: "First the 6 with all three in the middle, then the rest of the 14."

  Then "Why 8?", on the two parts filled, the row hidden, of four: "14: the middle counts too", wrong, **trap**: "6 of those 14 have stars too: they stand in the middle."; "14 + 6 = 20: add the two numbers", wrong: "The 6 are among the 14 already. Count them once."; "14 − 6 = 8: the middle comes off", right; "My grown-up knows why now", right. The right ones: "That’s it: first the middle, then what is left."

The numbers of Загадка and Ключ are the map's, and Развилка's three lists and its 7. In its middle stand 5, not the map's 4: 4 on all three lists is the answer of the postcards of Сам, and "the 4 give 8 extra names" would do that task's last step. The riddle's children who draw and sing became kites, so that nobody takes them for the Key's. None of the scenes repeats a task of the topic, and none of the lesson's words says the answer of one with its thing: "22 masks", "11 biscuits", "28 dogs", "4 cards". Every scene here, the twins' included, was read and proven by the kind's own solver with the answers above, and the three ways of Развилка break what the brief says they do.

## The mechanics, beyond the first lessons

The sheet, the tool bar, «Проверить», the verdicts, the tutor's panel, the stages' pop-over and the answer's button of Сам are the younger lessons', unchanged. The end of the lesson and the card of the technique are `app`'s own, which win over the mockup's. What differs:

- **The parts' names** are the kind's: `in-1`, `in-2`, `in-3`, `in-1-2`, `in-1-3`, `in-2-3`, `in-1-2-3`, `out`; the circles `circle-1` to `circle-3`; a total in words `total-<n>`, in the scene's order.
- **Who takes a tap.** Step 1 of Ключ gives the sheet's taps to the program: a tap rings a part, a tap on another moves the ring, and the right ring stays for the stage, round the middle. Steps 2 and 4 and Шкатулка give them to the widget: a tap on an empty part chooses it, a tap on a number of the row writes it, and the same number again takes it back. Загадка's tap is the move `choose`. On every fork the widget takes no tap, and the sheet is the pen's.
- **A number picked in the tutor's panel** is written in the widget at once, wrong or right; the next pick starts from the step's position again. On Развилка the numbers a way lays are dashed: they are tried, not known.
- **Nothing jumps.** The circles and the totals keep their places on all five steps of Ключ, over its two scenes; the row of numbers is under them, and where a step hides it the panel ends earlier, below everything shown. The blue line of every step is one line on a phone, in Russian too, so the panel does not move.
- **Sizes**, by the kind's own layout, a panel 298 and 630 wide, the Russian first: Загадка 319 and 454; Ключ with the row 347 and 454, without it 295 and 378; Развилка 278 and 378; Узнай 375 and 376, its Russian statement one line on a phone; Шкатулка with the row 341 and 454, without it 289 and 378; the scenes of Сам 233 to 315 and 336 to 434. All but one are within the greatest heights of a panel; the riddle is the one, on an iPad, below. The mockup draws the same arrangement a little smaller; the kind's sizes hold. Keep the Key's statement to three lines on a phone and to two on an iPad, where the panel with the row has room for no third.
- **Hints**, «Подсказка» before a verdict, one question and a highlight, never the answer:

  | Where | Highlight | The question |
  |---|---|---|
  | Загадка | `total-1` | "Are the 6 kites with stars among these 14?" |
  | Ключ 1 | `circle-1`, `circle-2`, `circle-3` | "A child who does all three is in how many circles?" |
  | Ключ 2 | `total-3` | "Which line under the circles speaks of all three?" |
  | Ключ 3 | `total-1` | "Are the 6 in the middle among these 13?" |
  | Ключ 4 | `total-2` | "Which of these 10 have you written already?" |
  | Ключ 5 | `circle-1` | "The whole circle is 29. Which parts come off?" |
  | Развилка 1 | `in-1-2-3` | "A child on all three lists: how many times is that name read?" |
  | Развилка 2 | `in-1-2-3` | "How many names does one child in the middle have? How many does a child need?" |
  | Узнай | — | "Which tasks tell you how many are in two groups, and how many in all three?" |
  | Шкатулка | `total-2` | "Which kites are in all three circles?" |

## What this lesson needs that is not there yet

- **The kind `cards` lacks nothing for Ключ and Развилка.** Its vectors `attributes-4-*` were written from the map and hold other scenes: the Key with four slots and one row, the riddle of children, no Шкатулка and none of the four twins. They are to be the lesson's scenes: `riddle`, `key`, `key_own`, `fork`, `recognize`, `box` and the twins'.
- **The riddle on an iPad is 454 high**, over the 400 of a riddle's panel: three circles and a row of options cannot be lower at the kind's sizes. It stays within the 610 of panel and statement together while the statement is two lines, as it is in both languages. Look at it on the stand; if the options fall out of sight, the kind takes smaller circles where the scene has options.
- **Two rings on Узнай**, judged at «Проверить», which no lesson in production shows yet: look at it on the stand. If `app` judges each tap there, the lesson takes three cards, the scarves alone of the class.
- **Touches in Сам**, the debt row Д360: `app` gives a touch on the sheet of a task whose answer is a choice to the pen, so the scenes of Сам are to look at and to draw over. The lesson is built without it.

The map's Сам asked for "exactly two" read off the parts, a circle's own part, those outside all three and a number held against three signs. The reference tasks came first: "exactly one" stands for the first, and the Key itself teaches the own part. The last two have no reference task and are left to the module's pool, which holds them. Left out on purpose too: the fewest who must be in all three, trees of questions, two circles inside a third.

## Where the work falls

- `modules`: `lessons/attributes.yaml` of `olympiad-tasks-4`, its scenes `riddle`, `key`, `key_own`, `fork`, `recognize` and `box`, the four twins of Сам, and the Russian translation.
- `widgets`: the vectors above; nothing in the kind, unless the riddle on an iPad asks for it.
- `app`: nothing of its own, unless the two rings of Узнай ask for it; the touches of Сам by Д360.

## The adult's card

- **Today's idea**: three circles overlap, and the very middle belongs to all three. "13 draw and sing" holds the middle too, so write the middle first and take it off each pair. Then take the parts off a whole circle. On three lists a child in two circles is read twice, a child in the middle three times.
- **How to draw it on paper**: three circles, each over the other two. Write the number in the middle first, then the three parts beside it, and each circle's own part last. The drawing is the Key's: 6, then 7 and 4, then 12.
- **How to spot such a task**: three signs, hobbies or lists that share some names; a number for a pair, and one for all three; "only", "exactly two", "at least one", "none".
- **Ask, don't tell**: "Who is in all three circles?", "Is the middle in this number already?", "How many times is this child's name read?"
- **Frequent mistakes, and what to say**: writes the number of a pair beside the middle — "Do some of these do the third thing too?"; takes the middle off twice — "Which children have you taken off already?"; adds the three lists as they are — "Can one name be on two lists?"; stops at a part on the way — "Which part does the question ask about?"
- **Please don't**: write the numbers into the parts for the child; give a formula, as the picture is enough; sort real people by how they look.
- **A game for 5 minutes, no screen**: lay three loops of string on the floor, each over the other two: "soft", "red", "has wheels". Put ten toys where they belong. What goes in the very middle? Which part stays empty?
- **How to praise**: the way, not the answer — "You started in the middle."
