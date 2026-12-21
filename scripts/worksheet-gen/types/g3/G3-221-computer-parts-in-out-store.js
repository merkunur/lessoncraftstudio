/** G3-221 — Datorns delar: matar in, matar ut eller lagrar (Batch NOSO-3, Swedish NO/SO åk 3, Daily Teaching System, 2026-12-21; lesson sv-no-3-069; Swedish only). noso-sv-3.js mode 'datorn'. */
'use strict';
const { makeNoso3Type } = require('../_shared/noso-sv-3.js');
module.exports = makeNoso3Type({
  id: "G3-221", slug: "computer-parts-in-out-store", mode: "datorn", exerciseType: "science-sort",
  i18n: { en: { title: "Parts of a Computer: In, Out or Store (Swedish)", instruction: "Write the names of the parts. Check whether they send in, send out or store." } },
});
