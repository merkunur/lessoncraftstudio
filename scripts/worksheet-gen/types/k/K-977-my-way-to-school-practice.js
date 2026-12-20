/** K-977 — Mein Schulweg: üben, bevor die Schule beginnt (Batch DE-SU-A, German Vorschule Sachthemen, Daily Teaching System, 2026-12-16; NEEDS de-su-18; German only). su-de-k.js mode 'schulweg'. */
'use strict';
const { makeSuDeKType } = require('../_shared/su-de-k.js');
module.exports = makeSuDeKType({
  id: "K-977", slug: "my-way-to-school-practice", mode: "schulweg", exerciseType: "road-safety",
  i18n: { en: { title: "My Way to School: Practice (German)", instruction: 'A German Vorschule page: an adult reads every word aloud.' } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-977'));
