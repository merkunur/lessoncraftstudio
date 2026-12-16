/** Level Set config: Year pages, English Texas batch TX5 (Daily Teaching System, English E5 Texas), 2026-12-16. PDF only.
 *  The 20 English page types for the last K-3 Texas TEKS lines nothing taught (TEKS statements without lettered parts,
 *  counted from 2026-12-15): coins, earth materials, Texas and U.S. history figures, inventors, writers and artists,
 *  independent reading, cursive answers, liquid volume or weight, health (dignity, foods that help us grow, online
 *  safety, media, poisoning, the senses, body systems, harm of substances). One Texas K-3 teacher read them and I read a
 *  sample (stage-f/curr-en/tx5/REVIEW-TX5.tsv, every finding applied at the source). Themeless: a copy = a seed. Noindex. */
'use strict';
const IDS = ["K-849", "K-850", "K-851", "K-852", "K-853", "K-854", "G1-895", "G1-896", "G1-897", "G2-881", "G2-882", "G2-883", "G2-884", "G3-949", "G3-950", "G3-951", "G3-952", "G3-953", "G3-954", "G3-955"];
const LOC = Object.fromEntries(IDS.map((id) => [id, 'en']));
module.exports = {
  prefix: 'yci',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 0.5,
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-16: Year pages, English Texas batch TX5. K-3 pages for the last Texas TEKS lines: coins, rocks soil and water, people who shaped Texas, independent reading, cursive, volume or weight, and health and safety.',
  faces: Object.fromEntries(Object.keys(LOC).map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => LOC[id] === loc,
};
