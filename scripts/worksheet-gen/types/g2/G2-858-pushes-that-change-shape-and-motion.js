/** G2-858 — Pushes That Change Shape and Motion (English Texas batch TX3, Daily Teaching System, 2026-12-15; SCI.2.7.A, SCI.2.7.B; unit g2-forces-and-sound; American English only). curr-en-tx3.js, bank data/curr-en/tx3-g2.js. */
'use strict';
const { makeTx3Type } = require('../_shared/curr-en-tx3.js');
module.exports = makeTx3Type({
  id: "G2-858", slug: "pushes-that-change-shape-and-motion",
  i18n: { en: { title: "Pushes That Change Shape and Motion", instruction: "Check what each push or collision does." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G2-858"));
