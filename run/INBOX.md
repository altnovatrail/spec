# INBOX.md — rows of other repositories recorded in spec

Table 5 of [RUN.md](../RUN.md): the rows «в реестр spec» of other repositories' tables 3 that `spec` has recorded, and where the answer went. `just inbox` tells new from recorded by it and sees a recorded row change (R81, R153).

- Read by the inbox triage only — on the author's word or once every task of the current epic is done (RUN.md rule 13).
- **Triage.** `just inbox` (needs `gh` signed in) reads other repositories' tables 3 on GitHub — `run/QUESTIONS.md`, or RUN.md until a repository moves to the layout of R153 — and prints the rows «в реестр spec» missing here, on `main` and "on the way" in open pull requests, and the rows here whose fingerprint on `main` changed.
  - A new row: record it as a decision, new or rewritten in its place (R160), a document change, open question or row of [DEBT.md](DEBT.md) — what the author has decided at once, the rest to the author with options and a recommendation. Then add it here with where the answer went.
  - A row "on the way" — only on the author's word: it may change before the merge.
  - A changed row: record what was added, the same way; write the fingerprint the recipe names (`—` until it names one). A row gone at its source — delete it here.
  - A triage larger than one review is a task of its own (RUN.md rule 11). Report its edits in a separate paragraph, as by rule 12.
  - A `due:` line is a date of measurements 1.9 (R145). Monthly measurement: measure each NovaTrail repository's folder of transcripts on this machine, `just tokens-report --project=… --since … --row`, from the end of its last row — with none, from its first transcript — to the session's start, into measurements 1.9.1. Quarterly check of the Claude Code changelog: a task of analysis in [TASKS.md](TASKS.md). Then move the date and check the threshold of R145.
- Closed rows of COORDINATION.md, marked «(closed)» here: rule 4 of COORDINATION.md names the commit that still holds each.
- **Fingerprint:** the first 12 hexadecimal digits of the SHA-256 of all the cells of the rows a row of this table names, as the source's `main` holds them (R81).

## Table 5. Rows of other repositories recorded in spec

| Repository | Rows | Fingerprint | Where the answer is |
|---|---|---|---|
| `.github` | В46 | `00d23e55c9f4` | T330 (outside an epic), option (a) without exception: the mark of a row for spec in English, and every quote of a Russian text of spec in English |
| `api` | В89 | `b0c53de5666b` | T377 (outside an epic), option 1: the export's version 7 drops a profile's `default_mode` and an attempt's `ask_before_showing`, `step_technique_ids` and `solution_shown_at`, and adds a module attempt's `grown_up_at`; `api` writes it once `spec` tags it |
| `api` | В90 | `6c89427bc7af` | T377 (outside an epic), option 1: `AttemptRecord` gets a flag set by `grown_up_at`, and `app` marks such an attempt in progress |
| `api` | В92 | `be82aa55721b` | the inbox of E53: to the author, В92 of spec — option 1 recommended: the next version of the export adds the deactivation, when and when it is deleted, to the account's file and a child's profile's |
| `app` | В71 | `634d45c040c5` | T194 (В48), option (a): the README of `draft/mockup/`, «Sizes», names 700 and 22–38 px as the template draws — T198 |
| `app` | В72 | `9da92a92a0ed` | T194 (В49), option (a): every country, `api`'s refusal the answer — architecture 3.1 and Д271, back to a method of `api` — T198 |
| `app` | В76 | `8ffcc7a26842` | option (a): R90 — on both screens of a task from paper back stands alone at every width, the screen's name its heading unseen |
| `canvas` | В89 | `c1a14214560d` | T331 (outside an epic), option (a): the template of the kind `typescript` raised to Playwright 1.65.1 |
| `canvas` | В90 | `ed5b4df4866e` | Д310, option (a): `app`'s page «Доступность» names 2.5.5, and 2.5.8 at small sizes, for a task of a module's options on the tracing paper, as `canvas` declares it |
| `canvas` | В91 | `048f876823b8` | option (a), the inbox of E49: Д363 — the format, the types `tapJoined` and `keepStep` and the card of `canvas` say «next to each other in `tap_on` and on one line of the panel», with the next version of the format |
| `infra` | В61 | `fa29925a7803` | T276 (В89), option (b): `docs-check` reads the comments `#`, `//` and `/* */` of `.tf`, `.tofu`, `.tfvars` and `.hcl`, R32; string literals stay unread, as В84 has it; `infra` turns red at none, by a trial on its `main` |
| `learner-model` | В59 | `24026412f458` | T332 (outside an epic), option (a): the register R with gaps, a number never given again, archives may cite one that left |
| `skill-map` | В16 | `e9461afac172` | option (a): Д88 and Д146 no longer name `skill-map`; Д217 and Д235, which named nothing else, deleted |
| `skill-map` | В17 | `c566707013bf` | T332 (outside an epic), option (a): `docs-check` does not take a section of an archive that falls back to `sources` or `measurements` |
| `tutor` | В98 | `f102828406a7` | T276, option (a): in `spec` since v0.19.14 — the three comments of `format/vectors/leaks/` give their reason in words; `tutor` copies them by its next move to a tag |
| `sim` | В38 | `130f6facd7bc` | T573 (E41), option (a): `engine`'s `AreaLeft` tells «nothing left» from «nothing now», and `api` ends a goal as reached by the area's level alone, with no skill left by its own reason «nothing left to do» (E43); no new run of `sim`, by the author's word — Д316 |
| `widgets` | В11 | `ff3ee855fca7` | T507 (outside an epic), option (a): `@altnovatrail/spec` carries `format/vectors/random/*.json` and `random-vector.schema.json` from a minor tag of `spec`, with the next minor tag of `spec`, which the delivery of E36 and E37 does not carry; `widgets` then drops its copy `format/` and `yaml` |
| `widgets` | В16 | `fb9da2fb116c` | T522 (outside an epic), option (a), the author's word, named for row E5: the guide for authors states a longer side of 6 for a scene of `cells` on phones, and 11 columns for a sheet seen flat, as a recommendation, once the guides' place is decided |
| `widgets` | В18 | `cc9228f1b6ad` | T545 (outside an epic), option (a): in an epic led by one session, `tokens-report` gives the leading session's main calls and the tasks' subagents apart, the threshold's first condition holds a subagent of at least 80 calls to a task session's reference, the leading session its own once measured; whether it compacts earlier, an open question there |
| `widgets` | В19 | `8236d7f436bf` | T546 (outside an epic), option (a): `docs-check --room` and `docs-check-repo --room` print what stands within a fifth of its limit, failing on nothing |
| `widgets` | В20 | `935a62d9b777` | option (a), named for row E5: the guide for authors states, as a recommendation, a row of `line` up to 14 places, an upright line up to 23 and a ring up to 34 for phones |
| `widgets` | В37 | `b3669962713c` | option (a): `widget-protocol/examples/handles/valid/cards.yaml` takes widgets' `kinds/cards/cards.handles.json` at each release that changes it — `count`, `place`, `turn`, `try` taken by the inbox of E44 |
| `widgets` | В108 | `0c9c7ffd122a` | option (a), the inbox of E54: the example takes `fill`, `suppose` and the words of `choose` and `show_answer` from widgets' file, by the rule of В37; `widgets` empties its list `ahead` with the next tag of spec |
| `widgets` | В43 | `442e385270d4` | option (a): COORDINATION rows 2.8 and 7.74 — a further check of `typescript.yml` by an input, `widgets` dropping its job; the nine checks of its job `browsers` in widgets' ruleset `main`, two of them there |
| `widgets` | В107 | `2c8cc979147f` | option (a): R184 and the card of `widgets` — the forms of a scene's key, `"untold"` mapped to its option, the fourteen kinds built, grade 1's modes of `cards`, `solids` and `tree` |
| `widgets` | В40, В42, В44, В46, В49, В51, В57, В58, В59, В66, В69, В71 | `0b11a01d8d48` | option (a), the inbox of E44: the briefs of `cells` — positions, paths, pieces, cutting, mirror-and-turn, rows-and-columns take the places as `widgets` built them; step 4 of three keys gets a goal of its own, COORDINATION row 7.75 and Д332 |
| `widgets` | В38, В39, В41, В45, В56, В60, В63, В64, В68, В70 | `e3afa47697f4` | option (a), the inbox of E44: the briefs of `dots` — figure-counting, matchsticks take the places as `widgets` built them; the lesson on the sheet: a panel's refusals its own words in the interface's language |
| `widgets` | В48, В50, В52, В54, В55, В61, В62, В65, В67, В76, В78, В79, В81 | `3dade012c523` | option (a), the inbox of E44: the briefs of `cycle` — clocks, calendar take the places as `widgets` built them; Д332 maps the minutes in two digits and a day by its ID |
| `widgets` | В47, В53, В72, В73, В74, В75, В77, В83, В87, В89 | `8185a9440120` | option (a), the inbox of E44: the briefs of `bars` and `logic` — legs-and-ears, compare-groups, who-has-what take the places as `widgets` built them |
| `widgets` | В80, В82, В84, В85, В86, В88, В90, В91, В92, В95, В99, В100, В103, В104 | `7e5622eb5bdb` | option (a), the inbox of E44: the briefs of `tree` and `boxes` — coins, enumeration (routes on a map are `tree`), sure-to-get take the places as `widgets` built them |
| `widgets` | В93, В94, В96, В97, В98, В101, В102, В105, В106 | `b506aa720722` | option (a), the inbox of E44: the briefs of `sums` and `cipher` — number-puzzles, ciphers take the places as `widgets` built them; a loop round a ring of a target waits for the lesson that first asks it; Д332 |
