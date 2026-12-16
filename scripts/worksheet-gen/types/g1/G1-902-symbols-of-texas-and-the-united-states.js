/** G1-902 — Symbols of Texas and the United States (English Texas batch TX7b, Daily Teaching System, 2026-12-16; SS.1.13.A, SS.2.11.D; unit g1-our-country-symbols-stories; g2-celebrations-landmarks-symbols (level 3); American English only). curr-en-tx7b.js, bank data/curr-en/tx7b.js. */
'use strict';
const { makeTx7bType } = require('../_shared/curr-en-tx7b.js');
module.exports = makeTx7bType({
  id: "G1-902", slug: "symbols-of-texas-and-the-united-states", exerciseType: "sorting-categories",
  i18n: { en: { title: "Symbols of Texas and the United States", instruction: "Circle Texas or United States for each symbol." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G1-902"));
