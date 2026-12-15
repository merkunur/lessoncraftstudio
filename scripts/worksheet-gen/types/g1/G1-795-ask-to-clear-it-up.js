/** G1-795 — Ask to Clear It Up: Questions in a Class Talk (English C3 batch T2, Daily Teaching System, 2026-12-14; line 31 SL.1.1.c; unit g1-reading-stories-characters-and-lessons; American English only). curr-en-t2.js mode 'clarify'. */
'use strict';
const { makeCurrEnT2Type } = require('../_shared/curr-en-t2.js');
module.exports = makeCurrEnT2Type({
  id: "G1-795", slug: "ask-to-clear-it-up", mode: "clarify", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Ask to Clear It Up: Questions in a Class Talk", instruction: "Listen to what you hear. Which question clears it up? Check." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G1-795'));
