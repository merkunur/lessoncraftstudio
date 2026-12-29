/**
 * da.world-k.js: the Danish pages of 91 existing types about nature and the community in the børnehaveklasse, 0. klasse, children of
 * 5 to 7 (batch da-world-k, Daily Teaching System, 2026-12-29; Børnehaveklassen, faghæfte: Naturfaglige fænomener, Engagement og
 * fællesskab, Krop og bevægelse, Sprog). Written in Danish for children who do not read yet: the adult reads aloud, the child answers
 * with a ring, a coloured dot, a thumb, a number or a drawing. Level 1 of the safety and feelings pages also suits a child of 4 to 5.
 * Pages: _da-world-k-*.js, words: data/sach/da-world-k.js, check: qa/verify-da-world-k.js. Families of every kind.
 */
'use strict';
const K = require('./_da-world-k-kit.js');
const { NATIVE } = require('./_da-world-k-pages.js');
/** types without a list of languages of their own, which printed no page in Danish and refuse it by themselves */
const OPEN = new Set(['K-687', 'K-688', 'K-689', 'K-690', 'K-694', 'K-697', 'K-702', 'K-703', 'K-705', 'K-706', 'K-707', 'K-708', 'K-709', 'K-710', 'K-714', 'K-721', 'K-723', 'K-725']);
module.exports = Object.fromEntries(Object.entries(NATIVE).map(([id, q]) => [id, { ...(OPEN.has(id) ? { replaces: true } : {}), ...K.entry(q) }]));
