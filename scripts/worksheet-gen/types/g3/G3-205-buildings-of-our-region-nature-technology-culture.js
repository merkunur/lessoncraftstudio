/** G3-205 — Bauwerke unserer Region: Natur, Technik, Kultur (Batch DE-G6, Daily Teaching System, 2026-12-21; German only). su-de-g6.js mode 'bauwerke'. */
'use strict';
const { makeG6Type } = require('../_shared/su-de-g6.js');
module.exports = makeG6Type({
  id: "G3-205", slug: "buildings-of-our-region-nature-technology-culture", mode: "bauwerke", band: "G3", exerciseType: "science-match",
  i18n: { en: { title: "Buildings of Our Region: Nature, Technology, Culture (German)", instruction: "Connect and tick what you know about the buildings." } },
  skillSentence: { de: { full: "Die Kinder erklären an Beispielen, wie Lage und Baustoffe der Region, Bautechnik und Bedeutung bekannter Brücken, Burgen und Kirchen zusammenhängen.", short: "Bedeutende Bauwerke und ihre Region." } },
});
