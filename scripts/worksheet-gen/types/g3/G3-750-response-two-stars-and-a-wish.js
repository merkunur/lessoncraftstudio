/** G3-750 — Respons: två stjärnor och en önskan (Batch SV-3a, Daily Teaching System Stage F-3, 2026-12-09; line sv-3-392; Swedish only). skriva-sv-3a.js mode 'respons'. */
'use strict';
const { makeType } = require('../_shared/kit-sv-3a.js');
const { PAGES } = require('../_shared/skriva-sv-3a.js');
module.exports = makeType(PAGES, {
  id: "G3-750", slug: "response-two-stars-and-a-wish", mode: "respons", exerciseType: "picture-writing",
  i18n: { en: { title: "Response: Two Stars and a Wish (Swedish)", instruction: "Read your friend's text and go through the checklist. Write two stars and a wish in your own words. The writer writes what they will change." } },
});
