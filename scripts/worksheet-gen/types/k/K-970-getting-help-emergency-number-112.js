/** K-970 — Hilfe holen: der Notruf 112 (Batch DE-SU-A, German Vorschule Sachthemen, Daily Teaching System, 2026-12-16; NEEDS de-su-11; German only). su-de-k.js mode 'notruf'. */
'use strict';
const { makeSuDeKType } = require('../_shared/su-de-k.js');
module.exports = makeSuDeKType({
  id: "K-970", slug: "getting-help-emergency-number-112", mode: "notruf", exerciseType: "science-sort",
  i18n: { en: { title: "Getting Help: Emergency Number 112 (German)", instruction: 'A German Vorschule page: an adult reads every word aloud.' } },
});
