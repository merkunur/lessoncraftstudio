/** K-921 — My Name: Letters That Are Mine (German) (Batch DE-LIT-A2, Daily Teaching System G5b, 2026-12-16; K:write-my-name, German page in place of K-882; German Vorschule only). vk-de-lit2.js mode 'name'. */
'use strict';
const { makeVkDeLit2Type } = require('../_shared/vk-de-lit2.js');
module.exports = makeVkDeLit2Type({
  id: "K-921", slug: "my-name-letters-that-are-mine", mode: "name", exerciseType: "letter-knowledge",
  i18n: { en: { title: "My Name: Letters That Are Mine (German)", instruction: "Draw yourself. Find the letters of your name and color them. Write your name, one letter in each box." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-921'));
