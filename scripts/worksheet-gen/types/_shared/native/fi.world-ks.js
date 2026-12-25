/**
 * fi.world-ks.js: the Finnish pages of 57 existing types about nature and science, food, body, light, winter, things, spring and
 * safety for esiopetus, children of six before school (batch fi-world-ks, Daily Teaching System, 2026-12-25; Esiopetuksen
 * opetussuunnitelman perusteet 2014, Tutkin ja toimin ympäristössäni and Kasvan, liikun ja kehityn). Written in Finnish for
 * children who do not read yet: they go out, try and talk first, the adult reads aloud, the child answers with a ring, a coloured
 * dot, a thumb, a number or a drawing. Pages: _fi-world-ks-*.js, words: data/sach/fi-world-ks.js, check: qa/verify-fi-world-ks.js.
 */
'use strict';
const K = require('./_fi-world-ks-kit.js');
const { NATIVE } = require('./_fi-world-ks-pages.js');
/** types that printed no page in Finnish of any kind and refuse it by themselves */
const OPEN = new Set(['K-687', 'K-688', 'K-690', 'K-691', 'K-694', 'K-695', 'K-697', 'K-700', 'K-702', 'K-705', 'K-706', 'K-707', 'K-708', 'K-709', 'K-710', 'K-714', 'K-721', 'K-723', 'K-725']);
module.exports = Object.fromEntries(Object.entries(NATIVE).map(([id, q]) => [id, { ...(OPEN.has(id) ? { replaces: true } : {}), ...K.entry(q) }]));
