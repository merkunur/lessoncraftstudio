/** K-162 — De plus, de moins, en tout : billes et biscuits (Batch fr-math-gaps, Daily Teaching System, 2026-12-22; French only, grande section). Page: fr-math-gaps-gs.js, mode 'ecart'. */
'use strict';
const { makeType } = require('../_shared/fr-math-gaps-kit.js');
module.exports = makeType({
  id: 'K-162', slug: 'two-more-two-fewer-french', gradeBand: 'K', exerciseType: 'comparing-groups',
  i18n: { en: { title: "More, Fewer, How Many in All? (French)", instruction: "Draw the marbles, then count the biscuits." }, fr: { title: "De plus, de moins, en tout : billes et biscuits", instruction: "Dessine les billes, puis compte les biscuits." } },
  skillSentence: { fr: { full: "Léa a deux billes de plus que Pierre : combien en a-t-elle ? L’enfant de grande section dessine les billes, puis compte tous les biscuits des assiettes.", short: "Trouver une quantité grâce à un écart." } },
}, require('../_shared/fr-math-gaps-gs.js').PAGES['K-162']);
