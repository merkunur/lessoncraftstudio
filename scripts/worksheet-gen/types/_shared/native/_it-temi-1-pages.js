/**
 * _it-temi-1-pages.js: the registry of batch it-temi-1 (scuola dell'infanzia, 3 e 4 anni, temi da settembre a gennaio, 2026-12-31). A row
 * of a list: { id, mode, title, lv: [the instruction on level 1, 2, 3], full, short, spec, nieuw? }; nieuw = { slug, name, exerciseType }
 * makes it a type of its own (types/k/).
 */
'use strict';
const NATIVE = {}, NEW = {}, PART = {}, fs = require('fs'), path = require('path');
for (const part of ['accoglienza', 'autunno', 'vento', 'corpo', 'casa', 'natale', 'aiuto', 'inverno']) { if (!fs.existsSync(path.join(__dirname, `_it-temi-1-${part}.js`))) continue; for (const q of require(`./_it-temi-1-${part}.js`)) {
  if (NATIVE[q.id] || NEW[q.id]) throw new Error('it-temi-1: type twice ' + q.id);
  (q.nieuw ? NEW : NATIVE)[q.id] = q; PART[q.id] = part;
} }
module.exports = { NATIVE, NEW, ALL: { ...NATIVE, ...NEW }, PART };
