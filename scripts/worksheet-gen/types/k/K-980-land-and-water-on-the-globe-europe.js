/** K-980 — Land und Wasser auf dem Globus (Batch DE-SU-A, German Vorschule Sachthemen, 2026-12-16; lesson «Land und Wasser
 * auf dem Globus», dek-unterwegs). The German-only twin of K-722 (Land and Water), whose globe faces the Americas and asks
 * for the United States: the K-722 layout (dk-social-k.js mode 'sk-globe') with a globe facing the Atlantic, Europe and
 * Africa (data/sach/globe-europa.js, generated from the same Natural Earth land as the English globe; land 38 % of the
 * disc, so «more water» stays the one right answer) and the star for Germany. German only. */
'use strict';
const { makeSkType } = require('../_shared/dk-social-k.js');
const { germanTwin } = require('../_shared/su-de-k-german.js');
module.exports = germanTwin('K-980', () => makeSkType({
  id: 'K-980', slug: 'land-and-water-on-the-globe-europe', mode: 'sk-globe', exerciseType: 'maps',
  difficulty: {"1":{"big":true,"dots":true},"2":{"more":true},"3":{"more":true,"star":true}},
  i18n: { en: { title: "Land and Water on the Globe (German)", instruction: "Color the water blue and the land green. Is there more water or more land?" } },
}));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-980'));
