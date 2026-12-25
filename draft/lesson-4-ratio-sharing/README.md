# The interactive lesson «Sharing in parts», grade 4

A brief and a mockup for an interactive lesson of the course "Olympiad Maths", grade 4: the topic `ratio-sharing` of `olympiad-tasks-4`, new to the course. Its form is that of grade 3's lesson on the same kind, [lesson-3-compare-groups/](../lesson-3-compare-groups/README.md) — six stages on the sheet, every complex component one panel of a standard widget kind — and so is the rule of lessons: each step is deterministic, the child tapping parts of the panel or an option and the program drawing the marks and giving the verdict on the device at once, with no AI, at «Проверить» or, for a single choice, at the tap; the pen draws on every step on the sheet, and no stroke is read. In grade 3's lesson the smaller amount was one part, so somebody always held it. Here nobody does: "3 parts to 5" hides one part from the story, and the child asks how many parts the number told covers — only the extra ones, one share, or all — and comes down to one part before going up again. Where the brief differs from the documents, the documents win until a task changes them.

What a lesson on the sheet is, in any kind, is the decision log's entry on the lesson on the sheet; what every widget kind must give a lesson is the entry on `widgets`; how a step's marks are put and judged is the format's check `marks`. This brief says what this lesson adds to them, and what is open. Which topic of grade 4 stands on which kind is [the map of the lessons of grade 4](../course/lessons-grade-4.md).

## The files

- `Main.dc.html` — the whole lesson, one component, with its props `device`, `ipad` or `phone`; `lang`, `en`, the default, or `ru`; and `at`, the place in the lesson it opens at: `riddle`, `riddle-picked`, `riddle-hint`, `stages`, `key-1` to `key-5`, each with its `-hint` and `-right`, `key-1-wrong` and, from `key-2` on, `-trap`, `key-2-over`, a second wrong way, `fork`, `fork-trap`, `fork-over`, `fork-hint`, `fork-right`, `fork-2`, `fork-2-trap`, `fork-2-right`, `solo`, `solo-wrong`, `solo-right`, `recog`, `recog-wrong`, `recog-right`, `box`, `box-trap`, `box-hint`, `box-right`, `box-2`, `box-2-trap`, `box-2-right`, `box-why`, `box-why-wrong`, `box-card`, `end`, `end-stages`, `end-adult`. The lesson's words and the interface's labels follow `lang`: the English are the module's, the Russian what the module's translation would give. In the script are the scenes, the steps, each with its words and its check as the module's file would write them — marks, a state of the widget or a pick —, the judge of the format's check `marks`, the panel laid by the kind's sizes, and the class `Component`.
- Eight boards, each importing `Main` at one place. In Russian on an iPad: `Klyuch-lovushka` (`key-2-trap`), `Razvilka` (`fork-trap`), `Sam` (`solo-wrong`), `Konec-vzroslyy` (`end-adult`); in Russian at 390 × 844: `Phone-klyuch` (`key-5-right`), `Phone-sam` (`solo`); in English on an iPad: `En-klyuch` (`key-3-right`), `En-razvilka` (`fork-right`).
- In the mockup a mouse is both the pen and the finger: a press that stays put over a part that takes a tap now is a tap, anything else a stroke; «нажать за ребёнка» puts a step's taps, wrong or right.
- The mockup draws neither «Пока не знаю» on the riddle nor the ladder's later rungs until they are asked for; `app` gives both.

## The lesson

About 15 minutes, six stages, with a small story: two squirrels, Tik and Tuk, and their nuts. The technique is `draw-bars`, "Draw equal parts", «Рисуй равные части», of the module's catalog; the class is the new `share-in-parts`; the title is the topic's, "Sharing in parts", «Делёж частями», 13 characters. The traps are the topic's mistakes `parts-miscounted`, `one-part-for-several`, `equal-shares`, `answered-other-question` and `stopped-early`; each option below that turns the chip «Ловушка» on is flagged so in the lesson, every other wrong tap gets its words alone.

One word means one thing to the child: a bar is one share, a part one of its equal pieces, the extra parts those by which one bar is longer, a bracket what a number covers — «полоска», «часть», «лишние части», «скобка». The word ratio and the sign "3 : 5" never stand; division is ÷ in both languages.

| Stage | What the child does | How | What is checked | Kind | Evidence |
|---|---|---|---|---|---|
| 1 Загадка | how many of 70 nuts Tik takes: 3 parts to him, 4 to Tuk | a tap on a number, or «Пока не знаю» | nothing | `bars` | none |
| 2 Ключ | five steps on blue and yellow tiles: ring the extra parts, choose how to find one part, write its number, count the parts in all, choose the tiles in all | taps on parts, a pick in the tutor's panel, a tap on a number, a pick, a tap on an option | steps 1 and 3 at «Проверить», the others at the tap | `bars` | none |
| 3 Развилка | tries three numbers for one part when 48 is what Nora has, then taps how many Emil has | a pick in the tutor's panel, then a tap on an option | the pick, then the option at the tap | `bars` | none |
| 4 Сам | four tasks of the topic; the mockup shows the third, the barrel | the pen, for the child's own work, and a tap for the answer | the answer, by the task's key | `bars` | the tasks' attempts |
| 5 Узнай | which of three tasks is of today's class, without solving it | a tap on a task | the tap | `cards` | none |
| 6 Шкатулка | the squirrels again: write one part's number, choose Tik's nuts, then why | a tap on a number, on an option, then a pick | step 1 at «Проверить», the others at the tap | `bars` | none |

The three problems are the three things a number can cover: Ключ's 42 only the extra parts, Развилка's 48 one share, Загадка's 70 all of them.

### Ключ

"For every 2 blue tiles on a floor there are 5 yellow ones. There are 42 more yellow tiles than blue ones. How many tiles are there in all?" — «На каждые 2 синие плитки на полу — 5 жёлтых. Жёлтых на 42 больше, чем синих. Сколько всего плиток?» Two scenes, laid alike, so nothing moves between them and the rings of step 1 stay on their parts:

- `key`, steps 1 to 3: `{"strips": {"bars": [{"id": "blue", "label": "Blue", "units": 2, "color": "blue"}, {"id": "yellow", "label": "Yellow", "units": 5, "color": "yellow"}], "braces": [{"more": "yellow", "than": "blue", "number": 42}, {"all": true, "number": "?"}]}, "operations": {"write": {"numbers": [6, 14, 21, 42]}}, "goal": {"value": {}}}`, its key 98;
- `tiles`, steps 4 and 5: the same bars and braces with `"unit": 14`, the number told in every part, no `operations`, and the options 56, 70, 98 and 112 where the numbers to write stood; its key 98.

| Step | Role | The child | Right | A wrong mark or state and the lesson's answer |
|---|---|---|---|---|
| 1 | Заметить | rings the extra yellow parts, neighbours joined into one ring; the bracket of 42, `brace-1`, is hidden, its room kept, for it would show which parts they are | rings on `yellow-3`, `yellow-4`, `yellow-5` | a ring on `blue-1` or `blue-2`: "That is a blue part. Look for the extra parts on the yellow bar."; on `yellow-1` or `yellow-2`: "This part has a blue part to match. Ring only the extra ones."; an extra part with no ring: "Is every extra yellow part in a ring?" |
| 2 | Проба | the bracket appears; in the tutor's panel the child picks how to find one part | "42 ÷ 3" | "42 ÷ 5" — the trap `parts-miscounted`: "5 is all the yellow parts. The 42 covers only the extra ones."; "42 ÷ 7" — `parts-miscounted` too, and a whole number, so nothing but the picture stops it: "7 is all the parts, blue and yellow. The 42 covers fewer." |
| 3 | Проба | taps one of 6, 14, 21, 42; the widget writes it in every part of both bars | the state `{"written": 14}`, which meets the scene's goal `value` | the state as the view lays it, `{"written": null}`, the first entry: «Лист пуст», no mistake counted, "Tap a number under the bars: it goes into every part."; 42 — the trap `one-part-for-several`: "42 is the 3 extra parts together, not each of them."; 21: "3 parts of 21 make 63. They must make 42."; 6: "3 parts of 6 make only 18. They must make 42." |
| 4 | Проба | the scene `tiles`, its options hidden; picks how many parts there are in all | "7 parts" | "5 parts" — the trap `parts-miscounted`: "5 parts are only the yellow tiles. Are there others on the floor?"; "3 parts": "3 parts are the extra yellow tiles. The question is about all of them." |
| 5 | Вывод | the options appear; taps how many tiles there are in all, a single choice judged at the tap | `option-98` ringed | 70 — the trap `answered-other-question`: "70 is only the yellow tiles. Add the blue ones."; 56: "56 is 4 parts. Count both bars: there are 7."; 112: "112 is 70 and 42. But the 42 are in the 70 already." |

Step 1's `tap_on` is all seven parts, `joined`. Step 2 needs no expectation of the rings; step 5 expects the rings of step 1 and `option-98`. Every pick is of 12 characters at most, for `app` stands such options in one row, in sight with the bars on a phone; the question they answer is the step's instruction.

### Развилка

"Nora and Emil share stamps. Nora gets 3 parts and Emil gets 5. All the parts are equal. Nora has 48 stamps. How many does Emil have?" — «Нора и Эмиль делят марки. Норе — 3 части, Эмилю — 5. Все части равны. У Норы 48 марок. Сколько у Эмиля?» The number is one share now.

- Step 1 lays `fork`: Nora 3 parts, Emil 5, the brace `{"over": "nora", "number": 48}`, `"operations": {"suppose": {}}`, and neither a "?" nor a goal: a "?" under Emil would say 80 once 16 is supposed, before step 2 asks it. "How many stamps are in one part?" has three options in the tutor's panel, each playing one move from the step's position: "48" — the trap `one-part-for-several`, `{"suppose": {"unit": 48}}`: "48 in a part: Nora's 3 parts make 144! But 48 is all she has."; "48 ÷ 8" — the trap `parts-miscounted`, `{"suppose": {"unit": 6}}`: "6 in a part: Nora's 3 parts make only 18. The 48 is hers alone."; "48 ÷ 3" — right, `{"suppose": {"unit": 16}}`: "16 in a part: Nora's 3 parts make 48. It fits!". The number supposed stands faint in every part, and the 48 of the brace it breaks is ringed in red.
- Step 2 lays `stamps`: the same bars with `"unit": 16`, the "?" under Emil's and the options 16, 48, 80 and 128, its key 80. 48 — the trap `equal-shares`: "Not the same as Nora: she has 3 parts, and Emil has 5."; 16 — the trap `stopped-early`: "16 is one part. Emil has 5 of them."; 128: "128 is both children together.". The praise says the lesson's thought: "Nobody has just one part, but one part told you everything!"

### Сам

Four tasks of the class, each the twin of a task of the topic, its statement, key, options and order, traps, techniques, leading question, simpler case and leak phrases kept, its scene strips, its slot `choice` mapped by `option_keys` from the proof; the scenes lay no options and play no move. The keys stand fifth, third, second and fourth:

| Task | Twin of | Difficulty | The scene | Key |
|---|---|---|---|---|
| `ratio-sharing-bars-paper-cranes-of-two` | `ratio-sharing-paper-cranes-of-two`, a share from the whole | 1 | Teo 2 parts, Ines 3; 450 by both; "?" over Ines | 270 |
| `ratio-sharing-bars-canoes-on-a-lake` | `ratio-sharing-canoes-on-a-lake`, of the reference tasks, one share told | 2 | Rowing 5 parts, Canoes 2; 16 over Canoes; "?" over what Rowing has more | 24 |
| `ratio-sharing-bars-drink-in-a-barrel`, which the mockup shows | `ratio-sharing-drink-in-a-barrel`, of the reference tasks, three things in a mixture | 3 | Water 5 parts, blue, Apple 7, green, Cherry 3, red; 240 over what Apple has more than Cherry; "?" over Water | 300 |
| `ratio-sharing-bars-letters-and-parcels-in-a-van` | `ratio-sharing-letters-and-parcels-in-a-van`, the whole from the difference | 3 | Parcels 2 parts, Letters 9; 420 over what Letters has more; "?" by both | 660 |

The cranes and the letters are of the pool and have passed its gates of help, of the blind answer and of originality, G17, G10 and G11, so the lesson takes them as they stand there. The canoes and the letters have no picture in the pool; their twins lay the bars, the first step of the way, and leave to the child which parts the number covers, as grade 3's do. Where a picture of the pool has a colour the kind has not — Cherry's pink, Ines's orange —, the twin's bar takes one of the kind's four or none: no statement of the four names a colour.

Off the lesson, on the handwriting sheet: two sentences joined by the thing they share, for the bars would do the joining; a gift, a purchase or a sale, whose bars are cut anew; lots of things drawn in a basket, another picture. No task of difficulty 4 is a twin: those of the pool are of these two forms, or tell a part of its own number too thin for the kind, or name white wool, a colour the kind has not.

No text of the lesson writes a leak phrase of a task of the topic as the reference tasks and the pool have them now, in English; the Russian ones come with the translation of the pool, and the leak check of the lesson reads both.

### Узнай

Three cards of tasks of `cards`, the class the second; one tap answers, as in every lesson built, so the map's four cards with two of the class are not taken:

- "Ivo has 3 times as many pens as May. Zoe has 2 more than Ivo. Together they have 65. How many has May?" — "There May has just one part, and it measures the others: that is “One measure for three”.";
- "For every 4 red flags there are 3 green ones. There are 20 red flags. How many green flags are there?" — the class: "Yes! 4 parts to 3, all equal, and nobody has just one.";
- "Two fifths of a book are 30 pages. How many pages are in the book?" — "There one book is cut into parts: that is “Several equal parts”."

The two titles are those of the briefs of `compare-groups` and `fractions` of grade 4, «Одна мерка на троих» and «Несколько долей»: whoever builds the lesson reads them again in `lessons/*.yaml`. The tap on the class shows its signs: for every 4 … there are 3 …; one gets 3 parts, the other 5; one number: all, one share, or how many more.

### Загадка and Шкатулка

"Two squirrels, Tik and Tuk, share 70 nuts. Tik takes 3 parts and Tuk takes 4 parts. All the parts are equal. How many nuts does Tik take?" — «Две белки, Тик и Тук, делят 70 орехов. Тик берёт 3 части, а Тук — 4 части. Все части равны. Сколько орехов берёт Тик?» The scene `riddle`: Tik 3 parts, Tuk 4; 70 by both; "?" under Tik's; the options 10, 30, 35 and 40, the key 30. The Riddle takes the guess by the kind's tap on an option. Шкатулка, a segment of its own after Узнай, asks it again in three steps, with the same statement; the step that asked which parts the number covers is not a step of its own here: the numbers to write and the reasons ask it.

1. The scene `box`, the numbers 7, 10, 35 and 70 to write: the number of one part, the state `{"written": 10}`, which meets the goal `value`: "It fits: 7 parts of 10 make 70."; `{"written": null}`, the view's own, «Лист пуст»: "Tap a number under the bars: it goes into every part."; 35 — the trap `equal-shares`: "35 is half of the nuts. But there are 7 parts here, not 2."; 70 — the trap `one-part-for-several`: "70 is all the parts together, not each of them."; 7: "7 is how many parts there are. 7 parts of 7 make only 49."
2. The scene `nuts`, `"unit": 10` told and the options: `option-30` right, "3 parts of 10 make 30. Check: 30 + 40 = 70."; 10 — the trap `stopped-early`: "10 is one part. Tik takes 3 of them."; 35 — the trap `equal-shares`: "35 is half. But Tik takes fewer parts than Tuk."; 40: "40 is what Tuk takes. The question is about Tik."
3. Why 30, a pick of four with no move, the options hidden: "70 is 7 parts, and Tik takes 3" and "My grown-up knows why now", «Взрослый уже знает почему», right: "That's it! First see which parts the number covers, then find one part."; "Because 30 is one part" — the trap `one-part-for-several`: "One part is 10. Tik's 30 is 3 parts."; "Because they share 70 in halves": "Half is 35. But Tik takes 3 parts, and Tuk takes 4."

Then the card of the technique. In the module it is the catalog's, with no example of the lesson; the mockup shows one, Ключ's 42.

## The numbers, checked

- Ключ keeps the map's step and its 2 parts to 5, but not its 33, 11 and 77: 33 shared by 3 is the very sum of grade 3's Key of `compare-groups`. 42 divides by 3 and by 7, so the trap of all the parts comes out a whole number. The map's second step, a choice of one part's number, asked the same as the third, which writes it: the second now chooses the way, and the third the number. The tiles are blue and yellow, not grey and white: the kind draws a bar in the colour its word names, and has red, blue, green and yellow.
- Развилка keeps the map's 3 parts to 5, but not its 24, 8 and 40: the reference task of the canoes has a part of 8, 40 rowing boats and the answer 24. The third way is "48 ÷ 8", for `equal-shares` is no number of a part: it stands among the options of step 2.
- Загадка's 70, 10 and 30 are the map's. No task or reference task of the topic and no example of its idea has the numbers of the three problems together.
- Every scene of `bars` above, the four of Сам among them, was given to the kind's own solver as it stands and proven to its key; each move of Развилка is legal, and the states of the steps that write meet the goal.
- Every sentence is of 20 words at most, every statement of 90 at most, every number under 1000.

## The mechanics, beyond the first lesson

The sheet, the tool bar, «Проверить», the verdicts and their rings, the tutor's panel, the stages' pop-over with «Для взрослого» at its foot, the end and the phone's layout are the younger grades', unchanged. What differs:

- **The widget** is one panel of `bars` in its mode of strips: a bar for each share under its name, all to one scale; a brace over what one bar has more, under a bar, or at the right by all, there with the "?" in Ключ. No bar has a part of its own number, and `cut` and `take` play in no scene.
- **The parts**, by the kind's names, on which the marks are put: a unit `"yellow-3"`, a brace by its place `"brace-1"`, a number to write `"number-14"`, an option `"option-98"`.
- **Hints** show a part by `highlight`, never the answer: the riddle `tik` with `tuk`; Ключ's steps `blue`, `brace-1`, `yellow-3`, `brace-2`, `blue` with `yellow`; Развилка's `nora`, then `emil`; Шкатулка's `brace-1`, `tik`. The words are in the mockup's steps.
- **The pen** draws on every step but the riddle, Узнай, Шкатулка's choice of why and its card, and nothing reads it.
- **The phone**, 390 × 844: the panel 298 wide, about 215 high with a row of numbers or options and 235 on Развилка's second step. The numbers to write and the options never stand together, which is why Ключ and Шкатулка have a second scene that tells the unit. Every statement of the lesson's own is of four lines and every instruction of one, in both languages, so the panel stays in its place from step to step and the options are in sight after a wrong answer too.

## What this lesson needs that is not there yet

- **Nothing** for the Riddle, the Key, the Fork, Узнай and the Box: the scenes stand among the vectors of `bars` and `cards` in `widgets` as `ratio-sharing-4-riddle`, `-key`, `-tiles`, `-fork`, `-stamps`, `-box`, `-nuts` and `-recog`, the four of Сам under the names of their pool tasks.
- **Wishes for Сам alone, which do not hold the lesson**: more colours of a strip than four, white among them, and a thinner part of its own number — 30 beside parts of 80 is refused —, for the kites and the wool of the pool, tasks of difficulty 4.
- **A touch in Сам**, the debt row Д360: these scenes play no move, so nothing is lost.

## Where the work falls

- **`widgets`**: the vectors and the lesson's walk in the browser, `template/bars-ratio-sharing-4.engines.test.ts`; the kind's code is unchanged.
- **`modules`**: `lessons/ratio-sharing.yaml` of `olympiad-tasks-4`, the class `share-in-parts` with its title, description and signals, the four tasks of Сам and the Russian. The module's words win over the mockup's where they differ: the cups of the barrel are «стаканы», as in the pool, the bar of the rowing boats is «Вёсельные».
- **The format, `canvas` and `app`**: nothing new.
- **Seen in `app`'s player on a phone**: the barrel's statement takes eight lines in Russian, its three bars are in sight all the same, and the answers open under them, not over; the four reasons of "why" are all in sight, after two wrong ones too. In English the three cards of Узнай stand in a row about 95 wide, and the kind's tag "my choice" touches the first line of the chosen one: it is read, and the kind draws it so in every lesson.

## The adult's card

- **Today's idea**: things are shared in parts: one gets 3 parts, the other 5, and all the parts are equal. Nobody has just one part, so the child has to find it. The point is to see how many parts the number of the task covers: all of them, one share, or only those by which one is ahead.
- **Draw it**: a bar of equal boxes for each, as many boxes as there are parts; a bracket over the boxes the number speaks of, and the number shared among them — "3 parts are 48, so a part is 16 and 5 parts are 80".
- **Spot such a task**: "for every 3 … there are 5 …"; "one gets 3 parts and the other 5, all equal"; one number is told: how many in all, how many one has, or how many more.
- **Ask, don't tell**: "Which boxes does this number fill?", "How many parts is that?", "Who is the question about? How many parts do they have?"
- **Mistakes and what to say**: takes one share for one part — "How many parts does the drawing give them?"; shares "how many more" by all the parts — "Show me the boxes that stick out."; shares equally — "Are the two bars alike?"; finds one part and stops — "Whose part is it? Does anybody have just one?"
- **Please don't**: name the sum, "share it by 3"; draw the bars for the child; say "ratio" or "three to five": "parts" is enough for now.
- **A game, five minutes, no screen**: lay beans in two heaps by equal handfuls of 2, 3 or 4, 3 handfuls to one heap and 5 to the other. Tell just one number: how many in all, how many in the first heap, or how many more in the second. The child finds how many are in a handful. Then swap.
- **How to praise**: the way, not the answer — "You first saw which parts the number covers, and only then shared."
