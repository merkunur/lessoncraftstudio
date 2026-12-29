/**
 * lib/yes-mark.js: the drawn mark for "yes, right" (fi-defects, 2026-12-24). In a Finnish school the tick (väkänen) has always marked a
 * MISTAKE, so a Finnish page shows O (oikein) for right and V (väärin) for wrong, and its instructions say both words. Every other
 * language keeps the tick and the cross: the mark comes back untouched.
 * In a Danish school the tick also stands beside a mistake, and the tasks of the books ask for ja or nej: an answer chip of a Danish page shows
 * the word (wordMark, 2026-12-29). Marks that a page is FILLED IN with (logic grids) stay drawn in Danish.
 *   wordMark('yes'|'no', chipPx, drawn)                the word for a Danish page, else `drawn` untouched; markWord(kind) the bare word or ''
 *   yesMark(pathOrSvg, box) / noMark(pathOrSvg, box)   a path `d` or an svg string drawn in a box of 24, 40, 52 or 60 units
 */
'use strict';
const RING = { 24: 'M12 5a7 7 0 1 0 .01 0z', 40: 'M20 10a10 10 0 1 0 .01 0z', 52: 'M26 13a13 13 0 1 0 .01 0z', 60: 'M30 15a15 15 0 1 0 .01 0z' };
const VEE = { 24: 'M6.5 5.5l5.5 13l5.5 -13', 40: 'M11.5 10.5l8.5 19l8.5 -19', 52: 'M16.5 15l9.5 22l9.5 -22', 60: 'M16 14l14 32l14 -32' };
const isRing = (loc) => String(loc || (require('./colour-art.js').ctxNow() || {}).loc || '').slice(0, 2) === 'fi';
const swap = (tbl) => (s, box, loc) => {
  if (!isRing(loc)) return s;
  if (!tbl[box]) throw new Error('yes-mark: no mark for a box of ' + box);
  return s.includes(' d="') ? s.replace(/ d="[^"]*"/, ` d="${tbl[box]}"`) : tbl[box];
};
const yesMark = swap(RING), noMark = swap(VEE);
const WORD = { da: { yes: 'ja', no: 'nej' } };
const markWord = (kind, loc) => ((WORD[String(loc || (require('./colour-art.js').ctxNow() || {}).loc || '').slice(0, 2)] || {})[kind] || '');
const wordMark = (kind, px, drawn, loc) => { const w = markWord(kind, loc); return w ? `<span data-lcs-markword="${kind}" style="font-family:'Baloo 2';font-weight:700;font-size:${Math.round(px * 0.42)}px;line-height:1;color:#3A3530">${w}</span>` : drawn; };
module.exports = { yesMark, noMark, RING, VEE, wordMark, markWord };
