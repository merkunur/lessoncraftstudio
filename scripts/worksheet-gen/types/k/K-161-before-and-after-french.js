/** K-161 — Avant, après : combien de plus, combien de moins ? (Batch fr-math-gaps, Daily Teaching System, 2026-12-22; French only, grande section). Page: fr-math-gaps-gs.js, mode 'avant'. */
'use strict';
const { makeType } = require('../_shared/fr-math-gaps-kit.js');
module.exports = makeType({
  id: 'K-161', slug: 'before-and-after-french', gradeBand: 'K', exerciseType: 'picture-arithmetic',
  i18n: { en: { title: "Before and After: What Changed? (French)", instruction: "How many objects were added or taken away?" }, fr: { title: "Avant, après : combien de plus, combien de moins ?", instruction: "Combien d’objets ont été ajoutés ou enlevés ?" } },
  skillSentence: { fr: { full: "Avant, il y avait 4 billes, après, il y en a 7 : l’enfant de grande section compare les deux images et trouve combien d’objets ont été ajoutés ou enlevés.", short: "Trouver combien on a ajouté ou enlevé." } },
}, require('../_shared/fr-math-gaps-gs.js').PAGES['K-161']);
