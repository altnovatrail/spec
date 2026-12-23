// Written by hand, not generated: tools/types writes the folders of the module format's types
// beside this one, and leaves it as it is.

/**
 * The types of the element `<novatrail-canvas>`: the contract of canvas and app. The element
 * takes a task and its module's manifest, the files of its pictures and the learner's history of
 * writing, by properties; it gives the work for checking and the work's picture by its methods, and
 * tells what the learner did by events. In place of a task it may show a lesson's worked example,
 * whose demo the learner opens part by part with its buttons, and how far they have gone is a
 * property and an event too. In place of either it may show a task from the learner's paper: the
 * task's crop over a sheet as tracing paper, which the learner moves, hides and writes on, and where
 * the tracing paper lies and the grid the learner chose for the sheet are properties and events as
 * well. On the tracing paper of a task of a module, or of a step of a lesson, it may host a module's
 * widget, by the widget protocol: in one panel under the paper's picture, its state told by an
 * event, its handles called by a method. On a step of a lesson it reads the learner's strokes as
 * marks on the places — the words of the step's statement and the widget's parts — and judges them
 * by the step's check marks, at once and on the device. The types of the
 * task, of the worked example and of the manifest are the module format's open views,
 * formatv0/open.
 *
 * It takes the tutor's marks of a submission too, by a property, with the submission's context:
 * their kind and their place come from the contract between app and api, novatrail.api.v1, whose
 * message `Mark` these types are checked against, and their names from app (`contracts/README.md`).
 * The element's members beyond this contract — its commands undo(), redo() and clear(),
 * which its own buttons call — and its place in the DOM's maps of tags and events are canvas's:
 * its package registers the element. The declarations take the DOM's
 * types: Blob, CustomEvent and HTMLElement.
 *
 * @packageDocumentation
 */

import type * as open from "../formatv0/open/index.js";

/**
 * What a press of the primary button does on the sheet: the pen writes, the eraser erases, Select
 * draws a lasso or a rectangle round strokes to move, copy or delete them, the hand moves the sheet
 * and writes nothing. Select and the hand are the element's own on every sheet the learner writes
 * on; a task without the eraser has the pen, Select and the hand.
 */
export type Tool = "pen" | "eraser" | "select" | "hand";

/** What a `toolchange` tells: the tool the learner chose with the element's own buttons. */
export interface ToolChange {
  readonly tool: Tool;
}

/**
 * The event the element sends from its host, bubbling and composed, when the learner changes the
 * tool with its buttons — not when the consumer sets `tool`, nor when a new task puts the pen back.
 * Its detail is frozen.
 */
export type ToolChangeEvent = CustomEvent<ToolChange>;

/**
 * How far the learner has gone through a worked example's demo: how many of its parts are open,
 * from the first, and whether the whole demo is hidden. Every demo starts at
 * `{ opened: 0, hidden: false }`.
 */
export interface DemoState {
  /** How many parts of the demo are open, from the first: from 0 to all of them. */
  readonly opened: number;
  /** Whether the whole demo is hidden: its open parts stay open, out of sight. */
  readonly hidden: boolean;
}

/**
 * The event the element sends from its host, bubbling and composed, when the learner opens the
 * next part of the demo, or hides or shows the whole demo, with its buttons — not when the consumer
 * sets `demoState`, nor when a new worked example starts its demo at the beginning. Its detail is
 * the new state, frozen.
 */
export type DemoChangeEvent = CustomEvent<DemoState>;

/**
 * A task from the learner's paper: the task's crop, which app cut on the device
 * from the photo of the page by its task frame. The element lays it over a sheet as tracing paper,
 * in place of a task's statement and template; the sheet's grid is the learner's, `PaperGrid`. It
 * has no answer slot of the format: its one slot is the whole work, at the place 1, 1. The tools
 * are the pen, the eraser and the hand.
 */
export interface PaperTask {
  /**
   * The task's picture, a JPEG or a PNG, without the learner's strokes: the crop app cut of the
   * photo; for a task of a module, the module's statement that app drew as text on white, with
   * the task's picture under it; or, for a step of a lesson, the step's statement and its
   * instruction that app drew so, its words where `words` says, a picture of the same size for
   * every step of a stage, so that the widget's panel under it does not move from step to step.
   */
  readonly statement: Blob;
  /**
   * Where the picture comes from: "photo", as it is when absent; "module"; or "lesson", a step of an
   * interactive segment of a lesson. A task of a module shows the sign "Task of the module" above
   * the paper; a step of a lesson shows no sign. Neither offers "Recognise", whatever `reading`
   * holds: its statement is the module's text already. Their tracing paper is opaque, white over the
   * sheet's grid; a photo's lets the grid show through. A step's new picture, of another step of the
   * lesson, keeps the paper where it lies, at its scale, with the strokes on it, as a stage keeps the
   * learner's marks from step to step; another task's picture lays it at the start again. A new
   * stage or lesson is a step too: the consumer that would not carry the marks over gives a history
   * without them. Any other value is a TypeError.
   */
  readonly source?: "photo" | "module" | "lesson";
  /**
   * Of a step of a lesson: the words of its statement that are places, each its ID and its box in
   * the picture's pixels, as app drew them — a word or a phrase that the learner may mark with any
   * stroke, read as the module format reads a word; canvas lays the marker under a word as soon as a
   * stroke marks it, before the step is checked, and keeps it there for a word a `keep` of the
   * history holds. Each ID once, by the format's pattern of a place's ID,
   * each box at x and y of 0 or more, of a width and a height above 0, within the picture as app
   * drew it. Absent is none. Words on another paper, an ID twice or not by the pattern, or a box
   * that is not such a one, are a TypeError.
   */
  readonly words?: readonly StatementWord[];
  /**
   * The options of the answer of a task of a module, their texts in the order the consumer gives;
   * absent for a task with none. The element keeps them behind one round button with an icon
   * alone, "Answer options", at the paper's bottom right, and draws them once the learner taps it:
   * chips on a band across the paper's bottom, each no smaller than 44 × 44 CSS px on the screen as
   * they open, at the sheet's own zoom, within the band's width, a part of it that moves, scales and
   * hides with it, and the learner still writes on the
   * tracing paper and the sheet beside them. Each new `paper` of another `statement` shuts them
   * behind the button again; one of the same `statement` with other options — the options left of
   * the last answer, in the order the consumer gives — keeps them open, with no option chosen and
   * none judged. A tap tells an `optiontap`; which option is chosen is the consumer's, `chosen`,
   * what each came to, `optionVerdicts`, and how the band stands on the last answer,
   * `optionTries`. Options on a task whose `source` is not "module", or a list of fewer than two,
   * or a text empty or of white space alone, are a TypeError.
   */
  readonly options?: readonly string[];
  /**
   * Whether the options stand open as the paper comes, with no button to open them, for a learner
   * who answers by a tap alone; absent is `false`, and they wait behind their button. `true` on a
   * paper of the same `statement` opens them, and `false` on it shuts none that are open. Given
   * without options, or not a boolean, it is a TypeError.
   */
  readonly optionsOpen?: boolean;
  /**
   * The area of the learner's goal that the engine chose a task of a module toward, as the consumer
   * words it in the element's language: "To the goal · Logic and reasoning"; absent for a task chosen
   * toward none. The element draws it on the sign after the sign's words and a "·", in `#0058B8`,
   * the sign one line no wider than the paper — or than its own words, where the paper is
   * narrower —, the goal's words alone cut short with "…" where they would be; the paper's grip,
   * which a screen reader reaches, is described by them. A paper of the same `statement` with another goal, as
   * the consumer gives once the goal changes while the task is open, changes the sign alone. A goal
   * on a task whose `source` is not "module", or one that is not a string, or empty or of white
   * space alone, is a TypeError.
   */
  readonly goal?: string;
}

/** A rectangle in a picture's pixels, from its top left corner. */
export interface PictureBox {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}

/** A word of a step's statement on its picture: its place's ID and its box. */
export interface StatementWord {
  readonly id: string;
  readonly box: PictureBox;
}

/**
 * What `checkMarks` gives: "empty", no mark of the step's own — no word that a stroke on the tracing
 * paper marks, and no mark its tap put since the last `keep` —, so nothing to judge, whatever marks
 * of earlier steps stand; "right",
 * every place named holds its mark and no other; or "not_yet", with the words of the step's first
 * entry of `wrong` that matches a wrong place, or its `otherwise`, and whether that entry is the
 * step's trap. Frozen.
 */
export type MarksVerdict =
  | { readonly verdict: "empty" }
  | { readonly verdict: "right" }
  | { readonly verdict: "not_yet"; readonly text: string; readonly trap: boolean };

/** What an option of `PaperTask.options` came to: the program's verdict on it as the answer. */
export type OptionVerdict = "correct" | "not_yet";

/**
 * How the band of a task's options stands on its last answer, as the consumer gives it from the
 * answer of its check. Frozen.
 */
export interface OptionTries {
  /**
   * "last": one answer is left — the band `#EEF4FF` under its top edge `#CFE0FA`, each option not
   * judged white in a ring of the accent, inset 1.5 px, its text `#0058B8`, every one taking a tap;
   * "spent": none is left — the band grey `#F5F5F7`, every option faded to 0.4, the one judged
   * "not_yet" orange and struck out, and none takes a tap.
   */
  readonly state: "last" | "spent";
  /**
   * How many answers the task had, a pip for each above the chips: 2, or 1 where the first wrong
   * option ended a choice of two. On "last" the pip used is orange `#FF9500` and the one left a
   * ring of the accent; on "spent" every pip is `#C7C7CC`.
   */
  readonly tries: 1 | 2;
  /**
   * The words beside the pips, as the consumer words them in its language: "One more try — the
   * last one" on "last", "No tries left" on "spent". `#0058B8` on "last" and `#636366` on
   * "spent", 600, at 14/17 of the chips' letters; the paper grows by their line, and a screen
   * reader reads them, not the pips.
   */
  readonly line: string;
}

/** What an `optiontap` tells: the option the learner tapped, by its index in `PaperTask.options`. */
export interface OptionTap {
  readonly option: number;
}

/** What a `markpress` tells: the line marker pressed and where it stands on the screen. */
export interface MarkPress {
  /** The marker's index in the `marks` of the `Marks` given. */
  readonly mark: number;
  /**
   * The marker's rectangle in CSS pixels of the viewport, from its top left corner, as it stands
   * when pressed: app places the pop-over of the rung's words at it.
   */
  readonly rect: PictureBox;
}

/**
 * The event the element sends from its host, bubbling and composed, when the learner presses a
 * line marker — a tap of the pen that stays within 10 CSS px, or Enter or Space on it under any
 * tool. The element opens nothing and writes no stroke: app opens the pop-over at `rect`, or closes
 * it when open, and keeps it by the marker as the sheet scrolls on its own, by the sheet's scroll;
 * the element sends the event only for a press. Its detail is frozen.
 */
export type MarkPressEvent = CustomEvent<MarkPress>;

/**
 * The event the element sends from its host, bubbling and composed, when the learner taps an
 * option of a task from paper's `options`, the chosen one too — not when the consumer sets
 * `chosen`. The element changes no choice by it: the consumer sets `chosen`. Its detail is frozen.
 */
export type OptionTapEvent = CustomEvent<OptionTap>;

/**
 * The grid of a task from paper's sheet, the learner's choice: dots, lines, none or squares, of the
 * step of the module format's default. A new task from paper starts in dots; the element's button
 * of the grid turns it to the next of them, round, in this order.
 */
export type PaperGrid = "dots" | "lines" | "blank" | "squares";

/** What a `gridchange` tells: the grid the learner chose with the element's button. */
export interface GridChange {
  readonly grid: PaperGrid;
}

/**
 * The event the element sends from its host, bubbling and composed, when the learner turns the
 * grid of a task from paper's sheet by its button — not when the consumer sets `grid`. Its detail is
 * frozen.
 */
export type GridChangeEvent = CustomEvent<GridChange>;

/**
 * The kind of pen a stroke is written with, which the learner picks in the pen's popover: "pen",
 * whose line is drawn wider and finer by a pen's pressure, or without one by the speed of the
 * pointer, and a little finer at its ends; "liner", one width all along; and "marker", one width,
 * multiplied with what lies under it.
 */
export type PenKind = "pen" | "liner" | "marker";

/**
 * How a stroke looks: its kind of pen, its colour, its width and its opacity, as the learner chose
 * them before it was written. A stroke keeps its style: a new choice changes the strokes after it.
 */
export interface StrokeStyle {
  readonly pen: PenKind;
  /** Any colour of sRGB, `#rrggbb` in lowercase hexadecimal digits, the palette's or another. */
  readonly color: string;
  /**
   * The width of its line, in the sheet's units to a tenth, from 0.1 to 50 — on the tracing paper in its
   * units, so that it scales with it. A pen of the kind "pen" draws it as the middle of what its
   * pressure or its speed makes of it; a crop for checking draws every stroke at its width.
   */
  readonly width: number;
  /** Its opacity, in whole percent from 10 to 100: the stroke is laid as one layer, at it. */
  readonly opacity: number;
}

/**
 * What the eraser takes off: "stroke", every stroke it touches, whole; "part", only what it passes
 * over, cutting the strokes it crosses into pieces.
 */
export type EraserMode = "stroke" | "part";

/**
 * The shape Select draws round the strokes it takes: "lasso", a line the pointer draws, closed from
 * its end to its start; "rectangle", from where the press began to where the pointer is.
 */
export type SelectShape = "lasso" | "rectangle";

/**
 * The learner's settings of the pen, the eraser and Select: the kind of pen in use, each kind's own
 * style, which its next stroke takes, the eraser's mode and size, and Select's shape. An element
 * starts with canvas's; settings given without `select` keep the lasso.
 */
export interface PenSettings {
  readonly pen: PenKind;
  /** Each kind's style, its `pen` that kind. */
  readonly styles: { readonly pen: StrokeStyle; readonly liner: StrokeStyle; readonly marker: StrokeStyle };
  readonly eraser: EraserMode;
  /** The eraser's diameter, in the sheet's units, from 1 to 200. */
  readonly eraserSize: number;
  readonly select: SelectShape;
}

/**
 * The event the element sends from its host, bubbling and composed, when the learner changes a
 * setting in the popover of the pen or of the eraser, opened by a second press of the chosen tool —
 * not when the consumer sets `pens`. Its detail is the new settings, frozen.
 */
export type PenChangeEvent = CustomEvent<PenSettings>;

/**
 * Where the tracing paper of a task from paper lies on the sheet, how large, whether it is hidden,
 * and whether it is opaque. A new task from paper starts shown and opaque at the top right of
 * the sheet in sight, below the consumer's band over the top and above its bars at the bottom, at its
 * own size on the screen, a CSS pixel a unit — past scale 1 where the sheet is shown smaller than its
 * units, as on a phone, and under it where the sheet is zoomed in —, or as much smaller as fits it
 * whole there: the element tells that place by
 * `tracingchange`, and lays it anew as the window or the paper's size changes till the learner
 * moves it or writes; after that, a change of the window, or of the container's width, that leaves
 * the shown paper past that room brings it back in by the least move at its scale, smaller only if
 * it must, down to 0.4, also told by `tracingchange` — but not a paper wholly above or below the
 * sheet in sight, and not while a pointer holds it or writes on it.
 */
export interface TracingState {
  /** Its top left corner on the sheet, in the sheet's units: [x, y]. */
  readonly at: readonly [x: number, y: number];
  /**
   * How many times its own size it is drawn, from 0.4 to 4, the crop and the strokes on it alike,
   * from its top left corner: the strokes keep their points on it, so the work for checking is the
   * same at any scale. Absent is 1; the element gives it always.
   */
  readonly scale?: number;
  /**
   * Whether the tracing paper is hidden, with the strokes on it: they stay in the history and in
   * the work for checking, out of sight.
   */
  readonly hidden: boolean;
  /**
   * Whether a photo's tracing paper is opaque: its crop drawn as it is, over white, so that the
   * sheet's grid and the strokes under it no longer show through. It changes only what the learner
   * sees: the work for checking takes the strokes under it as before. A photo's paper starts
   * opaque, and the learner lets the grid through by Opaque. Absent is false, see-through; the
   * element gives it only while it is true. A task of a module's paper is opaque whatever it says.
   */
  readonly opaque?: boolean;
}

/**
 * The event the element sends from its host, bubbling and composed, when the learner moves the
 * tracing paper by its grip "Move the task", scales it by its corners, its buttons or Ctrl/⌘ with
 * the wheel, fits it to the window, makes it opaque or see-through by Opaque of its bar of scale,
 * or hides or shows it by its button atop the tools, and when the element lays a new task's tracing
 * paper at its start — not when the consumer sets `tracing`. Its detail is the new state, frozen:
 * the consumer keeps it and gives it back, so that a task opened again lies where its work was
 * written beside it.
 */
export type TracingChangeEvent = CustomEvent<TracingState>;

/**
 * The statement of a task from paper read in clean print, which the consumer gets on the learner's
 * "Recognise": `"ready"`, the button offered; `"busy"`, while the reading comes; and
 * `"done"`, the statement of each task the crop holds, as the page prints it, "□" for each box an
 * answer goes in, a fraction with a bar LaTeX's `\frac{3}{17}`, nested as printed, and a raised
 * power `^{2}`, which the element draws built up in place of the crop until the learner goes back
 * to the photo by "Original".
 */
export type TracingReading =
  | { readonly state: "ready" }
  | { readonly state: "busy" }
  | { readonly state: "done"; readonly statements: readonly string[] };

/**
 * The event the element sends from its host, bubbling and composed, when the learner presses
 * "Recognise" while `reading` is `"ready"`: the consumer reads the statement and gives
 * `reading` `"busy"`, then `"done"`, or `"ready"` again when no reading came. Its detail is null.
 */
export type TracingReadEvent = CustomEvent<null>;

/**
 * The event the element sends from its host, bubbling and composed, on a step of words, while
 * `wordStep` is true and the step is not right, when the learner presses the pen and lifts it
 * with a speck's span, as the module format's reading of marks calls one, which marks no word: on
 * the widget's panel, on the blank paper, on a word or on the sheet. The element writes no stroke:
 * the consumer answers with its own line and `statementFramed`, with no verdict. Its detail is
 * null.
 */
export type OffWordsEvent = CustomEvent<null>;

/**
 * A point of a stroke: where it lies on the sheet, in its logical units, when it was written and
 * how hard the pointer pressed.
 */
export interface InkPoint {
  /**
   * Across the sheet: 0 at its left edge, at most 10000. The task's page is its first 1000, and the
   * sheet goes on to the right of it as far as the learner writes and moves it.
   */
  readonly x: number;
  /** Down the sheet: 0 at its top edge, at most 14000; the task's page is its first 1400. */
  readonly y: number;
  /** Milliseconds since the sheet's first event: the time of a sample has no date. */
  readonly t: number;
  /**
   * The pressure, 0 to 1, as the pointer reported it, and never one the element made up: the width
   * of a pen's line without a pen's pressure comes from its speed, by the times of its points.
   */
  readonly p: number;
}

/**
 * A stroke: one press of a pointer, from going down to coming up, or a piece of one that the
 * eraser cut.
 */
export interface Stroke {
  /**
   * The stroke's ID on its sheet: 1, 2, … in the order the strokes began, a piece when the eraser
   * that cut it lifted, never reused within one history. A sheet given another history numbers on
   * from that history's highest ID.
   */
  readonly id: number;
  /**
   * The pointer's type as the browser reported it — "pen", "touch", "mouse" or whatever else it
   * says. Only a pen's pressure changes the width of the line, and only of a pen of the kind "pen".
   */
  readonly kind: string;
  /**
   * How it looks. The element gives every stroke it writes one; a stroke of a history written
   * before strokes had a style has none, and is drawn as the pen then drew: of the kind "pen",
   * black and opaque.
   */
  readonly style?: StrokeStyle;
  /** The points in the order they were written, the first where the pointer went down. */
  readonly points: readonly InkPoint[];
}

/**
 * A piece of a stroke that the eraser cut, a stroke of its own: the ID of the stroke it was cut of,
 * and the piece, with that stroke's pointer and style. Its points are a run of that stroke's, with
 * one point of its own at most at each end, where the eraser's edge crossed the stroke, its place
 * and its time and pressure between those of its neighbours. A piece of a stroke on the tracing
 * paper is on the tracing paper too.
 */
export interface Piece {
  readonly of: number;
  readonly stroke: Stroke;
}

/**
 * An event of the history of writing: what an action on the sheet did, at the sheet's time `t`
 * when it landed, in the order the actions landed — so `t` never goes back along a history. Each
 * event says which strokes it put on the sheet or took off, so whoever reads the history replays it
 * without the rules of the stack of undo. The events are plain data, for JSON as they are; those
 * the sheet hands out are frozen through. A sample file of the eval protocol holds the same
 * history, spelt as its contract has it and without the pressure of a point, by the rules
 * the device and the runner share in `contracts/README.md`.
 */
export type HistoryEvent =
  /**
   * A stroke written, and when it landed: its last point's time, or later, if it ended without its
   * pointerup after an action that landed while it was under way. On a task from paper, `on` is
   * `"tracing"` for a stroke written on the tracing paper, whose points are in the sheet's units
   * from the tracing paper's top left corner, so that it moves with it; a stroke of the sheet has
   * no `on`.
   */
  | { readonly kind: "write"; readonly t: number; readonly stroke: Stroke; readonly on?: "tracing" }
  /**
   * One press of the eraser that takes strokes whole: the strokes it took off, in the sheet's
   * order, when it lifted.
   */
  | { readonly kind: "erase"; readonly t: number; readonly ids: readonly number[] }
  /**
   * One press of the eraser that takes a part: the strokes it crossed, in the sheet's order, which
   * it took off, and the pieces of them it left, in the order of `ids` and along each stroke, new
   * strokes on the sheet, when it lifted. A stroke it covered whole leaves no piece.
   */
  | {
      readonly kind: "cut";
      readonly t: number;
      readonly ids: readonly number[];
      readonly pieces: readonly Piece[];
    }
  /** The sheet cleared: every stroke that was on it, in the sheet's order. */
  | { readonly kind: "clear"; readonly t: number; readonly ids: readonly number[] }
  /**
   * The tutor's act on the sheet in grown-up mode, one action: the strokes it wrote, new IDs in
   * the order to draw them, each of the pointer's kind "tutor" with its points at the event's time
   * and of no pressure, 0, and the strokes it took off, in the sheet's order. `on` is
   * `"tracing"` when its strokes are on the tracing paper, as for a stroke written. The host puts
   * it on the sheet by setting `history`, and an undo takes it back whole. A sample file of the
   * eval protocol never holds one: the tutor's strokes are no learner's writing. A move, a scale and
   * a copy it holds as an erasing of the strokes moved or scaled, if a move or a scale, and a writing
   * of each new stroke, at the event's time: they replay to the same sheet.
   */
  | {
      readonly kind: "tutor";
      readonly t: number;
      readonly strokes: readonly Stroke[];
      readonly ids: readonly number[];
      readonly on?: "tracing";
    }
  /**
   * Strokes Select moved, one action: the strokes it took off, in the sheet's order, and the same
   * strokes where the learner put them, each a new stroke after every other — the one of the same
   * place in `ids` with all its points moved by one offset, its pointer's kind, style, times and
   * pressures as they were. Its IDs are new, above every ID before them, ascending. `on` is
   * `"tracing"` when the strokes are the tracing paper's: Select takes those of one layer. An undo
   * takes it back whole.
   */
  | {
      readonly kind: "move";
      readonly t: number;
      readonly ids: readonly number[];
      readonly strokes: readonly Stroke[];
      readonly on?: "tracing";
    }
  /**
   * Strokes Select copied, one action: the strokes it copies, in the sheet's order, and their copies,
   * new strokes after every other, as a move's are; the strokes copied stay. Select deletes by an
   * `erase`.
   */
  | {
      readonly kind: "copy";
      readonly t: number;
      readonly ids: readonly number[];
      readonly strokes: readonly Stroke[];
      readonly on?: "tracing";
    }
  /**
   * Strokes Select scaled by a corner of their box, one action, as a move is: the strokes it took
   * off, in the sheet's order, and each anew, after every other — the one of the same place in `ids`
   * with every point `at` + (point − `at`) × `factor`, `at` the corner across, which stays, in the
   * units of their layer, and its style's width times `factor` to a tenth, kept within 0.1 to 50; its
   * pointer's kind, the rest of its style, times and pressures as they were, and a stroke of no style
   * keeps none. `factor` is from 0.25 to 4, and never 1. Its IDs are new, above every ID before them,
   * ascending, and `on` is as a move's. An undo takes it back whole.
   */
  | {
      readonly kind: "scale";
      readonly t: number;
      readonly ids: readonly number[];
      readonly strokes: readonly Stroke[];
      readonly factor: number;
      readonly at: readonly [number, number];
      readonly on?: "tracing";
    }
  /**
   * A mark the program put on a part of the widget on a step of a lesson, or took off: `on` true
   * puts `mark` on `place`, a part's ID by the module format's pattern of a place's ID, which holds
   * no mark of the program then; false takes off the one it holds, which no `keep` has fixed. A
   * tap puts it on or takes it off — a tap of "tick" that turns ✓ to ✗ takes off "tick" and puts
   * on "cross", and a tap of a single choice on another part takes the ring off the one and puts it
   * on the other, two events each —, and Check that finds the step right lays the step's `lays`.
   * It is no action of undo or redo: a second tap takes a tap back. It stands only on a task from
   * paper, and a sample file of the eval protocol never holds one.
   */
  | {
      readonly kind: "mark";
      readonly t: number;
      readonly place: string;
      readonly mark: "cross_out" | "loop" | "tick" | "cross" | "bar" | "hop";
      readonly on: boolean;
    }
  /**
   * A step of a lesson moved on, one action: the strokes on the tracing paper that lay on the
   * statement's words, as the reading gives them to words, marking one or not, which it took off,
   * in the sheet's order; the words that stay marked under the marker from then on, their IDs of
   * the paper's `words`, each once; and `places`, the parts whose marks of the program it fixes,
   * those put since the last `keep` and still on, each once, which then take no tap, absent where it
   * fixes none — none of the three may be empty for all; and `joined`, the runs of those parts whose
   * rings it fixes as one ring round each run, as its step drew them, each of two parts or more of
   * `places` in the order of the step's `tapOn`, a part in one run at most, absent where there is
   * none. Undo takes it back no more than it takes back anything before it: moving on is not undone.
   * It stands only on a task from paper, and a sample file of the eval protocol never holds one: a
   * lesson's strokes leave no device.
   */
  | {
      readonly kind: "keep";
      readonly t: number;
      readonly ids: readonly number[];
      readonly words: readonly string[];
      readonly places?: readonly string[];
      readonly joined?: readonly (readonly string[])[];
    }
  /**
   * The last action still in force taken back: the stroke it took off, if it was a writing, or the
   * strokes it brought back, if it was an erasing or a clearing — and of a cut, the pieces it took
   * off too; of a move or a scale, the new strokes it took off and those it brought back, and of a
   * copy, the copies.
   */
  | {
      readonly kind: "undo";
      readonly t: number;
      readonly removed: readonly number[];
      readonly restored: readonly number[];
    };

/**
 * What a `historychange` tells: the events the history of writing has gained, in its order, and
 * where the first of them stands in it — `history` is what was there before, and these. A store
 * whose length is not `from` has missed events, and reads `history` again.
 */
export interface HistoryChange {
  readonly events: readonly HistoryEvent[];
  readonly from: number;
}

/**
 * The event the element sends from its host, bubbling and composed, at once after every action on
 * the sheet: a stroke, an erasing, a cut, a clearing, a move, a copy and an undo. Its detail is frozen. Setting `history`
 * sends none.
 */
export type HistoryChangeEvent = CustomEvent<HistoryChange>;

/**
 * An answer cell by its place, which has no ID: its item, and its place among the item's cells,
 * each from 1. On a workbook a cell is a box.
 */
export interface CellPlace {
  readonly item: number;
  readonly slot: number;
}

/**
 * Which answer slots the learner's strokes fill: per item, per slot, in the task's order, whether
 * the slot holds one of the strokes `exportWork()` would take. On a workbook a slot is a box; on a
 * sheet it is the task's one slot bound `anywhere` or `sheet`, and the sheet holds the strokes.
 */
export type Filled = readonly (readonly boolean[])[];

/** A filled box of a workbook and the IDs of its strokes, in ascending order. */
export interface Filling extends CellPlace {
  readonly ids: readonly number[];
}

/** A rectangle on the sheet, as the whole numbers of a crop hold it: in tenths of a unit. */
export interface Box {
  readonly minX: number;
  readonly minY: number;
  readonly maxX: number;
  readonly maxY: number;
}

/**
 * A group's frame on a crop: its label, and its ink in fractions 0–1000 of the crop — every pixel
 * the ink of its strokes touches lies within it.
 */
export interface Frame {
  readonly label: string;
  /** [ymin, xmin, ymax, xmax] in whole thousandths of the crop's height and width; min < max. */
  readonly box: readonly [number, number, number, number];
}

/**
 * A group of the strokes on a sheet: its label, by place, and the IDs of its strokes, in ascending
 * order. The labels and the IDs are the table «label → stroke IDs» of one submission.
 */
export interface Group {
  readonly label: string;
  readonly ids: readonly number[];
}

/**
 * The numbers of a sheet's crop that the tutor's marks are placed by: where the crop lies on the
 * sheet, the frames of the groups, and the whole numbers they come from.
 */
export interface CropNumbers {
  /**
   * The height digits are drawn at, px: the height the manifest asks for, or less if the crop at it
   * would be too large.
   */
  readonly drawn: number;
  /** The width of the crop, px. */
  readonly width: number;
  /** The height of the crop, px. */
  readonly height: number;
  /** The margins above and to the left of the work, px; below and to the right is what is left. */
  readonly margins: readonly [top: number, left: number];
  /** Where the crop with its margins lies on the sheet: [ymin, xmin, ymax, xmax], in units. */
  readonly sheetBox: readonly [number, number, number, number];
  /** The frames of the groups, in the order of their labels. */
  readonly frames: readonly Frame[];
  /**
   * The whole numbers all of it comes from, in tenths of a unit: the box of the points, and the
   * median the scale takes.
   */
  readonly exact: { readonly box: Box; readonly median: number };
}

/**
 * The context of one submission of a sheet, which the element gives with its crop and takes back
 * with the tutor's marks: the crop's numbers, the groups of the strokes, and the digest of it all.
 * app keeps it on the device as it is, through JSON, unrounded, and sends it only within a stored
 * work, while the storage of the profile's works is on.
 */
export interface SheetSubmission {
  readonly crop: CropNumbers;
  readonly groups: readonly Group[];
  /**
   * What the submission was made of: 16 hex digits. It catches a context that went astray, not one
   * forged.
   */
  readonly digest: string;
  /** Never on a sheet's context, so that a task from paper's is never taken for one. */
  readonly tracing?: never;
}

/**
 * The context of one submission of a workbook: the table «box → stroke IDs», each filled box by its
 * place, in the task's order, and the digest of its strokes, of every box of the page and of the
 * table's rows. A context of another layout of the page the element does not take back. app keeps
 * it on the device as it is, and sends it only within a stored work, while the storage of the
 * profile's works is on.
 */
export interface WorkbookSubmission {
  readonly boxes: readonly Filling[];
  /** What the submission was made of: 16 hex digits. */
  readonly digest: string;
}

/**
 * The context of one submission of a task from paper: the numbers of the crop of the work — the
 * tracing paper at its place with the strokes on it, and the sheet's strokes —, the groups of the
 * strokes of both, where the tracing paper lay, and the digest of it all. A context of the tracing
 * paper at another place the element does not take back. app keeps it on the device, in the
 * profile's history of tasks from paper, and never sends it.
 */
export interface PaperSubmission {
  readonly crop: CropNumbers;
  readonly groups: readonly Group[];
  readonly tracing: TracingState;
  /** What the submission was made of: 16 hex digits. */
  readonly digest: string;
}

/**
 * The context of one submission, of a sheet, of a workbook or of a task from paper: its keys tell
 * which.
 */
export type Submission = SheetSubmission | WorkbookSubmission | PaperSubmission;

/**
 * A stroke a crop of a task from paper shows, for the tutor in grown-up mode: its ID, and its points
 * across and down in the crop's pixels, in pairs, thinned to at most 128 points, with no time and
 * no pressure.
 */
export interface CropStroke {
  readonly id: number;
  readonly points: readonly number[];
}

/**
 * How far in from each side of the element the host's own controls cover the sheet — a panel over
 * its right side, a bar of buttons along its foot —, in CSS pixels; a side not named is free. The
 * drawing's crop of grown-up mode leaves it out, as it leaves out the element's own bar of buttons.
 */
export interface DrawingCover {
  readonly top?: number;
  readonly right?: number;
  readonly bottom?: number;
  readonly left?: number;
}

/**
 * A band of free sheet beyond the drawing's crop, in the crop's pixels: from `from` to `to`, down
 * below the crop or across to its right — `FreeBand` of the contract's `AskGrownUpRequest`.
 */
export interface FreeBand {
  readonly from: number;
  readonly to: number;
}

/**
 * The free sheet beyond the drawing's crop of grown-up mode, where the drawing writes what has no
 * room in the crop: `below` it, across its whole width, from below the lowest stroke or tracing
 * paper, shown or hidden, there, a margin kept, or from the crop's bottom edge when that is
 * lower, down to the sheet's edge or at most three times the crop's longer edge on; `right` of
 * it, across its whole height, the same. A side with no free sheet is absent.
 */
export interface DrawingRoom {
  readonly below?: FreeBand;
  readonly right?: FreeBand;
}

/**
 * The tutor's act in grown-up mode, as the drawing gave it on a crop of a task from paper: the
 * strokes to write, each with its points across and down in the crop's pixels, in pairs, at least
 * two points, its colour and the width of its line in the crop's pixels, and the IDs of the strokes
 * to take off.
 */
export interface TutorAct {
  readonly strokes: readonly {
    readonly points: readonly number[];
    readonly color: string;
    readonly width: number;
  }[];
  readonly erase: readonly number[];
}

/** The work of a sheet for checking: the PNG of the crop, and the context of the submission. */
export interface ExportedSheet {
  readonly png: Blob;
  readonly submission: SheetSubmission;
  /** Never on a sheet's work, so that a task from paper's is never taken for one. */
  readonly statement?: never;
}

/**
 * The crop of one filled box of a workbook — by the box's strokes alone, ink only, at the height of
 * a digit the manifest asks for — with its item and its slot.
 */
export interface ExportedCell extends CellPlace {
  readonly png: Blob;
}

/**
 * The work of a workbook for checking: the crop of each filled box, in the task's order, and the
 * context of the submission. The draft, the writing outside the boxes, goes nowhere.
 */
export interface ExportedWorkbook {
  readonly cells: readonly ExportedCell[];
  readonly submission: WorkbookSubmission;
}

/**
 * The work of a task from paper for checking, the two images of `PaperWork` of the contract: the
 * task's crop as it was given, and the PNG of the crop of the work — the tracing paper at its place
 * with the strokes on it, and the sheet's visible strokes, whether the tracing paper is shown or
 * hidden —, with the context of the submission, as the contract between app and api in
 * `contracts/README.md` has it.
 */
export interface ExportedPaper {
  readonly statement: Blob;
  readonly png: Blob;
  readonly submission: PaperSubmission;
  /**
   * On a task whose `source` is "module", the PNG of the crop of the visible strokes alone, without
   * the tracing paper's picture or its options: the work of a module that a program checks by its key,
   * `SheetWork.crop`. Absent on a task from a photo.
   */
  readonly strokes?: Blob;
  /**
   * Beside `strokes`, where its crop lies on the crop of the work, `submission.crop`: [ymin, xmin,
   * ymax, xmax] in whole thousandths of the crop of the work's height and width, within 0 to 1000;
   * min < max. A box the model gives on the crop of the strokes, as the first mistake's with the
   * words of a rung, app lays on the crop of the work by it, for a mark of that submission.
   */
  readonly strokesBox?: readonly [number, number, number, number];
  /** The free sheet beyond the crop: given by `exportForDrawing()` alone. */
  readonly free?: DrawingRoom;
}

/**
 * The work for checking, of a sheet, of a workbook or of a task from paper: its keys tell which —
 * `cells` a workbook, `statement` a task from paper, and `png` without it a sheet.
 */
export type ExportedWork = ExportedSheet | ExportedWorkbook | ExportedPaper;

/**
 * Where a tutor's mark is: a group of strokes by its label, an answer cell by its place, or a box on
 * the crop the model saw, as the contract's mark has its place in `contracts/README.md`. On
 * a workbook a mark stands on a cell alone. A group's label comes from api only if the frames of the
 * groups go with the work (Т-31).
 */
export type Anchor =
  | { readonly group: string }
  | { readonly cell: CellPlace }
  /** [ymin, xmin, ymax, xmax] in whole thousandths of the crop's height and width; min < max. */
  | { readonly box: readonly [number, number, number, number] };

/**
 * A mark of the tutor's layer: a frame, a line marker or a verdict, with where it is and its name.
 */
export type Mark = FrameMark | LineMarkerMark | VerdictMark;

/** A frame round the place: on a sheet, on a workbook and on a task from paper. */
export interface FrameMark {
  readonly kind: "frame";
  readonly at: Anchor;
  /**
   * What a screen reader names it, in app's words, in the language of its screen: "Tutor's mark 1
   * of 2". The element words nothing, and a name empty or of white space alone is a TypeError.
   */
  readonly name: string;
}

/**
 * A marker under the whole line of the first mistake, at a box on the crop of the work, on a sheet
 * and on a task from paper, which the profile's hint mode "Show where" brings with the words of a
 * rung. The element widens the box to the line: the strokes the box takes by the rule of snapping
 * give the line's band of height, and every stroke the crop shows whose own height lies at least
 * half within that band joins them; with none taken, the box is the band. It lays the marker under
 * the line, from its leftmost stroke to its rightmost, in the yellow of its marker with an edge that
 * holds the contrast of 3:1 over the sheet and over the photo of any page, under the strokes, and
 * the marker does not narrow. It is a button in the accessibility tree, by its name, which Enter
 * and Space press under any tool; a press of the pen on it that stays within the tap's 10 CSS px
 * writes no stroke and sends `markpress`, and one that moves farther writes over the marker, as
 * the pen does. Under another tool a press on it does what that tool does.
 */
export interface LineMarkerMark {
  readonly kind: "line_marker";
  /** [ymin, xmin, ymax, xmax] in whole thousandths of the crop's height and width; min < max. */
  readonly at: { readonly box: readonly [number, number, number, number] };
  /**
   * What a screen reader names it, in app's words, in the language of its screen: "Tutor's mark:
   * where the mistake is. Open the hint". A name empty or of white space alone is a TypeError.
   */
  readonly name: string;
}

/**
 * The verdict of one answer of a task from paper, by the answer on the crop of its work: a tick
 * when it is right, a cross when it is not, which app gives for each task of a frame of several
 * by the box its reading gave. It is app's, not a mark of api's: the verdict of the answer
 * says it. The element draws it at the right of the group of the learner's strokes nearest the box,
 * one group a verdict, or of the box when none is near, over a light halo, so that it holds the
 * contrast of 3:1 over the sheet and over the photo of any page, and puts it in the accessibility
 * tree as it puts a frame, by its name.
 */
export interface VerdictMark {
  readonly kind: "verdict";
  /** [ymin, xmin, ymax, xmax] in whole thousandths of the crop's height and width; min < max. */
  readonly at: { readonly box: readonly [number, number, number, number] };
  /** Whether the answer is right: a tick, or a cross. */
  readonly correct: boolean;
  /**
   * What a screen reader names it, in app's words, in the language of its screen: "Task 2: not
   * yet". A name empty or of white space alone is a TypeError.
   */
  readonly name: string;
}

/**
 * The tutor's marks of one submission, with the context of the submission that the element gave
 * with its work and app kept: a sheet's, a workbook's or a task from paper's. The marks are those of
 * one answer of api, in its order.
 */
export interface Marks {
  readonly submission: Submission;
  readonly marks: readonly Mark[];
}

/**
 * What the element's drawing holds and has cost, for a developer's debug view of the device's load:
 * a reading of counters the element keeps anyway, which no learner's data is in.
 */
export interface PaintStats {
  /** The finished strokes the element holds, on the sheet and on the tracing paper. */
  readonly strokes: number;
  /** Their points, in all. */
  readonly points: number;
  /** The frames the element has painted since it was built. */
  readonly frames: number;
  /** Of them, those that repainted all in sight: a scroll, a resize, a scale, an undo, the eraser, a theme. */
  readonly fullRepaints: number;
  /** The strokes filled since the element was built, on its canvas and its buffers. */
  readonly fills: number;
  /**
   * The last frame painted: the strokes it filled, the share of the view it repainted, 0 to 1, and
   * how long its painting took, in ms of `performance.now()`; `undefined` before the first.
   */
  readonly last: { readonly fills: number; readonly area: number; readonly ms: number } | undefined;
  /** How long each of the last frames painted took, ms, oldest first: up to 120 of them. */
  readonly paintMs: readonly number[];
  /** Each canvas the element holds now, the screen's and its buffers', in device pixels. */
  readonly buffers: readonly { readonly width: number; readonly height: number }[];
}

/**
 * The file of a widget kind's bundle, `<kind>.bundle.json` of the widget protocol, as the module
 * package pins it beside the bundle: the kind, the version of its scene schema, the protocol
 * version the bundle speaks, the bundle's digest and the two hash sources of its policy. The element
 * reads the protocol version, and keeps the rest for the consumer, who serves the bundle by it.
 */
export interface WidgetBundle {
  readonly kind: string;
  /** The version of the kind's scene schema, MAJOR.MINOR: "2.0". */
  readonly kind_version: string;
  /** The protocol version the bundle speaks, MAJOR.MINOR: "1.0" to "1.5" for this element. */
  readonly protocol: string;
  readonly digest: string;
  readonly script: string;
  readonly style: string;
}

/**
 * The step of a lesson's walkthrough that the widget lays, by its index from 0 in the segment's
 * `steps`, and at a fork of moves the option the learner picked, by its index from 0: the params of
 * the protocol's `view`.
 */
export interface WidgetView {
  readonly step: number;
  readonly option?: number;
}

/**
 * The state to go on from, as a `widgetstate` told it and the consumer kept it: the whole state, its
 * version and, in a lesson's segment, the step's view it stands on — the protocol's `resume`.
 */
export interface WidgetResume {
  readonly state: unknown;
  readonly version: number;
  readonly view?: WidgetView;
}

/**
 * A module's widget, which the element hosts in one panel of the tracing paper of a task of a module,
 * under the paper's picture and above its options: its bundle, what it lays and the seed. The element
 * reads neither the scene nor the segment, which are the kind's: it passes them on in `init`.
 */
export interface Widget {
  /**
   * The address of the bundle on the widgets' domain, a registrable domain of its own, which the
   * consumer's Content Security Policy names alone in `frame-src`: the element sets it as the
   * iframe's `src`, sandboxed by `allow-scripts` alone. An address that is no absolute http or
   * https URL is a TypeError.
   */
  readonly src: string;
  /** The bundle's file, which the module package pins beside it. */
  readonly bundle: WidgetBundle;
  /** A task's scene, an example's or an explanation's, by the kind's schema; or `segment`. */
  readonly scene?: unknown;
  /**
   * A lesson's segment `interactive` as the widget lays it: its scenes by their names and the view of
   * each step of its walkthrough, in order, with no text of the lesson; or `scene`.
   */
  readonly segment?: {
    readonly scenes: { readonly [name: string]: unknown };
    readonly steps: readonly unknown[];
  };
  /** The seed, the decimal digits of a whole number from 0 to 2^64 − 1. */
  readonly seed: string;
  /** The state to go on from, which a reset lays again no further back than. */
  readonly resume?: WidgetResume;
}

/**
 * Where the widget the element hosts stands: "loading", its panel a skeleton until the widget has
 * drawn its first frame; "ready"; "failed", by its own word, a load of its iframe after the first, a
 * message the protocol refuses, or no answer to `init` within 10 s; "closed", by `closeWidget()`.
 */
export type WidgetStatus = "loading" | "ready" | "failed" | "closed";

/**
 * What a `widgetstate` tells: the state's new version, the whole state and the one event that made
 * it — a move, an undo or a reset, the learner's or the tutor's, or a walkthrough's view laid — as
 * the widget sent them in the protocol's `state`.
 */
export interface WidgetStateChange {
  readonly version: number;
  readonly state: unknown;
  readonly event: { readonly [member: string]: unknown };
}

/**
 * The event the element sends from its host, bubbling and composed, at each change of the widget's
 * state — the learner's move, a call's change, a view laid —, in the order of the versions. Its detail
 * is frozen.
 */
export type WidgetStateEvent = CustomEvent<WidgetStateChange>;

/**
 * What a `widgetfail` tells: the widget's own code where it sent `failed`; else the element's —
 * "navigated", a load of its iframe after the first; "refused", a message the protocol refuses, or one
 * out of its order; "silent", no answer to `init` within 10 s; "rpc:" and the error's code, as
 * "rpc:-32602", an error in answer to `init`.
 */
export interface WidgetFail {
  readonly code: string;
}

/**
 * The event the element sends from its host, bubbling and composed, once, when the widget fails: its
 * panel shows it failed, never a blank, and the widget is sent nothing more. Its detail is frozen.
 */
export type WidgetFailEvent = CustomEvent<WidgetFail>;

/** A call of one of the kind's handles: its name and its arguments, by the kind's handles file. */
export interface WidgetCall {
  readonly handle: string;
  readonly arguments: { readonly [name: string]: unknown };
}

/**
 * What a call came to, as the widget answered it: "done", with the version it left and what the
 * handle gave back; "refused", with the unchanged version and the reason's code; "stale", with the
 * version now; or "unsent", a call after one that was not done, any call while no widget is ready,
 * or a call the widget had not answered as it failed or was closed.
 */
export type WidgetCallOutcome =
  | { readonly outcome: "done"; readonly version: number; readonly value?: unknown }
  | { readonly outcome: "refused"; readonly version: number; readonly reason: string }
  | { readonly outcome: "stale"; readonly version: number }
  | { readonly outcome: "unsent" };

/** The events of the element, by their names, for a consumer's map of events. */
export interface CanvasEventMap {
  historychange: HistoryChangeEvent;
  toolchange: ToolChangeEvent;
  demochange: DemoChangeEvent;
  tracingchange: TracingChangeEvent;
  tracingread: TracingReadEvent;
  offwords: OffWordsEvent;
  gridchange: GridChangeEvent;
  optiontap: OptionTapEvent;
  markpress: MarkPressEvent;
  penchange: PenChangeEvent;
  widgetstate: WidgetStateEvent;
  widgetfail: WidgetFailEvent;
}

/**
 * What gives the file of a picture by its reference, the picture's path from the module's media/
 * folder: the consumer's, for the canvas goes to no network. app takes the files from the device
 * part of the module's package, which api serves.
 */
export type Media = (ref: string) => Promise<Blob>;

/**
 * The element `<novatrail-canvas>` as its contract with app has it. The language of its buttons is
 * its own attribute `lang`. While it has the boolean attribute `tools-hidden`, its bar of tools — and
 * on a worked example its row, with the slot `actions` — is out of sight and out of the
 * accessibility tree: app sets it on a phone while its tutor's sheet is open. The boolean attribute
 * `statement-hidden`, by which it draws no task statement, app no longer sets: no screen of app
 * draws the statement as a card above the element. Among the style properties `--novatrail-canvas-*` that app sets,
 * `--novatrail-canvas-accent` is the accent of the tool in use and of the focus ring,
 * `--novatrail-canvas-glass` the fill of the bar's glass, `--novatrail-canvas-top` the offset of the
 * band in whose middle the bar stands, and `--novatrail-canvas-pad-top` and
 * `--novatrail-canvas-pad-bottom` how far app's own bars float over the element's top and bottom:
 * the statement starts below the first, the sheet scrolls up past the second, and the bar's band
 * ends above the second. `--novatrail-canvas-card-room`, any CSS length but a percentage, 0 by
 * default, says how far above the second app's own cards may reach, as a verdict on an option over
 * its bar of buttons: a tracing paper the element lays — at the start, as a module task's options
 * open, or back into sight as the window grows smaller — ends that far above the second, read in
 * pixels as it is laid, and does not move when a card comes or the property changes; the bar's band, the padding and the paper's bar of scale keep to
 * the second alone. `--novatrail-canvas-paper-letters`, a number above 0 without units, 15 by default
 * and for any other value, is the size of the letters of a module's statement on its tracing paper, in
 * 400ths of the paper's width, as app draws the statement's picture: the options' letters on the paper
 * are as large, read as each task's picture is read. On a worked example, app puts its own "Continue" into the element's named slot `actions`, a child
 * `<button slot="actions">`, in one row after the element's Next and Demo.
 */
export interface CanvasElement extends HTMLElement {
  /**
   * What a press of the primary button does. The learner switches it with the element's buttons,
   * which a `toolchange` tells; the consumer may set it too, which tells nothing.
   */
  tool: Tool;
  /**
   * The open view of the task, given before the history and the marks. The element shows a task
   * or a worked example, not both: a task given while it shows an example is a TypeError, and so is
   * a task with an answer slot bound `zone`, which no module of the first slice takes.
   */
  task: open.Task | undefined;
  /**
   * A task from the learner's paper, in place of a task of a module and of a worked example: one
   * given while the element shows either is a TypeError, and so are a task or an example given
   * while it shows one. Its manifest is none: the height of a digit on the crop is the default of
   * the module format, and the element's buttons speak its `lang`. Given before the history, the
   * tracing paper's state and the marks.
   */
  paper: PaperTask | undefined;
  /**
   * Where the tracing paper lies and whether it is hidden, frozen: `undefined` without a task from
   * paper. The learner changes it by the grip and the button, which a `tracingchange` tells; the
   * consumer keeps it and gives it back to open the task as it was, which tells nothing. A state
   * given before the task from paper is a TypeError, and so is one that puts the tracing paper
   * wholly off the sheet; `undefined` changes nothing.
   */
  get tracing(): TracingState | undefined;
  set tracing(state: TracingState | undefined);
  /**
   * The reading of the task from paper's statement: `undefined`, as a task from paper comes, offers
   * no "Recognise"; the consumer gives it while it can read the statement, and the element shows
   * the button, its wait and the statements by it, frozen. Given without a task from paper, or not
   * of `TracingReading`, it is a TypeError.
   */
  get reading(): TracingReading | undefined;
  set reading(reading: TracingReading | undefined);
  /**
   * The grid of the task from paper's sheet: `undefined` without a task from paper, and "dots" as
   * one comes. The learner turns it by the element's button, which a `gridchange` tells; the
   * consumer keeps it and gives it back, which tells nothing. A grid given before the task from
   * paper is a TypeError, and so is one not of `PaperGrid`; `undefined` changes nothing.
   */
  get grid(): PaperGrid | undefined;
  set grid(grid: PaperGrid | undefined);
  /**
   * The option chosen of the task from paper's `options`, by its index, which the element draws as
   * chosen: `undefined` as a task from paper comes, and none chosen. The consumer holds the choice,
   * sets it on an `optiontap` and gives it back to open the task as it was; the element keeps none
   * of its own. An index given without options, or not a whole number within them, is a TypeError.
   */
  get chosen(): number | undefined;
  set chosen(option: number | undefined);
  /**
   * What each option of the task from paper's `options` came to, by its index: "correct" draws it
   * green with a tick, "not_yet" orange and struck out, and `null` as it is. Once one is "correct",
   * or once `optionTries` is "spent", the others are drawn faded. An option judged tells no
   * `optiontap` any more, nor does any once one is "correct" or the tries are spent. Empty as a task
   * from paper comes, and as other options come; the consumer sets it as each verdict comes and
   * gives it back to open the task as it was. A list not of the options' length, or with another
   * value, is a TypeError.
   */
  get optionVerdicts(): readonly (OptionVerdict | null)[];
  set optionVerdicts(verdicts: readonly (OptionVerdict | null)[]);
  /**
   * Whether the consumer checks the option chosen, `chosen`, by the key: while it does and that
   * option has no verdict, the element draws it as chosen within a ring of the accent, 3 px wide
   * and 3 px off it, whose opacity goes 0 to 1 and back in 1.2 s — still at 1 under
   * `prefers-reduced-motion: reduce` —, marks it `aria-busy`, and no option tells an `optiontap`,
   * though none looks disabled. `false` as a task from paper or other options come; a verdict on
   * the option chosen, or a correct one, sets it `false` again, whether the consumer does or not.
   * What is not a boolean is a TypeError; it sends no event.
   */
  get optionChecking(): boolean;
  set optionChecking(checking: boolean);
  /**
   * How the band of the task from paper's `options` stands on the last answer: `undefined` before
   * it — the band as it always is —, as a task from paper comes and as options of another
   * `statement` come. The consumer sets it from the answer of its check — "last" once the first
   * wrong option gave the last answer, with the options left as the paper's `options`; "spent"
   * once the answers are used up — and gives it back to open the task as it was; the element keeps
   * none of its own and sends no event. A value given without options, or not an `OptionTries` — a
   * state or a number of tries of another value, or words empty or of white space alone —, is a
   * TypeError.
   */
  get optionTries(): OptionTries | undefined;
  set optionTries(tries: OptionTries | undefined);
  /**
   * The settings of the pen and the eraser, frozen: canvas's as an element comes. The learner
   * changes them in the popovers of the pen and the eraser, which a `penchange` tells; the consumer
   * keeps them and gives them back to the next element, which tells nothing. Settings not of
   * `PenSettings` — a style whose `pen` is not its kind's, a colour, a width, an opacity or a size
   * out of its bounds — are a TypeError; `undefined` changes nothing.
   */
  get pens(): PenSettings;
  set pens(settings: PenSettings | undefined);
  /**
   * The open view of a lesson's worked example, its segment `worked_example`, in place of a task;
   * its module's manifest is `manifest`, as a task's is. The element shows the example's statement
   * and its sheet, which the learner does not write on: the sheet takes no input, and the tool is the
   * pen alone, so an eraser is a TypeError. An example given while the element shows a task, or has
   * a history of writing, is a TypeError; while it shows one, so are a task, a history other than
   * the empty one and the marks, and `filled` and `exportWork()` give `null`. app gives each segment
   * of a lesson a new element. On one element, a task comes once the example is `undefined`, and
   * another example starts its demo at the beginning.
   */
  workedExample: open.WorkedExample | undefined;
  /**
   * How far the learner has gone through the worked example's demo, frozen: `undefined` without an
   * example, and `{ opened: 0, hidden: false }` as a new one starts. The learner changes it with the
   * element's buttons, which a `demochange` tells; the consumer keeps it and may give it back,
   * which tells nothing. Given before an example, a state is a TypeError, and so is one the demo
   * cannot have, such as more parts open than it has; `undefined` changes nothing.
   */
  get demoState(): DemoState | undefined;
  set demoState(state: DemoState | undefined);
  /**
   * The open view of the manifest of the module of the task or of the worked example. The element
   * reads its version of the module format, the height of a digit on the crop for checking,
   * `canvas.digit_height`, and its explanation language, which is the language of the statement and of
   * the lines, and which a widget whose bundle speaks the protocol 1.5 or later is told as its
   * `text_language`, in `init` and then by `settings` as it changes. A canvas setting it does not
   * know is a TypeError.
   */
  manifest: open.Manifest | undefined;
  /**
   * What gives the files of the pictures of the task or of the worked example — its statement's,
   * and every part's of its demo — by their references. A reference is asked for once, however many
   * pictures show it. Until a picture's file comes, or if it never does, its frame shows what it
   * shows in words. A new function serves the references that have no file yet. Anything but a
   * function or `undefined` is a TypeError.
   */
  media: Media | undefined;
  /**
   * The history of writing: every stroke, erasing, cut, clearing, undo and act of the tutor on the
   * sheet, frozen. The
   * consumer keeps it, adding what `historychange` tells, and gives it back to open the sheet as it
   * was. A history the sheet could not have written is a TypeError, and the sheet stays as it was;
   * `undefined` is the empty one.
   */
  get history(): readonly HistoryEvent[];
  set history(history: readonly HistoryEvent[] | undefined);
  /**
   * The tutor's marks of one submission, on the tutor's layer, given after the task and the
   * history they hold on to. A mark holds on to the strokes the model saw at its place and is drawn
   * around those of them the sheet shows, and the pieces the eraser has cut of them, as they are now: a box on the crop takes the strokes by
   * the rule of snapping of `contracts/README.md`, and a cell of a workbook is framed with
   * its box — round the box alone when the box was empty. A cell on a sheet, and a box that comes
   * near no stroke, have no frame: the question is asked without one. A submission goes back to the
   * sheet or the page it was made on, as its digest tells: one of other strokes or other boxes is a
   * TypeError, and so are marks given before the task and the history, a mark of another kind, a
   * name empty or of white space alone, a group's label the submission has not, a box that is not
   * whole thousandths with min < max, on a workbook any place but a cell, a line marker at a cell
   * or on a workbook. A new history puts the
   * marks back on their strokes, or takes them off. `undefined` takes the marks off. A worked
   * example's sheet has nothing to mark: marks are a TypeError there.
   */
  get marks(): Marks | undefined;
  set marks(marks: Marks | undefined);
  /**
   * Which answer slots are filled, frozen: a workbook's boxes, on a sheet the task's one slot
   * bound `anywhere` or `sheet`, and on a task from paper its one slot, the sheet and the tracing
   * paper both. `null` on a sheet whose slots are bound `choice`, whose options app
   * marks, on a sheet with no task, and for a worked example. An action on the sheet changes it
   * before its `historychange`, and a task or a history given changes it with no event.
   */
  readonly filled: Filled | null;
  /**
   * The work for checking, as the sheet is when it is called: a sheet's crop, a workbook's boxes, or
   * a task from paper's crop of its work with the task's crop, with the context of the submission. A
   * sheet without strokes, a task from paper with no stroke on the sheet or on the tracing paper, a
   * workbook with no box filled and a worked example give `null`.
   */
  exportWork(): Promise<ExportedWork | null>;
  /**
   * The work of a task from paper for the drawing of grown-up mode: the crop of the part of the sheet
   * in sight that the grown-up sees free — the element's own bar of buttons and what `cover` names
   * left out, so that the tutor writes nowhere they hide; the tracing paper where it lies, when
   * shown, and every stroke there, in its style —, with room to write in, at most 1568 px on its longer edge, the task's
   * crop as `exportWork()` gives it, the free sheet beyond the crop, `free`, and the context of
   * the submission for `cropStrokes` and `drawTutor`. A sheet with no stroke gives it too. Without a task from paper it
   * is a TypeError.
   */
  exportForDrawing(cover?: DrawingCover): Promise<ExportedPaper>;
  /**
   * The strokes the crop of a task from paper shows, by the context of the submission
   * `exportWork()` or `exportForDrawing()` gave with that crop, for the tutor in grown-up mode: in the sheet's order, each
   * in the crop's pixels. Another context than a task from paper's is a TypeError.
   */
  cropStrokes(submission: PaperSubmission): readonly CropStroke[];
  /**
   * The tutor's act in grown-up mode put on the sheet, by the context of the submission whose crop
   * the drawing read: one `tutor` event, its strokes on the tracing paper when the context's
   * tracing paper is shown, else on the sheet, of the pen kind "liner", and the strokes it takes off
   * among those the sheet shows; its points lie in the crop or in the free sheet beyond it. Before
   * the first stroke the view moves by the least that brings the whole act into the part in sight
   * the drawing's crop was cut of — the bar and the cover left out as then —, smoothly, and at once
   * with reduced motion; it stays there. Its strokes are drawn one after another, at the speed of a
   * hand but all within 3 s, and at once with reduced motion; an undo takes the act back whole. It sends
   * `historychange` at once, and resolves once the last stroke is drawn, or at once when the drawing
   * is cut short. An act with an ID the sheet does not show, a point off the sheet or a colour that
   * is not `#rrggbb` is a TypeError, thrown before anything changes.
   */
  drawTutor(submission: PaperSubmission, act: TutorAct): Promise<void>;
  /**
   * The picture of the work, which app puts as the stored work's `picture` in the contract between
   * app and api: always a Blob of a PNG, with no condition, of the strokes the surface shows as it is
   * when it is called — the page, a sheet's or a workbook's, and the ink past it, right and down, with
   * the tracing paper of a task from paper where it lies —, each stroke in its style, within the limit
   * of a stored work there. Its size, in its PNG's header, is canvas's.
   */
  exportPicture(): Promise<Blob>;
  /** What the drawing holds and has cost, a new frozen reading each time: for app's debug view. */
  readonly paintStats: PaintStats;
  /**
   * While true, each rectangle a frame paints blinks red over the sheet for a moment, which no
   * export holds: for app's debug view. False as an element comes.
   */
  paintFlash: boolean;
  /**
   * A module's widget, which the element hosts in one panel of the tracing paper of a task of a
   * module or of a step of a lesson (`paper` of `source` "module" or "lesson"), by the widget protocol: under the paper's picture and above
   * its options, as wide as the paper, as high as the widget asks by `size`, moving, scaling and
   * hiding with the paper, under the paper's strokes. The iframe goes into the page sandboxed by
   * `allow-scripts` alone, its panel a skeleton until the widget has drawn its first frame; it lays
   * out once, at the width in CSS pixels that the paper has on the screen as the widget comes, and is
   * scaled with the paper from then on, so that a part stands under the same strokes at any zoom. A
   * new `paper` of a module or a lesson keeps the widget, its panel under the new picture; a `paper` of a photo,
   * or `paper` taken away, takes the widget away, sending it nothing, and so does `undefined`. The
   * same bundle at the same `src`, with the same scene or segment and seed, given in a new object
   * keeps the widget running, whatever its `resume`, which is read as a widget loads alone; an
   * element taken off the page and put back loads its widget again from the state it last told, on
   * the step that state stands on. A widget given without a paper of a
   * module or a lesson, or whose bundle speaks a protocol version other than 1.0 to 1.5, or with both or neither of
   * `scene` and `segment`, or with a segment whose step hides a part, `hidden`, for a bundle before
   * 1.3, which has no such member, is a TypeError.
   */
  widget: Widget | undefined;
  /**
   * Where the widget stands, `undefined` without one: it tells no event but `widgetfail`.
   */
  readonly widgetStatus: WidgetStatus | undefined;
  /**
   * The mode the widget runs in: "child", as an element comes, or "grown_up" while the grown-ups'
   * PIN is open. It goes in `init`, and to a widget that runs as the protocol's `mode`. Another
   * value is a TypeError.
   */
  get widgetMode(): "child" | "grown_up";
  set widgetMode(mode: "child" | "grown_up");
  /**
   * The step of a lesson's segment that the widget lays, sent as the protocol's `view` once set and
   * once the widget is ready; `init` lays the first step, and a resumed state its own view. The
   * same step again, in a new object too, sends nothing. Set
   * without a widget of a segment, or with a step or an option out of the protocol's bounds, it is a
   * TypeError.
   */
  get widgetView(): WidgetView | undefined;
  set widgetView(view: WidgetView | undefined);
  /**
   * Who takes the pointers while the step waits: `false`, as an element comes, for a step that
   * waits on the learner's marks — every pointer, the pen's and a finger's, is the sheet's, and the
   * panel takes none, so a stroke over the widget is never a move —; `true` for a step that waits on
   * a tap or on a state of the widget — every pointer over the panel, the pen's too, is the
   * widget's, and every other the sheet's, so the pen writes beside it; the ink under the panel is
   * out of sight while the step lasts. A browser sends a press to
   * the frame on top before it tells the pointer's type, so the element cannot give a finger to a
   * widget of another origin and keep the pen. A widget whose bundle speaks the protocol 1.4 or
   * later is told it as the protocol's `learner_moves`, in `init` and then by `settings` once it is
   * ready, so that it hides its own buttons of moves, its undo and reset among them, while the panel
   * takes no pointer; one before 1.4 is told nothing. While no widget stands on the paper it changes
   * nothing. What is not a boolean is a TypeError.
   */
  widgetActive: boolean;
  /**
   * One batch of calls of the widget's handles, from a lesson's hint or the tutor's reply, sent in
   * order on the state's version now, each as the protocol's `call` with a batch number the element
   * never gives twice to one widget: it stops at the first that is not done, and resolves with an
   * outcome for every call given, "unsent" for those after it, or for all while no widget is ready.
   * Which handle a mode allows is the consumer's to hold. A call whose handle is no name, or whose
   * arguments are no object, is a TypeError, thrown before anything is sent.
   */
  callWidget(calls: readonly WidgetCall[]): Promise<readonly WidgetCallOutcome[]>;
  /**
   * Closes the widget at once, as for a bundle withdrawn while it runs: the port closed, the iframe
   * taken out of the page, nothing sent to the widget and nothing taken from it, and in its panel a
   * neutral phrase in the element's language. Its status is then "closed". Without a widget it does
   * nothing.
   */
  closeWidget(): void;
  /**
   * The mark a tap puts on a part of the widget on the step of a lesson shown, as its check's
   * `tap` says: "cross_out", "loop", "tick", "bar" or "hop", or `undefined`, as an element comes,
   * for a step of no tap.
   * While it is set on a paper of a lesson, a press of the pen on the tracing paper that lifts
   * within 10 CSS px of where it came down, and that lands on a part of `tapOn` that no `keep`
   * fixed, writes no stroke: it puts the mark on the part, or takes off the one the program put
   * there; with "tick" it puts ✓, "tick", on a part that holds none, turns it to ✗, "cross", and
   * takes ✗ off, as a cell is filled in —, a `mark` of the history with a `historychange`; a press
   * over a part of the widget that lands on no part of `tapOn`, or one that lands on a part a
   * `keep` fixed, or on any part after a "right" till the next Check, step moved on, paper or
   * history, does nothing, and one over no part and on no part's target is a stroke, as any. The element draws the program's marks over the widget and under the strokes, wherever the
   * step and the tap: a crossed-out part faded under an even cross, a loop as a ring round the part,
   * ✓ and ✗ in the part's middle, a bar as an even bar down the middle of a gap's box, as high as
   * the box, and a hop as an arc over a gap's box from its left edge to its right.
   * The consumer sets it for each step, before the learner can press. Any other value is a
   * TypeError.
   */
  tapMark: "cross_out" | "loop" | "tick" | "bar" | "hop" | undefined;
  /**
   * The parts a tap takes on the step of a lesson shown, as its check's `tap_on` says, by their
   * IDs, in its order: each part named alone, a part inside another only where it is named too. A
   * tap lands on one of them at most, as the module format lands a tap: on the part whose target —
   * its box, or its outline, grown where it is smaller to a side of 24 units of the paper or 24 CSS
   * px of the screen, whichever is larger at the scale the paper has when the press comes — holds the press, the nearest middle where several do, of those as near the smallest box, and
   * of those the first named. A press over a part that lands on none does nothing, and writes no
   * stroke. `undefined`, as an element comes, admits
   * every part that holds no other place. The consumer sets it with `tapMark`, for each step. A
   * value that is no array of strings is a TypeError.
   */
  tapOn: readonly string[] | undefined;
  /**
   * Whether the step of a lesson shown is a single choice, as its check's `pick: one` says: `true`
   * with `tapMark` "loop" lets one part of `tapOn` hold a ring, so a tap on another moves the ring
   * there and a tap on the part ringed does nothing; `false`, as an element comes, lets as many
   * parts as the learner chooses hold one. The step is judged at each tap: the consumer calls
   * `checkMarks` on the `historychange` of the tap, with no Check. The consumer sets it with
   * `tapMark`, for each step. What is not a boolean is a TypeError.
   */
  tapPick: boolean;
  /**
   * Whether the rings of the step of a lesson shown are joined, as its check's `joined` says: `true`
   * with `tapMark` "loop" draws the rings on parts that stand next to each other in `tapOn` and on
   * one line of the panel as one ring round them all: a run of two parts or more, each part's box
   * overlapping the box of the one before it top to bottom, a row, or left to right, a column, the
   * same line through the run, so that a corner stays with the run before it, and no ring goes round
   * the last part of one row and the first of the next, which would take in the parts between; each
   * part still holds its own "loop", in the history and in `checkMarks`. `false`, as an element
   * comes, draws a ring round each. The rings a step moved on fixed stay as they were drawn, by
   * `joined` of its `keep`, whatever a later step sets, and a history given again draws them so. The
   * consumer sets it with `tapMark`, for each step. What is not a boolean is a TypeError.
   */
  tapJoined: boolean;
  /**
   * Whether the step of a lesson shown is a step of words: one with no tap whose check expects
   * marks on words of its statement alone. `true` on a paper of a lesson draws a dotted line
   * under each of the paper's `words` that no stroke marks and no `keep` holds, under none once
   * `checkMarks` gave "right" till the step moves on, and makes a press of the pen whose span is a
   * speck's, by the module format's reading of marks, measured in the paper's units, write no stroke
   * and send an `offwords`, till a "right"; a stroke of a larger span is written, as any, and one
   * that marks no word is scratch. `false`, as an element comes, draws no dots and sends none. The
   * consumer sets it for each step. What is not a boolean is a TypeError.
   */
  wordStep: boolean;
  /**
   * Whether the step's picture on the tracing paper of a lesson stands framed in the accent, the
   * statement and the instruction, not the widget's panel: the consumer's answer to an `offwords`,
   * which it holds till the next stroke or Check. `false`, as an element comes. What is not a
   * boolean is a TypeError.
   */
  statementFramed: boolean;
  /**
   * Judges the learner's marks on a step of a lesson by its check marks, `marks` of the step, at
   * once and on the device: the element reads the strokes on the tracing paper, by the module
   * format's reading of marks, against the paper's `words` alone — no stroke on a part of the widget
   * is read, as scratch —, and takes the marks of the parts from the history: each mark of the
   * program, put by a tap or laid, is on its part, as the widget last reported its parts. A word a
   * `keep` of the history holds reads marked. With no mark of the step's own — no word that a stroke
   * marks, and no mark the step's tap put since the last `keep` — it gives "empty", whatever marks
   * of earlier steps stand. A single choice, `pick: one`, is right when its ring stands on any part
   * on which `places` expects "loop" and every other place named holds its mark, as the module
   * format's vectors of checks hold. A "right" of a step with `lays` lays each of them that its part does
   * not hold yet, a `mark` of the history each, with a `historychange`. A "not_yet" draws a ring
   * round each place that holds a wrong mark, over the widget and under the strokes; a place that
   * only lacks its mark gets none, as a ring there would show the answer. The learner's marks are
   * never corrected. The rings go at the pen's next touch of the sheet, an erasing, an undo or a redo, a new picture or
   * view, or once their parts change; "right" takes away the outline of `showHint` too. Without a
   * paper of a lesson it is a TypeError, and so is a check that is not one by the module format's
   * schema, or one that names a place the element does not hold at the moment: a part of a widget
   * that is not ready or whose parts move, or any place while the step's picture is still being
   * read. The consumer offers the check once the widget is ready and still.
   */
  checkMarks(check: open.ExpectedMarks): MarksVerdict;
  /**
   * A step of a lesson moves on: of these words of the paper's `words`, those the strokes on the
   * tracing paper mark now stay under the marker, every stroke that lies on a word of the
   * statement — one the module format's reading gives to words, on however many, this list's or
   * not — leaves the paper, and the marks of the program put since the last `keep` are fixed,
   * one action of the history, a `keep`, with a `historychange`; with `tapJoined` and `tapMark`
   * "loop", its `joined` holds the runs of the rings it fixes that stand next to each other in
   * `tapOn` and on one line of the panel, as they were drawn. Undo takes back neither it nor
   * anything before it: a step moved on is not undone, and the Undo button stands unavailable until
   * the next action. A word kept stays lit by the history alone, so a history given again shows it,
   * and `checkMarks` reads it marked, as the marker shows
   * it, with no stroke on it; a fixed mark stays on its part and takes no tap. It says whether there
   * was anything to keep, take off or fix; with nothing it does nothing and gives `false`, and while
   * the step's picture is still being read it keeps no word and takes off no stroke. Without a
   * paper of a lesson, or with words that are not strings, it is a TypeError.
   */
  keepStep(words: readonly string[]): boolean;
  /**
   * Sends a step's hint, one call of a handle of the class `show` from the step's `hint`, as a batch
   * of its own, as `callWidget` does, and once it is done outlines the parts its `arguments.parts`
   * names among the widget's parts — a dashed outline round each, over the widget, labelled
   * "Hint" in the element's language —, as the shell's handles of the class `show` name them; a call
   * that names none outlines nothing. The outline holds while the part has not changed since the
   * call, and goes with a new view, a new picture or words, a new widget, a "right" of `checkMarks`
   * or another hint; one that comes back after any of them outlines nothing. That the handle is of
   * the class `show` the consumer holds, from the module's handles file. A call that `callWidget`
   * refuses is a TypeError too, thrown at once as `callWidget` throws it.
   */
  showHint(call: WidgetCall): Promise<WidgetCallOutcome>;
}
