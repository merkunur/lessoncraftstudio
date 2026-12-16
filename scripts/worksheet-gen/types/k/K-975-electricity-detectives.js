/** K-975 — Strom-Detektive: Was braucht Strom? (Batch DE-SU-A, German Vorschule Sachthemen, Daily Teaching System, 2026-12-16; NEEDS de-su-16; German only). su-de-k.js mode 'strom'. */
'use strict';
const { makeSuDeKType } = require('../_shared/su-de-k.js');
module.exports = makeSuDeKType({
  id: "K-975", slug: "electricity-detectives", mode: "strom", exerciseType: "science-sort",
  i18n: { en: { title: "Electricity Detectives (German)", instruction: 'A German Vorschule page: an adult reads every word aloud.' } },
});
