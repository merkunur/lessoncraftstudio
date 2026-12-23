/**
 * _no-world-3-tells.js: what a clever child reads off a sheet of batch no-world-3 without knowing the subject (reviews of the sister batches,
 * December 2026). tells: the answer stands in its own item or in another task of the sheet; rules: a true statement, a heading or a caption
 * answers another task, a word or the form of a verb gives a partner away in a matching, a chart that is named and not printed or printed and
 * not used; longest / nyTre: the longest option, and the closed items of level 3 that levels 1 and 2 never ask. READ: finds that the author
 * read one by one and that give nothing away.
 */
'use strict';
const T2 = require('./_no-world-2-tells.js'), { low, norm } = require('./_no-world-2-read.js');
const TOM = new Set('en et ei den det de og i på er at som med for til ikke hva hvor hvem hvilken hvilket hvilke hvordan hvorfor når jeg du vi han hun dem seg sin sitt sine av om fra eller men så også noe noen mye mange veldig bare har ha blir ble bli være var kan skal må vil får få gjør gjøre alle alltid aldri hver hele mer mest litt fordi hvis enn opp ut inn ned over under etter før igjen da nå her der disse dette denne sant usant'.split(' '));
const stam = (s) => [...new Set((low(s).replace(/#.*/, '').match(/[a-zæøåéò0-9]+/g) || []).filter((w) => (w.length > 2 || /\d/.test(w)) && !TOM.has(w)).map((w) => w.replace(/(ene|ens|en|et|er|es|a|e|s)$/, '').replace(/(.)\1$/, '$1')).filter((w) => w.length > 1 || /\d/.test(w)))];
/** read and found fair; 'id|words of the question' */
const READ = require('./_no-world-3-fair.js');
const fair = (id, s) => (READ[id] || []).some((re) => re.test(s));
const like = (a, b) => a === b || (Math.min(a.length, b.length) > 3 && (a.startsWith(b) || b.startsWith(a))) || (b.length > 4 && a.includes(b)) || (a.length > 4 && b.includes(a));
function rules(p, ins) {
  const out = [], { $ } = p, S = [], id = p.id;
  const all = (it, w) => { const K = [...new Set([...(it.opts || []).map((o) => o.w), ...p.items.filter((x) => x.part === it.part && x.kind === it.kind).map((x) => x.key)].filter((k) => k && k !== it.key))].map(stam).filter((k) => k.length); return K.length > 0 && K.every((k) => k.every((x) => w.includes(x))); };
  for (const it of p.items) if (it.kind === 'tf' && it.key === 'sant') S.push([it.part, it.t, 'a true statement']);
  $('#c [data-w1-part]').each((k, e) => { const h = norm($(e).find('.l2-head').first().text()); if (h) S.push([k, h, 'a heading']); $(e).find('.w1-cap').each((q, x) => S.push([k, norm($(x).text()), 'a caption'])); });
  if (ins) S.push([-1, ins, 'the line under the title']);
  for (const it of p.items) if (['match', 'ask', 'cell', 'fill', 'sort', 'letters', 'gap'].includes(it.kind) && it.key && !/^(eget svar|ja|nei|[A-H]|sant|usant)$/.test(it.key)) {
    const Q = stam(it.t || it.h), A = stam(it.key).filter((x) => it.kind === 'sort' || !Q.includes(x)); if (!A.length || !Q.length) continue;
    for (const [pi, s, wat] of S) if (pi !== it.part) { const w = stam(s), u = Q.filter((x) => w.includes(x)).length; if (A.every((x) => w.includes(x)) && u && u * 2 >= Q.length && !all(it, w)) out.push(`${wat} answers another task: ${s} (${it.t || it.h} = ${it.key})`); }
  }
  const M = {}; for (const it of p.items) if (it.kind === 'match' && it.t) (M[it.part] = M[it.part] || []).push(it);
  for (const L of Object.values(M)) { if (L.length < 2) continue;
    const X = L.map((x) => [stam(x.t), stam(x.key)]);
    L.forEach((x, j) => { if (X[j][1].some((w) => X[j][0].some((y) => like(y, w)) && X.every(([o], k) => k === j || !o.some((y) => like(y, w))))) out.push(`a word gives the partner away: ${x.t} – ${x.key}`); });
    const f = L.map((x) => low(x.key).split(/[ ,]/)[0]), inf = f.filter((w) => w === 'å').length, ver = f.filter((w) => /^(gjør|gir|er|har|kan|[a-zæøå]{2,}er)$/.test(w) && !/^(etter|under|over|eller|klær|dyr|mer|vinter|sommer|sukker|vær|ror|mor|far|bror|søster|noter|bøker|briller)$/.test(w)).length;
    if (inf && inf < L.length) out.push('the form of the verb gives a partner away: ' + L.map((x) => x.key).join(' / ')); void ver;
    const lag = (z) => (low(z).match(/[a-zæøåé]+/g) || []).filter((w) => w.length > 2 && !TOM.has(w) && !/^(etter|enn|ett|ene|noe)$/.test(w)), av = (w) => (w.length > 5 ? w.slice(0, -2) : w.length > 4 ? w.slice(0, -1) : w), inni = (u, w) => u !== w && u.length > av(w).length + 2 && u.includes(av(w));
    L.forEach((x, j) => { for (const u of lag(x.t)) for (const w of lag(x.key)) if ((inni(u, w) || inni(w, u)) && !L.some((o, k) => k !== j && lag(o.key).some((v) => av(v) === av(w)))) out.push(`a part of a long word gives the partner away: ${x.t} – ${x.key}`); }); }
  /* a list to sort has a picture in every row or in none */
  p.parts.forEach((x, k) => { if (x.kind !== 'sort') return; const R = p.items.filter((it) => it.part === k), n = R.filter((it) => it.pic).length; if (n && n < R.length) out.push(`a picture in ${n} of ${R.length} rows: ${x.h || ''}`); });
  const kop = low($('#c .l2-head').text() + ' ' + p.items.filter((x) => x.kind !== 'tf').map((x) => x.t || '').join(' ') + ' ' + (ins || '')), big = Object.keys(p.big);
  if (/diagram/.test(kop) && !/lag (et|ditt) /.test(kop) && !big.some((b) => /staaf|graf|diagram|lijn|kurve|sirkel/.test(b))) out.push('a chart is named that is not printed');
  if (/tidslinj/.test(kop) && !big.some((b) => /lijn|tijd|linje/.test(b)) && !/lag |fyll/.test(kop)) out.push('a time line is named that is not printed');
  if (/(se på|les) (kartet|kartene)|på kartet/.test(kop) && !big.length) out.push('a map is named that is not printed');
  if (big.some((b) => /^staaf/.test(b)) && !/diagram|søyle|resultat/.test(kop)) out.push('a chart is printed and not used');
  return out.filter((x) => x && !fair(id, x));
}
const tells = (p) => p.items.map((it) => T2.TELL(p, it)).filter((x) => x && !fair(p.id, x));
/** the closed items of a page as the child meets them: one question alone is the heading of its part */
const lukket = (p) => p.items.filter((it) => it.multi || !/^(eget svar|)$/.test(it.key)).flatMap((it) => (it.multi ? it.opts.map((o) => o.w) : [(it.t || it.pic || it.h) + (['match', 'letters', 'art', 'fill'].includes(it.kind) ? '|' + it.key : '')])).map(low);
const nyTre = (three, seen) => { const c = lukket(three); return [c.filter((x) => !seen.has(x)).length, c.length]; };
/** review of no-world-3, 23 December: a card of an order task answers a question or a statement on the same sheet */
function kort(p) {
  const C = p.items.filter((it) => ['order', 'steps'].includes(it.kind) || (it.kind === 'letters' && /^\d$/.test(it.key))).map((it) => [it.part, it.t]), out = [];
  for (const it of p.items) for (const [part, t] of C) { if (part === it.part || !['tf', 'ask'].includes(it.kind) || it.multi) continue; const w = stam(t), has = (L) => L.filter((x) => w.some((y) => like(x, y))).length, Q = stam(it.t || it.h);
    if (it.kind === 'tf' ? it.key === 'sant' && Q.length > 1 && has(Q) >= 2 && has(Q) * 3 >= Q.length * 2 : (() => { const A = stam(it.key).filter((x) => !Q.includes(x)); return A.length && Q.length && has(A) * 2 > A.length && has(Q) > 0; })()) out.push(`a card to put in order answers a task: ${t} (${it.t || it.h} = ${it.key})`); }
  return out.filter((x) => !fair(p.id, x));
}
/** ... five copies of a level: the same kinds of task and the same number of boxes on each; a model answer that is the same although the story is another one */
function like5(P) {
  const out = [], K = P.map((p) => p.parts.map((x) => x.kind).join()), B = P.map((p) => p.$('#c [data-w1-part="rule"]').length); if (new Set(K).size > 1) out.push('the copies do not have the same tasks: ' + [...new Set(K)].join(' / ')); if (new Set(B).size > 1) out.push('a box stands on some copies only: ' + B.join(' '));
  const T = P.map((p) => norm(p.$('#c [data-w1-part="text"]').first().text()));
  if (T[0] && new Set(T).size === P.length) { const n = {}; P.forEach((p, i) => new Set(String(p.T.Fasit || '').split(/(?:^|\s)(?=\d{1,2}\. )/).map((z) => norm(z.replace(/^\d+\. /, '')))).forEach((z) => { if (/^for eksempel/.test(z)) n[z] = (n[z] || 0) + 1; })); for (const z in n) if (n[z] === P.length) out.push('one model answer for ' + P.length + ' stories: ' + z); }
  return out.filter((x) => !fair(P[0].id, x));
}
/** coordinator, 23 December: in « sant eller usant » no word tells the answer. The limits are those of scripts/assessments/vf-pattern.js (share 2.5 with 8 sentences
 *  over the batch and 4 in a type, a difference of 3 on a sheet; no rhythm in the row), here in both directions and for the careful words (noen, kan, ofte …) as well.
 *  ark: [{ id, lv, s, rows: [{ text, yes }] }], one for every row of statements of the copies 1 to 5 */
const VP = require('../../assessments/vf-pattern.js'), ORD = { signal: VP.SIGNAL.no.concat(['ingenting', 'eneste', 'hver', 'hvert', 'hele', 'overalt', 'umulig']), careful: ['noen', 'kan', 'ofte', 'mange', 'flere', 'noe', 'litt', 'omtrent', 'iblant', 'vanligvis'] };
function vfOrd(ark) {
  const out = [], har = (t, L) => (low(t).match(/[a-zæøåéò]+/g) || []).some((w) => L.includes(w)), tel = (R, L) => { const a = R.filter((x) => x.yes), b = R.filter((x) => !x.yes); return [a.filter((x) => har(x.text, L)).length, a.length, b.filter((x) => har(x.text, L)).length, b.length]; };
  const skjev = ([a, n, b, m], cases, share = 2.5) => n && m && ((b >= cases && b / m > share * (a / n)) || (a >= cases && a / n > share * (b / m))), ulike = (A) => [...new Map(A.flatMap((x) => x.rows).map((r) => [r.text + r.yes, r])).values()];
  { const b = VP.signalCount(ulike(ark), 'no').bad; if (b) out.push('the batch: ' + b); }
  for (const [k, L] of Object.entries(ORD)) {
    const say = (c) => `${k} words in ${c[0]} of ${c[1]} true and ${c[2]} of ${c[3]} false sentences`;
    { const c = tel(ulike(ark), L); if (skjev(c, 8)) out.push('the batch: ' + say(c)); }
    for (const id of new Set(ark.map((x) => x.id))) { const c = tel(ulike(ark.filter((x) => x.id === id)), L); if (skjev(c, 4)) out.push(`${id}: ${say(c)}`); }
    for (const x of ark) { const c = tel(x.rows, L); if (Math.abs(c[0] - c[2]) >= 3) out.push(`${x.id} level ${x.lv} copy ${x.s}: ${say(c)}`); }
  }
  const tre = {}; for (const x of ark) { const r = x.rows.map((y) => y.yes), b = VP.vfBad(r); if (r.length > 3 && b) out.push(`${x.id} level ${x.lv} copy ${x.s}: ${b}`); if (r.length === 3) (tre[x.id + ' level ' + x.lv + ' ' + x.part] = tre[x.id + ' level ' + x.lv + ' ' + x.part] || []).push(b); }
  for (const k in tre) { const n = tre[k].filter(Boolean).length; if (n > 1) out.push(`${k}: ${n} of ${tre[k].length} rows of three alternate`); }
  { const R = ark.flatMap((x) => x.rows), v = R.filter((x) => x.yes).length; if (R.length > 40 && Math.abs(v / R.length - 0.5) > 0.06) out.push(`true: ${v} of ${R.length}`); }
  return out;
}
module.exports = { vfOrd, kort, like5, tells, rules, stam, longest: T2.longest, lukket, nyTre, TELL: T2.TELL, fair };
