/** Level Set config: Year pages, English Texas batch TX3 (Daily Teaching System, English E5 Texas C2), 2026-12-15. PDF only.
 *  The 71 new English math and science page types for the Texas TEKS (Chapters 111 and 112) lines no English page
 *  taught: number sense, strategies, measurement, money and personal financial literacy, forces, matter and energy,
 *  earth and space, rocks, soil and water, plants and animals. One Texas K-3 teacher read them and I read a sample
 *  (stage-f/curr-en/tx-c2/tx3/REVIEW-TX3.tsv, every finding applied at the source). Themeless: a copy = a seed. Noindex. */
'use strict';
const IDS = ["K-820", "K-821", "K-822", "K-823", "K-824", "K-825", "K-826", "K-827", "K-828", "K-829", "G1-860", "G1-861", "G1-862", "G1-863", "G1-864", "G1-865", "G1-866", "G1-867", "G1-868", "G1-869", "G1-870", "G1-871", "G1-872", "G1-873", "G1-874", "G1-875", "G1-876", "G1-877", "G2-840", "G2-841", "G2-842", "G2-843", "G2-844", "G2-845", "G2-846", "G2-847", "G2-848", "G2-849", "G2-850", "G2-851", "G2-852", "G2-853", "G2-854", "G2-855", "G2-856", "G2-857", "G2-858", "G2-859", "G2-860", "G3-905", "G3-906", "G3-907", "G3-908", "G3-909", "G3-910", "G3-911", "G3-912", "G3-913", "G3-914", "G3-915", "G3-916", "G3-917", "G3-918", "G3-919", "G3-920", "G3-921", "G3-922", "G3-923", "G3-924", "G3-925", "G3-926"];
const LOC = Object.fromEntries(IDS.map((id) => [id, 'en']));
module.exports = {
  prefix: 'ycg',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 0.5,
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-15: Year pages, English Texas batch TX3. K-3 math and science pages for the Texas TEKS: number sense, strategies, measurement, money and personal financial literacy, forces, matter and energy, earth and space, rocks, soil and water, plants and animals.',
  faces: Object.fromEntries(Object.keys(LOC).map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => LOC[id] === loc,
};
