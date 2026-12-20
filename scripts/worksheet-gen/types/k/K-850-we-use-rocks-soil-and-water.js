/** K-850 — We Use Rocks, Soil, and Water (English Texas batch TX5, Daily Teaching System, 2026-12-15; SCI.K.11; unit k-sunlight-and-earth-care; American English only). curr-en-tx5.js, bank data/curr-en/tx5-k.js. */
'use strict';
const { makeTx5Type } = require('../_shared/curr-en-tx5.js');
// German page (Batch DE-SU-A, 2026-12-16): the English build unchanged; German texts in data/sach/su-de-k-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeTx5Type({
  id: "K-850", slug: "we-use-rocks-soil-and-water", exerciseType: "science-sort",
  i18n: { en: { title: "We Use Rocks, Soil, and Water", instruction: "Listen to each card. Circle rocks, soil, or water." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-850"));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-850'));
