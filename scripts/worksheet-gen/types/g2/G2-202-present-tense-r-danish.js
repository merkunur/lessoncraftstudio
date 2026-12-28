/** G2-202: With or without r? Danish verbs in the present tense (Batch da-lit-2, Daily Teaching System, 2026-12-28; Danish 2. klasse, unit da2-dan-udsagnsord, need da-literacy-3). Pages: types/_shared/native/_da-lit-2-sider-h.js */
'use strict';
const { makeType } = require('../_shared/native/_da-lit-2-nye.js');

module.exports = makeType({
  id: 'G2-202', slug: 'present-tense-r-danish', exerciseType: 'word-classes',
  i18n: { en: { title: "With or without r? Danish verbs in the present tense", instruction: "Choose the right form of the verb." }, da: { title: "Nutids-r: med eller uden r?", instruction: "Vælg den form, der passer efter nu og at." } },
  skillSentence: { da: { full: "Eleven skriver r på udsagnsordet i nutid, også i ord på -re, hvor man ikke hører forskel, og lader det være efter at, kan, skal og vil.", short: "Skrive r til sidst i udsagnsord i nutid." } },
});
