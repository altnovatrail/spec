# The interactive lesson «Two wrong clocks», grade 5

A brief and a mockup for an interactive lesson of the course "Olympiad Maths", grade 5: the topic `clocks` of `olympiad-tasks-5`. Its form is that of grade 4's lesson of the topic, [lesson-4-clocks/](../lesson-4-clocks/README.md) — six stages on the sheet, every complex component one panel of a standard widget kind — and so is the rule of lessons: each step is deterministic, the child tapping a button of the widget, a card or an option and the program giving the verdict on the device at once, with no AI, at «Проверить» or, for a single choice, at the tap; the pen draws on every step of work, and no stroke is read. In grade 4 one clock went wrong beside a right one. Here two go wrong at once and there is no right clock to look at: the child asks what one hour does to both, counts the hours by the gap between them, and only then puts each clock right. Where the brief differs from the documents, the documents win until a task changes them.

What a lesson on the sheet is, in any kind, is the decision log's entry on the lesson on the sheet; which marks a tap puts and what a single choice is, the entry on the taps of a lesson's step; what every widget kind must give a lesson, the entry on `widgets`; how a step that expects a state and a fork are judged, the format's text. This brief says what this lesson adds to them, and what is open. Which topic of grade 5 stands on which kind is [the map of the lessons of grade 5](../course/lessons-grade-5.md).

## The files

- `Main.dc.html` — the whole lesson, one component, with its props `device`, `ipad` or `phone`; `lang`, `en`, the default, or `ru`; and `at`, the place in the lesson it opens at: `riddle`, `riddle-picked`, `riddle-hint`, `stages`; `key-1` to `key-5`, each with its `-hint` and `-right`; `key-1-trap`, `key-2-trap`, `key-3-trap`, `key-5-trap`; `key-4-wrong`, one hour too many; `key-5-half`, the time halfway, a wrong pick that is no trap; `fork`, `fork-trap`, `fork-sum`, the two numbers added, `fork-hint`, `fork-right`, `fork-2`, `fork-2-trap`, `fork-2-hint`, `fork-2-right`; `solo`, `solo-wrong`, `solo-right`; `recog`, `recog-one`, one card found, `recog-wrong`, `recog-right`; `box`, `box-wrong`, `box-hint`, `box-why`, `box-trap`, `box-right`, `box-card`; `end`, `end-stages`, `end-adult`. The lesson's words and the interface's labels follow `lang`: the English are the module's, the Russian what the module's translation would give. In the script are the scenes, the steps, each with its words and its check, the judge, the panel laid by the kind's sizes, and the class `Component`.
- Eight boards, each importing `Main` at one place. In Russian on an iPad: `Klyuch-lovushka` (`key-2-trap`), `Razvilka` (`fork-trap`), `Sam` (`solo-wrong`), `Konec-vzroslyy` (`end-adult`); in Russian at 390 × 844: `Phone-klyuch` (`key-5-right`), `Phone-sam` (`solo`); in English on an iPad: `En-klyuch` (`key-4-right`), `En-razvilka` (`fork-right`).
- The panel is the mockup's own drawing by the kind's sizes; the widget's look is `widgets`'. Buttons that take no tap on a step are drawn pale; the built widget leaves them out.
- In the mockup a mouse is both the pen and the finger: a press that stays put over a part that takes a tap now is a tap, anything else a stroke; «нажать за ребёнка» puts a step's taps, wrong or right.
- The mockup draws neither «Пока не знаю» on the riddle nor the ladder's later rungs until they are asked for; `app` gives both.

## The lesson

About 15 minutes, six stages, with a small story: Nils mends old clocks, and now two of them go wrong at once. The technique is `one-minute-together`, "One minute together", «Одна минута вместе», of the module's catalog; other lessons give it too, so no line calls it new. The class is `count-on-the-clock`, the younger grades' ID, with grade 5's own title, description and signals. The title is the lesson's own, "Two wrong clocks", «Двое неверных часов», 19 characters.

One word means one thing to the child: a clock that gains runs ahead, «уходит вперёд», one that loses falls behind, «отстаёт»; the real time is what neither clock shows; the gap is the minutes between the two, "apart", «между ними», as the table's last column says. The clocks are "the first" and "the second", «первые» and «вторые», the kind's own names on the panel; for both together the Russian says «и те и другие», never «оба».

The traps are the topic's mistakes `one-mover-only`, one clock wrong and the other right; `drift-once`, the minutes of one hour for all of them; `hour-as-hundred`, an hour of 100 minutes; and `past-twelve`, 9 − 4 = 5. An option below called a trap turns the chip «Ловушка» on; every other wrong tap gets its words alone.

| Stage | What the child does | How | What is checked | Kind | Evidence |
|---|---|---|---|---|---|
| 1 Загадка | one clock gains 2 minutes each hour, the other loses 1: which friend is right about the gap after 3 hours? | a tap on one of three cards, or «Пока не знаю» | nothing | `cards` | none |
| 2 Ключ | five steps on two wrong clocks and their table: the gap now, the gap of one hour, the number of hours, the hours go by, the real time | a pick in the tutor's panel on steps 1, 2, 3 and 5; the button of the hour on step 4 | step 4 at «Проверить», the others at the pick | `cycle`, clocks that part | none |
| 3 Развилка | tries four numbers on two clocks that both gain; then says why one is taken from the other | two picks in the tutor's panel | each pick | `cycle`, clocks that part | none |
| 4 Сам | four tasks of the topic; the mockup shows the fourth, the hut on the hill | the pen, and a tap for the answer | the answer, by the task's key | `cycle`, the dial, and clocks that part in the second | the tasks' attempts |
| 5 Узнай | which two of four tasks are of today's class, without solving them | taps on two cards | the two at «Проверить» | `cards` | none |
| 6 Шкатулка | the riddle again, with the clocks and the table; then why | the button of the hour, then a pick | the state at «Проверить», the reason at the pick | `cycle`, clocks that part | none |

### Ключ

"Nils sets two more clocks right at 9:00. Each hour the first gains 4 minutes, the second loses 2. In the afternoon they show 4:28 and 3:46. What is the real time?" — «В 9:00 Нильс верно ставит ещё двое часов. За час первые уходят вперёд на 4 минуты, вторые отстают на 2. Днём на них 4:28 и 3:46. Который час на самом деле?» One pair of clocks for the five steps, the scene `key`:

`{"drift": {"face": "numbers", "start": "9:00", "clocks": [{"gains": 4}, {"loses": 2}], "within": 8}, "operations": {"hop": {}}, "goal": {"right-at": {"times": ["4:28", "3:46"]}}}`, its key `[4, 0]`.

The state is the hours gone, `{"hops": 7}`; the table writes a line for each, with "?" in the column of the right time, for that is what the task asks. `within` is 8, one hour past the answer, so the child can go too far and see it. The view of a step plays the hours of the steps before.

| Step | Role | The child | Right | A wrong state or pick and the lesson's answer |
|---|---|---|---|---|
| 1 | Заметить | from 0 hours, picks how far it is from 3:46 to 4:28, among 18, 42, 82 and 102 | 42: "42! From 3:46 to 4:46 is 60 minutes, and 4:28 is 18 earlier." | 82 — the trap `hour-as-hundred`: "82 is 428 take away 346, as if an hour had 100 minutes. It has 60."; 18: "18 is 46 take away 28: so much is missing from a whole hour. Take it from 60."; 102: "From 3:46 to 4:46 is one hour, and 4:28 comes before that." |
| 2 | Проба | from 0 hours, picks how far apart the clocks are after one hour, among 2, 4, 6 and 42 | 6, which plays the first hour: "6! The first goes 4 ahead, the second falls 2 behind. The gap opens from both sides." | 4 — the trap `one-mover-only`: "4 is the first clock alone. The second does not keep time either: it falls behind."; 2: "The first clock alone runs 4 minutes off. The gap cannot be smaller than that."; 42: "42 is what all the hours have brought. Here only one goes by." |
| 3 | Проба | from 1 hour, picks after how many hours the gap is 42, among 5, 6, 7 and 21 | 7: "7! 7 sixes are 42, so 7 hours have gone." | 5 — the trap `past-twelve`: "5 is 9 take away 4. But that brings only 30 minutes."; 6: "6 is the minutes of one hour. How many sixes make 42?"; 21: "21 would do if one hour brought 2 minutes. It brings 6." |
| 4 | Запись | from 1 hour, lets the hours go by until the gap is 42 | 7 hours, the scene's goal `right-at`: "4:28 and 3:46, just as Nils sees them! 7 hours have gone." | 1, the view's own, «Лист пуст»: "Tap «1 h ▶» until the clocks show 4:28 and 3:46."; 5: "They are only 30 apart. Go on."; 6: "They are 36 apart. One hour more."; 8: "They are 48 apart: one hour too many. Tap «◀ 1 h»."; any other: "Look at the last column: it must say 42." |
| 5 | Вывод | from 7 hours, picks the real time, among 3:32, 4:00, 4:07 and 4:24 | 4:00: "4:00! 28 minutes back from 4:28, and 14 on from 3:46: the same time." | 4:24 — the trap `drift-once`: "That takes off 4 minutes, for one hour alone. But 7 hours have gone."; 4:07: "4:07 is just halfway. But the first clock goes wrong twice as fast as the second."; 3:32: "The second clock has lost 14 minutes. So go on from 3:46, not back." |

The two buttons are laid on step 4 alone, and the clocks and the table keep their place. The options of step 3 play no move: the hours played would show the answer before the child has worked it out. The panel stands at 9:00 while the statement tells of the afternoon, so step 1 says it: "On the sheet it is still 9:00." No word of the steps before the last names 4:00: the way from 3:46 to 4:28 through the whole hour would tell the real time, and the 14 and the 28 minutes to it, four steps early, so step 1 goes by 4:46.

### Развилка

"Two more clocks are set right at 8:00. Both gain: each hour the first 11 minutes, the second 3. How far apart are they after 4 hours?" — «Ещё двое часов верно поставили в 8:00. За час первые уходят вперёд на 11 минут, вторые — на 3. На сколько минут они разойдутся за 4 часа?» Two steps on one scene, `fork`, so nothing moves between them:

`{"drift": {"face": "numbers", "start": "8:00", "clocks": [{"gains": 11}, {"gains": 3}], "told": true, "within": 5}, "operations": {"hop": {}, "suppose": {}}, "goal": {"gap": {"hours": 4}}}`, its key 32.

- Step 1, from 0 hours. Each option brings both clocks to 12:00, with the table's lines down to it:
  - 44 — the trap `one-mover-only`, `{"suppose": {"by": 4, "apart": 44}}`: "44 is the first clock alone. But the second runs ahead too, behind the first." The lines before say 8, 16 and 24, so the number supposed is seen not to fit: the widget marks it in its cell;
  - 8 — `drift-once`, no chip, `{"suppose": {"by": 4, "apart": 8}}`: "8 is after one hour alone. Look at the table: the gap grows every hour.";
  - 56 — `reversed-relation`, no chip, `{"suppose": {"by": 4, "apart": 56}}`: "56 comes if you add 11 and 3. You add when one clock gains and one loses. Here both gain.";
  - 32 — right, `{"hop": {"by": 4}}`: "32! In one hour the first gets 8 further ahead: 11 take away 3. 4 hours make 32." It hops and does not suppose, for a supposition never meets a goal.
- Step 2, from 4 hours: "Before, you added 4 and 2. Here 3 is taken from 11. What has changed?" "The second clock falls behind.": "Look at the last line. It is 12:00, and the second clock shows 12:12: it is ahead too."; "Only the first clock goes wrong." — the trap `one-mover-only`: "Then they would be 11 apart after one hour. Line 1 says 8."; "Both run ahead, the second one slower." — right: "Yes! Both go wrong the same way: take away. Opposite ways: add." The options play no move.

### Сам

Four tasks, each the twin of a task of the topic, its statement, options and their order, traps, techniques, leading question, simpler case and leak phrases kept, its answer a slot `choice` mapped by `option_keys` from the proof. No scene has operations: the clocks only stand, as in the task's picture, and the counting is the child's own, with the pen. That is the step up from Ключ.

| Task | Twin of | Difficulty | The scene | Options, in order | Key |
|---|---|---|---|---|---|
| `clocks-cycle-twins-alarm-clocks` | the pool's `clocks-twins-alarm-clocks`: both slow, the real time when they are so far apart | 1 | the dial: "Nell" 7:20, "Finn" 7:20, numbers; 360 minutes later | 11:20, 10:20, 1:20, 3:20, 7:44 | 1:20 |
| `clocks-cycle-tin-and-cork-clock` | the pool's `clocks-tin-and-cork-clock`: one fast and one slow, the hours until they are so far apart | 2 | clocks that part, below | 12, 9, 18, 64, 36 | 9 |
| `clocks-cycle-submarine-both-slow` | the pool's `clocks-submarine-both-slow`: both slow, the real time from two wrong faces | 3 | the dial: "Green" 3:10, "Red" 3:35, face `quarters`; 15 minutes after the red one | 3:50, 3:20, 10:50, 3:35, 3:38 | 3:50 |
| `clocks-cycle-hill-hut-two-slow`, which the mockup shows | the reference task `clocks-hill-hut-two-slow`: when two slow clocks were set right | 4 | the dial: "Wooden" 6:50, "Glass" 6:20, numbers; 580 minutes before the wooden one | 9:10, 7:10, 8:50, 8:30, 8:10 | 9:10 |

The second scene: `{"drift": {"face": "numbers", "start": "8:15", "clocks": [{"gains": 6}, {"loses": 2}], "within": 12}, "goal": {"apart": {"minutes": 72}}}`, its key 9. `within` is 12, so the number of the table's empty lines does not tell the answer; the first clock is the tin one, which the task names first, for the panel's own names are "1st clock" and "2nd clock". On a phone it is 298 by 253.

The keys stand third, second, first and first. The second task alone has clocks that go opposite ways, as Ключ's do; the other three go the same way, as Развилка's do. It must stay, or another of its kind in its place: without it the child never adds the two errors alone.

The three tasks of the pool have passed the gates of help, of the blind answer and of originality. The spares: for the first place the reference task `clocks-tent-lamp-presses`, a long time in minutes: A at 6:45, `hop` of 60 and 5, 200 minutes later, 10:05, its key fourth; for the second the reference task `clocks-grandpa-three-wrong`, the real time from three clocks: "Green" 6:55, "Orange" 7:30, "Purple" 6:50, 15 minutes after the purple one, 7:05, its key second. Neither asks what one hour does to both, so they are taken only if a pool task falls. The reference tasks left out: the baker's clock, of difficulty 3, for its time 8:32 is not in fives; the tin bird, of difficulty 5, for it counts the right angles of the hands, which is no goal of the kind.

### Узнай

Four cards of tasks of `cards`, two of the class, taken together at «Проверить»; a wrong card is ringed and named, and a right one stays:

- "A lorry leaves at 6:00, 50 km in an hour. A car follows at 8:00, 75 km in an hour. When does it catch up?" — "There a car catches up on the road, and no clock goes wrong. It is Towards and after.";
- "The kitchen clock gains 5 minutes each hour, the hall clock loses 3. Both were right at noon. When are they 40 minutes apart?" — the class;
- "Today is Tuesday. Which day of the week will it be in 100 days?" — "There the days go round, week after week. It is The remainder is enough.";
- "Two clocks were set right together. One gains 9 minutes each hour, the other 2. Now they show 5:45 and 5:10. What is the real time?" — the class.

One found: "One is found! One more is like it." Both: "Yes! Two clocks go wrong at once: ask what one hour does to both." Then the signs of the class: two clocks go wrong at once; both were right at one moment; after how many hours are they so far apart?; two wrong faces: what is the real time? "Towards and after", «Навстречу и вдогонку», and "The remainder is enough", «Остаток вместо числа», are the titles of grade 5's lessons of `motion` and `remainders` in their briefs; the lesson's task takes the titles those two lessons have by then.

### Загадка and Шкатулка

"Nils sets two clocks right at 11:00. Each hour the first gains 2 minutes, the second loses 1. How many minutes apart are they after 3 hours?" — «В 11:00 Нильс верно ставит двое часов. За час первые уходят вперёд на 2 минуты, вторые отстают на 1. На сколько минут они разойдутся за 3 часа?»

The Riddle takes the guess on three cards of `cards` with `choose`, one a friend: Ada 6 minutes, Ben 9, Cleo 3; its key is `ben`. 6 lets the first clock alone go wrong, 3 takes the second from it.

Шкатулка, a segment of its own after Узнай, asks it again with the same statement, on `box`: `{"drift": {"face": "numbers", "start": "11:00", "clocks": [{"gains": 2}, {"loses": 1}], "told": true, "within": 7}, "operations": {"hop": {}}, "goal": {"gap": {"hours": 3}}}`, its key 9. Its steps have no role:

1. The child lets the hours go by, to 3 hours, the scene's goal, "9 minutes!". 0, the view's own, «Лист пуст»: "Tap «1 h ▶» until 3 hours have gone."; 1: "One hour has gone: 3 minutes apart. Go on."; 2: "Two hours have gone: 6 minutes apart. One hour more."; 4: "That is one hour too many. Tap «◀ 1 h»."; any other: "Look at the first column: it must say 3."
2. "9 minutes! Why? Tell your grown-up — or choose the reason.", a fork of words alone: "The second catches up 1 minute each hour.": "It falls behind, so the gap grows. Line 1 of the table says 3."; "The first runs ahead 2 minutes each hour." — the trap `one-mover-only`: "That alone makes only 6. The second clock goes wrong too."; "One hour brings 2 and 1: 3 minutes." and "My grown-up knows why already", «Взрослый уже знает почему», right: "That's it! 3 minutes each hour, 3 hours: 9. Always ask what one hour does to both."

Then the card of the technique. In the module it is the catalog's, with no example of the lesson; the mockup shows one, the riddle's two clocks.

## What differs from the map, and the numbers checked

- **Ключ** keeps the map's numbers, its five steps and the answer 4:00. The one hour of step 2 is played by the right pick, not by a step before it: as soon as the hour is played, the table's last column says 6, and the question would be read off. The trap of step 2 is 4, the first clock alone, and not the map's 2: 2 is met with words, for it is smaller than what the first clock does by itself.
- **Развилка** gains 11 and 3 minutes, not the map's 8 and 3: the submarine of Сам loses 3 and 8, and the lesson would have done its first step, 8 − 3 = 5, just before it. The options are made as the map makes them: 44 the first clock alone, 8 one hour, 56 the two added, 32 right. It starts at 8:00, for at 10:00 and at 11:00 two hands lie on each other at the end.
- **Загадка** is 3 hours and 9 minutes, not 10 hours and 30: "10 hours" is a leak phrase of the hut of Сам, and "5 hours" one of the submarine; the lesson would have to say them. For the same reason no line says "5 hours", "6 hours", a leak phrase of the twins' alarm clocks, "9 hours" or "8 minutes each hour", of the tin and the cork clock. It stands on `cards`, for the panel of clocks that part takes no guess.
- **Сам** has two of the map's ideas, the hours and the time until two clocks are so far apart, and leaves out 8:37 less 19 minutes and the minutes a clock gains in an hour: the dial counts in fives, and no goal of the kind asks the second. In their place stand two wrong faces read back, today's Key.
- **Узнай** has the map's two neighbours and two cards of the class.
- No text of the lesson outside Сам holds a key or an English leak phrase of the four tasks or of the spares. The Russian phrases come with the translation of the pool, and the leak check of the lesson reads both.
- Every scene above was given to the kind's own solver and proven to its key. The moves of the picks and steps are legal: Ключ's 7 hours alone, of 0 to 8, meet the goal, Развилка's hop meets its goal and its three suppositions do not, Шкатулка's 3 hours alone meet theirs.
- Every sentence is of 22 words at most, every statement of 110 at most.

## The mechanics, beyond grade 4's lesson

The sheet, the tool bar, «Проверить», the verdicts and their rings, the tutor's panel, the stages' pop-over with «Для взрослого» at its foot, the end and the phone's layout are the younger grades', unchanged. What differs:

- **The widget** is one panel of `cycle` in its mode of clocks that part, with two wrong ones: "1st clock" and "2nd clock", «1-е часы» and «2-е часы»; two buttons, «◀ 1 h» and «1 h ▶», «◀ 1 ч» and «1 ч ▶», which move both at once; and a table with the heads "h", "Right", "1st", "2nd", "Apart", «ч», «Верно», «1-е», «2-е», «Между». Its lines are all there from the start, empty until their hour comes, so the panel keeps its height. In Ключ the column "Right" keeps "?" on every line; in Развилка and Шкатулка it tells the time.
- **The lines of the table take no tap**, and no step asks for one: on a phone a line is under the 24 px a target needs.
- **Hints** show a part by `highlight`, never the answer: Ключ's step 1 no part, step 2 `first` and `second`, step 3 `line-1`, step 4 `on`, step 5 `first`; Развилка's `first` and `second`, then `line-4`; Шкатулка's `on`; the riddle no part. The words are in the mockup's steps.
- **The refusals** are the kind's: before the start "Both clocks were set at the start: they go no further back.", and past the table's last line.
- **The options** are numbers and times, side by side in one row of the tutor's panel, four at most; reasons in words stand one a line.
- **The phone**, 390 × 844: the panel is 298 wide and 226 high, the two clocks one under the other beside the buttons and the table, whose text is of 11 px; on an iPad 630 by 252 in Ключ, 228 in Развилка and 234 in Шкатулка, the clocks side by side. The table's line 7 is what Ключ is about, so the statement must leave room for all of the panel: **a statement of Ключ, Развилка or Шкатулка takes five lines at most on a phone and an instruction one, in Russian too.** One line more, and line 7 goes under the tutor's panel. The texts above are cut to that; a translation that grows them has to be cut again.
- **The tutor's lines** that stand over a row of options take three lines at most on a phone, or the options go under the buttons.

## What this lesson needs that is not there yet

No stage waits on the kind: two wrong clocks, "?" for the right time, the goals `gap` and `right-at` by two faces, and the minutes supposed are in `cycle` by its schema 1.12. What is open concerns Сам:

1. **The colour of a clock on the dial**, a wish: the submarine's clocks are green and red in the task's picture, and the dial gives a clock a name but no colour of its rim. The names "Green" and "Red" hold the task without it.
2. **The names of two clocks that part**, a wish: the panel calls the tin and the cork clock "1st clock" and "2nd clock". Both show 8:15, so nothing is read wrong; the order is the task's own.
3. **Single minutes on the dial**, a wish, the debt row Д121 of `widgets`: with them the baker's clock could be a twin.
4. **The minutes of an hour from two faces, and when both clocks are right again**, the debt row Д128 of `widgets`.

## Where the work falls

- **`widgets`**: the scenes among the vectors of `cycle`, Ключ's, Развилка's and Шкатулка's, as far as they are not there already, the four of Сам under the names of their twins, and the riddle and Узнай among those of `cards`; the lesson's walk in the browser.
- **`modules`**: `lessons/clocks.yaml` of `olympiad-tasks-5`, the class `count-on-the-clock` with grade 5's title, description and signals, the four tasks of Сам and the Russian.
- **The format, `canvas` and `app`**: nothing new.
- **To look at in the lesson itself**: on a phone the hut's statement takes nine lines in English and eleven in Russian, so its clocks are partly below the fold and the open answer list covers them; the sheet scrolls. The four reasons of "why" want the smaller sheet that the younger lessons take there.

## The adult's card

- **Today's idea**: when two clocks go wrong at once, do not look for the one to believe. Ask what one hour does to both: if one gains and one loses, the errors add; if both gain, take one from the other. As often as that number goes into the gap, so many hours have gone. Then put each clock right by itself: both must tell the same time.
- **Draw it**: the gap of one hour, the gap now, then both clocks put right — "1 h: 4 + 2 = 6", "4:28 and 3:46: 42 = 7 × 6, 7 h", "4:28 – 28 min = 4:00", "3:46 + 14 min = 4:00".
- **Spot such a task**: two clocks go wrong at once; both were right at one moment; after how many hours are they so far apart; two wrong faces, and what is the real time.
- **Ask, don't tell**: "What does one hour do to the first clock? And to the second?", "Do they go opposite ways or the same way?", "How many times does that go into the gap?", "Is the first clock ahead or behind? And the second?"
- **Mistakes and what to say**: takes the error of one clock alone, 4 and not 6 — "And what did the second one do meanwhile?"; both gain, but the numbers are added, 14 and not 8 — "Which way does the second one go?"; puts a clock right by the minutes of one hour, 4:24 — "And how many hours have gone?"; takes the middle, 4:07 — "Do they go wrong equally fast?"; takes 3:46 from 4:28 like plain numbers, 82 — "And how long is it from 3:46 to 4:46?"
- **Please don't**: begin by asking which clock is right, for neither is; give the rule "add or take away" at once, before one hour for each clock; write "minus two minutes", or go on to 16:00.
- **A game, five minutes, no screen**: "Hurry and Dawdle." Side by side; at each clap one takes 2 steps forward, the other 1 step back. How many steps apart after 3 claps? Guess, then try. And if both go forward?
- **How to praise**: the way, not the answer — "You asked about both of them at once."
