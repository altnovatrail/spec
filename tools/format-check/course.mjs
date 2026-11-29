// A course: modules, one for each school grade, joined into one line of learning. The rule of a
// course that its schema cannot say.

export const COURSE_PART = "course";
export const COURSE_GRADES = "course.grades";
// In the order of the format text.
export const COURSE_RULES = [COURSE_GRADES];

// Which rules of a course it breaks: a Map from each to what breaks it. Its grades stand in
// ascending order, no grade twice, and no module stands at two grades (course.grades).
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
  return breaches;
}
