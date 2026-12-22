/**
 * sv.world-1.js: the Swedish pages of NO, teknik, SO and idrott och hälsa for årskurs 1 (batch sv-world-1, Daily Teaching System,
 * 2026-12-22). Every page is a mode of _sv-world-1-modes-no.js or _sv-world-1-modes-so.js, laid out by _sv-world-1-kit.js, with
 * the bank data/sach/sv-world-1.js; the types that no language had are G1-011 to G1-029 (sv-world-1-new.js).
 */
'use strict';
const K = require('./_sv-world-1-kit.js');
const BANK = require('../../../data/sach/sv-world-1.js');
const MODES = { ...require('./_sv-world-1-modes-no.js').make(BANK, K), ...require('./_sv-world-1-modes-so.js').make(BANK, K) };
const PAGES = require('./_sv-world-1-pages.js').NATIVE;
const entry = ({ mode, title, full, short }) => ({
  build: ({ difficulty }, ctx) => K.buildMode(mode, title, MODES[mode], difficulty, ctx),
  verify: K.verify,
  levelSetWords: K.levelSetWords,
  chain: (spec) => ({ ageRangeByLocale: { ...(spec.ageRangeByLocale || {}), sv: '6-8' }, skillSentence: { ...(spec.skillSentence || {}), sv: { full, short } } }),
});
module.exports = Object.fromEntries(Object.entries(PAGES).map(([id, p]) => [id, entry(p)]));
// these name no languages of their own, and their Swedish page was never published: the native page takes its place
for (const id of ['G1-629', 'G1-636', 'G1-637', 'G1-635', 'G1-642', 'G1-638', 'G1-653', 'G1-666']) module.exports[id].replaces = true;
