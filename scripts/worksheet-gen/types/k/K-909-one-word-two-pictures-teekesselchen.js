/** K-909 — One Word, Two Pictures (German Teekesselchen) (Batch DE-LIT-A, Daily Teaching System G5b, 2026-12-16; twin of K-684 (K:two-meanings); German Vorschule only). vk-de-lit.js mode 'teekessel'. */
'use strict';
const { makeVkDeLitType } = require('../_shared/vk-de-lit.js');
module.exports = makeVkDeLitType({
  id: "K-909", slug: "one-word-two-pictures-teekesselchen", mode: "teekessel", exerciseType: "picture-vocabulary",
  i18n: { en: { title: "One Word, Two Pictures (German Teekesselchen)", instruction: "Listen to the word. Join the two pictures that have the same name." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-909'));
