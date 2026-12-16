/** K-891 — Our Two Flags (English Texas batch TX6, pre-K, Daily Teaching System, 2026-12-15; PK4.VII.D.1; unit p-theme-school; Texas classes only; American English only). curr-en-tx6.js, mode flags, bank data/curr-en/tx6.js. */
'use strict';
const { makeTx6Type } = require('../_shared/curr-en-tx6.js');
module.exports = makeTx6Type({
  id: "K-891", slug: "our-two-flags", mode: "flags", exerciseType: "visual-discrimination",
  i18n: { en: { title: "Our Two Flags", instruction: "Listen. Circle the flag your teacher names." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-891"));
