/** G2-146: Sanalliset tehtävät: plus, miinus, kerto vai jako? (batch fi-math-2, Daily Teaching System, 2026-12-24; Finnish only, 2. luokka). Page: native/_fi-math-2-laskut.js, mode 'valitse'. */
'use strict';
const { makeType } = require('../_shared/native/_fi-math-2-kit.js');
module.exports = makeType({
  id: 'G2-146', slug: 'plus-minus-times-or-divide-finnish', gradeBand: 'G2', exerciseType: 'word-problems', age: '7-9',
  i18n: { en: { title: "Plus, Minus, Times or Divide? (Finnish)", instruction: "Choose the sign and write the whole calculation yourself." }, fi: { title: "Sanalliset tehtävät: plus, miinus, kerto vai jako?", instruction: "Valitse merkki ja kirjoita koko lasku itse." } },
  skillSentence: { fi: { full: "Päättää tarinan perusteella, millä laskutoimituksella se ratkeaa.", short: "Päättää tarinan perusteella, millä laskutoimituksella se ratkeaa." } },
}, require('../_shared/native/_fi-math-2-laskut.js').PAGES['G2-146']);
