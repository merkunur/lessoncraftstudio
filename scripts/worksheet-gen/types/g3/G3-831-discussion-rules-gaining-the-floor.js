/** G3-831 — Discussion Rules: Gaining the Floor with Respect (English C3 batch T3, Daily Teaching System, 2026-12-14; line 25 SL.3.1.b; unit g3-stories-evidence-lessons-characters; American English only). curr-en-t3.js mode 'rules3'. */
'use strict';
const { makeCurrEnT3Type } = require('../_shared/curr-en-t3.js');
module.exports = makeCurrEnT3Type({
  id: "G3-831", slug: "discussion-rules-gaining-the-floor", mode: "rules3", exerciseType: "sentence-building",
  i18n: { en: { title: "Discussion Rules: Gaining the Floor with Respect", instruction: "Does each student follow the rules? Check. After our discussion, check what you did." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G3-831'));
