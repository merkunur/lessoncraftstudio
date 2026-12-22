/** G3-053 — Le renard, il, l’animal, le rusé : qui est-ce ? (Batch fr-lit-3, Daily Teaching System, 2026-12-22; French only). fr-lit-3-types.js mode 'chaine'. */
'use strict';
const { makePageType } = require('../_shared/fr-lit-3-types.js');
module.exports = makePageType({
  id: 'G3-053', slug: 'chain-of-reference-french', mode: 'chaine', exerciseType: 'reading-comprehension', short: "la chaîne des reprises",
  i18n: { en: { title: "Who Is It? Chains of Reference in French Stories", instruction: "Say who each underlined word stands for." }, fr: { title: "Le renard, il, l’animal, le rusé : qui est-ce ?", instruction: "Dis de qui parle chaque mot souligné." } },
  skillSentence: { fr: { full: "Un même personnage s’appelle le renard, il, l’animal, le rusé : l’enfant suit la chaîne des mots dans une petite histoire et dit toujours de qui l’on parle.", short: "Trouver tous les mots qui désignent un personnage." } },
});
