/**
 * _it-temi-2-pages.js: the registry of batch it-temi-2 (scuola dell'infanzia, 3 e 4 anni, temi da febbraio a giugno, 2026-12-31). A row of
 * a list: { id, mode, title, lv: [the instruction on level 1, 2, 3], full, short, spec, nieuw? }; nieuw = { slug, name, exerciseType }
 * makes it a type of its own (types/k/).
 */
'use strict';
const NATIVE = {}, NEW = {}, PART = {};
for (const part of ['carnevale', 'emozioni', 'primavera', 'fattoria', 'paese', 'cielo', 'mare']) for (const q of require(`./_it-temi-2-${part}.js`)) {
  if (NATIVE[q.id] || NEW[q.id]) throw new Error('it-temi-2: type twice ' + q.id);
  (q.nieuw ? NEW : NATIVE)[q.id] = q; PART[q.id] = part;
}
module.exports = { NATIVE, NEW, ALL: { ...NATIVE, ...NEW }, PART };
