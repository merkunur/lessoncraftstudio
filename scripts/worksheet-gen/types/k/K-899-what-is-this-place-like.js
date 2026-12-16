/** K-899 — What Is This Place Like? Land, Water, and Weather (English Texas batch TX7b, Daily Teaching System, 2026-12-16; SS.K.4.A; unit k-maps-places-getting-around; American English only). curr-en-tx7b.js, bank data/curr-en/tx7b.js. */
'use strict';
const { makeTx7bType } = require('../_shared/curr-en-tx7b.js');
module.exports = makeTx7bType({
  id: "K-899", slug: "what-is-this-place-like", exerciseType: "maps",
  i18n: { en: { title: "What Is This Place Like? Land, Water, and Weather", instruction: "Listen to your teacher. Circle the picture." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-899"));
