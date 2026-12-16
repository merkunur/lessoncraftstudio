/** K-992 — Die Faschingsmaske: Male die andere Hälfte (Batch DE-KITA, German Kita Themen, Daily Teaching System, 2026-12-16; NEEDS de-p-9; German only). kita-de.js mode 'maske'. */
'use strict';
const { makeKitaDeType } = require('../_shared/kita-de.js');
module.exports = makeKitaDeType({
  id: "K-992", slug: "carnival-mask-draw-the-other-half", mode: "maske", exerciseType: "symmetry",
  i18n: { en: { title: "The Carnival Mask: Draw the Other Half (German)", instruction: 'A German Kita page: an adult reads every word aloud.' } },
});
