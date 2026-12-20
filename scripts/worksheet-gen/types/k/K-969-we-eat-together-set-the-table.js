/** K-969 — Wir essen gemeinsam: Tisch decken und Brote schmieren (Batch DE-SU-A, German Vorschule Sachthemen, Daily Teaching System, 2026-12-16; NEEDS de-su-10; German only). su-de-k.js mode 'essen'. */
'use strict';
const { makeSuDeKType } = require('../_shared/su-de-k.js');
module.exports = makeSuDeKType({
  id: "K-969", slug: "we-eat-together-set-the-table", mode: "essen", exerciseType: "position-words",
  i18n: { en: { title: "We Eat Together: Setting the Table (German)", instruction: 'A German Vorschule page: an adult reads every word aloud.' } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-969'));
