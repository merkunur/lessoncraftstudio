/** G3-725 — Strom erzeugen und Energie sparen (Batch SU-3, German Sachunterricht Klasse 3, Daily Teaching System, 2026-12-08; lesson de-su-3-020; German only). su-de-3.js mode 'energie'. */
'use strict';
const { makeSuDe3Type } = require('../_shared/su-de-3.js');
module.exports = makeSuDe3Type({
  id: "G3-725", slug: "making-electricity-and-saving-energy", mode: "energie", exerciseType: "science-sort",
  i18n: { en: { title: "Making Electricity and Saving Energy (German)", instruction: "Check: is it renewable, or will it run out one day? Check whether it saves energy, and answer the question." } },
});
// NOSO-3 (2026-12-21): a Swedish build prints the Swedish NO/SO page of lesson sv-so-3-077; every other build is unchanged.
module.exports = require('../_shared/noso-sv-3.js').withSwedish3(module.exports, "energi");
