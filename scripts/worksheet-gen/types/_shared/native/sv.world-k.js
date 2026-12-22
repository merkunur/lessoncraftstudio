/**
 * sv.world-k.js: the Swedish pages of 48 existing K types (batch sv-world-k, Daily Teaching System, 2026-12-21): NO, teknik,
 * SO and idrott in förskoleklass (Lgr22 kap. 3). Each page is written in Swedish for Swedish six-year-olds; no text is
 * translated. Modes: _sv-world-k-modes-a.js and -b.js, bank: data/sach/sv-world-k.js, check: qa/verify-sv-world-k.js.
 */
'use strict';
const K = require('./_sv-world-k-kit.js');
const BANK = require('../../../data/sach/sv-world-k.js');
const MODES = { ...require('./_sv-world-k-modes-a.js').make(BANK, K), ...require('./_sv-world-k-modes-b.js').make(BANK, K) };
/** type id -> { mode, title, lv, full, short } */
const PAGES = require('./_sv-world-k-pages.js').NATIVE;
const entry = ({ mode, full, short }) => ({
  build: ({ difficulty }, ctx) => K.buildMode(mode, MODES[mode], difficulty, ctx),
  verify: K.verify,
  levelSetWords: K.levelSetWords,
  chain: (spec) => ({ skillSentence: { ...(spec.skillSentence || {}), sv: { full, short } } }),
});
module.exports = Object.fromEntries(Object.entries(PAGES).map(([id, p]) => [id, entry(p)]));
// these name no languages of their own, and their Swedish page was never published: the native page takes its place
for (const id of ['K-691', 'K-706', 'K-690', 'K-694', 'K-702', 'K-708', 'K-709', 'K-710', 'K-714', 'K-707', 'K-724', 'K-723']) module.exports[id].replaces = true;

/* ---------------------------------------- source sorting, already published in Swedish (review 2026-12-22): the honeycomb, the glue
 * bottle, the white pile of paper and the leaf leave the page, because no bin is certain for a six-year-old. Everything else is the
 * original page; without the four things eight fit the fences, so level 3 has the eight of level 2. */
const NOT_SORTED = { honey: 'honung på en vaxkaka är ingen förpackning av glas', glue: 'flaskan med lim ser full ut', paper: 'den vita bunten syns inte vara papper', leaf: 'ett löv är trädgårdsavfall, inte matavfall' };
const sorting = {
  replaces: true,
  build({ difficulty, locale }, ctx) {
    const loc = String(locale || 'sv').slice(0, 2), bank = require('../../../lib/b4-common.js').bank('recycling', loc);
    return this._buildWith({ global: require('../../../data/b4/recycling.json'), block: { ...bank, excludeItems: { ...bank.excludeItems, ...NOT_SORTED } } }, { difficulty: this.difficulty[difficulty].layout ? difficulty : Math.min(2, difficulty), locale: loc }, ctx);
  },
};
Object.assign(module.exports, { 'K-357': sorting, 'K-366': sorting });
