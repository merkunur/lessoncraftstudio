/** G3-163: Norwegian Verb Table: Four Forms (Batch no-lit-3, Daily Teaching System, 2026-12-22; Norwegian 3. trinn, the lesson no3-nor-verb#4). types/_shared/no-lit-3-new.js */
'use strict';
const { makeType } = require('../_shared/no-lit-3-new.js');

module.exports = makeType({
  id: 'G3-163', slug: 'verb-table-four-forms-norwegian', exerciseType: 'verb-forms',
  i18n: { en: { title: "Norwegian Verb Table: Four Forms", instruction: "Write the four forms in the right place." }, no: { title: "Verbtabellen: å lese, leser, leste, har lest", instruction: "Skriv de fire formene på riktig plass." } },
  skillSentence: { no: { full: "Eleven setter vanlige verb inn i en tabell med infinitiv, presens, preteritum og presens perfektum og bruker riktig form i setninger.", short: "Bøye verb i fire former, som gå, går, gikk og gått." } },
});
