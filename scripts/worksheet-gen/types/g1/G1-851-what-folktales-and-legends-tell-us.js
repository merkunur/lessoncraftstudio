/** G1-851 — What Folktales and Legends Tell Us (English Texas batch TX2, Daily Teaching System, 2026-12-15; SS.1.14.B; unit g1-our-country-symbols-stories; American English only; a sensitive topic, told as Texas social studies books tell it). curr-en-tx2.js, bank data/curr-en/tx2-g1.js. */
'use strict';
const { makeTx2Type } = require('../_shared/curr-en-tx2.js');
module.exports = makeTx2Type({
  id: "G1-851", slug: "what-folktales-and-legends-tell-us",
  i18n: { en: { title: "What Folktales and Legends Tell Us", instruction: "Read the story. Check the best answers." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G1-851"));
