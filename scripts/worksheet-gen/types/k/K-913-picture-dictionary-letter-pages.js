/** K-913 — Find It in the Picture Dictionary (German) (Batch DE-LIT-A, Daily Teaching System G5b, 2026-12-16; twin of K-838 (K:picture-dictionary); German Vorschule only). vk-de-lit.js mode 'abc'. */
'use strict';
const { makeVkDeLitType } = require('../_shared/vk-de-lit.js');
module.exports = makeVkDeLitType({
  id: "K-913", slug: "picture-dictionary-letter-pages", mode: "abc", exerciseType: "alphabetical-order",
  i18n: { en: { title: "Find It in the Picture Dictionary (German)", instruction: "Listen to the first sound of the picture. Circle the dictionary page it is on." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-913'));
