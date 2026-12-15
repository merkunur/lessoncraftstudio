/** K-842 — Posters That Want You to Do Something (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.K.8.E; unit k-reading-to-learn-fact-texts; American English only). curr-en-tx4.js, bank data/curr-en/tx4-k.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "K-842", slug: "posters-that-want-you-to-do-something", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Posters That Want You to Do Something", instruction: "Listen to the poster. Circle what it wants you to do." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-842"));
