# The interactive lesson «The last digit», grade 5

A brief and a mockup for an interactive lesson of the course "Olympiad Maths", grade 5: the topic `squares-and-powers` of `olympiad-tasks-5`, which is new in this grade. It follows grade 4's lesson [lesson-4-calendar/](../lesson-4-calendar/README.md) in its shape — six stages on the sheet, every complex component one panel of a standard widget kind — and the rule of lessons: each step is deterministic, a tap or a choice judged by the program on the device at once, with no AI, at «Проверить» or, for a single choice, at the tap; the pen draws on every step of work, and no stroke is read. Grade 4 took whole weeks and whole repeats off a row that was given. Here the child makes the row: only the last digit is multiplied on, the last digits go round in a ring, and the whole rounds come off. It is the lesson on the ring of last digits of the kind `cycle`. Where the brief differs from the documents, the documents win until a task changes them.

Which topic of grade 5 stands on which kind is [the map of the lessons of grade 5](../course/lessons-grade-5.md); where this brief leaves the map, it says so and why, under "What differs from the map".

## The files

- `Main.dc.html` — the whole lesson, one component, with its props `device`, `ipad` or `phone`; `lang`, `en`, the default, or `ru`; and `at`, the place it opens at: `riddle`, `riddle-picked`, `riddle-hint`, `stages`; `key-1` to `key-5`, each with `-wrong`, `-hint` and `-right`, `key-2-empty`, `key-4-trap`; `fork`, `fork-trap`, `fork-wrong`, `fork-hint`, `fork-right`, `fork-2` with `-wrong`, `-hint` and `-right`; `solo`, `solo-wrong`, `solo-right`; `recog`, `recog-wrong`, `recog-right`; `box`, `box-wrong`, `box-hint`, `box-counted`, the ten factors judged right, `box-2`, `box-2-wrong`, `box-right`, `box-card`; `end`, `end-stages`, `end-adult`. The words and the labels follow `lang`: the English are the module's, the Russian what its translation would give. In the script are the scenes, the steps with their options, states and words, the ring laid by the kind's own sizes, and the class `Component`.
- Eight boards, each importing `Main` at one place. In Russian on an iPad: `Klyuch-lovushka` (`key-4-trap`), `Razvilka` (`fork-trap`), `Sam` (`solo-wrong`), `Konec-vzroslyy` (`end-adult`); in Russian at 390 × 844: `Phone-klyuch` (`key-5-right`), `Phone-sam` (`solo`); in English on an iPad: `En-klyuch` (`key-2-right`), `En-razvilka` (`fork-right`).
- In the mockup a mouse is both the pen and the finger: a press that stays put over a button of the ring is a tap, anything else a stroke; «нажать за ребёнка» makes a step's taps, wrong or right.
- The mockup draws neither «Пока не знаю» on the riddle nor the ladder's later rungs until they are asked for; `app` gives both.

## The lesson

About 15 minutes, six stages. The technique is `whole-parts-off`, "Take the whole turns off", «Убери целые повторы», of the module's catalog; the class is `follow-the-last-digit`, new, with the signals below. The title is "The last digit", «Последняя цифра», 15 characters: it says what is asked and not how it is found. The traps are the topic's mistakes `off-by-one` and `no-rest-is-first`; each option below that turns the chip «Ловушка» on is flagged so, every other wrong tap gets its words alone.

One word means one thing to the child: the numbers multiplied are factors, the last digits stand on a ring, one time round it is a whole round, and what does not fill a round is left over — «множители», «круг», «целый круг», «остались».

| Stage | What the child does | How | What is checked | Kind | Evidence |
|---|---|---|---|---|---|
| 1 Загадка | ten twos multiplied: which of three friends is right about the last digit? | a tap on a friend's words, or «Пока не знаю» | nothing | `cards` | none |
| 2 Ключ | five steps on one ring: why × 3 is enough, the last digits written until the first comes again, the factors left over, the last digit, all 34 counted as a check | an option; taps on the ring's buttons; two options; taps again | steps 1, 3 and 4 at the tap, steps 2 and 5 at «Проверить» | `cycle` | none |
| 3 Развилка | chooses the last digit where nothing is left over, and the ring counts all 40 factors; then one factor more | a tap on an option in the tutor's panel | the pick | `cycle` | none |
| 4 Сам | four tasks of the topic; the mockup shows the second, the bubbles | the ring and the pen for the child's own work, a tap for the answer | the answer, by the task's key | `cycle` | the tasks' attempts |
| 5 Узнай | which two of four tasks are of today's class, without solving them | a tap on each | the two together, at «Проверить» | `cards` | none |
| 6 Шкатулка | the riddle's ten twos on the ring, then why | taps, then an option | the ring at «Проверить», the reason at the tap | `cycle` | none |

### Ключ

"The product `53 × 53 × … × 53` has 34 factors and 59 digits. Which digit is the last?" — «В произведении 53 × 53 × … × 53 всего 34 множителя и 59 цифр. Какая цифра последняя?» One scene for the five steps, so nothing moves between them:

`key`: `{"ring": {"times": 3, "taken": 34}, "operations": {"times": {}, "jump": {}}, "goal": {"last-digit": {}}}`, its key 9.

| Step | Role | The child | Right | A wrong tap or state and the lesson's answer |
|---|---|---|---|---|
| 1 | Заметить | picks why the button says × 3 and not × 53 | "The 50 part always ends in 0." | "3 is less than 50.": "It is less, but that does not help yet. What does the 50 put in the last place?"; "We can add the 50 part later.": "Nothing is added later: 53 is multiplied by 53. What does the 50 give in the last place?" |
| 2 | Проба | taps × 3 until the first 3 comes again | the state `{"times": 5, "count": 0}`, with the step's own goal `length`, its key 4 | nothing written, the state the view lays and the first entry: «Лист пуст», no mistake counted, "The ring is empty. Press × 3: the first press writes 3."; one digit: "That is the 3 of 53. What is 3 × 3? Press × 3."; four: "There are four digits. Which one comes after the 1? Press × 3 once more."; two or three: "The first 3 has not come again yet. Press × 3 again."; any other, a ring closed and counted on: "The ring is ready, but you have begun to count too. Press Undo until the middle shows 0." |
| 3 | Проба | picks how many factors the whole rounds leave over: 8, 2 or 6 | "2" | "8": "8 is the number of whole rounds: 8 × 4 = 32. How many factors are left after them?"; "6": "6 factors hold one more whole round. Take it off too." |
| 4 | Вывод | picks the last digit: 3, 7, 9 or 1 | "9" | "7" — the trap `off-by-one`: "That is one place too far. The first of the two stands on the 3 itself."; "3": "The count stops on 3 when one factor is left. But 2 are left."; "1": "The whole rounds end on the 1. There are 2 more factors." |
| 5 | Запись | counts all 34 factors on the ring, whole rounds and then ones | the state `{"times": 5, "count": 34}`, which meets the scene's goal | 0, the view's own state and the first entry: "Nothing is counted yet. Press 1 under “Rounds”."; 32: "32 is all the whole rounds. Count the 2 factors that are left too."; any other: "In the middle you see how many are counted. It must be 34." |

Praise: "Yes! The 50 gives 0 in the last place. Only the 3 decides it."; "3, 9, 7, 1, and 3 again! These four digits go round and round."; "Yes! 34 = 8 × 4 + 2. Eight whole rounds change nothing, and 2 factors are left."; "Yes, 9! The two factors that are left stand on 3 and 9."; "It fits! Each whole round came back to the 1. Then 3, 9: the count stops on the 9."

The view of steps 3 to 5 plays `{"times": 1}` five times. The child may get to 34 by any legal way, by ones alone too: the state is the same. A tap the ring refuses says why in the kind's own words under the drawing and counts nothing: "Write the last digits first, until the first one comes again.", "The first digit has come again: the ring is closed.", "That goes past 34."

### Развилка

"The product `47 × 47 × … × 47` has 40 factors in all. Which digit is the last?" — «В произведении 47 × 47 × … × 47 всего 40 множителей. Какая у него последняя цифра?» The scene `fork`: `{"ring": {"times": 7, "taken": 40}, "operations": {"jump": {}, "suppose": {}}, "goal": {"last-digit": {}}}`, its key 1. With no `times` among its operations the ring stands written, 7, 9, 3, 1. Each option is one move, which counts all 40 factors and shows the digit claimed beside the place where the count stands:

- "7" — the trap `no-rest-is-first`, `{"suppose": {"answer": 7}}`, a rim on the 7 while the count stands on the 1: "40 is ten whole rounds, and nothing is left over. Is the end of a round its first digit or its last?";
- "1" — right, `{"suppose": {"answer": 1}}`: "Yes! Nothing is left over, so the count stops at the end of a round: on the last digit of the ring.";
- "0" — `wrong-operation`, `{"suppose": {"answer": 0}}`, a tag in the middle, for the ring has no 0: "There is no 0 on the ring. 47 × 40 has a 0 in the last place, but here 47 is multiplied by 47."

Then "One more 47 is multiplied on: now there are 41 factors. What is the last digit?", the scene `fork_next`, the same ring with `taken` 41, no `suppose`, and its view ten rounds on, `{"jump": {"rounds": 10}}`. Of 7, 8 and 1, "7" is right: "Yes! 1 × 7 = 7. A new round begins with the first digit."; "8": "8 is 1 + 7. But the 7 is not added here: we multiply by it."; "1": "1 was the last digit for 40 factors. Now there is one more."

### Сам

Four tasks of the class on `cycle`, each the twin of a task of the topic, with every text, option, trap, technique and leak phrase of its task kept. They go from a rest, to no rest, to two products, to three:

| Task | Twin of | Difficulty | The scene | Options, in order | Key |
|---|---|---|---|---|---|
| `squares-and-powers-cycle-list-of-fours` | `squares-and-powers-list-of-fours`, of the pool: the 45th number of 4, 16, 64, 256, … | 1 | `times` 4, `taken` 45, a ring of two digits, one left over | 4, 6, 0, 8, 2 | 4 |
| `squares-and-powers-cycle-splitting-bubbles`, which the mockup shows | `squares-and-powers-splitting-bubbles`, of the reference tasks: times 12, 300 times | 3 | `times` 2, `taken` 300, whole rounds | 2, 0, 8, 6, 4 | 6 |
| `squares-and-powers-cycle-one-digit-lock` | `squares-and-powers-one-digit-lock`, of the reference tasks: 42 seventeens times 35 twenty-eights | 4 | `times` 8, `taken` 35, the second product, 2 | 9, 1, 6, 2, 8 | 8 |
| `squares-and-powers-cycle-three-magic-pots` | `squares-and-powers-three-magic-pots`, of the pool: 75 thirteens, 50 twenty-eights and 100 nineteens, three products added | 5 | `times` 3, `taken` 75, the first product, 7 | 1, 0, 8, 2, 4 | 2 |

The right answers stand first, fourth, fifth and fourth. Every scene has the three operations `times`, `jump` and `suppose` and the goal `last-digit`.

**The two that ask more than one product.** The ring holds one product, so the scene of the lock and of the pots proves one part of the answer, and the rest is by hand; `option_keys` says for each option which digit of the ring gives it. Lock, the first product giving 9: `9` → 1, `1` → 9, `6` → 4, `2` → 8, `8` → 2. Pots, the other two giving 4 and 1, so 5 more: `1` → 6, `0` → 5, `8` → 3, `2` → 7, `4` → 9. The child has the ring for that one product and the pen for the others. "What this lesson needs" names the goal that would prove the whole.

The bubbles' ladder: the first rung is the task's leading question; the second, "Only the 2 of 12 matters. Write the last digits until the 2 comes again.", and the third, "How many minutes does one round take? Take the whole rounds off 300.", are the mockup's own. On the sheet an empty ring keeps four dashed places, whatever its length, so the picture tells nothing of it, and "0 of 300" repeats a number of the statement.

Off the lesson, on the handwriting sheet: the reference tasks `squares-and-powers-cafe-terraces`, `squares-and-powers-button-mosaic` and `squares-and-powers-photo-from-ladder`, which are about squares, not last digits. Of the pool's others of the class, `squares-and-powers-board-full-of-numbers` has whole rounds of three with the answer 1, which is Развилка itself; `squares-and-powers-line-of-children` has the lock's answer, 8; `squares-and-powers-stuck-key` is the first to take in the place of one of the two pool tasks above.

### Узнай

Four cards of tasks of `cards`, the class the second and the fourth; a tap puts a ring on a task, a second takes it off, and the two are judged together at «Проверить»:

- "Squares are laid of tiles: 1, 4, 9, 16. How many new tiles does the next square take?" — "There you look at how much each square adds. It is “The row of the steps”.";
- "The number 19 is a factor 75 times. What is the last digit of the product?" — the class;
- "Nuts are packed in sevens. One heap leaves 3 over, another 5. How many do both leave together?" — "There you add what the two heaps leave over. It is “The remainder is enough”.";
- "A screen shows 1. Each beep multiplies the number by 14. What is its last digit after 90 beeps?" — the class.

One of the two found: "There are two such tasks. Find one more with a last digit in it." Both: "Yes! In both, one number is multiplied very many times, and only the last digit is asked.", with the signs of the class: one number is multiplied by itself very many times; only the last digit is asked; so many times more at every step, minute or press; the product is too long to write down. The two names are the titles of grade 5's lessons on `patterns` and `remainders`, «Ряд из прибавок» and «Остаток вместо числа», as their mockups have them.

### Загадка and Шкатулка

"Ten twos are multiplied: 2 × 2 × 2 × … × 2. What is the last digit of the product?" — «Перемножили десять двоек: 2 × 2 × 2 × … × 2. Какая последняя цифра у произведения?»

- **Загадка** lays three friends' words on `cards`: Ida, "It is 2. Every factor is a 2."; Bruno, "It is 0. Ten times anything ends in 0."; Lena, "Neither. The last digit keeps changing." The child taps one, and nothing is judged. The ring plays no tap that keeps a guess, and it would show the answer as soon as it is counted.
- **Шкатулка** lays the ring, `box`: `{"ring": {"times": 2, "taken": 10}, "operations": {"times": {}, "jump": {}}, "goal": {"last-digit": {}}}`, its key 4.
  1. The child writes the ring and counts, with no step in between: the state `{"times": 5, "count": 10}` at «Проверить», "4! Lena was right: the last digit keeps changing. The whole product is 1024." The empty ring, first of the entries, is «Лист пуст»; the ring with no count: "The ring is ready. Now count 10 factors on it, whole rounds first."; 8: "8 is two whole rounds. Count the factors that are left too."; any other: "The first 2 must come again, and the middle must show 10."
  2. Why, a fork of four in words, the grown-up's last, the right reason second: "2 × 2 is 4.": "Yes, but those are only two of the twos. Why may we forget the other eight?"; "The digits go round by fours. Two rounds change nothing, and two factors are left." and "My grown-up knows why already", «Взрослый уже знает почему», right: "That's it! Only the last digit is multiplied on. Take the whole rounds off, and look at what is left."; "Nothing is left over, so it is the end of a round.": "The end of this round is another digit. How many factors do two whole rounds leave over?"

Then the card of the technique, on this last step alone the button «Положить в шкатулку». In the module the card is the catalog's; the mockup shows the ten twos as its example.

## What differs from the map

- **53 taken 34 times in Ключ, not 17 taken 35 times.** The reference task of the lock multiplies seventeens, 7, 9, 3, 1, and takes 28 as a factor 35 times: the map's scene would have done a half of each of its two products. There 3 factors are left over and the last digit is 3 as well, so a child who takes the rest for the digit would be right by a wrong way; here 2 are left and the digit is 9. The 50 of 53 also makes the first step's reason plain.
- **Step 1 asks why the last digit is enough**, not which digit decides: the ring's button says × 3 from the first step and would answer that, and no step can hide a button of a ring.
- **Step 3 asks the factors left over**, not the ring's length: the closed ring shows four digits, so the length is read, not thought.
- **Step 5 counts all 34 as a check, after the answer**, where the map jumped 32 first: a count of 32 meets no goal of the kind, and the format wants a step's state to meet one. The count also lets the child see that whole rounds bring them back to the 1.
- **47 taken 40 times in Развилка, not 8 taken 20 times.** The bubbles of Сам are whole rounds with the answer 6, as the map's fork was; the lesson would have given that answer away. The trap is the same.
- **Загадка on `cards`**, not on `cycle`, for the reason above.

## The numbers, checked

- Every scene above was given to the kind's own solver and proven to its key: 9; 4 for the ring's length; 1 and 7; 4; and in Сам 4, 6, 2 and 7. The two scenes of `cards` were proven too, in both languages.
- The products themselves were multiplied out: 53 taken 34 times has 59 digits and the last is 9; 47 taken 40 and 41 times, 1 and 7; ten twos, 1024; 4 taken 45 times, 4; 12 taken 300 times, 6; the lock, 8; the pots, 7, 4 and 1, together 12.
- Played on the kind: the state of step 2 meets `length`; the count of 34 meets the goal, by rounds or by ones; 35 is refused; every option of Развилка is legal, and none meets the goal by itself, so the pick is judged, not the state.
- No text of the lesson outside Сам writes an English leak phrase of its four tasks, "ends in 4", "ends in 6", "ends in 8", "ends in 2", in digits or in words: a product "has" its last digit. "Ends in 0", in Загадка and in Ключ, is none of them.
- Every sentence is of 20 words at most, and every statement of 40 at most.

## The mechanics, beyond grade 4's lesson

The sheet, the tool bar, «Проверить», the verdicts, the tutor's panel, the stages' pop-over with «Для взрослого» at its foot and the end are grade 4's. What differs:

- **The ring**, by the kind's own words: "× 7" writes the next last digit, the first tap the number's own; "Rounds 1" counts a whole round on, "+1" one factor; the middle says how many are counted, "32 of 34"; the place where the count stands is violet. «Отменить» and «Заново» stand over the ring as on every kind; the sheet's own Undo takes back a stroke.
- **The parts** the hints point at: `times`, `place-1` and `place-4`. None points at `round`: its ring would run through the word over the button, “Rounds”. No hint points at the answer: Развилка's points at the first place and asks where one round stops.
- **Options in one row** where they are digits; on a phone the words over them keep the room of three lines, and in Развилка the room of the chip «Ловушка» too, so the options stand still from tap to tap.
- **The phone**, 390 × 844: in the paper's points the ring's panel is 310 high in Ключ and Шкатулка and 292 in Развилка, with the 44 of the buttons over it and the line of the refusal under it; the riddle's cards 184 in English and 194 in Russian, Узнай's 282; the ring in Сам 224. On an iPad 394, 164, 198 in English and 324 in Russian, and 326. Every statement of the lesson's own is of three lines on a phone and every instruction of two at most, so the panel stays in its place from step to step. The mockup draws the steps on the ring at 0.84 there, as `app` makes a step smaller until the whole of it is in sight.

## What this lesson needs that is not there yet

- **`widgets`, for Сам alone; the lesson can be built without it**: a goal `last-digit` of two or three products multiplied together or added, as the solver of the module already has it. With it the scenes of the lock and of the pots prove the whole answer, and their `option_keys` go.
- **`widgets`, vectors**: the scenes `key`, `key` with the goal `length`, `fork`, `fork_next` and `box`, and the four of Сам, among the kind's vectors under their names.
- **`widgets`, wishes that hold nothing here**: a goal of the whole rounds alone, for a step that stops at 32; a step that hides a button of a ring.
- **`modules`**: nothing: `list-of-fours` and `three-magic-pots` have passed the gates of help, blind solving and originality. If a text of theirs changes, the twin changes with it.

## Where the work falls

- **`modules`**: `lessons/squares-and-powers.yaml` of `olympiad-tasks-5`; the class `follow-the-last-digit` with its signals; the four tasks `squares-and-powers-cycle-*`; the Russian of all of it. The bubbles' Russian in the mockup is its own, until the topic's translation is written.
- **`widgets`**: the vectors, and the goal above if it is taken.
- **`spec`**, `app`, `canvas`: nothing new.
- **To look at in the lesson itself**: on a phone the first option alone of Ключ's step 1 and of Шкатулка's last stands whole in the tutor's panel, the second peeps out from under it; the bubbles' statement takes eight lines there, so the foot of the ring is under the fold.

## The adult's card

- **Today's idea**: the last digit of a long product needs no long product. Only the last digit is multiplied on, and the last digits go round in a ring: threes give 3, 9, 7, 1 and then 3 again. Whole rounds change nothing, so take them off and see how many factors are left. When nothing is left over, it is the last digit of the ring, not the first.
- **Draw it**: write the last digits round a ring until the first one comes again; beside it, how many factors there are and how many whole rounds they hold — "3 → 9 → 7 → 1 → 3 … · 34 = 8 × 4 + 2".
- **Spot such a task**, the class's signals: one number is multiplied by itself very many times; only the last digit is asked; so many times more at every step, minute or press; the product is too long to write down.
- **Ask, don't tell**: "Which digit of the factor decides the last one?", "Which digit has come again?", "How many factors are there in one round?", "How many whole rounds fit, and how many are left?"
- **Mistakes and what to say**: multiplies the factor by how many there are, 53 × 34 — "Is 53 added again and again, or multiplied?"; thinks that the last digit never changes — "What is 3 × 3?"; nothing is left over, and gives the first digit of the ring — "Where does one whole round end?"; goes one place too far — "Which digit does the first of the left-over factors stand on?"
- **Please don't**: work the product out on a calculator; say how long the ring is, let the child write until a digit comes again; learn a table of rings by heart.
- **A game, five minutes, no screen**: one names a digit from 2 to 9 and a number of factors up to 40; the other writes the ring and finds the last digit. Then swap. Fives and sixes have a ring of one digit, fours and nines a ring of two: who notices it first?
- **How to praise**: the way, not the answer — "You never worked out the whole product. The last digits and what was left over were enough."
