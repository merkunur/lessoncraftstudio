/** G3-062 — Homophones : {UNIT} (Batch fr-lit-3, Daily Teaching System, 2026-12-22; French only). fr-lit-3-types.js mode 'homophones'. */
'use strict';
const { makePageType } = require('../_shared/fr-lit-3-types.js');
module.exports = makePageType({
  id: 'G3-062', slug: 'homophones-french-grade-3', mode: 'homophones', exerciseType: 'spelling-rules', short: "homophones",
  i18n: { en: { title: "French Homophones: {UNIT}", instruction: "Find the test word and write the right word." }, fr: { title: "Homophones : {UNIT}", instruction: "Trouve le mot témoin et écris le bon mot." } },
  skillSentence: { fr: { full: "Je peux dire « avait », donc j’écris « a » : l’enfant essaie un mot témoin, choisit le bon petit mot, puis complète un texte où ils sont mélangés.", short: "Choisir le bon homophone avec un mot témoin." } },
});
