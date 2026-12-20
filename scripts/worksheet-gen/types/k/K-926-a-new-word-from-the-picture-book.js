/** K-926 — A New Word from the Picture Book (German) (Batch DE-LIT-A2, Daily Teaching System G5b, 2026-12-16; K:new-word-in-a-story, German page in place of K-755; German Vorschule only). vk-de-lit2.js mode 'neuwort'. */
'use strict';
const { makeVkDeLit2Type } = require('../_shared/vk-de-lit2.js');
module.exports = makeVkDeLit2Type({
  id: "K-926", slug: "a-new-word-from-the-picture-book", mode: "neuwort", exerciseType: "picture-vocabulary",
  i18n: { en: { title: "A New Word from the Picture Book (German)", instruction: "Listen to the sentence. Circle the picture of the new word." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-926'));
