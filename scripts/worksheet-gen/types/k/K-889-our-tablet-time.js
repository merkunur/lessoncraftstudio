/** K-889 — Our Tablet Time (English Texas batch TX6, pre-K, Daily Teaching System, 2026-12-15; PK4.X.A.1, PK4.X.A.2, PK4.X.A.5; unit p-theme-space; American English only). curr-en-tx6.js, mode tablet, bank data/curr-en/tx6.js. */
'use strict';
const { makeTx6Type } = require('../_shared/curr-en-tx6.js');
module.exports = makeTx6Type({
  id: "K-889", slug: "our-tablet-time", mode: "tablet", exerciseType: "matching",
  i18n: { en: { title: "Our Tablet Time", instruction: "Draw a line from each tool to what it does. Color a star for each step." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-889"));
