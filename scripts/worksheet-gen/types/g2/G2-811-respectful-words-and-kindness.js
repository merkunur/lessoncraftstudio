/** G2-811 — Respectful Words and Kindness (English Texas batch TX1, Daily Teaching System, 2026-12-15; HE.2.3.F, HE.2.4.A; unit g2-safe-choices-caring-friends; American English only). curr-en-tx1.js, bank data/curr-en/tx1-g2.js. */
'use strict';
const { makeTx1Type } = require('../_shared/curr-en-tx1.js');
module.exports = makeTx1Type({
  id: "G2-811", slug: "respectful-words-and-kindness",
  i18n: { en: { title: "Respectful Words and Kindness", instruction: "Read the box. Kind to others or kind to myself? Circle one." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G2-811"));
