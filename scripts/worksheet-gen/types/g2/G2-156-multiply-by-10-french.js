/** G2-156 — Multiplier par 10 : les chiffres glissent (Batch fr-math-gaps, Daily Teaching System, 2026-12-22; French only, CE1). Page: fr-math-gaps-ce1.js, mode 'fois10'. */
'use strict';
const { makeType } = require('../_shared/fr-math-gaps-kit.js');
module.exports = makeType({
  id: 'G2-156', slug: 'multiply-by-10-french', gradeBand: 'G2', exerciseType: 'multiplication-tables',
  i18n: { en: { title: "Multiplying by 10: The Digits Slide (French)", instruction: "Multiply by 10 in your head." }, fr: { title: "Multiplier par 10 : les chiffres glissent", instruction: "Multiplie par 10 de tête." } },
  skillSentence: { fr: { full: "Dans 24 × 10, les 2 dizaines deviennent 2 centaines : l’élève de CE1 fait glisser les chiffres, calcule de tête et résout des problèmes de paquets de 10.", short: "Multiplier un nombre par 10." } },
}, require('../_shared/fr-math-gaps-ce1.js').PAGES['G2-156']);
