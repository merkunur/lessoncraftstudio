/** G2-800 — How Germs Spread and How Vaccines Help (English Texas batch TX1, Daily Teaching System, 2026-12-15; HE.2.2.D; unit g2-healthy-choices-and-goals; American English only). curr-en-tx1.js, bank data/curr-en/tx1-g2.js. */
'use strict';
const { makeTx1Type } = require('../_shared/curr-en-tx1.js');
// German page (Batch DE-SU-C, 2026-12-17): the English build unchanged; German texts in data/sach/su-de-2c-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeTx1Type({
  id: "G2-800", slug: "how-germs-spread-and-how-vaccines-help",
  i18n: { en: { title: "How Germs Spread and How Vaccines Help", instruction: "Read the box. Does it spread germs or stop germs? Circle one." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G2-800"));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G2-800'));
