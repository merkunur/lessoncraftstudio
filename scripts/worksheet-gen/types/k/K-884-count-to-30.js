/** K-884 — Count to 30 (English Texas batch TX6, pre-K, Daily Teaching System, 2026-12-15; PK4.V.A.1; unit p-theme-winter; American English only). curr-en-tx6.js, mode count30, bank data/curr-en/tx6.js. */
'use strict';
const { makeTx6Type } = require('../_shared/curr-en-tx6.js');
module.exports = makeTx6Type({
  id: "K-884", slug: "count-to-30", mode: "count30", exerciseType: "counting-pictures",
  i18n: { en: { title: "Count to 30", instruction: "Count to 20 with your teacher. Touch each circle. Color 10 and 20." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-884"));
