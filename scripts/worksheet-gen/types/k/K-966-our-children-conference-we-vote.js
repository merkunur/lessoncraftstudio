/** K-966 — Unsere Kinderkonferenz: wir stimmen ab (Batch DE-SU-A, German Vorschule Sachthemen, Daily Teaching System, 2026-12-16; NEEDS de-su-7; German only). su-de-k.js mode 'konferenz'. */
'use strict';
const { makeSuDeKType } = require('../_shared/su-de-k.js');
module.exports = makeSuDeKType({
  id: "K-966", slug: "our-children-conference-we-vote", mode: "konferenz", exerciseType: "comparing-groups",
  i18n: { en: { title: "Our Children's Conference: We Vote (German)", instruction: 'A German Vorschule page: an adult reads every word aloud.' } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-966'));
