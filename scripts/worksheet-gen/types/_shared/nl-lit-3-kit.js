/**
 * nl-lit-3-kit.js: the page parts of the Dutch groep 5 pages of Batch nl-lit-3 (Daily Teaching System, 2026-12-22), on top of the
 * groep 3 kit (nl-lit-1-kit.js, only imported). The didactic parts follow fr-lit-3-kit.js (French CE2). The root keeps
 * data-dk="c3-nl1-g5-…", so all the checks of the older kits run here too; the band is G3.
 *
 * What is new: a page always fills its body. The root has a fixed height, writing lines (n3-l) share the room that is left (29 to 46
 * px apart), cards take a little of it. No measured table of heights is needed: a page only fails when its content is too much.
 *
 * A page = { mode, title, aim, hint: {1,2,3} | text, fn({ level, v }, rng, B) }; B is the bank, so another language can bring its own.
 * Marks in a text: **teal**, __underlined__, ___ a gap, [x] a box with the answer x.
 */
'use strict';
const X = require('./nl-lit-1-kit.js');
const P = require('../../data/literacy/nl-lit-3-prent.js');
const { K, W, T, esc } = X;
const NB = '\u00a0';
const PG = () => X.page();
const CSS = `
.n3-l{flex:1 1 31px;min-height:29px;max-height:46px;width:100%;box-sizing:border-box;border-bottom:1.7px solid #8D8577}
.n3-ls{display:flex;flex-direction:column}
.n3-gat{display:inline-block;width:46px;border-bottom:2.4px solid ${T.ink};margin:0 2px;height:1em}
`;

/* ------------------------------------------------------------------ choosing from the banks */
/** k entries for copy v: copies 1 and 2 are neighbours without a shared entry, the later ones start in between, so no copy repeats another */
function deal(pool, k, v, salt = '') { const l = X.deal(pool, pool.length, 1, salt), n = l.length, had = new Set(); let s = 0; for (let c = 1; c <= v; c++) { s = ((c - 1) * k) % n; while (c <= 5 && n >= 5 && had.has(s)) s = (s + 1) % n; had.add(s); } return Array.from({ length: Math.min(k, n) }, (_, i) => l[(((s + i) % n) + n) % n]); }
const nth = X.nth;
/** the three levels of one copy take three different entries of a list of five */
const at = (list, v, level) => nth(list, v + 2 * (level - 1));
const up = (s) => { const i = s.search(/\p{L}/u); if (s.slice(i, i + 2) === 'ij') return s.slice(0, i) + 'IJ' + s.slice(i + 2); return s.slice(0, i) + (s.charAt(i) === 'é' && s.slice(i, i + 3) === 'één' ? 'E' : s.charAt(i).toUpperCase()) + s.slice(i + 1); }; // Eén: no accent on a capital
/** rows mixed: never three of a kind in a row, the first kind moves on from copy to copy */
function mix(rng, rows, kindOf = (x) => x[1]) {
  const kinds = [...new Set(rows.map(kindOf))].sort(), want = kinds[(PG().v + PG().sec) % kinds.length]; let best = rows;
  for (let n = 0; n < 240; n++) {
    const l = rng.shuffle(rows.slice()), k = l.map(kindOf); best = l;
    if (n < 120 && k[0] !== want) continue;
    if (n < 200 && k.some((q, i) => i > 1 && q === k[i - 1] && q === k[i - 2])) continue;
    if (n < 160 && rows.length > 3 && kinds.length > 1 && k.every((q, i) => q === k[i % kinds.length])) continue;
    return l;
  }
  return best;
}
/** ns[i] rows of kind i */
const dealKinds = (pools, ns, v, salt = '') => pools.flatMap((p, i) => (ns[i] ? deal(p, ns[i], v, salt + i).map((x) => [x, i]) : []));

/* ------------------------------------------------------------------ boxes that grow */
const gro = (h) => { const l = (h.match(/class="n3-l"/g) || []).length, c = (h.match(/data-n3-c/g) || []).length; return Math.round((l + c * 0.1) * 100) / 100; };
const col = (list, gap = 6, style = '') => { const h = [].concat(list).join(''), g = gro(h); return `<div style="display:flex;flex-direction:column;gap:${gap}px;${g ? `flex:${g} 1 auto;` : ''}${style}">${h}</div>`; };
/** side by side; children with lines are stretched */
const row = (list, gap = 10, style = '') => { const h = [].concat(list).join(''), g = gro(h); return `<div style="display:flex;align-items:${g >= 1 ? 'stretch' : 'center'};gap:${gap}px;${g ? `flex:${g} 1 auto;` : ''}${style}">${h}</div>`; };
/** a numbered exercise */
function sec(title, f, o = {}) {
  const pg = PG(); pg.sec++; pg.letter = 0; pg.row = null; pg.mark = pg.keys.length; pg.inside = true;
  const h = X.S.part(pg.sec, fix(title)); const b = [].concat(f()).join(''); pg.inside = false; pg.row = null; const g = gro(b);
  return `<div class="n3-sec" style="display:flex;flex-direction:column;gap:${o.gap || 6}px;width:${W}px;${g ? `flex:${g} 1 auto` : 'flex:0 0 auto'}">${h}${b}</div>`;
}
const card = (inner, o = {}) => { const g = Math.max(0.1, gro(inner)); return K.card(inner, o.w || W, 'auto', ' data-n3-c="1"', `display:flex;align-items:${g >= 1 && !o.center ? 'stretch' : 'center'};box-sizing:border-box;gap:${o.gap === undefined ? 9 : o.gap}px;padding:${o.pad || '5px 12px'};flex:${o.flat ? 0 : g} 1 auto;${o.style || ''}`); };
const cream = (inner, o = {}) => K.card(inner, o.w || W, 'auto', '', `display:flex;align-items:center;box-sizing:border-box;gap:10px;padding:${o.pad || '7px 14px'};${o.style || ''}`, 'l2-card l2-cream');
/** cards in columns */
const grid = (cards, cols = 2, gap = 7) => { const rows = []; for (let i = 0; i < cards.length; i += cols) rows.push(row(cards.slice(i, i + cols), gap)); return col(rows, gap); };
const half = (a, b, gap = 14) => row([a, b], gap, 'align-items:stretch;');
const H2 = Math.floor((W - 14) / 2);

/* ------------------------------------------------------------------ text */
const fix = (s) => String(s).replace(/'/g, '’').replace(/\.\.\./g, '…').replace(/(\d) (euro|kilo|liter|meter|minuten|uur)(?=\W|$)/g, `$1${NB}$2`);
const rich = (s) => esc(fix(s)).replace(/___/g, '\u0001').replace(/\*\*(.+?)\*\*/g, `<span style="color:${T.teal};font-weight:900">$1</span>`).replace(/__(.+?)__/g, `<span style="border-bottom:2.6px solid ${T.ink}">$1</span>`).replace(/\u0001/g, '<span class="n3-gat"></span>').replace(/(<\/span>)([.,!?:;’]+)/g, '$1<span>$2</span>');
const plain = (s) => fix(s).replace(/___/g, '…').replace(/\*\*|__/g, '');
const say = (s) => { PG().printed.push(plain(s)); return s; };
/** a text that may wrap; without w it takes the room that is left in its row */
const txt = (s, o = {}) => { say(s); const fs = o.fs || 17; return `<div class="nl-p" data-dk-box data-nl-read="1" style="${o.w ? `width:${o.w}px;flex-shrink:0;` : 'flex:1 1 0;min-width:0;'}font-size:${fs}px;line-height:${o.lh || Math.round(fs * 1.32)}px;${o.teal ? `color:${T.teal};` : ''}${o.style || ''}">${o.html || rich(s)}</div>`; };
/** one line of text */
const t = (s, fs = 17, o = {}) => { say(s); return `<span class="nl-t" data-dk-box data-nl-read="1" style="font-size:${fs}px;line-height:${Math.round(fs * 1.28)}px;flex-shrink:0;${o.teal ? `color:${T.teal};` : ''}${o.style || ''}">${rich(s)}</span>`; };
const teal = (s, fs = 16) => t(s, fs, { teal: true });
const num = (i) => X.num(i);
/** the rule or the model of the page */
const regel = (lines, fs = 16.5) => cream(`<div style="display:flex;flex-direction:column;gap:1px;width:100%">${[].concat(lines).map((s) => txt(s, { fs, style: 'flex:0 0 auto;' })).join('')}</div>`);
/** a story in a frame, in paragraphs, without numbers */
const blok = (s, o = {}) => K.card(`<div style="width:100%;display:flex;flex-direction:column;gap:${o.gap || 3}px">${o.t ? t(o.t, (o.fs || 17) + 1, { teal: true }) : ''}${[].concat(s).map((x) => txt(x, { fs: o.fs || 17, lh: o.lh, style: 'flex:0 0 auto;' })).join('')}</div>`, o.w || W, 'auto', '', `padding:${o.pad || '7px 14px'};box-sizing:border-box;display:flex;gap:12px;align-items:center;`);
function flow(sentences, n) { const words = [].concat(sentences).join(' ').split(' '), out = []; let l = ''; for (const w of words) { if (l && (l + ' ' + w).length > n) { out.push(l); l = w; } else l = l ? l + ' ' + w : w; } if (l) out.push(l); return out; }
const lineOf = (lines, s) => { const all = lines.join(' ').replace(/\u2003/g, ''), i = all.indexOf(fix(s)); if (i < 0) throw new Error('niet in de tekst: ' + s); let c = 0; for (let k = 0; k < lines.length; k++) { c += lines[k].replace(/\u2003/g, '').length + 1; if (i < c) return k + 1; } return lines.length; };
/** a text with numbered lines; o.al: every paragraph has its number instead of its lines */
function tekst(title, paras, o = {}) {
  const fs = o.fs || 16, lh = o.lh || 22.5, n = o.n || Math.floor(((o.w || W) - 66) / (fs * 0.487)); say(title || ''); paras.forEach(say);
  const parts = paras.map((p, i) => flow([(o.al || i === 0 || o.indent === false ? '' : '\u2003') + fix(p)], n)), L = parts.flat(); let k = 0;
  const html = (title ? `<div class="nl-t" data-dk-box data-nl-read="1" data-nl-title="1" style="font-size:${fs + 2.5}px;line-height:${lh + 4}px;color:${T.teal};margin-left:${o.nonum ? 0 : 28}px">${esc(fix(title))}</div>` : '')
    + parts.map((pl, pi) => pl.map((s, i) => { k++; const no = o.nonum ? '' : o.al ? (i ? '' : pi + 1) : k === 1 || k % 5 === 0 || o.alle ? k : ''; return `<div style="display:flex;gap:10px${o.al && !i && pi ? ';margin-top:5px' : ''}">${o.nonum ? '' : `<span class="nl-t" style="width:18px;font-size:15px;line-height:${lh}px;color:${T.teal};text-align:right">${no}</span>`}<div class="nl-p" data-dk-box data-c3-verse="1" data-nl-read="1" style="font-size:${fs}px;line-height:${lh}px;white-space:nowrap">${o.mark ? o.mark(esc(s), k - 1) : esc(s)}</div></div>`; }).join('')).join('');
  return { html: K.card(`<div style="width:100%">${html}</div>${o.pic ? pic(o.pic, o.ps || 84) : ''}`, o.w || W, 'auto', '', 'padding:6px 12px;box-sizing:border-box;display:flex;align-items:center;'), lines: L, lineOf: (s) => lineOf(L, s), parts };
}
/** verses, one a line; '' = an empty line between two stanzas; o.slot = a box in front of every verse */
const vers = (title, vs, o = {}) => { const fs = o.fs || 17, lh = o.lh || 24; vs.filter(Boolean).forEach(say); if (title) say(title); return K.card(`<div style="display:flex;flex-direction:column;flex:1">${title ? `<div class="nl-t" data-dk-box data-nl-read="1" data-nl-title="1" style="font-size:${fs + 2}px;line-height:${lh + 3}px;color:${T.teal}">${esc(fix(title))}</div>` : ''}${vs.map((s) => (s ? `<div style="display:flex;gap:9px;align-items:center">${o.slot ? o.slot(s) : ''}<span class="nl-t" data-dk-box data-c3-verse="1" data-nl-read="1" style="font-size:${fs}px;line-height:${lh}px">${rich(s)}</span></div>` : '<div style="height:8px"></div>')).join('')}</div>${o.pic ? pic(o.pic, o.ps || 90) : ''}`, o.w || W, 'auto', '', 'padding:7px 16px;box-sizing:border-box;display:flex;align-items:center;gap:12px;'); };
/** a picture word of the list, or 'theme/noun' */
const pic = (w, s = 48) => { const p = P[w] ? P[w].p : w; if (!/[/:]/.test(p)) throw new Error('geen plaatje: ' + w); return `<span style="flex-shrink:0;line-height:0">${X.fig(p, s)}</span>`; };
const names = (l) => X.names(l);

/* ------------------------------------------------------------------ writing */
const lijnen = (n, o = {}) => `<div class="n3-ls" style="flex:${n} 1 auto;${o.w ? `width:${o.w}px;` : 'min-width:0;'}">${'<div class="n3-l" data-dk-box data-lc-open="1"></div>'.repeat(n)}</div>`;
/** the start of a sentence, then lines */
const begin = (s, n = 1, o = {}) => { const g = `<div style="display:flex;flex:${n} 1 auto;gap:8px;align-items:stretch"><span style="align-self:flex-start;padding-top:6px">${t(s, o.fs || 17)}</span>${lijnen(n)}</div>`; return g; };
/** the writing of a closed answer: the key stands on the teacher's page only */
function geschreven(k, inner, calc) { const lab = X.nextLab(); pushKey(lab, k); return `<div data-c3-item="${lab}" data-c3-key="${esc(plain(k))}" data-nl-calc="${esc(plain(calc))}" style="display:flex;flex-direction:column;flex:${gro(inner) || 0} 1 auto;min-width:0;width:100%">${inner}</div>`; }
const pushKey = (lab, k) => { const pg = PG(); pg.keys.push([lab, plain(k), pg.row === null ? '' : X.rowName(pg.row)]); };
/** questions with lines under them: rows [question, key, n?] */
const vraag = (rows, calc = 'vraag', o = {}) => col(rows.map(([q, k, n], i) => { const nr = num(i), L = `<div style="display:flex;flex-direction:column;flex:${n || o.n || 1} 1 auto;gap:1px"><div style="display:flex;gap:8px;align-items:baseline">${nr}${txt(q, { fs: o.fs || 17 })}</div>${lijnen(n || o.n || 1)}</div>`; return k ? geschreven(k, L, calc + ':' + q) : L; }), o.gap || 5);
/** given → what the child writes: rows [given, key, label?]; short ones side by side */
const maak = (rows, calc = 'maak', o = {}) => { const beside = o.beside !== undefined ? o.beside : rows.every((r) => plain(r[0]).length * 8.8 + (r[2] ? r[2].length * 8.6 + 20 : 0) < 300);
  return col(rows.map(([a, k, lab, p], i) => { const nr = num(i), im = p ? pic(p, o.ps || 42) : '', q = beside ? `<div style="width:${o.aw || 290}px;display:flex;gap:8px;align-items:center;flex-shrink:0">${nr}${im}${txt(a, { fs: o.fs || 17.5 })}${lab ? teal(lab) : ''}</div>` : `<div style="display:flex;gap:8px;align-items:center">${nr}${im}${txt(a, { fs: o.fs || 17 })}${lab ? teal(lab) : ''}</div>`; return geschreven(k, beside ? `<div style="display:flex;gap:10px;flex:1 1 auto">${q}${lijnen(1)}</div>` : `<div style="display:flex;flex-direction:column;flex:${o.n || 1} 1 auto">${q}${lijnen(o.n || 1)}</div>`, `${calc}:${a}${lab ? '|' + lab : ''}`); }), o.gap || 4); };
/** a labelled writing field */
const veld = (label, n, o = {}) => `<div style="display:flex;flex-direction:column;gap:2px;flex:${n} 1 auto;${o.w ? `width:${o.w}px;flex-shrink:0;` : ''}min-width:0">${txt(label, { fs: o.fs || 16, teal: true, style: 'flex:0 0 auto;' })}${lijnen(n)}</div>`;
/** labels on the left, lines on the right */
const velden = (list, o = {}) => col(list.map(([lab, n]) => card(`<div style="width:${o.lw || 130}px;flex-shrink:0;display:flex;align-items:center">${txt(lab, { fs: 16.5, teal: true })}</div>${lijnen(n || 1)}`, { pad: '3px 12px 7px' })), o.gap || 5);
const teken = (label, h = 110) => `<div data-lc-open="1" style="display:flex;flex:.1 1 auto">${K.drawBox(W, h, fix(label))}</div>`;
/** columns to fill: heads, keys per column */
const kolommen = (heads, keys, n, o = {}) => { const w = Math.floor((W - (heads.length - 1) * 9) / heads.length); return row(heads.map((s, i) => geschrevenKol(s, keys[i], n, w, o)), 9, 'align-items:stretch;'); };
function geschrevenKol(s, keys, n, w, o) { const lab = X.nextLab(); pushKey(lab, `${plain(s)}${/[.?!]$/.test(plain(s)) ? "" : ":"} ${keys.join(', ')}`); return `<div data-c3-item="${lab}" data-c3-key="${esc(plain(keys.join(', ')))}" data-nl-calc="${esc('kolom:' + plain(s))}" style="display:flex;width:${w}px;flex-shrink:0">${card(`<div style="display:flex;flex-direction:column;flex:${n} 1 auto"><div style="text-align:center">${t(s, o.fs || 17, { teal: true })}</div>${lijnen(n)}</div>`, { w, pad: '5px 12px 9px' })}</div>`; }

/* ------------------------------------------------------------------ closed exercises */
const wd = (s, fs) => plain(s).length * fs * 0.535;
const chipsW = (l, fs, pad, gap) => l.reduce((n, s) => n + Math.max(44, wd(s, fs) + 2 * pad + 6) + gap, 0);
/** places of the right option, moved on from copy to copy */
const plaats = (rng, n, m, salt = 0) => (n > 2 ? X.positions(rng, n, m).map((p) => (p + (m % 2 ? PG().v : 0)) % m) : Array.from({ length: n }, (_, i) => (PG().v + PG().sec + salt + i * (1 + (PG().v >> 1) % Math.max(1, m - 1))) % m));
/** rows [question, right, [wrong], pic?]: the options beside the question, under it, or one under the other */
function kies(rng, rows, o = {}) {
  const m = Math.min(...rows.map((x) => x[2].length)) + 1, fs = o.fs || 17, cfs = o.cfs || 16.5, pad = o.pad || 11, gap = 7, list = rows.map((x) => [x[1], ...x[2].slice(0, m - 1)]);
  const cw = Math.max(...list.map((l) => chipsW(l, cfs, pad, gap))), qw = Math.max(...rows.map((x) => wd(x[0], fs) + (x[3] ? 52 : 0)));
  const mode = o.mode || (qw + cw < W - 62 ? 'naast' : cw < 360 && qw < 3 * (W - 70 - cw) ? 'naast' : cw < W - 60 ? 'onder' : 'rij'), at2 = o.at || plaats(rng, rows.length, m, rows.length > 1 ? X.hash(plain(rows[0][0])) % m : 0);
  return col(rows.map((x, i) => {
    const nr = num(i + (o.from || 0)), p = X.place(rng, fix(x[1]), x[2].slice(0, m - 1).map(fix), at2[i]), chips = X.pick(p.opts, p.right, { fs: cfs, h: o.h || 31, pad, minW: 44, gap: mode === 'rij' ? 5 : gap, vertical: mode === 'rij', calc: `${o.calc || 'kies'}:${plain(x[0])}`, keyText: x[4] || undefined }), im = x[3] ? pic(x[3], o.ps || 44) : '';
    return card(mode === 'naast' ? nr + im + txt(x[0], { fs }) + chips : `${nr}${im}<div style="flex:1 1 0;min-width:0;display:flex;flex-direction:column;gap:4px">${txt(x[0], { fs, style: 'flex:0 0 auto;' })}${chips}</div>`, { pad: o.cpad });
  }), o.gap || 5);
}
/** the same, but every row lies as its own options need: beside, under or one under the other */
function kiesLos(rng, rows, o = {}) { const m = Math.min(...rows.map((x) => x[2].length)) + 1, at2 = plaats(rng, rows.length, m, X.hash(plain(rows[0][0])) % m); return col(rows.map((r, i) => kies(rng, [r], { ...o, from: i + (o.from || 0), at: [at2[i]] })), o.gap || 5); }
/** whole sentences: rows [right, [wrong], question?] */
const zinkeus = (rng, rows, o = {}) => { const at2 = plaats(rng, rows.length, Math.min(...rows.map((x) => x[1].length)) + 1); return col(rows.map(([r, w, q], i) => { const nr = num(i), p = X.place(rng, fix(r), w.map(fix), at2[i]); return card(`${nr}<div style="flex:1 1 0;min-width:0;display:flex;flex-direction:column;gap:4px">${q ? txt(q, { fs: o.fs || 17, style: 'flex:0 0 auto;' }) : ''}${X.pick(p.opts, p.right, { vertical: true, fs: o.cfs || 16.5, h: 31, pad: 12, gap: 5, calc: `${o.calc || 'zin'}:${plain(q || r)}` })}</div>`); }), o.gap || 5); };
/** rows [text, kind, pic?] and fixed labels at the end of the row */
function soort(rng, rows, LAB, o = {}) {
  const l = o.keep ? rows : mix(rng, rows), fs = o.fs || 17, cfs = o.cfs || 16, pad = o.pad || 10, cw = chipsW(LAB, cfs, pad, 7), qw = Math.max(...l.map((x) => wd(x[0], fs))), below = o.below || (cw > 400 && qw + cw > W - 60);
  return col(l.map(([s, k, p], i) => { const nr = num(i), im = p ? pic(p, o.ps || 44) : '', chips = X.pick(LAB.map(fix), k, { fs: cfs, h: 31, pad, minW: 44, gap: 7, calc: `${o.calc || 'soort'}:${plain(s)}` }); return card(below ? `${nr}${im}<div style="flex:1 1 0;min-width:0;display:flex;flex-direction:column;gap:4px">${txt(s, { fs, style: 'flex:0 0 auto;' })}${chips}</div>` : nr + im + txt(s, { fs }) + chips); }), o.gap || 5);
}
/** the words of a sentence in cells; right = the words to circle, in the order of the sentence */
const woorden = (s) => plain(s).replace(/[.!?…]+$/, '').split(' ').filter(Boolean);
const schoon = (w) => w.replace(/^[‘(]+|[’,;:.!?)]+$/g, '');
function zoek(rows, o = {}) { return col(rows.map(([s, right], i) => { const nr = num(i), ws = woorden(s), hit = new Set(); say(s); [].concat(right).forEach((x) => { const p = x.split(' '), at0 = ws.findIndex((w, j) => p.every((y, d) => ws[j + d] !== undefined && schoon(ws[j + d]) === y && !hit.has(j + d))); if (at0 < 0) throw new Error('niet in de zin: ' + x + ' / ' + s); p.forEach((y, d) => hit.add(at0 + d)); }); const cells = ws.map((w, j) => ({ text: w, right: hit.has(j) })); return card(nr + X.multi(cells, { h: 32, minW: 26, pad: 6, gap: 5, fs: 17, wrap: true, justify: 'flex-start', calc: `${o.calc || 'zoek'}:${plain(s)}`, keyText: [].concat(right).join(', ') })); }), o.gap || 5); }
const boxW = (list) => 24 + Math.max(...list.map((x) => x.length)) * 10.5;
const inBr = (s) => [...s.matchAll(/\[([^\]]*)\]/g)].map((m) => m[1]);
/** a line of text with boxes, wrapping like a text */
function gatRegel(s, o) { say(s.replace(/\[[^\]]*\]/g, '…')); const fs = o.fs || 17.5; return fix(s).split(' ').map((w) => { const bits = w.split(/(\[[^\]]*\])/); return `<span style="white-space:nowrap">${bits.map((b) => { const m = /^\[(.*)\]$/.exec(b); return m ? `<span style="display:inline-block;vertical-align:middle;line-height:0;margin:1px 2px">${X.ans(m[1].replace(/_/g, ' '), { w: o.w, h: o.h || 30, calc: `${o.calc || 'gat'}:${s}` })}</span>` : b ? `<span>${rich(b)}</span>` : ''; }).join('')}</span>`; }).join(' '); }
/** rows of sentences with [answers]; 'zin|hint' shows the hint at the end */
const gat = (rows, o = {}) => { for (const r of rows) if (!/\[[^\]]+\]/.test([].concat(r)[0])) throw new Error('zin zonder open plek: ' + r); const w = o.w || boxW(rows.flatMap((r) => inBr([].concat(r)[0]))); return col(rows.map((r, i) => { const [s0, p] = [].concat(r), [s, hint] = s0.split('|'), nr = num(i); return card(`${nr}${p ? pic(p, o.ps || 42) : ''}<div class="nl-p" data-dk-box data-nl-read="1" data-nl-whole="${esc(plain(s).replace(/[[\]]/g, '').replace(/_/g, ' '))}" style="flex:1 1 0;min-width:0;font-size:${o.fs || 17.5}px;line-height:${o.lh || 32}px">${gatRegel(s, { ...o, w })}</div>${hint ? teal(hint) : ''}`, { pad: '3px 12px' }); }), o.gap || 5); };
/** a running text with boxes */
const gatTekst = (s, o = {}) => { const list = [].concat(s), w = o.w || boxW(list.flatMap(inBr)); return K.card(`<div style="width:100%">${o.t ? t(o.t, 18, { teal: true }) : ''}${list.map((x) => `<div class="nl-p" data-dk-box data-nl-read="1" data-nl-whole="${esc(plain(x).replace(/[[\]]/g, '').replace(/_/g, ' '))}" style="font-size:${o.fs || 17}px;line-height:${o.lh || 34}px">${gatRegel(x, { ...o, w })}</div>`).join('')}</div>`, W, 'auto', '', 'padding:6px 15px;box-sizing:border-box;'); };
/** short items in cards of two or three columns: cells = [html] */
const vakjes = (list, f, o = {}) => { const c = o.cols || 2, w = Math.floor((W - (c - 1) * 8) / c); return grid(list.map((x, i) => card(num(i) + f(x, i), { w, pad: o.pad || '4px 11px', gap: o.gap2 || 8 })), c, o.gap || 6); };
/** word → box with the whole word: rows [given, key, pic?] */
const woordvak = (rows, o = {}) => { const w = o.w || Math.max(118, boxW(rows.map((r) => r[1]))); return vakjes(rows, ([a, k, p]) => `${p ? pic(p, 42) : ''}${a ? t(a, o.fs || 18) : ''}<span style="margin-left:auto">${X.ans(k, { w, h: 32, calc: `${o.calc || 'woord'}:${plain(a || k)}`, keyText: (o.ook && o.ook[k]) || undefined })}</span>`, o); };
/** two lists to join with a line */
function verbind(rng, pairs, o = {}) {
  const n = pairs.length, L = rng.shuffle(pairs.slice()); let R = rng.shuffle(pairs.slice()); for (let k = 0; k < 80 && R.some((x, i) => x === L[i]); k++) R = rng.shuffle(pairs.slice());
  const dot = '<span class="s1-dot" data-dk-box></span>', lw = o.lw || 300, rw = W - lw - (o.mid || 74), side = (x) => txt(x, { fs: o.fs || 16.5, lh: 21 });
  void n; return col(L.map((x, i) => { const nr = num(i), lab = X.nextLab(); pushKey(lab, `${plain(x[0])}${/[.?!]$/.test(plain(x[0])) ? "" : ":"} ${plain(x[1])}`); return `<div data-c3-item="${lab}" data-c3-key="${esc(plain(x[1]))}" data-nl-calc="${esc('verbind:' + plain(x[0]))}" style="display:flex;justify-content:space-between;align-items:stretch;flex:.1 1 auto">${card(nr + side(x[0]) + dot, { w: lw })}${card(dot + side(R[i][1]), { w: rw })}</div>`; }), o.gap || 5);
}
/** sentences in a mixed order, a number box in front */
function orde(rng, list, calc = 'orde', o = {}) { let l; for (let k = 0; k < 90; k++) { l = rng.shuffle(list.map((s, i) => [s, i])); if (l[0][1] === (PG().v + PG().sec) % list.length && l.filter((x, i) => x[1] === i).length <= 1 && !l.every((x, i) => x[1] === list.length - 1 - i)) break; } return col(l.map(([s, k], i) => { const nr = num(i); return card(nr + X.ans(String(k + 1), { w: 38, h: 31, calc: calc + ':' + plain(s) }) + txt(s, { fs: o.fs || 17 })); }), 5); }
/** a cream box of words */
const bank = (items, o = {}) => { items.forEach(say); return cream(`<div data-dk-box data-nl-read="1" class="nl-p" style="width:${W - 32}px;font-size:${o.fs || 17}px;line-height:${o.lh || 25}px">${o.head ? `<span style="color:${T.teal};font-weight:900">${esc(fix(o.head))} </span>` : ''}${items.map((s) => `<span style="white-space:nowrap">${esc(fix(s))}</span>`).join(' · ')}</div>`); };
/** a small box for the child's own number, letter or tick; with a key when given */
const hok = (key, calc, w = 40) => (key === undefined ? `<span data-lc-open="1" style="flex-shrink:0;display:inline-flex"><span class="nl-ans" data-dk-box data-nl-box="1" style="width:${w}px;height:31px"></span></span>` : X.ans(String(key), { w, h: 31, calc }));
const vinkhok = (s = 21) => `<span data-dk-box style="line-height:0;flex-shrink:0">${K.L2A.tickBox(s)}</span>`;
/** a list the child ticks after the work */
const vinkjes = (list, o = {}) => `<div data-lc-open="1" style="display:grid;grid-template-columns:repeat(${o.cols || (Math.max(...list.map((s) => wd(s, 16))) < 285 ? 2 : 1)},1fr);gap:${o.gap || '6px 18px'};width:${W}px">${list.map((s) => `<div style="display:flex;gap:9px;align-items:center">${vinkhok()}${txt(s, { fs: 16, lh: 20 })}</div>`).join('')}</div>`;
/** criteria with boxes to tick under heads */
const raster = (list, heads, o = {}) => { const cw = o.cw || 84; return `<div data-lc-open="1" style="width:${W}px;display:flex;flex-direction:column;gap:${o.gap || 4}px"><div style="display:flex;align-items:flex-end">${[''].concat(heads).map((h, i) => `<div class="nl-t"${h ? ' data-dk-box' : ''} style="width:${i ? cw : W - cw * heads.length}px;font-size:15px;line-height:18px;color:${T.teal};text-align:center;white-space:normal">${esc(fix(h))}</div>`).join('')}</div>${list.map((s) => `<div style="display:flex;align-items:center;border-top:1.5px solid ${T.grid};padding-top:${o.gap || 4}px">${txt(s, { w: W - cw * heads.length - 6, fs: o.fs || 16, lh: 20 })}${heads.map(() => `<div style="width:${cw}px;display:flex;justify-content:center">${vinkhok()}</div>`).join('')}</div>`).join('')}</div>`; };
/** heads and rows of ready cells */
const tabel = (heads, rows, ws, o = {}) => `<div style="width:${W}px;display:flex;flex-direction:column;gap:${o.gap || 5}px;flex:.1 1 auto">${heads.length ? `<div style="display:flex;gap:6px;align-items:flex-end">${heads.map((h, i) => `<div class="nl-t"${h ? ' data-dk-box data-nl-read="1"' : ''} style="width:${ws[i]}px;font-size:16px;line-height:19px;color:${T.teal};text-align:${i ? 'center' : 'left'};white-space:normal">${esc(fix(h))}</div>`).join('')}</div>` : ''}${rows.map((r) => `<div style="display:flex;gap:6px;align-items:center;border-top:1.5px solid ${T.grid};padding-top:${o.gap || 5}px;flex:.1 1 auto">${r.map((c, i) => `<div style="width:${ws[i]}px;display:flex;justify-content:${i ? 'center' : 'flex-start'};align-items:center;gap:7px">${c}</div>`).join('')}</div>`).join('')}</div>`;

/* ------------------------------------------------------------------ the page */
const note = (s) => X.note(plain(s));
const lees = (label, s) => X.readAloud(plain(label), [].concat(s).map(plain).join('\n'));
function page(def, B, args, ctx) {
  const level = args.difficulty, v = Number(ctx.seedVariant || ctx.variant || 1); X.start(level, ctx.rng, { variant: v });
  const inner = [].concat(def.fn({ level, v }, ctx.rng, B)).filter(Boolean).join(''), pg = PG(), keys = pg.keys.map((k) => k.slice()), read = pg.read.map((r) => r.text), words = [...new Set(pg.printed.map(plain))], f = (x) => fix(typeof x === 'object' ? x[level] : x);
  // the keys of one letter read as one text: no comma after a sentence with its own end mark
  pg.keys = pg.keys.reduce((l, [L, k, r]) => { const z = l[l.length - 1]; if (r && z && z[2] === r && z[0].replace(/[a-z]+\d*$/, '') === L.replace(/[a-z]+\d*$/, '')) z[1] += (/[.!?…][’”)]?$/.test(z[1]) ? ' ' : ', ') + k; else l.push([L, k, r]); return l; }, []);
  const extraPages = X.teacher(fix(def.title), f(def.aim), f(def.hint));
  const root = `<div class="dk-root" data-ws-content data-dk="c3-nl1-g5-${def.mode}" data-lc-band="${def.band || 'G3'}" data-nl-stage="20" lang="nl" style="display:flex;flex-direction:column;justify-content:space-between;gap:${def.gap || 10}px;width:${W}px;min-height:${def.minH || 722}px"><style>${X.CSS}${CSS}</style>${inner}</div>`;
  return { bodyHtml: root, extraPages, meta: { mode: (def.band === 'K' ? 'nl-k-' : 'nl-g5-') + def.mode, level, variant: v, keys, read, words } };
}
/** a new type of this batch; n = its strings (nl-lit-3-strings is in i18n/) */
const makeType = (def, d) => ({ id: d.id, slug: d.slug, gradeBand: 'G3', assetClass: 'worksheet', exerciseType: d.exerciseType, themeAxis: { applicable: false }, onlyLocales: ['nl'], difficulty: { 1: {}, 2: {}, 3: {} }, i18n: d.i18n, skillSentence: d.skillSentence, build: (args, ctx) => page(def, d.B, args, ctx), verify: X.verifyAll, levelSetWords: X.levelSetWords });

/** a bank without the rows whose words already stand in the title or the rule box of the page */
const zonder = (o, re, keep = []) => Object.fromEntries(Object.entries(o).map(([k, l]) => [k, Array.isArray(l) && !keep.includes(k) ? l.filter((x) => !re.test(JSON.stringify(x))) : l]));
/** the rows of a pool whose words (f) do not stand in another task of the same sheet */
const vrij = (pool, weg, f = (x) => x[0]) => { const s = new Set(weg.flat()); return pool.filter((x) => ![].concat(f(x)).some((w) => s.has(w))); };
const inHaak = (s) => [...s.matchAll(/\[([^\]]+)\]/g)].map((m) => m[1]);
module.exports = { vrij, inHaak, zonder, X, P, K, W, H2, T, NB, esc, CSS, PG, deal, dealKinds, nth, at, up, mix, gro, col, row, sec, card, cream, grid, half, fix, rich, plain, say, txt, t, teal, num, regel, blok, flow, tekst, vers, pic, names, lijnen, begin, geschreven, pushKey, vraag, maak, veld, velden, teken, kolommen,
  kies, kiesLos, zinkeus, soort, zoek, gat, gatTekst, vakjes, woordvak, verbind, orde, bank, hok, vinkhok, vinkjes, raster, tabel, plaats, note, lees, page, makeType, verify: X.verifyAll, levelSetWords: X.levelSetWords, hash: X.hash };
