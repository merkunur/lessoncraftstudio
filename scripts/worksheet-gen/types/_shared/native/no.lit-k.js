/**
 * no.lit-k.js: the Norwegian pages of 65 existing types (and the adult pages of K-535, K-537 and K-538) for the oldest kindergarten children, five and six years old (batch
 * no-lit-k, Daily Teaching System, 2026-12-22; Rammeplan for barnehagen, kommunikasjon, språk og tekst). Each page is written in
 * bokmål for children who do not read yet: the adult reads aloud, the child answers with pictures, rings and drawings; no text
 * is translated. Pages: _no-lit-k-sider-a.js to -d.js, words: data/literacy/no-lit-k.js, check: qa/verify-no-lit-k.js.
 */
'use strict';
const K = require('./_no-lit-k-kit.js');
const { NATIVE, build } = require('./_no-lit-k-sider.js');
const entry = (id, { full, short }) => ({
  build: ({ difficulty }, ctx) => build(id, difficulty, ctx),
  verify: K.verify,
  levelSetWords: K.levelSetWords,
  chain: (spec) => ({ ageRangeByLocale: { ...(spec.ageRangeByLocale || {}), no: '5-7' }, skillSentence: { ...(spec.skillSentence || {}), no: { full, short } } }),
});
const { KORT, chain } = require('./_no-lit-k-kort.js');
module.exports = { ...Object.fromEntries(Object.entries(NATIVE).map(([id, p]) => [id, entry(id, p)])), ...Object.fromEntries(KORT.map((id) => [id, { chain: chain(id) }])) };
