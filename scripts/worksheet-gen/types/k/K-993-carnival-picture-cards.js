/** K-993 — Bildkarten Fasching: Verkleiden und Feiern (Batch DE-KITA, German Kita Themen, Daily Teaching System, 2026-12-16; NEEDS de-p-10; German only). kita-de.js mode 'fasching'. */
'use strict';
const { makeKitaDeType } = require('../_shared/kita-de.js');
module.exports = makeKitaDeType({
  id: "K-993", slug: "carnival-picture-cards", mode: "fasching", exerciseType: "picture-word-cards",
  i18n: { en: { title: "Carnival Picture Cards (German)", instruction: 'A German Kita page: an adult reads every word aloud.' } },
});
