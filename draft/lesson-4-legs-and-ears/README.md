# The interactive lesson «Gives and takes away», grade 4

A brief and a mockup for an interactive lesson of the course "Olympiad Maths", grade 4: the topic `legs-and-ears` of `olympiad-tasks-4`, "Two kinds together". Its form is that of grade 3's lesson of the topic, [lesson-3-legs-and-ears/](../lesson-3-legs-and-ears/README.md) — six stages on the sheet, every complex component one panel of a standard widget kind — and so is the rule of lessons: each step is deterministic, the child tapping a number, an option or a card and the program drawing the marks and giving the verdict on the device at once, with no AI, at «Проверить» or, for a single choice, at the tap; the pen draws on the sheet, and nothing reads it. Where the brief differs from the documents, the documents win until a task changes them.

What the lesson teaches is grade 4's step of the topic. In grade 3 both kinds bring something, 6 legs or 4, and a swap costs the difference. Here one kind gives points and the other takes them away: a miss does not bring its 6 points and takes 1 more, so a swap costs the sum, 6 + 1. The child supposes that all give, finds the points lost, sees on the panel what one swap loses, and shares the points lost by it. The trap is to forget the second half of the loss and share by the points of a hit alone.

What a lesson on the sheet is, in any kind, is the decision log's entry on the lesson on the sheet; what every widget kind must give a lesson is the entry on `widgets`; how a step's marks are put and judged is the format's check `marks`. Where the mockup differs from this brief, the brief wins. Which topic of grade 4 stands on which kind is [the map of the lessons of grade 4](../course/lessons-grade-4.md).

## The files

- `Main.dc.html` — the whole lesson, one component, with its props `device`, `ipad` or `phone`; `lang`, `en`, the default, or `ru`; and `at`, the place in the lesson it opens at: `riddle`, `riddle-picked`, `stages`, `key-1`, `key-1-wrong`, `key-1-hint`, `key-1-right`, `key-2`, `key-2-wrong`, `key-2-right`, `key-3`, `key-3-trap`, `key-3-hint`, `key-3-right`, `key-4`, `key-4-wrong`, `key-4-over`, `key-4-refused`, `key-4-hint`, `key-4-right`, `key-5`, `key-5-trap`, `key-5-right`, `fork`, `fork-trap`, `fork-over`, `fork-hint`, `fork-right`, `fork-2`, `fork-2-trap`, `fork-2-right`, `solo`, `solo-hint`, `solo-wrong`, `solo-right`, `recog`, `recog-wrong`, `recog-right`, `box`, `box-trap`, `box-2`, `box-2-trap`, `box-3`, `box-3-trap`, `box-right`, `box-why-wrong`, `box-card`, `end`, `end-stages`, `end-adult`. The lesson's words and the interface's labels follow `lang`: the English are the module's, the Russian what the module's translation would give. In the script are the scenes, each step's check, the judge of the format's check `marks`, the panel of `bars` laid by the kind's own sizes, and the class `Component`.
- Eight boards, each importing `Main` at one place. In Russian on an iPad: `Klyuch-lovushka` (`key-3-trap`), `Razvilka` (`fork-trap`), `Sam` (`solo-wrong`), `Konec-vzroslyy` (`end-adult`); in Russian at 390 × 844: `Phone-klyuch` (`key-4-wrong`), `Phone-sam` (`solo-wrong`); in English on an iPad: `En-klyuch` (`key-5-trap`), `En-razvilka` (`fork-right`).
- A text this brief does not quote — the tutor's lines, the praise of a step, the card of the trick — is in the mockup, in both languages, for the module's lesson to take; the words of Сам's task, its traps and its first hint are the pool task's.
- In the mockup a mouse is both the pen and the finger: a press that stays put over a part that takes a tap now is a tap, anything else a stroke; «нажать за ребёнка» puts a step's taps, wrong or right. The pictures of Узнай's cards and the number cards of Сам are stand-ins.
- The mockup draws neither «Пока не знаю» on the riddle, which `app` gives, nor the other three tasks of Сам.

A browser alone shows the files unstyled, as the other drafts; spec's own runtime of `tools/mockup/` renders them.

## The lesson

About 15 minutes, six stages, with Zoe who throws and Ivo who answers a quiz. The lesson's title is its own, not the topic's: "Gives and takes away", «Даёт и отнимает», 15 characters; grade 3's lesson has the topic's name. The technique is `suppose-all`, "Suppose all are the same", «Предположи, что все одинаковые», of the module's catalog; the class is `count-the-legs`. The traps are the topic's mistakes `penalty-forgotten`, `answered-other-question` and `stopped-early`. A tap or a state flagged below as a trap turns the chip «Ловушка» on; every other wrong one gets the lesson's words alone.

One word means one thing to the child: a hit gives, a miss takes away, the points lost are those of all hits that are not there in the end — «даёт», «отнимает», «потеряно». No minus stands before a number anywhere, on the panel or in the words: a card has a bare number and a triangle, up where it gives and down where it takes, and its row says "takes away 1", «отнимает 1». The sign − is only the sum's, "54 − 26"; division is ÷ in both languages.

| Stage | What the child does | How | What is checked | Kind | Evidence |
|---|---|---|---|---|---|
| 1 Загадка, 2 min | how many of 5 rings missed, 7 points in the end | a tap on a number, or «Пока не знаю» | nothing | `bars` | none |
| 2 Ключ, 5 min | five steps on 9 balls and 26 points: the points if all hit, the points lost, what one miss loses, the misses, the hits | taps on numbers and on cards | step 4 at «Проверить», the others at the tap | `bars` | none |
| 3 Развилка, 2 min | tries three ways to share the 15 points lost and sees the points each gives, then taps how many answers are wrong | a pick in the tutor's panel, then a tap on a number | the pick, then the number at the tap | `bars` | none |
| 4 Сам, 4 min | four tasks of the topic; the mockup shows the third, the dominoes | the pen for the child's own work, a tap for the answer | the answer, by the task's key | `bars` | the tasks' attempts |
| 5 Узнай, 1 min | which of three tasks is of today's class, without solving it | a tap on a task | the tap | `cards` | none |
| 6 Шкатулка, 1 min | the rings again: the points lost, what one miss loses, the misses, then why | taps on numbers, then a pick | each at the tap | `bars` | none |

### Ключ

"Zoe throws 9 balls at a target. A hit gives 6 points, and a miss takes 1 point away. In the end she has 26 points. How many times does she hit?" — «Зоя бросает 9 мячей в мишень. Попадание даёт 6 очков, а промах отнимает 1 очко. В конце у неё 26 очков. Сколько раз она попала?»

The steps go in the order of the technique's card: suppose, count what is lost, see what one swap loses, share. Every scene is the mode `points` of `bars` with the same nine cards, `{"points": {"heads": 9, "kinds": [{"id": "hit", "label": "Hit", "worth": 6}, {"id": "miss", "label": "Miss", "worth": -1}], "label": "Points", "sum": true, "total": 26}}`; they differ in the options, the move and the goal:

| Scene | Steps | Options | Move | Goal | The kind's key |
|---|---|---|---|---|---|
| `suppose` | 1 | 15, 45, 54, 63 | none | none | none, by a check of marks |
| `lost` | 2 | 26, 28, 32, 80 | none | none | none, by a check of marks |
| `cost` | 3 | 1, 5, 6, 7 | `swap`, played by the view alone | none | none, by a check of marks |
| `give` | 4 | none | `swap` | `{"count": {"of": "miss"}}` | 4 |
| `count` | 5 | 3, 4, 5, 6 | `swap`, played by the view alone | `{"count": {"of": "hit"}}` | 5 |

| Step | Role | The child | Right | A wrong mark or state and the lesson's answer |
|---|---|---|---|---|
| 1 | Проба | supposes all 9 hit and taps how many points that is; the step hides `sum`, which would say it, and `total`, which it does not ask about: the line under the cards is empty, its room kept | `option-54` | 45: "45 is 5 points for each ball. But we suppose all hit: nothing is taken away."; 15: "15 is 9 and 6 added. But each of the 9 hits gives 6 points."; 63: "63 is 7 points for each ball. A hit gives 6." |
| 2 | Заметить | `sum` and `total` appear, 54 beside "must be 26"; taps how many points are lost | `option-28` | 26: "26 is the points Zoe has. How many of the 54 are gone?"; 32: "Check: 26 and 32 make 58, not 54."; 80: "80 is 54 and 26 added. How many are missing from 54?" |
| 3 | Заметить | the view has made one hit a miss, `{"swap": {"count": 1}}`, and the step hides `sum` and `total`; taps how many points fewer it is in all | `option-7` | 6 — the trap `penalty-forgotten`: "6 is only what the hit gave. The miss takes a point away too!"; 1: "1 is only what the miss takes. Where are the 6 points of the hit?"; 5: "5 is 6 − 1. But both are gone: the 6 points, and 1 more." |
| 4 | Запись | `sum` and `total` are back, 47 and 26; makes the misses: a tap on a card of the top row lays it in the lower one, a tap on a card there gives it back, and the points change with each | the state `{"swapped": 4}`, which meets the goal | the state the view lays, `{"swapped": 1}`, the first entry: «Лист пуст», no mistake counted, "Tap a card in the top row: it becomes a miss too."; 0: "All 9 are hits again: 54 points. Tap a card in the top row to make a miss."; 2 or 3: "There are still more than 26 points. Make one more miss."; any other, 5 to 7: "Now there are fewer than 26 points. Tap a card in the lower row: it goes back." An eighth miss the widget refuses, `below-zero`: "There is not enough left to take away." |
| 5 | Вывод | the view lays the 4 misses; reads the question again and taps how many hits there are | `option-5` | 4 — the trap `answered-other-question`: "4 is the misses. The question asks about the hits."; 6: "6 hits and 3 misses make 9 balls too. But that is 33 points, not 26."; 3: "3 hits and 6 misses make only 12 points, not 26." |

Step 4 lets the child tap by trying, and that is meant: the instruction asks "How many misses?", the cue says 28 lost and 7 with each, and the points beside show each miss take exactly 7. The praise of step 5 checks both totals, "5 × 6 = 30, and 4 misses take 4 away: 30 − 4 = 26", and so do Развилка's and Шкатулка's.

Every single choice says `others: ignored`, for the rings of a stage stay to its end; the options are chosen so that no ring of an earlier step falls on a number of a later one, in Ключ and in Шкатулка.

### Развилка

"A quiz has 11 questions. A right answer gives 3 points, and a wrong one takes 2 away. Ivo answers all and gets 18 points. How many answers are wrong?" — «В викторине 11 вопросов. Верный ответ даёт 3 очка, неверный отнимает 2. Иво ответил на все: 18 очков. Сколько ответов неверных?» The tutor supposes for the child: "Suppose all 11 are right: 33 points. 33 − 18 = 15 are lost."

- Step 1 lays `fork`: 11 cards, `right` of 3 and `wrong` of −2, the total 18, `sum` shown, the move `swap`, the goal `{"count": {"of": "wrong"}}`, no options; its key 3. "What do we share the 15 by?" has three options in the tutor's panel. The first two each play one move from the step's position: "15 ÷ 3 = 5: a wrong answer does not give its 3" — the trap `penalty-forgotten`, `{"swap": {"count": 5}}`, 8 points: "With 5 wrong ones he has only 8 points, not 18. A wrong answer also takes 2 away."; "15 ÷ 5 = 3: it does not give 3 and takes 2 more" — right, `{"swap": {"count": 3}}`, 18 points: "Now he has 18 points. It fits: 5 points go with each wrong answer.", which leaves the number of wrong ones to step 2. The third, "15 ÷ 1 = 15: 3 and 2 differ by 1", is grade 3's own rule put where it does not hold; 15 swaps of 11 cards cannot be played, so it has words and no move: "15 wrong ones? The quiz has 11 questions. The 3 and the 2 are both lost: add them."
- Step 2 lays `fork_count`: the same cards with the 3 swaps played by the view and the options 3, 5, 8, 15, its key 3. 8 — the trap `answered-other-question`: "8 is the right answers. The question asks about the wrong ones."; 5: "5 is what one wrong answer costs. How many wrong ones are there?"; 15: "15 is the points lost. There are only 11 answers."

### Сам

Four tasks of the class, each the twin of a task of the topic: its statement, key, options and their order, traps, techniques, leading question, simpler case and leak phrases kept, its slot `choice` mapped by `option_keys` from the proof. The scenes play `swap`, lay no options and have no `sum`, which would write the first number of the way. The right answers stand fourth, second, third and first:

| Task | Twin of | Difficulty | The scene | Key |
|---|---|---|---|---|
| `legs-and-ears-bars-lift-in-tall-tower` | `legs-and-ears-lift-in-tall-tower`, rides up and down | 1 | 9 cards, Up 4, Down −2, Floors 24 | 7 |
| `legs-and-ears-bars-children-at-rain-barrel` | `legs-and-ears-children-at-rain-barrel`, water in and out | 1 | 12 cards, In 6, Out −2, Litres 48 | 9 |
| `legs-and-ears-bars-dominoes-for-beans`, which the mockup shows | `legs-and-ears-dominoes-for-beans`, of the reference tasks | 1 | 10 cards, Win 6, Loss −3, Beans 42 | 8 |
| `legs-and-ears-bars-animal-quiz-four-left-out` | `legs-and-ears-animal-quiz-four-left-out`, a quiz with 4 questions left out | 2 | 24 cards, Right 3, Wrong −1, 4 kept as Left out, Points 48 | 17 |

The last needs more cards than the kind lays today, as said below. If the kind does not grow, its place goes to a new task of the pool of difficulty 2 with at most 12 things and a told number of them left out, the right answer first. The pool's idea puts at most 12 things only at difficulty 1, so no task written now can take that place.

Off the lesson, on the handwriting sheet: a comparison of two totals; "6 more of one than of the other"; two kinds told apart by another fact; every other task of more than 12 things.

No line of the lesson outside Сам's own tasks writes a leak phrase of a task of the topic, reference or pool, as they stand now, in English; the Russian ones come with the translation of the pool, and the leak check of the lesson reads both.

### Узнай

Three cards of tasks of `cards`, all of darts and points, so that the things alone give nothing away; the class is the second, and one tap answers:

- "3 darts in the red ring and 2 in the blue one make 19 points. 1 in the red and 2 in the blue make 9. How many points does the red ring give?" — "That one asks what one dart is worth — it is “Two rows, two shapes”.";
- "10 darts fly. A dart in the board gives 5 points, a dart past it takes 2 away. In the end there are 29 points. How many flew past?" — the class: "Yes! Some darts give points, the others take them away.";
- "A dart gives 2 points or 5 points. In how many ways can darts make 20 points?" — "That one asks in how many ways — it is “All the ways to pay”."

The two titles are those of the briefs of `shape-sums` and `coins` of grade 4, «Два ряда, две фигуры» and «Все способы заплатить»: whoever builds the lesson reads them again in `lessons/*.yaml`. The tap on the class shows its signs: some give, the others take away; how many there are in all; how many points in the end; how many of one kind?

### Загадка and Шкатулка

"Zoe throws 5 rings at a peg. A hit gives 3 points, and a miss takes 1 point away. In the end she has 7 points. How many times does she miss?" — «Зоя бросает 5 колец на колышек. Попадание даёт 3 очка, а промах отнимает 1 очко. В конце у неё 7 очков. Сколько у неё промахов?» The scene `riddle`: 5 cards of `hit` 3 and `miss` −1, `covered`, the total 7, the options 1, 2, 3, 5, the goal `{"count": {"of": "miss"}}`, its key 2. The Riddle takes the guess by the kind's tap on an option and judges nothing.

Шкатулка asks it again, with the same statement and the cards open, all hits; no card is swapped, and the scenes play no move:

1. `box_lost`, `sum` and `total` hidden: "Suppose all 5 hit. How many of those points are lost?"; `option-8` right; 15 — the trap `stopped-early`: "15 is what 5 hits would give. Zoe has 7 of those points."; 7: "7 is the points Zoe has. How many are gone?"; 22: "22 is 15 and 7 added. How many are missing from 15?"
2. `box_cost`, `sum` and `total` shown, 15 and 7: the child is asked to think of one hit become a miss, for every card on the panel is still a hit, and how many points fewer that is; `option-4` right; 3 — the trap `penalty-forgotten`: "3 is only what the hit gave. The miss takes a point away too!"; 2: "2 is 3 − 1. But both are gone: the 3 points, and 1 more."; 7: "7 is the points Zoe has. What goes away with one miss?"
3. `box_misses`, the riddle's options and goal; the tutor's line names neither 8 nor 4, "You know the points lost and what one miss costs. So how many misses?", for with them it would be the right reason of step 4 word for word: `option-2` right; 3 — the trap `answered-other-question`: "3 is the hits. How many misses?"; 1: "With 1 miss Zoe would have 11 points, not 7."; 5: "5 is all the rings. With no hit there would be no points."
4. Why 2, a pick of four on the same scene: "8 points are lost, 4 with each miss" and "My grown-up knows why already", «Взрослый уже знает почему», right: "That’s it — suppose all hit, then share the points lost by what one miss costs."; "Each miss loses the 3 points of a hit": "And 1 more is taken away: 4 in all. By threes, 8 does not come out even."; "7 points are 2 times 3, and 1 more": "By threes you count hits, and Zoe has 3 of them. What do the misses do?"

Then the card of the technique. In the module it is the catalog's, with no example of the lesson; the mockup shows one, Ключ's 26.

## The numbers, checked

The step of the topic, the technique, the class and the trap of the Fork are the map's; its numbers and the order of Ключ are not, each for a reason:

- **Загадка**: 5 rings and 7 points for the map's 4 throws and 8 points. There one miss was the answer, so the points lost, 4, and the cost of one miss, 4, were one number, and Шкатулка could not tell them apart.
- **Ключ**: 9 balls of 6 points and 26 in the end for the map's 12 of 5 and 42. The rain barrel of Сам has 12 children and the answer 9, the map's own answer, and the dominoes have 42 beans. Nine cards are also wider on a phone.
- **Ключ's order**: the points lost come before the cost of a swap, as in the card of the technique, and one swap is laid by the view, not made by the child: a state of one tap would be judged for nothing, and the child makes the misses in step 4.
- **Развилка**: 11 questions and 18 points for the map's 10 and 15. There 15 points in the end and 15 lost were one number, and 7 right answers are the answer of the lift. A third way was added, by the difference: the habit of grade 3.
- **Узнай**: three cards, one of the class, for the map's four with two: a card holds a whole statement, and on a phone four of them would not be read.
- Every scene of `bars` above but the quiz of Сам was read by the kind as it stands, and each with a goal was proven to the key named here; the moves of steps 4 and of the Fork are legal, and the eighth miss is refused. The quiz of 24 cards is refused today.
- Every sentence is of 20 words at most, every statement of 90 at most, every number at most 80 and none below zero.

## The mechanics, beyond grade 3's lesson

The sheet, the tool bar, «Проверить», the verdicts and their rings, the tutor's panel, the stages' pop-over with «Для взрослого» at its foot, the end and the phone's layout are the younger grades', unchanged. What differs:

- **The panel** is `bars` in its mode of points: two rows of cards, each under its name and what it does, "Hit: gives 6", "Miss: takes away 1", then the line "Points 47 must be 26". A swap moves a card from the end of one row to the end of the other; there is no button. In the Riddle the cards lie covered in one row under both names.
- **The parts**, by the kind's names, on which the marks are put: a row `"hit"` or `"miss"`, a card `"hit-1"`, the points now `"sum"`, the points told `"total"`, a number `"option-54"`.
- **Who takes a tap.** The single choices wait on marks: a tap puts the program's one ring, and a tap on another number moves it. Step 4 of Ключ and the riddle's guess give the pointers over the panel to the widget. The fork's ways and the reasons are picked in the tutor's panel.
- **Hints** show a part by `highlight`, never the answer: the riddle `total`, "Could all 5 be hits? Look at the points she has."; Ключ `hit`, "Each of the 9 hits gives 6 points. What is 9 × 6?", `total`, "Take the 26 points she has off the 54.", `miss`, "First the points of the hit go away. And what does the miss do then?", `hit`, "How many sevens make 28? Count the miss that is there already too.", `hit`, "The cards that give points lie in the top row."; Развилка `wrong`, "A right answer turns wrong. Which points go away, and which are taken?", then `wrong` again, "The answers that take points away lie in the lower row."; Шкатулка `hit`, then `miss` twice, in the words of the mockup.
- **The phone**, 390 × 844: the panel 298 wide; 9 cards of 32 each, 11 of 26; its height 172 on the riddle, 215 to 243 with numbers, 197 on step 4 and on the ways of the Fork. Every instruction in blue is one line, but for the riddle's, so the panel stays in its place from step to step, and the cards, the points and the numbers are in sight together, after a wrong answer too. On the Fork's ways and the Box's reasons the tutor's panel is taller, 404 for 330, so that the ways or the reasons stand in sight whole; the verdict, and the answer to a reason, come after the ways and the reasons, where the panel opens. On an iPad the panel is 630 wide, a number 56 × 44, and nothing scrolls.

## What this lesson needs that is not there yet

- **For the fourth task of Сам: 13 to 24 cards**, in two lines a row. The kind reads 2 to 12. It holds the lesson only there, and the way round it is said above.
- **The line with no `sum`.** When a step hides `sum`, the kind hides the word "Points" with it, and "must be 26", «надо 26», would be left alone: the lesson hides `total` in the same steps, so nothing is wanted for them. Where a scene has no `sum` at all, as in the Riddle and in Сам, the line reads "Points must be 7", in Russian clumsily «Очки надо 7»: a colon or a comma is wanted. It does not hold the lesson.
- **The scenes among the kind's vectors.** `legs-and-ears-4-riddle`, `-key` and `-fork` stand there with the map's numbers: they are to be written anew with the lesson's, and `-suppose`, `-lost`, `-cost`, `-count`, `-fork-count`, `-box-lost`, `-box-cost`, `-box-misses` and the four of Сам to be added.
- **A touch in Сам**, the debt row Д360: in a task whose answer is `choice`, `app` gives a touch on the sheet to the pen, so the child cannot make a swap by a tap there; the pen strikes the cards out, as the mockup shows, and the answer's buttons work.

## Where the work falls

- **`widgets`**: the wishes above, the vectors and the lesson's walk in the browser.
- **`modules`**: `lessons/legs-and-ears.yaml` of `olympiad-tasks-4`, its title apart from the topic's, the signals of the class `count-the-legs` as Узнай shows them, the four tasks of Сам and the Russian.
- **The format, `canvas` and `app`**: nothing new.
- **To look at in the lesson itself**: on a phone the statement of the dominoes takes nine lines in Russian, so its panel begins at the middle of the sheet; on the Fork's ways the tutor's words scroll up under the verdict; the Riddle's instruction is of two lines in Russian.

## The adult's card

- **Today's idea**: hits and misses, right and wrong answers, steps forward and back go together: one kind gives points, the other takes them away. You know how many there are in all, and the points in the end. Suppose all of them give, and count the points lost. One miss in place of a hit costs more than it seems: it does not bring its points, and it takes some more. Share the points lost by both together.
- **How to write it on paper**: 9 hits make 54 points, and there are 26; 28 are lost; with each miss 6 go, and 1 more. 9 × 6 = 54, 54 − 26 = 28, 6 + 1 = 7, 28 ÷ 7 = 4.
- **Spot such a task**: some give and the others take away — points, steps, floors, beans; you know how many there are in all, and what is left in the end; "how many of them are…?", about one kind.
- **Ask, don't tell**: "What if all of them were hits?", "How many points are lost?", "One hit becomes a miss. What is gone? What else is taken?", "Which throws does the question ask about?"
- **Mistakes and what to say**: shares the points lost by the points of a hit alone — "Does a miss take nothing away?"; takes the difference, 6 − 1 — "Does that point come back, or is it lost too?"; answers with the points lost — "How many misses took them?"; names the other kind — "Read the question again."; tries two numbers, and only the throws fit — "Do the points fit too?"
- **Please don't**: give a ready formula; write points below zero: say "takes 1 away"; scold for trying numbers, for a try that is checked is a way too.
- **A game, five minutes, no screen**: think of 8 throws: a hit gives 2 points, a miss takes 1 away. Say "8 throws, 10 points in the end. How many misses?" For another number start from 16 and take 3 off for each miss. Then change places.
- **How to praise**: the way, not the answer — "You check both the throws and the points — well done."
