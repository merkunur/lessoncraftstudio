/** G2-742 — Artjakt i skogen: fältblad med bildnyckel (Batch NOSO-2, Swedish NO åk 2, Daily Teaching System, 2026-12-10; lesson sv-no-2-039; Swedish only). noso-sv-2.js mode 'artjakt'. */
'use strict';
const { makeNoso2Type } = require('../_shared/noso-sv-2.js');
// German page (Batch DE-SU-D, 2026-12-17): the Swedish build unchanged; German texts in data/sach/su-de-3d-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeNoso2Type({
  id: "G2-742", slug: "species-hunt-in-the-forest", mode: "artjakt", exerciseType: "science-sort", gradeBand: "G2",
  i18n: { en: { title: "Species Hunt in the Forest: a Field Sheet with a Picture Key (Swedish)", instruction: "Tick the species you find in the forest. Check whether each is a tree, another plant, an animal or a fungus." } },
}), 'sv');
