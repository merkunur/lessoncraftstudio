/** G1-919 — Le plan de la classe : où est assis chacun ? (Batch fr-math-gaps, Daily Teaching System, 2026-12-22; French only, CP). Page: fr-math-gaps-cp.js, mode 'plan'. */
'use strict';
const { makeType } = require('../_shared/fr-math-gaps-kit.js');
module.exports = makeType({
  id: 'G1-919', slug: 'plan-of-the-classroom-french', gradeBand: 'G1', exerciseType: 'maps',
  i18n: { en: { title: "The Classroom Plan: Who Sits Where? (French)", instruction: "Use the clues to place the pupils." }, fr: { title: "Le plan de la classe : où est assis chacun ?", instruction: "Écoute les indices et place les élèves." } },
  skillSentence: { fr: { full: "Devant, derrière, à gauche, entre : l’élève de CP lit le plan de la classe vue d’en haut, place les prénoms grâce aux indices et trace un chemin.", short: "Lire et compléter le plan de la classe." } },
}, require('../_shared/fr-math-gaps-cp.js').PAGES['G1-919']);
