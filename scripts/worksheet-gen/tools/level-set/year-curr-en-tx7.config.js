/** Level Set config: Year pages, English Texas batch TX7 (Daily Teaching System, English E5 Texas), 2026-12-16. PDF only.
 *  The 32 English page types for the objectives a review of the Texas checklist pages found only partly taught: CCVC
 *  spelling, story problem and solution, choosing and reading books, new words, scientist tools (pre-K); word partners,
 *  monitoring and fixing, poems, the author's tools, point of view, writing a poem, pronoun cases (grade 3); magnets,
 *  light, places, problem solving, germs and vaccines, sharp things, properties, bodies of water, life cycles, buying
 *  choices, Texas and US symbols, reduce-reuse-recycle, people changing the land, drought and flood, fossils, landforms,
 *  communities, people, goods and ideas on the move, refusing unhealthy food, bullying. One Texas teacher read them and I
 *  read a sample (stage-f/curr-en/tx7/REVIEW-TX7.tsv, every finding applied at the source). Themeless. Noindex. */
'use strict';
const IDS = ["K-892", "K-893", "K-894", "K-895", "K-896", "K-897", "K-898", "K-899", "K-900", "K-901", "K-902", "G1-898", "G1-899", "G1-900", "G1-901", "G1-902", "G2-885", "G2-886", "G3-956", "G3-957", "G3-958", "G3-959", "G3-960", "G3-961", "G3-962", "G3-963", "G3-964", "G3-965", "G3-966", "G3-967", "G3-968", "G3-969"];
const LOC = Object.fromEntries(IDS.map((id) => [id, 'en']));
module.exports = {
  prefix: 'yck',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 0.5,
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-16: Year pages, English Texas batch TX7. Pages for the Texas objectives the page review found only partly taught: phonics, stories and poems, point of view, pronouns, science tools, magnets, light, life cycles, symbols, recycling, landforms, communities, germs and vaccines, safety.',
  faces: Object.fromEntries(Object.keys(LOC).map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => LOC[id] === loc,
};
