/** G2-178 — One Sound, Three Spellings: ei, eg, egn (Norwegian) (Batch no-lit-2, Daily Teaching System, 2026-12-22; Norwegian 2. trinn, the lesson no2-nor-stumme#5). types/_shared/no-lit-2-new.js */
'use strict';
const { makeType } = require('../_shared/no-lit-2-new.js');

module.exports = makeType({
  id: 'G2-178', slug: 'ei-sound-ei-eg-egn-norwegian', exerciseType: 'digraphs',
  i18n: { en: { title: "One Sound, Three Spellings: ei, eg, egn (Norwegian)", instruction: "Find ei, eg or egn in each word and sort the words." }, no: { title: "Hei, jeg og regn: ei-lyden på flere måter", instruction: "Finn ei, eg og egn i ordene, og sorter dem." } },
  skillSentence: { no: { full: "Eleven leser og skriver ord der ei-lyden staves på tre måter: ei som i hei og bein, eg som i jeg og meg, og egn som i regn og tegne.", short: "Skrive ei-lyden med ei, eg og egn." } },
});
