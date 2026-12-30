# QUESTIONS.md — questions to the author of spec

Table 3 of [RUN.md](../RUN.md): the author's open questions that tasks leave (R153, R160).

- Never read whole: take the rows the task and its sections name — `grep -n '^| В35 ' run/QUESTIONS.md`.
- A row is a question a task leaves open (RUN.md rule 9). Record the author's answer where it belongs — the task, a document or [DEBT.md](DEBT.md) — and delete the row.
- Rows «For spec's registers» of other repositories are triaged by RUN.md rule 13 into table 5, [INBOX.md](INBOX.md), not here.

## Table 3. Questions to the author

Numbers are not reused: next — В99.

| ID | Question | From | Options | Recommendation |
|---|---|---|---|---|
| В97 | Which icon does the app take? The three are drawn in `draft/mockup/icon/`, light and dark; `trail` stands for now | T1318 | (a) `trail` — a trail over a hill to a star; (b) `stops` — the stops of a way and the star; (c) `letter` — the letter N, its end a star | (a): three large shapes read at 40 pt too, and the picture says the name. The answer is one word, `chosen` of `draft/mockup/icon/icon.json`; `app` takes it with the next tag of spec |
| В98 | Do the texts for the app for iPhone and iPad say what you want them to? They are the privacy policy's version 9, in English and Russian, a draft, and risks 32 to 34 of the DPIA with their scoring. You have read none of them yet. What changed is listed below the table | T1320 | (a) read and put in force as they are; (b) read and named what to change: another draft, still version 9; (c) ship without reading | (a) or (b), before T1324: a version in force never changes, so a word found later costs version 10. Three places deserve your word: "The app for iPhone and iPad" says openly that Apple's terms bar a child under 13 from TestFlight, and that a child learns on the adult's device; nobody is asked for consent anew, though the openings and crashes of a child's hours reach Apple as the adult's; and TestFlight's data about the adult rests on our legitimate interest, not on consent, since it cannot be refused while one uses TestFlight |

## What В98 asks to read

The privacy policy, `legal/texts/privacy-policy/9.ru.md` and `9.md`, against version 8, in force. Every other word is the same. Whole paragraphs side by side: `git diff --no-index --word-diff legal/texts/privacy-policy/8.ru.md legal/texts/privacy-policy/9.ru.md`, and the same without `.ru`. New, to be read whole in the file:

1. the paragraph before «Люди в аккаунте», "The people in an account": the site and the app are both "the app";
2. the row «Пробная версия приложения для iPhone и iPad», "The test version of the app for iPhone and iPad", in the table of what we collect;
3. «Голосом к наставнику», "Speaking to the tutor", rewritten: was one paragraph on the browser's recognition, now what is common, then the site as before, then the app, where the sound does not leave the device;
4. the section «Приложение для iPhone и iPad», "The app for iPhone and iPad", of eight points: how you get it, what Apple learns, reports through TestFlight, the second copy, backups, signing in, the camera and photos, the export;
5. a point each in the legal basis, «То, что говорит нам TestFlight», "What TestFlight tells us", and in the part on children, «На iPhone и iPad», "On an iPhone or an iPad"; Apple's row in the table of who receives data; two rows in «Сколько мы храним», "How long we keep it": the second copy, and what Apple holds;
6. the gist of the policy in `legal/legal.yaml`, both languages: a sentence on Apple's TestFlight and one on the speech in the app are new, the rest is shortened to the limit of 1000 characters.

Changed in place, was → became:

7. "A question to the tutor"; in "How long we keep it" the talk's row says the same:
   - «открытая вкладка браузера, а когда её закрыли — нигде» → «открытая вкладка браузера или открытое приложение для iPhone и iPad, а когда их закрыли — нигде»
   - "the open tab of the browser, and nowhere after it is closed" → "the open tab of the browser, or the open app for iPhone and iPad, and nowhere after it is closed"
8. "Your own key":
   - «в памяти открытой вкладки, а сохранённым» → «в памяти открытой вкладки или открытого приложения для iPhone и iPad, а сохранённым»
   - "in the memory of the open tab, and saved" → "in the memory of the open tab or of the open app for iPhone and iPad, and saved"
9. "What stays on the device", one sentence more:
   - new: «Приложение для iPhone и iPad держит на том же устройстве вторую копию части этих данных»
   - new: "The app for iPhone and iPad keeps a second copy of a part of it on the same device"
10. "Where it comes from":
   - «и, для входа, — от Google.» → «для входа — от Google; и, если вы установили приложение для iPhone и iPad, — от Apple, через TestFlight. Ни от кого другого мы ничего об ученике не получаем, кроме того, что TestFlight считает часы ребёнка в приложении на вашем устройстве вместе с вашими.»
   - "and, for signing in, from Google." → "for signing in, from Google; and, if you install the app for iPhone and iPad, from Apple, through TestFlight. We receive nothing about a learner from anyone else, but that TestFlight counts a child's hours in the app on your device together with yours."
11. "Who receives data", what goes to no processor:
   - «Два пути идут иначе.» → «Три пути идут иначе. … А приложение для iPhone и iPad приходит от Apple, и она узнаёт о взрослом, который его установил, то, что говорит «Приложение для iPhone и iPad».»
   - "Two things go another way." → "Three things go another way. … And the app for iPhone and iPad comes from Apple, which learns about the adult who installs it what "The app for iPhone and iPad" says."
12. "Who receives data", Firebase Hosting:
   - «доставка приложения на ваше устройство» → «доставка приложения на ваше устройство; в приложение для iPhone и iPad — только интерактивных частей уроков»
   - "delivering the app to your device" → "delivering the app to your device; to the app for iPhone and iPad, only the interactive parts of lessons"
13. "Who receives data", the browser's maker:
   - «то, что взрослый говорит наставнику, где браузер» → «то, что взрослый говорит наставнику на сайте, где браузер»
   - "what an adult says to the tutor into text" → "what an adult says to the tutor on the site into text"
14. "Who receives a child's data", in the part on children, one sentence more:
   - new: «А когда ребёнок учится в приложении для iPhone и iPad, его открытия и сбои Apple считает вашими и показывает нам, как говорит пункт «На iPhone и iPad» ниже.»
   - new: "And when a child learns in the app for iPhone and iPad, Apple counts the times it is opened and crashes as yours, and shows them to us, as "On an iPhone or an iPad" below says."
15. "Transfers":
   - «Где распознаёт речь производитель браузера, решает только он.» → «Где распознаёт речь производитель браузера и где Apple держит то, что собирает TestFlight, решает только сама эта компания.»
   - "Where a browser's maker recognizes speech, it alone decides." → "Where a browser's maker recognizes speech, and where Apple keeps what TestFlight gathers, that company alone decides."
16. "Deleting is honest":
   - «пока его не сотрут браузер или взрослый.» → «пока его не сотрут браузер или взрослый, а приложение для iPhone и iPad — пока его не сотрёт там взрослый или пока приложение не удалят.»
   - "until the browser or an adult erases it." → "until the browser or an adult erases it, and the app for iPhone and iPad until an adult erases it there or deletes the app."
17. "What we never do":
   - «никаких ссылок из приложения наружу;» → «никаких ссылок из приложения наружу, кроме кнопки, которая открывает TestFlight, чтобы обновить приложение для iPhone и iPad;»
   - "no links out of the app;" → "no links out of the app, but the button that opens TestFlight to update the app for iPhone and iPad;"

The DPIA, `docs/dpia.md`, in English alone: risks 32 — children in the test version against Apple's terms, the one you accepted —, 33 — what Apple gathers —, 34 — the second copy and the export by "Share" —, and their measures of the same numbers.
