/** G3-828 — What the Author Thinks and What I Think (English C3 batch T3, Daily Teaching System, 2026-12-14; line 22 RI.3.6; unit g3-reading-to-learn-informational-texts; American English only). curr-en-t3.js mode 'pov'. */
'use strict';
const { makeCurrEnT3Type } = require('../_shared/curr-en-t3.js');
module.exports = makeCurrEnT3Type({
  id: "G3-828", slug: "what-the-author-thinks-and-what-i-think", mode: "pov", exerciseType: "reading-comprehension",
  i18n: { en: { title: "What the Author Thinks and What I Think", instruction: "Read the text. Find what the author thinks and the facts. Then write what you think and why." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G3-828'));
