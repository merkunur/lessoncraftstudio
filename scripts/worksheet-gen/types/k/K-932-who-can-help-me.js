/** K-932 — Who Can Help Me? I Ask for Help (German) (Batch DE-LIT-A2, Daily Teaching System G5b, 2026-12-16; K:ask-for-help, German page in place of K-763; German Vorschule only). vk-de-lit2.js mode 'hilfe'. */
'use strict';
const { makeVkDeLit2Type } = require('../_shared/vk-de-lit2.js');
module.exports = makeVkDeLit2Type({
  id: "K-932", slug: "who-can-help-me", mode: "hilfe", exerciseType: "matching",
  i18n: { en: { title: "Who Can Help Me? I Ask for Help (German)", instruction: "Who can help? Color the dot under the person." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-932'));
