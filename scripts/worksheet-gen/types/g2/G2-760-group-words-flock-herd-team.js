/** G2-760 — Group Words: a Flock, a Herd, a Team (Collective Nouns) (English C3 batch T3, Daily Teaching System, 2026-12-14; line 1 L.2.1.a; unit g2-sentences-and-grammar; American English only). curr-en-t3.js mode 'collective'. */
'use strict';
const { makeCurrEnT3Type } = require('../_shared/curr-en-t3.js');
module.exports = makeCurrEnT3Type({
  id: "G2-760", slug: "group-words-flock-herd-team", mode: "collective", exerciseType: "word-classes",
  i18n: { en: { title: "Group Words: a Flock, a Herd, a Team (Collective Nouns)", instruction: "Read each sentence. Circle the group word that fits. Then write your own sentence with a group word." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G2-760'));
