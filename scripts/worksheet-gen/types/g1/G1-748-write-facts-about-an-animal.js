/** G1-748 — Skriva fakta om ett djur (Batch SV-B, Daily Teaching System Stage F-3, 2026-11-29; line sv-1-335; Swedish only). skriva-sv.js mode 'fakta'. */
'use strict';
const { makeSkrivaType } = require('../_shared/skriva-sv.js');
module.exports = makeSkrivaType({
  id: "G1-748", slug: "write-facts-about-an-animal", mode: "fakta", exerciseType: "animal-fact-file",
  i18n: { en: { title: "Write Facts About an Animal (Swedish)", instruction: "Choose an animal. Write its name in the plural as the heading, for example Foxes. Write a sentence at each sign: where they live, what they eat and what they look like. Draw the animal and write a caption." } },
});
