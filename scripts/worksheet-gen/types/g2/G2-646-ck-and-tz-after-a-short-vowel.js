/** G2-646 — ck und tz nach kurzem Selbstlaut (Batch DE-2a, Daily Teaching System Stage F-3, 2026-11-30; line de-2-203; German only). lit-de-2a.js mode 'cktz'. */
'use strict';
const { makeLitDe2aType } = require('../_shared/lit-de-2a.js');
module.exports = makeLitDe2aType({
  id: "G2-646", slug: "ck-and-tz-after-a-short-vowel", mode: "cktz", exerciseType: "spelling-rules",
  i18n: { en: { title: "ck and tz after a Short Vowel (German)", instruction: "Say each word in syllables. If the vowel before the gap is short, write tz, otherwise z. Circle it and write it in the gap." } },
});
