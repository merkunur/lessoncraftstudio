/** K-139: Winkeltje spelen: betaal met hele euro’s (batch nl-math-gaps, Daily Teaching System, 2026-12-22; Dutch only, groep 1-2). Page: native/_nl-math-gaps-b.js, mode 'winkel'. */
'use strict';
const { makeType } = require('../_shared/native/_nl-math-gaps-kit.js');
module.exports = makeType({
  id: 'K-139', slug: 'play-shop-whole-euros-dutch', exerciseType: 'money',
  i18n: { en: { title: "Playing Shop: Pay with Whole Euros (Dutch)", instruction: "Which coins pay the exact price? Circle." }, nl: { title: "Winkeltje spelen: betaal met hele euro’s", instruction: "Met welke munten betaal je precies? Omcirkel." } },
  skillSentence: { nl: { full: "In de winkelhoek betalen met munten en briefjes, zonder centen.", short: "In de winkelhoek betalen met munten en briefjes, zonder centen." } },
}, require('../_shared/native/_nl-math-gaps-b.js').PAGES['K-139']);
