/** G3-241 — Nyheter för barn: läs och skriv en nyhet (Batch NOSO-3, Swedish NO/SO åk 3, Daily Teaching System, 2026-12-21; lesson sv-so-3-076; Swedish only). noso-sv-3.js mode 'nyhet'. */
'use strict';
const { makeNoso3Type } = require('../_shared/noso-sv-3.js');
module.exports = makeNoso3Type({
  id: "G3-241", slug: "read-and-write-a-news-story", mode: "nyhet", exerciseType: "reading-comprehension",
  i18n: { en: { title: "News for Children: Read and Write a News Story (Swedish)", instruction: "Answer who, what, where, when and why in a few words." } },
});
