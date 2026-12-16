/** K-895 — My New Words From a Story (English Texas batch TX7a, Daily Teaching System, 2026-12-16; PK4.II.D.3; unit p-theme-zoo; American English only). curr-en-tx7a.js, bank data/curr-en/tx5-k.js. */
'use strict';
const { makeTx7aType } = require('../_shared/curr-en-tx7a.js');
module.exports = makeTx7aType({
  id: "K-895", slug: "my-new-words-from-a-story", exerciseType: "picture-vocabulary",
  i18n: { en: { title: "My New Words From a Story", instruction: "Listen to the story. Circle the picture that shows each new word." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-895"));
