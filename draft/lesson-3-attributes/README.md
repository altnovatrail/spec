# The interactive lesson «Two lists, two circles»

A brief and a mockup for an interactive lesson of the course "Olympiad Maths", grade 3: the topic `attributes` of `olympiad-tasks-3`. It follows the grade-2 lesson of the topic, [lesson-2-attributes/](../lesson-2-attributes/README.md), in its shape — six stages on the sheet, every complex component one panel of a standard widget kind — and by the rule of lessons: each step is deterministic, the child tapping a part of the panel, a number or an option, and the program giving the verdict on the device at once, with no AI; the pen draws on the sheet, and no stroke is read. Grade 2 found the middle of two circles, or those in neither, in one step. In grade 3 the middle is on the way: the child sets aside those outside, finds what the two lists share, and goes on to a part, to "just one of the two", or to a whole circle whose total was never told. Where it differs from the documents, the documents win until a task changes them.

What a lesson on the sheet is, what every widget kind must give it and how a step is judged are the decision log's and the format's. This brief says what this lesson adds, and names what is still missing.

## The files

- `Main.dc.html` — the whole lesson, one component, with its props `lang`, `en` (the default) or `ru`; `device`, `ipad` or `phone`; and `at`, the place it opens at: `riddle`, `riddle-picked`, `stages`, `key-1`, `key-1-wrong`, `key-1-hint`, `key-1-right`, `key-2`, `key-2-wrong`, `key-2-right`, `key-3`, `key-3-trap`, `key-3-right`, `key-4`, `key-4-wrong`, `key-4-right`, `key-5`, `key-5-trap`, `key-5-right`, `fork`, `fork-trap`, `fork-wrong`, `fork-1-right`, `fork-2`, `fork-2-trap`, `fork-right`, `solo`, `solo-wrong`, `solo-right`, `recog`, `recog-wrong`, `recog-right`, `box`, `box-trap`, `box-right`, `box-card`, `end`, `end-stages`, `end-adult`. Its template is in `<x-dc>`; the scenes, each step's check and every word in both languages are in the script after it.
- Eight boards, each importing `Main` at one place. On an iPad in Russian: `Klyuch-lovushka` (`key-3-trap`), `Razvilka` (`fork-trap`), `Sam` (`solo-wrong`), `Konec-vzroslyy` (`end-adult`). On a phone, 390 × 844, in Russian: `Phone-klyuch` (`key-4-wrong`), `Phone-sam` (`solo-wrong`). On an iPad in English: `En-klyuch` (`key-5-trap`), `En-razvilka` (`fork-1-right`).
- The words this brief does not give, the tutor's opening line of each step among them, are in `lessons/attributes.yaml` of `olympiad-tasks-3` and its translation, which win over `Main`'s; the stages' descriptions are in `Main` alone.
- In the mockup a mouse is both the pen and the finger: a press that stays put over a part that takes a tap is a tap, anything else a stroke; «нажать за ребёнка» does a step's taps, wrong or right, and is no part of the lesson. «Пока не знаю» of the riddle is not drawn; `app` gives it.

## Two languages

English is the module's source; the Russian is the module's translation: the title «Два списка, два круга», the technique «Начни с общего» and the class «Признаки и круги», as the module's dictionary has them, the circles «лодки» and «лес», «лыжи» and «коньки», «рисовали» and «лепили», «карты» and «фотографии», which the mockup shortens to «фото». The cups of Узнай are «с точками», the dictionary's word, where the mockup has «в горошек». A circle's label is one or two words, the statement saying the rest. The Russian names no gender of the child or the tutor. A Russian statement is not always word for word: it keeps two numbers from standing side by side, "Из них 28 рисовали, 18 лепили", never "40 детей. 28 рисовали". The task of Сам and its words are the ones of the topic's translation, `topics/attributes.ru.json`.

## The lesson

About 15 minutes, six stages, with no story: camps and a workshop, two lists each. The technique is `middle-first`, whose title in grade 3 is "Start with what is shared": where two circles share a part, find it first, take it off each total, then find the rest. The class is `find-by-signs`. The traps are the topic's mistakes `neither-forgotten`, `shared-once`, `kind-too-narrow`, `stopped-early`, `double-count`. A wrong answer is given its mistake's words; only one the lesson flags as a trap turns the chip «Ловушка» on, marked **trap** below.

| Stage | What the child does | How | What is checked | Kind | Evidence |
|---|---|---|---|---|---|
| 1 Загадка | guesses how many are only on the boat list | a tap on an option, or «Пока не знаю» | nothing | `cards`, two circles | none |
| 2 Ключ | five steps to a whole circle never told | a tap on a part, picks in the tutor's panel, one fill from the row of numbers | steps 1, 2, 3 and 5 at the tap, step 4 at «Проверить» | `cards`, two circles | none |
| 3 Развилка | tries how many did both, sees the sum break, then counts "just one" | picks in the tutor's panel | each pick | `cards`, two circles | none |
| 4 Сам | four tasks of the topic; the mockup shows the third | the pen for the child's own work, a tap for the answer | the answer, by the task's key | `cards`, two circles | the tasks' attempts |
| 5 Узнай | which of three tasks is of today's class, without solving it | a tap on a task | the tap | `cards` | none |
| 6 Шкатулка | the riddle's circles: writes the middle and the boats' own part, then says why | a fill of two parts, then an option | the parts at «Проверить», the reason at the tap | `cards`, two circles | none |

**Ключ**, on "46 children are at a winter camp. 24 of them ski, and 10 of those skate too. 6 children do neither. How many children skate?" The panel: a box labelled "46 children"; the circle "ski" with its total 24 and the circle "skate" with a "?"; the middle 10; 6 outside; the two own parts empty. By hand: 46 − 6 = 40 in the circles, 40 − 24 = 16 only skate, 24 − 10 = 14 only ski, 10 + 16 = 26 skate; 14 + 10 + 16 + 6 = 46.

| Step | Role | The child | Right | A wrong answer and the lesson's words |
|---|---|---|---|---|
| 1 | Заметить | taps the part where the 6 who do neither stand: a single choice among the four parts, judged at the tap, a ring round it | `out` — "Yes: these 6 stand outside both circles. Set them aside first." | `in-1`: "These children ski but do not skate. Who does neither?"; `in-1-2`: "These 10 do both. Who does neither?"; `in-2`: "These children skate but do not ski. Who does neither?" |
| 2 | Проба | picks how many stand in the circles: 22, 34, 40, 46 | 40 — "Yes: 46 − 6 = 40 stand in the circles." | 46, **trap** `neither-forgotten`: "46 is the whole camp. The 6 outside are in no circle."; 34, `double-count`: "24 + 10 counts the middle twice: those 10 are among the 24."; 22: "22 is everyone who does not ski. We want all who stand in a circle." |
| 3 | Вывод | picks how many only skate: 16, 22, 30; the pick writes the number in the skate circle's own part | 16 — "Yes: 40 − 24 = 16 skate but do not ski." | 22, **trap** `neither-forgotten`: "22 is 46 − 24: the 6 outside are still in it."; 30: "30 is 40 − 10. Take the whole ski circle away, not only its middle." |
| 4 | Запись | taps the last empty part, then its number in the row 14, 16, 22, 24, 30, 34 | the state `{"chosen": [], "filled": {"in-1": 14, "in-2": 16}}` — "14 + 10 + 16 and 6 outside make 46: every child counted once." | as below |
| 5 | Вывод | picks how many are in the whole skate circle: 10, 16, 26, 32; the pick writes the circle's total | 26 — "26! 10 + 16: the middle is part of the skate circle." | 16, **trap** `kind-too-narrow`: "16 only skate. The 10 in the middle skate too."; 32, **trap** `neither-forgotten`: "32 is 22 + 10: the 6 outside are still in it."; 10: "10 both ski and skate. Who else skates?" |

Step 4 opens on the position step 3 leaves, 16 in `in-2`. Its wrong states, each beside that 16 in `in-2`: the start itself, «Лист пуст», no mistake counted, "Tap the empty part, then its number in the row under the circles."; 24 in `in-1`: "24 is the whole ski circle, the middle too. Take the 10 away."; 34: "The 10 are among the 24 already. Take them away, do not add them."; 22: "22 do not ski at all. Look inside the ski circle."; 16: "16 only skate. How many only ski?"; any other state: "Take the 10 in the middle away from the 24 who ski. Leave the 16 in its part."

Steps 2, 3 and 5 are forks of the format, their options in the tutor's panel, the right one the last pick; those of steps 3 and 5 play the move `fill` from the step's position. Two reasons: an option ringed on the sheet at one step takes no tap at a later one, so 16, right at step 3, could not be step 5's trap; and on a phone the circles, the row of options and the row of numbers do not stand in sight together. Rejected: a row of options under the circles; one step that writes every number, which hides the trap of the whole circle behind three others.

Steps 1–4 share the scene `key`, whose slots are `in-1` and `in-2`; steps 1–3 hide the row of numbers, `box`, which only step 4 takes. The scene's goal adds the skate circle's parts alone, and the 16 written before step 4 meets it already, so step 4 has a goal of its own, the three parts of the circles, 40, which its right state meets and none of its wrong ones. Step 5 has a scene of its own, `key_total`: the same picture with a third slot, `circle-2`, the numbers 10, 14, 16, 26, 32, the row hidden, its position 14 and 16 filled in. It is apart so that on step 4 the child has one place left to fill, not two. Both hold the goal "the regions `in-1-2` and `in-2`", proven 26; a scene whose only slot is `circle-2` the kind refuses.

**The other scenes**, all of the mode two circles but Узнай's cards:

- **Загадка**: "36 children are at a camp. 22 signed up for boats and 16 for the forest. 5 signed up for nothing. How many signed up only for boats?" Circles "boats" 22 and "forest" 16, a "?" in the boats' own part, 5 outside, the box "36 children"; the options 7, 15, 20, 22. The answer, not told now, is 15: 31 in the circles, 38 names, 7 on both. 22 is the whole circle, 7 the middle, 20 what comes out when the 5 are forgotten. The guess is kept: "You chose {n}. Now let’s find out together."
- **Развилка**: "40 children came to a workshop. 28 painted and 18 worked with clay. 2 did neither. How many did just one of the two?" Circles "painted" 28 and "clay" 18, 2 outside, the box "40 children", the three parts empty. The tutor opens with the wonder: "28 + 18 = 46 names, but only 40 children came!" Two steps, both forks.
  - First, "How many did both? Try a number.": each option plays a way of the scene, `suppose`, which lays the three parts, and the widget tags the box when they and the 2 outside do not make 40. "nobody", **trap** `shared-once`, lays 28, 0, 18, the tag "48, not 40": "Then 28 + 18 and 2 outside make 48, not 40. Some names are on both lists."; "6", **trap** `neither-forgotten`, lays 22, 6, 12, the tag "42, not 40": "6 is 46 − 40. But 22 + 6 + 12 and 2 outside make 42: those 2 were forgotten."; "8", right, lays 20, 8, 10: "Yes: 38 stand in the circles, and 46 − 38 = 8. Now all the parts make 40."
  - Then "How many did just one of the two?", on the parts 20, 8, 10: 30 right, "30: 20 only painted and 10 only worked with clay."; 38, **trap** `stopped-early`: "38 is everyone in the circles. The 8 in the middle did both."; 46, `double-count`: "46 counts the 8 in the middle twice."; 32: "32 is 40 − 8: the 2 outside are still in it."
- **Сам**, four tasks in this order, each the twin of a task of the topic with the class and a slot `choice`:

  | The twin | Of | Asks | Answer |
  |---|---|---|---|
  | `attributes-cards-cards-glue-or-paint` | `attributes-cards-glue-or-paint` | a circle's own part | 9 |
  | `attributes-cards-coats-hood-pocket` | `attributes-coats-hood-pocket` | a whole circle | 19 |
  | `attributes-cards-library-van-only-one` | `attributes-library-van-only-one` | exactly one of the two | 22 |
  | `attributes-cards-farm-lamb-duck-most` | `attributes-farm-lamb-duck-most` | the most who do neither | 17 |

  The first twin's scene names the outside, `out`, as 0: each child uses one or both, and without that 0 its answer is not fixed and the kind refuses the scene. The first twin's ID says "cards" twice: once the kind, once the greeting cards of the task's own slug. The options, their traps and words are the tasks' own. The mockup shows the third: "A library van has brought 45 books. 8 of them have no maps and no photos. There are maps in 24 of the books, and there are photos in 28. How many books have maps or photos, but not both?", the options 15, 22, 38, 13, 37, and the first try 37, struck out: "The books with both are still there." Its one leading question is the pool task's, as every word of the four twins is. In the fourth the outside holds the "?", and the goal's `bound` is `most`: the smaller circle lies wholly in the larger.
- **Узнай**, three cards: "There are 26 cups. 12 have dots, 17 have a handle, and 3 have neither. How many have both?" — today's class; "Hens and goats are in a yard: 12 heads and 34 legs. How many goats are there?" — two groups, but nothing is in both: "Hens and goats, but none is both. That one counts legs."; "A row goes 3, 7, 11, 15. Which number stands in place 10?": "One row of numbers that grows. That one asks what comes next." The right tap — "Yes! Two groups share some cups, and some cups are in neither." — shows the class's signs, the `signals` of `find-by-signs` in `classes.yaml`, in the tutor's panel, where `app` shows them.
- **Шкатулка**: the riddle's circles, the "?" of the boats' own part now a slot, and the middle a second; the row 2, 7, 9, 15, 20, 22. One step on the state, `{"chosen": [], "filled": {"in-1": 15, "in-1-2": 7}}`, with a goal of its own, the two parts it fills, 22, as the scene's asks the boats' own part alone: "7 are on both lists, and 22 − 7 = 15 are only on the boat list." Wrong states: nothing written, «Лист пуст»: "Tap the middle, then its number in the row under the circles."; 7 in the middle alone: "The middle is right. Now take it from the boats circle."; 2 in the middle, alone or with 20, **trap** `neither-forgotten`: "The 5 outside are in no circle. Take them off the 36 first."; 22 with 7: "22 is the whole boats circle, the middle too. Take the 7 away."; 9 with 7: "9 are only on the forest list. Look at the boats circle."; 15 alone: "15 is right. The middle is still empty: write it too."; any other: "First the 5 outside, then the middle, then the boats circle without it."

  Then "Why 15?", on the two parts filled, the row hidden, of four: "22: everyone on the boat list", wrong: "Some of those 22 are on the forest list too."; "20: 38 names are 2 more than 36", wrong, **trap**: "The 5 on no list are still in the 36. Only 31 are in the circles."; "38 − 31 = 7 are on both, 22 − 7 = 15", right; "My grown-up knows why now", right. The right ones: "That’s it: first the ones outside, then what the lists share."

The numbers are the lesson's own: none of its scenes repeats a task of the topic, and none of its words says the answer of one. The map's Key, 36 children with 21, 8 and 5, was a near twin of `attributes-coats-hood-pocket`, 37 coats with 21, 8 and 5, which stands in Сам; the lesson keeps the map's steps and traps on other numbers and another camp. Every scene here, the twins' included, was read and proven by the kind's own solver with the answers above.

## The mechanics, beyond the first lessons

The sheet, the tool bar, «Проверить», the verdicts, the tutor's panel, the stages' pop-over, the answer's button of Сам and the parts' IDs are the grade-2 lesson's, unchanged. The end of the lesson and the card of the technique are `app`'s own, which win over the mockup's. What differs:

- **Who takes a tap.** Only step 1 of Ключ gives the sheet's taps to the program: a tap rings a part, a tap on another moves the ring, and the right ring stays for the stage. Step 4 and Шкатулка give them to the widget: a tap on an empty part chooses it, a second lets it go, a tap on a number of the row writes it, and the same number again takes it back. Загадка's tap is the move `choose`. On every fork the widget takes no tap, and the sheet is the pen's.
- **A number picked in the tutor's panel** is written in the widget at once, wrong or right, so the child sees where it would stand; the next pick starts from the step's position again. On Развилка the numbers a way lays are dashed: they are tried, not known.
- **Short options stand in one row**, at most 12 characters each, so on a phone the circles, the tutor's words and all the options are in sight together.
- **Nothing jumps.** The parts, the circles and the box keep their places on every step of a scene; the row of numbers is under the box, and where a step hides it the panel ends earlier, below everything shown.
- **Sizes.** The kind draws the circles larger than the mockup: the panel is about 308 px high on a phone and 457 on an iPad, 316 and 465 with a fork's ways, a slot 40 × 32 and 52 × 44, and the row of numbers adds 36 and 48. The mockup draws the same arrangement smaller; the kind's sizes hold. So on a phone the kind's panel under a statement of four lines is taller than the sheet's sight, about 260 px: the strip outside, or the row of numbers, begins under its foot, and a part and the row, some 210 px apart, come in sight together once the child scrolls, as on the grade-2 lesson's step of the numbers. Keep a statement to four lines there. Every target is at least 24 × 24.
- **Hints**, «Подсказка» before a verdict, one question and a highlight, never the answer:

  | Where | Highlight | The question |
  |---|---|---|
  | Загадка | `out` | "Which children are on no list at all?" |
  | Ключ 1 | `circle-1`, `circle-2` | "Does a child who does neither stand in a circle?" |
  | Ключ 2 | `out` | "Who is at the camp but in no circle?" |
  | Ключ 3 | `circle-1` | "Which children in the circles do not ski?" |
  | Ключ 4 | `in-1-2` | "Who else is in the ski circle, besides those who only ski?" |
  | Ключ 5 | `circle-2` | "Which parts lie inside the skate circle?" |
  | Развилка 1 | `out` | "How many children stand in the circles, without the 2 outside?" |
  | Развилка 2 | `in-1-2` | "Did the children in the middle do just one?" |
  | Узнай | — | "In which task can one thing be in both groups?" |
  | Шкатулка | `out` | "Which children are in no circle? What do you do with them first?" |

## What this lesson still needs

**Touches in Сам**, the debt row Д360: `app` gives a touch on the sheet of a task whose answer is a choice to the pen, so the scenes of Сам are to look at and to draw over, with no slot, until it is taken up. The lesson is built without it, and the kind `cards` lacked nothing.

Left out on purpose, and left to the module's tasks: trees of questions, another picture and another technique; a number standing in a wrong part, a check of signs and not a count, which waits on Д84 of `widgets`; a grid of creatures, grade 1's look; the most who do only one, `attributes-mugs-spots-no-lid-most` and `attributes-fair-just-one-ride`, as one task of a bound is enough for Сам.

## Where the work falls

- `modules`: `lessons/attributes.yaml` of `olympiad-tasks-3`, its scenes `riddle`, `key`, `key_total`, `fork`, `recognize` and `box`, the four twins of Сам, and the Russian translation. Nothing in `middle-first` or `find-by-signs` changed for the lesson.
- `widgets`: no code; the lesson's scenes are the kind's vectors `attributes-3-*`, and the lesson is played on the test host.
- `app`: the touches of Сам alone, by Д360.

## The adult's card

- **Today's idea**: two lists can hold more names than there are children: some names are on both. First take off those on no list. What the lists have too many is the middle. From it every other part follows, and a whole circle too.
- **How to draw it on paper**: a box, and two circles in it that overlap. Write the number outside first, then the middle, then each circle's own part. All four together make the whole.
- **How to spot such a task**: two lists that share some names; a number for each list and one for all; "neither", "both", "only", "just one".
- **Ask, don't tell**: "Who is on no list?", "How many children stand in the circles?", "Why are there more names than children?"
- **Frequent mistakes, and what to say**: forgets the ones outside — "Do all the children stand in a circle?"; adds the lists as if no name were on both — "Can one child be on both lists?"; gives a circle's own part for the whole circle — "Is the middle in this circle too?"; stops at the middle — "Which part does the question ask about?"
- **Please don't**: write the numbers into the parts for the child; give a formula, as the picture is enough; sort real people by how they look.
- **A game for 5 minutes, no screen**: everyone at home writes two lists, who likes tea and who likes juice; toys may vote too. Count the names on both lists, then the voters. Why are there more names?
- **How to praise**: the way, not the answer — "You set aside the ones outside first."
