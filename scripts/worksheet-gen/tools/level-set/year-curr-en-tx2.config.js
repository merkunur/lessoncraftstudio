/** Level Set config: Year pages, English Texas batch TX2 (Daily Teaching System, English E5 Texas C2), 2026-12-15. PDF only.
 *  The 45 new English social studies page types for the Texas TEKS (Chapter 113) lines no English page taught:
 *  patriotic holidays and both pledges, Texas and US symbols, historical figures and heroes, maps of Texas and the
 *  United States, celebrations and traditions, government and citizenship, producers, consumers and money. One Texas
 *  K-3 teacher read them and I read a sample (stage-f/curr-en/tx-c2/tx2/REVIEW-TX2.tsv, every finding applied at the
 *  source). Themeless: a copy = a seed. Noindex. */
'use strict';
const IDS = ["K-810", "K-811", "K-812", "K-813", "K-814", "G1-845", "G1-846", "G1-847", "G1-848", "G1-849", "G1-850", "G1-851", "G1-852", "G1-853", "G1-854", "G1-855", "G2-820", "G2-821", "G2-822", "G2-823", "G2-824", "G2-825", "G2-826", "G2-827", "G2-828", "G2-829", "G2-830", "G2-831", "G2-832", "G2-833", "G2-834", "G2-835", "G2-836", "G2-837", "G3-890", "G3-891", "G3-892", "G3-893", "G3-894", "G3-895", "G3-896", "G3-897", "G3-898", "G3-899", "G3-900"];
const LOC = Object.fromEntries(IDS.map((id) => [id, 'en']));
module.exports = {
  prefix: 'ycf',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 0.5,
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-15: Year pages, English Texas batch TX2. K-3 social studies pages for the Texas TEKS: patriotic holidays and both pledges, symbols, historical figures and heroes, maps of Texas and the United States, celebrations, government and citizenship, producers, consumers and money.',
  faces: Object.fromEntries(Object.keys(LOC).map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => LOC[id] === loc,
};
