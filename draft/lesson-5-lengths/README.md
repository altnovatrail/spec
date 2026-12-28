# The interactive lesson «What a cut adds»

A brief, and its mockup, for the interactive lesson of the course "Olympiad Maths", grade 5, on the topic `lengths` of `olympiad-tasks-5`, "Lengths and perimeter". It carries on [lesson-4-lengths/](../lesson-4-lengths/README.md), "A side in parts", with its kind and its six stages, and teaches grade 5's step: a straight cut makes two new edges, one on each side of it, so the ways round all the parts together are the way round the sheet and every cut twice — and back, from all the edges to one cut. That a cut inside is no edge of the whole is grade 3's step, and that a long side is said by short ones is grade 4's: the lesson uses neither. By the rule of lessons each step is deterministic: the child taps numbers, edges and options, and the program draws the marks and gives the verdict on the device at once, with no AI, at «Проверить» or, for a single choice, at the tap; the pen draws on every step of Ключ, Развилка, Сам and Шкатулка, and no stroke is read. Where it differs from the documents, the documents win until a task changes them.

What a lesson on the sheet is, which marks a tap puts, which parts take them and how a step's marks are judged are the decision log's entries on the lesson on the sheet and on the taps of a lesson's step, and the format's check `marks`. What `dots` is — its scene, parts, moves, goals, panel and handles — is `widgets`' own architecture.

## The files

- `Main.dc.html` — the whole lesson, one component, with its props `device`, `ipad` or `phone`; `lang`, `en` (the default) or `ru`; and `at`, the place in the lesson it opens at: `riddle`, `riddle-picked`, `riddle-hint`, `stages`; for each step of Ключ, 1 to 6, `key-1`, `key-1-hint`, `key-1-wrong`, `key-1-right` and so on; `key-2-early`, the number right before the mats are pulled apart, and `key-2-pulled`, pulled apart with no number; `key-3-one`, one edge of the two; `key-6-trap`; `fork`, `fork-hint`, `fork-trap`, `fork-over`, `fork-right`, `fork-2`, `fork-2-hint`, `fork-2-wrong`, `fork-2-right`; `solo`, `solo-wrong`, `solo-right`; `recog`, `recog-wrong`, `recog-right`; `box`, `box-hint`, `box-trap`, `box-early`, `box-right`, `box-2`, `box-why`, `box-2-right`, `box-card`; `end`, `end-stages`, `end-adult`. Its template is in `<x-dc>`; the lesson's data, its words in both languages, the judge of the check `marks` and the class `Component` are in the script after it.
- Eight boards, each importing `Main` at one place: in Russian `Klyuch-lovushka` (`key-6-trap`), `Razvilka` (`fork-trap`), `Sam` (`solo-wrong`) and `Konec-vzroslyy` (`end-adult`) on an iPad, `Phone-klyuch` (`key-3-one`) and `Phone-sam` (`solo-wrong`) at 390 × 844; in English `En-klyuch` (`key-3-right`) and `En-razvilka` (`fork-right`) on an iPad.
- **Two languages.** The lesson's words are English, the module's source, under `lang="en"`, and Russian as the module's translation would give them under `lang="ru"`; the interface's labels follow the same prop, and so do the button of the panel and the unit of a length. The mockup's own notes, «макет · …», stay Russian in both. The Russian gives no gender to the child or the tutor.
- The panel is the mockup's own drawing of `dots`, each part where the kind lays it: a script held every part of every scene, on both devices, against the kind's own layout, and none was off. A mouse is both the pen and the finger: a press that stays put over a part that takes a tap now is a tap, anything else a stroke; «нажать за ребёнка» plays a step's taps, wrong or right. The mockup does not draw «Пока не знаю» on the riddle; `app` gives it.

## The lesson

About 15 minutes, six stages, with a small story: Zoe cuts sheets of felt into mats for cups and glues cord round each. The technique it gives is `mark-off`, "Tick them off" («Отмечай галочкой»). The trap is the topic's mistake `shared-once`, a cut counted for one of its two parts; beside it stand `missed-case`, `inner-sides-counted`, `two-sides-only`, `stopped-early` and `area-for-perimeter`. The class is `add-the-lengths`, the ID of the younger grades, in grade 5's words: "Tasks on the edges of all the parts" («Задачи на края всех частей»). The title, "What a cut adds", «Что добавляет разрез», is the lesson's own, has 20 characters in Russian and does not tell the answer.

| Stage | What the child does | How | What is checked | Kind | Evidence |
|---|---|---|---|---|---|
| 1 Загадка | how much cord goes round the two mats of one sheet | a tap on a number, or «Пока не знаю» | nothing | `dots`, a sheet cut apart | none |
| 2 Ключ | six steps on a sheet of six mats: its old edge, a cut, the two edges of a cut, all the cuts, their new edges, all the cord | a button and a number, two rings, a pick, three taps on numbers | steps 2 and 3 at «Проверить», the others at the tap | `dots`, a sheet cut apart | none |
| 3 Развилка | back from all the edges to one cut: chooses its length and sees what two such cuts would add; then why by 4 | two picks in the tutor's panel | each pick at its tap | `dots`, a sheet cut apart | none |
| 4 Сам | four tasks of the topic; the mockup shows the first, the two panes | the pen for the child's own work, and a tap for the answer | the answer, by the task's key | `dots`, a sheet cut apart | the tasks' attempts |
| 5 Узнай | finds a task of today's class among four, without solving it | a tap on a task | the tap | `cards` | none |
| 6 Шкатулка | the riddle's sheet again: pulls the mats apart, taps the cord, then chooses why | a button and a number, then a pick | the state at «Проверить», the pick at its tap | `dots`, a sheet cut apart | none |

**The sheet.** Every scene is one rectangle of `dots`, `sheet`, drawn to scale: its two lengths, `across` and `down`, its unit, and its cuts, each from side to side, by its place from the left or from the top; a way listed in `blank` has no length written. The move `apart`, the button «Раздвинуть» and «Сдвинуть» under the sheet, draws the parts away from each other: each cut becomes two violet edges, `cut-1:1` and `cut-1:2`, and the old edge stays black. One word means one thing to the child: the old edge, the sheet's own; a cut; a new edge, a side of a mat along a cut; the gap between two mats.

### Ключ

"Now Zoe cuts a larger sheet, 12 cm long and 9 cm wide, into six mats. She glues cord once round each mat, along its whole edge. How many centimetres of cord does she need?" The sheet is 12 by 9, the cuts down at 4 and at 8, `cut-1` and `cut-2`, and one across at 4, `cut-3`.

| Step | Role | The child | Right | A wrong tap or state and the lesson's answer |
|---|---|---|---|---|
| 1 | Заметить | taps the perimeter of the sheet before any cut | 42, "42: 12 + 9 + 12 + 9. That is all the edge there is before the cuts." | 21: "That is one length and one width. Go on until you are back at the same corner."; 48, for 4 × 12: "That is 4 × 12. But two of the sides are 9 cm long."; 108: "That many small squares cover the sheet. The perimeter goes round it." |
| 2 | Проба | pulls the mats apart, then taps the length of the cut that wears a "?" | the state `{"apart": true, "chosen": 9}`, "9 cm: this cut runs from top to bottom, so it is as long as the left side of the sheet." | the view's own, `{"apart": false, "chosen": null}`: «Лист пуст», "Press “Pull apart” under the sheet, then tap a number."; apart with no number: "The mats are apart. Now tap how long the cut with the “?” is."; 9 with the sheet whole: "9 is right. Now pull the mats apart and see what the cut has made."; 12, apart or not: "The sheet is 12 cm from left to right. This cut runs from top to bottom."; 21, apart or not: "That is a length and a width together. The cut is as long as one side." |
| 3 | Вывод | rings the edges the left cut has made, among the six edges of the cuts and the four old sides; nothing says how many | `cut-1:1` and `cut-1:2`, "Two edges: one for the mats on the left, one for the mats on the right. On paper, tick both." | one alone: "That edge is new, yes. What lies across the gap from it?"; an edge of `cut-2`: "That edge is from the cut on the right. Look at the left one."; of `cut-3`: "That edge is from the cut that runs across. Look at the left one."; an old side: "That side was there before any cut. Ring the new edges alone."; no ring: "Tap an edge that the left cut has made." |
| 4 | Проба | taps the length of all three cuts together | 30, "9 + 9 + 12 = 30. All three cuts together are 30 cm long." | 18: "Those are the two cuts that run down. One more runs across."; 27: "That is 3 × 9. But the cut that runs across is 12 cm long."; 36: "That is 3 × 12. But the two cuts that run down are 9 cm each." |
| 5 | Вывод | picks in the tutor's panel how much new edge there is: 30 cm, 60 cm, 90 cm, in one row | 60 cm, "Yes, 2 × 30 = 60. Each cut is an edge twice: once on each side of the gap." | 30 cm: "The cuts are 30 cm long. But does a cut have an edge on one side only?"; 90 cm: "The 30 cm hold all three cuts already. How many edges has each cut made?" |
| 6 | Запись | taps how much cord goes round all six mats | 102, "102: 42 cm of old edge and 60 cm of new edge. Each cut goes in twice." | 72 — the trap `shared-once`: "That is 42 + 30: each cut only once. But cord lies on both sides of every gap."; 60: "That is the new edge alone. The old edge of the sheet needs cord too."; 252: "That is 6 × 42, as if each mat were as large as the sheet." |

The scenes lay one sheet at one place, so the sheet does not move from step to step:

- `key_round`, step 1: the row 21, 42, 48, 108, the move `apart`; the view lays the sheet whole, and the step waits on a mark, so the button is not drawn and its room stays;
- `key_cut`, step 2: the row 9, 12, 21, the moves `apart` and `choose`, the goal `{"cut": {"of": 1}}`, its key 9, which the step's state meets;
- `key_cuts`, steps 3 to 5: the row 18, 27, 30, 36, the move `apart`, laid apart by the view; steps 3 and 5 hide the row, `hidden: ["box"]`, which takes the panel's foot;
- `key_all`, step 6: the row 60, 72, 102, 252, the move `apart`, the goal `{"perimeters": {}}`, its key 102. A scene with this goal keeps the room of a line under the sheet, so the row stands 23 to 26 points lower than before; the sheet stays.

`key_round` and `key_cuts` have no goal: the 42 and the 30 stand in the witness of the 102, whose parts are 16, 16, 16, 18, 18 and 18. Steps 4 and 6 say `others: ignored`, for the rings of the steps before stay for the stage, on the 42, on two edges and on the 30, and no later row holds the right number of a step before. Step 5 is a pick and no ring in the row for that very reason: a ring round 30 would stand on its first option.

### Развилка

"Zoe cuts another sheet twice, from top to bottom. The cord round the three mats is 40 cm longer than the way round the whole sheet. How long is one cut?" The sheet is 14 by 10, both ways `blank`, the cuts down at 5 and at 9, the first wearing the "?"; no row; the moves `apart` and `suppose`; the goal `{"cut": {"more": 40}}`, its key 10. Two steps:

- the length of one cut, a fork of three whose options stand in one row; each is the move `suppose`, which writes its length on both cuts and under the sheet what they would add:
  - "20 cm" — the trap `shared-once`, "4 × 20 = 80 cm": "40 ÷ 2 = 20 takes each cut once. But two cuts of 20 cm would add 80 cm, not 40.";
  - "10 cm" (right), "4 × 10 = 40 cm": "Yes! 4 × 10 = 40. Two cuts of 10 cm add exactly 40 cm.";
  - "40 cm", "4 × 40 = 160 cm": "Then the cuts would add 160 cm. The 40 cm are all the new edges together.";
- "40 ÷ 4 = 10. Why by 4?", a fork of words with no move, the view laying the mats apart with 10 on both cuts: "The sheet has 4 sides" — "Those sides were there before the cuts. The 40 cm are new edges alone."; "Two cuts make 4 new edges" (right) — "That’s it: each cut is an edge on both its sides, and 2 × 2 = 4."; "There are 3 mats and 1 sheet" — "We share the edges, not the mats. Which edges are new?"

Neither length of the sheet is written: a 14 beside the sheet would refute the 20 by eye, before a word about edges.

### Загадка and Шкатулка

"Zoe has a sheet of felt 6 cm long and 4 cm wide. She cuts it into two mats for cups. She glues cord once round each mat, along its whole edge. How many centimetres of cord does she need?" The sheet is 6 by 4, one cut down at 3, the row 20, 24, 28, 40, the goal `{"perimeters": {}}`, its key 28. In Загадка the one move is `choose` and nothing is judged. Шкатулка lays `box`, the same scene with `apart` beside `choose`, in two steps:

- step 1, the state `{"apart": true, "chosen": 28}`, "28: 20 cm of old edge, and 4 cm on each side of the cut."; the view's own: «Лист пуст» with Ключ's words; apart with no number: "The mats are apart. Now tap how much cord goes round both."; 28 with the sheet whole: "28 is right. Now pull the mats apart and see why."; and, apart or not, 24 — the trap `shared-once`: "That is 20 + 4: the cut only once. But cord lies on both sides of the gap."; 20: "That goes round the sheet alone. The cut has made new edges."; 40: "That is 2 × 20, as if each mat were as large as the sheet.";
- step 2, why, a fork of four words with no statement and no row, the mats apart: "Round the sheet is 20, and the cut adds 4." — "That makes 24. The cut has an edge on both its sides."; "Round the sheet is 20, and the cut adds 4 twice." (right) — "That’s it — the old edge stays, and every cut adds its length twice."; "Two mats, and round each is 20." — "That makes 40. But each mat is smaller than the sheet."; "My grown-up knows why already", «Взрослый уже знает почему», right as the second.

Then the card of the technique, and the button «Положить в шкатулку» on this last step alone.

### Сам

Four tasks of `tasks/`, each the twin of a task of the topic with every text and field of it, on a scene of `dots` with no row and no move, its answer a `choice` of the task's five numbers in the task's own order:

| Place | Task | The twin of | Key | The scene |
|---|---|---|---|---|
| 1 | `lengths-dots-rubber-strips-round-two-panes`, which the mockup shows | the reference task `lengths-rubber-strips-round-two-panes`, difficulty 1 | 340, the third of five | 50 by 70, one cut across at 30, "cm"; the goal `{"perimeters": {}}` |
| 2 | `lengths-dots-smooth-edges-six-boards` | the pool task `lengths-smooth-edges-six-boards`, difficulty 2 | 980, the second of five | 110 by 80, cuts down at 40, across at 30 and at 50, "cm"; the goal `{"perimeters": {}}` |
| 3 | `lengths-dots-wallpaper-four-cuts-across` | the pool task `lengths-wallpaper-four-cuts-across`, difficulty 3: the length and all the edges told, the width asked | 36, the first of five | 80 by 36, `down` blank, cuts down at 8, 32, 48 and 64, "cm"; the kind has no goal for it |
| 4 | `lengths-dots-icing-round-gingerbread-pieces` | the reference task `lengths-icing-round-gingerbread-pieces`, difficulty 4: a square, all the edges told, the way round it asked | 200, the first of five | 50 by 50, both ways blank, cuts down at 10, 25 and 35, across at 20, "cm"; the kind has no goal for it |

The four climb: one cut; three cuts both ways; back to a side; back to the way round with no length told. The right answer stands third, second, first and first, never last. The kind's solver proves 340 and 980; a search of every whole length up to 10 000 finds one width for the wallpaper, 36, and one square for the gingerbread, of side 50. The wallpaper has no picture in the pool; its twin shows the sheet, with no more told than the statement tells.

The mockup shows a wrong answer with `app`'s «Пока нет» and «Убран ответ» over the option struck out, the trap's words and the ladder's next rung: the first two rungs are the task's leading question and simpler case, the third is the mockup's.

The other three reference tasks do not fit the sheet: mats of straws are bars and not a cut sheet, a cross on a landing place is two bands one over the other, and a quilt of seven squares has cuts that end at other cuts. Of the pool, `lengths-lace-round-four-napkins` would serve the second place too, but its right answer stands last.

### Узнай

Four cards of `cards`, two and two, one tap, two of them right, as the area lesson of grade 4 has it: "A triangle stands on the long side of a sheet of 10 cm by 6 cm and reaches the side across. How many squares of 1 cm does it cover?" — "That one counts the squares inside a shape — it is “A triangle in a frame”."; "A pane of 40 cm by 30 cm is cut once down and once across. Tape goes round each part. How much tape is that?" — right; "How many tiles of 2 by 3 squares fit on a board of 7 by 7 at most?" — "That one asks how many pieces fit — it is “How many will fit”."; "A board is cut in two. The perimeters of the parts make 90 cm, and the board’s was 70 cm. How long is the cut?" — right. Either right one says "Yes! A straight cut, and the edges of all the parts together. One more task here is like it." and shows the class's signs: a sheet is cut straight from side to side; the edges of all the parts together; how much cord, tape or edge in all; or back: how long is a cut or a side.

### The numbers

Ключ's and Развилка's are the map's: 42, 30, 102; 40, 10 and 80 for the trap. By hand: 2 × (12 + 9) = 42, 9 + 9 + 12 = 30, 42 + 2 × 30 = 102, and the mats, 4 by 4 and 4 by 5, are three times 16 and three times 18, 102 again; back, 40 ÷ 4 = 10; the riddle, 20 + 2 × 4 = 28, two mats of 14. None is the key of a task of Сам, and no text of the lesson says such a key with its unit or in words. The 36 of step 4's row is the wallpaper's key as a bare number and a wrong answer there. The 40 of the riddle's row stands where the kind's vector has 32: that is 20 + 2 × 6, a cut along the sheet, which the picture refutes at a look, while 40 is 2 × 20, each mat taken for the whole sheet.

## What differs from the map

- Step 2 of Ключ asks for the mats apart and the length of one cut together, where the map asks for the mats apart alone: the kind has no goal for a sheet pulled apart, and a step's state must meet one. The number the child finds there is the one step 4 needs.
- The new edges are a step of their own between the cuts and the cord, a pick, so that the trap of the last step is a slip and not a surprise.
- The technique is `mark-off` and not `side-in-parts`: the card of the latter tells of a long side by short ones and already lies in the box from grade 4, while grade 5's topic teaches this very step with two ticks for each cut.
- The class keeps its ID and takes a title and signs of its own.

## The mechanics, beyond grade 4's lesson

The sheet, the tool bar, «Проверить», the verdicts and their rings, the tutor's panel, the stages' pop-over with «Для взрослого» at its foot, the end and the phone's layout are the grade 4 lesson's, unchanged. What differs:

- **The button of the panel.** «Раздвинуть» lies under the sheet on step 2 of Ключ and step 1 of Шкатулка, where the widget takes the taps. On steps of marks, on picks and in Сам it is not drawn; its room stays.
- **Who takes a tap.** The riddle, step 2 of Ключ and step 1 of Шкатулка wait on the widget's moves; steps 1, 3, 4 and 6 of Ключ on marks, and the widget gets none; step 5 of Ключ, both of Развилка and the last of Шкатулка on a pick.
- **Rings on edges.** An edge of a cut runs from side to side of the sheet, so one ring goes round it on every mat along the gap. Apart, the two edges of a cut are targets of 24 points or more, side by side; on a whole sheet they lie on one line and no step asks for them.
- **Hints.** «Подсказка» gives the step's leading question once and shows a part by `highlight`, never the answer: the riddle `cut-1`, "Put a finger on the cut. Does cord go there?"; Ключ's step 1 `sheet`, step 2 `cut-1`, "This cut runs from the top of the sheet to the bottom. Which side of the sheet is as long?", step 3 `piece-1`, "Look at this mat. Which of its sides has the left cut made? And what lies across the gap from it?", step 4 `cut-3`, step 5 `cut-1`, "Look at the gap this cut has left. How many edges run along it?", step 6 `sheet`; Развилка's `cut-1` with `cut-2`, then `piece-2`, the mat with both sides new; Шкатулка's `cut-1`. The words are in the mockup's steps.
- **The phone**, 390 × 844: the panel is 266 high in Загадка, 287 in Ключ, 310 at its last step and 219 with the row hidden, 216 in Развилка, 307 in Шкатулка and 244 in the first task of Сам; on an iPad 408, 434, 460, 368, 348, 445 and 342. The instruction of every step of Ключ, Развилка and Шкатулка is one line in both languages. Where the paper is lower than statement and panel together, it opens scrolled to the panel, as grade 4's does. The first two reasons of Шкатулка begin in sight, and the rest scroll.

## What this lesson needs that is not there yet

Загадка, Ключ, Развилка, Узнай and Шкатулка run on the kind as built. What is missing:

- **A goal back from all the edges**, in `dots`: the perimeters of all the parts told, and a side of the sheet or the way round it asked, with cuts both ways, and with one length blank or both, the sheet then a square or one length told. Places 3 and 4 of Сам wait on it: the kind reads their scenes and proves no key. The goal `cut` with `more` does not serve, for it asks how much longer the edges are than the sheet's, and these tasks tell their sum. Until then only two of the four twins can pass the gate; the fallback for the third place is a task that tells the difference: 24 long, two cuts down, 44 cm more, the width 11, proven today.
- **A colour for each part of a sheet**, in `dots`: the twin of the two panes says "the green pane" and "the orange pane", and the kind paints a sheet in one colour. The mockup draws the two. The fallback is "the upper pane" and "the lower pane", a changed text that passes the pool's gates anew.
- **The two pool tasks merged**: the boards and the wallpaper have passed the gates of help, of the blind solver and of originality, but their pool is not in the module yet. Should a text change or a task fall, its place wants a task of the same difficulty on one sheet cut from side to side, its right answer not last.
- **The vectors of the lesson's scenes**, in `widgets`: the riddle and Шкатулка with 40 in the row for 32, the "?" on the first cut in `key_cut`, the rows of `key_round`, `key_cuts` and `key_all`, the fork with both lengths blank and 40 told, and the four twins.
- **The titles of the neighbours** in Узнай: "A triangle in a frame" and "How many will fit" are the area and the cutting lesson's by their briefs; the words take whatever `lessons/area.yaml` and `lessons/cutting.yaml` say in the end.
- **Touches in Сам**, the debt row Д360: a touch on the sheet goes to the pen there.

Wished for, and nothing waits on it: the outline of a highlight or a ring round a cut in the middle of the sheet runs over the length written there, "6 cm" in the riddle and "9 cm" at step 4; the length could stand clear of the ends of the cuts.

## Where the work falls

- `widgets`: the goal and the colours above, and the vectors.
- `modules`: `lessons/lengths.yaml` of `olympiad-tasks-5`, the four tasks `lengths-dots-*`, the class `add-the-lengths` in grade 5's words, the example of the technique `mark-off`, and the Russian of all.
- `app`, `canvas`, `api`, `tutor`: nothing.
- `spec`: nothing beyond this brief and its mockup.

## The trick's card

"Tick them off", «Отмечай галочкой», with the module's own title and description of `mark-off`. Under it the line 42 + 2 × 30 → 102. When it helps: a sheet is cut into parts; the edges of all the parts are asked; one line belongs to two parts. The example: "A sheet is cut once. Tick every edge of both parts: the cut gets two ticks, one on each side."

## The adult's card

It opens from «Для взрослого» at the foot of the lesson's stages, at every stage and on the end, with no PIN; on the end the stages are a list with no action.

- **Today's idea**: a straight cut makes two new edges, one on each side of it. So the perimeters of all the parts together are the perimeter of the sheet and every cut twice. It does not matter where a cut lies, only how long it is.
- **How to draw it on paper**: draw the sheet with its cuts, then draw the parts a little apart. Tick every edge of every part. Each cut gets two ticks: 42 and twice 30.
- **Spot such a task**: the class's signals, as Узнай shows them.
- **Ask, don't tell**: "Where was there no edge before the cut?", "Whose edge is this line?", "How long is this cut? Which side is as long?", "What is left of the old edge?".
- **Mistakes and what to say**: counts each cut once — "What lies across the gap from this edge?"; leaves the cuts out — "Does cord go here, between the mats?"; takes the whole sheet for every part — "Is this mat as large as the sheet?"; shares 40 cm between two cuts — "How many new edges are there?".
- **Please don't**: say that a cut is counted twice; write the lengths on the parts for the child; give a rule with letters.
- **A game, five minutes, no screen**: each of you cuts a sheet of paper with one straight cut, wherever you like. Guess whose two parts have more edge in all, then measure with a string. Cuts of one length add the same, wherever they lie.
- **How to praise**: the way, not the answer — "You looked at both sides of the cut."
