/** G3-214 — Verkehrszeichen und Regeln für Radfahrer (Batch DE-G6, Daily Teaching System, 2026-12-21; German only). su-de-g6.js mode 'radverkehr'. */
'use strict';
const { makeG6Type } = require('../_shared/su-de-g6.js');
module.exports = makeG6Type({
  id: "G3-214", slug: "traffic-signs-and-rules-for-cyclists", mode: "radverkehr", band: "G3", exerciseType: "road-safety",
  i18n: { en: { title: "Traffic Signs and Rules for Cyclists (German)", instruction: "Tick what the sign means and who goes first at the crossing." } },
  skillSentence: { de: { full: "Die Kinder lernen Verkehrszeichen, Vorfahrtsregeln und Handzeichen für Radfahrer kennen und wenden sie an Kreuzungen an.", short: "Verkehrszeichen und Regeln für Radfahrer." } },
});
