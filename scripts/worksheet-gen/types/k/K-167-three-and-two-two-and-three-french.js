/** K-167 — Trois et deux, deux et trois : c’est pareil (Batch fr-math-gaps, Daily Teaching System, 2026-12-22; French only, grande section). Page: fr-math-gaps-gs.js, mode 'retourne'. */
'use strict';
const { makeType } = require('../_shared/fr-math-gaps-kit.js');
module.exports = makeType({
  id: 'K-167', slug: 'three-and-two-two-and-three-french', gradeBand: 'K', exerciseType: 'number-bonds',
  i18n: { en: { title: "Three and Two, Two and Three (French)", instruction: "Write the two parts, then turn the bar round." }, fr: { title: "Trois et deux, deux et trois : c’est pareil", instruction: "Écris les deux parties, puis retourne la barre." } },
  skillSentence: { fr: { full: "Trois rouges et deux bleus, on retourne la barre : deux bleus et trois rouges. L’enfant de grande section voit que l’ordre ne change pas le tout.", short: "Voir que l’ordre des parties ne compte pas." } },
}, require('../_shared/fr-math-gaps-gs.js').PAGES['K-167']);
