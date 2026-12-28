/** G1-181: Enerne først: syvogtredive er 37 (batch da-math-k1, Daily Teaching System, 2026-12-28; Danish 1. klasse). Pages: types/_shared/native/_da-math-k1-tal.js */
'use strict';
const { makeType } = require('../_shared/native/_da-math-k1-tal.js');

module.exports = makeType({
  id: 'G1-181', slug: 'ones-first-number-words-danish', exerciseType: 'number-words',
  i18n: { en: { title: 'Ones first: Danish number words to 99', instruction: 'Read the number word with the ones first and write the number.' }, da: { title: 'Enerne først: syvogtredive er 37', instruction: 'Del ordet i enere og tiere. Tallene er fra 21 til 39.' } },
  goal: 'Læse et talord med enerne først og skrive det rigtige tal.',
});
