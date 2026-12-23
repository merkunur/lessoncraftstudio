/** G3-162: Norwegian, Swedish and Danish Words (Batch no-lit-3, Daily Teaching System, 2026-12-22; Norwegian 3. trinn, the lesson no3-nor-sprak-i-norge#6). types/_shared/no-lit-3-new.js */
'use strict';
const { makeType } = require('../_shared/no-lit-3-new.js');

module.exports = makeType({
  id: 'G3-162', slug: 'norwegian-swedish-danish-words', exerciseType: 'matching',
  i18n: { en: { title: "Norwegian, Swedish and Danish Words", instruction: "Which word is the odd one out? What does it mean?" }, no: { title: "Norsk, svensk og dansk: forstår vi hverandre?", instruction: "Hvilket ord er mest ulikt? Hva betyr det?" } },
  skillSentence: { no: { full: "Eleven sammenligner ord på norsk, svensk og dansk, finner ord som lurer oss, og leser korte setninger på begge nabospråkene.", short: "Forstå enkle ord på svensk og dansk." } },
});
