/**
 * _vf-words.js: in a row of statements to judge (sant / usant, stämmer / stämmer inte, waar / niet waar, vrai / faux, and yes / no after a statement)
 * no word tells the answer (coordinator, 23 December 2026). Shared by the gates of the world pages: verify-no-world-1/2/3, verify-sv-world-1/2/3, verify-nl-world-1/2/3.
 * The limits are those of scripts/assessments/vf-pattern.js: a share more than 2.5 times the other one, from 8 statements over the batch and from 4 in a type;
 * a difference of 3 on a sheet. Here in both directions, and for the careful words (some, can, often …) as well as for the signal words (all, never, only …).
 *
 *   const V = require('./_vf-words.js');
 *   ark.push(...V.rowsOf(html, { id, lv, s }));            every row of statements of one child's page; or build [{ id, lv, s, part, rows: [{ text, yes }] }] yourself
 *   V.vfOrd(ark, 'sv', { rhythm: false }).forEach(fault)   -> list of faults; rhythm (default true) also asks for rows without a rhythm
 *   V.gate('wave-yhb-sv', { only, rhythm, poison })          -> { faults, poisons, rows }: the whole of it over the copies a wave file prints
 *   V.poisons(ark, 'sv')                                   -> [[name, found]]: each fault planted; every one must be found
 */
'use strict';
const VP = require('../../assessments/vf-pattern.js');
const MORE = {
  no: ['ingenting', 'eneste', 'hver', 'hvert', 'hele', 'overalt', 'umulig'],
  sv: ['ingenting', 'enda', 'varje', 'hela', 'överallt', 'omöjligt'],
  nl: ['elk', 'elke', 'ieder', 'iedere', 'niets', 'geen', 'heel', 'hele', 'overal', 'onmogelijk', 'precies', 'zeker', 'meteen', 'vanzelf'],
  fr: ['chaque', 'entier', 'entière', 'impossible', 'personne'],
};
const CAREFUL = {
  no: ['noen', 'kan', 'ofte', 'mange', 'flere', 'noe', 'litt', 'omtrent', 'iblant', 'vanligvis'],
  sv: ['några', 'någon', 'kan', 'ofta', 'många', 'flera', 'något', 'lite', 'ungefär', 'ibland', 'vanligen', 'brukar', 'kanske'],
  nl: ['sommige', 'soms', 'kan', 'kun', 'kunt', 'kunnen', 'vaak', 'veel', 'meestal', 'meer', 'beetje', 'ongeveer', 'bijna', 'enkele', 'verschillende', 'mag'],
  fr: ['certains', 'certaines', 'parfois', 'peut', 'peuvent', 'souvent', 'plusieurs', 'beaucoup', 'quelques', 'environ', 'généralement', 'peu'],
};
const words = (loc) => ({ signal: VP.SIGNAL[loc].concat(MORE[loc]), careful: CAREFUL[loc] });
const has = (t, L) => (String(t).toLowerCase().replace(/[\u2060\u00ad]/g, '').match(/[\p{L}]+/gu) || []).some((w) => L.includes(w));
const count = (R, L) => { const a = R.filter((x) => x.yes), b = R.filter((x) => !x.yes); return [a.filter((x) => has(x.text, L)).length, a.length, b.filter((x) => has(x.text, L)).length, b.length]; };
const skew = ([a, n, b, m], cases, share = 2.5) => n > 0 && m > 0 && ((b >= cases && b / m > share * (a / n)) || (a >= cases && a / n > share * (b / m)));
const distinct = (A) => [...new Map(A.flatMap((x) => x.rows).map((r) => [r.text + r.yes, r])).values()];

function vfOrd(ark, loc, { rhythm = true } = {}) {
  const out = [];
  { const b = VP.signalCount(distinct(ark), loc).bad; if (b) out.push('the batch: ' + b); }
  for (const [k, L] of Object.entries(words(loc))) {
    const say = (c) => `${k} words in ${c[0]} of ${c[1]} true and ${c[2]} of ${c[3]} false sentences`;
    { const c = count(distinct(ark), L); if (skew(c, 8)) out.push('the batch: ' + say(c)); }
    for (const id of new Set(ark.map((x) => x.id))) { const c = count(distinct(ark.filter((x) => x.id === id)), L); if (skew(c, 4)) out.push(`${id}: ${say(c)}`); }
    for (const x of ark) { const c = count(x.rows, L); if (Math.abs(c[0] - c[2]) >= 3) out.push(`${x.id} level ${x.lv} copy ${x.s}: ${say(c)}`); }
  }
  if (rhythm) {
    const three = {};
    for (const x of ark) { const r = x.rows.map((y) => y.yes), b = VP.vfBad(r); if (r.length > 3 && b) out.push(`${x.id} level ${x.lv} copy ${x.s}: ${b}`); if (r.length === 3) (three[x.id + ' level ' + x.lv + ' ' + x.part] = three[x.id + ' level ' + x.lv + ' ' + x.part] || []).push(b); }
    for (const k in three) { const n = three[k].filter(Boolean).length; if (n > 1) out.push(`${k}: ${n} of ${three[k].length} rows of three alternate`); }
  }
  { const R = ark.flatMap((x) => x.rows), v = R.filter((x) => x.yes).length; if (R.length > 40 && Math.abs(v / R.length - 0.5) > 0.06) out.push(`true: ${v} of ${R.length}`); }
  return out;
}

const YES = /^(sant|stämmer|waar|klopt|vrai)$/i, NO = /^(usant|stämmer inte|niet waar|klopt niet|faux)$/i;
/** the rows of statements on one child's page (html of the page): the two boxes true / false, and yes / no behind a text that ends as a sentence */
function rowsOf(html, at = {}) {
  const $ = require('cheerio').load(html), G = new Map();
  $('[data-c3-item]').each((i, e) => {
    const x = $(e), key = (x.attr('data-c3-key') || '').trim(), o = x.find('[data-c3-opt]').map((_, z) => $(z).attr('data-c3-opt')).get(); if (o.length !== 2) return;
    const tf = o.every((z) => YES.test(z) || NO.test(z)), yn = /^(ja\/nei|ja\/nej|ja\/nee|non\/oui)$/.test(o.slice().sort().join('/')); if (!tf && !yn) return;
    const card = x.find('.s1-sent').length ? x : x.closest('.l2-card').length ? x.closest('.l2-card') : x.parent(), y = card.clone(); y.find('[data-c3-opt],svg,.c3-letter').remove();
    const text = y.text().replace(/\s+/g, ' ').replace(/^\s*[a-h]\s(?=[A-ZÅÄÖØÆÉ«”"])/, '').trim(); if (yn && !/[.!»”]$/.test(text)) return;
    const part = (yn ? 'j' : '') + x.closest('[data-w1-part],[data-w3-part]').index(); if (!G.has(part)) G.set(part, []); G.get(part).push({ text, yes: tf ? YES.test(key) : /^(ja|oui)$/.test(key) });
  });
  return [...G].map(([part, rows]) => ({ ...at, part, rows }));
}

/** the rows of every copy a wave file prints (waves/<name>.json), or only of the types in ids */
function arkOfWave(name, ids = null) {
  const path = require('path'), WG = path.join(__dirname, '..'), w = require(path.join(WG, 'waves', name + '.json')), { makeRng, instanceSeed } = require(path.join(WG, 'lib', 'rng.js')), { loadType } = require(path.join(WG, 'lib', 'load-types.js')), loc = name.split('-').pop(), ark = [];
  for (const id of w.types) { if (ids && !ids.includes(id)) continue; const t = loadType(id); for (const lv of w.difficulties) for (const c of (w.levels[id] || {})[lv] || []) { const b = t.build({ theme: null, difficulty: lv, locale: loc, unit: c.unit }, { rng: makeRng(instanceSeed({ typeId: id, theme: null, difficulty: lv, seedEpoch: w.seedEpoch, variant: c.seedVariant, unit: c.unit })), variant: c.copy, seedVariant: c.seedVariant }); ark.push(...rowsOf(b.bodyHtml, { id, lv, s: c.copy })); } }
  return ark;
}
/** what a gate of one batch does: only = the types asked for (then the rules over the whole batch rest) -> { faults, poisons } */
function gate(name, { only = [], rhythm = true, poison = true } = {}) {
  const loc = name.split('-').pop(), ark = arkOfWave(name, only.length ? only : null), faults = vfOrd(ark, loc, { rhythm }).filter((x) => !only.length || !/^(the batch|true):/.test(x));
  if (!only.length && !ark.length) faults.push('no row of statements read in ' + name); return { faults, poisons: poison && !only.length ? poisons(ark, loc, { rhythm }) : [], rows: ark.length };
}

/** each fault planted in made-up rows and in the real ones: [[name, found]] */
function poisons(ark, loc, { rhythm = true } = {}) {
  const S = VP.SIGNAL[loc], C = CAREFUL[loc], A = (id, s, rows) => ({ id, lv: 2, s, part: 0, rows }), hit = (L, re) => vfOrd(L, loc, { rhythm }).some((x) => re.test(x));
  const R = (y, n, w = '') => Array.from({ length: n }, (_, i) => ({ text: `${w} xx${y ? 'a' : 'b'}${i}`, yes: y })), T = (n, t = '', f = '') => Array.from({ length: n }, (_, i) => A('X' + (i % 5), i, [{ text: `${t} xxt${i}`, yes: true }, { text: `${f} xxf${i}`, yes: false }]));
  const out = [
    ['clean rows are left alone', !vfOrd(T(12), loc, { rhythm }).length],
    ['signal words in the false sentences of the batch', hit(T(12, '', S[0]), /batch: signal/)], ['signal words in the true sentences of the batch', hit(T(12, S[1]), /batch: signal/)], ['careful words in the true sentences of the batch', hit(T(12, C[0]), /batch: careful/)],
    ['signal words in one type', hit([A('X', 1, [...R(true, 4), ...R(false, 4, S[2])])], /^X: signal/) && !hit([A('X', 1, [...R(true, 4, S[1]), ...R(false, 4, S[2])])], /signal/)],
    ['three more on one sheet', hit([A('X', 1, [...R(true, 5), ...R(false, 3, S[3]), ...R(false, 2)])], /level 2 copy 1: signal/)],
    ['too many true sentences', hit([A('X', 1, [...R(true, 30), ...R(false, 15)])], /^true: 30 of 45/)],
  ];
  if (rhythm) { const row = (k, s = 1) => A('X', s, [...k].map((z, i) => ({ text: `xx${z}${i}`, yes: z === '1' }))); out.push(['a rhythm of four', hit([row('1010')], /alternate/) && hit([row('1100')], /two blocks/) && !vfOrd([row('1001')], loc).length], ['two alternating rows of three', hit([row('101'), row('010', 2)], /rows of three alternate/)]); }
  if (ark && distinct(ark).filter((x) => !x.yes).length >= 8) out.push(['a signal word before every false sentence of the real pages', hit(ark.map((x) => ({ ...x, rows: x.rows.map((y) => ({ ...y, text: y.yes ? y.text : S[0] + ' ' + y.text })) })), /the batch: signal/)]);
  return out;
}
module.exports = { vfOrd, rowsOf, poisons, arkOfWave, gate, words, has, count, skew, distinct };
