/** G3-244: Figurfølger: tegn den næste figur (batch da-math-23, Daily Teaching System, 2026-12-28; Danish 3. klasse). Pages: types/_shared/native/_da-math-23-nye.js */
'use strict';
const { makeType } = require('../_shared/native/_da-math-23-kit.js');
const { PAGES } = require('../_shared/native/_da-math-23-nye.js');

module.exports = makeType({
  id: 'G3-244', slug: 'growing-figures-danish', gradeBand: 'G3', exerciseType: 'patterns', age: '8-10',
  i18n: { en: { title: 'Growing Figures: What Comes Next?', instruction: 'Draw the next figure and find the rule.' }, da: { title: 'Figurfølger: tegn den næste figur', instruction: 'Tegn den næste figur, og tæl.' } },
  skillSentence: { da: { full: 'Se, hvordan figurer vokser, og finde reglen for den næste.', short: 'Se, hvordan figurer vokser, og finde reglen for den næste.' } },
}, PAGES['G3-244']);
