/** K-873 — Two Friends, One Toy (English Texas batch TX6, pre-K, Daily Teaching System, 2026-12-15; PK4.I.C.5; unit p-theme-friendship-valentines; American English only). curr-en-tx6.js, mode onetoy, bank data/curr-en/tx6.js. */
'use strict';
const { makeTx6Type } = require('../_shared/curr-en-tx6.js');
// German page (Batch DE-KITA, 2026-12-16): the English build unchanged; German texts in data/kita/kita-de-german.js
const { germanKita } = require('../_shared/kita-de-german.js');
module.exports = germanKita(makeTx6Type({
  id: "K-873", slug: "two-friends-one-toy", mode: "onetoy", exerciseType: "feelings",
  i18n: { en: { title: "Two Friends, One Toy", instruction: "Two friends want one toy. Circle the fair way each time." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-873"));
