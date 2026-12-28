/**
 * da.lit-k.js: the Danish pages of 74 existing types and the catalogue pages of the workshop templates for dansk in the
 * børnehaveklasse (0. klasse), children of six (batch da-lit-k, Daily Teaching System, 2026-12-28; Fælles Mål for
 * børnehaveklassen, Sprog). Written in Danish for children who do not read yet: the adult reads aloud, the child answers with
 * pictures, rings and drawings; no text is translated. Pages: _da-lit-k-sider-a.js to -f.js and _da-lit-k-kort.js, words:
 * data/literacy/da-lit-k.js, check: qa/verify-da-lit-k.js.
 */
'use strict';
const fs = require('fs'), path = require('path');
const K = require('./_da-lit-k-kit.js');
const { NATIVE, build } = require('./_da-lit-k-sider.js');
const entry = (id, { full, short }) => ({
  build: ({ difficulty }, ctx) => build(id, difficulty, ctx),
  verify: K.verify,
  levelSetWords: K.levelSetWords,
  chain: (spec) => ({ ageRangeByLocale: { ...(spec.ageRangeByLocale || {}), da: '5-7' }, skillSentence: { ...(spec.skillSentence || {}), da: { full, short } } }),
});
const { KORT, chain } = fs.existsSync(path.join(__dirname, '_da-lit-k-kort.js')) ? require('./_da-lit-k-kort.js') : { KORT: [], chain: null };
module.exports = { ...Object.fromEntries(Object.entries(NATIVE).map(([id, p]) => [id, entry(id, p)])), ...Object.fromEntries(KORT.map((id) => [id, { chain: chain(id) }])) };
