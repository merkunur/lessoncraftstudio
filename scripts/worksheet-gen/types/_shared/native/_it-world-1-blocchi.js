/**
 * _it-world-1-blocchi.js: parts only the Italian class 1 pages of batch it-world-1 have (_it-world-1-kit.js adds them to the helper of a
 * page): scegli = a question or a picture and two to four picture cards, one is ringed; tocca = one row of pictures, all that fit are
 * ringed; colora = boxes or strips to colour after a rule; colonne = two or three boxes with things to write or draw in; numeri = a
 * value to read and write; frase = a sentence with a gap and words to choose from.
 */
'use strict';
module.exports = ({ S, fig, key, ctx, seatsPick, rows2 }) => {
  const { W, K, esc } = S;
  const cellOf = (o, w, h, attrs) => { const cap = o.text ? S.est(o.text, w - 10, 16) * 19 : 0, sc = o.f && S.isScene(o.f), room = h - cap - (cap ? 12 : 10), fs = Math.floor(Math.max(40, Math.min(room, sc ? (w - 12) * 0.75 : w - 12))); return `<div data-dk-box ${attrs} style="box-sizing:border-box;width:${w}px;height:${h}px;flex-shrink:0;border:2px solid #BFD9D5;border-radius:12px;background:#FFFFFF;display:flex;flex-direction:column;align-items:center;justify-content:space-evenly;padding:3px 2px;overflow:hidden">${o.f ? S.fig(o.f, fs) : ''}${o.text ? `<div class="w1-cap" data-dk-box style="width:${w - 10}px;font-size:16px;line-height:19px">${esc(o.text)}</div>` : ''}</div>`; };
  const pm = (n, k) => (n < 2 ? [0] : S.perm(n, ctx, k));
  const F = (x) => (Array.isArray(x) ? { f: fig(x[0]), text: x[1] || '', nome: x[2] || x[1] || '' } : { f: null, text: x, nome: x });
  /** the narrowest card for the longest word */
  const wmin = (L) => Math.ceil(Math.max(0, ...L.flatMap((x) => String(x.text || '').split(' ')).map((z) => S.em(z) * 16.4)) + 14);
  return {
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
      return { kind: 'numeri', h, min: n * (min + capH + 9), max: n * (max + 9), w: n * 1.6,
        body: (px) => { const ch = Math.floor(px / n) - 9; let o = ''; for (let r = 0; r < n; r++) o += `<div style="display:flex;gap:10px;width:${W}px">` + R.slice(r * cols, (r + 1) * cols).map((x, i) => K.card((x.f ? S.fig(x.f, Math.floor(S.clamp(Math.min(ch - capH - 56, S.isScene(x.f) ? (cw - 14) * 0.75 : cw - 14), 44, fmax))) : '') + (x.text ? S.cap(x.text, cw - 12, 'font-size:16px') : '') + `<div style="display:flex;align-items:center;gap:6px"><div data-c3-item="u${r * cols + i + 1}" data-c3-key="${esc(x.v)}" class="s1-numbox" data-dk-box data-s1-num="1" style="width:${bw}px;height:38px"></div>${unit ? `<span class="s1-word" data-dk-box>${esc(unit)}</span>` : ''}</div>`, cw, ch, '', 'display:flex;flex-direction:column;align-items:center;justify-content:space-evenly;padding:4px;')).join('') + '</div>'; return o; },
        key: R.map((x, i) => `${x.text ? x.text + (/\?$/.test(x.text) ? ' ' : ': ') : R.length > 1 ? 'figura ' + (i + 1) + ': ' : unit ? '' : 'il numero '}${x.v}${unit ? ' ' + unit : ''}`).join(' · '), words: R.map((x) => (x.text || '') + '>' + x.v) };
    },
  };
};
