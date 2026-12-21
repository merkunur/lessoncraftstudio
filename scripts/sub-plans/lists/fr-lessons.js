/**
 * Everything the French sub lessons (séances de remplacement) decide for themselves (2026-12-21); read by the engines
 * _lesson-defs.js and _lesson-weeks.js. The words: stage-p/platform/TERMS.fr.md. A French remplaçant takes the class for a
 * day, so the hub says that a lesson of maths and one of français of the same week go into one day; a pack is ONE lesson
 * of 45 minutes of one subject. Ids: ma1-debut, fr2-semaine-12; slugs: seance-de-remplacement-mathematiques-cp-semaine-12.
 */
'use strict';
const SUBJECTS = {
  math: { id: 'ma', word: 'mathématiques', short: 'maths', slug: 'mathematiques' },
  literacy: { id: 'fr', word: 'français', short: 'français', slug: 'francais' },
  science: { id: 'sc', word: 'sciences', short: 'sciences', slug: 'sciences' },
  social: { id: 'qm', word: 'questionner le monde', short: 'QLM', slug: 'questionner-le-monde' },
};
// word: in the title; short: in the search title (GS = grande section); forIt: "pour la grande section", "pour le CP"
const GRADES = {
  K: { id: 'gs', word: 'grande section', short: 'GS', forIt: 'la grande section', slug: 'grande-section' },
  1: { id: '1', word: 'CP', short: 'CP', forIt: 'le CP', slug: 'cp' },
  2: { id: '2', word: 'CE1', short: 'CE1', forIt: 'le CE1', slug: 'ce1' },
  3: { id: '3', word: 'CE2', short: 'CE2', forIt: 'le CE2', slug: 'ce2' },
};
const POSITIONS = {
  early: { word: "début d'année", meta: "en début d'année", slug: 'debut-d-annee' },
  middle: { word: "milieu d'année", meta: "en milieu d'année", slug: 'milieu-d-annee' },
  late: { word: "fin d'année", meta: "en fin d'année", slug: 'fin-d-annee' },
};
/** a search description of 120 to 160 characters: the longest of the texts that fits */
const fit = (...texts) => texts.find((t) => t.length <= 160) || texts[texts.length - 1];
module.exports = {
  locale: 'fr', SUBJECTS, GRADES, POSITIONS,
  weekSlug: 'semaine',
  slug: (S, G) => 'seance-de-remplacement-' + S.slug + '-' + G.slug,
  week: (S, G, w, n) => ({
    title: 'Séance de remplacement en ' + S.word + ', ' + G.word + ' : semaine ' + w,
    metaTitle: 'Séance de remplacement ' + S.short + ' ' + G.short + ' : semaine ' + w,
    metaDescription: fit(...[', sans notion nouvelle.', '.'].map((end) => 'Séance de remplacement en ' + S.word + ' pour ' + G.forIt + ', semaine ' + w + ' : ' + n + ' fiches de révision et le déroulé pour le remplaçant. 45 minutes' + end)),
  }),
  fixed: (S, G, P, n) => ({
    title: 'Séance de remplacement en ' + S.word + ', ' + G.word + ' : ' + P.word,
    metaTitle: 'Séance de remplacement ' + S.short + ' ' + G.short + ' : ' + P.word,
    metaDescription: 'Séance de remplacement en ' + S.word + ' pour ' + G.forIt + ' ' + P.meta + ' : ' + n + ' fiches de révision et le déroulé pour le remplaçant. 45 minutes.',
  }),
  SLOTS: require('./_lesson-slots.js'),
  // The order of the file. 'fixed' = the three times of year (LESSONS below), 'weeks' = the weeks of the plan. A group whose
  // plan, lessons or pool do not exist yet is skipped; a NEW group goes at the END, so the lessons before it keep their pages.
  ORDER: [
    ...['K', '1', '2', '3'].flatMap((g) => [['fixed', g, 'math'], ['fixed', g, 'literacy']]),
    ...['K', '1', '2', '3'].flatMap((g) => [['weeks', g, 'literacy'], ['weeks', g, 'math']]),
  ],
  EXCLUDED: { ...require('./_lesson-excluded.js') },
  // LESSONS[school year][subject][early|middle|late] = [[kind, minutes, teaching point, worksheet type] × 4]; the first block
  // opens the lesson, the last one closes it, 35 to 45 minutes. Every block is review (scripts/sub-plans/position.js). Model:
  // LESSONS in lists/build-sv-defs.js
  LESSONS: {},
};
