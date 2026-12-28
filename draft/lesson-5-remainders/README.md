# The interactive lesson «The remainder is enough», grade 5

A brief and a mockup of 2026-12-28 for the interactive lesson of the course "Olympiad Maths", grade 5, on the topic `remainders` of `olympiad-tasks-5`, built as `lessons/remainders.yaml` of that module, whose words win where the mockup's differ. Grade 4's lesson of the topic, [lesson-4-remainders/](../lesson-4-remainders/README.md), is its model, not its text: grade 4 looked for a number that fits two rules, in two lists; grade 5 never learns the number. What a number leaves over stands in its place: the remainders are added or multiplied, and the result is divided once more. It keeps the shape of the younger grades — six stages on the sheet, every complex component one panel of a standard widget kind — and the rule of lessons: each step is deterministic, the child tapping an option or moving the widget, and the program giving the verdict on the device at once, with no AI; the pen draws on every step, and nothing reads it. The kind is `cycle`, in its mode `ring`: a ring of as many places as one divides by, with jumps round it. Where this brief differs from the documents, the documents win until a task changes them.

What a lesson on the sheet is, what a step of state and a fork are and how each is judged are the entries of the decision log and the format's lesson; this brief says what this lesson needs beyond them.

## The files

- `Main.dc.html` — the whole lesson, one component, with its props `device`, `ipad` or `phone`; `lang`, `en` (the default) or `ru`; and `at`, the place in the lesson it opens at: `riddle`, `riddle-picked`, `riddle-unsure`, `riddle-hint`, `stages`, `key-1` to `key-5`, each also with `-wrong`, `-hint` and `-right`, `key-2-trap`, `key-4-trap`, `fork` and `fork-2`, each also with `-wrong`, `-hint` and `-right`, `fork-trap`, `solo`, `solo-wrong`, `solo-right`, `recog`, `recog-wrong`, `recog-right`, `box`, `box-wrong`, `box-hint`, `box-right`, `box-why`, `box-why-wrong`, `box-why-right`, `box-card`, `end`, `end-adult`. Its template is in `<x-dc>`; the lesson's data in both languages — the scenes, each step's view, its expected state or its options, the words for each wrong one — and the class `Component` are in the script after it.
- The other `.dc.html` files — each a board that imports `Main` at one place: in Russian, `Klyuch-lovushka` (`key-2-trap`), `Razvilka` (`fork-trap`), `Sam` (`solo-wrong`), `Konec-vzroslyy` (`end-adult`) and at 390 × 844 `Phone-klyuch` (`key-3-right`) and `Phone-sam` (`solo-wrong`); in English, `En-klyuch` (`key-3-wrong`) and `En-razvilka` (`fork-right`).
- The texts the brief does not give — the tutor's lines, the words at «Верно» — are the module's, taken from the mockup in both languages. In Russian a "remainder" is «остаток», a "jump" «прыжок», a "ring" «круг», "a full nine" «полная девятка»; the title is «Остаток вместо числа», 20 characters. The instructions of the Key's steps take one line on a phone, so that the panel does not move from step to step.
- The panel is the mockup's own drawing of `cycle`'s ring, by the sizes, the arcs and the colours `widgets` draws it with.
- «макет · нажать за ребёнка» makes a step's moves or its pick, wrong or right.

A browser alone shows the files unstyled, as the other drafts; spec's own runtime of `tools/mockup/` renders every place of `at` on both devices and in both languages.

## The lesson

About 15 minutes, six stages: walnuts in bags, two secret numbers, rolls on trays. The technique it gives is `work-with-rests`, "Work with what is left over", «Считай остатками». Its class is `count-what-is-left`, the ID kept, in grade 5's words: "Tasks on the remainder of a sum or a product", «Остаток суммы и произведения». The traps the lesson marks are the topic's mistake `rests-not-reduced`, in the Key, the Fork and the Box; its other wrong answers come from `quotient-for-rest`, a rest taken for another, and a remainder read off wrongly.

| Stage | What the child does | How | What is checked | Kind | Evidence |
|---|---|---|---|---|---|
| 1 Загадка | says which of three friends is right about two baskets | a tap on a card, or «Пока не знаю» | nothing | `cards` | none |
| 2 Ключ | five steps on a ring of 9: adds the second remainder, reads the sum's, lays the product, reads its remainder, picks two numbers to check with | the widget's move `jump`, picks in the tutor's panel | steps 1 and 3 at «Проверить», the others at the tap | `cycle` | none |
| 3 Развилка | picks what three batches of rolls leave and sees the answer held against the ring, then how many rolls the last tray lacks | taps on options in the tutor's panel | each at the tap | `cycle` | none |
| 4 Сам | four tasks of the topic on `cycle`; the mockup shows the first | the pen for the child's own work, and a tap for the answer | the answer, by the task's key | `cycle` | the tasks' attempts |
| 5 Узнай | which two of four tasks are of today's class, without solving them | a ring on each | the rings, at «Проверить» | `cards` | none |
| 6 Шкатулка | back to the walnuts: adds the second basket on a ring of 5, then chooses why | the move `jump`, then an option | the ring at «Проверить», the reason at the tap | `cycle` | none |

**Ключ**, on "Divided by 9, one number leaves a remainder of 7, and another a remainder of 5. What remainder does their sum leave? And their product?" — Russian «Одно число при делении на 9 даёт остаток 7, другое — остаток 5. Какой остаток при делении на 9 даст их сумма? А произведение?»

| Step | Role | The child | Right | A wrong answer and the lesson's words |
|---|---|---|---|---|
| 1 | Проба | "Jump on by the second remainder.", «Прыгни дальше на второй остаток.» — the move `jump`, by +7 or +5; the view lays the jump of 7 | the state `{"jumps": [7, 5]}`; "On the way from 7 the count passed 0: one more nine is full." | the view's own state, `[7]`: "Press one of the two buttons: the jump is laid on the ring.", the sheet empty and no mistake; `[7, 7]`: "That is the first number again. The second leaves another remainder. Undo the jump." |
| 2 | Заметить | "What does the sum leave?" — a pick of 12, 3 or 1 in the tutor's panel; both jumps lie | 3; "3! 7 + 5 = 12, and that is one nine and 3 more." | 12 — the trap `rests-not-reduced`, the role's chip turning to «Ловушка»: "12 still holds a whole nine. By 9 a remainder is always less than 9."; 1: "That is the one new nine. We want what is left over beside it." |
| 3 | Проба | "Make 5 jumps of 7.", «Сделай 5 прыжков по 7.» — the move `jump`, by +7 alone, from an empty ring | the state `{"jumps": [7, 7, 7, 7, 7]}`; "All five jumps are laid. On the way the count passed 0 three times: three nines are full." | the start state, `[]`: "Press +7: each press is one jump."; otherwise: "There are too few jumps yet. Fill all the boxes under the ring." |
| 4 | Вывод | "What does the product leave?" — a pick of 8, 35 or 3; the five jumps lie | 8; "8! 7 × 5 = 35, and that is three nines and 8 more." | 35 — the trap again: "35 still holds whole nines. Take them off."; 3: "3 is what the sum leaves. Now the numbers are multiplied." |
| 5 | Запись | "Which two numbers fit?", «Какие два числа подходят?» — a pick of two numbers that leave 7 and 5 | 16 and 14; "Yes! 16 + 14 = 30: 3 nines and 3. 16 × 14 = 224: 24 nines and 8." | 16 and 15: "16 is right. But 15 is one nine and 6 more, and we need 5."; 15 and 14: "14 is right. But 15 is one nine and 6 more, and we need 7." |

The praise of steps 1 and 3 names no place the count stops at: that is the answer of the step after it.

What differs from the map, and why:

- **The first jump is laid in the view.** The format compares a state with the one expected, exactly, and the widget keeps the order of its jumps: 5 and then 7 is as right as 7 and then 5, and would be refused. With 7 laid, one right state is left.
- **Step 3 says why 5 jumps stand for the whole second number.** The second number tells how many jumps of 7 to make; every 9 of them end at 0 again, for 9 × 7 is seven whole nines; 5 are left. Without that the jumps would only show 7 × 5, not the product of the two numbers.
- **Step 5 asks which numbers to check with**, not what 30 leaves: the child knows that already from step 2, and 30 is three nines as well, so 3 would be right by chance. The check itself stands in the praise.
- **The Fork has rolls on trays of 8**, 7, 4 and 2 left over, not classes in rows of 5: there the answer was 1, which is the answer of the first task of Сам, and that task too joins three groups of children in rows. Its answer is 5, which no task of Сам has.
- **The Riddle is three friends on `cards`.** A ring lets no place be picked: it takes jumps, and an answer only by the tutor's supposition.

The scenes of `cycle`:

- `key_sum`: `{"ring": {"places": 9}, "operations": {"jump": {"by": [7, 5], "within": 2}}, "goal": {"rest": {"jumps": [{"by": 7}, {"by": 5}]}}}`, its key 3. Step 1's view lays `[7]`, step 2's `[7, 5]`. The state of step 1 meets the goal.
- `key_product`: 9 places, `by` `[7]` within 5, the goal `{"rest": {"jumps": [{"by": 7, "times": 5}]}}`, its key 8. Step 3 opens empty and its state meets the goal; steps 4 and 5 lay all five jumps.
- `fork`: 8 places, `by` `[7, 4, 2]` within 3, `suppose`, the goal of the three jumps, its key 5. Step 2 lays the three.
- `box`: 5 places, `by` `[4, 3]` within 2, the goal of both, its key 2. Step 1's view lays `[4]`, step 2's both.

**The other scenes:**

- **Загадка and Шкатулка**: "Emil packs walnuts into bags of 5. The first basket leaves 4 over, the second 3. How many are left over if he mixes both baskets first?" — Russian «Эмиль кладёт орехи в пакеты по 5. От первой корзины остаётся 4 ореха, от второй — 3. Сколько останется, если сначала смешать обе корзины?» In Загадка, on `cards`, the child taps the friend they agree with — Ana: "7. That is 4 and 3 together."; Zoe, who is right: "2, however many there were."; Ben: "Nobody can tell. We don't know how many there were." —, and nothing is judged: `app` keeps the guess, «Запомнено», and gives «Пока не знаю» under «Или». Its goal is `{"signs": {"sign": "says", "is": "less"}}`, its key `zoe`. Шкатулка is a step and a choice:
  - step 1, on `box`, "Now add the second basket.", a step of state from `[4]`: `[4, 3]` right, "2! 4 + 3 = 7 walnuts: one more full bag, and 2."; the view's own state as in the Key; `[4, 4]`: "That is the first basket again. The second leaves another number. Undo the jump.";
  - then why, a fork of words, its legend «Выбор»: "4 and 3 make 7." — the trap: "Yes, but 7 walnuts fill one more bag of 5. So 7 cannot be left over."; "Full bags stay full. Only the leftovers are packed again." right; "One more bag gets full.": "It does. But why may we forget all the other bags?"; and "My grown-up knows why already", «Взрослый уже знает почему», right as the second, both with "That's it: take the remainder in place of each number, and divide once more.";
  - the technique's card, as `techniques.yaml` of the module has it; the lines by hand, 7 + 5 = 12 → 3 and 7 × 5 = 35 → 8, are the mockup's.
- **Развилка**, `fork`: "Rolls go on trays of 8. From three batches 7, 4 and 2 rolls are left over. Then the rolls of all three batches are put on trays together. How many are left over now?" — Russian «Булочки кладут на подносы по 8. От трёх партий остались 7, 4 и 2 булочки. Потом все булочки разложили вместе. Сколько осталось теперь?» Each option supposes its number, and the ring lays the three jumps, 7, 3, 5, beside it:
  - "13 rolls" — `{"suppose": {"answer": 13}}`, the trap `rests-not-reduced`, a red 13 in the middle, for the ring has no such place: "There is no 13 on the ring: 8 of these rolls fill one more tray.";
  - "5 rolls" — `{"suppose": {"answer": 5}}`, right: "Yes! 7 + 4 + 2 = 13: one more full tray, and 5 rolls.";
  - "1 roll" — `{"suppose": {"answer": 1}}`, `quotient-for-rest`, the place 1 in a red ring: "One is the new full tray. The question is about the rolls left beside it.";
  - then "How many more fill the last tray?", a pick with the three jumps laid: 3 right, "3! 5 and 3 more are 8: a full tray, and nothing is left over."; 5: "5 rolls lie there already. How many are missing?"; 8: "8 is a whole tray. But some rolls lie on it already."
- **Сам**, four tasks of `tasks/`, each the twin of a task of the topic on `cycle`, every field of it kept, with the lesson's `class` and a `choice` slot whose `option_keys` give each option its number or its day. Three are reference tasks; the second is a task of the pool, which has passed blind solving, help and originality: none of the references of difficulty 2 fits. The rings and the week stand bare, their scenes with no `operations`: the sizes of the jumps would tell the remainders, and in a task a touch on the panel goes to the pen, by Д360.

| Place | The twin, and its task | Difficulty | What it adds | The scene | The answer, its place among the options |
|---|---|---|---|---|---|
| 1 | `remainders-cycle-puppet-theatre-benches` of `remainders-puppet-theatre-benches` | 1 | three groups in a story of the child's own | a ring of 7, the jumps 5, 6 and 4 | 1, the third of five |
| 2 | `remainders-cycle-chairs-after-the-concert` of `remainders-chairs-after-the-concert` | 2 | the product of two numbers, 46 rows of 54 chairs in stacks of 7 | a ring of 7, the goal five jumps of 4 | 6, the second |
| 3 | `remainders-cycle-weather-station-in-the-ice` of `remainders-weather-station-in-the-ice` | 3 | days counted from dates, then whole weeks | the week, today Tuesday, its sheet "20 February", the goal 136 days on | Friday, the first |
| 4 | `remainders-cycle-glass-tiles-for-a-wall` of `remainders-glass-tiles-for-a-wall` | 4 | a product of three numbers, large ones | a ring of 11, the goal four jumps of 8 | 10, the second |

  The other two references stay off: `remainders-helicopter-landing-pads` starts at pad 7 of pads numbered from 1 and shows its way round by an arrow, and a ring has its 0 at the top; `remainders-jars-of-honey` asks the largest number itself, which is no place of a ring. The map's "a number taken off, the rest gone back" has no task among the references, and no place here. The mockup's ladder after wrong answers: the task's own leading question, "What does the task tell you about the benches of each group, and what does it not tell you?", then "Full benches can stay full. Look only at the children on the three last benches.", then "Count on round the ring: 5, then 6, then 4. Where do you stop?"
- **Узнай**, four cards of tasks of `cards`, two of today's class: "Twenty threes are multiplied: 3 × 3 × 3 and on. What is the last digit?"; "Chairs in rows of 6: 5 red ones are left over, and 4 blue ones. All together in rows of 6: how many are left over?" (the class); "One bus comes every 12 minutes, another every 18. Both are here now. When are both here again?"; "A ship leaves on a Tuesday for 20 trips of 15 days, with no stop. On which weekday does it end?" (the class). It is a step of marks, a ring on each and «Проверить», with `choose` of many beside it; the small pictures over the texts are the mockup's, as a card of the kind holds a text or a picture, never both; its goal is `{"signs": {"sign": "class", "is": "remainders"}}`, its key `th1` and `th3`. A ring on a wrong card has its words first — "There the digits at the end go round and round — it is “The last digit”.", "There two buses meet again — it is “What two numbers share”." —, a card missed after them: "There are two such tasks. Look for one more where only what is left over counts." After the right rings `app` shows the signals of the class: how many are left over from all of them?; only the remainders are told; so many times so many, and what is left?; which weekday, after very many days?

Every scene is proven by the kinds' own solvers, those of `cycle` and `cards`, from the epic's branch of `widgets`: 3 and 8 for the Key, 5 for the Fork, 2 for the Box, `zoe` and the two cards; 1, 6, Friday and 10 for Сам. The states each step expects are played and meet their goals; the views and the wrong states named above meet none. By plain arithmetic, every two numbers under 1,000 that leave 7 and 5 by 9 give 3 and 8.

## The mechanics, beyond grade 4

The sheet, the tool bar, «Проверить», the verdicts, the tutor's panel, the number picked in it, the stages' pop-over, the end and the phone's layout are grade 4's, unchanged. What differs:

- **The parts, with their boxes**, by `cycle`'s own names: a place, `"place-0"`; the strip of the jumps, `"jumps"`; a button, `"jump-7"`.
- **The ring** has 0 at the top and goes on clockwise. A jump is an arc from place to place, in the colour of its button; the place the count stands at is violet. Under the ring a strip has a box for each jump allowed, and in it the jump over the number it stopped at. A full strip takes no more jumps.
- **The kind's own buttons** "Undo" and "Start again" take one jump back, or all down to what the view laid; they stand over the ring only on the steps that play, and their room is kept on the others.
- **Who takes a tap.** Steps 1 and 3 of Ключ and step 1 of Шкатулка give the pointers over the panel to the widget; on every other step they draw.
- **«Проверить» before a move** gives «Лист пуст» with the step's own words where to begin, and counts no mistake.
- **Hints.** «Подсказка» before a verdict gives the step's leading question once and shows parts by `highlight`, never the answer: step 1 `place-7`, "The first number stops here. How much does the second one leave over?"; step 2 `place-0`, "Count 5 on from 7: 8, 0, 1, 2, 3. What does passing 0 tell you?", for the arc goes straight from 7 to 3 and shows no way past 0; step 3 the strip, "Each jump fills a box under the ring. How many boxes are still empty?"; step 4 the strip, "7 × 5 = 35. How much is left when you take the whole nines off?"; step 5 nothing, "Take one whole nine and add the remainder to it."; Развилка `place-0`, "A full tray goes once round to 0. Can 8 rolls or more be left over?", then `place-5` and `place-0`, "The count stands at 5, and a full tray ends at 0. How many places is it to go?"; Шкатулка `place-4`, "The first basket stops here. How many walnuts does the second one leave?"
- **The heights**, in the paper's points at full width, both languages. A phone: the ring with its buttons 306, the paper 154 to 174, 480 together, under the 520 allowed; the mockup draws both at 0.8, as `app` fits a step on the sheet, so a place is 26 across there. An iPad: 410 and 180, 590 together, under 610. The Box's last question is 10 over the 400 meant for it on an iPad, with no statement over it and in sight whole. In Сам, 198 and 292: the benches' statement is long, and the phone's sheet scrolls to the ring.
- **Options of numbers stand three in a row**, so that a verdict and all three are in sight on a phone; the three reasons of the Box scroll there in the tutor's panel.

## What this lesson needs that is not there yet

Nothing: every scene goes with `cycle` and `cards` as they are, those of the Key being the kind's own vectors, `cycle-ring-key-sum` and `cycle-ring-key-product`. The mockup differs in words alone: in Узнай it names the neighbour lessons by their skills, and the lesson by their titles.

- **The leak check of the lesson** is green. The words that would tell an answer of Сам — "1 child", "only one", "6 chairs", "on Friday", "10 tiles" and their Russian — stand nowhere in the lesson, and none may be added.

## Where the work falls

- **`modules`**: `lessons/remainders.yaml` of `olympiad-tasks-5`, the four tasks of Сам as `remainders-cycle-<slug>` with leak phrases of their answers in both languages, the example of the technique `work-with-rests`, the class `count-what-is-left` with its signals in grade 5's words, and the Russian. The lesson's title is its own, not the topic's.
- **`widgets`**: vectors of `cycle` and `cards` for each scene above and each twin of Сам. No code.
- **The format, `canvas`, `app`, `api` and `tutor`**: nothing.

## The adult's card

- **Today's idea**: when only what is left over is asked, the numbers themselves are not needed: the remainder can stand in place of each. Full nines stay full, however many there are. Add or multiply the remainders, then divide once more, for a remainder is always smaller than the number one divides by.
- **Draw it**: a ring with as many places as you divide by, numbered from 0. Each number is a jump by its remainder. Write the same in numbers beside it.
- **Spot such a task**: "how many are left over when all are put together?"; "so many crates, so many jars in each: how many are left?"; "which weekday is it after 25 times 18 days?".
- **Ask, don't tell**: "Do we need to know how many there were?", "What is left over from each number?", "Is that enough for one more full group?", "Can so many be left over?"
- **Mistakes and what to say**: adds the remainders and stops, 7 + 5 = 12 — "Is there still a nine in 12?"; gives the number of full groups — "Those are groups. What lies beside them?"; forgets one of the numbers — "Are all the remainders on the ring?"; tries to find the numbers themselves — "Does the task ask that?"
- **Please don't**: teach the word modulo or its sign; multiply large numbers for the child; say how many times to take away.
- **A game, five minutes, no screen**: each of you takes a handful of buttons and lays them out in fives. Say aloud only what is left over. Guess what will be left when both handfuls are mixed. Then mix them and see. Next time lay them out in sixes.
- **How to praise**: the way, not the answer — "You needed only the remainders, never the large numbers."
