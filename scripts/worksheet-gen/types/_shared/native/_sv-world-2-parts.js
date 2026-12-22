/**
 * _sv-world-2-parts.js: the page parts that only batch sv-world-2 needs: a table for trying out (free ticks), words to colour,
 * two pictures side by side, the hours of the night, thermometers, mirrors, bottles, a dance program, a table for measuring
 * and pictures to name. make(K) gives the ones that need the kit; the others are plain functions that return markup.
 */
'use strict';
const X = require('./_sv-world-2-art2.js');
const A = require('./_sv-world-k-art.js');
const ART = require('./_sv-world-2-art.js');
const { R, L, TX, OUT, f1 } = A;
const flex = (inner, extra = '') => `<div style="display:flex;align-items:center;${extra}">${inner}</div>`;
const svgBox = (w, h, inner) => `<div data-dk-box style="line-height:0;flex-shrink:0"><svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" data-lcs-prim="ns-art">${inner}</svg></div>`;

/** the hours of the night, one row per night: rows [{ lab, from, to }]; without from the squares are empty */
function hours(W, H, rows, { lab = 118, cell = 32, rh = 30 } = {}) {
  const n = H.length, cw = Math.min(cell + 8, Math.floor((W - lab - 14) / n)), x0 = lab + 8;
  let b = H.map((h, i) => TX(x0 + i * cw, 17, h, 15)).join('') + TX(x0 + n * cw, 17, H[n - 1] + 1, 15);
  rows.forEach((r, k) => { const y = 24 + k * (rh + 6);
    b += `<text x="0" y="${y + 22}" font-family="'Nunito',sans-serif" font-weight="800" font-size="17" fill="${OUT}">${r.lab}</text>`;
    H.forEach((h, i) => { const on = r.from && (i >= H.indexOf(r.from) && i < H.indexOf(r.to)); b += R(x0 + i * cw, y, cw, rh, on ? '#7FA8D6' : '#FFFFFF', 0, 1.5); }); });
  return svgBox(W, 24 + rows.length * (rh + 6), b);
}
/** thermometers in a row. mode 'opt': three degrees to choose from · 'write': a line for the degrees · 'colour': an empty tube and its degrees */
function meters(vals, px, { K, X: Y, mode, S, r }) {
  const n = vals.length, w = Math.floor((K.W - (n - 1) * 10) / n), foot = mode === 'opt' ? 100 : mode === 'write' ? 58 : 38, h = Math.min(px - foot - 16, 330), at = r.shuffle([0, 1, 2]);
  return `<div style="display:flex;gap:10px;width:${K.W}px;flex:1 0 auto">${vals.map((v, i) => { let f;
    if (mode === 'opt') { const o = r.shuffle([v === 0 ? -10 : -v, v + (v > 14 ? -10 : 10)]); o.splice(at[i % 3], 0, v); f = `<div data-c3-item="t${i + 1}" data-c3-key="${S(v)}" style="display:flex;flex-direction:column;gap:5px">${o.map((x) => K.K.opt(S(x), x === v, '', 24)).join('')}</div>`; }
    else if (mode === 'write') f = `<div data-c3-item="t${i + 1}" data-c3-key="${S(v)}" style="display:flex;align-items:flex-end;gap:5px">${K.K.writeRow(w - 66, 44)}<div class="w1-cap" data-dk-box>°C</div></div>`;
    else f = `<div class="w1-cap" data-dk-box data-c3-item="t${i + 1}" data-c3-key="${S(v)}" style="font-size:21px;line-height:25px">${S(v)}</div>`;
    return K.card(`<div style="display:flex;align-items:flex-start;gap:6px">${mode === 'write' ? K.cap('abcdef'[i], 14) : ''}${Y.thermo(h, v, { empty: mode === 'colour' })}</div>` + f, `flex:0 0 ${w}px;width:${w}px;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:space-evenly;padding:6px 4px;`); }).join('')}</div>`;
}
/** boxes for numbers, with an arrow from the first to the last */
const boxes = (ans, W, K) => `<div data-c3-item="o1" data-c3-key="${ans.join(', ')}" style="display:flex;align-items:center;justify-content:center;gap:12px;width:${W}px;height:54px">${ans.map((_, i) => (i ? `<svg xmlns="http://www.w3.org/2000/svg" width="26" height="22" viewBox="0 0 26 22" data-lcs-prim="ns-art" style="flex-shrink:0"><path d="M2 11H21M14 4l8 7-8 7" fill="none" stroke="#33302B" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>` : '') + `<div data-dk-box style="width:96px;height:46px;border:2.4px solid #33302B;border-radius:8px;background:#FFFFFF;box-sizing:border-box"></div>`).join('')}</div>`;
/** the light has to reach the star: which mirror? */
function mirrors(list, px, { K, X: Y, r, four }) {
  const rh = Math.floor(px / list.length) - 8, s = Math.min(rh - 8, 132), seats = r.shuffle(four ? [0, 1, 2, 3] : [0, 1, 2]);
  return list.map(([from, to], i) => { const right = Y.rightMirror(from, to), wrong = right === '/' ? '\\' : '/', o = r.shuffle(four ? [wrong, '|', '-'] : [wrong, from === 'v' || from === 'h' ? '|' : '-']); o.splice(seats[i % seats.length] % (o.length + 1), 0, right); const nm = { '/': 'snett uppåt', '\\': 'snett nedåt', '|': 'rakt upp', '-': 'vågrätt' };
    return K.card(`${K.letter(i)}${Y.spegel(s, from, to)}<div data-c3-item="m${i + 1}" data-c3-key="${nm[right]}" style="display:flex;gap:${four ? 22 : 34}px;flex:1 1 0;justify-content:center">${o.map((m) => `<div style="display:flex;flex-direction:column;align-items:center;gap:7px">${Y.mirrorOnly(Math.min(62, rh - 44), m)}${K.N.S.tickOpt(nm[m], m === right, 26)}</div>`).join('')}</div>`, `flex:1 0 ${rh}px;margin-bottom:8px;display:flex;align-items:center;gap:14px;padding:0 14px;`); }).join('');
}
/** a table with empty squares to write in: head, rows [[label, …]] */
function table(head, rows, W, { first = 180, rh = 42 } = {}) {
  const n = head.length - 1, cw = (W - first - 1.6) / n, cell = (s, w, h, bg, al = 'center') => `<div data-dk-box style="box-sizing:border-box;width:${w}px;height:${h}px;border:solid #33302B;border-width:0 1.6px 1.6px 0;background:${bg};display:flex;align-items:center;justify-content:${al};padding:0 8px;font-family:'Nunito',sans-serif;font-weight:800;font-size:17px;color:#33302B">${s}</div>`;
  return `<div style="width:${W}px;box-sizing:border-box;border:solid #33302B;border-width:1.6px 0 0 1.6px"><div style="display:flex">${head.map((h, i) => cell(h, i ? cw : first, 34, '#FFF4D9')).join('')}</div>${rows.map((r) => `<div style="display:flex">${head.map((_, i) => cell(r[i] || '', i ? cw : first, rh, i ? '#FFFFFF' : '#FFFBF1', i ? 'center' : 'flex-start')).join('')}</div>`).join('')}</div>`;
}
/** pictures with a writing line under each: rows [{ f, ans }] */
function namePics(rows, px, K, cols = rows.length) {
  const w = Math.floor((K.W - (cols - 1) * 10) / cols), s = Math.min(px - 66, rows.some((x) => K.isScene(x.f)) ? Math.floor((w - 14) * 0.75) : w - 30, 150);
  return `<div style="display:flex;gap:10px;width:${K.W}px;flex:1 0 auto">${rows.map((x, i) => K.card(K.fig(x.f, s, i) + `<div data-c3-item="p${i + 1}" data-c3-key="${x.ans}">${K.K.writeRow(w - 16, 44)}</div>`, `flex:0 0 ${w}px;box-sizing:border-box;width:${w}px;display:flex;flex-direction:column;align-items:center;justify-content:space-evenly;padding:5px 4px;`)).join('')}</div>`;
}
/** three bottles with different much water, letters a, b, c */
const bottles = (h, order, K) => { const p = K.art(h, (px) => `<div style="display:flex;justify-content:center;gap:58px;width:${K.W}px">${order.map((lv, i) => `<div style="display:flex;align-items:center;gap:8px">${K.letter(i)}${K.fig({ own: 'flaska' + (lv + 1) }, Math.min(Math.floor(px) - 4, 150))}</div>`).join('')}</div>`, { min: 104, max: 136, words: order.map((x) => 'flaska' + x) }); p.plain = true; return p; };

function make(K) {
  const { W, card, fig, est, cap, flexSent, letter, isScene } = K, KK = K.K, S = K.N.S;
  /** a table for trying out: free ticks, no right answer */
  function log(h, rows, cols, { min = 54, max = 68, colW, figMax = 62, headH = 36 } = {}) {
    const C = cols.length, cw = colW || Math.min(110, Math.floor(330 / C)), left = W - 32 - C * cw, n = rows.length;
    return { kind: 'sort', h, min: headH + n * (min + 6), max: headH + n * (max + 6), w: n, key: '', words: rows.map((r) => r.short || r.text),
      body: (px) => { const rh = Math.floor((px - headH) / n) - 6, fs = Math.max(48, Math.min(rh - 8, figMax));
        return KK.card(`<div style="width:${left}px"></div>` + cols.map((c) => `<div class="s1-colhead" data-dk-box style="width:${cw - 6}px;margin:0 3px;font-size:${headH > 40 ? 16 : 17}px;line-height:19px">${K.esc(c)}</div>`).join(''), '100%', headH, '', 'display:flex;align-items:center;padding:0 14px;flex-shrink:0;', 'l2-card l2-cream') +
          rows.map((r, i) => card(`<div style="display:flex;align-items:center;gap:12px;width:${left}px">${r.f ? fig(r.f, fs, i) : ''}${flexSent(r.text)}</div>` + cols.map(() => `<div style="width:${cw}px;display:flex;justify-content:center">${KK.tick(26, 'data-ns-tick="1"')}</div>`).join(''), `flex:1 0 ${min}px;display:flex;align-items:center;padding:0 14px;`)).join(''); } };
  }
  /** a picture and words to colour, the same words on every row */
  function chips(h, rows, words, { min = 66, max = 90 } = {}) {
    const n = rows.length;
    return { kind: 'sort', h, min: n * (min + 6), max: n * (max + 6), w: n, key: '', words: rows.map((r) => r.text).concat(words),
      body: (px) => { const rh = Math.floor(px / n) - 6, fs = Math.min(rh - 8, 92);
        return rows.map((r, i) => card((r.f ? fig(r.f, isScene(r.f) ? Math.max(54, fs) : fs, i) : '') + `<div class="s1-sent" data-dk-box style="width:128px">${K.esc(r.text)}</div>` + `<div style="flex:1 1 0;display:flex;justify-content:space-between;gap:7px">${words.map((w) => `<div data-dk-box data-ns-tick="1" style="box-sizing:border-box;flex:1 1 0;height:38px;border:2px solid #33302B;border-radius:19px;background:#FFFFFF;display:flex;align-items:center;justify-content:center;font-family:'Nunito',sans-serif;font-weight:800;font-size:17px;color:#33302B">${w}</div>`).join('')}</div>`, `flex:1 0 ${rh}px;display:flex;align-items:center;gap:12px;padding:0 12px;`)).join(''); } };
  }
  /** pictures side by side with a name, nothing to answer */
  function pairRow(h, items, { min = 110, max = 150, words } = {}) {
    const n = items.length, w = Math.floor((W - (n - 1) * 10) / n), tl = Math.max(...items.map((x) => est(x.text, w - 12)));
    return { kind: 'art', h, min, max, w: 1, plain: true, key: '', words: words || items.map((x) => x.text), body: (px) => `<div style="display:flex;gap:10px;width:${W}px;flex:1 0 auto">${items.map((x, i) => { const s = Math.min(Math.floor(px) - 16 - tl * 20, isScene(x.f) ? Math.floor((w - 12) * 0.75) : w - 20); return card(fig(x.f, s, i) + cap(x.text, w - 10, 'font-size:16px'), `flex:0 0 ${w}px;box-sizing:border-box;width:${w}px;display:flex;flex-direction:column;align-items:center;justify-content:space-evenly;padding:4px;`); }).join('')}</div>` };
  }
  return { log, chips, pairRow };
}
/** the dance program: rows of signs */
function program(K) {
  const { W, card, fig, letter } = K, KK = K.K, S = K.N.S, times = (t) => `<div data-dk-box style="flex-shrink:0;width:104px;border:2.4px solid #F2784B;border-radius:10px;background:#FFF1EA;font-family:'Nunito',sans-serif;font-weight:800;font-size:16px;line-height:19px;text-align:center;padding:5px 2px;box-sizing:border-box;color:#33302B">${t}</div>`;
  return {
    row(h, figs, { min = 80, max = 100, words = [], wrong } = {}) {
      const n = figs.length, w = Math.floor((W - (n - 1) * 5) / n);
      return { kind: 'art', h, min, max, w: 1, words, key: wrong === undefined ? '' : `bild ${wrong + 1} är fel`, attrs: wrong === undefined ? '' : `data-c3-item="f1" data-c3-multi="1" data-c3-key="${figs.map((_, i) => (i === wrong ? 1 : 0)).join('')}"`,
        body: (px) => { const s = Math.min(w - 8, Math.floor(px) - (wrong === undefined ? 12 : 42), 104); return `<div style="display:flex;gap:5px;width:${W}px;flex:1 0 auto">${figs.map((f, i) => card(fig(f, s, i) + (wrong === undefined ? '' : S.tickOpt(String(i + 1), i === wrong, 26)), `flex:0 0 ${w}px;box-sizing:border-box;width:${w}px;display:flex;flex-direction:column;align-items:center;justify-content:space-evenly;padding:3px 2px;`)).join('')}</div>`; } };
    },
    legend(items) { const n = items.length; return { kind: 'art', h: '', min: 50, max: 50, w: 0, key: '', words: [], body: () => `<div style="display:flex;justify-content:space-between;width:${W}px">${items.map((x) => `<div style="display:flex;align-items:center;gap:6px">${fig(x.f, 44)}<div class="w1-cap" data-dk-box style="font-size:16px">${x.text}</div></div>`).join('')}</div>` }; },
    choose(h, opts, right, t, { min = 76, max = 92 } = {}) {
      return { kind: 'ask', h, min: opts.length * (min + 6), max: opts.length * (max + 6), w: opts.length, plain: right < 0, key: right < 0 ? '' : `program ${'abc'[right]}`, words: [], attrs: right < 0 ? '' : `data-c3-item="v1" data-c3-key="${'abc'[right]}"`,
        body: (px) => { const rh = Math.floor(px / opts.length) - 6; return opts.map((u, i) => card((right < 0 ? '' : letter(i)) + times(`Upprepa ${t} gånger`) + `<div style="display:flex;gap:26px;flex:1 1 0;justify-content:center">${u.map((f, j) => fig(f, Math.min(rh - 10, 78), j)).join('')}</div>` + (right < 0 ? '' : S.tickOpt('abc'[i], i === right, 28)), `flex:1 0 ${rh}px;display:flex;align-items:center;gap:14px;padding:0 16px;`)).join(''); } };
    },
    empty(h, n, { min = 100, max = 140, plain } = {}) { const w = Math.floor((W - (plain ? 0 : 124) - (n - 1) * 8) / n); return { kind: 'art', h, min, max, w: 1, key: '', words: [], body: (px) => `<div style="display:flex;align-items:center;gap:8px;width:${W}px;flex:1 0 auto">${plain ? '' : times('Upprepa<br>____ gånger') + '<div style="width:4px"></div>'}${Array.from({ length: n }, () => `<div data-dk-box data-w1-draw="1" style="box-sizing:border-box;width:${w}px;height:${Math.max(92, Math.min(Math.floor(px) - 4, w * 1.5))}px;border:2.4px dashed #8A8276;border-radius:10px;background:#FFFFFF"></div>`).join('')}</div>` }; },
  };
}
/** map signs and what they mean */
const symbolMatch = (K, Y) => (h, list, order) => (max) => K.match(h, list.map((s) => ({ l: { f: { raw: (px) => Y.symb(s.k, px) }, key: s.w }, r: { text: s.w } })), order, { lw: 170, rw: 230, min: 46, max: Math.max(50, Math.floor(max / 4)), figMax: 60 });
/** a map with rows beside it. rows: [{ no, f, text, sub, ans }]; mode 'num' = the number is printed, 'box' = the child writes it, 'line' = the child writes the word */
function mapRows(K, h, map, mapW, rows, { min, max = min, mode = 'box', words, plain } = {}) {
  const { W, card, fig } = K, KK = K.K, S = K.N.S, rw = W - mapW - 14, n = rows.length;
  const row = (r, i, rh) => card((mode === 'num' ? `<div class="w1-cap" data-dk-box style="width:26px;font-size:20px">${r.no}</div>` : mode === 'line' ? K.cap(r.no, 22) : `<div data-c3-item="n${i + 1}" data-c3-key="${r.ans}" style="flex-shrink:0">${S.numBox(38)}</div>`) + (r.f ? fig(r.f, Math.min(rh - 8, 66), i) : '') + (mode === 'line' ? `<div data-c3-item="n${i + 1}" data-c3-key="${r.ans}">${KK.writeRow(rw - 66, 44)}</div>` : K.flexSent(r.text)), 'flex:1 1 0;min-height:0;display:flex;align-items:center;gap:10px;padding:0 12px;width:auto;');
  const p = K.art(h, (px) => { const H = Math.floor(px), rh = Math.floor((H - (n - 1) * 7) / n); return `<div style="display:flex;gap:14px;width:${W}px;height:${H}px">${map(H, mapW)}<div style="display:flex;flex-direction:column;gap:7px;width:${rw}px">${rows.map((r, i) => row(r, i, rh)).join('')}</div></div>`; }, { min, max, key: mode === 'num' ? '' : rows.map((r) => (mode === 'line' ? `${r.no} ${r.ans}` : `${r.key || r.text}: ${r.ans}`)).join(' · '), words: words || rows.map((r) => r.text || r.ans) });
  if (plain) p.plain = true; return p;
}
/** wordings one under another, each with its label */
function quotes(K, h, rows, { plain } = {}) {
  // enkelt: the same thing in easy words under a quotation · egna: our own words, no quotation marks
  const need = rows.map((r) => (K.est(r.t, K.W - 40, 17) + (r.enkelt ? K.est(r.enkelt, K.W - 40, 17) : 0)) * 23 + 34), tot = need.reduce((a, b) => a + b + 6, 0);
  const p = K.art(h, (px) => rows.map((r, i) => K.card(`<div style="width:${K.W - 34}px"><div class="w1-cap" data-dk-box style="text-align:left;font-size:16px;color:#17695B">${K.esc(r.k)}</div>${K.sent(r.egna ? r.t : '”' + r.t + '”', K.W - 36, 'line-height:23px')}${r.enkelt ? K.sent(r.enkelt, K.W - 36, 'line-height:23px') : ''}</div>`, `height:${Math.floor(need[i] * px / tot)}px;box-sizing:border-box;margin-bottom:6px;display:flex;align-items:center;padding:0 14px;`)).join(''), { min: tot, max: tot + rows.length * 12, words: rows.map((r) => r.k) });
  if (plain) p.plain = true; return p;
}
/** a time line. pts: [{ y, lab }] in order; lab above the line, the year under it (empty box when y is missing) */
function tline(K, pts, { rh = 96 } = {}) {
  const n = pts.length, W = K.W, step = (W - 90) / (n - 1), x = (i) => 45 + i * step;
  const b = L(`M8,46 H${W - 22}`, OUT, 3) + `<path d="M${W - 24} 38 L${W - 8} 46 L${W - 24} 54 Z" fill="${OUT}"/>` + pts.map((p, i) => L(`M${x(i)},36 V56`, OUT, 3) + (p.lab ? `<circle cx="${x(i)}" cy="17" r="14" fill="#E3F1EE" stroke="#17695B" stroke-width="2"/>` + TX(x(i), 23, p.lab, 17) : '') + (p.y ? TX(x(i), 76, p.y, 18) : R(x(i) - 36, 60, 72, 32, '#FFFFFF', 6, 2))).join('');
  return svgBox(W, rh, b);
}
module.exports = { make, mapRows, quotes, tline, hours, meters, boxes, mirrors, table, namePics, bottles, program, symbolMatch };
