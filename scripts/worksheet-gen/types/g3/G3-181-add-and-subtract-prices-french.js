/** G3-181 — Additionner et soustraire des prix à virgule (Batch fr-math-gaps, Daily Teaching System, 2026-12-22; French only, CE2). Page: fr-math-gaps-ce2.js, mode 'eurosposes'. */
'use strict';
const { makeType } = require('../_shared/fr-math-gaps-kit.js');
module.exports = makeType({
  id: 'G3-181', slug: 'add-and-subtract-prices-french', gradeBand: 'G3', exerciseType: 'money',
  i18n: { en: { title: "Adding and Subtracting Prices (French)", instruction: "Subtract and give change." }, fr: { title: "Additionner et soustraire des prix à virgule", instruction: "Soustrais et rends la monnaie." } },
  skillSentence: { fr: { full: "La virgule sous la virgule : l’élève de CE2 pose des additions et des soustractions en euros, calcule un total de courses et rend la monnaie.", short: "Poser des additions et soustractions en euros." } },
}, require('../_shared/fr-math-gaps-ce2.js').PAGES['G3-181']);
