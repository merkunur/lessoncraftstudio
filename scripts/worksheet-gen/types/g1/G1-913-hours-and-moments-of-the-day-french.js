/** G1-913 — Quelle heure est-il quand… ? Les moments de la journée (Batch fr-math-gaps, Daily Teaching System, 2026-12-22; French only, CP). Page: fr-math-gaps-cp.js, mode 'journee'. */
'use strict';
const { makeType } = require('../_shared/fr-math-gaps-kit.js');
module.exports = makeType({
  id: 'G1-913', slug: 'hours-and-moments-of-the-day-french', gradeBand: 'G1', exerciseType: 'telling-time',
  i18n: { en: { title: "What Time Is It When…? Times of Day (French)", instruction: "Choose the time that fits each activity." }, fr: { title: "Quelle heure est-il quand… ? Les moments de la journée", instruction: "Choisis l’heure qui va avec chaque action." } },
  skillSentence: { fr: { full: "À 8 h du matin, on part à l’école, à 8 h du soir, on se couche : l’élève de CP lit l’heure entière et la relie au bon moment de la journée.", short: "Relier une heure à un moment de la journée." } },
}, require('../_shared/fr-math-gaps-cp.js').PAGES['G1-913']);
