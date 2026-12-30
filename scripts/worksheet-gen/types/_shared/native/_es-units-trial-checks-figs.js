/** Drawings of the first two Mexican unit checks (es-units-trial, 2026-12-30): those of the reviewed Danish and Italian lanes as they stand (domino, cup, pyramid, pairs, scales that can
 *  stand level); new: paper strips that begin at different places, a gap between two walls with a ribbon, and the pieces the class measures with (clip, bean, cube). */
'use strict';
const A = require('./_it-units-amici-checks-figs.js'), F = require('./_it-units-trial-checks-figs.js'), { S, st, T, INK, SAND, SKY, OR } = F;
/** three strips A, B, C: [[start, length] …] in px; the starts differ, so the end that sticks out says nothing */
const strips = (l) => S(250, 96, l.map(([x, w], i) => `${T(10, 22 + i * 32, 'ABC'[i], 17)}<rect x="${26 + x}" y="${6 + i * 32}" width="${w}" height="20" rx="2" fill="${[SAND, SKY, '#FFFFFF'][i]}" ${st(1.8)}/>`).join(''));
/** a gap of `hole` px between two walls; the ribbon of `rib` px begins at the left edge of the gap */
const gap = (rib, hole) => { const x = 44, B = (a, w) => `<rect x="${a}" y="6" width="${w}" height="52" fill="#E3D8C6" ${st(1.8)}/><path d="M${a} 32 H${a + w} M${a + w / 2} 6 V32" ${st(1.2)} fill="none"/>`; return S(250, 88, `${B(2, 42)}${B(x + hole, 248 - x - hole)}<path d="M${x} 58 H${x + hole}" ${st(2.4)}/><path d="M${x} 60 V86" stroke="${INK}" stroke-width="1.4" stroke-dasharray="4 4"/><path d="M${x} 68 H${x + rib} l-7 7 l7 7 H${x} Z" fill="${OR}" ${st(1.8)}/>`); };
/** one piece of each kind, one above the other, from the same line: clip 72, cube 32, bean 24 px long */
const ONE = { clip: (y) => `<path d="M22 ${y + 8} H56 a7 7 0 0 1 0 14 H14 a10 10 0 0 1 0 -20 H62 a13 13 0 0 1 0 0" transform="translate(4 ${-2})" fill="none" ${st(3)}/>`, cubo: (y) => `<rect x="4" y="${y}" width="32" height="26" fill="${SKY}" ${st(2)}/>`, frijol: (y) => `<ellipse cx="17" cy="${y + 11}" rx="12.5" ry="8" fill="#5B3A34" ${st(1.6)}/><ellipse cx="17" cy="${y + 15}" rx="4" ry="2" fill="#F1E6DA"/>` };
const clip = (y) => `<path d="M24 ${y + 6} H58 a6 6 0 0 1 0 12 H16 a11 11 0 0 1 0 -22 H64 a11 11 0 0 1 0 22" fill="none" ${st(2.8)}/>`;
const pieces = (a, b) => F.frame(S(176, 66, [a, b].map((k, i) => (k === 'clip' ? clip(6 + i * 34) : ONE[k](2 + i * 34)) + T(84, 21 + i * 34, 'un ' + k, 16, INK, 'start')).join('')));
module.exports = { ...A, scale: F.scale, strips, gap, pieces };
