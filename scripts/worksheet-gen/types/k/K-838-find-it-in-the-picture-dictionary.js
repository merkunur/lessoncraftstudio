/** K-838 — Find It in the Picture Dictionary (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.K.3.A; unit k-first-words-to-read; American English only). curr-en-tx4.js, bank data/curr-en/tx4-k.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "K-838", slug: "find-it-in-the-picture-dictionary", exerciseType: "alphabetical-order",
  i18n: { en: { title: "Find It in the Picture Dictionary", instruction: "Find each picture in the dictionary. Circle the letter of its page." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-838"));
