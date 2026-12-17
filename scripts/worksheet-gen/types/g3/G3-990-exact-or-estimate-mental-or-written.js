/** G3-990 — Genau oder ungefähr? Kopf oder schriftlich? (Batch DE-MATH-C2, Daily Teaching System, 2026-12-17; German only). math-de-c2.js mode 'genauoder'. */
'use strict';
const { makeMathC2Type } = require('../_shared/math-de-c2.js');
module.exports = makeMathC2Type({
  id: "G3-990", slug: "exact-or-estimate-mental-or-written", mode: "genauoder", band: "G3", exerciseType: "mental-math",
  i18n: { en: { title: "Exact or estimate? Mental or written? (German)", instruction: "Circle how you calculate: mentally, with jottings or in columns. Work it out exactly." } },
});
