/** G2-886 — People Change the Land (English Texas batch TX7b, Daily Teaching System, 2026-12-16; SS.2.5.A, SS.3.3.C; unit g2-maps-and-our-world; g3-maps-world-and-state (level 3); American English only). curr-en-tx7b.js, bank data/curr-en/tx7b.js. */
'use strict';
const { makeTx7bType } = require('../_shared/curr-en-tx7b.js');
module.exports = makeTx7bType({
  id: "G2-886", slug: "people-change-the-land", exerciseType: "maps",
  i18n: { en: { title: "People Change the Land", instruction: "Read the before and the after. Circle the change." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G2-886"));
