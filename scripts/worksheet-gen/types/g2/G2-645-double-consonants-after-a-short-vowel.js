/** G2-645 — Doppelte Mitlaute nach kurzem Selbstlaut (Batch DE-2a, Daily Teaching System Stage F-3, 2026-11-30; line de-2-202; German only). lit-de-2a.js mode 'doppel'. */
'use strict';
const { makeLitDe2aType } = require('../_shared/lit-de-2a.js');
module.exports = makeLitDe2aType({
  id: "G2-645", slug: "double-consonants-after-a-short-vowel", mode: "doppel", exerciseType: "spelling-rules",
  i18n: { en: { title: "Double Consonants after a Short Vowel (German)", instruction: "Say each word in syllables. Mark the first vowel with a dot (short) or a line (long). Write one or two consonants in the gap. Make the one-syllable words longer." } },
});
