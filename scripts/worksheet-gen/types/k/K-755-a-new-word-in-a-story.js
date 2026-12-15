/** K-755 — A New Word in a Story: Ask What It Means (English C3 batch T2, Daily Teaching System, 2026-12-14; line 6 RL.K.4; unit k-reading-stories; American English only). curr-en-t2.js mode 'knew:story'. */
'use strict';
const { makeCurrEnT2Type } = require('../_shared/curr-en-t2.js');
module.exports = makeCurrEnT2Type({
  id: "K-755", slug: "a-new-word-in-a-story", mode: "knew:story", exerciseType: "reading-comprehension",
  i18n: { en: { title: "A New Word in a Story: Ask What It Means", instruction: "Listen to each little story. Ask: What does the new word mean? Circle the picture that shows it." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'K-755'));
