# The interactive lesson «Mirrors, folds and layers»

A brief, with its mockup, for the interactive lesson of the course "Olympiad Maths", grade 3, on the topic `mirror-and-turn` of `olympiad-tasks-3`. It is the grade-3 lesson of the topic whose grade-2 lesson is [lesson-2-mirror-and-turn/](../lesson-2-mirror-and-turn/README.md), and it takes that lesson's shape and mechanics; the map of grade 3's lessons, [course/lessons-grade-3.md](../course/lessons-grade-3.md), gives its line. By the rule of lessons each step is deterministic: the child taps a picture or a button of the panel, or chooses in the tutor's panel, and the program draws the marks and gives the verdict on the device at once, with no AI, at «Проверить» or, for a single choice, at the tap; the pen draws on every step, and no stroke on the panel is read. Where it differs from the documents, the documents win until a task changes them.

What a lesson on the sheet is, the taps of a step, what every widget kind gives a lesson and how a step's marks are judged are the decision log's and the format's; what `cells` is — paper that opens fold by fold, its moves, its state, its refusals and the goal `paper_as` — is `widgets`' own architecture. This brief says what the lesson lays on them and what it asks beyond them.

## The files

- `Main.dc.html` — the whole lesson, one component, with its props `device`, `ipad` or `phone`; `lang`, `en` by default or `ru`; and `at`, the place in the lesson it opens at: `riddle`, `riddle-picked`, `stages`, `key-1`, `key-1-wrong`, `key-1-hint`, `key-1-right`, `key-2`, `key-2-wrong`, `key-2-right`, `key-3`, `key-3-wrong`, `key-3-hint`, `key-3-right`, `key-4`, `key-4-refused`, `key-4-right`, `key-5`, `key-5-trap`, `key-5-right`, `fork`, `fork-trap`, `fork-half`, `fork-right`, `fork-2`, `fork-2-wrong`, `fork-2-right`, `solo`, `solo-wrong`, `solo-right`, `recog`, `recog-right`, `box`, `box-wrong`, `box-right`, `box-card`, `end`, `end-stages`, `end-adult`. Its template is in `<x-dc>`; the two dictionaries of the interface's words, the scenes with their pictures, the paper's rules, each step's check, each line of the lesson in English and Russian and the class `Component` are in the script after it.
- The other `.dc.html` files are boards, each importing `Main` at one place, English unless the name ends in `-ru`: `Klyuch-lovushka` and `Klyuch-lovushka-ru` (`key-5-trap`), `Razvilka` and `Razvilka-ru` (`fork-trap`), `Sam-ru` (`solo-wrong`), `Konec-vzroslyy-ru` (`end-adult`), and at 390 × 844 `Phone-klyuch-ru` (`key-3-wrong`) and `Phone-sam-ru` (`solo-wrong`).
- **The two languages.** `lang` sets the lesson's words and the interface's labels together: `en` is the module's language with `app`'s English labels; `ru` the lesson as the module's Russian translation would give it, with `app`'s Russian labels. The pictures' letters stay Latin in Russian, as every choice of the module does. The title is "Mirrors, folds and layers", «Зеркала, сгибы и слои».
- The panel is the mockup's own drawing of `cells` seen flat. On an iPad it is 630 wide: the sheet's cell 48, the button that opens a fold 240 by 48 with the way back beside it, a picture's cell 24 or, for four sheets of 6 columns in one line, 22. On a phone it is 298 wide: 40, 200 by 40, and 28, 22 or 21.
- In the mockup a mouse is both the pen and the finger: a press that stays put over a part that takes a tap now is a tap, anything else a stroke; «нажать за ребёнка» makes a step's taps or moves, wrong or right. It does not draw «Пока не знаю» on the riddle.

## The lesson

About 15 minutes, six stages, with a small story: Dana makes flags out of folded paper, and what one punch does shows only when the sheet is open. Grade 2 did one thing to a card; grade 3 does two, one after the other, and undoes them from the last to the first. The technique the lesson gives is `open-fold-by-fold`, "Open one fold at a time", «Разворачивай по одному сгибу», of the module's technique catalog, new to the child's box: open the last fold first and copy every hole and cut across it, as in a mirror, then open the fold before it in the same way. The class is the module's `turn-or-mirror`, "Tasks on turns and mirrors", «Повороты и зеркала», its signals grade 3's.

| Stage | What the child does | How | What is checked | Kind | Evidence |
|---|---|---|---|---|---|
| 1 Загадка | guesses what a sheet folded twice looks like once the corner between the folds is snipped off | a tap on one of three pictures, or «Пока не знаю» | nothing | `cells` | none |
| 2 Ключ | five steps on a star punched through a sheet folded twice, the marks staying from step to step | a choice in the tutor's panel, the button that opens a fold, taps that cross out pictures, a tap that rings one | steps 1 and 5 at the tap, steps 2 to 4 at «Проверить» | `cells` | none |
| 3 Развилка | how many holes a punch in the corner with no fold makes, and sees the sheet open as chosen; then, a step of its own, taps the picture | a choice in the tutor's panel, then a tap on a picture | the option and the picture, each at its tap | `cells` | none |
| 4 Сам | four tasks of the topic; the mockup shows the first | the pen, the sheet to fold, punch and open, and a tap for the answer | the answer, by the task's key | `cells` | the tasks' attempts |
| 5 Узнай | which of three tasks is of today's class, without solving it | a tap on a task | the tap | `cards` | none |
| 6 Шкатулка | back to the riddle: crosses out the pictures that do not fit, then chooses why | taps, then an option | the taps at «Проверить» | `cells` | none |

**Ключ**, on "Dana folds a sheet in half, top onto bottom, and then left onto right. She punches a star through all the layers. What does the open sheet look like?" («Дана складывает лист пополам: верх на низ, потом левую половину на правую. Она пробивает звезду сквозь все слои. Как выглядит развёрнутый лист?») — a sheet of 4 rows by 6 columns, the folds `h2`, top laid over, and `v3`, left laid over, a star at `C5`, on no edge of the packet and by the first fold. The scene is `paper` with `"lines": ["h2", "v3"], "unfold": true`, its goal `paper_as` with those folds and that punch, and four pictures, laid with `"options_tap": false`; ↓ is a star upside down:

- A `C5`, `B5`↓ — no copy across the last fold;
- **B** `C2`, `C5`, `B2`↓, `B5`↓ — right;
- C `C3`, `C5`, `B3`↓, `B5`↓ — the copy across the last fold too near it;
- D `C2`, `C5`, `A2`, `A5`, all upright — the pair slid up across the first fold instead of mirrored.

Every step's view lays the sheet folded and punched, with as many folds opened as the steps before have opened. Steps 1 and 2 hide the pictures, `"hidden"`, since the sheet half open would be compared with them too soon.

| Step | Role | The child | Right | A wrong tap or state and the lesson's answer |
|---|---|---|---|---|
| 1 | Заметить | chooses how many layers the star goes through: 2, 3, 4 or 8, a fork of words alone | 4: "Yes: 2 layers, and 2 more laid on them. The star goes through all 4." | 2 — `one-fold-only`: "One fold makes 2 layers. Dana folded the sheet once more."; 3 — `half-checked`: "The second fold lays both layers over, not just one."; 8, which has no name of the topic: "8 layers need three folds. Count the folds again." |
| 2 | Проба | opens the last fold, and only it | `"opened": 1`: "Two stars now! The copy is as far from the fold as the first star, on the other side." | the view's own state: «Лист пуст», "Tap “Open a fold” under the sheet: the left half goes back."; `"opened": 2`: "Both folds are open. Tap the arrow beside the button and keep the first fold closed."; any other: "Open the last fold, and only that one." |
| 3 | Заметить | looks at the bottom half and crosses out each picture where it is wrong — `cross_out` on A to D | A and C crossed out: "Yes: A has no copy across this fold, and in C the copy is too close to it." | B or D crossed out: "In B both bottom stars are second from the fold. Keep B for now.", and so for D; A left — `one-fold-only`: "Look at A: is there a star on the left half?"; C left — `half-checked`: "Look at C and count from the fold. Is the left star second too?"; any other: "Look only at the bottom half for now." |
| 4 | Запись | opens the first fold | `"opened": 2`: "Four stars! The top two are copies across the first fold." | the view's own state: «Лист пуст», "Tap “Open a fold” under the sheet: the top half goes back up."; any other: "Open the fold that is still closed." |
| 5 | Вывод | rings the open sheet — `loop` on B or D, a single choice judged at the tap | B: "B! Open the last fold and copy across it. Then open the first fold and copy all you have." | D — the trap `turn-for-mirror`, its role chip turning to «Ловушка», D ringed orange: "In D the top stars slid up. A copy across a fold is just as close to it, and upside down." |

The states of steps 2 and 4 are, whole, `{"marks": {}, "paper": {"folds": [{"line": "h2", "lay": "top"}, {"line": "v3", "lay": "left"}], "punches": ["C5"], "opened": 1}, "option": null}` and the same with `"opened": 2`. The marks of step 3 stay drawn on steps 4 and 5, fixed, and take no tap. A tap on a picture at step 4 is refused `no-tap`, its words under the panel: "The options are pictures: they take no tap." («Варианты — картинки: их не нажимают.»). A mistake's name beside a wrong answer is the topic's name for it, which the adult's card and the tutor use.

**Развилка**: "Dana folds a new sheet the same way. She punches a heart in the corner where there is no fold. How many hearts will the open sheet have?" («Дана складывает новый лист так же. Она пробивает сердечко в уголке, где нет сгиба. Сколько сердечек будет на развёрнутом листе?») — the Key's sheet and folds, a heart at `D6`. An option is played from the folded sheet, tinted green or red, and says its words as a line of the lesson:

- "Two: the fold gives one more" («Два: сгиб даёт ещё одно») — the trap `one-fold-only`, the chip «Ловушка» with no step bar: the last fold opened alone, "Two so far, but the top half is still folded down. One more fold is left.";
- "Four: one in every layer" («Четыре: по одному в каждом слое») — right: both folds opened, "Four layers, four hearts. Each fold you open copies all the hearts you have.";
- "One: she punched only once" («Одно: пробили ведь один раз») — `missed-case`, words alone, the sheet left folded: "One punch, but how many layers were under it?".

After the right one, a step of its own, the options gone and the sheet open: "Which picture shows Dana’s open sheet?", a single choice at the tap, `loop` on A to D:

- A `D1`, `D6` — `one-fold-only`: "A has only two hearts. Both folds are open now.";
- B the four corners, all upright — `turn-for-mirror`: "Which way up are the top hearts in B? Look at the sheet.";
- C `D3`, `D6`, `B3`, `B6`, all upright — `turn-for-mirror`: "In C the hearts slid. Each copy is as far from the fold as its heart.";
- **D** `D1`, `D6`, `A1`↓, `A6`↓ — right: "D! Four corners, four hearts, and the top two are upside down.".

**The riddle and Шкатулка**: "Dana folds a sheet in half, and then again. She snips off the corner where both folds meet. What does the open sheet look like?" («Дана складывает лист пополам, потом ещё раз. Она срезает уголок, где сходятся оба сгиба. Каким будет развёрнутый лист?») — a sheet of 4 by 4, the folds `h2`, top over, and `v2`, left over, a `corner` at `C3`; three pictures: A the four corners of the sheet off, B the last fold opened alone, half a hole, C one hole in the middle, the key. In Загадка a tap on a picture chooses it and nothing is judged: «Запомнено» says the letter. Шкатулка lays the scene with `"options_tap": false`:

- a step crosses out each picture that does not fit, `cross_out` on A to C, judged at «Проверить»: A and B crossed out is right, and the program rings C, "Yes: C is left."; C crossed out: "Open one fold at a time from the snipped corner. What do the four snips make?"; A left — `reversed-relation`: "In A the outer corners are gone. Was the snip at an outer corner or where the folds meet?"; B left — `one-fold-only`: "B shows one fold open. Open the other fold as well."; any other: "Open the last fold first, then the other.";
- then why, a fork of four: "She snipped only once, so there is one cut." — "One snip, but how many layers did it go through?"; "That corner is the middle of the sheet: four layers, four snips, one hole." — right, "That’s it: open one fold, copy the cut, then open the next."; "The corners of the sheet were cut off." — "Look at C: are its four corners still there?"; and "My grown-up already knows why", «Взрослый уже знает почему», right as the second.

**Сам**, four tasks of `tasks/`, each the twin of a task of the topic, named `mirror-and-turn-cells-<slug>`, in this order, the keys A, E, D, B; the options, the traps and their Russian are the topic task's. Each scene of paper gives the statement's folds as `lines`, all folded before the first punch, and as many `punches` as the statement makes:

1. `mirror-and-turn-cells-teddy-mat`, of `mirror-and-turn-teddy-mat` (A): a sheet of 4 by 3 folded twice the same way, `h2` and `h1`, the bottom over each time, and two corners snipped, `corner` turned 3 at `A1` and turned 1 at `A3`;
2. `mirror-and-turn-cells-puppet-curtain-holes`, of `mirror-and-turn-puppet-curtain-holes` (E): two punches; its square hole becomes a star, since a punch of the kind cuts no square;
3. `mirror-and-turn-cells-toy-train-ticket`, of `mirror-and-turn-toy-train-ticket` (D): two corners snipped, one at a fold and one at none;
4. `mirror-and-turn-cells-wooden-block-print`, of `mirror-and-turn-wooden-block-print` (B): a card mirrored, then turned half round, by the goal `card_as`; its black dot becomes green, the kind having no black.

The map's idea "the holes counted" has no task in the topic's pool; the sheet folded twice the same way stands in its place, and the Key's first step and Развилка count.

The mockup shows the first: "Suki makes a paper mat for her teddy. She folds a sheet in half, bottom onto top, then again the same way. She snips off the bottom left corner and the top right one. What does the open mat look like?" («Сьюки делает бумажный коврик для мишки. Она складывает лист пополам, низ на верх, потом ещё раз так же. Она отрезает левый нижний уголок и правый верхний. Каким будет развёрнутый коврик?») — the statement says in words what the topic task leaves to its picture, since the sheet of the lesson starts open. The child may fold it along its two dashed lines, snip, open and go back; nothing of it is checked, the answer is. A wrong answer gets «Пока нет» and «Убран ответ» over the option struck out, the trap's words and the next rung of the ladder: "Along which edge of the folded sheet does the last fold run?", the topic task's simpler case, and "Fold and snip the sheet here, then open one fold at a time.". A right one: "A! Two notches on the left. On the right, one notch and two corners gone.".

**Узнай**, three cards of tasks of `cards`: "Which cube can be folded from this net?", "Which two pieces fit together to make a square?" and, the class, "A sheet is folded twice and a hole is punched. Which is the open sheet?". A tap on another card names its lesson: "A net folds up into a cube — that is Nets and cubes. Here a flat sheet is opened again.", "There pieces are put side by side — that is Pieces that fit together."; the titles named are the module's, and follow it. The tap on the class says "Yes! A sheet folded, then punched. And it asks how it looks when it is open." and shows the class's signals under «Как узнать: повороты и зеркала»: a sheet folded, then punched or snipped; a card in a mirror, then turned; which picture shows it at the end?

## The mechanics, beyond the grade-2 lesson

- **Opening a fold.** The button «Развернуть сгиб» under the sheet opens the last fold not opened yet, and the arrow beside it closes it again; on a step it goes back no further than the step's view. The button's room, but not the button, stays on the steps of a scene that take no move, so the pictures do not move between steps.
- **A copy lies as its layer lay**: across a fold up or down a star or a heart is upside down, across a fold left or right it looks the same, being its own mirror. So D of the Key and B of Развилка are told apart from the sheet by the way the top holes stand as well as by their place.
- **No count of layers** is shown on the sheet, since step 1 asks it; a part folded over is drawn as the paper's darker back, the place the paper left as a dashed outline.
- **The riddle, Развилка and Шкатулка show paper and give no button**: the riddle and Шкатулка would be answered by it, and in Развилка the program opens the sheet by the option.
- **The parts a step's tap takes**: step 3 all four pictures, step 5 B and D, Развилка's step the four pictures, Шкатулка's step the three. No step marks a cell.
- **Hints.** «Подсказка» before a verdict gives the step's leading question once and shows a part by `highlight`, never the answer: the riddle and Шкатулка `C3`; step 1 `C5`, "After the first fold there are 2 layers. The second fold lays both of them over."; step 2 `unfold`, "The button under the sheet opens the last fold. One tap is enough."; step 3 `C2` and `C5`, "Count squares from the fold in the middle: the same number on each side."; step 4 `unfold`, "The top half still lies on the bottom one. The button takes it back up."; step 5 `B2` and `B5`, "The bottom stars are next to the fold. So their copies are next to it too, on the other side."; Развилка `D6`, "How many layers lie in that corner? Each layer gets its own heart.", and for its picture `A6`, "The top half was folded down. Which way up are its hearts now?".
- **The phone**, 390 × 844: from step 2 on the lesson's sheet opens scrolled so that the pictures, or the button, stand with the part of the paper the step asks about; Сам opens at its head, the paper to fold in sight, and scrolls to the pictures when the answer's buttons open. The options of Развилка stand in the tutor's panel with no words over them until one is chosen, so that all three are in sight.

## What this lesson needs that is not there yet

Of the kind `cells`, beyond paper that opens fold by fold, the corner a punch cuts and a card mirrored and then turned, which the map gives it:

- **A goal for a sheet half open.** The state step 2 expects has one fold opened of two, and a step's expected state must meet a goal: `paper_as` with `"opened": 1`, or one of its own. Without it step 2 cannot be written.
- **A goal that names the option**, `paper_as {"option": "b"}`, as `card_as` has it: beside pictures `paper_as` is met by the option chosen, while step 4 expects the sheet open with `"option": null`. Without it step 4 cannot be written.
- **The way back on the panel**, a part beside the button that takes the last opening, punch or fold back. Without it a child who opens both folds at step 2 is stuck.
- **Both folds opened by one move**, `{"paper": {"unfold": {"folds": 2}}}`, since an option of a fork plays one move. Without it the right option of Развилка opens one fold, as the wrong one does, and its words must say the rest.
- **Paper only shown**: a scene laid folded and punched whose panel has no button nor its room and whose cells and lines take no tap, for the riddle, Развилка and Шкатулка.
- **Sizes on an iPad**: a sheet's cell of 48 where pictures stand under it, and a picture's cell from 24 down to 22, so that four sheets of 6 columns lie in one line and the sheet, the button and the pictures are in sight together with the statement.
- **The button's Russian**: «Развернуть сгиб», by the technique's own word, where the kind writes «Раскрыть сгиб».

`app`, `canvas`, `api` and `tutor` give the lesson everything as they give grade 2's.

## Where the work falls

In `widgets`, what the section above names, and the scenes of the riddle, the Key, Развилка and the four tasks among the vectors of `cells`; in `modules`, the lesson, its class, its technique, its four tasks and their Russian in `olympiad-tasks-3`. `spec` has nothing beyond this brief and its mockup, and `app`, `canvas`, `api` and `tutor` nothing at all.

## The adult's card

It opens from «Для взрослого» at the foot of the lesson's stages, at every stage and on the end, with no PIN.

- **Today's idea**: a folded sheet is opened one fold at a time, the last fold first. Everything on the open part is copied across the fold: just as far from it, and the other way round, as in a mirror. Each fold doubles the layers, so one punch gives 2 holes after one fold and 4 after two.
- **How to draw it on paper**: draw the folded sheet and its hole; draw the last fold as a line and copy the hole across it; then draw the fold before it and copy all the holes across that one. The card draws "1 hole → 2 holes → 4 holes".
- **How to spot such a task**: the class's signals, as Узнай shows them.
- **Ask, don't tell**: "Which fold did she make last?", "How many layers are there here?", "How far is the hole from the fold?", "Which way up is the copy?".
- **Frequent mistakes, and what to say**: opens one fold and stops — "Is any part still folded?"; slides the hole across instead of mirroring it — "It was next to the fold. Is the copy next to it too?"; copies the place but not the way it stands — "The star was folded over. Which way up is it now?"; counts one hole for one punch — "How many layers did the punch go through?".
- **Please don't**: unfold the sheet for the child; say "just multiply by two"; open both folds at once.
- **A game for 5 minutes, no screen**: fold a paper napkin twice and snip a small piece off; before it is opened, each draws how it will look; open one fold, look, correct the drawing, then open the next.
- **How to praise**: the way, not the answer — "You opened one fold and copied, and only then the next."
