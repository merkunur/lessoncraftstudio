/** G3-233 — Bronsåldern: tolka hällristningar (Batch NOSO-3, Swedish NO/SO åk 3, Daily Teaching System, 2026-12-21; lesson sv-so-3-063; Swedish only). noso-sv-3.js mode 'hallristning'. */
'use strict';
const { makeNoso3Type } = require('../_shared/noso-sv-3.js');
module.exports = makeNoso3Type({
  id: "G3-233", slug: "bronze-age-rock-carvings", mode: "hallristning", exerciseType: "science-match",
  i18n: { en: { title: "The Bronze Age: Reading Rock Carvings (Swedish)", instruction: "Write what the carving shows. Tick what bronze is made of." } },
});
