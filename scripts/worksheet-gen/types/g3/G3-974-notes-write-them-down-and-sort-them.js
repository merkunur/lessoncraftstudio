/** G3-974 — Stichwörter notieren und ordnen (Batch DE-LIT-B, Daily Teaching System G5b, 2026-12-16; twin of G3-556/G3-557 (3:take-notes-and-sort); German only). lit-de-litb.js mode 'stichwoerter'. */
'use strict';
const { makeLitDeLitbType } = require('../_shared/lit-de-litb.js');
module.exports = makeLitDeLitbType({
  id: "G3-974", slug: "notes-write-them-down-and-sort-them", mode: "stichwoerter", exerciseType: "animal-fact-file",
  i18n: { en: { title: "Notes: Write Them Down and Sort Them (German)", instruction: "Read the fact text. Sort each note under one of four headings." } },
});
