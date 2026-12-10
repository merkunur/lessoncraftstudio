/** K-750 — Det här är jag (Batch NOSO-1, Swedish SO förskoleklass, Daily Teaching System, 2026-12-09; lesson sv-so-k-001; Swedish only). noso-sv-1.js mode 'jag'. */
'use strict';
const { makeNosoType } = require('../_shared/noso-sv-1.js');
module.exports = makeNosoType({
  id: "K-750", slug: "this-is-me", mode: "jag", exerciseType: "all-about-me", gradeBand: "K",
  i18n: { en: { title: "This Is Me (Swedish)", instruction: "Draw yourself. Circle your hair and your eyes. Draw something you and a friend have in common." } },
});
