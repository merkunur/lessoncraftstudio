/** G3-216 — Hjärtat och pulsen: mät pulsen i vila och efter hopp (Batch NOSO-3, Swedish NO/SO åk 3, Daily Teaching System, 2026-12-21; lesson sv-no-3-058; Swedish only). noso-sv-3.js mode 'puls'. */
'use strict';
const { makeNoso3Type } = require('../_shared/noso-sv-3.js');
module.exports = makeNoso3Type({
  id: "G3-216", slug: "heart-and-pulse", mode: "puls", exerciseType: "science-sequence",
  i18n: { en: { title: "Heart and Pulse (Swedish)", instruction: "Count your pulse three times, write and color. Number the steps that bring oxygen to the muscles." } },
});
