/** K-754 — Soft and Noisy Things at School (English C3 batch T2, Daily Teaching System, 2026-12-14; line 2 L.K.5.c; unit k-sorting-words-telling-stories; American English only). curr-en-t2.js mode 'real:k'. */
'use strict';
const { makeCurrEnT2Type } = require('../_shared/curr-en-t2.js');
module.exports = makeCurrEnT2Type({
  id: "K-754", slug: "soft-and-noisy-things-at-school", mode: "real:k", exerciseType: "picture-vocabulary",
  i18n: { en: { title: "Soft and Noisy Things at School", instruction: "Circle every soft thing. Circle every noisy thing. Then draw something soft or noisy in our classroom." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'K-754'));
