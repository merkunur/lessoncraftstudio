/** G3-208 — Unser Klassenzimmer als Modell (Batch DE-G6, Daily Teaching System, 2026-12-21; German only). su-de-g6.js mode 'modell'. */
'use strict';
const { makeG6Type } = require('../_shared/su-de-g6.js');
module.exports = makeG6Type({
  id: "G3-208", slug: "our-classroom-as-a-model", mode: "modell", band: "G3", exerciseType: "maps",
  i18n: { en: { title: "Our Classroom as a Model (German)", instruction: "Tick true or false. Work out the sizes for the model." } },
  skillSentence: { de: { full: "Die Kinder bauen ein einfaches Modell ihres Klassenzimmers und beschreiben, wie Modell und Wirklichkeit zusammenhängen (verkleinert, vereinfacht, von oben).", short: "Modell und Wirklichkeit vergleichen." } },
});
