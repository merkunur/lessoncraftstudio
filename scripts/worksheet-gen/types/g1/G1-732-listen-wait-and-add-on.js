/** G1-732 — Lyssna, vänta och bygga vidare (Batch SV-B, Daily Teaching System Stage F-3, 2026-11-29; line sv-1-305; Swedish only). samtal-sv.js mode 'samtalskort'. */
'use strict';
const { makeSamtalType } = require('../_shared/samtal-sv.js');
module.exports = makeSamtalType({
  id: "G1-732", slug: "listen-wait-and-add-on", mode: "samtalskort", exerciseType: "feelings",
  i18n: { en: { title: "Listen, Wait and Add On (Swedish)", instruction: "Look at the talk card. After the talk, tick the box at what you did. Draw what your friend said and what you added." } },
});
