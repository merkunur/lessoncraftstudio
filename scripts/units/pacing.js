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
 * weeks"): five, except where GRADE_SESSIONS or SUBJECT_SESSIONS below names another number (the Swedish förskoleklass
 * did mathematics three times a week until its whole year was placed on 2026-12-22).
 * A German and a Swedish teacher read the rule on 2026-11-12 (scripts/units/year/reviews/pacing.review-1.json):
 * it fits Klasse 1 to 3 and årskurs 1 to 3 unchanged; the förskoleklass week is the one change.
 */
'use strict';
const UNIT_END_DAYS = 3;
// English health (2026-12-15, Texas batch TX1): a K-3 health lesson is ONE period (30-45 minutes: the box read aloud,
// the page, the talk routine), and health has two periods a week. The Texas Health Education TEKS (84 more lines) made
// the grades carry 21 to 45 health lessons; at two sessions a lesson and one a week they ran 51 to 108 weeks. One
// session a lesson, two a week (the 40-50 hours a year the national health-education guidance asks for in K-3) brings
// them to 15-32 weeks. An investigation or writing lesson keeps its three sessions.
const ONE_SESSION_LESSON = new Set(['en:health']);
// Swedish NO and SO in förskoleklass (2026-12-22, the whole year placed: 48 NO and 41 SO lessons): a lesson is ONE session,
// except where its own routine is written for two ("Pass 1: … Pass 2: …"). There is no timetable by subject in this year.
// The same from åk 1 to 3 since the whole year is placed (2026-12-22): "Pass 3:" makes three sessions.
const BY_ROUTINE = new Set(['sv:science', 'sv:social']);
// A PLANNED school year (2026-12-22, Dutch rekenen, asked by the native reviewer: groep 4 and 5 ran 46 and 47 weeks, and a school
// year has 40). A plan with `free` weeks (the start, the three checks of the year, spare weeks) is a whole school year, and its
// units say in their definitions what each lesson takes: `planDays` (1 to 4 days), `withLesson` (two lessons are one: one
// instruction, two sheets; 0 days of its own), `extra` (stays on the unit's page, outside the weeks and the checks) or
// `start` (no lesson but a few minutes at the start of others: its text says when). `endDays` on the unit: the days of its end.
const noDays = (lesson) => !!(lesson.extra || lesson.withLesson || lesson.start);
function lessonDays(grade, lesson, ctx) {
  if (noDays(lesson)) return 0;
  if (lesson.planDays) return lesson.planDays;
  if (ctx && ONE_SESSION_LESSON.has(ctx.loc + ':' + ctx.subject) && lesson.writeDays !== 3 && lesson.investigateDays !== 3) return 1;
  if (ctx && BY_ROUTINE.has(ctx.loc + ':' + ctx.subject)) return /\bPass 3:/.test(lesson.routine || '') ? 3 : /\bPass 2:/.test(lesson.routine || '') ? 2 : 1;
  if (String(grade) === 'K' || String(grade) === 'P') return 2;
  const levels = (lesson.paper || []).some((p) => p.easy || p.hard);
  if (lesson.writeDays === 3 || lesson.investigateDays === 3) return 3;
  return lesson.tool && levels && lesson.exit && lesson.maker ? 3 : 2;
}
const unitDays = (grade, lessons, ctx) => lessons.reduce((n, l) => n + lessonDays(grade, l, ctx), 0) + ((ctx && ctx.endDays) || UNIT_END_DAYS);
// The content areas (Stage D, 2026-11-23) have fewer sessions a week than the daily blocks: science 3, social studies 2,
// health 1, in every grade (the year designs' `pacing.daysPerWeek`, scripts/units/year/design.en.<subject>.json,
// read by one US teacher-reviewer per subject). A lesson is still two sessions, and a unit still ends with three.
// German Sachunterricht (2026-12-08): three sessions a week in Klasse 1 to 3 (design.de.sachunterricht.json pacing).
const SUBJECT_SESSIONS = { science: 3, social: 2, health: 1, sachunterricht: 3 };
// English health: two periods a week (2026-12-15, see ONE_SESSION_LESSON above).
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
// English social studies (2026-12-15, Texas batch TX2): the Texas TEKS social studies lines are taught as lessons of
// their own, so social studies runs more often, as Texas schools keep it (it alternates with science): on average 2.25
// sessions a week in Kindergarten (two, three every fourth week), 2.75 in Grade 1 (three, two every fourth week), 3.25
// in Grade 2 and 3.75 in Grade 3 (three or four). The averages fill each year's teaching weeks (28, Grade 3 29) without
// passing the weeks the grade has sub days for: K 29, G1 30, G2 32, G3 30 weeks (at 2-3 a week they ran 33, 40, 51, 37).
// English math and science (2026-12-15, Texas batch TX3, 94 TEKS lines as lessons of their own) and social studies
// again: each plan must fill its teaching weeks and stay within the weeks its grade has sub days for (K 30, G1 30, G2 32,
// G3 31; TRAPS). Math keeps a daily lesson plus a second short lesson on some days (K 5.25, G1 6, G2 6, G3 5.5 a week);
// science runs three or four periods a week (K 3.25, G1 3.75, G2 3.5, G3 4); social studies K 2.35, G2 3.5, G3 4.
// English (2026-12-16, Texas batches TX5 + TX6, the 20 lessons moved to their own grade and the 8 splits): literacy
// K 7.7 and G1 8.5, social K 2.5 and G3 4.15 sessions a week, so every plan stays within the grade's sub-day weeks
// (K literacy 32 → 29, G1 literacy 34 → 30, K social 31 → 30, G3 social 32 → 31).
// English TX7 (2026-12-16): the 37 new Texas lessons raised K/G1 science and social and G2/G3 social; sessions per
// week raised so each plan stays inside the weeks its substitute days cover (K and G1 30, G2 32, G3 31).
// English literacy (2026-12-15, Texas batch TX4, 103 TEKS ELAR lines as lessons of their own): the Texas ELAR block is
// a reading and a writing part (often 120 minutes or more), so most days carry two literacy lessons: K 7, G1 8, G2 7,
// G3 7.75 a week. At 6/7/6/6 the four plans ran 38, 34, 38 and 39 weeks; now 30, 30, 29 and 29 (within the sub-day weeks).
// Swedish NO and SO (2026-12-21): the year designs' `pacing.daysPerWeek` (design.sv.no.json, design.sv.so.json, from the
// timplan): two in åk 1 to 3, each subject. The whole förskoleklass year (2026-12-22): svenska 7 short sessions a week
// (one a day and a second one on two days: a language game and the page), matematik 5, NO two or three (2.5) and SO two,
// three every other or third week (2.4). Before, with a third of the lessons, they were 5, 3, 1.1 and 1.1.
// The whole NO and SO years of åk 1 to 3 (2026-12-22, 182 more lessons): NO with teknik and idrott och hälsa's theory 3.4,
// 3.4 and 3.7 sessions a week, SO 3.1, 3.2 and 3.2, so each plan runs 30 to 33 weeks.
// French CP français (2026-12-22, the whole year placed: 112 lessons in 14 units): the timetable gives ten hours of français
// a week, two séances a day on most days (the sound or the text of the day, then language, writing or speaking): 7.7 a
// week, so the year runs the 36 school weeks of the year design (YEAR-ADAPT.fr.literacy.md).
// Swedish svenska, åk 1 to 3 (2026-12-22, the whole year placed: 79, 82 and 81 lessons with two units of Bild): the timplan gives
// svenska far more than five lessons a week in lågstadiet, so on one day a week there are two: 6.3, 6.2 and 6.2 sessions, 32 or 33 weeks.
// French mathématiques (2026-12-22): cycle 2 has five hours of maths a week, that is 300 minutes or 6.7 sessions of 45 minutes, so
// CP, CE1 and CE2 run at 6.7 (before: 5, and CP and CE1 ran 42 and 43 weeks). Grande section: one short session a day in the workshop
// time and a second one now and then, 5.2. Two units run side by side (numbers beside geometry, measures or data, CALENDAR below),
// so every plan ends in week 36.
const GRADE_SESSIONS = { 'it:science:3': 2.5, 'it:social:3': 2.5, 'it:science:2': 2.5, 'it:social:2': 2.5, 'it:literacy:3': 7, 'it:math:3': 5, 'it:thinking:3': 3, 'it:literacy:2': 7, 'it:math:2': 5, 'it:thinking:2': 3, 'it:science:1': 2.5, 'it:social:1': 2.5, 'it:science:K': 2, 'it:social:K': 2, 'it:math:K': 3, 'it:thinking:K': 3, 'it:literacy:K': 5, 'it:literacy:1': 8, 'it:math:1': 5, 'it:thinking:1': 3, 'da:science:3': 2, 'da:social:3': 2.5, 'da:science:2': 2, 'da:social:2': 2, 'da:science:K': 2, 'da:social:K': 2, 'da:science:1': 2, 'da:social:1': 2, 'da:math:2': 5, 'da:math:3': 5, 'da:thinking:K': 2.5, 'da:thinking:1': 3, 'da:thinking:2': 3, 'da:thinking:3': 3, 'da:math:K': 2.5, 'da:math:1': 5, 'da:literacy:3': 7.5, 'da:literacy:2': 7.5, 'da:literacy:1': 8, 'fi:literacy:3': 6, 'fi:science:K': 2.6, 'fi:social:K': 2, 'fi:math:K': 4.7, 'fi:thinking:K': 5, 'fi:science:3': 3, 'fi:social:3': 1.5, 'fi:science:2': 2.6, 'fi:social:2': 1.3, 'fi:science:1': 2.6, 'fi:social:1': 1.2, 'fi:literacy:2': 7.5, 'fi:literacy:1': 7.5, 'fi:math:3': 4, 'fi:thinking:3': 3, 'fi:math:2': 3.5, 'fi:thinking:2': 3, 'fi:math:1': 3.5, 'fi:thinking:1': 3, 'no:science:3': 3, 'no:social:3': 3, 'nl:science:K': 2.6, 'nl:social:K': 2.6, 'nl:science:3': 2.25, 'nl:social:3': 2.6, 'nl:science:2': 2.25, 'nl:social:2': 2.1, 'no:science:2': 3, 'no:social:2': 3, 'nl:science:1': 2.25, 'nl:social:1': 2,'no:science:1': 3, 'no:social:1': 3, 'fr:science:3': 3, 'fr:social:3': 3, 'fr:science:2': 3, 'fr:social:2': 3, 'fr:science:1': 3, 'fr:social:1': 3, 'fr:science:K': 4.3, 'fr:social:K': 4, 'fr:math:K': 5.2, 'fr:math:1': 6.7, 'fr:math:2': 6.7, 'fr:math:3': 6.7, 'sv:literacy:1': 6.3, 'sv:literacy:2': 6.2, 'sv:literacy:3': 6.2, 'fr:literacy:1': 7.7, 'sv:literacy:K': 7, 'sv:math:K': 5, 'sv:science:K': 2.5,'sv:science:1': 3.4, 'sv:science:2': 3.4, 'sv:science:3': 3.7, 'sv:social:K': 2.4,'sv:social:1': 3.1, 'sv:social:2': 3.2, 'sv:social:3': 3.2, 'en:health:K': 2, 'en:health:1': 2, 'en:health:2': 2, 'en:health:3': 2, 'en:social:K': 2.7, 'en:social:1': 2.95, 'en:social:2': 3.65, 'en:social:3': 4.45, 'en:literacy:K': 7.7, 'en:literacy:1': 8.5, 'en:literacy:2': 7, 'en:literacy:3': 7.75, 'en:math:K': 5.25, 'en:math:1': 6, 'en:math:2': 6, 'en:math:3': 5.5, 'en:science:K': 3.4, 'en:science:1': 3.9, 'en:science:2': 3.5, 'en:science:3': 4 };
const sessionsAWeek = (grade, ctx) => {
  if (ctx && GRADE_SESSIONS[ctx.loc + ':' + ctx.subject + ':' + grade]) return GRADE_SESSIONS[ctx.loc + ':' + ctx.subject + ':' + grade];
  if (ctx && SUBJECT_SESSIONS[ctx.subject]) return SUBJECT_SESSIONS[ctx.subject];
  return ctx && ctx.loc === 'sv' && ctx.subject === 'math' && String(grade) === 'K' ? 3 : 5;
};
// A CALENDAR (2026-12-22, French CP français, asked by its native reviewer): the units of a period run side by side (the
// sounds every day, and beside them handwriting, grammar, comprehension or writing), so the weeks of a unit are not its
// sessions divided by a full timetable. Each unit names its first and its last school week: about five weeks for 15
// letter-sounds, 15 of them before the autumn holidays (week 7). School weeks are counted, never dates: the holidays of
// the three zones differ. 275 sessions in 36 weeks, at most eleven a week. A plan with a calendar shows overlapping weeks.
const CALENDAR = { 'itk-ita-parlare': [33, 34], 'it3-sci-materia': [1, 4], 'it3-sci-acqua': [5, 8], 'it3-sci-terra': [9, 11], 'it3-sci-corpo': [12, 15], 'it3-sci-forze': [16, 18], 'it3-sci-energia': [19, 22], 'it3-sci-piante': [23, 25], 'it3-sci-animali': [26, 29], 'it3-sci-cielo': [30, 31], 'it3-sci-sicurezza': [32, 34], 'it3-soc-fonti': [1, 3], 'it3-soc-preistoria': [4, 8], 'it3-soc-diritti': [9, 12], 'it3-soc-civilta': [13, 16], 'it3-soc-carte': [17, 20], 'it3-soc-italia': [21, 25], 'it3-soc-stato': [26, 29], 'it3-soc-lavoro': [30, 31], 'it3-soc-patrimonio': [32, 34], 'it2-sci-autunno': [1, 5], 'it2-sci-corpo': [6, 10], 'it2-sci-acqua': [11, 14], 'it2-sci-aria-cielo': [15, 18], 'it2-sci-costruire': [19, 22], 'it2-sci-energia': [23, 25], 'it2-sci-piante': [26, 29], 'it2-sci-animali': [30, 32], 'it2-sci-estate': [33, 34], 'it2-soc-classe': [1, 4], 'it2-soc-carte': [5, 10], 'it2-soc-tempo': [11, 14], 'it2-soc-una-volta': [15, 17], 'it2-soc-sicurezza': [18, 22], 'it2-soc-italia': [23, 27], 'it2-soc-lavoro': [28, 30], 'it2-soc-costituzione': [31, 34], 'it3-ita-libri': [1, 2], 'it3-ita-racconto': [3, 4], 'it3-ita-ortografia': [4, 6], 'it3-ita-nomi': [6, 8], 'it3-ita-verbi': [9, 11], 'it3-ita-frase': [11, 12], 'it3-ita-punteggiatura': [13, 14], 'it3-ita-scrivere-racconto': [15, 17], 'it3-ita-tradizione': [17, 19], 'it3-ita-lessico': [19, 21], 'it3-ita-poesia-teatro': [21, 23], 'it3-ita-autori': [23, 24], 'it3-ita-studiare': [24, 26], 'it3-ita-informare': [27, 28], 'it3-ita-corrispondenza': [29, 30], 'it3-ita-esporre': [31, 32], 'it3-ita-lingue-corsivo': [33, 34], 'it3-mat-numeri-1000': [1, 3], 'it3-mat-colonna-1000': [4, 6], 'it3-mat-tabelline': [7, 10], 'it3-mat-divisione': [11, 12], 'it3-mat-moltiplicazione-colonna': [13, 14], 'it3-mat-divisione-colonna': [15, 17], 'it3-mat-migliaia': [18, 19], 'it3-mat-geometria': [20, 21], 'it3-mat-perimetro-area': [22, 23], 'it3-mat-misure': [24, 25], 'it3-mat-tempo-temperatura': [26, 27], 'it3-mat-frazioni': [28, 29], 'it3-mat-decimali-euro': [30, 31], 'it3-mat-dati-probabilita': [32, 33], 'it3-mat-coordinate-coding': [34, 34], 'it3-rag-strategie': [15, 17], 'it2-ita-ripartiamo': [1, 2], 'it2-ita-leggere-meglio': [2, 4], 'it2-ita-c-g': [4, 6], 'it2-ita-mp-qu-doppie': [6, 8], 'it2-ita-h-apostrofo': [8, 9], 'it2-ita-parlare': [10, 11], 'it2-ita-racconti': [12, 14], 'it2-ita-frase': [15, 16], 'it2-ita-nomi': [17, 18], 'it2-ita-corsivo': [18, 19], 'it2-ita-verbi': [19, 21], 'it2-ita-aggettivi': [21, 22], 'it2-ita-fiabe': [23, 24], 'it2-ita-poesie': [25, 25], 'it2-ita-parole': [26, 27], 'it2-ita-animali': [27, 29], 'it2-ita-istruzioni': [29, 31], 'it2-ita-storie': [31, 33], 'it2-ita-dizionario': [33, 33], 'it2-ita-lingue': [34, 34], 'it2-mat-ripartiamo': [1, 3], 'it2-mat-calcolo-mentale': [4, 6], 'it2-mat-colonna': [7, 9], 'it2-mat-problemi': [10, 12], 'it2-mat-figure': [13, 15], 'it2-mat-dati': [16, 17], 'it2-mat-moltiplicazione': [18, 19], 'it2-mat-tabelline': [20, 22], 'it2-mat-divisione': [23, 24], 'it2-mat-oltre-100': [25, 26], 'it2-mat-misure': [27, 29], 'it2-mat-tempo': [30, 31], 'it2-mat-euro': [32, 33], 'it2-mat-percorsi': [34, 34], 'it2-rag-prova': [20, 21], 'it1-sci-autunno': [1, 4], 'it1-sci-corpo': [5, 8], 'it1-sci-materiali': [9, 13], 'it1-sci-inverno': [14, 17], 'it1-sci-luce-suono': [18, 21], 'it1-sci-animali': [22, 25], 'it1-sci-primavera': [26, 29], 'it1-sci-salute': [30, 32], 'it1-sci-ambiente': [33, 34], 'it1-soc-scuola': [1, 4], 'it1-soc-tempo': [5, 8], 'it1-soc-strada': [9, 11], 'it1-soc-feste': [12, 16], 'it1-soc-famiglia': [17, 20], 'it1-soc-paese': [21, 24], 'it1-soc-racconti': [25, 26], 'it1-soc-italia': [27, 29], 'it1-soc-insieme': [30, 32], 'it1-soc-lavoro': [33, 34], 'it1-ita-r-v-p-t': [7, 8], 'it1-ita-f-d-b-z': [9, 11], 'it1-ita-storie-inverno': [12, 14], 'it1-ita-minuscolo': [15, 16], 'it1-ita-c-g': [16, 18], 'it1-ita-corsivo': [18, 22], 'it1-ita-gn-gli-sc': [19, 20], 'it1-ita-qu-cu': [21, 22], 'it1-ita-doppie': [22, 24], 'it1-ita-gruppi': [24, 25], 'it1-ita-frasi': [25, 26], 'it1-ita-nomi': [26, 27], 'it1-ita-h-accento-apostrofo': [28, 29], 'it1-ita-leggere-storie': [29, 30], 'it1-ita-informazioni': [30, 31], 'it1-ita-parole': [31, 32], 'it1-ita-alfabeto': [32, 32], 'it1-ita-scrivo': [32, 33], 'it1-ita-fine-anno': [34, 34], 'itk-sci-autunno': [1, 4], 'itk-sci-corpo': [5, 8], 'itk-sci-salute': [9, 12], 'itk-sci-inverno': [13, 16], 'itk-sci-materiali': [17, 22], 'itk-sci-luce': [23, 25], 'itk-sci-primavera': [26, 30], 'itk-sci-animali': [31, 34], 'itk-soc-accoglienza': [1, 4], 'itk-soc-famiglia': [5, 7], 'itk-soc-emozioni': [8, 12], 'itk-soc-tempo': [13, 16], 'itk-soc-sicurezza': [17, 20], 'itk-soc-paese': [21, 24], 'itk-soc-insieme': [25, 28], 'itk-soc-mondo': [29, 31], 'itk-soc-saluto': [32, 34], 'itk-mat-dove-sono': [1, 3], 'itk-mat-quanti-sono': [4, 6], 'itk-mat-piu-meno': [7, 8], 'itk-mat-forme': [9, 11], 'itk-mat-ritmi': [12, 14], 'itk-mat-numeri': [15, 18], 'itk-mat-numeri-nascosti': [19, 20], 'itk-mat-aggiungo-tolgo': [21, 23], 'itk-mat-misuro': [24, 26], 'itk-mat-tempo-dati': [27, 29], 'itk-mat-oltre-dieci': [30, 32], 'itk-mat-giochi-bottega': [33, 34], 'itk-rag-guarda-pensa': [17, 19], 'itk-ita-accoglienza': [1, 2], 'itk-ita-orecchie': [3, 4], 'itk-ita-filastrocche': [5, 7], 'itk-ita-storie': [8, 10], 'itk-ita-sillabe': [11, 13], 'itk-ita-pregrafismo': [14, 16], 'itk-ita-nome': [17, 18], 'itk-ita-parole': [19, 21], 'itk-ita-teatro': [22, 23], 'itk-ita-suoni': [24, 26], 'itk-ita-libri': [27, 29], 'itk-ita-racconto': [30, 32], 'itk-ita-lingue': [35, 36], 'it1-ita-vocali': [1, 2], 'it1-ita-parlare': [3, 3], 'it1-ita-m-l-s-n': [4, 5], 'it1-ita-rime': [6, 6], 'it1-mat-numeri-0-10': [1, 3], 'it1-mat-amici-del-10': [4, 5], 'it1-mat-piu-meno-10': [6, 8], 'it1-mat-problemi-10': [9, 10], 'it1-mat-spazio-linee': [11, 12], 'it1-mat-figure': [13, 14], 'it1-mat-decina-20': [15, 17], 'it1-mat-addizioni-20': [18, 20], 'it1-mat-sottrazioni-20': [21, 23], 'it1-mat-problemi-20': [24, 25], 'it1-mat-misure': [26, 27], 'it1-mat-tempo': [28, 29], 'it1-mat-numeri-100': [30, 31], 'it1-mat-calcolo-100': [32, 32], 'it1-mat-euro': [33, 33], 'it1-mat-dati-caso': [34, 34], 'it1-rag-indizi': [18, 20], 'da3-nat-forsker': [1, 3], 'da3-nat-soe-og-skov': [4, 7], 'da3-nat-krop': [8, 11], 'da3-nat-rum': [12, 14], 'da3-nat-vand': [15, 18], 'da3-nat-energi': [19, 22], 'da3-nat-design': [23, 26], 'da3-nat-kort': [27, 30], 'da3-nat-foraar': [31, 35], 'da3-nat-vadehav': [36, 40], 'da3-his-spor': [1, 3], 'da3-sam-trafik': [4, 7], 'da3-his-oldtid': [8, 11], 'da3-his-vikinger': [12, 14], 'da3-kri-historie': [15, 17], 'da3-his-boern': [18, 20], 'da3-sam-krop': [21, 24], 'da3-kri-bibel': [25, 27], 'da3-kri-filosofi': [28, 31], 'da3-his-besaettelse': [32, 34], 'da3-sam-job': [35, 37], 'da3-sam-folkestyre': [38, 40], 'da2-nat-skov': [1, 4], 'da2-nat-mad': [5, 8], 'da2-nat-krop': [9, 12], 'da2-nat-himmel': [13, 15], 'da2-nat-sund': [16, 19], 'da2-nat-vand': [20, 24], 'da2-nat-teknik': [25, 29], 'da2-nat-danmark': [30, 33], 'da2-nat-foraar': [34, 37], 'da2-nat-kyst': [38, 40], 'da2-sam-demokrati': [1, 4], 'da2-sam-trafik': [5, 9], 'da2-sam-foer': [10, 14], 'da2-kri-lys': [15, 18], 'da2-kri-gt': [19, 22], 'da2-sam-venner': [23, 26], 'da2-kri-nt': [27, 29], 'da2-sam-penge': [30, 34], 'da2-kri-livet': [35, 40], 'dak-nat-mad': [1, 5], 'dak-nat-efteraar': [6, 10], 'dak-nat-krop': [11, 15], 'dak-nat-lys': [16, 18], 'dak-nat-vejr': [19, 22], 'dak-nat-forsker': [23, 26], 'dak-nat-affald': [27, 30], 'dak-nat-foraar': [31, 36], 'dak-nat-sommer': [37, 40], 'dak-sam-klassen': [1, 6], 'dak-sam-trafik': [7, 12], 'dak-sam-rettigheder': [13, 18], 'dak-sam-fester': [19, 23], 'dak-sam-foelelser': [24, 28], 'dak-sam-familie': [29, 32], 'dak-sam-byen': [33, 37], 'dak-sam-snart': [38, 40], 'da1-nat-efteraar': [1, 8], 'da1-nat-krop': [9, 11], 'da1-nat-himmel': [12, 16], 'da1-nat-vinterdyr': [17, 19], 'da1-nat-sund': [20, 24], 'da1-nat-lys-lyd': [25, 27], 'da1-nat-foraar': [28, 31], 'da1-nat-ting': [32, 36], 'da1-nat-dyr': [37, 40], 'da1-sam-klassen': [1, 4], 'da1-sam-trafik': [5, 8], 'da1-sam-familie': [9, 12], 'da1-kri-jul': [13, 18], 'da1-kri-undren': [19, 21], 'da1-sam-krop': [22, 25], 'da1-kri-paaske': [26, 28], 'da1-kri-bibel': [29, 33], 'da1-sam-stedet': [34, 40],
  // da-units-math-23 >> Matematik, 2. and 3. klasse, and the units of thinking tasks (2026-12-29): 40 school weeks from about 10 August; the holidays fall after about week 9 (efterårsferie), 18 (jul), 24 (vinterferie) and 28 or 29 (påske).
  // 2. klasse: numbers and sums within 100 before multiplication, multiplication before sharing, numbers to 1.000 before measuring and money. 3. klasse: numbers to 1.000 and written sums, then all the tables before division, area and the large products.
  // The thinking units run beside the mathematics of the same weeks.
  'da2-mat-tal-100-igen': [1, 4], 'da2-mat-plus-minus-100': [5, 8], 'da2-mat-regnehistorier-100': [9, 11], 'da2-mat-talmoenstre': [12, 13], 'da2-mat-former': [14, 17], 'da2-mat-gange': [18, 20], 'da2-mat-dele': [21, 23], 'da2-mat-statistik-chance': [24, 26], 'da2-mat-klokken': [27, 29], 'da2-mat-tal-1000': [30, 32], 'da2-mat-maaling': [33, 36], 'da2-mat-penge': [37, 38], 'da2-mat-kort-koordinater': [39, 40],
  'da3-mat-tal-1000': [1, 3], 'da3-mat-plus-1000': [4, 6], 'da3-mat-minus-1000': [7, 9], 'da3-mat-tabeller-2-5': [10, 12], 'da3-mat-tabeller-6-9': [13, 16], 'da3-mat-division': [17, 19], 'da3-mat-statistik-chance': [20, 22], 'da3-mat-tid-temperatur': [23, 25], 'da3-mat-broeker': [26, 28], 'da3-mat-decimaltal': [29, 30], 'da3-mat-laengde-areal': [31, 33], 'da3-mat-vaegt-rumfang': [34, 35], 'da3-mat-geometri': [35, 37], 'da3-mat-moenstre': [38, 39], 'da3-mat-store-gangestykker': [39, 40],
  'dak-taenk-kig-og-find': [10, 13], 'da1-taenk-gaader': [16, 18], 'da2-taenk-proev-dig-frem': [16, 18], 'da3-taenk-strategier': [16, 19],
  // << da-units-math-23
  // da-units-math-k1 >> Matematik, børnehaveklassen and 1. klasse (2026-12-29): 40 school weeks from about 10 August; the holidays fall after about week 9 (efterårsferie, calendar week 42), 18 (jul), 24 (vinterferie, week 7 or 8) and 28 or 29 (påske, moves).
  // Børnehaveklassen: two or three short lessons a week; words for place and size first, amounts before numerals, the numerals written in January, 11 to 20 in March and April, water and measuring when it is warm.
  'dak-mat-hvor-er-den': [1, 3], 'dak-mat-antal-0-10': [4, 7], 'dak-mat-flere-faerre': [8, 10], 'dak-mat-former-byggeri': [11, 14], 'dak-mat-moenstre': [15, 18], 'dak-mat-tallene-skrives': [19, 22], 'dak-mat-talvenner-gemmeleg': [23, 24], 'dak-mat-laeg-til-tag-vaek': [25, 27], 'dak-mat-tallene-11-20': [28, 31], 'dak-mat-maal': [32, 34], 'dak-mat-dag-uge-data': [35, 37], 'dak-mat-spil-butik': [38, 40],
  // 1. klasse: about five lessons a week; numbers and sums to 10 before the autumn holiday, doubles before Christmas and the way over ten after it, the clock in March, numbers to 100 in April, metres and kroner after them.
  'da1-mat-tal-til-10': [1, 3], 'da1-mat-plus-minus-10': [4, 7], 'da1-mat-historier-diagrammer': [8, 10], 'da1-mat-tal-til-20': [10, 12], 'da1-mat-former': [13, 16], 'da1-mat-plus-20': [17, 20], 'da1-mat-minus-20': [21, 24], 'da1-mat-regnehistorier-20': [25, 26], 'da1-mat-ur-kalender': [27, 29], 'da1-mat-tal-til-100': [30, 32], 'da1-mat-talnavne': [33, 34], 'da1-mat-laengde-vaegt': [34, 36], 'da1-mat-penge': [37, 38], 'da1-mat-veje-chance': [39, 40],
  // da-units-math-k1 <<
  // da-units-lit-3 >> Dansk, 3. klasse (2026-12-28): 40 school weeks from about 10 August; the holidays fall after about week 9 (efterårsferie, calendar week 42), 18 (jul), 24 (vinterferie, week 7 or 8) and 28 or 29 (påske, moves).
  // Choosing books and reading to learn first, nouns and verbs before the autumn holiday, an exciting story and spelling in November, fairy tales and the Norse gods in the darkest weeks, small words and fact texts after New Year,
  // punctuation, poems, talks and word knowledge in spring, comics, letters, the net, handwriting and the Nordic languages in May and June. About seven or eight lessons a week of the ten the class has: the rest is own reading in small books, read-aloud and free writing.
  'da3-dan-boger': [1, 2], 'da3-dan-laese-laere': [3, 4], 'da3-dan-navneord': [5, 6], 'da3-dan-udsagnsord': [7, 9], 'da3-dan-spaending': [10, 12], 'da3-dan-stavning': [13, 15], 'da3-dan-eventyr': [16, 18], 'da3-dan-smaaord': [19, 20],
  'da3-dan-fakta': [21, 23], 'da3-dan-tegn': [24, 25], 'da3-dan-digte': [26, 27], 'da3-dan-mundtlig': [28, 29], 'da3-dan-ordkundskab': [30, 31], 'da3-dan-laesehastighed': [32, 32], 'da3-dan-tegneserie': [33, 34], 'da3-dan-modtager': [35, 36], 'da3-dan-net': [37, 37], 'da3-dan-skrift': [38, 38], 'da3-dan-norden': [39, 40],
  // da-units-lit-3 <<
  // da-units-lit-2 >> Dansk, 2. klasse (2026-12-28): 40 school weeks from about 10 August; the holidays fall after about week 9 (efterårsferie, calendar week 42), 18 (jul), 24 (vinterferie, week 7 or 8) and 28 or 29 (påske, moves).
  // Ways of reading first, spelling and sentences before New Year, fairy tales in the darkest weeks, own stories in January, talks in front of the class in February, word classes in March, words, poems and reading aloud in spring,
  // facts, recipes and letters in May and June. About seven or eight lessons a week of the ten the class has: the rest is own reading in small books, read-aloud and free writing.
  'da2-dan-laesestrategier': [1, 2], 'da2-dan-dobbelt': [3, 5], 'da2-dan-saetninger': [6, 8], 'da2-dan-stumme': [9, 11], 'da2-dan-lyde': [12, 14], 'da2-dan-laes-svar': [15, 17], 'da2-dan-eventyr': [18, 19], 'da2-dan-skrive': [20, 22],
  'da2-dan-mundtlig': [23, 24], 'da2-dan-navneord': [25, 26], 'da2-dan-udsagnsord': [27, 28], 'da2-dan-ordkundskab': [29, 30], 'da2-dan-digte': [31, 32], 'da2-dan-laese-hoejt': [33, 34], 'da2-dan-fakta': [35, 37], 'da2-dan-breve': [38, 39], 'da2-dan-film': [40, 40],
  // da-units-lit-2 <<
  // da-units-lit-1 >> Dansk, 1. klasse (2026-12-28): 40 school weeks from about 10 August; the holidays fall after about week 9 (efterårsferie, calendar week 42), 18 (jul), 24 (vinterferie, week 7 or 8) and 28 or 29 (påske, moves).
  // Letters and sounds first, all of them before December; read-aloud and the library in the dark weeks, spelling around New Year, the vowels and the soft d in February and March, sentences and stories in spring, own texts in April and May,
  // riddles and the class party in June. About eight lessons a week of the eleven the class has: the rest is own reading in small books, read-aloud and free writing.
  'da1-dan-bogstaver-1': [1, 3], 'da1-dan-tale-lytte': [4, 5], 'da1-dan-bogstaver-2': [6, 7], 'da1-dan-rim-stavelser': [8, 9], 'da1-dan-bogstaver-3': [10, 13], 'da1-dan-hoejtlaesning': [14, 16], 'da1-dan-ord': [17, 20], 'da1-dan-haandskrift': [21, 21],
  'da1-dan-vokaler': [22, 24], 'da1-dan-blodt-d': [25, 26], 'da1-dan-saetninger': [27, 28], 'da1-dan-historier': [29, 31], 'da1-dan-skrive': [32, 34], 'da1-dan-fakta': [35, 36], 'da1-dan-ordene': [37, 38], 'da1-dan-leg': [39, 40],
  // da-units-lit-1 <<
  // da-units-lit-k >> Dansk (sprog), børnehaveklassen (2026-12-28): 40 school weeks from about 10 August; the holidays fall after about week 9 (efterårsferie, calendar week 42), 18 (jul), 24 (vinterferie, week 7 or 8)
  // and 28 or 29 (påske, moves). Listening and the own name first, the pencil before the autumn holiday, tales in December, the many languages around 21 February, the rest of the alphabet and the sounds in March,
  // the first words in May, the book about me in the last week. Three to five short lessons of sprog a week: play and talk first, then the sheet.
  'dak-dan-lyttelege': [1, 2], 'dak-dan-navn': [3, 4], 'dak-dan-rim': [5, 6], 'dak-dan-blyant': [7, 9], 'dak-dan-bogstaver-1': [10, 12], 'dak-dan-stavelser': [13, 14], 'dak-dan-eventyr': [15, 18], 'dak-dan-boger': [19, 20], 'dak-dan-ord': [21, 23],
  'dak-dan-sprog': [24, 25], 'dak-dan-bogstaver-2': [26, 27], 'dak-dan-lyde': [28, 29], 'dak-dan-fortaelle': [30, 31], 'dak-dan-skrift': [32, 32], 'dak-dan-skrive': [33, 34], 'dak-dan-laese': [35, 36], 'dak-dan-fakta': [37, 38], 'dak-dan-skabe': [39, 39], 'dak-dan-bogen': [40, 40],
  // da-units-lit-k <<
  // fi-units-world-k >> Esiopetus: ympäristö, tekniikka and terveys; minä ja meidän yhteisömme with katsomuskasvatus and tunnetaidot (2026-12-27): weeks of 38 from the second week of August.
  // The holidays fall after about week 9 (syysloma), 18 (joulu), 24 (talviloma) and 28 (pääsiäinen, moves). The forest before the autumn holiday, the reflector when the clocks change, the rights of the child
  // beside 20 November, the flag before 6 December, snow and ice in January, sowing in April and May, traffic and the way to school at the end of the year.
  'fik-ymp-syksy': [1, 6], 'fik-ymp-ruoka': [7, 10], 'fik-ymp-valo': [11, 13], 'fik-ymp-keho': [14, 18], 'fik-ymp-talvi': [19, 22], 'fik-ymp-tutkijat': [23, 26], 'fik-ymp-tekniikka': [27, 28], 'fik-ymp-kevat': [29, 34], 'fik-ymp-turvassa': [35, 38],
  'fik-yht-ryhma': [1, 5], 'fik-yht-tunteet': [6, 9], 'fik-yht-perhe-ja-ennen': [10, 12], 'fik-yht-oikeudet': [13, 15], 'fik-kat-juhlat': [16, 21], 'fik-yht-lahella': [22, 27], 'fik-yht-media-ja-kauppa': [28, 31], 'fik-yht-kohti-koulua': [32, 38],
  // fi-units-world-k <<
  // fi-units-lit-k >> Kieli, esiopetus (2026-12-27): weeks of 38 from the second week of August; the holidays fall after about week 9 (syysloma), 18 (joulu), 24 (talviloma) and 28 (pääsiäinen, moves).
  // Listening games and the own name first, the pencil before the autumn holiday, tales in November, books before Christmas, the many languages around 21 February (week 24), sounds before letters. The unit for
  // those who want to read runs beside the pictures and the drama of May, the eskarikirja ends the year. A tuokio is a common start and a small group; a group picks one or two a week.
  'fik-kie-kuuntelu': [1, 2], 'fik-kie-nimi': [3, 4], 'fik-kie-lorut': [5, 6], 'fik-kie-kyna': [7, 9], 'fik-kie-tavut': [10, 11], 'fik-kie-sadut': [12, 14], 'fik-kie-kirjat': [15, 18], 'fik-kie-sanat': [19, 21], 'fik-kie-kielet': [22, 24],
  'fik-kie-kertominen': [25, 26], 'fik-kie-aanteet': [27, 28], 'fik-kie-kirjaimet': [29, 30], 'fik-kie-leikkikirjoitus': [31, 32], 'fik-kie-tieto': [33, 34], 'fik-kie-ilmaisu': [35, 36], 'fik-kie-lukemaan': [35, 37], 'fik-kie-eskarikirja': [37, 38],
  // fi-units-lit-k <<
  // fi-units-world-3 >> Ympäristöoppi (with terveystieto and turvataidot) and yhteiskunta with katsomusaineet, 3. luokka (2026-12-27): school weeks of 38 from the second week of August.
  // The holidays fall after about week 9 (syysloma), 18 (joulu), 24 (talviloma) and 28 (pääsiäinen, moves). The forest and its rights first, the body before the autumn holiday, planets on dark afternoons,
  // ice and steam in December, the bicycle and the water before the summer holiday. The way to independence and the vote stand around 6 December, the feasts and customs after the new year.
  'fi3-ymp-metsa': [1, 3], 'fi3-ymp-elaimet': [4, 6], 'fi3-ymp-keho': [7, 9], 'fi3-ymp-turvataidot': [10, 12], 'fi3-ymp-avaruus': [13, 14], 'fi3-ymp-aineet': [15, 17], 'fi3-ymp-energia': [18, 20], 'fi3-ymp-voimat': [21, 23], 'fi3-ymp-tekniikka': [24, 25], 'fi3-ymp-saa': [26, 27], 'fi3-ymp-suomi': [28, 30], 'fi3-ymp-kestava': [31, 33], 'fi3-ymp-pyora': [34, 35], 'fi3-ymp-vedet': [36, 38],
  'fi3-yht-esihistoria': [1, 5], 'fi3-kat-pohdimme': [6, 11], 'fi3-yht-suomi': [12, 17], 'fi3-kat-suomessa': [18, 24], 'fi3-yht-oikeudet': [25, 29], 'fi3-yht-kotiseutu': [30, 34], 'fi3-yht-media-ja-raha': [35, 38],
  // fi-units-world-3 <<
  // fi-units-world-2 >> Ympäristöoppi (with terveystieto and turvataidot) and yhteiskunta with katsomusaineet, 2. luokka (2026-12-27): school weeks of 38 from the second week of August.
  // The holidays fall after about week 9 (syysloma), 18 (joulu), 24 (talviloma) and 28 (pääsiäinen, moves). The forest while berries are ripe, fire and 112 when candles are lit, feelings beside the week of
  // the rights of the child, the polar night in December, sowing and small animals from the middle of April, water and helmet before the summer holiday.
  'fi2-ymp-metsa': [1, 4], 'fi2-ymp-keho': [5, 8], 'fi2-ymp-turvallisuus': [9, 11], 'fi2-ymp-tunnetaidot': [12, 14], 'fi2-ymp-taivas': [15, 17], 'fi2-ymp-vesi-ja-ilma': [18, 21], 'fi2-ymp-rakentaminen': [22, 25], 'fi2-ymp-ruoka': [26, 28], 'fi2-ymp-kestava': [29, 30], 'fi2-ymp-kevat': [31, 34], 'fi2-ymp-kartta': [35, 36], 'fi2-ymp-kesa': [37, 38],
  'fi2-yht-paatamme': [1, 5], 'fi2-yht-vanha-aika': [6, 12], 'fi2-kat-juhlat-ja-paikat': [13, 19], 'fi2-kat-pohdimme': [20, 26], 'fi2-yht-raha': [27, 31], 'fi2-yht-suomi-ja-maailma': [32, 38],
  // fi-units-world-2 <<
  // fi-units-world-1 >> Ympäristöoppi (with terveystieto and turvataidot) and yhteiskunta with katsomusaineet, 1. luokka (2026-12-26): school weeks of 38 from the second week of August.
  // The holidays fall after about week 9 (syysloma), 18 (joulu), 24 (talviloma) and 28 (pääsiäinen, moves). The way to school first, trees and mushrooms before the autumn holiday, the reflector when the
  // clocks change, feelings and safety beside the week of the rights of the child, ice in January, sowing in April. The feasts of spring run beside the other lessons from laskiainen on: their dates move.
  'fi1-ymp-koulutie': [1, 2], 'fi1-ymp-syksy': [3, 6], 'fi1-ymp-keho': [7, 9], 'fi1-ymp-valo': [10, 12], 'fi1-ymp-turvataidot': [13, 15], 'fi1-ymp-ruoka': [16, 18], 'fi1-ymp-talvi': [19, 22], 'fi1-ymp-tekniikka': [23, 25], 'fi1-ymp-vesi': [26, 27], 'fi1-ymp-elaimet': [28, 29], 'fi1-ymp-kevat': [30, 33], 'fi1-ymp-pihakartta': [34, 38],
  'fi1-yht-luokka': [1, 6], 'fi1-yht-perhe-ja-vanha-aika': [7, 13], 'fi1-yht-talven-juhlat': [14, 18], 'fi1-yht-media-ja-raha': [19, 23], 'fi1-kat-ihmettely': [24, 30], 'fi1-yht-kevaan-juhlat': [24, 38],
  // fi-units-world-1 <<
  // no-units-world-3 >> Naturfag (with mat og helse) and samfunnsfag (with KRLE and trafikk), 3. trinn (2026-12-23): school weeks of 38. Harvest and outdoor life in the first weeks (bonfire ban, berries), kroppen and etikk before
  // Christmas, the long history and sources from week 17, energy and materials in spring, flowers, pond and sea in weeks 34 to 38. Three sessions of 45 minutes a week in each plan.
  'no3-nat-hosting': [1, 5], 'no3-nat-forsker': [5, 9], 'no3-nat-dyrevelferd': [10, 12], 'no3-nat-kroppen': [12, 17], 'no3-nat-energi': [18, 21], 'no3-nat-krefter': [22, 27], 'no3-nat-vann': [27, 30], 'no3-nat-blande': [31, 34], 'no3-nat-planter-vann': [34, 38],
  'no3-sam-fellesskap': [1, 4], 'no3-sam-norge': [5, 9], 'no3-krle-livssyn': [9, 11], 'no3-krle-kunst-hoytid': [12, 14], 'no3-krle-etikk': [14, 16], 'no3-sam-forhistorie': [17, 21], 'no3-sam-kilder': [21, 24], 'no3-krle-fortellinger': [24, 27], 'no3-sam-nett-trafikk': [27, 30], 'no3-sam-demokrati': [30, 34], 'no3-sam-forbruk': [35, 38],
  // no-units-world-3 <<
  // no-units-world-k >> The last barnehage year, nature and society (2026-12-23): barnehage weeks of 38. Autumn finds and the group before the autumn holiday, the rights of
  // the child in week 13 (20 November), light and shadow in December, snow in January, sowing from week 29, 17 May in week 34, the farewell in week 38.
  'nok-nat-host-ute': [1, 6], 'nok-nat-mat': [6, 10], 'nok-nat-kroppen': [10, 15], 'nok-nat-vinter': [15, 21], 'nok-nat-krefter': [22, 25], 'nok-nat-vann-og-bygg': [25, 29], 'nok-nat-var': [29, 35], 'nok-nat-ta-vare': [35, 38],
  'nok-sam-gruppa': [1, 6], 'nok-sam-familie': [6, 8], 'nok-sam-medvirkning': [9, 13], 'nok-sam-hoytider': [14, 18], 'nok-sam-mange-folk': [19, 22], 'nok-sam-trygg': [23, 28], 'nok-sam-stedet-vart': [28, 34], 'nok-sam-skolestart': [34, 38],
  // no-units-world-k <<
  // Dutch groep 2, natuur en techniek and mens en maatschappij with the social and emotional development (2026-12-23, batch nl-units-world-k): 40 school
  // weeks. Autumn before the autumn holiday, light when it gets dark early, pepernoten and Sinterklaas in weeks 12 to 14, ice in January, lambs and chicks
  // in March, sowing in April, boats and shade in June. About five short activities a week for the two subjects together.
  'nlk-nt-mijn-lichaam': [1, 4], 'nlk-nt-herfst': [5, 8], 'nlk-nt-licht-en-donker': [9, 11], 'nlk-nt-van-het-land': [12, 14], 'nlk-nt-weer-en-winter': [15, 18], 'nlk-nt-gezond-en-schoon': [19, 21], 'nlk-nt-dieren-en-hun-jongen': [22, 25], 'nlk-nt-duwen-trekken-magneten': [26, 27], 'nlk-nt-moestuin-en-kriebelbeestjes': [28, 31], 'nlk-nt-bouwen-en-techniek': [32, 35], 'nlk-nt-water-en-bootjes': [36, 37], 'nlk-nt-aarde-en-zon': [38, 40],
  'nlk-mrt-samen-in-groep-2': [1, 4], 'nlk-mrt-dit-ben-ik': [5, 8], 'nlk-mrt-gevoelens': [9, 12], 'nlk-mrt-feesten-en-familie': [13, 17], 'nlk-mrt-tijd-en-vroeger': [18, 20], 'nlk-mrt-vrienden': [21, 24], 'nlk-mrt-ruzie-en-kiezen': [25, 28], 'nlk-mrt-veilig': [29, 33], 'nlk-mrt-onze-buurt': [34, 37], 'nlk-mrt-op-reis': [38, 40],

  // Dutch groep 5, natuur en techniek and mens en maatschappij (2026-12-23, batch nl-units-world-3): 40 school weeks. Sun and shadows in September,
  // the woods in October, feasts and the Kingdom in December, the war just before the May holiday, the ditch and the bicycle after it. Close to five
  // lesson days a week for the two subjects together.
  'nl3-nt-zon-aarde-ruimte': [1, 3], 'nl3-nt-het-bos': [4, 7], 'nl3-nt-weer-en-klimaat': [8, 11], 'nl3-nt-magneten-en-stroom': [12, 15], 'nl3-nt-het-lichaam': [16, 20], 'nl3-nt-water': [21, 25], 'nl3-nt-levenscyclus-en-erven': [26, 28], 'nl3-nt-krachten-en-bruggen': [29, 32], 'nl3-nt-sloot-weiland-wad': [33, 36], 'nl3-nt-apparaten-en-vuur': [37, 40],
  'nl3-mrt-samen-en-rechten': [1, 4], 'nl3-mrt-jagers-en-boeren': [5, 7], 'nl3-mrt-romeinen-en-ridders': [8, 10], 'nl3-mrt-media-en-kopen': [11, 13], 'nl3-mrt-feesten-en-geloven': [14, 16], 'nl3-mrt-topografie': [17, 20], 'nl3-mrt-leven-met-water': [21, 23], 'nl3-mrt-lichaam-en-grenzen': [24, 25], 'nl3-mrt-werk-en-uitvindingen': [26, 28], 'nl3-mrt-oorlog-en-vrijheid': [29, 31], 'nl3-mrt-verkeer': [32, 34], 'nl3-mrt-de-gemeente': [35, 37], 'nl3-mrt-eten-en-handel': [38, 40],
  // Dutch groep 4, natuur en techniek and mens en maatschappij (2026-12-23, batch nl-units-world-2): 40 school weeks. Plants and small animals first, the
  // map before the feasts of December, birds and ticks in spring, Koningsdag just before the May holiday, cycling and water before the summer. About
  // four and a half lesson days a week for the two subjects together.
  'nl2-nt-sloot-en-weiland': [1, 6], 'nl2-nt-lucht-en-wind': [7, 10], 'nl2-nt-licht-donker-magneten': [11, 14], 'nl2-nt-materialen': [15, 17], 'nl2-nt-warm-en-koud': [18, 20], 'nl2-nt-water-onderzoeken': [21, 24], 'nl2-nt-gezond-blijven': [25, 28], 'nl2-nt-planten-bloeien': [29, 32], 'nl2-nt-bouwen-en-techniek': [33, 37], 'nl2-nt-zuinig-op-de-aarde': [38, 40],
  'nl2-mrt-samen-afspreken': [1, 3], 'nl2-mrt-gevoelens-en-vriendschap': [4, 8], 'nl2-mrt-kaart-en-landschap': [9, 13], 'nl2-mrt-feesten-en-verhalen': [14, 16], 'nl2-mrt-vroeger': [17, 21], 'nl2-mrt-werk-en-geld': [22, 26], 'nl2-mrt-de-wereld': [27, 29], 'nl2-mrt-koningsdag-4-en-5-mei': [30, 32], 'nl2-mrt-verkeer': [33, 36], 'nl2-mrt-hulp-en-gemeente': [37, 40],

  // no-units-world-2 >> Naturfag (with mat og helse) and samfunnsfag (with KRLE and trafikk), 2. trinn (2026-12-23): school weeks of 38. The forest and the vote in August, traffic
  // and fire safety before and after the autumn holidays, divali and the feasts of light in weeks 9 to 12, sky and polar night around Christmas, ice in January
  // and February, pesach and Easter before week 27, maps, meadow and shore from week 31. Three sessions of 45 minutes a week in each plan.
  'no2-nat-skogen': [1, 5], 'no2-nat-kjokken': [6, 10], 'no2-nat-kroppen': [11, 15], 'no2-nat-himmel-aar': [15, 19], 'no2-nat-vann-luft': [20, 25], 'no2-nat-teknologi': [25, 30], 'no2-nat-var': [31, 38],
  'no2-sam-demokrati': [1, 4], 'no2-sam-trygg': [5, 8], 'no2-krle-bygg': [9, 12], 'no2-krle-rett-galt': [12, 15], 'no2-sam-venner': [15, 19], 'no2-sam-mange-folk': [19, 22], 'no2-krle-hoytider': [22, 26], 'no2-sam-for': [26, 30], 'no2-sam-kart': [31, 34], 'no2-sam-penger-miljo': [34, 38],
  // no-units-world-2 <<
  // Dutch groep 3, natuur en techniek and mens en maatschappij (2026-12-23, batch nl-units-world-1): 40 school weeks. Acorns and toadstools before the
  // autumn holiday, light and lanterns when it gets dark early, birds at the end of January, sowing and bulbs in March, Koningsdag just before the May
  // holiday, shadows in June. About four lesson days a week for the two subjects together.
  'nl1-nt-dieren-dichtbij': [1, 4], 'nl1-nt-het-bos-in-de-herfst': [5, 8], 'nl1-nt-licht-en-schaduw': [9, 12], 'nl1-nt-geluid': [13, 16], 'nl1-nt-winter-weer-en-vogels': [17, 20], 'nl1-nt-lichaam-en-gezond-eten': [21, 26], 'nl1-nt-bol-zaad-bloem': [24, 29], 'nl1-nt-dieren-groeien': [30, 32], 'nl1-nt-drijven-en-materialen': [33, 36], 'nl1-nt-zon-maan-water': [37, 40],
  'nl1-mrt-wij-zijn-groep-3': [1, 5], 'nl1-mrt-veilig-naar-school': [6, 8], 'nl1-mrt-gevoelens-en-grenzen': [9, 15], 'nl1-mrt-feesten-in-de-winter': [11, 17], 'nl1-mrt-familie-en-vroeger': [17, 22], 'nl1-mrt-school-en-buurt': [23, 27], 'nl1-mrt-dit-is-nederland': [28, 31], 'nl1-mrt-werken-en-kopen': [32, 36], 'nl1-mrt-kinderen-in-de-wereld': [37, 40],
  // no-units-world-1 >> Naturfag (with mat og helse) and samfunnsfag (with KRLE and trafikk), 1. trinn (2026-12-23): school weeks of 38. Trees, mushrooms and
  // migrating birds before the autumn holidays, traffic from week 2 with the reflector in week 8, light and sound in the dark weeks, advent in weeks 13 to 17,
  // snow and the bird table after New Year, sowing in April, 17 May in week 34 or 35. Three sessions of 45 minutes a week in each plan.
  'no1-nat-host': [1, 5], 'no1-nat-kroppen': [6, 9], 'no1-nat-mat': [10, 14], 'no1-nat-lys-lyd': [15, 18], 'no1-nat-vinter': [19, 24], 'no1-nat-ting-og-stoffer': [25, 29], 'no1-nat-var-og-dyr': [30, 37],
  'no1-sam-klassen': [1, 4], 'no1-sam-skoleveien': [2, 8], 'no1-krle-undre-seg': [9, 12], 'no1-krle-hoytider': [13, 17], 'no1-sam-familien': [18, 22], 'no1-sam-kropp-og-folelser': [23, 27], 'no1-krle-fortellinger': [27, 30], 'no1-sam-stedet': [31, 37],
  // no-units-world-1 <<
  // Sciences and histoire-géographie-EMC, CE2 (2026-12-22, batch fr-units-world-3): school weeks. small animals before the autumn break, the
  // feeder at the end of November, the nest box before winter is over, laïcité around 9 December, ice in January, sowing in weeks 24 to 26, the bee in May, sun and heat in June.
  'fr3-sci-agir-environnement': [1, 3], 'fr3-sci-classer-le-vivant': [4, 7], 'fr3-sci-solides-liquides-eau': [8, 11], 'fr3-sci-mesurer-et-experimenter': [12, 14], 'fr3-sci-bouger': [15, 18], 'fr3-sci-corps-cerveau-bien-etre': [19, 20], 'fr3-sci-objets-demonter-programmer': [21, 24], 'fr3-sci-numerique': [25, 26], 'fr3-sci-naitre-grandir': [27, 31], 'fr3-sci-milieux-et-chaines': [32, 36],
  'fr3-soc-president-maire-devise': [1, 3], 'fr3-soc-prehistoire': [4, 7], 'fr3-soc-mes-droits-mon-corps': [8, 11], 'fr3-soc-vivre-a-rome': [12, 14], 'fr3-soc-gaule-romaine': [15, 17], 'fr3-soc-ou-vit-on-en-france': [18, 20], 'fr3-soc-se-loger-en-france': [21, 23], 'fr3-soc-premiers-capetiens': [24, 26], 'fr3-soc-travailler-en-france': [27, 29], 'fr3-soc-roi-et-guerre-de-cent-ans': [30, 31], 'fr3-soc-en-securite': [32, 33], 'fr3-soc-bien-commun': [34, 36],

  // Sciences and histoire-géographie-EMC, CE1 (2026-12-22, batch fr-units-world-2): school weeks. small animals before the autumn break, the
  // feeder at the end of November, the nest box before winter is over, laïcité around 9 December, ice in January, sowing in weeks 24 to 26, the bee in May, sun and heat in June.
  'fr2-sci-grandir-et-dents': [1, 3], 'fr2-sci-nature-au-fil-des-saisons': [7, 11], 'fr2-sci-agir-pour-la-nature': [12, 14], 'fr2-sci-l-air-existe': [4, 6], 'fr2-sci-glace-et-eau': [15, 17], 'fr2-sci-circuit-electrique': [18, 20], 'fr2-sci-objets-et-robot': [21, 23], 'fr2-sci-les-plantes': [24, 26], 'fr2-sci-regimes-relations-sens': [27, 31], 'fr2-sci-bien-manger-se-concentrer': [32, 36],
  'fr2-soc-respecter-les-autres': [1, 3], 'fr2-soc-passe-proche-passe-lointain': [4, 7], 'fr2-soc-egaux-et-amis': [8, 11], 'fr2-soc-symboles-de-la-republique': [12, 14], 'fr2-soc-traces-du-passe': [15, 17], 'fr2-soc-grandes-periodes-1': [18, 20], 'fr2-soc-grandes-periodes-2': [21, 23], 'fr2-soc-reperer-le-danger': [24, 26], 'fr2-soc-ville-et-campagne': [27, 30], 'fr2-soc-climats-et-vegetation': [31, 33], 'fr2-soc-reliefs-et-fleuves': [34, 36],

  // Sciences and histoire-géographie-EMC, CP (2026-12-22, batch fr-units-world-1): school weeks. Leaves and mushrooms in weeks 5 to 8, the flag and
  // 11 November in weeks 8 to 10, the dark mornings of January for « être vu », sowing in weeks 24 to 26, shadows in spring. Six sessions a week.
  'fr1-sci-corps-sante': [1, 4], 'fr1-sci-nature-autour-de-l-ecole': [5, 8], 'fr1-sci-vivant-ou-non': [9, 11], 'fr1-sci-temperature': [12, 14], 'fr1-sci-eau-et-masses': [15, 17], 'fr1-sci-objets-techniques': [18, 20], 'fr1-sci-nos-aliments': [21, 23], 'fr1-sci-printemps-semer': [24, 26], 'fr1-sci-animaux': [27, 32], 'fr1-sci-proteger-l-environnement': [33, 36],
  'fr1-soc-devenir-eleve': [1, 3], 'fr1-soc-ma-classe-mon-ecole': [4, 7], 'fr1-soc-droits-et-republique': [8, 10], 'fr1-soc-jours-et-calendrier': [11, 14], 'fr1-soc-quartier-et-chemin-de-l-ecole': [15, 17], 'fr1-soc-ma-vie-ma-famille': [18, 20], 'fr1-soc-emotions-et-confiance': [21, 23], 'fr1-soc-saisons-et-temps-qui-passe': [24, 26], 'fr1-soc-mon-corps-est-a-moi': [27, 30], 'fr1-soc-le-monde': [31, 36],

  // Explorer le monde and vivre ensemble, grande section (2026-12-22, batch fr-units-world-k): school weeks. The leaves in weeks 5 to 9,
  // ice in January, sowing after the spring holidays and beside the animals, « dire non » before the last unit on the Earth.
  'frk-sci-mon-corps-bouge': [1, 4], 'frk-sci-automne-petites-betes': [5, 9], 'frk-sci-des-objets-pour-faire': [10, 14], 'frk-sci-hiver-eau-et-glace': [15, 17], 'frk-sci-prendre-soin-de-moi': [18, 20], 'frk-sci-air-ombre-aimants': [21, 23], 'frk-sci-flotte-ou-coule': [24, 26], 'frk-sci-jardin-de-la-classe': [27, 33], 'frk-sci-attention-danger': [27, 29], 'frk-sci-les-animaux': [30, 33], 'frk-sci-proteger-la-nature': [34, 36],
  'frk-soc-vivre-ensemble-a-l-ecole': [1, 4], 'frk-soc-le-jour-la-semaine': [5, 7], 'frk-soc-mes-emotions-mes-amis': [8, 10], 'frk-soc-me-reperer-dans-l-ecole': [11, 14], 'frk-soc-l-annee-et-ses-saisons': [15, 18], 'frk-soc-avant-apres-longtemps': [19, 20], 'frk-soc-familles-et-differences': [21, 23], 'frk-soc-autour-de-l-ecole': [24, 26], 'frk-soc-je-me-protege-je-coopere': [27, 31], 'frk-soc-la-terre-de-loin': [32, 36],

  'no2-nor-repetisjon': [1, 2], 'no2-nor-muntlig': [3, 4], 'no2-nor-vokallengde': [3, 6], 'no2-nor-setninger': [6, 9], 'no2-nor-lesestrategier': [8, 11], 'no2-nor-sj-kj': [11, 13], 'no2-nor-leseforstaelse': [13, 14], 'no2-nor-eventyr-bibliotek': [15, 17], 'no2-nor-ordklasser': [18, 20], 'no2-nor-skrive': [19, 22], 'no2-nor-stumme': [21, 25], 'no2-nor-verb-pronomen': [25, 26], 'no2-nor-dyr': [26, 28], 'no2-nor-dyr-framforing': [29, 30], 'no2-nor-ordkunnskap': [30, 33], 'no2-nor-dikt-dialekt': [33, 35], 'no2-nor-brev': [36, 38],
  // French mathématiques, GS to CE2 (2026-12-22): numbers and calculation in one column, geometry, measures or data in the other
  'frk-denombrer-jusqu-a-10': [1, 6], 'frk-formes-planes': [2, 8], 'frk-comparer-des-quantites': [7, 11], 'frk-longueurs-et-masses': [28, 36], 'frk-composer-decomposer': [12, 19], 'frk-motifs': [20, 28], 'frk-suite-des-nombres': [20, 27], 'frk-problemes': [9, 19], 'frk-solides-assemblages': [28, 36], 'frk-trier-representer': [29, 36],
  'fr1-nombres-jusqu-a-10': [1, 4], 'fr1-espace-figures-planes': [1, 12], 'fr1-nombres-jusqu-a-20': [5, 10], 'fr1-solides-suites-donnees': [32, 36], 'fr1-calculer-jusqu-a-20': [11, 16], 'fr1-tables-addition': [17, 23], 'fr1-longueurs-et-heures': [27, 36], 'fr1-nombres-jusqu-a-100': [11, 19], 'fr1-calculer-jusqu-a-100': [24, 31], 'fr1-monnaie': [20, 26], 'fr1-problemes': [13, 28],
  'fr2-tables-addition': [1, 4], 'fr2-figures-solides': [24, 36], 'fr2-nombres-jusqu-a-1000': [1, 9], 'fr2-additionner-soustraire-100': [5, 13], 'fr2-longueurs-masses': [29, 36], 'fr2-problemes-100': [12, 26], 'fr2-multiplication': [14, 27], 'fr2-heure-monnaie': [5, 23], 'fr2-calcul-pose-1000': [27, 30], 'fr2-pair-impair-fractions': [10, 24], 'fr2-donnees-quadrillages': [31, 36],
  'fr3-nombres-jusqu-a-10000': [1, 9], 'fr3-heure-durees': [30, 36], 'fr3-calcul-pose': [4, 17], 'fr3-perimetre-figures': [29, 36], 'fr3-tables-multiplication': [4, 12], 'fr3-symetrie': [24, 28], 'fr3-multiplier-de-grands-nombres': [24, 29], 'fr3-division': [13, 18], 'fr3-grandeurs-monnaie': [10, 23], 'fr3-problemes-donnees': [11, 36], 'fr3-fractions': [19, 23], 'fr3-solides-patrons': [1, 3],
  'fr3-lit-lire-vite-et-avec-expression': [1, 6], 'fr3-lit-phrase-sujet-verbe-complements': [1, 4], 'fr3-lit-comprendre-un-recit': [5, 9], 'fr3-lit-present-verbes-irreguliers': [7, 11], 'fr3-lit-copier-et-presenter': [10, 14], 'fr3-lit-classes-de-mots-et-accords': [12, 14], 'fr3-lit-imparfait-et-futur': [15, 18], 'fr3-lit-construire-des-mots': [15, 20], 'fr3-lit-ecrire-un-recit': [19, 22], 'fr3-lit-accord-sujet-verbe-homophones': [21, 25], 'fr3-lit-lire-et-exposer': [23, 27], 'fr3-lit-jouer-avec-les-mots': [26, 30], 'fr3-lit-passe-compose': [28, 30], 'fr3-lit-poesie-theatre-legendes': [31, 36], 'fr3-lit-ecrire-pour-etre-lu-debattre': [31, 36],
  'fr1-lit-bienvenue-au-cp': [1, 2], 'fr1-lit-premiers-sons': [3, 7], 'fr1-lit-sons-n-p-t-d-b-on-an': [8, 12], 'fr1-lit-cursive-et-copie': [10, 13],
  'fr1-lit-sons-c-g-e-oi-eu-z': [13, 17], 'fr1-lit-sons-in-au-en-ai-c-g-doux': [18, 22], 'fr1-lit-nom-determinant-accords': [18, 22], 'fr1-lit-sons-er-gn-ill-ail-ien': [23, 27],
  'fr1-lit-comprendre-des-histoires': [23, 27], 'fr1-lit-vocabulaire': [28, 31], 'fr1-lit-lire-des-phrases': [28, 32], 'fr1-lit-verbe-et-phrase': [32, 34],
  'fr1-lit-ecrire-ses-textes': [33, 36], 'fr1-lit-livres-poesie-parole': [35, 36],
  // Norwegian, the last year in barnehage, kommunikasjon, språk og tekst (2026-12-22, batch no-units-k): 38 weeks from the middle of August. The
  // holidays (their dates differ by county and year) fall after about week 7 (høst), 17 (jul), 24 (vinter) and 29 to 31 (påske, moves). The first weeks
  // are for getting to know each other; the pencil goes its own slow way beside the rhymes, syllables and fairy tales of the autumn, not even one
  // lesson a week. Many languages stand around 21 February; first sounds come after that, letters after the sounds, the children's own writing after
  // the letters, and June looks back.
  'nok-nor-lyttelek': [1, 3], 'nok-nor-rim': [4, 6], 'nok-nor-blyant': [5, 14], 'nok-nor-stavelser': [7, 8], 'nok-nor-eventyr': [9, 11], 'nok-nor-boker': [12, 15],
  'nok-nor-ord': [16, 19], 'nok-nor-fortelle': [20, 22], 'nok-nor-sprak': [22, 24], 'nok-nor-lyder': [25, 27], 'nok-nor-tegn': [27, 30], 'nok-nor-skrive': [30, 32],
  'nok-nor-fakta': [32, 34], 'nok-nor-skape': [35, 36], 'nok-nor-boka': [37, 38],
  // French grande section, français (2026-12-22, 88 lessons in 13 units, 215 sessions): sounds, rhymes and handwriting run for months
  // beside the stories and the talk, so the units overlap; between five and seven sessions in every week of the 36.
  'frk-lit-rentree-ecouter-parler': [1, 3], 'frk-lit-geste-graphisme': [1, 8], 'frk-lit-syllabes': [4, 8], 'frk-lit-mots-categories': [4, 11],
  'frk-lit-ecouter-des-histoires': [9, 16], 'frk-lit-comptines-rimes': [9, 17], 'frk-lit-alphabet-trois-ecritures': [12, 19], 'frk-lit-ecrire-en-cursive': [17, 27],
  'frk-lit-entendre-les-sons': [20, 34], 'frk-lit-dire-raconter': [18, 23], 'frk-lit-contes-et-personnages': [24, 29], 'frk-lit-a-quoi-servent-les-ecrits': [28, 34],
  'frk-lit-premiers-ecrits': [30, 36],
  // French CE1, français (fr-units-2, 2026-12-22): first and last school week; units of a period run side by side; the year ends in week 36
  'fr2-lit-reviser-les-sons': [1, 4], 'fr2-lit-phrase-et-ponctuation': [3, 6], 'fr2-lit-lire-et-comprendre-des-recits': [5, 8], 'fr2-lit-cursive-et-copie': [8, 15],
  'fr2-lit-classes-de-mots': [8, 11], 'fr2-lit-verbe-au-present': [12, 15], 'fr2-lit-accords-groupe-nominal': [15, 19], 'fr2-lit-ecrire-a-partir-d-images': [16, 20], 'fr2-lit-contes-fables-poesie': [17, 30],
  'fr2-lit-familles-prefixes-suffixes': [20, 23], 'fr2-lit-futur-et-imparfait': [21, 25], 'fr2-lit-lire-un-documentaire': [24, 28], 'fr2-lit-le-sens-des-mots': [28, 35], 'fr2-lit-passe-compose': [30, 33],
  'fr2-lit-ecrire-et-parler-pour-quelqu-un': [31, 36],
  // Norwegian 1. trinn, norsk (2026-12-22, batch no-units-1): 38 school weeks from the middle of August. The holidays (their dates differ by
  // county and year) fall after about week 7 (høst), 17 (jul), 24 (vinter) and 29 to 31 (påske, moves). Talk first, while the class gets to
  // know school; the first letter in week 3, all letters by week 14; short vowel, double consonants, ei, øy, au and ng straight after
  // Christmas, so that the pages of the spring print only what has been taught. Facts begin beside the last own texts in week 34.
  'no1-nor-snakke-lytte': [1, 3], 'no1-nor-bokstaver-1': [3, 5], 'no1-nor-bokstaver-2': [6, 8], 'no1-nor-rim-stavelser': [9, 11], 'no1-nor-bokstaver-3': [12, 14],
  'no1-nor-hoytlesing': [15, 17], 'no1-nor-vokal-diftong': [18, 20], 'no1-nor-ord': [21, 23], 'no1-nor-handskrift': [24, 25], 'no1-nor-setninger': [26, 28],
  'no1-nor-fortellinger': [29, 31], 'no1-nor-skrive': [32, 34], 'no1-nor-fakta': [34, 36], 'no1-nor-ordene': [36, 38],
  // Norwegian 3. trinn, matematikk (2026-12-22): counted unit by unit the year ran 40 weeks, two more than a Norwegian school year has. Every
  // lesson stays; nine that take up again what 2. trinn or the lesson before taught have two days instead of three (planDays), and the short
  // units of division, word problems and the clock share their weeks.
  // Norwegian 3. trinn, norsk (2026-12-23, batch no-units-3): 38 school weeks from the middle of August; the autumn holiday comes after about week 6,
  // Christmas after 17, the winter holiday after about 24 and Easter after about 27. Two strands run side by side (language and spelling; reading, writing
  // and talking), so weeks overlap; no stretch has more than about six lesson days a week. The mother tongue day (21 February) falls in the unit on
  // languages, World Book Day (23 April) in the unit with the book review, and the old song stands in the weeks before 17 May.
  'no3-nor-lese': [1, 5], 'no3-nor-handskrift': [1, 4], 'no3-nor-lesestrategier': [5, 9], 'no3-nor-substantiv': [6, 10],
  'no3-nor-verb': [10, 14], 'no3-nor-skrive': [10, 14], 'no3-nor-tegn': [15, 17], 'no3-nor-eventyr-dikt': [15, 19],
  'no3-nor-rettskriving': [18, 22], 'no3-nor-sprak-i-norge': [22, 24], 'no3-nor-ordkunnskap': [25, 28], 'no3-nor-fakta': [25, 29],
  'no3-nor-muntlig': [29, 32], 'no3-nor-mottaker': [30, 35], 'no3-nor-uttrykk': [33, 38],
  'no3-tallene-til-1000': [1, 4], 'no3-addisjon-og-subtraksjon-til-1000': [5, 8], 'no3-avrunding-og-likevekt': [9, 12], 'no3-multiplikasjon': [13, 16],
  'no3-gangetabellen': [17, 20], 'no3-divisjon': [21, 23], 'no3-regnefortellinger-fire-regnearter': [23, 25], 'no3-klokka-og-tid': [25, 27],
  'no3-areal-og-omkrets': [28, 31], 'no3-maling-og-diagram': [32, 35], 'no3-vinkler-symmetri-koordinater': [36, 38],
  // Dutch groep 3, taal (2026-12-22, batch nl-units-1, weeks set again after the review): 40 school weeks. The holidays (their dates differ by
  // region and year) fall after about week 8 (herfst), 16 (kerst), 23 (voorjaar) and 31 (mei). Letters or reading go on in every week from
  // week 2: talking and listening (12 to 16) and handwriting (6 to 9) run beside the letters, never instead of them; the letters u, j, g and ui
  // come before Christmas, all letters are taught by week 19. At most six lesson days a week: a reading or spelling lesson a day, and one more
  // short lesson for writing or talking (a groep 3 class has eight hours of language a week).
  'nl1-taal-start': [1, 2], 'nl1-taal-eerste-letters': [2, 4], 'nl1-taal-nieuwe-letters': [5, 8], 'nl1-taal-letters-schrijven': [6, 9],
  'nl1-taal-letters-tot-de-kerst': [9, 14], 'nl1-taal-luisteren-en-vertellen': [12, 16], 'nl1-taal-laatste-letters': [15, 19], 'nl1-taal-woorden-opschrijven': [19, 21],
  'nl1-taal-medeklinkers-bij-elkaar': [21, 25], 'nl1-taal-hoofdletters-en-alfabet': [25, 27], 'nl1-taal-haai-beer-leeuw': [27, 28], 'nl1-taal-verhalen-lezen': [28, 30],
  'nl1-taal-twee-lettergrepen': [31, 33], 'nl1-taal-zinnen-lezen': [33, 35], 'nl1-taal-woorden-en-betekenis': [35, 37], 'nl1-taal-weetjes-lezen': [37, 39],
  'nl1-taal-zelf-schrijven': [38, 40],
  // Dutch groep 4, taal (2026-12-22, batch nl-units-2): 40 school weeks. The holidays (their dates differ by region and year) fall after about
  // week 8 (herfst), 16 (kerst), 23 (voorjaar) and 31 (mei). Two strands run side by side: spelling and grammar, and reading, writing and talking;
  // every week has a spelling or grammar lesson or a reading lesson, most weeks have both, and no stretch has more than six lesson days a week.
  // The poems stand around the Poëzieweek (the end of January), the letters and the invitation at the end of the year.
  'nl2-taal-praten-en-luisteren': [1, 4], 'nl2-taal-spelling-start': [1, 5], 'nl2-taal-verhalen-begrijpen': [5, 9], 'nl2-taal-zinnen': [6, 10],
  'nl2-taal-verbonden-schrift': [9, 12], 'nl2-taal-klankgroepen': [11, 16], 'nl2-taal-dieren-en-informatie': [12, 17], 'nl2-taal-woordsoorten': [17, 22],
  'nl2-taal-gedichten-en-voorlezen': [19, 22], 'nl2-taal-weetwoorden-en-verlengen': [22, 26], 'nl2-taal-boeken-en-sprookjes': [23, 28], 'nl2-taal-woorddelen': [27, 32],
  'nl2-taal-dieper-lezen': [29, 32], 'nl2-taal-woordenschat': [33, 40], 'nl2-taal-teksten-schrijven': [33, 40],
  // Dutch groep 5, taal (2026-12-22, batch nl-units-3): 40 school weeks, the holidays as in groep 4 (after about week 8, 16, 23 and 31).
  // Two strands run side by side: spelling and grammar, and reading, writing and talking; every week has a lesson of the first strand, and no
  // stretch has more than six lesson days a week. The books stand around the Kinderboekenweek (October), the poems around the Poëzieweek (the end of
  // January); the persoonsvorm comes before the spelling of the verbs, and the story after the arc of suspense and the speech marks.
  'nl3-taal-samen-overleggen': [1, 4], 'nl3-taal-spelling-herhalen': [1, 4], 'nl3-taal-boeken': [5, 9], 'nl3-taal-leestekens': [5, 8],
  'nl3-taal-informatie-begrijpen': [9, 12], 'nl3-taal-zinsontleding': [9, 11], 'nl3-taal-werkwoorden': [12, 17], 'nl3-taal-verhalen-ontleden': [13, 17],
  'nl3-taal-gedichten-en-toneel': [18, 21], 'nl3-taal-woorddelen': [18, 21], 'nl3-taal-verhaal-schrijven': [22, 26], 'nl3-taal-woordsoorten': [22, 26],
  'nl3-taal-bronnen-en-media': [27, 30], 'nl3-taal-leenwoorden-en-apostrof': [27, 30], 'nl3-taal-spreekbeurt': [30, 33], 'nl3-taal-taal-om-ons-heen': [31, 33],
  'nl3-taal-zakelijk-schrijven': [34, 38], 'nl3-taal-woordenschat': [34, 39], 'nl3-taal-terugkijken': [38, 40],
  // Dutch groep 2, taal (2026-12-22, batch nl-units-k): 40 school weeks, kleuters of 5 and 6. The holidays (their dates differ by region and
  // year) fall after about week 8 (herfst), 16 (kerst), 23 (voorjaar) and 31 (mei). Two strands run side by side, as a kleuterdag has them: the
  // circle (books, words, talk) and the small group (patterns, rhyme, sounds, letters). A lesson day is one circle of 10-15 minutes or one
  // small group of 15-20 minutes. The books stand around the Kinderboekenweek (the beginning of October), the wish list before 5 December and
  // the fairy tales and the puppets around the Nationale Voorleesdagen (the end of January).
  'nlk-taal-ik-en-mijn-groep': [1, 3], 'nlk-taal-eerste-schrijfpatronen': [2, 4], 'nlk-taal-luisteren-en-rijmen': [4, 8], 'nlk-taal-prentenboeken': [5, 9],
  'nlk-taal-woorden-sorteren': [9, 13], 'nlk-taal-rondjes-en-lussen': [10, 12], 'nlk-taal-briefjes-en-lijstjes': [13, 17], 'nlk-taal-zinnen-woorden-klankgroepen': [14, 18],
  'nlk-taal-verhalen-en-poppenkast': [18, 22], 'nlk-taal-klanken-horen': [19, 24], 'nlk-taal-vertellen': [23, 26], 'nlk-taal-letters-ontdekken': [25, 30],
  'nlk-taal-in-gesprek': [27, 31], 'nlk-taal-precies-zeggen': [31, 34], 'nlk-taal-weetjes-en-media': [34, 37], 'nlk-taal-klaar-voor-groep-3': [37, 40],
};
const unitWeeks = (grade, lessons, ctx) => ctx && ctx.id && CALENDAR[ctx.id] ? CALENDAR[ctx.id][1] - CALENDAR[ctx.id][0] + 1 : Math.max(1, Math.round(unitDays(grade, lessons, ctx) / sessionsAWeek(grade, ctx)));
// A PRESCHOOL THEME unit (Stage D-4, 2026-11-25; plan decision 5) is a theme WEEK, or two: its four lessons (literacy,
// math, science and our world, fine motor and art) are daily blocks that run every day of the week, and the unit has
// no end days (a preschool theme has no unit check; the teacher keeps the observation checklist during the week).
const THEME_SUBJECT = 'theme';
const themeDays = (weeks) => 5 * weeks;
/** the week a unit of `weeks` weeks starts in a plan with free weeks: the first week after `after` that is not free (the unit
 *  never runs over a free week: null) */
const startWeek = (free, after, weeks) => { const is = new Set((free || []).map((f) => f.week)); let w = after + 1; while (is.has(w)) w++; for (let i = 0; i < weeks; i++) if (is.has(w + i)) return null; return w; };
module.exports = { noDays, startWeek, CALENDAR, UNIT_END_DAYS, lessonDays, unitDays, unitWeeks, sessionsAWeek, THEME_SUBJECT, themeDays };
