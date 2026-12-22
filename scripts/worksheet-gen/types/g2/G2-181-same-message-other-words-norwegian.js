/** G2-181 — Same Message, Other Words (Norwegian) (Batch no-lit-2, Daily Teaching System, 2026-12-22; Norwegian 2. trinn, the lesson no2-nor-muntlig#7). types/_shared/no-lit-2-new.js */
'use strict';
const { makeType } = require('../_shared/no-lit-2-new.js');

module.exports = makeType({
  id: 'G2-181', slug: 'same-message-other-words-norwegian', exerciseType: 'reading-comprehension',
  i18n: { en: { title: "Same Message, Other Words (Norwegian)", instruction: "Read what is said and choose how the listener feels." }, no: { title: "Samme beskjed, andre ord", instruction: "Blir den som hører det, glad eller lei seg?" } },
  skillSentence: { no: { full: "Eleven sammenligner setninger som sier det samme på ulike måter, og finner ord og tone som er vennlige, men fortsatt tydelige.", short: "Si det samme med bedre ord." } },
});
