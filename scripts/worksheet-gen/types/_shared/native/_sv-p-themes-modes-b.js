/**
 * _sv-p-themes-modes-b.js: the pages of the 19 new types K-141 to K-159 (batch sv-p-pages, 2026-12-22; children of 3 to 5).
 * No word stands in this file: make(bank, kit) takes them all from bank.ny (data/sach/sv-p-themes.js). A Norwegian page is a
 * native entry that calls the same modes with its own bank; the type files stay as they are.
 */
'use strict';
module.exports.make = (B, K) => {
  const N = B.ny, { A, W, T, cell, optCell, fit, pairs, grid, glue, shuffled, orderOf, lines, across, countRows, frame, ringRow, noOf, sideOf, pairRng, pick, spots, nth } = K;
  const page = (title, html, meta, parts) => K.page(N.lbl, title, html, meta, parts), ws = (l) => N.lista(l.map((x) => x.w));
  const stack = (inner, gap = 14) => `<div style="display:flex;flex-direction:column;gap:${gap}px;width:${W}px">${inner}</div>`;
  const box = (inner, h, attrs = '', st = '') => cell(inner, `height:${h}px;width:${W}px;padding:8px;${st}`, attrs);
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  /** pairs of a safe and an unsafe picture: level 1 one pair, 2 two, 3 three */
  const safePairs = (P, lv, ctx, salt) => { const v = noOf(ctx), n = P.length, L = lv === 1 ? [P[(v - 1) % n]] : lv === 2 ? nth([[0, 1], [1, 2], [2, 0], [1, 0], [0, 2]], ctx, 1, -1).map((i) => P[i]) : nth([[0, 1, 2], [2, 0, 1], [1, 2, 0], [0, 2, 1], [2, 1, 0]], ctx, 1, -1).map((i) => P[i]), at = lv === 1 ? [[0, 1, 1, 0, 0][(v - 1) % 5]] : spots(ctx, salt + lv, L.length, 2); return { L, html: pairs(L.map((r, i) => ({ opts: K.withRight(r.ok, [r.no], at[i]) })), { v }) }; };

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
  /** the fire, the rope on the ground and the people round it. h = 690 or 338 */
  const brasa = (h, out, inn, row, v) => {
    const big = h > 500, cy = big ? 410 : 230, rx = big ? 205 : 176, ry = big ? 150 : 100, fs = big ? 3 : 1.9, kh = big ? 156 : 118, kw = Math.round(kh * 0.8);
    const O = big ? [[185, 210], [560, 250], [90, 640], [500, 712]] : [[146, 126], [604, 150], [80, 338], [560, 312]], I = big ? [[212, 480], [462, 482]] : [[232, 284], [442, 286]], AD = big ? [[72, 262], [622, 640]] : [[52, 194], [636, 334]];
    const bg = A.R(0, 0, 675, h, '#51628A', 0, 0) + A.F(`M0,${big ? 120 : 60} Q170,${big ? 96 : 44} 340,${big ? 118 : 60} T675,${big ? 108 : 52} L675,${h} L0,${h} Z`, '#8FB47C', 0) + `<ellipse cx="337" cy="${cy}" rx="${rx}" ry="${ry}" fill="#C9B27C" stroke="${A.OUT}" stroke-width="11"/><ellipse cx="337" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="#F2784B" stroke-width="6" stroke-dasharray="16 7"/>` + A.fire(337, cy + (big ? 40 : 26), fs) + AD.map(([x, y], i) => A.G(x, y + (big ? 10 : 6), (kh / 74) * 1, A.big(i * 2 + v, 0, { y: 0, s: 1 }))).join('');
    const spot = ([x, y], ok, j) => `<div data-vk-opt="${j}" data-vk-w="${ok ? N.brasa.ok : N.brasa.no}"${ok ? ' data-vk-right="1"' : ''} style="position:absolute;left:${x - Math.round(kw / 2)}px;top:${y - kh + 14}px;width:${kw}px;height:${kh}px;line-height:0">${A.svg(kw, kh, '-29.6 -70 59.2 74', A.kid(v + j * 3, 0, { y: 0, s: 1 }))}</div>`;
    const list = [...[0, 3, 1, 2].slice(0, out).map((i) => [O[(i + v) % 4], true]), ...I.slice(0, inn).map((p) => [p, false])].sort((a, b) => a[0][1] - b[0][1]);
    return `<div data-vk-row="${row}" data-vk-need="${out}" data-dk-box style="position:relative;width:${W}px;height:${h}px;border-radius:12px;overflow:hidden">${A.raw(bg, W, h, `0 0 675 ${h}`)}${list.map(([p, ok], j) => spot(p, ok, j)).join('')}</div>`;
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
      return page(X.t, grid(L, { cols: 2, under: 'heart', v }), { bilder: L.map((x) => x.w) }, { how: X.how, read: X.read(ws(L)), key: X.key, talk: X.talk, think: X.think });
    },
    lucia(lv, rng, ctx) {
      const X = N.lucia, v = noOf(ctx), R = lv === 1 ? nth([[['ljus', 2], ['ljus', 3]], [['ljus', 3], ['ljus', 1]], [['ljus', 1], ['ljus', 2]], [['ljus', 2], ['ljus', 1]], [['ljus', 3], ['ljus', 2]]], ctx, 1, -1) : lv === 2 ? nth([[['ljus', 4], ['stjarna', 3]], [['ljus', 5], ['stjarna', 2]], [['ljus', 3], ['stjarna', 5]], [['ljus', 2], ['stjarna', 4]], [['ljus', 4], ['stjarna', 5]]], ctx, 1, -1) : nth([[['ljus', 5], ['stjarna', 2], ['ljus', 4]], [['ljus', 3], ['stjarna', 4], ['ljus', 5]], [['ljus', 4], ['stjarna', 3], ['ljus', 2]], [['ljus', 2], ['stjarna', 5], ['ljus', 3]], [['ljus', 5], ['stjarna', 4], ['ljus', 1]]], ctx, 1, -1);
      const html = countRows(R.map(([k, n], i) => ({ n, w: X[k], html: (w, h) => { const tw = Math.min(Math.floor((w - (n - 1) * 6) / n), Math.floor(h * 0.6)); return Array.from({ length: n }, (_, j) => A.tarna(v + i * 3 + j, k, tw, h)).join(''); } })), { of: lv === 1 ? 4 : 5 });
      return page(X.t, html, { rader: R.map((r) => r.join(' ')) }, { how: X.how, read: R.map(([k]) => X.read[k]), key: R.map(([k, n]) => `${n} ${k === 'stjarna' && n === 1 ? X.enstjarna : X[k]}`), talk: X.talk, think: X.think });
    },
    gran(lv, rng, ctx) {
      const X = N.gran, n = lv + 2, k = nth([[1, 1, 1, 1, 1], [1, 2, 1, 2, 1], [2, 1, 3, 2, 3]][lv - 1], ctx, 1, -1), R = pairRng(ctx, 'gran' + lv + noOf(ctx)), kinds = R.shuffle(Object.keys(X.namn)).slice(0, n), down = R.shuffle(kinds.slice()).slice(0, k), left = n - k;
      const px = k === 1 ? 170 : k === 2 ? 150 : 124;
      const html = `<div style="display:flex;gap:14px;width:${W}px;height:618px">${cell(gran(kinds, 420, 598), 'flex:1 1 auto;padding:8px', `data-svp-tree="${n}"`)}<div style="width:212px;display:flex;flex-direction:column;justify-content:flex-end">${cell(down.map((d) => `<div data-svp-down="${d}">${A.raw(A.PYNT[d](), px, px, '-18 -20 36 38')}</div>`).join(''), 'height:520px;flex-direction:column;gap:6px;padding:8px;background:#EBD3AE;border:9px solid #C99763')}</div></div>` + box(ringRow(5, 62, 26), 108, `data-svp-count="${left}" data-svp-of="5" data-svp-thing="kvar"`);
      return page(X.t, html, { pynt: kinds, bort: down }, { how: X.how, read: X.read, key: X.key(left, N.lista(down.map((d) => X.namn[d]))), talk: X.talk, think: X.think });
    },
    svamp(lv, rng, ctx) { const X = N.svamp, S = safePairs(lv === 1 ? X.P.slice(0, 2) : X.P, lv, ctx, 'svamp'); return page(X.t, S.html, { bilder: S.L.map((r) => r.ok.w) }, { how: X.how, read: X.read, key: S.L.map((r) => cap(r.ok.w)), talk: X.talk, think: X.think }); },
    brasa(lv, rng, ctx) {
      const X = N.brasa, v = noOf(ctx), P = lv === 1 ? [[2, 1]] : lv === 2 ? [[3, 2]] : nth([[[2, 1], [3, 1]], [[3, 2], [2, 2]], [[2, 2], [2, 1]], [[3, 1], [2, 2]], [[2, 1], [3, 2]]], ctx, 1, -1), h = P.length === 1 ? 740 : 363;
      return page(X.t, stack(P.map(([a, b], i) => brasa(h, a, b, i, v + i)).join('')), { plan: P.map((p) => p.join('-')), blad: v }, { how: X.how, read: X.read, key: P.map(([a, b]) => X.key(a, b)), talk: X.talk, think: X.think });
    },
    krans(lv, rng, ctx) {
      const X = N.krans, F0 = nth([['prastkrage', 'blaklint', 'klover'], ['smorblomma', 'blad', 'prastkrage'], ['klover', 'prastkrage', 'smorblomma'], ['blaklint', 'smorblomma', 'blad'], ['blad', 'klover', 'blaklint']], ctx, 1, -1), [a, b, c] = F0, g = noOf(ctx) % 3;
      const mk = (u, n, gaps) => ({ u, n, gaps, list: Array.from({ length: n }, (_, i) => u[i % u.length]) });
      const L = lv === 1 ? [mk([a, b], 8, [[4, 7], [3, 6], [2, 7]][g])] : lv === 2 ? [mk([a, b], 8, [[3, 6], [4, 7], [2, 5]][g]), mk([c, a, a], 9, [[4, 6], [3, 8], [5, 7]][g])] : [mk([a, b, c], 9, [[4, 6, 8], [3, 5, 7], [4, 6, 7]][g]), mk([b, a, c], 9, [[3, 5, 7], [4, 6, 8], [3, 7, 8]][g])];
      const html = L.length === 1 ? box(krans(L[0].list, L[0].gaps, 660), 740) : `<div class="vk-cell vk-white" data-dk-box style="position:relative;width:${W}px;height:740px;display:block">${L.map((x, i) => `<div style="position:absolute;left:${i ? 270 : 6}px;top:${i ? 336 : 4}px">${krans(x.list, x.gaps, 394)}</div>`).join('')}</div>`;
      return page(X.t, html, { kransar: L.map((x) => x.u.join('')), luckor: L.map((x) => x.gaps.join('')) }, { how: X.how, read: L.map((x) => X.read(N.lista(x.u.map((k) => X.namn[k])))).concat(X.read2), key: L.map((x) => x.gaps.map((i) => X.namn[x.list[i]]).join(', ')), talk: X.talk, think: X.think });
    },
    ren(lv, rng, ctx) {
      const X = N.ren, S = (lv === 1 ? nth([[1, 3], [3, 1], [0, 3], [1, 0], [3, 0]], ctx, 1, -1) : lv === 2 ? nth([[0, 1, 3], [1, 2, 3], [3, 0, 1], [0, 2, 3], [0, 1, 2]], ctx, 1, -1) : [0, 1, 2, 3]).map((i) => X.S[i]);
      const right = lv === 1 ? (noOf(ctx) % 2 ? [S[1], S[0]] : [S[0], S[1]]) : across(S, ctx);
      const html = lines(S.map((x) => ({ id: x.id, html: (w, h) => `<div style="display:flex;flex-direction:column;align-items:center;gap:4px">${fit(x.ikon, w, Math.min(150, h - 40))}${K.word(x.w)}</div>` })), right.map((x) => ({ id: x.id, html: (w, h) => renScene(x.id, w, h) })), { leftW: 190, rightW: 372 });
      return page(X.t, html, { arstider: S.map((x) => x.id), plats: right.map((x) => x.id) }, { how: X.how, read: [X.read, ...S.map((x) => x.sag)], key: S.map((x) => x.key), talk: X.talk, think: X.think });
    },
    krok(lv, rng, ctx) {
      const X = N.krok, v = noOf(ctx), n = lv + 1, rest = pick(ctx, 'krok' + lv, X.M.filter((m) => lv < 3 || !/bilen|tulpan/.test(m.w)), lv === 3 ? 2 : n), S = lv === 3 ? pairRng(ctx, 'krok3x' + v).shuffle([...X.like[(v - 1) % 2], ...rest]) : rest;
      const right = lv === 1 ? (v % 2 ? [S[1], S[0]] : S.slice()) : across(S, ctx);
      const dir = lv === 1 ? 'flex-direction:column;' : '', size = (w, h) => (lv === 1 ? Math.min(w, Math.floor(h / 2) - 6) : Math.min(Math.floor(w * 0.5), h));
      const html = lines(S.map((x, i) => ({ id: x.w, html: (w, h) => { const px = size(w, h); return `<div style="display:flex;${dir}gap:8px;align-items:center">${A.raw(A.kid(v + i * 2, 0, { y: 0, s: 1 }), px, px, '-24 -70 48 48')}${fit(x.p, px, px)}</div>`; } })), right.map((x) => ({ id: x.w, html: (w, h) => { const px = size(w, h); return `<div style="display:flex;${dir}gap:6px;align-items:center">${lv === 1 ? fit('p:krok', px, px) + fit(x.p, px, px) : fit(x.p, px, px) + fit('p:krok', px, px)}</div>`; } })), { leftW: 286, rightW: 286 });
      return page(X.t, html, { marken: S.map((x) => x.w), krokar: right.map((x) => x.w) }, { how: X.how, read: X.read(ws(S)), key: X.key, talk: X.talk, think: X.think });
    },
    fagelbord(lv, rng, ctx) {
      const X = N.fagelbord, NN = lv === 1 ? nth([[1, 3], [3, 2], [2, 3], [2, 1], [3, 1]], ctx, 1, -1) : lv === 2 ? nth([[5, 3], [2, 4], [4, 5], [4, 1], [3, 5]], ctx, 1, -1) : nth([[3, 5, 2], [4, 1, 3], [2, 3, 5], [5, 4, 1], [1, 4, 2]], ctx, 1, -1), R = pairRng(ctx, 'fagel' + lv + noOf(ctx)), most = Math.max(...NN), h = Math.floor((740 - (NN.length - 1) * 14) / NN.length), kinds = Object.keys(X.namn);
      const html = `<div data-vk-row="0" data-vk-need="1" style="display:flex;flex-direction:column;gap:14px;width:${W}px">${NN.map((n, j) => { const b = Array.from({ length: n }, () => kinds[Math.floor(R.next() * 3)]), ph = h - 20, pw = Math.min(W - 24, Math.floor(ph * 2)); return optCell(A.birdTable(b, pw, Math.floor(pw / 2)), j, { w: String(n), right: n === most }, `height:${h}px;padding:8px`); }).join('')}</div>`;
      return page(X.t, html, { antal: NN }, { how: X.how, read: X.read(X.tal[NN.length]), key: X.key(most), talk: X.talk, think: X.think });
    },
    skal(lv, rng, ctx) {
      const X = N.skal, C = lv === 1 ? [X.S[0], X.S[1], X.S[3]] : X.S, O = orderOf(C.length, ctx, lv === 1 ? 1 : 5, lv), cards = shuffled(C, O); if (lv === 3) cards.splice([1, 3, 0, 4, 2][(noOf(ctx) - 1) % 5], 0, { ...X.plast, n: 0 });
      return page(X.t, glue(cards, C.length, {}), { ordning: O }, { how: X.how + (lv === 3 ? X.how3 : ''), read: [X.read, ...C.map((x) => x.sag), ...(lv === 3 ? [X.read3] : [])], key: C.map((x) => x.w).concat(lv === 3 ? [X.key3] : []), talk: X.talk, think: X.think });
    },
    bana(lv, rng, ctx) {
      const X = N.bana, v = noOf(ctx), S = X.K, n = lv + 2;
      const L = lv === 1 ? nth([[0, 1, 2, 4], [6, 3, 0, 2], [1, 5, 4, 7], [2, 0, 6, 1], [3, 4, 1, 5]], ctx, 1, -1).map((i) => S[i]) : lv === 2 ? nth([[0, 1, 2, 3, 4, 6], [4, 5, 7, 6, 1, 2], [3, 0, 6, 7, 4, 5], [2, 4, 1, 0, 6, 7], [6, 3, 5, 4, 2, 0]], ctx, 1, -1).map((i) => S[i]) : nth([[0, 1, 2, 3, 4, 5, 6, 7], [4, 6, 1, 7, 0, 2, 5, 3], [7, 2, 5, 0, 6, 3, 1, 4], [3, 4, 0, 6, 2, 7, 1, 5], [5, 7, 3, 1, 4, 6, 0, 2]], ctx, 1, -1).map((i) => S[i]);
      const parts = { how: X.how(X.tal[n]) + (lv === 3 ? X.how3 : ''), read: X.read(ws(L)), key: X.key, talk: X.talk, think: X.think };
      if (lv === 1) return page(X.t, glue(L.map((x) => ({ ...x, n: 0 })), 3, { v, open: true }), { kort: L.map((x) => x.w) }, parts);
      const rowsN = lv === 2 ? 4 : 5, cut = 34, gap = 10, cw = Math.floor((W - 2 * gap) / 3), h = Math.floor((740 - cut - (rowsN - 1) * gap - gap) / rowsN);
      const slot = (i) => `<div class="vk-draw" data-dk-box data-svp-slot="${i}" style="height:${h}px;border-color:${T.teal}"><span style="position:absolute;left:6px;top:6px"><span class="vk-num" data-dk-box>${i}</span></span></div>`, mark = (p) => cell(fit(p, 100, h - 16), `height:${h}px;padding:6px;background:${T.cream}`, '', 'vk-cell');
      const track = lv === 2 ? [mark('p:start'), slot(1), slot(2), slot(3), slot(4), mark('p:mal')] : [mark('p:start'), slot(1), slot(2), slot(3), slot(4), slot(5)];
      const g3 = (inner) => `<div style="display:grid;grid-template-columns:repeat(3,${cw}px);gap:${gap}px;width:${W}px;justify-content:space-between">${inner}</div>`;
      const cards = L.map((x, j) => `<div class="vk-cell vk-white" data-dk-box data-svp-card="${x.w}" style="height:${h}px;border:2.5px dashed ${T.inkSoft};border-radius:4px;padding:5px">${fit(x.p, cw - 16, h - 14, v + j)}</div>`).join('');
      return page(X.t, `<div data-svp-glue="${n}" data-svp-open="1" style="display:flex;flex-direction:column;gap:${gap / 2}px;width:${W}px">${g3(track.join(''))}<div style="display:flex;align-items:center;gap:8px;width:${W}px;height:${cut}px"><div style="flex:1 1 auto;border-top:3px dashed ${T.inkSoft}"></div>${K.scissors(28)}</div>${g3(cards + (lv === 3 ? `<div class="vk-cell vk-white" data-dk-box data-svp-own="1" style="height:${h}px;border:2.5px dashed ${T.inkSoft};border-radius:4px;padding:5px;position:relative"><div style="position:absolute;right:8px;top:8px">${fit('classroom/crayon', 56, 56)}</div></div>` : ''))}</div>`, { kort: L.map((x) => x.w) }, parts);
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
      const sq = (k, given) => (given ? cell(fit(X.N[k].p, 134, 170), `height:${h}px;padding:6px`, `data-svp-given="${k}"`) : `<div class="vk-draw" data-dk-box data-svp-want="${k}" style="height:${h}px"></div>`);
      const R = lv === 1 ? [[[a, b], 3], [[c, a], 3], [[b, c], 3]] : [[lv === 2 ? [a, a, b] : [a, b, c], lv === 2 ? 7 : 7]];
      const cells = lv === 1 ? R.flatMap(([u, g]) => Array.from({ length: 4 }, (_, i) => sq(u[i % 2], i < g))) : Array.from({ length: 12 }, (_, i) => sq(R[0][0][i % 3], i < R[0][1]));
      const nm = (k) => X.N[k].w, seq = (u, from, to) => Array.from({ length: to - from }, (_, i) => nm(u[(from + i) % u.length])).join(', ');
      return page(X.t, K.gridBox(cells.join(''), 4, 12, 'data-svp-mat="1"'), { matta: R.map((r) => r[0].join('-')) }, { how: X.how, read: R.flatMap(([u, g]) => X.read(seq(u, 0, g))).filter((s, i, l) => l.indexOf(s) === i), key: R.map(([u, g]) => seq(u, g, lv === 1 ? 4 : 12)), talk: X.talk, think: X.think });
    },
    bjorn(lv, rng, ctx) {
      const X = N.bjorn, v = noOf(ctx), C = lv === 1 ? X.S.slice(0, 3) : X.S, O = orderOf(C.length, ctx, lv === 1 ? 1 : 5, lv + 1);
      return page(X.t, glue(shuffled(C, O), lv === 3 ? 5 : C.length, { v, last: lv === 3 ? fit('classroom/crayon', 52, 52) : '' }), { ordning: O }, { how: X.how + (lv === 3 ? X.how3 : ''), read: [X.read, ...C.map((x) => x.sag), ...(lv === 3 ? [X.read3] : [])], key: C.map((x) => cap(x.w)), talk: X.talk, think: X.think });
    },
    flagga(lv, rng, ctx) {
      const X = N.flagga, v = noOf(ctx), pole = (inner, h) => `<div style="display:flex;align-items:flex-start;height:${h}px"><span style="display:block;width:9px;height:${h}px;background:#B07A48;border:2px solid ${T.ink};border-radius:5px;box-sizing:border-box"></span>${inner}</div>`, blank = (w) => `<div data-svp-own="1" style="line-height:0">${A.raw(`<rect x="2" y="2" width="316" height="196" fill="#FFFFFF" stroke="${T.coral}" stroke-width="4" stroke-dasharray="12 9"/>`, w, Math.round((w * 200) / 320), '0 0 320 200')}</div>`;
      const kid = (j, h) => `<div style="align-self:flex-end;line-height:0">${A.svg(Math.round(h * 0.76), h, '-28 -70 56 74', A.kid(v + j * 2, 0, { y: 0, s: 1 }))}</div>`, own = (w, h, kh, j) => `${kid(j, kh)}<div style="width:4px"></div>${pole(blank(w), h - 22)}`;
      const se = (w, h) => box(`<div style="align-self:flex-start">${A.flagSE(116, true)}</div><div style="width:18px"></div>${pole(A.flagSE(w, false), h - 22)}`, h, 'data-svp-flagga="se"'), sa = (w, h) => box(`<div style="align-self:flex-start">${A.samiFlag(116, true)}</div><div style="width:18px"></div>${pole(A.samiFlag(w, false), h - 22)}`, h, 'data-svp-flagga="sapmi"');
      const html = lv === 1 ? se(500, 363) + box(own(486, 363, 200, 0), 363) : lv === 2 ? se(520, 374) + `<div style="display:flex;gap:14px;width:${W}px">${[0, 1].map((j) => cell(own(212, 352, 130, j), 'flex:1 1 0;height:352px;padding:8px')).join('')}</div>` : [se, sa].map((f) => f(f === sa ? 284 : 336, 237)).join('') + box(own(330, 237, 186, 0), 237);
      return page(X.t, html, { blad: v }, { how: X.how[lv], read: X.read[lv], key: X.key[lv], talk: X.talk, think: X.think + (lv === 3 ? X.think3 : '') });
    },
    antal(lv, rng, ctx) {
      const X = N.antal, v = noOf(ctx), n = [10, 15, 20][lv - 1], r = n / 5, h = Math.floor((740 - (r - 1) * 12) / r), kw = Math.min(124, Math.floor((h * 80) / 154));
      return page(X.t, `<div data-svp-figures="${n}" style="display:grid;grid-template-columns:repeat(5,1fr);gap:12px 0;width:${W}px;place-items:center">${Array.from({ length: n }, (_, i) => `<div data-dk-box style="height:${h}px;display:flex;align-items:center;line-height:0">${A.outlineKid(i * 3 + v, kw, h)}</div>`).join('')}</div>`, { figurer: n, blad: v }, { how: X.how, read: X.read, key: X.key, talk: X.talk, think: X.think });
    },
    flytt(lv, rng, ctx) {
      const X = N.flytt, v = noOf(ctx), PLAN = lv === 1 ? nth([['b0', 'k0', 'b1', 'k1'], ['k1', 'b0', 'k0', 'b1'], ['b2', 'k2', 'k0', 'b0'], ['k0', 'b1', 'b2', 'k1'], ['k2', 'b2', 'k1', 'b1']], ctx, 1, -1) : nth([['b0', 'k0', 'k1', 'b1', 'k2', 'b2'], ['k2', 'b1', 'b0', 'k1', 'b2', 'k0'], ['b2', 'k0', 'b0', 'k2', 'b1', 'k1'], ['k1', 'b2', 'k2', 'b0', 'k0', 'b1'], ['b1', 'k2', 'b2', 'k0', 'b0', 'k1']], ctx, 1, -1), L = PLAN.map((c) => ({ ...(c[0] === 'b' ? X.bort : X.kvar)[Number(c[1])], to: c[0] === 'b' ? 'bort' : 'kvar' }));
      const rowsN = L.length + (lv === 3 ? 1 : 0), gap = lv === 1 ? 14 : 8, h = Math.floor((740 - (rowsN - 1) * gap) / rowsN), pw = 186;
      const panel = (inner, id, bg) => `<div class="vk-cell" data-dk-box data-svp-to="${id}" style="width:${pw}px;height:740px;background:${bg};flex-shrink:0;padding:6px">${inner}</div>`;
      const mid = L.map((x) => cell(fit(x.p, 170, h - 14), `height:${h}px;width:190px;padding:5px`, `data-svp-from="${x.to}" data-svp-thing="${x.w}"`)).join('') + (lv === 3 ? `<div class="vk-draw" data-dk-box data-vk-draw="1" style="height:${h}px;width:190px"></div>` : '');
      const html = `<div data-svp-lines="1" style="display:flex;justify-content:space-between;width:${W}px">${panel(A.raw(A.R(0, 0, 170, 710, '#FFF3D6', 0, 0) + A.sun(85, 210, 48) + A.F('M0,430 Q42,414 85,428 T170,420 L170,710 L0,710 Z', '#F1D9A2', 0) + A.F('M0,520 Q42,506 85,520 T170,512 L170,710 L0,710 Z', '#7EC0E6', 0) + A.L('M24,566 q9,-7 18,0 t18,0 M96,606 q9,-7 18,0 t18,0', '#FFFFFF', 4), 170, 710, '0 0 170 710'), 'bort', '#FFF3D6')}<div style="display:flex;flex-direction:column;justify-content:space-between;height:740px">${mid}</div>${panel(A.raw(A.R(0, 0, 170, 710, '#E3EEF5', 0, 0) + A.F('M0,520 Q42,506 85,520 T170,512 L170,710 L0,710 Z', '#FFFFFF', 0) + A.R(76, 300, 18, 260, '#8B5E3C', 0, 3) + A.R(26, 206, 8, 88, '#8B5E3C', 0, 2.4) + A.R(136, 206, 8, 88, '#8B5E3C', 0, 2.4) + A.F('M4,212 L85,150 L166,212 Z', '#A8553A', 3.4) + A.R(10, 288, 150, 16, '#B07A48', 3, 3) + Array.from({ length: 11 }, (_, i) => A.E(24 + i * 12, 284, 4, 3, '#6B4A32', 0)).join('') + [[30, 70], [120, 100], [60, 440], [136, 400], [100, 40], [24, 380]].map(([x, y]) => A.E(x, y, 5, 5, '#FFFFFF', 0)).join(''), 170, 710, '0 0 170 710'), 'kvar', '#E3EEF5')}</div>`;
      return page(X.t, html, { faglar: L.map((x) => x.w) }, { how: X.how + (lv === 3 ? X.how3 : ''), read: X.read(ws(L)), key: [`${cap(X.keyb)}: ${ws(L.filter((x) => x.to === 'bort'))}`, `${cap(X.keyk)}: ${ws(L.filter((x) => x.to === 'kvar'))}`], talk: X.talk, think: X.think });
    },
    vatten(lv, rng, ctx) { const X = N.vatten, S = safePairs(X.P, lv, ctx, 'vatten'); return page(X.t, S.html, { bilder: S.L.map((r) => r.ok.w) }, { how: X.how, read: X.read, key: S.L.map((r) => cap(r.ok.w)), talk: X.talk, think: X.think }); },
  };
};
