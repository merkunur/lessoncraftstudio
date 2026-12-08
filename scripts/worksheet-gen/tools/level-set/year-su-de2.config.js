/** Level Set config: Year pages, German Sachunterricht batch SU-2 (Daily Teaching System), 2026-12-08. PDF only.
 *  20 new German Klasse 2 Sachunterricht types (G2-676 … G2-702 without the seven that wait for drawings: G2-677, 679, 681, 691,
 *  693, 696, 702) and the German pages of 8 types made German (K-714, K-688, G1-630, G1-631, G1-634, G3-585, G2-600, G1-661;
 *  su-de-2-german.js); one German Grundschullehrerin read them (4 must, 10 should applied). Themeless: a copy = a seed. Noindex. */
'use strict';
const LOC = {"G2-676":"de","G2-678":"de","G2-680":"de","G2-682":"de","G2-683":"de","G2-684":"de","G2-685":"de","G2-686":"de","G2-687":"de","G2-688":"de","G2-689":"de","G2-690":"de","G2-692":"de","G2-694":"de","G2-695":"de","G2-697":"de","G2-698":"de","G2-699":"de","G2-700":"de","G2-701":"de","K-714":"de","K-688":"de","G1-630":"de","G1-631":"de","G1-634":"de","G3-585":"de","G2-600":"de","G1-661":"de"};
module.exports = {
  prefix: 'yfj',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 0.5,
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-08: Year pages, German Sachunterricht SU-2. Klasse 2 Sachunterricht page types (money, plans, the bus, air, weather and fire safety, Notruf 112, jobs, sun and shadow, water, saving energy, the schoolyard, meadow animals, food chains, tools, towers, vehicles) and the German pages of eight light, magnet, wind, family and plant types, three levels, never indexed.',
  faces: Object.fromEntries(Object.keys(LOC).map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => LOC[id] === loc,
};
