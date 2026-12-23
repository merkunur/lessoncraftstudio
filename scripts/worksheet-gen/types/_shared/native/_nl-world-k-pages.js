/**
 * _nl-world-k-pages.js: the registry of batch nl-world-k (natuur en techniek, mens en maatschappij, ruimte en tijd, gezond en
 * veilig, sociaal-emotioneel; groep 2, 2026-12-23). A row of a list: { id, mode, title, lv: [the instruction on level 1, 2, 3],
 * doel, spec, nieuw? }; nieuw = { slug, name } makes it a type of its own (types/k/).
 */
'use strict';
const NATIVE = {}, NEW = {};
for (const part of ['nat-a', 'nat-b', 'nat-c', 'mens-a', 'mens-b', 'mens-c', 'mens-d']) for (const q of require(`./_nl-world-k-${part}.js`)) {
  if (NATIVE[q.id] || NEW[q.id]) throw new Error('nl-world-k: type twice ' + q.id);
  (q.nieuw ? NEW : NATIVE)[q.id] = q;
}
/** pages that touch the body, feelings, families, feasts, danger or conflict: read twice by the reviewer */
const SENSITIVE = ['K-800', 'K-216', 'K-994', 'K-218', 'K-687', 'K-096', 'K-215', 'K-968', 'K-157', 'K-113', 'K-872', 'K-708', 'K-750', 'K-887', 'K-103', 'K-852', 'K-989', 'K-714', 'K-965', 'K-780', 'K-790', 'K-074', 'K-220', 'K-978', 'K-301', 'K-808', 'K-710', 'K-707', 'K-970', 'K-854', 'K-902', 'K-977', 'K-803', 'K-305', 'K-717'];
module.exports = { NATIVE, NEW, SENSITIVE };
