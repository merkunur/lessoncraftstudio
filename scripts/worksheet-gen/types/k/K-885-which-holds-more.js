/** K-885 — Which Holds More? (English Texas batch TX6, pre-K, Daily Teaching System, 2026-12-15; PK4.V.D.2; unit p-theme-beach-summer; American English only). curr-en-tx6.js, mode holdsmore, bank data/curr-en/tx6.js. */
'use strict';
const { makeTx6Type } = require('../_shared/curr-en-tx6.js');
// German page (Batch DE-KITA, 2026-12-16): the English build unchanged; German texts in data/kita/kita-de-german.js
const { germanKita } = require('../_shared/kita-de-german.js');
module.exports = germanKita(makeTx6Type({
  id: "K-885", slug: "which-holds-more", mode: "holdsmore", exerciseType: "measurement",
  i18n: { en: { title: "Which Holds More?", instruction: "Look at two things. Circle the one that holds more." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-885"));
