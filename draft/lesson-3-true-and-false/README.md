# The interactive lesson «Who disagrees with whom», grade 3

A brief and a mockup for an interactive lesson of the course "Olympiad Maths", grade 3: the topic `true-and-false` of `olympiad-tasks-3`, "True and false". Its shape — six stages on the sheet, every complex component one panel of a standard widget kind — is that of grade 2's lesson of the topic, [lesson-2-true-and-false/](../lesson-2-true-and-false/README.md), which puts the prize in every chest in turn and judges every sign each time. This one takes grade 3's step: look first how the sentences stand to each other. Two that say opposite things hold one truth and one lie whatever happens, so the lie is placed before the prize is found, and nobody has to try every case; and where no two settle it, one case is supposed and followed to its end. The kind is `logic`, its mode of tellers. By the rule of lessons each step is deterministic: the child taps a sentence, a child, a cell or an option, and the program draws the marks and gives the verdict on the device at once, with no AI, at «Проверить» or, for a single choice, at the tap; the pen draws on the sheet, and nothing reads it. Where the brief differs from the documents, the documents win until a task changes them.

What a lesson on the sheet is, in any kind, is the decision log's entry on the lesson on the sheet; what every widget kind must give a lesson is the entry on `widgets`; how a step's marks are put and judged is the format's check `marks`. Where the mockup differs from this brief, the brief wins. Which topic of grade 3 stands on which kind, and what each lesson waits on, is [the map of the lessons of grade 3](../course/lessons-grade-3.md).

## The files

- `Main.dc.html` — the whole lesson, one component, with its props `device`, `ipad` or `phone`; `lang`, `en`, the default, or `ru`; and `at`, the place in the lesson it opens at: `riddle`, `riddle-picked`, `riddle-unsure`, `stages`, `key-1`, `key-1-hint`, `key-1-wrong`, `key-1-right`, `key-2`, `key-2-trap`, `key-2-wrong`, `key-2-right`, `key-3`, `key-3-hint`, `key-3-trap`, `key-3-wrong`, `key-3-missed`, `key-3-right`, `key-4`, `key-4-hint`, `key-4-trap`, `key-4-wrong`, `key-4-right`, `fork`, `fork-trap`, `fork-wrong`, `fork-way`, `fork-2`, `fork-2-trap`, `fork-right`, `solo`, `solo-wrong`, `solo-right`, `recog`, `recog-wrong`, `recog-right`, `box`, `box-trap`, `box-2`, `box-2-trap`, `box-right`, `box-card`, `end`, `end-adult`. `fork-way` is the right way chosen, `fork-right` the right child after it. The lesson's words and the interface's labels follow `lang`: the English are the module's, the Russian what the module's translation would give. Its template is in `<x-dc>`; the lesson's data in both languages, the judge of the format's check `marks`, the layout of the kind's tellers and the class `Component` are in the script after it.
- The other `.dc.html` files — each a board that imports `Main` at one place. In Russian, on an iPad: `Klyuch-lovushka` (`key-3-trap`), `Razvilka` (`fork-trap`), `Sam` (`solo-wrong`), `Konec-vzroslyy` (`end-adult`); at 390 × 844: `Phone-klyuch` (`key-3-right`), `Phone-sam` (`solo-wrong`). In English, on an iPad: `En-klyuch` (`key-1-right`), `En-razvilka` (`fork-way`).
- A text this brief does not quote — a tutor's line, the praise of a step, the Russian of every line — is in the mockup, for the module's lesson to take.
- In the mockup a mouse is both the pen and the finger: a press that stays put over a part that takes a tap now is a tap, anything else a stroke; «нажать за ребёнка» makes a step's marks, wrong or right. The panel is laid by the kind's own sizes at 298 and at 630 CSS px; the pictures are the picture set's and the kind's, those of Узнай's cards stand-ins; the pill «макет · виджет «Логика» · MCP» is the mockup's.
- The lesson in `modules` differs from the mockup: the ✓ of Ключ's step 3 goes into a square beside the child, which the mockup puts on the child; the rule of the knights in Russian is «Рыцарь всегда говорит правду. Лжец всегда лжёт.»; the third option of Ключ's step 2 is in Russian «У Руди: Мими говорит, что он лжёт.»; and the grown-up's option of Шкатулка is in English "My grown-up already knows why"; and the example on the technique's card is of a ball in one of two boxes, as the hints of Сам show that card before Шкатулка asks about Nico.
- The mockup does not draw the first, third and fourth tasks of Сам: the scene of the second stands for the first, and Шкатулка's table for the other two.

A browser alone shows the files unstyled, as the other drafts; spec's own runtime of `tools/mockup/` renders them.

## The lesson

About 15 minutes, six stages, with no story: a hidden flag, a hidden crown, a bell, and knights and liars. The lesson's title is "Who disagrees with whom", «Кто с кем спорит». The technique it gives is `suppose-and-check`, "Suppose and check", «Предположи и проверь», of the module's technique catalog, new in the child's box: suppose that one answer is right, check every sentence with it, and where something breaks, cross it out and suppose the next. Its tasks are of the module's class `find-who-tells-the-truth`. The traps are the topic's mistakes: `trusted-a-liar`, `rule-unchecked`, `one-clue-only`, `guessed-undecided`. A wrong tap below names the mistake it shows, but only an entry the lesson flags as a trap turns the chip «Ловушка» on; every other wrong tap gets the lesson's words alone.

The names of the lesson's own scenes — Otto, Ines, Rudi, Mimi; Hugo, Enzo, Lulu, Romy; Nico, Emi, Toni, Yumi — do not bend in Russian, so the kind's labels, the options and the lines hold one form each, and no task of the topic has them. Everybody in a scene stands in one row and faces the learner, so "next to me" is said and "left" and "right" are not. The lesson's scenes repeat no task of the topic, and none of its lines outside Сам holds a leak phrase of the four tasks there.

| Stage | What the child does | How | What is checked | Kind | Evidence |
|---|---|---|---|---|---|
| 1 Загадка, 1 min | guesses who of four children are knights | a tap on an option, or «Пока не знаю» | nothing | `logic`, the tellers | none |
| 2 Ключ, 4 min | four steps on the hidden flag: the two who disagree, where the one lie is, who then surely tells the truth, who has the flag | a tap on two sentences, a pick in the tutor's panel, taps of ✓, a tap on an option | steps 1 and 3 at «Проверить», steps 2 and 4 at the tap | `logic`, the tellers | none |
| 3 Развилка, 2 min | the hidden crown under another rule: chooses the way and sees each supposition played, then taps the child | a pick in the tutor's panel, then a tap on an option | the pick, then the child at the tap | `logic`, the tellers and the bar | none |
| 4 Сам, 5 min | four tasks of the topic; the mockup shows the second, the bell | the pen for the child's own work, a tap for the answer | the answer, by the task's key | `logic`, the tellers, with the table on the third and fourth | the tasks' attempts |
| 5 Узнай, 1 min | which of three tasks is like today's, without solving it | a tap on a card | the tap | `cards` | none |
| 6 Шкатулка, 2 min | the riddle again: both ways of Nico, the answer, why, the new technique | taps of ✓ and ✗, a tap on an option, a pick | the cells at «Проверить», the rest at the tap | `logic`, the tellers and the table of two cases | none |

**Ключ**: "Four children play a game, and one of them hides a flag. Who has it?", «Четверо детей играют, и один из них прячет флажок. У кого он?» The rest is in the panel: the rule "One of them has the flag. Exactly one of them is lying.", `one-false`, and the four sentences. The scene: `truth` with `look` `people`, the prize `flag`, the options the four children and "It cannot be told", the goal `{"where": "prize"}`, its key `box-rudi`, and `marks`, a square for ✓ or ✗ beside each child; no table.

| | Otto: "I do not have the flag." | Ines: "Someone next to me has the flag." | Rudi: "I do not have the flag." | Mimi: "Rudi is lying." | Lies |
|---|---|---|---|---|---|
| Otto has it | ✗ | ✓ | ✓ | ✗ | 2 |
| Ines has it | ✓ | ✗ | ✓ | ✗ | 2 |
| Rudi has it | ✓ | ✓ | ✗ | ✓ | 1 |
| Mimi has it | ✓ | ✗ | ✓ | ✗ | 2 |

Rudi and Mimi are the one pair of the six that cannot both be true: every other pair is true together in some row. So step 1 has one answer. Mimi says that Rudi lies, and not that he has the flag: with "Rudi has the flag" the pair would give the flag away. Ines's sentence leaves two places, Otto and Rudi, and Otto's own closes the first.

| Step | Role | The child | Right | A wrong mark and the lesson's answer |
|---|---|---|---|---|
| 1 | Заметить | taps two sentences that cannot both be true: a joined `loop` on the four `says:` parts | `says:rudi`, `says:mimi` | `says:ines`: "Nobody here says the opposite of Ines’s words. Look for two who quarrel."; `says:otto`: "Otto and Rudi say the same words, but each about himself. Both can be true."; one of the pair alone: "A quarrel needs two. Who says the opposite of that child?" |
| 2 | Вывод | says where the one lie is: a fork of words in the tutor's panel | the second, "In the ring, but we cannot tell whose it is yet." | "With any of the four: nobody is checked yet.": "One of the two in the ring lies for sure. And how many lies does the rule allow?"; "With Rudi: Mimi says that he is lying.", the trap `trusted-a-liar`: "Maybe. But maybe it is Mimi who lies! Nobody has checked her words yet." |
| 3 | Проба | puts ✓ in the square by each child who surely tells the truth: a `tick` on the four `mark:` parts | ✓ `mark:otto`, ✓ `mark:ines` | ✓ on Rudi or Mimi, the trap `trusted-a-liar`: "One of the two in the ring is lying, and we do not know who yet. Leave them both with no mark."; ✗ on Otto or Ines, the trap `rule-unchecked`: "Then there are two lies: this one and the one in the ring. How many does the rule allow?"; ✗ on Rudi or Mimi: "Maybe — but maybe it is the other one. Leave both in the ring with no mark for now."; one of the two left out: "One more child is outside the ring. Can there be a second lie there?" |
| 4 | Вывод | taps the child among the options, a single choice | `box-rudi` | `box-otto`, the trap `one-clue-only`: "Otto does stand next to Ines. But he has a ✓. What does he say?"; `box-untold`, the trap `guessed-undecided`: "We do not need to know at first who lies. Read the words with a ✓ once more."; `box-ines`: "Ines has a ✓. She says that the flag is next to her, not with her."; `box-mimi`: "Ines has a ✓: the flag is next to her. Does Mimi stand next to Ines?" |

Step 1 comes before the flag is asked about, and the tutor says so: "Do not look for the flag yet!" Step 2 has no part to tap, as its answer is "one of these two": the ring already shows it, and the thought is that the ring may hold the lie with nobody named. So it is a fork of words alone, which any stage may hold. Step 3 ticks the squares by the children and not their sentences: the ring of step 1 stays round two sentences, and a part that holds an earlier step's mark takes no tap. The squares are there from step 1, empty, so nothing moves when their step comes. The row of options stands on step 4 alone; steps 1 to 3 hide it with the view's `hidden`, `["box"]`, and nothing above it moves when it comes. Who told the lie falls out last, in the praise of step 4: "Rudi! He stands next to Ines, and he is not Otto. So the one lie was his."

**Развилка**: "Now one of these four children hides a crown. Who has it?" The rule is another one and the tutor says so: "One of them has the crown. Exactly one of them tells the truth.", `one-true`. Hugo says "I do not have the crown.", Enzo "Lulu has the crown.", Lulu "Hugo has the crown.", Romy "I do not have the crown." The scene plays `suppose`, with the goal `{"where": "prize"}`, no table, its key `box-romy`.

| | Hugo | Enzo | Lulu | Romy | Truths |
|---|---|---|---|---|---|
| Hugo has it | ✗ | ✗ | ✓ | ✓ | 2 |
| Enzo has it | ✓ | ✗ | ✗ | ✓ | 2 |
| Lulu has it | ✓ | ✓ | ✗ | ✓ | 3 |
| Romy has it | ✓ | ✗ | ✗ | ✗ | 1 |

First the way, a fork with the options of the kind hidden. A supposition lays the crown by the child, a faded ✓ or ✗ by each sentence, the count in the bar and a red ring round the rule that breaks:
- "Hugo has the crown: Lulu says so." — `{"suppose": {"case": "in-hugo"}}`, the trap `trusted-a-liar`, "True: 2, false: 2. The rule is broken.": "Then Romy tells the truth too. That is two, and the rule allows one. Do not trust before you check!";
- "Enzo has it. Then Hugo tells the truth, and that is one." — `{"suppose": {"case": "in-enzo"}}`, the trap `rule-unchecked`, "True: 2, false: 2. The rule is broken.": "Hugo tells the truth, that is so. But Romy says “I do not have the crown”, and that is true too. Count them all!";
- "Hugo and Lulu say opposite things: the one truth is there. So Enzo and Romy lie." — words alone, right: "Yes! One of the two is right, and the rule allows no more. Enzo and Lulu disagree too, but both of them can be lying."

The right option plays no case, as it supposes none: it names no child with the crown, so the second question stays open. Then the child, a single choice of the five options, "Enzo and Romy both lie. Turn their words round: who has the crown?": `box-romy`, right; `box-lulu`, the trap `trusted-a-liar`: "That is what Enzo says. But Enzo lies!"; `box-hugo` and `box-enzo`: "If Hugo has it, Romy’s words are true. But Romy lies.", with the child's own name; `box-untold`: "Romy lies. Turn her words round: what do they tell you now?"

**Загадка and Шкатулка**: "Each of these four children is a knight or a liar. Who are the knights?", «Каждый из четверых — рыцарь или лжец. Кто здесь рыцари?» The rule is "A knight always tells the truth. A liar always lies.", `knights-liars`. Nico says "Emi is a liar.", Emi "Toni is a knight.", Toni "Yumi is a liar.", Yumi "All four of us are knights." The options are Nico, "Nico and Yumi", "Emi and Toni", "All"; the goal `{"which": "knights"}`, the key `box-emi-toni`. Two scenes of one content: the riddle's with no table, so that the sentences, the children and the options are in sight together on a phone; Шкатулка's with `table` and `try` on Nico, whose two rows are the technique at work.

| | Nico | Emi | Toni | Yumi | |
|---|---|---|---|---|---|
| Nico tells the truth | ✓ | ✗ | ✗ | ✓ | Yumi says that all four are knights: it breaks |
| Nico lies | ✗ | ✓ | ✓ | ✗ | all fits |

In Загадка the tap is the kind's `choose`, its ring blue, its verdict «Запомнено» with the option. Шкатулка is two steps, a reason and the technique's card:
- a `tick` on the eight cells, the options hidden, both rows from Nico to Yumi, as each child speaks of the next. ✓ Toni or ✗ Yumi in the first row, and ✗ Emi in the second, are the trap `trusted-a-liar`: a liar's words taken as they stand — "In the first row Emi lies. So “Toni is a knight” is false. Who is Toni then?" and its like. Every other wrong cell has a question about the sentence it comes from; an empty cell, by its row: "The first row has an empty cell. Go from child to child: each speaks of the next.";
- a single choice of the four options: `box-emi-toni`; `box-nico-yumi`, the trap `rule-unchecked`: "That is the first row. There Yumi says that all four are knights. Is Emi a knight there?"; `box-all`, the trap `trusted-a-liar`: "Yumi says so. But Nico calls Emi a liar. Can both of them be knights?"; `box-nico`: "Go on from Nico. If he is a knight, who is Yumi? Then read her words.";
- why, a fork of words, the right one third, where a phone shows it without a scroll: "There are always two knights and two liars.": "In the first row they are two and two as well. Which row breaks down?"; "Nico speaks first, and the first one lies.": "The first one can tell the truth too. Which row breaks down?"; "If Nico is a knight, then Yumi is a knight too. But she says that all are knights, and Emi is not.", right; and "My grown-up already knows why", «Взрослый уже знает почему», which is right too.

**Сам**, four tasks of the lesson's class on `logic`, each the twin of a pool task of the topic with an answer slot `choice`, every text of it that task's but the picture, which the widget draws. The options stand by name, those in words last, so the third and the fourth have an order other than the pool's and the key stands fourth, second, second and first:

| The twin | Its pool task | Its thought | Key | Difficulty |
|---|---|---|---|---|
| `true-and-false-logic-umbrella-two-signs-agree` | `true-and-false-umbrella-two-signs-agree` | doors, one sign false: two alike are both true | 4 | 1 |
| `true-and-false-logic-bell-in-a-row-of-boxes` | `true-and-false-bell-in-a-row-of-boxes` | boxes, one sign true: two alike are both false | 2 | 2 |
| `true-and-false-logic-zak-says-all-three-lie` | `true-and-false-zak-says-all-three-lie` | a count that breaks its own speaker opens a chain of three | Mei and Kit | 2 |
| `true-and-false-logic-four-robots-and-one-count` | `true-and-false-four-robots-and-one-count` | a chain of four closed by a count, both ways followed | Bop and Fip | 3 |

The first two stand with no table, as the signs that agree make trying needless; the third, with `try` on Zak, and the fourth, with `try` on Bop, stand with the table of two cases, the technique's own drawing, and under the lesson's rule of the knights, as the sentences in their pictures call the speakers knights and liars. Ключ asks for opposites and Сам's first two for signs that agree: the same look at two sentences, turned round, so the first rung of the hints asks which two speak of one box. Among the options "It cannot be told" stands in the first two, where it is wrong and the pool's trap `guessed-undecided`.

**Узнай**, three cards of `cards`, all three about envelopes, so the picture does not give the class away:
- "A red, a blue and a green envelope hold a ticket, a photo and a card. The card is in the red one. The ticket is not in the blue one. Where is the photo?" — "Every clue there is true: that one asks who has what. Look for a task where some words are false.";
- "One of three envelopes holds a ticket. On 1: “It is here.” On 2: “It is not in 1.” On 3: “It is not here.” Just one is true. Where is it?" — the class, second; 1 and 2 say opposite things, so 3 is false and the ticket is there;
- "3 envelopes hold 40 stamps each. All the stamps go into albums, 60 in each. How many albums are there?" — "Nobody says anything there: that one puts all the stamps into equal groups."

The tap on the class shows its signs: signs or words, some true and some false; a rule: exactly one is lying · exactly one is true; knights and liars; two say the same, or the opposite.

## The mechanics

- **The parts** are the kind's: `"rule"`, a sentence `"says:otto"`, a teller `"teller:otto"`, the square by a teller `"mark:otto"`, a case's row `"row:true-nico"`, a cell `"cell:true-nico:emi"`, the row of options `"box"` and an item `"box-rudi"`. On a phone a sentence is a line 28 high across the panel, 34 where the scene has squares, a teller 72 by 65, a cell 58 by 32, an option about 45 by 52; on an iPad a teller is 148 by 92 and a cell 120 by 44. No target needs widening.
- **The joined ring** goes round neighbours on one line. Rudi and Mimi stand side by side, third and fourth, so their sentences share a ring on an iPad, where they stand in a row, and on a phone, where they stand one under another. A scene whose opposites are apart would need two rings, so a change of the names or the order keeps the pair together.
- **The ✓ of step 3** falls into a square of its own: on an iPad 36 px beside the child, on a phone 26 px at the end of the line of the child's sentence, whose line is 34 px high there. The child's face and name stay clear of every mark.
- **Hints.** «Подсказка» before a verdict asks a question and shows a part by `highlight`, never the answer: the riddle `says:nico`; Ключ — step 1 none, as any part would be half the answer, steps 2 and 3 `rule`, step 4 `says:ines` —; Развилка `rule`, then `says:romy`; Шкатулка `row:true-nico` on both steps. Развилка's questions are "Here is the rule. Which two say opposite things? One of them must be right." and "Here are Romy’s words, and they are a lie. What is true then?"
- **«Проверить»** judges the steps of rings and ticks; a single choice is judged at its tap. The third wrong try calls the grown-up. A step of ticks begins empty, and an empty check has its own line.
- **The right answer moves**: the options of Ключ third, Развилка's way third and its child fourth, Узнай second, Шкатулка third and its reason third.
- **The phone**, 390 × 844: the sheet scrolls. Ключ's steps 1 to 3, the way of Развилка and Узнай open at the statement's top and stay there, whatever is tapped: the panel fits under the statement. The other places open at the panel's foot, so the row of options or the table that the child taps is in sight together with the rule and the sentences. The riddle and the task of Сам are new to the child there, so their statement is in sight too, with only the stage's label scrolled off, for which the instruction of Сам is kept to one line. The Russian rule of the knights takes two lines there, one more than the mockup draws, so the riddle scrolls 16 px further. In Сам the widget's own row of options is left out, as the task's buttons say them, and the panel scrolls clear of the blue button.

## What this lesson needs that is not there yet

Nothing it cannot do without: the lesson, its class, its four tasks and their Russian are in `modules`, and the squares of step 3 and every scene in `widgets`. Four things would make it better:

1. **`app`'s lines for an empty step of ticks and of rings.** The line it has says that a second tap takes the mark off, which on a step of `tick` puts ✗. The mockup shows the two lines: "First tap: one tap puts ✓, a second makes it ✗, a third takes it off." and "First tap a sentence: a tap rings it, a second takes the ring off."
2. **Harder tasks for Сам**, the debt row Д116 of `widgets`: five or six tellers, "exactly two are true", the look `burrows`. Four pool tasks fit today with the four thoughts the lesson wants, so they wait for the kind; when it has them, the topic's rabbits in burrows, whose signs are opposites, would serve better as the first task than two signs that agree.
3. **Touches in Сам**, the debt row Д360: a touch on the table goes to the pen there, so the child writes ✓ and ✗ by hand.
4. **`app` clears the played supposition** when the option picked after it has no move: today a crown laid by a wrong option of Развилка, with its broken rule, stays under the praise of the right one, as in every lesson whose right option is words alone.

## Where the work falls

What is left is `app`'s: the two lines of an empty step, the touches of Сам and the cleared supposition. The harder tasks are `widgets`' first and then `modules`'.

## The adult's card

The mockup gives it in both languages; the English is the module's `for_adult`. Its drawing is a page of a notebook: Ключ's four names with their words, one ring round Rudi and Mimi with "1 lie is here", ✓ by Otto and Ines.

- **Today's idea**: before trying anything, look for two who quarrel. "I do not have it" and "He is lying" cannot both be true, and cannot both be false: one truth and one lie are always there. If the rule allows one lie, everyone else tells the truth. And where nobody is sure, suppose that one tells the truth and follow it to the end.
- **Draw it**: write each name with its words. Put one ring round the two who quarrel, and write "1 lie" by it. Put ✓ by the others and read only their words.
- **Spot such a task**: signs or words, some true and some false; a rule — "exactly one is lying", "exactly one is true"; knights, who always tell the truth, and liars, who always lie.
- **Ask, don't tell**: "Do any two say opposite things? Do any two say the same?", "How many lies does the rule allow? Where is one already?", "If that is a lie, what is true?".
- **Mistakes and what to say**: believes a sentence at once — "How do you know that it is not a lie?"; finds one lie and stops — "And the others? How many lies are there in all?"; takes "Ann has it" and "Ben has it" for opposites — "Can both be wrong?"; says "it cannot be told" too early — "What do we know for sure already?".
- **Please don't**: say who is lying; make the child try every case when two of them quarrel in plain sight; call a liar bad: here lying is a rule of the game.
- **A game, five minutes, no screen**: hide a coin under one of three toys and speak for them, one sentence each. Agree first: exactly one toy is lying. The child finds who quarrels with whom, then the coin. After that the child speaks for the toys.
- **How to praise**: the way, not the answer — "You did not guess. First you found who quarrels with whom."
