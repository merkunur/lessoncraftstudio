/**
 * _da-p-pages-pages.js: the registry of batch da-p-pages (børnehaven, 3 to 5 years, 2026-12-30). A row of a list:
 * { id, mode, title, lv: [the instruction on level 1, 2, 3], full, short, spec, nieuw? }; nieuw = { slug, name, exerciseType, tp } makes it
 * a type of its own.
 */
'use strict';
const NATIVE = {}, NEW = {}, PART = {};
for (const part of ['vinter', 'fest', 'ord', 'natur', 'krop']) for (const q of require(`./_da-p-pages-${part}.js`)) {
  if (NATIVE[q.id] || NEW[q.id]) throw new Error('da-p-pages: type twice ' + q.id);
  (q.nieuw ? NEW : NATIVE)[q.id] = q; PART[q.id] = part;
}
module.exports = { NATIVE, NEW, ALL: { ...NATIVE, ...NEW }, PART };
