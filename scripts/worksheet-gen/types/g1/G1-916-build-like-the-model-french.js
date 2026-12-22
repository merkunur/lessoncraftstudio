/** G1-916 — Construire comme sur le modèle : cubes et solides (Batch fr-math-gaps, Daily Teaching System, 2026-12-22; French only, CP). Page: fr-math-gaps-cp.js, mode 'assemblage'. */
'use strict';
const { makeType } = require('../_shared/fr-math-gaps-kit.js');
module.exports = makeType({
  id: 'G1-916', slug: 'build-like-the-model-french', gradeBand: 'G1', exerciseType: 'geometry',
  i18n: { en: { title: "Building from a Model: Cubes and Solids (French)", instruction: "Build, then count the cubes." }, fr: { title: "Construire comme sur le modèle : cubes et solides", instruction: "Construis, puis compte les cubes." } },
  skillSentence: { fr: { full: "Avec des cubes et des boîtes, l’élève de CP construit ce qu’il voit sur le dessin, compte les cubes cachés et dit quel solide est dessous ou dessus.", short: "Construire un assemblage d’après un modèle." } },
}, require('../_shared/fr-math-gaps-cp.js').PAGES['G1-916']);
