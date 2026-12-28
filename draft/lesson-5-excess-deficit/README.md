# The interactive lesson «For one and for all», grade 5

A brief and a mockup for an interactive lesson of the course "Olympiad Maths", grade 5: the topic `excess-deficit` of `olympiad-tasks-5`, "Too many, too few". Its form is that of grade 4's lessons, first of all [lesson-4-legs-and-ears/](../lesson-4-legs-and-ears/README.md) — six stages on the sheet, every complex component one panel of a standard widget kind — and so is the rule of lessons: each step is deterministic, the child tapping a number, a piece, a button or a card and the program drawing the marks and giving the verdict on the device at once, with no AI; the pen draws on the sheet, and nothing reads it. Where the brief differs from the documents, the documents win until a task changes them.

What the lesson teaches is the topic's first step in the course: the same things are shared out in two plans, and nobody says among how many. The child compares the plans twice, for one and for all: how many more one child gets, and how many more all of them need. What was left over is given out and what is missing is fetched, so both count; the second number holds the first as often as there are children. The trap is to take the missing from the left over; its other side, adding two numbers left over, is the trap of the Fork.

What a lesson on the sheet is, in any kind, is the decision log's entry on the lesson on the sheet; what every widget kind must give a lesson is the entry on `widgets`; how a step's marks and states are judged is the format's. Where the mockup differs from this brief, the brief wins. Which topic of grade 5 stands on which kind is [the map of the lessons of grade 5](../course/lessons-grade-5.md).

## The files

- `Main.dc.html` — the whole lesson, one component, with its props `device`, `ipad` or `phone`; `lang`, `en`, the default, or `ru`; and `at`, the place in the lesson it opens at: `riddle`, `riddle-picked`, `riddle-hint`, `stages`, `key-1` to `key-5`, each also with `-wrong`, `-hint` and `-right`, and `key-2-short`, `key-3-trap`, `key-4-empty`, `key-4-over`, `key-4-refused`, `key-5-trap`; `fork`, `fork-trap`, `fork-over`, `fork-hint`, `fork-right`, `fork-2`, `fork-2-wrong`, `fork-2-hint`, `fork-2-right`; `solo`, `solo-hint`, `solo-wrong`, `solo-right`; `recog`, `recog-wrong`, `recog-hint`, `recog-right`; `box`, `box-wrong`, `box-hint`, `box-1-right`, `box-2`, `box-2-trap`, `box-2-hint`, `box-right`, `box-why-wrong`, `box-card`; `end`, `end-stages`, `end-adult`. The lesson's words and the interface's labels follow `lang`: the English are the module's, the Russian the module's translation. In the script are the scenes, each step's check, the judge of the format's check `marks`, the panel of `bars` laid by the kind's own sizes, and the class `Component`.
- Eight boards, each importing `Main` at one place. In Russian on an iPad: `Klyuch-lovushka` (`key-3-trap`), `Razvilka` (`fork-trap`), `Sam` (`solo-wrong`), `Konec-vzroslyy` (`end-adult`); in Russian at 390 × 844: `Phone-klyuch` (`key-4-wrong`), `Phone-sam` (`solo-wrong`); in English on an iPad: `En-klyuch` (`key-4-right`), `En-razvilka` (`fork-2-right`).
- A text this brief does not quote — the tutor's lines, the praise of a step, the card of the trick — is taken from the mockup into the module's lesson; the words of Сам's task, its traps and its hints are the pool task's.
- In the mockup a mouse is both the pen and the finger: a press that stays put over a part that takes a tap now is a tap, anything else a stroke; «нажать за ребёнка» puts a step's taps, wrong or right.
- The mockup draws neither «Пока не знаю» on the riddle, which `app` gives, nor the other three tasks of Сам.

A browser alone shows the files unstyled, as the other drafts; spec's own runtime of `tools/mockup/` renders them.

## The lesson

About 15 minutes, six stages, with children who share apples and sweets. The lesson's title is its own, not the topic's: "For one and for all", «На одного и на всех», 19 characters. It says the two comparisons, and the panel says them after it: "For one, more by", "For all, more by". The technique is `compare-two-plans`, "Compare the two plans", «Сравни два расклада», of the module's catalog, new in the box; the class, new too, has the same ID. The traps are the topic's mistakes `rest-taken-from-short`, `rest-left-out`, `wrong-operation` and `answered-other-question`. A tap flagged below as a trap turns the chip «Ловушка» on; every other wrong one gets the lesson's words alone.

One word means one thing to the child: a plan, «расклад», is one way to share all the things out; "left over", «осталось», is what lies in the bag still; "missing", «не хватает», is what is not there at all. The panel says "not enough" for the second, the tutor "missing"; in Russian both say «не хватает». No minus stands before a number; division is ÷ in both languages.

| Stage | What the child does | How | What is checked | Kind | Evidence |
|---|---|---|---|---|---|
| 1 Загадка, 2 min | how many children share the apples | a tap on a number, or «Пока не знаю» | nothing | `bars` | none |
| 2 Ключ, 5 min | five steps on one bag of sweets: how many more for one child, where those sweets come from, how many more for all, the children, the sweets | taps on numbers and pieces, then the buttons + and − | steps 2 and 4 at «Проверить», the others at the tap | `bars` | none |
| 3 Развилка, 2 min | tries three answers where both plans leave some, then says when the two numbers are added | two picks in the tutor's panel | each pick | `bars` | none |
| 4 Сам, 4 min | four tasks of the topic; the mockup shows the first, the buns | the pen for the child's own work, a tap for the answer | the answer, by the task's key | `bars` | the tasks' attempts |
| 5 Узнай, 1 min | which of four tasks is like today's, without solving it; two are | a tap on a task | the tap, right on either | `cards` | none |
| 6 Шкатулка, 1 min | the apples again: where they come from, how many children, then why | taps on pieces and a number, then a pick | step 1 at «Проверить», the others at the tap | `bars` | none |

### Ключ

"Some children share a bag of sweets. With 4 sweets each, 11 are left over. With 6 each, 3 are missing. How many sweets are in the bag?" — «Дети делят пакет конфет. Если дать каждому по 4, останется 11. Если по 6, не хватит 3. Сколько конфет в пакете?» 7 children, 39 sweets.

The steps go in the order of the technique's card: for one, for all, how often the first goes into the second; the question is last, for it asks about the sweets. Every scene is the mode `plans` of `bars` with the same two plans, `{"plans": {"who": "Children", "what": "Sweets", "shares": [{"each": 4, "left": 11}, {"each": 6, "short": 3}]}}`; they differ in the options, the operation and the goal:

| Scene | Steps | Options | Operation | Goal | The kind's key |
|---|---|---|---|---|---|
| `key_each` | 1, 2 | 2, 6, 10 | none | `{"plan": {"of": "each"}}` | 2 |
| `key_gap` | 3 | 8, 11, 14 | none | `{"plan": {"of": "gap"}}` | 14 |
| `key_children` | 4 | none | `group` | `{"plan": {"of": "who"}}` | 7 |
| `key_sweets` | 5 | 28, 39, 42, 45 | `group`, played by the view alone | `{"plan": {"of": "what"}}` | 39 |

| Step | Role | The child | Right | A wrong mark or state and the lesson's answer |
|---|---|---|---|---|
| 1 | Заметить | taps how many more sweets one child gets in the second plan | `option-2` | 6: "6 is all that one child gets in the second plan. How many more than 4 is that?"; 10: "10 is 4 and 6 added. But a child gets either 4 or 6." |
| 2 | Заметить | rings the pieces that show where the sweets come from that the second plan gives out more, then «Проверить»; the step hides `option-6` and `option-10`, and the ringed 2 stays | `left-1` and `short-2` | a share, any of `plan-1-1`, `plan-1-2`, `plan-2-1`, `plan-2-2`: "That is one child's share. Look past the shares: what is left over, and what is missing?"; no ring on `left-1`: "The 3 are needed, yes. But first the bag is emptied: what lies there?"; none on `short-2`: "The 11 left over go out first, yes. Are they enough for all?" |
| 3 | Проба | taps how many more all the children need together | `option-14` | 8 — the trap `rest-taken-from-short`: "8 is 11 − 3. But the 3 are not in the bag. They are needed on top of the 11!"; 11: "11 is only what was left over. Even then 3 are missing." |
| 4 | Запись | lays the children with + and −, one more or one fewer in both plans at once, until both ends meet; the step hides `asked`, whose "?" would stand beside the count | the state `{"laid": 7}`, which meets the goal | the state the view lays, `{"laid": 1}`, the first entry: «Лист пуст», no mistake counted, "There is 1 child so far. Tap +: another one comes, in both plans at once."; 2 to 6: "The coloured part below is still shorter. Another child, please!"; any other, 8 to 12: "Now the coloured part below is longer: there are not so many sweets. Take a child away." A 13th child the widget refuses, `no-room`: "There is no room for more."; none, `too-few`: "There can be no fewer here." |
| 5 | Вывод | the view lays the 7 children and hides `fewer` and `more`; the child reads the question again and taps the sweets | `option-39` | 42 — the trap `rest-left-out`: "42 is what 6 for each would take. But 3 of them are missing."; 28: "28 is what the children hold in the first plan. And the 11 left over?"; 45: "45 is 42 and 3 more. But the 3 are missing: take them off." |

- **Step 2 is judged with step 1's ring**: it expects `loop` on `option-2` again beside the two pieces, with `others: wrong` for the shares; the single choices of steps 1, 3 and 5 say `others: ignored`, for the rings of a stage stay to its end.
- **No ring falls on a new question's number**: the options of the three choices have no number in common.
- **Step 4 speaks of the coloured part**, not of the strip: the dashed piece of what is missing makes the lower strip look longer already at 6 children. The child may lay by trying, and that is meant: the cue says 14 for all and 2 for each, the strips show how they come together, and the praise names the count, "7 children: 7 × 2 = 14".
- **The praise of step 5** checks both plans, "7 × 4 + 11 = 39, and 7 × 6 − 3 = 39", and so does Шкатулка's.

### Развилка

"Nina puts flowers into vases. With 3 flowers in each vase, 17 are left over. With 5 in each, 1 is left over. How many vases are there?" — «Нина ставит цветы в вазы. Если ставить в каждую по 3, останется 17. Если по 5, останется 1. Сколько ваз?» 8 vases, 41 flowers.

The scene `fork`: `{"who": "Vases", "what": "Flowers", "shares": [{"each": 3, "left": 17}, {"each": 5, "left": 1}]}`, the operation `suppose`, the goal `{"plan": {"of": "who"}}`, no options; its key 8.

- Step 1, "How many vases?", has three options in the tutor's panel. The first two each play one move from the step's position: "17 + 1 = 18, and 18 ÷ 2 = 9" — the trap `wrong-operation`, `{"suppose": {"asked": 9}}`, the ends 2 apart, framed in red: "With 9 vases one plan uses 44 flowers, the other 46. Is anything missing this time?"; "17 − 1 = 16, and 16 ÷ 2 = 8" — right, `{"suppose": {"asked": 8}}`, the ends meet: "The ends meet! 17 flowers were left, now only 1 is: so 16 went into the vases." The third, "41: both plans come to 41" — `answered-other-question`, has words and no move, for the kind lays 12 at most: "41 is how many flowers there are. The question asks about the vases."
- Step 2, a pick of words over the 8 vases, which its view supposes: "We add when…" "some are left over both times": "That was the flowers: 17, then only 1. We took the 1 away."; "some are missing both times": "Say 3 are missing, then 19. Those 3 are part of the 19, so take them away."; "some are left over once, and missing once", right: "Yes! What was left is given out, and what is missing is fetched: both count."

### Сам

Four tasks of the class, each the twin of a task of the topic: its statement, key, options and their order, traps, techniques, leading question, simpler case and leak phrases kept, its slot `choice` mapped by `option_keys` from the proof. The scenes lay no options and play no operation. The right answers stand second, fourth, first and third of five:

| Task | Twin of | Difficulty | The scene | Key |
|---|---|---|---|---|
| `excess-deficit-bars-buns-on-trays`, which the mockup shows | `excess-deficit-buns-on-trays`, of the reference tasks | 1 | `plans`: Trays, Buns, 6 each and 36 left over, 9 each; asks `who` | 12 |
| `excess-deficit-bars-squirrel-hides-nuts` | `excess-deficit-squirrel-hides-nuts`, of the pool | 2 | `plans`: Holes, Nuts, 5 each and 22 left over, 9 each and 14 missing; asks `what` | 67 |
| `excess-deficit-bars-masks-from-a-purse` | `excess-deficit-masks-from-a-purse`, of the reference tasks | 2 | `strips`: the purse, `more: "same"`, 4 units for 4 masks, 7 units for 7; the braces 6 and 33; "?" over one unit | 9 |
| `excess-deficit-bars-wax-for-ten-candles` | `excess-deficit-wax-for-ten-candles`, of the pool | 4 | `strips`: 3, 8 and 10 units and the wax, `more: "same"`; the braces 110 and 90; "?" on what is missing for 10 | 170 |

The masks and the wax are prices and weights: the number of masks is told and the price of one is asked, so the strips are units of one price and not groups of children. In reserve is `excess-deficit-jars-of-jam-in-boxes`, difficulty 3, 8 each and 28 left over, 12 each and 8 missing, key 9: its statement tells the 8 missing in a roundabout way, and the panel would say it outright.

Off the lesson, on the handwriting sheet: the post boat, whose 15 km an hour is past the kind's 12 each; the lanterns, where the two plans hang on different strings; every task of more than 12 who get or of more than 40 left over.

No text of the lesson outside Сам writes a leak phrase of any of the topic's 26 tasks. The Russian of the buns in the mockup is the mockup's own until the topic is translated.

### Узнай

"Which task is like today's?" Four cards of tasks of `cards`, in two groups of two, `tasks_1` and `tasks_2`, so they lie two by two on a phone too; all of stickers, so that the things alone give nothing away:

1. "Ada has 14 stickers, Ben 9 and Kim 4. They share them all evenly. How many does each get?" — `averages`: "There all of them are shared once, evenly. It is “The mean knows the sum”.";
2. "With 3 stickers on each page, 13 are left over. With 5 on each, 7 are missing. How many pages?" — the class;
3. "For 3 sheets of stickers Ben has 5 coins too many. For 6 sheets he has 7 too few. What does one cost?" — the class, in the clothes of Сам's masks;
4. "Ada has 14 stickers more than Ben. How many must she give him, so that both have the same?" — `compare-groups`: "There stickers pass from one to the other. It is “Start from ‘now’”."

One tap answers: a single choice, `pick: one`, whose `places` expect `loop` on both cards of the class, and either is right by the format; the scene has no `choose` and no goal, for the kind refuses a goal two cards meet where a tap chooses one. The words of the right tap say that there is one more like it. The signs shown then: the same things, two plans; some left over, or some missing; nobody says how many get some. The two titles are those the briefs of the grade's lessons give, «Среднее знает сумму» and «От „стало“ к „было“».

### Загадка and Шкатулка

"Some children share a bowl of apples. With 1 apple each, 2 are left over. With 2 each, 3 are missing. How many children are there?" — «Дети делят миску яблок. Если дать каждому по 1, останется 2. Если по 2, не хватит 3. Сколько детей?» The scene `riddle`: Children, Apples, the plans of 1 each with 2 left over and 2 each with 3 missing, the options 3, 5, 6, 7, the goal `{"plan": {"of": "who"}}`, its key 5. The guess is the kind's tap on an option, and nothing judges it.

Шкатулка asks it again, with the scene `box`: the same plans and goal, the options 1, 3, 5, 7.

1. The step hides the four options: the child rings where the apples come from, `left-1` and `short-2`, and taps «Проверить»; the wrong ones in the words of step 2 of Ключ, with a bowl for the bag.
2. `option-5` right: "5 children! 5 × 1 + 2 = 7 apples, and 5 × 2 − 3 = 7 too."; 1 — the trap `rest-taken-from-short`: "1 is 3 − 2. But the 2 are given out, and 3 more are needed: both count."; 3: "With 3 children the first plan uses 5 apples, and the second only 3."; 7: "7 is the apples. The question asks about the children." The cue names neither 2 nor 3 nor their sum.
3. Why 5, a pick of four on the same scene: "The two numbers are always added": "Not always! Flowers were left over both times, and we took one number away."; "5 more for all, and 1 more for each" and "My grown-up knows why already", «Взрослый уже знает почему», right: "That's it! How many more for all, shared by how many more for one."; "3 are missing, and each gets 2": "The 2 we add are the apples left over, not the 2 for each child." Only then «Положить в шкатулку».

Then the card of the technique. In the module it is the catalog's; the mockup shows Ключ's numbers as its example.

## What differs from the map

- **Ключ's numbers**: 4 each with 11 left over and 6 each with 3 missing, for the map's 5 with 8 and 7 with 6. There step 1's answer, 7 − 5 = 2, and step 3's trap, 8 − 6 = 2, were one number: the ring of step 1 would stand on the trap, and the format lets no later step take a tap on a part an earlier one expects. And "7 each" and the 7 children were one number too. What the map builds on is kept: 2 more for one, 14 more for all, 7 children.
- **The sweets are a step of their own**: the map's question of the children is step 4, and the statement asks about the sweets, so that the last step teaches to read the question again and to check both plans.
- **Развилка has a second step**, when the numbers are added: the first alone teaches "here take away", not why.
- **Сам**: the pool has no task on 14 heads as the map imagined; the four are chosen by what the kind holds and by their difficulty, 1, 2, 2 and 4.

## The numbers, checked

- Every scene of `bars` above is read and proven by the kind to the key named here; every state the moves reach was walked, and the goal is met by the right option or the right count alone. In `key_sweets` the 7 children the view lays meet it before any tap; the step is judged by its mark, so that says nothing to the child. By trying 1 to 500 who get, one number alone fits each pair of plans.
- The moves of the Fork, 9 and 8, are legal; 41 is refused, `no-room`. 7 children laid from 1 is the one state of step 4 that meets the goal.
- The panel of the mockup was laid against the kind's own layout, both widths, both languages, every step with its hidden parts: the parts' boxes and the heights agree to the pixel.
- The four cards of Узнай are read by `cards`. Their answers, not asked: 9; 10 pages; 4 coins; 7.
- Every sentence is of 22 words at most, every statement of the lesson’s own under 40; outside Сам every number is at most 46, none below zero and none decimal.

## The mechanics, beyond grade 4's lesson

The sheet, the tool bar, «Проверить», the verdicts and their rings, the tutor's panel, the stages' pop-over with «Для взрослого» at its foot, the end and the phone's layout are grade 4's, unchanged. What differs:

- **The panel** is `bars` in its mode of two plans: over each strip its words, "4 each, left over: 11", «по 4, осталось: 11»; under them the strip, a blue run for each who gets, what is left over in orange, what is missing dashed and empty. With no one counted, each strip shows its first two groups, three dots and its last, and both coloured parts end on one violet line: the things are the same. With `group` the strips are laid for the count beside + and −, and the violet line comes only when the ends meet.
- **The parts**, by the kind's names: a plan `plan-1`, a group `plan-1-2`, what is left over `left-1`, what is missing `short-2`, the number asked `asked`, the buttons `fewer` and `more`, the count `count`, an option `option-14`.
- **Who takes a tap.** The choices and the pieces wait on marks: a tap puts the program's ring, a second takes it off, and in a single choice a tap on another number moves it. The riddle's guess and step 4 of Ключ give the tap to the widget. The Fork's answers and the reasons are picked in the tutor's panel.
- **Hints** show a part by `highlight`, never the answer: the riddle `plan-1` and `plan-2`, "Try 4 children. Do both plans use the same number of apples?"; Ключ `plan-1` and `plan-2`, for the word «Подсказка» over a single group would cover the plan's own words, "4 in the first plan, 6 in the second."; `plan-2`, "First the bag is emptied. And is that enough?"; `left-1` and `short-2`, "Give out the 11. How many do you still have to fetch?"; `more`, "How many twos make 14?"; `plan-1`, "Take one plan: how many do the children hold, and what is left over?"; Развилка `left-2`, "Is anything missing in the second plan? Look at its end.", then `left-1` and `left-2`, "Both pieces here are left over. How was it with the sweets?"; Шкатулка `plan-2`, then `left-1` and `short-2`, in the words of the mockup.
- **The phone**, 390 × 844: the panel 298 wide and high 204 on the riddle and steps 1 to 3 of Ключ, 175 on step 4 and the kind's line of a refusal under it, 248 on step 5, 158 on the Fork, Сам's plans and the first step of Шкатулка, 204 on its second. The statement is four lines and every instruction of Ключ one, so the panel keeps its place from step to step. On the Fork and the Box's reasons the tutor's panel is taller, 404 for 330. On an iPad the panel is 630 wide, 226 to 342 high, and nothing scrolls.

## What this lesson needs that is not there yet

- **Of the kind, for the lesson to work, nothing**: the mode `plans`, its goals, `group`, `suppose` and its hidden parts are built.
- **Of the kind, for the look on a phone**: once children are laid, the piece `short-2` is drawn 12 wide, and its part is a finger's width, 24, from the piece's left edge. The ring of step 2, which stays through steps 4 and 5, so stands half on the empty sheet and makes the lower strip look longer than it is, in the very step that compares lengths. The part should be the piece as drawn where no tap is taken on it, or its reach at least centred on the piece. On an iPad the ring fits. The one flower left over in the second plan of the Fork is narrower still, so the frame of the hint of its step 2, on `left-2`, stands mostly on the empty sheet at both widths: the same mend.
- **In the kind's Russian** the name of the panel for a screen reader says «Два способа раздать одно и то же», where the technique and the lesson say «расклад». One of the two words is to win.
- **In the kind's Russian** the words before the number asked, «На одну долю больше на:», read as "by one share more", the very words the button + has for a screen reader, «на одну долю больше». They should say «Одной доле больше на:» and, for all, «Всем долям больше на:»; both are shorter than today's and need no more room. The mockup shows the kind's words of today.
- **The titles** of the grade's lessons on `averages` and `compare-groups`, for two cards of Узнай, are from their briefs; the lesson's task reads them from the modules' lessons.

## Where the work falls

- **`widgets`**: the vectors `excess-deficit-5-*` take this lesson's numbers for Ключ, and the four of Сам stand under their names; the vector of Узнай among those of `cards`; the lesson's walk in the browser. The kind's code changes only for the ring and the two wordings above.
- **`modules`**: `lessons/excess-deficit.yaml` of `olympiad-tasks-5`, the class `compare-two-plans` with its title, description and the three signs, the four tasks of Сам and the Russian.
- **The format, `canvas` and `app`**: nothing new. Until the debt row Д360 is closed, `app` gives a touch on the sheet of a task to the pen, and in Сам no scene here has anything to tap.
- **To look at in the lesson itself**: the rings of step 2 move with their pieces when children are laid; the panel grows by a row between the two steps of Шкатулка, downwards, the strips staying in place.

## The adult's card

- **Today's idea**: the same things are shared out in two ways, and neither comes out even: some are left over, or some are missing. Nobody says how many children there are, but both plans have the same children. So compare: how many more for one, and how many more for all. Share the second by the first. When some are left over once and missing once, add the numbers: what was left is given out, and more is fetched. When some are left over both times, or missing both times, take the smaller from the larger.
- **How to write it on paper**: 4 each, 11 left over; 6 each, 3 missing; 2 more for one, 14 more for all. 6 − 4 = 2, 11 + 3 = 14, 14 ÷ 2 = 7, 7 × 4 + 11 = 39.
- **Spot such a task**: the same things are shared, laid out or seated in two ways; "left over", "missing", "free seats", "too few coins"; how many get some is not told — that is often the question.
- **Ask, don't tell**: "What is the same in both plans?", "How many more does one child get?", "Where do those sweets come from? Is what was left enough?", "Does your answer fit both plans?"
- **Mistakes and what to say**: takes 3 from 11 — "Are those 3 in the bag, or must they be fetched?"; adds two numbers left over — "Is anything missing here?"; shares by 6, not by 2 — "How many did each child have already?"; gives the children for the sweets — "Read the question again."; checks one plan alone — "Does the other one fit too?"
- **Please don't**: give a rule, "add" or "take away", without a drawing; solve it with an equation and a letter; scold for trying numbers: a table for 5, 6, 7 children is a way too.
- **A game, five minutes, no screen**: hide some buttons in your hand, and stand cups in a row under a towel. Say "2 in each cup leaves 3 buttons, and for 3 in each cup 1 is missing. How many cups?" There are 4 cups and 11 buttons. Lift the towel and lay the buttons out together. Then change places.
- **How to praise**: the way, not the answer — "You check your answer in both plans — well done."
