/** G1-869 — Listen for Evidence About Materials (English Texas batch TX3, Daily Teaching System, 2026-12-15; SCI.1.3.C; unit g1-materials-and-rafts; American English only). curr-en-tx3.js, bank data/curr-en/tx3-g1.js. */
'use strict';
const { makeTx3Type } = require('../_shared/curr-en-tx3.js');
module.exports = makeTx3Type({
  id: "G1-869", slug: "listen-for-evidence-about-materials",
  i18n: { en: { title: "Listen for Evidence About Materials", instruction: "Read what each friend says. Check the evidence." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G1-869"));
