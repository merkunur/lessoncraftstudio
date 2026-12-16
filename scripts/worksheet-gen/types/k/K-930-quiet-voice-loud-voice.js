/** K-930 — Quiet Voice, Loud Voice (German) (Batch DE-LIT-A2, Daily Teaching System G5b, 2026-12-16; K:voice-that-fits, German page in place of K-874; German Vorschule only). vk-de-lit2.js mode 'stimme'. */
'use strict';
const { makeVkDeLit2Type } = require('../_shared/vk-de-lit2.js');
module.exports = makeVkDeLit2Type({
  id: "K-930", slug: "quiet-voice-loud-voice", mode: "stimme", exerciseType: "opposites",
  i18n: { en: { title: "Quiet Voice, Loud Voice (German)", instruction: "Which voice fits here? Color the dot under it." } },
});
