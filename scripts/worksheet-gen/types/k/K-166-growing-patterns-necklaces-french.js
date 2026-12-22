/** K-166 — Des colliers à continuer et à inventer (Batch fr-math-gaps, Daily Teaching System, 2026-12-22; French only, grande section). Page: fr-math-gaps-gs.js, mode 'motifs'. */
'use strict';
const { makeType } = require('../_shared/fr-math-gaps-kit.js');
module.exports = makeType({
  id: 'K-166', slug: 'growing-patterns-necklaces-french', gradeBand: 'K', exerciseType: 'patterns',
  i18n: { en: { title: "Necklace Patterns: Repeat, Grow, Invent (French)", instruction: "Find the rule and the bead that does not fit." }, fr: { title: "Des colliers à continuer et à inventer", instruction: "Trouve la règle et la perle qui ne va pas." } },
  skillSentence: { fr: { full: "Rouge, bleu, rouge, rouge, bleu, bleu… L’enfant de grande section continue un motif répété ou qui grandit, trouve l’intrus et invente son propre collier.", short: "Continuer et inventer des motifs." } },
}, require('../_shared/fr-math-gaps-gs.js').PAGES['K-166']);
