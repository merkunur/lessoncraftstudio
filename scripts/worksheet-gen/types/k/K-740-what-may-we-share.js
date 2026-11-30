/** K-740 — Vad får man dela? (Batch SV-B, Daily Teaching System Stage F-3, 2026-11-29; line sv-K-283; Swedish only). samtal-sv.js mode 'dela'. */
'use strict';
const { makeSamtalType } = require('../_shared/samtal-sv.js');
module.exports = makeSamtalType({
  id: "K-740", slug: "what-may-we-share", mode: "dela", exerciseType: "feelings",
  i18n: { en: { title: "What May We Share? (Swedish)", instruction: "Listen as your teacher reads about the picture. Is it okay? Colour the box with the happy face green. Should you stop and ask, or tell a grown-up? Colour the box with the stop sign red." } },
});
