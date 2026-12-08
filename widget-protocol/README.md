# The NovaTrail widget protocol

## 1. About the protocol

- A module's widget is a document of HTML that runs in an iframe of the learner's app, a widget kind's bundle: the cells of a sheet folded and painted, a die rolled on a path, balances. The widget protocol is all it shares with the page that holds it, the host: how the two connect, the messages they exchange, what the host knows of a bundle before it loads it, how a bundle is withdrawn, and the tests a host and a widget pass to conform.
- The host is the widget host of `canvas` in the learner's app, the test host of `widgets`, and any host a third party writes. The widget is a bundle of `widgets`, built on its shell, or a third party's.
- The protocol carries no verdict. The widget reports its state; whether the learner's answer is correct is decided by the module's check, on the server, from the state the widget reported. A step of a lesson's walkthrough is judged on the device, and gives no evidence of the learner's mastery. What a kind's scene, state and moves hold is the kind's own schema, in `widgets`, which this protocol does not read.
- The protocol is normative: what a side MUST send, take and do is said by the schemas, this text and the conformance tests. The examples show the schemas and test them, and add no rules. The key words MUST, MUST NOT, SHOULD and MAY are those of [RFC 2119](https://www.rfc-editor.org/rfc/rfc2119) where they are in capitals.

## 2. Versions

- The protocol has a version of its own, MAJOR.MINOR, written once, in `VERSION`. It is neither a tag of `spec` nor the module format's version. A change that gives it a new version also starts a new line of `spec`'s releases, so within one line the protocol is the same.
- The protocol starts at 1.0. Its major version 0 was the draft in which `widgets` built its first shell; no side of this protocol takes a version of major 0.
- A minor version only adds: a new message, a new optional parameter of a message, a new value of a list. A major version is everything else: a message, a parameter or a value removed or renamed, a parameter made required, something valid made invalid, or another meaning of what a side sends.
- A bundle speaks one version, which its bundle's file names (section 11). A host of version M.n loads a bundle of version M.m with m at most n, and no other: not one of another major version, and not one of a higher minor version, whose messages it might not read. It speaks to the bundle in the bundle's version: it sends no message, parameter or value that version does not have, and names that version in `init`.
- A widget takes `init` of its own version alone. It reads the version in `init`'s params before the rest of them, since a host of another version may send what the widget's schema refuses, and answers a version of the right form that is not its own with the error `-32001`, its own version in the error's `data`, never with a guess at the scene.
- Editorial changes give no new version: descriptions, examples, the words of this text that keep its rules, and a case of the conformance tests that holds what the text already says. The tag of `spec` names such a revision.
- A version number never goes back and is never reused: undoing a change is a new version too.
- Version 1.1 adds the schema of a kind's handles file, `handles.schema.json` (section 8), and changes no message: a bundle of 1.0 and one of 1.1 speak the same.
- Version 1.2 adds a part's optional `outline` and changes nothing else: a host of 1.2 reads a part without an outline by its box, as before.

## 3. Files

| Path | What it holds |
|---|---|
| `VERSION` | The protocol's version, MAJOR.MINOR and a newline. |
| `schemas/envelope.schema.json` | Any message as an envelope of JSON-RPC 2.0, before its method or its answer is read. |
| `schemas/common.schema.json` | What the messages share: the versions, the seed, the mode, the settings, names, codes, parts and sizes. |
| `schemas/to-widget.schema.json` | Every message the widget receives. |
| `schemas/to-host.schema.json` | Every message the host receives. |
| `schemas/bundle.schema.json` | A bundle's file, `<kind>.bundle.json` (section 11). |
| `schemas/handles.schema.json` | A kind's handles file, `<kind>.handles.json` (section 8). |
| `schemas/withdrawn-bundles.schema.json` | The list of withdrawn bundles, `withdrawn-bundles.json` (section 12). |
| `schemas/conformance-case.schema.json` | A case of the conformance tests (section 13). |
| `examples/<schema>/valid/<case>.yaml`, `examples/<schema>/invalid/<case>.yaml` | Values each schema takes and refuses. An example of a message is named by the definition of its message under `$defs`, in kebab-case, then a number: `init-request-2.yaml`. |
| `conformance/host/<case>.json`, `conformance/widget/<case>.json` | The conformance tests of each side. |
| `conformance/documents/<name>.html` | The documents that the host's cases open instead of a bundle. |

- The schemas are JSON Schema 2020-12 by the conventions of the module format's schemas, in [the format's text](../format/README.md): its keywords, its closed objects, its references and its patterns. Each `$id` is `https://altnovatrail.github.io/spec/widget-protocol/`, then the version in `VERSION`, a slash and the file name. A message is a definition under `$defs`, and the root of `to-widget.schema.json` and of `to-host.schema.json` takes one of them; its fields are the schema's alone, and no text repeats them. `handles.schema.json` names a handle's fields as the Model Context Protocol names a tool's, `inputSchema` in camelCase.
- An example is YAML, read by the YAML rules of the module format; the messages in it are written in JSON's syntax, which YAML reads as it is. A case is JSON, which the same rules read, so that a runner needs no reader of YAML. An invalid example's first line names the error a validator gives, `# error: <keyword> at <JSON Pointer>`, as the format's invalid examples do.
- The npm package of `spec`'s types, `@altnovatrail/spec`, carries the schemas, the cases as JSON and the documents, under `widget-protocol/`, for a host's or a widget's tests that run without `spec`'s files.

## 4. The channel

- **The iframe.** The host sets the iframe's `src` and its `sandbox`, `allow-scripts` without `allow-same-origin`, before it puts the iframe into the page, and serves the bundle from the widgets' domain, a registrable domain of its own. Without `allow-same-origin` the widget's origin is opaque, serialized as `"null"`, so a message's origin tells nothing: the channel, not the origin, says who speaks.
- **`connect`.** At the `load` of the widget's own document the host posts the widget's window one message, `{"jsonrpc": "2.0", "method": "connect"}`, with one port of a `MessageChannel` in its transfer list. Every other message, both ways, goes over that port.
  - The widget adds its window's `message` listener in the first script its document runs, before anything that waits, since a message to a window with no listener yet is lost and `connect` comes once.
  - The widget takes `connect` only from its parent, `event.source` its window's `parent`, and only the first port of the first `connect`. Then it takes nothing more from its window: another frame of the page, a second widget among them, can post to it too.
- **The widget never navigates**: no links, no forms, no `location`. The host takes every `load` of the iframe after the one of the widget's own document for the widget gone: it closes the port, shows the widget's panel as failed and posts nothing to the document that came. A document the widget navigated to never got the port.
- **The host's page** lets an iframe load from the widgets' domain alone, by its Content Security Policy's `frame-src`, so that a widget that navigates anyway carries nothing out in a URL: the engine refuses the navigation before any request leaves. Chromium and WebKit then load an error document into the iframe, which fires `load`; Firefox leaves the widget's document in place and fires none, so a host learns of it there only by the widget's silence (section 10).

## 5. Messages

- Messages are objects of [JSON-RPC 2.0](https://www.jsonrpc.org/specification), posted as they are, with `"jsonrpc": "2.0"` in each: a request, which the other side answers with a response of its ID; a notification, which nobody answers; a response with its `result`, or with an `error` of an integer `code`. Parameters are given by name, never by position. The host alone sends requests, and chooses their IDs.
- **From the host to the widget:** `connect` on the widget's window (section 4); then over the port the request `init`, what the widget shows and how; the notifications `mode`, child or grown-up mode as the grown-ups' PIN opens or closes it, `settings`, a new language, theme or reduced motion, and `view`, the step of a lesson's walkthrough to lay; and the request `call`, one call of a handle from the tutor's reply or a lesson's data (section 8).
- **From the widget to the host**, over the port: the answer to `init`, `ready`, once the widget's first frame is drawn; the answers to `call`, `done`, `refused` with its reason or `stale`; an error; and the notifications `state`, `parts`, `size` and `failed`, each with the state's version.
- **The errors** are JSON-RPC's own and one of the protocol's: `-32600`, the message is no request the widget can take — unreadable, or out of its order, as a second `init` or a `call` before `init`; `-32601`, no such method; `-32602`, the params fail the method's schema, or the scene, the lesson's segment or the state to go on from fail the kind's rules; `-32603`, an error inside the widget, or any request to a widget that has failed; `-32001`, a protocol version the widget does not take, its own in `data`. An error's `message` is for the author of a widget or a host, never shown to a learner.

## 6. Reading a message

- **The widget** reads one message at a time, in the order they come, `init` holding the next until the first frame is drawn: JSON first — plain objects and arrays, finite numbers, strings, booleans and null, 64 levels deep at most —, then the envelope, then the definition of its method.
  - A message that is no JSON or fails the envelope is answered `-32600` where it could be a request — it has an ID and no `result` or `error` —, with its ID where that can be read and `null` where not; otherwise it is dropped.
  - A response is dropped: the widget sends no request. A request of no method it has is `-32601`; one whose params fail, `-32602`. A notification of no method, or one that fails, is dropped, a `connect` over the port among them. Notifications before `ready` are dropped.
  - A second `init`, or a `call` before `init`, is `-32600`. A kind's code that throws before the first frame is drawn is `-32603`, after which the widget has failed.
  - Nothing the host sends makes the widget throw. A widget that failed answers each request still, `-32603`, so that no host waits on one, and drops the rest.
- **The host** checks every message the widget sends against the envelope and the schema of the messages it receives, and holds it to the order of this protocol: `ready` or an error answers `init`; `done`, `refused`, `stale` or an error answers `call`; nothing comes before `ready`. A message that fails, or an answer to no request, fails the widget (section 10): the widget is code under review, and a host that read past a broken message could take a state the check cannot read for the learner's work.

## 7. The state

- **The version of the state** is a whole number: 0 for the scene as given — in a lesson's segment, as its first step's view lays it —, or the version `init` brought back. It grows by one with each change of the state that a check may read — a learner's move, an undo, a reset, a handle that changes the state, a walkthrough's view that lays another scene or position —, when the move is taken, before its animation ends. The camera, a highlight or another showing of a handle of class `show`, a mark of the host over the widget and an animation leave it alone.
- **`state`** carries the new version, one more than the last, the whole state, and the one event of the change that made it: a move, the learner's or the tutor's; an undo or a reset, the learner's or the tutor's; or the walkthrough's view laid, with the fork's option it played. The state is whole at each version and enough to go on from: `init` may bring it back. The events hold no time by a clock, no free text and no strokes, and the widget holds no other data of the learner.
- **Parts and marks.** The widget sends its parts after each `state`, and again once its layout settles after the camera turns or the widget is resized; while they move it says so, and the host hides its marks over them. A part has an ID that the kind derives from the scene and the state alone, a label, a box in the widget's CSS pixels and `changed`, the version at which it last changed. A part whose box is too coarse — one the kind draws in depth, a tower behind a taller one or a cube of a building, whose box overlaps its neighbours', or a piece of a figure that is no rectangle — also has `outline`, one polygon or more within its box, each of an area above 0 and overlapping none of the others — the faces in sight of a part in depth —; a host then reads a mark against the outline, not the box, by the module format's reading of marks: the part's middle is the centroid of its polygons, and a point lies on the part when it lies within one of them, or within the reading's slack of their sides. A mark of the host, or a showing by a handle, made for version v holds on to its part while the part's `changed` is at most v.
- **`size`** names the size the widget wants, its proportions or its height at a width; the host sizes the iframe by it, and the widget then sends its parts where the new layout lays them.
- **Settings.** `settings` changes the language, the theme or reduced motion; with reduced motion on, the widget lays each change without its animation. A part's label follows the language, so the widget sends its parts again after `settings`.

## 8. Calls

- **A kind's handles** come from its handles file, `<kind>.handles.json`, valid against `schemas/handles.schema.json`, which the module package carries beside the kind's bundle: the shell's handles and the kind's own, each a tool of the Model Context Protocol — its name, its description for the model and the JSON Schema of its arguments — with its class, `show`, `rewind` or `solve`. A call comes from the tutor's reply, or from a lesson's data, as a hint that shows a part.
- A tutor's reply carries the words and a batch of calls of the widget's handles. The host sends a batch's calls in order, each a `call` with the handle's name, its arguments, the state's version the reply answers and the reply's batch, a number the host gives each reply and never twice to one widget, and stops at the first that is not done.
- The calls of one batch run in order, each on the version the one before left, and are one step of the widget's undo. A call of class `rewind` or `solve` is stale once the state has left the reply's version by anything but the calls of its own batch before it; a call of any class is stale where the widget never reached that version, and so is a call of a batch that a later batch has closed.
- `done` names the version the call left — one more for each change it made, each sent as a `state` of its own, marked the tutor's, before the answer — and what the handle gives back, which the host keeps in its log of calls and sends no model. `refused` names the version, unchanged, and why: a code of the shell or of the kind; nothing of a refused call stays. `stale` names the version now.
- Which handles a kind has is its handles file; which mode allows which class is the platform's, not this protocol's: `call` is only their envelope.

## 9. A lesson's segment

- `init` carries either a scene — a task's, a worked example's or an explanation's — or a lesson's segment `interactive`: its scenes by their names and the view of each step of its walkthrough, in order, with no text of the lesson.
- `view` names the step whose view the widget lays, and, at a fork of moves, the option the learner picked, whose move the widget plays from the step's position. A view that lays another scene or position is a change of the state, with the walkthrough's event.
- To go on with a segment, `init` brings back the state, its version and the step's view the state stands on: reset lays that view again, and an undo reaches no further back. The widget refuses a segment's state brought back without its view, and a scene's with one.

## 10. Loading and failure

- Until `ready`, the host shows the widget's panel as a skeleton, never a blank or a spinner. The widget answers `init` once its first frame is drawn.
- **The time for `ready`.** The host fails a widget that has not answered `init` with `ready` within a time of its own, counted from when the iframe went into the page, though the widget took the port: in Firefox a widget that navigated outside the widgets' domain gives no `load`, and its silence is all the host learns. The time is at least five seconds.
- **`failed`.** A widget that cannot go on sends `failed` with its code and the state's version: the code `kind-error` where the kind's rules, drawing or a handle threw, or one of the widget's own.
- **The host fails a widget** at `failed`, at a later `load` of the iframe, at a message that fails its schema or its order, and when the time for `ready` has passed. It closes the port and shows the widget's panel as failed, never a blank.
- **Closing at once.** A widget whose bundle is withdrawn while it runs is closed at once: the host closes the port, takes the iframe out of the page and shows a neutral phrase in its panel, sending the widget nothing — harmful code cannot be trusted to stop itself. No message tells a widget that it is withdrawn.

## 11. The bundle and its Content Security Policy

- **A bundle** is one file of HTML, `<kind>.html`: the widget's whole document, with its one script and its one look inline in a `script` element and a `style` element, and a skeleton. It loads nothing: no other script, style, image, font or frame, no request.
- **Its policy.** The widgets' domain serves a bundle with this header, and with nothing looser:

  ```
  Content-Security-Policy: default-src 'none'; script-src 'sha256-<script>'; style-src 'sha256-<style>'; base-uri 'none'; form-action 'none'
  ```

  where `<script>` and `<style>` are the base64 of the SHA-256 of the texts of its `script` and `style` elements, as [CSP Level 3](https://www.w3.org/TR/CSP3/) names a hash source. The policy lets its own script and look run, and nothing load.
- **The bundle's file.** Beside each bundle, the same release of `widgets` carries `<kind>.bundle.json`, valid against `schemas/bundle.schema.json`, signed with the release's other files: the kind, the version of its scene schema, the protocol version the bundle speaks, the bundle's digest, and the two hash sources of its policy. A module package that pins the bundle pins its file beside it, so that a host reads the bundle's protocol version (section 2) and the widgets' domain its policy from what the module's signed chain of digests holds, and no host parses HTML.
- A widgets' domain that is a plain static host, which sets its headers by a list it is given, takes the list from the bundles' files. A host that computes the two digests from the pinned bundle itself — its one `script` and one `style` — MUST reach the same, and is no conforming way to learn them where the file is to hand.

## 12. Withdrawn bundles

- A bundle found harmful is withdrawn by a release of `widgets`, which cannot change a release before it. Each release of `widgets` carries `withdrawn-bundles.json`, valid against `schemas/withdrawn-bundles.schema.json` and signed with its other files: for each withdrawn bundle its kind, the version of its scene schema, its digest and the reason.
- **The reasons** are the module index's reasons of withdrawal: `dangerous_bundle`, the kind's code harms the device or the learner while the verdicts beside it stand — it hangs the device or exhausts its memory, it flashes, it tries to carry data out, or its rules mislead where no verdict reads them —; `wrong_key`, the kind's rules or solver led to wrong verdicts; `answer_leak`, it shows a solution where child mode forbids it; `unsuitable_content`, its drawings or animations do not suit the learners it may reach.
- **The list is cumulative.** A release builds it from the list of the release before it, read only once `release-verify` of `spec` has accepted it: every entry kept as it was and in its place, this release's own withdrawals last, each digest named once. A release whose previous list cannot be read fails, and the first release is told it has none. A withdrawal names a bundle that a release of `widgets` published, the releasing one among them, and is never undone: the fix is a new version of the kind.
- A host loads no bundle the list names. The build of the module index carries each withdrawal to every version of a module whose package pins the bundle, so that the platform's one path of a withdrawal, the mark in the module index, reaches the learner; the module format names the bundles a package pins, with its bundle's file and its handles file, the reason among its reasons of withdrawal and the rule of that build, from its version 0.7.

## 13. Conformance tests

- A host conforms when it passes every case of `conformance/host/`, and a widget every case of `conformance/widget/`, in Chromium, WebKit and Firefox. Each side's implementations run them in their own CI: each kind of `widgets` through its test host, the test host itself, and the widget host of `canvas`. A case's `must` is normative; how a runner observes it is the runner's.
- **The host's cases** each name a document of `conformance/documents/` that the host opens instead of a bundle, at the widgets' origin, under a policy that names the document's one script, as a bundle's: one that takes the port and never answers; one that answers two seconds late; one that answers with a ready the schema refuses; one that navigates within the widgets' domain, to `landing.html` beside it, and one outside it; and one that posts over its port and to the host's window without end, closed at once. A document holds at most one `script` element and loads nothing.
- **The widget's cases** are steps that a runner in the host's stead posts to a widget of the kind under test, from its parent or from a neighbour, a second frame of the same page, and every answer the widget gives: a step marked `scene` is an `init` into whose params the runner puts the kind's scene, which only the kind knows. As a host speaks to a bundle in the bundle's version, the runner puts the bundle's own version, which its bundle's file names, into such an `init` where `protocol` names the bundle's major version and a minor version no higher than the bundle's; it posts an `init` of another major version or of the draft as the case writes it, and runs no case of a later minor version than the bundle's, whose messages the bundle may not know. So a case written at an earlier minor version holds a widget of a later one, and a minor version that changes no message changes no case. They hold the reading of section 6 and the channel of section 4: an `init` of another version or of the draft, a second `init`, a `call` before `init`, a method the widget has not, params that fail, what fails the envelope, notifications dropped, a neighbour's `connect` before the host's, a second port in the host's `connect`, a second `connect` and a request posted to the widget's window.
- Besides its cases, a widget's every message holds to the schemas and to this text: `ready` sets the first version and nothing comes before it, each `state` the next version, every other message names the version now, no part changed at a version later than its message's, every polygon of a part's outline within its box, of an area above 0 and overlapping no other, and every request is answered while the host keeps the widget. A runner checks these on every message of every case and of a kind's own tests.
