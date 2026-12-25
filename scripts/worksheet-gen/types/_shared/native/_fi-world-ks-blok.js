/**
 * _fi-world-ks-blok.js: more blocks for the pages of batch fi-world-ks: a hand, a table of the group, lines to write on, a way.
 * The form of a block is that of _fi-world-ks-kit.js; the drawings are those of the sister batches.
 */
'use strict';
const K = require('./_fi-world-ks-kit.js');
const { SV, T, V, cell, num, pic, again, RING, wOf, pOf, vrij, deal } = K;
const nr = (env) => SV.noOf(env.ctx), row = (h, s, gap = 8, ex = '') => `<div style="display:flex;align-items:center;gap:${gap}px;width:${V}px;height:${h}px;flex-shrink:0${ex}">${s}</div>`;
const leeg = (w, h, inner = '') => `<div class="vk-draw" data-dk-box data-vk-draw="1" style="position:relative;width:${w}px;height:${h}px;flex-shrink:0">${inner}</div>`;
const soft = `background:${T.tealSoft};border-color:${T.tealSoft};flex-shrink:0`;
/** a line to write or stamp a name on, w wide */
const lijntje = (w, h) => `<div data-dk-box style="width:${w}px;height:${h}px;display:flex;align-items:flex-end;flex-shrink:0"><div style="width:${w}px;height:${Math.round(h * 0.3)}px;border-top:2.5px solid ${T.ink}"></div></div>`;
/**
 * groep: a table for asking children: a face to draw, a line for the name, a ring under each of k pictures.
 * acts: pool of keys; hart: a last column with a heart (likes the same as I do); ik: the first row is the child itself.
 */
const groep = ({ n, acts, k = 3, h, hart = false, naam = true, ik = false }) => (env) => {
  const got = deal(acts, k, env.ctx, env.tag), kk = k + (hart ? 1 : 0), hh = 92, gap = 9, rh = Math.floor((h - hh - n * gap) / n), fw = Math.min(rh, 124), nw = naam ? 150 : 0, left = 36 + 8 + fw + 8 + (naam ? nw + 8 : 0), cw = Math.floor((V - left - (kk - 1) * 8) / kk);
  const head = row(hh, `<div data-dk-box style="width:${left - 8}px;height:${hh}px;flex-shrink:0"></div>` + got.map((q) => cell(pic(pOf(q), cw - 12, hh - 12), `width:${cw}px;height:${hh}px;padding:4px;${soft}`, 'data-vk-look="1"')).join('') + (hart ? cell(pic('o:coeur', 54, 54, again), `width:${cw}px;height:${hh}px;padding:4px;${soft}`) : ''));
  const body = Array.from({ length: n }, (_, i) => row(rh, num(i + 1 + env.first) + leeg(fw, rh, ik && !i ? `<div style="position:absolute;left:4px;top:4px">${pic('o:sg-etoile', 40, 40, again)}</div>` : '') + (naam ? lijntje(nw, rh) : '') + Array.from({ length: kk }, () => `<div data-dk-box style="width:${cw}px;height:${rh}px;display:flex;align-items:center;justify-content:center;flex-shrink:0">${SV.dot}</div>`).join(''))).join('');
  return { rows: n, html: `<div data-fks-groep="1" style="display:flex;flex-direction:column;gap:${gap}px;width:${V}px;flex-shrink:0">${head}${body}</div>`, say: [], key: [], words: got.map(wOf), namen: 'Taulukon yläpuolella: ' + got.map(wOf).join(', ') + '.', open: true };
};
/** naam: the child writes or stamps its own name; p: a picture in front of the line */
const naam = ({ h = 90, p = 'o:ico-moi' } = {}) => vrij(() => ({ html: row(h, cell(pic(p, h - 14, h - 14, again), `width:${h + 14}px;height:${h}px;padding:4px;${soft}`) + lijntje(V - h - 22, h), 8) }));
/** regels: lines behind a picture each (an address, a plan). rijen: picture keys */
const regels = ({ rijen, h }) => vrij(() => { const rh = Math.floor((h - (rijen.length - 1) * 10) / rijen.length); return { html: rijen.map((p) => row(rh, cell(pic(p, rh - 12, rh - 12, again), `width:${rh + 10}px;height:${rh}px;padding:4px;${soft}`) + lijntje(V - rh - 18, rh), 8)).join('<div style="height:10px;flex-shrink:0"></div>') }; });
/** hand: a big hand with a circle on every finger to draw somebody in */
const hand = ({ h, n = 3 }) => vrij(() => { const c = [[52, 176, 34], [118, 62, 34], [196, 40, 34], [274, 58, 34], [344, 116, 34]].slice(n === 3 ? 1 : 0, n === 3 ? 4 : n); return { html: `<div class="vk-draw" data-dk-box data-vk-draw="1" style="display:flex;justify-content:center;align-items:center;width:${V}px;height:${h}px;flex-shrink:0;border-style:solid">${K.svgBox(Math.floor(h * 1.02), h - 14, '0 0 400 392', `<path d="M118,372 Q100,320 82,288 L22,206 Q8,178 30,160 Q56,146 76,170 L108,206 L88,72 Q86,36 116,32 Q146,30 152,66 L166,168 L166,48 Q168,10 196,8 Q226,10 226,48 L230,166 L246,68 Q252,34 280,34 Q306,40 304,72 L292,184 L316,122 Q330,92 356,98 Q380,108 372,138 L332,270 Q318,330 304,372 Z" fill="#FFF8EE" stroke="${T.ink}" stroke-width="5" stroke-linejoin="round"/>` + c.map(([x, y, q]) => `<circle cx="${x}" cy="${y}" r="${q}" fill="#FFFFFF" stroke="${T.coral}" stroke-width="3.4" stroke-dasharray="7 6"/>`).join(''))}</div>` }; });
/** route: a wide box; the child draws the way from a (lower left) to b (upper right); wat: small pictures below, to draw on the way */
const route = ({ h, a, b, wat: pool = [], n = 5 }) => (env) => { const wat = pool.length ? deal(pool, n, env.ctx, env.tag) : []; return vrij(() => ({ html: `<div style="display:flex;flex-direction:column;gap:12px;width:${V}px;height:${h}px;flex-shrink:0"><div data-dk-box data-vk-draw="1" class="vk-draw" style="width:${V}px;flex:1 1 auto;display:flex;justify-content:space-between;border-style:solid;padding:10px;box-sizing:border-box"><div style="align-self:flex-end">${pic(a, 104, 104, again)}</div><div style="align-self:flex-start">${pic(b, 104, 104, again)}</div></div>${wat.length ? `<div style="display:flex;justify-content:space-between;width:${V}px;height:92px;flex-shrink:0">${wat.map((q) => cell(pic(pOf(q), 104, 82, again), `width:${Math.floor((V - (wat.length - 1) * 12) / wat.length)}px;height:92px;padding:3px;${soft}`)).join('')}</div>` : ''}</div>`, words: ['route'].concat(wat.map(wOf)), namen: wat.length ? 'Alhaalla vasemmalta oikealle: ' + wat.map(wOf).join(', ') + '.' : '' }))(env); };
/** bingo: pictures with a circle under each to colour when it is found; no right answer. pool: keys, n of them for this copy */
const bingo = ({ n, cols, pool, h, picMax = 150 }) => (env) => {
  const got = deal(pool, n, env.ctx, env.tag), gap = 12, r = Math.ceil(n / cols), cw = Math.floor((V - (cols - 1) * gap) / cols), ch = Math.floor((h - (r - 1) * gap) / r), px = Math.min(picMax, cw - 16, ch - 48);
  return { rows: 0, html: `<div data-fks-bingo="1" style="display:grid;grid-template-columns:repeat(${cols},1fr);gap:${gap}px;width:${V}px;flex-shrink:0">${got.map((q) => cell(`<div style="height:${ch - 48}px;display:flex;align-items:center">${pic(pOf(q), K.isScene(pOf(q)) ? cw - 14 : px, K.isScene(pOf(q)) ? ch - 50 : px)}</div>` + RING(T.ink), `height:${ch}px;padding:4px;flex-direction:column;gap:6px;justify-content:center`, 'data-vk-look="1"')).join('')}</div>`, say: [], key: [], words: got.map(wOf), namen: 'Kuvat vasemmalta oikealle: ' + got.map(wOf).join(', ') + '.', open: true };
};
module.exports = { bingo, route, groep, naam, regels, hand, lijntje, leeg, row, nr, soft };
