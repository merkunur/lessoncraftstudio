/** G2-160 — Mètre, centimètre, kilomètre : m, cm, km (Batch fr-math-gaps, Daily Teaching System, 2026-12-22; French only, CE1). Page: fr-math-gaps-ce1.js, mode 'longueurs'. */
'use strict';
const { makeType } = require('../_shared/fr-math-gaps-kit.js');
module.exports = makeType({
  id: 'G2-160', slug: 'metre-centimetre-kilometre-french', gradeBand: 'G2', exerciseType: 'measurement',
  i18n: { en: { title: "Metre, Centimetre, Kilometre (French)", instruction: "Write a length with one or two units." }, fr: { title: "Mètre, centimètre, kilomètre : m, cm, km", instruction: "Écris une longueur avec une ou deux unités." } },
  skillSentence: { fr: { full: "1 m 46 cm ou 146 cm ? 2 km ou 2 000 m ? L’élève de CE1 choisit l’unité, passe d’une écriture à l’autre sans tableau et compare des longueurs.", short: "Employer les unités m, cm et km." } },
}, require('../_shared/fr-math-gaps-ce1.js').PAGES['G2-160']);
