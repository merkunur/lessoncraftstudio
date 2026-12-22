/** G3-101: Klankgroepen in lange woorden: tomaten en kapotte (Batch nl-lit-3, Daily Teaching System, 2026-12-22; Dutch only). nl-lit-3-new.js mode 'klankgroep'. */
'use strict';
const { makeType } = require('../_shared/nl-lit-3-new.js');
module.exports = makeType({
  id: 'G3-101', slug: 'sound-groups-in-longer-words-dutch', mode: 'klankgroep', exerciseType: 'spelling-rules',
  i18n: { en: { title: "Sound Groups in Longer Words: Tomaten, Kapotte (Dutch)", instruction: "Split the long word into sound groups and write one or two letters." }, nl: { title: "Klankgroepen in lange woorden: tomaten en kapotte", instruction: "Verdeel de lange woorden in klankgroepen. Doe daarna het dictee." } },
  skillSentence: { nl: { full: "To-ma-ten met één t, ka-po-tte met twee. Het kind verdeelt lange woorden in klankgroepen, hoort lang of kort en schrijft één of twee letters.", short: "Lange woorden in klankgroepen verdelen en goed schrijven." } },
});
