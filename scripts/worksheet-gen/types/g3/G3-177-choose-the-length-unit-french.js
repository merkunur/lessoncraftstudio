/** G3-177 — Quelle unité de longueur ? Quel ordre de grandeur ? (Batch fr-math-gaps, Daily Teaching System, 2026-12-22; French only, CE2). Page: fr-math-gaps-ce2.js, mode 'unites'. */
'use strict';
const { makeType } = require('../_shared/fr-math-gaps-kit.js');
module.exports = makeType({
  id: 'G3-177', slug: 'choose-the-length-unit-french', gradeBand: 'G3', exerciseType: 'measurement',
  i18n: { en: { title: "Which Unit of Length? What Order of Size? (French)", instruction: "Find the likely size." }, fr: { title: "Quelle unité de longueur ? Quel ordre de grandeur ?", instruction: "Trouve l’ordre de grandeur." } },
  skillSentence: { fr: { full: "Une fourmi en millimètres, un fleuve en kilomètres : l’élève de CE2 choisit l’unité, estime des longueurs et repère les mesures impossibles.", short: "Choisir l’unité et estimer une longueur." } },
}, require('../_shared/fr-math-gaps-ce2.js').PAGES['G3-177']);
