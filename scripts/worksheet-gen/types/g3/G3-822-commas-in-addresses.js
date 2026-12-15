/** G3-822 — Commas in Addresses: City, State, and Street (English C3 batch T3, Daily Teaching System, 2026-12-14; line 16 L.3.2.b; unit g3-sentences-and-conventions; American English only). curr-en-t3.js mode 'address'. */
'use strict';
const { makeCurrEnT3Type } = require('../_shared/curr-en-t3.js');
module.exports = makeCurrEnT3Type({
  id: "G3-822", slug: "commas-in-addresses", mode: "address", exerciseType: "capitals-punctuation",
  i18n: { en: { title: "Commas in Addresses: City, State, and Street", instruction: "Check the city lines and the sentences with the commas in the right places. Then write a city line." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G3-822'));
