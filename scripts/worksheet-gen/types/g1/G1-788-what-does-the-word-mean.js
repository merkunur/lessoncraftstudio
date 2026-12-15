/** G1-788 — What Does the Word Mean? Ask and Find Out (English C3 batch T2, Daily Teaching System, 2026-12-14; line 25 RI.1.4; unit g1-reading-to-learn-informational-texts; American English only). curr-en-t2.js mode 'meaning'. */
'use strict';
const { makeCurrEnT2Type } = require('../_shared/curr-en-t2.js');
module.exports = makeCurrEnT2Type({
  id: "G1-788", slug: "what-does-the-word-mean", mode: "meaning", exerciseType: "reading-comprehension",
  i18n: { en: { title: "What Does the Word Mean? Ask and Find Out", instruction: "Ask: What does the word mean? Read the sentences, look at the picture, and check the meaning." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G1-788'));
