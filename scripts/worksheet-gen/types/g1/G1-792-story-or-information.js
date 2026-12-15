/** G1-792 — Story or Information? Tell the Difference (English C3 batch T2, Daily Teaching System, 2026-12-14; line 29 RL.1.5; unit g1-reading-stories-characters-and-lessons; American English only). curr-en-t2.js mode 'gkinds'. */
'use strict';
const { makeCurrEnT2Type } = require('../_shared/curr-en-t2.js');
module.exports = makeCurrEnT2Type({
  id: "G1-792", slug: "story-or-information", mode: "gkinds", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Story or Information? Tell the Difference", instruction: "Is it a story, or does it give information? What tells you? Check." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G1-792'));
