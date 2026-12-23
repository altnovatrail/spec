# QUESTIONS.md — questions to the author of spec

Table 3 of [RUN.md](../RUN.md): the author's open questions that tasks leave (R153, R160).

- Never read whole: take the rows the task and its sections name — `grep -n '^| В35 ' run/QUESTIONS.md`.
- A row is a question a task leaves open (RUN.md rule 9). Record the author's answer where it belongs — the task, a document or [DEBT.md](DEBT.md) — and delete the row.
- Rows «в реестр spec» of other repositories are triaged by RUN.md rule 13 into table 5, [INBOX.md](INBOX.md), not here.

## Table 3. Questions to the author

Numbers are not reused: next — В97.

| ID | Question | From | Options | Recommendation |
|---|---|---|---|---|
| В96 | Does `api` keep the language each answer's task was read in? R195 rejects keeping it, as one more datum of the learner for what the request knows already; Д54 `api` asked for it and T907 built it: `submissions.text_language`, migration `0052`, and the export's version 14, neither released. R195 did not weigh that a kept observation holds options and units in that language, so a verdict repeated without AI must guess it; nothing repeats one today | T907 | (a) keep it, and R195 says so; (b) drop the column and the field before the release, and Д54 `api` returns | (a): one language code, which the profile's interface language mostly tells already, and the observation can be read by itself. Before T924's policy and T915's gate: a released version 14 cannot change |
