/**
 * G1-689 — Lauttreue Wörter bauen (Batch DE-1, Daily Teaching System Stage F-3, 2026-11-29; line de-1-151; German only).
 * Built on lit-word-build.js (its opt-in large layout: one card a row, tiles about twice the standard size, the capital I
 * with crossbars): level 1 the capital at the start is missing, level 2 one letter inside or at the end, level 3 the whole
 * word from a letter bank. The list (data/literacy/lauttreu-de.json) holds lauttreue Wörter written only
 * with letters of the Fibel stages before this lesson (1-5: M A L I O S E R U N); qa/verify-f-de-1.js checks it.
 */
'use strict';
const { makeLitWordBuild } = require('../_shared/lit-word-build.js');
const LIST = require('../../data/literacy/lauttreu-de.json');
const i18n = { en: { title: "Building Words Spelled as They Sound (German)", instruction: "Say each picture word slowly and listen to every sound. Which letter is missing? Write it in the box." } };
const DIFF = { 1: { n: 5 }, 2: { n: 5 }, 3: { n: 4 } };
const LARGE = { tile: 54, fs: 36, icon: 88, slot: 52, bankTile: 40, bankFs: 27 };
const at = (lv, mode) => makeLitWordBuild({ id: "G1-689", slug: "build-phonetically-regular-words", gradeBand: 'G1', exerciseType: "word-building", mode, data: { items: { de: LIST.levels[lv] } }, i18n, difficulty: DIFF, buildCols: 2, large: LARGE, serifI: true });
const LEVEL = { 1: at(1, 'cvc-missing'), 2: at(2, 'cvc-missing'), 3: at(3, 'build-the-word') };
module.exports = {
  ...LEVEL[2],
  onlyLocales: ['de'],
  difficulty: DIFF,
  build(args, ctx) {
    if (String(args.locale || 'en').slice(0, 2) !== 'de') throw new Error(`G1-689: printed in German only (no ${args.locale} page; the type teaches a German Fibel lesson)`);
    const lv = LEVEL[Number(args.difficulty)] ? Number(args.difficulty) : 2;
    const out = LEVEL[lv].build.call(LEVEL[lv], { ...args, difficulty: lv }, ctx);
    return { ...out, meta: { ...out.meta, level: lv } };
  },
  levelSetWords(meta) { return (meta.items || []).map((x) => (meta.mode === 'build-the-word' ? 'build:' : 'gap:') + x.word + (x.answer ? ':' + x.answer : '')); },
};
