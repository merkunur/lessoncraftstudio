/** G3-921 — Combine Materials to Make Things (English Texas batch TX3, Daily Teaching System, 2026-12-15; SCI.3.6.D; unit g3-matter-and-energy; American English only). curr-en-tx3.js, bank data/curr-en/tx3-g3.js. */
'use strict';
const { makeTx3Type } = require('../_shared/curr-en-tx3.js');
module.exports = makeTx3Type({
  id: "G3-921", slug: "combine-materials-to-make-things",
  i18n: { en: { title: "Combine Materials to Make Things", instruction: "Check the material for each part." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-921"));
