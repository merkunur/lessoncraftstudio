/** G1-056 — s, c, g : je regarde les lettres d’à côté (Batch fr-lit-1, Daily Teaching System, 2026-12-21; French only). fr-lit-1-pages.js mode 'lettres'. */
'use strict';
const { makePageType } = require('../_shared/fr-lit-1-pages.js');
module.exports = makePageType({
  id: 'G1-056', slug: 'letters-next-door-french-c-g-s', mode: 'lettres', exerciseType: 'spelling-rules', short: "s, c, g et les lettres d’à côté",
  i18n: { en: { title: "French s, c, g: Look at the Letters Next Door", instruction: "Look at the letter next door, then read." }, fr: { title: "s, c, g : je regarde les lettres d’à côté", instruction: "Regarde les lettres autour de « g » et « s », puis lis." } },
  skillSentence: { fr: { full: "Le c de canard ou de citron, le g de gare ou de girafe, le s de rose ou de tasse : l’enfant regarde la lettre d’à côté et sait comment lire.", short: "Lire c, g et s selon la lettre d’à côté." } },
});
