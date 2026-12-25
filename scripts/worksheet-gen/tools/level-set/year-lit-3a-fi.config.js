/** Level Set config: Year pages, Finnish 3. luokka, units 1 to 8, batch fi-lit-3a (Daily Teaching System), 2026-12-24. PDF only.
 *  51 types: Finnish pages of other languages' types (types/_shared/native/fi.lit-3a.js), five new Finnish types (G3-013 to G3-017) and
 *  the verb table G2-485, in the order of the year (frontend/content/units/lists/fi-literacy-3.json).
 *  Themeless: a copy = a seed; five copies of a level differ (qa/verify-fi-lit-3a.js). Every Finnish face is NEW. Noindex. */
'use strict';
const IDS = ('G3-676 G3-269 G3-737 G3-738 G3-739 G3-740 G3-678 G3-741 G3-670 G3-671 G3-672 G3-003 G3-973 G3-501 G3-442 G3-548 '
  + 'G3-013 G3-151 G3-014 G3-984 G2-486 G3-657 G2-485 G1-063 G3-654 G3-060 G3-015 G3-743 G3-454 G3-744 G3-745 G3-748 '
  + 'G3-746 G3-004 G3-837 G3-749 G3-750 G3-751 G3-979 G3-752 G3-753 G3-684 G3-757 G3-770 G3-016 G3-154 G3-441 G3-017 '
  + 'G3-769 G3-103 G3-668').split(' ');
module.exports = {
  prefix: 'yrd',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 1,         // the pages themselves keep the copies apart (qa/verify-fi-lit-3a.js, section 3)
  seeds: 60,
  allowFewer: true,
  seedVariants: {"G2-485":{"1":[1,2,4,8,9]}},   // the verb table draws one verb on level 1: these seeds give five verbs (the wave carries them)
  note: 'Level Set 2026-12-24: Year pages, Finnish 3. luokka, units 1 to 8 (äidinkieli ja kirjallisuus). 51 page types in Finnish, three levels each, PDF only.',
  faces: Object.fromEntries(IDS.map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => loc === 'fi' && IDS.includes(id),
};
