/** G3-960 — First Person or Third Person? (English Texas batch TX7a, Daily Teaching System, 2026-12-16; ELAR.3.10.E; unit g3-point-of-view-and-comparing-texts; American English only). curr-en-tx7a.js, bank data/curr-en/tx5-g3.js. */
'use strict';
const { makeTx7aType } = require('../_shared/curr-en-tx7a.js');
module.exports = makeTx7aType({
  id: "G3-960", slug: "first-person-or-third-person", exerciseType: "reading-comprehension",
  i18n: { en: { title: "First Person or Third Person?", instruction: "Read each passage. Circle first person or third person." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-960"));
