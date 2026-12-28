/** G3-248: Ligge or lægge, sidde or sætte? Danish verbs (Batch da-lit-3, Daily Teaching System, 2026-12-28; Danish 3. klasse, unit da3-dan-smaaord, need da-literacy-6). Page: types/_shared/native/_da-lit-3-sider-c.js */
'use strict';
const { makeType } = require('../_shared/native/_da-lit-3-nye.js');

module.exports = makeType({
  id: 'G3-248', slug: 'ligge-or-laegge-danish', exerciseType: 'verb-forms',
  i18n: { en: { title: "Ligge or lægge, sidde or sætte? Danish verbs", instruction: "Choose the right verb." }, da: { title: "Ligge eller lægge, sidde eller sætte?", instruction: "Ligger den der, eller er der nogen, der flytter den?" } },
  skillSentence: { da: { full: "Eleven skelner mellem at ligge og at lægge, at sidde og at sætte og skriver ordene rigtigt i nutid og datid: lå, lagde, sad, satte.", short: "Vælge mellem ligge, lægge, sidde og sætte." } },
});
