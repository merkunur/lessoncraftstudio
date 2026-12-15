/** G3-899 — Heroes: Garcia, Lovell, the Four Chaplains, Tubman and Beamer (English Texas batch TX2, Daily Teaching System, 2026-12-15; SS.3.11.A, SS.3.11.B; unit g3-citizens-rules-and-laws; American English only; a sensitive topic, told as Texas social studies books tell it). curr-en-tx2.js, bank data/curr-en/tx2-g3.js. */
'use strict';
const { makeTx2Type } = require('../_shared/curr-en-tx2.js');
module.exports = makeTx2Type({
  id: "G3-899", slug: "heroes-garcia-lovell-the-four-chaplains-tubman-beamer",
  i18n: { en: { title: "Heroes: Garcia, Lovell, the Four Chaplains, Tubman and Beamer", instruction: "Read the box. Check what each hero did." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-899"));
