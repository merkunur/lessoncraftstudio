/** K-907 — I Tell, You Write (German) (Batch DE-LIT-A, Daily Teaching System G5b, 2026-12-16; de-lit-5 K:dictate-a-story; German Vorschule only). vk-de-lit.js mode 'diktat'. */
'use strict';
const { makeVkDeLitType } = require('../_shared/vk-de-lit.js');
module.exports = makeVkDeLitType({
  id: "K-907", slug: "i-tell-you-write", mode: "diktat", exerciseType: "picture-writing",
  i18n: { en: { title: "I Tell, You Write (German)", instruction: "Draw your story. Tell it. A grown-up writes it down." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-907'));
