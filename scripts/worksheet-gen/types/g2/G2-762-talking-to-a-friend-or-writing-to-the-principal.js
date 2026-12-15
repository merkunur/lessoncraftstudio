/** G2-762 — Talking to a Friend or Writing to the Principal (English C3 batch T3, Daily Teaching System, 2026-12-14; line 3 L.2.3.a; unit g2-opinion-writing-and-letters; American English only). curr-en-t3.js mode 'register'. */
'use strict';
const { makeCurrEnT3Type } = require('../_shared/curr-en-t3.js');
module.exports = makeCurrEnT3Type({
  id: "G2-762", slug: "talking-to-a-friend-or-writing-to-the-principal", mode: "register", exerciseType: "sentence-building",
  i18n: { en: { title: "Talking to a Friend or Writing to the Principal", instruction: "Sort the sentences: to a friend or to the principal. Choose the formal sentences. Then rewrite one sentence in formal English." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G2-762'));
