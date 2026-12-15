/** G2-766 — What Does the Author Want to Do? Answer, Explain, or Describe (English C3 batch T3, Daily Teaching System, 2026-12-14; line 7 RI.2.6; unit g2-reading-to-learn-informational-texts; American English only). curr-en-t3.js mode 'purpose'. */
'use strict';
const { makeCurrEnT3Type } = require('../_shared/curr-en-t3.js');
module.exports = makeCurrEnT3Type({
  id: "G2-766", slug: "what-does-the-author-want-to-do", mode: "purpose", exerciseType: "reading-comprehension",
  i18n: { en: { title: "What Does the Author Want to Do? Answer, Explain, or Describe", instruction: "Read each text. Check the sentence that tells what the author wants to do." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G2-766'));
