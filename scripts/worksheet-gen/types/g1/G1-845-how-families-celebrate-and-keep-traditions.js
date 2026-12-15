/** G1-845 — How Families Celebrate and Keep Traditions (English Texas batch TX2, Daily Teaching System, 2026-12-15; SS.1.1.B, SS.1.14.A; unit g1-families-long-ago-and-today; American English only; a sensitive topic, told as Texas social studies books tell it). curr-en-tx2.js, bank data/curr-en/tx2-g1.js. */
'use strict';
const { makeTx2Type } = require('../_shared/curr-en-tx2.js');
module.exports = makeTx2Type({
  id: "G1-845", slug: "how-families-celebrate-and-keep-traditions",
  i18n: { en: { title: "How Families Celebrate and Keep Traditions", instruction: "Read about two families. Circle who does each thing." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G1-845"));
