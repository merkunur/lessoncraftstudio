/** G1-918 — Tracer un carré, un rectangle et un triangle sur quadrillage (Batch fr-math-gaps, Daily Teaching System, 2026-12-22; French only, CP). Page: fr-math-gaps-cp.js, mode 'tracer'. */
'use strict';
const { makeType } = require('../_shared/fr-math-gaps-kit.js');
module.exports = makeType({
  id: 'G1-918', slug: 'draw-shapes-on-squared-paper-french', gradeBand: 'G1', exerciseType: 'grid-copy',
  i18n: { en: { title: "Drawing Squares, Rectangles and Triangles on a Grid (French)", instruction: "Complete a square, a rectangle, a triangle." }, fr: { title: "Tracer un carré, un rectangle et un triangle sur quadrillage", instruction: "Complète un carré, un rectangle, un triangle." } },
  skillSentence: { fr: { full: "Compter les carreaux, placer les sommets, tracer à la règle : l’élève de CP construit des carrés, des rectangles, des triangles et de petits assemblages.", short: "Tracer des figures sur papier quadrillé." } },
}, require('../_shared/fr-math-gaps-cp.js').PAGES['G1-918']);
