/** G2-179 — Short å Sound Spelled with o (Norwegian) (Batch no-lit-2, Daily Teaching System, 2026-12-22; Norwegian 2. trinn, the lesson no2-nor-stumme#6). types/_shared/no-lit-2-new.js */
'use strict';
const { makeType } = require('../_shared/no-lit-2-new.js');

module.exports = makeType({
  id: 'G2-179', slug: 'short-aa-sound-spelled-with-o-norwegian', exerciseType: 'spelling-rules',
  i18n: { en: { title: "Short å Sound Spelled with o (Norwegian)", instruction: "Listen for the å sound and choose the spelling with o or å." }, no: { title: "Sokk, klokke og også: å-lyd som skrives med o", instruction: "Hvilket ord er riktig skrevet: o eller å?" } },
  skillSentence: { no: { full: "Eleven hører å-lyden i ord som sokk og klokke, lærer at en kort å-lyd ofte skrives med o, og øver på ordene som er lette å blande.", short: "Velge mellom o og å." } },
});
