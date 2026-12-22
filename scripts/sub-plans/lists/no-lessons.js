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
  K: { id: 's', word: 'før skolestart', forIt: 'året før skolestart', slug: 'skolestart' }, // «Skolestart» is August of 1. trinn: the texts say «før skolestart»
  1: { id: '1', word: '1. trinn', forIt: '1. trinn', slug: '1-trinn' },
  2: { id: '2', word: '2. trinn', forIt: '2. trinn', slug: '2-trinn' },
  3: { id: '3', word: '3. trinn', forIt: '3. trinn', slug: '3-trinn' },
};
const POSITIONS = {
  early: { word: 'starten av skoleåret', meta: 'tidlig i skoleåret', slug: 'starten-av-skolearet' },
  middle: { word: 'midten av skoleåret', meta: 'midt i skoleåret', slug: 'midten-av-skolearet' },
  late: { word: 'slutten av skoleåret', meta: 'mot slutten av skoleåret', slug: 'slutten-av-skolearet' },
};
// i barnehagen er det ingen time og ingen klasse: «Vikaropplegg», ellers «Vikartime».
// The first three weeks of 1. trinn: nothing has been taught yet, so nothing is «repetisjon» (Rammeplanen sets no goals for the single child)
const firstWeeks = (G, w) => G.id === '1' && w <= 3;
const sheets = (n) => '2 arbeidsark og ' + (n - 2) + ' i reserve';
module.exports = {
  locale: 'no', SUBJECTS, GRADES, POSITIONS, schoolWeeks: 38, typeCap: (g, s) => (g === '2' && s === 'literacy' ? 3 : 4), preferFresh: (g, s) => (g === '2' && s === 'literacy' ? 5000 : 0),
  weekSlug: 'uke',
  slug: (S, G) => 'vikartime-' + S.slug + '-' + G.slug,
  // «uke 36» is the calendar week for a Norwegian teacher: the weeks are counted as «skoleuke» (barnehagen: «uke n i barnehageåret»)
  week: (S, G, w, n) => (G.id === 's' ? {
    title: 'Vikaropplegg i ' + S.word + ' før skolestart: uke ' + w,
    metaTitle: 'Vikaropplegg ' + S.word + ' før skolestart, uke ' + w + ': repetisjon',
    metaDescription: 'Vikaropplegg i ' + S.word + ' for året før skolestart, uke ' + w + ' i barnehageåret: ' + sheets(n) + ', bare kjent stoff, med gjennomgang til vikaren.',
  } : {
    title: 'Vikartime i ' + S.word + ', ' + G.word + ': skoleuke ' + w,
    metaTitle: 'Vikartime ' + S.word + ' ' + G.word + ', skoleuke ' + w + ': ' + (firstWeeks(G, w) ? 'kjent stoff' : 'repetisjon'),
    metaDescription: 'Vikartime i ' + S.word + ' for ' + G.forIt + ', skoleuke ' + w + ': 45 minutter, ' + sheets(n) + ', ' + (firstWeeks(G, w) ? 'bare kjent stoff' : 'bare det klassen har lært') + ', med gjennomgang til vikaren.',
  }),
  fixed: (S, G, P, n) => (G.id === 's' ? {
    title: 'Vikaropplegg i ' + S.word + ' før skolestart: ' + P.word.replace('skoleåret', 'barnehageåret'),
    metaTitle: 'Vikaropplegg ' + S.word + ' før skolestart: ' + P.word.replace('skoleåret', 'året'),
    metaDescription: 'Vikaropplegg i ' + S.word + ' for året før skolestart, ' + P.meta.replace('skoleåret', 'barnehageåret') + ': ' + sheets(n) + ', bare kjent stoff, med gjennomgang til vikaren.',
  } : {
    title: 'Vikartime i ' + S.word + ', ' + G.word + ': ' + P.word,
    metaTitle: 'Vikartime ' + S.word + ' ' + G.word + ': ' + P.word,
    metaDescription: 'Vikartime i ' + S.word + ' for ' + G.forIt + ' ' + P.meta + ': 45 minutter, ' + sheets(n) + ', bare kjent stoff, med gjennomgang til vikaren.',
  }),
  SLOTS: require('./_lesson-slots.js'),
  // The order of the file. 'fixed' = the three times of year (LESSONS below), 'weeks' = the weeks of the plan. A group whose
  // plan, lessons or pool do not exist yet is skipped; a NEW group goes at the END, so the lessons before it keep their pages.
  ORDER: [
    ...['K', '1', '2', '3'].flatMap((g) => [['fixed', g, 'math'], ['fixed', g, 'literacy']]).filter(([, g, s]) => !(['1', '2'].includes(g) && s === 'literacy')),
    ...['K', '1', '2', '3'].flatMap((g) => [['weeks', g, 'literacy'], ['weeks', g, 'math']]).filter(([, g, s]) => !(['1', '2'].includes(g) && s === 'literacy')),
    // (no-units-1) norsk of 1. trinn came after the mathematics: at the end, so the lessons before it keep their pages
    ['fixed', '1', 'literacy'], ['weeks', '1', 'literacy'],
    ['fixed', '2', 'literacy'], ['weeks', '2', 'literacy'],   // (no-units-2)
  ],
  // (no-units-1) norsk of 1. trinn: a game in the ring and an ending together, two sheets between them, two spare ones
  oral: (...a) => require('./no-rings.js')(...a) || require('./no-rings-2.js')(...a),   // norsk of 2. trinn: no-units-2
  // a picture task stands under «Ord og språk», not under «Lesing» (review 2026-12-22)
  keyOf: (subject, e) => (subject === 'literacy' && e.kind === 'reading' && ['K:category-sort', 'K:opposites', 'K:story-sequencing'].includes(e.point) ? 'phonics' : e.kind),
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
    1: { literacy: {
      early: [['morning', 10, 'K:shadow-closure', 'K-069'], ['phonics', 15, 'K:rhyme', 'K-232'], ['writing', 10, 'K:pre-writing-strokes', 'K-245'], ['closing', 10, 'K:grid-copy', 'K-286']],
      middle: [['morning', 10, 'K:letter-case', 'K-222'], ['phonics', 15, 'K:segment-phonemes', 'K-318'], ['writing', 10, 'K:cvc-build', 'K-224'], ['closing', 10, 'K:pre-writing-strokes', 'K-424']],
      late: [['morning', 10, 'K:alphabet-order', 'K-223'], ['reading', 15, '1:story-key-details', 'G1-739'], ['writing', 10, '1:unscramble-sentence', 'G1-282'], ['closing', 10, '1:read-and-follow', 'G1-252']],
    }, math: {
      early: [['morning', 10, 'K:count-how-many', 'K-002'], ['math', 15, 'K:count-out-n', 'K-011'], ['numbers', 10, 'K:compare-groups', 'K-008'], ['closing', 10, 'K:same-different-visual', 'K-039']],
      middle: [['morning', 10, '1:doubles-halves', 'G1-287'], ['math', 15, '1:fact-families', 'G1-220'], ['numbers', 10, '1:number-line-placement', 'G1-275'], ['closing', 10, '1:find-the-differences', 'G1-413']],
      late: [['morning', 10, '1:missing-number-equations', 'G1-215'], ['math', 15, '1:word-problems', 'G1-238'], ['numbers', 10, '1:hundreds-chart', 'K-633'], ['closing', 10, '1:mazes', 'G1-421']],
    } },
    2: { literacy: {
      early: [['morning', 10, '1:opposites', 'G1-336'], ['reading', 15, '1:story-key-details', 'G1-739'], ['writing', 10, '1:unscramble-sentence', 'G1-282'], ['closing', 10, '1:find-the-differences', 'G1-413']],
      middle: [['morning', 10, '1:alphabetical-order', 'G1-245'], ['reading', 15, '2:questions-on-and-between-lines', 'G2-714'], ['writing', 10, '2:sentence-boundaries', 'G2-307'], ['closing', 10, '1:read-and-follow', 'G1-409']],
      late: [['morning', 10, '1:pronouns', 'G1-371'], ['reading', 15, '2:read-and-answer', 'G2-272'], ['writing', 10, '2:compare-with-adjectives', 'G2-718'], ['closing', 10, '1:mazes', 'G1-424']],
    }, math: {
      early: [['morning', 10, '1:missing-number-equations', 'G1-215'], ['math', 15, '1:fact-families', 'G1-220'], ['numbers', 10, '1:time-read', 'G1-149'], ['closing', 10, '1:mazes', 'G1-420']],
      middle: [['morning', 10, '1:one-ten-more-less', 'G1-131'], ['math', 15, '1:mental-math-to-100', 'G1-558'], ['numbers', 10, '2:number-line-not-from-zero', 'G2-305'], ['closing', 10, '1:find-the-differences', 'G1-413']],
      late: [['morning', 10, '1:mental-math-to-100', 'G1-559'], ['math', 15, '1:coins', 'G1-229'], ['numbers', 10, '2:2d-attributes', 'G2-241'], ['closing', 10, '2:skip-count-5-10-100', 'G2-304']],
    } },
    3: { math: {
      early: [['morning', 10, '1:mental-math-to-100', 'G1-559'], ['math', 15, '1:open-number-line', 'G2-501'], ['numbers', 10, '2:shopping-money', 'G2-293'], ['closing', 10, '1:mazes', 'G1-422']],
      middle: [['morning', 10, '3:times-tables', 'G3-365'], ['math', 15, '2:column-method', 'G2-255'], ['numbers', 10, '3:rounding', 'G3-388'], ['closing', 10, '2:find-differences', 'G2-389']],
      late: [['morning', 10, '3:times-tables', 'G3-358'], ['math', 15, '3:division-sharing', 'G3-309'], ['numbers', 10, '3:perimeter', 'G3-337'], ['closing', 10, '2:symmetry-complete', 'G2-266']],
    } },
  },
};
