/** Level Set config: Year pages, German Sachunterricht batch SU-3 (Daily Teaching System), 2026-12-08. PDF only.
 *  27 new German Klasse 3 Sachunterricht types (G3-708 … G3-736 without G3-715 and G3-724, which wait for drawings) and the
 *  German pages of 6 types made German (G2-602, G2-596, G2-595, G3-629, G3-604, G3-609; su-de-3-german.js); one German
 *  Grundschullehrerin read them (6 must, 9 should applied). Themeless: a copy = a seed. Noindex. */
'use strict';
const LOC = {"G3-708":"de","G3-709":"de","G3-710":"de","G3-711":"de","G3-712":"de","G3-713":"de","G3-714":"de","G3-716":"de","G3-717":"de","G3-718":"de","G3-719":"de","G3-720":"de","G3-721":"de","G3-722":"de","G3-723":"de","G3-725":"de","G3-726":"de","G3-727":"de","G3-728":"de","G3-729":"de","G3-730":"de","G3-731":"de","G3-732":"de","G3-733":"de","G3-734":"de","G3-735":"de","G3-736":"de","G2-602":"de","G2-596":"de","G2-595":"de","G3-629":"de","G3-604":"de","G3-609":"de"};
module.exports = {
  prefix: 'yfm',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 0.5,
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-08: Year pages, German Sachunterricht SU-3. Klasse 3 Sachunterricht page types (children’s rights, voting, festivals, media, the forest, habitats, grain and bread, potatoes, food, water and weather, magnets, circuits, energy, the eye, body protection, maps, the safe bike, traffic, timelines, the Stone Age, local history, inventions) and the German pages of six melting, counting, feelings and screen-time types, three levels, never indexed.',
  faces: Object.fromEntries(Object.keys(LOC).map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => LOC[id] === loc,
};
