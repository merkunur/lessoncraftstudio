/** G2-761 — Myself, Ourselves: Reflexive Pronouns (English C3 batch T3, Daily Teaching System, 2026-12-14; line 2 L.2.1.c; unit g2-sentences-and-grammar; American English only). curr-en-t3.js mode 'reflexive'. */
'use strict';
const { makeCurrEnT3Type } = require('../_shared/curr-en-t3.js');
module.exports = makeCurrEnT3Type({
  id: "G2-761", slug: "myself-ourselves-reflexive-pronouns", mode: "reflexive", exerciseType: "word-classes",
  i18n: { en: { title: "Myself, Ourselves: Reflexive Pronouns", instruction: "Read each sentence. Who is it about? Circle the word that fits: watch for himself and herself, ourselves and themselves." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G2-761'));
