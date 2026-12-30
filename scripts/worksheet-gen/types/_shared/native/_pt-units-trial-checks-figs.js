/** Drawings of the two Brazilian unit checks (pt-units-trial, 2026-12-30): those of the reviewed Danish, Finnish and Italian lanes as they stand (measured, ruler, scale, bondQ, frame10,
 *  cup, domino, pair, wall, pyramid); new: a ribbon in waves over the strip of its true length, a gap between two walls with a marked strip, a dish or a jug with the cups it fills. */
'use strict';
const Q = require('./_it-units-amici-checks-figs.js'), { S, st, INK, OR, SAND, SKY } = Q, { scale } = require('./_it-units-trial-checks-figs.js');
const len = (l) => l.reduce((a, p, i) => (i ? a + Math.hypot(p[0] - l[i - 1][0], p[1] - l[i - 1][1]) : 0), 0);
/** a ribbon of L px that waves over a span; under it the strip that is as long as the ribbon (both really have L px) */
const fita = (L, span, n) => { const pts = (a) => Array.from({ length: 161 }, (_, i) => [5 + (span * i) / 160, 26 + a * Math.sin((Math.PI * n * i) / 160)]); let lo = 0, hi = 60; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (len(pts(m)) < L) lo = m; else hi = m; }
  if (hi > 20) throw new Error('fita: waves too high ' + hi.toFixed(1)); const d = 'M' + pts(hi).map((p) => p.map((x) => x.toFixed(1)).join(' ')).join(' L');
  return S(238, 74, `<path d="${d}" fill="none" stroke="${INK}" stroke-width="10"/><path d="${d}" fill="none" stroke="#E9A79B" stroke-width="6"/><rect x="5" y="54" width="${L}" height="14" fill="#FFF0A8" ${st(1.8)}/>`); };
/** a gap of g px between two walls; the strip begins at the left wall and has a mark at m px */
const vao = (g, m) => { const x0 = 40, wall = (x) => `<rect x="${x}" y="4" width="22" height="62" fill="#D9C7A8" ${st(2)}/>`; return Q.frame(S(262, 92, `${wall(x0 - 22)}${wall(x0 + g)}<path d="M6 66 H256" ${st(2.4)}/><rect x="${x0}" y="70" width="${Math.max(g, m) + 26}" height="14" fill="#FFF0A8" ${st(1.8)}/><path d="M${x0 + m} 64 V90" stroke="${OR}" stroke-width="4"/><path d="M${x0 + m} 64 V90" stroke="${INK}" stroke-width="1.2" stroke-dasharray="3 2"/>`)); };
const COPO = (x, y) => `<path d="M${x} ${y} H${x + 16} L${x + 13.5} ${y + 20} H${x + 2.5} Z" fill="${SKY}" ${st(1.6)}/>`;
/** a low wide dish ('baixa') or a tall narrow jug ('alta') and the n equal cups that it fills */
const vasilha = (kind, n) => S(236, 76, `${kind === 'baixa' ? `<path d="M4 40 H84 Q80 70 62 70 H26 Q8 70 4 40 Z" fill="${SAND}" ${st(2.4)}/>` : `<path d="M30 6 H58 L62 70 H26 Z" fill="${SAND}" ${st(2.4)}/>`}<path d="M96 40 H114 M108 34 L115 40 L108 46" fill="none" ${st(2.2)}/>${Array.from({ length: n }, (_, i) => COPO(126 + (i % 5) * 22, 12 + Math.floor(i / 5) * 30)).join('')}`);
module.exports = { ...Q, scale, fita, vao, vasilha };
