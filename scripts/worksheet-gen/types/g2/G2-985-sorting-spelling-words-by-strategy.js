/** G2-985 — Lernwörter nach Strategien ordnen (Batch DE-LIT-C2, Daily Teaching System, 2026-12-17; German only). lit-de-c2.js mode 'lernwoerter'. */
'use strict';
const { makeLitC2Type } = require('../_shared/lit-de-c2.js');
module.exports = makeLitC2Type({
  id: "G2-985", slug: "sorting-spelling-words-by-strategy", mode: "lernwoerter", band: "G2", exerciseType: "spelling-rules",
  i18n: { en: { title: "Sorting Spelling Words by Strategy (German)", instruction: "Tick the strategy for five words. Tick two answers in a spelling talk." } },
});
