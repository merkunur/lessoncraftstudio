/** G3-245: Lommeregneren: gæt, tast og tjek (batch da-math-23, Daily Teaching System, 2026-12-28; Danish 3. klasse). Pages: types/_shared/native/_da-math-23-regn2.js */
'use strict';
const { makeType } = require('../_shared/native/_da-math-23-kit.js');
const { PAGES } = require('../_shared/native/_da-math-23-regn2.js');

module.exports = makeType({
  id: 'G3-245', slug: 'use-a-calculator-danish', gradeBand: 'G3', exerciseType: 'mental-math', age: '8-10',
  i18n: { en: { title: 'Use a Calculator: Guess, Key In, Check', instruction: 'Guess first, key it in, and check the answer.' }, da: { title: 'Lommeregneren: gæt, tast og tjek', instruction: 'Kend tasterne. Gæt først, og tast så.' } },
  skillSentence: { da: { full: 'Bruge en lommeregner og tjekke svaret med et overslag.', short: 'Bruge en lommeregner og tjekke svaret med et overslag.' } },
}, PAGES['G3-245']);
