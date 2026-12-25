/** G3-197: Lohko-ohjelma ja toisto (batch fi-math-2, Daily Teaching System, 2026-12-24; Finnish only, 3. luokka). Page: native/_fi-math-2-ohjelma.js, mode 'toisto'. */
'use strict';
const { makeType } = require('../_shared/native/_fi-math-2-kit.js');
module.exports = makeType({
  id: 'G3-197', slug: 'block-program-with-repeat-finnish', gradeBand: 'G3', exerciseType: 'logic-puzzles', age: '8-10',
  i18n: { en: { title: "Block Programs with Repeat (Finnish)", instruction: "Run the programs with a repeat block and find the block that is not needed." }, fi: { title: "Lohko-ohjelma ja toisto", instruction: "Aja ohjelma, jossa on toisto, ja etsi turha lohko." } },
  skillSentence: { fi: { full: "Lyhentää lohko-ohjelmaa toista-lohkolla ja selittää, mitä se tekee.", short: "Lyhentää lohko-ohjelmaa toista-lohkolla ja selittää, mitä se tekee." } },
}, require('../_shared/native/_fi-math-2-ohjelma.js').PAGES['G3-197']);
