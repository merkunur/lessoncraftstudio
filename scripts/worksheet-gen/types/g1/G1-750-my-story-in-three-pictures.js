/** G1-750 — Min berättelse i tre bilder (Batch SV-B, Daily Teaching System Stage F-3, 2026-11-29; line sv-1-328; Swedish only). skriva-sv.js mode 'tre'. */
'use strict';
const { makeSkrivaType } = require('../_shared/skriva-sv.js');
module.exports = makeSkrivaType({
  id: "G1-750", slug: "my-story-in-three-pictures", mode: "tre", exerciseType: "story-sequencing",
  i18n: { en: { title: "My Story in Three Pictures (Swedish)", instruction: "Draw your story in three pictures: the beginning, the middle and the end. Write a sentence under each picture. Start with the word on the line." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G1-750'));
