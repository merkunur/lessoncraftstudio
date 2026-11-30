/** G1-731 — Handstil: börja rätt och följ skrivlinjen (Batch SV-B, Daily Teaching System Stage F-3, 2026-11-29; line sv-1-298; Swedish only). skriva-sv.js mode 'handstil'. */
'use strict';
const { makeSkrivaType } = require('../_shared/skriva-sv.js');
module.exports = makeSkrivaType({
  id: "G1-731", slug: "handwriting-start-right-letter-families", mode: "handstil", exerciseType: "lowercase-letter-tracing",
  i18n: { en: { title: "Handwriting: Start Right and Follow the Line (Swedish)", instruction: "Start at the dot and follow the arrow. Trace the first letter and write three by yourself. Last, ring your finest letter on each row." } },
});
