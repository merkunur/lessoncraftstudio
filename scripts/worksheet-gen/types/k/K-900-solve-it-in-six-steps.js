/** K-900 — Solve It in Six Steps (English Texas batch TX7b, Daily Teaching System, 2026-12-16; SS.K.15.B, SS.1.18.B, SS.2.17.B; unit k-our-country-being-fair; g1-rules-and-good-citizens (level 2); g2-our-class-and-community (level 3); American English only). curr-en-tx7b.js, bank data/curr-en/tx7b.js. */
'use strict';
const { makeTx7bType } = require('../_shared/curr-en-tx7b.js');
// German page (Batch DE-SU-A, 2026-12-16): the English build unchanged; German texts in data/sach/su-de-k-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeTx7bType({
  id: "K-900", slug: "solve-it-in-six-steps", exerciseType: "story-sequencing",
  i18n: { en: { title: "Solve It in Six Steps", instruction: "Circle the problem. Then number the six steps." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-900"));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-900'));
