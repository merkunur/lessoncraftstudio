/** G1-740 — Skriva om mig själv (Batch SV-B, Daily Teaching System Stage F-3, 2026-11-29; line sv-1-326; Swedish only). skriva-sv.js mode 'ommig'. */
'use strict';
const { makeSkrivaType } = require('../_shared/skriva-sv.js');
module.exports = makeSkrivaType({
  id: "G1-740", slug: "writing-about-me", mode: "ommig", exerciseType: "all-about-me",
  i18n: { en: { title: "Writing About Myself (Swedish)", instruction: "Draw yourself in the frame. Read the start of the sentence and finish the whole sentence. Sound out the words as you spell." } },
});
