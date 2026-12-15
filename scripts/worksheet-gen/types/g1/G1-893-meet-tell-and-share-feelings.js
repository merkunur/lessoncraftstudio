/** G1-893 — Meet, Tell, and Share Feelings (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.1.1.E; unit g1-feelings-and-friendships; American English only). curr-en-tx4.js, bank data/curr-en/tx4-g1.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "G1-893", slug: "meet-tell-and-share-feelings", exerciseType: "feelings",
  i18n: { en: { title: "Meet, Tell, and Share Feelings", instruction: "Check what a good speaker would say. Then talk with a partner." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G1-893"));
