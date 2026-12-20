/** K-963 — Wie Tiere sich auf den Winter vorbereiten (Batch DE-SU-A, German Vorschule Sachthemen, Daily Teaching System, 2026-12-16; NEEDS de-su-4; German only). su-de-k.js mode 'winter'. */
'use strict';
const { makeSuDeKType } = require('../_shared/su-de-k.js');
module.exports = makeSuDeKType({
  id: "K-963", slug: "how-animals-get-ready-for-winter", mode: "winter", exerciseType: "science-match",
  i18n: { en: { title: "How Animals Get Ready for Winter (German)", instruction: 'A German Vorschule page: an adult reads every word aloud.' } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-963'));
