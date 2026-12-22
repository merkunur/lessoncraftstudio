/**
 * sv.lit-k.js: the Swedish pages of 27 existing K types (batch sv-lit-k, Daily Teaching System, 2026-12-21): svenska, bild,
 * samtal and matematik in förskoleklass (Lgr22 kap. 3). Each page is written in Swedish for Swedish six-year-olds; no text
 * is translated. Modes: _sv-lit-k-modes-a.js and -b.js, words: data/literacy/sv-lit-k.js, check: qa/verify-sv-lit-k.js.
 */
'use strict';
const K = require('./_sv-lit-k-kit.js');
const A = require('./_sv-lit-k-modes-a.js');
const B = require('./_sv-lit-k-modes-b.js');
const MODES = { ...A, ...B };
/** type id -> { mode, title, lv, full, short } */
const PAGES = require('./_sv-lit-k-pages.js').NATIVE;
const entry = ({ mode, full, short }) => ({
  build: ({ difficulty }, ctx) => K.buildMode(mode, MODES[mode], difficulty, ctx),
  verify: K.verify,
  levelSetWords: K.levelSetWords,
  chain: (spec) => ({ skillSentence: { ...(spec.skillSentence || {}), sv: { full, short } } }),
});
module.exports = Object.fromEntries(Object.entries(PAGES).map(([id, p]) => [id, entry(p)]));
// K-721 names no languages, but it never had a Swedish title or a published Swedish page (its text is English and German)
module.exports['K-721'].replaces = true;
/* K-613 (month to colour) prints a real month of a real year in the maker; G1-539 (Secret Code maker) prints whole sentences in Swedish already: with a theme or a unit, and in every other language, the type's
   own page stays as it is; the themeless copies of the Swedish wave are the förskoleklass page (_sv-lit-k-code.js) */
const { CODE } = require('./_sv-lit-k-pages.js'), KOD = require('./_sv-lit-k-code.js'), { MONTHS } = require('../../../data/literacy/sv-lit-k.js');
for (const [id, p] of Object.entries(CODE)) module.exports[id] = {
  chain: (spec) => {
    const mine = (a) => String((a && a.locale) || '').slice(0, 2) === 'sv' && !a.theme && !a.unit, { build, verify, levelSetWords } = spec;
    return {
      levelSetThemeless: true,
      skillSentence: { ...(spec.skillSentence || {}), sv: { full: p.full, short: p.short } },
      copyStrings: (s, a) => (mine(a) ? { ...s, title: p.title, instruction: p.lv[a.difficulty - 1], ...(p.mode === 'manad' ? { title: `${p.title}: ${MONTHS[(K.noOf(a) - 1) % 12].w}`, printTitle: p.title } : {}) } : s),
      build(args, ctx, ...rest) { return mine(args) ? K.buildMode(p.mode, KOD[p.mode], args.difficulty, ctx) : build.call(this, args, ctx, ...rest); },
      async verify(page, ...rest) { return (await page.evaluate(() => !!document.querySelector('[data-dk^="svk-"]'))) ? K.verify(page, ...rest) : verify ? verify.call(this, page, ...rest) : []; },
      levelSetWords(meta, ...rest) { return meta && meta.mode === p.mode ? K.levelSetWords(meta) : levelSetWords ? levelSetWords.call(this, meta, ...rest) : [...(meta.wholes || meta.items || meta.letters || meta.pairs || meta.bases || []), ...(meta.foils || [])]; },
    };
  },
};
