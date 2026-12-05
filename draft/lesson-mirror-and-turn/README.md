# The interactive lesson «Mirrors, folds and turns»

A brief of 2026-12-05 for an interactive lesson of the course "Olympiad tasks", grade 1: the topic `mirror-and-turn` of `olympiad-tasks-1`, "Mirrors, folds and turns". It follows the lessons of [interactive-lesson/](../interactive-lesson/README.md) and [lesson-patterns/](../lesson-patterns/README.md) in their shape — six stages on the sheet, the reasoning drawn with the pen and read on «Проверить» by a program on the device, a single choice tapped, every complex component one panel of a standard widget kind —, and stands on the flat panel of `cells` that the brief of `positions`, [lesson-positions/](../lesson-positions/README.md), sets out: here a card of four squares that turns on the table and is held to a mirror, and the pictures to choose among.

What a lesson on the sheet is, in any kind, is the decision log's entry on the lesson on the sheet; what every widget kind must give a lesson is the entry on `widgets`. This brief says what this lesson needs beyond them and the brief of `positions`, and names each thing the kind, the reading of marks or the format do not have yet.

## The files

This README is the brief. The lesson's mockup is made at its planning, once the panel of `cells` is drawn from it; where either differs from the documents, the documents win until a task changes them.

## The lesson

About 15 minutes, six stages, Pip leading with a small story: Pip has a picture card of four squares and a dot, and plays with it — holds it to a mirror, turns it on the table like a clock hand — and every part of the picture, colours and dot alike, goes along. The words of the lesson are English, the module's language; the interface is Russian, as `app` is. The technique it gives is `act-it-out`, "Act it out", of the module's technique catalog: turn the card, hold it to the mirror, and watch where each part goes — one part at a time. The traps are the topic's mistakes — `half-checked`, `turn-for-mirror`, `wrong-way-turn`, `reversed-relation`.

| Stage | What the child does | How | What is checked | Kind | Evidence |
|---|---|---|---|---|---|
| 1 Загадка | which of three pictures shows Pip's card in a mirror at its bottom edge | a tap on a picture, or «Пока не знаю» | nothing | `cells` | none |
| 2 Ключ | four steps on one card turned a quarter and four pictures, the marks staying from step to step | pen; step 4 taps | each step, on «Проверить» | `cells` | none |
| 3 Развилка | for a mirror at the card's right side, chooses a half turn or a flip, sees each played on the card, then circles the picture | a tap on an option, then pen | the circle, on «Проверить» | `cells` | none |
| 4 Сам | three or four tasks of the topic; the brief names "the card of four parts in a mirror at its right side" | pen and taps for the work, a tap for the answer | the answer, by the task's key | `cells` | the tasks' attempts |
| 5 Узнай | which of three tasks is of today's class, without solving it | a tap on a task | the tap | `cards` | none |
| 6 Шкатулка | back to the riddle: crosses out the pictures where a part went wrong, circles the right one, then chooses why | pen, then a tap | the marks, on «Проверить» | `cells` | none |

**Ключ**, on "Pip's card lies on the table. Pip turns it a quarter, the way clock hands go: its top edge goes to the right. Which picture shows the card now?" — a card of 2 by 2 squares, A1 yellow, B1 blue, A2 and B2 white, a black dot in the top right corner; beside it four pictures of the card: A blue top left, yellow top right, the dot bottom right; B yellow bottom left, blue bottom right, the dot top left; C blue top left, yellow top right, the dot top right; D yellow top right, blue bottom right, the dot top left. The answer is A, `["option-a"]`: yellow from the top left to the top right, blue from the bottom left to the top left, the dot from the top right corner to the bottom right.

| Step | Role | The child | Right | A wrong mark and Pip's answer |
|---|---|---|---|---|
| 1 | Заметь | follows the yellow square: crosses out each picture where it is not where the turn takes it | B crossed, no other | A, C or D crossed: "Put your finger on yellow and turn it like a clock hand: top left goes to top right."; B left — `wrong-way-turn`: "B turned against the clock hands." |
| 2 | Попробуй | follows the blue square: crosses out each picture left where it is not where the turn takes it | D crossed | D left — `turn-for-mirror`: "D is the card in a mirror, not turned. Where does the bottom left go?"; A or C crossed: "When the top goes to the right, where does the left side go?" |
| 3 | Вывод | follows the dot, and circles the picture where every part went along | a loop round A | round C — the trap `half-checked`, its role chip turning to «Ловушка»: "The colours turned, but the dot stayed put. It turns too."; round a picture crossed out: "That one failed a check already." |
| 4 | В тетради | turns the card on the panel: taps ⟳ until it lies as the picture it chose | the card turned one quarter the way clock hands go | turned half round — `wrong-way-turn`: "That is a half turn. A quarter is one tap."; three quarters: "That went the other way round."; not turned: "Tap ⟳ to turn the card." |

Step 4 is acting it out, as the topic's "How to explain" has a hand turn a real card: the card turns on the panel and lies as picture A. It is checked on the widget's state, as the fourth step of the lesson of patterns is: the state the lesson writes is the card's colours and dot as they lie after one quarter turn — A1 blue, A2 yellow, the dot at the bottom right corner —, by the names the kind gives a card's marks.

**The other scenes**, all of `cells`:
- the riddle and Шкатулка: a card of 2 by 2, A1 green, the others white, a black dot in the bottom right corner; a mirror by its bottom edge; three pictures: A green bottom left, the dot top right; B green bottom right, the dot top left; C green bottom left, the dot bottom right. "Pip puts a mirror by the bottom edge of its card. Which picture shows the card in the mirror?" — the answer A, `["option-a"]`; its traps B — `turn-for-mirror`: "B is the card turned half round. A mirror below swaps top and bottom." — and C — `half-checked`: "Green moved, but the dot stayed. It moves too.". In Шкатулка the child crosses out B and C and circles A; a wrong mark: B circled — `turn-for-mirror`: "Turn or mirror? Near the mirror stays near it."; C circled — `half-checked`: "Follow the dot too.". After «Верно» the child picks why, of three — "Near the mirror stays near it: top and bottom swap, left and right stay", "I turned it half round", "Green went down" —, or presses «Я рассказал(а) взрослому»;
- Развилка: a card of 2 by 2, A1 red, B1 green, the others white; a mirror at its right side; three pictures: A green top right, red bottom right; B red top right, green bottom right; C green top left, red bottom left. "Pip holds its card to a mirror at its right side. Which picture shows what Pip sees?" The fork asks "What does the mirror do to the card?": "Turns it half round" (the trap `turn-for-mirror`: the widget turns the card half round and Pip says "A half turn sends the top to the bottom. Does a mirror at the side do that?"), "Flips it left to right" (the widget flips the card about its right edge: red goes to the top right, green to the bottom right). After the right one, the child circles the picture that shows the card; a wrong circle: A — `turn-for-mirror`: "That card is turned, not mirrored."; C — `reversed-relation`: "That is a mirror below. This mirror is at the side.";
- the task of Сам that the brief names, `mirror-and-turn-four-part-card-mirror`: a square card of four parts, red top left, yellow top right, white below, a black dot in the bottom left corner, a mirror at its right side; "Which picture shows the card in the mirror?", options A to E, five pictures of the card; the key as the task has it, its traps `half-checked`, `reversed-relation` and `turn-for-mirror` with the task's own words. Beside it `mirror-and-turn-green-corner-bottom-mirror`, `mirror-and-turn-quarter-turn-green-corner` and `mirror-and-turn-fold-star-hole`. The child may cross out and circle, turn and flip the card — nothing of it is checked; the answer is;
- Узнай, three cards of tasks of `cards`: "Which picture shows the card turned a quarter?" (the class), "Which piece fills the gap?" (the lesson of pieces'), "Who stands just right of the cat?" (the lesson of positions'). The tap on the class shows its signs: a card or a sheet and what is done to it — a mirror beside it, a turn like clock hands, a fold and a punch, clear cards laid on each other —; "which picture shows it".

## The mechanics, beyond the first lesson

The sheet, the tool bar, «Проверить», the verdicts and their rings, Pip's panel, the stages' pop-over, the end and the phone's layout are the first lesson's, unchanged; the flat panel and the reading of a cell are the brief of `positions`'. What differs:

- **The widget.** One flat panel of `cells`: the card, a sheet of 2 by 2 with its colours and its dot, at the panel's top; a mirror, where the scene names one, a silver bar along that edge; ⟳ beside the card where the step lets it turn; under it the pictures of the options, each a small card with its letter under it. A turn plays as a turn about the card's centre, a flip as the card turning over about the mirror's edge, each in a piece's time, at once with reduced motion. No box of its own for any part.
- **The parts, with their boxes**: a square of the card, `"A1"`; the card's dot, `"sign-1"`, its box a square about it; a picture of the options, `"option-a"`, its box its small card and its letter; the mirror, `"mirror"`; the button `"turn"`. A square's label says its colour, a picture's "A, blue top left, dot bottom right".
- **Moves.** In the riddle a tap on a picture chooses it, `choose`. In step 4 a tap on ⟳ turns the card a quarter the way clock hands go, the move `turn {quarters: 1}`; undo turns it back. In Развилка an option is played as the move `turn {quarters: 2}` or `mirror {edge: "right"}`. The pen never moves the widget.
- **How the sheet is read**: the first lessons' rules on the pictures — a loop circles a picture, an open stroke half inside its box crosses it out. The card turns under marks the child may have drawn on it: no step reads a mark on the card itself, so none has to follow it.
- **Hints.** «Подсказка» before a verdict gives the step's leading question once and shows a part by `highlight`, never the answer: step 1 A1, "Put your finger on yellow. Where does the top left corner go when the top goes right?"; step 2 B1, "And the bottom left?"; step 3 `sign-1`, "Where does the dot's corner go?"; step 4 `turn`, "One tap is one quarter."; Развилка `mirror`, "Which side of the card is nearest the mirror? Does it stay near?"; Шкатулка `mirror`, "Which edge is nearest the mirror?"
- **The solver's showings**, of the class `solve`, which a child's interface never offers: `show_answer` rings the picture the goal asks; `show_result` lays faded beside the card the card as the asked turn or mirror leaves it. In the lesson's segment every class is open; the app gives the child no button for them.
- **The phone**, 390 × 844: the panel 298 wide; the card's squares 56 CSS px, the card 112 by 112, its dot 12 across with a box of 24; ⟳ 40 by 40; the pictures at 28 a square, 56 by 56 each with its letter, four in one row 260 wide; every target 24 by 24 or more. On an iPad, at 640, the card's squares 96 and the pictures at 40 a square.

## What this lesson needs that is not there yet

Each is said here so that the epics that build it plan it; none is decided by this brief.

1. **The flat panel of `cells`, the reading of a cell** — as the brief of `positions` asks them.
2. **The card that turns and is mirrored**, which `widgets` builds now: the card the whole sheet, its colours its marks, a dot a sign at a corner, an edge or the middle; the moves `turn {quarters}`, the way clock hands go, and `mirror {edge}`. *Recommendation:* the state keeps the marks and the signs as they lie after the moves, so one position is one JSON however it was reached — four quarter turns give the card back —; the alternative, a count of turns and a flag of the mirror, keeps two members whose order matters.
3. **The mirror and the turn drawn**: a mirror as a bar along the edge the scene names — a member of the scene, `"mirror": "bottom"`, since a task's statement places it —; ⟳; the turn about the centre and the flip about the edge played, the handles `turn {quarters}` and `mirror {edge}`.
4. **The pictures of the options** — cards, which `widgets` builds as the options of a task —: each a small copy of the card with its colours and dot, its letter, the part `option-<id>`, the tap `choose`.
5. **A fork's option as a turn of two quarters.** The fork plays a half turn in one move; `turn {quarters: 2}`, not two moves, so that an option is one move as a fork asks.
6. **The kind solver's showings** `show_answer` and `show_result`, and `highlight` on a square, the dot, a picture, the mirror and ⟳.
7. **The key's form needs nothing new.** A picture of the options is its option's part, `["option-a"]`.
8. **Not in this lesson.** Clear cards laid on each other, a pile of sheets put down one after another, and a sheet folded and punched with a hole of a shape — the rest of the topic, which `widgets` builds now — come in Сам's fourth task, `mirror-and-turn-fold-star-hole`, on the paper of `cells` with the punch, and its hole of a star needs drawing; a lesson of their own is not asked.

## Where the work falls

- **`spec`**: nothing beyond the brief of `positions`; the lesson's states in `draft/mockup/` when it is built.
- **`widgets`**, its part of `cells` for lessons: the card that turns and is mirrored, drawn and played, the mirror at its edge, ⟳, the pictures of the options drawn and tapped, the paper's hole of a shape drawn, the showings and the highlights, the parts named as above, on an iPad and at 390 CSS px.
- **`modules`**: `lessons/mirror-and-turn.yaml`, its scenes of `cells` and `cards`, Сам's four tasks as scenes of `cells`, `for_adult`.
- **`canvas`**, **`app`**, **`api`**, **`tutor`**: nothing beyond the brief of `positions`.

## The adult's card

- **Today's idea**: every part of the picture moves together — the colours and the dot alike —; a mirror at the side swaps left and right and keeps top and bottom, a turn goes like clock hands.
- **Draw it**: follow one part at a time — "the dot is at the top right; turned, it is at the bottom right" —; draw the card again as it comes out, part by part; cross out each picture where a part went wrong.
- **Spot such a task**: a card or a sheet and what is done to it — a mirror beside it, a turn, a fold and a punch, clear cards laid on each other —; "which picture shows it".
- **Ask, don't tell**: "Which part is nearest the mirror?", "Where does the top go in this turn?", "And the dot?"
- **Mistakes and what to say**: moves the colours and leaves the dot — "Does the dot go along?"; turns where it mirrors — "A mirror at the side: does the top go down?"; turns against the clock — "Which way do clock hands go?"; a half turn for a quarter — "One quarter: the top goes to the side."; a mirror below taken for one at the side — "Where is the mirror?"
- **Please don't**: turn the picture for the child in words; say "it's just upside down"; hurry past the real card.
- **A game, five minutes, no screen**: draw a card of four squares with a dot, cut it out; one turns it a quarter or holds it to a mirror behind their back, and the other draws what it shows before it is uncovered.
- **How to praise**: the way, not the answer — "You followed the dot too."
