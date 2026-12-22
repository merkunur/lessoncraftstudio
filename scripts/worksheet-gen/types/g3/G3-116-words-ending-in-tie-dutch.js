/** G3-116: Politie en vakantie: woorden op tie (Batch nl-lit-3, Daily Teaching System, 2026-12-22; Dutch only). nl-lit-3-new.js mode 'tie'. */
'use strict';
const { makeType } = require('../_shared/nl-lit-3-new.js');
module.exports = makeType({
  id: 'G3-116', slug: 'words-ending-in-tie-dutch', mode: 'tie', exerciseType: 'spelling-rules',
  i18n: { en: { title: "Politie and Vakantie: Words Ending in -tie (Dutch)", instruction: "You hear tsie or sie and you write tie. Finish the word." }, nl: { title: "Politie en vakantie: woorden op tie", instruction: "Maak de zin af met een woord op tie. Doe daarna het dictee." } },
  skillSentence: { nl: { full: "Je hoort tsie of sie, maar je schrijft tie. Het kind schrijft woorden als politie, vakantie en traktatie en onthoudt wat er bij spinazie anders is.", short: "Woorden op tie goed schrijven." } },
});
