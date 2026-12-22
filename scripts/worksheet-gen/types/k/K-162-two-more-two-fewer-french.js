/** K-162 — Deux de plus, deux de moins, et des assiettes pareilles (Batch fr-math-gaps, Daily Teaching System, 2026-12-22; French only, grande section). Page: fr-math-gaps-gs.js, mode 'ecart'. */
'use strict';
const { makeType } = require('../_shared/fr-math-gaps-kit.js');
module.exports = makeType({
  id: 'K-162', slug: 'two-more-two-fewer-french', gradeBand: 'K', exerciseType: 'comparing-groups',
  i18n: { en: { title: "Two More, Two Fewer, Equal Plates (French)", instruction: "Draw what is needed, then count the biscuits." }, fr: { title: "Deux de plus, deux de moins, et des assiettes pareilles", instruction: "Dessine ce qu’il faut, puis compte les biscuits." } },
  skillSentence: { fr: { full: "Léa a deux billes de plus que Pierre : combien en a-t-elle ? L’enfant de grande section trouve la quantité, puis le tout quand les assiettes sont pareilles.", short: "Trouver une quantité grâce à un écart." } },
}, require('../_shared/fr-math-gaps-gs.js').PAGES['K-162']);
