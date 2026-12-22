/** K-164 — La bande témoin : comparer sans déplacer les objets (Batch fr-math-gaps, Daily Teaching System, 2026-12-22; French only, grande section). Page: fr-math-gaps-gs.js, mode 'bande'. */
'use strict';
const { makeType } = require('../_shared/fr-math-gaps-kit.js');
module.exports = makeType({
  id: 'K-164', slug: 'compare-with-a-paper-strip-french', gradeBand: 'K', exerciseType: 'measurement',
  i18n: { en: { title: "The Paper Strip: Comparing Lengths (French)", instruction: "Find the longest ribbon with a paper strip." }, fr: { title: "La bande témoin : comparer sans déplacer les objets", instruction: "Trouve le ruban le plus long avec une bande de papier." } },
  skillSentence: { fr: { full: "On ne peut pas mettre la porte à côté du tableau : l’enfant de grande section compare des longueurs avec une bande de papier et en prépare une pareille.", short: "Comparer des longueurs avec une bande." } },
}, require('../_shared/fr-math-gaps-gs.js').PAGES['K-164']);
