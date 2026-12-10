/** K-746 — Allemansrätten: får jag göra så? (Batch NOSO-1, Swedish NO förskoleklass, Daily Teaching System, 2026-12-09; lesson sv-no-k-005; Swedish only). noso-sv-1.js mode 'alleman'. */
'use strict';
const { makeNosoType } = require('../_shared/noso-sv-1.js');
module.exports = makeNosoType({
  id: "K-746", slug: "allemansratten-may-i-do-that", mode: "alleman", exerciseType: "science-sort", gradeBand: "K",
  i18n: { en: { title: "Allemansrätten: May I Do That? (Swedish)", instruction: "Read. May you do that in nature? Check may or may not." } },
});
