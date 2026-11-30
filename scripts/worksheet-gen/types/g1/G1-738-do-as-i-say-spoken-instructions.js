/** G1-738 — Gör som jag säger: muntliga instruktioner (Batch SV-B, Daily Teaching System Stage F-3, 2026-11-29; line sv-1-311; Swedish only). samtal-sv.js mode 'instruktion'. */
'use strict';
const { makeSamtalType } = require('../_shared/samtal-sv.js');
module.exports = makeSamtalType({
  id: "G1-738", slug: "do-as-i-say-spoken-instructions", mode: "instruktion", exerciseType: "position-words",
  i18n: { en: { title: "Do as I Say: Spoken Instructions (Swedish)", instruction: "Listen carefully. Your teacher says two things at a time. Draw both on the picture. Last, draw what your friend says in the box." } },
});
