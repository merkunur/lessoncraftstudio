/** G3-115: Cent of cola? De c klinkt als s of k (Batch nl-lit-3, Daily Teaching System, 2026-12-22; Dutch only). nl-lit-3-new.js mode 'cwoord'. */
'use strict';
const { makeType } = require('../_shared/nl-lit-3-new.js');
module.exports = makeType({
  id: 'G3-115', slug: 'letter-c-sounds-like-s-or-k-dutch', mode: 'cwoord', exerciseType: 'spelling-rules',
  i18n: { en: { title: "Cent or Cola? The c Sounds Like s or k (Dutch)", instruction: "Look at the letter after the c. Do you hear s or k?" }, nl: { title: "Cent of cola? De c klinkt als s of k", instruction: "Maak de zin af met een woord met c." } },
  skillSentence: { nl: { full: "In cent klinkt de c als s, in cola als k. Het kind kijkt naar de letter erna, vindt de regel en schrijft woorden als citroen, clown en circus.", short: "Weten wanneer de c klinkt als s en wanneer als k." } },
});
