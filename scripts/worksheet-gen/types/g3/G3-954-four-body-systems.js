/** G3-954 — Four Body Systems: Skeletal, Muscular, Circulatory, Respiratory (English Texas batch TX5, Daily Teaching System, 2026-12-15; HE.3.1; unit g3-healthy-body-and-brain; American English only). curr-en-tx5.js, bank data/curr-en/tx5-g3.js. */
'use strict';
const { makeTx5Type } = require('../_shared/curr-en-tx5.js');
// German page (Batch DE-SU-D, 2026-12-17): the English build unchanged; German texts in data/sach/su-de-3d-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeTx5Type({
  id: "G3-954", slug: "four-body-systems", exerciseType: "human-body",
  i18n: { en: { title: "Four Body Systems: Skeletal, Muscular, Circulatory, Respiratory", instruction: "Read the box. Circle the right picture." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-954"));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G3-954'));
