/** K-852 — Everyone Learns Their Own Way: Treat Friends with Dignity (English Texas batch TX5, Daily Teaching System, 2026-12-15; HE.K.5; unit k-feelings-and-friends; American English only). curr-en-tx5.js, bank data/curr-en/tx5-k.js. */
'use strict';
const { makeTx5Type } = require('../_shared/curr-en-tx5.js');
module.exports = makeTx5Type({
  id: "K-852", slug: "everyone-learns-in-their-own-way", exerciseType: "feelings",
  i18n: { en: { title: "Everyone Learns Their Own Way: Treat Friends with Dignity", instruction: "Listen to each card. Circle the happy face or the sad face." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-852"));
