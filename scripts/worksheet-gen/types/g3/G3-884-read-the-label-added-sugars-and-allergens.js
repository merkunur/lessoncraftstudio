/** G3-884 — Read the Label: Added Sugars and Allergens (English Texas batch TX1, Daily Teaching System, 2026-12-15; HE.3.6.C, HE.3.8.A; unit g3-healthy-body-healthy-choices; American English only). curr-en-tx1.js, bank data/curr-en/tx1-g3.js. */
'use strict';
const { makeTx1Type } = require('../_shared/curr-en-tx1.js');
module.exports = makeTx1Type({
  id: "G3-884", slug: "read-the-label-added-sugars-and-allergens",
  i18n: { en: { title: "Read the Label: Added Sugars and Allergens", instruction: "Read the box and the label. Answer the two questions." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-884"));
