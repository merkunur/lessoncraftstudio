#!/usr/bin/env node
/**
 * verify-it-parlare.js: the gate of batch it-parlare (Daily Teaching System, scuola dell'infanzia, 5 anni, 2027-01-02): the six Italian
 * pages of types/_shared/native/it.parlare.js (K-196, K-194, K-929, K-197, K-832, K-174). No browser.
 *   1 registry  types load in Italian; title <= 70, unique among the Italian titles; skill, level lines, age
 *   2 pages     SEEDS seeds a level, read from the finished page: right answers as many as needed, the key says what the page marks and
 *               what the text bank says, the line read aloud does not name the answer, the teacher page is complete
 *   3 tells     places of the answers, five different copies, no up-and-down pattern, the right sentence the longest in at most half
 *               of the items, level 3 repeats no item of level 2
 *   4 language  apostrophes, quotes, stories of 40 to 60 words (K-197), no reading asked of the child, accents
 *   5 poisons   a spoiled page or bank fails with the message of its own rule
 *   node scripts/worksheet-gen/qa/verify-it-parlare.js [--seeds=400] [--no-poison]
 */
'use strict';
const path = require('path'), WG = path.join(__dirname, '..');
if (!process.env.WSG_MINE) process.env.WSG_MINE = 'it.parlare';
const cheerio = require(require.resolve('cheerio', { paths: [WG, path.join(WG, '..', '..')] }));
const { makeRng, instanceSeed } = require(path.join(WG, 'lib', 'rng.js')), { loadType } = require(path.join(WG, 'lib', 'load-types.js'));
const { ALL } = require(path.join(WG, 'types/_shared/native/it.parlare.js'))._, X = require(path.join(WG, 'data/literacy/it-parlare.js')), { ps, p } = require(path.join(WG, 'data/literacy/it-lit-k.js'));
const args = process.argv.slice(2), SEEDS = Number((args.find((x) => x.startsWith('--seeds=')) || '=400').split('=')[1]), IDS = Object.keys(ALL);
let pass = 0; const fails = new Map(), fail = (m) => fails.set(m, (fails.get(m) || 0) + 1), ok = (c, m) => (c ? pass++ : fail(m), !!c);
const types = Object.fromEntries(IDS.map((id) => [id, loadType(id)]));
const build = (id, lv, s) => types[id].build({ theme: null, difficulty: lv, locale: 'it', unit: null }, { rng: makeRng(instanceSeed({ typeId: id, theme: null, difficulty: lv, seedEpoch: 1, variant: s, unit: null })), variant: s, seedVariant: s, unit: null });
const sp = (s) => String(s).replace(/\u00a0/g, ' ').replace(/’/g, '\''), low = (s) => sp(s).toLowerCase(), uniq = (a) => [...new Set(a)], ty = (s) => s.replace(/’/g, '\'');

function read(r) {
  const $ = cheerio.load('<div id="c">' + r.bodyHtml.replace(/<style>[\s\S]*?<\/style>/g, '') + '</div><div id="t">' + r.extraPages[0].bodyHtml + '</div>');
  const parts = $('#t [data-svk-part]').map((_, e) => ({ l: sp($(e).children().eq(0).text()), t: sp($(e).children().eq(1).text()) })).get(), part = (l) => (parts.find((q) => q.l === l) || { t: '' }).t;
  const cut = (s) => s.split(/\n(?=Riga )/).map((l) => l.replace(/^Riga [^:]*: /, '')), sol = part('Soluzioni');
  return { raw: $('#c').text() + $('#t').text(), parts, part, sol, key: sol.split('\n').filter((l) => /^\d+\. /.test(l)).map((l) => l.replace(/^\d+\. /, '')), say: cut(part('Da leggere ad alta voce, una riga alla volta')),
    rows: $('#c [data-vk-row]').map((_, x) => ({ need: Number($(x).attr('data-vk-need')), opts: $(x).find('[data-vk-opt]').map((__, z) => ({ w: sp($(z).attr('data-vk-w') || ''), right: $(z).attr('data-vk-right') === '1' })).get() })).get(), pics: $('#c [data-vk-pic], #c [data-svk-drawn]').map((_, e) => $(e).attr('data-vk-pic') || $(e).attr('data-svk-drawn')).get().join(), child: $('#c').text() };
}
/** what the banks say: sentence -> answer */
const A = new Map(), put = (s, a) => A.set(ty(s), a);
const SEG = { ridere: 'far ridere', spiegare: 'spiegare', chiedere: 'chiedere', pace: 'fare pace' };
for (const [m, l] of Object.entries(X.MOTIVI)) for (const q of l) put(q[1], SEG[m]); for (const [m, l] of Object.entries(X.FRASI)) for (const q of l) put(q, SEG[m]);
for (const [l, a, b] of [[X.SOMIGLIA, 'sì', 'no'], [X.VIENE, 'la mia vita', 'un libro'], [X.INSIEME, 'sì', 'no']]) for (const [, y, n] of l) { y.forEach((s) => put(s, a)); n.forEach((s) => put(s, b)); }
for (const [s, , r] of X.INTRUSI) put(s, p(r)[0]); for (const [s, r] of X.RISPOSTE) put(`«${s}»`, p(r)[0]); for (const q of X.NOTIZIE) put(q[1], ty(q[2])); for (const q of X.LITIGI) { put(q.a[0], 1); put(q.b[0], 1); }
const named = (txt, w) => { const n = low(w).split(' ').pop(); return new RegExp('(^|[^\\p{L}])' + n.slice(0, -1) + '[aeio]($|[^\\p{L}])', 'iu').test(low(txt)); };

function page(id, lv, q, bad) {
  for (const l of ['Che cosa si impara', 'Come si fa', 'Soluzioni', 'E dopo', 'Da sapere']) if (!q.part(l).trim()) bad('teacher page without «' + l + '»');
  if (/undefined|NaN|\[object|no picture|null/.test(q.raw)) bad('a hole in the page'); if (/[a-zà-ÿ]'[a-zà-ÿ]/i.test(q.raw)) bad('a straight apostrophe');
  if ((q.raw.match(/«/g) || []).length !== (q.raw.match(/»/g) || []).length) bad('quotes not closed'); if (/(^|[^\p{L}])(perchè|poichè|finchè|nè|sè|qual'è|pò|stà|sù)([^\p{L}]|$)|E'/u.test(sp(q.raw))) bad('a wrong accent');
  if (/\b(leggi|scrivi la parola|copia la parola)\b/i.test(q.child + ALL[id].l[lv - 1].i)) bad('the child is asked to read');
  if (/(frasi|riga) (del|della) (stella|nuvola|cuore|palla|foglia|luna)/.test(q.part('Come si fa'))) bad('the guide names a row sign that changes from copy to copy');
  const closed = q.rows.filter((r) => r.need); closed.forEach((r, i) => { const R = r.opts.filter((o) => o.right); if (R.length !== r.need) bad('right answers and need differ'); if (uniq(r.opts.map((o) => o.w)).length !== r.opts.length) bad('one answer twice in a row');
    if (r.need > 1) return; if (!R.length) return bad('no right answer in the row: ' + JSON.stringify(r).slice(0, 120)); const s = q.say[i] || '', k = q.key[i] || ''; if (!s || !k) return bad('a row without its line or key');
    const numero = /^numero (\d): (.*)$/.exec(k), fr = (s.match(/«[^»]*»/) || [''])[0];
    if (numero) { if (Number(numero[1]) !== r.opts.findIndex((o) => o.right) + 1) bad('the key names another number'); const l = [...s.matchAll(/(\d): («[^»]*»)/g)].find((m) => m[1] === numero[1]); if (!l || l[2] !== numero[2]) bad('the key names another sentence'); if (id === 'K-929' && A.get(fr) !== numero[2]) bad('the key is not that of the bank'); if (id === 'K-196' && !A.get(numero[2])) bad('the key is not that of the bank'); }
    else { if (R[0].w && !/^\d$/.test(R[0].w) && low(k) !== low(R[0].w) && A.get(fr) !== k) bad('the key names another picture'); if (A.get(fr) !== k) bad('the key is not that of the bank'); if ((id === 'K-194' || id === 'K-929') && named(fr, k)) bad('the line names the answer'); } });
}
const places = (q) => q.rows.filter((r) => r.need === 1).map((r) => r.opts.findIndex((o) => o.right)).join('');
/** the five copies of one level; qs = read pages */
function five(id, lv, qs, bad) {
  const stamp = (q) => q.pics + q.say.join('|') + q.rows.map((r) => r.opts.map((o) => o.w).sort().join()).join('|') + q.part('La storia') + q.parts.map((x) => x.t).join('|').slice(0, 4000); if (uniq(qs.map(stamp)).length !== 5) bad('two of the five copies are the same');
  const pl = qs.map(places).filter((s) => s.length > 2); if (pl.length === 5 && uniq(pl).length < 4) bad('the answers sit in the same places on the copies'); if (pl.some((s) => s.length > 3 && /^(\d)\1+$/.test(s))) bad('all answers in one place');
  const n = new Map(); qs.forEach((q) => uniq(q.say).forEach((s) => s && n.set(s.split('\n')[0], (n.get(s.split('\n')[0]) || 0) + 1))); if ([...n].some(([s, c]) => c > 3 && /«/.test(s))) bad('one row on more than three copies');
}
/* banks */
const storie = (x, bad) => { for (let i = 0; i < 5; i++) { if (uniq([x.SOMIGLIA[i][0], x.VIENE[i][0], x.INSIEME[i][0]]).length !== 3 || uniq([1, 2, 3].map((l) => x.TURNI[l][i])).length !== 3) bad('one story on two levels of the same copy'); } };
function banche(x, bad) {
  storie(x, bad);
  for (const s of x.STORIE) { const n = s.s.split(/\s+/).length; if (n < 40 || n > 60) bad('a story is not 40 to 60 words long'); if (ps(s.f).length !== 3) bad('a story without three pictures'); }
  for (const [n, l] of [['NOTIZIE', x.NOTIZIE.map((q) => q.slice(2))], ['LITIGI', x.LITIGI.flatMap((q) => [q.a, q.b])]]) { const long = l.filter((q) => q[0].length > Math.max(q[1].length, q[2].length)).length; if (long > l.length / 2) bad('the right sentence is the longest too often in ' + n); }
  const a = new Set(x.SOMIGLIA.concat(x.VIENE).flatMap((q) => q[1].concat(q[2]))); if (x.INSIEME.some((q) => q[1].concat(q[2]).some((s) => a.has(s)))) bad('level 3 repeats an item of a lower level');
  const b = new Set(Object.values(x.MOTIVI).flat().map((q) => q[1])); if (Object.values(x.FRASI).flat().some((s) => b.has(s))) bad('level 2 of K-196 repeats level 1');
  for (const [m, l] of Object.entries(x.MOTIVI)) for (const q of l) { if (q[2].split(' ').includes(m)) bad('the right sign stands among the wrong ones'); if (m === 'pace' && q[2].includes('chiedere')) bad('«chiedere» beside an apology: two answers'); if (m !== 'chiedere' && /\?/.test(q[1]) && q[2].includes('chiedere')) bad('a question whose key is not «chiedere»'); }
  for (const l of Object.entries(x.FRASI)) if (l[0] !== 'chiedere' && l[1].some((s) => /\?/.test(s))) bad('a question whose key is not «chiedere»');
}

/* 1 */
const it = require(path.join(WG, 'i18n/strings.it.json')), altri = new Map(Object.entries(it).filter(([id]) => !ALL[id]).map(([id, s]) => [low(s.title || ''), id]));
for (const id of IDS) { const q = ALL[id], t = types[id]; ok(q.title.length <= 70, id + ': title too long'); ok(!altri.has(low(q.title)), id + ': title already used by ' + altri.get(low(q.title))); ok(q.l.length === 3 && q.l.every((x) => x.i && x.i.length <= 130), id + ': level line missing or long'); ok(t.skillSentence.it.full && t.skillSentence.it.short.length <= 60, id + ': skill'); ok(t.ageRangeByLocale.it === '5-7', id + ': age'); ok(it[id] && it[id].title === q.title, id + ': title not in strings.it.json'); }
/* 2, 3 */
const keep = {};
for (const id of IDS) for (const lv of [1, 2, 3]) { const cnt = []; let qs = []; for (let s = 1; s <= SEEDS; s++) { const q = read(build(id, lv, s)); if (s === 1) keep[id + lv] = q; const had = fails.size; page(id, lv, q, (m) => fail(`${id} L${lv}: ${m}`)); if (fails.size === had) pass++; [...places(q)].forEach((c) => { cnt[c] = (cnt[c] || 0) + 1; }); qs.push(q); if (qs.length === 5) { const h = fails.size; five(id, lv, qs, (m) => fail(`${id} L${lv}: ${m}`)); if (fails.size === h) pass++; qs = []; } }
  const tot = cnt.reduce((a, b) => a + (b || 0), 0); if (tot) for (let i = 0; i < cnt.length; i++) ok(cnt[i] && cnt[i] / tot > 0.5 / cnt.length && cnt[i] / tot < 1.5 / cnt.length, `${id} L${lv}: place ${i + 1} holds ${Math.round((100 * (cnt[i] || 0)) / tot)} %`); }
/* 4 */
banche(X, fail); pass++;
/* 5 */
let pg = 0, pt = 0; const poison = (name, run, want) => { pt++; const got = []; run((m) => got.push(m)); if (got.some((m) => m.includes(want))) pg++; else fail(`poison «${name}» not caught: ${got.slice(0, 2).join('; ') || 'nothing'}`); };
if (!args.includes('--no-poison')) {
  const C = (o) => { const d = structuredClone(Object.fromEntries(Object.entries(o).filter(([, v]) => typeof v !== 'function'))); d.part = (l) => (d.parts.find((q) => q.l === l) || { t: '' }).t; return d; }, pag = (k, f) => (bad) => { const q = C(keep[k]); f(q); page(k.slice(0, 5), Number(k[5]), q, bad); }, bank = (f) => (bad) => { const x = structuredClone(X); f(x); banche(x, bad); };
  const clean = []; for (const k in keep) page(k.slice(0, 5), Number(k[5]), C(keep[k]), (m) => clean.push(k + m)); banche(structuredClone(X), (m) => clean.push(m)); ok(!clean.length, 'the clean control fails: ' + clean[0]);
  poison('two right', pag('K-1941', (q) => { q.rows[0].opts.forEach((o) => { o.right = true; }); }), 'need differ'); poison('double answer', pag('K-1941', (q) => { q.rows[0].opts[1].w = q.rows[0].opts[0].w; }), 'twice in a row');
  poison('key swapped', pag('K-1962', (q) => { q.key[0] = q.key[0] === 'spiegare' ? 'chiedere' : 'spiegare'; }), 'that of the bank'); poison('number moved', pag('K-9292', (q) => { q.key[0] = q.key[0].replace(/numero \d/, 'numero 9'); }), 'another number');
  poison('another sentence', pag('K-9292', (q) => { q.key[0] = q.key[0].replace(/«.*»/, '«Piove?»'); }), 'another sentence'); poison('line missing', pag('K-8321', (q) => { q.say.pop(); }), 'without its line');
  poison('teacher part missing', pag('K-1741', (q) => { q.parts = q.parts.filter((z) => z.l !== 'E dopo'); }), 'E dopo'); poison('hole', pag('K-1971', (q) => { q.raw += ' undefined'; }), 'a hole'); poison('apostrophe', pag('K-1971', (q) => { q.raw += ' l\'orso'; }), 'straight'); poison('quotes', pag('K-1971', (q) => { q.raw += '«Ciao'; }), 'quotes'); poison('accent', pag('K-1971', (q) => { q.raw += ' perchè no'; }), 'accent'); poison('reading', pag('K-1971', (q) => { q.child += ' Leggi la parola.'; }), 'asked to read');
  poison('answer named', (bad) => { const q = C(keep['K-1941']), w = q.key[0], s = `«Ho visto un ${w}.»`; A.set(s, w); q.say[0] = s; page('K-194', 1, q, bad); }, 'names the answer');
  const Q = (f) => (bad) => { const l = [1, 2, 3, 4, 5].map((s) => read(build('K-832', 1, s))); f(l); five('K-832', 1, l, bad); }; poison('same copies', Q((l) => { l[1] = l[0]; }), 'are the same'); poison('same places', Q((l) => { l.forEach((q) => q.rows.forEach((r, i) => r.opts.forEach((o, j) => { o.right = j === i % 2; }))); }), 'same places'); poison('one place', Q((l) => { l[2].rows.forEach((r) => r.opts.forEach((o, j) => { o.right = j === 0; })); }), 'one place'); poison('row everywhere', Q((l) => l.forEach((q) => { q.say[0] = '«Sempre io.»'; })), 'more than three copies');
  poison('row sign', pag('K-1963', (q) => { q.parts.find((z) => z.l === 'Come si fa').t += ' Leggete le frasi della stella.'; }), 'names a row sign'); poison('story twice', bank((x) => { x.VIENE[0][0] = x.SOMIGLIA[0][0]; }), 'two levels of the same copy'); poison('short story', bank((x) => { x.STORIE[0].s = 'Troppo corta.'; }), '40 to 60'); poison('two pictures', bank((x) => { x.STORIE[0].f = 'libro gatto'; }), 'three pictures'); poison('longest', bank((x) => x.NOTIZIE.forEach((q) => { q[2] = q[2] + ' E poi, e poi, e poi, che cosa è successo?'; })), 'longest too often'); poison('level 3 repeats', bank((x) => { x.INSIEME[0][1][0] = x.SOMIGLIA[0][1][0]; }), 'level 3 repeats'); poison('level 2 repeats', bank((x) => { x.FRASI.chiedere[0] = x.MOTIVI.chiedere[0][1]; }), 'repeats level 1'); poison('right among wrong', bank((x) => { x.MOTIVI.pace[0][2] = 'pace'; }), 'among the wrong'); poison('apology', bank((x) => { x.MOTIVI.pace[0][2] = 'chiedere'; }), 'two answers'); poison('question', bank((x) => { x.FRASI.ridere[0] = '«Pronto?»'; }), 'question whose key');
}
for (const [m, c] of [...fails].slice(0, 40)) console.log('FAIL', m, c > 1 ? `x${c}` : '');
console.log(`verify-it-parlare: ${SEEDS * 18} pages, ${pass} passed, ${fails.size} kinds of fault, poisons ${pg} of ${pt}`); process.exit(fails.size ? 1 : 0);
