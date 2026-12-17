/** G2-856 — Build a Food Chain (English Texas batch TX3, Daily Teaching System, 2026-12-15; SCI.2.12.B; unit g2-habitats; American English only). curr-en-tx3.js, bank data/curr-en/tx3-g2.js. */
'use strict';
const { makeTx3Type } = require('../_shared/curr-en-tx3.js');
// German page (Batch DE-SU-C, 2026-12-17): the English build unchanged; German texts in data/sach/su-de-2c-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeTx3Type({
  id: "G2-856", slug: "build-a-food-chain",
  i18n: { en: { title: "Build a Food Chain", instruction: "Circle producer or consumer for each card." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G2-856"));
