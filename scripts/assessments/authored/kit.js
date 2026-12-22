'use strict';
/**
 * AUTHORED CARDS (fr-math-checks fix round, 2026-12-22). A check takes its cards out of the worksheets' own pages by chance of
 * a seed. Where a review asks for exact numbers (an addition AND a subtraction in each form, the bigger fraction once on
 * the left and once on the right, forms A and B that are equally hard), a language may write the cards of a part itself:
 * authored/<loc>.js. A language without that file is built as before, to the byte.
 *
 *   partOf(parts, checkId, unitId, lessonKey, type)   → the part, null, or 'skip' (the lesson's part takes another type)
 *   a part   { type?, cols, instr, A: [card, …], B: [card, …] }            the cards of the two forms, in their order
 *        or  { type?, instr?, seeds?, pickA: ['regex', …], pickB: […] }     cards of the type's own pool, named by
 *                                                                          "text → answer" (the first card that matches)
 *   a card   (ctx) => html      ctx.key: the answer key is drawn; ctx.box(answer): a box to write in, as wide as the
 *                               widest answer of the part in both forms (a box never tells how long the answer is)
 *   pseudoType(part, form, typeId)   a worksheet type whose page is these cards, for lib/cut-cards.js
 *
 * The cards draw their numbers themselves: every answer is computed or checked by assertEqual/calc before it is printed.
 */
const path = require('path');
const WG = path.join(__dirname, '..', '..', 'worksheet-gen');
const KIT = require(path.join(WG, 'types', '_shared', 'de-check-kit.js'));
const { solidSvg } = require(path.join(WG, 'types', '_shared', 'solids-k.js'));
const INK = '#3A3530', TEAL = '#146B5E', LIGHT = '#A5CCC1', KEY = '#C9552E', LINE = '#C8BFAE';
const NB = '\u00a0', esc = KIT.esc;
const die = (m) => { throw new Error('authored: ' + m); };

// ------------------------------------------------------------------------------------------------- numbers
/** 1 000 with its space; the two-letter minus sign is a real minus */
const num = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, NB);
const plain = (s) => String(s).replace(/[\u00a0\s]/g, '').replace(/−/g, '-').replace(/×/g, '*').replace(/÷|(?<=\d):(?=\d)/g, '/');   // (nl: a division is written with a colon)
/** "35 + 20 = 40 + 15": both sides are computed; only digits and + − × ÷ */
function trueEq(s) {
  const sides = plain(s).split('=');
  if (sides.length < 2 || sides.some((x) => !/^[\d+*/().-]+$/.test(x))) die('not an equation: ' + s);
  const v = sides.map((x) => Function('return (' + x + ')')());
  if (v.some((x) => x !== v[0])) die('a false equation: ' + s + ' → ' + v.join(' ≠ '));
  return true;
}

// ------------------------------------------------------------------------------------------------- pieces
const CSS = `[data-dec] .dec-card{padding:6px 8px;align-items:center;justify-content:center;gap:10px}
[data-dec] .fa-l{font-family:'Baloo 2',cursive;font-weight:700;font-size:25px;line-height:1.15;color:${INK};display:flex;align-items:center;justify-content:center;gap:8px;white-space:nowrap}
[data-dec] .fa-box{display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;height:42px;border:2px dashed ${LINE};border-radius:10px;background:#FFFFFF;flex:0 0 auto}
[data-dec] .fa-t{font-family:'Nunito',sans-serif;font-weight:700;font-size:17px;line-height:1.36;color:${INK};text-align:left}
[data-dec] .fa-q{font-family:'Nunito',sans-serif;font-weight:800;font-size:16px;line-height:1.3;color:${INK};text-align:center}
[data-dec] .fa-fr{display:inline-flex;flex-direction:column;align-items:center;gap:3px;line-height:1}
[data-dec] .fa-fr i{display:block;height:3px;min-width:26px;align-self:stretch;background:${INK};border-radius:2px}
[data-dec] .fa-o{display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;padding:6px 8px;border:2px solid ${LINE};border-radius:14px;background:#FFFFFF;font-family:'Nunito',sans-serif;font-weight:800;font-size:18px;color:${INK};min-width:44px;min-height:40px;line-height:1.1}
[data-dec] .fa-row{display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:nowrap}
[data-dec] .fa-c{box-sizing:border-box;border:2px solid ${INK};border-radius:8px;background:#fff;height:38px;min-width:56px;padding:0 6px;display:inline-flex;align-items:center;justify-content:center;font-family:'Baloo 2',cursive;font-weight:700;font-size:20px;color:${KEY}}
[data-dec] .fa-c.op{border-radius:50%;min-width:34px;width:34px;height:34px;padding:0}
[data-dec] .fa-note{font-family:'Nunito',sans-serif;font-weight:700;font-size:12.5px;line-height:1.3;color:${KEY};min-height:17px;text-align:center}
[data-dec] .fa-col{border-collapse:collapse;font-family:'Baloo 2',cursive;font-weight:700;font-size:25px;color:${INK}}
[data-dec] .fa-col td{width:42px;height:35px;text-align:center;padding:0}
[data-dec] .fa-col .fa-box{width:36px;height:38px;border-radius:8px;vertical-align:middle}`;
const frac = (n, d) => `<span class="fa-fr"><span>${n}</span><i></i><span>${d}</span></span>`;
/** text with boxes: "608 = [600] + [8]", "{3/4}" a printed fraction, "[3/4]" a fraction to write */
const boxed = (s, ctx) => esc(s).replace(/\{(\d+)\/(\d+)\}/g, (_, a, b) => frac(a, b)).replace(/\[([^\]]+)\]/g, (_, a) => { const m = /^(\d+)\/(\d+)$/.exec(a); return m ? `<span class="fa-fr">${ctx.box(m[1])}<i></i>${ctx.box(m[2])}</span>` : ctx.box(a); });
const strip = (s) => s.replace(/[[\]]/g, '');

/** one or more lines to work out; every line with "=" is checked. fs: size */
const calc = (lines, o = {}) => { const L = [].concat(lines); for (const l of L) if (/=/.test(l) && !o.free) trueEq(strip(l)); return (ctx) => KIT.card(L.map((l) => `<div class="fa-l"${o.fs ? ` style="font-size:${o.fs}px"` : ''}>${boxed(l, ctx)}</div>`).join('')); };
/** two numbers and their sign: "4 620 [>] 4 602" */
const compare = (a, b) => (ctx) => KIT.card(`<div class="fa-l" style="gap:14px"><span>${num(a)}</span>${ctx.box(a > b ? '>' : a < b ? '<' : '=')}<span>${num(b)}</span></div>`);
/** a written operation: a box under every column of the bigger number (one more to the left for a sum) */
const column = (a, op, b) => {
  const r = op === '+' ? a + b : op === '−' ? a - b : op === '×' ? a * b : die('column ' + op); if (r < 0) die('column below 0');
  const n = String(Math.max(a, b)).length + (op === '−' ? 0 : 1), digits = (x) => String(x).padStart(n, ' ').split('');
  if (String(r).length > n) die('column: ' + r + ' has more digits than boxes');
  return (ctx) => KIT.card(`<table class="fa-col"><tr><td></td>${digits(a).map((d) => `<td>${d}</td>`).join('')}</tr><tr><td style="color:${KEY}">${op}</td>${digits(b).map((d) => `<td>${d}</td>`).join('')}</tr><tr><td colspan="${n + 1}" style="height:7px"><div style="height:3px;background:${INK};border-radius:2px"></div></td></tr><tr><td></td>${digits(r).map((d) => `<td><span class="fa-box" data-lcs-answer="${d.trim()}"></span></td>`).join('')}</tr></table>`);
};
/** numbers in cells: 14, 24, '[34]', … */
const seq = (cells) => (ctx) => KIT.card(`<div class="fa-row" style="gap:8px">${cells.map((c) => { const m = /^\[(.+)\]$/.exec(c); return m ? ctx.box(num(m[1])) : `<span class="fa-o" style="font-family:'Baloo 2',cursive;font-size:21px;border-style:solid">${typeof c === 'number' ? num(c) : esc(c)}</span>`; }).join('')}</div>`);
/** a sequence from a rule: from, step, count, which places are asked */
const suite = (from, step, n, asked) => seq(Array.from({ length: n }, (_, i) => { const v = from + i * step; if (v < 0) die('suite'); return asked.includes(i) ? '[' + v + ']' : v; }));
const pic = (p, px) => KIT.picImg(p, px);
/** a line (or more) of text with boxes, a picture beside it */
const text = (t, o = {}) => (ctx) => KIT.card(`<div style="display:flex;gap:12px;align-items:center;width:100%">${o.pic ? pic(o.pic, o.px || 46) : ''}<div class="fa-t" style="flex:1">${esc(t)}</div></div>${o.row ? o.row(ctx) : ''}<div class="fa-l" style="font-size:21px;align-self:flex-end">${boxed(o.answer, ctx)}</div>`);
/** a word problem: the story; (bar) an empty bar model of one step; one or two calculations; the answer. In the key the calculation that
 *  GIVES the wanted number, then the other true ones a child may write. steps: ['74 − 39 = 35'], accept: […] */
const story = (o) => {
  for (const s of o.steps.concat(o.accept || [])) trueEq(s);
  const last = plain(o.steps[o.steps.length - 1]).split('=').pop();
  if (last !== plain(o.answer)) die('story: the last step gives ' + last + ', not ' + o.answer + ': ' + o.text);
  if (o.bar && Number(o.bar[0]) !== [o.bar[1], o.bar[2]].reduce((k, x) => k + (x === '?' ? Number(plain(o.answer)) : Number(x)), 0) && o.bar[0] !== '?') die('story bar: ' + o.text);
  if (o.bar && o.bar[0] === '?' && Number(o.bar[1]) + Number(o.bar[2]) !== Number(plain(o.answer))) die('story bar: ' + o.text);
  const parts = (s) => { const m = /^([\d\u00a0 ]+) ([+−×÷:]) ([\d\u00a0 ]+) = ([\d\u00a0 ]+)$/.exec(s); if (!m) die('story step: ' + s); return m.slice(1); };
  return (ctx) => {
    const cell = (v, op) => `<span class="fa-c${op ? ' op' : ''}">${ctx.key ? esc(v) : ''}</span>`;
    const row = (s, i) => { const [a, op, b, r] = parts(s); return `<div class="fa-row" style="gap:7px">${o.steps.length > 1 ? `<b style="font-family:'Baloo 2';color:${TEAL};font-size:19px">${'ab'[i]})</b>` : ''}${cell(a)}${cell(op, 1)}${cell(b)}<b style="font-family:'Baloo 2';font-size:21px">=</b>${cell(r)}</div>`; };
    const b = o.bar ? `<div style="width:210px;border:2px solid ${TEAL};border-radius:5px;background:#fff;font-family:'Baloo 2';font-weight:700;font-size:19px;color:${KEY};text-align:center;flex:0 0 auto"><div style="height:34px;line-height:34px;border-bottom:2px solid ${TEAL}">${ctx.key ? o.bar[0] : ''}</div><div style="display:flex;height:34px;line-height:34px"><div style="flex:1;border-right:2px solid ${TEAL}">${ctx.key ? o.bar[1] : ''}</div><div style="flex:1">${ctx.key ? o.bar[2] : ''}</div></div></div>` : '';
    return KIT.card(`<div style="display:flex;gap:14px;align-items:center;width:100%">${o.pic ? pic(o.pic, 48) : ''}<div class="fa-t" style="flex:1">${esc(o.text)}</div></div>${o.show ? o.show(ctx) : ''}<div style="display:flex;align-items:center;justify-content:space-between;width:100%;gap:14px">${b}<div style="display:flex;flex-direction:column;gap:7px;${o.bar ? '' : 'margin-left:30px'}">${o.steps.map(row).join('')}</div><div class="fa-l" style="font-size:20px">${ctx.box(o.answer)}<span style="font-family:'Nunito';font-size:15px;font-weight:800">${esc(o.unit || '')}</span></div></div>${o.accept ? `<div class="fa-note" style="width:100%">${ctx.key ? 'Accepter aussi : ' + o.accept.map(esc).join(' ; ') : ''}</div>` : ''}`, 'style="width:100%"');
  };
};

// ------------------------------------------------------------------------------------------------- choices
const opt = (o, extra = '') => `<span class="fa-o"${o.ok ? ' data-lcs-correct="1"' : ''} data-lcs-choice="${esc(o.name)}"${extra ? ` style="${extra}"` : ''}>${o.html}</span>`;
/** options in a GIVEN order; right: the index (or indexes). An option: a text, a number or { html, name } */
const choose = (options, right, o = {}) => {
  const R = [].concat(right), opts = options.map((x, i) => (x && x.html ? { ...x } : { html: typeof x === 'number' ? num(x) : esc(x), name: String(x) })).map((x, i) => ({ ...x, ok: R.includes(i) }));
  if (new Set(opts.map((x) => x.name + x.html)).size !== opts.length || R.some((i) => !opts[i])) die('choose: two equal options, or no right one: ' + opts.map((x) => x.name));
  return (ctx) => KIT.card(`${o.q ? `<div class="fa-q"${o.left ? ' style="text-align:left;width:100%"' : ''}>${esc(o.q)}</div>` : ''}${o.fig ? `<div class="fa-row">${o.fig(ctx)}</div>` : ''}<div style="display:${o.grid ? 'grid' : 'flex'};${o.grid ? `grid-template-columns:repeat(${o.grid},auto);` : o.one ? 'flex-wrap:nowrap;' : 'flex-wrap:wrap;'}gap:${o.gap || 10}px;align-items:center;justify-content:center">${opts.map((x) => opt(x, o.style)).join('')}</div>`, o.say ? `data-lcs-teacher-reads="${esc(o.say)}"` : '');
};
/** the adult says a word, the child circles the figure (the word stands on the key and the teacher page only) */
const say = (word, figures, right, o = {}) => choose(figures, right, { say: word, grid: 2, ...o });
const EAR = `<svg width="24" height="24" viewBox="0 0 18 18" aria-hidden="true"><path d="M5 7.5 a4.5 4.5 0 1 1 9 0 c0 2.6 -2.6 3.4 -2.6 5.6 a2.4 2.4 0 0 1 -4.4 1.3" fill="none" stroke="${TEAL}" stroke-width="1.6" stroke-linecap="round"/><path d="M8 7.6 a1.6 1.6 0 1 1 3.1 0.6" fill="none" stroke="${TEAL}" stroke-width="1.4" stroke-linecap="round"/></svg>`;

// ------------------------------------------------------------------------------------------------- figures
const poly = (pts, fill) => `<polygon points="${pts.map((p) => p.join(',')).join(' ')}" fill="${fill}" stroke="${TEAL}" stroke-width="3" stroke-linejoin="round"/>`;
const regular = (n, r = 42, turn = -90) => Array.from({ length: n }, (_, i) => { const a = (turn + (360 * i) / n) * Math.PI / 180; return [+(50 + r * Math.cos(a)).toFixed(1), +(50 + r * Math.sin(a)).toFixed(1)]; });
const SHAPES = {
  disque: (f) => `<circle cx="50" cy="50" r="38" fill="${f}" stroke="${TEAL}" stroke-width="3"/>`, carré: (f) => poly([[18, 18], [82, 18], [82, 82], [18, 82]], f),
  rectangle: (f) => poly([[8, 28], [92, 28], [92, 72], [8, 72]], f), 'rectangle fin': (f) => poly([[4, 34], [96, 34], [96, 66], [4, 66]], f), triangle: (f) => poly([[50, 14], [90, 84], [10, 84]], f), 'triangle rectangle': (f) => poly([[16, 14], [88, 84], [16, 84]], f), 'triangle long': (f) => poly([[8, 80], [94, 80], [26, 24]], f),
  pentagone: (f) => poly(regular(5), f), hexagone: (f) => poly(regular(6, 42, 0), f), quadrilatère: (f) => poly([[14, 24], [84, 12], [92, 70], [30, 88]], f), losange: (f) => poly([[50, 8], [84, 50], [50, 92], [16, 50]], f), trapèze: (f) => poly([[30, 24], [70, 24], [94, 78], [6, 78]], f), 'pentagone irrégulier': (f) => poly([[14, 34], [50, 8], [86, 34], [80, 88], [20, 88]], f), 'hexagone irrégulier': (f) => poly([[24, 14], [70, 10], [94, 46], [74, 88], [30, 90], [6, 50]], f), parallélogramme: (f) => poly([[30, 26], [96, 26], [70, 76], [4, 76]], f),
};
const FILL = ['#BFE0D8', '#F9D9A8', '#F6C9B5', '#CFD8F2'];
const shape = (name, o = {}) => ({ name: name.split(' ')[0], html: `<svg width="${o.px || 58}" height="${o.px || 58}" viewBox="0 0 100 100" style="display:block;overflow:visible"><g transform="rotate(${o.rot || 0} 50 50)">${(SHAPES[name] || die('shape ' + name))(FILL[(o.c || 0) % 4])}</g></svg>` });
const SOLID = { cube: 'cube', boule: 'sphere', cylindre: 'cylinder', cône: 'cone', pavé: 'box', pyramide: 'pyramid' };
const solid = (name, o = {}) => ({ name, html: solidSvg(SOLID[name] || die('solid ' + name), o.pose || 'up', o.px || 62, FILL[(o.c || 0) % 4]) });
const image = (p, name, px = 52) => ({ name, html: pic(p, px) });

/** the same picture n times: the row(s) a child counts */
const many = (p, n, px = 34, perRow = 10) => `<div style="display:grid;grid-template-columns:repeat(${Math.min(n, perRow)},${px}px);gap:5px;justify-content:center">${pic(p, px).repeat(n)}</div>`;
/** dots on a ten frame; the last `out` of them crossed */
const frame = (n, out = 0) => { let s = ''; for (let i = 0; i < 10; i++) { const x = 4 + (i % 5) * 34, y = 4 + Math.floor(i / 5) * 34; s += `<rect x="${x}" y="${y}" width="34" height="34" fill="#fff" stroke="${TEAL}" stroke-width="2"/>`; if (i < n) { s += `<circle cx="${x + 17}" cy="${y + 17}" r="11" fill="${LIGHT}" stroke="${TEAL}" stroke-width="2"/>`; if (i >= n - out) s += `<path d="M${x + 6} ${y + 6} L${x + 28} ${y + 28} M${x + 28} ${y + 6} L${x + 6} ${y + 28}" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`; } } return `<svg width="178" height="76" viewBox="0 0 178 76">${s}</svg>`; };
/** tens as rods, ones as small cubes */
const blocks = (t, u) => { let s = ''; const w = t * 15 + 14 + Math.ceil(u / 5) * 15; for (let i = 0; i < t; i++) { s += `<rect x="${1 + i * 15}" y="1" width="11" height="90" fill="${LIGHT}" stroke="${TEAL}" stroke-width="1.6"/>`; for (let k = 1; k < 10; k++) s += `<line x1="${1 + i * 15}" x2="${12 + i * 15}" y1="${1 + k * 9}" y2="${1 + k * 9}" stroke="${TEAL}" stroke-width="0.8"/>`; } for (let i = 0; i < u; i++) s += `<rect x="${t * 15 + 10 + Math.floor(i / 5) * 15}" y="${80 - (i % 5) * 16}" width="11" height="11" fill="#F9D9A8" stroke="${KEY}" stroke-width="1.4"/>`; return `<svg width="${w}" height="92" viewBox="0 0 ${w} 92">${s}</svg>`; };

/** hundreds as plates of 10 × 10, tens as rods, ones as small cubes */
const plates = (h) => Array.from({ length: h }, () => { let g = ''; for (let i = 1; i < 10; i++) g += `M${1 + i * 5.8} 1 V59 M1 ${1 + i * 5.8} H59 `; return `<svg width="60" height="60" viewBox="0 0 60 60"><rect x="1" y="1" width="58" height="58" fill="#CFD8F2" stroke="${TEAL}" stroke-width="1.8"/><path d="${g}" stroke="${TEAL}" stroke-width="0.6"/></svg>`; }).join('');
const blocks3 = (h, t, u) => `<div style="display:flex;gap:12px;align-items:flex-end"><div style="display:grid;grid-template-columns:60px 60px;gap:5px">${plates(h)}</div>${blocks(t, u)}</div>`;

// ------------------------------------------------------------------------------------------------- money
const MM = { 1: 16.25, 2: 18.75, 5: 21.25, 10: 19.75, 20: 22.25, 50: 24.25, 100: 23.25, 200: 25.75 };
/** coins at their true sizes among one another; notes drawn at half their size (a €10 note is five coins wide) */
const coin = (c) => { if (c >= 500) { const e = c / 100, w = { 5: 92, 10: 97, 20: 102 }[e] || die('note ' + e), h = { 5: 48, 10: 51, 20: 55 }[e]; return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect x="1.5" y="1.5" width="${w - 3}" height="${h - 3}" rx="4" fill="${{ 5: '#DDE3DF', 10: '#F6C9B5', 20: '#CFD8F2' }[e]}" stroke="${INK}" stroke-width="2"/><text x="${w / 2}" y="${h / 2 + 7}" text-anchor="middle" font-family="'Baloo 2'" font-weight="800" font-size="21" fill="${INK}">${e}${NB}€</text></svg>`; }
  const d = Math.round((MM[c] || die('coin ' + c)) * 2.05), r = d / 2, euro = c >= 100, tint = euro ? '#EFE6C4' : c <= 5 ? '#F3D3C2' : '#F7E3A6'; return `<svg width="${d}" height="${d}" viewBox="0 0 ${d} ${d}"><circle cx="${r}" cy="${r}" r="${r - 1.5}" fill="${tint}" stroke="${INK}" stroke-width="2"/>${euro ? `<circle cx="${r}" cy="${r}" r="${r - 6}" fill="${c === 100 ? '#E7E7E4' : '#F7E3A6'}" stroke="${INK}" stroke-width="1"/>` : ''}<text x="${r}" y="${r + 5}" text-anchor="middle" font-family="'Baloo 2'" font-weight="800" font-size="${euro ? 14 : 13.5}" fill="${INK}">${euro ? c / 100 + NB + '€' : c + NB + 'c'}</text></svg>`; };
const euros = (c) => (c % 100 ? (c >= 100 ? Math.floor(c / 100) + NB + '€' + NB : '') + c % 100 + NB + 'c' : c / 100 + NB + '€');
const sum = (l) => l.reduce((k, x) => k + x, 0);
const money = (list, line, total) => { if (sum(list) !== total) die('money ' + list + ' is ' + sum(list) + ', not ' + total); return (ctx) => KIT.card(`<div class="fa-row" style="flex-wrap:wrap;gap:8px;min-height:56px">${list.map(coin).join('')}</div><div class="fa-l">${boxed(line, ctx)}</div>`); };
const purse = (list) => ({ name: euros(sum(list)), html: `<span style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:center;width:230px;min-height:64px">${list.map(coin).join('')}</span>` });
/** pay the price: the tray holds ONE set of coins that makes it (tested over every subset) */
const pay = (price, tray, sol) => {
  let ways = new Set(); for (let m = 1; m < 1 << tray.length; m++) { const s = tray.filter((_, i) => m >> i & 1); if (sum(s) === price) ways.add(s.slice().sort((a, b) => a - b).join('+')); }
  if (ways.size !== 1 || [...ways][0] !== sol.slice().sort((a, b) => a - b).join('+')) die('pay ' + price + ': ' + [...ways].join(' | '));
  const left = sol.slice(); const ok = tray.map((c) => { const i = left.indexOf(c); if (i < 0) return false; left.splice(i, 1); return true; });
  if (tray.some((c, i) => !ok[i] && sol.includes(c))) die('pay ' + price + ': a coin of the answer lies twice in the tray');
  return () => KIT.card(`<div class="fa-row" style="gap:26px"><span style="border:2.5px solid ${KEY};border-radius:12px;background:#fff;padding:8px 16px;font-family:'Baloo 2';font-weight:800;font-size:25px;color:${INK}">${euros(price)}</span><span style="display:flex;gap:12px;align-items:center">${tray.map((c, i) => `<span style="line-height:0;border-radius:50%;padding:3px"${ok[i] ? ' data-lcs-correct="1"' : ''} data-lcs-choice="${euros(c)}">${coin(c)}</span>`).join('')}</span></div>`);
};

// ------------------------------------------------------------------------------------------------- clocks, lines, measures
const hm = (h, m) => `${h}${NB}h${m ? NB + String(m).padStart(2, '0') : ''}`;
const face = (h, m, hands, px = 132) => { let s = `<circle cx="60" cy="60" r="56" fill="#fff" stroke="${TEAL}" stroke-width="3"/>`; for (let i = 0; i < 60; i++) { const a = i * 6 * Math.PI / 180, r = i % 5 ? 51 : 47; s += `<line x1="${60 + 54 * Math.sin(a)}" y1="${60 - 54 * Math.cos(a)}" x2="${60 + r * Math.sin(a)}" y2="${60 - r * Math.cos(a)}" stroke="${TEAL}" stroke-width="${i % 5 ? 0.8 : 2}"/>`; } for (let i = 1; i <= 12; i++) { const a = i * 30 * Math.PI / 180; s += `<text x="${60 + 38.5 * Math.sin(a)}" y="${64 - 38.5 * Math.cos(a)}" text-anchor="middle" font-family="'Baloo 2'" font-weight="700" font-size="12" fill="${INK}">${i}</text>`; } if (hands) { const a = ((h % 12) + m / 60) * 30 * Math.PI / 180, b = m * 6 * Math.PI / 180; s += `<line x1="60" y1="60" x2="${(60 + 26 * Math.sin(a)).toFixed(2)}" y2="${(60 - 26 * Math.cos(a)).toFixed(2)}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><line x1="60" y1="60" x2="${(60 + 43 * Math.sin(b)).toFixed(2)}" y2="${(60 - 43 * Math.cos(b)).toFixed(2)}" stroke="${KEY}" stroke-width="3" stroke-linecap="round"/>`; } return `<svg width="${px}" height="${px}" viewBox="0 0 120 120">${s}<circle cx="60" cy="60" r="3" fill="${TEAL}"/></svg>`; };
/** a drawn answer: an element that carries its answer in words, only on the key (the listing of the check reads it) */
const drawn = (ctx, label, html) => (ctx.key ? `<span data-lcs-key-sample="1" data-lcs-label="${esc(label)}" style="line-height:0;display:inline-block">${html}</span>` : `<span style="line-height:0;display:inline-block">${html}</span>`);
const setClock = (h, m) => (ctx) => KIT.card(`${drawn(ctx, hm(h, m), face(h, m, ctx.key))}<span class="fa-o" style="font-family:'Baloo 2';font-size:22px;border-color:${TEAL}">${hm(h, m)}</span>`);
const readClock = (h, m, others) => { const all = [[h, m], ...others].map(([a, b]) => hm(a, b)); return (order) => choose(order.map((i) => all[i]), order.indexOf(0), { fig: () => face(h, m, true, 118) }); };
/** a number line; labels printed; arrows: a box over a mark; hops: from, how many, step */
const line = (o) => (ctx) => { const W = o.w || 620, x = (v) => 24 + (W - 48) * (v - o.from) / (o.to - o.from), Y = o.hops ? 46 : o.arrows ? 30 : 14; let s = `<line x1="10" x2="${W - 10}" y1="${Y}" y2="${Y}" stroke="${INK}" stroke-width="2.6"/>`; const ticks = []; for (let v = o.from; v <= o.to + 1e-9; v += o.tick) ticks.push(+v.toFixed(4)); const big = o.big || 1e9; for (const v of ticks) { const L = Math.abs(v / big - Math.round(v / big)) < 1e-9 ? 10 : 6; s += `<line x1="${x(v)}" x2="${x(v)}" y1="${Y - L}" y2="${Y + L}" stroke="${INK}" stroke-width="2"/>`; } for (const v of o.labels) s += `<text x="${x(v)}" y="${Y + 30}" text-anchor="middle" font-family="'Nunito'" font-weight="800" font-size="15" fill="${INK}">${num(v)}</text>`;
  if (o.hops) { const { at, n, by } = o.hops; s += `<circle cx="${x(at)}" cy="${Y}" r="5.5" fill="${TEAL}"/>`; for (let i = 0; i < n; i++) { const a = x(at + i * by), b = x(at + (i + 1) * by); s += `<path d="M${a} ${Y - 8} Q ${(a + b) / 2} ${Y - 40} ${b} ${Y - 9}" fill="none" stroke="${KEY}" stroke-width="2.4"/><path d="M${b - (by > 0 ? 6 : -6)} ${Y - 15} L${b} ${Y - 8} L${b + (by > 0 ? 3 : -3)} ${Y - 17}" fill="none" stroke="${KEY}" stroke-width="2.2"/>`; } }
  const arrows = (o.arrows || []); for (const a of arrows) s += `<path d="M${x(a.at)} 2 L${x(a.at)} 18 M${x(a.at) - 5} 12 L${x(a.at)} 19 L${x(a.at) + 5} 12" fill="none" stroke="${KEY}" stroke-width="2.6"/>`;
  return KIT.card(`<div style="position:relative;width:${W}px;padding-top:${arrows.length ? (o.top || 46) : 0}px">${arrows.map((a) => `<span style="position:absolute;top:0;left:${x(a.at)}px;transform:translateX(-50%);display:flex;align-items:center;gap:4px;font-family:'Baloo 2';font-weight:700;font-size:20px">${boxed(a.ans, ctx)}</span>`).join('')}<svg width="${W}" height="${Y + 38}" viewBox="0 0 ${W} ${Y + 38}" style="display:block">${s}</svg></div>${o.after ? `<div class="fa-l">${boxed(o.after, ctx)}</div>` : ''}`); };
const hops = (at, n, by, o = {}) => line({ from: 0, to: 20, tick: 1, big: 5, labels: [0, 5, 10, 15, 20].filter((v) => v !== at + n * by), hops: { at, n, by }, after: `[${at + n * by}]`, ...o });
/** a segment of true centimetres (1 cm = 37.795 px on paper) */
const CM = 37.795;
const segment = (cm) => `<svg width="${cm * CM + 12}" height="26" viewBox="0 0 ${cm * CM + 12} 26"><path d="M6 13 H${6 + cm * CM} M6 4 V22 M${6 + cm * CM} 4 V22" stroke="${INK}" stroke-width="2.4" stroke-linecap="butt"/></svg>`;
const pencil = (w, c = 0, h = 22) => { const f = ['#E8743B', '#4E8FC7', '#5BA564', '#E2B33C'][c % 4]; return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect x="1" y="2" width="8" height="${h - 4}" rx="3" fill="#F2B9B0" stroke="${INK}" stroke-width="1.6"/><rect x="9" y="2" width="${w - 27}" height="${h - 4}" fill="${f}" stroke="${INK}" stroke-width="1.6"/><path d="M${w - 18} 2 L${w - 1} ${h / 2} L${w - 18} ${h - 2} Z" fill="#F7E3C4" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/><path d="M${w - 7} ${h / 2 - 3.2} L${w - 1} ${h / 2} L${w - 7} ${h / 2 + 3.2} Z" fill="${INK}"/></svg>`; };
/** a pencil lying on squares */
const squares = (n, c) => { const q = 38; let s = ''; for (let i = 0; i < n + 2; i++) s += `<rect x="${1 + i * q}" y="32" width="${q}" height="${q}" fill="#fff" stroke="${LINE}" stroke-width="1.6"/>`; return `<div style="position:relative;width:${(n + 2) * q + 2}px;height:72px"><svg width="${(n + 2) * q + 2}" height="72" style="position:absolute;left:0;top:0">${s}</svg><span style="position:absolute;left:1px;top:4px;line-height:0">${pencil(n * q, c, 24)}</span></div>`; };
const measure = (fig, ln) => (ctx) => KIT.card(`<div style="display:flex;align-items:center;justify-content:space-between;width:100%;gap:16px"><div>${fig}</div><div class="fa-l" style="font-size:21px">${boxed(ln, ctx)}</div></div>`);
const rectCm = (w, h) => `<svg width="${w * CM + 6}" height="${h * CM + 6}" viewBox="0 0 ${w * CM + 6} ${h * CM + 6}"><rect x="3" y="3" width="${w * CM}" height="${h * CM}" fill="#BFE0D8" stroke="${TEAL}" stroke-width="2.4"/></svg>`;
/** a figure on squares: rows of 0 and 1; its perimeter is counted here */
const gridFig = (rows, q = 24) => { const H = rows.length, W = rows[0].length, at = (r, c) => (rows[r] && rows[r][c]) || 0; let s = '', per = 0, edge = ''; for (let r = 0; r < H; r++) for (let c = 0; c < W; c++) { s += `<rect x="${2 + c * q}" y="${2 + r * q}" width="${q}" height="${q}" fill="${at(r, c) ? '#BFE0D8' : '#fff'}" stroke="${LINE}" stroke-width="1"/>`; if (at(r, c)) { const x = 2 + c * q, y = 2 + r * q; for (const [dr, dc, d] of [[-1, 0, `M${x} ${y}h${q}`], [1, 0, `M${x} ${y + q}h${q}`], [0, -1, `M${x} ${y}v${q}`], [0, 1, `M${x + q} ${y}v${q}`]]) if (!at(r + dr, c + dc)) { per++; edge += d; } } } return { per, html: `<svg width="${W * q + 4}" height="${H * q + 4}" viewBox="0 0 ${W * q + 4} ${H * q + 4}">${s}<path d="${edge}" stroke="${TEAL}" stroke-width="3" stroke-linecap="round" fill="none"/></svg>` }; };

// ------------------------------------------------------------------------------------------------- fractions
const SHADE = LIGHT;
const bar = (n, d, o = {}) => { const W = o.w || 184, H = o.h || 44, w = W / d; return `<svg width="${W + 4}" height="${H + 4}" viewBox="0 0 ${W + 4} ${H + 4}">${Array.from({ length: d }, (_, i) => `<rect x="${2 + i * w}" y="2" width="${w}" height="${H}" fill="${i < n ? SHADE : '#fff'}" stroke="${TEAL}" stroke-width="2"/>`).join('')}</svg>`; };
const pie = (n, d, px = 96) => { const p = (a) => [50 + 44 * Math.sin(a), 50 - 44 * Math.cos(a)], t = 2 * Math.PI / d; return `<svg width="${px}" height="${px}" viewBox="0 0 100 100">${Array.from({ length: d }, (_, i) => { const [a, b] = p(i * t), [c, e] = p((i + 1) * t); return `<path d="M50 50 L${a} ${b} A44 44 0 0 1 ${c} ${e} Z" fill="${i < n ? SHADE : '#fff'}" stroke="${TEAL}" stroke-width="2.4" stroke-linejoin="round"/>`; }).join('')}</svg>`; };
const boxGrid = (n, r, c, q = 30) => `<svg width="${c * q + 4}" height="${r * q + 4}">${Array.from({ length: r * c }, (_, i) => `<rect x="${2 + (i % c) * q}" y="${2 + Math.floor(i / c) * q}" width="${q}" height="${q}" fill="${i < n ? SHADE : '#fff'}" stroke="${TEAL}" stroke-width="2"/>`).join('')}</svg>`;
/** two fractions as bars; the bigger one is worked out here */
const bigger = (a, b) => { const v = (f) => f[0] / f[1]; if (v(a) === v(b)) die('bigger'); const o = (f) => ({ name: f.join('/'), html: `<span style="display:flex;flex-direction:column;align-items:center;gap:7px;font-family:'Baloo 2'">${bar(f[0], f[1], { w: 126, h: 34 })}${frac(...f)}</span>` }); return choose([o(a), o(b)], v(a) > v(b) ? 0 : 1); };
/** colour a part of the figure: any `n` parts are right; the key colours the first n */
const colour = (fig, n, label) => (ctx) => KIT.card(drawn(ctx, label, fig(ctx.key ? n : 0)));

// ------------------------------------------------------------------------------------------------- patterns, pieces, cubes
/** a pattern of pictures ('ABAB…', a gap at `at`), and the options to circle (a letter each, in the given order) */
const pattern = (pics, s, at, options) => { const P = (l) => pics['ABCD'.indexOf(l)]; return choose(options.split('').map((l) => image(P(l), P(l).split('/')[1], 40)), options.indexOf(s[at]), { fig: () => s.split('').map((l, i) => (i === at ? `<span class="fa-box" style="width:46px;height:46px;border-color:${KEY};font-family:'Baloo 2';font-weight:800;font-size:22px;color:${KEY}">?</span>` : pic(P(l), 42))).join('') }); };
/** pieces beside their silhouette at the same size; the line where they touch is the answer. paths in units of 1 = q px */
const PIECES = {
  maison: { w: 2, h: 3.2, out: 'M0 1.2 L1 0 L2 1.2 V3.2 H0 Z', cut: 'M0 1.2 H2', parts: [[2, 2, 'M0 0 H2 V2 H0 Z'], [2, 1.2, 'M0 1.2 L1 0 L2 1.2 Z']] },
  'grand rectangle': { w: 3.6, h: 1.8, out: 'M0 0 H3.6 V1.8 H0 Z', cut: 'M1.8 0 V1.8', parts: [[1.8, 1.8, 'M0 0 H1.8 V1.8 H0 Z'], [1.8, 1.8, 'M0 0 H1.8 V1.8 H0 Z']] },
  trapèze: { w: 3.6, h: 1.8, out: 'M0 0 H2.2 L3.6 1.8 H0 Z', cut: 'M2.2 0 V1.8', parts: [[1.4, 1.8, 'M0 0 L1.4 1.8 H0 Z'], [2.2, 1.8, 'M0 0 H2.2 V1.8 H0 Z']] },
  'grand triangle': { w: 3.8, h: 1.9, out: 'M1.9 0 L3.8 1.9 H0 Z', cut: 'M1.9 0 V1.9', parts: [[1.9, 1.9, 'M1.9 0 V1.9 H0 Z'], [1.9, 1.9, 'M0 0 L1.9 1.9 H0 Z']] },
};
const join = (name) => { const P = PIECES[name] || die('pieces ' + name), q = 40, svg = (w, h, inner) => `<svg width="${w * q + 6}" height="${h * q + 6}" viewBox="${-3 / q} ${-3 / q} ${w + 6 / q} ${h + 6 / q}">${inner}</svg>`; return (ctx) => KIT.card(`<div class="fa-row" style="gap:12px;min-height:80px;align-items:flex-end">${P.parts.map(([w, h, d]) => svg(w, h, `<path d="${d}" fill="#F9D9A8" stroke="${INK}" stroke-width="${2 / q}" stroke-linejoin="round"/>`)).join('')}</div>${drawn(ctx, 'le trait entre les deux pièces', svg(P.w, P.h, `<path d="${P.out}" fill="#fff" stroke="${TEAL}" stroke-width="${3 / q}" stroke-linejoin="round"/>${ctx.key ? `<path d="${P.cut}" stroke="${KEY}" stroke-width="${3.4 / q}" fill="none"/>` : ''}`))}`); };
/** cubes in three dimensions: heights[depth][width]; row 0 is the back row */
const cubes = (heights, q = 26) => { const D = heights.length, W = heights[0].length, H = Math.max(...heights.flat()), dx = q * 0.5, dy = q * 0.38; let s = '', n = 0; const X = (c, d) => 4 + c * q + (D - 1 - d) * dx, Y = (z, d) => 4 + (D * dy) + (H - z) * q - (D - 1 - d) * dy; for (let d = 0; d < D; d++) for (let c = 0; c < W; c++) for (let z = 1; z <= heights[d][c]; z++) { n++; const x = X(c, d), y = Y(z, d); s += `<path d="M${x} ${y} h${q} v${q} h${-q} Z" fill="#BFE0D8" stroke="${TEAL}" stroke-width="1.8"/><path d="M${x} ${y} l${dx} ${-dy} h${q} l${-dx} ${dy} Z" fill="#E4F2EE" stroke="${TEAL}" stroke-width="1.8" stroke-linejoin="round"/><path d="M${x + q} ${y} l${dx} ${-dy} v${q} l${-dx} ${dy} Z" fill="#8FBFB2" stroke="${TEAL}" stroke-width="1.8" stroke-linejoin="round"/>`; } const w = 8 + W * q + D * dx, h = 8 + H * q + D * dy; return { n, html: `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${s}</svg>` }; };
const count = (fig, n, line_) => (ctx) => KIT.card(`<div class="fa-row" style="min-height:70px">${fig}</div><div class="fa-l">${boxed(line_ || '[' + n + ']', ctx)}</div>`);
/** a balance in equilibrium: two pans */
const balance = (l, r) => { trueEq(strip(l) + ' = ' + strip(r)); return (ctx) => KIT.card(`<div style="width:470px"><div style="display:flex;justify-content:space-between">${[l, r].map((x) => `<span class="fa-o fa-l" style="width:200px;height:54px;border-color:${TEAL};font-size:23px">${boxed(x, ctx)}</span>`).join('')}</div><svg width="470" height="44" viewBox="0 0 470 44" style="display:block"><path d="M100 0 V14 H370 V0 M235 14 V34 M205 38 H265" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/></svg></div>`); };
/** bars of a chart read on its axis */
const chart = (rows, step, max, q, answer, unit) => (ctx) => { const W = 330, x = (v) => 84 + (W - 100) * v / max; let s = ''; for (let v = 0; v <= max; v += step) s += `<line x1="${x(v)}" x2="${x(v)}" y1="4" y2="${8 + rows.length * 30}" stroke="${LINE}" stroke-width="1.2"/><text x="${x(v)}" y="${24 + rows.length * 30}" text-anchor="middle" font-family="'Nunito'" font-weight="800" font-size="12" fill="${INK}">${v}</text>`; rows.forEach(([name, v], i) => { s += `<text x="78" y="${25 + i * 30}" text-anchor="end" font-family="'Nunito'" font-weight="800" font-size="13.5" fill="${INK}">${esc(name)}</text><rect x="${x(0)}" y="${9 + i * 30}" width="${x(v) - x(0)}" height="21" fill="${LIGHT}" stroke="${TEAL}" stroke-width="1.8"/>`; }); return KIT.card(`<div style="display:flex;gap:16px;align-items:center;width:100%"><svg width="${W}" height="${30 + rows.length * 30}" style="flex:0 0 auto">${s}</svg><div style="display:flex;flex-direction:column;gap:9px;flex:1"><div class="fa-t" style="font-size:16px">${esc(q)}</div><div class="fa-l" style="font-size:20px;justify-content:flex-start">${ctx.box(answer)}<span style="font-family:'Nunito';font-size:15px;font-weight:800">${esc(unit || '')}</span></div></div></div>`); };
/** a thermometer whose liquid ends between two printed numbers */
const thermo = (t, lo, hi) => (ctx) => { const H = 176, y = (v) => 10 + H * (hi - v) / (hi - lo); let s = `<rect x="52" y="4" width="18" height="${H + 14}" rx="9" fill="#fff" stroke="${INK}" stroke-width="2"/><circle cx="61" cy="${H + 26}" r="15" fill="#E8743B" stroke="${INK}" stroke-width="2"/><rect x="56.5" y="${y(t)}" width="9" height="${H + 22 - y(t)}" fill="#E8743B"/>`; for (let v = lo; v <= hi; v++) s += `<line x1="70" x2="${v % 10 ? (v % 5 ? 77 : 82) : 88}" y1="${y(v)}" y2="${y(v)}" stroke="${INK}" stroke-width="${v % 10 ? 1.3 : 2.2}"/>` + (v % 10 ? '' : `<text x="93" y="${y(v) + 5}" font-family="'Nunito'" font-weight="800" font-size="14" fill="${INK}">${v}</text>`); return KIT.card(`<div class="fa-row" style="gap:20px"><svg width="118" height="${H + 44}" viewBox="0 0 118 ${H + 44}">${s}</svg><div class="fa-l">${ctx.box(t)}<span>°C</span></div></div>`); };
/** three numbers to number from the smallest to the biggest */
const rank = (ns) => { const s = ns.slice().sort((a, b) => a - b); return (ctx) => KIT.card(`<div class="fa-row" style="gap:30px">${ns.map((n) => `<span style="display:flex;flex-direction:column;align-items:center;gap:8px"><span class="fa-o" style="font-family:'Baloo 2';font-size:25px;min-width:74px">${num(n)}</span>${ctx.box(s.indexOf(n) + 1)}</span>`).join('')}</div>`); };
/** three numbers that go together and their four facts */
const family = (a, b) => (ctx) => KIT.card(`<svg width="170" height="66" viewBox="0 0 170 66"><path d="M85 3 L167 63 H3 Z" fill="#fff" stroke="${TEAL}" stroke-width="2.6" stroke-linejoin="round"/><g font-family="'Baloo 2'" font-weight="700" font-size="17" fill="${INK}" text-anchor="middle"><text x="85" y="30">${a + b}</text><text x="48" y="56">${a}</text><text x="122" y="56">${b}</text></g></svg>` + [`${a} + ${b} = [${a + b}]`, `${b} + ${a} = [${a + b}]`, `${a + b} − ${a} = [${b}]`, `${a + b} − ${b} = [${a}]`].map((l) => { trueEq(strip(l)); return `<div class="fa-l" style="font-size:22px">${boxed(l, ctx)}</div>`; }).join(''));
/** figures that are or are not their own mirror image (drawn here: a library picture is never exactly symmetrical) */
const SYM = {
  papillon: [1, 'M50 30 C42 6 10 6 12 32 C13 50 34 52 44 50 C26 54 18 74 30 84 C42 92 49 70 50 58 C51 70 58 92 70 84 C82 74 74 54 56 50 C66 52 87 50 88 32 C90 6 58 6 50 30 Z'], cœur: [1, 'M50 88 C10 60 8 20 32 16 C44 14 50 26 50 32 C50 26 56 14 68 16 C92 20 90 60 50 88 Z'], flèche: [1, 'M50 8 L84 44 H62 V92 H38 V44 H16 Z'], sapin: [1, 'M50 6 L74 40 H62 L84 72 H56 V92 H44 V72 H16 L38 40 H26 Z'],
  éclair: [0, 'M56 6 L20 54 H44 L34 94 L80 40 H54 L72 6 Z'], drapeau: [0, 'M22 94 V8 L82 26 L30 50 V94 Z'], botte: [0, 'M30 8 H56 V58 C74 60 88 70 88 90 H30 Z'], 'triangle quelconque': [0, 'M8 78 H96 L28 34 Z'], parallélogramme: [0, 'M34 24 H96 L66 76 H4 Z'], tasse: [0, 'M16 18 H66 V24 C98 18 98 60 66 56 V90 H16 Z M66 33 V47 C83 49 83 31 66 33 Z'],
};
const symmetric = (names) => { const r = names.map((n, i) => (SYM[n][0] ? i : -1)).filter((i) => i >= 0); if (r.length !== 1) die('symmetric: ' + names); return choose(names.map((n, i) => ({ name: n, html: `<svg width="84" height="84" viewBox="0 0 100 100"><path d="${SYM[n][1]}" fill="${FILL[i % 4]}" fill-rule="evenodd" stroke="${TEAL}" stroke-width="2.6" stroke-linejoin="round"/></svg>` })), r[0], { gap: 26 }); };
/** the same picture at several sizes, or pencils of several lengths; the answer is the biggest / the longest */
const biggest = (p, sizes) => choose(sizes.map((px) => ({ name: p.split('/')[1] + ' ' + px, html: `<span style="width:76px;height:76px;display:flex;align-items:center;justify-content:center">${pic(p, px)}</span>` })), sizes.indexOf(Math.max(...sizes)), { grid: 2, gap: 8, style: 'padding:4px' });
const longest = (cm, shift = [0, 0, 0]) => choose(cm.map((l, i) => ({ name: 'crayon ' + (i + 1), html: `<span style="display:block;width:262px;line-height:0;padding-left:${shift[i]}px;box-sizing:border-box">${pencil(l, i)}</span>` })), cm.indexOf(Math.max(...cm)), { grid: 1, gap: 7, style: 'padding:3px 8px;min-height:36px' });

// ------------------------------------------------------------------------------------------------- the parts
const len = (a) => String(a).replace(/[\u00a0 ]/g, '.').length;
function partOf(parts, checkId, unitId, lesson, type) {
  const p = parts[checkId + '|' + lesson] || parts[checkId + '|' + unitId + '|' + lesson];
  if (!p) return null;
  return p.type && p.type !== type ? 'skip' : p;
}
/** the widest answer of a part, over both forms: every box of the part has its width */
function widthOf(part) { let max = 1; const ctx = { key: false, box: (a) => { max = Math.max(max, len(a)); return ''; } }; for (const c of part.A.concat(part.B)) c(ctx); return 28 + max * 15; }
function pseudoType(part, form, typeId) {
  // (the cutter wants a page of two tasks at least: a part of one card shows it twice, and the builder takes the first)
  const w = widthOf(part), cards = part[form].length > 1 ? part[form] : [part[form][0], part[form][0]];
  const page = (args, x) => KIT.page(cards.map((c, i) => (part[form].length > 1 ? `<span class="ws-card-badge">${i + 1}</span>` : '') + c({ key: !!x.answerKey, box: (a) => `<span class="fa-box" data-lcs-answer="${esc(a)}" style="width:${w}px"></span>` })), { cols: part.cols || 1, css: CSS + (part.css || '') });   // (fr-units-1) css: a part's own look
  return { id: typeId, checkPage: page, build: page };
}
/** (REVIEW-3 2026-12-22) the number of a card stands in its corner: a text without a picture and a question start beside it, never under it */
const clearOfBadge = (P) => { for (const k of Object.keys(P)) if (P[k].A) P[k].css = (P[k].css || '') + '[data-dec] .fa-t:first-child{padding-left:26px}[data-dec] .fa-q{padding:0 24px}'; return P; };
module.exports = { partOf, pseudoType, calc, compare, column, seq, suite, text, story, choose, say, shape, solid, image, pic, many, frame, blocks, blocks3, coin, money, purse, pay, euros, setClock, readClock, hm, line, hops, segment, pencil, squares, measure, rectCm, gridFig, bar, pie, boxGrid, bigger, colour, pattern, join, cubes, count, balance, chart, thermo, rank, family, symmetric, biggest, longest, num, face, EAR, boxed, clearOfBadge, card: KIT.card, drawn, die, trueEq, esc, NB };
