/** G3-799 — Old Sources: Who Was It Made For, and Why? (English C3 batch T1, Daily Teaching System, 2026-12-14; D2.His.11.3-5; unit g3-using-historical-sources). curr-en-t1.js mode 't1-audience'. English only. */
'use strict';
const { makeT1Type } = require('../_shared/curr-en-t1.js');
module.exports = makeT1Type({
  id: 'G3-799', slug: 'who-was-it-made-for-and-why', mode: 't1-audience', exerciseType: 'reading-comprehension', gradeBand: 'G3',
  difficulty: { 1: {}, 2: {}, 3: {} },
  i18n: { en: { title: "Old Sources: Who Was It Made For, and Why?", instruction: "Read each old source. Circle who it was made for and why it was made." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G3-799'));
