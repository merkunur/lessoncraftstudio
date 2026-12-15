/** G3-832 — Check, Stay on Topic, Link Your Comment (English C3 batch T3, Daily Teaching System, 2026-12-14; line 26 SL.3.1.c; unit g3-stories-evidence-lessons-characters; American English only). curr-en-t3.js mode 'talkmoves'. */
'use strict';
const { makeCurrEnT3Type } = require('../_shared/curr-en-t3.js');
module.exports = makeCurrEnT3Type({
  id: "G3-832", slug: "check-stay-on-topic-link-your-comment", mode: "talkmoves", exerciseType: "sentence-building",
  i18n: { en: { title: "Check, Stay on Topic, Link Your Comment", instruction: "Sort what each student says. Then use a talk starter to write a comment that links." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G3-832'));
