/**
 * _da-math-23-kit.js: the page kit of batch da-math-23 (Daily Teaching System, Danish matematik, 2. and 3. klasse with the thinking pages, 2026-12-28).
 * Modelled on _fi-math-2-kit.js. Every word of a page stands in its page file (_da-math-23-*.js); drawings in _da-math-23-art.js.
 *
 * What the gate reads (qa/verify-da-math-23.js):
 *   data-dn-line   a printed calculation; with the keys filled in the line must be true (numbers, fractions, money, units)
 *   data-dn-key    what belongs in a box; data-dn-free = the child's own answer or a help box, no key
 *   data-dn-why    a true line that proves the key of a box or the right option of a question
 *   data-dn-item   a closed question; its options carry data-dn-opt and data-dn-right="1|0"
 *   data-dn-fact   what a drawing shows, as JSON: the gate works the key out again from it
 * The key on the teacher's page is collected from the same calls that print the boxes, so it can never differ from the page.
 */
'use strict';
const T = require('../../../primitives/_tokens.js').color, C = require('../../../primitives/_tokens.js').codeColors;
const { makeRng } = require('../../../lib/rng.js');
const W = 675, NB = '\u00a0';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const LANG = { teacher: 'Til læreren: ', how: 'Sådan gør I', say: 'Læs højt', key: 'Facit', know: 'Godt at vide' };
/** a calculation and a number with its unit never break at the end of a line; 1000 is written 1.000 */
const UNIT = 'kr\\.|kroner|krone|øre|km|dm|cm|mm|m|kg|g|dl|cl|ml|l|°C|grader|grad|felter|felt|timer|time|minutter|minut|sekunder|gange|hundreder|tiere|enere|tier|ener|tiendedele|dele|figurer|kilo|liter|meter|centimeter|pinde|terninger';
const tie = (s) => String(s).replace(/(\d|…|\?|\)|kr\.|øre|°C|[mlg]) ([+−·:=≈<>]) (?=[\d…?(−])/g, `$1${NB}$2${NB}`).replace(/(^|[^\d,.])(\d{4,6})(?![\d])/g, (m, a, n) => a + nf(n))
  .replace(new RegExp(`(\\d) (?=(?:${UNIT})(?![a-zæøåA-ZÆØÅ]))`, 'g'), `$1${NB}`).replace(/\b([Kk]l\.) (?=\d)/g, `$1${NB}`).replace(/(\d) kr\. (?=\d)/g, `$1${NB}kr. `).replace(/\b(FIGUR|[Ff]igur|[Bb]us|[Ss]ide) (?=\d)/g, `$1${NB}`).replace(/(\d)-(?=tabel)/g, '$1\u2011');
/** 12345 → 12.345, 3.5 → 3,5 */
const nf = (n) => { const [a, b] = String(n).replace('-', '−').split('.'); return a.replace(/\B(?=(\d{3})+(?!\d))/g, a.replace(/\D/g, '').length > 3 ? '.' : '') + (b ? ',' + b : ''); };
/** øre → 3,50 */
const eu = (c) => `${nf(Math.floor(c / 100))},${String(c % 100).padStart(2, '0')}`;

/* ------------------------------------------------------------------ the page that is being built */
let P = null;
const start = (level, ctx, mode) => { P = { level, v: Math.max(1, Number(ctx.seedVariant || ctx.variant || 1)), rng: ctx.rng, mode, part: 0, lab: '', keys: [], printed: [], depth: 0, log: [], ennen: [] }; return P; };
const page = () => P;
const note = (text) => { P.keys.push([P.part, P.lab, tie(text)]); };

const CSS = `.dn{font-family:'Nunito',sans-serif;color:${T.ink};width:${W}px;flex:1 1 auto;display:flex;flex-direction:column;justify-content:space-between;gap:13px;box-sizing:border-box;padding-bottom:8px}
.dn-t{font-weight:700;font-size:18px;line-height:24px}
.dn-h{display:flex;align-items:center;gap:9px;font-weight:800;font-size:18px;line-height:23px}
.dn-n{width:28px;height:28px;border-radius:50%;background:${T.teal};color:#FFFFFF;font-family:'Baloo 2',cursive;font-weight:700;font-size:18px;line-height:28px;text-align:center;flex-shrink:0}
.dn-l{font-family:'Baloo 2',cursive;font-weight:700;font-size:19px;line-height:24px;color:${T.teal};min-width:24px;flex-shrink:0}
.dn-c{box-sizing:border-box;background:#FFFFFF;border:2px solid ${T.grid};border-radius:12px;padding:9px 12px;display:flex;align-items:center;gap:10px}
.dn-b{box-sizing:border-box;display:inline-block;border:2px solid ${T.ink};border-radius:7px;background:#FFFFFF;vertical-align:middle;flex-shrink:0}
.dn-h>span:last-child{text-wrap:balance}
.dn-c[style*="space-between"]>.dn-l+.dn-t{flex:1 1 auto}
.dn-s{display:flex;flex-direction:column;gap:9px;flex:1 1 auto}
.dn-s>:last-child{flex:1 1 auto}
.dn-s>.dn-v>.dn-c{flex:1 1 auto}
.dn-nat,.dn-nat .dn-s,.dn-nat .dn-s>:last-child{flex:0 0 auto}
.dn-w{border-bottom:2px solid ${T.inkSoft};height:36px;font-weight:700;font-size:18px;line-height:34px;color:${T.ink}}
.dn-r{box-sizing:border-box;background:${T.cream};border:2px solid ${T.creamDeep};border-radius:12px;padding:9px 14px;font-weight:700;font-size:18px;line-height:25px}
.dn-o{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;border:2px solid ${T.grid};border-radius:18px;background:#FFFFFF;padding:4px 9px;font-weight:700;line-height:23px;text-align:center}
.dn-f{display:inline-flex;flex-direction:column;align-items:center;gap:3px;vertical-align:middle;line-height:20px}
.dn-f>i{display:block;height:2.4px;align-self:stretch;min-width:20px;background:${T.ink}}
.dn table{border-collapse:collapse;background:#FFFFFF}
.dn td,.dn th{border:2px solid ${T.ink};padding:4px 8px;font-weight:700;font-size:17px;line-height:22px;text-align:center}
.dn th{background:${T.tealSoft};font-weight:800}`;

/* ------------------------------------------------------------------ parts */
/** a numbered part of the page; f() gives its content */
const part = (title, f) => { P.part++; P.lab = ''; P.printed.push(title || ''); const n = P.part, inner = f(); P.lab = ''; return `<div class="dn-s" data-dn-part="${n}"><div class="dn-h"><span class="dn-n">${n}</span><span data-dn-box style="max-width:${W - 40}px">${esc(tie(title))}</span></div>${inner}</div>`; };
const abc = (i) => 'abcdefghijklmnop'[i] + ')';
/** the letter of row i; everything printed after it belongs to it on the key */
const lab = (i) => { P.lab = abc(i); return `<span class="dn-l" data-dn-lab="${abc(i)}">${abc(i)}</span>`; };
const card = (html, o = {}) => `<div class="dn-c" data-dn-box style="${o.w ? `width:${o.w}px;` : ''}${o.h ? `min-height:${o.h}px;` : ''}${o.st || ''}">${[].concat(html).filter(Boolean).join('')}</div>`;
const cols = (list, n, gap = 9) => `<div style="display:grid;grid-template-columns:repeat(${n},minmax(0,1fr));gap:${gap}px;width:${W}px">${list.join('')}</div>`;
const col = (list, gap = 6, st = '') => `<div class="dn-v" style="display:flex;flex-direction:column;gap:${gap}px;${st}">${[].concat(list).filter(Boolean).join('')}</div>`;
const row = (list, gap = 10, st = '') => `<div style="display:flex;align-items:center;gap:${gap}px;${st}">${[].concat(list).filter(Boolean).join('')}</div>`;
const text = (s, o = {}) => { P.printed.push(s); return `<div class="dn-t" data-dn-box style="${o.w ? `width:${o.w}px;` : ''}${o.fs ? `font-size:${o.fs}px;line-height:${Math.round(o.fs * 1.33)}px;` : ''}${o.st || ''}">${esc(tie(s)).replace(/\n/g, '<br>')}</div>`; };
const read = (s, o = {}) => { P.printed.push(s); return `<div class="dn-r" data-dn-box style="width:${o.w || W}px;${o.st || ''}">${esc(tie(s)).replace(/\n/g, '<br>')}</div>`; };
const mid = (html, st = '') => `<div style="display:flex;justify-content:center;align-items:center;${st}">${html}</div>`;
const SIGN = /^[+−·:<>=]$/;
/** an answer box; key null = the child's own answer or a help box; why = a line that proves the key */
const box = (key, o = {}) => `<span class="dn-b" data-dn-box ${key === null ? 'data-dn-free="1"' : `data-dn-key="${esc(key)}"`}${o.why ? ` data-dn-why="${esc(o.why)}"` : ''} style="width:${o.w || (SIGN.test(key || '') ? 34 : Math.max(46, 24 + String(key === null ? '' : key).length * 12))}px;height:${o.h || 36}px${o.round || SIGN.test(key || '') ? ';border-radius:50%' : ''}${o.st || ''}"></span>`;
const bits = (s, o) => s.split(/(\[[^\]]*\])/).filter((b) => b.trim()).map((b) => { const m = /^\[(.*)\]$/.exec(b); return m ? box(m[1], SIGN.test(m[1]) ? { h: 34 } : { w: o.w, h: o.h }) : `<span>${esc(tie(b.trim())).replace(/ /g, NB)}</span>`; }).join('');
/** a line with boxes in square brackets: '34 + 34 = [68]'; {3/10} = a fraction one over the other, {[3]/[10]} with boxes.
 *  With the keys filled in the line is true (the gate reckons it out); plain = no calculation, then why proves the key */
function eq(s, o = {}) {
  const bare = s.replace(/[[\]{}]/g, '');
  P.printed.push(s.replace(/\[[^\]]*\]/g, '…').replace(/[{}]/g, '')); if (!o.nokey) note(o.key || bare);
  const fs = o.fs || 21;
  return `<span ${o.plain ? 'data-dn-plain' : 'data-dn-line'}="${esc(bare)}"${o.why ? ` data-dn-why="${esc(o.why)}"` : ''} data-dn-box style="display:inline-flex;align-items:center;gap:${o.gap || 5}px;white-space:pre;font-weight:700;font-size:${fs}px;line-height:${fs + 6}px;flex-shrink:0">${s.split(/(\{[^}]*\})/).filter((b) => b.trim()).map((b) => {
    const m = /^\{(.*)\/(.*)\}$/.exec(b); return m ? `<span class="dn-f"><span>${bits(m[1], { w: o.fw || 40, h: o.fh || 30 })}</span><i></i><span>${bits(m[2], { w: o.fw || 40, h: o.fh || 30 })}</span></span>` : bits(b, o);
  }).join('')}</span>`;
}
/** options to circle; right = the text of the right one; the options are printed in the order given; why / fact prove it */
function choice(opts, right, o = {}) {
  if (opts.filter((x) => x === right).length !== 1 || new Set(opts).size !== opts.length) throw new Error('da-math-23: options ' + JSON.stringify(opts) + ' / ' + right);
  P.printed.push(...opts); if (!o.nokey) note(o.key || right);
  return `<div data-dn-item="${esc(o.id || 'q')}"${o.why ? ` data-dn-why="${esc(o.why)}"` : ''}${o.fact ? ` data-dn-fact="${esc(JSON.stringify(o.fact))}"` : ''} style="display:flex;flex-shrink:0;max-width:100%;${o.stack ? 'flex-direction:column;gap:6px;align-items:flex-start' : `flex-wrap:wrap;gap:6px ${o.gap || 10}px`}">${opts.map((x) => `<span class="dn-o" data-dn-opt="${esc(x)}" data-dn-right="${x === right ? 1 : 0}" data-dn-box style="font-size:${o.fs || 18}px;${o.w ? `width:${o.w}px;padding:4px 6px;` : ''}">${o.pic ? o.pic(x) : `<span>${esc(tie(x))}</span>`}</span>`).join('')}</div>`;
}
/** lines to write on; what = what a good answer says (for the teacher) */
const lines = (n, starter, what, w = W) => { P.printed.push(starter || ''); if (what) note(what); return `<div data-dn-write="${n}" style="width:${w}px;display:flex;flex-direction:column;gap:2px">${Array.from({ length: n }, (_, i) => `<div class="dn-w">${i === 0 && starter ? esc(tie(starter)) : ''}</div>`).join('')}</div>`; };
/** « Svar: [ ] børn » */
const vast = (key, unit, why, o = {}) => { note(o.key || `${key}${unit ? ' ' + unit : ''}`); P.printed.push(unit || ''); return row([o.bare ? '' : text(o.lead || 'Svar:'), box(String(key), { why, w: o.w || Math.max(60, 26 + String(key).length * 12) }), unit ? text(unit) : ''], 7); };
/** squared paper (5 mm) to reckon or draw on; no key */
const grid = (wCells, hCells, inner = '', attr = '') => { const s = 96 / 25.4 * 5, w = wCells * s, h = hCells * s; let b = ''; for (let i = 0; i <= wCells; i++) b += `<line x1="${(1 + i * s).toFixed(1)}" y1="1" x2="${(1 + i * s).toFixed(1)}" y2="${(1 + h).toFixed(1)}" stroke="#BFD3DA" stroke-width="1"/>`; for (let i = 0; i <= hCells; i++) b += `<line x1="1" y1="${(1 + i * s).toFixed(1)}" x2="${(1 + w).toFixed(1)}" y2="${(1 + i * s).toFixed(1)}" stroke="#BFD3DA" stroke-width="1"/>`; return svg(Math.ceil(w + 2), Math.ceil(h + 2), b + inner, { attr: ` data-lcs-prim="sk-art" data-dn-grid="1"${attr}` }); };
const svg = (w, h, inner, o = {}) => `<svg xmlns="http://www.w3.org/2000/svg" width="${o.px || w}" height="${o.py || (o.px ? Math.round(o.px * h / w) : h)}" viewBox="0 0 ${w} ${h}" data-dn-box style="display:block;flex-shrink:0"${o.attr || ''}>${inner}</svg>`;
const tx = (x, y, s, fs, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a || 'middle'}" font-family="${o.f || 'Nunito'}" font-weight="${o.b || 800}" font-size="${fs}" fill="${o.c || T.ink}">${esc(s)}</text>`;
const fact = (o) => ` data-dn-fact="${esc(JSON.stringify(o))}"`;
/** a drawing with what it shows */
const shows = (html, o, st = '') => `<div data-dn-box style="flex-shrink:0;${st}"${fact(o)}>${html}</div>`;
const src = (p) => { const i = p.indexOf('/'); return require('../../../image-cache/resolve.js').fileUri(p.slice(0, i), p.slice(i + 1)); };
const pic = (p, s = 56) => `<img src="${src(p)}" width="${s}" height="${s}" style="object-fit:contain;flex-shrink:0;display:block" alt="">`;
/** a table: rows of cells (html or text); head = the first row, side = the first column are headings */
const taulu = (rows, o = {}) => { rows.flat().forEach((c) => { if (!/^</.test(String(c))) P.printed.push(String(c)); }); return `<table data-dn-box${o.fact ? fact(o.fact) : ''} style="${o.w ? `width:${o.w}px;` : ''}">${rows.map((r, i) => `<tr>${r.map((c, j) => { const h = (o.head !== false && i === 0) || (o.side && j === 0); return `<${h ? 'th' : 'td'} style="${o.h ? `height:${o.h}px;` : ''}${o.cw ? `width:${o.cw[j]}px;` : ''}${o.fs ? `font-size:${o.fs}px;` : ''}">${/^</.test(String(c)) ? c : esc(tie(String(c)))}</${h ? 'th' : 'td'}>`; }).join('')}</tr>`).join('')}</table>`; };

/* ------------------------------------------------------------------ under hinanden (en opstilling blandt flere) */
/** a op b one below the other: sign at the left of the lower number, line, the result in boxes (s given) or printed (o.shown)
 *  mem = a row of small help boxes for the mente above; o.memo = printed memory digits { column from the right: text }
 *  hole = { a, b, s: [places from the right] }: these digits are the boxes and everything else is printed */
function pysty(a, op, b, s, o = {}) {
  a = String(a); b = String(b); s = String(s); const w = o.w || 34, h = o.h || 36, L = Math.max(a.length, b.length, s.length), cell = (c, hh, fs) => c === ',' ? `<span style="width:11px;height:${hh}px;line-height:${hh}px;text-align:center;font-size:${fs}px">,</span>` : `<span style="width:${w}px;height:${hh}px;line-height:${hh}px;text-align:center;font-size:${fs}px">${c === ' ' ? '' : c}</span>`;
  const sg = (c) => `<span style="width:28px;height:30px;line-height:30px;text-align:center;font-size:${c === '·' ? 40 : 24}px">${c}</span>`, R = (z, inner) => `<div style="display:flex;align-items:center">${sg(z)}${inner}</div>`, pad = (x) => x.padStart(L, ' ').split('');
  if (!o.nokey && !o.shown) note(op === '·' ? `${b.trim()} · ${a} = ${s}` : `${a} ${op} ${b.trim()} = ${s}`); if (!o.hole) P.printed.push(a, b); if (o.shown) P.printed.push(o.shown);
  const hol = (x, k) => pad(x).map((c, i) => ((o.hole[k] || []).includes(L - 1 - i) ? box(c, { w: w - 4, h: 30, st: ';margin:0 2px' }) : cell(c, 30, 24))).join(''), num = (x, k) => (o.hole ? hol(x, k) : pad(x).map((c) => cell(c, 30, 24)).join(''));
  const res = o.hole ? hol(s, 's') : o.shown ? pad(String(o.shown)).map((c) => cell(c, h, 24)).join('') : pad(s).map((c) => c === ',' ? cell(',', h, 24) : c === ' ' ? cell(' ', h, 24) : box(c, { w: w - 4, h: h - 2, st: ';margin:0 2px' })).join('');
  const comma = pad(s).map((c) => c === ',');
  const mem = o.mem ? R('', pad(s).map((c, i) => comma[i] ? '<span style="width:11px"></span>' : i >= L - 1 || i < L - Math.max(a.length, b.length) ? `<span style="width:${w}px"></span>` : box(null, { w: w - 12, h: 22, st: ';margin:0 6px 3px;border-style:dashed;border-width:1.6px' })).join('')) : o.memo ? R('', pad(' ').map((c, i) => cell(o.memo[L - 1 - i] || ' ', 20, 15)).join('')) : '';
  return `<div data-dn-box data-dn-pysty="${esc(JSON.stringify({ a, op, b: b.trim(), s: String(o.shown || s), ok: !o.shown || String(o.shown) === s, ...(b !== b.trim() ? { vino: 1 } : {}), ...(o.hole ? { hole: o.hole } : {}) }))}" style="display:inline-block;font-weight:700;flex-shrink:0">${mem}${R('', num(a, 'a'))}${R(esc(op), num(b, 'b'))}<div style="height:2.6px;background:${T.ink};margin:3px 0 4px 6px"></div>${R('', res)}</div>`;
}

/* ------------------------------------------------------------------ people */
const NAVNE = ['Alma', 'Noah', 'Freja', 'Yusuf', 'Ida', 'William', 'Aya', 'Malthe', 'Ella', 'Oscar', 'Fatima', 'Storm', 'Sofie', 'Amir', 'Agnes', 'Mikkel', 'Zara', 'Asger'];
/** child i of this copy: { n, g } = Alma, Almas */
const nimi = (i) => { const n = NAVNE[(P.v * 3 + i + P.level * 2 + makeRng(P.mode).int(0, 17)) % NAVNE.length]; return { n, g: /s$/.test(n) ? n + '’' : n + 's' }; };

/* ------------------------------------------------------------------ choosing */
const ri = (a, b) => P.rng.int(a, b), pick = (l) => l[P.rng.int(0, l.length - 1)], shuffle = (l) => P.rng.shuffle(l);
/** n different things of f(); key says what must differ. What the copies before this one took in the same place is taken again only
 *  when little else is left: first a thing none of whose keys was taken is looked for, then one that is not wholly the same */
function many(n, f, key = JSON.stringify) {
  const out = [], seen = new Set(), at = P.depth ? -1 : P.log.push([]) - 1, E = at < 0 ? null : P.ennen[at], J = JSON.stringify; let a = 0, b = 0; P.depth++;
  try {
    for (let i = 0; i < 30000 && out.length < n; i++) {
      const x = f(out.length); if (x === null || x === undefined) continue; const k = [].concat(key(x)); if (k.some((q) => seen.has(q))) continue;
      if (E && n > 1 && a < 60 && k.some((q) => E.k.has(q))) { a++; continue; }
      if (E && b < 60 && E.v.has(J(x))) { b++; continue; }
      a = b = 0; k.forEach((q) => seen.add(q)); out.push(x); if (at >= 0) P.log[at].push([k, J(x)]);
    }
  } finally { P.depth--; }
  if (out.length < n) throw new Error('da-math-23: no draw in ' + P.mode); return out;
}
/** k of a list for this copy: five copies in a row share as little as the length of the list allows */
function deal(list, k, salt) {
  const L = makeRng(`dn|${P.mode}|${salt}`).shuffle(list), n = L.length, all = L.map((_, i) => i), took = []; if (n < k) throw new Error('da-math-23: list too short: ' + salt);
  // a short list comes round again within five copies: then the copy takes another choice, the one that shares least with the copies before it
  for (let w = P.v - (P.v - 1) % 5; w <= P.v; w++) {
    const at = ((P.level * 5 + w - 1) * k) % n, shared = (I) => Math.max(0, ...took.map((t) => I.filter((x) => t.includes(x)).length)); let I = all.slice(0, k).map((i) => (at + i) % n);
    if (n > k && shared(I) === k) { const r = makeRng(`dn|${P.mode}|${salt}|${w}|${P.level}`); for (let t = 0; t < 60; t++) { const J = r.shuffle(all).slice(0, k); if (shared(J) < shared(I)) I = J; } }
    took.push(I);
  }
  return took[took.length - 1].map((i) => L[i]);
}
/** what copy 1, 2, 3, 4, 5 gets, written down (then from the start again) */
const kopio = (L) => L[(P.v - 1) % L.length];
/** one of a list for this copy: five copies in a row take five different ones */
const yksi = (L, salt) => deal(L, 1, salt)[0];
/** the place of the right answer in row i of this copy: evenly over all copies, not the same on neighbouring copies */
const spot = (i, k, salt = '') => { const L = makeRng(`dn|${P.mode}|${P.level}|${salt}|${i}`).shuffle(Array.from({ length: k }, (_, x) => x)); return L[(P.v - 1) % k]; };
/** yes / no for row i of n: over the copies half of each, never all the same on a page */
const joo = (i, n, salt = '') => { const g = Math.floor((P.v - 1) / 2), r = makeRng(`dn|${P.mode}|${P.level}|joo${salt}|${g}`), k = n < 2 ? 1 : Math.max(1, Math.min(n - 1, Math.floor(n / 2))), L = r.shuffle(Array.from({ length: n }, (_, x) => x < k)); return n < 2 ? (P.v + P.level + salt.length) % 2 === 0 : P.v % 2 ? L[i] : !L[i]; };
/** things to put in order: printed so that at most one stands at its own place */
const sekoita = (L, v = (x) => x) => { const S = L.slice().sort((a, b) => v(a) - v(b)); for (;;) { const M = shuffle(L); if (M.filter((x, i) => x === S[i]).length <= 1) return M; } };
const seat = (right, wrong, at) => { const a = wrong.slice(); a.splice(at, 0, right); return a; };
/** the list with the first thing that fits pick(x) put in front */
const foran = (L, fit) => { const i = L.findIndex(fit); return i < 1 ? L : [L[i], ...L.slice(0, i), ...L.slice(i + 1)]; };
/** the numbers on the page and in its key: an example for the class takes other ones */
const paa = () => new Set((P.printed.join(' ') + ' ' + P.keys.map((k) => k[2]).join(' ')).match(/\d+/g).map(Number));

/* ------------------------------------------------------------------ the page and the page of the teacher */
/** what a part asks, whatever the order: its numbers, boxes and drawings; a part without numbers: its words */
const sisalto = (h) => {
  const s = String(h).replace(/<style>.*?<\/style>/gs, '').replace(/<div class="dn-h">.*?<\/div>/s, ''), at = [...s.matchAll(/ data-dn-(?:key|opt|fact)="([^"]*)"/g)].map((m) => m[1]).join(' '), t = at + ' ' + s.replace(/<[^>]*>/g, ' ').replace(new RegExp(NB, 'g'), '');
  const num = t.match(/\d+(?:,\d+)?/g) || []; return num.length > 2 ? num.sort().join(' ') : t.replace(/\s+/g, ' ').split(/(?<=[.?!]) /).map((x) => x.trim()).sort().join('|');
};
const TEHTY = new Map();
/** the parts of copy w of this page and what its draws took (the same draw as when the copy itself is built) */
function osatOf(def, level, w, base) { const k = [def.mode, level, w, base].join('|'); if (!TEHTY.has(k)) { if (TEHTY.size > 4000) TEHTY.clear(); TEHTY.set(k, (({ osat, p }) => ({ osat, log: p.log }))(draw(def, level, { rng: makeRng(w > 1 ? `${base}|v${w}` : base), seedVariant: w }))); } return TEHTY.get(k); }
function draw(def, level, ctx) {
  const v = start(level, ctx, def.mode).v, base = String((ctx.rng && ctx.rng.seed) || '').replace(/\|v\d+$/, ''), before = [], ennen = []; let best = null;
  const alku = () => { start(level, ctx, def.mode); P.ennen = ennen; };
  if (base) for (let w = v - (v - 1) % 5; w < v; w++) { const o = osatOf(def, level, w, base); before.push(...o.osat); o.log.forEach((L, i) => { const e = ennen[i] || (ennen[i] = { k: new Set(), v: new Set() }); L.forEach(([k, x]) => { k.forEach((q) => e.k.add(q)); e.v.add(x); }); }); }
  // a copy whose part asks the same as that part of a copy before it is drawn again from where the seed stands
  for (let n = 0, i = 0; n < 12; n++) {
    let out; alku();
    // some chains of conditions leave no draw for a few seeds in a hundred: also drawn again
    while (!out) try { out = def.fn(level, P.v); } catch (e) { if (i++ > 30 || !/no draw/.test(e.message)) throw e; alku(); }
    const osat = out.html.map(sisalto), same = osat.filter((x) => before.includes(x)).length;
    if (!best || same < best.same) best = { out, p: P, osat, same };
    if (!best.same) break;
  }
  P = best.p; return best;
}
/** def = { mode, title, how, know?, say?, fn(level, v) => { html: [parts], say?, know?, how? } } */
function build(def, args, ctx) {
  const level = Number(args.difficulty) || 2, out = draw(def, level, ctx).out;
  const by = (x) => { const y = x && typeof x === 'object' && !Array.isArray(x) ? x[level] : x; return typeof y === 'function' ? y() : y; }, p = P;
  const groups = [];
  for (const [n, l, t] of p.keys) { let g = groups.find((x) => x[0] === n && x[1] === l); if (!g) groups.push((g = [n, l, []])); g[2].push(t); }
  const perPart = new Map(); for (const [n, l, t] of groups) { if (!perPart.has(n)) perPart.set(n, []); perPart.get(n).push((l ? l + NB : '') + t.map((x) => x.replace(/(?<!\b(?:kr|sek|min|kl))\.$/, '')).join('; ').replace(/([?!]); /g, '$1 ').replace(/(^|; |\u00a0)(ja|nej); \2: /g, '$1$2: ')); }
  const key = [...perPart].map(([n, L]) => `${p.part > 1 ? n + '. ' : ''}${L.join('   ')}`).join('\n');
  const blocks = [[LANG.how, by(out.how || def.how)], [LANG.say, out.say && [].concat(out.say).join('\n')], [LANG.key, key], [LANG.know, by(out.know || def.know)]].filter((x) => x[1]);
  const body = blocks.map(([h, t]) => `<div data-dn-teacher="${esc(h)}" style="display:flex;flex-direction:column;gap:2px"><div data-dn-box style="font-family:'Baloo 2',cursive;font-weight:700;font-size:18px;line-height:24px;color:${T.teal}">${esc(h)}</div><div data-dn-box style="font-family:'Nunito',sans-serif;font-weight:600;font-size:16px;line-height:24px;white-space:pre-line">${esc(tie(t))}</div></div>`).join('');
  return {
    bodyHtml: `<style>${CSS}</style><div class="dn" data-ws-content data-dn="${def.mode}" data-dn-level="${level}" lang="da">${out.html.join('')}</div>`,
    extraPages: [{ title: LANG.teacher + def.title.replace(/ /g, NB).replace(def.title.length > 48 ? /([:?,])\u00a0/g : /([:?])\u00a0/g, '$1 '), bodyHtml: `<div data-dn-teacherpage="1" style="width:${W}px;padding-top:10px;display:flex;flex-direction:column;gap:13px">${body}</div>` }],
    meta: { mode: 'dn-' + def.mode, level, key, words: [...new Set(p.printed.filter(Boolean))] },
  };
}

/* ------------------------------------------------------------------ the check of a rendered page */
function inPage() {
  const f = [], R = document.querySelector('[data-dn]'); if (!R) return ['no da-math-23 root'];
  const rect = (e) => e.getBoundingClientRect(), root = rect(R);
  const kids = [...R.children].filter((e) => e.tagName !== 'STYLE'); R.classList.add('dn-nat'); const used = kids.reduce((a, e) => a + rect(e).height, 0) + (kids.length - 1) * 13; R.classList.remove('dn-nat');
  const last = Math.max(...kids.map((e) => rect(e).bottom)), foot = document.querySelector('.ws-foot');
  if (foot && last > rect(foot).top - 2) f.push(`the page runs into its footer (${Math.round(last - rect(foot).top + 2)} px)`);
  if (used < 560) f.push(`the page fills only ${Math.round(used)} px`);
  const name = (e) => (e.textContent || e.tagName).slice(0, 40);
  R.querySelectorAll('[data-dn-box]').forEach((e) => { const b = rect(e); if (b.right > root.right + 1.5 || b.left < root.left - 1.5) f.push('runs out of the page: ' + name(e)); if (e.scrollWidth > e.clientWidth + 2 && e.clientWidth && e.tagName !== 'svg') f.push('text wider than its box: ' + name(e)); });
  R.querySelectorAll('.dn-c').forEach((c) => { const b = rect(c); c.querySelectorAll('*').forEach((e) => { if (e.closest('svg') && e.tagName !== 'svg') return; const q = rect(e); if (q.width && (q.right > b.right + 1 || q.left < b.left - 1 || q.bottom > b.bottom + 1 || q.top < b.top - 1)) f.push('leaves its card: ' + name(e)); }); });
  R.querySelectorAll('svg').forEach((s) => { const b = rect(s); s.querySelectorAll('text').forEach((t) => { const q = rect(t); if (q.left < b.left - 1 || q.right > b.right + 1 || q.top < b.top - 3 || q.bottom > b.bottom + 3) f.push('a label cut at the edge of its drawing: ' + t.textContent); }); });
  const eqs = [...R.querySelectorAll('[data-dn-line],[data-dn-plain],[data-dn-opt],[data-dn-pysty],.dn-t')].map((e) => [e, rect(e)]).filter((x) => x[1].width);
  eqs.forEach(([e, a], i) => eqs.slice(i + 1).forEach(([g, b]) => { if (!e.contains(g) && a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1) f.push('two things lie over each other: ' + name(e) + ' / ' + name(g)); }));
  document.querySelectorAll('[data-dn-teacherpage]').forEach((t) => { const pg = t.closest('.ws-page'), ft = pg && pg.querySelector('.ws-foot'); if (ft && rect(t).bottom > rect(ft).top - 2) f.push('the teacher page is too long'); });
  if (/undefined|NaN|\[object/.test(document.body.innerText + R.innerHTML)) f.push('a hole in the text');
  return [...new Set(f)];
}
const verify = (p) => p.evaluate(inPage);
const levelSetWords = (meta) => (meta && meta.words) || [];
/** o + def → a type module printed in Danish only */
const makeType = (o, def) => ({
  id: o.id, slug: o.slug, gradeBand: o.gradeBand, assetClass: 'worksheet', exerciseType: o.exerciseType, themeAxis: { applicable: false }, onlyLocales: ['da'], difficulty: { 1: {}, 2: {}, 3: {} }, i18n: o.i18n, skillSentence: o.skillSentence, ageRangeByLocale: { da: o.age },
  build(args, ctx) { if (String(args.locale || 'en').slice(0, 2) !== 'da') throw new Error(`${o.id}: printed in da only (no ${args.locale} page yet)`); return build(def, args, ctx); }, levelSetWords, verify,
});
/** the class and the goal sentence of an entry */
const chain = (age, goal) => (spec) => ({ ageRangeByLocale: { ...(spec.ageRangeByLocale || {}), da: age }, skillSentence: { ...(spec.skillSentence || {}), da: { full: goal, short: goal } } });
const entry = (def, age, goal) => ({ build: (args, ctx) => build(def, args, ctx), verify, levelSetWords, chain: chain(age, goal) });
module.exports = { T, C, W, NB, esc, tie, nf, eu, page, note, part, lab, abc, card, cols, col, row, text, read, mid, box, eq, choice, lines, vast, grid, svg, tx, fact, shows, pic, src, taulu, pysty, nimi, ri, pick, shuffle, many, deal, kopio, sisalto, spot, joo, yksi, sekoita, seat, foran, paa, build, verify, levelSetWords, makeType, chain, entry, makeRng };
