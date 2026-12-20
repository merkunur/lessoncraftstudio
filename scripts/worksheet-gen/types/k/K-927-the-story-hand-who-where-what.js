/** K-927 — The Story Hand: Who? Where? What Happened? (German) (Batch DE-LIT-A2, Daily Teaching System G5b, 2026-12-16; K:tell-an-experience, German page in place of K-737; German Vorschule only). vk-de-lit2.js mode 'erzaehlhand'. */
'use strict';
const { makeVkDeLit2Type } = require('../_shared/vk-de-lit2.js');
module.exports = makeVkDeLit2Type({
  id: "K-927", slug: "the-story-hand-who-where-what", mode: "erzaehlhand", exerciseType: "question-words",
  i18n: { en: { title: "The Story Hand: Who? Where? What Happened? (German)", instruction: "Draw what you did. Tell it with the story hand, one finger for each question." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-927'));
