/**
 * _fi-world-3y-vf.js: the rules of qa/_vf-words.js for Finnish statements (oikein / väärin, and kyllä / ei behind a sentence): no signal word (kaikki, aina, vain …)
 * and no careful word (jotkut, usein, voi …) tells the answer, over the batch, in a type or on a sheet. Used by verify-fi-world-3y.js.
 */
'use strict';
const VP = require('../../assessments/vf-pattern.js');
const L = { signal: VP.SIGNAL.fi.concat(['kaikkien', 'mitään', 'missään', 'joka', 'mahdotonta', 'heti', 'pelkkää']), careful: ['jotkut', 'joskus', 'usein', 'voi', 'voivat', 'voit', 'monta', 'moni', 'monet', 'noin', 'melkein', 'yleensä', 'vähän', 'ehkä'] };
const has = (t, W) => (String(t).toLowerCase().replace(/[\u2060\u00ad]/g, '').match(/[\p{L}]+/gu) || []).some((w) => W.includes(w));
const count = (R, W) => { const a = R.filter((x) => x.yes), b = R.filter((x) => !x.yes); return [a.filter((x) => has(x.text, W)).length, a.length, b.filter((x) => has(x.text, W)).length, b.length]; };
const skew = ([a, n, b, m], cases, share = 2.5) => n > 0 && m > 0 && ((b >= cases && b / m > share * (a / n)) || (a >= cases && a / n > share * (b / m)));
const distinct = (A) => [...new Map(A.flatMap((x) => x.rows).map((r) => [r.text + r.yes, r])).values()];
/** ark: [{ id, lv, s, rows: [{ text, yes }] }] -> list of faults */
function vfOrd(ark) {
  const out = [];
  for (const [k, W] of Object.entries(L)) {
    const say = (c) => `${k} words in ${c[0]} of ${c[1]} true and ${c[2]} of ${c[3]} false sentences`;
    { const c = count(distinct(ark), W); if (skew(c, 8)) out.push('the batch: ' + say(c)); }
    for (const id of new Set(ark.map((x) => x.id))) { const c = count(distinct(ark.filter((x) => x.id === id)), W); if (skew(c, 4)) out.push(`${id}: ${say(c)}`); }
    for (const x of ark) { const c = count(x.rows, W); if (Math.abs(c[0] - c[2]) >= 3) out.push(`${x.id} level ${x.lv} copy ${x.s}: ${say(c)}`); }
  }
  { const R = ark.flatMap((x) => x.rows), v = R.filter((x) => x.yes).length; if (R.length > 40 && Math.abs(v / R.length - 0.5) > 0.06) out.push(`true: ${v} of ${R.length}`); }
  return out;
}
/** the rows of statements of a page that qa/_fi-world-3y-read.js has read */
const rowsOf = (p, at) => p.parts.map((_, i) => ({ ...at, rows: p.items.filter((it) => it.part === i && it.opts.length === 2 && !it.multi && /^(oikein|väärin|kyllä|ei)$/.test(it.key) && /[.!”]$/.test(it.t)).map((it) => ({ text: it.t, yes: /^(oikein|kyllä)$/.test(it.key) })) })).filter((x) => x.rows.length);
function poisons() {
  const row = (y, n, w) => Array.from({ length: n }, (_, i) => ({ text: `${w} asia ${y ? 'a' : 'b'}${i}`, yes: y })), A = (id, rows) => ({ id, lv: 1, s: 1, rows }), hit = (X, re) => vfOrd(X).some((x) => re.test(x));
  return [['signal words in the batch', hit([A('A', row(false, 9, 'aina').concat(row(true, 9, 'tämä')))], /^the batch: signal/)], ['careful words in a type', hit([A('B', row(true, 5, 'usein').concat(row(false, 5, 'tämä')))], /^B: careful/)], ['a sheet', hit([A('C', row(false, 3, 'kaikki').concat(row(true, 3, 'tämä')))], /^C level 1 copy 1: signal/)], ['more true than false', hit([A('D', row(true, 40, 'tämä').concat(row(false, 10, 'tämä')))], /^true: 40/)], ['a good batch is quiet', !vfOrd([A('E', row(true, 5, 'tämä').concat(row(false, 5, 'tämä')))]).length]];
}
module.exports = { vfOrd, rowsOf, poisons };
