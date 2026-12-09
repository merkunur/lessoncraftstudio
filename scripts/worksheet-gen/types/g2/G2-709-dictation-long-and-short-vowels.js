/** G2-709 — Diktamen: långa och korta vokaler (Batch SV-2a, Daily Teaching System Stage F-3, 2026-12-08; line sv-2-343; Swedish only). ljud-sv-2a.js mode 'diktamen'. */
'use strict';
const { makeLjudSv2aType } = require('../_shared/ljud-sv-2a.js');
module.exports = makeLjudSv2aType({
  id: "G2-709", slug: "dictation-long-and-short-vowels", mode: "diktamen", exerciseType: "spelling-rules",
  i18n: { en: { title: "Dictation: Long and Short Vowels (Swedish)", instruction: "Listen to the word. Put a stroke in the small box if the first vowel is long and a dot if it is short. Then write the word. Write the sentences at the bottom. Check with a colour pen." } },
});
