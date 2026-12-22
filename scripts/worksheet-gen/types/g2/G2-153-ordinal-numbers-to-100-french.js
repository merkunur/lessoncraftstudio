/** G2-153 — Le 48e, le 60e, le 100e : les nombres ordinaux (Batch fr-math-gaps, Daily Teaching System, 2026-12-22; French only, CE1). Page: fr-math-gaps-ce1.js, mode 'ordinaux'. */
'use strict';
const { makeType } = require('../_shared/fr-math-gaps-kit.js');
module.exports = makeType({
  id: 'G2-153', slug: 'ordinal-numbers-to-100-french', gradeBand: 'G2', exerciseType: 'ordinal-numbers',
  i18n: { en: { title: "Ordinal Numbers up to 100th (French)", instruction: "Find the 22nd sign or the 40th letter of a pattern." }, fr: { title: "Le 48e, le 60e, le 100e : les nombres ordinaux", instruction: "Trouve le 22e signe ou la 40e lettre d’une suite." } },
  skillSentence: { fr: { full: "Le 48e coureur a 47 coureurs devant lui : l’élève de CE1 lit et écrit les nombres ordinaux jusqu’à 100e et trouve un rang éloigné dans une suite.", short: "Employer les nombres ordinaux jusqu’à cent." } },
}, require('../_shared/fr-math-gaps-ce1.js').PAGES['G2-153']);
