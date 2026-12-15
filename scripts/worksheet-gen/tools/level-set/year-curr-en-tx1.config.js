/** Level Set config: Year pages, English Texas batch TX1 (Daily Teaching System, English E5 Texas C2), 2026-12-15. PDF only.
 *  The 55 new English health page types for the Texas Health Education TEKS (2022) lines no English page taught: germs,
 *  pests, nutrition and labels, allergies, chronic conditions, medicine and harmful substances, feelings and stress,
 *  friendships and bullying, learning needs, personal and online safety. One Texas K-3 teacher read them and I read the
 *  sensitive sample (stage-f/curr-en/tx-c2/tx1/REVIEW-TX1.tsv, every finding applied at the source). Themeless: a copy =
 *  a seed. Noindex. */
'use strict';
const IDS = ["K-800", "K-801", "K-802", "K-803", "K-804", "K-805", "K-806", "K-807", "K-808", "G1-830", "G1-831", "G1-832", "G1-833", "G1-834", "G1-835", "G1-836", "G1-837", "G1-838", "G1-839", "G1-840", "G1-841", "G2-800", "G2-801", "G2-802", "G2-803", "G2-804", "G2-805", "G2-806", "G2-807", "G2-808", "G2-809", "G2-810", "G2-811", "G2-812", "G2-813", "G2-814", "G2-815", "G2-816", "G2-817", "G3-870", "G3-871", "G3-872", "G3-873", "G3-874", "G3-875", "G3-876", "G3-877", "G3-878", "G3-879", "G3-880", "G3-881", "G3-882", "G3-883", "G3-884", "G3-885"];
const LOC = Object.fromEntries(IDS.map((id) => [id, 'en']));
module.exports = {
  prefix: 'yce',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 0.5,
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-15: Year pages, English Texas batch TX1. K-3 health pages for the Texas Health Education TEKS: germs and pests, nutrition, food labels and portions, allergies, chronic conditions, medicine safety, feelings and stress, friends and bullying, learning needs, personal and online safety.',
  faces: Object.fromEntries(Object.keys(LOC).map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => LOC[id] === loc,
};
