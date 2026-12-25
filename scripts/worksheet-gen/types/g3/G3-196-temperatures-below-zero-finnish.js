/** G3-196: Lämpömittari: pakkasta vai lämmintä? (batch fi-math-2, Daily Teaching System, 2026-12-24; Finnish only, 3. luokka). Page: native/_fi-math-2-luvut.js, mode 'pakkanen'. */
'use strict';
const { makeType } = require('../_shared/native/_fi-math-2-kit.js');
module.exports = makeType({
  id: 'G3-196', slug: 'temperatures-below-zero-finnish', gradeBand: 'G3', exerciseType: 'measurement', age: '8-10',
  i18n: { en: { title: "Freezing or Warm? Temperatures Below Zero (Finnish)", instruction: "Read and compare temperatures above and below zero." }, fi: { title: "Lämpömittari: pakkasta vai lämmintä?", instruction: "Lue ja vertaa lämpötiloja nollan ylä- ja alapuolella." } },
  skillSentence: { fi: { full: "Lukea, verrata ja järjestää lämpötiloja myös pakkasen puolella.", short: "Lukea, verrata ja järjestää lämpötiloja myös pakkasen puolella." } },
}, require('../_shared/native/_fi-math-2-luvut.js').PAGES['G3-196']);
