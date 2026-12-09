/** G2-730 — Min första presentation: mitt favoritdjur (Batch SV-2b, Daily Teaching System Stage F-3, 2026-12-09; line sv-2-364; Swedish only). tala-sv-2b.js mode 'presentation'. */
'use strict';
const { makeTalaSv2bType } = require('../_shared/tala-sv-2b.js');
module.exports = makeTalaSv2bType({
  id: "G2-730", slug: "my-first-talk-favourite-animal", mode: "presentation", exerciseType: "animal-fact-file",
  i18n: { en: { title: "My First Talk: My Favourite Animal (Swedish)", instruction: "Draw your favourite animal and write its name. Write your own key words about where it lives, what it eats and what it looks like. Then practise telling about it." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G2-730'));
