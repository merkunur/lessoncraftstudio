/** G3-185: Dobling og halvering med tosifrede tall (batch gaps-nl-no, Daily Teaching System, 2026-12-23; Norwegian only, 3. trinn). Page: native/_gaps-no-regning.js, mode 'doble'. */
'use strict';
const { makeType } = require('../_shared/native/_gaps-nl-no-kit.js');
module.exports = makeType({
  id: 'G3-185', slug: 'double-and-halve-two-digit-numbers-norwegian', gradeBand: 'G3', exerciseType: 'doubles-halves', age: '8-10',
  i18n: { en: { title: "Doubling and Halving Two-Digit Numbers (Norwegian)", instruction: "Double and halve when you have to regroup." }, no: { title: "Dobling og halvering med tosifrede tall", instruction: "Doble og halver tall når du må veksle." } },
  skillSentence: { no: { full: "Doble og halvere tosifrede tall i hodet og bruke det i ganging og deling.", short: "Doble og halvere tosifrede tall i hodet og bruke det i ganging og deling." } },
}, require('../_shared/native/_gaps-no-regning.js').PAGES['G3-185']);
