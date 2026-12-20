/** G1-836 — Making Friends and Solving Conflicts (English Texas batch TX1, Daily Teaching System, 2026-12-15; HE.1.3.E, HE.1.3.H; unit g1-feelings-and-friendships; American English only). curr-en-tx1.js, bank data/curr-en/tx1-g1.js. */
'use strict';
const { makeTx1Type } = require('../_shared/curr-en-tx1.js');
// German page (Batch DE-SU-B, 2026-12-16): the English build unchanged; German texts in data/sach/su-de-1b-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeTx1Type({
  id: "G1-836", slug: "making-friends-and-solving-conflicts",
  i18n: { en: { title: "Making Friends and Solving Conflicts", instruction: "Read the box. Circle what helps or hurts a friendship." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G1-836"));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G1-836'));
