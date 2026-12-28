# The interactive lesson «How many of us lie?», grade 5

A brief and a mockup for an interactive lesson of the course "Olympiad Maths", grade 5, on the topic `true-and-false` of `olympiad-tasks-5`. Grade 4's lesson of the topic, [lesson-4-true-and-false/](../lesson-4-true-and-false/README.md), is its model, not its text: there each child says one true and one false thing, and the child supposes who has the bell and checks the sentences two by two. Here everyone tells the truth or lies, and they speak of themselves: how many of them lie. Nobody can be believed or doubted by looking, yet the number can be found: suppose it, see which sentences come out false, count them, and compare. The lesson keeps the shape of the younger grades — six stages on the sheet, every complex component one panel of a standard widget kind — and the rule of lessons: each step is a tap or a choice judged by a program, and the tutor has a word for each wrong one.

What a lesson on the sheet is, what a step and a fork are and how each is judged are the entries of the decision log and the format's lesson; this brief says what this lesson adds to them, and what is open. Which topic of grade 5 stands on which kind is [the map of the lessons of grade 5](../course/lessons-grade-5.md).

## The files

- `Main.dc.html` — the whole lesson, one component, with its props `device`, `ipad` or `phone`; `lang`, `en`, the default, or `ru`; and `at`, the place in the lesson it opens at: `riddle`, `riddle-hint`, `riddle-picked`, `riddle-unsure`, `stages`; `key-1` to `key-6`, each with its `-hint`, `-wrong` and `-right`, and `key-2-trap`, `key-4-trap`, `key-5-trap`, `key-6-trap`; `fork`, `fork-hint`, `fork-trap`, `fork-wrong`, `fork-right`, `fork-2`, `fork-2-hint`, `fork-2-wrong`, `fork-2-right`; `solo`, `solo-wrong`, `solo-right`; `recog`, `recog-wrong`, `recog-right`; `box`, `box-hint`, `box-trap`, `box-wrong`, `box-right`, `box-2`, `box-2-hint`, `box-2-trap`, `box-2-wrong`, `box-2-right`, `box-card`; `end`, `end-adult`. In the script are the scenes, the checks of the steps of taps, `CHECK`, and the options of the steps of words, `WORDS`, all in both languages, as the module's file would write them.
- Eight boards, each importing `Main` at one place. In Russian on an iPad: `Klyuch-lovushka` (`key-4-trap`), `Razvilka` (`fork-trap`), `Sam` (`solo-wrong`), `Konec-vzroslyy` (`end-adult`); in Russian at 390 × 844: `Phone-klyuch` (`key-5-right`), `Phone-sam` (`solo-wrong`); in English on an iPad: `En-klyuch` (`key-6-right`), `En-razvilka` (`fork-right`).
- In the mockup a mouse is both the pen and the finger; «нажать за ребёнка» makes a step's taps, wrong or right.

## The lesson

About 15 minutes, six stages. The title is "How many of us lie?", «Сколько здесь лжецов?», 21 characters; the topic's own, "Knights and liars", names no thought. The technique is `suppose-and-check`, "Suppose and check", «Предположи и проверь», of the module's catalog; the class is `find-who-tells-the-truth`. The traps are the topic's mistakes `trusted-a-liar`, `rule-unchecked` and `one-clue-only`; each option below named a trap turns the chip «Ловушка» on, every other wrong one gets its words alone.

One word means one thing to the child: to lie is to say something false; a sentence is true or false; to suppose is to take a number for a moment and look; a number fits, «подходит» or «сходится», when as many ✗ come out as were supposed. ✓ is a true sentence, ✗ a false one, so each ✗ is a liar. The word "knight" stands only in the signs of the class and in the adult's card, as every task of the pool that uses it explains it.

| Stage | What the child does | How | What is checked | Kind | Evidence |
|---|---|---|---|---|---|
| 1 Загадка | two speak: how many of them lie | a tap on 0, 1 or 2, or «Пока не знаю» | nothing | `logic` | none |
| 2 Ключ | five name 1, 2, 3, 3 and 5: six steps to the only number that fits | words, a tap on a sentence, five squares, words, five squares, a tap on a number | squares at «Проверить», the rest at the tap | `logic` | none |
| 3 Развилка | four say "at least": which number fits, then why two are right at once | two picks in the tutor's panel, the first played on the picture | the pick | `logic` | none |
| 4 Сам | four tasks of the class; the mockup shows the first, the foxes | the pen, then a tap for the answer | the answer, by the task's key | `logic` | the tasks' attempts |
| 5 Узнай | which of three tasks is of today's class, without solving it | a tap on a card | the tap | `cards` | none |
| 6 Шкатулка | the riddle again, then why, then the technique's card | a tap on a number, a pick of words | each at the tap | `logic` | none |

### Загадка

"Zip and Dot play a game. Each of them always tells the truth or always lies. How many of the two lie?" — «Зип и Дот играют. Каждый из них либо всегда говорит правду, либо всегда лжёт. Сколько здесь лжецов?» Zip says "Dot lies.", Dot says "We both lie."; the rule's words are "Each of the two tells the truth or lies." The scene is the kind's vector `true-and-false-5-riddle`, its row of options 0, 1 and 2, its key 1. The tap is a guess, «Запомнено», and no verdict is given. The surprise is that Dot's words cannot be true: were they, she would be a liar who tells the truth.

### Ключ

"Now five friends play. Each says how many of the five lie. How many really lie?" — «Теперь играют пятеро. Каждый говорит, сколько из пяти лгут. Сколько лгут на самом деле?»

| Lie | Abi, exactly 1 | Bo, exactly 2 | Cy, exactly 3 | Di, exactly 3 | Ed, exactly 5 | ✗ that come out |
|---|---|---|---|---|---|---|
| 1 | ✓ | ✗ | ✗ | ✗ | ✗ | 4 |
| 2 | ✗ | ✓ | ✗ | ✗ | ✗ | 4 |
| 3 | ✗ | ✗ | ✓ | ✓ | ✗ | 3 |
| 4 | ✗ | ✗ | ✗ | ✗ | ✗ | 5 |
| 5 | ✗ | ✗ | ✗ | ✗ | ✓ | 4 |

Nobody lying is out at once: all five would be right and name one number. So 0 is no option.

The scene is that of the vector `true-and-false-5-key`, without its `suppose`: here the child writes the signs, and a supposition the widget plays would write them instead. It is laid four times, each time alike but for the IDs of the tellers — `abi`, `abi-2`, `abi-3`, `abi-4` and so on —, for a mark a tap puts stays for the whole stage by its part's ID: so each supposition opens on empty squares, and no ring of an earlier step stands on a later one. The checks of the later steps then say `others: ignored`. The two scenes of the marked steps have `marks`, a square for each teller; the first and the last have none, so that nothing on them asks for a tap that does nothing. The row of options, 1 to 5, is hidden until the last step.

| Step | Role | The child | Right | A wrong answer and the lesson's words |
|---|---|---|---|---|
| 1 | Заметить | picks how many different numbers can be right at once | "At most one" — "Yes! Only one number can be the true one. So suppose a number, and see whose words come out true." | "All of them": "Then exactly 1 of them lies, and exactly 5 lie at the same time. Can that be?"; "Two: Cy and Di agree": "Cy and Di name the same number, 3. We ask about different numbers." |
| 2 | Проба | supposes that all 5 lie and taps the sentence that is true then | `says:ed` — "Yes, Ed’s words come out true. But then Ed does not lie, so not all 5 lie. So 5 does not fit!" | `says:abi`, the first who speaks, the trap `trusted-a-liar`: "Abi names 1. It is too early to trust her: we suppose that all 5 lie."; each other: "Cy names 3, but we suppose 5. Who names 5?" |
| 3 | Проба | supposes 2 and marks all five | ✗ ✓ ✗ ✗ ✗ — "One ✓ and four ✗. Now compare that with the number we supposed." | a ✓ too many: "Cy says exactly 3. We supposed 2. Is that true, then?"; ✗ on Bo: "Bo says exactly 2, and we supposed exactly 2."; an empty square: "There is still an empty square. Each of the five needs a mark." |
| 4 | Вывод | picks whether 2 fits, the marks still there | "No: there are four ✗, not two." — "Yes! One true sentence is not enough. There must be as many ✗ as we supposed." | "Yes: Bo’s words are true.", the trap `rule-unchecked`: "Bo’s words fit. And the others? How many ✗ are there in all?"; "No: Bo may be lying.": "If 2 lie, Bo is right, and he has a ✓. Look at the ✗: how many are there?" |
| 5 | Проба | supposes 3 and marks all five | ✗ ✗ ✓ ✓ ✗ — "Yes! Two ✓ and three ✗: just as many as we supposed." | ✗ on Di with ✓ on Cy, the trap `one-clue-only`: "Di says the same as Cy: exactly 3. The words are the same, so the mark is the same."; the others as at step 3 |
| 6 | Вывод | checks 1 and 4 in the head and taps how many lie | `box-3` — "3! If 1 lied, four would come out lying. If 4 lied, all five would. Only 3 fits." | `box-4`, the trap `one-clue-only`: "If 4 lie, one tells the truth and says “exactly 4”. Is there one like that?"; `box-1`: "If 1 lies, the other four are right. But only Abi says 1."; `box-2`: "We checked 2 already: four ✗ came out, not two."; `box-5`: "We checked 5 already: then Ed is right, so he does not lie." |

The entry for ✗ on Cy comes before the one for ✗ on Di: a child who crosses both hears of Cy's words first, and is told of no trap. The last step does not let 3 pass because it was the last one tried: 1 and 4 are named as not checked yet, on the sheet too, and no line before the tap says that 3 fits: the child has seen the count agree, and says it. The two marking steps ask in the Russian "Лгут ровно 2? Отметь всех…", short enough for the sheet's line to keep its height, so the panel stays in its place from step to step.

### Развилка

"Now four friends say “at least”. How many of the four lie?" — «Теперь четверо говорят «хотя бы». Сколько из четырёх лгут?» Abi, Bo, Cy and Di say "At least 1 of us lies.", "At least 2 of us lie." and so on to 4; the scene is the vector `true-and-false-5-fork`, its key 2, its options hidden, for the answer is picked in the tutor's panel.

- Step 1, three options in any order, each the move `suppose` of a number: the widget lays a faded ✓ or ✗ by each sentence and says what comes out.
  - "3 lie: only one of the four is right." — `lie-3`, the trap `rule-unchecked`, the thought of Ключ carried over: "Lying: 3? True: 3, false: 1. Does not fit." and "That was so with “exactly”. If 3 lie, “at least 1” and “at least 2” are true as well.";
  - "2 lie: the first two are right." — `lie-2`, right: "Lying: 2? True: 2, false: 2. All fits.", "Yes! Two ✓ and two ✗: it fits.";
  - "4 lie: Di names the largest number." — `lie-4`, the trap `trusted-a-liar`: "Then all four sentences are true. So nobody lies at all!"
- Step 2, its `view` keeping `lie-2`, a pick of words: "Abi says 1, and Bo says 2. How can two different numbers be right at once?" It answers step 1 of Ключ, where they could not. "“At least 1” is true when 2 lie too.", right: "Yes! 2 is “1 or more”. With “exactly” only one number can be right."; "The first two always tell the truth.": "The order does not tell who is right. What does “at least 1” mean?"; "One of the two still lies.": "It was so with “exactly”. But here both have a ✓."

The map asks there who tells the truth. The signs of the supposition show it already, so the step would read it off the panel.

### Сам

Four tasks of the lesson's class on `logic`, each the twin of a task of the topic with an answer slot `choice`, every text of it that task's in both languages, the picture drawn by the widget, with `marks`, the squares for ✓ and ✗. Two are reference tasks; the two of the pool have passed the gates of the help, the blind solve and the originality, and their texts are read again when the lesson is written.

| The twin | Its thought | Key | Difficulty |
|---|---|---|---|
| `true-and-false-logic-foxes-and-the-bell`, of the reference `true-and-false-foxes-and-the-bell`; the mockup shows it | exactly one of four lies; two who call each other liars hold the one liar between them, so the other two are right about the bell | the 4th, Bip | 1 |
| `true-and-false-logic-two-quarrels-and-zak`, of the pool task `true-and-false-two-quarrels-and-zak` | two pairs who call each other liars hold one liar each, and Zak says "at least 2": the number of knights is sure though the persons are not | the 2nd, 3 | 2 |
| `true-and-false-logic-puppets-opposite-in-other-words`, of the pool task `true-and-false-puppets-opposite-in-other-words` | Tia and Kit say opposite things in other words, so one of the two lies: suppose each, and read the rest | the 3rd, Tia and Yan | 3 |
| `true-and-false-logic-statues-at-night`, of the reference `true-and-false-statues-at-night` | two counts, a pair who call each other liars and an "or"; which are the liars, the options sets of names | the 5th | 4 |

The answers of the last two are sets of names, which the kind holds as `sets`; the set of one, Tia, is the teller itself. The pool's other tasks that ask how many, the ducks, the snowmen, the tent and the gnomes, have the number 3 for a key too, the key of Ключ and of Zak's five. The other references stay out: the page's five sentences are a list that speaks of the sheet, where nobody speaks; the toy cars need an order of a race, and the masks nine in a grid, which the kind has not.

The hint before a verdict names the technique; the first rung is the task's own leading question. In the foxes the second rung supposes that Zob tells the truth and then that he lies, "How many of the two lie each time?", the third leaves the other two sentences to be read; no rung names the fox. After the answer the child picks the technique that helped among "Suppose and check", "Make a table" and "Draw equal parts".

### Узнай

Three cards of `cards`, one tap:

- "Ida, Gus and Emil ran a race. Ida came in right after Gus. Emil was not first. Who won?" (`ordering`; Gus) — "Every clue there is true, and the question is who came first. It is from the lesson “Suppose it is so”.";
- "Each tells the truth or lies. Ida: “Gus lies.” Gus: “Exactly 2 of us lie.” Emil: “All three of us lie.” How many lie?" — the class, second; 2 lie, Ida and Emil;
- "One of 9 coins is lighter than the others. How many weighings are enough to find it for sure?" (`weighings`; 2) — "Nobody speaks there: a balance gives the answers. It is from the lesson “Lighter or heavier?”."

The first has the same three children as the class, so names are no sign. The tap on the class shows its signs: each tells the truth or lies; they say who lies, or how many; "exactly" · "at least"; knights and liars; how many lie? · who tells the truth?

### Шкатулка

The riddle's scene again. Two steps, then the technique's card:

- a single choice of the options: `box-1`, right, "1! Dot lies, and Zip tells the truth."; `box-2`, the trap `trusted-a-liar`: "That is what Dot says. Suppose that it is true. Does Dot lie, then?"; `box-0`: "Then both tell the truth. But Zip says that Dot lies.";
- why, a pick of words, the options hidden and their ring with them, the question on the sheet too: "One lies, and it is Dot. Choose the reason." "Because Zip says so.", the trap `trusted-a-liar`: "But Zip might lie too. What tells you that he does not?"; "If Dot’s words were true, she would be a liar.", right: "That’s it! And a liar does not tell the truth. So Dot’s words are false, and Zip is right."; "They quarrel, so one of the two lies.", the trap `one-clue-only`: "True, but which of the two? Suppose that it is Zip, and check."; "My grown-up already knows why.", «Взрослый уже знает почему», right too. «Положить в шкатулку» stands on this step alone.

The card has the catalog's title, "When it helps", an example of its own — "Suppose that 2 of the five lie. Only Bo’s words are true then, so four lie, not 2. Cross 2 out and suppose the next number." — and Ключ's work by hand: the five numbers over the columns, a row for 5, for 2 and for 3, at its end how many ✗ came out, the row of 3 ringed, the other two struck out. In the catalog's English description "If two of them cannot both be" becomes "If something does not fit", as its Russian has it: here no two sentences break a rule, a count does.

## The numbers, checked

The kind's own solver read every scene of the lesson in both languages: the riddle gives 1, each of the four scenes of Ключ 3, Развилка 2, the foxes Bip, the statues their fifth set, Zak's five 3, the puppets Tia and Yan. A count by hand, over every number of liars, gives the same and no second answer. A program tried every answer a child can give to a step of taps, all 243 fillings of the five squares among them: one is right, every other gets words of its own, and none falls to the step's common line. The lesson was walked by real presses from the riddle to the end, the wrong ones first, on both devices in both languages. No line of it holds a leak phrase of the four tasks in English, so the lesson says "when 2 lie", never "2 liars", and every line a child reads keeps grade 5's limits of reading.

## The mechanics

- **The widget.** One panel of `logic` with tellers of one sentence each, as it is built; the mockup draws it by the kind's own layout, and a program found no part of it out of place at 298 and at 630. On an iPad the sentences stand on boards over the tellers, a square beside each figure; on a phone in rows, the square at the row's end.
- **The parts** are the kind's: `"rule"`, a sentence `"says:cy"`, a square `"mark:cy-2"`, an option `"box-3"`. On a phone a square is 26 by 26, 25 at the scale of the sheet's paper, a sentence 290 by 28, an option 46 by 40; on an iPad a square is 36 by 36.
- **The heights** of the panel on a phone: Загадка 249; Ключ 279, 309 with the squares, 345 with the options; Развилка 269; the foxes and the puppets 271, Zak's five 309, the statues 311; Шкатулка 249, then 183. On an iPad 273; 225, 225 and 291; 247; 225, the statues 261; 273 and 207. With the paper the tallest step of a phone, the last of Ключ in Russian, is about 500 at a width of 287, so the sheet is drawn at its full size. With squares and options together it would be 375 high and past 520, which is why the last step has no squares. In Сам the puppets and the statues say every sentence in the statement too, as their tasks have no picture: in English their papers are 224 and 243 high on a phone, with the panel 495 and 554, and a Russian statement is longer. So the statues' sheet is drawn a little smaller there, and the lesson's task looks at both on a phone in Russian before it keeps them.
- **Hints.** «Подсказка» asks a question and shows a part by `highlight`, never the answer: the riddle `says:dot`; Ключ `says:cy`, `says:cy`, `says:abi-2`, the five squares, `says:cy-3`, `says:abi-4`; Развилка `says:abi` twice; Шкатулка `says:dot` twice.
- **«Проверить»** judges the squares; every single choice is judged at its tap. The third wrong try calls the grown-up. An empty check has `app`'s own line.
- **The right answer moves**: in the words of Ключ second, then third; in Развилка second, then first; in Узнай second; in Шкатулка second; in Сам fourth, second, third and fifth.
- **The phone**, 390 × 844: the statement, the whole panel and the step's instruction stand in sight together at every step of a panel; the options of a step of words scroll in the tutor's panel, as `app` has it.

## What this lesson needs that is not there yet

1. **The two pool tasks in the module**: they stand in the worktree of the pool, not yet in the released sources, and have no Russian text yet. The lesson's task runs the leak check in Russian once they have.
2. **Vectors of `logic`** for this lesson's own scenes: Ключ's five without `suppose`, with and without `marks`; the foxes, Zak's five, the puppets and the statues. The vectors of the riddle and of Развилка are there. The kind's code needs nothing.
3. **The titles of the lessons of `ordering` and `weighings`** in Узнай are those of their briefs, "Suppose it is so", «Предположим, что так», and "Lighter or heavier?", «Легче или тяжелее?»: the lesson takes them from `lessons/*.yaml`, whose words win.
4. **A touch in Сам** (Д360): until it is done the child writes ✓ and ✗ in the squares by the pen, and nothing of them is read.
5. **Two names**: Zip and Ed are not in the table of names of `picture-kit`, which gives a name its Russian; the lesson's translation writes «Зип» and «Эд» itself, or they are added there. Zob of the foxes is «Зоп» there, which sounds rude to a child's ear in Russian; another spelling, as «Зоб» or «Зеб», is a change of the table and of the released translations that hold it.

## Where the work falls

- **`widgets`**: the vectors and the lesson's walk in the browser; the kind's code is unchanged.
- **`modules`**: `lessons/true-and-false.yaml` of `olympiad-tasks-5` with its translation, the four tasks `true-and-false-logic-*`, the class `find-who-tells-the-truth` with this grade's description and signals, the description and the example of the technique, and the entries of parts shown on purpose, where a hint shows a sentence that a later step takes.
- **The format, `canvas` and `app`**: nothing new.

## The adult's card

The mockup gives it in both languages; its drawing is the one of the technique's card.

- **Today's idea**: everyone tells the truth or lies, and they speak of how many of them lie. You cannot see who lies, but you can suppose a number. Each sentence is then true or false, and the false ones can be counted. If as many come out as were supposed, the number fits. If not, it is out. One true sentence is not enough: the count must agree, and every other number must be tried.
- **Draw it**: in a row the number each one names; under them a row for each number supposed, ✓ or ✗, and at its end how many ✗ there are. Ring the row where that is the number supposed, and cross out the others.
- **Spot such a task**: knights, who always tell the truth, and liars, who always lie; they say who lies, or how many of them lie; "exactly" or "at least" before a number.
- **Ask, don't tell**: "Suppose that 2 lie. Whose words are true then?", "How many ✗ came out? Is that the number you supposed?", "Is there a number nobody has checked yet?"
- **Mistakes and what to say**: trusts whoever speaks first, or names the largest number — "What comes out if you suppose it?"; sees one true sentence and stops — "How many are false? Does the number agree?"; marks two same sentences in two ways — "They say the same. Can one be true and the other false?"; reads "at least 2" as "exactly 2" — "And if 3 lie, is it true that at least 2 do?"
- **Please don't**: say who lies; stop at the first number that fits; take a guess for an answer when nothing has been counted.
- **A game, five minutes, no screen**: three play. Each thinks up a sentence: "Exactly 1 of us lies", "At least 2 of us lie", or another like them. Say them aloud and find together a number of liars that fits. Sometimes no number fits, or two do: then change a sentence.
- **How to praise**: the way, not the answer — "You found a number that fits, and you still tried the others."
