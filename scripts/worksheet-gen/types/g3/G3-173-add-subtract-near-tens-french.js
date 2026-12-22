/** G3-173 — Ajouter ou soustraire 18, 19, 28, 29, 38, 39 (Batch fr-math-gaps, Daily Teaching System, 2026-12-22; French only, CE2). Page: fr-math-gaps-ce2.js, mode 'strat'. */
'use strict';
const { makeType } = require('../_shared/fr-math-gaps-kit.js');
module.exports = makeType({
  id: 'G3-173', slug: 'add-subtract-near-tens-french', gradeBand: 'G3', exerciseType: 'mental-math',
  i18n: { en: { title: "Adding or Subtracting 18, 19, 28, 29, 38, 39 (French)", instruction: "Subtract, then mix both." }, fr: { title: "Ajouter ou soustraire 18, 19, 28, 29, 38, 39", instruction: "Soustrais, puis mélange les deux." } },
  skillSentence: { fr: { full: "256 + 38, c’est 256 + 40 − 2 : l’élève de CE2 passe par la dizaine la plus proche pour ajouter ou soustraire de tête, sans poser l’opération.", short: "Calculer de tête en passant par la dizaine." } },
}, require('../_shared/fr-math-gaps-ce2.js').PAGES['G3-173']);
