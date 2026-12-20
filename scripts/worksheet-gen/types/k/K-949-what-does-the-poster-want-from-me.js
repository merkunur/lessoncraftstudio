/** K-949 — What Does the Poster Want from Me? (German) (Batch DE-LIT-A2, Daily Teaching System G5b, 2026-12-16; K:posters-persuade, German page in place of K-842; German Vorschule only). vk-de-lit2.js mode 'plakat'. */
'use strict';
const { makeVkDeLit2Type } = require('../_shared/vk-de-lit2.js');
module.exports = makeVkDeLit2Type({
  id: "K-949", slug: "what-does-the-poster-want-from-me", mode: "plakat", exerciseType: "matching",
  i18n: { en: { title: "What Does the Poster Want from Me? (German)", instruction: "What does the poster want? Circle what we should do." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-949'));
