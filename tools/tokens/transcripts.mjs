// Where Claude Code keeps the transcripts of a repository's sessions on this machine, and how
// tokens-report reads them.
//
// Claude Code writes each session to <config>/projects/<slug>/<session>.jsonl, each subagent of a
// session to <config>/projects/<slug>/<session>/subagents/agent-<id>.jsonl, and each agent a
// Workflow starts deeper, to subagents/workflows/<run>/agent-<id>.jsonl, beside the run's own
// journal, which holds no call. <config> is $CLAUDE_CONFIG_DIR, which the devcontainer sets, or
// else ~/.claude; <slug> is the folder the session started in, every character but a letter or a
// digit of ASCII replaced by "-": /workspaces/spec gives -workspaces-spec, /workspaces/.github
// gives -workspaces--github.

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { byCodeUnits, git } from "../shared.mjs";

// The folder of every project's transcripts.
export function projectsRoot(env = process.env) {
  return path.join(env.CLAUDE_CONFIG_DIR || path.join(os.homedir(), ".claude"), "projects");
}

// The name of a project's folder for the folder a session starts in.
export function slugOf(folder) {
  return folder.replace(/[^A-Za-z0-9]/g, "-");
}

// The root of the git repository around cwd: the folder a session of it starts in.
export function repositoryRoot(cwd = process.cwd()) {
  return git(cwd, ["rev-parse", "--show-toplevel"]).trim();
}

// The transcript of an agent, by its name.
const AGENT = /^agent-.*\.jsonl$/;

// The transcripts of the agents of the session that keeps its files in `folder`, at any depth under
// its subagents/, in a stable order.
export function agentTranscriptsOf(folder) {
  const subagents = path.join(folder, "subagents");
  if (!fs.existsSync(subagents)) return [];
  const names = fs.readdirSync(subagents, { recursive: true }).filter((name) => AGENT.test(path.basename(name)));
  return names.sort(byCodeUnits).map((name) => path.join(subagents, name));
}

// Every transcript in a project's folder, in a stable order: { file, session, subagent }.
export function transcriptsOf(dir) {
  const found = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => byCodeUnits(a.name, b.name))) {
    if (entry.isFile() && entry.name.endsWith(".jsonl")) {
      found.push({ file: path.join(dir, entry.name), session: entry.name.slice(0, -".jsonl".length), subagent: false });
    } else if (entry.isDirectory()) {
      for (const file of agentTranscriptsOf(path.join(dir, entry.name))) found.push({ file, session: entry.name, subagent: true });
    }
  }
  return found;
}

// The lines of a file, a chunk at a time: the transcripts of a project are gigabytes together, and
// one of hundreds of MB is not held whole. One buffer serves every chunk, since a new one for each
// sets the garbage collector to work for as long as the parsing takes.
function* linesOf(file, chunk) {
  const fd = fs.openSync(file, "r");
  try {
    const buffer = Buffer.allocUnsafe(chunk);
    // The pieces of the line that a chunk cut, copied before the next chunk takes their place.
    let pieces = [];
    const lineOf = (last) => (pieces.length ? Buffer.concat([...pieces, last]) : last).toString("utf8");
    for (;;) {
      const read = buffer.subarray(0, fs.readSync(fd, buffer, 0, chunk, null));
      if (read.length === 0) break;
      let start = 0;
      for (let end = read.indexOf(10); end !== -1; end = read.indexOf(10, start)) {
        const line = lineOf(read.subarray(start, end));
        pieces = [];
        start = end + 1;
        yield line;
      }
      if (start < read.length) pieces.push(Buffer.from(read.subarray(start)));
    }
    if (pieces.length) yield lineOf(Buffer.alloc(0));
  } finally {
    fs.closeSync(fd);
  }
}

// How the line of a part of a request begins. Such records are more than a third of the transcripts'
// bytes and hold neither a time nor a call, so they are passed over unparsed.
const REQUEST_BLOB = '{"type":"api-request-blob"';

// A transcript's records, in the order it holds them, each parsed once it is asked for, and how
// many of its lines are not JSON, which is known once the records are read to the end: a session cut
// short may leave half a line.
export function readTranscript(file, chunk = 1 << 18) {
  const transcript = { records: null, broken: 0 };
  transcript.records = (function* () {
    for (const line of linesOf(file, chunk)) {
      if (!line.trim() || line.startsWith(REQUEST_BLOB)) continue;
      let record;
      try {
        record = JSON.parse(line);
      } catch {
        transcript.broken += 1;
        continue;
      }
      yield record;
    }
  })();
  return transcript;
}

// The first record of a transcript that `wanted` takes, or null: no further than that record is the
// transcript read.
export function firstRecordOf(file, wanted, chunk = 1 << 16) {
  for (const record of readTranscript(file, chunk).records) if (wanted(record)) return record;
  return null;
}

// The first time a transcript gives, or null: a session's first record, or what a transcript that
// resumes one copied of it.
export function firstTimeOf(file) {
  return firstRecordOf(file, (r) => typeof r?.timestamp === "string")?.timestamp ?? null;
}

// When a transcript was last written, in the form its records give their times: none of them is later.
export function lastWriteOf(file) {
  return fs.statSync(file).mtime.toISOString();
}
