/** K-743 — Sagor med tre: bockar och björnar (Batch SV-B, Daily Teaching System Stage F-3, 2026-11-29; line sv-K-286; Swedish only). bocker-sv.js mode 'sagotre'. */
'use strict';
const { makeBockerType } = require('../_shared/bocker-sv.js');
module.exports = makeBockerType({
  id: "K-743", slug: "tales-of-three-goats-and-bears", mode: "sagotre", exerciseType: "story-sequencing",
  i18n: { en: { title: "Tales of Three: Goats and Bears (Swedish)", instruction: "Which bear has the small, the middle-sized and the big bowl, chair and bed? Draw the bear’s sign in the box under each thing." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'K-743'));
