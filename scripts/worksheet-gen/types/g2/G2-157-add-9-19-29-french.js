/** G2-157 — Ajouter 9, 19 ou 29, soustraire 9 (Batch fr-math-gaps, Daily Teaching System, 2026-12-22; French only, CE1). Page: fr-math-gaps-ce1.js, mode 'plus19'. */
'use strict';
const { makeType } = require('../_shared/fr-math-gaps-kit.js');
module.exports = makeType({
  id: 'G2-157', slug: 'add-9-19-29-french', gradeBand: 'G2', exerciseType: 'mental-math',
  i18n: { en: { title: "Adding 9, 19, 29 and Subtracting 9 (French)", instruction: "Calculate in your head in two steps." }, fr: { title: "Ajouter 9, 19 ou 29, soustraire 9", instruction: "Calcule de tête en deux étapes." } },
  skillSentence: { fr: { full: "145 + 19, c’est 145 + 20 − 1 : l’élève de CE1 passe par la dizaine la plus proche pour ajouter 9, 19 ou 29 et pour soustraire 9 sans poser l’opération.", short: "Ajouter 9, 19, 29 et soustraire 9 de tête." } },
}, require('../_shared/fr-math-gaps-ce1.js').PAGES['G2-157']);
