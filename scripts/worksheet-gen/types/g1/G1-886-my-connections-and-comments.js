/** G1-886 — My Connections and Comments (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.1.6.E, ELAR.1.7.A, ELAR.1.7.B, ELAR.1.7.E; unit g1-reading-stories-characters-and-lessons; American English only). curr-en-tx4.js, bank data/curr-en/tx4-g1.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "G1-886", slug: "my-connections-and-comments", exerciseType: "reading-comprehension",
  i18n: { en: { title: "My Connections and Comments", instruction: "Read the story. Check the connection. Then draw your connection." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G1-886"));
