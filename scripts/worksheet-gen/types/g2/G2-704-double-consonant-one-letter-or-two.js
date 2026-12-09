/** G2-704 — Dubbelteckning: en eller två konsonanter? (Batch SV-2a, Daily Teaching System Stage F-3, 2026-12-08; line sv-2-338; Swedish only). ljud-sv-2a.js mode 'dubbel'. */
'use strict';
const { makeLjudSv2aType } = require('../_shared/ljud-sv-2a.js');
module.exports = makeLjudSv2aType({
  id: "G2-704", slug: "double-consonant-one-letter-or-two", mode: "dubbel", exerciseType: "spelling-rules",
  i18n: { en: { title: "Double Consonants: One Letter or Two? (Swedish)", instruction: "Say the word for the picture. If the vowel before the gap is short, write two of the same consonant. If it is long, write one. Last, ring the word with a short vowel in each word pair." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G2-704'));
