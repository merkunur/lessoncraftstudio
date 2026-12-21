/** G3-882 — Safe Online: Keep Personal Information Private (English Texas batch TX1, Daily Teaching System, 2026-12-15; HE.3.12.A, HE.3.12.C, HE.3.12.D; unit g3-safe-kind-and-ready-to-help; American English only). curr-en-tx1.js, bank data/curr-en/tx1-g3.js. */
'use strict';
const { makeTx1Type } = require('../_shared/curr-en-tx1.js');
// German page (Batch DE-SU-D, 2026-12-17): the English build unchanged; German texts in data/sach/su-de-3d-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeTx1Type({
  id: "G3-882", slug: "safe-online-private-information",
  i18n: { en: { title: "Safe Online: Keep Personal Information Private", instruction: "Read the box. Okay to share or keep private? Circle one." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-882"));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G3-882'));
// NOSO-3 (2026-12-21): a Swedish build prints the Swedish NO/SO page of lesson sv-so-3-071; every other build is unchanged.
module.exports = require('../_shared/noso-sv-3.js').withSwedish3(module.exports, "nettrygg");
