/** G1-899 — Puddle to Ocean: Compare Bodies of Water (English Texas batch TX7b, Daily Teaching System, 2026-12-16; SCI.1.10.C; unit g1-materials-and-rafts; American English only). curr-en-tx7b.js, bank data/curr-en/tx7b.js. */
'use strict';
const { makeTx7bType } = require('../_shared/curr-en-tx7b.js');
// German page (Batch DE-SU-B, 2026-12-16): the English build unchanged; German texts in data/sach/su-de-1b-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeTx7bType({
  id: "G1-899", slug: "puddle-to-ocean", exerciseType: "science-match",
  i18n: { en: { title: "Puddle to Ocean: Compare Bodies of Water", instruction: "Put them in order from smallest to biggest. Then answer the questions." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G1-899"));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G1-899'));
