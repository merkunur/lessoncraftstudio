/** G2-671 — Was mir an deinem Text gefällt: Rückmeldung geben (Batch DE-2b, Daily Teaching System Stage F-3, 2026-12-07; line de-2-213; German only). lit-de-2b.js mode 'rueckmeldung'. */
'use strict';
const { makeLitDe2bType } = require('../_shared/lit-de-2b.js');
module.exports = makeLitDe2bType({
  id: "G2-671", slug: "giving-feedback-on-a-text", mode: "rueckmeldung", exerciseType: "picture-writing",
  i18n: { en: { title: "What I Like About Your Text: Giving Feedback (German)", instruction: "Listen carefully when another child reads their text aloud. Write two stars: what do you like best? Which word is beautiful? Then write a wish." } },
});
