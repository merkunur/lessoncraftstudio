/**
 * da.p-pages.js: the Danish pages of 49 existing types for the børnehave, children of 3 to 5 (batch da-p-pages, Daily Teaching System,
 * 2026-12-30; Den styrkede pædagogiske læreplan). Nothing is read or written by the child: an adult reads aloud and talks with the
 * child, who answers with a ring, coloured rings, a line, cards to put in order or a drawing. Level 1 = the 3-year-olds.
 * Pages: _da-p-pages-*.js, check: qa/verify-da-p-pages.js.
 */
'use strict';
const Q = require('./_da-p-pages-kit.js');
const { NATIVE } = require('./_da-p-pages-pages.js');
/** types without a list of languages of their own, which printed no page in Danish and refuse it by themselves */
const OPEN = new Set(['K-691', 'K-700', 'K-704', 'K-717']);
module.exports = Object.fromEntries(Object.entries(NATIVE).map(([id, q]) => [id, { ...(OPEN.has(id) ? { replaces: true } : {}), ...Q.entry(q) }]));
