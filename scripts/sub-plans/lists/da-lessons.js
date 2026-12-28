/**
 * What the Danish substitute lessons (vikartimer) are called (2026-12-28), read by the engines _lesson-defs.js and _lesson-weeks.js
 * through _lanes.js (its head: which file a team writes). The words: stage-p/platform/TERMS.da.md. One lesson of 45 minutes of one
 * subject; børnehaveklassen has kompetenceområder and no subjects. "Skoleuge 12", never "uge 12": that is a week of the calendar.
 */
'use strict';
const SUBJECTS = {
  math: { id: 'damat', word: 'matematik', slug: 'matematik' },
  literacy: { id: 'dadan', word: 'dansk', slug: 'dansk' },
  science: { id: 'danat', word: 'natur/teknologi', slug: 'natur-teknologi' },
  social: { id: 'dasam', word: 'historie, kristendom og samfund', slug: 'historie-kristendom-samfund', short: 'historie og samfund' },
};
const AREA = { dadan: { word: 'sprog', slug: 'sprog' }, danat: { word: 'natur', slug: 'natur' }, dasam: { word: 'fællesskab og hverdag', slug: 'faellesskab-og-hverdag' } };
const GRADES = {
  K: { id: '0', word: 'børnehaveklassen', short: '0. klasse', slug: 'boernehaveklassen' },
  1: { id: '1', word: '1. klasse', short: '1. klasse', slug: '1-klasse' },
  2: { id: '2', word: '2. klasse', short: '2. klasse', slug: '2-klasse' },
  3: { id: '3', word: '3. klasse', short: '3. klasse', slug: '3-klasse' },
};
const POSITIONS = { early: { word: 'efterår', slug: 'efterar' }, middle: { word: 'vinter', slug: 'vinter' }, late: { word: 'forår', slug: 'forar' } };
const area = (S, G) => (G.id === '0' && AREA[S.id]) || S;
const what = (S, G) => 'Vikartime i ' + area(S, G).word;
// in the first three weeks of 1. klasse nothing has been taught yet, so nothing is repetition
const known = (G, w) => (G.id === '1' && w <= 3 ? 'kun kendt stof fra 0. klasse' : 'kun repetition af kendt stof');
module.exports = require('./_lanes.js').language({
  locale: 'da', SUBJECTS, GRADES, POSITIONS, weekSlug: 'skoleuge',
  slug: (S, G) => 'vikartime-' + area(S, G).slug + '-' + G.slug,
  when: (G, w) => 'skoleuge ' + w,
  title: (S, G, when) => what(S, G) + ', ' + G.word + ': ' + when,
  metaTitles: (S, G, when) => [what(S, G) + ' til ' + G.short + ', ' + when, 'Vikartime i ' + (area(S, G).short || area(S, G).word) + ' til ' + G.short + ', ' + when, 'Vikartime, ' + area(S, G).word + ', ' + G.short + ', ' + when],
  metaDescriptions: (S, G, when, n, w) => {
    const a = what(S, G) + ' til ' + G.short + ', ' + when + ': 45 minutter, 2 arbejdsark og ' + (n - 2) + ' ekstra ark, ' + known(G, w) + '. ';
    return [a + 'Vejledning til vikaren trin for trin. Print, og del ud.', a + 'Vejledning til vikaren trin for trin.', a + 'Med vejledning til vikaren.', a + 'Med vejledning.'];
  },
});
