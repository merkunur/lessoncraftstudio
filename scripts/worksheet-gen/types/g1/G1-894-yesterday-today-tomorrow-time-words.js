/** G1-894 — Yesterday, Today, Tomorrow: Time Words (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.1.11.D.v; unit g1-words-and-how-they-work; American English only). curr-en-tx4.js, bank data/curr-en/tx4-g1.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "G1-894", slug: "yesterday-today-tomorrow-time-words", exerciseType: "word-classes",
  i18n: { en: { title: "Yesterday, Today, Tomorrow: Time Words", instruction: "Read the box. Circle the time word that fits." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G1-894"));
