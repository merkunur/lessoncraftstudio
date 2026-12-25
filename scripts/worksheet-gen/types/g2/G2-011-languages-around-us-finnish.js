/** G2-011 — Languages Around Me (Finnish) (Batch fi-lit-2, Daily Teaching System, 2026-12-24; Finnish 2. luokka, the unit fi2-ai-kieli). types/_shared/native/_fi-lit-2-uudet.js */
'use strict';
const { makeType } = require('../_shared/native/_fi-lit-2-uudet.js');

module.exports = makeType({
  id: 'G2-011', slug: 'languages-around-us-finnish', exerciseType: 'reading-comprehension',
  i18n: { en: { title: "Languages Around Me (Finnish)", instruction: "Which languages can you find?" }, fi: { title: "Kieliä ympärilläni", instruction: "Mikä teksti on suomea?" } },
  skillSentence: { fi: { full: "Oppilas etsii ympäriltään kieliä: kylttejä suomeksi ja ruotsiksi, tervehdyksiä, saamen kieliä, viittomakieltä ja luokan omia kieliä.", short: "Koulun ja oman lähiympäristön kielten tutkiminen" } },
});
