/**
 * no.world-k.js: the Norwegian pages for the last year of barnehage on 74 existing types (batch no-world-k, Daily Teaching System,
 * 2026-12-23; Rammeplan for barnehagen). Each page is written in Norwegian (bokmal) for children of five and six who do not read
 * yet; no text is translated. Pages: _no-world-k-nat-a.js to -c.js and -sam-a.js to -d.js, words: data/sach/no-world-k.js, blocks:
 * _no-world-k-kit.js + -blok.js, drawings: _no-world-k-art*.js, check: qa/verify-no-world-k.js.
 */
'use strict';
const K = require('./_no-world-k-kit.js');
const { NATIVE } = require('./_no-world-k-pages.js');
/** types open to every language: a page of another language stood in for Norwegian */
const OPEN = new Set(['K-687', 'K-688', 'K-690', 'K-691', 'K-694', 'K-695', 'K-697', 'K-700', 'K-702', 'K-705', 'K-706', 'K-707', 'K-708', 'K-709', 'K-710', 'K-714', 'K-721', 'K-723', 'K-725']);
module.exports = Object.fromEntries(Object.entries(NATIVE).map(([id, q]) => [id, { ...(OPEN.has(id) ? { replaces: true } : {}), ...K.entry(q) }]));
