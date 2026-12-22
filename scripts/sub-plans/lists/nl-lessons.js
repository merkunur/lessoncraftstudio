/**
 * Everything the Dutch sub lessons (invallessen) decide for themselves (2026-12-21); read by the engines _lesson-defs.js
 * and _lesson-weeks.js. The words: stage-p/platform/TERMS.nl.md. A pack is ONE lesson of 45 minutes of one subject; an
 * invaller takes the rekenen and the taal lesson of the same week into one day. Ids: rek3-begin, taal4-week-12 (the number is
 * the groep); slugs: invalles-rekenen-groep-3-week-12.
 */
'use strict';
const SUBJECTS = {
  math: { id: 'rek', word: 'rekenen', slug: 'rekenen' },
  literacy: { id: 'taal', word: 'taal', slug: 'taal' },
  science: { id: 'nt', word: 'natuur en techniek', slug: 'natuur-en-techniek' },
  social: { id: 'wo', word: 'wereldoriëntatie', slug: 'wereldorientatie' },
};
const GRADES = {
  K: { id: '2', word: 'groep 2', slug: 'groep-2' },
  1: { id: '3', word: 'groep 3', slug: 'groep-3' },
  2: { id: '4', word: 'groep 4', slug: 'groep-4' },
  3: { id: '5', word: 'groep 5', slug: 'groep-5' },
};
const POSITIONS = {
  early: { word: 'begin van het schooljaar', short: 'begin schooljaar', meta: 'aan het begin van het schooljaar', slug: 'begin-van-het-schooljaar' },
  middle: { word: 'midden van het schooljaar', short: 'midden schooljaar', meta: 'halverwege het schooljaar', slug: 'midden-van-het-schooljaar' },
  late: { word: 'eind van het schooljaar', short: 'eind schooljaar', meta: 'aan het eind van het schooljaar', slug: 'eind-van-het-schooljaar' },
};
/** a search description of 120 to 160 characters: the longest of the texts that fits */
const fit = (...texts) => texts.find((t) => t.length <= 160) || texts[texts.length - 1];
module.exports = {
  locale: 'nl', SUBJECTS, GRADES, POSITIONS,
  weekSlug: 'week',
  // het Nederlandse schooljaar heeft hooguit 40 lesweken
  schoolWeeks: 40,
  slug: (S, G) => 'invalles-' + S.slug + '-' + G.slug,
  week: (S, G, w, n) => ({
    title: 'Invalles ' + S.word + ', ' + G.word + ': week ' + w,
    metaTitle: 'Invalles ' + S.word + ' ' + G.word + ', week ' + w + ': herhaling',
    metaDescription: fit(...[' van het schooljaar', ''].map((of) => 'Invalles ' + S.word + ' voor ' + G.word + ', week ' + w + of + ': ' + n + ' werkbladen die alleen herhalen wat de groep al kan, 45 minuten, met draaiboek voor de invaller.')),
  }),
  fixed: (S, G, P, n) => ({
    title: 'Invalles ' + S.word + ', ' + G.word + ': ' + P.word,
    metaTitle: 'Invalles ' + S.word + ' ' + G.word + ': ' + P.short,
    metaDescription: 'Invalles ' + S.word + ' voor ' + G.word + ' ' + P.meta + ': ' + n + ' werkbladen om te herhalen, 45 minuten, met draaiboek voor de invaller.',
  }),
  // rekenen (nakijkronde 2026-12-22): twee bladen voor iedereen in 45 minuten. Tien minuten samen beginnen, twee keer een kwartier met een
  // blad, vijf minuten samen afsluiten; het blad van begin en eind is een reserveblad (lists/nl-rings-rekenen.js)
  SLOTS: { ...require('./_lesson-slots.js'), math: [['morning', false, 10], ['math', true, 15], ['numbers|problems|logic', false, 15], ['closing', false, 5]] },
  typeCap: 5,
  preferFresh: 230,
  pause: (grade, subject, week, key) => require('./nl-rings-rekenen.js').pause(grade, subject, week, key),
  oral: (grade, subject, week, key) => require('./nl-rings-rekenen.js').oral(grade, subject, week, key),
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
      early: [['morning', 10, 'K:same-different-visual', 'K-039'], ['math', 15, 'K:count-how-many', 'K-004'], ['numbers', 15, 'K:position-words', 'K-067'], ['closing', 5, 'K:mazes', 'K-405']],
      middle: [['morning', 10, 'K:compare-size-extremes', 'K-035'], ['math', 15, 'K:compare-groups', 'K-010'], ['numbers', 15, 'K:count-sides', 'K-075'], ['closing', 5, 'K:mazes', 'K-413']],
      late: [['morning', 10, 'K:before-after-back', 'K-021'], ['math', 15, 'K:one-more-one-less', 'K-443'], ['numbers', 15, 'K:compare-groups', 'K-641'], ['closing', 5, 'K:patterns', 'K-049']],
    } },
    1: { math: {
      early: [['morning', 10, 'K:before-after-back', 'K-021'], ['math', 15, 'K:number-bonds-k', 'K-274'], ['numbers', 15, 'K:count-sides', 'K-076'], ['closing', 5, 'K:mazes', 'K-411']],
      middle: [['morning', 10, '1:fluency-within-20', 'G1-214'], ['math', 15, '1:fact-families', 'G1-219'], ['numbers', 15, '1:number-line-placement', 'G1-275'], ['closing', 5, '1:find-the-differences', 'G1-413']],
      late: [['morning', 10, '1:fluency-within-20', 'G1-216'], ['math', 15, '1:fact-families', 'G1-221'], ['problems', 15, '1:word-problems', 'G1-567'], ['closing', 5, '1:make-10', 'G1-427']],
    } },
    2: { math: {
      early: [['morning', 10, '1:fluency-within-20', 'G1-216'], ['math', 15, '1:fact-families', 'G1-220'], ['numbers', 15, '1:time-read', 'G1-149'], ['closing', 5, '1:mazes', 'G1-420']],
      middle: [['morning', 10, '1:mental-math-to-100', 'G1-558'], ['math', 15, '1:open-number-line', 'G2-500'], ['numbers', 15, '2:number-line-not-from-zero', 'G2-305'], ['closing', 5, '1:find-the-differences', 'G1-413']],
      late: [['morning', 10, '3:times-tables', 'G3-365'], ['math', 15, '1:coins', 'G1-229'], ['numbers', 15, '2:equal-shares-shapes', 'G2-232'], ['closing', 5, '2:grid-coordinates', 'G2-279']],
    } },
    3: { math: {
      early: [['morning', 10, '3:times-tables', 'G3-365'], ['math', 15, '1:open-number-line', 'G2-501'], ['numbers', 15, '2:shopping-money', 'G2-293'], ['closing', 5, '1:mazes', 'G1-422']],
      middle: [['morning', 10, '3:times-tables', 'G3-358'], ['math', 15, '3:mult-div-relationship', 'G3-312'], ['numbers', 15, '3:rounding', 'G3-388'], ['closing', 5, '2:find-differences', 'G2-389']],
      late: [['morning', 10, '3:times-tables', 'G3-358'], ['math', 15, '3:division-remainder', 'G3-377'], ['numbers', 15, '3:thermometer', 'G3-345'], ['closing', 5, '2:grid-coordinates', 'G2-279']],
    } },
  },
};
