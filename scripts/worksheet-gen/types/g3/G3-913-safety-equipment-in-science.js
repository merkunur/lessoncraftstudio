/** G3-913 — Safety Equipment in Science (English Texas batch TX3, Daily Teaching System, 2026-12-15; SCI.3.1.C; unit g3-forces-and-motion; American English only). curr-en-tx3.js, bank data/curr-en/tx3-g3.js. */
'use strict';
const { makeTx3Type } = require('../_shared/curr-en-tx3.js');
module.exports = makeTx3Type({
  id: "G3-913", slug: "safety-equipment-in-science",
  i18n: { en: { title: "Safety Equipment in Science", instruction: "Choose the safety equipment for each job." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-913"));
