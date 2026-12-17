/** G3-447 — Kurzer oder langer Vokal? tt oder t, ie oder i (Batch DE-LIT-C2, Daily Teaching System, 2026-12-17; German only). lit-de-c2.js mode 'vokal'. */
'use strict';
const { makeLitC2Type } = require('../_shared/lit-de-c2.js');
module.exports = makeLitC2Type({
  id: "G3-447", slug: "short-or-long-vowel-tt-or-t-ie-or-i", mode: "vokal", band: "G3", exerciseType: "spelling-rules",
  i18n: { en: { title: "Short or Long Vowel? tt or t, ie or i (German)", instruction: "Circle the word that fits. Circle: ie or i?" } },
});
