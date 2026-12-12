// The runner's report of the eval protocol, novatrail.eval.v1.Report: whether a file is a report as
// a writer writes it and as its rules let it be — who ran it, the capability it measured, its
// models, the code of its verdicts, its eval set, and each sample's result: refused with its reason,
// or its answer slots, with what each repeat gave. The reports among the examples of
// contracts/examples/eval/v1/, report-<case>.json, pass it, are of the samples beside them, and
// together show the capability of reading, a refused and a measured sample and every verdict a
// reading gives.
//
// A report is read as a sample is: UTF-8 JSON with no key twice, read strictly by the descriptors of
// the image buf builds of contracts/, whose text is the one written back with the protobuf names and
// every field. Then the rules no descriptor holds. The measures counted from a report are not
// computed here: tutor's runner counts them, and the records of a report let anyone count them
// again.

import fs from "node:fs";
import path from "node:path";
import { isDeepStrictEqual } from "node:util";
import { byCodeUnits } from "../shared.mjs";
import { REASONS, VERDICTS, WHITE_SPACE } from "./observation.mjs";
import { FOLDER, ID, PACKAGE, TAG, byPlace, isLocalId, isModuleId, messageOf, placeOf, readMessage, show } from "./sample.mjs";

const TEXT = "the runner's report in contracts/README.md";

// The values of each enum of the report the rules name: a value the package adds is named here too,
// or reportOf refuses the image. The assessment of essays — its capability, its cause and the marks
// AI gives a criterion — stays in the package and is no longer used: no task is an essay, and a
// report that holds it is not valid.
const HANDWRITING = "CAPABILITY_HANDWRITING_READING";
const RUBRIC = "CAPABILITY_RUBRIC_ASSESSMENT";
const NO_MARK = "UNCHECKED_CAUSE_NO_MARK";
export const CAPABILITIES = [HANDWRITING];
export const CODES = ["VERDICT_CODE_MODULE_KIT", "VERDICT_CODE_RUNNER"];
export const REFUSALS = ["REFUSAL_INVALID", "REFUSAL_NO_MARKUP", "REFUSAL_OTHER_TASK", "REFUSAL_CHILD"];
export const CAUSES = ["UNCHECKED_CAUSE_FAILURE", "UNCHECKED_CAUSE_LIMIT", "UNCHECKED_CAUSE_INVALID", "UNCHECKED_CAUSE_CHECK"];
const ASSESSMENTS = ["CRITERION_ASSESSMENT_MET", "CRITERION_ASSESSMENT_NOT_MET", "CRITERION_ASSESSMENT_NONE"];
const ENUMS = [["Capability", [...CAPABILITIES, RUBRIC]], ["VerdictCode", CODES], ["Refusal", REFUSALS], ["UncheckedCause", [...CAUSES, NO_MARK]], ["CriterionAssessment", ASSESSMENTS]];
const NO_ESSAY = "no task is an essay, and the assessment of essays is no longer used";
// The reasons of the verdict "unreadable": the module format's, blank and notation, and the
// observation's.
const VERDICT_REASONS = new Set(["blank", "notation", ...REASONS.values()]);

const COMMIT = /^[0-9a-f]{40}$/;

// Whether an example of the package is a report, by its name: report-<case>.json.
export const isReport = (file) => path.basename(file).startsWith("report-");

// The message Report, of the image buf builds of contracts/: { message }, or { error }, also when an
// enum of the report has a value that the rules do not name.
export const reportOf = (image) => messageOf(image, { name: "Report", what: "the message of the runner's report", text: TEXT, enums: ENUMS });

// What a verdict breaks, as the vectors of verdicts of the module format write one: its verdict, a
// reason beside "unreadable" alone, and a trap, by its local ID, beside "not_yet" alone.
function verdictBreaches(verdict, at, what, breach) {
  if (!verdict) {
    breach(at, `${what} is missing`);
    return;
  }
  if (!VERDICTS.includes(verdict.verdict)) breach([...at, "verdict"], `${what} is ${show(verdict.verdict)}, and a verdict is ${VERDICTS.join(", ")}`);
  if (verdict.verdict === "unreadable") {
    if (!VERDICT_REASONS.has(verdict.reason)) breach([...at, "reason"], `${what} is unreadable with the reason ${show(verdict.reason)}, and its reasons are ${[...VERDICT_REASONS].join(", ")}`);
  } else if (verdict.reason !== "") breach([...at, "reason"], `${what} is ${show(verdict.verdict)} with the reason ${show(verdict.reason)}: only "unreadable" has a reason`);
  if (verdict.verdict === "not_yet") {
    if (verdict.trap !== "" && !isLocalId(verdict.trap)) breach([...at, "trap"], `${what} names the trap ${show(verdict.trap)}, which is no local ID`);
  } else if (verdict.trap !== "") breach([...at, "trap"], `${what} is ${show(verdict.verdict)} with the trap ${show(verdict.trap)}: only "not_yet" has a trap`);
}

// What a model breaks: a provider and a model, each named.
function modelBreaches(model, at, breach) {
  for (const key of ["provider", "model"]) if (WHITE_SPACE.test(model[key])) breach([...at, key], `the ${key} of the model is not named`);
}

// What one repeat's reading of an answer slot breaks: its verdict, and a cause beside "unchecked"
// alone.
function readingBreaches(reading, at, breach) {
  verdictBreaches(reading.verdict, [...at, "verdict"], "the verdict on the reading", breach);
  const unchecked = reading.verdict?.verdict === "unchecked";
  if (unchecked && !CAUSES.includes(reading.unchecked)) breach([...at, "unchecked"], `the verdict is unchecked, and its cause is ${show(reading.unchecked)}: ${CAUSES.join(", ")}`);
  else if (!unchecked && reading.unchecked !== "UNCHECKED_CAUSE_UNSPECIFIED") breach([...at, "unchecked"], `the reading gave a verdict, and it names the cause ${show(reading.unchecked)}: a cause stands beside "unchecked" alone`);
}

// What a measurement of answer slots breaks: the slots by place, a truth that got a verdict, and a
// reading for each repeat; and an essay, which none holds.
function slotsBreaches(measured, repeats, at, breach) {
  if ("essay" in measured) breach([...at, "essay"], `a measurement holds no essay: ${NO_ESSAY}`);
  measured.answer_slots.forEach((result, i) => {
    const where = [...at, "answer_slots", i];
    const place = result.answer_slot;
    if (!place || place.item < 1 || place.slot < 1) breach([...where, "answer_slot"], `the answer slot is at ${show(place)}: an item and a slot, each from 1`);
    else if (i > 0 && measured.answer_slots[i - 1].answer_slot && byPlace(measured.answer_slots[i - 1].answer_slot, place) >= 0) breach([...where, "answer_slot"], `the answer slot ${placeOf(place)} comes after ${placeOf(measured.answer_slots[i - 1].answer_slot)}: they go in the task's order, each once`);
    verdictBreaches(result.truth, [...where, "truth"], "the verdict on the truth", breach);
    if (result.truth?.verdict === "unchecked") breach([...where, "truth", "verdict"], "the truth gets no verdict, so the markup does not fit the task: the runner refuses the sample as REFUSAL_INVALID");
    if (result.readings.length !== repeats) breach([...where, "readings"], `the answer slot has ${result.readings.length} readings, and the run ${repeats} repeats`);
    result.readings.forEach((reading, j) => readingBreaches(reading, [...where, "readings", j], breach));
  });
}


// What a report, as JSON with the protobuf names, breaks of the rules of the report: each
// { at, message }, with at its path in the file; none when it is valid.
export function breaches(report) {
  const found = [];
  const breach = (at, message) => found.push({ at, message });
  if (report.protocol !== PACKAGE) breach(["protocol"], `protocol is ${show(report.protocol)}, and the file is read as ${show(PACKAGE)} alone`);
  if (!TAG.test(report.runner)) breach(["runner"], `the runner ${show(report.runner)} is not the tag of a release of tutor, vMAJOR.MINOR.PATCH`);
  const { capability } = report;
  if (capability === RUBRIC) breach(["capability"], `the capability is ${RUBRIC}: ${NO_ESSAY}`);
  else if (!CAPABILITIES.includes(capability)) breach(["capability"], `the capability is ${show(capability)}, and a run measures ${CAPABILITIES.join(" or ")}`);
  const readers = report.readers.length;
  if (readers < 1 || readers > 2) breach(["readers"], `a run has one reader or the two of a pair, and this one ${readers}`);
  report.readers.forEach((model, i) => modelBreaches(model, ["readers", i], breach));
  if ("assessor" in report) breach(["assessor"], `a report names no assessor: ${NO_ESSAY}`);
  if (!report.verdicts) breach([], "the report names no code of its verdicts");
  else {
    if (!CODES.includes(report.verdicts.code)) breach(["verdicts", "code"], `the code of the verdicts is ${show(report.verdicts.code)}, and it is ${CODES.join(" or ")}`);
    if (!TAG.test(report.verdicts.version)) breach(["verdicts", "version"], `the version ${show(report.verdicts.version)} is not the tag of a release, vMAJOR.MINOR.PATCH`);
  }
  if ("module" in report) {
    if (!isModuleId(report.module.module)) breach(["module", "module"], `${show(report.module.module)} is not the ID of a module, <publisher>/<name>`);
    if (!COMMIT.test(report.module.commit)) breach(["module", "commit"], `the commit ${show(report.module.commit)} is not 40 lowercase hexadecimal digits`);
  } else if ("capability_set" in report) {
    if (WHITE_SPACE.test(report.capability_set.name)) breach(["capability_set", "name"], "the eval set of the capability is not named");
  } else breach([], "the report names no eval set: a module's, or a capability's");
  const { repeats } = report;
  if (repeats < 1) breach(["repeats"], `repeats is ${repeats}: each sample is read once at least`);
  report.samples.forEach((result, i) => {
    const at = ["samples", i];
    if (!ID.test(result.sample)) breach([...at, "sample"], `the ID ${show(result.sample)} is not 1 to 64 lowercase Latin letters, digits and hyphens`);
    else if (i > 0 && byCodeUnits(report.samples[i - 1].sample, result.sample) >= 0) breach([...at, "sample"], `the sample ${result.sample} comes after ${report.samples[i - 1].sample}: the samples go ascending by ID, each once`);
    if ("refused" in result) {
      if (!REFUSALS.includes(result.refused)) breach([...at, "refused"], `the refusal ${show(result.refused)} is none of ${REFUSALS.join(", ")}`);
    } else if ("measured" in result) slotsBreaches(result.measured, repeats, [...at, "measured"], breach);
    else breach(at, `the sample ${result.sample} was neither refused nor measured`);
  });
  return found;
}

// A report, its bytes, against the message: { problems, seen, value }, with seen what it shows of
// the package for the examples' coverage — its capability, a refused or measured sample, the
// verdicts of its readings — and value the report read.
export function checkReport(bytes, message) {
  const seen = new Set();
  const read = readMessage(bytes, message, { what: "a report", text: TEXT });
  if (read.problems) return { problems: read.problems, seen };
  const { value, lineOf } = read;
  const problems = breaches(value).map(({ at, message: text }) => ({ line: lineOf(at), message: text }));
  seen.add(value.capability);
  for (const result of value.samples) {
    seen.add("refused" in result ? "refused" : "measured");
    for (const slot of result.measured?.answer_slots ?? []) for (const one of slot.readings) seen.add(one.verdict?.verdict);
  }
  return { problems, seen, value, lineOf };
}

// What sampleBreaches calls spec's examples beside a report, in its messages.
export const EXAMPLES = { measured: "the examples its capability measures", none: "no example that holds its rules" };

// What a report is held to of a sample by sampleBreaches, and all it reads of one: its ID, its
// writer, its markup, whether its sheet has crops, and the answer slots of its workbook's filled
// boxes — none of its strokes, history or PNG, so that report-check keeps no more of a large set
// of samples than this.
export function summaryOf(sample) {
  const summary = { id: sample.id, writer: sample.writer };
  if (sample.markup) summary.markup = sample.markup;
  if (sample.sheet) summary.sheet = sample.sheet.crops ? { crops: true } : {};
  if (sample.workbook) summary.workbook = { filled_boxes: sample.workbook.filled_boxes.map((box) => ({ answer_slot: box.answer_slot })) };
  return summary;
}

// What a report breaks of its samples, the ones that hold, by their IDs, whole or as summaryOf gives
// them — spec's examples beside the report, or the samples a call of report-check names, which of
// names in the messages: a report on a capability set names every one of them that its capability
// measures, every one; each sample it names is one of them; a child's is refused as REFUSAL_CHILD,
// one without markup as REFUSAL_NO_MARKUP, and any other is measured; a measured sample's answer
// slots are the truth's that a model reads — on a workbook, its filled boxes, and on a sheet that
// shows no stroke, which has no crops, none — with the markup's notes.
export function sampleBreaches(report, samples, of = EXAMPLES) {
  const found = [];
  const breach = (at, message) => found.push({ at, message });
  if ("capability_set" in report) {
    const set = [...samples.values()].map((sample) => sample.id).sort(byCodeUnits);
    const named = report.samples.map((result) => result.sample);
    if (!isDeepStrictEqual(named, set)) breach(["samples"], `the report names the samples ${show(named)}, and ${of.measured} are ${show(set)}`);
  }
  report.samples.forEach((result, i) => {
    const at = ["samples", i];
    const sample = samples.get(result.sample);
    if (!sample) {
      breach([...at, "sample"], `${of.none} is the sample ${result.sample}`);
      return;
    }
    const child = sample.writer === "WRITER_CHILD";
    const expected = child ? "REFUSAL_CHILD" : !sample.markup ? "REFUSAL_NO_MARKUP" : null;
    if (expected && result.refused !== expected) breach(at, `the sample ${result.sample} is refused as ${expected}`);
    if (!expected && !("measured" in result)) breach(at, `the sample ${result.sample} has its markup and goes to AI, so it is measured`);
    if (!("measured" in result) || expected) return;
    const truth = sample.markup.truth?.answer_slots ?? [];
    // A sheet that shows no stroke has no crops: like an empty box, it goes to no model.
    const blank = sample.sheet && !sample.sheet.crops;
    const filled = sample.workbook && new Set(sample.workbook.filled_boxes.map((box) => placeOf(box.answer_slot ?? {})));
    const read = blank ? [] : truth.filter((slot) => !filled || filled.has(placeOf(slot.answer_slot ?? {}))).map((slot) => placeOf(slot.answer_slot ?? {}));
    const given = result.measured.answer_slots.map((slot) => placeOf(slot.answer_slot ?? {}));
    if (!isDeepStrictEqual(given, read)) breach([...at, "measured", "answer_slots"], `the answer slots are ${show(given)}, and those of the truth that a model reads ${show(read)}`);
    const notes = new Map((sample.markup.notes ?? []).map((note) => [placeOf(note.answer_slot ?? {}), note]));
    result.measured.answer_slots.forEach((slot, j) => {
      const note = notes.get(placeOf(slot.answer_slot ?? {}));
      if (slot.mirrored !== Boolean(note?.mirrored) || slot.crossed_out !== Boolean(note?.crossed_out)) breach([...at, "measured", "answer_slots", j], `the answer slot ${placeOf(slot.answer_slot ?? {})} is noted mirrored ${slot.mirrored} and crossed out ${slot.crossed_out}, as the markup does not note it`);
    });
  });
  return found;
}

// The examples of the runner's report at root, files of contracts/, by the image buf builds, and the
// samples beside them, by their IDs as checkExamples gives them, or null while one of them breaks
// its rules, whose error is its own: the errors, { file, line, message } — each report's, of itself
// and, unless null, of the samples it names, and, when every one holds, what they lack together:
// the capability of reading, a refused and a measured sample and every verdict a reading gives.
export function checkReportExamples(root, image, files, samples) {
  const known = reportOf(image);
  if (known.error) return { errors: [{ file: FOLDER, line: 0, message: known.error }] };
  const errors = [];
  const seen = new Set();
  for (const file of files) {
    const { problems, seen: found, value, lineOf } = checkReport(fs.readFileSync(path.join(root, file)), known.message);
    errors.push(...problems.map((one) => ({ file, ...one })));
    if (problems.length === 0 && samples) errors.push(...sampleBreaches(value, samples).map(({ at, message }) => ({ file, line: lineOf(at), message })));
    for (const each of found) seen.add(each);
  }
  if (errors.length === 0) {
    for (const each of [...CAPABILITIES, "refused", "measured", ...VERDICTS]) {
      if (!seen.has(each)) errors.push({ file: FOLDER, line: 0, message: `no report among the examples shows ${each}: together they show the capability of reading, a refused and a measured sample and every verdict a reading gives (${TEXT})` });
    }
  }
  return { errors };
}
