/**
 * _fi-world-ky-pages.js: the registry of batch fi-world-ky (me and my group, feelings, family and long ago, rights, feasts, the
 * neighbourhood, media and shop, towards school; esiopetus, 2026-12-25). A row of a list: { id, mode, title, lv: [the instruction on
 * level 1, 2, 3], full, short, spec, nieuw? }; nieuw = { slug, name, exerciseType } makes it a type of its own (types/k/).
 */
'use strict';
const NATIVE = {}, NEW = {}, PART = {};
for (const part of ['ryhma', 'tunteet', 'perhe', 'oikeudet', 'juhlat', 'lahella', 'media', 'koulu']) for (const q of require(`./_fi-world-ky-${part}.js`)) {
  if (NATIVE[q.id] || NEW[q.id]) throw new Error('fi-world-ky: type twice ' + q.id);
  (q.nieuw ? NEW : NATIVE)[q.id] = q; PART[q.id] = part;
}
/** pages about bullying, body, secrets, families, rights, belief, the screen and the road: read twice by the reviewer */
const SENSITIVE = ['K-808', 'K-710', 'K-709', 'K-714', 'K-716', 'K-105', 'K-471', 'K-216', 'K-751', 'K-142', 'K-103', 'K-852', 'K-978', 'K-965', 'K-780', 'K-785', 'K-790', 'K-791', 'K-779', 'K-156', 'K-724', 'K-889', 'K-854', 'K-977', 'K-589', 'K-590', 'K-174'];
module.exports = { NATIVE, NEW, ALL: { ...NATIVE, ...NEW }, PART, SENSITIVE };
