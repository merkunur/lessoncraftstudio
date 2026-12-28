/** G2-200: To 50-ører er en krone (batch da-math-23, Daily Teaching System, 2026-12-28; Danish 2. klasse). Pages: types/_shared/native/_da-math-23-penge.js */
'use strict';
const { makeType } = require('../_shared/native/_da-math-23-kit.js');
const { PAGES } = require('../_shared/native/_da-math-23-penge.js');

module.exports = makeType({
  id: 'G2-200', slug: 'kroner-and-50-oere-danish', gradeBand: 'G2', exerciseType: 'money', age: '7-9',
  i18n: { en: { title: 'Kroner and 50 Øre: Danish Prices', instruction: 'Read the price and count kroner and øre.' }, da: { title: 'To 50-ører er en krone', instruction: 'To 50-ører er en krone. Hvor mange penge er der?' } },
  skillSentence: { da: { full: 'Læse priser med 50 øre og lægge mønterne sammen.', short: 'Læse priser med 50 øre og lægge mønterne sammen.' } },
}, PAGES['G2-200']);
