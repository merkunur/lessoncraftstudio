/** G1-900 — Life Cycles: Bird, Mammal, and Fish (English Texas batch TX7b, Daily Teaching System, 2026-12-16; SCI.1.13.B; unit g1-plants-and-young; American English only). curr-en-tx7b.js, bank data/curr-en/tx7b.js. */
'use strict';
const { makeTx7bType } = require('../_shared/curr-en-tx7b.js');
// German page (Batch DE-SU-B, 2026-12-16): the English build unchanged; German texts in data/sach/su-de-1b-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeTx7bType({
  id: "G1-900", slug: "life-cycles-bird-mammal-fish", exerciseType: "animal-life-cycles",
  i18n: { en: { title: "Life Cycles: Bird, Mammal, and Fish", instruction: "Number the stages of a fish and a chicken." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G1-900"));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G1-900'));
