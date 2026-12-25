# @altnovatrail/spec

The types of [NovaTrail](https://github.com/altnovatrail)'s module format for TypeScript, from 0.8.0 on those of its admission table, from 0.11.0 on those of its deployment configuration, from 0.13.0 on those of the passport of its legal texts, and from 0.14.0 on those of its table of the age of digital consent and of the files of its export. The package covers:
- the parts of a module and their open views;
- the canonical view and the inventory of a package;
- the module index;
- the test vectors.

They are generated from the format's schemas, [`format/schemas`](https://github.com/altnovatrail/spec/tree/main/format/schemas) in `altnovatrail/spec`, by its `tools/types`. Go code takes the same types from the Go module `github.com/altnovatrail/spec`, at the same tag.

From 0.5.0 on, the package also holds the types of the element `<novatrail-canvas>`: the contract between the canvas and the learner's app. These are written by hand rather than generated, and only TypeScript has them.

From 0.8.0 on, it holds the types of the admission table too: which AI provider, on which route to AI, may receive the work of a learner of which age category ([the table's text](https://github.com/altnovatrail/spec/blob/main/admission/README.md)). They are generated from its schemas, `admission/schemas`, as the format's are.

From 0.11.0 on, it holds the types of the deployment configuration too: the file `/deployment.json`, which the learner's app reads at its start from the root of its origin, with the origin of the platform's API and the parameters of the sign-in service ([the format's text](https://github.com/altnovatrail/spec/blob/main/deployment/README.md)). They are generated from its schemas, `deployment/schemas`, as the format's are, and the fields of the file keep their names in camelCase, such as `signIn.apiKey`.

From 0.13.0 on, it holds the types of the legal texts' passport too, `legal/legal.yaml`: each text of the platform — the privacy policy, the terms of use, the consents and the forms —, where it is shown, its versions with their status, the date each came into force and its gist in each language of the interface, and the sets of texts of the samples page ([the part's text](https://github.com/altnovatrail/spec/blob/main/legal/README.md)). The words of each version are a Markdown file of their own, `legal/texts/<id>/<n>.md`, which no type holds. They are generated from the part's schemas, `legal/schemas`, as the format's are.

From 0.15.0 on, `@altnovatrail/spec/legalv2` takes the place of `@altnovatrail/spec/legalv1`: the types of the part's version 2, whose version of a text may name its `translations` into languages of the interface other than English, each a Markdown file of its own, `texts/<id>/<n>.<tag>.md`, with no force of its own. A consumer of 0.14 that imports `legalv1` imports `legalv2` from 0.15 on.

From 0.17.0 on, `@altnovatrail/spec/legalv3` takes the place of `@altnovatrail/spec/legalv2`: the types of the part's version 3, whose `in_force_since` is the day from which a version applies, which may be later than the day it was approved, and whose test vector of reading names the day it reads a part on, `today`, and gives the next versions, `next`, beside the current ones. A consumer of 0.16 that imports `legalv2` imports `legalv3` from 0.17 on.

From 0.37.0 on, `@altnovatrail/spec/legalv4` takes the place of `@altnovatrail/spec/legalv3`: the types of the part's version 4, whose version of a text may say what is new in it, `news`, and so asks anew those who accepted a version before, and whose version of a consent may name what of the learner's data it covers, `names`. A consumer of 0.36 that imports `legalv3` imports `legalv4` from 0.37 on.

From 0.14.0 on, it holds the types of the table of the age of digital consent too, `consent-age/consent-age.yaml`: for each country, by its code of ISO 3166-1 alpha-2, the age from which a learner gives consent themselves, from the day it applies, with the law and the provision that set it, a quote of the provision, its source and the date it was read ([the part's text](https://github.com/altnovatrail/spec/blob/main/consent-age/README.md)). `Country` is the 249 codes ISO 3166-1 assigns officially, which a screen may take as the countries it offers. They are generated from the part's schemas, `consent-age/schemas`, as the format's are.

From 0.14.0 on, it holds the types of the files of an export too: the file the owner of an account gets of a profile or of the whole account — its manifest, the account, a profile with every record of it and what a device holds of it ([the part's text](https://github.com/altnovatrail/spec/blob/main/export/README.md)). A field that holds the JSON of a message of protobuf, or a value of `<novatrail-canvas>`, is `unknown`. They are generated from the part's schemas, `export/schemas`, as the format's are.

From 0.17.0 on, `@altnovatrail/spec/exportv2` takes the place of `@altnovatrail/spec/exportv1`: the types of the part's version 2, whose profile carries its stored works, `works`, each with its history of writing, the contexts of its submissions and its picture, in place of `artefacts`. A consumer of 0.16 that imports `exportv1` imports `exportv2` from 0.17 on.

From 0.18.0 on, `@altnovatrail/spec/exportv3` takes the place of `@altnovatrail/spec/exportv2`: the types of the part's version 3, whose profile names its stored works without their bytes, `WorkInfo`, and each stored work is a file of its own beside the part of `api`, `Work`. A consumer of 0.17 that imports `exportv2` imports `exportv3` from 0.18 on.

From 0.19.0 on, `@altnovatrail/spec/exportv4` takes the place of `@altnovatrail/spec/exportv3`: the types of the part's version 4, which adds the pages from the learner's paper, each a file of its own, `Paper`, and to a profile its hint mode and its open attempts of tasks from paper, `PaperAttempt`, and to a record of the evidence log the ID of an adult's correction, `correction_id`. A consumer of 0.18 that imports `exportv3` imports `exportv4` from 0.19 on.

From 0.20.0 on, `@altnovatrail/spec/exportv5` takes the place of `@altnovatrail/spec/exportv4`: the types of the part's version 5, whose `PaperAttempt` no longer says where the key of each task came from, since a task from paper has no key, and whose verdict of a submission may be `so_far_correct`. A consumer of 0.19 that imports `exportv4` imports `exportv5` from 0.20 on.

From 0.22.0 on, `@altnovatrail/spec/exportv6` takes the place of `@altnovatrail/spec/exportv5`: the types of the part's version 6, whose connected module may name its task skill, `task_skill`, and whose choice may name the module it was among, `module_id`, and the reason code `lesson_chosen`.

From 0.23.0 on, `@altnovatrail/spec/exportv7` takes the place of `@altnovatrail/spec/exportv6`: the types of the part's version 7, whose profile lists its attempts of the tasks of modules on the sheet, `sheet_attempts`.

From 0.25.0 on, `@altnovatrail/spec/exportv8` takes the place of `@altnovatrail/spec/exportv7`: the types of the part's version 8, whose profile has its goal for the tutor, `goal`, of `GoalItem`, whose choice toward the goal names its item, `goal_item`, beside the reason code `to_goal`, and whose record of the evidence log may be a goal set, `goal_set_id`, with no `module_id` and no `package_digest`, which become optional.

From 0.27.0 on, `@altnovatrail/spec/exportv9` takes the place of `@altnovatrail/spec/exportv8`: the types of the part's version 9, whose profile may have its portrait's letter, `portrait_letter`, of `PortraitLetter`, whose report of a problem may be of the letter, with no `attempt_id`, which becomes optional, and whose `Device` has no `essays`.

From 0.28.0 on, `@altnovatrail/spec/exportv10` takes the place of `@altnovatrail/spec/exportv9`: the types of the part's version 10, whose profile's goal for the tutor, `goal`, is one area with its month, `set_at` and `until`, or absent, and whose profile lists the ends of its goal, `goal_ends`, of `GoalEnd`.

From 0.30.0 on, `@altnovatrail/spec/exportv11` takes the place of `@altnovatrail/spec/exportv10`: the types of the part's version 11, whose `GoalEnd` may have the reason `nothing_left`, no skill of the goal's area left for the engine.

From 0.31.0 on, `@altnovatrail/spec/exportv12` takes the place of `@altnovatrail/spec/exportv11`: the types of the part's version 12, whose `WorkKind` has no `essay`, which has no type `RubricSubmission`, whose `Attempt` has no `essay_submissions`, whose `PortraitLetter` has no `essay_count`, and whose report of a problem has no reply `essay_feedback`.

From 0.32.0 on, `@altnovatrail/spec/deploymentv2` takes the place of `@altnovatrail/spec/deploymentv1`: the types of the deployment configuration's version 2, whose `Deployment` has the field `widgets`, the origin of the widgets' domain, and whose `CaseRefusedBy` has the rules `deployment.widgets-origin`, `deployment.widgets-loopback` and `deployment.widgets-apart`.

From 0.35.0 on, `@altnovatrail/spec/exportv13` takes the place of `@altnovatrail/spec/exportv12`: the types of the part's version 13, whose `Consent` has no `request_code` and no `form`, and which has no type `ConsentForm`, since a parent's consent is given by the owner's mark.

From 0.37.0 on, `@altnovatrail/spec/exportv14` takes the place of `@altnovatrail/spec/exportv13`: the types of the part's version 14, whose `Profile` has `answer_by_tap`, whether its tasks with answer options are answered by a tap alone, and no `default_mode` nor `ask_before_showing`; whose `Account` and `Profile` have a `Deactivation`; whose `Attempt` has `grown_up_at` and `rungs_raised`, which `PaperAttempt` has too, and no `step_technique_ids`, `step_techniques_at` nor `solution_shown_at`; whose `Submission` has `text_language`; whose `ProblemReport` may be of `check`, the words of a Check; whose `TaskFrame` and `Task` have `instruction`; and whose `DeviceAttempt` has no `step_state`.

From 0.38.0 on, `@altnovatrail/spec/exportv15` takes the place of `@altnovatrail/spec/exportv14`: the types of the part's version 15, whose `Profile` has `stopped_tasks`, the stops of tasks, of `StoppedTask`; whose `Choice` and `StateEntry` have `stops`, the stops each was made by; whose `Attempt` and `SheetAttempt` may be closed `task_stopped`; and whose `ProblemReport` may be of a `task`, with its `module_version` and with no `words`, and of the kind `wrong_verdict`.

From 0.24.0 on, it holds the closed list of areas too, `@altnovatrail/spec/format/areas.json`: the JSON of the format's [`areas.yaml`](https://github.com/altnovatrail/spec/blob/main/format/areas.yaml), the title of each area in each language of the interface and the fallback area of each subject ([the format's text](https://github.com/altnovatrail/spec/blob/main/format/README.md)). An interface reads the titles from it; its type is `Areas` of `formatv0`, and an area's code is `Area`.

From 0.26.0 on, it holds the widget protocol too, under `@altnovatrail/spec/widget-protocol/`, as files of [the protocol's folder](https://github.com/altnovatrail/spec/tree/main/widget-protocol), byte for byte and at the same paths: its JSON Schemas, `widget-protocol/schemas/<file>.schema.json` — the envelope of JSON-RPC 2.0, the messages the widget and the host receive, what they share, a bundle's file and the list of withdrawn bundles —, and its conformance tests, `widget-protocol/conformance/host/<case>.json` and `widget-protocol/conformance/widget/<case>.json`, with the documents the host's cases open, `widget-protocol/conformance/documents/<name>.html`. A widget's shell and a host read the schemas as JSON, and their tests run the cases, with no file of `spec` beside them; no type is generated from them here.

From 0.31.0 on, it holds the test vectors of the reading of marks too, `@altnovatrail/spec/format/vectors/marks/<case>.json`: the JSON of the format's vectors `format/vectors/marks/`, each the words of a step's statement, the learner's strokes on them and the words they mark ([the format's text](https://github.com/altnovatrail/spec/blob/main/format/README.md)). A canvas's tests check its reading of marks against them; their type is `MarkVector` of `formatv0`.

From 0.31.0 on, it holds the closed list of icons too, `@altnovatrail/spec/format/icons.json`: the JSON of the format's [`icons.yaml`](https://github.com/altnovatrail/spec/blob/main/format/icons.yaml), how each glyph of a module's or a course's icon is drawn — SVG path data in a box of 24 by 24 — and the colours of each colour ([the format's text](https://github.com/altnovatrail/spec/blob/main/format/README.md)). An interface draws an icon from it; its type is `Icons` of `formatv0`, and the codes are `Glyph` and `Colour`.

From 0.33.0 on, it holds the test vectors of the check `marks` of a lesson's step and of taps too, `@altnovatrail/spec/format/vectors/checks/<case>.json` and `@altnovatrail/spec/format/vectors/taps/<case>.json`: the JSON of the format's vectors `format/vectors/checks/`, each a step's check, the marks that stay from earlier steps of its stage, the step's own marks and the outcome — the verdict, the words, the trap, the rings and the marks the program lays —, and `format/vectors/taps/`, each the parts of a step, its `tap_on` and where each tap lands, from 0.37.0 on with the `scale` of the paper on the screen ([the format's text](https://github.com/altnovatrail/spec/blob/main/format/README.md)). A canvas's tests check its judging of a step and its landing of a tap against them; their types are `CheckVector` and `TapVector` of `formatv0`.

From 0.36.0 on, it holds the titles of the anchor skills too, `@altnovatrail/spec/format/anchor-titles.json`: the JSON of the format's [`anchor-titles.yaml`](https://github.com/altnovatrail/spec/blob/main/format/anchor-titles.yaml), the title of each anchor skill of the shared taxonomy in each language of the interface ([the format's text](https://github.com/altnovatrail/spec/blob/main/format/README.md)). An interface shows an anchor skill's title in its own language from it; its type is `AnchorTitles` of `formatv0`.

From 0.37.0 on, it holds the test vectors of the generator too, `@altnovatrail/spec/format/vectors/random/<case>.json`, with their schema, `@altnovatrail/spec/format/schemas/random-vector.schema.json`: the JSON of the format's vectors `format/vectors/random/`, each the seed and the names of a place of randomness, the state they derive and the values of the draws on its stream, an integer of 64 bits a string of decimal digits ([the format's text](https://github.com/altnovatrail/spec/blob/main/format/README.md)). Code that draws a place's numbers checks its generator against them; their type is `RandomVector` of `formatv0`.

The types are declarations alone, with no code to run, so import them with `import type`; the JSON of the areas, of the icons, of the titles of the anchor skills, of the vectors and of their schema is data, which a module imports with `with { type: "json" }` or reads as a file:

```ts
import type { Manifest, Task } from "@altnovatrail/spec/formatv0";
import type * as open from "@altnovatrail/spec/formatv0/open";

function show(task: open.Task, manifest: open.Manifest) {
  // …
}
```

- **`@altnovatrail/spec/formatv0`** holds the types of the format's major version 0. There is a type for:
  - each schema and each of its `$defs`;
  - each object without a name of its own;
  - each enumeration of a field.

  A field the object always holds is required, and any other is optional. That includes each field that only some branches of a schema give.
- **`@altnovatrail/spec/formatv0/open`** holds the open view of each part, which is what the learner's app gets ([the format's text](https://github.com/altnovatrail/spec/blob/main/format/README.md)). Each type keeps its name from `formatv0` and only the fields marked `x-open`, so an open view has no check, no template and no solver.
- **`@altnovatrail/spec/admissionv0`** holds the types of the admission table's major version 0: the table, with its providers, deployment facts, rules of capabilities and cells, and the test vectors of the admission function's answers.
- **`@altnovatrail/spec/deploymentv2`** holds the types of the deployment configuration's version 2: the file, `Deployment`, and the test vectors of reading it, `ReadingVector`, whose file is any JSON value, `unknown`. A type gives the shape alone: a reader checks the file against its schema and then against the rules of reading of the format's text.
- **`@altnovatrail/spec/legalv4`** holds the types of version 4 of the legal texts: the passport, `Legal`, with each `Text` and its `TextVersion` with its `translations`, its `news` and its `names`, each `Set` and its `SetVersion`, and the test vectors of reading the part, `ReadingVector`, whose passport is any JSON value, `unknown`. A type gives the shape alone: a reader checks the passport against its schema and then the part against the rules of reading of the part's text.
- **`@altnovatrail/spec/consentagev1`** holds the types of version 1 of the table of the age of digital consent: the table, `ConsentAge`, with each country's `Entry`, the `Country` codes, and the test vectors of reading the table, `ReadingVector`, whose table is any JSON value, `unknown`, and of the category, `CategoryVector`. A type gives the shape alone: a reader checks the table against its schema and then against the rules of reading of the part's text, and computes a learner's category as the part's text says.
- **`@altnovatrail/spec/exportv15`** holds the types of version 15 of the format of the export: `Manifest`, `Account`, `Profile` with its `Goal`, `GoalItem`, `GoalEnd`, `PortraitLetter`, `Attempt`, `PaperAttempt`, `SheetAttempt`, `StoppedTask`, `Submission`, `Choice`, `EvidenceEntry`, `StateEntry` and `WorkInfo`, `Device`, `Work`, `Paper` with its `TaskFrame` and `Task`, `Image`, and the test vectors of reading an export, `ReadingVector`. A type gives the shape alone: a reader checks each file against its schema and then the export against the rules of reading of the part's text.
- **`@altnovatrail/spec/canvas`** holds the types of `<novatrail-canvas>`:
  - `CanvasElement`, which describes the element's properties `tool`, `task`, `paper`, `tracing`, `workedExample`, `demoState`, `manifest`, `media`, `history`, `marks` and `filled` and its methods `exportWork()` and `exportPicture()`, the PNG of the work that the app stores;
  - `Media`, the function by which the consumer gives the files of the pictures: the canvas goes to no network;
  - the events `toolchange`, `historychange`, `demochange` and `tracingchange`, with `CanvasEventMap` naming them;
  - the state of a worked example's demo, `DemoState`;
  - a task from the learner's paper, `PaperTask`, and where its tracing paper lies, `TracingState`;
  - the history of writing;
  - the work for checking, with the context of its submission;
  - the tutor's marks of a submission, `Marks`, `Mark` — a frame, `FrameMark`, the line marker of the first mistake, `LineMarkerMark`, whose press is the event `markpress`, or a verdict, `VerdictMark` — and `Anchor`: their kind and place come from the contract between the app and the platform's API, the message `Mark` of `novatrail.api.v1` in the npm package `@altnovatrail/contracts`, and their name from the app.

  Its unions are exact: an event of the history is told by its `kind`, and the work of a sheet or of a task from paper by its keys: `statement` a task from paper, `png` without it a sheet. The declarations need the DOM's types, so the consumer's `lib` must include `dom`. The package registers nothing. The canvas's own package puts the element in `HTMLElementTagNameMap` and its events in `GlobalEventHandlersEventMap`.

A type gives the shape of a value and nothing more: the schemas decide what is valid. Code that reads a value from elsewhere checks it against its schema first.

The package is read through its `exports`, under `"moduleResolution": "nodenext"`, `"node16"` or `"bundler"`.

## Versions

The package's version is the tag of the release of `altnovatrail/spec` it comes from, without its `v`: 0.4.0 is `v0.4.0`. Every release from the line 0.4 on carries one, even when the types have not changed. Take it at an exact version, the same tag as any submodule or Go module of `spec` you hold, and move all of them together.

## Checking the archive

The archive in npm is the file `altnovatrail-spec-<version>.tgz` of that release, which the release signs with cosign and whose attestation names it. A NovaTrail repository lets the package into its code only once spec's `release-verify-npm` has accepted its lock file, in CI of the pull request that changes it. It runs from the repository's `spec` submodule:

```sh
just -f spec/justfile release-verify-npm package-lock.json
```

For each package of `@altnovatrail` in the lock file, it downloads the archive from the registry and checks it against Sigstore's trust root and the cosign bundle of the release file of the same name. This package's must be signed by spec's own `.github/workflows/release.yml` on `main`, in `altnovatrail/spec`. Its certificate names the tip of `main` as the signing run began, so the archive is tied to its tag by the version its `package.json` holds. Last, the lock file's `integrity` must be the hash of the bytes so checked. A single archive, with its bundle beside it, is checked by `just -f spec/justfile release-verify spec v0.6.2 altnovatrail-spec-0.6.2.tgz`.

The release's attestation ties the archive to the release, not to a commit, and `gh release verify-asset` checks it apart:

```sh
npm pack @altnovatrail/spec@0.6.2
gh release verify-asset v0.6.2 altnovatrail-spec-0.6.2.tgz -R altnovatrail/spec
```

The release publishes that file to npm itself, by trusted publishing, and npm gives each version it publishes that way a provenance attestation. The provenance names `.github/workflows/release.yml` of `altnovatrail/spec` and the commit of the run that published it, which is the tip of `main` when the run began rather than always the commit the release was cut from. 0.4.0 was published by hand and has no provenance. Not every release of the line has a version in npm, so take a tag whose version is there.
