/**
 * sv.p-themes.js: the Swedish pages of 29 existing types for the förskola theme year (batch sv-p-pages, Daily Teaching System,
 * 2026-12-22; children of 3 to 5, Lpfö 18). Each page is written in Swedish for Swedish preschools; no text is translated.
 * Modes: _sv-p-themes-modes-a.js, bank: data/sach/sv-p-themes.js, check: qa/verify-sv-p-pages.js.
 */
'use strict';
const K = require('./_sv-p-themes-kit.js');
const MODES = require('./_sv-p-themes-modes-a.js').make(require('../../../data/sach/sv-p-themes.js'), K);
/** type id -> { mode, title, lv, full, short } */
const PAGES = require('./_sv-p-themes-pages.js').NATIVE;
const entry = ({ mode, full, short }) => ({
  build: ({ difficulty }, ctx) => K.buildMode(mode, MODES[mode], difficulty, ctx),
  verify: K.verify,
  levelSetWords: K.levelSetWords,
  // förskola, 3 to 5 years: without the age the title would say "Förskoleklass", the class of the six-year-olds
  chain: (spec) => ({ skillSentence: { ...(spec.skillSentence || {}), sv: { full, short } }, ageRangeByLocale: { ...(spec.ageRangeByLocale || {}), sv: '3-5' } }),
});
module.exports = Object.fromEntries(Object.entries(PAGES).map(([id, p]) => [id, entry(p)]));
// these name no languages of their own, and their Swedish page was never published: the native page takes its place
for (const id of ['K-705', 'K-692', 'K-697', 'K-703']) module.exports[id].replaces = true;
