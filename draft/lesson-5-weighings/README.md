# The interactive lesson «Lighter or heavier?», grade 5

A brief and a mockup for an interactive lesson of the course "Olympiad Maths", grade 5: the topic `weighings` of `olympiad-tasks-5`, "Weighings", built as `lessons/weighings.yaml` of that module, whose words win where the mockup's differ. It follows [lesson-4-weighings/](../lesson-4-weighings/README.md) in its shape — six stages on the sheet, every complex component one panel of a standard widget kind — and the rule of lessons: each step is deterministic, the child tapping things, a button or an option, and the program giving the verdict on the device at once, with no AI; the pen draws on the sheet, and no stroke is read. Its step past grade 4: nobody knows whether the odd thing is lighter or heavier, so a pan that goes down says less than it seems, and a level balance clears the things that can help the next time; every way the balance can answer must lead to one conclusion, and the ways are counted, 3 × 3 = 9 for two weighings. It stands on the kind `balance` in its mode of things alike, `odd` "unknown". Where it differs from the documents, the documents win until a task changes them.

What a lesson on the sheet is, in any kind, is the decision log's entry on the lesson on the sheet; what every widget kind must give a lesson is the entry on `widgets`; how a step's marks are put and judged is the format's check `marks`. This brief says what this lesson asks beyond them. Which topic of grade 5 stands on which kind is [the map of the lessons of grade 5](../course/lessons-grade-5.md).

## The files

- `Main.dc.html` — the whole lesson, one component, with its props `device`, `ipad` or `phone`; `lang`, `en`, the default, or `ru`; and `at`, the place in the lesson it opens at: `riddle`, `riddle-picked`, `stages`; `key-1`, also with `-tap`, `-wrong`, `-hint`, `-right`; `key-2`, `key-3` and `key-5`, with `-wrong`, `-hint`, `-right`; `key-4`, with `-wrong`, `-other`, `-hint`, `-right`; `key-6`, with `-trap`, `-hint`, `-right`; `fork`, `fork-trap`, `fork-wrong`, `fork-hint`, `fork-right`, `fork-2`, `fork-2-wrong`, `fork-2-hint`, `fork-2-right`; `solo`, `solo-wrong`, `solo-right`; `recog`, `recog-one`, `recog-wrong`, `recog-right`; `box`, `box-wrong`, `box-hint`, `box-right`, `box-2`, `box-trap`, `box-2-right`, `box-card`; `end`, `end-stages`, `end-adult`. The lesson's words and the interface's labels follow `lang`: the English are the module's, the Russian what the module's translation would give. Its template is in `<x-dc>`; the scenes, the kind's moves and its answers against the child, each step's check, the panel laid by the kind's sizes and the class `Component` are in the script after it.
- The other `.dc.html` files — eight boards, each `Main` at one place. In Russian, on an iPad: `Klyuch-lovushka` (`key-6-trap`), `Razvilka` (`fork-trap`), `Sam` (`solo-wrong`), `Konec-vzroslyy` (`end-adult`); at 390 × 844: `Phone-klyuch` (`key-4-right`) and `Phone-sam` (`solo`). In English, on an iPad: `En-klyuch` (`key-3-right`) and `En-razvilka` (`fork-2-right`).
- The words the mockup shows are proposals of the lesson's, which its file may word otherwise; it then wins. The first hint of Сам is the task's own leading question, its other two are the mockup's. The rings, lanterns and balls are stand-ins; the kind draws its own.
- In the mockup a mouse is both the pen and the finger: a press that stays put over a part that takes a tap now is a tap, anything else a stroke. «нажать за ребёнка», on an iPad alone, plays a step wrong or right. On a phone the mockup's tutor panel shows its last words alone, as a panel scrolled to its end would.

## The lesson

About 15 minutes, six stages. Its trick is `grow-a-tree`, "Grow a tree of choices", «Вырасти дерево выбора», of the module's technique catalog: the branches are now the answers of a balance. Grade 3 gave it already, so the card says that it lies in the box, not that it is new. Its tasks are of the class `follow-the-balances`, grade 4's, with signals of grade 5's own: things that look alike · one is odd, lighter or heavier · a balance with no weights · to be sure, whatever it shows. Its title is "Lighter or heavier?", «Легче или тяжелее?», 18 characters: it names the question that is new, and gives no number away.

The traps are the topic's mistakes: `misread-balance`, "a tilt tells it", in Ключ's step 6; `lucky-case` in Развилка and in Шкатулка. Only what the lesson flags as a trap turns the chip «Ловушка» on; every other wrong tap or state gets its words alone.

| Stage | What the child does | How | What is checked | Kind | Evidence |
|---|---|---|---|---|---|
| 1 Загадка | guesses which of three friends is right | a tap on a card | nothing | `cards` | none |
| 2 Ключ | six steps: weighs two against two, says where the odd ring can be, reads what a lower pan says, weighs again from a tilt, reads what level says, says how many weighings are always enough | taps on the rings and on "Weigh"; options in the tutor's panel | steps 1 and 4, the pans, at «Проверить»; steps 2, 3, 5 and 6 at the tap | `balance` | none |
| 3 Развилка | chooses how few weighings find the light lantern of 10, then how many lanterns two are enough for | two picks in the tutor's panel, the first played on the balance | the pick | `balance` | none |
| 4 Сам | four tasks of the topic; the mockup shows the second | the pen for notes, and a tap for the answer | the answer, by the task's key | `balance` | the tasks' attempts |
| 5 Узнай | which two of four tasks are of today's class, without solving them | a ring on each card, then «Проверить» | the two rings | `cards` | none |
| 6 Шкатулка | the riddle again: weighs with the ring known to be ordinary, says why two weighings are enough | taps, then an option | the pans at «Проверить», the option at the tap | `balance` | none |

**The panel is lower than the kind's vectors.** With a log of three lines, or with the words under each thing, `marks`, Ключ is up to 396 high on a phone in Russian and Развилка 364. Here the log has two lines, `marks` is not given and every option stands in the tutor's panel:

| Panel's height, whole | Phone, `en` | Phone, `ru` | iPad |
|---|---|---|---|
| Ключ | 273 | 302 | 349 |
| Развилка | 328 | 328 | 395 |
| Сам, the second task | 362 | 362 | 395 |
| Сам, the crowns, a log of four lines | 434 | 434 | 455 |
| Шкатулка | 272 | 272 | 348 |

Without `marks` the panel does not print the answer of steps 2, 3 and 5 either: "ordinary", "lighter?" and "heavier?" are what the child finds. The two lines of the log do not give the answer of step 6 away before it is reached: the child has filled both by then, and counts them.

**The rings are taken by their letters.** A step expects one state and `app` compares it whole. A tap lays a ring on the pan with fewer, the left one on a tie, so A, B, C, D by the letters gives A, C against B, D. Step 4 has 16 weighings that tell the kind, and the step wants one of them; the other 15 are wrong states with words that say so, "That tells it too!", and Шкатулка has three such.

**Ключ**, "Of 6 rings that look alike, one is odd: lighter or heavier than the others. How few weighings are sure to tell lighter from heavier?" Two scenes. Steps 1 to 3: six rings, A to F, А to Е in Russian, `odd` "unknown", a log of two lines, the goal `kind`, whose key is 2. Steps 4 to 6: the same with the first weighing `made`, A, C against B, D, the left pan lower, whose key is 1. The balance answers against the child, so level comes first in steps 1 to 3 and the tilt has to be given.

| Step | Role | The child | Right | A wrong tap or state and the lesson's answer |
|---|---|---|---|---|
| 1 | Проба | "Nobody knows whether the odd ring is lighter or heavier. Begin with three heaps of 2: two heaps on the pans, one beside." | A, C on the left, B, D on the right, weighed; the step's own goal `laid` 2. "Level! Now what does that say about the odd ring?" | nothing laid, the state the step opened with: «Лист пуст», "Tap ring A, then B, C and D. Each goes on a pan by itself."; one or three rings: "One pan holds more rings than the other. Go on by the letters."; two: "1, 1 and 4 beside: the heaps are not equal yet. Take C and D too."; two, weighed: "Level, but 4 rings are beside: too many. “Start again”, and lay two on each pan."; four, not weighed: "They lie on the pans. Now tap “Weigh”."; five: "Leave two rings beside. Tap E to take it off."; six: "All 6 are on the pans, and none is beside. Tap E and F to take them off."; six, weighed: "With all 6 on the pans, one had to go down. Any ring may be the odd one still. “Start again”, two on each pan."; any other: "Two on each pan, by the letters: A, B, C, D, then “Weigh”. “Start again” clears it all." |
| 2 | Заметить | "The pans are level. Where can the odd ring be now?" | `E or F`: "Yes! A, B, C and D are ordinary rings. The odd one is E or F. But is it lighter or heavier?" | `On a pan`: "With the odd ring on it, a pan would go down or up. Did either of them move?"; `Any of 6`: "Level is an answer too! It says that all the rings on the pans are ordinary." |
| 3 | Запись | The view plays E, F against A, C, the left pan lower: "A and C are ordinary now, so they can help. We weigh E and F against them, and E and F go down. Is the odd ring lighter or heavier?" | `Heavier`: "Heavier! A and C are ordinary, so E or F pulls the pan down. Which of the two? Nobody asked us that." | `Lighter`: "A lighter ring would send its pan up. Which way did the pan with E and F go?"; `Not clear`: "True, it may be E or F. But which ring pulls a pan down, a lighter one or a heavier one?" |
| 4 | Проба | "And what if the first weighing had come out like this, the left pan lower? Weigh the two rings of the lower pan, A against C." | A against C, weighed; the scene's goal `kind`. "Level again! So what does this say about the odd ring?" | the state the step opened with: «Лист пуст», "Tap A, then C: the pans clear by themselves, and each ring goes on a pan."; A alone: "One pan is empty. C goes there."; A and C not weighed: "They lie on the pans. Now tap “Weigh”."; the 15 other right weighings: "That tells it too! Now by the letters: “Start again”, then A, C and “Weigh”."; any other: "Take only the two rings of the lower pan, A and C. “Start again” goes back to the first weighing." |
| 5 | Заметить | The view plays A against C: "First the left pan was lower. Now A and C are level. Is the odd ring lighter or heavier?" | `Lighter`: "Lighter! The left pan was lower because a light ring lay on the right one: B or D." | `Heavier`: "A heavier ring would send its pan down. But A and C are level."; `Not clear`: "First the left pan was lower, and now A and C are ordinary. So why was it lower?" |
| 6 | Вывод | "We could tell every time: level, or one pan lower, left or right alike. How few weighings are always enough?" | `2`: "2! A tilt alone does not say why, so 1 is too few. And the second weighing always says it." | `1`, the trap `misread-balance`: "One pan is lower. But why: a heavy ring on it, or a light one on the other? One look does not say."; `3`: "3 are enough, but fewer will do. How many lines does the log have?" |

The hints, each with a dashed ring round a part: 1 "A tap lays a ring on the pan with fewer. Which two rings stay beside?", `beside`; 2 "What would the pans do if the odd ring lay on one of them?", `b1`; 3 "On the higher pan both rings are ordinary.", `b1-right`; 4 "The next tap clears the pans. Take the two rings that lay on the lower one.", `b1-left`; 5 "The first line of the log: A and C went down, B and D went up. Which two are ordinary now?", `log-1`; 6 "Every line of the log is one weighing. What did the first line alone tell?", both lines of the log.

Both halves of the answer stand: step 6 says why one is not enough, a tilt alone names no kind; steps 1 to 5 show the two that are, from level and from a tilt.

**Развилка**: ten lanterns, one lighter, a log of two lines, the goal `most` 2, whose key is 9. "Of 10 lanterns that look alike, one is a little lighter. How few weighings are sure to find it?" The balance answers against the child, so every number shows its first weighing at its worst.

- Step 1, "This time we know it is lighter. How many weighings does it take? Each number shows its first one, with no luck.": `2`, the trap `lucky-case`, A–C against D–F: "Level: 4 lanterns are left. The next time the balance has only 3 answers, too few for 4. It takes luck."; `3`, right, the same weighing: "3! After 3 and 3, no more than 4 are left. Then 1 and 1: no more than 2. And once more: found!"; `5`, `first-found-not-best`, A against B: "Pair after pair: level, and 8 are still left. 5 are sure, but fewer will do." The hint, `beside`: "Think of the unluckiest answer each time. How many lanterns can still be the light one?"
- Step 2 opens on the right weighing: "So 2 times are too few for 10 lanterns. What is the most lanterns that 2 times are sure for?" `6`: "3 and 3 more make 6. But after each of the first 3 answers the balance has 3 new ones."; `9`, right, the scene's key: "9! The balance can answer in 3 × 3 = 9 ways, one way for each lantern."; `27`: "3 × 3 × 3 = 27 is for using the balance 3 times. Here it is only 2." Its hint: "The first time the balance has 3 answers. And after each of them?"

That three weighings are enough for ten, and two are not, is the kind's vector `weighings-5-fork`, with a log of three lines.

**Загадка and Шкатулка**, "Of 3 rings that look alike, one is odd: lighter or heavier than the others. How few weighings are sure to find it?"

- Загадка, on `cards`: Mia "1. The pan with the odd ring will move.", Leo "3. Every ring against every other.", Nora "2. The first one may not say it all.", who is right. "Nobody knows whether the odd ring is lighter or heavier. Which friend is right? Just guess — there is no score." The pick is answered «Запомнено». Its hint: "If a pan goes down, which ring is odd: the one on it, or the one on the other pan?"
- Шкатулка, step 1: three rings, `odd` "unknown", a log of two lines, the goal `possible` 1, whose key is 2. The view plays A against B, the left pan lower: "The riddle again! A went down and B went up: A is heavier, or B is lighter. C lay beside, so it is ordinary. Let it help." Right: A against C, weighed, "Level, so A is ordinary too. The odd ring is B, and it is lighter!" The wrong states are those of Ключ's step 4, the other right weighings three; any other: "Put A on one pan and C on the other. Then tap “Weigh”."
- Step 2, "Why are 2 always enough?": "The first weighing finds it at once", the trap `lucky-case`: "Only with luck, when A and B are level. Look at the log: was it so this time?"; "Every way the balance answers leads to 1 ring", right: "That’s it! A and B level: it is C. A tilt: ring C helps to tell A from B."; "The odd ring is on the lower pan": "A was lower, and yet the odd ring is B: it is lighter."; "My grown-up knows why already", «Взрослый уже знает почему», right. Then the card of the trick and «Положить в шкатулку».

**Сам**, four twins of tasks of the topic, each with every field of its task: the statement, what is given, the options in their order, the key, the traps, the hints and the solution, in English and in Russian.

| Twin | Of the task | What it asks | Answer | Its place |
|---|---|---|---|---|
| `weighings-balance-rubber-ball-machine` | `weighings-rubber-ball-machine`, difficulty 1 | 5 balls and two weighings, both tilted: which is odd? | C | second of five |
| `weighings-balance-balls-of-soap` | `weighings-balls-of-soap`, difficulty 2 | 11 balls and two weighings: how many can still be the odd one? | 5 | fourth of five |
| `weighings-balance-table-football-spare-balls` | `weighings-table-football-spare-balls`, difficulty 3 | 10 balls and three weighings: which is odd? | E | fourth of five |
| `weighings-balance-crowns-for-a-play` | `weighings-crowns-for-a-play`, difficulty 4 | 11 crowns, 4 against 4 made and tilted: how many more weighings find it, and tell which way it differs? | 2 | fourth of five |

The first two are reference tasks and final. The last two are of the pool, written, solved blind and found original, their gates `help`, `blind` and `originality` passed: the lesson's task takes them by the text they have then. The first three are the kind's goal `still`, whose key is the things that can be odd: the third's is one thing, the second's five, which the twin's option counts. On these the weighings are `made` and the panel takes no tap. The fourth has a log of four lines, so that its room tells nothing of the answer.

The mockup shows the second. Its answers have the task's words: 7 "Go on: what does the second weighing add?", 2 "The different ball may be lighter instead.", 3 "The different ball may be heavier instead.", 6 "Which of those did the first weighing clear?". Its ladder: "What does a level balance tell you about the balls on its pans, and what does a tilted one tell you?"; "Write the letters A to K. After the first weighing, cross out every ball that is ordinary for sure."; "Now the second. Which balls on the lower pan may be heavier? Which on the higher pan may be lighter?". The tricks it offers after a right answer: `grow-a-tree`, `make-a-table`, `mark-off`.

Three reference tasks do not stand here: the tea weighs with weights, the fourteen candles are more than the panel's twelve, and the glass gem asks for the most gems after a weighing made, which the kind's goal `most` does not take.

**Узнай**, `cards`, four cards, two of today's class, the first and the third, `marks` with `loop` and «Проверить»: "7 keys look alike, one weighs less or more. 2 lie on each pan, and the pans are level. Which keys can still be the odd one?" — the class; "A plum and a fig weigh 50 g, a fig and a lime 90 g, a plum and a lime 80 g. How much do all three weigh?" — "There you know what each pair weighs, and you add the pairs. It is Equalities of shapes and letters.", of `shape-sums`; "One of 10 buttons is odd. How few weighings are sure to tell whether it is lighter or heavier?" — the class; "Ida: “Leo lies.” Leo: “Nora lies.” Nora: “They both lie.” Who tells the truth?" — "There you ask whose words can be true, and nothing is weighed. It is Knights and liars.", of `true-and-false`. One ring alone: "One is found! One more is like it." The hint: "Where do things look alike, with one lighter or heavier?" The two neighbours are named by their topics' titles: the lesson's task puts the titles of their lessons.

The phrases the tasks of Сам forbid — "C is lighter", "C came out wrong", "the wrong ball is C", "5 balls", "five balls", "E is heavier", "heavier E", "the ball is E", "two weighings", "2 weighings", "two more", "2 more" — and their Russian stand in no line the child reads before the task is solved: Развилка says "2 times" for that.

## The mechanics, beyond the lessons before

The sheet, the tool bar, «Проверить», the verdicts, the tutor's panel, the stages' pop-over, the end and the adult's card are as before, and the balance is as in grade 4: a tap lays a thing on the pan with fewer, the things stay on the pans after a weighing until the next one is tapped, the refusals are a line at the panel's foot with no verdict. What differs:

- **A weighing made before** stands in the log and on the pans from the first state. «Заново» returns to it, and no «Отменить» takes it back.
- **Nothing moves** from step to step of a stage: the room of the log's two lines, of the buttons and of the empty places in the row is kept, and the sheet has one scale a stage.
- **The phone**, 390 × 844: the sheet is drawn smaller where the statement and the panel are taller than their room, to 0.84 in Ключ, 0.8 in Развилка and 0.76 in Шкатулка, so that the statement, the balance, the log and the tutor's options stand in sight together. The kind's ring is 28 beside and 26 on a pan at full size, 24 the least target: drawn smaller it is 20 to 24.
- **The options of a step stand in one row** of the tutor's panel, each a word or a number; Шкатулка's four reasons alone stand in a column, which a phone scrolls.

## What this lesson needs that is not there yet

Every scene above is one the kind `balance` holds today, and its solver gives the keys named here; a count of every weighing by hand gives the same.

- **A step that takes any state that meets its goal**, of the format and of `app`. Without it the lesson names the 15 other right weighings of Ключ's step 4 and the three of Шкатулка, and asks for the letters; with it these entries go.
- **A target of 24 on a sheet drawn smaller**, of `balance`: a tap area round a thing that keeps 24 on the screen at a scale of 0.76, or a panel that needs no smaller sheet. The lesson's task measures it in `app`'s own player.
- **Vectors** of the lesson's own scenes: of `balance`, the two of Ключ with a log of two lines and no `marks`, Шкатулка's, and the four of Сам; of `cards`, `weighings-5-riddle` and `weighings-5-recog`.
- **A goal of both answers**, of `balance`: which thing it is, and whether it is lighter or heavier. The crowns ask both; today's `possible` 1 asks the first alone. Their key is 2 either way, by the solver for the one and by hand for both. Until the goal is there, the lesson's task may prove the twin by `possible` and say so.
- **An answer read off `still`**, of `balance` and the format: an option that is a number, how many things the key holds, and an option "it cannot be told", which the ball machine and the football balls offer among the letters. If a twin's options cannot be joined to the key, the gate proves the scene and a person the option.
- **The pool's two tasks** in Russian and in the module. If a later gate drops the football balls, the place wants a task of difficulty 3 with at most 12 things and at most four weighings made, which one is odd; or the fewest weighings that tell the kind alone, of 6 to 12 things and not 6 rings. If the crowns fall: difficulty 4, at most 12 things, one weighing made and tilted, how many more are sure to find it.
- **A touch in Сам**, the debt row Д360: `app` gives a touch on the sheet of a task whose answer is a choice to the pen. Only the crowns would let the child weigh; the other three are pictures and lose nothing.

## Where the work falls

The state by its goal is the format's and `app`'s; the tap area, the goal of both answers and the vectors are `widgets`'; the two tasks and the neighbours' titles are the module's; Д360 is `app`'s. The lesson can be built before all of these, by the letters, with the two tasks of the pool the one thing it waits for.

## The adult's card

- **Today's idea**: one thing is odd, and nobody knows whether it is lighter or heavier. So a pan that goes down says less than it seems: a heavy thing lies on it, or a light one on the other. Level says that all the things on the pans are ordinary, and they can help next time. Every way the balance can answer must lead to one conclusion. It has 3 answers, and 3 × 3 = 9 when it is used 2 times.
- **How to write it on paper**: three branches from a weighing, and at the end of each what can still be true — "A C | B D", "level → E or F", "left lower → A, C heavy; B, D light", "right lower → B, D heavy; A, C light".
- **Spot such a task**: things that look alike; one is odd, lighter or heavier; a balance with no weights; to be sure, whatever it shows.
- **Ask, don't tell**: "What can still be true?", "Which rings are ordinary for sure now?", "How many answers can the balance give?"
- **Mistakes and what to say**: takes the ring on the lower pan for the odd one — "What if a light one lies on the higher pan?"; thinks that the balance told nothing — "Which rings are ordinary for sure now?"; hopes for luck — "And if it comes out another way?"; forgets the rings that are ordinary already — "Which of them could help?"
- **Please don't**: say which rings to weigh next; explain for the child why a pan went down; take luck for an answer.
- **A game, five minutes, no screen**: six buttons. The grown-up writes down in secret which one is odd, and whether it is lighter or heavier. The child lays buttons on two sheets of paper, and the grown-up says "level" or "this one is lower". In how few goes can the child tell lighter from heavier? Then swap.
- **How to praise**: the way, not the answer — "You asked what can still be true."
