/** G3-936 — Capital Letters: Titles, Holidays, and Places (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.3.11.D.ix; unit g3-sentences-and-conventions; American English only). curr-en-tx4.js, bank data/curr-en/tx4-g3.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "G3-936", slug: "capital-letters-titles-holidays-places", exerciseType: "capitals-punctuation",
  i18n: { en: { title: "Capital Letters: Titles, Holidays, and Places", instruction: "Read the box. Check the sentence with the right capital letters." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-936"));
