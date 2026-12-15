/** G1-785 — Cozy, Noisy, Hot: Words at Home (English C3 batch T2, Daily Teaching System, 2026-12-14; line 22 L.1.5.c; unit g1-word-meanings-and-word-parts; American English only). curr-en-t2.js mode 'real:g1'. */
'use strict';
const { makeCurrEnT2Type } = require('../_shared/curr-en-t2.js');
module.exports = makeCurrEnT2Type({
  id: "G1-785", slug: "cozy-noisy-hot-words-at-home", mode: "real:g1", exerciseType: "picture-vocabulary",
  i18n: { en: { title: "Cozy, Noisy, Hot: Words at Home", instruction: "Circle every picture each word fits. Then write places in your own home." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G1-785'));
