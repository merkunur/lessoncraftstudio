/** G3-247: Nogen or nogle? Two Danish words that sound alike (Batch da-lit-3, Daily Teaching System, 2026-12-28; Danish 3. klasse, unit da3-dan-smaaord, need da-literacy-5). Page: types/_shared/native/_da-lit-3-sider-c.js */
'use strict';
const { makeType } = require('../_shared/native/_da-lit-3-nye.js');

module.exports = makeType({
  id: 'G3-247', slug: 'nogen-or-nogle-danish', exerciseType: 'spelling-rules',
  i18n: { en: { title: "Nogen or nogle? Two Danish words that sound alike", instruction: "Use the test and choose the right word." }, da: { title: "Nogen eller nogle?", instruction: "Se efter »ikke«, og vælg det rigtige ord." } },
  skillSentence: { da: { full: "Eleven skriver nogle, når det betyder flere, og nogen sammen med ikke og aldrig og i spørgsmål, selv om de to ord tit lyder ens.", short: "Vælge mellem nogen og nogle i en sætning." } },
});
