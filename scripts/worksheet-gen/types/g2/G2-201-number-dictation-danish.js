/** G2-201: Taldiktat: hør tallet, skriv tallet (batch da-math-23, Daily Teaching System, 2026-12-28; Danish 2. klasse). Pages: types/_shared/native/_da-math-23-regn2.js */
'use strict';
const { makeType } = require('../_shared/native/_da-math-23-kit.js');
const { PAGES } = require('../_shared/native/_da-math-23-regn2.js');

module.exports = makeType({
  id: 'G2-201', slug: 'number-dictation-danish', gradeBand: 'G2', exerciseType: 'base-ten', age: '7-9',
  i18n: { en: { title: 'Number Dictation in Danish', instruction: 'Hear the number and write it in digits.' }, da: { title: 'Taldiktat: hør tallet, skriv tallet', instruction: 'Hør tallet, og skriv tiere og enere.' } },
  skillSentence: { da: { full: 'Høre et dansk talord og skrive tallet med cifrene rigtigt.', short: 'Høre et dansk talord og skrive tallet med cifrene rigtigt.' } },
}, PAGES['G2-201']);
