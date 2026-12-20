/** K-948 — Picture Book, Screen, Audiobook (German) (Batch DE-LIT-A2, Daily Teaching System G5b, 2026-12-16; K:books-screens-sounds, German page in place of K-845; German Vorschule only). vk-de-lit2.js mode 'medien'. */
'use strict';
const { makeVkDeLit2Type } = require('../_shared/vk-de-lit2.js');
module.exports = makeVkDeLit2Type({
  id: "K-948", slug: "picture-book-screen-audiobook", mode: "medien", exerciseType: "sorting-categories",
  i18n: { en: { title: "Picture Book, Screen, Audiobook (German)", instruction: "Listen. Book, film or audiobook? Color the dot." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-948'));
