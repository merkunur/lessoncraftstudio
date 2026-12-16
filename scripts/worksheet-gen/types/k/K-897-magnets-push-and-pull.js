/** K-897 — Magnets Push and Pull (English Texas batch TX7b, Daily Teaching System, 2026-12-16; SCI.K.7; unit k-pushes-and-pulls; American English only). curr-en-tx7b.js, bank data/curr-en/tx7b.js. */
'use strict';
const { makeTx7bType } = require('../_shared/curr-en-tx7b.js');
module.exports = makeTx7bType({
  id: "K-897", slug: "magnets-push-and-pull", exerciseType: "science-sort",
  i18n: { en: { title: "Magnets Push and Pull", instruction: "Will the magnet pull it? Circle yes or no." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-897"));
