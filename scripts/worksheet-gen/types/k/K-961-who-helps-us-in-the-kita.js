/** K-961 — Wer hilft uns in der Kita? (Batch DE-SU-A, German Vorschule Sachthemen, Daily Teaching System, 2026-12-16; NEEDS de-su-2; German only). su-de-k.js mode 'helfer'. */
'use strict';
const { makeSuDeKType } = require('../_shared/su-de-k.js');
module.exports = makeSuDeKType({
  id: "K-961", slug: "who-helps-us-in-the-kita", mode: "helfer", exerciseType: "science-match",
  i18n: { en: { title: "Who Helps Us in the Kita? (German)", instruction: 'A German Vorschule page: an adult reads every word aloud.' } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-961'));
