/** G2-114: Boeken en sleutels: meervoud met en of s (Batch nl-lit-2, Daily Teaching System, 2026-12-22; Dutch only). nl-lit-2-new.js mode 'meervoud'. */
'use strict';
const { makeType } = require('../_shared/nl-lit-2-new.js');
module.exports = makeType({
  id: 'G2-114', slug: 'plural-en-or-s-dutch', mode: 'meervoud',
  i18n: { en: { title: "Boeken and Sleutels: Plurals with en or s (Dutch)", instruction: "Write the word for more than one, with en or with s." }, nl: { title: "Boeken en sleutels: meervoud met en of s", instruction: "Schrijf het woord voor meer dan één." } },
  skillSentence: { nl: { full: "Eén boek, twee boeken; één sleutel, twee sleutels. Het kind kiest en of s, schrijft het meervoud en verandert een hele zin naar meer dan één.", short: "Het meervoud schrijven met en of s." } },
});
