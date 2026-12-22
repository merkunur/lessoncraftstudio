/**
 * _sv-p-themes-modes-b.js: the pages of the 19 new types K-141 to K-159 (batch sv-p-pages, 2026-12-22; children of 3 to 5).
 * No word stands in this file: make(bank, kit) takes them all from bank.ny (data/sach/sv-p-themes.js). A Norwegian page is a
 * native entry that calls the same modes with its own bank; the type files stay as they are.
 */
'use strict';
module.exports.make = (B, K) => {
  const N = B.ny, { A, W, T, cell, optCell, fit, ROW, arrow, grid, glue, shuffled, orderOf, lines, across, countRows, frame, ringRow, noOf, sideOf, pairRng, pick, spots, nth } = K;
  const page = (title, html, meta, parts) => K.page(N.lbl, title, html, meta, parts), ws = (l) => N.lista(l.map((x) => x.w));
  const stack = (inner, gap = 14) => `<div style="display:flex;flex-direction:column;gap:${gap}px;width:${W}px">${inner}</div>`;
  const box = (inner, h, attrs = '', st = '') => cell(inner, `height:${h}px;width:${W}px;padding:8px;${st}`, attrs);
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  /** the pictures in the order they are printed, never in the order of the answer */
  const kort = (cards) => N.kort(cards.map((c) => c.w).join(', '));
  /** a row: a place or a scene at the left, an arrow, the choices at the right */
  const frameRow = (scene, opts, i, h, sw, v) => { const n = opts.length, ow = Math.floor((W - 22 - sw - 40 - (n + 1) * 10) / n); return `<div class="vk-row" data-vk-row="${i}" data-vk-need="1" data-svp-place="${scene}" style="height:${h}px;${ROW};gap:10px">${cell(fit(scene, sw - 16, h - 38, v), `width:${sw}px;flex-shrink:0;padding:6px`)}<div style="align-self:center">${arrow(40)}</div>${opts.map((o, j) => optCell(fit(o.p, ow - 16, h - 40, v + j * 2), j, o, 'flex:1 1 0;padding:6px')).join('')}</div>`; };
  /** one large scene and two big choices under it */
  const sceneAnd = (scene, opts, v) => `<div data-svp-place="${scene}" style="width:${W}px">${cell(fit(scene, W - 24, 372, v), 'height:396px;padding:8px')}</div><div class="vk-row" data-vk-row="0" data-vk-need="1" style="height:330px;gap:14px;width:${W}px">${opts.map((o, j) => optCell(fit(o.p, 300, 306, v + j * 2), j, o, 'flex:1 1 0;padding:8px')).join('')}</div>`;

  /* ---------------- drawings that belong to one page */
  const REN = require('./_sv-p-themes-ren.js');
  const renScene = (id, w0, h0) => {
    const h = Math.min(h0, Math.floor(w0 * 0.72)), w = Math.floor(h / 0.72), { R, F, G, L, E, spruce } = A;
    const bg = { var: () => R(0, 0, 250, 180, '#E4F2FA', 0, 0) + F('M0,120 Q60,106 125,118 T250,112 L250,180 L0,180 Z', '#CFE3BA', 0) + E(40, 140, 26, 8, '#FFFFFF', 0) + E(214, 150, 22, 7, '#FFFFFF', 0),
      sommar: () => R(0, 0, 250, 180, '#CFE8F5', 0, 0) + F('M-10,130 L54,34 L96,92 L140,22 L200,96 L224,66 L262,130 Z', '#9AA9B8', 2.4) + F('M40,55 L54,34 L70,57 L58,52 Z M124,48 L140,22 L160,47 L142,42 Z', '#FFFFFF', 0) + F('M0,122 Q60,106 125,118 T250,112 L250,180 L0,180 Z', '#8CC47A', 0),
      host: () => R(0, 0, 250, 180, '#F1EBDC', 0, 0) + [[28, 1], [222, 1.1], [190, 0.8]].map(([x, s]) => G(x, 128, s, R(-3, -50, 6, 52, '#FFFFFF', 0, 1.6) + E(0, -58, 20, 26, '#E9A93A', 2))).join('') + F('M0,122 Q60,110 125,120 T250,114 L250,180 L0,180 Z', '#D3A95C', 0),
      vinter: () => R(0, 0, 250, 180, '#DCE9F3', 0, 0) + [[22, 136, 1.4], [62, 126, 1.1], [196, 126, 1.2], [232, 138, 1.5]].map(([x, y, s]) => spruce(x, y, s, '#4F8A68')).join('') + F('M0,128 Q60,114 125,124 T250,120 L250,180 L0,180 Z', '#FFFFFF', 0) }[id]();
    /* [animal, x of the middle, y of the ground, scale] in the units of the scene */
    const deer = (k, x, y, s) => G(x, y, s, `<g transform="translate(${k === 'kalv' ? '-192 -528' : '-342 -486'})">${REN[k]}</g>`), at = { var: () => deer('simle', 164, 160, 0.33) + deer('kalv', 74, 170, 0.33), sommar: () => deer('simle', 128, 166, 0.36), host: () => deer('simle', 74, 146, 0.24) + deer('simle', 188, 146, 0.24) + deer('simle', 130, 172, 0.28), vinter: () => deer('simle', 128, 168, 0.36) }[id];
    return `<div data-svp-ren="${id}" style="position:relative;width:${w}px;height:${h}px;border-radius:8px;overflow:hidden">${A.raw(bg + at(), w, h, '0 0 250 180')}</div>`;
  };
  /**
   * the fire, the rope round it and what lies there: 675 x 740. Nobody is ever drawn inside the rope: a small child copies what a
   * happy child in a picture does. people: [[x, y of the feet, scale]] (an adult and a child hand in hand), things: [{ x, y, svg }]
   */
  const eld = ({ cx, cy, rx, ry, fs, band = 24, people = [], v = 0, sky = 110 }) => {
    const oval = (st, w, x = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="${st}" stroke-width="${w}"${x}/>`;
    return A.R(0, 0, W, 740, '#C9D6EA', 0, 0) + A.F(`M0,${sky} Q170,${sky - 24} 340,${sky - 2} T675,${sky - 12} L675,740 L0,740 Z`, '#DDEDCB', 0) + `<g data-svp-rope="${cx},${cy},${rx},${ry}"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#EADFC0"/>${oval(A.OUT, band + 6)}${oval('#FFFFFF', band)}${oval('#C9B27C', 3, ' stroke-dasharray="14 12"')}</g>` + A.fire(cx, cy + fs * 14, fs) + people.map(([x, y, s], i) => `<g data-svp-person="${x},${y}">${A.G(x, y, s, A.hands(v + i * 2, { warm: true }))}</g>`).join('');
  };
  /** building blocks seen from the front: k = square, l = long, t = roof, b = bridge */
  const blockSvg = (t, x, y, c, u) => { const X = x * u, Y = -(y + 1) * u, w = (t === 'l' || t === 'b' ? 2 : 1) * u, d = u * 0.16, top = `M${X},${Y} l${d},${-d} h${w} l${-d},${d} Z`, side = `M${X + w},${Y} l${d},${-d} v${u} l${-d},${d} Z`, C = A.block[c], shade = `<path d="${side}" fill="#3A3530" fill-opacity=".22"/>`;
    if (t === 't') return A.F(`M${X + u},${Y + u} l${d},${-d} L${X + u / 2 + d},${Y - d} L${X + u / 2},${Y} Z`, C, 3) + `<path d="M${X + u},${Y + u} l${d},${-d} L${X + u / 2 + d},${Y - d} L${X + u / 2},${Y} Z" fill="#3A3530" fill-opacity=".22"/>` + A.F(`M${X},${Y + u} L${X + u / 2},${Y} L${X + u},${Y + u} Z`, C, 3);
    return A.F(top, C, 3) + `<path d="${top}" fill="#FFFFFF" fill-opacity=".35"/>` + A.F(side, C, 3) + shade + (t === 'b' ? A.F(`M${X},${Y} h${w} v${u} h${-u * 0.45} a${u * 0.55},${u * 0.6} 0 0 0 ${-u * 1.1},0 h${-u * 0.45} Z`, C, 3) : A.R(X, Y, w, u, C, 0, 3)); };
  const D = {
    1: [[['k', 0, 0, 'r'], ['k', 0, 1, 'b'], ['t', 0, 2, 'g']], [['l', 0, 0, 'gr'], ['k', 0.5, 1, 'r'], ['t', 0.5, 2, 'b']], [['k', 0, 0, 'b'], ['k', 1, 0, 'g'], ['l', 0, 1, 'r']], [['l', 0, 0, 'b'], ['l', 0, 1, 'g'], ['k', 0.5, 2, 'r']], [['l', 0, 0, 'r'], ['k', 0, 1, 'b'], ['k', 1, 1, 'g']]],
    2: [[['k', 0, 0, 'r'], ['k', 1, 0, 'b'], ['l', 0, 1, 'g'], ['t', 0.5, 2, 'gr']], [['l', 0, 0, 'b'], ['l', 0, 1, 'r'], ['k', 0, 2, 'g'], ['t', 0, 3, 'gr']], [['l', 0, 0, 'gr'], ['k', 0, 1, 'r'], ['k', 1, 1, 'b'], ['l', 0, 2, 'g'], ['t', 0.5, 3, 'r']], [['k', 0, 0, 'g'], ['k', 1, 0, 'b'], ['k', 2, 0, 'g'], ['l', 0.5, 1, 'r'], ['t', 1, 2, 'gr']], [['l', 0, 0, 'r'], ['l', 2, 0, 'b'], ['l', 1, 1, 'g'], ['k', 1.5, 2, 'gr'], ['t', 1.5, 3, 'r']]],
    3: [[['b', 0, 0, 'b'], ['l', 0, 1, 'g'], ['k', 0, 2, 'r'], ['k', 1, 2, 'r'], ['t', 0, 3, 'gr'], ['t', 1, 3, 'gr']], [['k', 0, 0, 'r'], ['b', 1, 0, 'g'], ['k', 3, 0, 'r'], ['l', 1, 1, 'b'], ['k', 1.5, 2, 'gr'], ['t', 1.5, 3, 'r']], [['b', 0, 0, 'r'], ['b', 2, 0, 'r'], ['k', 0, 1, 'b'], ['l', 1, 1, 'g'], ['k', 3, 1, 'b'], ['t', 1.5, 2, 'gr']], [['l', 0, 0, 'g'], ['l', 2, 0, 'b'], ['k', 0, 1, 'r'], ['b', 1, 1, 'gr'], ['k', 3, 1, 'r'], ['t', 1.5, 2, 'b']], [['b', 0, 0, 'gr'], ['k', 2, 0, 'b'], ['l', 0, 1, 'r'], ['k', 2, 1, 'g'], ['k', 0.5, 2, 'b'], ['t', 2, 2, 'r']]],
  };
  const TREE = [[210, 150], [150, 262], [272, 270], [112, 392], [300, 398]];
  /** the tree with things on it, 420 x 560 units */
  const gran = (list, w, h) => A.raw(A.R(190, 486, 40, 64, '#8B5E3C', 0, 4) + A.F('M210,30 L96,210 L324,210 Z', '#3F8F5B', 4) + A.F('M210,130 L58,350 L362,350 Z', '#3F8F5B', 4) + A.F('M210,240 L18,490 L402,490 Z', '#3F8F5B', 4) + list.map((k, i) => `<g data-svp-hang="${k}">${A.G(TREE[i][0], TREE[i][1], 2.9, A.PYNT[k]())}</g>`).join(''), w, h, '0 0 420 560');
  /** a wreath: names in a circle, '' + name = printed, want = left out */
  const krans = (list, gaps, w) => { const n = list.length, r = 122, s = Math.min(0.92, (2 * Math.PI * r) / n / 104); return A.raw(`<circle cx="180" cy="180" r="${r}" fill="none" stroke="${A.OUT}" stroke-width="28"/><circle cx="180" cy="180" r="${r}" fill="none" stroke="#7DAF5B" stroke-width="22"/>` + list.map((k, i) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / n, x = 180 + r * Math.cos(a), y = 180 + r * Math.sin(a); return gaps.includes(i) ? `<g data-svp-want="${k}"><circle cx="${A.f1(x)}" cy="${A.f1(y)}" r="${A.f1(s * 48)}" fill="#FFFFFF" stroke="#F2784B" stroke-width="4" stroke-dasharray="9 7"/></g>` : `<g data-svp-given="${k}">${A.G(x - 50 * s, y - 50 * s, s, A.FLOWER[k]())}</g>`; }).join(''), w, w, '0 0 360 360', 'data-svp-wreath="1"'); };

  return {
    pant(lv, rng, ctx) {
      const X = N.pant, n = lv === 1 ? 2 : 3, ja = pick(ctx, 'pant' + lv, X.ja, n, (a) => a.some((x) => /burk/.test(x.p)) && a.some((x) => /pet/.test(x.p))).map((x) => ({ ...x, right: true })), pool = X.nej[lv - 1], nej = lv === 3 ? [pool[0], pool[1], pool[2 + sideOf(ctx).s]] : pick(ctx, 'pantnej' + lv, pool, n), set = pairRng(ctx, 'pant' + lv + noOf(ctx)).shuffle([...ja, ...nej]);
      return page(X.t, grid(set, { cols: 2, need: n }), { saker: set.map((x) => x.p) }, { how: X.how(X.tal[n]), read: X.read(X.tal[n]), key: ws([...new Set(ja.map((x) => x.w))].map((w) => { const k = ja.filter((x) => x.w === w).length; return { w: k > 1 ? X.flera[w][k] : w }; })), talk: X.talk, think: X.think });
    },
    ratt(lv, rng, ctx) {
      const X = N.ratt, v = noOf(ctx), S = X.S;
      if (lv === 3) { const L = nth([[0, 2, 3, 1], [4, 5, 0, 2], [1, 3, 5, 4], [2, 0, 4, 3], [5, 1, 2, 0]], ctx, 1, -1).map((i) => S[i]); return page(X.t, `<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;width:${W}px">${L.map((x, j) => cell(fit(x.p, 150, 112, v + j), `height:128px;padding:6px;background:${T.cream}`, `data-svp-thing="${x.w}"`)).join('')}</div>` + frame(596), { bilder: L.map((x) => x.w) }, { how: X.how3, read: X.read3(ws(L)), key: X.key3, talk: X.talk, think: X.think }); }
      const L = lv === 1 ? nth([[0, 1, 2, 3], [2, 0, 3, 1], [1, 3, 0, 2], [3, 2, 1, 0], [0, 3, 2, 1]], ctx, 1, -1).map((i) => S[i]) : nth([[0, 1, 2, 3, 4, 5], [5, 2, 0, 4, 1, 3], [3, 4, 5, 0, 2, 1], [1, 5, 4, 2, 3, 0], [4, 0, 3, 5, 1, 2]], ctx, 1, -1).map((i) => S[i]);
      return page(X.t, grid(L, { cols: 2, under: 'heart', v }), { bilder: L.map((x) => x.w) }, { how: lv === 1 ? X.how : X.how2, read: X.read(ws(L), lv), key: X.key, talk: X.talk, think: X.think });
    },
    lucia(lv, rng, ctx) {
      const X = N.lucia, v = noOf(ctx), R = lv === 1 ? nth([[['ljus', 2], ['ljus', 3]], [['ljus', 3], ['ljus', 1]], [['ljus', 1], ['ljus', 2]], [['ljus', 2], ['ljus', 1]], [['ljus', 3], ['ljus', 2]]], ctx, 1, -1) : lv === 2 ? nth([[['ljus', 4], ['stjarna', 3]], [['ljus', 5], ['stjarna', 2]], [['ljus', 3], ['stjarna', 5]], [['ljus', 2], ['stjarna', 4]], [['ljus', 4], ['stjarna', 5]]], ctx, 1, -1) : nth([[['ljus', 5], ['stjarna', 2], ['ljus', 4]], [['ljus', 3], ['stjarna', 4], ['ljus', 5]], [['ljus', 4], ['stjarna', 3], ['ljus', 2]], [['ljus', 2], ['stjarna', 5], ['ljus', 3]], [['ljus', 5], ['stjarna', 4], ['ljus', 1]]], ctx, 1, -1);
      const html = countRows(R.map(([k, n], i) => ({ n, w: X[k], html: (w, h) => { const tw = Math.min(Math.floor((w - (n - 1) * 6) / n), Math.floor(h * 0.6)); return Array.from({ length: n }, (_, j) => A.tarna(v + i * 3 + j, k, tw, h)).join(''); } })), { of: lv === 1 ? 4 : 5 });
      return page(X.t, html, { rader: R.map((r) => r.join(' ')) }, { how: X.how, read: R.map(([k], i) => X.read(k, i)), key: R.map(([k, n]) => `${n} ${k === 'stjarna' && n === 1 ? X.enstjarna : X[k]}`), talk: X.talk, think: X.think });
    },
    gran(lv, rng, ctx) {
      const X = N.gran, n = lv + 2, k = nth([[1, 1, 1, 1, 1], [1, 2, 1, 2, 1], [2, 1, 3, 2, 3]][lv - 1], ctx, 1, -1), R = pairRng(ctx, 'gran' + lv + noOf(ctx)), kinds = R.shuffle(Object.keys(X.namn)).slice(0, n), down = R.shuffle(kinds.slice()).slice(0, k), left = n - k;
      const px = k === 1 ? 170 : k === 2 ? 150 : 124, th = lv === 1 ? 740 : 618; // three years: one thing to do, no rings to count with
      const html = `<div style="display:flex;gap:14px;width:${W}px;height:${th}px">${cell(gran(kinds, lv === 1 ? 430 : 420, th - 20), 'flex:1 1 auto;padding:8px', `data-svp-tree="${n}"`)}<div style="width:212px;display:flex;flex-direction:column;justify-content:flex-end">${cell(down.map((d) => `<div data-svp-down="${d}">${A.raw(A.PYNT[d](), px, px, '-18 -20 36 38')}</div>`).join(''), 'height:520px;flex-direction:column;gap:6px;padding:8px;background:#EBD3AE;border:9px solid #C99763')}</div></div>` + (lv === 1 ? '' : box(ringRow(5, 62, 26), 108, `data-svp-count="${left}" data-svp-of="5" data-svp-thing="kvar"`));
      return page(X.t, html, { pynt: kinds, bort: down }, { how: lv === 1 ? X.how1 : X.how, read: lv === 1 ? X.read1 : X.read, key: X.key(left, N.lista(down.map((d) => X.namn[d]))), talk: X.talk, think: X.think });
    },
    svamp(lv, rng, ctx) {
      const X = N.svamp, v = noOf(ctx), djur = X.djur[(v + 1) % 2];
      if (lv === 3) { const O = orderOf(3, ctx, 1, 2); return page(X.t, glue(shuffled(X.steg, O), 3, { v }), { ordning: O }, { how: N.cut2, read: [...X.read[3], X.regel], key: X.steg.map((x) => x.w), talk: X.talk3, think: X.think }); }
      const at = lv === 1 ? [[0, 1, 1, 0, 1][(v - 1) % 5]] : spots(ctx, 'svamp2', 2, 2), R = [[X.bild, X.vuxen, djur], [X.hander, X.tval, X.boll]].slice(0, lv).map(([b, ok, no], i) => [b, K.withRight(ok, [no], at[i])]);
      return page(X.t, lv === 1 ? sceneAnd(R[0][0], R[0][1], v) : stack(R.map(([b, o], i) => frameRow(b, o, i, 363, 268, v)).join('')), { val: R.map((r) => r[1].map((o) => o.w).join(' / ')) }, { how: X.how[lv], read: [...X.read[lv], X.regel], key: lv === 1 ? X.vuxen.w : R.map((r) => r[1].find((o) => o.right).w), talk: X.talk, think: X.think });
    },
    brasa(lv, rng, ctx) {
      const X = N.brasa, v = noOf(ctx), inne = X.inne[(v + 1) % 2], parts = { how: X.how[lv], read: X.read[lv](inne), key: X.key[lv](inne), talk: X.talk[lv], think: X.think };
      const at = (x, y, p, px, attrs = '') => `<div${attrs} style="position:absolute;left:${x - Math.round(px / 2)}px;top:${y - Math.round(px / 2)}px;width:${px}px;height:${px}px;line-height:0;display:flex;align-items:center;justify-content:center">${fit(p, px - 6, px - 6)}</div>`;
      if (lv === 1) {
        const P = nth([[0, 2, 3], [1, 2, 4], [0, 1, 3], [2, 3, 4], [0, 1, 4]], ctx, 1, -1).map((i) => [[118, 250, 1.6], [337, 208, 1.5], [556, 250, 1.6], [76, 728, 1.5], [598, 728, 1.5]][i]);
        return page(X.t, `<div class="vk-cell" data-dk-box data-vk-open="1" data-svp-fire="1" style="position:relative;width:${W}px;height:740px;padding:0;overflow:hidden">${A.raw(eld({ cx: 337, cy: 424, rx: 262, ry: 168, fs: 3.6, band: 36, people: P, v }), W - 4, 736, '0 0 675 740')}</div>`, { grupper: P.length, blad: v }, parts);
      }
      if (lv === 2) {
        const I = nth([[176, 400], [500, 408], [470, 330], [206, 330], [190, 440]], ctx, 1, -1), ute = nth([[0, 1, 2], [2, 0, 1], [1, 2, 0], [0, 2, 1], [1, 0, 2]], ctx, 1, -1).map((i) => X.ute[i]), O = nth([[[100, 640], [337, 668], [575, 640]], [[90, 610], [300, 670], [560, 660]], [[120, 660], [380, 668], [590, 610]], [[84, 640], [290, 668], [520, 672]], [[150, 668], [400, 668], [596, 640]]], ctx, 1, -1);
        const P = v % 2 ? [[112, 236, 1.45], [566, 236, 1.45]] : [[128, 230, 1.45], [337, 178, 1.3], [560, 236, 1.45]], L = [{ ...inne, right: true, at: I }, ...ute.map((x, i) => ({ ...x, at: O[i] }))].sort((a, b) => a.at[0] - b.at[0]);
        return page(X.t, `<div data-vk-row="0" data-vk-need="1" data-dk-box data-svp-fire="1" style="position:relative;width:${W}px;height:740px;border-radius:12px;overflow:hidden">${A.raw(eld({ cx: 337, cy: 390, rx: 268, ry: 158, fs: 2.7, band: 22, people: P, v }), W, 736, '0 0 675 736')}${L.map((x, j) => at(x.at[0], x.at[1], x.p, 112, ` data-vk-opt="${j}" data-vk-w="${x.w}" data-svp-at="${x.at}"${x.right ? ' data-vk-right="1"' : ''}`)).join('')}</div>`, { inne: inne.w, ute: ute.map((x) => x.w), blad: v }, parts);
      }
      const C = nth([[337, 232], [250, 250], [420, 240], [330, 520], [240, 500]], ctx, 1, -1), sida = nth([1, -1, -1, 1, 1], ctx, 1, -1), T0 = [C[0] + sida * 114, C[1] + 22];
      return page(X.t, frame(740, { inner: A.raw(eld({ cx: C[0], cy: C[1], rx: 206, ry: 124, fs: 2.3, band: 18, v, sky: 90 }), W - 6, 734, '0 0 675 740') + at(T0[0], T0[1], inne.p, 84, ` data-svp-inne="${inne.w}" data-svp-at="${T0}"`) }).replace('data-vk-draw="1"', 'data-vk-draw="1" data-svp-fire="1"'), { inne: inne.w, blad: v }, parts);
    },
    krans(lv, rng, ctx) {
      const X = N.krans, F0 = nth([['prastkrage', 'blaklint', 'klover'], ['smorblomma', 'blad', 'prastkrage'], ['klover', 'prastkrage', 'smorblomma'], ['blaklint', 'smorblomma', 'blad'], ['blad', 'klover', 'blaklint']], ctx, 1, -1), [a, b, c] = F0, g = noOf(ctx) % 3;
      const mk = (u, n, gaps) => ({ u, n, gaps, list: Array.from({ length: n }, (_, i) => u[i % u.length]) });
      const L = lv === 1 ? [mk([a, b], 8, [[4, 7], [5, 6], [4, 5]][g])] : lv === 2 ? [mk([a, b], 8, [[4, 7], [5, 6], [4, 5]][g]), mk([c, a, a], 9, [[6, 8], [6, 7], [7, 8]][g])] : [mk([a, b, c], 12, [[6, 8, 10], [7, 9, 11], [6, 9, 10]][g]), mk([b, a, c], 12, [[7, 8, 11], [6, 9, 11], [8, 9, 10]][g])]; // two whole units stand before the first gap
      const html = L.length === 1 ? box(krans(L[0].list, L[0].gaps, 660), 740) : `<div class="vk-cell vk-white" data-dk-box style="position:relative;width:${W}px;height:740px;display:block">${L.map((x, i) => `<div style="position:absolute;left:${i ? 270 : 6}px;top:${i ? 336 : 4}px">${krans(x.list, x.gaps, 394)}</div>`).join('')}</div>`;
      return page(X.t, html, { kransar: L.map((x) => x.u.join('')), luckor: L.map((x) => x.gaps.join('')) }, { how: X.how + (lv === 1 ? X.how1 : ''), read: L.map((x, i) => X.read(x.list.slice(0, x.gaps[0]).map((k) => X.namn[k]).join(', '), L.length > 1 ? X.nr[i] : '')).concat(X.read2), key: L.map((x) => x.gaps.map((i) => X.namn[x.list[i]]).join(', ')), talk: X.talk, think: X.think });
    },
    ren(lv, rng, ctx) {
      const X = N.ren, S = (lv === 1 ? nth([[1, 3], [3, 1], [0, 3], [1, 0], [3, 0]], ctx, 1, -1) : lv === 2 ? nth([[0, 1, 3], [1, 2, 3], [3, 0, 1], [0, 2, 3], [0, 1, 2]], ctx, 1, -1) : [0, 1, 2, 3]).map((i) => X.S[i]);
      const right = across(S, ctx);
      const html = lines(S.map((x) => ({ id: x.id, html: (w, h) => `<div style="display:flex;flex-direction:column;align-items:center;gap:4px">${fit(x.ikon, w, Math.min(150, h - 40))}${K.word(x.w)}</div>` })), right.map((x) => ({ id: x.id, html: (w, h) => renScene(x.id, w, h) })), { leftW: 190, rightW: 372 });
      return page(X.t, html, { arstider: S.map((x) => x.id), plats: right.map((x) => x.id) }, { how: X.how, read: [X.read, ...S.map((x) => x.sag)], key: S.map((x) => x.key), talk: X.talk, think: X.think });
    },
    krok(lv, rng, ctx) {
      const X = N.krok, v = noOf(ctx), n = lv + 1, rest = pick(ctx, 'krok' + lv, X.M.filter((m) => lv < 3 || !/bilen|tulpan/.test(m.w)), lv === 3 ? 2 : n), S = lv === 3 ? pairRng(ctx, 'krok3x' + v).shuffle([...X.like[(v - 1) % 2], ...rest]) : rest;
      const right = across(S, ctx);
      const dir = lv === 1 ? 'flex-direction:column;' : '', size = (w, h) => (lv === 1 ? Math.min(w, Math.floor(h / 2) - 6) : Math.min(Math.floor(w * 0.5), h));
      const html = lines(S.map((x, i) => ({ id: x.w, html: (w, h) => { const px = size(w, h); return `<div style="display:flex;${dir}gap:8px;align-items:center">${A.raw(A.kid(v + i * 2, 0, { y: 0, s: 1 }), px, px, '-27 -76 54 54')}${fit(x.p, px, px)}</div>`; } })), right.map((x) => ({ id: x.w, html: (w, h) => { const px = size(w, h); return `<div style="display:flex;${dir}gap:6px;align-items:center">${lv === 1 ? fit('p:krok', px, px) + fit(x.p, px, px) : fit(x.p, px, px) + fit('p:krok', px, px)}</div>`; } })), { leftW: 286, rightW: 286 });
      return page(X.t, html, { marken: S.map((x) => x.w), krokar: right.map((x) => x.w) }, { how: X.how, read: X.read(ws(S)), key: X.key, talk: X.talk, think: X.think });
    },
    fagelbord(lv, rng, ctx) {
      const X = N.fagelbord, NN = lv === 1 ? nth([[1, 3], [3, 2], [2, 3], [2, 1], [3, 1]], ctx, 1, -1) : lv === 2 ? nth([[5, 3], [2, 4], [4, 5], [4, 1], [3, 5]], ctx, 1, -1) : nth([[3, 5, 2], [4, 1, 3], [2, 3, 5], [5, 4, 1], [1, 4, 2]], ctx, 1, -1), R = pairRng(ctx, 'fagel' + lv + noOf(ctx)), most = Math.max(...NN), h = Math.floor((740 - (NN.length - 1) * 14) / NN.length), kinds = Object.keys(X.namn);
      const html = `<div data-vk-row="0" data-vk-need="1" style="display:flex;flex-direction:column;gap:14px;width:${W}px">${NN.map((n, j) => { const b = Array.from({ length: n }, () => kinds[Math.floor(R.next() * 3)]), ph = h - 20, pw = Math.min(W - 24, Math.floor(ph * 2)); return optCell(A.birdTable(b, pw, Math.floor(pw / 2)), j, { w: String(n), right: n === most }, `height:${h}px;padding:8px`); }).join('')}</div>`;
      return page(X.t, html, { antal: NN }, { how: X.how, read: X.read(X.tal[NN.length]), key: X.key(most), talk: X.talk, think: X.think });
    },
    skal(lv, rng, ctx) {
      const X = N.skal, C = lv === 1 ? [X.S[0], X.S[1], X.S[3]] : X.S, O = orderOf(C.length, ctx, lv === 1 ? 1 : 5, lv), cards = shuffled(C, O); if (lv === 3) cards.splice([1, 3, 0, 4, 2][(noOf(ctx) - 1) % 5], 0, { ...X.plast, n: 0 });
      return page(X.t, glue(cards, C.length, {}), { ordning: O }, { how: (lv === 1 ? N.cut1 : N.cut2) + (lv === 3 ? X.how3 : ''), read: [X.read, kort(cards), ...(lv === 3 ? [X.read3] : [])], key: C.map((x, i) => x.w + (lv === 3 && i === C.length - 1 ? '. ' + X.key3 : '')), talk: X.talk, think: (lv === 1 ? N.efter(C.map((x) => x.sag)) : '') + X.think });
    },
    bana(lv, rng, ctx) {
      const X = N.bana, v = noOf(ctx), S = X.K, n = lv + 2;
      const L = lv === 1 ? nth([[0, 1, 2, 4], [6, 3, 0, 2], [1, 5, 4, 7], [2, 0, 6, 1], [3, 4, 1, 5]], ctx, 1, -1).map((i) => S[i]) : lv === 2 ? nth([[0, 1, 2, 3, 4, 6], [4, 5, 7, 6, 1, 2], [3, 0, 6, 7, 4, 5], [2, 4, 1, 0, 6, 7], [6, 3, 5, 4, 2, 0]], ctx, 1, -1).map((i) => S[i]) : nth([[0, 1, 2, 3, 4, 5, 6, 7], [4, 6, 1, 7, 0, 2, 5, 3], [7, 2, 5, 0, 6, 3, 1, 4], [3, 4, 0, 6, 2, 7, 1, 5], [5, 7, 3, 1, 4, 6, 0, 2]], ctx, 1, -1).map((i) => S[i]);
      const parts = { how: X.how(X.tal[n], lv) + (lv === 3 ? X.how3 : ''), read: X.read(ws(L)), key: X.key, talk: X.talk, think: X.think };
      if (lv === 1) return page(X.t, glue(L.map((x) => ({ ...x, n: 0 })), 3, { v, open: true, mix: true }), { kort: L.map((x) => x.w) }, parts);
      const rowsN = lv === 2 ? 4 : 5, cut = 34, gap = 10, cw = lv === 2 ? Math.floor((W - 2 * gap) / 3) : 190, h = Math.floor((740 - cut - (rowsN - 1) * gap - gap) / rowsN);
      const slot = (i) => `<div class="vk-draw" data-dk-box data-svp-slot="${i}" style="height:${h}px;border-color:${T.teal}"><span style="position:absolute;left:6px;top:6px"><span class="vk-num" data-dk-box>${i}</span></span></div>`, mark = (p) => cell(fit(p, 100, h - 16), `height:${h}px;padding:6px;background:${T.cream}`, '', 'vk-cell');
      const track = lv === 2 ? [mark('p:start'), slot(1), slot(2), slot(3), slot(4), mark('p:mal')] : [];
      const g3 = (inner) => `<div style="display:grid;grid-template-columns:repeat(3,${cw}px);gap:${gap}px;width:${W}px;justify-content:space-between">${inner}</div>`;
      const cards = L.map((x, j) => `<div class="vk-cell vk-white" data-dk-box data-svp-card="${x.w}" style="height:${h}px;border:2.5px dashed ${T.inkSoft};border-radius:4px;padding:5px">${fit(x.p, cw - 16, h - 14, v + j)}</div>`).join('');
      return page(X.t, `<div data-svp-glue="${n}" data-svp-open="1" style="display:flex;flex-direction:column;gap:${gap / 2}px;width:${W}px">${lv === 2 ? g3(track.join('')) : [[mark('p:start'), slot(1), slot(2)], [slot(3), slot(4), slot(5), cell(fit('p:mal', 66, h - 16), `height:${h}px;padding:3px;background:${T.cream}`)]].map((r, i) => `<div style="display:grid;grid-template-columns:${i ? '190px 190px 190px 75px' : '275px 190px 190px'};gap:${gap}px;width:${W}px">${r.join('')}</div>`).join('')}<div style="display:flex;align-items:center;gap:8px;width:${W}px;height:${cut}px"><div style="flex:1 1 auto;border-top:3px dashed ${T.inkSoft}"></div>${K.scissors(28)}</div>${g3(cards + (lv === 3 ? `<div class="vk-cell vk-white" data-dk-box data-svp-own="1" style="height:${h}px;border:2.5px dashed ${T.inkSoft};border-radius:4px;padding:5px;position:relative"><div style="position:absolute;right:8px;top:8px">${fit('classroom/crayon', 56, 56)}</div></div>` : ''))}</div>`, { kort: L.map((x) => x.w) }, parts);
    },
    bygg(lv, rng, ctx) {
      const X = N.bygg, d = nth(D[lv], ctx, 1, -1), w = Math.max(...d.map(([t, x]) => x + (t === 'l' || t === 'b' ? 2 : 1))), hh = Math.max(...d.map(([, , y]) => y + 1)), H = 570, u = Math.min(150, Math.floor((H - 50) / (hh + 0.2)), Math.floor((W - 70) / (w + 0.2))), bw = w * u + u * 0.2, x0 = (W - 20 - bw) / 2;
      const main = A.raw(A.R(0, H - 36, W - 20, 36, '#E3C9A2', 0, 0) + A.G(x0, H - 20, 1, d.slice().sort((p, q) => p[2] - q[2] || p[1] - q[1]).map(([t, x, y, c]) => `<g data-svp-block="${t}${c}">${blockSvg(t, x, y, c, u)}</g>`).join('')), W - 20, H, `0 0 ${W - 20} ${H}`);
      const cnt = {}; d.forEach(([t]) => { cnt[t] = (cnt[t] || 0) + 1; });
      const q = 58, need = d.slice().sort((p, r) => (p[0] + p[3]).localeCompare(r[0] + r[3])).map(([t, , , c]) => { const bwid = (t === 'l' || t === 'b' ? 2 : 1) * q + 12; return A.raw(A.G(2, q + 12, 1, blockSvg(t, 0, 0, c, q)), Math.round(bwid * 0.86), 66, `0 0 ${bwid + 2} ${q + 16}`); }).join('');
      return page(X.t, box(main, 590, `data-svp-build="${d.length}"`) + box(need, 134, 'data-svp-need="1"', `gap:16px;background:${T.cream}`), { bygge: d.map((b) => b.join('')).join(' ') }, { how: X.how, read: X.read, key: X.behov + ': ' + N.lista(Object.entries(cnt).map(([t, c]) => `${c} ${c === 1 ? X.En[t] : X.F[t]}`)) + '.', talk: X.talk, think: X.think });
    },
    matta(lv, rng, ctx) {
      const X = N.matta, O0 = nth([['kotte', 'lov', 'sten'], ['sten', 'ekollon', 'lov'], ['lov', 'sten', 'kotte'], ['ekollon', 'kotte', 'sten'], ['sten', 'lov', 'ekollon']], ctx, 1, -1), [a, b, c] = O0, h = 236;
      const cols = lv === 1 ? 5 : 4, sq = (k, given) => (given ? cell(fit(X.N[k].p, lv === 1 ? 108 : 134, 170), `height:${h}px;padding:6px`, `data-svp-given="${k}"`) : `<div class="vk-draw" data-dk-box data-svp-want="${k}" style="height:${h}px"></div>`);
      const R = lv === 1 ? [[[a, b], 4], [[c, a], 4], [[b, c], 4]] : [[lv === 2 ? [a, a, b] : [a, b, c], lv === 2 ? 7 : 7]];
      const cells = lv === 1 ? R.flatMap(([u, g]) => Array.from({ length: 5 }, (_, i) => sq(u[i % 2], i < g))) : Array.from({ length: 12 }, (_, i) => sq(R[0][0][i % 3], i < R[0][1]));
      const nm = (k) => X.N[k].w, seq = (u, from, to) => Array.from({ length: to - from }, (_, i) => nm(u[(from + i) % u.length])).join(', ');
      return page(X.t, K.gridBox(cells.join(''), cols, 12, 'data-svp-mat="1"'), { matta: R.map((r) => r[0].join('-')) }, { how: X.how, read: R.map(([u, g]) => X.read(seq(u, 0, g))), key: R.map(([u, g]) => seq(u, g, lv === 1 ? 5 : 12)), talk: X.talk, think: X.think });
    },
    bjorn(lv, rng, ctx) {
      const X = N.bjorn, v = noOf(ctx), C = lv === 1 ? X.S.slice(0, 3) : X.S, O = orderOf(C.length, ctx, lv === 1 ? 1 : 5, lv + 1), cards = shuffled(C, O);
      return page(X.t, glue(cards, lv === 3 ? 5 : C.length, { v, last: lv === 3 ? fit('classroom/crayon', 52, 52) : '' }), { ordning: O }, { how: X.how[lv === 1 ? 1 : 2] + (lv === 3 ? X.how3 : ''), read: [X.read, kort(cards), ...(lv === 3 ? [X.read3] : [])], key: C.map((x) => cap(x.w)), talk: X.talk, think: (lv === 1 ? N.efter(C.map((x) => x.sag)) : '') + X.think });
    },
    flagga(lv, rng, ctx) {
      const X = N.flagga, v = noOf(ctx), pole = (inner, h) => `<div style="display:flex;align-items:flex-start;height:${h}px"><span style="display:block;width:9px;height:${h}px;background:#B07A48;border:2px solid ${T.ink};border-radius:5px;box-sizing:border-box"></span>${inner}</div>`, blank = (w) => `<div data-svp-own="1" style="line-height:0">${A.raw(`<rect x="2" y="2" width="316" height="196" fill="#FFFFFF" stroke="${T.coral}" stroke-width="4" stroke-dasharray="12 9"/>`, w, Math.round((w * 200) / 320), '0 0 320 200')}</div>`;
      const kid = (j, h) => `<div style="align-self:flex-end;line-height:0">${A.svg(Math.round(h * 0.76), h, '-30 -76 60 79', A.kid(v + j * 2, 0, { y: 0, s: 1 }))}</div>`, own = (w, h, kh, j) => `${kid(j, kh)}<div style="width:4px"></div>${pole(blank(w), h - 22)}`;
      const se = (w, h) => box(`<div style="align-self:flex-start">${A.flagSE(116, true)}</div><div style="width:18px"></div>${pole(A.flagSE(w, false), h - 22)}`, h, 'data-svp-flagga="se"'), sa = (w, h) => box(`<div style="align-self:flex-start">${A.samiFlag(116, true)}</div><div style="width:18px"></div>${pole(A.samiFlag(w, false), h - 22)}`, h, 'data-svp-flagga="sapmi"');
      const html = lv === 1 ? se(500, 363) + box(own(486, 363, 200, 0), 363) : lv === 2 ? se(520, 374) + `<div style="display:flex;gap:14px;width:${W}px">${[0, 1].map((j) => cell(own(212, 352, 130, j), 'flex:1 1 0;height:352px;padding:8px')).join('')}</div>` : [se, sa].map((f) => f(f === sa ? 284 : 336, 237)).join('') + box(own(330, 237, 186, 0), 237);
      return page(X.t, html, { blad: v }, { how: X.how[lv], read: X.read[lv], key: X.key[lv], talk: X.talk, think: X.think + (lv === 3 ? X.think3 : '') });
    },
    antal(lv, rng, ctx) {
      const X = N.antal, v = noOf(ctx), n = [10, 15, 20][lv - 1], r = n / 5, h = Math.floor((740 - (r - 1) * 12) / r), kw = Math.min(124, Math.floor((h * 80) / 154));
      return page(X.t, `<div data-svp-figures="${n}" style="display:grid;grid-template-columns:repeat(5,1fr);gap:12px 0;width:${W}px;place-items:center">${Array.from({ length: n }, (_, i) => `<div data-dk-box style="height:${h}px;display:flex;align-items:center;line-height:0">${A.outlineKid(i * 3 + v, kw, h)}</div>`).join('')}</div>`, { figurer: n, blad: v }, { how: X.how + (lv === 1 ? X.how1 : ''), read: X.read, key: X.key, talk: X.talk, think: X.think });
    },
    flytt(lv, rng, ctx) {
      const X = N.flytt, v = noOf(ctx), PLAN = lv === 1 ? nth([['b0', 'k0', 'b1', 'k1'], ['k1', 'b0', 'k0', 'b1'], ['b2', 'k2', 'k0', 'b0'], ['k0', 'b1', 'b2', 'k1'], ['k2', 'b2', 'k1', 'b1']], ctx, 1, -1) : nth([['b0', 'k0', 'k1', 'b1', 'k2', 'b2'], ['k2', 'b1', 'b0', 'k1', 'b2', 'k0'], ['b2', 'k0', 'b0', 'k2', 'b1', 'k1'], ['k1', 'b2', 'k2', 'b0', 'k0', 'b1'], ['b1', 'k2', 'b2', 'k0', 'b0', 'k1']], ctx, 1, -1), L = PLAN.map((c) => ({ ...(c[0] === 'b' ? X.bort : X.kvar)[Number(c[1])], to: c[0] === 'b' ? 'bort' : 'kvar' }));
      const rowsN = L.length + (lv === 3 ? 1 : 0), gap = lv === 1 ? 14 : 8, h = Math.floor((740 - (rowsN - 1) * gap) / rowsN), pw = 186;
      const panel = (inner, id, bg) => `<div class="vk-cell" data-dk-box data-svp-to="${id}" style="width:${pw}px;height:740px;background:${bg};flex-shrink:0;padding:6px">${inner}</div>`;
      const mid = L.map((x) => cell(fit(x.p, 170, h - 14), `height:${h}px;width:190px;padding:5px`, `data-svp-from="${x.to}" data-svp-thing="${x.w}"`)).join('') + (lv === 3 ? `<div class="vk-draw" data-dk-box data-vk-draw="1" style="height:${h}px;width:190px"></div>` : '');
      const html = `<div data-svp-lines="1" style="display:flex;justify-content:space-between;width:${W}px">${panel(A.raw(A.R(0, 0, 170, 710, '#FFF3D6', 0, 0) + A.sun(85, 210, 48) + A.F('M0,430 Q42,414 85,428 T170,420 L170,710 L0,710 Z', '#F1D9A2', 0) + A.F('M0,520 Q42,506 85,520 T170,512 L170,710 L0,710 Z', '#7EC0E6', 0) + A.L('M24,566 q9,-7 18,0 t18,0 M96,606 q9,-7 18,0 t18,0', '#FFFFFF', 4), 170, 710, '0 0 170 710'), 'bort', '#FFF3D6')}<div style="display:flex;flex-direction:column;justify-content:space-between;height:740px">${mid}</div>${panel(A.raw(A.R(0, 0, 170, 710, '#E3EEF5', 0, 0) + A.F('M0,520 Q42,506 85,520 T170,512 L170,710 L0,710 Z', '#FFFFFF', 0) + A.R(76, 300, 18, 260, '#8B5E3C', 0, 3) + A.R(26, 206, 8, 88, '#8B5E3C', 0, 2.4) + A.R(136, 206, 8, 88, '#8B5E3C', 0, 2.4) + A.F('M4,212 L85,150 L166,212 Z', '#A8553A', 3.4) + A.R(10, 288, 150, 16, '#B07A48', 3, 3) + Array.from({ length: 11 }, (_, i) => A.E(24 + i * 12, 284, 4, 3, '#6B4A32', 0)).join('') + [[30, 70], [120, 100], [60, 440], [136, 400], [100, 40], [24, 380]].map(([x, y]) => A.E(x, y, 5, 5, '#FFFFFF', 0)).join(''), 170, 710, '0 0 170 710'), 'kvar', '#E3EEF5')}</div>`;
      return page(X.t, html, { faglar: L.map((x) => x.w) }, { how: X.how + (lv === 3 ? X.how3 : ''), read: X.read(ws(L)), key: [`${cap(X.keyb)}: ${ws(L.filter((x) => x.to === 'bort'))}`, `${cap(X.keyk)}: ${ws(L.filter((x) => x.to === 'kvar'))}`], talk: X.talk, think: X.think });
    },
    vatten(lv, rng, ctx) {
      const X = N.vatten, v = noOf(ctx), Q = X.plats, ensam = X.ensam[(v - 1) % 3], think = X.think;
      if (lv === 1) { const id = v % 2 ? 'brygga' : 'bat', q = Q[id]; return page(X.t, sceneAnd(q.p, K.withRight(q.ok, [ensam], [1, 0, 0, 1, 1][(v - 1) % 5]), v), { plats: [id] }, { how: X.how[1](q.best), read: [q.las + X.ringa, X.regel], key: X.key1[id], talk: X.talk, think }); }
      const ids = lv === 2 ? nth([['brygga', 'bat'], ['brygga', 'is'], ['bat', 'brygga'], ['is', 'brygga'], ['bat', 'brygga']], ctx, 1, -1) : nth([['brygga', 'bat', 'is'], ['is', 'brygga', 'bat'], ['bat', 'is', 'brygga'], ['bat', 'brygga', 'is'], ['is', 'bat', 'brygga']], ctx, 1, -1), n = ids.length;
      const at = lv === 2 ? spots(ctx, 'vatten2', 2, 2) : nth([[2, 0, 1], [1, 2, 0], [0, 2, 1], [1, 0, 2], [2, 1, 0]], ctx, 1, -1);
      const R = ids.map((id, i) => { const no = lv === 2 ? [id === 'is' ? X.vinter : id === 'brygga' ? X.vast : ensam] : id === 'is' ? [X.vinter, X.kompis] : [X.vast, X.utan]; return [Q[id], K.withRight(Q[id].ok, (v + i) % 2 ? no : no.slice().reverse(), at[i])]; });
      return page(X.t, stack(R.map(([q, o], i) => frameRow(q.p, o, i, Math.floor((740 - (n - 1) * 14) / n), lv === 2 ? 268 : 190, v + i)).join('')), { plats: ids }, { how: X.how[lv](), read: [...R.map(([q]) => (lv === 2 ? q.las + X.ringa : q.kort)), X.regel], key: lv === 2 ? R.map(([q]) => q.ok.w) : X.key3, talk: lv === 2 ? X.talk : X.talk3, think });
    },
  };
};
