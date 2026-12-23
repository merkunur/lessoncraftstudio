/**
 * no.themes-p.js: the Norwegian pages of 37 existing types for the theme year of the youngest children of the barnehage (batch
 * no-themes-p, Daily Teaching System, 2026-12-23; Rammeplan for barnehagen). Each page is written in Norwegian for Norwegian
 * groups; no text is translated. Modes: _no-themes-p-modes.js, bank: data/sach/no-themes-p.js, check: qa/verify-no-themes-p.js.
 */
'use strict';
const K = require('./_sv-p-themes-kit.js');
const BANK = require('../../../data/sach/no-themes-p.js'), LBL = BANK.lbl;
const MODES = require('./_no-themes-p-modes.js').make(BANK, K);
/** type id -> { mode, title, lv, full, short } */
const { PAGES } = require('./_no-themes-p-pages.js');
/** both papers carry one title: that of the child's sheet, then in brackets what this copy is about */
const heading = (title, page) => { const own = page.title.replace(/^[^:]*:\s*/, '').replace(/&nbsp;|\u00a0/g, ' ').trim(); return { ...page, title: `${LBL.adult}: ${title}${own && own !== title ? ` (${own})` : ''}` }; };
const entry = ({ mode, title, full, short }) => ({
  // a copy with a page of its own kind brings its own instruction line (K-088, even copies)
  build: ({ difficulty }, ctx) => {
    let own;
    const b = K.buildMode(mode, (...a) => { const r = MODES[mode](...a); own = r.strings; return r; }, difficulty, ctx);
    const c = b.extraPages ? { ...b, extraPages: [heading(title, b.extraPages[0]), ...b.extraPages.slice(1)] } : b;
    return own ? { ...c, strings: { ...(c.strings || {}), ...own } } : c;
  },
  verify: K.verify,
  levelSetWords: K.levelSetWords,
  // 3 to 5 years: without the age the title would name another band
  chain: (spec) => ({ skillSentence: { ...(spec.skillSentence || {}), no: { full, short } }, ageRangeByLocale: { ...(spec.ageRangeByLocale || {}), no: '3-5' } }),
});
module.exports = Object.fromEntries(Object.entries(PAGES).map(([id, p]) => [id, entry(p)]));
// K-692 names no languages of its own, and its Norwegian page was never published: the native page takes its place
module.exports['K-692'].replaces = true;
module.exports['K-088'].props = { copyInstruction: true };
