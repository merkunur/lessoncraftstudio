/** G3-246: Køre or kører? Danish verbs with or without r (Batch da-lit-3, Daily Teaching System, 2026-12-28; Danish 3. klasse, unit da3-dan-udsagnsord, need da-literacy-4). Page: types/_shared/native/_da-lit-3-sider-b.js */
'use strict';
const { makeType } = require('../_shared/native/_da-lit-3-nye.js');

module.exports = makeType({
  id: 'G3-246', slug: 'infinitive-or-present-danish', exerciseType: 'verb-forms',
  i18n: { en: { title: "Køre or kører? Danish verbs with or without r", instruction: "Use the test and choose the word with or without r." }, da: { title: "Køre eller kører? R eller ikke r", instruction: "Brug prøven, og vælg ordet med eller uden r." } },
  skillSentence: { da: { full: "Eleven bruger prøven med hoppe og hopper til at høre, om udsagnsordet skal have r, og skriver det rigtigt i ord som køre og kører.", short: "Skrive udsagnsord på -re med eller uden r." } },
});
