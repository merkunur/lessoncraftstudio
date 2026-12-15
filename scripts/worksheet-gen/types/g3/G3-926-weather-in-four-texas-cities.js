/** G3-926 — Weather in Four Texas Cities (English Texas batch TX3, Daily Teaching System, 2026-12-15; SCI.3.10.A; unit g3-weather-and-climate; American English only). curr-en-tx3.js, bank data/curr-en/tx3-g3.js. */
'use strict';
const { makeTx3Type } = require('../_shared/curr-en-tx3.js');
module.exports = makeTx3Type({
  id: "G3-926", slug: "weather-in-four-texas-cities",
  i18n: { en: { title: "Weather in Four Texas Cities", instruction: "Read the weather table. Find the warmest and the coldest city." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-926"));
