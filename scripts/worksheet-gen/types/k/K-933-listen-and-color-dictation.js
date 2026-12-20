/** K-933 — Listen and Color: a Coloring Dictation (German) (Batch DE-LIT-A2, Daily Teaching System G5b, 2026-12-16; K:listen-and-follow-directions, German page in place of K-775; German Vorschule only). vk-de-lit2.js mode 'maldiktat'. */
'use strict';
const { makeVkDeLit2Type } = require('../_shared/vk-de-lit2.js');
module.exports = makeVkDeLit2Type({
  id: "K-933", slug: "listen-and-color-dictation", mode: "maldiktat", exerciseType: "read-and-color",
  i18n: { en: { title: "Listen and Color: a Coloring Dictation (German)", instruction: "Listen carefully. Color what you hear." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-933'));
