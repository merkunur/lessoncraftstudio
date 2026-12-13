/** G2-749 — Sverige och Norden på kartan (Batch NOSO-2, Swedish SO åk 2, Daily Teaching System, 2026-12-10; lesson sv-so-2-041; Swedish only). noso-sv-2.js mode 'norden'. */
'use strict';
const { makeNoso2Type } = require('../_shared/noso-sv-2.js');
module.exports = makeNoso2Type({
  id: "G2-749", slug: "sweden-and-the-nordic-countries-on-the-map", mode: "norden", exerciseType: "maps", gradeBand: "G2",
  i18n: { en: { title: "Sweden and the Nordic Countries on the Map (Swedish)", instruction: "Write the letter of each Nordic country. Check which country lies west, east or south of Sweden." } },
});
