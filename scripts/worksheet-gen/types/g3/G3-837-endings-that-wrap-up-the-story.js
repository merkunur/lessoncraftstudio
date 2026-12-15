/** G3-837 — Endings That Wrap Up the Story (English C3 batch T3, Daily Teaching System, 2026-12-14; line 31 W.3.3.d; unit g3-narrative-writing; American English only). curr-en-t3.js mode 'closure'. */
'use strict';
const { makeCurrEnT3Type } = require('../_shared/curr-en-t3.js');
module.exports = makeCurrEnT3Type({
  id: "G3-837", slug: "endings-that-wrap-up-the-story", mode: "closure", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Endings That Wrap Up the Story", instruction: "Check what each ending of the first story does. Then check the best ending for the second story." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G3-837'));
