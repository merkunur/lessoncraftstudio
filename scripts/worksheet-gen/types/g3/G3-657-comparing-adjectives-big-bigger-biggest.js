/** G3-657 — Adjektive steigern: groß, größer, am größten (Batch DE-3a, Daily Teaching System Stage F-3, 2026-12-07; line de-3-230; German only). lit-de-3a.js mode 'steigerung'. */
'use strict';
const { makeLitDe3aType } = require('../_shared/lit-de-3a.js');
module.exports = makeLitDe3aType({
  id: "G3-657", slug: "comparing-adjectives-big-bigger-biggest", mode: "steigerung", exerciseType: "word-classes",
  i18n: { en: { title: "Comparing Adjectives: Big, Bigger, Biggest (German)", instruction: "Under each staircase, write the comparative and the superlative. Watch for the umlaut. Fill in the table and put in \"als\" or \"wie\"." } },
});
