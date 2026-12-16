/** G2-882 — Amelia Earhart and George Washington Carver: New Ideas (English Texas batch TX5, Daily Teaching System, 2026-12-15; SS.2.14; unit g2-celebrations-landmarks-symbols; American English only). curr-en-tx5.js, bank data/curr-en/tx5-g2.js. */
'use strict';
const { makeTx5Type } = require('../_shared/curr-en-tx5.js');
module.exports = makeTx5Type({
  id: "G2-882", slug: "amelia-earhart-and-george-washington-carver", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Amelia Earhart and George Washington Carver: New Ideas", instruction: "Read the box. Circle who each fact is about." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G2-882"));
