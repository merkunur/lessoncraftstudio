/** K-841 — A Puppet Play: Who Are the Characters? (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.K.8.C; unit k-reading-stories; American English only). curr-en-tx4.js, bank data/curr-en/tx4-k.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "K-841", slug: "a-puppet-play-who-are-the-characters", exerciseType: "reading-comprehension",
  i18n: { en: { title: "A Puppet Play: Who Are the Characters?", instruction: "Listen to the play. Circle the right character for two questions." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-841"));
