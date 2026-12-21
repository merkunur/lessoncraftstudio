/**
 * lit-de-g6.js — Batch DE-G6 (2026-12-21): the Deutsch type of the batch (G2-412, describing a character) on the page
 * engine of su-de-g6.js with its own bank (data/literacy/lit-de-g6.js).
 */
'use strict';
const G6 = require('./su-de-g6.js');

function makeLitG6Type(def) {
  return G6.makeG6Type(Object.assign({}, def, { bank: require('../../data/literacy/lit-de-g6.js') }));
}
module.exports = { makeLitG6Type };
