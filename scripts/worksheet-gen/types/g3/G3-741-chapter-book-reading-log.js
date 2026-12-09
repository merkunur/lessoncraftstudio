/** G3-741 — Kapitelbok och läslogg (Batch SV-3a, Daily Teaching System Stage F-3, 2026-12-09; line sv-3-383; Swedish only). lasa-sv-3a.js mode 'logg'. */
'use strict';
const { makeType } = require('../_shared/kit-sv-3a.js');
const { PAGES } = require('../_shared/lasa-sv-3a.js');
module.exports = makeType(PAGES, {
  id: "G3-741", slug: "chapter-book-reading-log", mode: "logg", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Chapter Book and Reading Log (Swedish)", instruction: "Fill in the log after each chapter: what happened, a thought or a question and a small picture. Last, write what you thought of the book and why." } },
});
