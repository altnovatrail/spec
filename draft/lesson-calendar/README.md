# The interactive lesson «Days of the week»

A brief of 2026-12-05 for the interactive lesson of the course "Olympiad tasks", grade 1, on the topic `calendar` of `olympiad-tasks-1`, "Days of the week". It follows the lesson of [lesson-patterns/](../lesson-patterns/README.md) in its shape — six stages on the sheet, the reasoning drawn with the pen and read on «Проверить» by a program on the device, a single choice tapped, every complex component one panel of a standard widget kind —, and it stands on the kind `cycle` in two more of its modes: the wheel of the seven days, a peg that hops round it, and a month's page. The kind and its first mode, the dial, are set out in the brief of [lesson-clocks/](../lesson-clocks/README.md); what this lesson adds is said here.

What a lesson on the sheet is, in any kind, is the decision log's entry on the lesson on the sheet; what every widget kind must give a lesson is the entry on `widgets`. This brief says what this lesson needs beyond them, and names each thing the kinds, the reading of marks or the format do not have yet.

## The files

- This README is the brief. The lesson's mockup is made at its lesson's planning, once `widgets` has drawn the wheel and the page of `cycle` from this brief; where either differs from the documents, the documents win.

## The lesson

About 15 minutes, six stages, Pip leading with a small story: Pip keeps a wheel of the seven days on the wall of its room and moves a peg one day on every morning, and its friends' visits, parties and fairs fall some days after today. The words of the lesson are English, the module's language; the interface is Russian, as `app` is. The technique it gives is `draw`, "Draw it": draw the week as a circle of seven and walk round it — once round is a week, back on the same day. The traps are the topic's mistakes — `off-by-one`, `wrong-start`, `stopped-early`, `reversed-relation`, `wrong-part`, `wrong-operation`.

| Stage | What the child does | How | What is checked | Kind | Evidence |
|---|---|---|---|---|---|
| 1 Загадка | on which day Granny Owl's cake is ready: today is Friday, and it is ready 8 days after today | a tap on a day of the wheel, or «Пока не знаю» | nothing | `cycle` | none |
| 2 Ключ | four steps on one wheel, the marks staying from step to step | pen; step 4 taps | each step, on «Проверить» | `cycle` | none |
| 3 Развилка | where to start counting when the sheet is yesterday's, sees each choice played out on the wheel, then circles the day | a tap on an option, then pen | the circle, on «Проверить» | `cycle` | none |
| 4 Сам | three or four tasks of the topic; the brief names "The school play" | pen and taps for the work, a tap for the answer | the answer, by the task's key | `cycle` | the tasks' attempts |
| 5 Узнай | which of three tasks is of today's class, without solving it | a tap on a task | the tap | `cards` | none |
| 6 Шкатулка | back to the riddle: circles today, walks the week round, hops on, circles the day, then chooses why | pen, then a tap | the marks, on «Проверить» | `cycle` | none |

**Ключ**, on "Today is Saturday. Pip's kite party is 10 days after today. On which day of the week is it?" — the wheel of the seven days, Monday at the top and on clockwise, a torn-off sheet "today" by Saturday and the peg on it. The answer is Tuesday: one week round, back on Saturday, and three days more.

| Step | Role | The child | Right | A wrong mark and Pip's answer |
|---|---|---|---|---|
| 1 | Заметь | circles the day where Pip stands today | `sat` | `sun` — the trap `wrong-start`, its role chip turning to «Ловушка»: "Sunday is tomorrow. Where do you stand today?" |
| 2 | Попробуй | walks one week: a hop from day to day until it stands on Saturday again | a hop in each of the seven gaps, no gap left | six hops, `sat-sun` to `thu-fri`: `stopped-early`, "Is that a whole week? Where do you stand now?" |
| 3 | Вывод | circles the day of the party: a week is seven of the ten days, so three more hops | `tue` | `mon` — `off-by-one`: "Do not count Saturday: your first hop lands on Sunday."; `sat`: `stopped-early`, "That is one week. Three days are left."; `wed`: `wrong-start`, "Count from Saturday, not from Sunday." |
| 4 | В тетради | the peg hops: taps «+7» once and «+1» three times, or «+1» ten times | ten hops on | nine: "The party is 10 days after today. Count your hops."; eleven: "One hop too many."; a hop back: "After today is on round the wheel." |

Step 4 is the notebook's drawing: as the peg hops, the widget writes each hop's number out from the wheel beside the gap it crossed — the first lap's 1 to 7 on a ring just outside the days, the second lap's 8, 9, 10 on a ring farther out, so the laps read apart; the numbers count from `today`, so a hop that only reaches today, from a sheet of yesterday, is drawn and not numbered —, and lays under the wheel the strip of the days counted, a cell for each hop with the day's short name and its number, Sun 1 to Tue 10. «+7» lays a whole lap at once, its seven numbers and cells together. It is checked on the widget's state, `{"hops": 10, "chosen": null}`: a step that expects a state, as the lesson of patterns asks; ten taps of «+1» and one of «+7» with three of «+1» reach the same state.

**The other scenes**, all of `cycle`:
- the riddle and Шкатулка: today Friday, the cake ready 8 days after today — the answer Saturday. In the riddle a tap on a day is the guess. In Шкатулка the child circles `fri`, draws a hop in each of the seven gaps, circles `sat`, then taps why: "A week on is Friday again, then one more day" (right), "I count today too" (`off-by-one`), "8 days is one day on" (`wrong-operation`); a wrong circle on `fri`: "That is 7 days. One more.";
- Развилка: "The sheet shows yesterday: Monday. Pip's swim class is 2 days after today. On which day is it?" The sheet "yesterday" by Monday, the peg on it. The fork asks "Where do you start?": "From Monday, 2 days on" (`wrong-start`: the peg hops to Wednesday, the hops numbered, and Pip: "Monday was yesterday. Where do you stand today?"), "Back 2 days from Monday" (`reversed-relation`: the peg hops back to Saturday: "After today is on, not back."), "From today, Tuesday, 2 days on" (the peg hops one to Tuesday and two on to Thursday). After the right one, the child circles `thu`; a wrong circle on `wed`: "Tuesday is today. Hop from there.";
- the task of Сам, `calendar-play-twelve-days`: "Today is Thursday. The school play is 12 days after today. On which day of the week is the play?" — options Monday, Tuesday, Wednesday, Thursday, Saturday, the answer Tuesday; its traps Monday (`off-by-one`), Wednesday (`wrong-start`), Thursday (`stopped-early`), Saturday (`reversed-relation`), each with the task's own text. The scene lays the wheel with today's sheet by Thursday and the peg, so the child may circle, draw hops and hop the peg — nothing of it is checked; the answer is. Beside it, by the module's choice, `calendar-grandpa-two-days-on`, `calendar-shell-tomorrow-sheet` and `calendar-fish-feed-one-row`, the last on a month's page and its number slot asked as a choice of its key and its four trap values, as the decision on the lesson on the sheet asks Сам's tasks;
- Узнай, three cards of tasks of `cards`: "Today is Tuesday. Which day of the week is 9 days after today?" (the class), "Star, moon, moon, star, moon, moon, … What comes next?", "The film starts at 4 o'clock. It lasts 2 hours. When does it end?". The tap on the class shows its signs: the days of the week, a torn-off sheet or a month's page; "today", "yesterday", "tomorrow", "days after", "on which day", "what date".

## The mechanics, beyond the first lesson

The sheet, the tool bar, «Проверить», the verdicts and their rings, Pip's panel, the stages' pop-over, the end and the phone's layout are the first lesson's, and the kind's rules shared with the dial are the brief of `clocks`'. What differs:

- **The widget.** Under the tracing paper, one panel of `cycle` in the mode the wheel: seven day places round a circle, the first at the top and on clockwise, each a pill with the day's short name, a hairline ring through them; a torn-off sheet beside a day where the scene gives one — its date where given, and its tag; Pip's peg, a violet disc of 16 CSS px, inside the ring beside its day, so that a loop round a day holds the day alone; under the wheel its buttons, «−1», «+1» and, where the scene lets a week be hopped at once, «+7», and under them the strip of the days counted. No box of its own for any part.
- **Words come from the scene.** The widget knows no language: each day's name, its short name and a sheet's tag are the scene's, `{"wheel": {"days": [{"id": "mon", "label": "Monday", "short": "Mon"}, …], "today": "sat", "start": "sat", "sheets": [{"at": "sat", "tag": "today"}], "dates": false}, "operations": {"hop": {"week": true}, "choose": {}}, "goal": {"after": {"days": 10}}}`. The days are 7, each ID kebab-case, at most 12 characters; `today`, the day the scene stands on, and `start`, the peg's day, today where left out; a sheet `{"at", "tag", "day"?}`, at most two, the day named and an asked one, as the topic's tasks hold; `dates` true writes on the peg and in the strip the date each hop reaches, from the start's sheet's `day`, for a count of dates on sheets.
- **The parts, with their boxes**: a day by its ID, `"sat"`, labelled with its name and its sheet; the gap between two neighbouring days, `"sat-sun"`, round past the last `"sun-mon"`, its frame centred between them, turned with the ring, at least 12 CSS px along it, across it from the pills' inner edge to 16 px past their outer edge, as the dial's gaps; a sheet, `"sheet-sat"`; the peg, `"peg"`; the buttons `"back"`, `"on"`, `"week"`; the strip's cells, `"count-1"` to `"count-20"`.
- **Moves.** `hop {by}`, the peg round the wheel by whole days, `by` from −20 to 20 but 0 — a button 1 or 7, a fork's option or a handle any —, refused past 20 days from the start either way, `too-far`, the count the topic keeps within; `choose {day}`, a tap on a day, the riddle's guess, as `choose` of the dial. The pen never moves the widget.
- **The state**, `{"hops": 10, "chosen": null}`: the days hopped from the start, signed, and the day chosen; one position is one JSON.
- **The goals**, read off the scene with no search: `after {days}` and `before {days}`, the day some days after or before today counted from `today` wherever the peg starts; the key the day's part, `["tue"]`, the form `cards` has; a state meets it where the peg stands on that day, or, with no hop made, the day chosen is it. `date-after {days}` on sheets with `dates`, a whole number.
- **A month's page**, the mode of `calendar-fish-feed-one-row` and of a third of the topic's tasks: `{"page": {"days": […the seven…], "first": "thu", "length": 31, "marks": {"11": "fish"}, "blots": [17, 18], "ask": null, "askDays": []}}` — the columns headed by the days' short names in their order, a "?" for each of `askDays`, the dates in rows of weeks, a mark's picture on its date, a blot over a date, a "?" on the date `ask` names; the peg on a date where `hop` is played, «+1» on to the next date, «+7» one row down. Its parts: a date by its number, `"18"`, labelled with the date, "blot" or "?"; a column's heading, `"head-thu"`; a week's row, `"week-3"`; the peg and the buttons. Its goals: `weekday {date}`, the key the heading's day, `["fri"]`, and `date-after {from, days}`, `from` a date or `{"day": "sat", "nth": 1}`, a whole number. A strip, a row of up to 14 dates, is a page laid as one row on an iPad and in rows of seven on a phone.
- **The wheel keeps its layout.** From step 1 the panel keeps the room of the buttons and the strip, drawn from step 4 on, so no day moves and no mark has to follow one.
- **How the sheet is read**, the first lesson's rules and those of the lesson of patterns: a loop circles a day or the answer; a hop, an arc from one day to the next, is read as a mark in the gap between them, as on the dial; the expected marks of step 2 are the seven gaps.
- **Motion.** The peg hops along a curve out from the ring, 420 ms eased at both ends; «+7» runs it once round in one motion; with reduced motion it is laid at once.
- **Hints.** «Подсказка» before a verdict gives the step's leading question once and shows a part by `highlight`, never the answer: step 1 `sheet-sat`, "Which sheet says today?"; step 2 `sat-sun`, "Hop from Saturday to the next day. Go on until you are on Saturday again."; step 3 `sun-mon`, "Seven of the ten days are walked. Hop three more."; step 4 `week`, "One tap of +7 walks a whole week."; Развилка `sheet-mon`, "The sheet is yesterday. Which day is today?"; Шкатулка `sheet-fri`, as step 1.
- **The solver's showings**, of the class `solve`, which a child's interface never offers: `show_best_path` rings each day the peg lands on, numbered in turn; `show_answer` rings the day or the date asked. On a page `show_answer` rings the date and its column's heading. In the lesson's segment every class is open; the app gives the child no button for them.
- **The phone**, 390 × 844: the panel 298 wide; the wheel 220 across, its pills 56 by 28 CSS px on a ring of radius 85, each gap's frame about 20 along the ring and at least 12, a sheet 40 by 44 outside its day; the buttons 44 by 36; the strip's cells 28 by 32 in lines of ten. The page: seven columns of 40 by 32 CSS px, the headings 24 high, the whole page 280 wide, each date its target of 40 by 32. On an iPad, at the test host's 640, the wheel 300 across and the page's columns 64 wide.

## What this lesson needs that is not there yet

Each is said here so that the epics that build it plan it; none is decided by this brief.

1. **`cycle`'s wheel**: seven days whose names come from the scene, the sheets with their tags and dates, the peg, `hop {by}` with «+7», the two rings of hop numbers and the strip of the days counted as the notebook's drawing, `choose {day}`; its schema, parts, handles and the panel on an iPad and at 390 CSS px. Its limits: 41 states.
2. **`cycle`'s page and strip**: the month's page with marks, blots, a "?" date and "?" headings, the peg by dates and rows, and the strip laid in rows of seven on a phone.
3. **The kind solver's goals of the topic** — `after`, `before`, `weekday`, `date-after` — read off the scene, and its scene vectors over the topic's 20 tasks. The topic's own solver of `picture-kit`, `calendar`, proves the same of its pictures; the two are held equal by the kind's scene vectors over the topic's reference tasks. All 20 are served: a task in words lays the wheel with the sheet its words name, a task of two sheets lays both and `dates`.
4. **A key that names a part, answering an option of text.** The key `["tue"]` answers the task's option "Tuesday", the day's label: the gate maps it by the task's binding, as `line` maps a part of Pip's box to its option; the format names that mapping beside the one of a key that is a list.
5. **A hop read as a mark in a gap**, as the lesson of `clocks` asks: the bar's rule on a gap's frame turned with the ring, and the link where an arc leaves it.
6. **A walkthrough step that expects a state** and **a lesson of two kinds**, as the lesson of patterns asks.

## Where the work falls

- **`spec`**: the mapping of a key that names a part to a task's option of text, in the format; the hop's vectors with the lesson of `clocks`.
- **`widgets`**: `cycle`'s wheel and page, `hop {by}` and `choose`, the topic's goals and vectors, the trail and the strip, the panel on an iPad and at 390 CSS px, the handles; a release that `modules` pins.
- **`modules`**: `lessons/calendar.yaml`, its scenes of `cycle` and `cards`, three or four tasks of Сам as scenes of `cycle`, `for_adult`.
- **`canvas`**, **`app`**, **`api`**, **`tutor`**: nothing beyond the lessons of patterns and `clocks`.

## The adult's card

- **Today's idea**: the week goes round — seven days on is the same day again; you stand on today, so your first step lands on tomorrow.
- **Draw it**: draw the seven days as a circle, circle today, draw a hop for each day; for more than seven, walk once round and go on.
- **Spot such a task**: days of the week, a torn-off sheet, a month's page; "today", "yesterday", "tomorrow", "days after", "on which day", "what date".
- **Ask, don't tell**: "Which day is today?", "Where does your first hop land?", "Once round — where are you?", "How many days are left?"
- **Mistakes and what to say**: counts today as a day — "Where do you stand? Hop first."; starts from yesterday or tomorrow — "Which day is today?"; stops after a week — "Is that all the days?"; counts back for "after" — "After is later in the week."; reads the next column on a month's page — "Slide your finger straight up."
- **Please don't**: say the days for the child; count on fingers for them; skip the circle for a long count.
- **A game, five minutes, no screen**: seven chairs in a ring, each a day; the child sits on today, the adult says "4 days after today", the child moves a chair a day and says each day aloud; then "9 days after".
- **How to praise**: the way, not the answer — "You walked a whole week and knew you were back."
