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
  slug: (S, G) => 'invalles-' + S.slug + '-' + G.slug,
  week: (S, G, w, n) => ({
    title: 'Invalles ' + S.word + ', ' + G.word + ': week ' + w,
    metaTitle: 'Invalles ' + S.word + ' ' + G.word + ', week ' + w + ': herhaling',
    metaDescription: fit(...[' van het schooljaar', ''].map((of) => 'Invalles ' + S.word + ' voor ' + G.word + ', week ' + w + of + ': ' + n + ' werkbladen die alleen herhalen wat de klas al kent, 45 minuten, met draaiboek voor de invaller.')),
  }),
  fixed: (S, G, P, n) => ({
    title: 'Invalles ' + S.word + ', ' + G.word + ': ' + P.word,
    metaTitle: 'Invalles ' + S.word + ' ' + G.word + ': ' + P.short,
    metaDescription: 'Invalles ' + S.word + ' voor ' + G.word + ' ' + P.meta + ': ' + n + ' werkbladen om te herhalen, 45 minuten, met draaiboek voor de invaller.',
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
