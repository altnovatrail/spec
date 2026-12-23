// Citations of sections — `product 7`, `architecture 3.5, 4`, `раздел 9.4`, `section 15` —
// lead to sections that exist. `architecture 3.8 spec` is a section of spec's architecture; in a
// repository of its own, bare `architecture 2` is the repository's.
//
// Which document `раздел N` means:
// - the one linked right before it: `[privacy.md](privacy.md), раздел 10`, `… (раздел 10)`.
//   A link outside the repository there makes it a section of another text, not checked; a link
//   to a file that is not Markdown, or to an anchor, leaves it to the rules below;
// - else, in a list item under one whose last link leads outside the repository, a section of
//   that text: `- standalone, [SPEC.md](https://…)` over `  - раздел 2.8 — …`;
// - else the document it stands in, when that document has numbered sections;
// - else the last document linked earlier in the same block, as in CLAUDE.md's list of documents;
// - else, in a repository of its own, its docs/architecture.md: the document its RUN.md speaks of
//   as `раздел 3`. Its docs/sources.md and docs/measurements.md have numbered sections too, once
//   they have records, but they are cited by name: `sources 1.1`, `measurements 1`.
//
// `section 15 of the module format` and `section 3 of docs/architecture.md` name their document
// themselves.
//
// A record of sources or measurements cited in an archive of epics is not looked up, ours or
// spec's, by its name or as a `раздел N` that the rules above lead to one: a record goes once
// nothing rests on it, and its number is never given again, so an archive keeps citing a record
// that is gone.

import { findSections } from "./citations.mjs";
import { documents, under } from "./config.mjs";
import { decode, isExternal, resolveLink } from "./links.mjs";

const RECORDS = new Set(["sources", "measurements"]);

// Whether a path is the records of sources or of measurements, the repository's own or spec's.
export const isRecord = (target) => [...RECORDS].some((name) => target === documents[name] || target === `spec/${documents[name]}`);

// `files` are the documents checked; `context` holds them and whatever they may cite, spec's
// documents among them in a repository of its own.
export function checkSections(files, context, profile, report) {
  const specDocuments = profile.spec?.documents ?? profile.documents;
  const archives = profile.citations?.archives ?? [];
  let count = 0;
  for (const [file, doc] of files) {
    const archive = under(file, archives);
    for (const block of doc.blocks) {
      for (const citation of findSections(block)) {
        if (archive && citation.kind === "document" && RECORDS.has(citation.name)) continue;
        const line = block.lineAt(citation.start);
        const quoted = block.text.slice(citation.start).split(/[;)]/)[0].trim();
        let target;
        if (citation.kind === "document") {
          target = (citation.scope === "spec" ? specDocuments : profile.documents)[citation.name];
          // A document the repository has no file of its own for — none of spec's, sources or
          // measurements until it starts one — is spec's, cited without the suffix.
          if (citation.scope !== "spec" && specDocuments[citation.name] && !context.get(target)) {
            report(file, line, `"${quoted}": ${citation.name} is spec's document; cite it as "${citation.name} ${citation.sections[0]} spec"`);
            continue;
          }
        } else {
          target = citation.kind === "text" ? textTarget(context, file, citation, profile) : targetOf(context, file, block, citation.start, profile.sectionsDocument);
          if (target === ELSEWHERE || (archive && isRecord(target))) continue;
          // `раздел 9 spec` is a section of spec's: of the spec document linked right before it.
          if (profile.spec && citation.scope === "spec" && !target?.startsWith("spec/")) {
            report(file, line, `"${quoted}": a section of spec's document; cite it by name — "architecture 3.8 spec" — or link the document right before it`);
            continue;
          }
        }
        if (!target) {
          report(file, line, `"${quoted}": cannot tell which document this section is in; link the document right before it`);
          continue;
        }
        const linked = context.get(target);
        if (!linked) {
          report(file, line, `"${quoted}": ${target} does not exist`);
          continue;
        }
        for (const section of citation.sections) {
          count++;
          if (!linked.sections.has(section)) report(file, line, `${target} has no section ${section}`);
        }
      }
    }
  }
  return count;
}

// A section of a text outside the repository: `[SPEC.md](https://…), раздел 6`.
export const ELSEWHERE = Symbol("elsewhere");

// The document that a `раздел N` at offset start of a block cites, by the rules above: its path,
// ELSEWHERE, or null when there is none to tell.
export function targetOf(files, file, block, start, fallback) {
  const before = block.links.filter((l) => l.end <= start).map((l) => ({ ...l, target: markdownTarget(file, l.url) }));
  const nearest = before.at(-1);
  if (nearest && /^[\s,:;(—–-]*$/u.test(block.text.slice(nearest.end, start))) {
    if (isExternal(nearest.url)) return ELSEWHERE;
    if (nearest.target) return nearest.target;
  }
  const above = block.outer?.at(-1);
  if (before.length === 0 && above && isExternal(above.url)) return ELSEWHERE;
  if (files.get(file)?.sections.size) return file;
  const linked = before.filter((l) => l.target).findLast((l) => files.get(l.target)?.sections.size)?.target;
  return linked ?? fallback ?? null;
}

// The document a `section N of …` names: a text of spec's by its name, or a file by its link or by
// its path from the root, spec's or another repository's by its scope —; ELSEWHERE for a path that
// no document here has.
export function textTarget(context, file, citation, profile) {
  if (citation.text) return profile.spec ? `spec/${citation.text}` : citation.text;
  if (citation.url) return markdownTarget(file, citation.url) ?? ELSEWHERE;
  if (citation.scope === "foreign") return citation.path;
  const target = profile.spec && citation.scope === "spec" ? `spec/${citation.path}` : citation.path;
  return context.has(target) ? target : ELSEWHERE;
}

function markdownTarget(file, url) {
  if (isExternal(url)) return null;
  const target = decode(url.split("#")[0]);
  if (!target.endsWith(".md")) return null;
  return resolveLink(file, target);
}
