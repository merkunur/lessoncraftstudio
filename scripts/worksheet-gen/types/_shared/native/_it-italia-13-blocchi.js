/**
 * _it-italia-13-blocchi.js: the blocks of batch it-italia-13 (copied from it-civica-13: liste, scegli, tocca, numeri, elenco, voti, tabella).
 */
'use strict';
module.exports = ({ S, fig, key, ctx, seatsPick, rows2, big }) => {
  const { W, K, esc } = S;
  const cellOf = (o, w, h, attrs) => { const cap = o.text ? S.est(o.text, w - 10, 16) * 19 : 0, sc = o.f && S.isScene(o.f), room = h - cap - (cap ? 12 : 10), fs = Math.floor(Math.max(40, Math.min(room, sc ? (w - 12) * 0.75 : w - 12))); return `<div data-dk-box ${attrs} style="box-sizing:border-box;width:${w}px;height:${h}px;flex-shrink:0;border:2px solid #BFD9D5;border-radius:12px;background:#FFFFFF;display:flex;flex-direction:column;align-items:center;justify-content:space-evenly;padding:3px 2px;overflow:hidden">${o.f ? S.fig(o.f, fs) : ''}${o.text ? `<div class="w1-cap" data-dk-box style="width:${w - 10}px;font-size:16px;line-height:19px">${esc(o.text)}</div>` : ''}</div>`; };
  const pm = (n, k) => (n < 2 ? [0] : S.perm(n, ctx, k));
  const F = (x) => (Array.isArray(x) ? { f: fig(x[0]), text: x[1] || '', nome: x[2] || x[1] || '' } : { f: null, text: x, nome: x });
  /** the narrowest card for the longest word */
  const wmin = (L) => Math.ceil(Math.max(0, ...L.flatMap((x) => String(x.text || '').split(' ')).map((z) => S.em(z) * 16.4)) + 14);
  return {
    /** a map (or another drawing) with cards beside it. M = { vb, svg }; rows [text, answer, fig]; tipo: 'num' a small box for a letter or a
     *  number, 'riga' a line to write a word on (bank = the words), 'leggi' only to read. The map stands on the left. */
    mappa(h, M, rows, { min = 300, max = 420, tipo = 'num', name = 'mappa', rw = 300, bank = null, attrs = '', chiave = '', fs = 17, colora = '', figMax = 74 } = {}) {
      const R = rows.map(([text, ans, f]) => ({ text, ans, f: f ? fig(f) : null })), q = M.vb[0] / M.vb[1], n = R.length, bH = bank ? Math.ceil(bank.reduce((a, b) => a + S.em(b) * 18 + 30, 60) / rw) * 38 : 0;
      const need = n * (tipo === 'riga' ? 58 : 52) + bH, m = Math.max(min, need), top = Math.min(max, Math.floor((W - rw - 12) / q)), big2 = Math.max(m, top);
      return { kind: tipo === 'riga' ? 'fill' : tipo === 'num' ? 'letters' : 'art', h, min: m, max: Math.max(m, big2), w: 3,
        body: (px) => { const mh = Math.floor(Math.min(px, (W - rw - 12) / q)), mw = Math.floor(mh * q), cw = Math.min(W - mw - 14, 380), rh = Math.floor((px - bH - (n - 1) * 7) / Math.max(n, 1)), lim = tipo === 'riga' ? 116 : 96, one = Math.min(rh, lim);
          const cards = R.map((x, i) => { const fz = x.f ? S.clamp(one - 12, 48, figMax) : 0, it = tipo === 'leggi' ? '' : tipo === 'num' ? `<div data-c3-item="b${i + 1}" data-c3-key="${esc(x.ans)}" style="flex-shrink:0">${S.N.S.numBox(36)}</div>` : '';
            return S.card(tipo === 'riga' ? `<div style="display:flex;flex-direction:column;gap:2px;flex:1 1 0;min-width:0">${x.text ? S.flexSent(x.text, 'flex:0 0 auto;font-size:16px;line-height:19px') : ''}<div data-c3-item="w${i + 1}" data-c3-key="${esc(x.ans)}">${K.writeRow(cw - 28 - (x.f ? S.figW(x.f, fz) + 10 : 0), 44)}</div></div>` + (x.f ? S.fig(x.f, fz, i) : '') : it + (x.f ? S.fig(x.f, fz, i) : '') + S.flexSent(x.text, `font-size:${fs}px`), `height:${one}px;width:${cw}px;box-sizing:border-box;flex-shrink:0;display:flex;align-items:center;gap:10px;padding:0 10px;`); }).join('');
          return `<div style="display:flex;justify-content:space-between;align-items:center;width:${W}px;height:${Math.floor(px)}px">${big(name, M.vb, () => M.svg, mh, mw).replace(/width:\d+px"><div data-dk-box/, `width:${mw}px"><div data-dk-box` + (colora ? ` data-c3-item="${colora}" data-c3-key="${esc(chiave)}"` : ''))}<div style="display:flex;flex-direction:column;justify-content:space-evenly;height:${Math.floor(px)}px;width:${cw}px">${bank ? `<div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center">${S.K.label('Parole:')}${bank.map(S.K.tile).join('')}</div>` : ''}${cards}</div></div>`; },
        attrs, key: [chiave, R.filter((x) => x.ans && tipo !== 'leggi').map((x) => (tipo === 'riga' ? S.riga(x.text, x.ans) : tipo === 'num' ? S.bit(x.text) + ': ' + x.ans : x.ans)).join(' · ')].filter(Boolean).join(' · '), words: R.map((x) => x.text + '>' + x.ans) };
    },
    /** things to look for outside: a picture, a box for the cross and the name under them; no right answer */
    liste(h, items, { cols = 3, min = 0, max = 120 } = {}) {
      const I = items.map(F), rows = Math.ceil(I.length / cols), cw = Math.floor((W - (cols - 1) * 10) / cols), capH = Math.max(...I.map((x) => S.est(x.text, cw - 10, 16) * 19)), m = Math.max(min, (I.some((x) => x.f) ? 60 : 36) + capH);
      return { kind: 'check', h, min: rows * (m + 9), max: rows * (Math.max(m, max) + 9), w: rows,
        body: (px) => { const ch = Math.floor(px / rows) - 9; let o = ''; for (let r = 0; r < rows; r++) o += `<div data-ns-check="1" style="display:flex;gap:10px;width:${W}px;${S.grow(ch)}">` + I.slice(r * cols, (r + 1) * cols).map((x) => K.card(`<div style="display:flex;align-items:center;justify-content:center;gap:10px">${x.f ? S.fig(x.f, Math.floor(S.clamp(Math.min(ch - capH - 14, (cw - 50) * (S.isScene(x.f) ? 0.7 : 1)), 48, 96))) : ''}${K.tick(26, 'data-ns-tick="1"')}</div>` + S.cap(x.text, cw - 10, 'font-size:16px;line-height:19px'), cw, 'auto', '', 'display:flex;flex-direction:column;align-items:center;justify-content:space-evenly;padding:4px;')).join('') + '</div>'; return o; }, key: '', words: I.map((x) => x.text) };
    },
    /** rows: [question, lead picture or '', right [fig, text, name], [wrong …]] ; one card is ringed */
    scegli(h, pool, n, { w = 0, min = 0, max = 118, k = 0 } = {}) {
      const qs = S.take(pool.map((_, i) => i), n, ctx, key()).map((i) => pool[i]), kk = k || 1 + Math.min(...qs.map((q) => q[3].length)), at = S.spots(n, kk, ctx, key()), cw = Math.max(w || (kk === 2 ? 118 : kk === 3 ? 104 : 92), wmin(qs.flatMap((q) => [F(q[2]), ...q[3].map(F)])));
      const R = qs.map((q, i) => { const o = pm(q[3].length, key() + i).map((j) => q[3][j]).slice(0, kk - 1).map(F); o.splice(at[i], 0, F(q[2])); return { q: q[0], f: fig(q[1]), o, r: at[i] }; });
      const solo = n === 1 && !R[0].q && !R[0].f, lw = W - 24 - kk * (cw + 8) - (n > 1 ? 36 : 0), capH = Math.max(...R.flatMap((r) => r.o.map((o) => (o.text ? S.est(o.text, cw - 10, 16) * 19 : 0)))), sc = R.some((r) => r.o.some((o) => o.f && S.isScene(o.f)));
      const m = Math.max(min, 68 + capH + (capH ? 4 : 0) + (sc ? 6 : 0), ...R.map((r) => S.est(r.q || '', lw - (r.f ? S.figW(r.f, 62) + 10 : 0)) * 22 + 12));
      return { kind: 'scegli', h, min: n * (m + 6), max: n * (Math.max(max, m) + 6), w: n,
        body: (px) => { const rh = Math.floor(px / n) - 6, fs = S.clamp(rh - 12, 48, 96); return R.map((r, i) => S.card((n > 1 ? S.letter(i) : '') + (r.f ? S.fig(r.f, Math.min(fs, S.isScene(r.f) ? 84 : 96), i) : '') + (r.q ? S.flexSent(r.q) : solo ? '' : '<div style="flex:1 1 0"></div>') + `<div style="display:flex;gap:8px;flex-shrink:0">${r.o.map((o, j) => cellOf(o, cw, rh - 10, `data-c3-opt="${esc(o.nome)}" data-c3-right="${j === r.r ? 1 : 0}"`)).join('')}</div>`, `${S.grow(rh)}display:flex;align-items:center;gap:10px;padding:0 8px 0 12px;${solo ? 'justify-content:center;' : ''}`, `data-c3-item="f${i + 1}" data-c3-key="${esc(r.o[r.r].nome)}"`)).join(''); },
        key: R.map((r, i) => `${n > 1 ? 'abcdefgh'[i] + ' ' : ''}${r.o[r.r].nome}`).join(' · '), words: R.map((r) => (r.q || '') + '>' + r.o[r.r].nome) };
    },
    /** pictures in a grid, those that fit are ringed: yes, no = [fig, text, name] */
    tocca(h, yes, no, nr, nw, { cols = Math.min(nr + nw, 4), min = 0, max = 150, name = '' } = {}) {
      const k = key(), n = nr + nw, I = rows2([yes.map(F), no.map(F)], seatsPick(nr, nw, ctx, k), ctx, k, true).map(({ c: j, x }) => ({ ...x, right: j === 0 })), rows = Math.ceil(n / cols), cw = Math.floor((W - (cols - 1) * 10) / cols), capH = Math.max(...I.map((x) => (x.text ? S.est(x.text, cw - 10, 16) * 19 : 0))), m = Math.max(min, 60 + capH + (capH ? 4 : 0));
      return { kind: 'tocca', h, min: rows * (m + 9), max: rows * (Math.max(max, m) + 9), w: rows * 1.6, attrs: `data-c3-item="k${name || 1}" data-c3-multi="1" data-c3-key="${I.map((x) => (x.right ? 1 : 0)).join('')}"`,
        body: (px) => { const ch = Math.floor(px / rows) - 9; let o = ''; for (let r = 0; r < rows; r++) o += `<div style="display:flex;gap:10px;width:${W}px">` + I.slice(r * cols, (r + 1) * cols).map((x) => cellOf(x, cw, ch, `data-c3-opt="${esc(x.nome)}" data-c3-right="${x.right ? 1 : 0}"`)).join('') + '</div>'; return o; },
        key: I.filter((x) => x.right).map((x) => S.bit(x.nome)).join(', '), words: I.map((x) => x.nome) };
    },
    /** cards with a value to write under or beside the picture: [fig, text, value] */
    numeri(h, rows, { cols = rows.length, min = 96, max = 190, bw = 52, unit = '', fmax = 120 } = {}) {
      const R = pm(rows.length, key()).map((i) => rows[i]).map(([f, text, v]) => ({ f: fig(f), text, v })), n = Math.ceil(R.length / cols), cw = Math.floor((W - (cols - 1) * 10) / cols), capH = Math.max(...R.map((x) => (x.text ? S.est(x.text, cw - 12, 16) * 19 : 0)));
      return { kind: 'numeri', h, min: n * ((R.some((x) => x.f) ? min + capH : Math.max(min, capH + 52)) + 9), max: n * (Math.max(max, R.some((x) => x.f) ? min + capH : capH + 60) + 9), w: n * 1.6,
        body: (px) => { const ch = Math.floor(px / n) - 9; let o = ''; for (let r = 0; r < n; r++) o += `<div style="display:flex;gap:10px;width:${W}px">` + R.slice(r * cols, (r + 1) * cols).map((x, i) => K.card((x.f ? S.fig(x.f, Math.floor(S.clamp(Math.min(ch - capH - 56, S.isScene(x.f) ? (cw - 14) * 0.75 : cw - 14), 44, fmax))) : '') + (x.text ? S.cap(x.text, cw - 12, 'font-size:16px') : '') + `<div style="display:flex;align-items:center;gap:6px"><div data-c3-item="u${r * cols + i + 1}" data-c3-key="${esc(x.v)}" class="s1-numbox" data-dk-box data-s1-num="1" style="width:${bw}px;height:38px"></div>${unit ? `<span class="s1-word" data-dk-box>${esc(unit)}</span>` : ''}</div>`, cw, ch, '', 'display:flex;flex-direction:column;align-items:center;justify-content:space-evenly;padding:4px;')).join('') + '</div>'; return o; },
        key: R.map((x, i) => `${x.text ? x.text.replace(/:$/, '') + (/\?$/.test(x.text) ? ' ' : ': ') : R.length > 1 ? 'figura ' + (i + 1) + ': ' : unit ? '' : 'il numero '}${x.v}${unit ? ' ' + unit : ''}`).join(' · '), words: R.map((x) => (x.text || '') + '>' + x.v) };
    },
    /** a printed list with letters: [fig, text]; nothing to tick (the letters go into the drawing) */
    elenco(h, items, { cols = 2, min = 50, max = 70, lettere = true, figMax = 66 } = {}) {
      const I = items.map(F), rows = Math.ceil(I.length / cols), cw = Math.floor((W - (cols - 1) * 10) / cols), m = Math.max(min, I.some((x) => x.f) ? 58 : 0, ...I.map((x) => S.est(x.text, cw - 24 - (lettere ? 36 : 0) - (x.f ? S.figW(x.f, 52) + 10 : 0)) * 22 + 10));
      return { kind: 'elenco', h, min: rows * (m + 7), max: rows * (Math.max(max, m) + 7), w: rows, key: '', words: I.map((x) => x.text),
        body: (px) => { const rh = Math.floor(px / rows) - 7; let o = ''; for (let r = 0; r < rows; r++) o += `<div style="display:flex;gap:10px;width:${W}px;${S.grow(rh)}">` + I.slice(r * cols, (r + 1) * cols).map((x, i) => K.card((lettere ? S.letter(r * cols + i) : '') + (x.f ? S.fig(x.f, S.clamp(rh - 8, 48, figMax), r * cols + i) : '') + S.flexSent(x.text), cw, 'auto', '', 'display:flex;align-items:center;gap:10px;padding:0 12px;')).join('') + '</div>'; return o; } };
    },
    /** pictures with their name under them, only to look at */
    galleria(h, items, { min = 120, max = 150, cols = items.length } = {}) {
      const I = items.map(F), rows = Math.ceil(I.length / cols), cw = Math.floor((W - (cols - 1) * 9) / cols), capH = Math.max(...I.map((x) => S.est(x.text, cw - 12, 16) * 19));
      return { kind: 'galleria', h, min: rows * (Math.max(min, capH + 62) + 7), max: rows * (Math.max(max, capH + 62) + 7), w: rows, key: '', words: I.map((x) => x.text),
        body: (px) => { const rh = Math.floor(px / rows) - 7, fz = Math.floor(Math.min(rh - capH - 16, (cw - 12) * (I.some((x) => S.isScene(x.f)) ? 0.74 : 1))); let o = ''; for (let r = 0; r < rows; r++) o += `<div style="display:flex;gap:9px;width:${W}px;${S.grow(rh)}">` + I.slice(r * cols, (r + 1) * cols).map((x, i) => K.card(S.fig(x.f, fz, i) + S.cap(x.text, cw - 12, 'font-size:16px;line-height:19px'), cw, 'auto', '', 'display:flex;flex-direction:column;align-items:center;justify-content:space-evenly;padding:4px;')).join('') + '</div>'; return o; } };
    },
    /** ballots to count: rows [fig, text, n]; the number goes into the box */
    voti(h, rows, { min = 58, max = 76, lw = 236 } = {}) {
      const R = rows.map(([f, text, n]) => ({ f: fig(f), text, n })), m = Math.max(min, ...R.map((r) => S.est(r.text, lw - (r.f ? 84 : 0) - 8) * 22 + 10)); const due = Math.max(...R.map((r) => r.n)) > 10, cinque = (n) => `<div style="display:flex;flex-wrap:wrap;gap:4px;width:${due ? 151 : 166}px">${Array.from({ length: n }, () => `<svg width="${due ? 27 : 29}" height="18" viewBox="0 0 32 22" preserveAspectRatio="none" data-lcs-prim="ns-art" style="display:block"><rect x="1" y="1" width="30" height="20" rx="2" fill="#FFFFFF" stroke="#33302B" stroke-width="1.8"/><path d="M1,11 H31" stroke="#8C857A" stroke-width="1.4" stroke-dasharray="3 2.4"/></svg>`).join('')}</div>`, sch = (n) => (due ? `<div style="display:flex;flex-wrap:wrap;gap:4px 12px;width:314px">${Array.from({ length: Math.ceil(n / 5) }, (_, i) => cinque(Math.min(5, n - 5 * i))).join('')}</div>` : cinque(n));
      return { kind: 'voti', h, min: rows.length * (m + 7), max: rows.length * (Math.max(max, m) + 7), w: rows.length, key: R.map((r) => `${S.bit(r.text)}: ${r.n}`).join(' · '), words: R.map((r) => r.text + '>' + r.n),
        body: (px) => { const rh = Math.floor(px / R.length) - 7; return R.map((r, i) => S.card(`<div style="display:flex;align-items:center;gap:10px;width:${lw}px;flex-shrink:0">${r.f ? S.fig(r.f, S.clamp(rh - 8, 48, 60), i) : ''}${S.flexSent(r.text)}</div>${sch(r.n)}<span style="flex:1 1 auto"></span><div data-c3-item="v${i + 1}" data-c3-key="${r.n}" class="s1-numbox" data-dk-box data-s1-num="1" style="width:56px;height:40px;flex-shrink:0"></div>`, `${S.grow(rh)}display:flex;align-items:center;gap:12px;padding:0 12px;`)).join(''); } };
    },
    /** a printed table: head [..], rows [[..]]; the first cell of a row may be [fig, text] */
    tabella(h, head, rows, { first = 170, rh = 40, hh = 30, fs = 16 } = {}) {
      const n = head.length - 1, cw = Math.floor((W - first) / n), figs = rows.some((r) => Array.isArray(r[0])), H = Math.max(rh, figs ? 66 : 0), cel = (x, w, hd) => `<div data-dk-box style="box-sizing:border-box;width:${w}px;height:${hd ? hh : H}px;border:1.6px solid #BFD9D5;background:${hd ? '#E4F1EF' : '#FFFFFF'};display:flex;align-items:center;justify-content:center;gap:8px;padding:0 4px">${Array.isArray(x) ? S.fig(fig(x[0]), 56) + `<span class="w1-cap" style="font-size:${fs}px;line-height:19px">${esc(x[1])}</span>` : `<span class="w1-cap" style="font-size:${fs}px;line-height:19px">${esc(x)}</span>`}</div>`;
      return { kind: 'tabella', h, plain: true, min: hh + rows.length * H + 4, max: hh + rows.length * H + 8, w: 0, key: '', words: [], body: () => [head, ...rows].map((r, i) => `<div style="display:flex;width:${first + n * cw}px">${r.map((x, j) => cel(x, j ? cw : first, i === 0)).join('')}</div>`).join('') };
    },
  };
};
