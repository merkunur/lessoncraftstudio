/**
 * _fi-world-2y-patterns.js: the patterns that the review of batch fi-world-2y (2026-12-25) found, each with a check and a poison.
 * page(p): one finished page as qa/_fi-world-2y-read.js reads it; level(five): copies 1 to 5 of one level. Used by verify-fi-world-2y.js.
 */
'use strict';
const { low, norm, texts } = require('./_fi-world-2y-read.js');
const first = (s) => (low(s).match(/[a-zåäöéšž]+/) || [''])[0], stem = (w) => w.slice(0, Math.max(4, Math.min(6, w.length - 3)));
/** the inner case that stands alone: Missä? hanukassa beside juhannuksena and vappuna */
const CASE = /(ssa|ssä|na|nä)$/, TELLS = ['Juutalaiset', 'Kristityt', 'Muslimit', 'Hindut', 'Buddhalaiset'], TARU = new RegExp(`^(${TELLS.join('|')})( ja \\S+)? kertovat`);
const HOLY = /\b(Jumala|Abraham|Ibrahim|Mooses|farao|Rama|Ravana|Sita|Buddha)\b/;
function page(p) {
  const out = [], bad = (m) => out.push(m), kids = p.child + ' ' + texts(p.art).map((x) => x.t).join(' ') + ' ' + Object.values(p.big || {}).map((x) => texts(x).map((t) => t.t).join(' ')).join(' ');
  for (const it of p.items) {
    /* pattern 1: only the right option has the ending the question asks for */
    if (it.kind === 'ask' && !it.multi && it.opts.length === 3 && it.opts.every((o) => /^[a-zåäö]+$/.test(o.w))) { const e = it.opts.map((o) => (CASE.exec(o.w) || [''])[0].replace(/ä/g, 'a')), r = it.opts.findIndex((o) => o.right); if (e[r] && e.every((x, i) => i === r || x !== e[r])) bad(`the ending gives the answer away: ${it.t} ${it.key}`); }
    /* pattern 2: a word to write stands on the child's own sheet */
    if (['letters', 'cell', 'vieri', 'fill'].includes(it.kind) && /^[A-Za-zåäöÅÄÖ][a-zåäö-]{3,}/.test(it.key) && !/^oma /.test(it.key)) { const w = low(it.key).match(/[a-zåäö]{4,}/g) || [], miss = w.filter((x) => !low(kids).includes(stem(x))); if (miss.length) bad(`a word to write that the sheet never shows: ${miss.join(' ')} (${it.t})`); }
  }
  if (/\bLap(piin|issa|ista|pi)\b/.test(p.child) && !texts(p.art).some((x) => x.t === 'Lappi') && /kartta/.test(p.child)) bad('Lappi is asked for and does not stand on the map');
  if (/diya/i.test(p.items.map((x) => x.t + ' ' + x.opts.map((o) => o.w).join(' ')).join(' ')) && !/\bdiya/i.test(p.parts.filter((x) => x.kind === 'text').map((x) => x.txt || '').join(' ') + ' ' + p.child.split('Lue kertomus.')[1])) bad('diya is asked for and never told');
  if (/Kaaba/.test(p.child) && !/Kaaba on|Kaaban luona/.test(p.child)) bad('Kaaba stands on the sheet without a word about what it is');
  /* pattern 3: a holy story opens with who tells it, on every level */
  { const i = p.child.indexOf('Lue kertomus.'); if (i >= 0) { const s = norm(p.child.slice(i + 13)); if (HOLY.test(s) && !TARU.test(s)) bad('a holy story without who tells it: ' + s.slice(0, 50)); } }
  /* pattern 9: no pair stands on the same row */
  p.parts.forEach((x, k) => { if (x.kind !== 'match') return; p.items.filter((it) => it.part === k).forEach((it, i) => { const r = x.right[i]; if (r && r.t && low(r.t) === low(it.key)) bad(`a pair on the same row: ${it.t} – ${it.key}`); }); });
  /* lesson 40: the comma before ennen kuin, and before ja between two clauses with their own subjects */
  const T = p.child + ' ' + p.teacher; for (const re of [/[^\s,”?!.:] ennen kuin\b/, /[a-zåäö] ja (hän|he|minä|sinä|se|ne) (on|oli|ovat|ei|eivät|en|et|\S+(aa|ää|ee|ii|oo|uu|yy|vat|vät|si|i))\b/]) { const m = re.exec(T); if (m) bad('a comma is missing: ' + T.slice(Math.max(0, m.index - 25), m.index + 25)); }
  /* lesson 46: what the school gives is free */
  if (/(luokkaretk|koulun retk|retkimaksu)\S*[^.]{0,40}(maksa|euro)/i.test(p.child)) bad('a school trip that costs money');
  return out;
}
function level(five) {
  const out = [], bad = (m) => out.push(m), n = five.length;
  /* pattern 1: all things of one column begin with the same word */
  { const by = {}; five.forEach((p) => p.items.filter((it) => it.kind === 'sort' && it.opts.length && it.t).forEach((it) => { const k = it.h + '¦' + it.key; (by[k] = by[k] || new Set()).add(it.t); })); for (const [k, S] of Object.entries(by)) { const h = k.split('¦')[0], f = new Set([...S].map(first)); if (S.size > 2 && f.size === 1 && !Object.entries(by).some(([j, O]) => j !== k && j.startsWith(h + '¦') && [...O].some((t) => first(t) === [...f][0]))) bad(`every thing of the column ${k.split('¦')[1]} begins with ${[...f][0]}`); } }
  /* pattern 5: the same questions do not come back */
  { const Q = five.map((p) => [...new Set(p.items.filter((it) => it.kind === 'ask' && !it.multi && !/^(Onko voittajalla|Kumpi väli)/.test(it.t)).map((it) => (it.t || it.h) + (it.pic || '') + '>' + it.key))].sort()), c = {}; Q.forEach((a) => a.forEach((x) => { c[x] = (c[x] || 0) + 1; })); for (const [x, k] of Object.entries(c)) if (k > 2) bad(`a question on ${k} of ${n} copies: ${x}`); Q.forEach((a, i) => { if (a.length > 1 && Q.slice(0, i).some((b) => b.join() === a.join())) bad(`copy ${i + 1} asks the same questions as another: ${a[0]}`); }); }
  /* pattern 8: the key does not repeat over the copies */
  { const K = {}; five.forEach((p) => p.items.filter((it) => ['letters', 'cell'].includes(it.kind) && /\d/.test(it.key) && it.key !== '116 111').forEach((it, i) => { const q = it.kind + i; (K[q] = K[q] || []).push(it.key); })); for (const [q, v] of Object.entries(K)) { const m = Math.max(...v.map((x) => v.filter((y) => y === x).length)); if (n === 5 && m > 3) bad(`the same number on ${m} of 5 copies: ${v.join(' · ')}`); }
    const W = five.map((p) => p.items.filter((it) => it.kind === 'cell' && /^(jää|puuttuu)/.test(it.key)).map((it) => it.key.split(' ')[0]).join(' ')); if (W[0] && n === 5 && Math.max(...W.map((x) => W.filter((y) => y === x).length)) > 3) bad('the same row of words in the key: ' + W[0]); }
  return out;
}
function poisons() {
  const it = (kind, t, key, W, x = {}) => ({ kind, part: 0, t, h: 'x', key, opts: W ? [{ w: key, right: true }, ...W.map((w) => ({ w, right: false }))] : [], ...x }), P = (items, child = '', x = {}) => ({ child, teacher: '', art: '', big: {}, items, parts: [{ kind: items[0] ? items[0].kind : 'text', right: x.right || [] }], ...x });
  const hit = (p, re) => page(p).some((x) => re.test(x)), lev = (L, re) => level(L).some((x) => re.test(x)), five = (f) => [1, 2, 3, 4, 5].map((i) => P(f(i)));
  return [
    ['an ending that tells', hit(P([it('ask', 'Missä muussa juhlassa?', 'hanukassa', ['vappuna', 'juhannuksena'])]), /ending/) && !hit(P([it('ask', 'Minä juhlana?', 'hanukkana', ['vappuna', 'juhannuksena'])]), /ending/)],
    ['a word the sheet never shows', hit(P([it('cell', 'Hanna – uskonto', 'juutalaisuus')], 'Täydennä.'), /never shows/) && !hit(P([it('cell', 'Hanna – uskonto', 'juutalaisuus')], 'Uskonnot: juutalaisuus, islam.'), /never shows/)],
    ['Lappi without Lappi', hit(P([], 'Katso karttaa. Mikä kaupunki on Lapissa?'), /Lappi/) && !hit(P([], 'Katso karttaa. Mikä kaupunki on Lapissa?', { art: '<text x="1" y="1">Lappi</text>' }), /Lappi/)],
    ['a holy story as plain fact', hit(P([], 'Lue kertomus. Mooses meni faraon luo.'), /who tells/) && !hit(P([], 'Lue kertomus. Juutalaiset kertovat: Mooses meni faraon luo.'), /who tells/)],
    ['a pair on the same row', hit(P([it('match', 'Norja', 'Oslo')], '', { right: [{ t: 'Oslo' }] }), /same row/) && !hit(P([it('match', 'Norja', 'Oslo')], '', { right: [{ t: 'Helsinki' }] }), /same row/)],
    ['no comma before ennen kuin', hit(P([], 'Kysyt luvan ennen kuin otat.'), /comma/) && !hit(P([], 'Kysyt luvan, ennen kuin otat.'), /comma/)],
    ['no comma before ja', hit(P([], 'Matka alkoi ja he lauloivat.'), /comma/) && !hit(P([], 'Matka alkoi, ja he lauloivat.'), /comma/)],
    ['a column with one first word', lev(five((i) => [it('sort', 'Minusta asia ' + 'abcde'[i - 1], 'mielipide', ['sääntö']), it('sort', 'Kiusata ei saa ' + 'abcde'[i - 1], 'sääntö', ['mielipide'])]), /begins with/) && !lev(five((i) => [it('sort', ['Talvi', 'Kissa', 'Matikka', 'Kesä', 'Uinti'][i - 1] + ' on kiva', 'mielipide', ['sääntö'])]), /begins with/)],
    ['a question on three copies', lev(five((i) => [it('ask', i < 4 ? 'Miksi?' : 'Kuka ' + i, 'a', ['b', 'c'])]), /a question on 3/) && !lev(five((i) => [it('ask', i < 3 ? 'Miksi?' : 'Kuka ' + i, 'a', ['b', 'c'])]), /a question on/)],
    ['two copies with the same questions', lev(five((i) => [it('ask', 'Miksi ' + (i % 4), 'a', ['b', 'c']), it('ask', 'Kuka ' + (i % 4), 'a', ['b', 'c'])]), /asks the same/)],
    ['one number on every copy', lev(five(() => [it('letters', 'Paljonko jää?', '0 €')]), /same number/) && !lev(five((i) => [it('letters', 'Paljonko jää?', i + ' €')]), /same number/)],
    ['jää and puuttuu in one order', lev(five((i) => [it('cell', 'a', 'jää ' + i + ' €'), it('cell', 'b', 'puuttuu ' + i + ' €')]), /same row of words/)],
  ];
}
module.exports = { page, level, poisons };
