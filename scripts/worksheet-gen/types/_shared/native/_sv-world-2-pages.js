/**
 * _sv-world-2-pages.js: the register of batch sv-world-2 (Swedish årskurs 2: NO, teknik, SO, idrott och hälsa): the pages of
 * _sv-world-2-pages-no.js and _sv-world-2-pages-so.js together.
 */
'use strict';
const no = require('./_sv-world-2-pages-no.js'), so = require('./_sv-world-2-pages-so.js');
module.exports = { NATIVE: { ...no.NATIVE, ...so.NATIVE }, NEW: { ...no.NEW, ...so.NEW } };
