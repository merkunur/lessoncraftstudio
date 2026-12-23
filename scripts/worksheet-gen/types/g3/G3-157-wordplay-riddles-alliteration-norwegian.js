/** G3-157: Norwegian Word Play: Tongue Twisters and Riddles (Batch no-lit-3, Daily Teaching System, 2026-12-22; Norwegian 3. trinn, the lesson no3-nor-ordkunnskap#7). types/_shared/no-lit-3-new.js */
'use strict';
const { makeType } = require('../_shared/no-lit-3-new.js');

module.exports = makeType({
  id: 'G3-157', slug: 'wordplay-riddles-alliteration-norwegian', exerciseType: 'reading-comprehension',
  i18n: { en: { title: "Norwegian Word Play: Tongue Twisters and Riddles", instruction: "Say the tongue twister and answer the riddles." }, no: { title: "Tungekrøll, gåter og bokstavrim", instruction: "Les tungekrøllen, og finn svaret på gåtene." } },
  skillSentence: { no: { full: "Eleven leker med språket i tungekrøll, gåter og bokstavrim og finner ord som har to betydninger, og forklarer hvorfor en vits er morsom.", short: "Lage egne gåter og bokstavrim." } },
});
