# The interactive lesson «Count what is asked»

A brief of 2026-12-05 for an interactive lesson of the course "Olympiad tasks", grade 1: the topic `count-objects` of `olympiad-tasks-1`, "Counting in a picture". It follows the lessons of [interactive-lesson/](../interactive-lesson/README.md), topic `attributes`, and [lesson-patterns/](../lesson-patterns/README.md), topic `patterns`, in their shape — six stages on the sheet, the reasoning drawn with the pen and read on «Проверить» by a program on the device, a single choice tapped, every complex component one panel of a standard widget kind —, on the kind `cards`: the things of a picture are small cards in groups, a basket, a tree or a pond each a group. Where it differs from the documents, the documents win until a task changes them.

What a lesson on the sheet is, in any kind, is the decision log's entry on the lesson on the sheet; what every widget kind must give a lesson is the entry on `widgets`. This brief says what this lesson needs beyond them, and names each thing the kinds, the reading of marks or the format do not have yet.

## The files

This README is the brief. The lesson's mockup is made at the lesson's planning, once `widgets` has drawn the panel of `cards` from this brief; where either differs from the documents, the documents win.

## The lesson

About 15 minutes, six stages, Pip leading with a small story: Pip packs baskets for a picnic with friends, and before each count Pip says aloud what is counted. The words of the lesson are English, the module's language; the interface is Russian, as `app` is. The technique it gives is `count-in-order`, "Count in order", of the module's technique catalog: say what you count, then count it group by group, one number for each thing. The traps are the topic's mistakes — `counted-the-picture-not-the-question`, `kind-too-narrow`, `one-clue-only`, `things-not-kinds`, `off-by-one`, `double-count`, `missed-case`.

| Stage | What the child does | How | What is checked | Kind | Evidence |
|---|---|---|---|---|---|
| 1 Загадка | whose basket holds more fruit: Pip's basket A, 2 pears and 4 carrots, or Mo's basket B, 3 apples and 1 lemon | a tap on an option, "Basket A", "Basket B", "The same", or «Пока не знаю» | nothing | `cards` | none |
| 2 Ключ | four steps on one picture, the marks staying from step to step | pen; step 4 taps | each step, on «Проверить» | `cards` | none |
| 3 Развилка | on Pip's plate, chooses what to count, sees each choice counted out, then circles the number | a tap on an option, then pen | the circle, on «Проверить» | `cards` | none |
| 4 Сам | three or four tasks of the topic; the brief names "how many birds on the two trees" | pen for the work, a tap for the answer | the answer, by the task's key | `cards` | the tasks' attempts |
| 5 Узнай | which of three tasks is of today's class, without solving it | a tap on a task | the tap | `cards` | none |
| 6 Шкатулка | back to the riddle's baskets: crosses out what is no fruit, circles the basket with more fruit, then chooses why | pen, then a tap | the marks, on «Проверить» | `cards` | none |

**Ключ**, on "Pip packs two baskets for the picnic. How many fruits are in the two baskets?" — basket A: 3 apples, 2 carrots and 1 banana; basket B: 3 pears and 2 onions; under them Pip's numbers 3, 4, 6, 7, 11 as options.

| Step | Role | The child | Right | A wrong mark and Pip's answer |
|---|---|---|---|---|
| 1 | Заметь | underlines the word of the question that says what to count | "fruits" underlined | "baskets": "We don't count the baskets. What is in them?"; "two": "Two baskets, yes. But what do we count in them?" |
| 2 | Попробуй | crosses out every thing that is no fruit | the 2 carrots and the 2 onions crossed, no other | the banana crossed — `kind-too-narrow`: "A banana is a fruit too, even a yellow one."; a carrot or an onion left: "Is a carrot a fruit? Look again in basket A." |
| 3 | Вывод | counts what is left, in both baskets, and circles the number among Pip's numbers | 7 | 4 — the trap `one-clue-only`, its role chip turning to «Ловушка»: "That is basket A. Did you count basket B too?"; 11 — `counted-the-picture-not-the-question`: "Did you count the crossed-out things too?"; 6 — `off-by-one`: "Touch each fruit once as you count."; 3: "That is basket B alone." |
| 4 | В тетради | taps each fruit once; the widget writes its number on it, basket A first | the seven fruits tapped, numbered 1–4 in A and 5–7 in B | a carrot or an onion tapped, ringed: "A carrot is no fruit. Tap it again to let it go."; a fruit left: "Some fruits have no number yet." |

Step 4 is the notebook's drawing — a number by each thing, counted in order, the last one the answer —, which the widget lays as the child taps, as `cards` laid the table of signs in the first lesson. It is checked on the widget's state, the set of cards tapped, not on marks; the numbers follow the scene's order, group by group, whatever the order of the taps, so one set of taps is one state.

**The other scenes**, all of `cards`:
- the riddle and Шкатулка: basket A, Pip's, 2 pears and 4 carrots; basket B, Mo's, 3 apples and 1 lemon — the answer B, the basket that looks emptier (`judged-by-look`, `things-not-kinds`);
- Развилка: Pip's plate, 4 strawberries, 2 lemons and 1 pear, "How many kinds of fruit are on Pip's plate?". The fork asks "What do you count?": "every fruit" (the trap `things-not-kinds`: the widget numbers each fruit, 1 to 7), "the strawberries" (it numbers the strawberries, 1 to 4), "each kind once" (it numbers the first strawberry 1, the first lemon 2, the pear 3, and fades the others of each kind). After "each kind once" the child circles the number of kinds among Pip's numbers 2, 3, 4, 7: 3. A wrong circle — 7: "Seven fruits — but two lemons are one kind."; 4: "That is the strawberries alone."; 2: "The one pear is a kind too.";
- the task of Сам, `count-objects-birds-two-trees`: "How many birds are on the two trees?" — the first tree 3 birds and 2 owls, the second 2 parrots, 1 bird and 4 apples; options 4, 5, 7, 8, 12, the answer 8; its traps 4 (`kind-too-narrow`: "Owls and parrots are birds too."), 5 (`one-clue-only`: "Look at the other tree too."), 12 (`counted-the-picture-not-the-question`: "Apples are not birds. Leave them out.") and 7 (`off-by-one`: "Touch each bird once as you count."). The child may underline, cross out and circle — nothing of it is checked; the answer is. The other tasks of Сам: `count-objects-shells-and-crabs`, `count-objects-fruit-and-carrots` and `count-objects-box-most-balls`. A task whose slot is `anywhere` is a scene of `cards` with a slot `choice` in the lesson, its options its key and its trap values, as here;
- Узнай, three cards of tasks of `cards`: "How many hats are on the shelf? The caps are hats too." (the class), "Which tile has the most dots?", "Which bead comes next?". The tap on the class shows its signs: things in groups — a tree, a basket, a pond —; "how many …?", "how many kinds?", "which … the most?"; a word that takes in more than one look, or a "not".

## The mechanics, beyond the first lesson

The sheet, the tool bar, «Проверить», the verdicts and their rings, Pip's panel, the stages' pop-over, the end and the phone's layout are the first lesson's, unchanged. What differs:

- **The widget.** Under the tracing paper, one panel of `cards`: the groups side by side, each a holder — a basket, a plate, a tree, a pond, a box, a jar, or none — drawn as a light backdrop behind its things, its label above, "A", "B", from the scene; in each group its things as small cards, a picture each with no ID under it, in centred lines in the scene's order; under the groups, hairline between, the options as pills. No box of its own for any part.
- **The parts, with their boxes**, by `cards`' own names, the IDs the tutor sees and the places the marks are read against: a group by its ID, `"A"`; a thing by its card's ID, `"A-apple-1"`, its label its kind's word, "apple"; an option, `"n7"`, its label "7". The statement's words are places too, as in the first lesson: "fruits", "baskets".
- **Moves.** A tap on an option is `choose`, one at a time: the riddle's guess. In step 4 a tap on a thing chooses it, a second tap lets it go — `choose` with `"many": true` from the groups —, and the panel writes on each thing chosen its number in the scene's order, group by group, 1 to 7. In Развилка a tap on an option plays the move `count` it names, below. The pen never moves the widget: the panel takes no pointer of the pen.
- **The groups keep their layout.** Nothing the state holds moves a thing: the numbers lie in a corner of a card, inside it, and a faded card keeps its box, so no mark has to follow one.
- **How the sheet is read**, the first lesson's rules — underline a word, cross out a place, circle a place, the last loop the answer — and one more, the reader's, held by vectors: a loop that circles, by the first lesson's rule, a part and parts inside it — a basket and its things, a tile and its halves, a row and its shapes — **reads as the one whose area is nearest its own**, never as a group of the inner ones: a loop round basket B reads as the basket. Шкатулка asks it.
- **Hints.** «Подсказка» before a verdict gives the step's leading question once and shows a part by `highlight`, never the answer: step 1 group A, "What does Pip count: the baskets, or what is in them?"; step 2 a carrot, "Is this a fruit? Ask it of every thing."; step 3 group B, "Did you count this basket too?"; step 4 group A, "Tap each fruit once, here first."; Развилка the second lemon, "Is this a new kind, or one you have?"; Шкатулка basket B, "Count the fruits, not the things."
- **The solver's showings**, of the class `solve`, which a child's interface never offers: `show_answer` numbers the things the goal counts, in order, and rings the answer's option, a group or a kind. In the lesson's segment every class is open, by the decision on handles, and the tutor may call it in a walkthrough; the app gives the child no button for it.
- **The phone**, 390 × 844: the sheet 306 wide beside the tool bar; two groups side by side at 149 each, three at 96; a thing's card 28 CSS px on a pitch of 32, four to a line in a group of two, three in a group of three, so the largest group of the topic, 20 things alone, takes three lines of nine; its number 11 px in its top right corner; the options 44 × 36 at least, five in a line in 252; on an iPad a thing 44 on a pitch of 50. Every card a tap chooses is at least 28 × 28, past the 24 × 24 a target needs.

## What this lesson needs that is not there yet

Each is said here so that the epics that build it plan it; none is decided by this brief.

1. **Things as cards, in holders.** Today a card of `cards` is a creature drawn from its signs, or a task's text. A card of this topic is a thing of the shared set of pictures — `{"id": "A-apple-1", "picture": "apple", "signs": {"kind": "apple", "family": "fruit"}}` —, drawn small with no ID under it; its signs are the scene's, so "balls" is a sign the tennis ball and the basketball share, and "animals" one the fish and the duck share. A group names its `holder` and its `label`, and groups of things stand side by side whatever a tap chooses. The topic's pictures — fruit and vegetables, the animals of a pond, a farm and a tree, birds, owls and parrots, balls of four looks and the other toys, shells, crabs and the things of a desk — join the set of `line` and `balance`, one set and one drawing, by a minor version of the schema; a picture the set lacks is drawn as nothing the card does not give, as a creature's unknown sign is written.
2. **The goals of counts**, beside `signs`, `like` and `differs`: `count`, the cards that meet a condition; `kinds`, how many values of a sign they give; `parts`, the sum of a number the statement gives for each value, the legs of hens and pigs; `most` and `fewest`, the value of a sign most or fewest cards give; and `group-most`, `group-fewest` and `group-holds`, the group with the most, the fewest or exactly so many cards that meet a condition. A count's key is a whole number, the core's form; a value's or a group's key is the option that names it, `["bee"]` for "Bee" — today an option is never in a key, and the gate maps it to the task's own option by the task's binding, which the format names. The witness is the cards counted, in the scene's order, which `show_answer` numbers.
3. **Numbers on the cards chosen.** A scene member, `choose: {"many": true, "number": true}`, lets the panel write on each card chosen its number in the scene's order. The kind's limit holds eleven cards a tap chooses, so the lesson's taps stay within it — step 4 has eleven — and Сам's scenes take no tap, the pen alone, so their sixteen things lay one state. Today a tap chooses the options whatever `from` names, so step 4's five options would pass the limit: `choose` needs a member that leaves the options out, `"options": false`, the options staying where they are for the marks of step 3.
4. **A move that counts out, for the fork**: `count {by, of}` — `by` `"things"` or `"kinds"` of a sign, `of` a condition — changes the state alone and lays what the choice gives: running numbers on the cards it counts, or on the first card of each kind, the others of that kind faded. A move of the kind's state, as `line`'s `suppose` is, so the protocol's view and the format's step stay as they are.
5. **A walkthrough step that expects a state** — step 4 — is the one the lesson of patterns asked for: the set chosen, sorted, is one JSON for one position.
6. **The reading of marks**: a loop round parts one inside another reads as the one whose area is nearest the loop's — a rule of the reader in `canvas` and vectors in `format/`, which the lessons of dominoes and of shapes ask too, a half inside its tile and a row of shapes.
7. **Сам's tasks with a slot `anywhere`** are scenes of `cards` with a slot `choice` in the lesson, their options the key and the trap values — `modules`' to write, with no change of the format.
8. **Nothing else new for a segment.** Every stage is `cards`, so the lesson is one segment `interactive`.

## Where the work falls

- **`spec`**: the vectors of a loop round parts one inside another; the mapping of an option's key to a task's option, with the format's minor version of the first interactive lesson.
- **`widgets`**, its part of `cards` for the lessons of counting and dominoes: things as cards with their pictures, holders, the goals of counts with their keys and witness, numbers on the cards chosen, the move `count`, its showings, the panel on an iPad and at 390 CSS px; a release that `modules` pins.
- **`modules`**: `lessons/count-objects.yaml`, its scenes of `cards`, the four tasks of Сам as scenes of `cards`, `for_adult`; by hand to the first lesson's reference, or by `module-pipeline` if it is there by then.
- **`canvas`**: the reading of a loop round parts one inside another. **`app`**, **`api`**, **`tutor`**: nothing beyond the first lesson but the step that expects a state and the new handles of `cards` among the tutor's tools in a lesson.

## The adult's card

- **Today's idea**: before counting, say aloud what is counted; then count group by group, one number for each thing, and the last number is the answer.
- **Draw it**: underline the word that says what to count; cross out what it leaves out; write a small number by each thing as you count, basket by basket.
- **Spot such a task**: things in baskets, on trees, in ponds; "how many …?", "how many kinds?", "which basket has the most?", a "not", or a word like "animals" or "balls" that takes in more than one look.
- **Ask, don't tell**: "What do we count?", "Is this one of them?", "Did you count the other basket too?"
- **Mistakes and what to say**: counts everything drawn — "Say what the question counts, then cover the rest with your hand."; leaves out a ball that looks different — "Is a tennis ball a ball?"; counts one basket only — "Point at each basket: counted?"; counts the fruits where the question asks the kinds — "Are two lemons two kinds?"; one too many or too few — "Touch each thing once and say one number."
- **Please don't**: count for the child; point at the things to leave out; hurry past saying aloud what is counted.
- **A game, five minutes, no screen**: tip a bag of toys on the table and ask "how many animals?", "how many not balls?" — then the child asks you, and you make a mistake on purpose to be caught.
- **How to praise**: the way, not the answer — "You said first what we count."
