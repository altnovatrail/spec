# The interactive lesson «How many times as many», grade 3

A brief and a mockup for an interactive lesson of the course "Olympiad Maths", grade 3: the topic `compare-groups` of `olympiad-tasks-3`. It follows grade 2's lesson of the topic, [lesson-2-compare-groups/](../lesson-2-compare-groups/README.md), in its shape — six stages on the sheet, every complex component one panel of a standard widget kind — and by the rule of lessons: each step is deterministic, the child tapping parts of the panel or an option and the program drawing the marks and giving the verdict on the device at once, with no AI, at «Проверить» or, for a single choice, at the tap; the pen draws on every step on the sheet, and no stroke is read. Grade 2's lesson moved things until two groups were equal; this one takes the next step of the topic: "4 times as many" is 4 equal parts, and the number told covers some of the parts — all of them where it is a sum, only the extra ones where it is a difference, and only the equal ones once a part of its own number is off. Where it differs from the documents, the documents win until a task changes them.

What a lesson on the sheet is, in any kind, is the decision log's entry on the lesson on the sheet; what every widget kind must give a lesson is the entry on `widgets`; how a step's marks are put and judged is the format's check `marks`. This brief says what this lesson adds to them and names what is still missing. Which topic of grade 3 stands on which kind, and what each lesson waits on, is [the map of the lessons of grade 3](../course/lessons-grade-3.md).

## The files

- `Main.dc.html` — the whole lesson, one component, with its props `device`, `ipad` or `phone`; `lang`, `en`, the default, or `ru`; and `at`, the place in the lesson it opens at: `riddle`, `riddle-picked`, `stages`, `key-1`, `key-1-wrong`, `key-1-hint`, `key-1-right`, `key-2`, `key-2-trap`, `key-2-right`, `key-3`, `key-3-trap`, `key-3-right`, `key-4`, `key-4-trap`, `key-4-right`, `fork`, `fork-trap`, `fork-over`, `fork-right`, `fork-2`, `fork-2-trap`, `fork-2-right`, `solo`, `solo-wrong`, `solo-right`, `recog`, `recog-wrong`, `recog-right`, `box`, `box-wrong`, `box-right`, `box-2`, `box-2-trap`, `box-2-right`, `box-3`, `box-3-trap`, `box-3-right`, `box-why`, `box-why-wrong`, `box-card`, `end`, `end-stages`, `end-adult`. The lesson's words and the interface's labels follow `lang`: the English are the module's, the Russian what the module's translation would give. Its template is in `<x-dc>`; in the script after it are the scenes, the steps, each with its words and its check as the module's file would write them — marks, a state of the widget or a pick —, the judge of the format's check `marks`, the panel laid by the kind's sizes, and the class `Component`.
- Eight boards, each importing `Main` at one place. In Russian on an iPad: `Klyuch-lovushka` (`key-2-trap`), `Razvilka` (`fork-trap`), `Sam` (`solo-wrong`), `Konec-vzroslyy` (`end-adult`); in Russian at 390 × 844: `Phone-klyuch` (`key-4-right`), `Phone-sam` (`solo`); in English on an iPad: `En-klyuch` (`key-3-right`), `En-razvilka` (`fork-right`).
- In the mockup a mouse is both the pen and the finger: a press that stays put over a part that takes a tap now is a tap, anything else a stroke; «нажать за ребёнка» puts a step's taps, wrong or right.
- The mockup draws neither «Пока не знаю» on the riddle nor the ladder's later rungs until they are asked for; `app` gives both.

## The lesson

About 15 minutes, six stages, with a small story: two dragons and their pancakes. The technique it gives is `draw-bars`, "Draw equal parts", «Рисуй равные части», of the module's catalog. Its tasks are of the class `compare-by-pairs`, whose ID the topic keeps from the younger grades; the title is the topic's, "How many times as many", «Во сколько раз больше». The traps are the topic's mistakes `parts-miscounted`, `more-for-times`, `stopped-early` and `answered-other-question`; each option below that turns the chip «Ловушка» on is flagged so in the lesson, every other wrong tap gets its words alone.

One word means one thing to the child: a bar is a person's or a dragon's whole amount, a part one of its equal pieces, a bracket what a number covers — «полоска», «часть», «скобка», the kind's own words. "4 times more" never stands: "4 times as many as", and "33 more than".

| Stage | What the child does | How | What is checked | Kind | Evidence |
|---|---|---|---|---|---|
| 1 Загадка | how many of 48 pancakes the big dragon eats: 3 times as many as the little one, plus 8 more | a tap on a number, or «Пока не знаю» | nothing | `bars` | none |
| 2 Ключ | four steps on Mia's and Ben's shells: ring the extra parts, say how many parts 33 covers, write one part's number, choose Mia's | taps on parts, a pick in the tutor's panel, a tap on a number, a tap on an option | steps 1 and 3 at «Проверить», steps 2 and 4 at the tap | `bars` | none |
| 3 Развилка | tries three ways to find one part when 60 is both together, then taps how many Eva has | a pick in the tutor's panel, then a tap on an option | the pick, then the option at the tap | `bars` | none |
| 4 Сам | four tasks of the topic; the mockup shows the first, the seeds | the pen, for the child's own work, and a tap for the answer | the answer, by the task's key | `bars` | the tasks' attempts |
| 5 Узнай | which of three tasks is of today's class, without solving it | a tap on a task | the tap | `cards` | none |
| 6 Шкатулка | the dragons again: ring the part that comes off, write one equal part, choose the big dragon's, then why | a tap on a part, on a number, on an option, then a pick | step 1 and 2 at «Проверить», the others at the tap | `bars` | none |

### Ключ

"Mia has 4 times as many shells as Ben. That is 33 more than Ben has. How many shells does Mia have?" The two facts stand in two sentences: "4 times as many, and 33 more" in one would read as four parts and a 33 beside them. Two scenes, laid alike, so nothing moves between them and the rings of step 1 stay on their parts:

- `key`, steps 1 to 3: `{"strips": {"bars": [{"id": "ben", "label": "Ben", "units": 1}, {"id": "mia", "label": "Mia", "units": 4}], "braces": [{"more": "mia", "than": "ben", "number": 33}, {"over": "mia", "number": "?"}]}, "operations": {"write": {"numbers": [8, 11, 29, 33]}}, "goal": {"value": {}}}`, its key 44;
- `shells`, step 4: the same bars and braces with `"unit": 11`, the number told in every part, no `operations`, and the options 11, 33, 37 and 44 where the numbers to write stood; its key 44.

| Step | Role | The child | Right | A wrong mark or state and the lesson's answer |
|---|---|---|---|---|
| 1 | Заметить | rings Mia's extra parts, neighbours joined into one ring; the bracket of 33 is hidden, its room kept, for it would show which parts they are | rings on `mia-2`, `mia-3`, `mia-4` | a ring on `ben-1`: "That is Ben's own part. Look for the extra parts on Mia's bar."; on `mia-1`: "Ben has a part like that one too. Ring only the extra parts."; an extra part with no ring: "Is every extra part of Mia's in a ring?" |
| 2 | Проба | the bracket appears; in the tutor's panel the child picks how many parts 33 covers | "3 parts" | "4 parts" — the trap `parts-miscounted`: "Mia's first part is not under the bracket. 33 tells only how many more she has."; "5 parts": "5 parts are both children together. The bracket covers fewer." |
| 3 | Проба | taps one of 8, 11, 29, 33; the widget writes it in every part of both bars | the state `{"written": 11}` | the state as the view lays it, `{"written": null}`, the first entry: «Лист пуст», no mistake counted, "Tap a number under the bars: it goes into every part."; 33 — the trap `parts-miscounted`: "33 is the 3 parts together, not each of them."; 8, for 33 shared by 4: "3 parts of 8 make 24. They must make 33."; 29, for 33 take away 4 — `more-for-times`: "“4 times as many” is 4 equal parts. Don't take 4 away." |
| 4 | Вывод | taps how many shells Mia has, a single choice judged at the tap | `option-44` ringed | 33 — the trap `stopped-early`: "33 is only the extra parts. Mia has one part more."; 11 — `answered-other-question`: "11 is one part. That is how many Ben has."; 37 — `more-for-times`: "37 is 33 and 4 more. But 4 counts parts, not shells." |

Step 1 hides the numbers too; the panel ends at the foot of what it shows, so it grows downward by one line at step 3, and nothing above moves. Step 1's `tap_on` is `["ben-1", "mia-1", "mia-2", "mia-3", "mia-4"]`, `joined`; steps 2 to 4 keep its rings, and step 4 expects them again. Step 2 is a pick whose options play no move. Options of 12 characters at most stand in one row in `app`, which keeps them in sight with the bars on a phone: so they are short here and in Развилка, and the question they answer is the step's instruction.

### Развилка

"Eva has 4 times as many cards as Raj. Together they have 60. How many cards does Eva have?" The number is a sum now, and covers other parts than Ключ's.

- Step 1 lays `fork`: Raj 1 part, Eva 4, the brace by both with 60, `"operations": {"suppose": {}}`, and neither a "?" nor a goal: a "?" over Eva would say 48 once 12 is supposed, before step 2 asks it. "How do you share the 60?" has three options in the tutor's panel, each playing one move from the step's position: "60 ÷ 4", «60 : 4» — the trap `parts-miscounted`, `{"suppose": {"unit": 15}}`: "15 in a part: all 5 parts make 75, not 60. Raj's part is in the 60 too."; "28 and 32", for Eva with just 4 more — the trap `more-for-times`, `{"suppose": {"unit": 28}}`: "28 in a part: all 5 parts make 140! “4 times as many” is 4 equal parts, not 4 more."; "60 ÷ 5" — right, `{"suppose": {"unit": 12}}`: "12 in a part: all 5 parts make 60. It fits!". The number supposed stands in violet in every part, and the brace it breaks is red, its 60 ringed.
- Step 2 lays `cards`: the same bars with `"unit": 12`, the "?" under Eva's and the options 12, 32, 48 and 60, its key 48. 12 — the trap `answered-other-question`: "12 is one part. That is how many Raj has."; 60: "60 is both children together."; 32 — `more-for-times`: "Not 4 more, but 4 equal parts of 12.".

### Сам

Four tasks of the class, each the twin of a task of the topic, its statement, key, options and traps kept, its scene strips, its slot `choice` mapped by `option_keys` from the proof; the scenes lay no options and play no move:

| Task | Twin of | The scene | Key |
|---|---|---|---|
| `compare-groups-bars-seeds-of-kofi-and-ilse`, which the mockup shows | `compare-groups-seeds-of-kofi-and-ilse`, a sum and "times", the smaller asked | Kofi 2 parts, Ilse 1; 24 by both; "?" over Ilse | 8 |
| `compare-groups-bars-steps-of-two-staircases` | `compare-groups-steps-of-two-staircases`, of the reference tasks, a difference and "times", the sum asked | A 1 part, B 5; 20 over what B has more; "?" by both | 30 |
| `compare-groups-bars-red-and-blue-parcels` | `compare-groups-red-and-blue-parcels`, of the reference tasks, "times" and some more | blue 1 part, red 3 and a part of 40; 360 by both; "?" over red | 280 |
| `compare-groups-bars-points-of-three-players` | `compare-groups-points-of-three-players`, three amounts, each told by the one before | Ivy 1 part, Rui 2, Tariq 6; 90 by all; "?" over Tariq | 60 |

The parcels and the points have no picture in the pool; their twins lay the bars, the first step of the way, and leave the counting of parts to the child. The first rung of the seeds' ladder is the pool task's leading question, in the pool's own words, "take in" and «охватывает», where the lesson says "cover" and «накрывает»; the others are the mockup's. Off the lesson, on the handwriting sheet: ages told at two moments and a gift that changes both amounts, which strips do not draw; groups of things to count "times as many" in, which are another picture; and `compare-groups-leaves-of-three-children`, whose number stands by two bars of the three, a brace the kind has not. Until the debt row Д360 is closed, `app` gives a touch on the sheet of a task to the pen; these scenes play no move, so nothing is lost.

No text of the lesson writes a leak phrase of the four — "8 seeds", "30 steps", "280 grams", "280 g", "60 points", their numbers in words and their Russian —, which `lesson.no-leaks` searches for.

### Узнай

Three cards of tasks of `cards`: "Lena has 3 times as many pens as Tom. Together they have 32. How many pens does Tom have?" (the class), "There are 6 boxes with 8 pencils in each. How many pencils are there in all?" — its answer names Groups, times and sharing —, "Rita is taller than Sam. Sam is taller than Eva. Who is the shortest?" — Order from clues. The tap on the class shows its signs: "… times as many"; how many one has; together, or how many more.

### Загадка and Шкатулка

"A big and a little dragon eat 48 pancakes together. The big one eats 3 times as many as the little one, plus 8 more. How many does the big one eat?" The bars: the little dragon 1 part, the big one 3 and a part of its own, 8; 48 by both; "?" under the big one's; the options 30, 36, 38 and 40, the key 38. The Riddle, the scene `riddle`, takes the guess by the kind's tap on an option. Шкатулка, a segment of its own after Узнай, asks it again in four steps, with the same statement:

1. The scene `box`, the numbers 10, 12, 16 and 20 to write, hidden. "Ring the part in the way." The child rings the part that comes off first, with the tap `loop` on `["little-1", "big-1", "big-2", "big-3", "big-more"]`, judged at «Проверить»: `big-more` right, "The 8 comes off: 48 − 8 = 40. Only equal parts are left."; an equal part: "That is one of the equal parts: it stays. Which one is not like the others?". The ring stays for the rest of the stage. A cross would fit "comes off" better, but `canvas` lays it over the part's middle, where its 8 stands, and step 3 needs the 8 again.
2. The same scene: the number of one equal part, the state `{"written": 10}`: "It fits: 4 parts of 10 make 40."; `{"written": null}`, the view's own, «Лист пуст»: "Tap a number under the bars: it goes into every equal part."; 12, for 48 shared by 4 — the trap `parts-miscounted`: "4 parts of 12 make 48. But the 8 is off: only 40 are left."; 16, for 48 shared by the big dragon's 3: "4 parts of 16 make 64. That is more than all the pancakes!"; 20, for 40 shared by the 2 dragons: "There are 4 equal parts, not 2. 4 parts of 20 make 80.".
3. The scene `pancakes`, `"unit": 10` told and the options: `option-38` right, "3 parts of 10 and the 8: 38. Check: 38 + 10 = 48."; 30 — the trap `stopped-early`: "30 is the 3 equal parts. The big dragon eats the 8 too."; 40 — `stopped-early`: "40 is all 4 equal parts. One of them is the little dragon's."; 36 — `parts-miscounted`: "36 is 3 parts of 12. Look: a part is 10.".
4. Why 38, a pick of four with no move, the options hidden: "Without the 8, the parts are equal" and "My grown-up knows why now", «Взрослый уже знает почему», right; "Because 48 is 4 equal parts" and "Because 48 take away 8 is 40" wrong, each with the lesson's line.

Then the card of the technique, whose example is Ключ's.

## The numbers, checked

- Ключ keeps the map's step and its 4 times, but not its 27, 9 and 36: a pool task bakes 9 cherry and 36 lemon cakes, 4 times as many, so the lesson would show its answer. 33, 11 and 44 stand together in no task or example of the topic. 24, 8 and 32 are the ribbons' of the pool; 21, 7 and 28 stand in the idea's own text.
- Развилка keeps the map's 60, 12 and 48; no task of the topic shares 60 by 5 parts told as "4 times".
- Загадка's 48, 8, 10 and 38 stand together in no task of the topic. 48 and 40 both share by 4, so the trap of the forgotten 8 comes out a whole number.
- Every scene above, the four of Сам among them, was read and proven to its key by the kind's solver of strips as `widgets` was building it, each move of Развилка legal, and the states of the steps that write meeting the goal.
- Every number is under 1000, every sentence of 18 words at most, every statement of 70 at most.

## The mechanics, beyond the first lesson

The sheet, the tool bar, «Проверить», the verdicts and their rings, the tutor's panel, the stages' pop-over with «Для взрослого» at its foot, the end and the phone's layout are the younger grades', unchanged. What differs:

- **The widget** is one panel of `bars` in its mode of strips: a bar for each amount under its name, all to one scale, equal parts blue, the part of its own number orange with the number in it; a brace over what one bar has more, under a bar, or at the right by all. `cut` and `take` play in no scene of this lesson.
- **The parts**, by the kind's names, on which the marks are put: a unit `"mia-2"`, the part beside the units `"big-more"`, a brace by its place `"brace-1"`, a number to write `"number-11"`, an option `"option-44"`.
- **The program's marks** over the panel: a green ring, neighbours on one bar in one ring where the step joins them; an orange ring round each wrong part, none round a part that only lacks its mark. A step of state gets no ring.
- **Hints** show a part by `highlight`, never the answer: the riddle `big-more`; Ключ's steps `ben`, `brace-1`, `mia-2`, `mia`; Развилка's `raj` with `eva`, then `eva`; Шкатулка's `big`, `little-1`, `big`. The words are in the mockup's steps.
- **The pen** draws on every step but the riddle, Узнай, Шкатулка's choice of why and its card, and nothing reads it.
- **The phone**, 390 × 844: the panel 298 wide, its bars 38 high, the numbers and options 36 high and 44 wide at least. The numbers to write and the options never stand together — the reason Ключ and Шкатулка have a second scene that tells the unit —, so the bars and what is tapped are in sight with no scroll. A statement is of three to five lines at that width and an instruction of one: longer ones would push the options off the sheet. On a step of picks the tutor's panel is 390 high and the sheet 370, as `app`'s panel grows with what it holds; the top of the sheet stays, so nothing on it moves. The four reasons of "why" scroll in the panel.

## What this lesson needs that is not there yet

It is read against the map's row and the mode of strips as `widgets` was building it.

1. **A brace hidden by a step** — `widgets`, `bars`, needed by Ключ. `hidden` takes options, numbers to write and buttons, not a brace: step 1 hides `brace-1`, its room kept, as the bracket of 33 otherwise stands over the very parts the child is to find. Leaving the number out of the scene is no way round: a scene none of whose numbers tells the unit is refused. If the kind does without it, step 1 asks the same with the bracket in sight, and step 2 carries the thought.
2. **A brace by some of the bars** — `widgets`, for Сам alone: "Nell and Sven together" of three. No scene here needs it.
3. **The mode of strips itself and its release** — `widgets`, on whose vectors `compare-groups-3-more` and `compare-groups-3-fork` the scenes are modelled; the lesson's own numbers are vectors of its own.
4. **More room between a strip's name and the strip** — `widgets`, `bars`, a look and no blocker: the room of a name is 24 on an iPad and 19 on a phone, so the orange ring round a wrong first part, as of `big-1` in Шкатулка's step 1, runs over the foot of the name. About 4 px more would clear it.

The format, `canvas` and `app` have everything else: the tap `loop`, the joined ring, a trap on a pick's option and on a wrong state, a pick with no move.

## Where the work falls

- `widgets`: the hidden brace, and the lesson's scenes and the four of Сам among the kind's vectors.
- `modules`: `lessons/compare-groups.yaml` of `olympiad-tasks-3`, the class `compare-by-pairs` with grade 3's words, the four tasks of Сам, the Russian translation.
- `app`, `canvas`, `spec`: nothing.

## The adult's card

- **Today's idea**: "4 times as many" is 4 parts, each just like the other one's single part. See which parts the number of the task covers: "together" is all of them, "how many more" only the extra ones. A piece like "plus 8" comes off first and goes back at the end.
- **Draw it**: the smaller amount as one box, the larger one under it as so many boxes of the same length; a bracket over the parts the number speaks of — "60 together: 1 + 4 = 5 parts, a part = 12".
- **Spot such a task**: "… times as many as …"; "together they have …" or "… more than"; what one of them has, or both, is asked.
- **Ask, don't tell**: "Who has just one part?", "Which parts does this number cover?", "Is one part the answer yet?"
- **Mistakes and what to say**: shares by the bigger one's parts, not by all — "Whose part is in this number too?"; reads "4 times as many" as "4 more" — "Draw it. How many parts are there?"; gives one part and stops — "Whose part is it? Who does the question ask about?"; forgets the piece "plus 8" — "Are all the parts here equal?"
- **Please don't**: name the sum, "share it by 5"; draw the bars for the child; say "times as many means multiply".
- **A game, five minutes, no screen**: one hides some buttons in a cup and 3 times as many in another, and says how many there are in all; the other draws the parts and says how many are in each cup. Then swap.
- **How to praise**: the way, not the answer — "You drew all the parts first, and only then shared."
