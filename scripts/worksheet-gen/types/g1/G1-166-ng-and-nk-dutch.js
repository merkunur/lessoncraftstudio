/** G1-166: Ring of bank? Woorden met ng en nk (Batch nl-lit-1, Daily Teaching System, 2026-12-22; Dutch only). nl-lit-1-new.js mode 'ngnk'. */
'use strict';
const { makeType } = require('../_shared/nl-lit-1-new.js');
module.exports = makeType({
  id: 'G1-166', slug: 'ng-and-nk-dutch', mode: 'ngnk', exerciseType: 'spelling-rules',
  i18n: { en: { title: "Words with Ng and Nk (Dutch)", instruction: "Listen: ng or nk? Write the word." }, nl: { title: "Ring of bank? Woorden met ng en nk", instruction: "Luister: ng of nk? Schrijf het woord." } },
  skillSentence: { nl: { full: "Ring of bank? Het kind hoort het verschil tussen ng en nk, maakt woorden af en schrijft ze daarna helemaal zelf, ook in een zin.", short: "Woorden met ng en nk horen en schrijven." } },
});
