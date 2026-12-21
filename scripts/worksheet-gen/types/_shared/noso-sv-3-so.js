/** noso-sv-3-so.js — the pages of Batch NOSO-3 (Swedish åk 3, 2026-12-21), the SO half. mode(level, rng, ctx) -> { html, meta, extraPages }.
 *  Bank: data/noso/noso-sv-3-so.js. Parts: PARTS of noso-sv-2-modes.js. Drawn in code here: the stone-age tools, six rock
 *  carvings, the runes (younger futhark, long-branch), the timeline, three maps, the longhouse, the home plan, the bicycle. */
'use strict';
const path = require('path');
const N = require('./noso-sv-2-kit.js');
const S2 = require('./su-de-2-kit.js');
const S3 = require('./su-de-3-kit.js');
const { K, W, esc, S } = N;
const { take, pick, unsorted, page, tp, facit: facit0, saf, fill, lines, joinF, turn, sides, sortPart, tfPart, askPart, orderPart, stepPart, matchPart, numbered, wordBoxes } = require('./noso-sv-2-modes.js').PARTS;
const B = () => require(path.join(__dirname, '..', '..', 'data', 'noso', 'noso-sv-3-so.js'));
const INK = '#3A3530', RED = '#C0392B', TEAL = '#146B5E';
const f1 = (v) => Math.round(v * 10) / 10;
const text = (x, y, s, size, fillC = INK, anchor = 'middle', extra = '') => `<text x="${f1(x)}" y="${f1(y)}" font-family="Nunito,sans-serif" font-weight="800" font-size="${f1(size)}" text-anchor="${anchor}" fill="${fillC}"${extra}>${esc(s)}</text>`;

/* ================================================================ drawings in code (registered once, keys n3-…) */
const rock = (inner) => `<rect x="1" y="1" width="98" height="98" rx="14" fill="#C9C2B6" stroke="#8A8276" stroke-width="1.6"/><path d="M8 72 Q30 66 46 76 T94 70 M14 20 Q30 26 40 18" fill="none" stroke="#B9A27A" stroke-width="1"/>` +
  `<g fill="none" stroke="#B5492E" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round">${inner}</g>`;
const dot = (x, y, r = 4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#B5492E" stroke="none"/>`;
const wood = '#8B5A2B', flint = '#6B6B73', bone = '#F3E6C8';
const SYM3 = {
  // stone-age tools, each lying from the lower left to the upper right
  'n3-spjut': () => `<line x1="10" y1="90" x2="72" y2="28" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><line x1="10" y1="90" x2="72" y2="28" stroke="${wood}" stroke-width="4.4" stroke-linecap="round"/><path d="M92 8 L84 32 L76 34 L66 24 L68 16 Z" fill="${flint}" stroke="${INK}" stroke-width="1.8"/><path d="M92 8 L73 27" stroke="#B9C3CC" stroke-width="1.6"/><path d="M64 28 L72 36 M60 32 L68 40" stroke="#F3E2B5" stroke-width="3"/>`,
  'n3-harpun': () => `<line x1="8" y1="92" x2="50" y2="50" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><line x1="8" y1="92" x2="50" y2="50" stroke="${wood}" stroke-width="4.4" stroke-linecap="round"/><path d="M92 8 L86 22 L90 28 L80 28 L74 34 L78 40 L68 40 L62 46 L66 52 L56 52 L52 56 L44 48 Z" fill="${bone}" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/><path d="M42 50 L50 58 M38 54 L46 62" stroke="#8A6A3A" stroke-width="3"/>`,
  'n3-bennal': () => `<path d="M10 92 Q44 66 78 14 Q86 6 91 11 Q95 17 86 24 Q40 72 10 92 Z" fill="${bone}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/><ellipse cx="83" cy="17" rx="2" ry="4.4" transform="rotate(38 83 17)" fill="${INK}"/><path d="M83 17 Q60 6 46 22 T18 30" fill="none" stroke="#B5794A" stroke-width="2.4"/>`,
  'n3-flintkniv': () => `<path d="M36 58 L70 16 Q88 4 92 10 Q92 30 74 48 L52 70 Z" fill="${flint}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/><path d="M46 58 L78 22 M58 58 L84 30" stroke="#B9C3CC" stroke-width="1.6"/><path d="M34 54 L56 74 L28 94 Q14 98 8 90 Q4 82 12 74 Z" fill="${wood}" stroke="${INK}" stroke-width="2"/><path d="M32 58 L52 76 M28 62 L48 80" stroke="#F3E2B5" stroke-width="3"/>`,
  'n3-stenyxa': () => `<path d="M24 94 L58 22" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><path d="M24 94 L58 22" stroke="${wood}" stroke-width="7" stroke-linecap="round"/><path d="M36 22 Q52 12 74 20 L92 22 Q96 38 88 50 L70 42 Q48 40 34 32 Z" fill="#8A8276" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/><path d="M46 20 L56 44 M58 18 L46 42" stroke="#F3E2B5" stroke-width="3.4"/>`,
  // rock carvings (red on grey rock)
  'n3-rist-skepp': () => rock(`<path d="M12 40 Q14 62 24 62 H76 Q88 62 90 32"/><path d="M10 66 Q18 76 28 76 H80"/>${[30, 40, 50, 60, 70].map((x) => `<path d="M${x} 60 V46"/>` + dot(x, 41, 3.4)).join('')}<path d="M90 32 L82 28"/><path d="M12 40 L20 34"/>`),
  'n3-rist-solhjul': () => rock('<circle cx="50" cy="50" r="31"/><path d="M50 19 V81 M19 50 H81"/>'),
  // the farmer behind the ard, an ox in front (its head to the right), the furrow below
  'n3-rist-bonde': () => rock(`${dot(17, 28, 6)}<path d="M17 34 V58 L10 78 M17 58 L25 78 M17 42 L32 50"/><path d="M32 50 L38 76 L50 54 H60"/><path d="M8 84 H92" stroke-width="3"/>` +
    '<path d="M56 48 H84 M58 48 V74 M65 48 V74 M77 48 V74 M84 48 V74 M56 48 L51 62" /><path d="M84 48 L92 42 M91 42 L84 32 M91 42 L95 30" stroke-width="4"/>'),
  'n3-rist-fotter': () => rock('<path d="M35 14 Q48 14 47 34 Q46 46 43 54 Q48 84 35 86 Q22 84 26 54 Q22 44 22 32 Q23 14 35 14 Z M25 56 H44"/><path d="M66 14 Q53 14 54 34 Q55 46 58 54 Q53 84 66 86 Q79 84 75 54 Q79 44 79 32 Q78 14 66 14 Z M57 56 H76"/>'),
  'n3-rist-hjort': () => rock('<path d="M22 50 H66 M26 50 V80 M36 50 V80 M56 50 V80 M66 50 V80 M66 50 L74 36 L84 40 M22 50 L16 44"/><path d="M74 36 Q66 26 68 12 M69 26 L60 22 M68 18 L60 12 M76 35 Q82 24 82 12 M81 24 L90 20 M82 18 L90 12" stroke-width="3.4"/>'),
  'n3-rist-man': () => rock(`${dot(46, 22, 6.4)}<path d="M46 28 V58 L34 84 M46 58 L58 84 M34 84 H28 M58 84 H64 M46 36 L28 50 M46 36 L70 34"/><path d="M70 50 V12"/><path d="M70 17 H78 Q86 14 90 7 Q97 22 90 37 Q86 30 78 27 H70 Z" fill="#B5492E" stroke-width="1.6"/>`),
  // a Viking ship with a striped sail and shields
  'n3-vikingaskepp': () => `<rect x="48" y="10" width="4" height="58" fill="${wood}" stroke="${INK}" stroke-width="1"/><path d="M22 18 H78 Q84 36 78 54 H22 Q30 36 22 18 Z" fill="#F4F1EA" stroke="${INK}" stroke-width="2"/>` + [[31, 40], [50, 59], [69, 78]].map(([a, b]) => `<path d="M${a} 18 H${b} Q${b + 6} 36 ${b} 54 H${a} Q${a + 6} 36 ${a} 18 Z" fill="${RED}"/>`).join('') +
    `<path d="M10 40 Q4 38 8 32 M90 40 Q97 37 92 31" fill="none" stroke="${wood}" stroke-width="4" stroke-linecap="round"/><path d="M10 40 Q12 64 24 66 H76 Q88 64 90 40 Q94 80 74 84 H26 Q6 80 10 40 Z" fill="${wood}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>` + [28, 39, 50, 61, 72].map((x, i) => `<circle cx="${x}" cy="68" r="5.4" fill="${i % 2 ? '#E0B44C' : '#3B6FB6'}" stroke="${INK}" stroke-width="1.4"/><circle cx="${x}" cy="68" r="1.4" fill="${INK}"/>`).join('') +
    '<path d="M2 88 Q12 82 22 88 T42 88 T62 88 T82 88 T98 88" fill="none" stroke="#4AA3E8" stroke-width="3"/>',
  // the helmet on right (straight, over the forehead) and wrong (far back, the forehead bare)
  'n3-hjalm-ratt': () => face(`<path d="M20 44 Q18 8 50 8 Q82 8 80 44 Q50 34 20 44 Z" fill="#3B6FB6" stroke="${INK}" stroke-width="2.4"/><path d="M36 14 Q32 26 34 37 M50 10 V36 M64 14 Q68 26 66 37" stroke="#BFDDF2" stroke-width="3" fill="none"/>`, 44),
  'n3-hjalm-fel': () => `<path d="M10 34 Q8 2 46 4 Q80 4 78 24 L28 46 Q14 48 10 34 Z" fill="#3B6FB6" stroke="${INK}" stroke-width="2.4"/>` + face(`<path d="M24 46 Q22 26 40 22 Q52 18 66 22 Q78 28 76 46 Q72 32 60 30 Q46 36 32 34 Q26 38 24 46 Z" fill="#6B4A3A" stroke="${INK}" stroke-width="1.6"/><path d="M12 36 Q8 0 50 3 Q74 4 76 20 Q56 12 38 20 Q22 27 20 44 Q14 44 12 36 Z" fill="#3B6FB6" stroke="${INK}" stroke-width="2.4"/><path d="M26 16 Q22 24 22 34 M44 8 Q40 12 38 19" stroke="#BFDDF2" stroke-width="3" fill="none"/>`, 0),
};
function face(over, strap) {
  return `<circle cx="50" cy="54" r="29" fill="#F2C9A8" stroke="${INK}" stroke-width="2"/><circle cx="40" cy="55" r="3" fill="${INK}"/><circle cx="60" cy="55" r="3" fill="${INK}"/><path d="M40 67 Q50 75 60 67" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>` + over +
    (strap ? `<path d="M22 44 Q26 74 48 86 M78 44 Q74 74 52 86" fill="none" stroke="${INK}" stroke-width="3"/><rect x="44" y="83" width="12" height="7" rx="2" fill="#E0B44C" stroke="${INK}" stroke-width="1.4"/>` : `<path d="M20 42 Q12 66 18 90 M78 40 Q90 62 84 90" fill="none" stroke="${INK}" stroke-width="3"/>`);
}
SYM3['n3-hjalm-fel'] = ((g) => () => g().replace(/^<path[^>]*\/>/, ''))(SYM3['n3-hjalm-fel']);
for (const [k, fn] of Object.entries(SYM3)) { if (N.SYM[k] && N.SYM[k] !== fn) throw new Error('noso-sv-3-so: symbol taken ' + k); N.SYM[k] = fn; }

/** the sixteen runes of the younger futhark, long-branch forms, each in a 60 x 100 box (checked against the Unicode glyphs) */
const RUNE = {
  f: 'M14 8V92 M14 42 Q27 38 28 8 M14 62 Q44 58 46 8', u: 'M14 92V8H28Q46 10 46 40V92', th: 'M14 8V92 M14 24Q46 26 46 45Q46 64 14 66', o: 'M30 8V92 M9 28L51 44 M9 52L51 68',
  r: 'M14 92V8H22Q45 12 45 28Q45 44 16 48L46 92', k: 'M14 8V92 M14 58Q44 52 46 8', h: 'M30 8V92 M9 34L51 66 M51 34L9 66', n: 'M30 8V92 M9 40L51 58',
  i: 'M30 8V92', a: 'M30 8V92 M9 58L51 40', s: 'M14 8V56L46 40V92', t: 'M30 8V92 M9 30L30 8L51 30', b: 'M14 8V92 M14 8L45 28L14 48 M14 50L45 71L14 92',
  m: 'M30 8V92 M9 8Q10 44 30 45Q50 44 51 8', l: 'M20 8V92 M20 8L45 32', R: 'M30 8V92 M9 92Q10 56 30 55Q50 56 51 92',
};
const runeG = (k, x, y, s, col, sw = 9) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><path d="${RUNE[k]}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" data-n3-rune="${k}"/></g>`;
/** a word (letters of the futhark) written in runes; ':' between words, as on the stones */
function runeWord(w, h, col = INK) {
  const s = h / 100, step = 56 * s; let x = 4, b = '';
  for (const c of w) { if (c === ' ') { b += `<circle cx="${f1(x + step * 0.3)}" cy="${f1(h * 0.36)}" r="2.6" fill="${INK}"/><circle cx="${f1(x + step * 0.3)}" cy="${f1(h * 0.64)}" r="2.6" fill="${INK}"/>`; x += step * 0.6; continue; } if (!RUNE[c]) throw new Error('noso-sv-3-so: no rune for ' + c); b += runeG(c, x, 0, s, col, 9); x += step; }
  const wd = Math.ceil(x + 6);
  return `<div data-dk-box style="line-height:0;flex-shrink:0;width:${wd}px;height:${h}px"><svg width="${wd}" height="${h}" viewBox="0 0 ${wd} ${h}" data-lcs-prim="ns-art" data-s1-icon="runor-${esc(w.replace(/ /g, '-'))}" xmlns="http://www.w3.org/2000/svg">${b}</svg></div>`;
}
/** the key: sixteen runes in two rows, the sound under each */
function futharkKey() {
  const F = B().FUTHARK, cw = (W - 24) / 8, rh = 72;
  const b = F.map(([k, snd], i) => { const x = (i % 8) * cw, y = Math.floor(i / 8) * rh; return `<g data-n3-key="${k}">${runeG(k, x + cw / 2 - 14, y + 4, 0.46, INK)}${text(x + cw / 2, y + 66, snd, snd.length > 2 ? 14 : 17, RED)}</g>`; }).join('');
  return K.card(`<svg width="${W - 24}" height="${rh * 2}" viewBox="0 0 ${W - 24} ${rh * 2}" data-lcs-prim="ns-art" data-s1-icon="futharken" xmlns="http://www.w3.org/2000/svg">${b}</svg>`, W, rh * 2 + 12, '', 'display:flex;align-items:center;justify-content:center;', 'l2-card l2-cream');
}

/* ---------------------------------------------------------------- small parts of this half */
/** the key, without a full stop before a comma, a colon or a dot between two answers */
const facit = (t) => facit0(String(t).replace(/([.?!])(?=[,:])/g, (m, c) => (c === '.' ? '' : c)).replace(/\.(?= ·)/g, ''));
/** n sentences of a pool [text, true?, topic]: one per topic, none of the banned topics, both answers present */
function tf(rng, pool, n, { ban = [], labels = ['sant', 'falskt'], rowH = 50, id = 's', gap = 6 } = {}) {
  const by = {}; for (const x of rng.shuffle(pool.filter((q) => !ban.includes(q[2])))) (by[x[2]] = by[x[2]] || []).push(x);
  for (let g = 0; g < 200; g++) {
    const list = Object.values(by).map((l) => rng.pick(l));
    const t = list.filter((x) => x[1]).length;
    if (list.length >= n && t >= 2 && list.length - t >= 2) return tfPart(rng, list, n, labels, { rowH, id, gap });
  }
  throw new Error('noso-sv-3-so: a true/false pool too small for ' + n);
}
/** sentences with a gap, the word to write from a bank (one word is left over); pool [text ___, word] */
function gapPart(rng, pool, n, extra, id = 'o', { rowH = 46, boxW = 138, show = true } = {}) {
  const rows = take(rng, pool, n), left = rng.pick(extra);
  const bank = rng.shuffle([...rows.map((r) => r[1]), left]);
  return { rows, html: (show ? K.card(bank.map((w) => S.word(w)).join(''), W, 40, 'data-n3-bank="1"', 'display:flex;align-items:center;justify-content:space-around;padding:0 10px;', 'l2-card l2-cream') : '') +
    `<div style="display:flex;flex-direction:column;gap:6px">${rows.map((r, i) => S3.letterRow(r[0].replace('___', '……'), r[1], id + (i + 1), rowH, boxW)).join('')}</div>`, key: joinF(rows.map((r) => [r[0].replace('___', '…'), r[1]])) };
}
/** cards in two columns, each a figure, its text and a box for a letter */
function letterCards(items, keyOf, id, { cardH = 74, figSize = 52 } = {}) {
  const cw = (W - 10) / 2;
  return `<div style="display:flex;flex-wrap:wrap;gap:7px 10px;width:${W}px">` + items.map((x, i) => K.card(`${N.fig(x.f, figSize)}${N.colOf(N.sent(x.text, cw - figSize - 84) + (x.tid ? N.sent(x.tid, cw - figSize - 84, 'data-n3-tid="1"') : ''), 0)}<div data-c3-item="${id}${i + 1}" data-c3-key="${esc(String(keyOf(x)))}">${S.numBox(38)}</div>`, cw, cardH, '', 'display:flex;align-items:center;gap:10px;padding:0 10px;')).join('') + '</div>';
}
/** a question to answer with words on a line; the key is the teacher's */
const fieldKey = (lab, key, id, w = W, h = 42, lw = null) => `<div data-c3-item="${id}" data-c3-key="${esc(key)}">${N.field(lab, w, h, lw)}</div>`;
const textCard = (t, { head = '', f = null, fs = 64, h = 'auto', w = W } = {}) => { const tw = w - 32 - (f ? fs + 12 : 0); return K.card(`${f ? N.fig(f, fs) : ''}<div style="display:flex;flex-direction:column;gap:2px">${head ? S.word(head) : ''}${N.sent(t, tw)}</div>`, w, h, 'data-n3-text="1"', 'display:flex;align-items:center;gap:12px;padding:9px 14px;', 'l2-card l2-cream'); };
const artBox = (svg, w, h) => `<div data-dk-box style="line-height:0;flex-shrink:0;width:${w}px;height:${h}px">${svg}</div>`;
const midRow = (inner, gap = 20) => N.rowOf(inner, gap, 'align-items:center');
const col = (w, inner, gap = 9) => `<div style="display:flex;flex-direction:column;gap:${gap}px;width:${w}px">${inner}</div>`;

const MODES = {};
const WAITS = new Set();   // modes whose bank still names a drawing to make ({ slot }): none

/* ================================================================ the maps */
const XMAX = Math.PI * 0.8707;
const ne1 = (lam, phi) => { const p2 = phi * phi, p4 = p2 * p2, p6 = p4 * p2, p8 = p4 * p4, p10 = p8 * p2, p12 = p6 * p6; return [lam * (0.870700 - 0.131979 * p2 - 0.013791 * p4 + 0.003971 * p10 - 0.001529 * p12), phi * (1.007226 + 0.015085 * p2 - 0.044475 * p6 + 0.028874 * p8 - 0.005916 * p10)]; };
/** a place on the world map of primitives/world-map.js (Natural Earth I, central meridian 11° E, 2000 units across, top 84° N) */
function at(lon, lat, wrap = true) { const D = Math.PI / 180, u = 2000 / (2 * XMAX), top = ne1(0, 84 * D)[1]; let l = lon - 11; if (wrap) { while (l <= -180) l += 360; while (l > 180) l -= 360; } const [x, y] = ne1(l * D, lat * D); return [1000 + x * u, (top - y) * u]; }
/** a route: a smooth line through places with an arrow head at its end; k = map units per px */
function route(pts, k, colr, sw = 3.2, attrs = '') {
  const p = pts.map(([lon, lat]) => at(lon, lat)), n = p.length;
  let d = `M${p[0].map(f1).join(' ')}`; for (let i = 1; i < n - 1; i++) { const m = i === n - 2 ? p[n - 1] : [(p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2]; d += ` Q${p[i].map(f1).join(' ')} ${m.map(f1).join(' ')}`; } if (n === 2) d += ` L${p[1].map(f1).join(' ')}`;
  const [a, b] = [p[n - 2], p[n - 1]], an = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI;
  return `<g data-n3-route="1"${attrs}><path d="${d}" fill="none" stroke="${colr}" stroke-width="${f1(sw * k)}" stroke-linecap="round"/><path d="M0 0 L${f1(-11 * k)} ${f1(-6 * k)} L${f1(-11 * k)} ${f1(6 * k)} Z" transform="translate(${f1(b[0])} ${f1(b[1])}) rotate(${f1(an)}) translate(${f1(5 * k)} 0)" fill="${colr}"/></g>`;
}
const LAND = [{ id: 'na', regions: ['northAmerica'] }, { id: 'sa', regions: ['southAmerica'] }, { id: 'eu', regions: ['europe'] }, { id: 'as', regions: ['asia'] }, { id: 'af', regions: ['africa'] }, { id: 'oc', regions: ['oceania'] }];
const DEL_AT = { Afrika: [19, 14], Asien: [96, 47], Europa: [18, 53], Australien: [134, -25], Nordamerika: [-104, 50], Sydamerika: [-58, -13] };
/** the first people on their way out over the world; marks = { world part: name or letter } */
function worldHtml(w, marks, letters) {
  const { worldMap } = require('../../primitives/world-map.js');
  const m = worldMap({ w: Math.max(480, w), set: LAND }), h = Math.round(w * m.height / m.width), k = 2000 / w;
  const R = (pts) => route(pts, k, RED, 3);
  let b = R([[36, 4], [42, 16], [48, 26], [64, 27], [80, 21]]) + R([[98, 20], [104, 10], [112, -2], [124, -8], [131, -14]]) + R([[40, 28], [38, 36], [30, 42], [24, 46]]) + R([[72, 30], [84, 40], [112, 56], [140, 62], [168, 65]]) + R([[-166, 65], [-150, 63], [-130, 58], [-118, 50]]) + R([[-108, 38], [-100, 22], [-86, 13], [-76, 2], [-70, -8]]);
  for (const [d, s] of Object.entries(marks)) { const [x, y] = at(...DEL_AT[d]);
    if (letters) b += `<g data-n3-letter="${esc(d)}"><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(13 * k)}" fill="#FFFFFF" stroke="${INK}" stroke-width="${f1(1.8 * k)}"/>${text(x, y + 6 * k, s, 17 * k)}</g>`;
    else { const tw = s.length * 7.6 + 10; b += `<rect x="${f1(x - tw / 2 * k)}" y="${f1(y - 9 * k)}" width="${f1(tw * k)}" height="${f1(18 * k)}" rx="${f1(5 * k)}" fill="#FFFFFF" stroke="${INK}" stroke-width="${f1(0.8 * k)}"/>${text(x, y + 5 * k, s, 13.5 * k)}`; } }
  return artBox(m.svg.replace(/width="[\d.]+"/, `width="${w}"`).replace(/height="[\d.]+"/, `height="${h}"`).replace(/<\/svg>\s*$/, b + '</svg>'), w, h);
}
/** the North Atlantic and Europe, cropped from the same land outlines: the Viking journeys; names = printed names or letters */
function vikingMap(w, places) {
  const { WORLD_MAP: M } = require('../../data/b5/world-map.js');
  const x0 = 700, x1 = 1196, y0 = at(0, 72.5)[1], y1 = at(0, 36.5)[1], k = (x1 - x0) / w, h = Math.round((y1 - y0) / k);
  const ring = (a) => { let d = ''; for (let i = 0; i < a.length; i += 2) d += (i ? 'L' : 'M') + a[i] + ' ' + a[i + 1]; return d + 'Z'; };
  const land = M.rings.map((r) => ring(r.pts) + r.holes.map((q) => ring(q.pts || q)).join('')).join('');
  const go = (pts, c, t) => route(pts, k, c, 3.4, ` data-n3-way="${t}"`);
  let b = `<rect x="${x0}" y="${f1(y0)}" width="${x1 - x0}" height="${f1(y1 - y0)}" fill="#BFDDF2"/><path d="${land}" fill="#F4F1EA" fill-rule="evenodd" stroke="${INK}" stroke-width="${f1(1 * k)}"/>`;
  for (const pts of N.SE_ISLANDS) b += `<path d="M${pts.map((p) => at(...p).map(f1).join(' ')).join('L')}Z" fill="#F4F1EA" stroke="${INK}" stroke-width="${f1(0.8 * k)}"/>`;
  b += go([[4.5, 60.5], [-4, 63], [-14, 63.6]], '#3B6FB6', 'v') + go([[-24, 64], [-32, 62], [-41, 60]], '#3B6FB6', 'v') + go([[8, 56], [4, 55.2], [0.6, 53.6]], '#3B6FB6', 'v') + go([[18, 59.2], [23, 59.6], [28.5, 59.4]], RED, 'o') + go([[31, 57.5], [30, 54], [30.4, 51.6]], RED, 'o') + go([[31.5, 49.4], [33, 46.4], [31.5, 43.5], [29.4, 41.6]], RED, 'o');
  { const [x, y] = at(14, 61.5); b += text(x, y, 'NORDEN', 15 * k); }
  for (const p of places) { const [x, y] = at(...p.at), [dx, dy] = p.l || [0, 0], s = p.text, tw = s.length * 7.9 + 10, cx = x + dx * (tw / 2 + 9) * k, cy = y + dy * 17 * k;
    b += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(4 * k)}" fill="#F2C94C" stroke="${INK}" stroke-width="${f1(1.2 * k)}"/><rect x="${f1(cx - tw / 2 * k)}" y="${f1(cy - 9 * k)}" width="${f1(tw * k)}" height="${f1(18 * k)}" rx="${f1(5 * k)}" fill="#FFFFFF" stroke="${INK}" stroke-width="${f1(0.8 * k)}"/>${text(cx, cy + 5 * k, s, 13.5 * k)}`; }
  return artBox(`<svg width="${w}" height="${h}" viewBox="${x0} ${f1(y0)} ${x1 - x0} ${f1(y1 - y0)}" data-lcs-prim="ns-art" data-n3-map="vikingar" xmlns="http://www.w3.org/2000/svg">${b}</svg>`, w, h);
}
// the projection of nordenHtml (noso-sv-2-kit.js): map units of a lon / lat
const no = ([lon, lat]) => [(lon - 4.3) * 11.28, (71.5 - lat) * 24];
const noPath = (pts) => 'M' + pts.map((p) => no(p).map(f1).join(' ')).join('L');
const badge = (p, s) => { const [x, y] = no(p); return `<circle cx="${f1(x)}" cy="${f1(y)}" r="15.2" fill="#FFFFFF" stroke="${INK}" stroke-width="2.4"/>` + text(x, y + 7.6, s, 20.8); };
/** the Nordic map with something drawn over it, inside its svg */
const nordenPlus = (w, letters, opt, over) => { const s = N.nordenHtml(w, letters, opt), h = Number(/height="(\d+)"/.exec(s)[1]); return artBox(s.replace(/<\/svg>$/, over + '</svg>'), w, h); };
/** the ice about 13 000 years ago (rough: the edge ran across southern Sweden) */
const ICE = [[4.6, 60.2], [6.2, 59.2], [8.4, 58.7], [10.6, 59.3], [11.6, 58.3], [13.4, 57.9], [15.2, 57.8], [16.8, 58.2], [19.5, 58.9], [23, 59.3], [27, 59.7], [31.9, 60.6], [31.9, 69.2], [29.5, 70.2], [25, 70.6], [20, 69.7], [16.5, 68.4], [13.5, 66.4], [11.2, 64.6], [8.2, 63], [5.2, 61.6]];
const iceMap = (w) => nordenPlus(w, {}, { compass: true }, `<path d="${noPath(ICE)}Z" fill="#FFFFFF" fill-opacity="0.94" stroke="#3B6FB6" stroke-width="5" stroke-dasharray="12 6" data-n3-ice="1"/>` + text(...no([18.5, 64.6]), 'IS', 34, '#3B6FB6') + (() => { const [x, y] = no([13.6, 55.75]); return `<circle cx="${f1(x)}" cy="${f1(y)}" r="6" fill="${RED}" stroke="${INK}" stroke-width="1.6"/>` + text(x + 12, y + 7, 'Skåne', 19, INK, 'start'); })());
/** Sápmi (rough outline, as the maps of Samiskt informationscentrum show it: from Idre to the Kola peninsula) */
const SAPMI = [[12.3, 61.9], [13.6, 62.6], [15.2, 63.6], [17.4, 64.7], [19.6, 65.5], [22.2, 66.2], [25, 66.7], [28.8, 67.3], [31.9, 67.3], [31.9, 69.6], [30.9, 70.3], [29.5, 70.75], [27.5, 71.05], [25, 71.1], [22.5, 70.75], [20.5, 70.25], [18.8, 69.95], [17.2, 69.35], [15.8, 68.65], [14.6, 68.1], [13.4, 67.1], [12.4, 66.3], [11.6, 65.4], [10.7, 64.5], [10.9, 63.6], [11.4, 62.6]];
const sapmiMap = (w, letters) => { const L = letters || {}; return nordenPlus(w, letters ? { Sverige: L.Sverige, Norge: L.Norge, Finland: L.Finland } : {}, { compass: true },
  `<path d="${noPath(SAPMI)}Z" fill="#F2C94C" fill-opacity="${letters ? 0.45 : 0}" stroke="${RED}" stroke-width="5" stroke-dasharray="11 6" data-n3-sapmi="1"/>` + (letters ? badge([30.4, 65.2], L.Ryssland) : [['Sverige', [15.6, 60.0]], ['Norge', [8.6, 60.8]], ['Finland', [25.6, 62.3]]].map(([t, p]) => text(...no(p), t, t === 'Sverige' ? 16 : 18)).join('') + ((x, y) => text(x, y, 'Ryssland', 18, INK, 'middle', ` transform="rotate(-90 ${f1(x)} ${f1(y)})" stroke="#E9DCC2" stroke-width="4" paint-order="stroke"`))(...no([31.2, 65.7]))) + text(...no([21.4, 67.5]), 'SÁPMI', 21, RED, 'middle', ' stroke="#FFFFFF" stroke-width="5" paint-order="stroke"')); };
/** Sweden, cut out of the Nordic map, with a dot for each city (bigger dot = more people) */
function swedenMap(h, marks) {
  const [vx, vy] = [-16, 52], vw = 298, vh = 348, w = Math.round(h * vw / vh), k = vh / h;
  const s = N.nordenHtml(300, {}, { compass: false, fjall: true });
  const inner = s.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '').replace(/<rect x="4" y="4"[^>]*\/><path[^>]*data-n2-country="Island"\/>/, '');
  const R = { 3: 7.4, 2: 5, 1: 2.8 };
  const b = B().STADER.map((c) => { const [x, y] = no(c.at), r = R[c.g], m = marks[c.text], one = m.length === 1, tx = x + c.d[0] * (r + 4 * k), ty = y + c.d[1] * 13 * k;
    return `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${RED}" stroke="#FFFFFF" stroke-width="1.2" data-n3-city="${esc(c.text)}" data-n3-size="${c.g}"/>` + (one ? `<circle cx="${f1(tx + c.d[0] * 10 * k)}" cy="${f1(ty)}" r="${f1(10.5 * k)}" fill="#FFFFFF" stroke="${INK}" stroke-width="1.4"/>${text(tx + c.d[0] * 10 * k, ty + 5 * k, m, 14.5 * k)}` : `<text x="${f1(tx)}" y="${f1(ty + 5 * k)}" font-family="Nunito,sans-serif" font-weight="900" font-size="${f1(13 * k)}" text-anchor="${c.d[0] < 0 ? 'end' : 'start'}" fill="${INK}" stroke="#FFFFFF" stroke-width="${f1(3 * k)}" paint-order="stroke">${esc(m)}</text>`); }).join('');
  return artBox(`<svg width="${w}" height="${h}" viewBox="${vx} ${vy} ${vw} ${vh}" data-lcs-prim="ns-art" data-n3-map="sverige" xmlns="http://www.w3.org/2000/svg">${inner}${b}</svg>`, w, h);
}
const cityLegend = (w) => K.card(`<svg width="${w - 24}" height="66" viewBox="0 0 ${w - 24} 66" data-lcs-prim="ns-art" data-s1-icon="prickar" xmlns="http://www.w3.org/2000/svg">` + [[10, 'mer än 300 000 människor'], [6.8, '100 000 till 300 000 människor'], [3.8, 'färre än 100 000 människor']].map(([r, t], i) => `<circle cx="12" cy="${11 + i * 22}" r="${r}" fill="${RED}"/>` + text(30, 16 + i * 22, t, 14.5, INK, 'start')).join('') + '</svg>', w, 78, '', 'display:flex;align-items:center;padding:0 10px;', 'l2-card l2-cream');

/* ================================================================ the timeline */
/** 12 000 f.Kr. – 2 500 e.Kr., a tick per thousand years; marks = [{ y, s }] (a letter on a stem above the line; names: the word itself, in two rows). A year of four figures has no space, a number of years has one. */
function timeline(marks, names = false) {
  const h = 126, L = 16, k = (W - 2 * L) / 14500, x = (y) => L + (y + 12000) * k, base = 58;
  const nf = (n) => (n >= 10000 ? `${Math.floor(n / 1000)} ${String(n % 1000).padStart(3, '0')}` : String(n));
  let b = `<rect x="${L}" y="${base - 5}" width="${f1(x(0) - L)}" height="10" fill="#E9DCC2"/><rect x="${f1(x(0))}" y="${base - 5}" width="${f1(W - L - x(0))}" height="10" fill="#CDE8C0"/><path d="M${L} ${base} H${W - L} M${W - L - 9} ${base - 6} L${W - L} ${base} L${W - L - 9} ${base + 6}" fill="none" stroke="${INK}" stroke-width="2.4"/>`;
  for (let y = -12000; y <= 2000; y += 1000) { const big = y % 2000 === 0; b += `<line x1="${f1(x(y))}" y1="${base - (big ? 9 : 5)}" x2="${f1(x(y))}" y2="${base + (big ? 9 : 5)}" stroke="${INK}" stroke-width="${y === 0 ? 4 : 2}"/>`; if (big && y) b += text(Math.max(x(y), 24), base + 25, nf(Math.abs(y)), 14); }
  b += text(x(0), base + 41, 'Kristi födelse', 14, RED) + `<line x1="${f1(x(0))}" y1="${base + 10}" x2="${f1(x(0))}" y2="${base + 29}" stroke="${RED}" stroke-width="1.6"/>` + text(x(-6000), base + 50, '← före Kristus (f.Kr.)', 15) + text(W - L, base + 61, 'efter Kristus (e.Kr.)', 14, INK, 'end');
  if (names) marks.forEach((m, i) => { const ty = i % 2 ? 34 : 14; b += `<g data-n3-year="${m.y}" data-n3-mark="${esc(m.s)}"><line x1="${f1(x(m.y))}" y1="${ty + 5}" x2="${f1(x(m.y))}" y2="${base}" stroke="${TEAL2}" stroke-width="2.4"/><circle cx="${f1(x(m.y))}" cy="${base}" r="4.4" fill="${TEAL2}"/>${text(x(m.y), ty, m.s, 14.5, TEAL2)}</g>`; });
  else for (const m of marks) b += `<g data-n3-year="${m.y}" data-n3-mark="${m.s}"><line x1="${f1(x(m.y))}" y1="28" x2="${f1(x(m.y))}" y2="${base}" stroke="${TEAL2}" stroke-width="2.4"/><circle cx="${f1(x(m.y))}" cy="16" r="14" fill="${TEAL2}"/>${text(x(m.y), 22, m.s, 17, '#FFFFFF')}</g>`;
  return artBox(`<svg width="${W}" height="${h}" viewBox="0 0 ${W} ${h}" data-lcs-prim="ns-art" data-s1-icon="tidslinje" xmlns="http://www.w3.org/2000/svg">${b}</svg>`, W, h);
}
const TEAL2 = '#2F6B3A';
/** how many years before the year 2000 */
const sedan = (y) => 2000 - y;
const tal = (n) => (n >= 1000 ? `${Math.floor(n / 1000)} ${String(n % 1000).padStart(3, '0')}` : String(n));

/* ================================================================ longhouse, home plan, bicycle */
/** the longhouse seen from above without its roof: people at one end, animals at the other (numbers by the caller) */
const longhouse = (w, h) => `<svg width="${w}" height="${h}" viewBox="0 0 400 ${Math.round(400 * h / w)}" data-lcs-prim="ns-art" data-s1-icon="n3-langhus" xmlns="http://www.w3.org/2000/svg"><path d="M22 14 Q200 2 378 14 Q392 70 378 126 Q200 138 22 126 Q8 70 22 14 Z" fill="#F3E2B5" stroke="${wood}" stroke-width="9"/>` +
  `<rect x="178" y="118" width="44" height="18" fill="#FFFFFF"/><path d="M178 127 H222" stroke="${INK}" stroke-width="2" stroke-dasharray="5 4"/>` + [60, 120, 180, 240, 300].map((x) => `<circle cx="${x + 10}" cy="48" r="4.4" fill="${wood}"/><circle cx="${x + 10}" cy="92" r="4.4" fill="${wood}"/>`).join('') +
  `<rect x="34" y="20" width="126" height="18" rx="3" fill="#B5805E" stroke="${INK}" stroke-width="1.6"/><ellipse cx="106" cy="70" rx="24" ry="13" fill="#8A8276" stroke="${INK}" stroke-width="1.6"/><path d="M106 56 Q118 70 106 80 Q94 70 106 56 Z" fill="#F28C38"/>` +
  [262, 296, 330].map((x) => `<path d="M${x} 16 V44 M${x} 98 V126" stroke="${wood}" stroke-width="4"/>`).join('') + [279, 313, 347].map((x) => [30, 110].map((y) => `<ellipse cx="${x}" cy="${y}" rx="11" ry="8" fill="#B5794A" stroke="${INK}" stroke-width="1.4"/><circle cx="${x}" cy="${y + (y < 60 ? 9 : -9)}" r="4.4" fill="#F4F1EA" stroke="${INK}" stroke-width="1.2"/>`).join('')).join('') + '</svg>';
/** a home from above: hall, kitchen, two rooms; two ways out (green arrows), a smoke alarm in the hall, the meeting place */
const homePlan = (w) => { const h = Math.round(w * 0.62); return artBox(`<svg width="${w}" height="${h}" viewBox="0 0 300 186" data-lcs-prim="ns-art" data-s1-icon="n3-hemplan" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="8" width="212" height="170" fill="#F4F1EA" stroke="${INK}" stroke-width="5"/>` +
  `<path d="M8 92 H70 M104 92 H124 M158 92 H220 M114 8 V50 M114 78 V92" stroke="${INK}" stroke-width="4"/>` + text(60, 40, 'kök', 15) + text(166, 34, 'vardagsrum', 15) + text(44, 160, 'sovrum', 15) + text(116, 164, 'hall', 15) +
  `<rect x="215" y="52" width="10" height="30" fill="#FFFFFF" stroke="${INK}" stroke-width="1.6"/><rect x="215" y="124" width="10" height="32" fill="#FFFFFF" stroke="${INK}" stroke-width="1.6"/>` +
  `<g fill="none" stroke="#3E7D3A" stroke-width="5" stroke-linecap="round"><path d="M140 104 V140 H238"/><path d="M140 82 V67 H238"/></g><path d="M252 140 l-15 -8 v16 z M252 67 l-15 -8 v16 z" fill="#3E7D3A"/>` +
  `<circle cx="82" cy="122" r="9" fill="#FFFFFF" stroke="${RED}" stroke-width="3"/><circle cx="82" cy="122" r="2.6" fill="${RED}"/>` + `<path d="M268 96 L286 114 M286 96 L268 114" stroke="#3B6FB6" stroke-width="6" stroke-linecap="round"/></svg>`, w, h); };
const planLegend = (w) => K.card(`<svg width="${w - 24}" height="66" viewBox="0 0 ${w - 24} 66" data-lcs-prim="ns-art" data-s1-icon="tecken" xmlns="http://www.w3.org/2000/svg"><path d="M2 11 H16" stroke="#3E7D3A" stroke-width="5"/><path d="M26 11 l-11 -7 v14 z" fill="#3E7D3A"/><circle cx="13" cy="33" r="7.4" fill="#FFFFFF" stroke="${RED}" stroke-width="3"/><circle cx="13" cy="33" r="2" fill="${RED}"/><path d="M6 48 L20 62 M20 48 L6 62" stroke="#3B6FB6" stroke-width="5" stroke-linecap="round"/>` + ['väg ut', 'brandvarnare', 'återsamlingsplats'].map((t, i) => text(36, 16 + i * 22, t, 15.5, INK, 'start')).join('') + '</svg>', w, 78, '', 'display:flex;align-items:center;padding:0 10px;', 'l2-card l2-cream');
/** a bicycle from the side; nums = { part: number } */
const BIKE_TAG = { ringklocka: [[262, 54], [196, 22]], broms: [[282, 70], [336, 30]], 'lampa fram': [[300, 98], [372, 78]], 'lampa bak': [[60, 110], [22, 66]], 'reflex i hjulet': [[331, 162], [384, 150]] };
function bike(w, nums) {
  const wheel = (cx) => `<circle cx="${cx}" cy="180" r="56" fill="none" stroke="#2E2E33" stroke-width="7"/>` + Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4 + 0.2; return `<line x1="${cx}" y1="180" x2="${f1(cx + 52 * Math.cos(a))}" y2="${f1(180 + 52 * Math.sin(a))}" stroke="#9FB4C4" stroke-width="1.6"/>`; }).join('') + `<circle cx="${cx}" cy="180" r="5" fill="#5B5B5B"/>`;
  const fr = (a, b, c, d) => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="#3B6FB6" stroke-width="7" stroke-linecap="round"/>`;
  let b = wheel(100) + wheel(300) + fr(195, 185, 100, 180) + fr(170, 100, 100, 180) + fr(195, 185, 170, 100) + fr(170, 100, 262, 104) + fr(195, 185, 268, 126) + fr(262, 104, 300, 180) +
    `<path d="M262 104 L256 66" stroke="#5B5B5B" stroke-width="6"/><path d="M236 70 Q256 58 276 60" fill="none" stroke="#2E2E33" stroke-width="7" stroke-linecap="round"/>` + `<path d="M268 66 Q282 66 290 76" fill="none" stroke="#6B6B73" stroke-width="4" stroke-linecap="round"/>` +
    `<circle cx="258" cy="55" r="7.4" fill="#E0B44C" stroke="${INK}" stroke-width="1.8"/>` + `<path d="M263 98 H280" stroke="#5B5B5B" stroke-width="4"/><rect x="278" y="89" width="20" height="17" rx="4" fill="#F4F1EA" stroke="${INK}" stroke-width="1.8"/><rect x="295" y="90" width="6" height="15" fill="#F2C94C" stroke="${INK}" stroke-width="1.2"/>` +
    `<path d="M168 100 L166 88" stroke="#5B5B5B" stroke-width="6"/><path d="M144 84 Q166 78 188 84 L184 92 L150 92 Z" fill="#2E2E33"/><path d="M168 112 H68 M96 112 L100 176" stroke="#6B6B73" stroke-width="3.4" fill="none"/><rect x="54" y="102" width="15" height="17" rx="3" fill="#D33A2C" stroke="${INK}" stroke-width="1.8"/>` +
    `<circle cx="195" cy="185" r="13" fill="none" stroke="#5B5B5B" stroke-width="3.4"/><path d="M195 185 L213 208" stroke="#5B5B5B" stroke-width="4"/><rect x="203" y="206" width="24" height="8" rx="2" fill="#2E2E33"/><path d="M195 172 L100 175 M195 198 L100 185" stroke="#6B6B73" stroke-width="1.8"/>` +
    [[331, 162], [69, 198]].map(([x, y]) => `<rect x="${x - 9}" y="${y - 6}" width="18" height="12" rx="4" fill="#F28C38" stroke="${INK}" stroke-width="1.6" transform="rotate(-30 ${x} ${y})"/>`).join('');
  for (const [p, [[ex, ey], [tx, ty]]] of Object.entries(BIKE_TAG)) b += `<g data-n3-part="${esc(p)}" data-n3-num="${nums[p]}"><line x1="${tx}" y1="${ty}" x2="${ex}" y2="${ey}" stroke="${TEAL2}" stroke-width="2.4"/><circle cx="${ex}" cy="${ey}" r="2.6" fill="${TEAL2}"/><circle cx="${tx}" cy="${ty}" r="14" fill="${TEAL2}"/>${text(tx, ty + 6.4, String(nums[p]), 18, '#FFFFFF')}</g>`;
  const h = Math.round(w * 244 / 404);
  return artBox(`<svg width="${w}" height="${h}" viewBox="0 2 404 244" data-lcs-prim="ns-art" data-s1-icon="n3-cykel" xmlns="http://www.w3.org/2000/svg">${b}</svg>`, w, h);
}

/* ================================================================ Stenåldern */

// G3-230 De första människorna (sv-so-3-059)
MODES.urtid = (lv, rng) => {
  const b = B();
  const T = [{ text: 'Människan uppstod i Afrika. Därifrån vandrade grupper av människor ut över jorden under många tusen år: först till Asien, sedan också till Europa och Australien och sist till Amerika. Pilen mot Amerika går ut till höger på kartan och kommer in till vänster, för jorden är rund. Forskarna är inte överens om alla årtal, men de är säkra på att det började i Afrika. Människorna levde av jakt, fiske och samlande.' }];
  const M = (n, h, fs) => matchPart(rng, take(rng, b.VERKTYG, n), { cardW: 260, rightW: 250, cardH: h, figSize: fs });
  const namn = Object.fromEntries(b.VARLDSDELAR.map((d) => [d, d]));
  if (lv === 1) {
    const m = M(4, 64, 54), q = askPart(rng, b.URTID_FORST, 'q1', 'row');
    return { html: page(N.part(1, 'Följ pilarna på kartan med en penna. Måla världsdelen där vandringen började.'), N.rowOf(worldHtml(540, namn), 0, 'justify-content:center'), q.html, N.part(2, 'Vad använde människorna sakerna till? Dra streck.'), m.html),
      meta: { verktyg: m.key }, extraPages: [tp('De första människorna', [facit(q.key + ' · ' + m.key), ...T])] };
  }
  if (lv === 2) {
    const ls = rng.shuffle(['A', 'B', 'C', 'D', 'E', 'F']), L = Object.fromEntries(b.VARLDSDELAR.map((d, i) => [d, ls[i]]));
    const ws = unsorted(rng, b.VARLDSDELAR, (d) => L[d]), half = (i) => wordBoxes(ws.slice(i, i + 2), ws.slice(i, i + 2).map((d) => L[d]), 'k' + (i / 2 + 1), (W - 16) / 3, 44, 6);
    const m = M(3, 60, 50);
    return { html: page(N.part(1, 'Skriv bokstaven för varje världsdel.'), N.rowOf(worldHtml(520, L, true), 0, 'justify-content:center'), N.rowOf([0, 2, 4].map(half).join(''), 8), N.part(2, 'Vad använde människorna sakerna till? Dra streck.'), m.html),
      meta: { bokstaver: ls.join(''), verktyg: m.key }, extraPages: [tp('De första människorna', [facit(joinF(b.VARLDSDELAR.map((d) => [d, L[d]])) + ' · ' + m.key), ...T])] };
  }
  const q = askPart(rng, b.URTID_SIST, 'q1', 'row'), t = tf(rng, b.URTID_SANT, 3);
  return { html: page(N.part(1, 'Följ pilarna på kartan. Kryssa sedan.'), N.rowOf(worldHtml(480, namn), 0, 'justify-content:center'), q.html, N.part(2, 'Stämmer det? Kryssa.'), t.html, N.part(3, 'Varför tror du att människorna vandrade vidare? Skriv.'), lines(2)),
    meta: { meningar: t.rows.map((r) => r[0]) }, extraPages: [tp('De första människorna', [facit(q.key + ' · ' + t.key + ' · Varför: de följde djuren de jagade, sökte mat och vatten eller flyttade när vädret ändrades.'), ...T])] };
};

// G3-231 Isen smälter: de första människorna i Norden (sv-so-3-060)
MODES.inlandsis = (lv, rng) => {
  const b = B(), ti = 'Isen smälter och människorna kommer';
  const T = [{ text: 'Under istiden låg ett tjockt istäcke över Norden. Isen smälte först i söder. För ungefär 13 000 år sedan kom de första människorna till Skåne. De följde renarna, som gav mat, skinn, ben och horn. Kartan är förenklad: den visar ungefär var isen låg när de första människorna kom.' }];
  const O = (h, fs) => orderPart(rng, b.IS_ORDNING, { cardW: 160, cardH: h, figSize: fs, cap: 'mening' });
  if (lv === 1) {
    const o = O(206, 104);
    return { html: page(N.part(1, 'Vad hände först? Skriv 1, 2, 3, 4.'), o.html, N.part(2, 'Måla landet utan is grönt. Måla isen ljuslila.'), N.rowOf(iceMap(276) + N.drawBox(W - 292, '100%', 'Rita ett djur som kom när isen var borta.', 'flex:1;min-height:300px'), 16)),
      meta: { ordning: o.key }, extraPages: [tp(ti, [facit(o.key), ...T])] };
  }
  if (lv === 2) {
    const o = O(196, 96), g = gapPart(rng, b.IS_ORD, 4, b.IS_EXTRA);
    return { html: page(N.part(1, 'Skriv 1, 2, 3, 4 i rätt ordning.'), o.html, N.part(2, 'Skriv rätt ord. Ett ord blir över.'), g.html, fill('Rita ett läger där jägarna bor.')),
      meta: { ord: g.rows.map((r) => r[1]) }, extraPages: [tp(ti, [facit(o.key + ' · ' + g.key), ...T])] };
  }
  const q1 = askPart(rng, b.IS_VAR, 'q1', 'col', W - 226), q2 = askPart(rng, b.IS_NAR, 'q2', 'col', W - 226), t = tf(rng, b.IS_SANT, 3);
  return { html: page(N.part(1, 'Titta på kartan och kryssa.'), midRow(iceMap(206) + col(W - 226, q1.html + q2.html, 10)), N.part(2, 'Stämmer det? Kryssa.'), t.html, N.part(3, 'Varför följde människorna efter renarna? Skriv.'), lines(2)),
    meta: { meningar: t.rows.map((r) => r[0]) }, extraPages: [tp(ti, [facit([q1.key, q2.key, t.key].join(' · ') + ' · Varför: renarna gav kött att äta, skinn till kläder och tält och horn och ben till verktyg.'), ...T])] };
};

// G3-734 Från jägare till bönder (sv-so-3-061)
MODES.bonder = (lv, rng) => {
  const b = B(), C = b.LEVA_COLS, ti = 'Från jägare till bönder';
  const T = [{ text: 'De första bönderna i Norden levde för ungefär 6 000 år sedan. Jägare och samlare flyttade ofta och åt det naturen gav. Bönderna bodde kvar, odlade säd och hade husdjur, men jagade och fiskade också. Ändringen gick långsamt, och olika sätt att leva fanns samtidigt.' }];
  if (lv === 1) {
    const s = sortPart(rng, b.LEVA, C, 5, (x) => x.k, { colW: 128, rowH: 56, figSize: 50, headH: 46, long: true });
    const o = orderPart(rng, b.BONDE_ORDNING, { cardW: 216, cardH: 184, figSize: 86, cap: 'mening' });
    return { html: page(N.part(1, 'Vilka lever så här på stenåldern? Kryssa.'), s.html, N.part(2, 'Hur ändrades livet? Skriv 1, 2, 3.'), o.html),
      meta: { rader: s.rows.map((r) => r.text) }, extraPages: [tp(ti, [facit(s.key + ' · ' + o.key), ...T])] };
  }
  if (lv === 2) {
    const s = sortPart(rng, b.LEVA_MENING, C, 4, (x) => x.k, { colW: 128, rowH: 48, headH: 46 }), g = gapPart(rng, b.BONDE_ORD, 4, b.BONDE_EXTRA);
    return { html: page(N.part(1, 'Vilka är det? Kryssa.'), s.html, N.part(2, 'Så levde bönderna. Skriv rätt ord. Ett ord blir över.'), g.html, fill('Rita en gård på stenåldern.')),
      meta: { rader: s.rows.map((r) => r.text), ord: g.rows.map((r) => r[1]) }, extraPages: [tp(ti, [facit(s.key + ' · ' + g.key), ...T])] };
  }
  const s = sortPart(rng, b.LEVA_MENING, C, 4, (x) => x.k, { colW: 128, rowH: 48, headH: 46 }), t = tf(rng, b.BONDE_SANT, 3);
  return { html: page(N.part(1, 'Vilka är det? Kryssa.'), s.html, N.part(2, 'Stämmer det? Kryssa.'), t.html, N.part(3, 'Varför blev livet annorlunda när människorna började odla? Skriv.'), lines(3)),
    meta: { rader: s.rows.map((r) => r.text), meningar: t.rows.map((r) => r[0]) }, extraPages: [tp(ti, [facit(s.key + ' · ' + t.key + ' · Varför: åkern måste skötas, så man bodde kvar, byggde hus och kunde spara mat.'), ...T])] };
};

// G3-232 Tidslinjen (sv-so-3-062)
MODES.tidslinje = (lv, rng) => {
  const b = B(), E = b.HANDELSER, ti = 'Tidslinjen';
  const ls = rng.shuffle(['A', 'B', 'C', 'D', 'E', 'F']), L = new Map(E.map((e, i) => [e, ls[i]]));
  const line = timeline(E.map((e) => ({ y: e.y, s: L.get(e) })));
  const T = [{ text: 'Åren före Kristus räknas baklänges: 4000 f.Kr. är längre bort från oss än 500 f.Kr. För att räkna hur länge sedan något hände före Kristus lägger man ihop: 4000 + 2000 = 6 000 år. Efter Kristus drar man ifrån: 2000 − 800 = 1 200 år. På bladet räknar vi från år 2000, så talen är ungefärliga. Årtalen gäller Norden.' }];
  const keyL = joinF(E.map((e) => [e.text, L.get(e)]));
  const cards = (n, h, fs) => { const it = unsorted(rng, take(rng, E, n), (e) => L.get(e)); return { it, html: letterCards(it, (e) => L.get(e), 'k', { cardH: h, figSize: fs }) }; };
  if (lv === 1) {
    const c = cards(4, 72, 56), s = sortPart(rng, b.TIDER, b.TIDER_COLS, 4, (x) => x.k, { colW: 92, rowH: 46, headH: 38 });
    return { html: page(N.part(1, 'Leta på tidslinjen. Skriv rätt bokstav.'), line, c.html, N.part(2, 'Är det dåtid, nutid eller framtid? Kryssa.'), s.html, fill('Rita något i framtiden.')),
      meta: { handelser: c.it.map((e) => e.text), tider: s.rows.map((r) => r.text) }, extraPages: [tp(ti, [facit(joinF(c.it.map((e) => [e.text, L.get(e)])) + ' · ' + s.key), ...T])] };
  }
  if (lv === 2) {
    const it = unsorted(rng, E.slice(), (e) => L.get(e));
    const first = rng.shuffle([[0, 0, 0], [0, 1, 1], [1, 0, 1], [1, 1, 0], [0, 1, 0], [1, 0, 0]][rng.int(0, 5)]);
    // three pairs: which came first (the smaller year); the first option is the earlier one as often as not
    const rows = take(rng, [[1, 2], [2, 3], [3, 4], [1, 3], [0, 1], [2, 4], [0, 3]], 3).map(([a, z], i) => ({ early: E[a], opts: first[i] ? [E[a], E[z]] : [E[z], E[a]] }));
    const nm = (e) => `${e.text} (${e.tid.replace('ca ', '')})`;
    const html = letterCards(it, (e) => L.get(e), 'k', { cardH: 74, figSize: 54 });
    const t = { html: N.colOf(rows.map((x, i2) => K.card(`<div data-c3-item="f${i2 + 1}" data-c3-key="${esc(nm(x.early))}" style="display:flex;width:${W - 32}px">${x.opts.map((e) => `<div style="width:${(W - 32) / 2}px">${K.opt(nm(e), e === x.early, '', 24)}</div>`).join('')}</div>`, W, 48, '', 'display:flex;align-items:center;padding:0 14px;')).join(''), 6), key: rows.map((x) => x.early.text).join(', ') };
    return { html: page(N.part(1, 'Skriv rätt bokstav från tidslinjen.'), line, html, N.part(2, 'Vad kom först? Kryssa.'), t.html),
      meta: { rader: rows.map((x) => x.early.text), bokstaver: ls.join('') }, extraPages: [tp(ti, [facit(keyL + ' · ' + t.key), ...T])] };
  }
  const calc = take(rng, E.filter((e) => e.mening), 4), rows = calc.slice(0, 3), x = calc[3], hund = sedan(x.y) / 100;
  const r = rows.map((e, i) => S3.letterRow(`${e.mening} Hur många år sedan är det?`, tal(sedan(e.y)), 'r' + (i + 1), 54, 104, 'år')).join('');
  return { html: page(N.part(1, 'Räkna hur länge sedan det var. Räkna från år 2000.'), timeline(E.map((e) => ({ y: e.y, s: e.kort })), true), K.card(N.colOf([S.word('Så räknar du'), N.sent('3000 f.Kr. → 3000 + 2000 = 5 000 år sedan', W - 32), N.sent('1000 e.Kr. → 2000 − 1000 = 1 000 år sedan', W - 32)].join(''), 1), W, 'auto', 'data-n3-text="1"', 'display:flex;align-items:center;padding:8px 14px;', 'l2-card l2-cream'), N.colOf(r, 7), N.part(2, 'Räkna om till hundratal.'), S3.letterRow(`Hur många hundra år är ${tal(sedan(x.y))} år?`, String(hund), 'h1', 50, 104), N.part(3, 'Vilken tid på tidslinjen skulle du vilja besöka? Skriv varför.'), lines(3)),
    meta: { rader: rows.map((e) => e.text), hundra: String(hund) }, extraPages: [tp(ti, [facit(joinF(rows.map((e) => [e.text, tal(sedan(e.y)) + ' år'])) + ` · ${tal(sedan(x.y))} år är ${hund} hundra år`), ...T])] };
};

/* ================================================================ Brons- och järnålder */

// G3-233 Hällristningar och brons (sv-so-3-063)
MODES.hallristning = (lv, rng) => {
  const b = B(), ti = 'Bronsåldern: brons och hällristningar';
  const T = [{ text: 'Bronsåldern i Norden var ungefär 1700–500 f.Kr. Brons är koppar blandad med lite tenn. Metallen kom hit genom byteshandel, kanske mot bärnsten och skinn. Den smältes och göts i formar. Hällristningarna knackades in i berget med sten; många finns i Tanum i Bohuslän. Ingen vet säkert vad de betyder: låt barnen tolka och motivera. Bilderna på bladet är förenklade.' }];
  const cw = (W - 12) / 2;
  if (lv === 1) {
    const it = take(rng, b.RISTNING, 4);
    const cards = it.map((x, i) => { const o = rng.shuffle([x.visar, ...x.fel]); return K.card(`${N.fig(x.f, 104)}<div data-c3-item="b${i + 1}" data-c3-key="${esc(x.visar)}" style="display:flex;flex-direction:column;gap:7px">${o.map((w) => K.opt(w, w === x.visar, '', 22)).join('')}</div>`, cw, 122, '', 'display:flex;align-items:center;gap:10px;padding:0 9px;'); }).join('');
    return { html: page(N.part(1, 'Vad visar hällristningen? Kryssa.'), `<div style="display:flex;flex-wrap:wrap;gap:10px 12px;width:${W}px">${cards}</div>`, N.part(2, 'Rita en egen hällristning. Använd bara en färg.'), fill()),
      meta: { bilder: it.map((x) => x.text) }, extraPages: [tp(ti, [facit(it.map((x) => x.visar).join(', ')), ...T])] };
  }
  if (lv === 2) {
    const it = rng.shuffle(b.RISTNING.slice()), bank = unsorted(rng, it, (x) => it.indexOf(x)), w3 = (W - 20) / 3, q = askPart(rng, b.BRONS_FRAGOR[0], 'q1', 'row');
    const cards = it.map((x, i) => K.card(`${N.fig(x.f, 92)}<div data-c3-item="b${i + 1}" data-c3-key="${esc(x.text)}">${N.field('', w3 - 20, 38)}</div>`, w3, 146, '', 'display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;')).join('');
    return { html: page(N.part(1, 'Skriv vad hällristningen visar. Orden hjälper dig.'), K.card(bank.map((x) => S.word(x.text)).join(''), W, 40, 'data-n3-bank="1"', 'display:flex;align-items:center;justify-content:space-around;padding:0 8px;', 'l2-card l2-cream'), `<div style="display:flex;flex-wrap:wrap;gap:8px 10px;width:${W}px">${cards}</div>`, N.part(2, 'Kryssa.'), q.html, fill('Rita en egen hällristning om livet i dag.')),
      meta: { bilder: it.map((x) => x.text) }, extraPages: [tp(ti, [facit(it.map((x) => x.text).join(', ') + ' · ' + q.key), ...T])] };
  }
  const it = take(rng, b.RISTNING, 2), q = askPart(rng, b.BRONS_FRAGOR[1], 'q1'), t = tf(rng, b.BRONS_SANT, 3, { ban: ['rad'], rowH: 48 });
  return { html: page(N.part(1, 'Vad kan bilderna berätta om livet på bronsåldern? Skriv.'), N.colOf(it.map((x) => N.rowOf(N.fig(x.f, 88) + `<div>${K.writeRows(2, W - 104, 42)}</div>`, 16, 'align-items:center')).join(''), 8), N.part(2, 'Kryssa.'), q.html, N.part(3, 'Stämmer det? Kryssa.'), t.html),
    meta: { bilder: it.map((x) => x.text), meningar: t.rows.map((r) => r[0]) }, extraPages: [tp(ti, [facit(joinF(it.map((x) => [x.text, x.berattar])) + ' · ' + q.key + ' · ' + t.key), ...T])] };
};

// G3-234 Järnåldern: gården och runorna (sv-so-3-064)
MODES.runor = (lv, rng) => {
  const b = B(), ti = 'Järnåldern: gården och runorna';
  const T = [{ text: 'Den yngre futharken har 16 runor och användes från slutet av järnåldern, på vikingatiden. Den har färre runor än ljud, så en runa kunde stå för flera ljud. I tabellen har runan för a också använts för ä. Runan ”r sist” stod bara sist i ord; barnen kan alltid använda den vanliga r-runan. Två prickar skiljer orden åt. Ljuden är förenklade.' }, { text: 'I långhuset bodde människorna i ena änden, runt elden, och djuren i den andra. Djuren hjälpte till att värma huset.' }];
  const byte = textCard('Saknas din bokstav? Byt så här: ' + b.RUNBYTE.replace(/~/g, '\u00A0') + '.');
  if (lv === 1) {
    const tr = take(rng, b.FUTHARK, 8), w0 = rng.pick(Object.keys(b.RUNFEL)), o = [w0, ...b.RUNFEL[w0]], ord = rng.shuffle(o.slice());
    const cw = (W - 24) / 8;
    const trace = K.card(`<svg width="${W - 24}" height="84" viewBox="0 0 ${W - 24} 84" data-lcs-prim="ns-art" data-s1-icon="spara-runor" xmlns="http://www.w3.org/2000/svg">${tr.map(([k], i) => runeG(k, i * cw + cw / 2 - 24, 2, 0.8, '#C9C2B6', 7)).join('')}</svg>`, W, 96, '', 'display:flex;align-items:center;justify-content:center;');
    const pts = [[26.5, 50], [87, 50], [50, 78], [16, 21]], lw = 372, lh = 130, ws = unsorted(rng, b.GARD_DELAR, (x) => b.GARD_DELAR.indexOf(x));
    return { html: page(N.part(1, 'Spåra runorna. Vilka ljud är det? Titta i tabellen.'), futharkKey(), trace, N.part(2, 'Vilket ord står här? Kryssa.'), K.card(runeWord(w0, 56) + `<div data-c3-item="q1" data-c3-key="${esc(w0)}" style="display:flex;gap:30px">${ord.map((x) => K.opt(x, x === w0, '', 24)).join('')}</div>`, W, 72, '', 'display:flex;align-items:center;gap:34px;padding:0 16px;'),
      N.part(3, 'Långhuset uppifrån. Skriv rätt nummer vid varje ord.'), midRow(numbered(longhouse(lw, lh), lw, lh, pts) + wordBoxes(ws, ws.map((x) => b.GARD_DELAR.indexOf(x) + 1), 'd', W - lw - 24, 42, 5), 24)),
      meta: { ord: w0, spara: tr.map((x) => x[0]).join('') }, extraPages: [tp(ti, [facit(w0 + ' · ' + b.GARD_DELAR.map((x, i) => `${i + 1} ${x}`).join(', ')), ...T])] };
  }
  if (lv === 2) {
    const ws = take(rng, b.RUNORD, 4);
    const cw = (W - 10) / 2, cards = ws.map((x, i) => K.card(`<div style="width:${cw - 170}px;display:flex;justify-content:center">${runeWord(x, 46)}</div><div data-c3-item="o${i + 1}" data-c3-key="${esc(x)}">${N.field('', 134, 40)}</div>`, cw, 66, '', 'display:flex;align-items:center;gap:8px;padding:0 10px;')).join('');
    return { html: page(N.part(1, 'Läs runorna. Skriv ordet med vanliga bokstäver.'), futharkKey(), `<div style="display:flex;flex-wrap:wrap;gap:8px 10px;width:${W}px">${cards}</div>`, N.part(2, 'Skriv ditt eget namn med runor.'), byte, fill('Mitt namn med runor:'), N.part(3, 'Skriv två saker som människorna gjorde på en gård på järnåldern.'), lines(2)),
      meta: { ord: ws }, extraPages: [tp(ti, [facit(ws.join(', ') + ' · På gården: odlade korn, skötte djuren, smidde järn, vävde tyg, lagade mat.'), ...T])] };
  }
  const me = rng.pick(b.RUNMENING), t = tf(rng, b.JARN_SANT, 3, { ban: ['runor'] });
  return { html: page(N.part(1, 'Läs runorna. Skriv meningen med vanliga bokstäver.'), futharkKey(), K.card(runeWord(me, 58), W, 74, '', 'display:flex;align-items:center;justify-content:center;', 'l2-card l2-cream'), fieldKey('Där står:', me, 'm1', W, 42), N.part(2, 'Stämmer det? Kryssa.'), t.html, N.part(3, 'Varför bodde djuren i samma hus som människorna? Skriv.'), lines(2)),
    meta: { mening: me, meningar: t.rows.map((r) => r[0]) }, extraPages: [tp(ti, [facit(me + ' · ' + t.key + ' · Varför: djuren värmde huset, och de var skyddade mot kyla, rovdjur och tjuvar.'), ...T])] };
};

// G3-235 Vikingarna: resor, fynd och myter (sv-so-3-065)
MODES.vikingar = (lv, rng) => {
  const b = B(), LB = ['sant', 'myt'], ti = 'Vikingarna: resor, fynd och myter';
  const T = [{ text: 'Vikingatiden var ungefär 800–1050 e.Kr. De flesta människor var bönder; en del reste för att handla, och en del plundrade. Holmgård heter i dag Novgorod och Miklagård heter Istanbul. Norrmän och danskar reste oftast västerut, svear oftast österut. Vi vet detta från gravar, föremål och runstenar. Hjälmarna med horn hittade konstnärer på under 1800-talet.' }];
  if (lv === 1) {
    const s = sortPart(rng, b.RESMAL, ['västerut', 'österut'], 4, (x) => x.k, { colW: 120, rowH: 48, headH: 40 });
    return { html: page(N.part(1, 'Följ vikingarnas resor på kartan med en penna.'), N.rowOf(vikingMap(610, b.RESMAL), 0, 'justify-content:center'), N.part(2, 'Åt vilket håll reste de från Norden? Titta på kartan och kryssa.'), s.html, fill('Rita ett vikingaskepp.')),
      meta: { platser: s.rows.map((r) => r.text) }, extraPages: [tp(ti, [facit(s.key), ...T])] };
  }
  if (lv === 2) {
    const m = matchPart(rng, take(rng, b.FYND, 4), { cardW: 290, rightW: 250, cardH: 52 }), t = tf(rng, b.VIKING_SANT, 5, { labels: LB, rowH: 48 });
    return { html: page(N.part(1, 'Vad berättar fyndet om vikingarna? Dra streck.'), m.html, N.part(2, 'Är det sant eller en myt? Kryssa.'), t.html, fill('Rita ett fynd som du skulle vilja gräva upp.')),
      meta: { fynd: m.key, meningar: t.rows.map((r) => r[0]) }, extraPages: [tp(ti, [facit(m.key + ' · ' + t.key), ...T])] };
  }
  const t = tf(rng, b.VIKING_SANT, 4, { labels: LB, rowH: 46 }), q = askPart(rng, turn([{ q: 'Vilken resa går österut?', opts: ['till Miklagård', 'till Island', 'till England'], right: 0 }, { q: 'Vilken resa går västerut?', opts: ['till Island', 'till Miklagård', 'till Kiev'], right: 0 }]), 'q1', 'row');
  return { html: page(N.part(1, 'Titta på kartan och kryssa.'), N.rowOf(vikingMap(450, b.RESMAL), 0, 'justify-content:center'), q.html, N.part(2, 'Är det sant eller en myt? Kryssa.'), t.html, N.part(3, 'Hur kan vi veta hur vikingarna levde? Skriv.'), lines(2)),
    meta: { meningar: t.rows.map((r) => r[0]), fraga: q.key }, extraPages: [tp(ti, [facit(q.key + ' · ' + t.key + ' · Hur vi vet: arkeologer hittar föremål, gravar och hus, och vi kan läsa runstenar.'), ...T])] };
};

// G3-236 Nordiska och grekiska gudar (sv-so-3-066)
MODES.gudar = (lv, rng) => {
  const b = B(), ti = 'Nordiska och grekiska gudar';
  const pairs = (n) => { for (;;) { const p = take(rng, b.GUDAR, n).map(([d, a, c]) => ({ l: { text: a && (rng.int(0, 1) || !c) ? a : c }, r: { text: d } })); const g = p.filter((x) => b.GUD_NAMN.some((y) => y.text === x.l.text && y.k === 0)).length; if (g > 0 && g < n) return p; } };
  const T = [{ text: 'Berättelsen om Tor och hammaren (Trymskvädet): Tor vaknar och hammaren är borta. Loke får veta att jätten Trym har gömt den djupt nere i jorden. Trym lämnar bara tillbaka den om han får gifta sig med Freja. Freja vägrar. Då klär Tor ut sig till brud och åker till Trym. På festen äter bruden en hel oxe. När Trym tar fram hammaren tar Tor den och besegrar jättarna.' },
    { text: 'Tor: åska och styrka. Oden: visdom. Frej: skörden och det som växer. Freja: kärlek. Zeus: himlen och åskan. Poseidon: havet. Afrodite: kärlek. Athena: visdom. Demeter: skörden. En gud kan styra över flera saker. Berätta om gudarna innan barnen arbetar med bladet.' }];
  if (lv === 1) {
    const s = stepPart(rng, b.HAMMAREN[0], 'n', 46), m = matchPart(rng, pairs(3), { cardW: 230, rightW: 230, cardH: 48 });
    return { html: page(N.part(1, 'Lyssna på berättelsen om Tors hammare. Skriv 1 till 5 i rätt ordning.'), s.html, N.part(2, 'Vad styr guden över? Dra streck.'), m.html, fill('Rita det du tyckte bäst om i berättelsen.')),
      meta: { gudar: m.key }, extraPages: [tp(ti, [facit(s.key + ' · ' + m.key), ...T])] };
  }
  if (lv === 2) {
    const m = matchPart(rng, pairs(4), { cardW: 230, rightW: 230, cardH: 50 }), s = sortPart(rng, b.GUD_NAMN, b.GUD_COLS, 4, (x) => x.k, { colW: 120, rowH: 44, headH: 38 });
    return { html: page(N.part(1, 'Vad styr guden över? Dra streck.'), m.html, N.part(2, 'Är det en nordisk eller en grekisk gud? Kryssa.'), s.html, N.part(3, 'Skriv vad en av gudarna på bladet kan göra.'), N.field('Guden heter:', W, 42), N.field('Guden kan:', W, 42), lines(1)),
      meta: { gudar: m.key, namn: s.rows.map((r) => r.text) }, extraPages: [tp(ti, [facit(m.key + ' · ' + s.key), ...T])] };
  }
  const s = sortPart(rng, b.JAMFOR, b.JAMFOR_COLS, 6, (x) => x.k, { colW: 92, rowH: 48, headH: 40 });
  return { html: page(N.part(1, 'Jämför Tor och Zeus. Vem passar det på? Kryssa.'), s.html, N.part(2, 'Hur förklarade människor i Norden åskan förr? Skriv.'), lines(2), N.part(3, 'Hur förklarar vi åskan i dag? Skriv.'), lines(2)),
    meta: { rader: s.rows.map((r) => r.text) }, extraPages: [tp(ti, [facit(s.key + ' · Förr: Tor åkte över himlen i sin vagn och slog med hammaren, då blixtrade och dundrade det. · I dag: åska är elektricitet i molnen; blixten är en stor gnista, och mullret är ljudet av den.'), ...T])] };
};

// G3-237 Samerna och Sápmi (sv-so-3-067)
MODES.samer = (lv, rng) => {
  const b = B(), ti = 'Samerna och Sápmi';
  const T = [{ text: 'Samerna är ett urfolk. Sápmi ligger i fyra länder: Norge, Sverige, Finland och Ryssland; gränsen på kartan är ungefärlig. I den gamla samiska religionen fanns gudar och krafter i naturen, till exempel solen (Beaivi) och jordmodern (Máttaráhkká). Nåjden var en andlig ledare och använde en trumma. En sejte är en helig plats, ofta en sten. På 1600- och 1700-talen förbjöds religionen, och många trummor togs ifrån samerna och brändes.' },
    { text: 'Läs en samisk berättelse för klassen, gärna från Samiskt informationscentrum (samer.se) eller biblioteket. Samerna är ett folk i dag, med många olika yrken: tala inte om samer bara som något förr. Låt inget barn svara för hela sitt folk.' }];
  if (lv === 1) {
    const q = askPart(rng, b.SAPMI_FRAGA, 'q1', 'col', W - 306), t = tf(rng, b.SAMER_SANT, 2, { ban: ['tid'], rowH: 50 });
    return { html: page(N.part(1, 'Måla Sápmi på kartan. Räkna länderna och kryssa.'), midRow(sapmiMap(286) + col(W - 306, q.html + N.sent('Sápmi är området där samerna har bott sedan mycket lång tid tillbaka. Samerna är ett urfolk.', W - 306), 16)), N.part(2, 'Stämmer det? Kryssa.'), t.html, fill('Rita något i naturen som är viktigt för dig.')),
      meta: { meningar: t.rows.map((r) => r[0]) }, extraPages: [tp(ti, [facit(q.key + ' · ' + t.key), ...T])] };
  }
  if (lv === 2) {
    const ls = rng.shuffle(['A', 'B', 'C', 'D']), L = Object.fromEntries(b.SAPMI_LANDER.map((c, i) => [c, ls[i]])), ws = unsorted(rng, b.SAPMI_LANDER, (c) => L[c]), g = gapPart(rng, b.SAMER_ORD, 4, b.SAMER_EXTRA, 'o', { rowH: 48 });
    return { html: page(N.part(1, 'Sápmi ligger i fyra länder. Skriv bokstaven för varje land.'), midRow(sapmiMap(206, L) + wordBoxes(ws, ws.map((c) => L[c]), 'k', W - 250, 50, 9), 44), N.part(2, 'Skriv rätt ord. Ett ord blir över.'), g.html, fill('Rita något från en samisk berättelse.')),
      meta: { bokstaver: ls.join(''), ord: g.rows.map((r) => r[1]) }, extraPages: [tp(ti, [facit(joinF(b.SAPMI_LANDER.map((c) => [c, L[c]])) + ' · ' + g.key), ...T])] };
  }
  const t = tf(rng, b.SAMER_SANT, 4, { rowH: 48 });
  return { html: page(N.part(1, 'Stämmer det? Kryssa.'), t.html, N.part(2, 'Skriv om en samisk berättelse som du har hört.'), N.field('Den handlar om:', W, 42), N.field('Detta händer:', W, 42), lines(3), N.part(3, 'Varför togs många trummor ifrån samerna förr? Skriv.'), lines(2)),
    meta: { meningar: t.rows.map((r) => r[0]) }, extraPages: [tp(ti, [facit(t.key + ' · Trummorna: kyrkan och staten ville att samerna skulle bli kristna och förbjöd den samiska religionen.'), ...T])] };
};

/* ================================================================ Trygghet i samhället */

// G3-238 Samhällets viktiga funktioner (sv-so-3-068)
MODES.samhallet = (lv, rng) => {
  const b = B(), ti = 'Vem hjälper dig i samhället?';
  const T = [{ text: 'Kommunen har ansvar för bland annat skolan, biblioteket och räddningstjänsten, regionen för vården och staten för polisen. Det mesta betalas med skatt. Larmnumret är 112 när det är bråttom; 1177 ger råd om vård; 114 14 går till polisen när det inte är bråttom.' }];
  const rows = (n) => take(rng, b.HJALP, n).map((x) => ({ namn: x.namn, f: x.f, sit: rng.pick(x.sit) }));
  const key = (r) => joinF(r.map((x) => [x.sit, x.namn]));
  if (lv === 1) {
    const r = rows(4), m = matchPart(rng, r.map((x) => ({ l: { text: x.sit, long: true }, r: { text: x.namn, f: x.f } })), { cardW: 290, rightW: 290, cardH: 74, figSize: 60 }), q = askPart(rng, b.SKATT_FRAGA, 'q1', 'row');
    return { html: page(N.part(1, 'Vem hjälper till? Dra streck.'), m.html, N.part(2, 'Kryssa.'), q.html, fill('Rita en plats i närheten där människor kan få hjälp.')),
      meta: { rader: r.map((x) => x.sit) }, extraPages: [tp(ti, [facit(key(r) + ' · ' + q.key), ...T])] };
  }
  if (lv === 2) {
    const r = rows(5), left = b.HJALP.find((x) => !r.some((y) => y.namn === x.namn)), q = askPart(rng, b.SKATT_FRAGA, 'q1', 'row');
    const g = gapPart(rng, r.map((x) => [x.sit, x.namn]), 5, [left.namn], 'o', { boxW: 230, rowH: 52 });
    return { html: page(N.part(1, 'Vem hjälper till? Skriv rätt ord. Ett ord blir över.'), g.html, N.part(2, 'Kryssa.'), q.html, fill('Rita en enkel karta över din hemort. Märk ut skolan och vården.')),
      meta: { rader: g.rows.map((x) => x[0]) }, extraPages: [tp(ti, [facit(g.key + ' · ' + q.key), ...T])] };
  }
  const t = tf(rng, b.SAMHALLE_SANT, 4, { rowH: 48 }), u = take(rng, b.UTAN, 2);
  return { html: page(N.part(1, 'Stämmer det? Kryssa.'), t.html, N.part(2, u[0][0]), lines(3), N.part(3, u[1][0]), lines(3)),
    meta: { meningar: t.rows.map((r) => r[0]), utan: u.map((x) => x[0]) }, extraPages: [tp(ti, [facit(t.key + ' · ' + u.map((x) => x[1]).join(' · ')), ...T])] };
};

// G2-686 Ring 112 (sv-so-3-069)
MODES.larm112 = (lv, rng) => {
  const b = B(), ti = 'Ring 112';
  const safe = N.safety('Ring 112 när någon är i fara. Är du osäker? Ring ändå. Lägg inte på innan de säger till. Ring aldrig på skoj.');
  const T = [{ text: '112 är för nödlägen: fara för liv, egendom eller miljö, eller ett brott som pågår. 114 14 går till polisen när det inte är bråttom. 1177 ger råd om vård. SOS Alarm frågar vad som har hänt, var du är och vem som behöver hjälp. Den som ringer ska svara lugnt och inte lägga på.' }, saf('Öva samtalet med en leksakstelefon eller med handen. Ring aldrig 112 på låtsas.')];
  const fh = (list, id) => askPart(rng, turn(list), id);
  if (lv === 1) {
    const rows = pick(rng, b.LARM.map((x) => ({ text: x.text, key: x.k === 0 ? 0 : 1 })), 5, (x) => x.key, [0, 1], 2), q = fh(b.FORSTA_HJALP, 'q1');
    return { html: page(N.part(1, 'Ska du ringa 112? Kryssa.'), N.sortTable({ cols: ['ring 112', 'inte 112'], rows, colW: 106, rowH: 52, headH: 40, gap: 6 }), N.part(2, 'Första hjälpen. Kryssa.'), q.html, fill('Rita dig själv när du ringer 112.'), safe),
      meta: { rader: rows.map((r) => r.text) }, extraPages: [tp(ti, [facit(joinF(rows.map((r) => [r.text, r.key ? 'inte 112' : 'ring 112'])) + ' · ' + q.key), ...T])] };
  }
  const c = rng.pick(b.SAMTAL);
  const samtal = textCard(c.sit) + fieldKey('Vad har hänt?', c.vad, 'c1') + fieldKey('Var är du?', c.var, 'c2') + fieldKey('Hur många är skadade eller sjuka?', c.antal, 'c3', W, 42, 280);
  const keyS = `Vad: ${c.vad} Var: ${c.var}. Hur många: ${c.antal}`;
  if (lv === 2) {
    const s = sortPart(rng, b.LARM, b.LARM_COLS, 5, (x) => x.k, { colW: 86, rowH: 47, headH: 36 });
    const info = textCard('112: nödläge eller ett brott som pågår. 114 14: polisen, när det inte är bråttom. 1177: råd om vård.');
    return { html: page(N.part(1, 'Vilket nummer ringer du? Kryssa.'), info, s.html, N.part(2, 'Du ringer 112. Läs och skriv vad du svarar.'), samtal, safe),
      meta: { rader: s.rows.map((r) => r.text), samtal: c.var }, extraPages: [tp(ti, [facit(s.key + ' · ' + keyS), ...T])] };
  }
  const q = fh(b.FORSTA_HJALP, 'q1');
  return { html: page(N.part(1, 'Du ringer 112. Läs och skriv vad du svarar.'), samtal, N.part(2, 'Första hjälpen. Kryssa.'), q.html, N.part(3, 'Vad gör du medan du väntar på hjälpen? Skriv minst två saker.'), lines(3), safe),
    meta: { samtal: c.var, hjalp: q.key }, extraPages: [tp(ti, [facit(keyS + ' · ' + q.key + ' · Medan du väntar: stannar på en säker plats, pratar lugnt med den som är skadad, håller hen varm, ropar på en vuxen, möter ambulansen.'), ...T])] };
};

// G3-607 Om det brinner (sv-so-3-070)
MODES.utrymning = (lv, rng) => {
  const b = B(), ti = 'Om det brinner: två vägar ut';
  const safe = N.safety('Är du inne och det brinner: ta dig ut, stäng dörren och ring 112.');
  const T = [{ text: 'Gör en lugn genomgång och öva skolans utrymning. Barnen ritar sitt hem uppifrån med hjälp hemifrån. Alla hem ska ha en brandvarnare och helst två vägar ut; i en lägenhet kan den andra vägen vara ett fönster eller en balkong där räddningstjänsten når. Finns det rök i trappan i ett flerfamiljshus stannar man i lägenheten, stänger dörren, ringer 112 och visar sig i fönstret (råd från räddningstjänsten och Myndigheten för civilt försvar, tidigare MSB).' }, saf('Tala lugnt. Ett barn ska aldrig släcka själv. Ett barn som har varit med om en brand behöver inte berätta. Barnen övar aldrig på att klättra ut.')];
  if (lv === 1) {
    const q = askPart(rng, b.BRAND_FRAGOR[0], 'q1');
    return { html: page(N.part(1, 'Titta på planen. Räkna de gröna pilarna.'), midRow(homePlan(300) + col(W - 330, planLegend(W - 330) + K.card(`<div style="flex:1">${N.sent('Hur många vägar ut finns det?', W - 330 - 90)}</div><div data-c3-item="p1" data-c3-key="2">${S.numBox(40)}</div>`, W - 330, 58, '', 'display:flex;align-items:center;gap:8px;padding:0 12px;'), 12), 30), N.part(2, 'Rita ditt hem uppifrån. Rita en väg ut med en grön pil.'), fill(), N.part(3, 'Kryssa.'), q.html, safe),
      meta: { vagar: '2' }, extraPages: [tp(ti, [facit('2 · ' + q.key), ...T])] };
  }
  if (lv === 2) {
    const o = stepPart(rng, b.BRAND_STEG, 'n', 46);
    return { html: page(N.part(1, 'Vad gör man när det brinner? Skriv 1 till 4 i rätt ordning.'), o.html, N.part(2, 'Rita ditt hem uppifrån. Rita två vägar ut och alla brandvarnare.'), N.rowOf(planLegend(250) + `<div style="display:flex;flex-direction:column;justify-content:flex-end">${N.field('Vi samlas vid:', W - 266, 42)}</div>`, 16), fill(), safe),
      meta: { steg: '4' }, extraPages: [tp(ti, [facit(o.key), { text: 'Rädda – varna – larma – släck är räddningstjänstens minnesregel. Är det bråttom gör man flera saker samtidigt.' }, ...T])] };
  }
  const t = tf(rng, b.BRAND_SANT, 3, { rowH: 48 }), q = askPart(rng, b.BRAND_FRAGOR[1], 'q1');
  return { html: page(N.part(1, 'Stämmer det? Kryssa.'), t.html, N.part(2, 'Kryssa.'), q.html, N.part(3, 'Du bor i en lägenhet. Det är rök i trappan. Vad gör du? Skriv.'), lines(3), N.part(4, 'Var samlas ni om det brinner hemma, och varför just där?'), lines(2), safe.replace('Är du inne och det brinner: ta dig ut, stäng dörren och ring 112.', 'Försök aldrig släcka själv. Ropa på en vuxen och ring 112.')),
    meta: { meningar: t.rows.map((r) => r[0]) }, extraPages: [tp(ti, [facit(t.key + ' · ' + q.key + ' · Rök i trappan: stannar i lägenheten, stänger dörren, ringer 112 och ställer mig vid ett fönster eller på balkongen.'), ...T])] };
};

// G3-882 Trygg på nätet (sv-so-3-071)
MODES.nettrygg = (lv, rng) => {
  const b = B(), LB = ['okej', 'inte okej'], ti = 'Trygg på nätet';
  const T = [{ text: 'Samtala om att samma regler gäller på nätet som på skolgården. Lösenordet delar man inte med kompisar; en förälder får veta det. Man frågar alltid innan man skickar en bild på någon. Det är aldrig barnets fel om någon är elak eller lurar det på nätet, och det är alltid rätt att berätta. Bris (116 111) svarar barn gratis, varje dag.' }];
  const T2 = (n, ban, id = 's') => tf(rng, b.NAT, n, { ban, labels: LB, rowH: 52, id });
  if (lv === 1) {
    const t = T2(5, ['vuxen']), q = askPart(rng, b.NAT_FRAGA, 'q1');
    return { html: page(N.part(1, 'Är det okej eller inte okej? Kryssa.'), t.html, N.part(2, 'Kryssa.'), q.html, fill('Rita en vuxen som du kan berätta för.')),
      meta: { meningar: t.rows.map((r) => r[0]) }, extraPages: [tp(ti, [facit(t.key + ' · ' + q.key), ...T])] };
  }
  if (lv === 2) {
    const rows = take(rng, b.NAT_ORD, 4), ban = rows.map((r) => r[2]), t = T2(3, [...ban, ...(ban.includes('ord') ? [] : [])]), g = gapPart(rng, rows, 4, b.NAT_EXTRA, 'o', { rowH: 50 });
    return { html: page(N.part(1, 'Är det okej eller inte okej? Kryssa.'), t.html, N.part(2, 'Nätregler. Skriv rätt ord. Ett ord blir över.'), g.html, fill('Rita en skylt med en av nätreglerna.')),
      meta: { meningar: t.rows.map((r) => r[0]), ord: g.rows.map((r) => r[1]) }, extraPages: [tp(ti, [facit(t.key + ' · ' + g.key), ...T])] };
  }
  const t = T2(4, ['bild']);
  return { html: page(N.part(1, 'Är det okej eller inte okej? Kryssa.'), t.html, N.part(2, 'Varför ska du fråga innan du skickar en bild på en kompis? Skriv.'), lines(3), N.part(3, 'Skriv två nätregler som ni kan ha i klassen.'), N.field('1.', W, 44), N.field('2.', W, 44), N.safety('Vill du prata med någon? Ring Bris på 116 111. Det är gratis.')),
    meta: { meningar: t.rows.map((r) => r[0]) }, extraPages: [tp(ti, [facit(t.key + ' · Varför fråga: kompisen bestämmer själv över sin bild, och en bild på nätet kan spridas och är svår att ta bort.'), ...T])] };
};

// G3-468 Kan man lita på det? (sv-so-3-072)
MODES.kallkritik = (lv, rng) => {
  const b = B(), k = turn(b.KALLOR), ti = 'Kan man lita på texten?', kinds = ['bok', 'reklam', 'inlagg'];
  const o = S.mix(rng, 3).map((i) => kinds[i]), ABC = ['A', 'B', 'C'], kI = (q) => kinds.indexOf(q);
  const T = [{ text: `Tre texter om samma djur: ${k.djur}. Fråga alltid: Vem har skrivit? Varför? Går det att kolla på fler ställen? En uppslagsbok skrivs och granskas av personer som kan ämnet. Reklam vill sälja. Ett inlägg från en okänd person kan vara sant, men vi vet inte vem som har skrivit eller hur personen vet det. Påståendet i inlägget är påhittat.` }];
  const cards = (src) => N.colOf(o.map((q, i) => textCard(k[q], { head: `Text ${ABC[i]}${src ? ' · Från: ' + b.KALLA_NAMN[q] : ''}` })).join(''), 7);
  const start = (q) => `”${k[q].split(' ').slice(0, 2).join(' ')} …”`;
  // the options quote the texts: a letter would be another answer on every copy
  const best = { q: `Vilken text om ${k.djur} litar du mest på?`, opts: o.map(start), right: o.indexOf('bok') };
  const table = (cols, id = 'r') => N.sortTable({ cols, rows: o.map((q, i) => ({ text: `Text ${ABC[i]}: ${start(q)}`, key: kI(q) })), colW: 138, rowH: 42, headH: 40, gap: 5, id });
  const keyT = joinF(o.map((q, i) => ['Text ' + ABC[i], b.KALLA_COLS[kI(q)]]));
  if (lv === 1) {
    const q = askPart(rng, best, 'q1', 'row');
    return { html: page(N.part(1, `Läs tre texter om ${k.djur}.`), cards(false), N.part(2, 'Var kommer texten ifrån? Kryssa.'), table(b.KALLA_COLS), N.part(3, 'Kryssa.'), q.html, N.rowOf(N.fig(k.f, 96) + N.drawBox(W - 112, '100%', `Rita ${k.djur}.`, 'flex:1;min-height:96px'), 16)),
      meta: { djur: k.djur, ordning: o.join('-') }, extraPages: [tp(ti, [facit(keyT + ' · ' + q.key), ...T])] };
  }
  if (lv === 2) {
    const why = b.VARFOR_COLS;
    return { html: page(N.part(1, `Läs tre texter om ${k.djur}.`), cards(true), N.part(2, 'Vem har skrivit texten? Skriv.'), N.colOf(o.map((q, i) => fieldKey(`Text ${ABC[i]}:`, b.KALLA_NAMN[q], 'v' + (i + 1), W, 40, 64)).join(''), 2), N.part(3, 'Varför är texten skriven? Kryssa.'), table(why)),
      meta: { djur: k.djur, ordning: o.join('-') }, extraPages: [tp(ti, [facit(joinF(o.map((q, i) => ['Text ' + ABC[i], b.KALLA_NAMN[q] + ', ' + why[kI(q)]]))), ...T])] };
  }
  const t = tf(rng, b.KALL_SANT, 3, { rowH: 46 });
  return { html: page(N.part(1, `Läs tre texter om ${k.djur}.`), cards(true), N.part(2, 'Vilken text litar du mest på? Skriv varför.'), lines(2, 38), N.part(3, 'Hur kan du kolla om inlägget på nätet stämmer? Skriv.'), lines(2, 38), N.part(4, 'Stämmer det? Kryssa.'), t.html),
    meta: { djur: k.djur, meningar: t.rows.map((r) => r[0]) }, extraPages: [tp(ti, [facit(`Text ${ABC[o.indexOf('bok')]}: den kommer från en uppslagsbok, skriven av någon som kan ämnet · Kolla: jag läser i en bok eller på flera säkra sidor, eller frågar någon som vet · ` + t.key), ...T])] };
};

/* ================================================================ Världen och människor som flyttar */

// G3-239 Människor flyttar (sv-so-3-074)
MODES.flytta = (lv, rng) => {
  const b = B(), ti = 'Varför flyttar människor?';
  const T = [{ text: 'Människor flyttar av många skäl: arbete, kärlek, studier, krig eller en naturkatastrof. Den som väljer att flytta kan planera; den som flyr måste ge sig av snabbt. Barnen på bladet är påhittade.' }, { text: 'Var varsam: fråga aldrig ett barn om dess egen flykt. Den som vill berätta om en flytt får göra det, och ingen måste.' }];
  const story = (n, list = b.ORSAKER) => take(rng, list, n).map((o) => rng.pick(b.FLYTT.filter((x) => x.sk === o)));
  if (lv === 1) {
    const r = story(5), m = matchPart(rng, r.map((x) => ({ l: { text: x.text, long: true }, r: { text: x.sk } })), { cardW: 420, rightW: 180, cardH: 68 });
    return { html: page(N.part(1, 'Varför flyttar de? Dra streck till orsaken.'), m.html, N.part(2, 'Rita en sak som du skulle ta med dig om du flyttade.'), fill()),
      meta: { rader: r.map((x) => x.text) }, extraPages: [tp(ti, [facit(m.key), ...T])] };
  }
  if (lv === 2) {
    const r = story(4), left = b.ORSAKER.find((o) => !r.some((x) => x.sk === o)), g = gapPart(rng, r.map((x) => [x.text, x.sk]), 4, [left], 'o', { boxW: 230, rowH: 62 });
    const rest = b.FLYTT.filter((x) => !r.includes(x)), rows = pick(rng, rest.map((x) => ({ text: x.text, key: x.ut ? 1 : 0 })), 3, (x) => x.key, [0, 1], 1);
    return { html: page(N.part(1, 'Varför flyttar de? Skriv orsaken. Ett ord blir över.'), g.html, N.part(2, 'Flyttar de inom landet eller till ett annat land? Kryssa.'), N.sortTable({ cols: b.FLYTT_COLS, rows, colW: 112, rowH: 64, headH: 46, gap: 6 })),
      meta: { rader: g.rows.map((x) => x[0]), land: rows.map((x) => x.text) }, extraPages: [tp(ti, [facit(g.key + ' · ' + joinF(rows.map((x) => [x.text, b.FLYTT_COLS[x.key]]))), ...T])] };
  }
  const s = take(rng, [rng.pick(b.FLYTT.filter((x) => x.sk === 'krig')), rng.pick(b.FLYTT.filter((x) => x.sk !== 'krig'))], 2);
  return { html: page(N.part(1, 'Läs berättelserna. Skriv varför de flyttar.'), N.colOf(s.map((x, i) => textCard(x.text) + fieldKey(`Orsak ${i + 1}:`, x.sk, 'o' + (i + 1), W, 42)).join(''), 6), N.part(2, 'Vad kan vara svårt när man kommer till en ny plats? Skriv.'), lines(2), N.part(3, 'Vad kan vara bra med att flytta? Skriv.'), lines(2), N.part(4, 'Hur skiljer sig en flykt från en vanlig flytt? Skriv.'), lines(2)),
    meta: { rader: s.map((x) => x.text) }, extraPages: [tp(ti, [facit(s.map((x) => x.sk).join(', ') + ' · Svårt: sakna vänner och släkt, lära sig ett nytt språk. · Bra: nya vänner, arbete, trygghet. · Skillnad: den som flyr väljer inte själv, måste skynda sig och kan inte ta med så mycket.'), ...T])] };
};

// G3-240 Var bor människorna? (sv-so-3-075)
MODES.befolkning = (lv, rng) => {
  const b = B(), ti = 'Var bor människorna i Sverige?';
  const T = [{ text: 'Störst är Stockholm (nära en miljon), Göteborg (ungefär 600 000) och Malmö (ungefär 360 000). Uppsala har ungefär 250 000, Umeå ungefär 130 000 och Kiruna ungefär 22 000 invånare. Alla siffror gäller hela kommunen. Många bor i söder och vid kusten: där finns hamnar, jordbruksmark, jobb och ett mildare klimat. I fjällen och i norra Sveriges inland är vintern lång och avstånden stora. Trianglerna på kartan är fjällen.' }];
  const names = Object.fromEntries(b.STADER.map((c) => [c.text, c.text]));
  const M = (n, h, fs) => matchPart(rng, take(rng, b.GER, n), { cardW: 230, rightW: 270, cardH: h, figSize: fs });
  if (lv === 1) {
    const w = W - 312, q1 = askPart(rng, b.BO_FRAGOR[0], 'q1', 'col', w), q2 = askPart(rng, b.BO_FRAGOR[1], 'q2', 'col', w), m = M(4, 58, 50);
    return { html: page(N.part(1, 'Stora prickar visar var många bor. Titta på kartan och kryssa.'), midRow(swedenMap(330, names) + col(w, cityLegend(w) + q1.html + q2.html, 9), 26), N.part(2, 'Vad ger platsen människorna? Dra streck.'), m.html),
      meta: { platser: m.key }, extraPages: [tp(ti, [facit(q1.key + ', ' + q2.key + ' · ' + m.key), ...T])] };
  }
  if (lv === 2) {
    const ls = rng.shuffle(['A', 'B', 'C', 'D', 'E', 'F']), L = Object.fromEntries(b.STADER.map((c, i) => [c.text, ls[i]])), ws = unsorted(rng, b.STADER.map((c) => c.text), (c) => L[c]), w = W - 306;
    const pair = (i) => wordBoxes(ws.slice(i, i + 3), ws.slice(i, i + 3).map((c) => L[c]), i ? 'l' : 'k', (w - 10) / 2, 50, 8);
    const s = sortPart(rng, b.BO_PLATSER, b.BO_COLS, 5, (x) => x.k, { colW: 128, rowH: 44, headH: 38 });
    return { html: page(N.part(1, 'Skriv bokstaven för varje stad. Ta hjälp av en karta.'), midRow(swedenMap(310, L) + col(w + 11, cityLegend(w) + N.rowOf(pair(0) + pair(3), 10).replace(`width:${W}px`, `width:${w}px`), 12), 26), N.part(2, 'Bor det många eller få här? Kryssa.'), s.html),
      meta: { bokstaver: ls.join(''), platser: s.rows.map((r) => r.text) }, extraPages: [tp(ti, [facit(joinF(b.STADER.map((c) => [c.text, L[c.text]])) + ' · ' + s.key), ...T])] };
  }
  const w = W - 236, q = askPart(rng, b.BO_FRAGOR[2], 'q1', 'col', w), t = tf(rng, b.BO_SANT, 3, { ban: ['vatten', 'stor'], rowH: 44 });
  return { html: page(N.part(1, 'Titta på kartan och kryssa.'), midRow(swedenMap(244, names) + col(w, cityLegend(w) + q.html, 12), 26), N.part(2, 'Stämmer det? Kryssa.'), t.html, N.part(3, 'Varför bor det så många i söder och vid kusten? Skriv.'), lines(2), N.part(4, 'Varför bor det få i fjällen? Skriv.'), lines(2)),
    meta: { meningar: t.rows.map((r) => r[0]) }, extraPages: [tp(ti, [facit(q.key + ' · ' + t.key + ' · Söder och kusten: hamnar, bra åkermark, många jobb, mildare väder. · Fjällen: kallt, lång vinter, svårt att odla, långt till skola, affär och jobb.'), ...T])] };
};

// G3-241 Nyheter för barn (sv-so-3-076)
MODES.nyhet = (lv, rng) => {
  const b = B(), n = turn(b.NYHETER), Q = b.NYHET_FRAGOR, ti = 'Läs och skriv en nyhet';
  const T = [{ text: 'Titta gärna på ett inslag i Lilla Aktuellt eller läs en barntidning först. En nyhet berättar vad som har hänt och svarar på: vem, vad, var, när och varför. En åsikt är vad någon tycker. Reklam vill sälja något. Nyheterna på bladet är påhittade.' }];
  const art = textCard(n.text, { head: n.rubrik });
  const five = ['vem', 'vad', 'var', 'nar', 'varfor'], keyF = joinF(five.map((x) => [Q[x].replace('?', ''), n[x] + (lv === 2 && x === 'vem' && n.vemOk ? n.vemOk : '')]));
  const sort = (k, h) => sortPart(rng, b.NYHET_ART, b.NYHET_COLS, k, (x) => x.k, { colW: 86, rowH: h, headH: 38 });
  if (lv === 1) {
    const qs = ['vem', 'vad', 'var', 'nar'].map((x, i) => askPart(rng, { q: Q[x], opts: [n[x], ...n.fel[x]], right: 0 }, 'q' + (i + 1), 'row'));
    return { html: page(N.part(1, 'Läs nyheten.'), art, N.part(2, 'Svara på frågorna. Kryssa.'), N.colOf(qs.map((q) => q.html).join(''), 7), fill('Rita en bild till nyheten.')),
      meta: { nyhet: n.rubrik }, extraPages: [tp(ti, [facit(keyF), ...T])] };
  }
  if (lv === 2) {
    const s = sort(3, 46);
    return { html: page(N.part(1, 'Läs nyheten.'), art, N.part(2, 'Svara med några ord.'), N.colOf(five.map((x, i) => fieldKey(Q[x], n[x], 'f' + (i + 1), W, 42)).join(''), 3), N.part(3, 'Är det en nyhet, en åsikt eller reklam? Kryssa.'), s.html),
      meta: { nyhet: n.rubrik, rader: s.rows.map((r) => r.text) }, extraPages: [tp(ti, [facit(keyF + ' · ' + s.key), ...T])] };
  }
  const s = sort(4, 46);
  return { html: page(N.part(1, 'Är det en nyhet, en åsikt eller reklam? Kryssa.'), s.html, N.part(2, 'Skriv en egen nyhet från skolan. Berätta vem, vad, var, när och varför.'), N.field('Rubrik:', W, 44), lines(5, 42), fill('Bild till nyheten')),
    meta: { rader: s.rows.map((r) => r.text) }, extraPages: [tp(ti, [facit(s.key + ' · Den egna nyheten: kontrollera att alla fem frågorna får ett svar och att texten är sann.'), ...T])] };
};

/* ================================================================ Hållbar framtid */

// G3-731 Cykla säkert (sv-so-3-079)
MODES.cykel = (lv, rng) => {
  const b = B(), ti = 'Cykla säkert', D = b.CYKEL_DELAR;
  const safe = N.safety('Träna på skolgården, inte i trafiken. Ta alltid på dig hjälmen.');
  const T = [{ text: 'En cykel ska ha broms och ringklocka. I mörker ska den ha vit eller gul lampa fram, röd lampa bak och reflexer: vit fram, röd bak och orange eller vita på sidorna. Barn under 15 år ska ha hjälm. Hjälmen sitter rakt, täcker pannan och är spänd under hakan. (Transportstyrelsen)' }, { text: 'Rätt i en korsning: jag saktar ner, ser mig om bakåt, ger tecken med armen, tittar åt båda hållen och väntar tills det är fritt. En cykel släpper inte ut några avgaser.' }, saf('Cykelträning sker på skolgården, med hjälm och med en vuxen.')];
  const nums = {}; rng.shuffle([1, 2, 3, 4, 5]).forEach((x, i) => { nums[D[i]] = x; });
  const keyN = joinF(D.map((d) => [d, nums[d]]));
  if (lv === 1) {
    const ws = unsorted(rng, take(rng, D, 4), (d) => nums[d]), rightA = rng.int(0, 1) === 0, pics = rightA ? ['n3-hjalm-ratt', 'n3-hjalm-fel'] : ['n3-hjalm-fel', 'n3-hjalm-ratt'], hl = rightA ? 'bild A' : 'bild B';
    const t = tf(rng, b.CYKEL_SAK, 3, { labels: ['säkert', 'farligt'], ban: ['lampa', 'broms'], rowH: 48 });
    return { html: page(N.part(1, 'Skriv rätt nummer vid varje del.'), midRow(bike(420, nums) + wordBoxes(ws, ws.map((d) => nums[d]), 'd', W - 444, 52, 9), 24), N.part(2, 'Vem har hjälmen på rätt sätt? Kryssa.'),
      N.rowOf(`<div data-c3-item="h1" data-c3-key="${hl}" style="display:flex;gap:12px">` + pics.map((p, i) => K.card(`${N.fig({ sym: p }, 104)}${K.opt('bild ' + 'AB'[i], ('bild ' + 'AB'[i]) === hl, '', 24)}`, (W - 12) / 2, 120, '', 'display:flex;align-items:center;justify-content:center;gap:26px;')).join('') + '</div>', 0), N.part(3, 'Är det säkert eller farligt? Kryssa.'), t.html, safe),
      meta: { delar: ws, hjalm: hl, meningar: t.rows.map((r) => r[0]) }, extraPages: [tp(ti, [facit(joinF(ws.map((d) => [d, nums[d]])) + ' · ' + hl + ' · ' + t.key), ...T])] };
  }
  if (lv === 2) {
    const inv = [1, 2, 3, 4, 5].map((x) => D.find((d) => nums[d] === x)), bank = unsorted(rng, D, (d) => nums[d]), t = tf(rng, b.CYKEL_SANT, 3, { rowH: 48 });
    return { html: page(N.part(1, 'Skriv vad delarna heter. Orden hjälper dig.'), K.card(bank.map((x) => S.word(x)).join(''), W, 40, 'data-n3-bank="1"', 'display:flex;align-items:center;justify-content:space-around;padding:0 8px;', 'l2-card l2-cream'), midRow(bike(410, nums) + col(W - 430, inv.map((d, i) => fieldKey(`${i + 1}`, d, 'd' + (i + 1), W - 430, 46, 18)).join(''), 3), 20), N.part(2, 'Stämmer det? Kryssa.'), t.html, fill('Rita dig själv på cykel med hjälm.'), safe),
      meta: { delar: inv, meningar: t.rows.map((r) => r[0]) }, extraPages: [tp(ti, [facit(keyN + ' · ' + t.key), ...T])] };
  }
  const q = askPart(rng, turn(b.CYKEL_TECKEN), 'q1'), t = tf(rng, b.CYKEL_SANT, 3, { rowH: 44, ban: ['miljo'] });
  return { html: page(N.part(1, 'Stämmer det? Kryssa.'), t.html, N.part(2, 'Kryssa.'), q.html, N.part(3, 'Du kommer till en korsning. Vad gör du? Skriv minst tre saker.'), lines(4), N.part(4, 'Varför är det bra för miljön att cykla? Skriv.'), lines(2), safe),
    meta: { tecken: q.key, meningar: t.rows.map((r) => r[0]) }, extraPages: [tp(ti, [facit(t.key + ' · ' + q.key + ' · Miljön: cykeln behöver ingen bensin och släpper inte ut avgaser.'), ...T])] };
};

module.exports = { MODES, WAITS };
