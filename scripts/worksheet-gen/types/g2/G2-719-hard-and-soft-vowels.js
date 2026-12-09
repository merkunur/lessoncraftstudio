/** G2-719 — Hårda och mjuka vokaler (Batch SV-2a, Daily Teaching System Stage F-3, 2026-12-08; line sv-2-356; Swedish only). ljud-sv-2a.js mode 'mjukhard'. */
'use strict';
const { makeLjudSv2aType } = require('../_shared/ljud-sv-2a.js');
module.exports = makeLjudSv2aType({
  id: "G2-719", slug: "hard-and-soft-vowels", mode: "mjukhard", exerciseType: "spelling-rules",
  i18n: { en: { title: "Hard and Soft Vowels (Swedish)", instruction: "Write the hard and the soft vowels in the rings. Read the word and ring the vowel after k or g. Tick whether the first sound is hard or soft." } },
});
