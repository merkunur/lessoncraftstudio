/**
 * _fr-world-k-pages.js: the registry of batch fr-world-k (« Explorer le monde », grande section, 2026-12-22): per type the mode,
 * the title, the instruction the teacher reads aloud on each level (level 2 is also the general one), the skill sentence and
 * the page itself (spec). The texts stand in the four files of modes; the strings files get the same texts from here.
 */
'use strict';
const LIST = [...require('./_fr-world-k-modes-a.js'), ...require('./_fr-world-k-modes-b.js'), ...require('./_fr-world-k-modes-c.js'), ...require('./_fr-world-k-modes-d.js')];
const NATIVE = {}, NEW = {}, SENSITIVE = [];
for (const q of LIST) {
  const { id, neu, sensitive, ...page } = q;
  if (NATIVE[id] || NEW[id]) throw new Error('fr-world-k: type twice ' + id);
  if (neu) NEW[id] = { ...page, ...neu }; else NATIVE[id] = page;
  if (sensitive || (neu && neu.sensitive)) SENSITIVE.push(id);
}
module.exports = { NATIVE, NEW, UNITS: {}, SENSITIVE };
