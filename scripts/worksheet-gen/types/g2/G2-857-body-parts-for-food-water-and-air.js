/** G2-857 — Body Parts for Food, Water, and Air (English Texas batch TX3, Daily Teaching System, 2026-12-15; SCI.2.13.B; unit g2-habitats; American English only). curr-en-tx3.js, bank data/curr-en/tx3-g2.js. */
'use strict';
const { makeTx3Type } = require('../_shared/curr-en-tx3.js');
module.exports = makeTx3Type({
  id: "G2-857", slug: "body-parts-for-food-water-and-air",
  i18n: { en: { title: "Body Parts for Food, Water, and Air", instruction: "Check how each animal’s body part helps it." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G2-857"));
