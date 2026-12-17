/** G2-833 — A Map With a Key and a Route (English Texas batch TX2, Daily Teaching System, 2026-12-15; SS.2.3.B; unit g2-maps-and-our-world; American English only). curr-en-tx2.js, bank data/curr-en/tx2-g2.js. */
'use strict';
const { makeTx2Type } = require('../_shared/curr-en-tx2.js');
// German page (Batch DE-SU-C, 2026-12-17): the English build unchanged; German texts in data/sach/su-de-2c-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeTx2Type({
  id: "G2-833", slug: "a-map-with-a-key-and-a-route",
  i18n: { en: { title: "A Map With a Key and a Route", instruction: "Read the map and its key. Circle where the route starts and ends." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G2-833"));
