/** K-924 — Listening with Eyes, Ears and Body (German) (Batch DE-LIT-A2, Daily Teaching System G5b, 2026-12-16; K:whole-body-listening, German page in place of K-774; German Vorschule only). vk-de-lit2.js mode 'koerper'. */
'use strict';
const { makeVkDeLit2Type } = require('../_shared/vk-de-lit2.js');
module.exports = makeVkDeLit2Type({
  id: "K-924", slug: "listening-with-eyes-ears-and-body", mode: "koerper", exerciseType: "five-senses",
  i18n: { en: { title: "Listening with Eyes, Ears and Body (German)", instruction: "Listen to the sentence. Which part of you helps? Color the dot under it." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-924'));
