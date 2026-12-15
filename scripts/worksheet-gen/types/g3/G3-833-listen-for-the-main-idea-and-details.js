/** G3-833 — Listen for the Main Idea and Details (English C3 batch T3, Daily Teaching System, 2026-12-14; line 27 SL.3.2; unit g3-reading-to-learn-informational-texts; American English only). curr-en-t3.js mode 'listen3'. */
'use strict';
const { makeCurrEnT3Type } = require('../_shared/curr-en-t3.js');
module.exports = makeCurrEnT3Type({
  id: "G3-833", slug: "listen-for-the-main-idea-and-details", mode: "listen3", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Listen for the Main Idea and Details", instruction: "Listen as your teacher reads. Check the main idea and the details you heard. Then write one more detail." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G3-833'));
