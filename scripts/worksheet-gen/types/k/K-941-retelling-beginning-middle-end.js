/** K-941 — Retelling: Beginning, Middle, End (German) (Batch DE-LIT-A2, Daily Teaching System G5b, 2026-12-16; K:retell-beginning-middle-end, German page in place of K-651; German Vorschule only). vk-de-lit2.js mode 'nacherzaehlen'. */
'use strict';
const { makeVkDeLit2Type } = require('../_shared/vk-de-lit2.js');
module.exports = makeVkDeLit2Type({
  id: "K-941", slug: "retelling-beginning-middle-end", mode: "nacherzaehlen", exerciseType: "story-sequencing",
  i18n: { en: { title: "Retelling: Beginning, Middle, End (German)", instruction: "Number the pictures in the order of the fairy tale. Retell it." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-941'));
