/** K-761 — Our Talk Rules: Listen, Take Turns, Talk About the Topic (English C3 batch T2, Daily Teaching System, 2026-12-14; line 9 SL.K.1.a; unit k-reading-stories; American English only). curr-en-t2.js mode 'ktalkrules'. */
'use strict';
const { makeCurrEnT2Type } = require('../_shared/curr-en-t2.js');
module.exports = makeCurrEnT2Type({
  id: "K-761", slug: "talk-rules-for-class-discussions", mode: "ktalkrules", exerciseType: "feelings",
  i18n: { en: { title: "Our Talk Rules: Listen, Take Turns, Talk About the Topic", instruction: "Match each rule to its picture. Does each child keep the talk rules? Circle the face. Color a star for each rule you kept." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'K-761'));
