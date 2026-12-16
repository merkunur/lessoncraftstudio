/** G1-903 — Wortabstände: ein Finger Platz zwischen den Wörtern (Batch DE-LIT-B, Daily Teaching System G5b, 2026-12-16; twin of G1-883 (1:finger-spaces-neat-printing); German only). lit-de-litb.js mode 'wortabstand'. */
'use strict';
const { makeLitDeLitbType } = require('../_shared/lit-de-litb.js');
module.exports = makeLitDeLitbType({
  id: "G1-903", slug: "word-spaces-a-finger-between-words", mode: "wortabstand", exerciseType: "capitals-punctuation",
  i18n: { en: { title: "Word Spaces: a Finger Between the Words (German)", instruction: "Draw lines between the words. Count the words. Copy three sentences with a finger space." } },
});
