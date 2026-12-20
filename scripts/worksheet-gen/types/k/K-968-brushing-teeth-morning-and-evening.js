/** K-968 — Zähne putzen: morgens und abends (Batch DE-SU-A, German Vorschule Sachthemen, Daily Teaching System, 2026-12-16; NEEDS de-su-9; German only). su-de-k.js mode 'zaehne'. */
'use strict';
const { makeSuDeKType } = require('../_shared/su-de-k.js');
module.exports = makeSuDeKType({
  id: "K-968", slug: "brushing-teeth-morning-and-evening", mode: "zaehne", exerciseType: "healthy-habits",
  i18n: { en: { title: "Brushing Teeth Morning and Evening (German)", instruction: 'A German Vorschule page: an adult reads every word aloud.' } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-968'));
