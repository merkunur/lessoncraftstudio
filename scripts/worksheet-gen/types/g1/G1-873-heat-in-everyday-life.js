/** G1-873 — Heat in Everyday Life (English Texas batch TX3, Daily Teaching System, 2026-12-15; SCI.1.8.A; unit g1-pushes-pulls-and-heat; American English only). curr-en-tx3.js, bank data/curr-en/tx3-g1.js. */
'use strict';
const { makeTx3Type } = require('../_shared/curr-en-tx3.js');
// German page (Batch DE-SU-C, 2026-12-17): the English build unchanged; German texts in data/sach/su-de-2c-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeTx3Type({
  id: "G1-873", slug: "heat-in-everyday-life",
  i18n: { en: { title: "Heat in Everyday Life", instruction: "Circle the things that use heat." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G1-873"));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G1-873'));
