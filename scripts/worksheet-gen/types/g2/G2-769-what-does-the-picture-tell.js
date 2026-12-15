/** G2-769 — What Does the Picture Tell That the Words Do Not? (English C3 batch T3, Daily Teaching System, 2026-12-14; line 10 RL.2.7; unit g2-stories-facts-and-writing; American English only). curr-en-t3.js mode 'illus'. */
'use strict';
const { makeCurrEnT3Type } = require('../_shared/curr-en-t3.js');
module.exports = makeCurrEnT3Type({
  id: "G2-769", slug: "what-does-the-picture-tell", mode: "illus", exerciseType: "reading-comprehension",
  i18n: { en: { title: "What Does the Picture Tell That the Words Do Not?", instruction: "Read the words and look at the picture. Check what the picture shows. Then circle where the character is." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G2-769'));
