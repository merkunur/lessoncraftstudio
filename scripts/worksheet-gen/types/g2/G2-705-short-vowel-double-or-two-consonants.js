/** G2-705 — Kort vokal: dubbel konsonant eller två olika? (Batch SV-2a, Daily Teaching System Stage F-3, 2026-12-08; line sv-2-339; Swedish only). ljud-sv-2a.js mode 'tvaolika'. */
'use strict';
const { makeLjudSv2aType } = require('../_shared/ljud-sv-2a.js');
module.exports = makeLjudSv2aType({
  id: "G2-705", slug: "short-vowel-double-or-two-consonants", mode: "tvaolika", exerciseType: "spelling-rules",
  i18n: { en: { title: "Short Vowel: a Double or Two Different Consonants? (Swedish)", instruction: "Say the word. Ring the vowel and the consonants after it. Is it the same letter twice or two different letters? Write the word in the right box." } },
});
