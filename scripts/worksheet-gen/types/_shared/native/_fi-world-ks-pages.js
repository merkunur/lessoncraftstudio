/**
 * _fi-world-ks-pages.js: the registry of batch fi-world-ks (nature and science, food, body, light, winter, things, spring and
 * safety; esiopetus, 2026-12-25). A row of a list: { id, mode, title, lv: [the instruction on level 1, 2, 3], full, short, spec,
 * nieuw? }; nieuw = { slug, name } makes it a type of its own (types/k/).
 */
'use strict';
const NATIVE = {}, NEW = {}, PART = {};
for (const part of ['syksy', 'ruoka', 'keho', 'valo', 'talvi', 'tutkijat', 'tekniikka', 'kevat', 'turva']) for (const q of require(`./_fi-world-ks-${part}.js`)) {
  if (NATIVE[q.id] || NEW[q.id]) throw new Error('fi-world-ks: type twice ' + q.id);
  (q.nieuw ? NEW : NATIVE)[q.id] = q; PART[q.id] = part;
}
/** pages that touch the body, food, families, danger or secrets: read twice by the reviewer */
const SENSITIVE = ['K-001', 'K-096', 'K-706', 'K-707', 'K-802', 'K-801', 'K-803', 'K-804', 'K-806', 'K-901', 'K-902', 'K-968', 'K-969', 'K-970', 'K-983', 'K-994', 'K-102', 'K-101', 'K-172', 'K-159'];
module.exports = { NATIVE, NEW, ALL: { ...NATIVE, ...NEW }, PART, SENSITIVE };
