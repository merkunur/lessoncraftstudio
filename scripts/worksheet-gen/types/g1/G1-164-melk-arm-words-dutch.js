/** G1-164: Melk, arm en wolk: je hoort meer dan je schrijft (Batch nl-lit-1, Daily Teaching System, 2026-12-22; Dutch only). nl-lit-1-new.js mode 'melk'. */
'use strict';
const { makeType } = require('../_shared/nl-lit-1-new.js');
module.exports = makeType({
  id: 'G1-164', slug: 'melk-arm-words-dutch', mode: 'melk', exerciseType: 'spelling-rules',
  i18n: { en: { title: "Melk, Arm, Wolk: Words with an Extra Sound (Dutch)", instruction: "Write the word without the extra sound you hear." }, nl: { title: "Melk, arm en wolk: je hoort meer dan je schrijft", instruction: "Schrijf het woord zonder de klank die je extra hoort." } },
  skillSentence: { nl: { full: "Bij melk, arm en wolk hoor je soms een extra klank die je niet schrijft. Het kind streept hem weg, leest de woorden en schrijft ze goed op.", short: "Melk en arm schrijven zonder extra letter." } },
});
