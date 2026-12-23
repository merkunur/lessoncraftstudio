/** G3-151: The Four Forms of Norwegian Nouns (Batch no-lit-3, Daily Teaching System, 2026-12-22; Norwegian 3. trinn, the lesson no3-nor-substantiv#2). types/_shared/no-lit-3-new.js */
'use strict';
const { makeType } = require('../_shared/no-lit-3-new.js');

module.exports = makeType({
  id: 'G3-151', slug: 'four-forms-of-the-noun-norwegian', exerciseType: 'singular-plural',
  i18n: { en: { title: "The Four Forms of Norwegian Nouns", instruction: "Write the four forms in the right place." }, no: { title: "Substantivets fire former: en bil, bilen, biler, bilene", instruction: "Skriv de fire formene på riktig plass." } },
  skillSentence: { no: { full: "Eleven bøyer substantiv i entall og flertall, ubestemt og bestemt form, og kjenner igjen de fire formene i en kort tekst.", short: "Bøye ord som bil i entall og flertall." } },
});
