/** G3-810 — When Should I Speak Up for Health? (English C3 batch T1, Daily Teaching System, 2026-12-14; NHES.8.5.1; unit g3-healthy-body-healthy-choices). curr-en-t1.js mode 't1-speakup'. English only. */
'use strict';
const { makeT1Type } = require('../_shared/curr-en-t1.js');
module.exports = makeT1Type({
  id: 'G3-810', slug: 'when-should-i-speak-up', mode: 't1-speakup', exerciseType: 'healthy-habits', gradeBand: 'G3',
  difficulty: { 1: {}, 2: {}, 3: {} },
  i18n: { en: { title: "When Should I Speak Up for Health?", instruction: "Read each situation. Circle speak up or no need." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-810"));
