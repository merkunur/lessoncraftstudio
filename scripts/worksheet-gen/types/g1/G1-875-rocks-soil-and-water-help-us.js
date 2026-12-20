/** G1-875 — Rocks, Soil, and Water Help Us (English Texas batch TX3, Daily Teaching System, 2026-12-15; SCI.1.11.A, SCI.1.11.B, SCI.1.11.C; unit g1-rocks-soil-and-water; American English only). curr-en-tx3.js, bank data/curr-en/tx3-g1.js. */
'use strict';
const { makeTx3Type } = require('../_shared/curr-en-tx3.js');
// German page (Batch DE-SU-B, 2026-12-16): the English build unchanged; German texts in data/sach/su-de-1b-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeTx3Type({
  id: "G1-875", slug: "rocks-soil-and-water-help-us",
  i18n: { en: { title: "Rocks, Soil, and Water Help Us", instruction: "Choose how each one uses rocks, soil or water." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G1-875"));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G1-875'));
