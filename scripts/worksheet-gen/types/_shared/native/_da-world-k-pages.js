/**
 * _da-world-k-pages.js: the registry of batch da-world-k (natur og fællesskab in the børnehaveklasse, 2026-12-29). A row of a list:
 * { id, mode, title, lv: [the instruction on level 1, 2, 3], full, short, spec, nieuw? }; nieuw = { slug, name, exerciseType } makes it
 * a type of its own (types/k/).
 */
'use strict';
const NATIVE = {}, NEW = {}, PART = {};
for (const part of ['efteraar', 'mad', 'krop', 'lys', 'vejr', 'forsker', 'affald', 'foraar', 'sommer', 'klassen', 'trafik', 'foelelser', 'familie', 'fester', 'rettigheder', 'byen', 'snart']) for (const q of require(`./_da-world-k-${part}.js`)) {
  if (NATIVE[q.id] || NEW[q.id]) throw new Error('da-world-k: type twice ' + q.id);
  (q.nieuw ? NEW : NATIVE)[q.id] = q; PART[q.id] = part;
}
module.exports = { NATIVE, NEW, ALL: { ...NATIVE, ...NEW }, PART };
