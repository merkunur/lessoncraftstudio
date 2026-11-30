/** K-736 — Mitt namn (Batch SV-B, Daily Teaching System Stage F-3, 2026-11-29; line sv-K-276; Swedish only). skriva-sv.js mode 'namn'. */
'use strict';
const { makeSkrivaType } = require('../_shared/skriva-sv.js');
module.exports = makeSkrivaType({
  id: "K-736", slug: "my-name-letters-and-dots", mode: "namn", exerciseType: "all-about-me",
  i18n: { en: { title: "My Name: Letters and Dots (Swedish)", instruction: "Copy your name on the empty line. Ring the letters of your name in the alphabet. Draw a dot for each letter and count the dots." } },
});
