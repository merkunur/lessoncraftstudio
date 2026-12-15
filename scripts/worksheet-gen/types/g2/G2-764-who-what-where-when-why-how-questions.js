/** G2-764 — Who, What, Where, When, Why, How? Find It in the Text (English C3 batch T3, Daily Teaching System, 2026-12-14; line 5 RI.2.1; unit g2-reading-to-learn-informational-texts; American English only). curr-en-t3.js mode 'wh'. */
'use strict';
const { makeCurrEnT3Type } = require('../_shared/curr-en-t3.js');
module.exports = makeCurrEnT3Type({
  id: "G2-764", slug: "who-what-where-when-why-how-questions", mode: "wh", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Who, What, Where, When, Why, How? Find It in the Text", instruction: "Read the longer text. Check the answer to each question, and write the number of the sentence that gives it." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G2-764'));
