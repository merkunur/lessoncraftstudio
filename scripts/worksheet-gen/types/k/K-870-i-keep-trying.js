/** K-870 — I Keep Trying (English Texas batch TX6, pre-K, Daily Teaching System, 2026-12-15; PK4.I.A.4; unit p-theme-construction; American English only). curr-en-tx6.js, mode keeptrying, bank data/curr-en/tx6.js. */
'use strict';
const { makeTx6Type } = require('../_shared/curr-en-tx6.js');
// German page (Batch DE-KITA, 2026-12-16): the English build unchanged; German texts in data/kita/kita-de-german.js
const { germanKita } = require('../_shared/kita-de-german.js');
module.exports = germanKita(makeTx6Type({
  id: "K-870", slug: "i-keep-trying", mode: "keeptrying", exerciseType: "feelings",
  i18n: { en: { title: "I Keep Trying", instruction: "Listen to the story. Circle the words that help you keep trying. Draw a hard thing you kept trying to do." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-870"));
