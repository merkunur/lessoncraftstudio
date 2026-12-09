/** G1-737 — Visa och berätta (Batch SV-B, Daily Teaching System Stage F-3, 2026-11-29; line sv-1-310; Swedish only). samtal-sv.js mode 'visa'. */
'use strict';
const { makeSamtalType } = require('../_shared/samtal-sv.js');
module.exports = makeSamtalType({
  id: "G1-737", slug: "show-and-tell-planning-card", mode: "visa", exerciseType: "all-about-me",
  i18n: { en: { title: "Show and Tell: A Planning Card (Swedish)", instruction: "Draw your thing. Write a key word on the line at each question. Then tell the class." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G1-737'));
