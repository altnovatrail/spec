// A course: modules, one for each school grade, joined into one line of learning. The rule of a
// course that its schema cannot say.

export const COURSE_PART = "course";
export const COURSE_GRADES = "course.grades";
export const COURSE_TRANSLATIONS = "course.translations";
// In the order of the format text.
export const COURSE_RULES = [COURSE_GRADES, COURSE_TRANSLATIONS];

// The languages of a course: its explanation language and the language of each translation.
export const courseLanguagesOf = (course) => [course?.languages?.explanation, ...Object.keys(course?.translations ?? {})].filter((language) => typeof language === "string");

// Which rules of a course it breaks: a Map from each to what breaks it. Its grades stand in
// ascending order, no grade twice, and no module stands at two grades (course.grades); and no
// translation is in its explanation language (course.translations).
export function courseBreaches(course) {
  const breaches = new Map();
  const grades = Array.isArray(course?.grades) ? course.grades : [];
  const modules = new Map();
  for (const [at, { grade, module }] of grades.entries()) {
    if (at > 0 && !(grades[at - 1].grade < grade)) {
      breaches.set(COURSE_GRADES, `#/grades/${at}: grade ${grade} stands after grade ${grades[at - 1].grade}, and the grades stand in ascending order, each once`);
      break;
    }
    if (modules.has(module)) {
      breaches.set(COURSE_GRADES, `#/grades/${at}: ${module} stands at grade ${modules.get(module)} already, and a module stands at one grade`);
      break;
    }
    modules.set(module, grade);
  }
  const explanation = course?.languages?.explanation;
  if (explanation !== undefined && Object.hasOwn(course?.translations ?? {}, explanation)) {
    breaches.set(COURSE_TRANSLATIONS, `#/translations/${explanation}: a translation into ${explanation}, the course's explanation language, in which its title and description stand already`);
  }
  return breaches;
}
