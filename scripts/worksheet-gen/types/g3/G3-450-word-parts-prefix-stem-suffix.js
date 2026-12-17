/** G3-450 — Wortbausteine: Vorsilbe, Wortstamm, Nachsilbe (Batch DE-LIT-C2, Daily Teaching System, 2026-12-17; German only). lit-de-c2.js mode 'bausteine'. */
'use strict';
const { makeLitC2Type } = require('../_shared/lit-de-c2.js');
module.exports = makeLitC2Type({
  id: "G3-450", slug: "word-parts-prefix-stem-suffix", mode: "bausteine", band: "G3", exerciseType: "word-parts",
  i18n: { en: { title: "Word Parts: Prefix, Stem, Suffix (German)", instruction: "Find the stem in the whole word. Circle the real word." } },
});
