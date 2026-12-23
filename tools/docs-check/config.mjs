// What docs-check knows about the documents. When a document, a register or a repository
// is added or renamed, this is the file to change.
//
// Two profiles read them: spec's own, and a NovaTrail repository's, which has documents and
// registers of its own and cites spec's from its spec/ submodule.

import path from "node:path";

// Documents cited by name and section: `product 7`, `architecture 3.6`.
export const documents = {
  product: "docs/product.md",
  concepts: "docs/concepts.md",
  privacy: "docs/privacy.md",
  architecture: "docs/architecture.md",
  repositories: "docs/repositories.md",
  dpia: "docs/dpia.md",
  // The records of external facts, and the results of measurements: out of the documents that
  // describe how things are built.
  sources: "docs/sources.md",
  measurements: "docs/measurements.md",
};

// The numbered registers. `section` is the numbered section that holds the register, or null
// for the preamble before the first section; `heading` instead names a heading by how its text
// begins. The register's opening names the next free number in the text directly under that
// heading. A register with `elsewhere`, a list of files and headings, once lived there: a table
// left under such a heading beside its own file is a second copy, and an error. A register with
// `gaps` keeps the numbers of what left it: no number is given again, so the next free one is
// above every one in it. An archive of epics may cite a number of R that left; the numbers of В
// and Д are checked nowhere they are cited: the citation patterns know R, О-, П-, Т- alone.
export const registers = [
  {
    prefix: "R",
    file: "docs/decisions.md",
    section: null,
    // Entries are paragraphs that open with `**R01. …**`.
    definedBy: "entry",
    width: 2,
    ordered: true,
    gaps: true,
  },
  {
    prefix: "О-",
    file: "docs/product.md",
    section: "13",
    // Rows of the tables in the section and its subsections. Decided questions move to its first
    // subsection, so the order in the file is not the order of the numbers.
    definedBy: "table",
    width: 1,
    ordered: false,
  },
  {
    prefix: "П-",
    file: "docs/privacy.md",
    section: "9",
    definedBy: "table",
    width: 1,
    ordered: true,
  },
  {
    prefix: "Т-",
    file: "docs/repositories.md",
    section: "8",
    definedBy: "table",
    width: 1,
    ordered: true,
  },
  ...workRegisters(),
];

// The tables of the work plan in run/: table 3, the questions to the author, and table 4, the
// debt. Rows leave when they are answered or closed, and their numbers are not reused. A table
// back in a place of `elsewhere` is a second copy, in spec and in a repository alike. Headings are
// English, `Table 3.`; a copy under the Russian heading, «Таблица 3.», is a copy all the same.
function workRegisters() {
  const table = (prefix, file, heading, elsewhere) => ({ prefix, file, heading, definedBy: "table", width: 1, ordered: false, gaps: true, empty: true, elsewhere });
  return [
    table("В", "run/QUESTIONS.md", "Table 3.", [{ file: "RUN.md", heading: "Table 3." }]),
    table("Д", "run/DEBT.md", "Table 4.", [
      { file: "DEBT.md", heading: "Table 4." },
      { file: "RUN.md", heading: "Table 4." },
    ]),
  ];
}

// Where the rule of citations lets a decision, a section, a task and an amendment be cited — the
// work plan —; paths from the root. What it does not read at all is the archives of epics, and in
// spec the Markdown of the normative texts for authors, whose versions in force never change.
const PLAN = ["RUN.md", "run"];

// Whether a path from the root is one of paths, or under one of them.
export const under = (file, paths) => paths.some((p) => file === p || file.startsWith(`${p}/`));
const ARCHIVES = "docs/plan";

// Where the limits of size are, from spec's root.
const BUDGETS = "tools/docs-check/budgets.json";

// spec's own profile: its documents and registers, and spec's citations of itself (`R18 spec`)
// are its own.
// What is never scanned: `names` wherever they are, `paths` relative to the root. The fixtures
// of docs-check break the rules on purpose, and those of format-check are a trial format, not
// spec's documents; .repos holds working copies of other repositories, with documents and logs of
// their own.
export const specProfile = {
  documents,
  registers,
  spec: null,
  // The limits of size of budgets.mjs, from the working tree checked.
  budgets: { file: BUDGETS, block: "spec" },
  // COORDINATION.md is the plan across repositories, and the template carries a plan of its own.
  citations: {
    plan: [...PLAN, "COORDINATION.md", ...PLAN.map((p) => `repo-template/files/${p}`)],
    archives: [ARCHIVES],
    // The template's log names its next free number as a repository's does.
    logs: ["docs/decisions.md", "repo-template/files/docs/decisions.md"],
    prose: ["format", "admission", "deployment", "legal", "consent-age", "export", "widget-protocol"],
  },
  excluded: { names: [".git", "node_modules"], paths: ["tools/docs-check/test/fixtures", "tools/format-check/test/fixtures", ".repos"] },
};

// A NovaTrail repository's profile. Its own: docs/architecture.md, cited as `architecture 2`, and
// docs/sources.md and docs/measurements.md once it has them, `sources 2.1` and `measurements 1`;
// its decision log, which may still be empty; tables 3 and 4 in its run/. spec's documents and the
// registers R, О-, П-, Т- are read from specDir — the spec/ submodule, or for a draft spec's
// working tree — and cited `architecture 3.8 spec`, `R18 spec`, `Т-15`. What is wrong in spec's
// own files is spec's to report, not the repository's.
export function componentProfile(specDir) {
  const inSpec = (file) => `spec/${file}`;
  return {
    documents: { architecture: "docs/architecture.md", sources: "docs/sources.md", measurements: "docs/measurements.md" },
    // `раздел 3` in a document with no numbered sections of its own, and no link to tell.
    sectionsDocument: "docs/architecture.md",
    registers: [
      { prefix: "R", file: "docs/decisions.md", section: null, definedBy: "entry", width: 2, ordered: true, gaps: true, empty: true },
      ...workRegisters(),
    ],
    // spec's block "repository" of its limits, from the submodule, with what the repository's
    // docs-budgets.json names in its place, a file every repository has.
    budgets: { file: inSpec(BUDGETS), path: path.join(specDir, BUDGETS), block: "repository", own: "docs-budgets.json" },
    citations: { plan: PLAN, archives: [ARCHIVES], logs: ["docs/decisions.md"], prose: [] },
    spec: {
      dir: specDir,
      documents: Object.fromEntries(Object.entries(documents).map(([name, file]) => [name, inSpec(file)])),
      registers: registers.filter((r) => ["R", "О-", "П-", "Т-"].includes(r.prefix)).map((r) => ({ ...r, file: inSpec(r.file) })),
    },
    // The submodule at the root, and no other folder that happens to be called spec.
    excluded: { names: [".git", "node_modules"], paths: ["spec"] },
  };
}

// MathTrail's repositories: their decisions and documents are cited as `R37 canvas-api`,
// `product 5.4 canvas-api`, or in a list as `canvas-api: R37, R38`. Not checked.
export const mathtrailRepositories = ["canvas-api", "standalone", "mathtrail-standalone"];

// NovaTrail's other repositories keep logs of their own, cited as `R03 api`. Not checked either.
// `R19 spec` is this repository's own.
export const novatrailRepositories = [
  ".github",
  "modules",
  "module-kit",
  "learner-model",
  "engine",
  "sim",
  "tutor",
  "api",
  "canvas",
  "skill-map",
  "picture-kit",
  "app",
  "infra",
  "site",
  "module-registry",
  "module-pipeline",
  "widgets",
];

// Words after `раздел N` that make it a section of some other text, not of our documents:
// `раздел 3 лицензии` is section 3 of the Apache License.
export const otherTexts = ["лицензии"];

// The texts whose name after `section N of the` or `in the` makes it a section of ours, and where
// they are in spec: `section 15 of the module format`. After any other name it is another text's.
export const ourTexts = {
  "module format": "format/README.md",
  "widget protocol": "widget-protocol/README.md",
  "admission table": "admission/README.md",
  "deployment configuration": "deployment/README.md",
  "table of the age of digital consent": "consent-age/README.md",
  "format of the export": "export/README.md",
  "export format": "export/README.md",
  "API contracts": "contracts/README.md",
};
