/** G3-045 — Finnish and Estonian: Related Languages (Batch fi-lit-3b, Daily Teaching System, 2026-12-25; Finnish 3. luokka, the unit murteet-ja-kielet-suomessa-3-luokka). types/_shared/native/_fi-lit-3b-uudet.js */
'use strict';
const { makeType } = require('../_shared/native/_fi-lit-3b-uudet.js');

module.exports = makeType({
  id: 'G3-045', slug: 'finnish-and-estonian-related-languages', exerciseType: 'reading-comprehension',
  i18n: { en: { title: "Finnish and Estonian: Related Languages", instruction: "Compare the Estonian and Finnish words." }, fi: { title: "Suomi ja viro: kielet, jotka ovat sukua", instruction: "Etsi viron sanoille parit suomesta." } },
  skillSentence: { fi: { full: "Oppilas vertaa suomen ja viron sanoja, löytää samanlaisia ja petollisen samannäköisiä sanoja ja huomaa, että kielet ovat sukua toisilleen.", short: "Suomen ja viron sanojen vertaaminen toisiinsa" } },
});
