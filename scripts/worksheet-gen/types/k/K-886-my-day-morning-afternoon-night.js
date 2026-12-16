/** K-886 — My Day: Morning, Afternoon, Night (English Texas batch TX6, pre-K, Daily Teaching System, 2026-12-15; PK4.V.D.4, PK4.VII.A.3; unit p-theme-family; American English only). curr-en-tx6.js, mode myday, bank data/curr-en/tx6.js. */
'use strict';
const { makeTx6Type } = require('../_shared/curr-en-tx6.js');
// German page (Batch DE-KITA, 2026-12-16): the English build unchanged; German texts in data/kita/kita-de-german.js
const { germanKita } = require('../_shared/kita-de-german.js');
module.exports = germanKita(makeTx6Type({
  id: "K-886", slug: "my-day-morning-afternoon-night", mode: "myday", exerciseType: "calendar",
  i18n: { en: { title: "My Day: Morning, Afternoon, Night", instruction: "Listen. When does Leo do it? Circle morning, afternoon or night." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-886"));
