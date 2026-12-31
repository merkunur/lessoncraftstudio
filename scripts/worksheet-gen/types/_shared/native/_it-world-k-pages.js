/**
 * _it-world-k-pages.js: the registry of batch it-world-k (scienze, tempo, persone e luoghi, 5 anni, 2026-12-31). A row of a list:
 * { id, mode, title, lv: [the instruction on level 1, 2, 3], full, short, spec, nieuw? }; nieuw = { slug, name, exerciseType } makes it a
 * type of its own (types/k/).
 */
'use strict';
const NATIVE = {}, NEW = {}, PART = {}, fs = require('fs'), path = require('path');
for (const part of ['autunno', 'corpo', 'salute', 'inverno', 'materiali', 'luce', 'primavera', 'animali', 'accoglienza', 'famiglia', 'emozioni', 'tempo', 'strada', 'paese', 'insieme', 'mondo', 'saluto']) { if (!fs.existsSync(path.join(__dirname, `_it-world-k-${part}.js`))) continue; for (const q of require(`./_it-world-k-${part}.js`)) {
  if (NATIVE[q.id] || NEW[q.id]) throw new Error('it-world-k: type twice ' + q.id);
  (q.nieuw ? NEW : NATIVE)[q.id] = q; PART[q.id] = part;
} }
module.exports = { NATIVE, NEW, ALL: { ...NATIVE, ...NEW }, PART };
