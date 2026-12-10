/** G3-778 — Samma mening på olika sätt: tonfall och kroppsspråk (Batch SV-3b, Daily Teaching System Stage F-3, 2026-12-09; line sv-3-420; Swedish only). tala-sv-3b.js mode 'tonfall'. */
'use strict';
const { makeType } = require('../_shared/kit-sv-3b.js');
const { PAGES } = require('../_shared/tala-sv-3b.js');
module.exports = makeType(PAGES, {
  id: "G3-778", slug: "same-sentence-different-ways", mode: "tonfall", exerciseType: "feelings",
  i18n: { en: { title: "The Same Sentence in Different Ways (Swedish)", instruction: "Cut out six sentence cards and six feeling cards. Say the sentence with the feeling. Draw the face and write what the sentence meant." } },
});
