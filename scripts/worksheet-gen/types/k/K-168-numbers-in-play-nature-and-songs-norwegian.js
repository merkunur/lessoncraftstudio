/** K-168: Tall i lek, natur, musikk og eventyr (batch gaps-nl-no, Daily Teaching System, 2026-12-23; Norwegian only, 1. trinn). Page: native/_gaps-no-tall.js, mode 'tall'. */
'use strict';
const { makeType } = require('../_shared/native/_gaps-nl-no-kit.js');
module.exports = makeType({
  id: 'K-168', slug: 'numbers-in-play-nature-and-songs-norwegian', gradeBand: 'K', exerciseType: 'counting-pictures', age: '6-8',
  i18n: { en: { title: "Numbers in Play, Nature, Music and Tales (Norwegian)", instruction: "Listen to the tale, clap the rhythm and write how many." }, no: { title: "Tall i lek, natur, musikk og eventyr", instruction: "Hør på eventyret, klapp rytmen, og skriv hvor mange." } },
  skillSentence: { no: { full: "Finne og telle mengder i lek, natur, kunst, musikk og eventyr.", short: "Finne og telle mengder i lek, natur, kunst, musikk og eventyr." } },
}, require('../_shared/native/_gaps-no-tall.js').PAGES['K-168']);
