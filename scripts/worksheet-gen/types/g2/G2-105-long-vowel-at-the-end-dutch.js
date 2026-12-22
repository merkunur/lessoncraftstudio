/** G2-105: Oma, auto, nu en zee: een lange klank achteraan (Batch nl-lit-2, Daily Teaching System, 2026-12-22; Dutch only). nl-lit-2-new.js mode 'eind'. */
'use strict';
const { makeType } = require('../_shared/nl-lit-2-new.js');
module.exports = makeType({
  id: 'G2-105', slug: 'long-vowel-at-the-end-dutch', mode: 'eind',
  i18n: { en: { title: "Oma, Auto, Nu, Zee: a Long Vowel at the End (Dutch)", instruction: "Write one a, o or u at the end of a word, but ee in zee." }, nl: { title: "Oma, auto, nu en zee: een lange klank achteraan", instruction: "Maak het woord af. Doe daarna het dictee." } },
  skillSentence: { nl: { full: "Aan het eind van een woord schrijf je één a, o of u: oma, auto, nu. Alleen ee blijft ee: zee. Het kind kiest, maakt af en schrijft de woorden.", short: "Een lange klank aan het eind van een woord goed schrijven." } },
});
