/**
 * fi.world-ky.js: the Finnish pages of 46 existing types about me and my group, feelings, family and long ago, rights, feasts and
 * belief, the neighbourhood, media and shop, and the way towards school for esiopetus, children of six before school (batch
 * fi-world-ky, Daily Teaching System, 2026-12-25; Esiopetuksen opetussuunnitelman perusteet 2014, Minä ja meidän yhteisömme).
 * Written in Finnish for children who do not read yet: they play and talk first, the adult reads aloud, the child answers with a
 * ring, a coloured dot, a thumb, a number or a drawing. Pages: _fi-world-ky-*.js, words: data/sach/fi-world-ky.js, check:
 * qa/verify-fi-world-ky.js. Families of every kind; no child tells about its home unless it wants to.
 */
'use strict';
const K = require('./_fi-world-ky-kit.js');
const { NATIVE } = require('./_fi-world-ky-pages.js');
/** types that printed no page in Finnish of any kind and refuse it by themselves */
const OPEN = new Set(['K-724', 'K-705', 'K-708', 'K-709', 'K-710', 'K-714', 'K-721', 'K-723', 'K-725']);
module.exports = Object.fromEntries(Object.entries(NATIVE).map(([id, q]) => [id, { ...(OPEN.has(id) ? { replaces: true } : {}), ...K.entry(q) }]));
