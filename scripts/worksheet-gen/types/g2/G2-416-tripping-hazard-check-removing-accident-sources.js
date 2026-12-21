/** G2-416 — Stolperfallen-Check: Unfallquellen beseitigen (Batch DE-G6, Daily Teaching System, 2026-12-21; German only). su-de-g6.js mode 'stolperfallen'. */
'use strict';
const { makeG6Type } = require('../_shared/su-de-g6.js');
module.exports = makeG6Type({
  id: "G2-416", slug: "tripping-hazard-check-removing-accident-sources", mode: "stolperfallen", band: "G2", exerciseType: "healthy-habits",
  i18n: { en: { title: "Tripping Hazard Check: Removing Accident Sources (German)", instruction: "Connect. Tick who removes the accident source." } },
  skillSentence: { de: { full: "Die Kinder finden Stolperfallen und andere Unfallquellen in Klassenzimmer und Wohnung und beseitigen sie selbst oder holen einen Erwachsenen.", short: "Unfallquellen finden und beseitigen." } },
});
