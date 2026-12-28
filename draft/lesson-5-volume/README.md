# The interactive lesson «Volume in layers»

A brief with its mockup for the interactive lesson of the course "Olympiad Maths", grade 5, on the topic `volume` of `olympiad-tasks-5`. The topic is new to the course. The lesson takes the shape and the mechanics of the grade-4 lesson of the same kind, [lesson-4-views/](../lesson-4-views/README.md), whose cubes were counted by the paint on them; the map of grade 5's lessons, [course/lessons-grade-5.md](../course/lessons-grade-5.md), gives its step, its numbers and its kind, and where the brief differs from the map it says so and why. By the rule of lessons each step is deterministic: the child lets a stone down, lifts a layer out or picks an option, and the program gives the verdict on the device at once, with no AI; the pen draws on every step, and nothing reads it. Where it differs from the documents, the documents win until a task changes them.

What a lesson on the sheet is, the taps of a step and how it is judged are the format's; what `solids` is — its tank, its two blocks, their moves, goals and panel — is `widgets`' own architecture.

## The files

- `Main.dc.html` — the whole lesson, one component, with its props `device`, `ipad` or `phone`; `lang`, `en` by default or `ru`; and `at`, the place in the lesson it opens at: `riddle`, `riddle-picked`, `stages`, `key-1` to `key-5`, each with `-wrong`, `-hint` and `-right`, the fifth with `-trap`, `fork`, `fork-trap`, `fork-over`, `fork-hint`, `fork-right`, `fork-2`, `fork-2-trap`, `fork-2-hint`, `fork-2-right`, `solo`, `solo-wrong`, `solo-right`, `recog`, `recog-wrong`, `recog-missed`, `recog-right`, `box`, `box-wrong`, `box-trap`, `box-hint`, `box-right`, `box-2`, `box-2-wrong`, `box-2-right`, `box-card`, `end`, `end-stages`, `end-adult`. The template is in `<x-dc>`; the lesson's scenes, checks and words, each line in English and Russian, and the class `Component` are in the script after it.
- The other `.dc.html` files — each a board that imports `Main` at one place: `Klyuch-lovushka-ru` (`key-5-trap`), `Razvilka-ru` (`fork-trap`) and `Sam-ru` (`solo-wrong`) on an iPad in Russian; `Phone-klyuch-ru` (`key-4`) and `Phone-sam-ru` (`solo-wrong`) at 390 × 844 in Russian; `Klyuch` (`key-3-right`) and `Razvilka` (`fork-2-right`) in English; `Konec-vzroslyy-ru` (`end-adult`).
- **The two languages.** `en` is the module's source with `app`'s English labels; `ru` is the lesson as the module's translation would give it, with `app`'s Russian labels. The title is "Volume in layers", «Объём по слоям». The words are the topic's: "volume" is «объём», "deep" of water is «глубина», the tank is «аквариум», the edge of a cube is «ребро», a cube of 1 cm is «кубик», while a cube built of them is «куб». In both languages a cube of 1 cm is called one cubic centimetre once, in the Key's first step, and after that a number of cubes and a number of cubic centimetres are the same number.
- The panel is the mockup's own drawing of `solids`, computed from each scene by the kind's sizes and equal to the kind's layout in height. «нажать за ребёнка» makes a step's tap, wrong or right; a mouse is both pen and finger. The stages' descriptions, the ladder of Сам and the rest of the trick card are the mockup's, for the author to read.

## The lesson

About 15 minutes, six stages, with a small story: Dana and Bram let stones down into tanks, and Eva builds a cube twice as long as the first. No ruler measures a stone, but the water does: it rises by layers of 1 cm, and one layer is counted by its rows. So the lesson's idea is the map's: a box is counted in layers, one layer on its bottom taken as many times as the height has layers, and a thing that sinks is worth the layers it lifts. The technique is `layer-by-layer`, "Layer by layer", «Слой за слоем»; grade 3's lesson of views has put it into the child's box already, so its card says "for your box" and not "new", and now the layers are equal and one is multiplied. The class is `fill-by-layers`, new with this lesson, "Tasks on volume", «Задача на объём». The traps are the topic's mistakes `area-for-volume`, `double-side-double-area` and `stopped-early`; beside them come `number-from-text` and `wrong-operation`.

| Stage | What the child does | How | What is checked | Kind | Evidence |
|---|---|---|---|---|---|
| 1 Загадка | guesses how many cubes of 1 cm Dana's stone is worth | a tap on a number, or «Пока не знаю» | nothing | `solids`, a tank | none |
| 2 Ключ | five steps on Bram's stone: let it down, see how far the water rose, lift one layer out, count the layer, count the stone | steps 1 and 3 one button of the panel; steps 2, 4 and 5 a number in the tutor's panel | steps 1 and 3 at «Проверить», 2, 4 and 5 at the tap | `solids`, the moves `sink` and `layer` | none |
| 3 Развилка | Eva's cube with an edge twice as long: how many small cubes, then how many cubes like the first, each pick laid in the glass cube | a number in the tutor's panel, twice | each at its tap | `solids`, two blocks, the move `suppose` | none |
| 4 Сам | four tasks of the topic; the mockup shows the second, how far a stone lifts the water | the pen for the child's own work, a tap for the answer | the answer, by the task's key | `solids` | the tasks' attempts |
| 5 Узнай | which two of four tasks are of today's class, without solving them | taps on two cards | at «Проверить» | `cards` | none |
| 6 Шкатулка | Dana's tank again: the volume of the stone, then why | a number, then a reason, in the tutor's panel | each at its tap | `solids` | none |

**Ключ**, on "The bottom of a tank is 40 cm long and 20 cm wide. The water is 7 cm deep. Bram lets a stone down, and it lies under the water. Now the water is 12 cm deep. What is the volume of the stone in cubic centimetres?" Steps 1 to 4 stand on the scene `{"tank": {"size": [40, 20, 20], "water": 7, "after": 12}, "box": [{"number": 60}, {"number": 120}, {"number": 800}, {"number": 8000}], "goal": {"layer": true}}`, its key 800; step 5 on a second one, the same tank with the numbers 800, 4000, 5600, 9600 and the goal `{"stone": true}`, its key 4000. There are two scenes for two reasons: the kind's solver proves both numbers, and where the scene asks a layer the lifted layer is lettered "40 × 20", while in the second it is lettered "800 cubes", which the child has just found. Every step hides the row of numbers, `"hidden": ["box"]`, and each button it does not ask for, `"sink"` or `"lift-out"`; a hidden button keeps its room.

| Step | Role | The child | Right | A wrong pick or state and the lesson's answer |
|---|---|---|---|---|
| 1 | Проба | presses "Let the stone down", «Опустить камень», and then «Проверить»; only `sink` is laid | `{"painted": {}, "chosen": null, "eye": null, "sunk": true, "out": false}`, by the step's own goal `{"sunk": true}`: "The stone took some room, and the water moved up. The dashed line shows where it stood before." | the view's own state, `"sunk": false`: «Лист пуст», no mistake counted, "The stone is still beside the tank. Press the button under the tank." No other state can be reached; `otherwise` says the same |
| 2 | Заметить | with the stone down, `"moves": [{"sink": true}]` and both buttons hidden, picks how far the water rose: a fork, 5, 7, 12 and 19 cm in one row | 5 cm: "5! It was 7 cm deep, now it is 12: 12 − 7 = 5." | 7 cm — `number-from-text`: "7 cm is how deep the water was before the stone."; 12 cm — `number-from-text`: "12 cm is the whole depth now. How much of it is new?"; 19 cm — `wrong-operation`: "19 is 7 and 12 together. How far is it from the old line to the new one?" |
| 3 | Проба | presses "Lift one layer", «Вынуть один слой», and then «Проверить»; the view opens as step 2's, and only `lift-out` is laid | `{"painted": {}, "chosen": null, "eye": null, "sunk": true, "out": true}`, by the step's own goal `{"out": true}`: "One layer is 1 cm thick and covers the whole bottom: 40 cm by 20 cm." | the view's own state, `"out": false`: «Лист пуст», no mistake counted, "The layer is still in the tank. Press the button under the picture." `otherwise` says the same |
| 4 | Вывод | with the layer out, `"moves": [{"sink": true}, {"layer": true}]` and both buttons hidden, picks how many cubes of 1 cm fill it: a fork, 60, 120, 800 and 8000 | 800: "800! 20 rows of 40 cubes: 40 × 20 = 800. One layer is 800 cubic centimetres." | 60 — `wrong-operation`: "60 is 40 + 20. But the cubes lie in rows, 40 in each."; 120: "120 cm is the way round the edge. Count the whole layer."; 8000: "One zero too many. 40 × 2 is 80, and 40 × 20 is ten times as much." |
| 5 | Запись | on the second scene, opened as step 4, writes down "one layer is 800, and the water rose by 5 layers" and picks the volume of the stone: a fork, 800, 4000, 5600 and 9600 | 4000: "4000! 5 new layers of 800. The stone takes as much room as they do." | 800 — the trap `area-for-volume`, the chip «Ловушка»: "800 is one layer. How many such layers are new?"; 5600 — `stopped-early`: "5600 is the water alone, 7 layers. It was there before the stone."; 9600 — `stopped-early`: "9600 is everything under the new line: the water and the stone together." |

**Развилка**, on "Eva builds a cube from 8 small cubes. Its edge is 2 small cubes long. Then she builds a larger cube with an edge twice as long. How many small cubes are in the larger one?" — the scene `{"pair": {"first": {"size": [2, 2, 2], "label": "Edge 2"}, "second": {"size": [4, 4, 4], "label": "Edge 4"}}, "suppose": true, "box": [{"number": 16}, {"number": 32}, {"number": 64}, {"number": 128}], "goal": {"cubes": "second"}}`, its key 64. The second step stands on the same pair with the numbers 2, 4, 6, 8 and the goal `{"fits": true}`, its key 8. The row of numbers is hidden on both. A pick with a move lays so many cubes like the first in the larger one, now of glass, and the child sees the room that is left; a pick with none shows the larger cube whole again.

- **Step 1**, "The edge of the larger cube is 4 small cubes. How many small cubes are in it?", a fork, 16, 32, 64 and 128:
  - 16 — the trap `double-side-double-area`, the chip «Ловушка», `{"suppose": {"copies": 2}}`: "16 is only 2 cubes like the first one. Look how much room is left.";
  - 32 — `double-side-double-area`, the side doubled twice, `{"suppose": {"copies": 4}}`: "32 is 4 cubes like the first one. They cover the bottom, but reach only half the height.";
  - 64 (right), with no move, so that the larger cube stands ruled into its small cubes: eight cubes like the first laid here would show the answer of the next step. "64! One layer is 4 × 4 = 16 small cubes, and there are 4 layers.";
  - 128, words alone, as 16 cubes like the first do not go in and the kind refuses the move: "128 is too many. Count one layer, then the layers."
- **Step 2**, "The edge is twice as long. How many cubes like the first one fill the larger one?", a fork, 2, 4, 6 and 8, each with the move of its own number:
  - 2 — the trap `double-side-double-area`: "2 make one row along one edge. The larger cube is wider and higher too.";
  - 4 — `stopped-early`: "4 make the lower half. There is room on top of them.";
  - 6 — `wrong-operation`: "6 is 2 + 2 + 2. Look at the top: some room is left.";
  - 8 (right): "8! 2 along, 2 across and 2 up: 2 × 2 × 2. Twice the edge holds 8 times as much."

**The other scenes**, all of `solids` but Узнай:

- **Загадка**: "Dana’s tank has a bottom 10 cm long and 10 cm wide. She lets a stone down, and it lies under the water. The water rises by 1 cm. How many small cubes with edges of 1 cm take as much room as the stone?" — `{"tank": {"size": [10, 10, 10], "water": 6, "after": 7}, "box": [{"number": 1}, {"number": 10}, {"number": 100}, {"number": 700}], "goal": {"stone": true}}`, its key 100. It opens with the stone down, `"moves": [{"sink": true}]`, and both buttons hidden: a layer lifted out here would be lettered "100 cubes" and give the guess away. A tap on a number chooses it, the move `choose`, and nothing is judged: «Запомнено» says it. This is the one stage whose numbers stand on the panel.
- **Шкатулка**, the riddle's scene again, both buttons and the row of numbers hidden, "Dana’s tank again: its bottom is 10 cm long and 10 cm wide, and the stone lifts the water by 1 cm. What is the volume of the stone in cubic centimetres?":
  - step 1, the stone down, a fork, 1, 10, 100 and 700: 100 is right, "100! One new layer, 10 rows of 10 cubes. The stone takes as much room."; 700 — the trap `stopped-early`: "700 is everything under the new line, the water too. What is new?"; 1 — `number-from-text`: "1 cm is how far the water rose. The new layer covers the whole bottom."; 10 — `number-from-text`: "10 is one row of the layer. How many rows are there?";
  - step 2, a layer lifted out, `"moves": [{"sink": true}, {"layer": true}]`, "Why 100? Tell your grown-up — or choose the reason.", a fork of four: "The stone is 10 cm long and 10 cm wide" — `number-from-text`: "10 and 10 are the sides of the bottom of the tank. Nobody measured the stone."; "The stone took the room of one layer" (right): "That’s it: one layer is 10 × 10 cubes, and the water rose by just one layer."; "All under the new line is 100" — `stopped-early`: "Under the new line there are 7 layers. The stone lifted only 1."; "My grown-up knows why already", right as the second. The lesson's file cannot name the riddle's guess, so Шкатулка does not recall it.
- **Узнай**, four cards of `cards`, two of the class, the first and the third: "A closed carton of juice stands up. Then it is laid on its side. How deep is the juice now?" and "Equal boxes of tea fill a crate to the top. How many boxes are in it?"; beside them "A triangular flag is cut out of a rectangle of cloth. What is its area?" and "A cube is painted on every side and sawn into small cubes. How many have no paint?". Two cards are the answer, so they are rings, `tap: loop`, judged at «Проверить»; the scene has no `choose`; its goal is `{"signs": {"sign": "class", "is": "volume"}}`, its key the first card and the third. A ring on another card names its lesson: "Cloth is flat, and nothing fills it. It is “A triangle in a frame”.", "That one sorts small cubes by their paint. It is “From the inside out”."; one of the two missing: "One more task is like today’s. What else is filled inside?". The right pair says "Yes, both! Each asks how much is inside: one layer, and then how many layers." and shows the class's signs: a box, a tank or a pool: how much fills it, or how deep the water is; a stone goes under the water, and the water rises; equal boxes or cubes fill a larger one.

**Сам**, four tasks of the topic's pool, each the twin of its task: the answer is a choice of the task's own five numbers, and the numbers, trap words, hints, simpler case and solution are kept. All four have passed help, the blind solving and originality. A twin's buttons are not laid, as no touch reaches the widget in Сам today.

None of the five reference tasks fits the kind: a block 8 cubes long is past the 6 cubes of a side; the stones to the top ask how many; the boxes of the crate have to be turned, and a brick of the kind lies only as drawn; the tray starts from a flat sheet; in the fifth a block stands out of the water, which the map keeps off the lesson.

| Place | Twin, `volume-solids-…` | Pool task | Difficulty | Scene | What the kind proves | Numbers | Key |
|---|---|---|---|---|---|---|---|
| 1 | `play-cubes-in-chest` | `volume-play-cubes-in-chest` | 1 | `{"pair": {"first": {"size": [1, 1, 1], "label": "Cube"}, "second": {"size": [5, 3, 4], "label": "Chest"}, "brick": true}}` | `fits`, 60 | 12, 15, 60, 1620, 540 | 60, the third |
| 2 | `water-rises-by`, drawn in the mockup | `volume-water-rises-by` | 2 | `{"tank": {"size": [35, 20, 24], "water": 9, "after": 12}}` | `stone`, 2100, which the statement tells; the rise has no goal | 3, 12, 60, 700, 9 | 3, the first |
| 3 | `pour-into-narrow-tank` | `volume-pour-into-narrow-tank` | 2 | `{"tank": {"size": [30, 20, 12], "water": 7, "label": "A"}}` | `water`, 4200; the depth in B has no goal | 7, 200, 21, 600, 4200 | 21, the third |
| 4 | `pour-onto-water` | `volume-pour-onto-water` | 3 | `{"tank": {"size": [25, 20, 30], "water": 9, "label": "A"}}` | `water`, 4500; the depth in B has no goal | 16, 10, 15, 450, 7200 | 16, the first |

The rise and the two depths were found by trying every whole depth of the tank: each has one answer, 12 cm deep and so 3 up, 21 and 16.

**What the pool's picture tells and the panel does not, the twin's statement tells**, and nothing else in it changes:

- place 1, after the second sentence: "The edges of the chest are 15, 9 and 12 centimetres long, and the edges of a cube 3 centimetres.", as the traps 1620 and 540 count centimetres and the panel counts cubes;
- place 2, "The picture shows the tank. The volume of the stone is 2100 cubic centimetres." for the sentence that sends the child to the picture for both;
- place 3, "The picture shows tank A before she pours. The bottom of tank B is 20 centimetres long and 10 centimetres wide." for "The picture shows the two tanks before she pours.";
- place 4 keeps its words whole: they tell every length.

So the first three are read, solved blind and judged for originality again.

Four tasks of the pool stay out by the lesson: `volume-foam-cubes-one-metre`, whose 64 the Fork says aloud; `volume-two-equal-stones`, two stones where the kind draws one; `volume-closed-box-laid-down`, whose 8 the Fork says and whose story is a card of Узнай; `volume-toy-ship-hold`, 6 by 6 boxes where a side across has 4 at most. The pool has no task on bricks that the kind can hold, so the map's fourth kind gives way to water poured onto water.

A wrong answer gets «Пока нет» and the option struck out, the trap's words and the next rung of the ladder; for Rosa's stone: "Think of the water that comes up as a new layer. Which part of the tank does this layer cover?", "Technique: Row times rows. How large is a layer of water 1 centimetre thick?", "Write down one layer and the volume of the stone. How many such layers make the stone?".

**Against the topic's tasks.** Every scene of the lesson was run through the solver of `solids`: the riddle 100, the Key 800 and 4000, the Fork 64 and 8, the Box 100; and `cards` gives the first card and the third. No task of the topic, of the five of reference and the 21 of the pool, has a bottom of 40 by 20 or 10 by 10. The leak phrases of the four tasks of Сам, "60 cubes", "sixty", "3 centimetres", "three centimetres", "21 centimetres", "twenty-one", "16 centimetres" and "sixteen", stand in no line of the lesson; the leak check of the lesson proves it again, in Russian too.

## The mechanics, beyond the grade-4 lesson

The sheet, the tool bar, the verdicts and their rings, the tutor's panel, the stages' pop-over, the end, the phone's layout and the pen are the grade-4 lesson's. What differs:

- **The two steps of state are one button each.** The step lays only the button it asks for, so the child cannot lift a layer before the stone is down, nor put the stone back when the layer is asked. After the tap the button's words turn, "Take the stone out", "Lay it back", and a second tap undoes the first.
- **The blue line asks the step's question**, one line on a phone in both languages, so that the card of the statement keeps its height and the tank its place from step to step.
- **The numbers are in the tutor's panel** on every step but the riddle, forks whose four short options `app` lays in one row, the caption over them on the iPad alone.
- **The tank tells its own story**: the water's height now in dark letters, the height before in grey beside the dashed line; the layer lifted out lies beside the tank with its place dashed under the new line, and its own two lengths or its cubes under it.
- **A pick of the Fork fills the glass cube.** The move `suppose` lays so many of the first cube, in two shades by turns, from the floor up; the next pick clears it. It is no state of the blocks, and the goal does not read it.
- **Hints.** «Подсказка» before a verdict gives the step's leading question once, never the answer. Where the thing meant is a part the hint may name, `highlight` shows it: the Key's step 1 `stone`, "The stone is still dry. Which button moves it?"; step 3 `lift-out`, "Which button lifts a layer out?"; step 5 `stone`, "The stone pushed up only the new layers. How much do they hold together?"; Развилка `block-second`, "How many small cubes are in its lowest layer? How many layers are there?", then "How many such cubes stand along the edge? How many across, and how many up?". The others show nothing, as the frame of `tank` runs through the letters of its width, and the lifted layer is no part a hint can name: the riddle, "The water stands 1 cm higher over the whole bottom. How many cubes cover the bottom?"; step 2, "Look at the dashed line and at the water now. How far apart are they?"; step 4, "How many cubes lie in one row along the 40 cm? How many such rows are there?"; Узнай, "Look for a thing that is filled inside."; Шкатулка, "How many cubes lie in one row along the bottom? How many rows make the new layer?".
- **The heights**, by the kind's own layout, in CSS px at 298 and 630 wide: the riddle, its numbers shown, 258 and 398; the Key 175 and 302; the Fork 190 and 294; Сам, the stone, 129 and 251; the Box 201 and 313. The highest is the riddle's, and on a phone it stands with its statement and all four numbers in sight.
- **The phone**, 390 × 844: a button is 136 by 36 CSS px, a number card of the riddle 40 high, a small cube of the Fork 26. The Box's four long reasons leave the tank, the layer and the statement in sight.

**Against the map.** The numbers of the riddle and the Fork, and the traps, are the map's. What differs:

- **The Key's numbers.** The map's bottom, 25 by 20 cm, with its layer of 500, is that of two tasks of the pool, `volume-two-equal-stones` and `volume-pour-onto-water`, the second of them in Сам. The Key takes 40 by 20 cm, the water 7 cm deep and then 12: 800 a layer, and the stone 4000.
- **The Key has five steps, not four.** The map's third step is a state and a choice at once; a step is judged by one of them, so it is two: the layer lifted out, then its cubes counted.
- **The options the map does not name**: 7 and 19 cm; 60, 120 and 8000; 5600; 128; 4 and 6.
- **The riddle opens with the stone down**, and the child lets a stone down for the first time in the Key.
- **Сам has no bricks**: no task of the pool on them fits the kind, and the map's own, 3 by 2 by 2 in 6 by 4 by 4, gives 8, which the Fork says aloud.

## What this lesson needs that is not there yet

The kind gives all that the Key, the Fork, the riddle and the Box ask. What is still missing:

- **How far the water rises**, a goal of a tank with a stone, for the second task of Сам: `after` less `water`, 3. It would prove the Key's second step too, 5.
- **How deep the water stands in another tank**, a goal of a tank that takes the other's bottom and the water already in it, for the third task, 21, and the fourth, 16; a depth that is no whole number is refused.
- Till these goals stand, a twin's scene holds the card of the number that the kind does prove, and `option_keys` lead it to the answer; then nothing but the brief's script proves the last step.
- **The Russian of the four twins** and of the topic: the pool had none on the day of the brief, and the mockup's Russian of the second is the brief's own.
- **The lifted layer as a part** that a hint may show, for the Key's fourth step, and **a frame of `tank` that leaves the letters of its width free**, for the second step and the riddle. The lesson does without both: the hint's words stand alone.
- **The titles in Узнай**, "A triangle in a frame", «Треугольник в рамке», of `area`, and "From the inside out", «Изнутри наружу», of `views`, are those of their briefs: the lesson checks both once those lessons are built.
- **The class `fill-by-layers`**, with its title and its three signs, in the module's catalogue.
- **A touch on the panel in Сам**, the debt row Д360: with it a twin lays its buttons, and the child checks the answer by letting the stone down. Till then the touch is the pen's, and no line of the lesson promises more.

## Where the work falls

- `widgets` — the scenes above as the vectors of `solids` where they are not there yet: the Key's and the Fork's are, `volume-5-key-layer`, `volume-5-key-stone`, `volume-5-fork` and `volume-5-fork-fits`, but the Key's hold 25 by 20 cm, 8 and 13, and take the brief's numbers; the scenes of the four twins; the two goals of Сам, and the two wishes about hints, if they come cheap.
- `modules` — `lessons/volume.yaml` of `olympiad-tasks-5`, the four twins `volume-solids-*`, the class `fill-by-layers`, and their Russian; the leak check of the lesson against the topic's tasks.
- `app` — nothing new: a tap that plays a move, a fork in one row and a step of state are there; the touches of Сам are Д360.

## The adult's card

It opens from «Для взрослого» at the foot of the lesson's stages, at every stage and on the end, with no PIN.

- **Today's idea**: what a box holds is counted in layers: one layer on the bottom, then how many such layers the height takes. A stone under the water lifts it, and the new layers take as much room as the stone. A cube with an edge twice as long holds 8 times as much, not twice as much.
- **How to draw it on paper**: draw the new water alone, as a low box. Write its length, its width and how far the water rose. Find one layer, then take it as many times as there are layers. The drawing is the Key's: a low box of 5 layers, 40, 20 and 5 beside it, and 40 × 20 = 800, 800 × 5 = 4000.
- **How to spot such a task**, the class's signs: a box, a tank or a pool: how much fills it, or how deep the water is; a stone goes under the water, and the water rises; equal boxes or cubes fill a larger one.
- **Ask, don't tell**: "What changed when the stone went under the water?", "How many cubes cover the bottom once?", "How many such layers are there?", "The edge is twice as long. And the width? And the height?".
- **Frequent mistakes, and what to say**: gives one layer for the whole — "How many such layers are there?"; takes the whole depth, not the rise — "How deep was the water before?"; adds the sides instead of counting rows — "How many cubes are in one row? How many rows?"; thinks that twice the edge holds twice as much — "Lay the small cubes in. Is it full?".
- **Please don't**: give a formula with letters: a layer and the number of layers are enough; multiply for the child; hurry past the drawing: the layer must be seen first.
- **A game for 5 minutes, no screen**: take a lunch box with straight sides, a ruler and a potato. Pour in some water and mark its line. Put the potato in and mark the new line. Each of you guesses how many cubes with edges of 1 cm the potato is worth. Then measure the box and work it out.
- **How to praise**: the way, not the answer — "You found one layer first, and then you asked how many there were."
