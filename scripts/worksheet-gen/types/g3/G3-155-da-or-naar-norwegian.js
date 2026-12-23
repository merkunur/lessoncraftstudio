/** G3-155: Da or når: Two Norwegian Words for “When” (Batch no-lit-3, Daily Teaching System, 2026-12-22; Norwegian 3. trinn, the lesson no3-nor-rettskriving#6). types/_shared/no-lit-3-new.js */
'use strict';
const { makeType } = require('../_shared/no-lit-3-new.js');

module.exports = makeType({
  id: 'G3-155', slug: 'da-or-naar-norwegian', exerciseType: 'cloze',
  i18n: { en: { title: "Da or når: Two Norwegian Words for “When”", instruction: "Did it happen once or every time? Circle." }, no: { title: "Da eller når?", instruction: "Hendte det én gang eller hver gang? Sett ring." } },
  skillSentence: { no: { full: "Eleven velger mellom da og når i setninger: da om noe som hendte én gang, og når om vaner og om framtida eller noe som ikke har skjedd.", short: "Bruke regelen «den gang da, hver gang når»." } },
});
