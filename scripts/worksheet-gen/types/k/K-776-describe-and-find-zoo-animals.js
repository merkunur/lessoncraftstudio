/** K-776 — Describe and Find: Zoo Animals (English C3 batch T4, Daily Teaching System, 2026-12-15; line 14 P-LC 3; unit p-theme-zoo; American English only). curr-en-t4.js mode 'describe'. */
'use strict';
const { makeCurrEnT4Type } = require('../_shared/curr-en-t4.js');
// German page (Batch DE-KITA, 2026-12-16): the English build unchanged; German texts in data/kita/kita-de-german.js
const { germanKita } = require('../_shared/kita-de-german.js');
module.exports = germanKita(makeCurrEnT4Type({
  id: "K-776", slug: "describe-and-find-zoo-animals", mode: "describe", exerciseType: "picture-vocabulary",
  i18n: { en: { title: "Describe and Find: Zoo Animals", instruction: "Tell your friend about your secret animal: color, size, body, how it moves. Add a detail if your friend is not sure." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'K-776'));
