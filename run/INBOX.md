# INBOX.md — rows of other repositories recorded in spec

Table 5 of [RUN.md](../RUN.md): the rows «в реестр spec» of other repositories' tables 3 that `spec` has recorded, and where the answer went. `just inbox` tells new from recorded by it and sees a recorded row change (R81, R153).

- Read by the inbox triage only — on the author's word or once every task of the current epic is done (RUN.md rule 13).
- **Triage.** `just inbox` (needs `gh` signed in) reads other repositories' tables 3 on GitHub — `run/QUESTIONS.md`, or RUN.md until a repository moves to the layout of R153 — and prints the rows «в реестр spec» missing here, on `main` and "on the way" in open pull requests, and the rows here whose fingerprint on `main` changed.
  - A new row: record it as a decision, new or rewritten in its place (R160), a document change, open question or row of [DEBT.md](DEBT.md) — what the author has decided at once, the rest to the author with options and a recommendation. Then add it here with where the answer went.
  - A row "on the way" — only on the author's word: it may change before the merge.
  - A changed row: record what was added, the same way; write the fingerprint the recipe names (`—` until it names one). A row gone at its source — delete it here.
  - A triage larger than one review is a task of its own (RUN.md rule 11). Report its edits in a separate paragraph, as by rule 12.
  - A `due:` line is a date of measurements 1.9 (R145). Monthly measurement: measure all 13 repositories of this machine, `just tokens-report --project=… --since … --row`, from the end of the last row to the session's start, into measurements 1.9. Quarterly check of the Claude Code changelog: a task of analysis in [TASKS.md](TASKS.md). Then move the date and check the threshold of R145.
- Closed rows of COORDINATION.md, marked «(closed)» here: rule 4 of COORDINATION.md names the commit that still holds each.
- **Fingerprint:** the first 12 hexadecimal digits of the SHA-256 of all the cells of the rows a row of this table names, as the source's `main` holds them (R81).

## Table 5. Rows of other repositories recorded in spec

| Repository | Rows | Fingerprint | Where the answer is |
|---|---|---|---|
| `.github` | В46 | `00d23e55c9f4` | T330 (outside an epic), option (a) without exception: the mark of a row for spec in English, and every quote of a Russian text of spec in English |
| `api` | В89 | `b0c53de5666b` | T377 (outside an epic), option 1: the export's version 7 drops a profile's `default_mode` and an attempt's `ask_before_showing`, `step_technique_ids` and `solution_shown_at`, and adds a module attempt's `grown_up_at`; `api` writes it once `spec` tags it |
| `api` | В90 | `6c89427bc7af` | T377 (outside an epic), option 1: `AttemptRecord` gets a flag set by `grown_up_at`, and `app` marks such an attempt in progress |
| `app` | В71 | `634d45c040c5` | T194 (В48), option (a): the README of `draft/mockup/`, «Sizes», names 700 and 22–38 px as the template draws — T198 |
| `app` | В72 | `9da92a92a0ed` | T194 (В49), option (a): every country, `api`'s refusal the answer — architecture 3.1 and Д271, back to a method of `api` — T198 |
| `app` | В74 | `970eae2501b5` | T218 (В76), option (a): R161 — `canvas` leaves the statement out by `statement-hidden`, and `app` draws the card; architecture 3.1 and 3.2, COORDINATION rows 5.21 and 6.43 |
| `app` | В76 | `8ffcc7a26842` | option (a): R90 — on both screens of a task from paper back stands alone at every width, the screen's name its heading unseen |
| `canvas` | В89 | `c1a14214560d` | T331 (outside an epic), option (a): the template of the kind `typescript` raised to Playwright 1.65.1 |
| `canvas` | В90 | `ed5b4df4866e` | Д310, option (a): `app`'s page «Доступность» names 2.5.5, and 2.5.8 at small sizes, for a task of a module's options on the tracing paper, as `canvas` declares it |
| `infra` | В61 | `fa29925a7803` | T276 (В89), option (b): `docs-check` reads the comments `#`, `//` and `/* */` of `.tf`, `.tofu`, `.tfvars` and `.hcl`, R32; string literals stay unread, as В84 has it; `infra` turns red at none, by a trial on its `main` |
| `learner-model` | В59 | `24026412f458` | T332 (outside an epic), option (a): the register R with gaps, a number never given again, archives may cite one that left |
| `skill-map` | В16 | `e9461afac172` | option (a): Д88 and Д146 no longer name `skill-map`; Д217 and Д235, which named nothing else, deleted |
| `skill-map` | В17 | `c566707013bf` | T332 (outside an epic), option (a): `docs-check` does not take a section of an archive that falls back to `sources` or `measurements` |
| `tutor` | В98 | `7c3af9d6a1eb` | T276, option (a): in `spec` since v0.19.14 — the three comments of `format/vectors/leaks/` give their reason in words; `tutor` copies them by its next move to a tag |
| `widgets` | В3 | `da9e43df4526` | T472 (inbox), option (a): R184 — a slot on a widget's state by a Starlark predicate on `scene` and `state`, held by the task's scene vectors that `modules`' gate writes and `module-kit check` runs; row E5 |
| `widgets` | В8 | `b661e52604d2` | T472 (inbox), option (a): row E5 — the segment `interactive`, `classes.yaml`, `class`, the gate's rules and the `lesson.no-leaks` exception; R185 — the segment names the scene schema's major version; T480 (inbox): row E5 — a scene's `key` in the form of its kind solver's proof |
| `widgets` | В11 | `b0da13c60341` | T507 (outside an epic), option (a): `@altnovatrail/spec` carries `format/vectors/random/*.json` and `random-vector.schema.json` from a minor tag of `spec`, with the next minor tag of `spec`, which the delivery of E36 and E37 does not carry; `widgets` then drops its copy `format/` and `yaml` |
| `widgets` | В16 | `9b13046f06e1` | T522 (outside an epic), option (a), the author's word, named for row E5: the guide for authors states a longer side of 6 for a scene of `cells` on phones, as a recommendation, once the guides' place is decided |
| `widgets` | В18 | `590e0deda310` | T545 (outside an epic), option (a): in an epic led by one session, `tokens-report` gives the leading session's main calls and the tasks' subagents apart, the threshold's first condition holds a subagent of at least 80 calls to a task session's reference, the leading session its own once measured; whether it compacts earlier, an open question there |
| `widgets` | В19 | `4fa6a0faa661` | T546 (outside an epic), option (a): `docs-check --room` and `docs-check-repo --room` print what stands within a fifth of its limit, failing on nothing |
| `widgets` | В20 | `e1100991ef85` | option (a), named for row E5: the guide for authors states, as a recommendation, a row of `line` up to 14 places, an upright line up to 23 and a ring up to 34 for phones |
| `widgets` | В21 | `4d93eaf9013d` | T574 (outside an epic), option (a) without a new field: `widget-protocol/` README, its conformance tests — into the `init` of a step marked `scene` of the bundle's major version and a minor version no higher than its own the runner puts the bundle's version, another major version and the draft as written; no schema changes, protocol 1.1 |
| `widgets` | В22 | `579d4f1d4140` | T574 (outside an epic), option (a): `widget-protocol/examples/handles/valid/cards.yaml` is widgets' `kinds/cards/cards.handles.json` — the shell's `highlight`, `camera`, `clear`, `undo`, `reset`, then `choose` and `show_answer`, its words by a column's condition (В24), for `widgets` to reword its file so |
| `widgets` | В23 | `03f7986499b4` | T547 (E40), option (a): R189 — a step's `hint` holds one call of a handle of the class `show`, sent at «Подсказка» as a batch of its own, the gate holding the handle, its class and its parts; the field comes with the format's minor version of the first interactive lesson |
| `widgets` | В24 | `13c90c876721` | T574 (outside an epic), option (a): R184 and the card of `widgets` — a column for each condition on a sign, a value the card has or any value but it, its cells empty for the pen |
| `widgets` | В25 | `a782b78562ad` | T580 (outside an epic), option (a): R184 — a scene's key a sorted list of whole numbers where the goal asks several, `[3, 6]`; the gate maps the proof to the task's own key by its slot binding — the option that names the numbers, or the slots in order —, the format naming that mapping with its minor version of the first interactive lesson |
| `widgets` | В26 | — | T580 (outside an epic), option (a): R184 «The kinds of grade 1» and the card of `widgets` — sixteen kinds, `sums` (the number figure) and `cipher` (the code key) beside the fourteen, the modes grade 1 asks, each topic's kind; row E38 with no `?`; the briefs `draft/lesson-<topic>/` |
| `widgets` | В27 | — | T580 (outside an epic), option (a) with another word: «the widget's panel», since the glossary's slot is an answer slot — the glossary's widget panel and place, `widget-protocol/` README, R189 |
| `widgets` | В28 | — | T580 (outside an epic), option (b): R189 «Words on a panel» — a thing's letter a member of the scene in the lesson's language, `line` lays the letters of the places filled, split after each copy; `draft/lesson-patterns/` |
| `widgets` | В29 | — | T580 (outside an epic), option (a): R189 «A fork's option» — `line`'s move `suppose {part}`, the part laid faded round the line, the first place that breaks it ringed; `draft/lesson-patterns/` |
