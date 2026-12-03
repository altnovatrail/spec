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
| `widgets` | В1 | `961291d77191` | T522 (outside an epic), option (a): R187 — `widget-protocol/` 1.0 from the draft's schemas, its major 0 taken by no side, one `MessageChannel` port posted with `connect` at the `load` of the widget's document, the host's `frame-src` the widgets' domain alone, a bundle's protocol version in its bundle's file; left to row E5: `Mark.widget_part`, the slot binding, the guides |
| `widgets` | В2 | `bc137ff89773` | T472 (inbox), option (a): R186 — the widget's seed, a decimal u64, drawn by `api` at the attempt's start and given to the device, by the host outside an attempt; architecture 3.4, concepts; with the protocol — row E5 |
| `widgets` | В3 | `da9e43df4526` | T472 (inbox), option (a): R184 — a slot on a widget's state by a Starlark predicate on `scene` and `state`, held by the task's scene vectors that `modules`' gate writes and `module-kit check` runs; row E5 |
| `widgets` | В4 | `9e56b1875e73` | T472 (inbox), option (a): R184 «Releases» — the npm package `@altnovatrail/widgets` under the bundles' tag, imported by `modules`' gate; architecture 3.4 and 3.10, repositories 2 and 3; Д314 — the first publication and trusted publishing |
| `widgets` | В5 | `60bd232377da` | T472 (inbox), option (a): glossary of concepts — kind solver, scene vector, state graph; widget kind names the kind solver; R184 and architecture 3.4 in the same words |
| `widgets` | В6 | `b5d9ff72395b` | T472 (inbox), option (a): R186 — the check reads the state the widget reports, the server repeats none; Т-24 closed; R184 and architecture 3.4; keeping the state a verdict was given on — row E5 |
| `widgets` | В7 | `354a24c43c0b` | T522 (outside an epic), option (a): R188 — `withdrawn-bundles.json` by `widget-protocol/schemas/withdrawn-bundles.schema.json`, its reasons the index's with `dangerous_bundle`, in the glossary; the index's reason, member and rule with the format's minor version that brings widgets into packages, and `app` asking `CheckPackages` — row E5 |
| `widgets` | В8 | `9d515a71b2a1` | T472 (inbox), option (a): row E5 — the segment `interactive`, `classes.yaml`, `class`, the gate's rules and the `lesson.no-leaks` exception; R185 — the segment names the scene schema's major version; T480 (inbox): row E5 — a scene's `key` in the form of its kind solver's proof |
| `widgets` | В9 | `14beede30890` | T472 (inbox), option (a), every class in a lesson's segment `interactive`: row E5 — a kind's own handles of classes `show`, `rewind`, `solve`, from the package; R05, `contracts/`, admission, eval, cards, О-15 there; architecture 3.4; inbox after E34: row E5 — the schema of handles, MCP's `name`, `description`, `inputSchema` and `class`, into `spec` in `widgets`' form |
| `widgets` | В11 | `2b37b50c6b0f` | T507 (outside an epic), option (a): `@altnovatrail/spec` carries `format/vectors/random/*.json` and `random-vector.schema.json` from a minor tag of `spec`, the one delivery after E37 on `e32`; `widgets` then drops its copy `format/` and `yaml` |
| `widgets` | В12 | `7148b97885a3` | T522 (outside an epic), option (a): R188 — the two digests in the bundle's file `<kind>.bundle.json` by `widget-protocol/schemas/bundle.schema.json`, pinned beside the bundle, the widgets' domain serving the header; (b) only for a plain static host, from the files |
| `widgets` | В13 | `eb290fee02ae` | T522 (outside an epic), option (a): R187 — `widget-protocol/conformance/host/` with its documents and `conformance/widget/`, the host failing a widget with no `ready` in its time though it connected |
| `widgets` | В14 | `c53cd38dd0c1` | T522 (outside an epic), option (a) with `<kind>.bundle.json` added by В12: R188, and `widgets`' cards in architecture and repositories |
| `widgets` | В15 | `55e2d3420181` | T522 (outside an epic), option (a), named for row E5: the key a whole number or `"unreachable"` whatever the goal asks, with the format's minor version with the first interactive lesson, with В3 and В8 |
| `widgets` | В16 | `9b13046f06e1` | T522 (outside an epic), option (a), the author's word, named for row E5: the guide for authors states a longer side of 6 for a scene of `cells` on phones, as a recommendation, once the guides' place is decided |
