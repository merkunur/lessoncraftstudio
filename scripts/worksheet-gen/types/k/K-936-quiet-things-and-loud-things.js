/** K-936 — Quiet Things and Loud Things (German) (Batch DE-LIT-A2, Daily Teaching System G5b, 2026-12-16; K:real-life-word-connections, German page in place of K-754; German Vorschule only). vk-de-lit2.js mode 'lautleise'. */
'use strict';
const { makeVkDeLit2Type } = require('../_shared/vk-de-lit2.js');
module.exports = makeVkDeLit2Type({
  id: "K-936", slug: "quiet-things-and-loud-things", mode: "lautleise", exerciseType: "opposites",
  i18n: { en: { title: "Quiet Things and Loud Things (German)", instruction: "Loud or quiet? Soft or hard? Color the dot." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-936'));
