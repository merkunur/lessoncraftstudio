/**
 * sv.world-3.js: the Swedish pages of NO, teknik, SO and idrott och hälsa for årskurs 3 (batch sv-world-3, Daily Teaching System,
 * 2026-12-22). Every page is a mode of _sv-world-3-modes-no.js or _sv-world-3-modes-so.js, laid out by _sv-world-3-kit.js, with
 * the bank data/sach/sv-world-3.js; the types that no language had are G3-021 to G3-044 (sv-world-3-new.js).
 */
'use strict';
const K = require('./_sv-world-3-kit.js');
const BANK = require('../../../data/sach/sv-world-3.js');
const MODES = { ...require('./_sv-world-3-modes-no.js').make(BANK, K), ...require('./_sv-world-3-modes-so.js').make(BANK, K) };
const PAGES = require('./_sv-world-3-pages.js').NATIVE;
const entry = ({ mode, title, full, short }) => ({
  build: ({ difficulty }, ctx) => K.buildMode(mode, title, MODES[mode], difficulty, ctx),
  verify: K.verify,
  levelSetWords: K.levelSetWords,
  chain: (spec) => ({ skillSentence: { ...(spec.skillSentence || {}), sv: { full, short } } }),
});
module.exports = Object.fromEntries(Object.entries(PAGES).map(([id, p]) => [id, entry(p)]));
// these name no languages of their own, and their Swedish page was never published: the native page takes its place
for (const id of ['G3-598', 'G3-604', 'G3-581', 'G3-582', 'G3-609']) module.exports[id].replaces = true;
