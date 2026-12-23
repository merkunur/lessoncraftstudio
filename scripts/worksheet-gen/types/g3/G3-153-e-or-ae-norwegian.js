/** G3-153: Norwegian Spelling: e or æ before r (Batch no-lit-3, Daily Teaching System, 2026-12-22; Norwegian 3. trinn, the lesson no3-nor-rettskriving#3). types/_shared/no-lit-3-new.js */
'use strict';
const { makeType } = require('../_shared/no-lit-3-new.js');

module.exports = makeType({
  id: 'G3-153', slug: 'e-or-ae-norwegian', exerciseType: 'spelling-rules',
  i18n: { en: { title: "Norwegian Spelling: e or æ before r", instruction: "Which letter is missing? Circle it." }, no: { title: "E eller æ? Ord med æ-lyd", instruction: "Hvilken bokstav mangler? Sett ring." } },
  skillSentence: { no: { full: "Eleven skriver vanlige ord med lyden æ riktig, sorterer dem etter e og æ og retter feil i en kort lapp med de ordene vi bruker oftest.", short: "Huske når lyden æ skrives med e." } },
});
