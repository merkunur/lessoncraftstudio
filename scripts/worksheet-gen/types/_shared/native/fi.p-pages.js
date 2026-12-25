/**
 * fi.p-pages.js: the Finnish pages of 21 existing types for the theme year of varhaiskasvatus, children of 3 to 5 (batch
 * fi-p-pages, Daily Teaching System, 2026-12-25; Varhaiskasvatussuunnitelman perusteet 2022). Written in Finnish for Finnish
 * groups; no text is translated. Modes: _fi-p-pages-modes.js, words: data/sach/fi-p-pages.js, check: qa/verify-fi-p-pages.js.
 */
'use strict';
const K = require('./_sv-p-themes-kit.js');
const { ty, brk } = require('./_fi-lit-k-kit.js');
const BANK = require('../../../data/sach/fi-p-pages.js'), LBL = BANK.lbl;
const MODES = require('./_fi-p-pages-modes.js').make(BANK, K);
const { PAGES } = require('./_fi-p-pages-pages.js');
/** both papers carry one title: that of the child's sheet, then in brackets what this copy is about */
const heading = (title, page) => { const own = page.title.replace(/^[^:]*:\s*/, '').replace(/&nbsp;|\u00a0/g, ' ').trim(); return { ...page, title: `${LBL.adult}: ${brk(title)}${own && own !== title ? ` (${own})` : ''}` }; };
const entry = ({ mode, title, full, short }) => ({
  // a copy with a page of its own kind brings its own instruction line (K-986, copies 2 and 4)
  build: ({ difficulty }, ctx) => {
    let own;
    const b = K.buildMode(mode, (...a) => { const r = MODES[mode](...a); own = r.strings; return r; }, difficulty, ctx);
    const c = { ...b, extraPages: [heading(title, b.extraPages[0]), ...b.extraPages.slice(1)] };
    return own ? { ...c, strings: { ...(c.strings || {}), instruction: ty(own.instruction) } } : c;
  },
  verify: K.verify,
  levelSetWords: K.levelSetWords,
  // 3 to 5 years: without the age the title would name another band
  chain: (spec) => ({ skillSentence: { ...(spec.skillSentence || {}), fi: { full, short } }, ageRangeByLocale: { ...(spec.ageRangeByLocale || {}), fi: '3-5' } }),
});
module.exports = Object.fromEntries(Object.entries(PAGES).map(([id, p]) => [id, entry(p)]));
module.exports['K-986'].props = { copyInstruction: true };
