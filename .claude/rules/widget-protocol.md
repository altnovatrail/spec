---
paths:
  - "widget-protocol/**"
  - "tools/widget-protocol/**"
---

# The widget protocol: `widget-protocol/`

Its text is [widget-protocol/README.md](../../widget-protocol/README.md); what it is, [CLAUDE.md](../../CLAUDE.md#documents) says.

`just widget-protocol-check` checks the widget protocol in `widget-protocol/`: its VERSION, MAJOR.MINOR from 1.0, which every `$id` names; its schemas by the conventions of the format's; its examples, an example of a message by the definition its name names, every message with one taken and one refused; its cases of the conformance tests, each against its schema, its side, the document it opens and the requests its answers answer; and its documents, each with one script, loading nothing (`tools/widget-protocol/`); a task that touches `widget-protocol/` ends with it green. The npm package `@altnovatrail/spec` carries the schemas, the cases and the documents as they are, so a change of them runs `just types-check` too (`.claude/rules/types.md`). `just format-check` reads a bundle's file, a handles file and the list of withdrawn bundles by these schemas, in the module format's examples and vectors, so a change of those three schemas or of `common.schema.json` runs it too (`.claude/rules/format.md`). `just release-version` refuses a commit that changes the shape of a schema, or gives the protocol a new version, in the line of the release before it.
