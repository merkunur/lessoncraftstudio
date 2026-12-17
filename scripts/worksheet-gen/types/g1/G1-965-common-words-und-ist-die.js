/** G1-965 — Häufige Wörter: und, ist, die … (Batch DE-LIT-C2, Daily Teaching System, 2026-12-17; German only). lit-de-c2.js mode 'haeufig'. */
'use strict';
const { makeLitC2Type } = require('../_shared/lit-de-c2.js');
module.exports = makeLitC2Type({
  id: "G1-965", slug: "common-words-und-ist-die", mode: "haeufig", band: "G1", exerciseType: "sight-words",
  i18n: { en: { title: "Common Words: und, ist, die … (German)", instruction: "Read the sentence. Circle the word that fits." } },
});
