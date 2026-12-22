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
  K: { id: 's', word: 'skolestart', forIt: 'skolestart', slug: 'skolestart' },
  1: { id: '1', word: '1. trinn', forIt: '1. trinn', slug: '1-trinn' },
  2: { id: '2', word: '2. trinn', forIt: '2. trinn', slug: '2-trinn' },
  3: { id: '3', word: '3. trinn', forIt: '3. trinn', slug: '3-trinn' },
};
const POSITIONS = {
  early: { word: 'starten av skoleåret', meta: 'tidlig i skoleåret', slug: 'starten-av-skolearet' },
  middle: { word: 'midten av skoleåret', meta: 'midt i skoleåret', slug: 'midten-av-skolearet' },
  late: { word: 'slutten av skoleåret', meta: 'mot slutten av skoleåret', slug: 'slutten-av-skolearet' },
};
// i barnehagen er det ingen time og ingen klasse
const opplegg = (G) => (G.id === 's' ? 'Vikaropplegg' : 'Vikartime');
const lært = (G) => (G.id === 's' ? 'det barna har gjort før' : 'det klassen har lært');
const kan = (G) => (G.id === 's' ? 'det barna kan' : 'det klassen kan');
module.exports = {
  locale: 'no', SUBJECTS, GRADES, POSITIONS, schoolWeeks: 38,
  weekSlug: 'uke',
  slug: (S, G) => 'vikartime-' + S.slug + '-' + G.slug,
  week: (S, G, w, n) => ({
    title: opplegg(G) + ' i ' + S.word + ', ' + G.word + ': uke ' + w,
    metaTitle: opplegg(G) + ' ' + S.word + ' ' + G.word + ', uke ' + w + ': repetisjon',
    metaDescription: opplegg(G) + ' i ' + S.word + ' for ' + G.forIt + ', uke ' + w + ' i skoleåret: ' + n + ' arbeidsark som bare repeterer ' + lært(G) + ', 45 minutter, med ferdig vikaropplegg.',
  }),
  fixed: (S, G, P, n) => ({
    title: opplegg(G) + ' i ' + S.word + ', ' + G.word + ': ' + P.word,
    metaTitle: opplegg(G) + ' ' + S.word + ' ' + G.word + ': ' + P.word,
    metaDescription: opplegg(G) + ' i ' + S.word + ' for ' + G.forIt + ' ' + P.meta + ': ' + n + ' arbeidsark som repeterer ' + kan(G) + ', 45 minutter, med ferdig vikaropplegg.',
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
  LESSONS: {
    K: { math: {
      early: [['morning', 10, 'K:same-different-visual', 'K-039'], ['math', 15, 'K:count-how-many', 'K-002'], ['numbers', 10, 'K:position-words', 'K-065'], ['closing', 10, 'K:mazes', 'K-405']],
      middle: [['morning', 10, 'K:compare-size-extremes', 'K-032'], ['math', 15, 'K:count-out-n', 'K-011'], ['numbers', 10, 'K:count-sides', 'K-075'], ['closing', 10, 'K:mazes', 'K-413']],
      late: [['morning', 10, 'K:before-after-back', 'K-021'], ['math', 15, 'K:combine-groups', 'K-028'], ['numbers', 10, 'K:compare-groups', 'K-008'], ['closing', 10, 'K:patterns', 'K-049']],
    } },
    1: { math: {
      early: [['morning', 10, 'K:before-after-back', 'K-021'], ['math', 15, 'K:number-bonds-k', 'K-274'], ['numbers', 10, 'K:count-sides', 'K-076'], ['closing', 10, 'K:mazes', 'K-413']],
      middle: [['morning', 10, '1:fluency-within-20', 'G1-214'], ['math', 15, '1:fact-families', 'G1-219'], ['numbers', 10, '1:number-line-placement', 'G1-275'], ['closing', 10, '1:find-the-differences', 'G1-413']],
      late: [['morning', 10, '1:missing-number-equations', 'G1-215'], ['math', 15, '1:word-problems', 'G1-240'], ['numbers', 10, '1:time-read', 'G1-148'], ['closing', 10, '1:make-10', 'G1-427']],
    } },
    2: { math: {
      early: [['morning', 10, '1:missing-number-equations', 'G1-215'], ['math', 15, '1:fact-families', 'G1-220'], ['numbers', 10, '1:time-read', 'G1-149'], ['closing', 10, '1:mazes', 'G1-420']],
      middle: [['morning', 10, '1:one-ten-more-less', 'G1-131'], ['math', 15, '1:mental-math-to-100', 'G1-558'], ['numbers', 10, '2:number-line-not-from-zero', 'G2-305'], ['closing', 10, '1:find-the-differences', 'G1-413']],
      late: [['morning', 10, '1:mental-math-to-100', 'G1-559'], ['math', 15, '1:coins', 'G1-229'], ['numbers', 10, '2:2d-attributes', 'G2-241'], ['closing', 10, '1:make-10', 'G1-427']],
    } },
    3: { math: {
      early: [['morning', 10, '1:mental-math-to-100', 'G1-559'], ['math', 15, '1:open-number-line', 'G2-501'], ['numbers', 10, '2:shopping-money', 'G2-293'], ['closing', 10, '1:mazes', 'G1-422']],
      middle: [['morning', 10, '3:times-tables', 'G3-365'], ['math', 15, '2:column-method', 'G2-255'], ['numbers', 10, '3:rounding', 'G3-388'], ['closing', 10, '2:find-differences', 'G2-389']],
      late: [['morning', 10, '3:times-tables', 'G3-358'], ['math', 15, '3:division-sharing', 'G3-309'], ['numbers', 10, '3:perimeter', 'G3-337'], ['closing', 10, '2:symmetry-complete', 'G1-432']],
    } },
  },
};
