/** G1-874 — Soil Detectives (English Texas batch TX3, Daily Teaching System, 2026-12-15; SCI.1.10.A; unit g1-rocks-soil-and-water; American English only). curr-en-tx3.js, bank data/curr-en/tx3-g1.js. */
'use strict';
const { makeTx3Type } = require('../_shared/curr-en-tx3.js');
// German page (Batch DE-SU-B, 2026-12-16): the English build unchanged; German texts in data/sach/su-de-1b-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeTx3Type({
  id: "G1-874", slug: "soil-detectives",
  i18n: { en: { title: "Soil Detectives", instruction: "Read about three soils. Choose the soil for each clue." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G1-874"));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G1-874'));
