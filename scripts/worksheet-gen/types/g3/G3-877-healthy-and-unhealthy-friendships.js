/** G3-877 — Healthy and Unhealthy Friendships (English Texas batch TX1, Daily Teaching System, 2026-12-15; HE.3.3.E; unit g3-safe-kind-and-ready-to-help; American English only). curr-en-tx1.js, bank data/curr-en/tx1-g3.js. */
'use strict';
const { makeTx1Type } = require('../_shared/curr-en-tx1.js');
// German page (Batch DE-SU-D, 2026-12-17): the English build unchanged; German texts in data/sach/su-de-3d-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeTx1Type({
  id: "G3-877", slug: "healthy-and-unhealthy-friendships",
  i18n: { en: { title: "Healthy and Unhealthy Friendships", instruction: "Read the box. Healthy or unhealthy? Circle one for each friendship." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-877"));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G3-877'));
