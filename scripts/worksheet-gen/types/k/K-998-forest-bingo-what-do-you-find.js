/** K-998 — Wald-Bingo: Was entdeckst du im Wald? (Batch DE-KITA, German Kita Themen, Daily Teaching System, 2026-12-16; NEEDS de-p-15; German only). kita-de.js mode 'wald'. */
'use strict';
const { makeKitaDeType } = require('../_shared/kita-de.js');
module.exports = makeKitaDeType({
  id: "K-998", slug: "forest-bingo-what-do-you-find", mode: "wald", exerciseType: "bingo",
  i18n: { en: { title: "Forest Bingo: What Do You Find? (German)", instruction: 'A German Kita page: an adult reads every word aloud.' } },
});
