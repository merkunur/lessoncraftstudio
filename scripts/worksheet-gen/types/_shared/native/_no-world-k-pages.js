/**
 * _no-world-k-pages.js: the registry of batch no-world-k (nature and science, society, faith and ethics, health and safety, starting
 * school; the last year of barnehage, 2026-12-23). A row of a list: { id, mode, title, lv: [the instruction on level 1, 2, 3],
 * doel, spec, nieuw? }; nieuw = { slug, name } makes it a type of its own (types/k/).
 */
'use strict';
const NATIVE = {}, NEW = {};
for (const part of ['nat-a', 'nat-b', 'nat-c', 'sam-a', 'sam-b', 'sam-c', 'sam-d']) for (const q of require(`./_no-world-k-${part}.js`)) {
  if (NATIVE[q.id] || NEW[q.id]) throw new Error('no-world-k: type twice ' + q.id);
  (q.nieuw ? NEW : NATIVE)[q.id] = q;
}
/** pages that touch the body, feelings, families, faith, minorities, danger, conflict or farewell: read twice by the reviewer */
const SENSITIVE = ['K-471', 'K-687', 'K-706', 'K-779', 'K-802', 'K-901', 'K-968', 'K-750', 'K-708', 'K-709', 'K-807', 'K-852', 'K-714', 'K-978', 'K-965', 'K-780', 'K-785', 'K-790', 'K-786', 'K-751', 'K-900', 'K-710', 'K-521', 'K-791', 'K-803', 'K-804', 'K-970', 'K-983', 'K-707', 'K-808', 'K-854', 'K-977', 'K-705', 'K-589', 'K-590'];
module.exports = { NATIVE, NEW, SENSITIVE };
