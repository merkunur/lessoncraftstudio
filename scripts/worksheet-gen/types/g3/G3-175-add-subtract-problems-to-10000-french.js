/** G3-175 — Problèmes : ajouter ou soustraire de grands nombres (Batch fr-math-gaps, Daily Teaching System, 2026-12-22; French only, CE2). Page: fr-math-gaps-ce2.js, mode 'additifs'. */
'use strict';
const { makeType } = require('../_shared/fr-math-gaps-kit.js');
module.exports = makeType({
  id: 'G3-175', slug: 'add-subtract-problems-to-10000-french', gradeBand: 'G3', exerciseType: 'word-problems',
  i18n: { en: { title: "Word Problems: Add or Subtract Big Numbers (French)", instruction: "Draw a model, then answer." }, fr: { title: "Problèmes : ajouter ou soustraire de grands nombres", instruction: "Fais un schéma, puis réponds." } },
  skillSentence: { fr: { full: "Des visiteurs, des habitants, des kilogrammes de pommes : l’élève de CE2 lit un problème, s’aide d’un schéma en barres et choisit entre + et −.", short: "Résoudre un problème additif avec un schéma." } },
}, require('../_shared/fr-math-gaps-ce2.js').PAGES['G3-175']);
