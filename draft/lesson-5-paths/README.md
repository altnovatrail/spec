# The interactive lesson «Every line has two ends»

A brief with its mockup for the interactive lesson of the course "Olympiad Maths", grade 5, on the topic `paths` of `olympiad-tasks-5`, "Dots and lines". It takes its shell from the grade-4 lesson of the topic, [lesson-4-paths/](../lesson-4-paths/README.md); the map of grade 5's lessons, [course/lessons-grade-5.md](../course/lessons-grade-5.md), gives its step. Grade 4 asked at which points a stroke starts; here the child counts all the lines at once, from how many meet at each point. By the rule of lessons each step is deterministic: the child taps points or picks an option, and the program gives the verdict on the device at once, with no AI; the pen draws on every step, and nothing reads it. Where it differs from the documents, the documents win until a task changes them.

What a lesson on the sheet is, the taps of a step and how it is judged are the format's; what `dots` is — its ring of points, parts, moves, goals and panel — is `widgets`' own architecture. `lessons/paths.yaml` of `olympiad-tasks-5` is built from this brief.

## The files

- `Main.dc.html` — the whole lesson, one component, with its props `device`, `ipad` or `phone`; `lang`, `en` by default or `ru`; and `at`, the place in the lesson it opens at: `riddle`, `riddle-picked`, `riddle-hint`, `stages`; `key-1` and `key-2`, each with `-wrong`, `-over`, `-hint` and `-right`; `key-3` and `key-5`, each with `-trap`, `-wrong`, `-hint` and `-right`; `key-4` with `-drawing`, `-wrong`, `-last`, `-other`, `-hint` and `-right`; `fork`, `fork-hint`, `fork-trap`, `fork-over`, `fork-right`; `fork-2` with `-trap`, `-wrong`, `-hint` and `-right`; `solo`, `solo-wrong`, `solo-right`; `recog`, `recog-wrong`, `recog-over`, `recog-hint`, `recog-right`; `box`, `box-wrong`, `box-trap`, `box-hint`, `box-1-right`, `box-2`, `box-2-hint`, `box-2-wrong`, `box-right`, `box-why-wrong`, `box-why-right`, `box-card`; `end`, `end-stages`, `end-adult`. Its template is in `<x-dc>`; the scenes, the words in both languages, the judge and the class `Component` are in the script after it.
- Eight boards, each importing `Main` at one place: in Russian `Klyuch-lovushka` (`key-3-trap`), `Razvilka` (`fork-trap`), `Sam` (`solo-wrong`) and `Konec-vzroslyy` (`end-adult`) on an iPad, `Phone-klyuch` (`key-4-wrong`) and `Phone-sam` (`solo-wrong`) at 390 × 844; in English `En-klyuch-lovushka` (`key-5-trap`) and `En-razvilka` (`fork-2-trap`).
- **The two languages.** `en` is the module's source with `app`'s English labels; `ru` is the lesson as the module's translation would give it, with `app`'s Russian labels. The title is "Every line has two ends", «У линии два конца». In both languages a handshake is a line, a child is a circle, and a line has ends, «концы», never halves. The points' letters are Latin in both, as the widget draws them, so the Russian says «у B», never «в B». The task of Сам is the pool's in English; its Russian is the mockup's own until the topic's `paths.ru.json` is written.
- The panel is the mockup's own drawing of `dots`, at the kind's sizes. «нажать за ребёнка» makes a step's taps, wrong or right; a mouse is both pen and finger. The mockup's own notes, «макет · …», stay Russian. It draws neither «Пока не знаю» on the riddle nor the chip «Ловушка» over a step with no role; `app` gives both.

## The lesson

About 15 minutes, six stages, with one small story throughout: children who meet and shake hands. The lesson's idea is the map's: add up how many lines meet at each point, and each line is counted at both its ends, so the lines are half the sum, and a sum that is odd can never be. The technique is `halve-the-pairs`, "Halve the pairs", «Раздели пары пополам», with the catalogue's text. The traps are the topic's mistakes: `pairs-not-halved` and `odd-for-even`. The class is `follow-the-way`, which keeps its ID and takes grade 5's own title, "Tasks on dots and lines", «Точки и линии».

| Stage | What the child does | How | What is checked | Kind | Evidence |
|---|---|---|---|---|---|
| 1 Загадка | guesses how many handshakes three friends make | a tap on a number, or «Пока не знаю» | nothing | `dots`, a ring of points | none |
| 2 Ключ | five steps on five children: the sum of their numbers, where one line is counted, half the sum, the lines drawn, and five numbers that can never be | steps 1, 2, 3 and 5 an option in the tutor's panel; step 4 taps from circle to circle | step 4 at «Проверить», the others at the tap | `dots`, the move `link` | none |
| 3 Развилка | seven children with 3 handshakes each: can it be; then eight: how many handshakes | options in the tutor's panel, each played as its lines | each at its tap | `dots`, the move `suppose` | none |
| 4 Сам | four tasks of the topic; the mockup shows the fourth, the robots | the pen for the child's own work, a tap for the answer | the answer, by the task's key | `dots`, a ring of points | the tasks' attempts |
| 5 Узнай | which of four tasks is of today's class, without solving it | a tap on a card | the tap | `cards` | none |
| 6 Шкатулка | the riddle again: counts the ends, draws the lines, says why the sum is halved | an option, taps from circle to circle, an option | the drawing at «Проверить», the options at the tap | `dots`, the move `link` | none |

**A scene of a ring.** `degrees` gives each point of the ring how many lines it is to have; the points are named A, B, C and on round an oval. A point is the part `point:<name>`; a line, `seg:<name>-<name>`, is no part to tap or to highlight; a number of the row of options is `box-<n>`. With `link` a tap on a point chooses it, a tap on a second one draws the line between them or takes it off, a second tap on the chosen one lets it go; and each point writes how many of its lines it has, "1 of 3". Without a move that draws it writes its number alone. The state is the lines drawn, in the order of the letters. The kind has no buttons of its own here and refuses nothing: two points have one line at most, and a line too many only shows in the words "4 of 3".

**Ключ**, on "Five children met. Some of them shook hands, but no pair twice. A had 4 handshakes, B and C had 3 each, D and E had 2 each. How many handshakes were there?" Three scenes:

- step 1, `{"degrees": [4, 3, 3, 2, 2], "goal": {"lines": {}}}`, its key 7: no move, so the circles show the five numbers alone, as they are added;
- steps 2 to 4, `{"degrees": [4, 3, 3, 2, 2], "operations": {"link": {}}, "goal": {"possible": {}}}`, its key 7; the view of each lays one line, `{"link": ["B", "D"]}`;
- step 5, `{"degrees": [4, 3, 3, 2, 1], "operations": {"link": {}}, "goal": {"possible": {}}}`, its key `unreachable`, on a statement of its own: "Another five met, and again no pair shook hands twice. A had 4 handshakes, B and C had 3 each, D had 2, and E had 1. Can that be?"

| Step | Role | The child | Right | A wrong pick or state and the lesson's answer |
|---|---|---|---|---|
| 1 | Заметить | "A circle is a child, with their number of handshakes beside it. Add up all five." — an option of three, 12, 14 and 20 | 14 | 12: "Two of the children have a 2, D and E. Are both in your sum?"; 20: "20 is 5 × 4. But only A has a 4: add the numbers beside the circles." |
| 2 | Проба | "The line B–D is one handshake. In how many of the numbers is it counted?" — In one, In all five, In two | In two | In one: "One of the two counted it. And the other? A handshake takes two."; In all five: "A, C and E still have 0: this line does not come to them." |
| 3 | Вывод | "The sum of the five numbers is 14. So how many handshakes were there?" — 7, 10 and 14 | 7 | 14 — the trap `pairs-not-halved`: "14 counts the line from B to D twice, at B and at D. The others too."; 10: "10 lines join each child to all the others. But D and E had only 2." |
| 4 | Запись | "But can there be such a meeting? Draw the other lines: tap one circle, then another. Each child needs their number."; judged at «Проверить» | the lines A–B, A–C, A–D, A–E, B–C, B–D and C–E | the view's own state: «Лист пуст», "One line is there already. Tap A, then another circle: a line joins them."; the four lines of A with B–D: "A has all 4 lines. Now look at C: how many does it still need?"; the right lines without any one of them, seven states: "Just one line is missing. Which two circles still need one?"; the other right drawing, below; any other: "Not every number is right yet. To take a line off, tap both its ends again." |
| 5 | Вывод | "Now E has 1, not 2. Add up the numbers first. Can that be?" — Yes, 6 lines; Yes, 7 lines; No, never | No, never | 6 — the trap `odd-for-even`: "6 lines have 12 ends. But the sum is 13: one end is left over."; 7: "7 lines have 14 ends. But the sum is only 13: one end is missing." |

The words of «Верно» and of the right option: step 1 "4 + 3 + 3 + 2 + 2 = 14. So they counted 14. But 14 of what?"; step 2 "B counted it, and D counted it too. A line has two ends, so it is in the sum twice."; step 3 "7! Each line is in the 14 twice, once at each end: take half."; step 4 "7 lines, and every number is right. So there can be such a meeting!"; step 5 "13 is odd. But every line brings 2 ends, so the sum must be even."

- **Why B–D is drawn already.** The numbers 4, 3, 3, 2 and 2 have exactly two drawings, by a trial of every set of lines, and a step's check takes one state. The line B–D stands in only one of the two, and step 2 needs a line to count in any case, so the view lays it. A child who takes it off and finds the other drawing, A–B, A–C, A–D, A–E, B–C, B–E and C–D, is told the truth: "Every number is right this way too! But in this step the line from B to D stays. Take off B–E and C–D, then draw B–D and C–E."
- **Step 2 is an option and not two rings**, as the map had it: a ring stays on its point to the end of the stage, by the point's name, so B and D would stay ringed on step 5, among five other children who have no line at all.
- **The state's goal** is `possible` of the scene: the seven lines give each point its number, and so do the three of Шкатулка.

**Развилка**, two steps, each a fork of three in the tutor's panel; the widget draws the lines an option supposes in violet, and a number they do not meet in red.

- "Seven children want to shake hands, each with exactly 3 of the others, and no pair twice. Can they do it?" — `{"degrees": [3, 3, 3, 3, 3, 3, 3], "operations": {"link": {}, "suppose": {}}, "goal": {"possible": {}}}`, its key `unreachable`:
  - Yes, there are enough — the trap `odd-for-even`, the lines A–B, B–C, C–D, D–E, E–F, F–G, A–G, A–D, B–E and C–F: "10 lines, and six children have their 3. But G has only 2, and nobody else is free. Count the ends first.";
  - No, never (right), no move: "Right! 7 × 3 = 21 ends, an odd number. A line takes two ends, so one is always left over.";
  - Yes, 21 lines — the trap `pairs-not-halved`, all 21 lines of seven points: "With 21 lines each child is joined to all 6 others: 6 each, not 3. 21 is the number of ends they need."
- "An eighth child comes along. Now each of the 8 wants to shake hands with exactly 3 of the others, and no pair twice. How many handshakes will there be?" — the same with eight threes, its key 12:
  - 12 (right), the ring's eight sides with A–E, B–F, C–G and D–H: "8 × 3 = 24 ends, and half of 24 is 12 lines. Here is one way to draw them.";
  - 24 — the trap `pairs-not-halved`, every line of eight points but those four: "24 is the number of ends. With 24 lines each child has 6, not 3.";
  - It can't be, no move: "3 is odd, but 8 × 3 = 24 is even: you can take half of it."

**Загадка and Шкатулка**: "Three friends meet. Each of them shakes hands with both of the others. How many handshakes are there?" In Загадка the scene is `{"degrees": [2, 2, 2], "box": [2, 3, 6], "operations": {"choose": {}}, "goal": {"lines": {}}}`, its key 3; the tap is kept, and nothing is judged. Шкатулка is a scene of its own on all its steps, `{"degrees": [2, 2, 2], "operations": {"link": {}}, "goal": {"possible": {}}}`, its key 3, with no row, so that the ring stands still from step to step:

- step 1 asks for the number again, a fork of three: 2, "2 is the number of just one friend. Count the ends at all three."; 3 (right), "2 + 2 + 2 = 6 ends, and half of 6 is 3."; 6, the trap `pairs-not-halved`, "6 counts every handshake twice, once for each of the two friends.";
- step 2 draws the three lines, judged at «Проверить»: "3 lines, and each friend has 2. 6 ends, 3 handshakes!"; one line, three states: "That is one handshake. Which friend has none yet?"; two lines, three states: "Two of the friends still have only 1. Join them."; none: «Лист пуст», "Tap A, then another circle: a line joins them."; `otherwise`, which no state reaches, "Each friend needs 2 lines. Tap one circle, then another.";
- then why, a fork of four, the sheet's blue line now "Choose the reason.", on "Why 3, and not 6? Tell your grown-up — or choose the reason.": "Three friends make three handshakes." — "Four friends, each with each, make 6 handshakes, not 4. Friends and handshakes are not the same number."; "Every handshake is counted at both its ends, so take half." (right) — "That’s it: every line has two ends."; "Each friend shook 2 hands, and 2 + 2 + 2 is the answer." — "That sum is 6. But count the lines: there are only 3."; "My grown-up knows why already", right as the second.

**Сам**, four tasks of `tasks/`, each the twin of a task of the topic, `paths-dots-<slug>`, with its statement, options, traps and help kept, its answer a `choice` of the same five options in the same order. The scene holds what the task tells; it plays no move. All four are of the topic's pool and have passed its three gates:

| Place | Task of the pool | What it asks | The twin's scene | Key |
|---|---|---|---|---|
| 1, difficulty 1 | `paths-globe-of-sticks-and-clay` | 12 balls with 4 sticks in each: how many sticks | `degrees`, twelve fours, `{"lines": {}}` | 24, the fourth |
| 2, difficulty 3 | `paths-airline-with-a-big-airport` | 11 airports, one joined to all the others, four with 3 lines and six with 4: how many lines | `degrees` 10, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, `{"lines": {}}` | 23, the second |
| 3, difficulty 3 | `paths-shining-star-of-glass-tubes` | a star of 11 dots and 20 lines: how few tubes cover it, no line twice | `points` and `lines`, the task's own figure with its places doubled, `{"strokes": {}}` | 3, the third |
| 4, difficulty 4 | `paths-cables-of-the-eighth-robot` | eight robots, seven numbers told, two robots with one cable at most: the last number | `degrees` 7, 7, 7, 5, 3, 6, 4 and "?", `{"wanted": {"lines": 22}}` | 5, the fifth |

- The kind holds the fourth as it stands. The first two are rings of 12 and 11 points, and it takes 9; the star has 11 points and 20 lines, and it takes 9 and 14. With those bounds alone raised its solver gives the four keys above.
- The star asks for today's thought at the ends of a tube: a tube ends at two dots, so six dots where an odd number of lines meet take three tubes. If its figure is not opened, its place goes to the topic's reference `paths-mole-rooms-and-tunnels`, a ring of 14 rooms with 3 tunnels each, key 21, the fourth, which then stands second. It is not taken first, since it asks the very thing the globe asks, and the simpler case in its help is eight children with 3 ribbon ends each, the second step of Развилка again.
- In place 4 the sum alone leaves 1, 3 and 5 of the five options, and only 5 can be drawn, by a trial of every number from 0 to 7. The scene has to be told the 22 lines, which the task does not tell; the panel writes the count nowhere, so nothing is given away.
- The right answers stand fourth, second, third and fifth. The last of the five is right once alone, in place 4: no other task of difficulty 4 is one the kind can hold.
- The mockup shows the fourth. A wrong answer gets `app`'s «Пока нет» and «Убран ответ» over the option struck out, the trap's words and the ladder's next rung: the task's leading question, its simpler case of four penguins, then a rung of the mockup's own.

**Узнай**, four cards of `cards`, two by two, words alone, one tap; two of them are of the class, and either is right:

- "Six teams play each other once. A win gives 3 points, a draw 1 to each team. All together they have 43. How many draws were there?" — "There you count points, not lines. It is “Points of all the teams”.";
- "From each of 9 villages 4 roads lead to other villages. How many roads are there?" — the class;
- "Six friends choose a captain and a helper. In how many ways can they do it?" — "There you count ways to choose, and nothing is joined. It is “Place by place”.";
- "Eleven children want to play chess, each with exactly 3 of the others. Can they?" — the class.

Right: "Yes! Each one has its number, and two share every line: add up, then look for half. One more task here is like it." The tap on the class shows its signs: things are joined in pairs, and each has its number; how many lines, roads or handshakes are there?; can there be such a company?; a net or a map: the least that is enough — the last because the class serves the topic's nets and maps too.

**Where it leaves the map.** The children shake hands and do not "know" one another: a handshake takes two by itself, while a child may know somebody who does not know them, and the statement would need one more sentence. All the map's numbers are kept. Step 2 of Ключ asks in how many numbers a line is counted, in place of picking its two ends. In Сам the size of a company is left out, since a ring draws one company and the options are five; and so is "how many know 3 where the others know 2", which asks for a number of points, no goal of the kind, and which no task of the pool asks. The star's strokes stand in their place.

## The mechanics, beyond the grade 4 lesson

The sheet, the tool bar, «Проверить», the verdicts, the tutor's panel, the stages' pop-over with «Для взрослого» at its foot, the end and the phone's layout are the grade 4 lesson's, unchanged. What differs:

- **Who takes a tap.** The riddle, step 4 of Ключ and step 2 of Шкатулка wait on a move of the widget; every other step is picked in the tutor's panel, and no point takes a tap there. No step of this lesson has marks, so no ring stands on the panel.
- **What is drawn.** A line the child draws is blue and thick, and the point chosen for the next line is filled blue; the lines of an option of Развилка are violet, so they are never taken for the child's. There is no button to undo: a line goes when both its ends are tapped again, and the words of step 4 say so.
- **The pen** draws on every step of Ключ, Развилка, Сам and Шкатулка, and nothing reads it; it is off on Загадка, Узнай and the card of the box.
- **Hints.** «Подсказка» gives the step's leading question once and shows a point by `highlight`, never the answer: the riddle B and C, "Two friends shake hands. Is that one handshake or two?"; step 1 of Ключ C, "Go round the ring from A: 4, then 3 more, then 3 more …"; step 2 B, "Run a finger along the line. Which circles does it touch?"; step 3 B and D, "The line from B to D is counted at B and at D. How often is it in the 14?"; step 4 A, "Start with A: it needs 4 lines, and there are just 4 other children."; step 5 E, "Add up the five numbers. Can you take half of the sum?"; Развилка A, "Each of the 7 needs 3 ends of lines. How many ends is that? Can you take half?", then A, "8 children need 3 ends each. How many ends is that? And how many ends has one line?"; Узнай, "Look for things joined in pairs, where you know how many each one has."; Шкатулка A, "2 at A, 2 at B and 2 at C. How often is each handshake in this sum?", then A, "Join A with both of the others. Who still needs a line?" The tag of a hint stands towards the middle of the ring, clear of the numbers outside it.
- **The panel's height**, by the kind's own layout at 298 wide on a phone and 630 on an iPad: the riddle 232 and 370; Ключ 217 and 354 on step 1, 225 and 363 after it, the ring in one place on all five; Развилка 232 and 376, then 234 and 383; Шкатулка 195 and 312; the rings of Сам to 234 and 383, the star 232 and 424.
- **The phone**, 390 × 844: the sheet 306 wide beside the tool bar. A point is drawn 22 across and takes a tap within 44. The three options of a step stand side by side, and the words of Ключ are kept to two rows, in both languages, so that the ring and the options stay in sight together. A verdict, a hint or the words of an option take the place of the step's opening words; the reasons of Шкатулка scroll.

## What this lesson needs that is not there yet

- **`widgets`, for the lesson's own steps**: nothing. `dots` reads and solves every scene of the riddle, Ключ, Развилка and Шкатулка as it stands.
- **`widgets`, for Сам**: two bounds, without which three of the four twins cannot be laid. A ring of up to 12 points where no line is played — 14 if the mole takes the star's place —, with the names after I, while a ring that plays `link` keeps to 9 and its targets of 24 and more; the number at a point may then be 10, and the line of the sum under the ring, "4 + 4 + 4 …" of twelve numbers, is wider than a phone and wants to be written "12 × 4 = 48". And a figure of the goal `strokes` of up to 11 points and 20 lines where nothing is drawn or supposed; the rule that no line passes too near a point holds for the star.
- **A goal for the last number with the count of lines not told**, a wish: the one number with which the list can be drawn. Place 4 does without it, told the 22 lines.
- **A step that takes any state that meets the goal**, a wish to the format: step 4 of Ключ has two right drawings and may name one. The line drawn beforehand and the words for the other drawing do without it.
- **`modules`**: the four twins of Сам; the class `follow-the-way` with grade 5's title and signs, and the technique's example, in both languages. No task of the pool has the numbers of Ключ or Развилка. Two likenesses are left, neither a task: 4, 3, 3, 2 and 2 is an example of a list in the topic's text, and eight with 3 each is the simpler case of the mole, which the lesson does not take. The pool's `paths-list-of-sticker-swaps` has 4, 3, 3, 2, 2, 2 among its options, a list of six.
- **The names in Узнай** are the titles of the lessons `tournaments` and `enumeration`, "Points of all the teams", «Очки всех команд», and "Place by place", «Место за местом», as their mockups have them: where a lesson takes another title, the card's words take it too.
- **A touch on the panel in Сам**, the debt row Д360: with it a child checks the answer by drawing the lines. The lesson does not wait for it.

## Where the work falls

- `modules`: `lessons/paths.yaml` of `olympiad-tasks-5`, the four twins of Сам, the class `follow-the-way` and the example of `halve-the-pairs`, and their Russian.
- `widgets`: the two bounds for Сам, and the vectors `paths-5-*` of `dots`, one for each scene of the lesson and each twin. `paths-5-key-drawn`, `paths-5-key-never` and `paths-5-fork` stand already and are the lesson's own; new are the five children with no move, the eight with `suppose` beside `link`, the riddle with `choose` alone, the three friends of Шкатулка with `link` alone, and the four twins.
- `app`, `canvas`, `api` and `tutor`: nothing.

## The trick's card

"Count for each how many others it meets, and add. Every meeting is counted from both sides, so take half." By hand: "4 + 3 + 3 + 2 + 2 = 14 → 7 lines". When it helps: things joined in pairs; you know how many each one has. The example: "Five houses are joined by paths, each with each. Every house has four paths, five times four in all. Each path is counted at both its ends, so take half." The tutor's words: "This technique goes into your box. Add up the ends, then take half. No half? Then it can never be!"

## The adult's card

It opens from «Для взрослого» at the foot of the lesson's stages, at every stage and on the end, with no PIN.

- **Today's idea**: every line has two ends. So when we add up how many lines meet at each point, each line is in the sum twice, and half the sum is the number of lines. That is also why the sum is never odd: seven children cannot each shake hands with exactly 3 others, for 7 × 3 = 21 has no half. If the sum is even, a drawing still has to show that it can be done.
- **How to draw it on paper**: draw a circle for each child, and write beside it how many hands that child shook. Add up the numbers and take half. Then draw the lines and see whether every number comes out. The drawing: 4 + 3 + 3 + 2 + 2 = 14 → 7 lines.
- **How to spot such a task**, the class's signs: things are joined in pairs, and each has its number; how many lines, roads or handshakes are there?; can there be such a company?; a net or a map: the least that is enough.
- **Ask, don't tell**: "How many ends has one line?", "Who else counted this handshake?", "Is the sum odd or even?", "Can you draw it?".
- **Frequent mistakes, and what to say**: gives the sum as the answer — "How often is one handshake in your sum?"; says it must work, for there are enough others to choose from — "How many ends do they all need?"; leaves out one of two equal numbers — "Is every circle in your sum?"; tries a drawing or two and says "never" — "Can the sum tell you for sure?".
- **Please don't**: say "divide it by two"; draw the lines for the child; say that an even sum always works.
- **A game for 5 minutes, no screen**: lay 5 coins in a ring. One of you writes a number from 1 to 4 beside each coin. The other adds up and says "never" if the sum is odd. If it is even, draw the lines together and see. Take care: 4, 4, 4, 1 and 1 make 14, and still it can't be drawn. Then swap.
- **How to praise**: the way, not the answer — "You asked how often each handshake was counted."
