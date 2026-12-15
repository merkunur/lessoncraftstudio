/** G1-888 — Read a Play: Characters and Setting (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.1.9.C; unit g1-reading-stories-characters-and-lessons; American English only). curr-en-tx4.js, bank data/curr-en/tx4-g1.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "G1-888", slug: "read-a-play-characters-and-setting", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Read a Play: Characters and Setting", instruction: "Read the play. Circle three answers about its characters and setting." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G1-888"));
