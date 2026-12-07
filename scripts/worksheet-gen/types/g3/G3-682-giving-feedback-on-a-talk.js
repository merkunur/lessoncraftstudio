/** G3-682 — Rückmeldung zu einem Vortrag geben (Batch DE-3b, Daily Teaching System Stage F-3, 2026-12-07; line de-3-266; German only). lit-de-3b.js mode 'rueckmeldung'. */
'use strict';
const { makeLitDe3bType } = require('../_shared/lit-de-3b.js');
module.exports = makeLitDe3bType({
  id: "G3-682", slug: "giving-feedback-on-a-talk", mode: "rueckmeldung", exerciseType: "picture-writing",
  i18n: { en: { title: "Giving Feedback on a Talk (German)", instruction: "Listen carefully to the talk. Circle a face for each sentence. Write down what was especially good and give a tip for next time." } },
});
