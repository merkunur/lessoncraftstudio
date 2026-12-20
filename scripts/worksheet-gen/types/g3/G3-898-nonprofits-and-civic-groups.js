/** G3-898 — Nonprofits and Civic Groups Serve the Common Good (English Texas batch TX2, Daily Teaching System, 2026-12-15; SS.3.9.D; unit g3-citizens-rules-and-laws; American English only). curr-en-tx2.js, bank data/curr-en/tx2-g3.js. */
'use strict';
const { makeTx2Type } = require('../_shared/curr-en-tx2.js');
// German page (Batch DE-SU-D, 2026-12-17): the English build unchanged; German texts in data/sach/su-de-3d-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeTx2Type({
  id: "G3-898", slug: "nonprofits-and-civic-groups",
  i18n: { en: { title: "Nonprofits and Civic Groups Serve the Common Good", instruction: "Read the box. Check how each group helps." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-898"));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G3-898'));
