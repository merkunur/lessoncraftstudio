/** G3-156: A Comma Before “men” (but) (Batch no-lit-3, Daily Teaching System, 2026-12-22; Norwegian 3. trinn, the lesson no3-nor-tegn#3). types/_shared/no-lit-3-new.js */
'use strict';
const { makeType } = require('../_shared/no-lit-3-new.js');

module.exports = makeType({
  id: 'G3-156', slug: 'comma-before-men-norwegian', exerciseType: 'capitals-punctuation',
  i18n: { en: { title: "A Comma Before “men” (but)", instruction: "Find «men» and put the comma in the right place." }, no: { title: "Komma foran men", instruction: "Finn «men», og sett komma på riktig plass." } },
  skillSentence: { no: { full: "Eleven binder sammen setninger med men, setter alltid komma foran og finner komma som mangler i en kort tekst fra en elev.", short: "Binde to setninger sammen med men." } },
});
