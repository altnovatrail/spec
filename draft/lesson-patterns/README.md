# The interactive lesson «What comes next»

A brief and a mockup of 2026-12-05 for the second interactive lesson of the course "Olympiad Maths", grade 1: the topic `patterns` of `olympiad-tasks-1`, "What comes next". It follows the lesson of [interactive-lesson/](../interactive-lesson/README.md), topic `attributes`, in its shape — six stages on the sheet, the reasoning drawn with the pen and read on «Проверить» by a program on the device, a single choice tapped, every complex component one panel of a standard widget kind —, and it is the first lesson on a kind other than `cards`: `line`, places in a row and round a ring. Where it differs from the documents, the documents win until a task changes them.

What a lesson on the sheet is, in any kind, is the decision log's entry on the lesson on the sheet; what every widget kind must give a lesson is the entry on `widgets`. This brief says what this lesson needs beyond them, and names each thing the kinds, the reading of marks or the format do not have yet.

## The files

- `Main.dc.html` — the whole lesson, one component, with its props `device`, `ipad` or `phone`, and `at`, the place in the lesson it opens at: `riddle`, `riddle-picked`, `stages`, `key-1`, `key-1-wrong`, `key-2-hint`, `key-2-wrong`, `key-3-trap`, `key-4`, `key-4-right`, `fork`, `fork-trap`, `solo`, `solo-wrong`, `recog`, `recog-right`, `box`, `box-right`, `box-card`, `end`, `end-adult`. Its template is in `<x-dc>`; the lesson's data, the reading of the sheet and the class `Component` are in the script after it.
- The other `.dc.html` files — each a board that imports `Main` at one place: `Klyuch-gruppa` (`key-1-wrong`), `Klyuch-podskazka` (`key-2-hint`), `Klyuch-cherta` (`key-2-wrong`), `Klyuch-lovushka` (`key-3-trap`), `Klyuch-tetrad` (`key-4-right`), `Razvilka` (`fork-trap`), `Sam` (`solo-wrong`), `Uznay` (`recog-right`), `Shkatulka` (`box-right`), `Konec-vzroslyy` (`end-adult`), `Etapy` (`stages`), and at 390 × 844 `Phone` (`riddle`), `Phone-klyuch` (`key-3-trap`) and `Phone-tetrad` (`key-4-right`).
- The texts the brief does not give — the hints' lines, the fork's options, the wrong marks of Развилка and Шкатулка, the wrong answers 3 and 8 of Сам, the stages' descriptions — are the mockup's, for the author to read.

Every place of `at` renders on both devices through spec's own runtime of `tools/mockup/`, with no hole of its template left. A browser alone shows them unstyled, as the other drafts.

## The lesson

About 15 minutes, six stages, Pip leading with a small story: Pip threads beads for its friends' necklaces, and each string follows a rule. The words of the lesson are English, the module's language; the interface is Russian, as `app` is. The technique it gives is `look-for-pattern`, "Look for what repeats", of the module's technique catalog; the traps are the topic's mistakes — `last-seen`, `wrong-rule`, `off-by-one`, `counted-the-picture-not-the-question`.

| Stage | What the child does | How | What is checked | Kind | Evidence |
|---|---|---|---|---|---|
| 1 Загадка | which bead comes next on Pip's string: blue, yellow, yellow, blue, yellow, yellow, blue, ? | a tap on a bead of Pip's box, or «Пока не знаю» | nothing | `line` | none |
| 2 Ключ | four steps on one string, the marks staying from step to step | pen; step 4 taps | each step, on «Проверить» | `line` | none |
| 3 Развилка | on a necklace, chooses which part repeats, sees each choice played out, then circles the hidden bead | a tap on an option, then pen | the circle, on «Проверить» | `line`, the ring | none |
| 4 Сам | three or four tasks of the topic; the mockup shows "how many blue beads on a string of 12" | pen and taps for the work, a tap for the answer | the answer, by the task's key | `line` | the tasks' attempts |
| 5 Узнай | which of three tasks is of today's class, without solving it | a tap on a task | the tap | `cards` | none |
| 6 Шкатулка | back to the riddle's string: loops the part, circles the next bead, then chooses why | pen, then a tap | the marks, on «Проверить» | `line` | none |

**Ключ**, on "Pip threads a string: red, red, blue, red, red, blue, red, red, ? Which bead comes next?" — places 1 to 9, the ninth a "?", and under the row Pip's box of three beads, red, blue and yellow.

| Step | Role | The child | Right | A wrong mark and Pip's answer |
|---|---|---|---|---|
| 1 | Заметь | loops the part that repeats, once | one loop round places 1–3 | round 1–2: "Red, red — and then? The part ends where it starts again."; round 1–6: "That is the part twice. Loop it just once." |
| 2 | Попробуй | draws a bar in each gap where a new copy begins | gaps 3-4 and 6-7, no other | a wrong gap ringed — 2-3: "After red, red the part goes on: blue is in it too."; one missing: "Is there one more copy? Look after place 6." |
| 3 | Вывод | circles the bead of Pip's box that goes at the "?" | blue | red — the trap `last-seen`, its role chip turning to «Ловушка»: "Red was just before the ?. Where did the last copy start? Red, red, …"; yellow: "Is yellow anywhere on the string?" |
| 4 | В тетради | the string grows to 12 places: taps each empty place, then a bead of the box, to fill places 9–12 | blue, red, red, blue | a wrong place ringed: "Place 11: which place of its copy is it?"; an empty one: "Some places are still empty." |

Step 4 is the notebook's drawing: the letters R R B | R R B | … under the beads, which the widget lays as the child fills the places, as `cards` laid the table of signs in the first lesson. The widget knows no language: each thing of the scene gives its letter in the lesson's language, `{"bead": "red", "letter": "R"}`, and `line` lays the letters of the places filled under the hairline, split after each copy of the part. It is checked on the widget's state, not on marks: a step that expects a state is new — see below.

**The other scenes**, all of `line`:
- the riddle and Шкатулка: blue, yellow, yellow, blue, yellow, yellow, blue, ? — the answer yellow; the box blue, yellow, red;
- Развилка: a necklace of eight beads read clockwise from the top, red, blue, yellow, yellow, red, blue, yellow, ? — the answer yellow. The fork asks "Which part repeats?", each option the move `suppose {part}` played from the step's position, the part laid faded round the ring from the top and the first place whose given bead differs ringed: "red, blue" (the trap `wrong-rule`: it rings place 3, where yellow breaks it), "red, blue, yellow" (it rings place 4), "red, blue, yellow, yellow" (it fills round to the "?" with no break). After the right one, the child circles the bead of the box for the "?"; a wrong circle: "Go round from the top: red, blue, yellow, …";
- the task of Сам: a string of 12 places, red, red, blue, red, red, blue and six empty places, "The beads go on the same way to the end. How many blue beads will the string have?" — options 2, 3, 4, 6, 8, the answer 4; its traps 2 (`counted-the-picture-not-the-question`: "Did you count the empty places too?") and 6 (`wrong-rule`: "Is every other bead blue?"). The child may loop, draw bars and fill the empty places by taps — nothing of it is checked; the answer is;
- Узнай, three cards of tasks of `cards`: "Star, moon, moon, star, moon, moon, … What comes next?" (the class), "Which creature has horns but no hat?" (the first lesson's), "How many apples are on the tree?". The tap on the class shows its signs: things in a row or round a ring; a part that comes back whole; "what comes next?", "what is under the ?", "what is at place 12?", "how many such?".

## The mechanics, beyond the first lesson

The sheet, the tool bar, «Проверить», the verdicts and their rings, Pip's panel, the stages' pop-over, the end and the phone's layout are the first lesson's, unchanged. What differs:

- **The widget.** Under the tracing paper, one panel of `line`: the beads on their places, a hairline under the row, the place numbers small under it, and Pip's box under the row, the three beads in one line split by hairlines; on the ring, the beads round a circle, first at the top, the box under it. No box of its own for any part.
- **The parts, with their boxes**, by `line`'s own names, the IDs the tutor sees and the places the marks are read against: a place by its number, `"3"`; a gap between two neighbouring places, `"3-4"`, round the ring `"8-1"`; Pip's box `"box"` and each of its beads by its thing, `"box-blue"`. A place's label says what stands on it: "red", "?", "empty".
- **Moves.** A tap on a bead of the box, where no place is chosen, is the choice of Загадка; a tap on an empty or filled place chooses it and a tap on a bead of the box then puts that bead there — the move `fill`, in step 4 and in Сам. Undo takes the last fill back. The pen never moves the widget: the panel takes no pointer of the pen.
- **The row keeps its layout.** From step 1 of Ключ the row has room for 12 places at the spacing of step 4, places 10–12 drawn from step 4 on, so no place moves and no mark has to follow one.
- **How the sheet is read**, the first lesson's rules and two more, the reader's, held by vectors:
  - a loop **holds a group of places** when it holds the middle of each, covers at least 0.55 of each, and holds the middle of no other place; the expected mark of step 1 is that group, and a copy of the part elsewhere, places 4–6, is right too. A loop that holds a place's middle but covers less of it reads as nothing: "Draw the loop round whole beads.";
  - an open stroke with at least half its points inside a gap's box, 6 px of slack, is a **bar** in that gap: the reader's "crossed", read on a gap. A gap's box is centred between its two places, as high as the beads and at least 12 CSS px wide, over the beads' edges where the gap is narrower, and the bar's rule is tried before a place's crossing out.
- **Hints.** «Подсказка» before a verdict gives the step's leading question once and shows a part by `highlight`, never the answer: step 1 place 1, "Say the beads aloud from here. When do you hear the start again?"; step 2 the gap 3-4, "Does a copy end here? Say the part aloud."; step 3 place 7, "Say the last copy aloud from here."; step 4 places 9–12, "Say the part aloud along the empty places."; Развилка place 1, "Go round from the top and say each bead."; Шкатулка place 1, as step 1.
- **The solver's showings**, of the class `solve`, which a child's interface never offers: `show_period` rings each copy of the part that repeats, `show_answer` lays the asked thing. In the lesson's segment every class is open, by the decision on handles, and the tutor may call them in a walkthrough; the app gives the child no button for them.
- **The phone**, 390 × 844: the sheet 306 wide beside the tool bar; a row of 9 beads at 30 px, of 12 at 22 px with a target of 24 by 24 CSS px each, within `widgets`' guide of 14 places a row at 390; the ring 200 across; the box's beads 32 px.

## What this lesson needs that is not there yet

Each is said here so that the epics that build it plan it; none is decided by this brief.

1. **`line` holds things on its places** — beads by colour now; the topic's rows also hold animals, shapes and number cards —, a place asked as a "?" and empty places, and Pip's box of things; each thing with its letter, `letter`, in the lesson's language, which `modules` writes and `line` lays under the places filled. Today a place holds a post or a cut. A member of the line by a minor version of the kind, the first part of `widgets`' E6, with the classes "alternation in a row and round a circle" and "periodicity and cycles" that `line`'s table leaves for later.
2. **The move `fill {at, thing}`** — a place, then a thing of the box —, which replaces the thing of a place filled before, and is refused on a place the scene gives a thing; and **the move `suppose {part}`** for Развилка — the part supposed, a member of the state, laid faded round the line from the first place, the first place whose given thing differs ringed —, so the fork's options are moves as the protocol has them, with the schema's next minor version.
3. **The kind solver's goals of the topic**: the part that repeats, of 1 to 4 things, shown whole at least twice; the thing at a "?", at the end or in the middle, at a place past the row, and how many of a thing; its showings `show_period` and `show_answer`. The topic's own solver of `picture-kit`, `pattern`, proves the same of its pictures, and the two are held equal by the kind's scene vectors over the topic's reference tasks.
4. **The key's form needs nothing new.** A "?" asks for a thing, and the thing is a part of Pip's box, so its key is the sorted IDs of the parts that meet the goal, `["box-blue"]`, the form `cards` has; a count is a whole number, the form of the core of search.
5. **A walkthrough step that expects a state** — step 4 —, beside a step that expects marks and one that expects a tap: the lesson writes the one state the step expects, `modules`' gate proves by the kind solver that it meets the step's goal, and `app` compares the state the widget reports with it at «Проверить», with no evidence. So `line`'s state must be the same JSON for the same position. The format names a step's view and its moves, not an expected state: it comes with the format's minor version of the first interactive lesson.
6. **A lesson of two kinds.** Узнай is `cards` — the cards of tasks —, the other stages `line`. A segment `interactive` names one kind, so the lesson is two segments `interactive` in the author's order, with no change of the segment's form.
7. **The reading of marks**: a loop round a group of places and a bar in a gap are rules of the reader in `canvas` and vectors in `format/`, not the widget's: the widget gives the gaps their boxes, as every part has one.
8. **A finger without a pen.** A phone has no pen: a touch that does not move is the widget's tap, one that moves is a stroke on the sheet. How far a touch may move and stay a tap is `canvas`'s to settle with the reading's vectors; the mockup takes any movement for a stroke.
9. **The tiles of the topic** — a mark that turns round a tile, dots that grow — are no row of things: a fifth of the topic's tasks. They stay tasks on the handwriting sheet, with their pictures; no kind of the inventory is a tile that turns, and none is asked for now.

## Where the work falls

- **`spec`**: the vectors of the two new readings; the step that expects a state, and a lesson of several segments `interactive`, in the format's minor version of the first interactive lesson; the lesson's states in `draft/mockup/` when it is built.
- **`widgets`**, its epic of the next kinds, first part: `line` with things, Pip's box, `fill`, the topic's goals and showings, its parts named as above, the panel on an iPad and at 390 CSS px; a release that `modules` pins.
- **`modules`**: `lessons/patterns.yaml`, its scenes of `line` and `cards`, three or four tasks of Сам as scenes of `line`, `for_adult`; by hand to the first lesson's reference, or by `module-pipeline` if it is there by then.
- **`canvas`**, **`app`**, **`api`**, **`tutor`**: nothing beyond the first lesson but the two readings, the step that expects a state, and `line`'s handles among the tutor's tools in a lesson.

## The adult's card

- **Today's idea**: find the part that comes back, then use it to jump ahead instead of going bead by bead.
- **Draw it**: loop the part once, put a bar after each copy, and write the beads as letters — R R B | R R B | R R ? —; for a far place, go on with letters, not pictures.
- **Spot such a task**: things in a row or round a necklace; "what comes next?", a "?" in the middle, "at place 12", "how many blue?".
- **Ask, don't tell**: "Which part comes back?", "Where does the next copy start?", "Say it aloud with me."
- **Mistakes and what to say**: says the bead just before the "?" again — "Where did the last copy start?"; two colours by turns where the part is longer — "Say the whole part aloud: does it fit?"; one place off — "Point at each place and count."; counts only what is drawn — "How long is the string the task means?".
- **Please don't**: continue the row for the child; say the answer; hurry past the loud saying of the part.
- **A game, five minutes, no screen**: clap, clap, stamp — the child goes on with the rhythm, then makes one up for you; a necklace of pasta in two colours by a rule the other has to guess.
- **How to praise**: the way, not the answer — "You found where it starts again."
