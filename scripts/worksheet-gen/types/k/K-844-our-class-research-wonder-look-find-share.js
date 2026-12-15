/** K-844 — Our Class Research: Wonder, Look, Find, Share (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.K.12.A, ELAR.K.12.B, ELAR.K.12.E; unit k-reading-to-learn-fact-texts; American English only). curr-en-tx4.js, bank data/curr-en/tx4-k.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "K-844", slug: "our-class-research-wonder-look-find-share", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Our Class Research: Wonder, Look, Find, Share", instruction: "Circle the questions. Then start our research plan." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-844"));
