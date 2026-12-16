/** K-768 — What Is Missing? Remember the Baking Pictures (English C3 batch T4, Daily Teaching System, 2026-12-15; line 1 P-ATL 8; unit p-theme-cooking-baking; American English only). curr-en-t4.js mode 'memory'. */
'use strict';
const { makeCurrEnT4Type } = require('../_shared/curr-en-t4.js');
// German page (Batch DE-KITA, 2026-12-16): the English build unchanged; German texts in data/kita/kita-de-german.js
const { germanKita } = require('../_shared/kita-de-german.js');
module.exports = germanKita(makeCurrEnT4Type({
  id: "K-768", slug: "what-is-missing-remember-the-baking-pictures", mode: "memory", exerciseType: "visual-discrimination",
  i18n: { en: { title: "What Is Missing? Remember the Baking Pictures", instruction: "Look at the four pictures and remember them. Fold the top under. Which picture is gone? Circle it." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'K-768'));
