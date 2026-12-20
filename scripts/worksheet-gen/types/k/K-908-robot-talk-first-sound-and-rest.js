/** K-908 — Robot Talk: First Sound and the Rest (German) (Batch DE-LIT-A, Daily Teaching System G5b, 2026-12-16; twin of K-681 (K:onset-rime-blend); German Vorschule only). vk-de-lit.js mode 'roboter'. */
'use strict';
const { makeVkDeLitType } = require('../_shared/vk-de-lit.js');
module.exports = makeVkDeLitType({
  id: "K-908", slug: "robot-talk-first-sound-and-rest", mode: "roboter", exerciseType: "phonological-awareness",
  i18n: { en: { title: "Robot Talk: First Sound and the Rest (German)", instruction: "Listen to the robot. Circle the picture of the word." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-908'));
