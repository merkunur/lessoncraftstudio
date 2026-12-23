/**
 * nl.themes-p.js: the Dutch pages of 25 existing types for the theme year of peuters and groep 1 (batch nl-themes-p, Daily
 * Teaching System, 2026-12-23; SLO aanbodsdoelen jonge kind). Each page is written in Dutch for Dutch groups; no text is
 * translated. Modes: _nl-themes-p-modes.js, bank: data/sach/nl-themes-p.js, check: qa/verify-nl-themes-p.js.
 */
'use strict';
const K = require('./_sv-p-themes-kit.js');
const MODES = require('./_nl-themes-p-modes.js').make(require('../../../data/sach/nl-themes-p.js'), K);
/** type id -> { mode, title, lv, full, short } */
const { PAGES } = require('./_nl-themes-p-pages.js');
const entry = ({ mode, title, full, short }) => ({
  build: ({ difficulty }, ctx) => {
    const r = K.buildMode(mode, MODES[mode], difficulty, ctx);
    // the adult's page carries the title of the sheet, so that the two pages find each other; it never breaks inside "Sint-Maarten"
    for (const x of r.extraPages || []) if (x.title) x.title = x.title.replace(/:[^]*$/, ': ' + (title.length <= 28 ? title.replace(/ /g, '\u00a0') : title)).replace(/Sint-(?=M)/g, 'Sint-\u2060');
    return r;
  },
  verify: K.verify,
  levelSetWords: K.levelSetWords,
  // peuters and groep 1, 3 to 5 years: without the age the title would name groep 2
  chain: (spec) => ({ skillSentence: { ...(spec.skillSentence || {}), nl: { full, short } }, ageRangeByLocale: { ...(spec.ageRangeByLocale || {}), nl: '3-5' } }),
});
module.exports = Object.fromEntries(Object.entries(PAGES).map(([id, p]) => [id, entry(p)]));
