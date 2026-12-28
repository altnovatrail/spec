# The interactive lesson «Working together», grade 5

A brief and a mockup for an interactive lesson of the course "Olympiad Maths", grade 5, on the topic `work-rate` of `olympiad-tasks-5`. The topic is new to the course; the model of the brief's form is grade 4's [lesson-4-ratio-sharing/](../lesson-4-ratio-sharing/README.md), which stands on the same kind. Grade 4 added litres each minute, and the litres were told. Here nobody tells how large the job is: only how long each one needs for it alone. Times cannot be added; what is done in one hour can. The child chooses the size of the job, cutting it into parts that every time goes into, adds the parts of an hour, and only then asks how many such hours there are. It keeps the shape of the younger grades — six stages on the sheet, every complex component one panel of a standard widget kind — and the rule of lessons: each step is deterministic, the child tapping the panel or an option and the program giving the verdict on the device at once, with no AI; the pen draws on every step but the riddle, and nothing reads it. The kind is `bars` in its mode `job`. Where this brief differs from the documents, the documents win until a task changes them.

What a lesson on the sheet is, what a step of state and a fork are and how each is judged are the entries of the decision log and the format's lesson; this brief says what this lesson adds to them, and what is open. Which topic of grade 5 stands on which kind is [the map of the lessons of grade 5](../course/lessons-grade-5.md); where the numbers differ from the map's row, "The numbers, checked" says why.

## The files

- `Main.dc.html` — the whole lesson, one component, with its props `device`, `ipad` or `phone`; `lang`, `en` (the default) or `ru`; and `at`, the place it opens at: `riddle`, `riddle-picked`, `riddle-hint`, `stages`; `key-1` to `key-5`, each also with `-hint` and `-right`, `key-1-wrong`, `key-1-over`, `key-2-trap`, `key-3-trap`, `key-4-wrong`, `key-5-trap`; `fork`, `fork-trap`, `fork-over`, `fork-hint`, `fork-right`, `fork-2`, `fork-2-wrong`, `fork-2-hint`, `fork-2-right`; `solo`, `solo-wrong`, `solo-right`; `recog`, `recog-wrong`, `recog-right`; `box`, `box-wrong`, `box-refused`, `box-hint`, `box-right`, `box-why`, `box-why-wrong`, `box-card`; `end`, `end-stages`, `end-adult`. In the script are the scenes, the steps, each with its words in both languages and its check as the module's file would write it — a state of the widget or a pick —, the panel laid by the kind's sizes, and the class `Component`.
- Eight boards, each importing `Main` at one place. In Russian on an iPad: `Klyuch-lovushka` (`key-3-trap`), `Razvilka` (`fork-trap`), `Sam` (`solo-wrong`), `Konec-vzroslyy` (`end-adult`); in Russian at 390 × 844: `Phone-klyuch` (`key-4`), `Phone-sam` (`solo`); in English on an iPad: `En-klyuch` (`key-4-right`), `En-razvilka` (`fork-right`).
- In the mockup a mouse is both the pen and the finger; «нажать за ребёнка» makes a step's taps, wrong or right.
- The panel is the mockup's own drawing of the mode; the look of a strip, a sample and a frame is `widgets`' own.

## The lesson

About 15 minutes, six stages. The technique is `one-minute-together`, "One minute together", «Одна минута вместе», of the module's catalog; the class is `work-together`, new. The title is "Working together", «Работа вместе», 13 characters. The traps are the topic's mistakes `times-added`, `number-from-text` and `one-mover-only`; each option below that turns the chip «Ловушка» on is flagged so in the lesson, every other wrong pick gets its words alone.

One word means one thing to the child: a part is one of the equal pieces of the strip, the strip is the whole job, to cut is to choose how many parts it has. "Alone", «в одиночку», stands by every time of one worker. Division is ÷ in both languages.

| Stage | What the child does | How | What is checked | Kind | Evidence |
|---|---|---|---|---|---|
| 1 Загадка | in how many hours two pumps alike fill a pool that each fills in 4 | a tap on a number, or «Пока не знаю» | nothing | `bars` | none |
| 2 Ключ | five steps on two pumps of 6 and 12 hours: cut the tank; the first pump's parts an hour; both pumps' parts; let the hours go by; how to work the hours out | taps on the cards that cut, two picks in the tutor's panel, taps on + and −, a pick | steps 1 and 4 at «Проверить», the others at the tap | `bars` | none |
| 3 Развилка | tries four numbers of minutes for three robots, then says why it must be less than the quickest one's time | two picks in the tutor's panel, a number running the minutes on the strip | the pick | `bars` | none |
| 4 Сам | four tasks of the topic; the mockup shows the third, the elephants' bath | the pen, for the child's own work, and a tap for the answer | the answer, by the task's key | `bars` | the tasks' attempts |
| 5 Узнай | which two of four tasks are of today's class, without solving them | taps on two cards | at «Проверить» | `cards` | none |
| 6 Шкатулка | the riddle's pumps again: cut, let the hours go by, then why | taps on the cards and on +, a pick | step 1 at «Проверить», the other at the tap | `bars` | none |

Two who work together are met in Загадка, Ключ and Шкатулка, three in Развилка. One who undoes and one who comes later are met by the child alone, in Сам: the thought is the same, and nothing on the strip has to be taught anew.

### Ключ

"The first pump alone fills a tank in 6 hours, the second alone in 12 hours. Both are turned on together. In how many hours is the tank full?" — «Первый насос в одиночку наполняет бак за 6 часов, второй — за 12. Включили оба сразу. За сколько часов наполнится бак?»

One scene for all five steps: `{"job": {"label": "Tank", "workers": [{"label": "First pump", "alone": 6}, {"label": "Second pump", "alone": 12}]}, "operations": {"slice": {"into": [6, 9, 12, 18]}, "hour": {}}, "goal": {"together": {}}}`, its key 4. Its `view` hides `asked` on every step, for the counter `hours` shows the time; the cards `slice-6` to `slice-18` on every step but the first; `hour` and `hour-back` on every step but the fourth. `hours` itself is never hidden: the kind keeps the room of a hidden row only while a row under it is shown. From step 2 on the view plays `{"slice": 12}`, on steps 3 and 4 `{"hour": 1}` too, on step 5 `{"hour": 4}`.

| Step | Role | The child | Right | A wrong answer and the lesson's words |
|---|---|---|---|---|
| 1 | Проба | cuts the tank so that each pump fills a whole number of parts in an hour | the state `{"cut": 12, "hours": 0}`, which meets the step's own goal, `{"rate": {"into": 12}}`, its key 3: "12 can be shared equally by 6 and by 12. So in an hour each pump fills whole parts." | the state as the view lays it, `{"cut": null, "hours": 0}`, the first entry: «Лист пуст», no mistake counted, "Tap a number under the strip: it cuts the tank into so many equal parts."; 6: "The first pump fills 1 part an hour, but the second only half a part. Cut it another way."; 18: "The first pump fills 3 parts an hour, but the second one and a half. We need whole parts."; 9: "In an hour the first pump fills one part and a half. We need whole parts." |
| 2 | Заметить | picks the first pump's parts an hour | "2" — "12 ÷ 6 = 2 parts each hour. And the second pump fills 12 ÷ 12 = 1." | "6" — the trap `number-from-text`: "6 is its hours, not its parts. How many of the 12 parts go to one hour?"; "12": "12 is the whole tank. The pump needs 6 hours for all that." |
| 3 | Заметить | one hour played, picks how many parts both have filled | "3" — "2 + 1 = 3. The parts of one hour may be added: both pumps fill the same tank." | "18" — the trap `times-added`: "6 + 12 adds the hours, as if the pumps worked in turn. Add the parts of one hour."; "2": "2 parts are the first pump’s. The second one works too." |
| 4 | Проба | taps + until the tank is full | the state `{"cut": 12, "hours": 4}`, which meets the scene's goal `together`: "Full after 4 hours! That is less than the 6 hours of the first pump alone." | the state as the view lays it, `{"cut": 12, "hours": 1}`, the first entry, no mistake: "Tap + under the strip: one more hour goes by."; 2 hours: "After 2 hours 6 parts of 12 are full. The pumps are still working."; 3 hours: "After 3 hours 9 parts of 12 are full. The pumps are still working."; any other: "The tank is not full yet. Tap + to go on." A fifth hour the widget refuses. |
| 5 | Вывод | picks how to work the 4 hours out with no strip | "12 ÷ 3" — "Yes: 12 parts, 3 each hour, 12 ÷ 3 = 4. Check: the first pump fills 8 parts, the second 4, and that is all 12." | "6 + 12" — the trap `times-added`: "That is 18. But two pumps are quicker than one, not slower."; "12 − 6": "That is 6, as if the first pump worked alone. The second one helps it." |

Step 5 asks for the way and not for the number, as the map had it: after step 4 the counter already shows the 4.

### Развилка

"Three robots sweep a gym. Alone the first needs 6 minutes, the second 9 and the third 18. They all start together. In how many minutes is the gym clean?" — «Три робота подметают зал. Первому в одиночку нужно 6 минут, второму — 9, третьему — 18. Начинают все вместе. За сколько минут зал станет чистым?» The scene: `{"job": {"label": "Gym", "unit": "minute", "workers": [{"label": "First robot", "alone": 6}, {"label": "Second robot", "alone": 9}, {"label": "Third robot", "alone": 18}]}, "operations": {"suppose": {}}, "goal": {"together": {}}}`, its key 3.

- Step 1, "In how many minutes is the gym clean?", four options, tried in any order, each playing `{"suppose": {"asked": …}}` from the view's own state:
  - "11" — the trap `times-added`, the sum of the three shared by three: "11 is 6 + 9 + 18 shared by three. But the strip runs past its end: the gym is clean much sooner.";
  - "3", right: "It fits! Of 18 parts they sweep 3 + 2 + 1 = 6 a minute, and 18 ÷ 6 = 3.";
  - "33" — the trap `times-added`, the sum: "6 + 9 + 18 is three gyms, swept one after another. Here there is one gym, and all sweep at once.";
  - "6", the mistake `one-mover-only`, in words alone: "In 6 minutes the first robot sweeps the whole gym alone. And two more are helping!"
- Step 2 opens with 3 supposed and asks "Why must it be less than 6?": "The first needs 6, and two help", right: "Yes! Help makes the time shorter, never longer. So look first: whose time is the smallest?"; "6 is the smallest number": "True, but it is also somebody’s time. Whose?"; "Each robot sweeps a third": "Not so: in 3 minutes the first sweeps 9 parts of 18, and the third only 3."

The kind draws a supposed time to twice the length of the job at most, so 6, 11 and 33 fill the strip alike and only the number under it differs. The words of 11 lean on that one thing the picture says, "past the end", those of 33 and 6 on none, and no words ask the child to compare the three pictures.

### Сам

Four tasks of the class. Each is the twin of a task of the topic: its statement, key, options and order, traps, techniques, leading question, simpler case and leak phrases are kept, but for the words named below, its slot `choice` mapped by `option_keys` from the proof. The scenes have the goal `together`, no operations and no `into`: the strip is whole, and the child cuts it with the pen. The keys stand third, fifth, first and fourth.

| Task | Twin of | Difficulty | The scene | Key |
|---|---|---|---|---|
| `work-rate-bars-knitted-fair-blanket` | `work-rate-knitted-fair-blanket`, a reference task: two times | 1 | Green 24, Yellow 12, in hours | 8 |
| `work-rate-bars-hay-for-the-horses` | `work-rate-hay-for-the-horses`, of the pool: three times | 2 | Big tractor 10, two small ones 20 each, in hours | 5 |
| `work-rate-bars-elephants-stone-bath`, which the mockup shows | `work-rate-elephants-stone-bath`, of the pool: a drain left open | 2 | Hose 8, Drain 24, `drains`, in minutes | 12 |
| `work-rate-bars-books-of-a-new-library`, the last | `work-rate-books-of-a-new-library`, of the pool: one starts, the other joins | 3 | Blue robot 18, Yellow robot 9, `late` 6, in hours | 10 |

Of the five reference tasks the blanket alone fits the kind: the others ask what part is done, for a time alone, have one who leaves, or have three stretches of work. The three of the pool had passed their help, blind and originality checks when they were chosen; no task of difficulty 4 or 5 fits, so Сам ends at 3.

- **The hay**: its words give the small tractor's time as "twice as long", and the panel writes 20 h. That takes the first, easy step of the way from the child; it is accepted, for the kind draws no time unknown.
- **The blanket and the books** say "The bars show how many hours …". The panel of a job writes the times in lines beside one strip, so their twins say "The picture shows how many hours …", and the two are read, judged and solved blind anew.
- Their picture also names the workers by colour, Green and Yellow, Blue and Yellow; the kind has no colour of a worker yet, "What this lesson needs" says it.

### Узнай

Four cards of `cards`, two of them of the class; the child rings both and taps «Проверить», the step being one of marks, so the scene has no goal:

- "A third of a barrel is used on Monday, then a quarter of the rest. 30 litres are left. How many were there?" — `fractions`: "There a part of the rest is taken, and nobody works by the hour. That is “A part of the rest”.";
- "One painter paints a fence in 15 days, another in 30. In how many days do both paint it together?" — the class;
- "Two boats are 60 km apart. They sail towards each other, 8 km and 12 km in an hour. When do they meet?" — `motion`: "There the way is told in km, and two come nearer each other. That is “Towards and after”.";
- "A tap fills a tub in 15 minutes, and an open drain empties it in 20. Both are open. When is it full?" — the class.

The praise: "Yes! In both, each one’s own time for the whole is told, and they work at once. A drain works too, only the other way." The titles are those of the mockups of the two lessons, «Доля остатка» and «Навстречу и вдогонку» in Russian.

### Загадка and Шкатулка

"Two pumps are just alike. Each of them alone fills a pool in 4 hours. Both are turned on together. In how many hours is the pool full?" — «Два насоса совсем одинаковые. Каждый в одиночку наполняет бассейн за 4 часа. Включили оба сразу. За сколько часов наполнится бассейн?» The scene `riddle`: two workers of 4 hours, the options 2, 4 and 8 in the panel, no operations; its key 2.

Шкатулка, after Узнай, asks it again in two steps, with the cuts 2, 4, 6 and 10 and the hours in place of the options, `asked` hidden:

1. Cut and let the hours go by: the state `{"cut": 4, "hours": 2}`, which meets the goal: "In an hour each pump fills 1 part of 4, both fill 2. Full after 2 hours!"; the view's own state, the first entry, «Лист пуст»: "Tap a number under the strip first: it cuts the pool."; 2 parts: "In an hour each pump would fill only half a part. Cut the pool another way."; 4 parts and 1 hour: "After 1 hour 2 parts of 4 are full. The pumps are still working."; 4 parts and no hour: "A good cut! Now tap +: an hour goes by."; any other: "In an hour a pump would not fill a whole number of parts. Cut the pool another way." An hour at an unhandy cut the widget refuses in a line of its own under the counter: "First pump: not a whole number of parts."
2. Why 2, a pick of four: "In an hour they fill 2 parts of 4" and "My grown-up knows why now", right: "That’s it! The two pumps’ own times are not added. What both do in one hour is."; "The hours of both are added" — the trap `times-added`: "4 + 4 is 8, longer than one pump alone. What do they do in one hour?"; "Two pumps, so 2 hours": "Then three pumps would need 3 hours. But more pumps are quicker!"

Then the card of the technique, the catalog's in the module; the mockup shows an example too, the tank of Ключ.

## The numbers, checked

- **Развилка** has not the map's 12 and 24 with 8: they are the reference task of the blanket, which stands in Сам, and the leak check refuses its key. No pair of times is left for two workers either: 8 and 24 are the elephants' numbers, 9 and 18 the books', 10 and 15 a task of the pool, 3 and 6 the simpler case of two tasks of Сам, and 5 and 20 give the 4 of Ключ again. So there are three workers, 6, 9 and 18 minutes, a step on from Ключ. The traps are the map's: the sum, the sum shared by three, the quickest one alone. The words call 11 no middle: the middle one of 6, 9 and 18 is 9.
- **Ключ** has 6 and 12 with 4, not the map's 4 and 12 with 3: that is, to the number, the simpler case of a task of the pool, `work-rate-park-mowing-machines`, and 3 is the answer of Развилка. The cuts are 6, 9, 12 and 18; at each wrong one a pump does no whole number of parts in an hour.
- **Загадка** has 4 and 4 with 2, not the map's 6 and 6 with 3, for 3 is now the answer of Развилка.
- Every scene of `bars` above, the four of Сам among them, was read and proven to its key by the kind's own solver, and each key equals a count of its own, hour by hour: 2, 4, 3 and 2; 8, 5, 12 and 10. Of the four cuts of Ключ only 12 meets the step's goal, and an hour is refused at the other three; of the hours only 4 meet the scene's goal, a fifth is refused. The four supposed times are legal moves; none ends the scene, the option judges. In Шкатулка an hour goes by at the cut in 4 alone. The scene of Узнай is read by `cards` in both languages.
- By hand: 9 and 18 go into 18, 6 too, 3 + 2 + 1 = 6; the painters need 10 days; the tub 60 minutes; the boats 3 hours; the barrel held 60 litres.
- No scene repeats the times of a reference task, or of a task of the pool as it stood on the day of writing, its simpler cases read too; no text of the lesson outside Сам holds one of the four's leak phrases in English. The Russian phrases come with the translation, and the leak check of the lesson reads both.
- Every sentence is of 22 words at most.

## The mechanics, beyond the first lesson

The sheet, the tool bar, «Проверить», the verdicts, the tutor's panel, the stages' pop-over with «Для взрослого» at its foot, the end and the phone's layout are the younger grades', unchanged. What differs:

- **The widget** is one panel of `bars` in its mode `job`: a line for each worker with its sample and its time alone, the strip of the whole job, the row of cuts, the counter of hours with − and +, and a line for a refusal. The first worker is blue, the second orange and hatched, the third yellow with a line along it, a drain a dashed sample, so they are told apart with no colour.
- **A tap on a card** cuts the strip anew and takes the hours back to 0. No card is a mistake by itself: the verdict comes at «Проверить».
- **Hints** show a part by `highlight`, never the answer: the riddle `worker-1` with `worker-2`; Ключ's steps `worker-1` with `worker-2`, `worker-1`, `job`, `hour`, `job`; Развилка's the three workers, then `worker-1`; Шкатулка's `worker-1` with `worker-2`.
- **The heights**, reckoned from the kind's sizes, for a panel 298 wide on a phone and 630 on an iPad: Загадка 192 and 262, Ключ and Шкатулка some 233 and 314 with the line of refusals, Развилка 169 and 236, Сам's bath 146 and 204. All are far under what a phone shows whole.
- **On a phone** the right option of a list stands first or second, for of a long list the tutor's panel shows two and a part of the third, the rest by a scroll.

## What this lesson needs that is not there yet

- **Of the kind, nothing** for Загадка, Ключ, Развилка, Узнай and Шкатулка: the mode `job`, its goals `together` and `rate`, its moves `slice`, `hour` and `suppose` and its hidden parts are built.
- **A colour of a worker**, `color`, as the strips have it, for two twins of Сам: the blanket's machines are Green and Yellow, the library's robots Blue and Yellow, and the kind draws the first blue and the second orange whatever they are called. No task of the pool stands in for them: the one whose colours the kind would hit, the park's machines, Blue and Orange, has the key 6 hours, which Ключ says, and the only other late start of two times needs a cut in 60 parts.
- **The vectors** of the lesson in `widgets` hold the map's numbers; the lesson's task writes this lesson's.
- **To be looked at in `app`'s player on a phone**: the cards that cut and the − and + are 36 × 34 in the panel's own points and shrink with the sheet, in the mockup to about 30; and the room of the hidden cards stays blank on four steps of Ключ, on purpose, for nothing moves, but it may read as a hole.
- **The titles of the lessons on `fractions` and `motion`** in Узнай, to be read again in `lessons/*.yaml`.

## Where the work falls

- **`widgets`**: `color` of a worker in the mode `job`; the vectors `work-rate-5-riddle`, `-key`, `-fork`, `-box` and `-recog` and the four of Сам under their names, and the lesson's walk in the browser; the vectors of the map's numbers may go.
- **`modules`**: `lessons/work-rate.yaml` of `olympiad-tasks-5`, the class `work-together` with its title, description and signals — each one's time for the whole job alone; they work at once, or one comes later; how large the job is, nobody says —, the four tasks of Сам and the Russian. The module's words win over the mockup's where they differ: the Russian of the bath is the mockup's own until the topic is translated.
- **The format, `canvas` and `app`**: nothing new, unless the look on a phone asks for it.

## The adult's card

- **Today's idea**: nobody can add the times of two who work together: with help the job takes less time, not more. What can be added is what each does in one hour. The size of the job is not told, so the child chooses it: a number of parts that every time goes into. Then the parts of an hour are added, and you see how many such hours the whole job takes.
- **Draw it**: draw one long bar: that is the whole job. Cut it into 12 parts, for 6 and 12 both go into 12. Colour the parts of the first hour, 2 for the first pump and 1 for the second, and go on hour by hour to the end of the bar.
- **Spot such a task**: how long each one needs alone, for the whole job; they work at the same time, or one begins later; how large the tank, the fence or the heap is, nobody says.
- **Ask, don't tell**: "Will the two be quicker or slower than one?", "What is done when one hour has gone by?", "Into how many parts is it handy to cut the job?"
- **Mistakes and what to say**: adds the times, 6 + 12 = 18 — "Does a helper make it longer?"; takes the middle of the times, 9 — "The first alone needs 6. And with help?"; takes hours for parts — "Is that how long it works, or how much it does in an hour?"; forgets the drain or the helper — "Who else is at work?"
- **Please don't**: name the number of parts; add 1/6 and 1/12 for the child; teach a rule with letters.
- **A game, five minutes, no screen**: lay 12 beans in a row: that is a job. One of you takes 2 beans at each clap, the other 1. Guess first how many claps it takes together, then clap and count. Change the number of beans, or let one of you put a bean back at each clap, like a drain.
- **How to praise**: the way, not the answer — "You first looked at what is done in one hour."
