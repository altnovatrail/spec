# The interactive lesson «Five times in a month», grade 4

A brief and a mockup for an interactive lesson of the course "Olympiad Maths", grade 4: the topic `calendar` of `olympiad-tasks-4`. It follows grade 3's lesson of the topic, [lesson-3-calendar/](../lesson-3-calendar/README.md), in its shape — six stages on the sheet, every complex component one panel of a standard widget kind — and by the rule of lessons: each step is deterministic, the child tapping parts of the panel or an option and the program drawing the marks and giving the verdict on the device at once, with no AI, at «Проверить» or, for a single choice, at the tap; the pen draws on every step of work, and no stroke is read. Grade 3's lesson took the whole weeks off to walk from one date to another. Here a whole month is asked about, not one date: the child takes four whole weeks off a month and sees that the days left over, the 29th on, alone decide which weekdays come a fifth time — and then goes back from that to the 1st. It is the lesson on the month's page of the kind `cycle`. Where the brief differs from the documents, the documents win until a task changes them.

What a lesson on the sheet is, in any kind, is the decision log's entry on the lesson on the sheet; what every widget kind must give a lesson is the entry on `widgets`; how a step's marks are put and judged is the format's check `marks`. This brief says what this lesson adds to them, and what is open. Which topic of grade 4 stands on which kind is [the map of the lessons of grade 4](../course/lessons-grade-4.md).

## The files

- `Main.dc.html` — the whole lesson, one component, with its props `device`, `ipad` or `phone`; `lang`, `en`, the default, or `ru`; and `at`, the place in the lesson it opens at: `riddle`, `riddle-picked`, `stages`, `key-1` to `key-5`, each with its `-wrong`, `-hint` and `-right`, `key-3-trap`, `key-4-empty`, `key-4-trap`, `fork`, `fork-trap`, `fork-longer`, the month taken for one of 30 days, `fork-hint`, `fork-right`, `solo`, `solo-wrong`, `solo-right`, `recog`, `recog-wrong`, `recog-right`, `box`, `box-wrong`, `box-hint`, `box-ringed`, the dates judged right, `box-2`, `box-2-trap`, `box-2-right`, `box-3`, `box-3-trap`, `box-right`, `box-card`, `end`, `end-stages`, `end-adult`. The lesson's words and the interface's labels follow `lang`: the English are the module's, the Russian what the module's translation would give. In the script are the scenes, the options of steps 1 and 3, the fork's moves, the reasons, each step's check as the module will write it, the states of step 4, the judge of the format's check `marks`, the panel laid by the kind's sizes, and the class `Component`.
- Eight boards, each importing `Main` at one place. In Russian on an iPad: `Klyuch-lovushka` (`key-4-trap`), `Razvilka` (`fork-trap`), `Sam` (`solo-wrong`), `Konec-vzroslyy` (`end-adult`); in Russian at 390 × 844: `Phone-klyuch` (`key-5-right`), `Phone-sam` (`solo`); in English on an iPad: `En-klyuch` (`key-4-right`), `En-razvilka` (`fork-right`).
- In the mockup a mouse is both the pen and the finger: a press that stays put over a part that takes a tap now is a tap, anything else a stroke; «нажать за ребёнка» puts a step's taps, wrong or right.
- The mockup draws neither «Пока не знаю» on the riddle nor the ladder's later rungs until they are asked for; `app` gives both.

## The lesson

About 15 minutes, six stages, with a small story: a page of Tom's calendar is lost, and only the 1st is left. The technique is `whole-parts-off`, "Take the whole turns off", «Убери целые повторы», of the module's catalog; the class is `count-on-the-calendar`, with the signals of grade 4 below. The title is the lesson's own, "Five times in a month", «Пять раз за месяц», 17 characters: "Days of the week", "Dates and days of the week" and "Dates across months" are the younger lessons'. The traps are the topic's mistakes `four-of-each`, `leap-day-forgotten`, `month-length` and `off-by-one`; each option or state below that turns the chip «Ловушка» on is flagged so in the lesson, every other wrong tap gets its words alone.

One word means one thing to the child: whole weeks are what is taken off, a day left over is a date after them, a weekday comes so many times — «целые недели», «остаются», «лишний день», «день недели бывает … раз».

| Stage | What the child does | How | What is checked | Kind | Evidence |
|---|---|---|---|---|---|
| 1 Загадка | a month of 30 days, its 1st a Wednesday: which weekday comes five times? | a tap on a day of the wheel, or «Пока не знаю» | nothing | `cycle` | none |
| 2 Ключ | five steps on one page: the days of four whole weeks, the dates left over, how many weekdays come five times, the 1st put in its place, the other weekday | an option, taps on dates, an option, a tap on a heading that moves the 1st, a tap on a heading | steps 1, 3 and 5 at the tap, steps 2 and 4 at «Проверить» | `cycle` | none |
| 3 Развилка | chooses which weekdays come five times in a leap year's February, and the page shows the month each answer means | a tap on an option in the tutor's panel | the pick | `cycle` | none |
| 4 Сам | four tasks of the topic; the mockup shows the fourth, the library | the 1st put under a weekday and the pen, both for the child's own work, and a tap for the answer | the answer, by the task's key | `cycle` | the tasks' attempts |
| 5 Узнай | which of three tasks is of today's class, without solving it | a tap on a task | the tap | `cards` | none |
| 6 Шкатулка | the riddle's month on a page: rings the dates left over, taps the weekdays, then chooses why | taps, then an option | the first two at «Проверить», the reason at the tap | `cycle` | none |

### Ключ

"A month has 30 days. Monday comes five times in it, and Sunday only four. On which weekday does it begin?" — «В месяце 30 дней. Понедельник бывает в нём пять раз, а воскресенье — только четыре. С какого дня недели он начинается?» One scene for the five steps, so nothing moves between them but the dates the child moves:

`key`: `{"page": {"days": [the seven, Monday first], "first": "fri", "length": 30}, "operations": {"begin": {}}, "goal": {"first": {"five": ["mon"], "four": ["sun"]}}}`, its key `["mon"]`. The 1st under Friday is a trial, and the lesson says so: without dates on the page step 2 would have nothing to ring, and Friday answers nothing.

| Step | Role | The child | Right | A wrong tap or state and the lesson's answer |
|---|---|---|---|---|
| 1 | Заметить | picks how many days there are in four whole weeks: 24, 28, 30 or 35 | "28" | "24": "24 is one day short in each week. How many days has a whole week?"; "30": "30 is the whole month. Four weeks are shorter: count 7 days four times."; "35": "35 days are five whole weeks. No month is so long." |
| 2 | Проба | rings the dates that four whole weeks leave over, neighbours joined into one ring; every date takes the tap | rings on `29` and `30` | a ring on `28`: "28 still belongs to the four whole weeks. Ring only what comes after it."; on `1`: "The month opens with whole weeks. Look for the days left over at its end."; `29` or `30` with no ring: "Is every date after 28 in the ring?"; any other: "Four whole weeks are the dates from 1 to 28. Ring only what comes after them." |
| 3 | Вывод | picks how many weekdays come five times: 0, 1, 2 or 3 | "2" | "0" — the trap `four-of-each`: "Four times each: that is for the 28 days alone. Which weekdays do the 29th and the 30th add to?"; "1": "The 29th adds to one weekday. And the 30th?"; "3" — `month-length`: "Three is for a month of 31 days. How many dates are in your ring?" |
| 4 | Проба | taps a weekday: the 1st goes under it, the dates and the ring follow | the state `{"first": "mon"}`, which meets the scene's goal | the state as the view lays it, `{"first": "fri"}`, the first entry: «Лист пуст», no mistake counted, "The 1st still stands where we tried it. Tap the name of a weekday to move it."; `sun` — the trap `off-by-one`: "Now Monday comes five times, but so does Sunday. It must be only four."; `sat`: "Now it is Sunday that comes five times, and Monday only four."; `tue`: "The 29th has gone past Monday, so Monday has only four dates. Move the 1st back a little."; any other: "Monday has only four dates here. Which weekdays is your ring under?" |
| 5 | Запись | taps the heading of the other weekday that comes five times, a single choice judged at the tap | `head-tue` ringed | `head-mon`: "Monday is the one you know: the 29th stands under it. And the 30th?"; `head-sun`: "Sunday comes only four times here. Which weekday is the 30th under?"; `head-wed` — `month-length`: "Wednesday needs a 31st, and this month has 30 days."; any other: "Find your ring at the foot of the page. Which weekdays are over it?" |

Praise: "Yes! 4 × 7 = 28. In these 28 days every weekday comes exactly four times."; "29 and 30: two days are left over after four whole weeks."; "Yes! The 29th adds to one weekday and the 30th to the next. Those two come five times."; "It fits! Monday has five dates and Sunday only four. The 1st is a Monday."; "Tuesday! The 30th stands under it. The month begins with these two weekdays, and it ends with them."

Steps 1 and 3 are forks told in words alone. Step 2 is `"tap": "loop"`, `"joined": true`, its `tap_on` the thirty dates. The rings are marks on the parts `29` and `30`, so when step 4 moves the 1st they go with their dates; under Sunday the two part, one at the end of a row and one at the start of the next. The view of step 5 plays `{"begin": "mon"}`, and its check expects the two rings and `head-tue`. The 1st tapped back to Friday is the view's own state again and counts no mistake.

### Развилка

"1 February of a leap year is a Friday. Which weekdays come five times that month?" — «1 февраля високосного года — пятница. Какие дни недели будут в этом месяце пять раз?» The scene `fork`: the page of 29 days from Friday, `"operations": {"suppose": {}}`, the goal `{"five-times": {}}`, its key `["fri"]`. The view opens it with `{"suppose": {"length": 28}}` played: four whole weeks, and the 29th pale in a dashed edge. The lesson opens with "Here are four whole weeks, and the 29th is pale. Is it in this month? Try each answer, and the page shows you." Each option is one move:

- "None" — the trap `four-of-each`, which is here `leap-day-forgotten` too, `{"suppose": {"length": 28}}`: "Four of each: that is for 28 days. But how long is February in a leap year?";
- "Friday" — right, `{"suppose": {"length": 29}}`, and the 29th stands like the others: "Yes! A leap year gives February a 29th, and it is the fifth Friday. One day left over, one weekday.";
- "Fri and Sat" — `month-length`, Ключ's two days carried over, `{"suppose": {"length": 30}}`, the 30th in the colour of what does not fit: "That needs a 30th, as a longer month has. Does February ever have one?"

### Сам

Four tasks of the class on `cycle`, each the twin of a task of the topic, its statement, options, traps, techniques, leading question, simpler case and leak phrases kept, its options in the order of the week; two are reference tasks. The keys stand third, fifth, fourth and second, and are four different days:

| Task | Twin of | Difficulty | The scene | Options, in order | Key |
|---|---|---|---|---|---|
| `calendar-cycle-first-strawberries` | `calendar-first-strawberries`, a weekday a year back | 2 | the wheel, the sheet "15 June" beside Saturday; `before` 365 days | Wednesday, Thursday, Friday, Saturday, Sunday | Friday |
| `calendar-cycle-rabbit-fed-at-weekends` | `calendar-rabbit-fed-at-weekends`, the 1st from what comes more often | 4 | a page of 31 days with no 1st, `begin`; `first`, five Sundays and four Saturdays | Monday, Wednesday, Friday, Saturday, Sunday | Sunday |
| `calendar-cycle-bees-fly-out-after-snow` | `calendar-bees-fly-out-after-snow`, of the reference tasks, back over 29 February | 4 | the wheel, the sheet "14 March" beside Wednesday; `before` 67 days | Monday, Wednesday, Friday, Saturday, Sunday | Saturday |
| `calendar-cycle-library-ten-evenings-month`, which the mockup shows | `calendar-library-ten-evenings-month`, of the reference tasks, the 1st from a sum | 5 | a page of 31 days with no 1st, `begin`; `first`, five Thursdays and five Saturdays | Wednesday, Thursday, Friday, Saturday, Sunday | Thursday |

The library's traps are the task's: Friday and Wednesday (`off-by-one`), Saturday (`reversed-relation`), Sunday (`four-of-each`). Its ladder's first rung is the task's leading question, "How many whole weeks are there in every month, and how many days can be left over?"; the second, "Can one weekday come six times? Then how do two weekdays make 10?", and the third, "Put the 1st under a weekday and count the dates of both.", are the mockup's own.

Two things the twins show that their tasks do not. A page is drawn with its length, 31 days, which the rabbit and the library leave to the child; the library's month can have no other, and the rabbit's answer is the same at 29, 30 and 31. And the bees' wheel does not count for the child: how many days go by is the task, so the scene's 67 stands in no text.

Off the lesson, on the handwriting sheet:

- the reference tasks `calendar-letter-box-a-leap-year-back` and `calendar-pumpkin-show-next-year` count 366 days, one more than the wheel goes;
- the reference task `calendar-clay-bowl-over-february` and the pool's like it ask a date past the end of a month, which no goal of the kind gives;
- the band in the square and the puppet theatre, which ask what comes five times, have the words "five times" among their leak phrases, and the lesson cannot be told without them: Развилка and Шкатулка ask that form instead;
- the nut bread, whose key is Thursday as the library's, and the three boats, whose key is Ключ's Monday.

### Узнай

Three cards of tasks of `cards`, the class the second; one tap answers, as in every lesson built, so the map's four cards are not taken:

- "There are fewer than 20 shells. In rows of 4, 3 are left over. In rows of 5, 1 is left over. How many shells?" — "Something is left over there too, but by two rules at once. It is A number in two lists."; its picture is a row of 4, dots and a row of 3, never all the rows, which would show the answer, 11;
- "A month has 31 days, and its 1st is a Tuesday. How many Fridays has it?" — the class: "Yes! A whole month, and how many times a weekday comes in it.";
- "A clock gains 4 minutes each hour. It was right at 9:00. What does it show at 2:00?" — "That one goes by hours and minutes, not by days. It is Clocks that go wrong."

The map's neighbour, a cycle other than the week, is grade 3's lesson and its card there; grade 4's lesson on `remainders` has two leftovers, so the card has them. The two names are the titles in the briefs of `remainders` and `clocks` of grade 4, «Число в двух списках» and «Неверные часы»: whoever builds the lesson reads them again in `lessons/*.yaml`. The tap on the class shows its signs: a whole month, not one date; a weekday comes five times, or only four; on which weekday a month begins; a weekday months or a year away, a leap year.

### Загадка and Шкатулка

"A month has 30 days, and its 1st is a Wednesday. Which weekdays come five times in it?" — «В месяце 30 дней, и его 1-е число — среда. Какие дни недели будут в нём пять раз?»

- **Загадка** lays the wheel of days, `riddle`: `{"wheel": {"days": [the seven], "today": "wed", "start": "wed", "sheets": [{"at": "wed", "tag": "the 1st"}]}, "operations": {"choose": {}}}`, with no goal. The child taps one weekday, and nothing is judged. The page would show the answer as soon as its dates stand, and it plays no tap that chooses, so a guess could not be kept on it.
- **Шкатулка**, a segment of its own after Узнай, lays the page, `box`: `{"page": {"days": [the seven], "first": "wed", "length": 30}, "goal": {"five-times": {}}}`, its key `["thu", "wed"]`, opened by "The riddle's month again, and its page is found! Take the whole weeks off. Which dates are left over?" The lesson's file cannot name the riddle's guess, so Шкатулка neither recalls it nor tags its day.
  1. The rings on `29` and `30`, joined, at «Проверить»: "29 and 30: the four whole weeks are gone, and two days are left over."; a ring on `28`: "28 is the last day of the fourth week. Ring only what comes after it."; one of the two missing: "Is every date after four whole weeks in the ring?"; any other: "Take off four whole weeks: how many days is that? Ring only what comes after."
  2. The headings `head-wed` and `head-thu`, joined, at «Проверить», the two dates expected again: "Wednesday and Thursday! Each has five dates, and the others have four."; `head-fri` — the trap `month-length`: "Friday needs a 31st, and this month has 30 days."; one of the two missing: "Two days are left over. Is the weekday of each in a ring?"; any other: "Only the weekdays over your ring come a fifth time. Count the dates under the others."
  3. Why, a fork of four in words, in this order but for the grown-up's, which is last; the right reason is not the first, the only one a phone shows at once: "A month is four weeks, and it begins with these two." — the trap `four-of-each`: "Four weeks alone give every weekday four times. Where does the fifth come from?"; "Four weeks give four of each. The two days left over give two of them a fifth." and "My grown-up knows why already", «Взрослый уже знает почему», right: "That's it! Whole weeks give the same to all. Only the days left over choose who comes a fifth time."; "30 days are five whole weeks.": "Five whole weeks are 35 days, and then every weekday comes five times."

Then the card of the technique, on this last step alone the button «Положить в шкатулку». In the module the card is the catalog's; the mockup shows the riddle's month as its example.

## The numbers, checked

- Ключ and Загадка keep the map's numbers whole. Развилка keeps its month, the 1st a Friday, and its trap, but not its question: "how many Fridays" is answered by counting a column of the page, and a child who thinks of the days left over and one who does not would tap alike. "Which weekdays come five times" is the lesson's question, and its three answers are the three lengths, 28, 29 and 30.
- Ключ's fifth step asks the weekday of the 30th by what it does, "the other weekday that comes five times", so that the child looks from the ring up to the heading and does not read the next name after Monday.
- No task or reference task of the topic has five Mondays with four Sundays, a month of 30 days from a Wednesday, or a February from a Friday.
- Every scene above was given to the kind's own solver as it stands and proven to its key; each move of Развилка is legal from 28 days, and of the seven places of the 1st only Monday meets Ключ's goal. The bees' and the strawberries' days were counted by a calendar of real years too, 2012 and 2001–2002.
- No text of the lesson outside Сам's own tasks writes an English leak phrase of theirs — "on Friday", "was a Friday", "on a Sunday", "begins on Sunday", "on Saturday", "on a Thursday", "began on Thursday" and the others —: a date "is a Friday", a month has its 1st, and a wrong place is told by what comes five times. The Russian phrases come with the pool's translation; the mockup writes no weekday after «в» or «с».
- Every sentence is of 20 words at most, every statement of 90 at most, every number under 1000.

## The mechanics, beyond grade 3's lesson

The sheet, the tool bar, «Проверить», the verdicts and their rings, the tutor's panel, the stages' pop-over with «Для взрослого» at its foot, the end and the phone's layout are the younger grades', unchanged. What differs:

- **The page the child sets.** Its seven headings are buttons' plates; a tap on a heading or on the cell under it puts the 1st there, and the dates follow at once. The page keeps six rows of cells wherever the 1st goes, so the panel never grows or shrinks. In Сам it opens empty.
- **The parts**, by the kind's names, on which the marks are put: a date `"29"`, a heading `"head-tue"`. Where a step expects marks, the heading takes the step's ring and the 1st stays.
- **Hints** show a part by `highlight`, never the answer: the riddle `sheet-wed`, "After how many days does Wednesday come again?"; Ключ's steps `1`, `28`, `29` with `30`, `head-mon` with `head-sun`, `30`; Развилка `29`, "How long is February? And what does a leap year add to it?"; Шкатулка's `28`, then `29` with `30`. The words are in the mockup's steps.
- **Options in one row.** The picks of Ключ and of Развилка are of 12 characters at most, which `app` stands side by side, so a phone shows them all with the page.
- **The phone**, 390 × 844: the page is 280 wide in a panel of 298, 232 high in Ключ and in Сам and 244 in Развилка and Шкатулка, where the kind keeps room under it; a date is 40 by 32, a heading 36 by 22 on its plate, and the tap that puts the 1st 36 by 56. Every statement of the lesson's own is of four lines at most and every instruction of two, in both languages, so the panel stays in its place from step to step, and the sixth row, where the 30th goes under step 4's trap, is in sight.
- **A date's ending in Russian**, «30-е», keeps to its number at the end of a line: the translation puts a word joiner after the hyphen.

## What this lesson needs that is not there yet

- **Nothing of the kind `cycle`** for the Riddle, the Key, the Fork and the Box: the 1st laid by a tap beside a trial `first`, a month supposed of another length, and the goals `first` and `five-times` are built. Of the scenes, Ключ's is the vector `cycle-month-key-dates` and Шкатулка's `cycle-month-riddle`; `cycle-month-fork` has Развилка's page with the goal `how-many`, so a vector with the goal `five-times` is to be added beside it, and so are the riddle's wheel with its sheet "the 1st" and the four of Сам, under the names of their twins.
- **Wishes for Сам alone, which do not hold the lesson**: a wheel that goes to 366 days, for a year with 29 February in it; a goal of the date so many days on past the end of a month; a page whose rows do not tell its length.
- **Touches in Сам**, the debt row Д360: until `app` widens its rule to `cycle`, the child cannot put the 1st on the rabbit's and the library's pages, and hops no peg; the page then stands as an empty grid for the pen, and the answer's buttons work.

## Where the work falls

- **`widgets`**: the vectors named above and the lesson's walk in the browser — in it, the rings on `29` and `30` going with their dates as the 1st moves.
- **`modules`**: `lessons/calendar.yaml` of `olympiad-tasks-4`, the class `count-on-the-calendar` with grade 4's signals, the four tasks of Сам and the Russian.
- **The format, `canvas` and `app`**: nothing new; `app` alone for the touches in Сам.
- **To look at in the lesson itself**: on a phone the chip «Ловушка» of Развилка's trap moves the options down about 30 px, as in the younger lessons; the four reasons of "why" do not all fit in the tutor's panel; the library's statement takes six lines in Russian, so the last row of its page is under the fold and the open answer list covers the page.

## The adult's card

- **Today's idea**: every month has four whole weeks, 28 days, and in them each weekday comes exactly four times. Only the weekdays of the 29th, the 30th and the 31st come a fifth time. They are the weekdays of the 1st, the 2nd and the 3rd. So the 1st and the length of the month are enough, and no calendar is needed. February has no day left over, and in a leap year it has one.
- **Draw it**: seven boxes in a row are the weekdays, with a 4 under each, the four whole weeks; then a dot for each day left over, on from the 1st: whoever has a dot comes five times — "Mon 4 + 1 · Tue 4 + 1 · Wed 4 · Thu 4 …".
- **Spot such a task**, the class's signals: a whole month, not one date; a weekday comes five times, or only four; on which weekday a month begins; a weekday months or a year away, a leap year.
- **Ask, don't tell**: "How many days are in four whole weeks?", "How many days are left in this month?", "Which weekdays do the 29th and the 30th fall under?", "Where would the 1st stand to make that happen?"
- **Mistakes and what to say**: thinks that every weekday comes four times — "How many days are four weeks? And the month?"; forgets 29 February — "Which year is it? How long is February?"; takes two days left over for any month — "How long is this month?"; counts whole weeks as days left over — "Does a whole week change anything?"; puts the 1st a day early or late — "Who comes five times now? And who must not?"
- **Please don't**: bring out a calendar before the child has tried; say how long the month is, let the child remember it on the knuckles; write out every date where the days left over are enough.
- **A game, five minutes, no screen**: guess the month. One secretly picks a length, 28 to 31 days, and a weekday for the 1st, and names only the weekdays that come five times. The other finds the length and the 1st. Then swap. If no weekday comes five times, it is 28 days, and nobody can tell the 1st.
- **How to praise**: the way, not the answer — "You look only at the days left over, so there was no need to write the whole month."
