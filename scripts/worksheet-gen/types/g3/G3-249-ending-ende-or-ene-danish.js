/** G3-249: -ende or -ene? Danish word endings (Batch da-lit-3, Daily Teaching System, 2026-12-28; Danish 3. klasse, unit da3-dan-smaaord, need da-literacy-7). Page: types/_shared/native/_da-lit-3-sider-c.js */
'use strict';
const { makeType } = require('../_shared/native/_da-lit-3-nye.js');

module.exports = makeType({
  id: 'G3-249', slug: 'ending-ende-or-ene-danish', exerciseType: 'spelling-rules',
  i18n: { en: { title: "-ende or -ene? Danish word endings", instruction: "Write the word with the right ending." }, da: { title: "Ender ordet på -ende eller -ene?", instruction: "Er det noget, man gør, eller er det flere ting?" } },
  skillSentence: { da: { full: "Eleven skelner mellem ord på -ende, som siger, hvad nogen gør, og ord på -ene, som er flere bestemte ting, og skriver endelsen.", short: "Skrive ord, der ender på -ende eller -ene." } },
});
