/** G1-854 — Landforms, Water, Resources and Weather (English Texas batch TX2, Daily Teaching System, 2026-12-15; SS.1.5.A; unit g1-maps-and-places; American English only). curr-en-tx2.js, bank data/curr-en/tx2-g1.js. */
'use strict';
const { makeTx2Type } = require('../_shared/curr-en-tx2.js');
// German page (Batch DE-SU-B, 2026-12-16): the English build unchanged; German texts in data/sach/su-de-1b-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeTx2Type({
  id: "G1-854", slug: "landforms-water-resources-and-weather",
  i18n: { en: { title: "Landforms, Water, Resources and Weather", instruction: "Read the box. Circle landform, water or weather." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G1-854"));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G1-854'));
