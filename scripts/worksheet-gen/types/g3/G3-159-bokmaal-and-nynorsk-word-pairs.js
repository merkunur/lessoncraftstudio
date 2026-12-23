/** G3-159: Norwegian Bokmål and Nynorsk: Word Pairs (Batch no-lit-3, Daily Teaching System, 2026-12-22; Norwegian 3. trinn, the lesson no3-nor-sprak-i-norge#1). types/_shared/no-lit-3-new.js */
'use strict';
const { makeType } = require('../_shared/no-lit-3-new.js');

module.exports = makeType({
  id: 'G3-159', slug: 'bokmaal-and-nynorsk-word-pairs', exerciseType: 'matching',
  i18n: { en: { title: "Norwegian Bokmål and Nynorsk: Word Pairs", instruction: "Find the Nynorsk word." }, no: { title: "Jeg og eg, hva og kva: bokmål og nynorsk", instruction: "Finn det nynorske ordet." } },
  skillSentence: { no: { full: "Eleven kobler vanlige ord på bokmål og nynorsk, ser hvor like de er, og oppdager at hv ofte blir kv og at mange ord er like.", short: "Kjenne igjen vanlige nynorske ord." } },
});
