// The reading list of a module: the books its author recommends for its skills and for areas. The
// rules of a reading list that its schema cannot say.

export const READING_LIST_PART = "reading-list";
export const KNOWN_SKILLS = "reading-list.known-skills";
export const UNIQUE_BOOKS = "reading-list.unique-books";
// In the order of the format text.
export const READING_LIST_RULES = [KNOWN_SKILLS, UNIQUE_BOOKS];
// The rule that a reading list breaks in its file alone: known-skills reads the skill graph too.
export const READING_LIST_FILE_RULES = [UNIQUE_BOOKS];

// Which rules of a reading list that passed its schema it breaks: a Map from each to what breaks it,
// the first breach of each. No two books have the same title and author, each compared as it is written
// (reading-list.unique-books); and, when skillGraph is given — the module's skill graph, or null for
// a module that has none and so no skills —, every skill that a book names is one of the module's
// (reading-list.known-skills).
export function readingListBreaches(readingList, skillGraph = undefined) {
  const breaches = new Map();
  const { books } = readingList;
  const seen = new Map();
  for (const [at, { title, author }] of books.entries()) {
    const key = JSON.stringify([title, author]);
    if (seen.has(key)) {
      breaches.set(UNIQUE_BOOKS, `#/books/${at}: the book ${JSON.stringify(title)} by ${JSON.stringify(author)} stands at #/books/${seen.get(key)} already`);
      break;
    }
    seen.set(key, at);
  }
  if (skillGraph === undefined) return breaches;
  const skills = skillGraph === null ? {} : skillGraph.skills;
  for (const [at, book] of books.entries()) {
    const unknown = (book.skills ?? []).find((id) => !Object.hasOwn(skills, id));
    if (unknown !== undefined) {
      breaches.set(KNOWN_SKILLS, `#/books/${at}: ${unknown} is no skill of the module`);
      break;
    }
  }
  return breaches;
}
