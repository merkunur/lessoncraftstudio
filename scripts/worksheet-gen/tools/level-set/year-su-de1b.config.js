/** Level Set config: Year pages, German Sachunterricht batch SU-1, part b (Daily Teaching System), 2026-12-08. PDF only.
 *  The seven Klasse 1 Sachunterricht types of SU-1 that waited for drawings, G1-762 … G1-768 (types/_shared/su-de-1*.js):
 *  the Ernährungskreis, the harvest calendar, leaves and fruits of five trees, early spring flowers, festivals through the
 *  year, safe and dangerous places to cross, dog and cat body language. Their pictures are art batch A's page drawings
 *  (colour-art overlay sachunterricht/<noun>, installed and locked 2026-12-08); one German Grundschullehrerin read every
 *  level. German only. Themeless: a copy = a seed. Noindex. */
'use strict';
const LOC = {"G1-762":"de","G1-763":"de","G1-764":"de","G1-765":"de","G1-766":"de","G1-767":"de","G1-768":"de"};
module.exports = {
  prefix: 'yfk',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 0.5,
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-08: Year pages, German Sachunterricht SU-1 (part b). Klasse 1 Sachunterricht page types (the food circle, the harvest calendar, trees by leaf and fruit, early spring flowers, festivals through the year, safe places to cross, dog and cat body language), three levels, never indexed.',
  faces: Object.fromEntries(Object.keys(LOC).map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => LOC[id] === loc,
};
