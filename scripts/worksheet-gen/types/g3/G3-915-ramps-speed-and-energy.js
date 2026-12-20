/** G3-915 — Ramps, Speed, and Energy (English Texas batch TX3, Daily Teaching System, 2026-12-15; SCI.3.8.B; unit g3-forces-and-motion; American English only). curr-en-tx3.js, bank data/curr-en/tx3-g3.js. */
'use strict';
const { makeTx3Type } = require('../_shared/curr-en-tx3.js');
// German page (Batch DE-SU-D, 2026-12-17): the English build unchanged; German texts in data/sach/su-de-3d-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeTx3Type({
  id: "G3-915", slug: "ramps-speed-and-energy",
  i18n: { en: { title: "Ramps, Speed, and Energy", instruction: "Read the ramp table. Choose the answers." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-915"));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G3-915'));
