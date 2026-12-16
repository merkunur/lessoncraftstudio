/** K-890 — We Found Out (English Texas batch TX6, pre-K, Daily Teaching System, 2026-12-15; PK4.X.A.3, PK4.X.A.4; unit p-theme-ocean; American English only). curr-en-tx6.js, mode foundout, bank data/curr-en/tx6.js. */
'use strict';
const { makeTx6Type } = require('../_shared/curr-en-tx6.js');
// German page (Batch DE-KITA, 2026-12-16): the English build unchanged; German texts in data/kita/kita-de-german.js
const { germanKita } = require('../_shared/kita-de-german.js');
module.exports = germanKita(makeTx6Type({
  id: "K-890", slug: "we-found-out", mode: "foundout", exerciseType: "picture-writing",
  i18n: { en: { title: "We Found Out", instruction: "We looked it up! Circle how we found out. Draw what we learned." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-890"));
