/** K-878 — Push the Sounds (English Texas batch TX6, pre-K, Daily Teaching System, 2026-12-15; PK4.III.B.9; unit p-theme-beach-summer; American English only). curr-en-tx6.js, mode sounds, bank data/curr-en/tx6.js. */
'use strict';
const { makeTx6Type } = require('../_shared/curr-en-tx6.js');
module.exports = makeTx6Type({
  id: "K-878", slug: "push-the-sounds", mode: "sounds", exerciseType: "sound-boxes",
  i18n: { en: { title: "Push the Sounds", instruction: "Listen to the sounds and circle the picture. Color one box for each sound." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-878"));
