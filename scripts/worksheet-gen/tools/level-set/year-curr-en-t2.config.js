/** Level Set config: Year pages, English curriculum batch T2 (Daily Teaching System, English E5), 2026-12-14. PDF only.
 *  The 38 new English Kindergarten and Grade 1 literacy page types the curriculum triage asked for (types/_shared/
 *  curr-en-t2*.js): K-753 … K-767, G1-779 … G1-801. One US K-3 teacher read them and I read them
 *  (stage-f/curr-en/t2/REVIEW-T2.tsv, MY-READ-T2.tsv, every finding applied at the source). Themeless: a copy = a seed.
 *  Noindex. */
'use strict';
const IDS = ['K-753', 'K-754', 'K-755', 'K-756', 'K-757', 'K-758', 'K-759', 'K-760', 'K-761', 'K-762', 'K-763', 'K-764', 'K-765', 'K-766', 'K-767', 'G1-779', 'G1-780', 'G1-781', 'G1-782', 'G1-783', 'G1-784', 'G1-785', 'G1-786', 'G1-787', 'G1-788', 'G1-789', 'G1-790', 'G1-791', 'G1-792', 'G1-793', 'G1-794', 'G1-795', 'G1-796', 'G1-797', 'G1-798', 'G1-799', 'G1-800', 'G1-801'];
const LOC = Object.fromEntries(IDS.map((id) => [id, 'en']));
module.exports = {
  prefix: 'ycb',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 0.5,
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-14: Year pages, English curriculum batch T2. Kindergarten and Grade 1 literacy page types for Common Core objectives the year did not yet teach (word parts, real-life word connections, new words in stories and fact texts, authors and illustrators, kinds of text, talk rules, speaking and listening, shared research, nouns, verbs, prepositions, commas, repeated reading, key ideas, comparing texts and characters).',
  faces: Object.fromEntries(Object.keys(LOC).map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => LOC[id] === loc,
};
