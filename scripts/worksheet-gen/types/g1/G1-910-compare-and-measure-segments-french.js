/** G1-910 — Comparer et mesurer des segments (Batch fr-math-gaps, Daily Teaching System, 2026-12-22; French only, CP). Page: fr-math-gaps-cp.js, mode 'segments'. */
'use strict';
const { makeType } = require('../_shared/fr-math-gaps-kit.js');
module.exports = makeType({
  id: 'G1-910', slug: 'compare-and-measure-segments-french', gradeBand: 'G1', exerciseType: 'measurement',
  i18n: { en: { title: "Comparing and Measuring Line Segments (French)", instruction: "Measure the segments with your ruler." }, fr: { title: "Comparer et mesurer des segments", instruction: "Mesure les segments avec ta règle." } },
  skillSentence: { fr: { full: "Lequel de ces deux segments est le plus long ? L’élève de CP les compare avec une bande de papier, puis les mesure avec la règle graduée, à partir du zéro.", short: "Comparer et mesurer des segments." } },
}, require('../_shared/fr-math-gaps-cp.js').PAGES['G1-910']);
