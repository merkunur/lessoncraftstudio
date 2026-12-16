/** K-872 — One Moment, Two Feelings (English Texas batch TX6, pre-K, Daily Teaching System, 2026-12-15; PK4.I.B.2.a, PK4.I.D.1; unit p-theme-feelings; American English only). curr-en-tx6.js, mode feelings, bank data/curr-en/tx6.js. */
'use strict';
const { makeTx6Type } = require('../_shared/curr-en-tx6.js');
// German page (Batch DE-KITA, 2026-12-16): the English build unchanged; German texts in data/kita/kita-de-german.js
const { germanKita } = require('../_shared/kita-de-german.js');
module.exports = germanKita(makeTx6Type({
  id: "K-872", slug: "one-moment-two-feelings", mode: "feelings", exerciseType: "feelings",
  i18n: { en: { title: "One Moment, Two Feelings", instruction: "Listen. Circle how each child feels. Then circle what helps with a big feeling." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-872"));
