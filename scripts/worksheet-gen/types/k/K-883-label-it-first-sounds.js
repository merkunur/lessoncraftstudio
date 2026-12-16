/** K-883 — Label It: First Sounds (English Texas batch TX6, pre-K, Daily Teaching System, 2026-12-15; PK4.IV.C.3; unit p-theme-space; American English only). curr-en-tx6.js, mode labelit, bank data/curr-en/tx6.js. */
'use strict';
const { makeTx6Type } = require('../_shared/curr-en-tx6.js');
module.exports = makeTx6Type({
  id: "K-883", slug: "label-it-first-sounds", mode: "labelit", exerciseType: "beginning-sounds",
  i18n: { en: { title: "Label It: First Sounds", instruction: "Say each word. Write the letter of its first sound." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-883"));
