/** G2-703 — Lång eller kort vokal? Lyssna och markera (Batch SV-2a, Daily Teaching System Stage F-3, 2026-12-08; line sv-2-337; Swedish only). ljud-sv-2a.js mode 'langkort'. */
'use strict';
const { makeLjudSv2aType } = require('../_shared/ljud-sv-2a.js');
module.exports = makeLjudSv2aType({
  id: "G2-703", slug: "long-or-short-vowel-mark-and-sort", mode: "langkort", exerciseType: "phonological-awareness",
  i18n: { en: { title: "Long or Short Vowel? Listen and Mark (Swedish)", instruction: "Say the word for the picture. Listen to the first vowel. Put a stroke over it if it is long and a dot if it is short. Then write the word in the right box." } },
});
