/** G2-658 — So klingt meine Stimme: laut, leise, schnell, langsam (Batch DE-2b, Daily Teaching System Stage F-3, 2026-12-07; line de-2-180; German only). lit-de-2b.js mode 'stimme'. */
'use strict';
const { makeLitDe2bType } = require('../_shared/lit-de-2b.js');
module.exports = makeLitDe2bType({
  id: "G2-658", slug: "my-voice-loud-quiet-fast-slow", mode: "stimme", exerciseType: "feelings",
  i18n: { en: { title: "How My Voice Sounds: Loud, Quiet, Fast, Slow (German)", instruction: "Read each sentence. How do you say it? Circle the right signs for each sentence. Then say the sentence that way." } },
});
