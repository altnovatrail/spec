# INBOX.md — rows of other repositories recorded in spec

Table 5 of [RUN.md](../RUN.md): the rows «For spec's registers» of other repositories' tables 3 that `spec` has recorded, and where the answer went. `just inbox` tells new from recorded by it and sees a recorded row change (R81, R153).

- Read by the inbox triage only — on the author's word or once every task of the current epic is done (RUN.md rule 13).
- **Triage.** `just inbox` (needs `gh` signed in) reads other repositories' tables 3 on GitHub — `run/QUESTIONS.md`, or RUN.md until a repository moves to the layout of R153 — and prints the rows «For spec's registers» missing here, on `main` and "on the way" in open pull requests, and the rows here whose fingerprint on `main` changed.
  - A new row: record it as a decision, new or rewritten in its place (R160), a document change, open question or row of [DEBT.md](DEBT.md) — what the author has decided at once, the rest to the author with options and a recommendation. Then add it here with where the answer went.
  - A row "on the way" — only on the author's word: it may change before the merge.
  - A changed row: record what was added, the same way; write the fingerprint the recipe names (`—` until it names one). A row gone at its source — delete it here.
  - A triage larger than one review is a task of its own (RUN.md rule 11). Report its edits in a separate paragraph, as by rule 12.
  - A `due:` line is a date of measurements 1.9 (R145). Monthly measurement: measure each NovaTrail repository's folder of transcripts on this machine, `just tokens-report --project=… --since … --row`, from the end of its last row — with none, from its first transcript — to the session's start, into measurements 1.9.1. Quarterly check of the Claude Code changelog: a task of analysis in [TASKS.md](TASKS.md). Then move the date and check the threshold of R145.
- Closed rows of COORDINATION.md, marked «(closed)» here: rule 4 of COORDINATION.md names the commit that still holds each.
- **Fingerprint:** the first 12 hexadecimal digits of the SHA-256 of all the cells of the rows a row of this table names, as the source's `main` holds them; the former mark «В реестр spec» and the English one count as one (R81).

## Table 5. Rows of other repositories recorded in spec

| Repository | Rows | Fingerprint | Where the answer is |
|---|---|---|---|
| `api` | В89 | `b0c53de5666b` | T377, done, option 1: the export's version 14 drops a profile's `default_mode` and an attempt's `ask_before_showing`, `step_technique_ids` and `solution_shown_at`, and adds a module attempt's `grown_up_at` |
| `api` | В90 | `6c89427bc7af` | T377, done, option 1: `AttemptRecord` has the flag `grown_up`; `app` marks such an attempt on the child's page "Tasks and mistakes" |
| `api` | В92 | `be82aa55721b` | the inbox of E53: option 1, the author's answer, T907, done: the export's version 14 adds the deactivation, when and when it is deleted, to the account's file and a child's profile's |
| `canvas` | В89 | `c1a14214560d` | T331, done in T909, option (a): the template of the kind `typescript` raised, to Playwright 1.66.1, which `skill-map` has; `canvas` follows by Д393 |
| `infra` | В61 | `fa29925a7803` | T276 (В89), option (b): `docs-check` reads the comments `#`, `//` and `/* */` of `.tf`, `.tofu`, `.tfvars` and `.hcl`, R32; string literals stay unread, as В84 has it; `infra` turns red at none, by a trial on its `main` |
| `widgets` | В11 | `ff3ee855fca7` | T507, done, option (a): `@altnovatrail/spec` carries `format/vectors/random/*.json` and `random-vector.schema.json` from `spec`'s line 0.37; at its first tag `widgets` drops its copy `format/` and `yaml` |
