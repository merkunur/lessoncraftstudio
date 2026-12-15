/** G3-940 — Connections: Self, Text, and World (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.3.6.E, ELAR.3.7.A; unit g3-stories-evidence-lessons-characters; American English only). curr-en-tx4.js, bank data/curr-en/tx4-g3.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "G3-940", slug: "connections-self-text-and-world", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Connections: Self, Text, and World", instruction: "Read. Check three answers. Then write your own connection." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-940"));
