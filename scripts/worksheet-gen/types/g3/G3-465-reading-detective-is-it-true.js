/** G3-465 — Lesedetektiv: Stimmt das? (Batch DE-LIT-C2, Daily Teaching System, 2026-12-17; German only). lit-de-c2.js mode 'detektiv'. */
'use strict';
const { makeLitC2Type } = require('../_shared/lit-de-c2.js');
module.exports = makeLitC2Type({
  id: "G3-465", slug: "reading-detective-is-it-true", mode: "detektiv", band: "G3", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Reading Detective: Is It True? (German)", instruction: "Tick: true, not true or not in the text? Write the sentence number." } },
});
