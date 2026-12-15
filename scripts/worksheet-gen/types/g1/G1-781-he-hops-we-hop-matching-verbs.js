/** G1-781 — He Hops, We Hop: Matching Action Words (English C3 batch T2, Daily Teaching System, 2026-12-14; line 18 L.1.1.c; unit g1-words-and-how-they-work; American English only). curr-en-t2.js mode 'agree'. */
'use strict';
const { makeCurrEnT2Type } = require('../_shared/curr-en-t2.js');
module.exports = makeCurrEnT2Type({
  id: "G1-781", slug: "he-hops-we-hop-matching-verbs", mode: "agree", exerciseType: "sentence-building",
  i18n: { en: { title: "He Hops, We Hop: Matching Action Words", instruction: "Circle the action word that matches: he hops, we hop." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G1-781'));
