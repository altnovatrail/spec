# The interactive lesson «Ages and the gap», grade 4

A brief and a mockup for an interactive lesson of the course "Olympiad Maths", grade 4: the topic `ages` of `olympiad-tasks-4`, of which grade 3 has no lesson. Its form is that of grade 3's lesson on the same kind, [lesson-3-compare-groups/](../lesson-3-compare-groups/README.md) — six stages on the sheet, every complex component one panel of a standard widget kind — and so is the rule of lessons: each step is deterministic, the child tapping parts of the panel or an option and the program drawing the marks and giving the verdict on the device at once, with no AI, at «Проверить» or, for a single choice, at the tap; the pen draws on every step on the sheet, and no stroke is read. In [grade 2's lesson](../lesson-2-ages/README.md) the child kept the gap: whoever is 4 years older now is 4 years older always. Here the gap measures: in the year when Gran is 4 times as old, the same gap is 3 bars of the younger, so it tells how old the younger is that year, and so when it is. Where the brief differs from the documents, the documents win until a task changes them.

What a lesson on the sheet is, in any kind, is the decision log's entry on the lesson on the sheet; what every widget kind must give a lesson is the entry on `widgets`; how a step's marks are put and judged is the format's check `marks`. This brief says what this lesson adds to them, and what is open. Which topic of grade 4 stands on which kind is [the map of the lessons of grade 4](../course/lessons-grade-4.md).

## The files

- `Main.dc.html` — the whole lesson, one component, with its props `device`, `ipad` or `phone`; `lang`, `en`, the default, or `ru`; and `at`, the place in the lesson it opens at: `riddle`, `riddle-picked`, `riddle-hint`, `stages`, `key-1` to `key-5`, each with its `-hint` and `-right`, `key-1-wrong`, `key-3-wrong`, `key-2-trap`, `key-4-trap`, `key-5-trap`, `key-2-over`, a second wrong way, `fork` and `fork-2`, each with `-trap`, `-hint` and `-right`, `fork-over`, `solo`, `solo-wrong`, `solo-right`, `recog`, `recog-wrong`, `recog-right`, `box` and `box-2`, each with `-trap`, `-hint` and `-right`, `box-why`, `box-why-wrong`, `box-why-right`, `box-card`, `end`, `end-stages`, `end-adult`. The lesson's words and the interface's labels follow `lang`: the English are the module's, the Russian the module's translation. In the script are the scenes, the steps, each with its words and its check as the module's file would write them — marks, a state of the widget or a pick —, the judge of the format's check `marks`, the panel laid by the kind's sizes, and the class `Component`.
- Eight boards, each importing `Main` at one place. In Russian on an iPad: `Klyuch-lovushka` (`key-2-trap`), `Razvilka` (`fork-trap`), `Sam` (`solo-wrong`), `Konec-vzroslyy` (`end-adult`); in Russian at 390 × 844: `Phone-klyuch` (`key-5-right`), `Phone-sam` (`solo`); in English on an iPad: `En-klyuch` (`key-4-right`), `En-razvilka` (`fork-right`).
- In the mockup a mouse is both the pen and the finger: a press that stays put over a part that takes a tap now is a tap, anything else a stroke; «нажать за ребёнка» puts a step's taps, wrong or right.
- The mockup draws neither «Пока не знаю» on the riddle nor the ladder's later rungs until they are asked for; `app` gives both.

## The lesson

About 15 minutes, six stages. The technique is `gap-stays`, "The gap stays", «Разница не меняется», of the module's catalog; the class is the new `keep-the-age-gap`; the title is "Ages and the gap", «Возраст и разница», 17 characters: neither the topic's "Ages" nor grade 2's "How old". The traps are the topic's mistakes `gap-changes`, `parts-miscounted` and `now-for-then`; each option below that turns the chip «Ловушка» on is flagged so in the lesson, every other wrong tap gets its words alone.

One word means one thing to the child: a bar is one age, a part one of its equal pieces, the gap the years between two people, a bracket what a number covers — «полоска», «часть», «разница», «скобка». A blue part is the unit of the year asked about; an orange one is a number of years, told in it.

| Stage | What the child does | How | What is checked | Kind | Evidence |
|---|---|---|---|---|---|
| 1 Загадка | guesses in how many years Mum, 32, will be twice as old as Tim, 6 | a tap on a number, or «Пока не знаю» | nothing | `bars` | none |
| 2 Ключ | five steps on Gran, 57, and Sam, 9: choose the gap now, say what it is in the other year, ring the parts it makes, write the number of one part, choose the years | a tap on an option, a pick in the tutor's panel, taps on parts, a tap on a number, a tap on an option | steps 1, 3 and 4 at «Проверить», the others at the tap | `bars` | none |
| 3 Развилка | tries three ways to find one part when Dad was 3 times as old, then chooses how many years ago | a pick in the tutor's panel, then a tap on an option | the pick, then the option at the tap | `bars` | none |
| 4 Сам | four tasks of the topic; the mockup shows the third, Kenji and Aiko | the pen, for the child's own work, and a tap for the answer | the answer, by the task's key | `bars` | the tasks' attempts |
| 5 Узнай | which of three tasks is of today's class, without solving it | a tap on a task | the tap | `cards` | none |
| 6 Шкатулка | Tim and Mum again: write one part's number, choose the years, then why | a tap on a number, on an option, then a pick | step 1 at «Проверить», the others at the tap | `bars` | none |

The three problems are three sizes of the gap: 3 parts, 4 times and forward in time, in Ключ; 2 parts, 3 times and back in time, in Развилка; just one part, twice, in Загадка.

### Ключ

"Gran is 57 years old, and Sam is 9. In how many years will Gran be 4 times as old as Sam?" — «Бабушке 57 лет, а Сэму 9. Через сколько лет бабушка будет в 4 раза старше Сэма?» Three scenes, each of two bars, the younger age on top and one row of braces over the lower bar, so that the bars, the names and the braces keep their places and only the lengths change with the year:

- `ages`, step 1, the year now: `{"strips": {"bars": [{"id": "sam", "label": "Sam", "more": 9}, {"id": "gran", "label": "Gran", "more": 57}], "braces": [{"more": "gran", "than": "sam", "number": "?"}], "options": …}, "goal": {"value": {}}}`, the options 48, 52, 57 and 66, its key 48;
- `key`, steps 2 to 4, the year asked about: `{"strips": {"bars": [{"id": "sam", "label": "Sam", "units": 1}, {"id": "gran", "label": "Gran", "units": 4}], "braces": [{"more": "gran", "than": "sam", "number": 48}, {"over": "gran", "from": 1, "to": 1, "number": "?"}]}, "operations": {"write": {"numbers": [12, 16, 19, 48]}}, "goal": {"value": {}}}`, its key 16;
- `years`, step 5, Sam alone in both years: the bars `now`, "Sam now", `"more": 9`, and `then`, "Sam that year", one unit, `"unit": 16`; the brace `{"more": "then", "than": "now", "number": "?"}`; the options 3, 7, 16 and 25, its key 7.

| Step | Role | The child | Right | A wrong mark or state and the lesson's answer |
|---|---|---|---|---|
| 1 | Заметить | taps how many years older Gran is now, which the widget keeps as chosen, judged at «Проверить» | the state `{"chosen": "48"}`; "57 − 9 = 48. Now Gran is 48 years older." | `{"chosen": null}`, the state as the view lays it and the first entry: «Лист пуст», no mistake counted, "Tap one of the numbers under the bars."; 57: "57 is how old Gran is. How many years older than Sam is she?"; 66: "66 is both ages together. The gap is only what is past Sam's bar."; 52: "9 and 52 make 61. They must make 57." |
| 2 | Проба | the year asked about, both braces and the numbers hidden, their room kept; in the tutor's panel the child picks how many years older Gran is then | "still 48": "A year makes both of them one year older, so the gap stays 48." | "less than 48" — the trap `gap-changes`: "Sam gets older, but so does Gran. Nobody catches up."; "more than 48" — `gap-changes` too: "Gran gets older, but so does Sam. The gap does not grow." |
| 3 | Проба | rings the parts that are the gap, neighbours joined into one ring; the braces stay hidden, for they would show which parts they are | rings on `gran-2`, `gran-3`, `gran-4`: "Yes! Gran is 4 parts, but the gap is only 3 of them." | `gran-1`: "Sam has a part like that one too. The gap is only what is past it."; `sam-1`: "That is Sam's own age. Look for the gap on Gran's bar."; a part of the gap with no ring: "Is every part of the gap in a ring?" |
| 4 | Проба | the braces and the numbers appear; taps one of 12, 16, 19, 48, and the widget writes it in every part | the state `{"written": 16}`, which meets the scene's goal `value` | `{"written": null}`, the state as the view lays it and the first entry: «Лист пуст», no mistake counted, "Tap a number under the bars: it goes into every part."; 12 — the trap `parts-miscounted`: "12 is 48 ÷ 4. But the gap is 3 parts, not 4."; 19 — the trap `now-for-then`: "19 is 57 ÷ 3. But 57 is Gran's age now, not the gap."; 48: "48 is the 3 parts together, not each of them." |
| 5 | Вывод | Sam now and Sam that year; taps in how many years that is, at the tap | `option-7` ringed: "16 − 9 = 7 years. Check: Gran will be 57 + 7 = 64, and 4 × 16 = 64." | 16 — the trap `now-for-then`: "16 is how old Sam will be. How many years are there until then?"; 3: "In 3 years Sam is only 12. He must be 16."; 25: "25 is 9 and 16 together. Find how far it is from 9 to 16." |

Step 1 is a state of the widget and not a mark: a ring stays to the end of the stage, and step 3 would have to pass over the one on `option-48`, a part its scene lacks, by `"others": "ignored"` — which would let it name neither `gran-1` nor `sam-1` as wrong. Step 3's `tap_on` is all five parts, `joined`. Step 5, a single choice, says `"others": "ignored"`, for the rings of step 3 stand on no part of `years`. Every pick is of 12 characters at most, for `app` stands such options in one row, in sight with the bars on a phone.

### Развилка

"Dad is 51 years old, and his daughter Nina is 21. How many years ago was Dad 3 times as old as Nina?" — «Папе 51 год, а его дочери Нине 21. Сколько лет назад папа был в 3 раза старше Нины?»

- Step 1 lays `fork`, the year asked about: Nina 1 part, Dad 3, the brace `{"more": "dad", "than": "nina", "number": 30}`, `"operations": {"suppose": {}}`, and neither a "?" nor a goal. "How do you find one part?" has three options in the tutor's panel, each playing one move from the step's position: "30 ÷ 3" — the trap `parts-miscounted`, `{"suppose": {"unit": 10}}`: "10 in a part: the gap makes 20, not 30. Dad is 3 parts, but the gap is fewer."; "51 ÷ 3" — the trap `now-for-then`, `{"suppose": {"unit": 17}}`: "17 in a part: the gap makes 34, not 30. Dad is 51 now, and he was younger then."; "30 ÷ 2" — right, `{"suppose": {"unit": 15}}`: "15 in a part: the 2 parts of the gap make 30. It fits!". The number supposed stands faint in every part, and the 30 of the brace it breaks is ringed in red.
- Step 2 lays `ago`: Nina that year one unit, `"unit": 15`, and Nina now `"more": 21`, the "?" over what she has more now, the options 6, 11, 15 and 36, its key 6. 15 — the trap `now-for-then`: "15 is how old Nina was. How many years have gone by since then?"; 11: "11 years ago Nina was 10. But she was 15."; 36: "36 is 15 and 21 together. Find how far it is from 15 to 21." The praise checks it: "Dad was 51 − 6 = 45, and 3 × 15 = 45."

### Сам

Four tasks of the class, each the twin of a task of the topic, its statement, key, options and order, traps, techniques, leading question, simpler case and leak phrases kept, its scene strips, its slot `choice` mapped by `option_keys` from the proof; the scenes lay no options and play no move. The keys stand fifth, second, fifth and fourth:

| Task | Twin of | Difficulty | The scene | Key |
|---|---|---|---|---|
| `ages-bars-juan-and-gran-later` | `ages-juan-and-gran-later`, an age some years on | 1 | four bars: Juan 1 part, Gran 6, Juan later 1 and 8 years, Gran later 6 and 8 years; 50 over what Gran has more than Juan; "?" under Gran later | 68 |
| `ages-bars-violin-teacher-and-jonas` | `ages-violin-teacher-and-jonas`, how many years ago | 2 | Jonas then 1 part, Ilse then 4, Jonas now 30 years; 36 over what Ilse has more; "?" over what Jonas has more now than then | 18 |
| `ages-bars-kenji-and-daughter-aiko`, which the mockup shows | `ages-kenji-and-daughter-aiko`, the gap told by "when she was born", the sum of the ages asked | 3 | Aiko 1 part and 3 years, Kenji 7 parts and 3 years; 30 over Kenji's parts 2 to 7; "?" by both | 46 |
| `ages-bars-tortoise-sami-and-parrot` | `ages-tortoise-sami-and-parrot`, three ages from their sum | 4 | Parrot 1 part and 9 years, Sami 2 and 9, Tortoise 6 and 9; 90 by all; "?" under Sami | 23 |

All four are of the pool and have passed its gates of help, of the blind answer and of originality, G17, G10 and G11. Juan's statement speaks of the first two bars and the last two, and the four strips are those bars. The brace of Kenji lies over six whole parts and not over what he has more than Aiko: the two are the same years, but the second would begin inside a part. The twin of Jonas tells the gap, 36, the first step of the way, for a brace whose number is hidden leaves the solver nothing to begin with.

No reference task of the topic is a twin, for strips hold none of them: the boat of Freya is so many years less than an amount, the house, the oak and the shed are bars that begin at a birth and end together, Suri, Emil and their aunt are six bars, Zola's is a year when two amounts are equal, and Lena and Ivo's is the talk of "as old as you are now", which the map leaves off. The map's form "in how many years", in the pool the skating coach and Tavi, is not taken either: its scene would tell the gap and be Ключ's once more, and Ключ, Загадка and Шкатулка ask just that.

The four are word for word the pool's, in Russian too, and no text of the lesson but theirs writes a leak phrase of them, in either language.

### Узнай

Three cards of tasks of `cards`, the class the second; one tap answers, as in every lesson built:

- "Ida has twice as many books as Leo. Zoe has 5 more than Ida. Together they have 55. How many has Leo?" — "Books do not grow by one a year. There one bar measures three: that is “One measure for three”.";
- "Anna is 40 and Max is 12. In how many years will Anna be 3 times as old as Max?" — the class: "Yes! Two ages, and another year when one is 3 times as old.";
- "Today is Friday, 5 March. In how many days will it be Friday, 2 April?" — "There the days are counted, and nobody's age: that is “Five times in a month”."

The titles are those of `compare-groups` and `calendar` of grade 4, «Одна мерка на троих» and «Пять раз за месяц». The tap on the class shows its signs: the ages of two people; in … years, … years ago; "… times as old".

### Загадка and Шкатулка

"Mum is 32 years old, and Tim is 6. In how many years will Mum be twice as old as Tim?" — «Маме 32 года, а Тиму 6. Через сколько лет мама будет вдвое старше Тима?» The scene `riddle`: Tim `"more": 6`, Mum `"more": 32`, no brace, no goal, for nothing is judged; the options 10, 20, 26 and 32. The Riddle takes the guess by the kind's tap on an option. Its hint asks: "In 10 years Tim is 16. How old is Mum then?" Шкатулка, a segment of its own after Узнай, asks it again in three steps, with the same statement:

1. The scene `box`, the year asked about: Tim 1 part, Mum 2, the brace of 26 over what Mum has more, `brace-1`, hidden by the step, for the child finds the gap now without a picture of it; "?" over Mum's first part; the numbers 13, 16, 26 and 52 to write. Right is the state `{"written": 26}`, which meets the goal `value`: "The gap is 32 − 6 = 26, and it is just 1 part. So Tim is 26 then."; `{"written": null}`, the view's own, «Лист пуст»: "Tap a number under the bars: it goes into every part."; 16 — the trap `now-for-then`, as the topic's idea names half of an age of now: "16 is half of 32. But Mum gets older in those years too."; 13 — the trap `parts-miscounted`: "13 is half of the gap. But here the gap is 1 whole part."; 52: "52 is Mum's 2 parts together, not each of them."
2. The scene `tim`: Tim now `"more": 6`, Tim that year one unit, `"unit": 26`, "?" over what he has more then, the options 10, 20, 26 and 32: `option-20` right, "26 − 6 = 20 years. Check: Mum will be 32 + 20 = 52, and 2 × 26 = 52."; 26 — the trap `now-for-then`: "26 is how old Tim will be. How many years are there until then?"; 10: "In 10 years Tim is 16, but Mum is 42. That is not twice yet."; 32: "32 is 6 and 26 together. Find how far it is from 6 to 26."
3. Why 20, a pick of four with no move, the options hidden: "The gap stays, and then it is 1 part" and "My grown-up knows why already", «Взрослый уже знает почему», right: "That's it! The gap never changes. See how many parts it is, and you know the year."; "The gap gets smaller every year" — the trap `gap-changes`: "A year makes both of them one year older. The gap stays 26."; "Mum's 32 years are 2 parts": "32 is her age now. When she is 2 parts, she is 52."

Then the card of the technique. In the module it is the catalog's, with no example of the lesson; the mockup shows one, Ключ's 48.

## The numbers, checked

- Ключ keeps the map's five steps and its 4 times, but not its 33 and 6: their gap, 27, divides by 3 alone, so neither trap of step 4 would be a whole number. 57 and 9 give 48 ÷ 4 = 12 and 57 ÷ 3 = 19 beside the right 48 ÷ 3 = 16, and nothing but the picture stops them.
- Развилка keeps the map's gap of 30, its 3 times and its 10 against 15, and asks "how many years ago", so that it is not Ключ again. Its second trap is `now-for-then`, 51 ÷ 3, not `gap-changes`: the brace of 30 stands on the panel, and no number of a part says that the gap has changed. `gap-changes` is asked where the gap is hidden, in Ключ's step 2 and in the reasons of Шкатулка.
- Загадка is not the map's, "how old is Mum when Tim is 15": that is grade 2's own question, answered with no part of the gap. "Twice" makes the gap just one part, the surprise of the lesson: Tim is then as old as the gap.
- No task or reference task of the topic has the two ages of any of the three problems together.
- Every scene of `bars` above, the four of Сам among them, was given to the kind's own solver as it stands and proven to its key, but `riddle` and `fork`, which have no goal; each move of Развилка is legal, and the states of the steps that write meet the goal.
- Every sentence is of 20 words at most, every statement of 90 at most, every number under 1000.

## The mechanics, beyond the first lesson

The sheet, the tool bar, «Проверить», the verdicts and their rings, the tutor's panel, the stages' pop-over with «Для взрослого» at its foot, the end and the phone's layout are the younger grades', unchanged. What differs:

- **The widget** is one panel of `bars` in its mode of strips: a bar for each age under its name, all to one scale; a brace over what one bar has more, over a run of parts, under a bar, or at the right by all. A scene of now holds only numbers of their own, a scene of the other year only units, and the scene of the years both. `cut` and `take` play in no scene.
- **The parts**, by the kind's names, on which the marks are put: a unit `"gran-3"`, a brace by its place `"brace-1"`, a number to write `"number-16"`, an option `"option-7"`.
- **Hints** show a part by `highlight`, never the answer: the riddle `tim` with `mum`; Ключ's steps `brace-1`, `sam` with `gran`, `sam`, `brace-1`, `brace-1`; Развилка's `brace-1` on both; Шкатулка's `mum-2`, `brace-1`. The words are in the mockup's steps.
- **The pen** draws on every step but the riddle, Узнай, Шкатулка's choice of why and its card, and nothing reads it.
- **The phone**, 390 × 844: the panel is 298 wide, and a row of numbers or options stands under the two bars, in sight with them after a wrong answer and a hint too. The panel stays in its place from step to step, in both languages.

## What this lesson stands on, and what is open

- **`widgets`**: `bars` has all of it, with no change of its code. The scenes stand among its vectors as `ages-4-riddle`, `-ages`, `-key`, `-years`, `-fork`, `-ago`, `-box` and `-tim`, beside grade 2's `ages-2-…`, the four of Сам under the names of their pool tasks, and the three cards of Узнай among those of `cards`, `ages-4-recog`.
- **`modules`**: `lessons/ages.yaml` of `olympiad-tasks-4`, the class `keep-the-age-gap`, the four tasks of Сам, `ages-bars-*`, and the Russian.
- **Open**: wishes for Сам alone, which hold nothing here — a brace whose number the scene tells the solver but the panel does not show, for the gap of Jonas and of Tavi; a bar that is so many years less than another amount, for Freya; bars that begin at a birth and end together, for the house, the oak and the shed; two amounts said to be equal, for Zola; more bars than four in two moments, for Suri. Until the debt row Д360 is closed, `app` gives a touch on the sheet of a task to the pen; these scenes play no move, so nothing is lost.
- **To look at in the lesson itself**: on a phone the four bars of Juan are about 350 high, so with the statement they just fill the sheet, and there the open answer list covers the bars, as in the younger lessons. The years of Kenji and Aiko are a part about 19 wide on a phone; no tap and no hint falls on it.

## The adult's card

- **Today's idea**: a year makes everybody one year older, so the gap between two ages never changes, while "how many times as old" changes every year. Say one is 4 times as old in some year: the younger is 1 part, the older 4, and the gap is 3 parts. The gap is known already now, and it leads to all the rest.
- **Draw it**: first the gap; then the year of the question, one box for the younger and as many as it says for the older; ring the extra boxes, which are the gap, and share the gap among them — "4 times: gap 48 = 3 parts, a part = 16".
- **Spot such a task**: two ages now, or "she was 30 when he was born"; "in how many years …" or "how many years ago …"; "… times as old", in another year and not now.
- **Ask, don't tell**: "What stays the same for them as years go by?", "Is that about now or about that year?", "How many parts is the gap?"
- **Mistakes and what to say**: lets only one of them get older — "And how old is the other one then?"; shares the gap by all the parts of the older one — "Show me the boxes that are the gap."; shares an age of now — "Is she that old in that year, or now?"; gives an age where the years are asked — "How old is he now? And then?"
- **Please don't**: say at once "take away and share"; write an equation with a letter; try the years for the child.
- **A game, five minutes, no screen**: take the ages of two people in the family and find the gap. One names a time, "in ten years" or "when you were three"; the other says both ages and checks the gap. Then look for the year when one was just twice as old as the other.
- **How to praise**: the way, not the answer — "You found the gap first, and only then drew that year."
