/** G2-145: Kertotaulut 1–5 ja 10 sekaisin (batch fi-math-2, Daily Teaching System, 2026-12-24; Finnish only, 2. luokka). Page: native/_fi-math-2-laskut.js, mode 'taulut'. */
'use strict';
const { makeType } = require('../_shared/native/_fi-math-2-kit.js');
module.exports = makeType({
  id: 'G2-145', slug: 'mixed-times-tables-1-to-5-and-10-finnish', gradeBand: 'G2', exerciseType: 'multiplication-tables', age: '7-9',
  i18n: { en: { title: "Times Tables 1 to 5 and 10, Mixed (Finnish)", instruction: "Recall the products and solve the short stories." }, fi: { title: "Kertotaulut 1–5 ja 10 sekaisin", instruction: "Laske kertolaskuja ulkoa ja ratkaise pienet tarinat." } },
  skillSentence: { fi: { full: "Osata kertotaulut 1–5 ja 10 ulkoa missä järjestyksessä tahansa.", short: "Osata kertotaulut 1–5 ja 10 ulkoa missä järjestyksessä tahansa." } },
}, require('../_shared/native/_fi-math-2-laskut.js').PAGES['G2-145']);
