/** G1-907 — Enlever un petit nombre à des dizaines : 50 − 6 (Batch fr-math-gaps, Daily Teaching System, 2026-12-22; French only, CP). Page: fr-math-gaps-cp.js, mode 'dizmoins'. */
'use strict';
const { makeType } = require('../_shared/fr-math-gaps-kit.js');
module.exports = makeType({
  id: 'G1-907', slug: 'subtract-from-tens-french', gradeBand: 'G1', exerciseType: 'mental-math',
  i18n: { en: { title: "Tens Minus a Small Number: 50 − 6 (French)", instruction: "Calculate in your head: 60 − 4, 80 − 7." }, fr: { title: "Enlever un petit nombre à des dizaines : 50 − 6", instruction: "Calcule de tête : 60 − 4, 80 − 7." } },
  skillSentence: { fr: { full: "Dans 50 − 6, on casse une dizaine : 40 et 10, puis 40 et 4. L’élève de CP barre sur le dessin, calcule de tête et cherche le nombre qui manque.", short: "Soustraire un petit nombre à des dizaines." } },
}, require('../_shared/fr-math-gaps-cp.js').PAGES['G1-907']);
