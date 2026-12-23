/** G3-158: A Traditional Norwegian Song as a Poem (Batch no-lit-3, Daily Teaching System, 2026-12-22; Norwegian 3. trinn, the lesson no3-nor-uttrykk#6). types/_shared/no-lit-3-new.js */
'use strict';
const { makeType } = require('../_shared/no-lit-3-new.js');

module.exports = makeType({
  id: 'G3-158', slug: 'traditional-song-as-a-poem-norwegian', exerciseType: 'rhyming-words',
  i18n: { en: { title: "A Traditional Norwegian Song as a Poem", instruction: "Find rhyming words and finish new verses." }, no: { title: "Kjerringa med staven: en sangtekst er også et dikt", instruction: "Finn rimord, og fyll ut nye vers." } },
  skillSentence: { no: { full: "Eleven leser en gammel norsk barnesang som et dikt, finner rim og gjentakelser, lærer gamle ord og lager nye vers til melodien.", short: "Synge, lese og dikte videre på en sang." } },
});
