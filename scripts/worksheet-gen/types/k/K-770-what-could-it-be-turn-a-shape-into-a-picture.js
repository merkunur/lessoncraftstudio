/** K-770 — What Could It Be? Turn a Shape Into a Picture (English C3 batch T4, Daily Teaching System, 2026-12-15; line 3 P-ATL 12; unit p-theme-all-about-me; American English only). curr-en-t4.js mode 'starter'. */
'use strict';
const { makeCurrEnT4Type } = require('../_shared/curr-en-t4.js');
// German page (Batch DE-KITA, 2026-12-16): the English build unchanged; German texts in data/kita/kita-de-german.js
const { germanKita } = require('../_shared/kita-de-german.js');
module.exports = germanKita(makeCurrEnT4Type({
  id: "K-770", slug: "what-could-it-be-turn-a-shape-into-a-picture", mode: "starter", exerciseType: "all-about-me",
  i18n: { en: { title: "What Could It Be? Turn a Shape Into a Picture", instruction: "Turn each of the four shapes into a picture of your own. Tell your teacher what each one is." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'K-770'));
