/** G2-859 — Quiet and Loud Sounds (English Texas batch TX3, Daily Teaching System, 2026-12-15; SCI.2.8.B; unit g2-forces-and-sound; American English only). curr-en-tx3.js, bank data/curr-en/tx3-g2.js. */
'use strict';
const { makeTx3Type } = require('../_shared/curr-en-tx3.js');
module.exports = makeTx3Type({
  id: "G2-859", slug: "quiet-and-loud-sounds",
  i18n: { en: { title: "Quiet and Loud Sounds", instruction: "Circle quiet or loud for each sound." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G2-859"));
