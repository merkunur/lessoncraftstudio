/** G3-211 — Unser Ort im Jahr 2040: Rollenspiel Gemeinderat (Batch DE-G6, Daily Teaching System, 2026-12-21; German only). su-de-g6.js mode 'rollenspiel'. */
'use strict';
const { makeG6Type } = require('../_shared/su-de-g6.js');
module.exports = makeG6Type({
  id: "G3-211", slug: "our-town-in-2040-council-role-play", mode: "rollenspiel", band: "G3", exerciseType: "read-and-do",
  i18n: { en: { title: "Our Town in 2040: Council Role Play (German)", instruction: "Tick the reasons for and against. Read the vote." } },
  skillSentence: { de: { full: "Die Kinder spielen eine Gemeinderatssitzung über die Zukunft ihres Ortes, vertreten eine Rolle mit Gründen und werten eine Abstimmung aus.", short: "Das Leben im Ort im Rollenspiel darstellen." } },
});
