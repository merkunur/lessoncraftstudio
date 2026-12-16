/** K-995 — Ostereier mit Mustern: Male weiter (Batch DE-KITA, German Kita Themen, Daily Teaching System, 2026-12-16; NEEDS de-p-12; German only). kita-de.js mode 'ostereier'. */
'use strict';
const { makeKitaDeType } = require('../_shared/kita-de.js');
module.exports = makeKitaDeType({
  id: "K-995", slug: "easter-eggs-with-patterns", mode: "ostereier", exerciseType: "patterns",
  i18n: { en: { title: "Easter Eggs With Patterns (German)", instruction: 'A German Kita page: an adult reads every word aloud.' } },
});
