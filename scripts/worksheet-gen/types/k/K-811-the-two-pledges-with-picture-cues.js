/** K-811 — The Two Pledges With Picture Cues (English Texas batch TX2, Daily Teaching System, 2026-12-15; SS.K.9.B; unit k-our-country-being-fair; American English only; a sensitive topic, told as Texas social studies books tell it). curr-en-tx2.js, bank data/curr-en/tx2-k.js. */
'use strict';
const { makeTx2Type } = require('../_shared/curr-en-tx2.js');
module.exports = makeTx2Type({
  id: "K-811", slug: "the-two-pledges-with-picture-cues",
  i18n: { en: { title: "The Two Pledges With Picture Cues", instruction: "Say the Pledge of Allegiance line by line. Circle the right pictures." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-811"));
