/** G1-062 — Le verbe {UNIT} au présent (Batch fr-lit-1, Daily Teaching System, 2026-12-21; French only). fr-lit-1-pages.js mode 'etre'. */
'use strict';
const { makePageType } = require('../_shared/fr-lit-1-pages.js');
module.exports = makePageType({
  id: 'G1-062', slug: 'etre-and-avoir-present-french', mode: 'etre', exerciseType: 'verb-forms', short: "être et avoir au présent",
  i18n: { en: { title: "The French Verb {UNIT} in the Present Tense", instruction: "Choose the right form, then write it." }, fr: { title: "Le verbe {UNIT} au présent", instruction: "Avec toutes les personnes : écris le verbe." } },
  skillSentence: { fr: { full: "Je suis, tu es, il est ; j’ai, tu as, elle a : l’enfant relie le pronom et le verbe, complète des phrases, puis choisit entre être et avoir.", short: "Écrire être et avoir au présent." } },
});
