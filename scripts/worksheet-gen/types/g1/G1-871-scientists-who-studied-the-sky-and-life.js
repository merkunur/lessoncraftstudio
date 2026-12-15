/** G1-871 — Scientists Who Studied the Sky and Life (English Texas batch TX3, Daily Teaching System, 2026-12-15; SCI.1.4.B; unit g1-weather-and-sky; American English only). curr-en-tx3.js, bank data/curr-en/tx3-g1.js. */
'use strict';
const { makeTx3Type } = require('../_shared/curr-en-tx3.js');
module.exports = makeTx3Type({
  id: "G1-871", slug: "scientists-who-studied-the-sky-and-life",
  i18n: { en: { title: "Scientists Who Studied the Sky and Life", instruction: "Read about three scientists. Choose the answers." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G1-871"));
