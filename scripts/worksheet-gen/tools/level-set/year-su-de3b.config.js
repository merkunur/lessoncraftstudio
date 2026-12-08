/** Level Set config: Year pages, German Sachunterricht batch SU-3, part b (Daily Teaching System), 2026-12-08. PDF only.
 *  The two Klasse 3 Sachunterricht types of SU-3 that waited for drawings, G3-715 (recognising the cereal grains: wheat,
 *  rye, barley, oats and the maize cob) and G3-724 (staying safe with electricity: the Suchbild with four dangers)
 *  (types/_shared/su-de-3*.js). Their pictures are art batch C's page drawings (colour-art overlay sachunterricht/<noun>,
 *  installed and locked 2026-12-08); one German Grundschullehrerin read every level. German only. Themeless: a copy = a
 *  seed. Noindex. */
'use strict';
const LOC = {"G3-715":"de","G3-724":"de"};
module.exports = {
  prefix: 'yfn',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 0.5,
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-08: Year pages, German Sachunterricht SU-3 (part b). Klasse 3 Sachunterricht page types (recognising the cereal grains, staying safe with electricity), three levels, never indexed.',
  faces: Object.fromEntries(Object.keys(LOC).map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => LOC[id] === loc,
};
