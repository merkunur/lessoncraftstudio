/** G2-153 — Le rang : les nombres ordinaux jusqu’à cent (Batch fr-math-gaps, Daily Teaching System, 2026-12-22; French only, CE1). Page: fr-math-gaps-ce1.js, mode 'ordinaux'. */
'use strict';
const { makeType } = require('../_shared/fr-math-gaps-kit.js');
module.exports = makeType({
  id: 'G2-153', slug: 'ordinal-numbers-to-100-french', gradeBand: 'G2', exerciseType: 'ordinal-numbers',
  i18n: { en: { title: "Ordinal Numbers up to 100th (French)", instruction: "Find a sign or a letter further on in the pattern." }, fr: { title: "Le rang : les nombres ordinaux jusqu’à cent", instruction: "Trouve un signe ou une lettre plus loin dans la suite." } },
  skillSentence: { fr: { full: "Combien de coureurs sont devant le quarante-huitième ? L’élève de CE1 lit et écrit les nombres ordinaux jusqu’à cent et trouve un signe plus loin dans une suite.", short: "Employer les nombres ordinaux jusqu’à cent." } },
}, require('../_shared/fr-math-gaps-ce1.js').PAGES['G2-153']);
