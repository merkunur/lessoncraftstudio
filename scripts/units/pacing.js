/**
 * How many class days a lesson carries, and how many weeks a unit takes (Daily Teaching System, Part 4.8).
 *
 * The rule is a US teacher-reviewer's (2026-11-12, scripts/units/year/reviews/en.review-1.json), who rejected a flat
 * three days per lesson as padding:
 *   - two class days are the base of every lesson: a TEACH day (the classroom tool, the first practice page done
 *     together) and a PRACTICE-AND-CHECK day (the page at the child's level, the screen task, the check-up page);
 *   - a lesson earns a third day, to RESPOND to what the check showed (re-teach with the tool and a fresh page from
 *     the worksheet maker; a harder page for the rest), only when it holds the material for it: a classroom tool,
 *     the page at more than one level, a check-up page (the day acts on it) and a worksheet maker;
 *   - a Kindergarten lesson is two days (its second day is hands-on, at stations);
 *   - a WRITING lesson whose pages take three days carries three (2026-11-17): the year design gives a draft two
 *     sittings (plan or read on day 1, draft on days 2 and 3), and the teacher who read the pages wrote her notes
 *     to those days. Such a lesson says so in its unit definition ("days": 3); assemble.js accepts it only from
 *     Grade 1 on and only with two page types, and marks the lesson writeDays: 3. Its third day is the rest of the
 *     piece of writing, not a reteach day;
 *   - an INVESTIGATION lesson of a content area (science, social studies, health) carries three sessions where the
 *     year design gives it three (2026-11-24: design.en.science.json, read by one US teacher-reviewer per subject,
 *     gives the Grade 1 tests and builds a third session: build, test, test again). Its unit definition says so
 *     ("days": 3); assemble.js accepts it only from Grade 1 on, only in a content area and only for a lesson with a
 *     hands-on routine, and marks the lesson investigateDays: 3. Its third session is the rest of the investigation;
 *   - a unit ends with three days: review, the unit check, and a day to act on the check.
 * A unit's weeks are its days divided by the sessions a class has in a week, said as a whole number ("about N
 * weeks"): five, except mathematics in the Swedish förskoleklass, which has no timetable by subject and does
 * mathematics two or three times a week (three is counted).
 * A German and a Swedish teacher read the rule on 2026-11-12 (scripts/units/year/reviews/pacing.review-1.json):
 * it fits Klasse 1 to 3 and årskurs 1 to 3 unchanged; the förskoleklass week is the one change.
 */
'use strict';
const UNIT_END_DAYS = 3;
function lessonDays(grade, lesson) {
  if (String(grade) === 'K' || String(grade) === 'P') return 2;
  const levels = (lesson.paper || []).some((p) => p.easy || p.hard);
  if (lesson.writeDays === 3 || lesson.investigateDays === 3) return 3;
  return lesson.tool && levels && lesson.exit && lesson.maker ? 3 : 2;
}
const unitDays = (grade, lessons) => lessons.reduce((n, l) => n + lessonDays(grade, l), 0) + UNIT_END_DAYS;
// The content areas (Stage D, 2026-11-23) have fewer sessions a week than the daily blocks: science 3, social studies 2,
// health 1, in every grade (the year designs' `pacing.daysPerWeek`, scripts/units/year/design.en.<subject>.json,
// read by one US teacher-reviewer per subject). A lesson is still two sessions, and a unit still ends with three.
// German Sachunterricht (2026-12-08): three sessions a week in Klasse 1 to 3 (design.de.sachunterricht.json pacing).
const SUBJECT_SESSIONS = { science: 3, social: 2, health: 1, sachunterricht: 3 };
// English Grade 3 social studies (2026-12-14): three sessions a week. The site's last grade carries the whole C3 3-5
// band (economics and historical sources included: the curriculum triage of 2026-12-14), which two sessions cannot
// hold in a school year (design.en.social.json pacing, grade "3").
// English Kindergarten and Grade 1 literacy (2026-12-14): the US ELA block of these grades is 90-120 minutes a day, a
// word-study (phonics, handwriting, language) part and a reading, writing and talk part. Once the curriculum lines of
// Common Core (speaking and listening, language, shared research) are taught as lessons of their own, both parts carry a
// lesson on some days: one day a week in Kindergarten (6 sessions), two in Grade 1 (7). Without it the two plans ran 34
// and 41 weeks, longer than a school year.
// Grades 2 and 3 (2026-12-15, curriculum batch T3): the same 90-120 minute block, one double day a week (6 sessions);
// without it the two plans ran 36 and 34 weeks, now 30 each.
const GRADE_SESSIONS = { 'en:social:3': 3, 'en:literacy:K': 6, 'en:literacy:1': 7, 'en:literacy:2': 6, 'en:literacy:3': 6 };
const sessionsAWeek = (grade, ctx) => {
  if (ctx && GRADE_SESSIONS[ctx.loc + ':' + ctx.subject + ':' + grade]) return GRADE_SESSIONS[ctx.loc + ':' + ctx.subject + ':' + grade];
  if (ctx && SUBJECT_SESSIONS[ctx.subject]) return SUBJECT_SESSIONS[ctx.subject];
  return ctx && ctx.loc === 'sv' && ctx.subject === 'math' && String(grade) === 'K' ? 3 : 5;
};
const unitWeeks = (grade, lessons, ctx) => Math.max(1, Math.round(unitDays(grade, lessons) / sessionsAWeek(grade, ctx)));
// A PRESCHOOL THEME unit (Stage D-4, 2026-11-25; plan decision 5) is a theme WEEK, or two: its four lessons (literacy,
// math, science and our world, fine motor and art) are daily blocks that run every day of the week, and the unit has
// no end days (a preschool theme has no unit check; the teacher keeps the observation checklist during the week).
const THEME_SUBJECT = 'theme';
const themeDays = (weeks) => 5 * weeks;
module.exports = { UNIT_END_DAYS, lessonDays, unitDays, unitWeeks, sessionsAWeek, THEME_SUBJECT, themeDays };
