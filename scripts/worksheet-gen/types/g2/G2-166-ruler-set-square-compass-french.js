/** G2-166 — Tracer avec la règle, l’équerre et le compas (Batch fr-math-gaps, Daily Teaching System, 2026-12-22; French only, CE1). Page: fr-math-gaps-ce1.js, mode 'construire'. */
'use strict';
const { makeType } = require('../_shared/fr-math-gaps-kit.js');
module.exports = makeType({
  id: 'G2-166', slug: 'ruler-set-square-compass-french', gradeBand: 'G2', exerciseType: 'geometry',
  i18n: { en: { title: "Drawing with Ruler, Set Square and Compass (French)", instruction: "Draw the shapes asked for." }, fr: { title: "Tracer avec la règle, l’équerre et le compas", instruction: "Trace les figures demandées." } },
  skillSentence: { fr: { full: "Un rectangle de 6 cm sur 4 cm, un cercle de 3 cm de rayon : l’élève de CE1 trace avec la règle, l’équerre et le compas et code les angles droits.", short: "Construire des figures avec les instruments." } },
}, require('../_shared/fr-math-gaps-ce1.js').PAGES['G2-166']);
