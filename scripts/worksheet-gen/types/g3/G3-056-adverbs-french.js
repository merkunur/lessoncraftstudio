/** G3-056 — L’adverbe : lentement, souvent, ici (Batch fr-lit-3, Daily Teaching System, 2026-12-22; French only). fr-lit-3-types.js mode 'adverbe'. */
'use strict';
const { makePageType } = require('../_shared/fr-lit-3-types.js');
module.exports = makePageType({
  id: 'G3-056', slug: 'adverbs-french', mode: 'adverbe', exerciseType: 'word-classes', short: "l’adverbe",
  i18n: { en: { title: "French Adverbs: lentement, souvent, ici", instruction: "Make adverbs that end in -ment." }, fr: { title: "L’adverbe : lentement, souvent, ici", instruction: "Forme les adverbes en -ment." } },
  skillSentence: { fr: { full: "Comment, quand, où ? L’enfant trouve l’adverbe, vérifie qu’il ne change jamais, forme lentement à partir de lente et choisit entre l’adjectif et l’adverbe.", short: "Reconnaître un adverbe et former les adverbes en -ment." } },
});
