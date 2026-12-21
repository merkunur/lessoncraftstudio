/**
 * Everything the Norwegian sub lessons (vikartimer) decide for themselves (2026-12-21); read by the engines _lesson-defs.js
 * and _lesson-weeks.js. The words: stage-p/platform/TERMS.no.md. A pack is ONE lesson of 45 minutes of one subject (en
 * vikartime with its whole vikaropplegg). Ids: ma1-start, no2-uke-12; slugs: vikartime-matematikk-1-trinn-uke-12.
 */
'use strict';
const SUBJECTS = {
  math: { id: 'ma', word: 'matematikk', slug: 'matematikk' },
  literacy: { id: 'no', word: 'norsk', slug: 'norsk' },
  science: { id: 'nf', word: 'naturfag', slug: 'naturfag' },
  social: { id: 'sf', word: 'samfunnsfag', slug: 'samfunnsfag' },
};
const GRADES = {
  K: { id: 's', word: 'Skolestart', forIt: 'skolestart', slug: 'skolestart' },
  1: { id: '1', word: '1. trinn', forIt: '1. trinn', slug: '1-trinn' },
  2: { id: '2', word: '2. trinn', forIt: '2. trinn', slug: '2-trinn' },
  3: { id: '3', word: '3. trinn', forIt: '3. trinn', slug: '3-trinn' },
};
const POSITIONS = {
  early: { word: 'starten av skoleåret', meta: 'tidlig i skoleåret', slug: 'starten-av-skolearet' },
  middle: { word: 'midten av skoleåret', meta: 'midt i skoleåret', slug: 'midten-av-skolearet' },
  late: { word: 'slutten av skoleåret', meta: 'mot slutten av skoleåret', slug: 'slutten-av-skolearet' },
};
module.exports = {
  locale: 'no', SUBJECTS, GRADES, POSITIONS,
  weekSlug: 'uke',
  slug: (S, G) => 'vikartime-' + S.slug + '-' + G.slug,
  week: (S, G, w, n) => ({
    title: 'Vikartime i ' + S.word + ', ' + G.word + ': uke ' + w,
    metaTitle: 'Vikartime ' + S.word + ' ' + G.word + ', uke ' + w + ': repetisjon',
    metaDescription: 'Vikartime i ' + S.word + ' for ' + G.forIt + ', uke ' + w + ' i skoleåret: ' + n + ' arbeidsark som bare repeterer det klassen har lært, 45 minutter, med ferdig vikaropplegg.',
  }),
  fixed: (S, G, P, n) => ({
    title: 'Vikartime i ' + S.word + ', ' + G.word + ': ' + P.word,
    metaTitle: 'Vikartime ' + S.word + ' ' + G.word + ': ' + P.word,
    metaDescription: 'Vikartime i ' + S.word + ' for ' + G.forIt + ' ' + P.meta + ': ' + n + ' arbeidsark som repeterer det klassen kan, 45 minutter, med ferdig vikaropplegg.',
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
