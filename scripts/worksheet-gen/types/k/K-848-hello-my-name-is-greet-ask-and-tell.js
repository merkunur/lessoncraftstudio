/** K-848 — Hello, My Name Is: Greet, Ask, and Tell (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.K.1.E; unit k-feelings-and-friends; American English only). curr-en-tx4.js, bank data/curr-en/tx4-k.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "K-848", slug: "hello-my-name-is-greet-ask-and-tell", exerciseType: "all-about-me",
  i18n: { en: { title: "Hello, My Name Is: Greet, Ask, and Tell", instruction: "Circle what you can say. Then talk with a partner." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-848"));
