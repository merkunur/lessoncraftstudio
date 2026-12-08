/** Level Set config: Year pages, German Sachunterricht batch SU-1 (Daily Teaching System), 2026-12-08. PDF only.
 *  11 new German Klasse 1 Sachunterricht types G1-751 … G1-761 (types/_shared/su-de-1*.js) and the German pages of 11 types
 *  made German (K-702, K-706, K-707, K-710, K-712, K-713, K-716, K-726, G1-651, G1-657, G1-658; su-de-1-german.js); one German
 *  Grundschullehrerin read them (5 must, 10 should applied). G1-762 … G1-768 wait for drawings. Themeless: a copy = a seed. Noindex. */
'use strict';
const LOC = {"G1-751":"de","G1-752":"de","G1-753":"de","G1-754":"de","G1-755":"de","G1-756":"de","G1-757":"de","G1-758":"de","G1-759":"de","G1-760":"de","G1-761":"de","K-702":"de","K-706":"de","K-707":"de","K-710":"de","K-712":"de","K-713":"de","K-716":"de","K-726":"de","G1-651":"de","G1-657":"de","G1-658":"de"};
module.exports = {
  prefix: 'yfi',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 0.5,
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-08: Year pages, German Sachunterricht SU-1. Klasse 1 Sachunterricht page types (KAI, trees, a day, a timeline, the school way, cress, pets, animals in winter, being seen in the dark) and the German pages of eleven class-life and safety types, three levels, never indexed.',
  faces: Object.fromEntries(Object.keys(LOC).map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => LOC[id] === loc,
};
