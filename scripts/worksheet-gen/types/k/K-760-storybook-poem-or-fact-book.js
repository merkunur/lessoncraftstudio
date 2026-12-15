/** K-760 — Storybook, Poem, or Fact Book? (English C3 batch T2, Daily Teaching System, 2026-12-14; line 7 RL.K.5; unit k-reading-stories; American English only). curr-en-t2.js mode 'kkinds'. */
'use strict';
const { makeCurrEnT2Type } = require('../_shared/curr-en-t2.js');
module.exports = makeCurrEnT2Type({
  id: "K-760", slug: "storybook-poem-or-fact-book", mode: "kkinds", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Storybook, Poem, or Fact Book?", instruction: "Listen to each little page. Is it a storybook, a poem, or a fact book? Check the box." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'K-760'));
