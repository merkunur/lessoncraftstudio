/**
 * The pictures a page of K-226 ending sounds / K-227 middle sounds / K-233 syllable count / K-228 sort by beginning sound
 * never shows, per locale (2026-11-30, live fix):
 *   data/literacy/named-otherwise.json  — a child names the picture with another word (REVIEW-5; every sibling type), and
 *   data/literacy/sibling-retired.json  — [type][locale]: a child's other word changes the answer of THIS task
 *                                         (REVIEW-4-SIBLINGS: «Kaninchen» / «Hase» changes a syllable count, not an
 *                                         ending sound).
 * The factories read the merge as `cfg.namedOtherwise` (lit-sound-match: a card that drew one takes another picture;
 * lit-sort: the bins are redrawn only when the draw holds one), so a page that drew none keeps its draw.
 * Gate: qa/verify-named-otherwise.js.
 */
'use strict';
const NAMED = require('../../data/literacy/named-otherwise.json');
const SIB = require('../../data/literacy/sibling-retired.json');

module.exports = function siblingNamed(type) {
  const own = SIB[type] || {};
  const out = {};
  for (const L of new Set([...Object.keys(NAMED), ...Object.keys(own)])) {
    if (L.startsWith('_')) continue;
    const merged = { ...(NAMED[L] || {}), ...(own[L] || {}) };
    // (round 10, lib/colour-art.js: a redrawn drawing whose native read passed in L — the page's role — leaves the named-
    //  otherwise lines; the family's own lines are about the WORD and stay. No passed read: the same object as before)
    const keep = new Set(Object.keys(own[L] || {}));
    Object.defineProperty(out, L, { enumerable: true, configurable: true, get: () => require('../../lib/colour-art.js').liftNamed(merged, L, keep) });
  }
  return out;
};
