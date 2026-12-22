/**
 * sv.world-2.js: the Swedish pages of NO, teknik, SO and idrott och hälsa for årskurs 2 (batch sv-world-2, Daily Teaching System,
 * 2026-12-22). Every page is a mode of _sv-world-2-modes-no.js or _sv-world-2-modes-so.js, laid out by _sv-world-2-kit.js, with
 * the bank data/sach/sv-world-2.js; the types that no language had are G2-016 to G2-036 (sv-world-2-new.js).
 */
'use strict';
const K = require('./_sv-world-2-kit.js');
const BANK = require('../../../data/sach/sv-world-2.js');
const MODES = { ...require('./_sv-world-2-modes-no.js').make(BANK, K), ...require('./_sv-world-2-modes-so.js').make(BANK, K) };
const PAGES = require('./_sv-world-2-pages.js').NATIVE;
const entry = ({ mode, title, full, short }) => ({
  build: ({ difficulty }, ctx) => K.buildMode(mode, title, MODES[mode], difficulty, ctx),
  verify: K.verify,
  levelSetWords: K.levelSetWords,
  chain: (spec) => ({ ageRangeByLocale: { ...(spec.ageRangeByLocale || {}), sv: '7-9' }, skillSentence: { ...(spec.skillSentence || {}), sv: { full, short } } }),
});
module.exports = Object.fromEntries(Object.entries(PAGES).map(([id, p]) => [id, entry(p)]));
// these name no languages of their own, and their Swedish page was never published: the native page takes its place
for (const id of ['G2-605', 'G2-596', 'G1-631', 'G1-628', 'G2-584', 'G2-585', 'G2-586', 'G2-614', 'G2-615', 'G2-588']) if (module.exports[id]) module.exports[id].replaces = true;
