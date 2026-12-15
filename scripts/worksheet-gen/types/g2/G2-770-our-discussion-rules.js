/** G2-770 — Our Discussion Rules: Taking Turns to Talk and Listen (English C3 batch T3, Daily Teaching System, 2026-12-14; line 11 SL.2.1.a; unit g2-stories-beginnings-endings-and-versions; American English only). curr-en-t3.js mode 'rules'. */
'use strict';
const { makeCurrEnT3Type } = require('../_shared/curr-en-t3.js');
module.exports = makeCurrEnT3Type({
  id: "G2-770", slug: "our-discussion-rules", mode: "rules", exerciseType: "sentence-building",
  i18n: { en: { title: "Our Discussion Rules: Taking Turns to Talk and Listen", instruction: "Cut apart the role cards. Does each child keep the rules? Check. The Rule Checker keeps a tally during our talk." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G2-770'));
