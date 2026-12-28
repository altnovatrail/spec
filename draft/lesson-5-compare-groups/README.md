# The interactive lesson «Start from “now”», grade 5

A brief and a mockup for an interactive lesson of the course "Olympiad Maths", grade 5: the topic `compare-groups` of `olympiad-tasks-5`. It follows grade 4's lesson of the topic, [lesson-4-compare-groups/](../lesson-4-compare-groups/README.md), in its shape — six stages on the sheet, every complex component one panel of a standard widget kind — and by the rule of lessons: each step is deterministic, the child tapping parts of the panel or an option and the program drawing the marks and giving the verdict on the device at once, with no AI, at «Проверить» or, for a single choice, at the tap; the pen draws on every step on the sheet, and no stroke is read. Grade 4's lesson said three amounts by one measure. In this one the amounts change: things go from one to another, then all have the same, and the question is how many one had at first. The child writes "at first" and "now" as two lines, starts from "now", where the numbers are easy, and undoes the moves, the last one first, each at both its places. Where it differs from the documents, the documents win until a task changes them.

What a lesson on the sheet is, in any kind, is the decision log's entry on the lesson on the sheet; what every widget kind must give a lesson is the entry on `widgets`; how a step's marks are put and judged is the format's check `marks`. This brief says what this lesson adds to them, and what is open. Which topic of grade 5 stands on which kind, and what each lesson waits on, is [the map of the lessons of grade 5](../course/lessons-grade-5.md).

## The files

- `Main.dc.html` — the whole lesson, one component, with its props `device`, `ipad` or `phone`; `lang`, `en`, the default, or `ru`; and `at`, the place in the lesson it opens at: `riddle`, `riddle-picked`, `stages`; `key-1` to `key-6`, each also with `-trap`, `-hint` and `-right`; `fork`, `fork-trap`, `fork-over`, `fork-hint`, `fork-right`; `fork-2`, also with `-trap`, `-hint` and `-right`; `solo`, `solo-wrong`, `solo-right`; `recog`, `recog-wrong`, `recog-right`; `box`, `box-wrong`, `box-hint`, `box-right`; `box-2`, also with `-trap`, `-hint` and `-right`; `box-why`, `box-why-wrong`, `box-why-right`, `box-card`; `end`, `end-stages`, `end-adult`. The lesson's words and the interface's labels follow `lang`: the English are the module's, the Russian what the module's translation would give. In the script are the scenes, the steps, each with its words and its check as the module's file would write them — marks, a state of the widget or a pick —, the judge of the format's check `marks`, the panel laid by the kind's sizes, and the class `Component`.
- Eight boards, each importing `Main` at one place. In Russian on an iPad: `Klyuch-lovushka` (`key-5-trap`), `Razvilka` (`fork-trap`), `Sam` (`solo-wrong`), `Konec-vzroslyy` (`end-adult`); in Russian at 390 × 844: `Phone-klyuch` (`key-5-right`), `Phone-sam` (`solo`); in English on an iPad: `En-klyuch` (`key-4-right`), `En-razvilka` (`fork-right`).
- In the mockup a mouse is both the pen and the finger: a press that stays put over a part that takes a tap now is a tap, anything else a stroke; «нажать за ребёнка» puts a step's taps, wrong or right.
- The mockup draws neither «Пока не знаю» on the riddle nor the ladder's later rungs until they are asked for; `app` gives both.

## The lesson

About 15 minutes, six stages, with small stories of things that change places: pears, books, beads. The title is its own, "Start from “now”", «От «стало» к «было»», 19 characters. The technique it gives is `work-backwards`, "Work backwards", «Иди с конца», of the module's catalog. Its tasks are of the class `compare-by-pairs`. The traps are the topic's mistakes `stopped-early`, `one-side-undone`, `reversed-relation` and `parts-miscounted`: by its catalog the line after only the last move is undone is `stopped-early`, as in its reference tasks, though the map calls the Fork's 45 `one-side-undone`; each option below called a trap turns the chip «Ловушка» on, every other wrong tap gets its words alone.

One word means one thing to the child: a line is what one holder had at one time, "at first" and "now" the two ends of the story, a move what goes from one to another, to undo a move is to give it back at both its places — «строка», «было», «стало», «вернуть назад». In Russian a move has no noun: «переставили», «пересыпали», «переложили». "Before" is no name of a line, for the middle line is before the last move too.

The panel shows one holder in three lines, from the top down in the order of time: at first, after the first move, now. Its colours keep one meaning throughout: blue is what every holder has now, orange a part with its own number, violet the amount no one tells.

| Stage | What the child does | How | What is checked | Kind | Evidence |
|---|---|---|---|---|---|
| 1 Загадка | how many of 50 pears basket 2 had before 7 came to it and both held the same | a tap on a number, or «Пока не знаю» | nothing | `bars` | none |
| 2 Ключ | six steps on three shelves of books: how many each holds now, shelf 1 at first, which moves changed shelf 2, the last move undone, the first undone, shelf 3 at first | a tap on a number, on an option, picks in the tutor's panel | step 1 at «Проверить», the others at the tap | `bars` | none |
| 3 Развилка | tries three ways to get to jar 2 at first, then checks the sum of the three jars | a pick in the tutor's panel, then a tap on an option | the pick, then the option at the tap | `bars` | none |
| 4 Сам | four tasks of the topic; the mockup shows the third, the lanterns | the pen, for the child's own work, and a tap for the answer | the answer, by the task's key | `bars` | the tasks' attempts |
| 5 Узнай | which of four tasks is like today's, without solving it; two are | a tap on a task | the tap, right on either | `cards` | none |
| 6 Шкатулка | the pears again: how many each basket holds now, basket 2 at first, then why | a tap on a number, on an option, then a pick | step 1 at «Проверить», the others at the tap | `bars` | none |

### Ключ

"Three shelves hold 120 books. First 14 go from shelf 1 to shelf 2, then 6 go from shelf 2 to shelf 3. Now all hold the same. How many were on shelf 2 at first?" Four scenes:

- `now`, step 1: `{"strips": {"bars": [{"id": "first", "label": "Shelf 1 now", "units": 1}, {"id": "second", "label": "Shelf 2 now", "units": 1}, {"id": "third", "label": "Shelf 3 now", "units": 1}], "braces": [{"all": true, "number": 120}, {"over": "second", "number": "?"}]}, "operations": {"write": {"numbers": [20, 40, 60, 100]}}, "goal": {"value": {}}}`, its key 40;
- `gave`, step 2: shelf 1 in its three lines, `"unit": 40` told: `before` 1 unit and 14, `between` 1 unit, `now` 1 unit; "?" under `before`; the options 26, 40, 54 and 60, its key 54;
- `both`, steps 3 to 5: `{"strips": {"bars": [{"id": "before", "label": "Shelf 2 at first", "more": "same"}, {"id": "between", "label": "After the first move", "units": 1, "more": 6}, {"id": "now", "label": "Shelf 2 now", "units": 1}], "unit": 40, "braces": [{"more": "between", "than": "before", "number": 14}, {"over": "before", "number": "?"}], "options": …}, "goal": {"value": {}}}`, the options 26, 32, 46 and 60, its key 32;
- `before`, step 6: the three shelves at first, 54, 32 and `"more": "same"`; 120 by all, "?" under the third; the options 20, 34, 40 and 46, its key 34.

| Step | Role | The child | Right | A wrong mark, pick or state, and the lesson's answer |
|---|---|---|---|---|
| 1 | Заметить | taps one of 20, 40, 60, 100; the widget writes it on every shelf | the state `{"written": 40}`, which meets the scene's goal `value` | the state as the view lays it, `{"written": null}`, the first entry: «Лист пуст», no mistake counted, "Tap a number under the bars: it goes onto every shelf."; 60 — the trap `parts-miscounted`: "60 is 120 shared by 2 shelves. But 3 shelves hold the same now: 3 times 60 is 180."; 100: "100 is 120 without the books that moved. But they all stayed on the shelves."; 20: "20 is 14 and 6, the books that moved. How many does one shelf hold now?" |
| 2 | Проба | taps how many shelf 1 had at first | `option-54` ringed | 26 — the trap `reversed-relation`: "26 is 14 fewer than now. But shelf 1 gave books away, so before that it had more."; 40: "40 is how many it holds now. Undo the move: the 14 books come back."; 60: "60 is 40, 14 and 6. But the 6 left shelf 2, not shelf 1." |
| 3 | Заметить | "Which moves changed shelf 2?", a pick | "Both moves", the third | "Only the 14" — the trap `one-side-undone`: "The 14 came to shelf 2. But then 6 books left it too."; "Only the 6", the mistake `stopped-early`: "The 6 left shelf 2. But before that 14 books came to it." |
| 4 | Проба | "How many just before the 6 left?", a pick | "46", the second | "34" — the trap `reversed-relation`: "34 is 6 fewer. But the 6 books left, so before that there were more."; "54": "54 is 40 and 14. But the 14 moved first. Undo the last move: the 6." |
| 5 | Проба | taps how many shelf 2 had at first | `option-32` ringed, `others: ignored` | 46 — the trap `stopped-early`: "46 still has the 14 books of shelf 1 in it. Undo the first move too."; 26, the mistake `one-side-undone`: "26 is 40 without the 14. But the 6 books that left must come back too."; 60: "60 is 14 more than 46. But the 14 came, so before that there were fewer." |
| 6 | Вывод | taps how many shelf 3 had at first | `option-34` ringed, `others: ignored` | 46 — the trap `reversed-relation`: "46 is 6 more than now. But the 6 came to shelf 3, so before that it had fewer."; 40: "40 is how many it holds now. Give the 6 books back to shelf 2."; 20: "20 is 40 without the 14 and the 6. But the 14 came to shelf 2, not to shelf 3." |

- Steps 3 and 4 hide the brace of 14, `brace-1`, and the options. The view keeps the brace's room, so nothing above the options moves between steps 3 and 5, and the panel grows downward by the line of the options alone.
- Step 5 marks the 14 that came off the middle line, 40 and 6: the brace lies over its end, eight of its books in the blue and the six in the orange. What is left of it is the line above, so the way is seen and not only counted.
- Steps 5 and 6 leave the rings of earlier steps unread, `others: ignored`: `option-54` was ringed on step 2 and `option-32` on step 5, parts their own scenes do not have. No option ringed as right is offered again later.
- Step 6 is the check of the whole: 54, 32 and 34 are 120, as many books as now.

### Развилка

"Three jars hold 90 beads. First 9 go from jar 1 to jar 2, then 15 go from jar 2 to jar 3. Now all hold the same. How many were in jar 2 at first?"

- Step 1 lays `fork`, laid as `both` of the Key: jar 2 in three lines, `"unit": 30` told, `between` 1 unit and 15, 9 more than `before`, the "?" under `before`; `"operations": {"suppose": {}}` and no goal. "How do you get to jar 2 at first?" has three options in the tutor's panel, each playing one move from the step's position: "30 + 15" — the trap `stopped-early`, `{"suppose": {"asked": 45}}`: "45 at first and 9 more make 54. But before the 15 left there were 45. The 9 were not given back."; "30 + 9 − 15", `{"suppose": {"asked": 24}}`, the mistake `reversed-relation`: "24 and 9 make 33, not 45. This does the moves again. Undo them."; "30 + 15 − 9" — right, the third, `{"suppose": {"asked": 36}}`: "The 15 come back, the 9 go back. Check: 36 + 9 = 45, and 45 − 15 = 30." The number supposed stands in violet in the place of the "?", and the brace of 9, which it breaks, is ringed in red. The strips stay as long as they are: only the numbers answer.
- Step 2 lays `jars`: the three jars at first, 39, 36 and 15, the "?" by all, the options 66, 90, 99 and 114, its key 90: "How many did all three hold at first?" 99 — the trap `one-side-undone`: "99 comes out with 45 in jar 2. So 45 was wrong: its 9 belong to jar 1."; 66: "66 is 90 without the 9 and the 15. But no bead was lost."; 114: "114 is 90 with the 9 and the 15 on top. But no new bead came." So the child gets the check that finds the trap in any such task: a move leaves the sum as it was.

### Сам

Four tasks of the class, rising in difficulty, each the twin of a task of the topic: its statement, key, options, traps and every other text kept, its scene strips, its slot `choice` mapped by `option_keys` from the proof; the scenes lay no options and play no move. One is there; the pool of the topic is not written yet, so the other three places are named by what they want, each with a scene of this brief's own numbers that shows the kind holds such a task. Those numbers are no task: the lesson takes the pool's.

| Place | Twin | The scene | Key, its place |
|---|---|---|---|
| 1, difficulty 1 | wanted: one move, then all have the same; the total and the move told in words; the receiver asked | own numbers: 72 plums in three baskets, 5 go from A to C, then all are equal; A 1 part and 5, B 1 part, C untold; 72 by all; B 5 more than C; "?" under C | 19, wanted first |
| 2, difficulty 2 | wanted: two moves that meet in the one asked, in the other order of the Key or not; how many each has now told in words | own numbers: Bo gets 12, then gives 7, now each has 35; three lines as in the Key, `"unit": 35` | 30, wanted second |
| 3, difficulty 3, which the mockup shows | `compare-groups-bars-lanterns-for-a-garden-party`, of `compare-groups-lanterns-for-a-garden-party`, a reference task | Juno 8 parts and the untold rest, Kofi 3 parts and the same rest; 450 under Juno's, 250 under Kofi's; "?" over the rest | 130, third of five |
| 4, difficulty 4 or 5 | wanted: four amounts, each changed another way, then all equal: one has some taken, one doubled, one halved, one untouched; the total at first told; none added to | own numbers: 105 kg in four sacks, 6 kg taken from sack 1, sack 2 doubled, sack 3 halved, now all equal the untouched sack 4; 2 parts and 6, 1, 4 and 2 parts; 105 by all; "?" under sack 3 | 44, wanted fourth |

- **Why these limits.** Place 1 wants its story in words, for strips hold four rows and a picture of "before" and "after" of three or more holders takes more. Place 2 wants the number each has now: with the total alone, the strips would need the sum of the lines "now" beside a line "at first". Place 4 wants no amount that was added to: before that it falls short of whole parts, and a strip has no missing piece.
- **The reference tasks off the lesson**: `compare-groups-chairs-in-four-rows`, whose statement leaves the move, the total and the equality to its picture of four rows before and after; `compare-groups-buttons-in-three-jars`, whose statement says that the picture shows all three jars after the moves, and whose question is about before them; `compare-groups-the-oak-and-the-elm`, ages at two times; `compare-groups-last-round-of-a-quiz`, where 25 points won make an amount at first fall short.
- No text of the lesson writes a leak phrase of the lanterns — "130 coins", its number in words and its Russian —, which `lesson.no-leaks` searches for. The lesson's task runs the same search once the other three are chosen.
- The first rung of the lanterns' ladder is the task's leading question, "Who had more coins at first, and who bought more lanterns?". Until the debt row Д360 is closed, `app` gives a touch on the sheet of a task to the pen; these scenes play no move, so nothing is lost.

### Узнай

"Which task is like today's?" Four cards of tasks of `cards`, in two groups of two, `tasks_1` and `tasks_2`: so they lie two by two on a phone too.

1. "A drink has 2 parts of syrup to 7 parts of water. There are 45 spoons of it in all. How many are syrup?" — `ratio-sharing`: "There nobody has just 1 part: it is 2 parts to 7. It is “Ratios”."
2. "Two boxes hold 64 pens. 8 pens go from the red box to the blue one. Now both hold the same. How many were in the red box?" — the class.
3. "If each child takes 4 sweets, 9 are left over. If each takes 5, 3 are missing. How many children are there?" — `excess-deficit`: "There one heap of sweets is shared in two ways. It is “Too many, too few”."
4. "Ada gives Bo 5 stamps, and Bo gives Kim 11. Now each of the three has 21. How many did Bo have at first?" — the class.

One tap answers: a single choice, `pick: one`, whose `places` expect `loop` on both cards of the class, and either is right by the format. The instruction says "Tap one", for two are right, and the words of the right tap that there is one more like it. The signs shown then: something moves from one to another; "now all have the same"; it asks how many at first. A wrong card's words name its topic, since its lesson of grade 5 may have no title yet: the task that writes this lesson puts the title those lessons carry. The scene has no `choose` and no goal, since the kind refuses a goal two cards meet where a tap chooses one.

### Загадка and Шкатулка

"Two baskets hold 50 pears in all. 7 pears go from basket 1 to basket 2. Now both baskets hold the same. How many pears were in basket 2 at first?" The scene `riddle` shows the two baskets now, 1 part each, and 50 by all; the options 18, 25, 32 and 43. It has no "?" and no goal: the picture is of the end of the story, the question of its beginning, and a guess is judged by nothing. The guess is the kind's tap on an option. Шкатулка asks it again in three steps:

1. The scene `box`, the same two strips with "?" under the second and the numbers 7, 25, 43 and 50 to write: the state `{"written": 25}`, which meets the scene's goal `value`: "2 baskets of 25 make 50. We start from “now”."; `{"written": null}`, the view's own, «Лист пуст»: "Tap a number under the bars: it goes into both baskets."; 50: "50 is both baskets together. How many are in one?"; 43: "43 is 50 without the 7. But the pears only moved: there are 50 still."; 7: "7 is how many pears moved. How many does one basket hold now?" None is a mistake of the topic, so none is called a trap.
2. The scene `basket`: basket 2 at first and now, `"unit": 25` told, the 7 that came marked off the lower line; `option-18` right: "25 − 7 = 18. Check: 32 in basket 1 and 18 make 50."; 32 — the trap `reversed-relation`: "32 is 7 more than now. But the 7 came, so before that there were fewer. 32 is basket 1."; 25: "25 is how many it holds now. Give the 7 pears back."; 43: "43 is 50 without the 7. But 50 is both baskets."
3. Why 18, a pick of four with no move, the options and the statement hidden: "It has 25 now, and 7 of them came from basket 1" and "My grown-up knows why now", «Взрослый уже знает почему», right; wrong "7 pears came, so at first it had 7 more", the trap `reversed-relation`: "They came later. Before that the basket had 7 fewer."; and "Only basket 1 changed: it gave 7 pears", the mistake `one-side-undone`: "Then basket 2 would have had 25 all the time. But the 7 pears went into it."

Then the card of the technique: write two lines, start from "now", undo the moves, the last one first, each at both its places. The mockup shows an example, 40, + 6, 46, − 14, 32. In the module the entry `work-backwards` of `techniques.yaml` is one for all its tasks, so the lesson's example goes there only if `task.no-leaks` lets it.

## The numbers, checked

- **Why these.** In Ключ the shelf asked is the one both moves touched, so undoing one of them gives 46 and doing them again gives 48, neither of them 32; the three numbers at first, 54, 32 and 34, all differ, and none of them is 40. In Развилка the second move is the greater, so jar 2 had more at first than now, 36 to 30, where shelf 2 had fewer: "more" or "fewer" is not carried over from the Key, and has to be worked out.
- **Against the topic.** No reference task has the numbers of the Key, the Fork or the riddle together, nor their keys. The pool is checked against them when it is written.
- Every scene above, the lanterns and the three of own numbers among them, is read by the kind of `widgets` and, where it asks a number, solved to its key; each option of every scene is judged by it and only the key meets the goal; the states of the steps that write meet it for 40 and for 25 alone; each move of Развилка is legal, and 45 and 24 break the brace of 9 while 36 breaks none.
- Every sentence is of 18 words at most; every statement of the lesson's own is of 36 at most and the lanterns' of 51; every number of the lesson's own is under 200.

## The mechanics, beyond the first lesson

The sheet, the tool bar, «Проверить», the verdicts and their rings, the tutor's panel, the stages' pop-over with «Для взрослого» at its foot, the end and the phone's layout are the younger grades', unchanged. What differs:

- **The widget** is one panel of `bars` in its mode of strips, two or three strips to one scale under their names. `cut` and `take` play in no scene of this lesson.
- **The parts**, by the kind's names, on which the marks are put: a strip `"between"`, its extra part `"between-more"`, a brace by its place `"brace-1"`, a number to write `"number-40"`, an option `"option-32"`.
- **The program's marks**: a green ring; an orange ring round each wrong part. A step of state gets no ring.
- **Hints** show a part by `highlight`, never the answer: the riddle both baskets; Ключ's steps `brace-1`, `before-more`, `between`, `between-more`, `brace-1`, `brace-1`; Развилка's `brace-1` with `between-more`, then `brace-1`; Шкатулка's `brace-1` twice. The brace is named first where two parts are shown, for the tag «Подсказка» stands over the first and would cover the 9 from the second. The words are in the mockup's steps.
- **The phone**, 390 × 844. The panel is 298 wide and at most 331 high, 434 on an iPad at 630 wide: that is `both` with its options; without them 285 and 376. The statements of Ключ and Развилка take five lines at most and an instruction one, in both languages, which leaves the options in sight with no scroll: a longer statement or a second line of the instruction would put them under the tutor's panel.

## What this lesson stands on, and what is open

- **`widgets`**: `bars` has all of Загадка, Ключ, Развилка and Шкатулка, with no change of its code; the lanterns too. The scenes stand among its vectors as `compare-groups-5-<scene>`, the four of Сам under the names of their pool tasks, and the four cards of Узнай among those of `cards`, `compare-groups-5-recog`.
- **`modules`**: `lessons/compare-groups.yaml` of `olympiad-tasks-5`, the class `compare-by-pairs` with grade 5's words, the four tasks of Сам, `compare-groups-bars-*`, and the Russian.
- **The format, `canvas` and `app`**: nothing new.

## What this lesson needs that is not there yet

- **Three tasks of the pool**, of the kinds wanted by places 1, 2 and 4 of Сам, whose statements tell in words all that the strips show, with the right answer first, second and fourth. If the pool gives no task of place 4, a third task of difficulty 3 or 4 whose story is undone from an equal end stands there.
- **The titles of the neighbours** in Узнай, the lessons of `ratio-sharing` and `excess-deficit`.
- **Two wishes for `bars`** that no scene waits on: a strip that falls short of whole parts, the missing piece dashed with its number, which would open `last-round-of-a-quiz` to Сам; and a brace over some of the strips and not all, so that the sum of the lines "now" could stand beside a line "at first".
- **To look at in the lesson itself**: on a phone the open answer list of Сам covers the bars, as in the younger grades.

## Where the work falls

| Repository | The work |
|---|---|
| `widgets` | the vectors of the scenes above; no code |
| `modules` | the lesson, the class's words, the four twins and their Russian |
| `canvas`, `app`, the format | none |

## The adult's card

- **Today's idea**: such a story often ends where the numbers are easy: "now all have the same". So write two lines, "at first" and "now", with a place for each, and start from "now". Then undo the moves, the last one first. Each move changes two places: the giver gets it back, and the other gives it up. Both lines make the same sum, for things only change places.
- **Draw it**: two lines, one under the other, "at first" and "now"; in the line "now" all have the same; between them an arrow for each move with its number. Follow the arrows back and fill in the line "at first" — "now 30, 30, 30 · at first 39, 36, 15".
- **Spot such a task**: something is given, poured or put from one to another; "now all have the same"; it asks how many there were at first.
- **Ask, don't tell**: "Where are the numbers of this story easy?", "What happened last?", "Who gave, and who got?"
- **Mistakes and what to say**: undoes one move of the two — "How many times did this shelf change?"; does the move again and does not undo it — "Before that, were there more or fewer?"; shares by two shelves, not by all three — "How many shelves hold the same now?"; stops half way — "Was that at first, or in the middle of the story?"
- **Please don't**: name the sum, "take 14 off"; write the line "at first" for the child; write an equation with x.
- **A game, five minutes, no screen**: put 15 buttons in one heap and 9 in another while nobody looks; move 3 from the first to the second in front of the child, and count: now 12 in each. How many were in each heap at first? Then swap.
- **How to praise**: the way, not the answer — "You undid the last move first."
