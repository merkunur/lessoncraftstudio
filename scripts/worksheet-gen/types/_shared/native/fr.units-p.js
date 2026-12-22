/**
 * fr.units-p.js: the French pages of 31 existing types for the theme year of petite and moyenne section (batch fr-units-p,
 * Daily Teaching System, 2026-12-22; programmes de l'école maternelle 2025). Each page is written in French for French
 * classes; no text is translated. Modes: _fr-units-p-modes.js, bank: data/sach/fr-units-p.js, check: qa/verify-fr-units-p.js.
 */
'use strict';
const K = require('./_sv-p-themes-kit.js');
const MODES = require('./_fr-units-p-modes.js').make(require('../../../data/sach/fr-units-p.js'), K);
/** type id -> { mode, title, lv, full, short } */
const { PAGES } = require('./_fr-units-p-pages.js');
const entry = ({ mode, full, short }) => ({
  // a copy whose subject changes with its number may bring its own instruction line (K-086: the wolf, not the games of the yard)
  build: ({ difficulty }, ctx) => { let own = null; const b = K.buildMode(mode, (...a) => { const o = MODES[mode](...a); own = o.strings || null; return o; }, difficulty, ctx); return own ? { ...b, strings: own } : b; },
  verify: K.verify,
  levelSetWords: K.levelSetWords,
  // petite and moyenne section, 3 to 5 years: without the age the title would name the grande section
  chain: (spec) => ({ skillSentence: { ...(spec.skillSentence || {}), fr: { full, short } }, ageRangeByLocale: { ...(spec.ageRangeByLocale || {}), fr: '3-5' } }),
});
module.exports = Object.fromEntries(Object.entries(PAGES).map(([id, p]) => [id, entry(p)]));
// it names no languages of its own, and its French page was never published: the native page takes its place
module.exports['K-692'].replaces = true;
module.exports['K-086'].props = { copyInstruction: true };
