/** G1-908 — Problèmes en deux étapes jusqu’à 30 (Batch fr-math-gaps, Daily Teaching System, 2026-12-22; French only, CP). Page: fr-math-gaps-cp.js, mode 'deux'. */
'use strict';
const { makeType } = require('../_shared/fr-math-gaps-kit.js');
module.exports = makeType({
  id: 'G1-908', slug: 'two-step-problems-to-30-french', gradeBand: 'G1', exerciseType: 'word-problems',
  i18n: { en: { title: "Two-Step Word Problems to 30 (French)", instruction: "Make two calculations, then answer." }, fr: { title: "Problèmes en deux étapes jusqu’à 30", instruction: "Fais deux calculs, puis réponds." } },
  skillSentence: { fr: { full: "Il monte 8 personnes, puis il en descend 5 : l’élève de CP lit un court problème, fait deux calculs avec des nombres jusqu’à 30 et complète la réponse.", short: "Résoudre un problème en deux étapes." } },
}, require('../_shared/fr-math-gaps-cp.js').PAGES['G1-908']);
