/** G3-160: The Same Sentence in Bokmål and Nynorsk (Batch no-lit-3, Daily Teaching System, 2026-12-22; Norwegian 3. trinn, the lesson no3-nor-sprak-i-norge#2). types/_shared/no-lit-3-new.js */
'use strict';
const { makeType } = require('../_shared/no-lit-3-new.js');

module.exports = makeType({
  id: 'G3-160', slug: 'bokmaal-and-nynorsk-sentences', exerciseType: 'sentence-building',
  i18n: { en: { title: "The Same Sentence in Bokmål and Nynorsk", instruction: "Find the word that is different." }, no: { title: "Samme setning på bokmål og nynorsk", instruction: "Finn ordet som er forskjellig." } },
  skillSentence: { no: { full: "Eleven sammenligner setninger på bokmål og nynorsk, finner forskjellene og skriver setninger på nynorsk med ordliste ved siden av.", short: "Se hva som skiller bokmål og nynorsk." } },
});
