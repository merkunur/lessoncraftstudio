/**
 * nl.world-k.js: the Dutch groep 2 pages of 103 existing types (batch nl-world-k, Daily Teaching System, 2026-12-23; SLO
 * aanbodsdoelen jonge kind, orientatie op jezelf en de wereld). Each page is written in Dutch for children of five and six who do
 * not read yet; no text is translated. Pages: _nl-world-k-nat-a.js to -c.js and -mens-a.js to -d.js, words:
 * data/sach/nl-world-k.js, blocks: _nl-world-k-kit.js + -blok.js, drawings: _nl-world-k-art*.js, check: qa/verify-nl-world-k.js.
 */
'use strict';
const K = require('./_nl-world-k-kit.js');
const { NATIVE } = require('./_nl-world-k-pages.js');
/** types open to every language: a page of another language stood in for Dutch */
const OPEN = new Set(['K-687', 'K-688', 'K-689', 'K-690', 'K-691', 'K-692', 'K-694', 'K-698', 'K-699', 'K-700', 'K-703', 'K-704', 'K-705', 'K-706', 'K-707', 'K-708', 'K-709', 'K-710', 'K-714', 'K-717', 'K-721', 'K-723']);
module.exports = Object.fromEntries(Object.entries(NATIVE).map(([id, q]) => [id, { ...(OPEN.has(id) ? { replaces: true } : {}), ...K.entry(q) }]));
