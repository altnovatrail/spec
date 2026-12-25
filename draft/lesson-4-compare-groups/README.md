# The interactive lesson «One measure for three», grade 4

A brief and a mockup for an interactive lesson of the course "Olympiad Maths", grade 4: the topic `compare-groups` of `olympiad-tasks-4`. It follows grade 3's lesson of the topic, [lesson-3-compare-groups/](../lesson-3-compare-groups/README.md), in its shape — six stages on the sheet, every complex component one panel of a standard widget kind — and by the rule of lessons: each step is deterministic, the child tapping parts of the panel or an option and the program drawing the marks and giving the verdict on the device at once, with no AI, at «Проверить» or, for a single choice, at the tap; the pen draws on every step on the sheet, and no stroke is read. Grade 3's lesson had two amounts and asked which parts a number covers. This one takes the next step: three amounts, the third told by the second, are all said by one measure, the smallest amount's bar; what is over the equal parts comes off the sum first, and goes back at the end. Where it differs from the documents, the documents win until a task changes them.

What a lesson on the sheet is, in any kind, is the decision log's entry on the lesson on the sheet; what every widget kind must give a lesson is the entry on `widgets`; how a step's marks are put and judged is the format's check `marks`. This brief says what this lesson adds to them, and what is open. Which topic of grade 4 stands on which kind, and what each lesson waits on, is [the map of the lessons of grade 4](../course/lessons-grade-4.md).

## The files

- `Main.dc.html` — the whole lesson, one component, with its props `device`, `ipad` or `phone`; `lang`, `en`, the default, or `ru`; and `at`, the place in the lesson it opens at: `riddle`, `riddle-picked`, `stages`; `key-1` and `key-2`, each also with `-wrong`, `-hint` and `-right`; `key-3` to `key-6`, each also with `-trap`, `-hint` and `-right`; `fork`, `fork-trap`, `fork-over`, `fork-hint`, `fork-right`, `fork-2`, `fork-2-trap`, `fork-2-right`; `solo`, `solo-wrong`, `solo-right`; `recog`, `recog-wrong`, `recog-right`; `box`, `box-2` and `box-3`, each also with `-trap` and `-right`; `box-why`, `box-why-wrong`, `box-why-right`, `box-card`; `end`, `end-stages`, `end-adult`. The lesson's words and the interface's labels follow `lang`: the English are the module's, the Russian what the module's translation would give. In the script are the scenes, the steps, each with its words and its check as the module's file would write them — marks, a state of the widget or a pick —, the judge of the format's check `marks`, the panel laid by the kind's sizes, and the class `Component`.
- Eight boards, each importing `Main` at one place. In Russian on an iPad: `Klyuch-lovushka` (`key-4-trap`), `Razvilka` (`fork-trap`), `Sam` (`solo-wrong`), `Konec-vzroslyy` (`end-adult`); in Russian at 390 × 844: `Phone-klyuch` (`key-6-right`), `Phone-sam` (`solo`); in English on an iPad: `En-klyuch` (`key-4-right`), `En-razvilka` (`fork-right`).
- In the mockup a mouse is both the pen and the finger: a press that stays put over a part that takes a tap now is a tap, anything else a stroke; «нажать за ребёнка» puts a step's taps, wrong or right.
- The mockup draws neither «Пока не знаю» on the riddle nor the ladder's later rungs until they are asked for; `app` gives both.

## The lesson

About 15 minutes, six stages, with a small story: three robots and their moon stones. The title is its own, "One measure for three", «Одна мерка на троих»; the topic's title was the lesson's of grade 3. The technique it gives is `draw-bars`, "Draw equal parts", «Рисуй равные части», of the module's catalog. Its tasks are of the class `compare-by-pairs`. The traps are the topic's mistakes `extra-not-taken-off`, `parts-miscounted` and `stopped-early`; each option below called a trap turns the chip «Ловушка» on, every other wrong tap gets its words alone.

One word means one thing to the child: a bar is a child's or a robot's whole amount, a part one of the equal pieces, a piece the extra with a number of its own, a bracket what a number covers, the measure the smallest amount's bar — «полоска», «часть», «кусок», «скобка», «мерка». "4 times more" never stands: "3 times as many as", and "4 more than".

| Stage | What the child does | How | What is checked | Kind | Evidence |
|---|---|---|---|---|---|
| 1 Загадка | how many of 72 moon stones Dot picks up: 3 times as many as Zip, and Max as many as both | a tap on a number, or «Пока не знаю» | nothing | `bars` | none |
| 2 Ключ | six steps on three bars of paper planes: what Nora's bar is made of, ring the piece in the way, how many are in the equal parts, how many parts that is, one part's number, Nora's | picks in the tutor's panel, a tap on a part, on a number, on an option | steps 2 and 5 at «Проверить», the others at the tap | `bars` | none |
| 3 Развилка | tries three ways to find one part of 85 badges, then taps how many Ben has | a pick in the tutor's panel, then a tap on an option | the pick, then the option at the tap | `bars` | none |
| 4 Сам | four tasks of the topic; the mockup shows the first, the fish | the pen, for the child's own work, and a tap for the answer | the answer, by the task's key | `bars` | the tasks' attempts |
| 5 Узнай | which of four tasks is like today's, without solving it; two are | a tap on a task | the tap, right on either | `cards` | none |
| 6 Шкатулка | the robots again: how many parts, one part, Dot's, then why | a pick, a tap on a number, on an option, then a pick | step 2 at «Проверить», the others at the tap | `bars` | none |

### Ключ

"Tim, Leo and Nora fold 88 paper planes in all. Leo folds 3 times as many as Tim. Nora folds 4 more than Leo. How many does Nora fold?" Two scenes, laid alike, so nothing moves between them and the ring stays on its piece:

- `key`, steps 1 to 5: `{"strips": {"bars": [{"id": "tim", "label": "Tim", "units": 1}, {"id": "leo", "label": "Leo", "units": 3}, {"id": "nora", "label": "Nora", "units": 3, "more": 4}], "braces": [{"all": true, "number": 88}, {"over": "nora", "number": "?"}]}, "operations": {"write": {"numbers": [7, 12, 14, 28]}}, "goal": {"value": {}}}`, its key 40;
- `planes`, step 6: the same bars and braces with `"unit": 12`, the number told in every part, no `operations`, and the options 12, 36, 40 and 48 where the numbers to write stood; its key 40.

| Step | Role | The child | Right | A wrong mark, pick or state, and the lesson's answer |
|---|---|---|---|---|
| 1 | Заметить | "What is Nora's bar made of?", a pick; Tim's bar is named the measure for all three | "3 parts + 4", the second | "4 parts": "The last piece is shorter than a part. It is only 4 planes."; "1 part + 4": "That is 4 more than Tim. Nora has 4 more than Leo." |
| 2 | Заметить | "Ring the piece in the way.": a tap rings a part, `loop` on `["tim-1", "leo-1", "leo-2", "leo-3", "nora-1", "nora-2", "nora-3", "nora-more"]` | a ring on `nora-more` | an equal part: "That is one of the equal parts: it stays. Which piece is not like them?" |
| 3 | Проба | "How many are in the equal parts?", a pick | "84", the first | "88" — the trap `extra-not-taken-off`: "88 is with the ringed 4. But we set the 4 aside."; "92": "92 is 88 and 4 more. But the 4 comes off." |
| 4 | Проба | "How many equal parts make 84?", a pick | "7 parts", the third | "3 parts" — the trap `parts-miscounted`: "3 parts are just Nora's bar. 84 is all three children."; "8 parts": "The ringed 4 is not a part. Count the equal parts only." |
| 5 | Проба | taps one of 7, 12, 14, 28; the widget writes it in every equal part of the three bars | the state `{"written": 12}`, which meets the scene's goal `value` | the state as the view lays it, `{"written": null}`, the first entry: «Лист пуст», no mistake counted, "Tap a number under the bars: it goes into every equal part."; 28 — the trap `parts-miscounted`: "28 is 84 shared by 3 parts. But there are 7: 7 parts of 28 make 196."; 14: "7 parts of 14 make 98. That is more than 84."; 7: "7 is how many parts there are. How many planes are in one?" |
| 6 | Вывод | taps how many planes Nora folds, a single choice judged at the tap | `option-40` ringed, the ring of `nora-more` expected again | 36 — the trap `stopped-early`: "36 is the 3 equal parts, as many as Leo has. The ringed 4 is Nora's too."; 12: "12 is one part. That is how many Tim folds."; 48: "48 is 4 parts of 12. But the last piece is only 4 planes." |

Steps 1 to 4 hide the numbers to write; the panel ends at the foot of what it shows, so it grows downward by one line at step 5, and nothing above moves. The words of steps 2 and 3 say that the 4 is set aside, not that it is gone, for it stays drawn on the bar. A ring and not a cross marks it: `canvas` lays a cross and a veil over the part's middle, where its 4 stands, and step 6 needs the 4 again. Nora's bar is drawn from step 1, for the kind refuses a bar of an untold amount and a step hides none; so step 1 asks what the bar drawn is made of, not what to draw.

### Развилка

"Ava, Ben and Zoe have 85 badges in all. Ben has twice as many as Ava. Zoe has 10 more than Ben. How many badges does Ben have?" Ben is asked, who has no piece: Zoe's number would be 40, the Key's answer again.

- Step 1 lays `fork`: Ava 1 part, Ben 2, Zoe 2 and a piece of 10; 85 by all, the "?" under Ben's; `"operations": {"suppose": {}}` and no goal. The kind leaves the "?" a "?" while a unit is supposed, so it can stand here and nothing moves at step 2. "How do you find one part?" has three options in the tutor's panel, each playing one move from the step's position: "85 ÷ 5" — the trap `extra-not-taken-off`, `{"suppose": {"unit": 17}}`: "17 in a part: 5 parts make 85, and Zoe's 10 makes it 95. Too many!"; "75 ÷ 5" — right, `{"suppose": {"unit": 15}}`: "The 10 came off first. 5 parts of 15 make 75, and 10 more is 85. It fits!"; "75 ÷ 3", `{"suppose": {"unit": 25}}`: "25 in a part: 5 parts and the 10 make 135. There are 3 children, but 5 parts." The number supposed stands faint in every part, and the 85 of a brace it breaks is ringed in red.
- Step 2 lays `badges`: the same bars and braces with `"unit": 15`, the options 15, 30, 34 and 40, its key 30. 34 — the trap `extra-not-taken-off`: "34 is 2 parts of 17. But a part is 15: the 10 came off first."; 15: "15 is one part. That is how many Ava has."; 40: "40 is 2 parts and the 10. That is how many Zoe has."

### Сам

Four tasks of the class, one of each difficulty from 1 to 4, each the twin of a task of the topic: its statement, key, options, traps and every other text kept, its scene strips, its slot `choice` mapped by `option_keys` from the proof; the scenes lay no options and play no move.

| Task | Twin of | The scene | Key, its place |
|---|---|---|---|
| `compare-groups-bars-fish-of-little-tiles`, which the mockup shows | `compare-groups-fish-of-little-tiles`, a reference task of difficulty 1: the sum told, the smallest asked | red 2 parts, yellow 6, blue 1, each in its colour; 450 by all; "?" under blue | 50, first |
| `compare-groups-bars-a-week-of-skipping` | `compare-groups-a-week-of-skipping`, of the pool, difficulty 2: a difference of two bars told, the sum asked | Omar 1 part, Rita 3, Vic 5; 240 over what Vic has more than Rita; "?" by all | 1080, fourth |
| `compare-groups-bars-paths-through-the-wood` | `compare-groups-paths-through-the-wood`, a reference task of difficulty 3: the third as long as the other two together, two extras | green 1 part, blue 2 and 60, red 3 and 60, each in its colour; 1020 by all; "?" under blue | 360, second |
| `compare-groups-bars-sunflower-seeds-in-packets` | `compare-groups-sunflower-seeds-in-packets`, of the pool, difficulty 4: the extra carried through "3 times as many" | A 1 part, B 2 and 80, C 6 and 240; 840 over what C has more than A; "?" under B | 320, second |

- **The two of the pool** have passed all their gates: the helping texts, the blind solver's and the judge's of originality. The task that writes the lesson takes their texts from the module's sources. Should one leave the pool, its place wants: at difficulty 2, three amounts of whole parts, no extra, their picture shown, the right answer third or fourth — `compare-groups-tanks-of-an-aquarium`, whose key 600 stands third, is the next to look at —; at difficulty 4, an extra that "times as many" carries into the third amount.
- **The paths and the seeds** have no picture in the pool. Their twins lay the bars, the first step of the way, and leave the pieces to take off and the counting of parts to the child. Their leading questions, kept word for word, ask what to draw first, so beside the drawn bars they help less than the pool's. The seeds' bar C shows one piece of 240, for a strip holds one piece, where the pool's own drawing has 80 three times: "3 times 80" is given by the panel.
- **Off the lesson**: a gift or a move between two amounts, whose bars are cut anew; `compare-groups-books-in-three-boxes`, whose books are moved until the boxes are equal; `compare-groups-puppet-theatre-tickets` and `compare-groups-carrots-of-three-classes`, where one amount falls short of whole parts; `compare-groups-a-day-at-the-pool`, whose number covers two bars of the three.
- No text of the lesson writes a leak phrase of the four — "50 tiles", "50 blue", "1080 skips", "360 metres", "360 m", "320 seeds", their numbers in words and their Russian —, which `lesson.no-leaks` searches for.
- The first rung of the fish's ladder is the task's leading question; the others and the Russian of the task are the mockup's, and the module holds the pool task's own, word for word, with the bars named by the colour alone, «Красный», as the pool's picture names them. Until the debt row Д360 is closed, `app` gives a touch on the sheet of a task to the pen; these scenes play no move, so nothing is lost.

### Узнай

"Which task is like today's?" Four cards of tasks of `cards`, in two groups of two, `tasks_1` and `tasks_2`: so they lie two by two on a phone too, where one group of four lies in columns of 69 px or in a pile higher than the panel may be.

1. "For every 2 red beads on a string there are 5 blue ones. There are 35 beads in all. How many are blue?" — sharing in parts: "There nobody has just 1 part: it is 2 parts to 5."
2. "Ida has twice as many nuts as Ole. Pia has 6 more than Ida. They have 46 in all. How many does Pia have?" — the class.
3. "A hit gives 4 points. A miss takes 1 point away. After 10 throws there are 25 points. How many hits are there?" — one kind takes away, the step of `legs-and-ears` in this grade: "There a miss takes a point away."
4. "The blue rope is 4 times as long as the red one. The white rope is as long as both. All three make 30 metres. How long is the blue one?" — the class.

One tap answers: a single choice, `pick: one`, whose `places` expect `loop` on both cards of the class, and either is right by the format. A state of the kind would not do: on this stage it is judged at each move, so the first of two right cards would be "not yet". The instruction says "Tap one", for two are right, and the words of the right tap that there is one more like it. The signs shown then: three amounts, one told by another; "… times as many", "… more than"; how many in all. A wrong card's words name its lesson; "Sharing in parts", «Делёж частями», of `ratio-sharing`, and "Gives and takes away", «Даёт и отнимает», of `legs-and-ears`. The scene has no `choose` and no goal, since the kind refuses a goal two cards meet where a tap chooses one.

### Загадка and Шкатулка

"Robots Zip, Dot and Max pick up 72 moon stones in all. Dot picks up 3 times as many as Zip. Max picks up as many as Zip and Dot together. How many does Dot pick up?" Zip 1 part, Dot 3, Max 4; 72 by all; "?" under Dot's; the options 9, 24, 27 and 36, the key 27. The scene `riddle` takes the guess by the kind's tap on an option. Шкатулка asks it again in four steps, with the same statement:

1. The scene `box`, the numbers 8, 9, 18 and 24 to write, hidden. "How many equal parts make 72?", a pick: "8 parts" right, the second, "Yes: 1 + 3 + 4 = 8. Max has as many parts as Zip and Dot together."; "3 parts" — the trap `parts-miscounted`: "There are 3 robots, but they do not have the same. Count the parts."; "4 parts": "4 parts are Max's alone. 72 is all three robots."
2. The same scene: one part's number, the state `{"written": 9}`, which meets the scene's goal `value`: "It fits: 8 parts of 9 make 72."; `{"written": null}`, the view's own, «Лист пуст»: "Tap a number under the bars: it goes into every part."; 24 — the trap `parts-miscounted`: "24 is 72 shared by 3 robots. But there are 8 parts: 8 parts of 24 make 192."; 18: "18 is 72 shared by Max's 4 parts. But there are 8 parts in all."; 8: "8 is how many parts there are. How many stones are in one?"
3. The scene `stones`, `"unit": 9` told and the options: `option-27` right, "3 parts of 9 make 27. Check: 9 + 27 + 36 = 72."; 9 — the trap `stopped-early`: "9 is one part. That is how many Zip picks up."; 24: "24 is 72 shared by 3. But the robots do not have the same."; 36: "36 is 4 parts. That is how many Max picks up."
4. Why 27, a pick of four with no move, the options and the statement hidden: "72 is 8 parts like Zip's, and Dot has 3" and "My grown-up knows why now", «Взрослый уже знает почему», right; wrong "There are 3 robots, so 72 is 3 equal parts": "Three equal parts would be 24 each. But the robots do not have the same."; and "Max has as many as Zip and Dot together": "That is true, but it tells about Max. How do you get to Dot's 27?"

Then the card of the technique: draw the smallest amount as one part, draw all the others with the same part, take off what is over, and share by all the parts; the mockup shows an example, 88 − 4 = 84 = 7 parts of 12. In the module it has none: the entry `draw-bars` of `techniques.yaml` is one for all its tasks, and 12 and 40 are keys of tasks that name it — `ages-ravi-and-niece-lila`, `equal-groups-bread-oven-gets-hot` —, so the example would break `task.no-leaks`.

## The numbers, checked

- **Why these.** The first child of Ключ is Tim, not Kit: "Kit" reads as «кит», a whale, in Russian. In Загадка the child asked is neither the one with as many as the other two together, whose number is half of the sum with no part drawn, nor one whose number is the sum shared by three, which is the trap: with 3 times as many and 72 in all, the asked 27 and the trap's 24 differ.
- **Against the topic.** 88, 12 and 40; 85, 15 and 30; 72, 9 and 27 stand together in no task of the topic. `compare-groups-acorns-in-the-park` has the riddle's 1, 3 and 4 parts, but tells a difference and asks the smallest; it is not in Сам.
- Every scene above, the four of Сам among them, is proven to its key by the kind's solver, each move of Развилка is legal, the states of the steps that write meet the goal and their wrong states do not.
- Every part is shared by a number up to 10, every number of the lesson's own is under 100 but in the checks of wrong answers, every sentence is of 20 words at most, every statement of 37 at most.

## The mechanics, beyond the first lesson

The sheet, the tool bar, «Проверить», the verdicts and their rings, the tutor's panel, the stages' pop-over with «Для взрослого» at its foot, the end and the phone's layout are the younger grades', unchanged. What differs:

- **The widget** is one panel of `bars` in its mode of strips, three bars to one scale under their names, equal parts blue, the piece orange with its number; the brace by all at the right, the "?" under the bar asked. `cut` and `take` play in no scene of this lesson.
- **The parts**, by the kind's names, on which the marks are put: a unit `"leo-2"`, the piece `"nora-more"`, a brace by its place `"brace-1"`, a number to write `"number-12"`, an option `"option-40"`.
- **The program's marks**: a green ring; an orange ring round each wrong part. A step of state gets no ring.
- **Hints** show a part by `highlight`, never the answer: the riddle `zip`; Ключ's steps `leo`, `nora`, `nora-more` with `brace-1`, all three bars, `tim-1`, `nora`; Развилка's `zoe-more`, then `ben`; Шкатулка's all three bars, `zip-1`, `dot`. The words are in the mockup's steps.
- **The phone**, 390 × 844. The panel is 298 wide and, with a row of numbers or options, 304 high, 400 on an iPad at 630 wide; without the row 258 and 342. Nora's piece is 24.4 wide there, just over the least a tap may ask. The bars and what is tapped are in sight with no scroll, for the numbers to write and the options never stand together — the reason Ключ and Шкатулка have a second scene that tells the unit — and an instruction is one line. The four reasons of "why" stand with the bars because that step hides the statement.

## What this lesson stands on, and what is open

- **`widgets`**: `bars` has all of it, with no change of its code. The scenes stand among its vectors as `compare-groups-4-<scene>`, the four of Сам under the names of their pool tasks, and the four cards of Узнай among those of `cards`, `compare-groups-4-recog`.
- **`modules`**: `lessons/compare-groups.yaml` of `olympiad-tasks-4`, the class `compare-by-pairs` with grade 4's words, the four tasks of Сам, `compare-groups-bars-*`, and the Russian.
- **The format, `canvas` and `app`**: nothing new.
- **Open**: two wishes for `bars` that no scene waits on — a strip that falls short of whole parts, the missing piece dashed with its number, which would open `puppet-theatre-tickets` and `carrots-of-three-classes` to Сам; and a strip that a step hides, so that Ключ's step 1 could be asked before Nora's bar is drawn. **To look at in the lesson itself**: on a phone the open answer list of Сам covers the bars, as in the younger grades.

## The adult's card

- **Today's idea**: three amounts, told one by another, can all be told by one measure, the smallest of them. Its bar is 1 part, "3 times as many" is 3 such parts, and "4 more" is a small piece beside them. Such pieces come off first: only equal parts are left, and one of them is easy to find. At the end the pieces go back.
- **Draw it**: the smallest amount as one part, the others under it with parts of the same length, "10 more" as a small piece with its number; the piece comes off the sum, and what is left is shared by all the parts at once — "85 − 10 = 75 is 5 parts, so a part is 15".
- **Spot such a task**: three amounts, one told by another; "… times as many as …", "… more than …"; it says how many in all, and asks about one.
- **Ask, don't tell**: "Who has the fewest?", "Can you draw this one with the same measure?", "Is every piece here an equal part?"
- **Mistakes and what to say**: shares by the 3 children, not by all the parts — "Do they all have the same?"; shares the whole sum with the small piece in it — "Are all the parts here equal?"; forgets to put the piece back — "What did we take off? Whose is it?"; gives another child's number — "Who does the question ask about?"
- **Please don't**: name the sum, "share it by 7"; draw the bars for the child; write an equation with x.
- **A game, five minutes, no screen**: one hides some buttons in a cup, twice as many in a second, and in a third 3 more than in the second, and says how many there are in all; the other draws the bars and says how many are in each cup. Then swap.
- **How to praise**: the way, not the answer — "You took the small piece off before you shared."
