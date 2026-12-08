/** Level Set config: Year pages, German Sachunterricht batch SU-2, part b (Daily Teaching System), 2026-12-08. PDF only.
 *  The seven Klasse 2 Sachunterricht types of SU-2 that waited for drawings, G2-677, 679, 681, 691, 693, 696, 702
 *  (types/_shared/su-de-2*.js): ads and media, village or town, the scooter course, what dissolves in water, a lunch
 *  without waste, meadow plants (and the two poisonous ones), building to a plan and what buildings are made of. Their
 *  pictures are art batch B's page drawings (colour-art overlay sachunterricht/<noun>, installed and locked 2026-12-08);
 *  one German Grundschullehrerin read every level. German only. Themeless: a copy = a seed. Noindex. */
'use strict';
const LOC = {"G2-677":"de","G2-679":"de","G2-681":"de","G2-691":"de","G2-693":"de","G2-696":"de","G2-702":"de"};
module.exports = {
  prefix: 'yfl',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 0.5,
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-08: Year pages, German Sachunterricht SU-2 (part b). Klasse 2 Sachunterricht page types (ads and media, village or town, the scooter course, what dissolves in water, a lunch without waste, meadow plants, building to a plan), three levels, never indexed.',
  faces: Object.fromEntries(Object.keys(LOC).map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => LOC[id] === loc,
};
