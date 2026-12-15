/** G3-838 — Who Is It For? A News Report or a Letter to a Friend (English C3 batch T3, Daily Teaching System, 2026-12-14; line 32 W.3.4; unit g3-informative-writing-and-research; American English only). curr-en-t3.js mode 'task'. */
'use strict';
const { makeCurrEnT3Type } = require('../_shared/curr-en-t3.js');
module.exports = makeCurrEnT3Type({
  id: "G3-838", slug: "a-news-report-or-a-letter-to-a-friend", mode: "task", exerciseType: "sentence-building",
  i18n: { en: { title: "Who Is It For? A News Report or a Letter to a Friend", instruction: "Sort the sentences. Then number the newspaper sentences in order." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G3-838'));
