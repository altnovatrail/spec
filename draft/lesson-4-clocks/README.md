# The interactive lesson «Clocks that go wrong», grade 4

A brief and a mockup for an interactive lesson of the course "Olympiad Maths", grade 4: the topic `clocks` of `olympiad-tasks-4`. Its form is that of grade 3's lesson of the topic, [lesson-3-clocks/](../lesson-3-clocks/README.md) — six stages on the sheet, every complex component one panel of a standard widget kind — and so is the rule of lessons: each step is deterministic, the child tapping a button of the widget, a clock or an option and the program giving the verdict on the device at once, with no AI, at «Проверить» or, for a single choice, at the tap; the pen draws on every step of work, and no stroke is read. In grade 3 a clock was wrong by a number of minutes that stayed the same. Here the error itself grows: a clock gains or loses so many minutes in every hour, so the child first counts the hours since it was right, then takes so many minutes for each. Where the brief differs from the documents, the documents win until a task changes them.

What a lesson on the sheet is, in any kind, is the decision log's entry on the lesson on the sheet; which marks a tap puts and what a single choice is, the entry on the taps of a lesson's step; what every widget kind must give a lesson, the entry on `widgets`; how a step that expects a state and a fork are judged, the format's text. This brief says what this lesson adds to them, and what is open. Which topic of grade 4 stands on which kind is [the map of the lessons of grade 4](../course/lessons-grade-4.md).

## The files

- `Main.dc.html` — the whole lesson, one component, with its props `device`, `ipad` or `phone`; `lang`, `en`, the default, or `ru`; and `at`, the place in the lesson it opens at: `riddle`, `riddle-picked`, `riddle-hint`, `stages`; `key-1` to `key-5`, each with its `-hint` and `-right`; `key-1-wrong`, `key-5-wrong`; `key-2-trap`, `key-3-trap`, `key-4-trap`; `key-4-over`, a wrong time that is no trap; `fork`, `fork-trap`, `fork-over`, the time on the wrong side, `fork-hint`, `fork-right`, `fork-2`, `fork-2-trap`, `fork-2-hint`, `fork-2-right`; `solo`, `solo-wrong`, `solo-right`; `recog`, `recog-wrong`, `recog-right`; `box`, `box-wrong`, `box-hint`, `box-why`, `box-trap`, `box-right`, `box-card`; `end`, `end-stages`, `end-adult`. The lesson's words and the interface's labels follow `lang`: the English are the module's, the Russian what the module's translation would give. In the script are the scenes, the steps, each with its words and its check, the judge, the panel laid by the kind's sizes, and the class `Component`.
- Eight boards, each importing `Main` at one place. In Russian on an iPad: `Klyuch-lovushka` (`key-3-trap`), `Razvilka` (`fork-trap`), `Sam` (`solo-wrong`), `Konec-vzroslyy` (`end-adult`); in Russian at 390 × 844: `Phone-klyuch` (`key-5-right`), `Phone-sam` (`solo`); in English on an iPad: `En-klyuch` (`key-4-right`), `En-razvilka` (`fork-right`).
- The panel is the mockup's own drawing by the kind's sizes; the widget's look is `widgets`'. Buttons that take no tap on a step are drawn pale; the built widget leaves them out.
- In the mockup a mouse is both the pen and the finger: a press that stays put over a part that takes a tap now is a tap, anything else a stroke; «нажать за ребёнка» puts a step's taps, wrong or right.
- The mockup draws neither «Пока не знаю» on the riddle nor the ladder's later rungs until they are asked for; `app` gives both.

## The lesson

About 15 minutes, six stages, with a small story: Nils mends old clocks, sets each one right and watches how wrong it goes. The technique is `make-a-table`, "Make a table", «Составь таблицу», of the module's catalog; other lessons give it too, so no line calls it new. The class is `count-on-the-clock`, the younger grades' ID, with grade 4's own description and signals. The title is the lesson's own, "Clocks that go wrong", «Неверные часы», 13 characters: the topic's, "Clocks", «Часы», would not tell it from the younger lessons.

One word means one thing to the child: the right clock always shows the real time, the wrong clock is the one Nils mends; a clock that gains is ahead, «часы спешат», one that loses is behind, «часы отстают». The module's Russian speaks as the topic's tasks do, «за каждый час уходят вперёд на 5 минут» and «ставит на них верное время»; the mockup's says «каждый час спешат ещё на 5 минут», and where the two differ the module's wins. The instruction of the riddle never says "the right clock": there it would sound like the correct answer.

The traps are the topic's mistakes `drift-once`, the minutes taken once for all the hours, and `past-twelve`, 11 − 4 = 7. An option below called a trap turns the chip «Ловушка» on; every other wrong tap gets its words alone.

| Stage | What the child does | How | What is checked | Kind | Evidence |
|---|---|---|---|---|---|
| 1 Загадка | a clock that gains 5 minutes each hour was right at 8:00: which picture is it at 11:00? | a tap on one of three clocks, or «Пока не знаю» | nothing | `cycle`, the dial | none |
| 2 Ключ | five steps on a right clock, a wrong one and their table: one hour on, the error after two hours, the number of hours, the time shown, then the clocks go there | the button of the hour on steps 1 and 5; a pick in the tutor's panel on steps 2, 3 and 4 | steps 1 and 5 at «Проверить», the others at the pick | `cycle`, two clocks that part | none |
| 3 Развилка | tries three times on a clock that loses; then, from what it shows, finds the real time | two picks in the tutor's panel | each pick | `cycle`, two clocks that part | none |
| 4 Сам | four tasks of the topic; the mockup shows the first, the alarm clock | the pen and the clock's buttons, both for the child's own work, and a tap for the answer | the answer, by the task's key | `cycle`, the dial | the tasks' attempts |
| 5 Узнай | which of three tasks is of today's class, without solving it | a tap on a task | the tap | `cards` | none |
| 6 Шкатулка | the riddle again, with the right clock and the table; then why | the button of the hour, then a pick | the state at «Проверить», the reason at the pick | `cycle`, two clocks that part | none |

### Ключ

"The school clock gains 10 minutes each hour. Nils sets it right at 11:00 in the morning. What does it show at 4:00 in the afternoon?" — «Школьные часы за каждый час уходят вперёд на 10 минут. В 11:00 утра Нильс ставит на них верное время. Что они показывают в 4:00 дня?» One pair of clocks for the five steps, the scene `key`:

`{"drift": {"face": "numbers", "start": "11:00", "gains": 10, "within": 7}, "operations": {"hop": {}}, "goal": {"wrong-at": {"time": "4:00"}}}`, its key `[4, 50]`.

The state is the hours gone alone, `{"hops": 5}`; the table writes a line for each. `within` is 7, the hours of the trap, so the child can go there and see it. The view of a step plays the hours of the steps before.

| Step | Role | The child | Right | A wrong state or pick and the lesson's answer |
|---|---|---|---|---|
| 1 | Заметить | from 0 hours, taps «1 h ▶» once | 1 hour: "12:00 and 12:10! In one hour the school clock went 10 minutes ahead." | 0, the view's own, «Лист пуст»: "Tap «1 h ▶» once: both clocks go on by one hour."; 2: "That is two hours already. Tap «◀ 1 h» once."; 5: "You went all the way to 4:00! For now only the first hour: go back with «◀ 1 h»."; any other: "Only one hour for now. The right clock must show 12:00." |
| 2 | Проба | from 1 hour, picks how many minutes ahead the clock is after two, among 2, 10, 20 and 30 | 20, which plays the second hour: "20! 10 and 10 more. At 1:00 the school clock shows 1:20." | 10 — the trap `drift-once`: "10 came in the first hour. The second hour brings 10 more."; 2: "2 is how many hours have gone. How many minutes did they bring?"; 30: "30 comes after three hours. Only two have gone." |
| 3 | Проба | from 2 hours, picks how many hours it is from 11:00 to 4:00, among 4, 5, 6 and 7 | 5: "5! One hour to 12:00, and 4 more." | 7 — the trap `past-twelve`: "7 is 11 take away 4. But after 12 the count starts again: 12, 1, 2, 3, 4."; 4: "4 counts only from 12:00. One hour went by before that."; 6: "At 11:00 no hour has gone yet. The first one ends at 12:00." |
| 4 | Вывод | from 2 hours, picks what the clock shows at 4:00, among 4:10, 4:20, 4:50 and 5:10 | 4:50: "4:50! 5 hours, 10 minutes in each: 50 minutes ahead." | 4:10 — the trap `drift-once`: "That is 10 minutes, for one hour alone. But 5 hours go by."; 4:20: "20 was after two hours. Three more are still to come."; 5:10: "That is 70 minutes ahead, as if 7 hours had gone. There are 5." |
| 5 | Запись | from 2 hours, lets the hours go by until the right clock shows 4:00 | 5 hours, the scene's goal: "4:50, as you worked out! The table: 10, 20, 30, 40, 50 minutes ahead." | 2, the view's own, «Лист пуст»: "Tap «1 h ▶» until the right clock shows 4:00."; 4: "The right clock shows 3:00. One hour more."; 6: "The right clock shows 5:00: one hour too many. Tap «◀ 1 h»."; 7 — the trap `past-twelve`: "7 is 11 take away 4. Go back until the right clock shows 4:00."; any other: "Look at the right clock: it must show 4:00." |

Step 1 stands on a state that does not meet the scene's goal, so it has a scene of its own, `key_hour`, the same clocks with the goal `{"wrong-at": {"time": "12:00"}}` and the key `[12, 10]`. The two buttons are laid on steps 1 and 5 alone, and the clocks and the table keep their place. The options of steps 3 and 4 play no move: the clocks standing at 4:00 would show the answer before the child has worked it out.

### Развилка

"The library clock loses 5 minutes each hour. Nils sets it right at 7:00 in the morning. What does it show at 1:00 in the afternoon?" — «Часы из библиотеки за каждый час отстают на 5 минут. В 7:00 утра Нильс ставит на них верное время. Что они показывают в 1:00 дня?» Two steps, two scenes alike but for the goal, so nothing moves between them:

- Step 1 lays `fork`: `{"drift": {"face": "numbers", "start": "7:00", "loses": 5, "within": 7}, "operations": {"hop": {}, "suppose": {}}, "goal": {"wrong-at": {"time": "1:00"}}}`, its key `[12, 30]`, from 0 hours. Each option brings both clocks to 1:00, with the table's lines down to it:
  - 12:55 — the trap `drift-once`, `{"suppose": {"by": 6, "time": "12:55"}}`: "That is 5 minutes, for one hour alone. Look at the table: the clock falls further behind every hour." The line before says 11:35, so the time supposed is seen not to fit: the widget draws it in orange on the clock and marks it in its line;
  - 1:30 — `reversed-relation`, no chip, `{"suppose": {"by": 6, "time": "1:30"}}`: "1:30 is later than 1:00. A clock that loses time shows an earlier time.";
  - 12:30 — right, `{"hop": {"by": 6}}`: "12:30! 6 hours, 5 minutes in each: 30 minutes behind. The table says so too." — in Russian «и так 6 раз», for «6 часов» is a leak phrase of the fox of Сам. It hops and does not suppose, for a supposition, the right one too, never meets a goal.
- Step 2 lays `back`: the same clocks and operations, the goal `{"right-at": {"time": "1:25"}}`, its key `[2, 0]`, its view 6 hours, where step 1 ended. "Later the library clock shows 1:25. What is the real time?" — «Позже часы показывают 1:25. Какое тогда настоящее время?» 1:30 — the trap `drift-once`: "That is 5 minutes, for one hour alone. How far behind is the clock by now?"; 1:55: "It was 30 minutes behind at 1:00. Since then it has lost 5 more."; 2:25: "That is a whole hour after 1:25. Is the clock a whole hour behind?"; 2:00 — right, `{"hop": {"by": 1}}`: "2:00! One more line of the table: now it is 35 minutes behind." The wrong options play no move.

Two tasks of Сам, the fox and the tower, ask this way back, which the map's Fork did not show.

### Сам

Four tasks, each the twin of a task of the topic, its statement, options and their order, traps, techniques, leading question, simpler case and leak phrases kept, its answer a slot `choice` mapped by `option_keys` from the proof. The scenes stand on the dial, not on the lesson's two clocks: one clock A with the time the task's picture shows, `"operations": {"hop": {"clocks": ["A"], "minutes": [60, 5]}}`, which the child may turn by the error found. The table is the child's own, with the pen: that is the step up from Ключ.

| Task | Twin of | Difficulty | The scene | Options, in order | Key |
|---|---|---|---|---|---|
| `clocks-cycle-alarm-clock-beach-day`, which the mockup shows | the reference task `clocks-alarm-clock-beach-day`: what a clock that gains shows | 1 | A at 6:00, numbers; 45 minutes later | 6:09, 5:15, 6:36, 6:45, 1:45 | 6:45 |
| `clocks-cycle-fox-photo-at-night` | the pool's `clocks-fox-photo-at-night`: the real time from a clock that loses, over midnight | 3 | A at 5:20, face `quarters`; 40 minutes later | 5:25, 5:55, 4:40, 5:45, 6:00 | 6:00 |
| `clocks-cycle-ship-cabin-apart` | the reference task `clocks-ship-cabin-apart`: when two wrong clocks are so far apart | 4 | A at 11:45, numbers; 240 minutes later | 9:45, 3:45, 5:45, 7:45, 1:05 | 3:45 |
| `clocks-cycle-tower-seen-from-park` | the reference task `clocks-tower-seen-from-park`: the real time between two lines of the table | 5 | A at 3:30, face `ticks`; 60 minutes later | 4:22, 3:38, 4:30, 4:26, 2:38 | 4:30 |

The keys stand fourth, fifth, second and third. The fox has passed the gates of help, of the blind answer and of originality. The ship has no picture in its task; the twin draws the time the statement tells, for `cycle` needs a clock.

Why the dial: the lesson's own panel draws both clocks from the start, set alike, while these statements show one clock at its last moment, so the panel would hide what the statement points at, or answer it.

No task of difficulty 2 fits. Of the pool's, the dough needs 64 minutes, and the dial turns by fives; the harbour asks how many minutes in an hour, which is no goal of the kind; the wooden clock's times are not in fives; the red and the blue clock are two wrong ones. The tree house, of difficulty 3, is left out because its numbers are Ключ's: 10 minutes each hour, and 4:00. Off the lesson, on the handwriting sheet: a clock in a mirror, seconds, two towns.

### Узнай

Three cards of tasks of `cards`, the class the third; one tap answers, as in every lesson built:

- "The first shelf has 4 books, and each next one has 5 more. How many books are on 10 shelves?" — "That one adds up a row that grows. It is The sum of a long row.";
- "A train is 120 metres long and goes 40 metres each second. How long does it take to cross a bridge of 280 metres?" — "That one goes at one pace too, but nothing goes wrong in it. It is A long train.";
- "The gym clock loses 2 minutes each hour. It was right at 8:00. What does it show at 3:00?" — the class: "Yes! A clock that goes a little more wrong every hour."

The two titles are those of the briefs of `patterns` and `motion` of grade 4, «Сумма длинного ряда» and «Длинный поезд», as both lessons have them. The tap on the class shows its signs: a clock gains or loses the same each hour; once it was set right; what does it show? · what is the real time?; two clocks move apart.

### Загадка and Шкатулка

"The café clock gains 5 minutes each hour. Nils sets it right at 8:00 in the morning. What does it show at 11:00?" — «Часы из кафе за каждый час уходят вперёд на 5 минут. В 8:00 утра Нильс ставит на них верное время. Что они показывают в 11:00?»

The Riddle takes the guess on the dial: `{"dial": {"face": "numbers", "clocks": [{"id": "p", "time": "11:05"}, {"id": "q", "time": "11:15"}, {"id": "s", "time": "10:45"}], "rows": [["p", "q", "s"]]}, "operations": {"choose": {"among": ["p", "q", "s"]}}, "goal": {"which": {"time": "11:15"}}}`, its key `["q"]`: the minutes taken once, the answer, and the wrong side.

Шкатулка, a segment of its own after Узнай, asks it again with the same statement, on `box`: `{"drift": {"face": "numbers", "start": "8:00", "gains": 5, "within": 7}, "operations": {"hop": {}}, "goal": {"wrong-at": {"time": "11:00"}}}`, its key `[11, 15]`. Its steps have no role:

1. The child lets the hours go by, to 3 hours, "11:15!". 0, the view's own, «Лист пуст»: "Tap «1 h ▶» until the right clock shows 11:00."; 1: "One hour has gone: it is 9:00. Go on to 11:00."; 2: "Two hours have gone: it is 10:00. Go on to 11:00."; 4: "The right clock shows 12:00: one hour too many. Tap «◀ 1 h»."; any other: "Look at the right clock: it must show 11:00."
2. "11:15! Why? Tell your grown-up — or choose the reason.", a fork of words alone, with an instruction of its own, "Why does it show 11:15? Choose the reason.": "It is always 5 minutes ahead." — the trap `drift-once`: "That was after one hour alone, at 9:00. Every hour brings 5 more."; "It falls 15 minutes behind.": "11:15 is later than 11:00: the clock is ahead, not behind."; "3 hours have gone, 5 minutes in each." and "My grown-up knows why already", «Взрослый уже знает почему», right: "That's it: count the hours, then give each hour its minutes."

Then the card of the technique. In the module it is the catalog's, with no example of the lesson; the mockup shows one, the café clock's three lines.

## What differs from the map, and the numbers checked

- **Ключ** keeps the map's numbers, five steps and the trap 7, but the hours to 4:00 go by last, not third. The two clocks and the table show 4:50 as soon as they come to 4:00, so the map's questions after that hop, how many hours and what the clock shows, would be read off the panel. Now the child counts the hours, works the time out, and only then checks it.
- **Загадка** is 8:00 to 11:00 by 5 minutes, not 10:00 to 2:00 by 3. "4 hours" is a leak phrase of the ship of Сам, and the lesson would have to say it; at 2:12 the two hands lie on each other; and the goal `which` of the dial counts in fives.
- **Развилка** is 7:00 to 1:00, six hours, not 8:00 to noon, for the same "4 hours". It goes over 12 as the tasks of Сам do, and 12:30 against 12:55 and 1:30 keeps the map's three ways to answer. The second step is new.
- **Узнай** has three cards, one of the class, as in every lesson built.
- No text of the lesson outside the tasks of Сам holds a key or an English leak phrase of the four. The Russian phrases, «4 часа», «6 часов», «8 часов» and «45 минут» among them, came with the translation of the pool, and the leak check of the lesson reads both.
- Every scene above, the four of Сам among them, was given to the kind's own solver and proven to its key; the moves of the picks and of the steps are legal, and the right states meet their goals while the wrong ones named do not.
- Every sentence is of 20 words at most, every statement of 90 at most.

## The mechanics, beyond grade 3's lesson

The sheet, the tool bar, «Проверить», the verdicts and their rings, the tutor's panel, the stages' pop-over with «Для взрослого» at its foot, the end and the phone's layout are the younger grades', unchanged. What differs:

- **The widget** is one panel of `cycle` in its mode of two clocks that part: «Верные» and «Неверные», "Right clock" and "Wrong clock"; two buttons, «◀ 1 h» and «1 h ▶», «◀ 1 ч» and «1 ч ▶», which move both at once; and a table with the heads "h", "Right", "Wrong", «ч», «Верные», «Неверные», whose lines are all there from the start, empty until their hour comes, so that the panel keeps its height.
- **The lines of the table take no tap**: on a phone a line is about 18 px high, under the 24 a target needs. So no step asks to tap one; whatever would be read off a line is a pick in the tutor's panel.
- **Hints** show a part by `highlight`, never the answer. A line can be shown, though not tapped: Ключ's steps the button `on`, `line-1`, `line-2`, `line-2`, `right` — the hint of the hours counts on by the lines of the table, for the right clock stands at 1:00 by then and not at 11:00 —; Развилка's `right`, then `line-7`, still empty; Шкатулка's `right`; the riddle no part. The words are in the mockup's steps.
- **The refusals** are the kind's: before the start "Both clocks were set at the start: they go no further back.", past the table "The clock goes no further than 7 hours from its start."
- **The options** are numbers and times, so they stand side by side in one row of the tutor's panel, four at most.
- **The pen** draws on every step but the riddle, Узнай and the box's card, and nothing reads it.
- **The phone**, 390 × 844: the panel is 298 wide and about 226 high, the two clocks one under the other, 88 each, beside the buttons and the table; on an iPad 630 by about 234, the clocks side by side, 180 each. Every statement of the lesson's own is of five lines at most there in the module's Russian and every instruction of two at most, with the room of two kept, so the clocks stay in their place from step to step and the options are in sight after a wrong answer too.

## What this lesson needs that is not there yet

Nothing that a stage waits on: the lesson is built. What is still open concerns Сам alone:

1. **Сам on the lesson's own panel**, a wish: a scene of two clocks that part that begins at the last moment, one face drawn with the time the picture shows and the other to be found, so that a twin need not stand on the dial. It holds nothing up.
2. **Single minutes on the dial**, a wish, the debt row Д121 of `widgets`: with them the dough or the barn clock of the pool could be a twin.
3. **The minutes of an hour from two faces, and two wrong clocks**, the debt row Д128 of `widgets`: with them the harbour, or the red and the blue clock, would give Сам a task of difficulty 2.
4. **A touch in Сам**, the debt row Д360: until `app` widens its rule, a touch on the sheet of a task whose answer is a choice goes to the pen, so the four twins show no buttons on their clock; the answer's buttons work.

## Where it stands

- **`widgets`**: the scenes among the vectors of `cycle`: `clocks-4-riddle`, `clocks-4-key-hour`, `cycle-drift-key` — the Key's, which the kind had already —, `clocks-4-fork`, `clocks-4-back` and `clocks-4-box`, and the four of Сам under the names of their twins; the lesson's walk in the browser is `template/cycle-clocks-4.engines.test.ts`.
- **`modules`**: `lessons/clocks.yaml` of `olympiad-tasks-4`, the class `count-on-the-clock` with grade 4's description and signals, the four tasks of Сам and the Russian.
- **The format, `canvas` and `app`**: nothing new.
- **To look at in the lesson itself**: on a phone the statement of Сам takes seven lines, eight in Russian, so its clock is partly below the fold and the open answer list covers it, as in the younger lessons. The four reasons of "why" stand in sight together in both languages: the sheet grows smaller there.

## The adult's card

- **Today's idea**: when a clock gains or loses time, its mistake grows by the same every hour. First find how many hours have gone since the clock was right, then give each hour its minutes.
- **Draw it**: a table of two columns, the real time on the left, the wrong clock on the right, a line for every hour — "11:00 – 11:00, 12:00 – 12:10, 1:00 – 1:20, 2:00 – 2:30, …".
- **Spot such a task**: a clock gains or loses the same each hour; once it was set right; what does it show, or what is the real time; two clocks move apart.
- **Ask, don't tell**: "How far wrong is it after one hour? And after two?", "How many hours have gone since it was right?", "Is this clock ahead or behind?", "Which line of your table fits?"
- **Mistakes and what to say**: adds the minutes once, 4:10 — "And what about the next hour?"; takes 4 from 11 and gets 7 hours — "Count aloud from 11:00. What comes after 12?"; the clock loses, but the answer is later, 1:30 and not 12:30 — "Is it ahead or behind?"; knows only the wrong clock and takes its hours for real ones — "Which line of the table shows this time?"
- **Please don't**: give the rule "hours times minutes" at once: the table comes first; move the clocks or write the lines for the child; go on to 13:00 and the 24-hour clock.
- **A game, five minutes, no screen**: "My sly clock." The adult picks the minutes it gains each hour: "It was right at 3:00, and at 4:00 it shows 4:07. What does it show at 7:00?" The child says it line by line. Then swap.
- **How to praise**: the way, not the answer — "You first found how many hours have gone."
