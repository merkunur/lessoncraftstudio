/**
 * _sv-world-3-art3.js: the large drawings of the SO pages of batch sv-world-3: the time line of 1900 to 2030, the lorry and its
 * blind spots from above, the map with squares, the grave of large stones cut open, the map of Sweden (with Gotland and Öland),
 * squared paper to draw on. Read by _sv-world-3-art2.js.
 */
'use strict';
function make({ A, B, N2, wrap, mark, lead, txt, arrow }) {
  const { R, E, L: P, F, G, TX, person, spruce, OUT } = A, { RED, GREEN, WOOD, GREY, WATER, BLUE, GOLD } = B.C;
  const f1 = (n) => (Math.round(n * 10) / 10).toString();
  /** events: [{ y: year, s: letter }] */
  function timeline(w, events, h = 104) {
    const x0 = 24, x1 = w - 24, at = (y) => x0 + (y - 1900) / 130 * (x1 - x0), Y = h - 34;
    let b = R(0, 0, w, h, '#FBF7EC', 0, 0) + P(`M${x0 - 10},${Y} L${x1 + 12},${Y}`, OUT, 3) + P(`M${x1 + 4},${Y - 7} L${x1 + 13},${Y} L${x1 + 4},${Y + 7}`, OUT, 3);
    for (let y = 1900; y <= 2030; y += 10) b += P(`M${f1(at(y))},${Y - 7} L${f1(at(y))},${Y + 7}`, OUT, 2.2) + txt(f1(at(y)), Y + 24, String(y), 14);
    events.slice().sort((p, q) => p.y - q.y).forEach((e, i) => { const up = i % 2 ? 20 : 44, x = at(e.y); b += P(`M${f1(x)},${Y} L${f1(x)},${Y - up + 8}`, RED, 2.2) + E(f1(x), Y, 4.4, 4.4, RED, 1.3) + (e.t ? txt(f1(Math.max(6 + e.t.length * 4, Math.min(w - 6 - e.t.length * 4, x))), Y - up + 4, e.t, 14) : mark(f1(x), Y - up, e.s, 11.5)); });
    return wrap(w, w, h, b, 'tidslinje');
  }
  /** a lorry from above that drives to the right of the page and will turn right (down): the grey fields are what the driver does not see */
  function lorry(w, L) {
    const V = 240, kid = (x, y, i) => G(x, y, 1, E(0, 0, 13, 7.6, ['#D9534F', '#4A7BD0', '#F4C542', '#5FAF5B', '#8E6CC5'][i], 1.6) + E(0, 0, 6.6, 6.6, '#6B4A32', 1.4));
    let b = R(0, 0, 640, V, '#C9CDD1', 0, 0) + R(0, 0, 640, 26, '#E3DCCB', 0, 1.6) + R(0, 206, 470, 34, '#E3DCCB', 0, 1.6) + R(590, 198, 50, 42, '#E3DCCB', 0, 1.6);
    b += Array.from({ length: 9 }, (_, i) => R(10 + i * 74, 62, 40, 5, '#FFFFFF', 0, 0)).join('');
    b += F('M430,160 L186,160 L150,204 L470,204 Z', '#8F969C', 0) + F('M156,88 L40,70 L40,178 L156,160 Z', '#8F969C', 0) + F('M448,92 L482,84 L482,166 L448,158 Z', '#8F969C', 0);
    b += R(156, 84, 226, 80, '#F4F7FA', 4, 2.4) + [196, 236, 276, 316, 356].map((x) => P(`M${x},86 L${x},162`, '#D3DAE0', 1.6)).join('') + R(388, 88, 58, 72, '#E0705A', 8, 2.4) + F('M426,94 L438,98 L438,150 L426,154 Z', '#CDE9F8', 1.6) + R(414, 80, 12, 8, OUT, 2, 0) + R(414, 160, 12, 8, OUT, 2, 0) + E(410, 112, 6.6, 6.6, '#6B4A32', 1.3);
    b += P('M452,124 L520,124 Q540,124 540,146 L540,192', '#D98A2B', 5, ' stroke-dasharray="12 8"') + P('M529,180 L540,194 L551,180', '#D98A2B', 5);
    const at = { hoger: [320, 184, 352, 184], bakom: [104, 124, 72, 124], fram: [466, 142, 466, 108], langt: [616, 220, 616, 184], trottoar: [240, 226, 272, 224] };
    Object.keys(at).filter((k) => L[k]).forEach((k, i) => { const [x, y, mx, my] = at[k]; b += kid(x, y, i) + mark(mx, my === y ? y : my, L[k], 12); });
    return wrap(w, 640, V, b, 'lastbil');
  }
  /** places: { id: { x, y, l: letter, n: word } }; a map of 12 x 6 squares; km = how much one square is */
  function gridMap(w, places, km, unit = 'km', cols = 12, rows = 6) {
    const s = 50, W0 = cols * s + 20, H0 = rows * s + 46, px = (x) => 10 + x * s, py = (y) => 10 + y * s;
    let b = R(0, 0, W0, H0, '#F2F6E8', 0, 0);
    for (let i = 0; i <= cols; i++) b += P(`M${px(i)},${py(0)} L${px(i)},${py(rows)}`, '#B9C2A6', 1.3); for (let i = 0; i <= rows; i++) b += P(`M${px(0)},${py(i)} L${px(cols)},${py(i)}`, '#B9C2A6', 1.3);
    const ids = Object.keys(places), hub = places[ids[0]];
    ids.slice(1).forEach((k) => { const p = places[k]; b += P(`M${px(hub.x)},${py(hub.y)} L${px(p.x)},${py(p.y)}`, '#C98F56', 6) + P(`M${px(hub.x)},${py(hub.y)} L${px(p.x)},${py(p.y)}`, '#F3E0BC', 3); });
    ids.forEach((k) => { const p = places[k], tw = p.n.length * 9.6 + 12, left = p.y === hub.y && p.x < hub.x, tx = k === ids[0] ? px(p.x) + tw / 2 + 7 : Math.max(px(0) + tw / 2, Math.min(px(cols) - tw / 2, left ? Math.min(px(p.x), px(hub.x) - tw / 2 - 8) : px(p.x))), ty = p.y > rows - 1 ? py(p.y) - 35 : py(p.y) + 12; b += E(px(p.x), py(p.y), 7, 7, RED, 2) + R(tx - tw / 2, ty, tw, 23, '#FFFFFF', 4, 1.3) + txt(f1(tx), ty + 17, p.n, 17); });
    b += P(`M${px(0)},${H0 - 22} L${px(1)},${H0 - 22} M${px(0)},${H0 - 28} L${px(0)},${H0 - 16} M${px(1)},${H0 - 28} L${px(1)},${H0 - 16}`, OUT, 2.6) + txt(px(1) + 12, H0 - 16, `en ruta är ${km} ${unit} i verkligheten`, 18, 'start');
    return wrap(w, W0, H0, b, 'rutkarta');
  }
  /** squared paper to draw on: one square = 18 px */
  const squares = (w, h, s = 22) => { const c = Math.floor((w - 4) / s), r = Math.floor((h - 4) / s), W0 = c * s + 4, H0 = r * s + 4; let b = R(0, 0, W0, H0, '#FFFFFF', 0, 0); for (let i = 0; i <= c; i++) b += P(`M${2 + i * s},2 L${2 + i * s},${2 + r * s}`, '#B9C9D6', 1.2); for (let i = 0; i <= r; i++) b += P(`M2,${2 + i * s} L${2 + c * s},${2 + i * s}`, '#B9C9D6', 1.2); return wrap(W0, W0, H0, b, 'rutpapper'); };
  /** the passage grave, cut open from the side: the roof stones, the wall stones, the chamber, the passage, the mound */
  function grave(w, L) {
    const S = '#A7AEB4', S2 = '#8D959C';
    let b = R(0, 0, 560, 210, '#E4F2FA', 0, 0) + F('M40,178 Q120,40 290,34 Q440,44 520,178 Z', '#B9A06A', 2.2) + F('M40,178 Q120,40 290,34 Q440,44 520,178 L506,178 Q430,60 290,50 Q132,56 56,178 Z', '#8FBF6A', 0) + R(0, 178, 560, 32, '#C9B07A', 0, 1.6);
    b += R(176, 92, 230, 86, '#5A5248', 0, 0) + R(404, 128, 108, 50, '#5A5248', 0, 0);
    b += [[170, 26], [214, 24], [256, 26], [300, 24], [342, 26], [384, 22]].map(([x, ww], i) => F(`M${x},178 L${x + 2},${96 + (i % 2) * 4} Q${x + ww / 2},${90 + (i % 2) * 3} ${x + ww - 2},${97} L${x + ww},178 Z`, i % 2 ? S2 : S, 1.9)).join('');
    b += [[418, 18], [446, 18], [474, 18], [500, 14]].map(([x, ww]) => F(`M${x},178 L${x + 1},136 L${x + ww - 1},135 L${x + ww},178 Z`, S, 1.7)).join('');
    b += F('M152,94 Q156,66 214,64 L290,68 L292,92 Z', S, 2.2) + F('M294,92 L296,66 Q380,60 428,74 L426,94 Z', S2, 2.2) + F('M412,132 L414,116 L518,122 L520,134 Z', S, 2);
    b += E(236, 172, 11, 5, '#EFE6D2', 1.2) + F('M320,176 L324,158 Q332,152 340,158 L344,176 Z', '#B5764A', 1.5) + P('M324,165 L341,165', '#F1D9B8', 1.6) + F('M276,176 L284,162 L290,176 Z', '#D9DEE2', 1.3);
    return wrap(w, 560, 210, b + lead(222, 78, 170, 24, L.tak) + lead(182, 140, 116, 140, L.vagg) + mark(292, 132, L.kammare, 13) + lead(460, 156, 536, 108, L.gang), 'ganggrift');
  }
  /** the dolmen: a few standing stones and one roof stone */
  const dolmen = (w) => wrap(w, 200, 130, R(0, 0, 200, 130, '#E4F2FA', 0, 0) + F('M0,98 Q100,84 200,98 L200,130 L0,130 Z', '#A9D08E', 1.4) + F('M46,108 L52,60 Q62,54 70,60 L72,110 Z M126,110 L128,60 Q138,54 148,62 L154,108 Z', '#A7AEB4', 2) + F('M80,104 L84,62 L116,62 L120,104 Z', '#7F878E', 1.8) + F('M30,60 Q36,34 84,30 Q148,26 170,48 Q172,60 150,62 L52,64 Z', '#B9C0C6', 2.2) + P('M60,44 Q90,38 120,42', '#E1E6EA', 2.6), 'dos');
  /* ---- Sweden */
  const at = ([lon, lat]) => [(lon - 10) * 11.28, (69.6 - lat) * 24];
  const poly = (pts, fill = '#FFFFFF', sw = 2) => `<path d="M${pts.map((p) => at(p).map(f1).join(' ')).join('L')}Z" fill="${fill}" stroke="${OUT}" stroke-width="${sw}" stroke-linejoin="round"/>`;
  const DKI = [[[11.1, 55.7], [11.7, 55.95], [12.15, 55.95], [12.2, 55.6], [11.9, 55.15], [11.2, 55.2]], [[9.85, 55.5], [10.6, 55.6], [10.8, 55.1], [10.1, 55.0]]];
  // lon, lat, and the place of the letter in map units from the dot
  const SPOT = { fjall: [18.5, 67.9, -26, -6], alv: [20.6, 66.35, 26, 2], skog: [16.4, 63.6, 24, -4], vanern: [13.2, 58.9, -30, -2], kust: [18.9, 59.45, 20, -10], slatt: [13.5, 55.72, -20, 8], gotland: [18.45, 57.45, 20, 6] };
  function natur(h, L) {
    const vw = 190, vh = 366, w = Math.round(h * vw / vh);
    let b = R(-18, -8, vw, vh, '#CFE6F2', 0, 0) + ['Norge', 'Finland', 'Danmark'].map((c) => poly(N2.COUNTRIES[c], '#E6E1D6', 1.1)).join('') + DKI.map((p) => poly(p, '#E6E1D6', 1.1)).join('') + poly(N2.COUNTRIES.Sverige, '#CBE3B4') + N2.SE_ISLANDS.map((p) => poly(p, '#CBE3B4', 1.6)).join('');
    const pt = (lon, lat) => at([lon, lat]);
    // the mountains, the river, the lake, the skerries
    b += [[18.2, 68.15], [17.4, 67.3], [16.2, 66.2], [14.9, 64.8], [13.3, 63.2], [12.7, 62.1]].map(([a, c]) => { const [x, y] = pt(a, c); return F(`M${f1(x - 6)},${f1(y + 5)} L${f1(x)},${f1(y - 6)} L${f1(x + 6)},${f1(y + 5)} Z`, '#B7ACA0', 1.1); }).join('');
    b += `<path d="M${[[17.6, 67.2], [18.8, 66.95], [20.0, 66.6], [21.3, 66.0], [22.1, 65.6]].map(([a, c]) => pt(a, c).map(f1).join(' ')).join('L')}" fill="none" stroke="#3F86B8" stroke-width="2.8" stroke-linecap="round"/>`;
    { const [x, y] = pt(13.2, 58.9); b += F(`M${f1(x - 9)},${f1(y + 3)} Q${f1(x - 6)},${f1(y - 9)} ${f1(x + 3)},${f1(y - 9)} Q${f1(x + 11)},${f1(y - 5)} ${f1(x + 7)},${f1(y + 4)} Q${f1(x - 1)},${f1(y + 11)} ${f1(x - 9)},${f1(y + 3)} Z`, '#6FB3DC', 1.2); }
    b += [[18.85, 59.6], [19.05, 59.4], [19.2, 59.62], [18.8, 59.25], [19.3, 59.45]].map(([a, c]) => { const [x, y] = pt(a, c); return E(f1(x), f1(y), 1.7, 1.4, '#CBE3B4', 0.7); }).join('');
    b += [[16.0, 64.2], [17.2, 63.9], [16.4, 63.2], [15.4, 62.6], [18.4, 64.8], [14.8, 61.2]].map(([a, c]) => { const [x, y] = pt(a, c); return F(`M${f1(x)},${f1(y - 6)} L${f1(x + 4)},${f1(y + 4)} L${f1(x - 4)},${f1(y + 4)} Z`, '#4E8F5B', 0.8); }).join('');
    { const [x, y] = pt(13.5, 55.72); b += F(`M${f1(x - 6)},${f1(y - 3)} L${f1(x + 6)},${f1(y - 3)} L${f1(x + 6)},${f1(y + 4)} L${f1(x - 6)},${f1(y + 4)} Z`, '#F0D36A', 0.8); }
    for (const [k, l] of Object.entries(L)) { const [lon, lat, dx, dy] = SPOT[k], [x, y] = at([lon, lat]); b += P(`M${f1(x)},${f1(y)} L${f1(x + dx)},${f1(y + dy)}`, OUT, 1.3) + E(f1(x), f1(y), 2, 2, OUT, 0) + mark(x + dx, y + dy, l, 9.2); }
    return `<div data-dk-box data-w3-big="sverige" style="line-height:0;border-radius:10px;overflow:hidden;width:${w}px;height:${h}px;flex-shrink:0"><svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="-18 -8 ${vw} ${vh}" data-lcs-prim="ns-art">${b}</svg></div>`;
  }
  return { timeline, lorry, gridMap, squares, grave, dolmen, natur };
}
module.exports = { make };
