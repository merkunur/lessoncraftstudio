/** K-880 — Our Class Thank-You Note (English Texas batch TX6, pre-K, Daily Teaching System, 2026-12-15; PK4.IV.B.1, PK4.IV.B.2; unit p-theme-thanksgiving; American English only). curr-en-tx6.js, mode classnote, bank data/curr-en/tx6.js. */
'use strict';
const { makeTx6Type } = require('../_shared/curr-en-tx6.js');
// German page (Batch DE-KITA, 2026-12-16): the English build unchanged; German texts in data/kita/kita-de-german.js
const { germanKita } = require('../_shared/kita-de-german.js');
module.exports = germanKita(makeTx6Type({
  id: "K-880", slug: "our-class-thank-you-note", mode: "classnote", exerciseType: "picture-writing",
  i18n: { en: { title: "Our Class Thank-You Note", instruction: "We write a thank-you note together. Draw your idea for it." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-880"));
