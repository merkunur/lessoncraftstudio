/** K-942 — What Is the Problem? How Is It Solved? (German) (Batch DE-LIT-A2, Daily Teaching System G5b, 2026-12-16; K:problem-and-solution, German page in place of K-893; German Vorschule only). vk-de-lit2.js mode 'problem'. */
'use strict';
const { makeVkDeLit2Type } = require('../_shared/vk-de-lit2.js');
module.exports = makeVkDeLit2Type({
  id: "K-942", slug: "what-is-the-problem-how-is-it-solved", mode: "problem", exerciseType: "story-sequencing",
  i18n: { en: { title: "What Is the Problem? How Is It Solved? (German)", instruction: "Listen to the story. Circle what solves the problem." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-942'));
