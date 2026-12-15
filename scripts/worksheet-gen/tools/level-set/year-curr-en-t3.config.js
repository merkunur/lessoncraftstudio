/** Level Set config: Year pages, English curriculum batch T3 (Daily Teaching System, English E5), 2026-12-14. PDF only.
 *  The 37 new English Grade 2 and Grade 3 literacy page types the curriculum triage asked for (types/_shared/
 *  curr-en-t3*.js): G2-760 … G2-776, G3-821 … G3-840. One US grade 2-3 teacher read them and I read them
 *  (stage-f/curr-en/t3/REVIEW-T3.tsv, every finding applied at the source). Themeless: a copy = a seed. Noindex. */
'use strict';
const IDS = ["G2-760", "G2-761", "G2-762", "G2-763", "G2-764", "G2-765", "G2-766", "G2-767", "G2-768", "G2-769", "G2-770", "G2-771", "G2-772", "G2-773", "G2-774", "G2-775", "G2-776", "G3-821", "G3-822", "G3-823", "G3-824", "G3-825", "G3-826", "G3-827", "G3-828", "G3-829", "G3-830", "G3-831", "G3-832", "G3-833", "G3-834", "G3-835", "G3-836", "G3-837", "G3-838", "G3-839", "G3-840"];
const LOC = Object.fromEntries(IDS.map((id) => [id, 'en']));
module.exports = {
  prefix: 'ycc',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 0.5,
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-14: Year pages, English curriculum batch T3. Grade 2 and Grade 3 literacy page types for Common Core objectives the year did not yet teach (collective nouns, reflexive pronouns, abstract nouns, formal and informal English, commas in addresses, root words, dictionaries and glossaries, author purpose and point of view, comparing texts, poems, discussion rules, asking and answering questions, interviews, planning a talk, endings).',
  faces: Object.fromEntries(Object.keys(LOC).map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => LOC[id] === loc,
};
