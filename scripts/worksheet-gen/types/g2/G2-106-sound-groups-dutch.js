/** G2-106: Klankgroepen: wat hoor je aan het eind? (Batch nl-lit-2, Daily Teaching System, 2026-12-22; Dutch only). nl-lit-2-new.js mode 'klankgroep'. */
'use strict';
const { makeType } = require('../_shared/nl-lit-2-new.js');
module.exports = makeType({
  id: 'G2-106', slug: 'sound-groups-dutch', mode: 'klankgroep',
  i18n: { en: { title: "Sound Groups: What Do You Hear at the End? (Dutch)", instruction: "Clap the word and listen to the end of the first sound group." }, nl: { title: "Klankgroepen: wat hoor je aan het eind?", instruction: "Zeg het woord in stukjes. Hoe eindigt het eerste stukje?" } },
  skillSentence: { nl: { full: "Bo-men, ka-tten, win-ter: het kind klapt een woord in klankgroepen en hoort of de eerste eindigt op een lange klank, een korte klank of een medeklinker.", short: "Horen waar de eerste klankgroep op eindigt." } },
});
