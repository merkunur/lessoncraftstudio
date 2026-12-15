/** G2-775 — Check Your Spelling in a Dictionary (English C3 batch T3, Daily Teaching System, 2026-12-14; line 34 L.2.2.e; unit g2-spelling-and-word-building; American English only). curr-en-t3.js mode 'dictspell'. */
'use strict';
const { makeCurrEnT3Type } = require('../_shared/curr-en-t3.js');
module.exports = makeCurrEnT3Type({
  id: "G2-775", slug: "check-your-spelling-in-a-dictionary", mode: "dictspell", exerciseType: "spelling-rules",
  i18n: { en: { title: "Check Your Spelling in a Dictionary", instruction: "Find each underlined word in the dictionary page. Write it the right way. Then write the first sentence again." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G2-775'));
