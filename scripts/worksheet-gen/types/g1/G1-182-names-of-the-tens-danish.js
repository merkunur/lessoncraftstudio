/** G1-182: Halvtreds, tres, halvfjerds, firs, halvfems (batch da-math-k1, Daily Teaching System, 2026-12-28; Danish 1. klasse). Pages: types/_shared/native/_da-math-k1-tal.js */
'use strict';
const { makeType } = require('../_shared/native/_da-math-k1-tal.js');

module.exports = makeType({
  id: 'G1-182', slug: 'names-of-the-tens-danish', exerciseType: 'number-words',
  i18n: { en: { title: 'Danish names of the tens: halvtreds, tres, halvfjerds', instruction: 'Match the bundles of ten, the number and its Danish name.' }, da: { title: 'Halvtreds, tres, halvfjerds, firs, halvfems', instruction: 'Tæl bundterne, og find tallene fra 10 til 50.' } },
  goal: 'Kende navnene på de hele tiere og skrive dem med tal.',
});
