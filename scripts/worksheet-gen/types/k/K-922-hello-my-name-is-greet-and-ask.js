/** K-922 — Hello, My Name Is …: Greet, Ask and Tell (German) (Batch DE-LIT-A2, Daily Teaching System G5b, 2026-12-16; K:greet-ask-and-tell, German page in place of K-848; German Vorschule only). vk-de-lit2.js mode 'gruss'. */
'use strict';
const { makeVkDeLit2Type } = require('../_shared/vk-de-lit2.js');
module.exports = makeVkDeLit2Type({
  id: "K-922", slug: "hello-my-name-is-greet-and-ask", mode: "gruss", exerciseType: "all-about-me",
  i18n: { en: { title: "Hello, My Name Is …: Greet, Ask and Tell (German)", instruction: "Listen. Does the sentence fit? Color the thumb up or the thumb down." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-922'));
