/** K-960 — Unsere Gruppenregeln (Batch DE-SU-A, German Vorschule Sachthemen, Daily Teaching System, 2026-12-16; NEEDS de-su-1; German only). su-de-k.js mode 'regeln'. */
'use strict';
const { makeSuDeKType } = require('../_shared/su-de-k.js');
module.exports = makeSuDeKType({
  id: "K-960", slug: "our-group-rules", mode: "regeln", exerciseType: "science-sort",
  i18n: { en: { title: "Our Group Rules (German)", instruction: 'A German Vorschule page: an adult reads every word aloud.' } },
});
