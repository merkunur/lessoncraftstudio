/** K-935 — Walk, Creep, Hop: Acting Out Movements (German) (Batch DE-LIT-A2, Daily Teaching System G5b, 2026-12-16; K:act-out-verbs, German page in place of K-728; German Vorschule only). vk-de-lit2.js mode 'bewegung'. */
'use strict';
const { makeVkDeLit2Type } = require('../_shared/vk-de-lit2.js');
module.exports = makeVkDeLit2Type({
  id: "K-935", slug: "walk-creep-hop-act-out-movements", mode: "bewegung", exerciseType: "synonyms",
  i18n: { en: { title: "Walk, Creep, Hop: Acting Out Movements (German)", instruction: "Act out the movement. Circle the animal that moves like that." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-935'));
