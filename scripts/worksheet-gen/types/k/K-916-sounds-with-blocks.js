/** K-916 — Sounds with Blocks (German) (Batch DE-LIT-A, Daily Teaching System G5b, 2026-12-16; twin of K-878 (K:phoneme-blend-segment / sound boxes); German Vorschule only). vk-de-lit.js mode 'laute'. */
'use strict';
const { makeVkDeLitType } = require('../_shared/vk-de-lit.js');
module.exports = makeVkDeLitType({
  id: "K-916", slug: "sounds-with-blocks", mode: "laute", exerciseType: "sound-boxes",
  i18n: { en: { title: "Sounds with Blocks (German)", instruction: "Put the sounds together and circle the picture. Color one box for each sound." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-916'));
