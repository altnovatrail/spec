# The interactive lesson «What stays the same», grade 5

A brief and a mockup for an interactive lesson of the course "Olympiad Maths", grade 5, on the topic `ratio-sharing` of `olympiad-tasks-5`. Grade 4's lesson of the topic, [lesson-4-ratio-sharing/](../lesson-4-ratio-sharing/README.md), is its model, not its text: there one ratio, never called so, was told by "3 parts to 5", and the child asked how many parts a number covers. Here the word ratio and the sign 2 : 3 stand, and there are two ratios of one story, before and after something came, went or passed over. A part of the one is not as large as a part of the other, so parts of the two may not be counted together; the child looks for what has not changed, cuts it into the same number of parts in both rows, and only then counts. It keeps the shape of the younger grades — six stages on the sheet, every complex component one panel of a standard widget kind — and the rule of lessons: each step is deterministic, the child tapping the panel or an option and the program giving the verdict on the device at once, with no AI; the pen draws on every step, and nothing reads it. The kind is `bars` in its mode `ratio`. Where this brief differs from the documents, the documents win until a task changes them.

What a lesson on the sheet is, what a step of state and a fork are and how each is judged are the entries of the decision log and the format's lesson; this brief says what this lesson adds to them, and what is open. Which topic of grade 5 stands on which kind is [the map of the lessons of grade 5](../course/lessons-grade-5.md).

## The files

- `Main.dc.html` — the whole lesson, one component, with its props `device`, `ipad` or `phone`; `lang`, `en`, the default, or `ru`; and `at`, the place in the lesson it opens at: `riddle`, `riddle-picked`, `riddle-hint`, `stages`; `key-1` to `key-5`, each with its `-hint` and `-right`, `key-1-wrong`, `key-2-wrong`, `key-2-over`, `key-3-trap`, `key-4-trap`, `key-5-trap`; `fork`, `fork-trap`, `fork-over`, `fork-hint`, `fork-right`, `fork-2`, `fork-2-wrong`, `fork-2-hint`, `fork-2-right`; `solo`, `solo-wrong`, `solo-right`; `recog`, `recog-wrong`, `recog-right`; `box`, `box-wrong`, `box-hint`, `box-right`, `box-2`, `box-2-trap`, `box-2-hint`, `box-2-right`, `box-why`, `box-why-wrong`, `box-card`; `end`, `end-stages`, `end-adult`. In the script are the scenes, the steps, each with its words in both languages and its check as the module's file would write it — a state of the widget or a pick —, the panel laid by the kind's sizes, and the class `Component`.
- Eight boards, each importing `Main` at one place. In Russian on an iPad: `Klyuch-lovushka` (`key-3-trap`), `Razvilka` (`fork-trap`), `Sam` (`solo-wrong`), `Konec-vzroslyy` (`end-adult`); in Russian at 390 × 844: `Phone-klyuch` (`key-2`), `Phone-sam` (`solo`); in English on an iPad: `En-klyuch` (`key-2-right`), `En-razvilka` (`fork-right`).
- In the mockup a mouse is both the pen and the finger; «нажать за ребёнка» makes a step's taps, wrong or right.
- The panel is the mockup's own drawing of the mode; the look of a strip, a cut and a bracket is `widgets`' own.

## The lesson

About 15 minutes, six stages. The technique is `draw-bars`, "Draw equal parts", «Рисуй равные части», of the module's catalog; the class is `share-in-parts`, grade 4's ID with grade 5's own title, description and signals. The title is "What stays the same", «Что не изменилось», 17 characters: the topic's own, "Ratios", names no thought, and grade 4's names another. The traps are the topic's mistakes `parts-miscounted`, `one-part-for-several` and `stopped-early`; each option below that turns the chip «Ловушка» on is flagged so in the lesson, every other wrong pick gets its words alone.

One word means one thing to the child: a part is one of the equal pieces of a row, a row is «Было» or «Стало», before or after, the bracket what a number covers; to cut is to cut every part of one row alike. A ratio is written with spaces that do not break, 2 : 3, so that no line ends inside it. Division is ÷ in both languages.

| Stage | What the child does | How | What is checked | Kind | Evidence |
|---|---|---|---|---|---|
| 1 Загадка | how many dogs, when 2 dogs to a cat become as many cats as dogs | a tap on a number, or «Пока не знаю» | nothing | `bars` | none |
| 2 Ключ | five steps on red and blue beads: what has not changed; cut the parts until it matches; how many parts came; how many beads in one; how many at first | a pick in the tutor's panel, taps on the cards that cut, three picks | step 2 at «Проверить», the others at the tap | `bars` | none |
| 3 Развилка | tries three numbers of shells when some pass from Lena to Tom, then says which number did not change | two picks in the tutor's panel, a number cutting the row by itself | the pick | `bars` | none |
| 4 Сам | four tasks of the topic; the mockup shows the third, the boats | the pen, for the child's own work, and a tap for the answer | the answer, by the task's key | `bars` | the tasks' attempts |
| 5 Узнай | which two of four tasks are of today's class, without solving them | taps on two cards | at «Проверить» | `cards` | none |
| 6 Шкатулка | the dogs again: cut, count, then why | taps on the cards that cut, two picks | step 1 at «Проверить», the others at the tap | `bars` | none |

The lesson goes through two of the three things that stay: in Загадка, Ключ and Шкатулка one of the two amounts, in Развилка both together. The third, the gap between them, is met in Узнай, by the ages, and is the last task of Сам, the oak and the pine: the thought is carried over by the child.

### Ключ

"Red and blue beads are in the ratio 2 : 3. Then 27 red beads are added, and the ratio is 7 : 6. How many beads were there at first?" — «Красные и синие бусины — в отношении 2 : 3. Добавили 27 красных, и отношение стало 7 : 6. Сколько бусин было сначала?»

One scene for all five steps: `{"ratio": {"kinds": [{"id": "red", "label": "Red", "color": "red"}, {"id": "blue", "label": "Blue", "color": "blue"}], "before": [2, 3], "after": [7, 6], "stays": "blue", "change": 27}, "operations": {"split": {}}, "goal": {"amount": {"of": "both", "at": "before"}}}`, its key 90. Its `view` hides the ten cards that cut, `split-before-1` to `split-after-5`, on every step but the second, their room kept, so nothing moves; from step 3 on it plays the move `{"split": {"row": "before", "into": 2}}`. Till the rows match, the kind draws all parts of one width and says that the parts of the rows may differ in size; once they match, it says that all parts are equal and lays the parts that came under a bracket of 27.

| Step | Role | The child | Right | A wrong answer and the lesson's words |
|---|---|---|---|---|
| 1 | Заметить | picks what has not changed | "Blue" — "Yes! Nobody touched the blue ones: 3 parts above and 6 parts below are the same beads." | "Red": "27 red beads were added, so there are more red ones now."; "All together": "All together there are 27 more now. Which colour did nobody touch?" |
| 2 | Проба | taps a number under a row, which cuts every part of it, until blue has the same number of parts in both | the state `{"split": {"before": 2, "after": 1}}`, which meets the scene's goal `amount` | the state as the view lays it, `{"split": {"before": 1, "after": 1}}`, the first entry: «Лист пуст», no mistake counted, "Tap a number under a row: it cuts every part of that row."; before 1, after 2: "Now blue has 3 parts above and 12 below. Tap 1 again, and cut the other row."; before 3, after 1: "Now blue has 9 parts above, but 6 below. That is too many."; before 4, after 2, which matches and meets the goal too, but would change the numbers of the steps after it: "Blue matches: 12 and 12. But larger parts will do too: tap 1 below, and cut above again."; any other: "Count the blue parts above and below. The two numbers must be the same." |
| 3 | Заметить | picks how many red parts came | "3 parts" — "Right: 4 red parts above, 7 below. So 3 parts came." | "5 parts" — the trap `parts-miscounted`: "7 − 2 is 5, but those 2 parts were larger. Cut in two, they make 4."; "7 parts": "7 is all the red parts below. Some of them were there before." |
| 4 | Проба | picks how many beads are in one part | "9" — "Right: 27 ÷ 3 = 9. And every other part holds 9 beads too." | "27" — the trap `one-part-for-several`: "27 is all 3 new parts together, not one of them."; "3": "3 is how many parts came. How many beads are in each?" |
| 5 | Вывод | picks how many beads there were at first | "90" — "4 + 6 = 10 parts, and 10 × 9 = 90. Check: 36 red and 54 blue; with 27 more, 63 red to 54 blue is 7 : 6." | "45" — the trap `parts-miscounted`: "45 is 5 parts of 9. But the 5 parts of 2 : 3 are cut now, so there are more."; "54": "54 is only the blue beads. Add the red ones."; "117": "117 is after the 27 beads came. The question is about before." |

The options of the picks stand in the tutor's panel, not in the widget: with a row of options of its own the panel is 373 high on a phone, over what a phone shows at once. Each is of 12 characters at most, so they stand in one row.

### Развилка

"Lena and Tom have shells in the ratio 7 : 2. Lena gives Tom 14, and now the ratio is 2 : 1. How many shells do they have in all?" — «Ракушки Лены и Тома — в отношении 7 : 2. Лена дала Тому 14, и отношение стало 2 : 1. Сколько ракушек у них вместе?» Neither has as many as before; what stays is both together. The scene: `{"ratio": {"kinds": [{"id": "lena", "label": "Lena"}, {"id": "tom", "label": "Tom"}], "before": [7, 2], "after": [2, 1], "stays": "both", "change": 14}, "operations": {"split": {}}, "goal": {"amount": {"of": "both", "at": "after"}}}`, its key 126. The two strips of a row stand end to end.

- Step 1, "How many shells are there in all?", three options, tried in any order, each from the view's own state:
  - "42" — the trap `parts-miscounted`, 14 taken for one of the 3 parts below. It has no move, for nothing is cut in that thought: "3 × 14? Tom got 14 more, but he has 1 part now, not 2. So a part below is larger!";
  - "84" plays `{"split": {"row": "after", "into": 2}}`: "That is 6 parts of 14. But 6 below and 9 above are not the same, and no shell was lost.";
  - "126", right, plays `{"split": {"row": "after", "into": 3}}`, which meets the goal: the rows come to one length, the part that passed lies under the bracket of 14, and "9 parts above and 9 below: it fits. One part passed to Tom, so it is 14, and 9 × 14 = 126."
- Step 2 opens on that state, the cards hidden, and asks "Which number did not change?": "In all", right: "Yes! The shells only changed hands. So all of them together are the measure for both rows."; "Lena’s": "Lena gave 14 shells away, so she has fewer now."; "Tom’s": "Tom got 14 shells, so he has more now."

### Сам

Four tasks of the class, each the twin of a reference task of the topic, which are final: its statement, key, options and order, traps, techniques, leading question, simpler case and leak phrases are kept, its slot `choice` mapped by `option_keys` from the proof. The scenes lay no options and play no move: the child cuts with the pen. The keys stand third, second, fourth and fifth.

| Task | Twin of | Difficulty | The scene | Key |
|---|---|---|---|---|
| `ratio-sharing-bars-flutes-in-a-parade` | `ratio-sharing-flutes-in-a-parade`, one ratio of three amounts | 1 | the mode `strips`: Singers 5 units, Drummers 2, Flutes 4; `{"more": "singers", "than": "drummers", "number": 36}`; `{"over": "flutes", "number": "?"}`; the goal `value` | 48 |
| `ratio-sharing-bars-pigeons-leave-a-roof` | `ratio-sharing-pigeons-leave-a-roof`, one amount stays | 2 | Pigeons and Gulls, 7 : 5, then 3 : 5; `stays` `gulls`, `change` 48; `gulls` after | 60 |
| `ratio-sharing-bars-boats-between-harbours`, which the mockup shows | `ratio-sharing-boats-between-harbours`, both together stay | 4 | East and West, 5 : 1, then 4 : 5; `stays` `both`, `change` 84; `west` after | 120 |
| `ratio-sharing-bars-oak-and-pine-by-a-mill` | `ratio-sharing-oak-and-pine-by-a-mill`, the gap stays | 5 | Oak and Pine, 3 : 1, then 8 : 5; `stays` `gap`, `change` 35; `oak` after | 80 |

Where a reference task has no picture, its twin lays the rows, the first step of the way, and leaves the cut to the child; the panel says that the parts of the rows may differ, not which row to cut.

The fifth reference task, of difficulty 3, `ratio-sharing-sheep-and-geese-in-meadow`, stays off: three amounts joined by two ratios, a ratio for the answer, and the mode holds neither. So no task of Сам is of difficulty 3. The pool, its gates passed since, fills the place no better. Of its seven tasks of that difficulty the mode holds one, the boxes off a lorry, and its key, 120, is that of the boats; the theatre's balcony has 11 parts in a row, over the kind's ten; the penguins and the carp ask how many moved, which no goal asks; the tickets and the scarves join three amounts, and the trams want a ratio.

### Узнай

Four cards of `cards`, two of them of the class; the child rings both and taps «Проверить», the step being one of marks, so the scene has no goal:

- "The ages of Liv and her uncle are in the ratio 1 : 4. In 6 years it will be 2 : 5. How old is Liv?" — the class;
- "Two jars hold 70 buttons. 12 go from one to the other, and now both hold the same number. How many were in each?" — `compare-groups`: "There both jars end up equal, and you go back from the end. That is “Start from ‘now’”.";
- "Red and blue cups are in the ratio 1 : 3. Put in 10 red ones, and it is 2 : 3. How many are blue?" — the class;
- "A third of a rope is cut off, then a half of the rest. 20 metres are left. How long was the rope?" — `fractions`: "There is one rope, and each part is taken of what is left. That is “A part of the rest”."

The praise names what stays in each: "In one the gap in years stays, in the other the blue cups." The first title is that of the brief of `compare-groups`, «От „стало“ к „было“» in Russian; the second is that of the brief of `fractions`, «Доля остатка»: whoever builds the lesson reads both in `lessons/*.yaml`.

### Загадка and Шкатулка

"In a yard there are 2 dogs for every cat. Then 3 more cats come, and now there are as many cats as dogs. How many dogs are there?" — «Во дворе на каждую кошку — 2 собаки. Пришли ещё 3 кошки, и их стало столько же, сколько собак. Сколько собак?» The scene `riddle`: Cats and Dogs, 1 : 2, then 1 : 1; `stays` `dogs`, `change` 3; `dogs` after; the options 3, 6, 9 and 12 in the panel, no `split`; its key 6.

Шкатулка, after Узнай, asks it again in three steps on the same ratios, with `split` and no options:

1. Cut until the dogs match: the state `{"split": {"before": 1, "after": 2}}`, which meets the goal `amount`: "The dogs have 2 parts above and 2 below. Now you may count parts."; the view's own state, before 1, after 1, the first entry, «Лист пуст»: "Tap a number under a row: it cuts every part of that row."; before 2, after 1: "Now the dogs have 4 parts above and 1 below. Tap 1 again, and cut the other row."; before 1, after 3: "Now the dogs have 2 parts above, but 3 below. That is too many."; before 2, after 4, which matches too: "The dogs match: 4 and 4. But larger parts will do too: tap 1 above, and cut below again."; any other: "Count the dogs’ parts above and below. The two numbers must be the same."
2. How many dogs, the cards hidden: "6", right, "2 parts of 3 dogs make 6. Check: 3 cats and 3 more are 6 too."; "3" — the trap `stopped-early`: "3 is one part. How many parts are the dogs?"; "9": "9 is the cats and dogs together at first. The question is about the dogs."
3. Why 6, a pick of four: "The dogs stayed: 2 parts of 3" and "My grown-up knows why now", right: "That’s it! What stays the same is the measure for both rows."; "All parts were alike from the start" — the trap `parts-miscounted`: "Not before the cut: one part below was 2 small ones."; "The cats stayed the same": "3 cats came, so there are more cats now. Who did not change?"

Then the card of the technique, the catalog's in the module; the mockup shows an example too, the beads of Ключ.

## The numbers, checked

- **Загадка** has the map's numbers.
- **Ключ** keeps the map's 2 : 3, its blue that stays and its cut in 2, not its 8 red, 5 : 6 and 80. 80 is the key of the oak and the pine, a task of Сам, and the leak check refuses it in the lesson's words. And from 4 : 6 to 5 : 6 just one part comes, so "how many beads are in one part" would ask nothing. To 7 : 6 three parts come, and the trap 7 − 2 = 5 stands beside the 3.
- **Развилка** keeps the map's thought, both together stay, and its 2 : 1 after, not its 5 : 1, 12 and 72: the boats, a task of Сам, start from 5 : 1 too, and their small part is 12. The kind has no guess, `suppose`, in this mode, so a number tried plays the cut it stands for, and the trap, which stands for none, is answered in words.
- Every scene of `bars` above, the four of Сам among them, was read and proven to its key by the kind's own solver, over every state a child can reach: 6, 90, 126 and 6; 48, 60, 120 and 80. The states each step expects meet the scene's goal; beside them only the finer cuts named above meet it. Both moves of Развилка are legal; that of 84 does not meet the goal, that of 126 does. The scene of Узнай is read by `cards`.
- By hand: 36 : 54 is 2 : 3, 63 : 54 is 7 : 6; 98 : 28 is 7 : 2, 84 : 42 is 2 : 1. Of the ages, 6 and 24, then 12 and 30; of the cups, 10 and 30, then 20 and 30; the jars, 47 and 23; the rope, 60 metres.
- No scene repeats the ratios and the number of a reference task, or of a task of the pool as it stood; no text of the lesson outside Сам holds a key of the four or one of their leak phrases in English. The Russian phrases come with the translation, and the leak check of the lesson reads both.
- Every sentence is of 20 words at most, every number under 1000.

## The mechanics, beyond the first lesson

The sheet, the tool bar, «Проверить», the verdicts, the tutor's panel, the stages' pop-over with «Для взрослого» at its foot, the end and the phone's layout are the younger grades', unchanged. What differs:

- **The widget** is one panel of `bars` in its mode `ratio`: the two amounts by their colours, the row before, the change in words, the row after, and under the rows whether the parts are of one size. In Сам's first task alone it is the mode `strips`.
- **A tap on a card** `split-before-3` cuts every part of its row anew; the same number again is refused, and 1 takes the cut away. No card is a mistake by itself: the verdict comes at «Проверить».
- **Hints** show a part by `highlight`, never the answer: the riddle `before`; Ключ's steps `change`, `before-blue` with `after-blue`, `before-red` with `after-red`, `after-red`, `before`; Развилка's `change`, then `before` with `after`; Шкатулка's `before-dogs` with `after-dogs`, then `after-dogs`.
- **The phone**, 390 × 844: by the kind's own layout the panel, 298 wide, is 327 high in Ключ and Шкатулка, 301 in Загадка and 277 in Развилка; on an iPad 444, 406 and 376. With the statement, four lines in both languages, and the instruction, one line, a step comes to about 500, near the greatest height a phone shows whole.

## What this lesson needs that is not there yet

- **Of the kind, nothing** for the Riddle, the Key, the Fork, Узнай and the Box: the mode `ratio`, its goal `amount`, its move `split` and its hidden parts are built. The vectors there are of the map's numbers; the lesson's task adds this lesson's.
- **To be looked at in `app`'s player on a phone**: the cards that cut are 32 × 30 in the panel's own points and shrink with the sheet. In the mockup they come to about 25 high and in a smaller sheet would fall under 24; if they do in `app`, the kind needs taller cards on a phone. Between a step of picks and the step of cuts the mockup scales the sheet anew, because the tutor's panel is taller on a pick; `app`'s own fit decides whether the panel keeps its size.
- **The room of the hidden cards** stays blank on four steps of Ключ. That is on purpose, for nothing moves; whether it reads as a hole is for the look in `app`.
- **In Развилка the cards stay in sight and take a tap** while a pick is asked: `app` returns the scene to its position at the next option, and no verdict reads the cut. It is to be tried in the player.
- **Wishes for Сам alone, which do not hold the lesson**: an answer that is a ratio, and three amounts joined by two ratios, for the sheep and the geese and their like in the pool.

## Where the work falls

- **`widgets`**: the vectors `ratio-sharing-5-riddle`, `-key`, `-fork`, `-box` and `-recog` and the four of Сам under their names, and the lesson's walk in the browser; the vectors of the map's numbers may go. The kind's code is unchanged.
- **`modules`**: `lessons/ratio-sharing.yaml` of `olympiad-tasks-5`, the class `share-in-parts` with grade 5's title, description and signals — a ratio before, another after; some come, go or pass over; ages now and in some years —, the four tasks of Сам and the Russian. The module's words win over the mockup's where they differ: the Russian of the boats is the mockup's own until the topic is translated.
- **The format, `canvas` and `app`**: nothing new, unless the look on a phone asks for it.

## The adult's card

- **Today's idea**: a ratio, 2 : 3, tells how many equal parts each one has, but not how large a part is. When some are added or passed over, the ratio is another, and its parts are of another size. Only what has not changed can compare them: one of the amounts, both together, or the gap between them. Cut it into the same number of parts before and after, and all the parts are alike.
- **Draw it**: two rows, "before" and "after", two bars in each. Shade what has not changed. Cut its parts until both rows have the same number, and cut the other bar of that row the same way: 2 : 3 is 4 : 6, now 7 : 6, so 3 parts are 27.
- **Spot such a task**: one ratio before and another after; some were added, taken or passed over, and that number is told; ages now and in some years.
- **Ask, don't tell**: "What has not changed?", "Is a part above as large as a part below?", "How many parts does this number fill?"
- **Mistakes and what to say**: counts unlike parts together, 7 − 2 = 5 — "Are those parts of one size?"; takes the number told for one part — "How many parts came?"; thinks the ratio stays when both get the same number — "Try it: 1 and 2, and one more for each."; gives the number after for the one before — "Which time is the question about?"
- **Please don't**: tell the cut, "multiply by 2"; solve it by an equation with a letter; draw the rows for the child.
- **A game, five minutes, no screen**: lay out 3 beans and 6 pieces of pasta: that is 1 : 2. The child's eyes are shut while you add 2 or 3 beans and tell only the new ratio, 5 : 6 or 1 : 1. The child says, without looking, how many you added. Then swap.
- **How to praise**: the way, not the answer — "You first looked for what has not changed, and only then counted."
