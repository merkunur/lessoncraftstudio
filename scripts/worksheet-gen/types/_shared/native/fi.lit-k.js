/**
 * fi.lit-k.js: the Finnish pages of 67 existing types and the catalogue pages of seven maker templates for esiopetus, children of
 * six before school (batch fi-lit-k, Daily Teaching System, 2026-12-24; Esiopetuksen opetussuunnitelman perusteet 2014, Kielen
 * rikas maailma). Written in Finnish for children who do not read yet: the adult reads aloud, the child answers with pictures,
 * rings and drawings; no text is translated. Pages: _fi-lit-k-sider-a.js to -f.js and _fi-lit-k-kort.js, words:
 * data/literacy/fi-lit-k.js, check: qa/verify-fi-lit-k.js.
 */
'use strict';
const K = require('./_fi-lit-k-kit.js');
const { NATIVE, build } = require('./_fi-lit-k-sider.js');
const entry = (id, { full, short }) => ({
  build: ({ difficulty }, ctx) => build(id, difficulty, ctx),
  verify: K.verify,
  levelSetWords: K.levelSetWords,
  chain: (spec) => ({ ageRangeByLocale: { ...(spec.ageRangeByLocale || {}), fi: '5-7' }, skillSentence: { ...(spec.skillSentence || {}), fi: { full, short } } }),
});
const { KORT, chain } = require('./_fi-lit-k-kort.js');
module.exports = { ...Object.fromEntries(Object.entries(NATIVE).map(([id, p]) => [id, entry(id, p)])), ...Object.fromEntries(KORT.map((id) => [id, { chain: chain(id) }])) };
