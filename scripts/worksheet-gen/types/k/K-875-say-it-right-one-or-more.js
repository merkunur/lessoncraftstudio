/** K-875 — Say It Right: One or More? (English Texas batch TX6, pre-K, Daily Teaching System, 2026-12-15; PK4.II.E.2; unit p-theme-pets; American English only). curr-en-tx6.js, mode sayit, bank data/curr-en/tx6.js. */
'use strict';
const { makeTx6Type } = require('../_shared/curr-en-tx6.js');
// German page (Batch DE-KITA, 2026-12-16): the English build unchanged; German texts in data/kita/kita-de-german.js
const { germanKita } = require('../_shared/kita-de-german.js');
module.exports = germanKita(makeTx6Type({
  id: "K-875", slug: "say-it-right-one-or-more", mode: "sayit", exerciseType: "singular-plural",
  i18n: { en: { title: "Say It Right: One or More?", instruction: "Listen. Circle one or more than one. Say the words with your teacher." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-875"));
