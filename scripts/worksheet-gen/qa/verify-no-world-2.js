#!/usr/bin/env node
/**
 * verify-no-world-2.js: the gate of batch no-world-2 (Norwegian 2. trinn: naturfag, samfunnsfag, KRLE, mat og helse and
 * livsmestring; Daily Teaching System, 2026-12-22): the 79 native pages of types/_shared/native/no.world-2.js and the new
 * types G2-133 to G2-144.
 *
 *   node qa/verify-no-world-2.js [--seeds=400] [--sweep=5] [--no-render] [--no-poison] [--only=G2-600,...] [--part=1/4]
 *
 *   1  registry  every type loads and prints Norwegian; the new ones refuse other languages; title at most 70 characters, used
 *                once, without a bar; three different level instructions, each naming what the page asks for
 *   2  pages     SEEDS seeds a level, read from the finished page and its page for the teacher: every answer is judged by
 *                qa/_no-world-2-facts.js (read one by one, apart from the banks) or worked out from the copy itself (tables,
 *                tallies, water in a glass, the map in squares, prices, years, times); order numbers follow SEQ; letters stand
 *                where the thing is (PLACE); the key names the answers; the text is whole and Norwegian; copies 1 to 5 differ
 *   3  tells     every place holds the right answer in its share; yes and no are even; the longest answer is not the right one;
 *                (since the native review: 28 to 38 % of the batch, half of a type at most; level 3 at least half new; no task answers another)
 *                the two answers of a task stand in another order on every copy of a level; no answer under a picture
 *   4  render    SWEEP copies of every level through the type's own print check (behind the render slot)
 *   5  poison    each check must fail on a page made wrong for it, and be quiet on the same page untouched
 */
'use strict';
const path = require('path'), WG = path.join(__dirname, '..');
const { makeRng, instanceSeed } = require(path.join(WG, 'lib', 'rng.js')), { loadType } = require(path.join(WG, 'lib', 'load-types.js'));
const { resolveStrings, withLevelInstruction } = require(path.join(WG, 'i18n', 'strings.js'));
const { ALL: REG, NEW } = require(path.join(WG, 'types/_shared/native/_no-world-2-pages.js')), K = require(path.join(WG, 'types/_shared/native/_no-world-2-kit.js'));
const { read, norm, low, bare, texts } = require('./_no-world-2-read.js'), { FACTS, SEQ, PLACE } = require('./_no-world-2-facts.js');
const TE = require('./_no-world-2-tells.js');
const args = process.argv.slice(2), opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const SEEDS = Number(opt('seeds', 400)), SWEEP = Number(opt('sweep', 5)), ONLY = opt('only', '').split(',').filter(Boolean), [PN, PT] = opt('part', '1/1').split('/').map(Number), IDS = Object.keys(REG).filter((x) => !ONLY.length || ONLY.includes(x)).filter((_, i) => i % PT === PN - 1);
let pass = 0; const fails = [], ok = (c, m) => { if (c) pass++; else fails.push(m); return c; };
const build = (t, lv, s, variant = s) => t.build({ theme: null, difficulty: lv, locale: 'no' }, { rng: makeRng(instanceSeed({ typeId: t.id, theme: null, difficulty: lv, seedEpoch: 1, variant: s })), variant, seedVariant: s });
/** what the child finds out or writes about itself: no answer in the key */
const FRI = /^(eget svar|)$/, num = (s) => { const m = /-?\d+(?:[.,]\d+)?/.exec(String(s).replace('minus ', '-')); return m ? Number(m[0].replace(',', '.')) : NaN; };
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/* ---------------------------------------------------------------- the answers that depend on the copy */
const KJEDE = [['bladet', 'larva', 'kjøttmeisa'], ['gresset', 'markmusa', 'ugla'], ['urtene', 'haren', 'gaupa'], ['bjørka', 'elgen', 'ulven'], ['granfrøet', 'ekornet', 'hauken']];
const KART = [['skolen', '#F2D27A'], ['biblioteket', '#C9A3D4'], ['kirka', '#5A5F66'], ['butikken', 'M-23,-8 L-20,-18']];
/** where the five places stand, read from the drawing: { name: [column 0-4, row 0-3] } */
function ruter(svg) { const o = {}; for (const m of svg.matchAll(/translate\((-?[\d.]+)[ ,](-?[\d.]+)\)([\s\S]*?)(?=translate\(|$)/g)) { const x = (+m[1] - 34) / 68 - 0.5, y = (+m[2] - 4 - 26) / 50 - 0.5; if (Math.abs(x - Math.round(x)) > 0.02 || Math.abs(y - Math.round(y)) > 0.02 || x < 0 || y < 0) continue; const k = KART.find((z) => m[3].includes(z[1])); const n = k ? k[0] : /M-19,-16 L19,-16/.test(m[3]) ? 'lekeplassen' : null; if (n && !o[n]) o[n] = [Math.round(x), Math.round(y)]; } return o; }
const TALL = { én: 1, to: 2, tre: 3, fire: 4 };
/** the answer worked out from the page; undefined = the facts decide */
function calcul(p, it) {
  const { id, big, tables: T } = p, q = it.t || '', t0 = T[0] || { rows: [], heads: [] }, row = (re, c = 1, t = t0) => { const r = t.rows.find((x) => re.test(x[0])); return r ? num(r[c]) : NaN; }, S = String;
  if (id === 'G2-698' && it.kind === 'gap') { const L = p.items.filter((x) => x.kind === 'gap').map((x) => x.key), k = KJEDE.find((x) => x.includes(it.key)), i = /starter|får maten sin fra/.test(q) ? 0 : /spist av|jakter på/.test(q) ? 1 : 2; return k && k.every((x) => L.includes(x)) ? k[i] : '?'; }
  if (id === 'G2-602' && it.kind === 'letters') { if (/løvetenner og meite/.test(q)) return S(row(/løvetann/) + row(/meitemark/)); if (/maur og snegler/.test(q)) return S(row(/maur/) + row(/snegle/)); if (/langs gjerdet/.test(q)) return S(row(/gjerdet/) - row(/plenen/)); return S(row(new RegExp('^' + q.slice(0, 5)))); }
  if (id === 'G2-134' && it.kind === 'letters') return S(row(new RegExp('^' + q)));
  if (id === 'G2-134' && it.kind === 'cell') return S(2 * row(new RegExp('^' + q.split(' – ')[0])));
  if (id === 'G2-693' && it.kind === 'letters') return /færre/.test(q) ? S(row(/plastpose/, 1) - row(/plastpose/, 2)) : S(row(/plastpose/, 1) + row(/serviett/, 1));
  if (id === 'G2-744' && it.kind === 'letters' && p.lv === 1) { const h = [...big.glass3.matchAll(/<rect x="([\d.]+)" y="([\d.]+)" width="64" height="([\d.]+)"/g)].map((m) => +m[3] / 11.4), i = /første/.test(q) ? 0 : /én/.test(q) ? 1 : 2, lab = texts(big.glass3).filter((x) => /dag|uke/.test(x.t)).map((x) => x.t).join(); return h.length === 3 && lab === 'første dag,etter 1 uke,etter 2 uker' ? S(Math.round(h[i] * 100) / 100) : '?'; }
  if (id === 'G2-744' && it.kind === 'letters') return /første uka/.test(q) ? S(row(/første/) - row(/én uke/)) : S(row(/første/) - row(/to uker/));
  if (id === 'G2-902' && p.lv === 3 && it.kind !== 'ask') { const v = t0.rows[0].map(num), M = Math.max(...v), m = Math.min(...v); return it.kind === 'letters' ? S(M - m) : v.filter((x) => x === (/varmeste/.test(q) ? M : m)).length === 1 ? t0.heads[v.indexOf(/varmeste/.test(q) ? M : m)] : 'two days alike'; }
  if (id === 'G2-136' && it.kind === 'letters') return S(t0.rows.filter((r) => r[1] === (/ikke/.test(q) ? 'nei' : 'ja')).length);
  if (id === 'G2-585' && it.kind === 'letters') return /igjen|ikke gjennom/.test(q) ? S(10 - row(/tykk ull/)) : S(row(/bomull/) - row(/tykk ull/));
  if (id === 'G2-701' && it.kind === 'letters') return (/siste/.test(q) ? num(t0.rows[2][1]) - num(t0.rows[0][1]) : num(t0.rows[1][1]) - num(t0.rows[0][1])) + ' cm';
  if (id === 'G2-700' && it.kind === 'letters') { const g = (n) => num(t0.rows[n - 1][1]); return (/lavere/.test(q) ? g(2) - g(3) : g(2) - g(1)) + ' cm'; }
  if (id === 'G2-747' && it.kind !== 'tf' && (it.kind === 'letters' ? p.lv < 3 : /^Hva fikk flest/.test(q))) {
    const svg = big.stemmer3, N = texts(svg).map((x) => x.t), V = N.map((_, i) => [...svg.matchAll(/M([\d.]+),([\d.]+) L/g)].filter((m) => +m[1] > 225 && +m[2] > 22 + i * 58 && +m[2] < 62 + i * 58).length); if (N.length !== 3) return '?';
    if (it.kind === 'ask') { const M = Math.max(...V); return V.filter((x) => x === M).length === 1 ? N[V.indexOf(M)] : 'as many'; } if (/til sammen/.test(q)) return S(V[0] + V[1] + V[2]); const m = /flere stemmer fikk (.+) enn (.+)\?/.exec(q); return S(m ? V[N.indexOf(m[1])] - V[N.indexOf(m[2])] : V[N.indexOf(q)]); }
  if (id === 'G2-747' && it.kind === 'letters') { const n = q.match(/\d+/g).slice(-2).map(Number); return S(n[0] - n[1]); }
  if (id === 'G2-413' && it.kind === 'ask') return t0.rows[0][t0.heads.indexOf(q.match(/på (\S+dag)/)[1])];
  if (id === 'G2-413' && it.kind === 'fill') { const w = t0.rows[0].map((x, i) => (x === q.replace(/:$/, '') ? t0.heads[i] : 0)).filter(Boolean); return w.length === 1 ? w[0] : w.length + ' days'; }
  if (id === 'G2-413' && it.kind === 'letters') { const n = q.match(/\d+/g).map(Number); return n[0] + n[1] + ' min'; }
  if (id === 'G2-680' && it.kind === 'letters') { const kl = (s) => { const m = /(\d+)\.(\d\d)/.exec(s); return 60 * m[1] + +m[2]; }, a = kl(t0.rows[0][1]), b = kl(t0.rows[t0.rows.length - 1][1]); return (/på bussen/.test(q) ? b - a : kl(q) - b) + ' min'; }
  if (id === 'G2-912') {
    const L = p.lv > 1 ? texts(big.linje) : [], Y = L.filter((x) => /^\d{4}$/.test(x.t)).sort((a, b) => a.x - b.x), h = (i) => norm(L.filter((x) => !/^\d{4}$/.test(x.t) && Math.abs(x.x - Y[i].x) < 1 && (i % 2 ? x.y < 60 : x.y > 115)).sort((a, b) => a.y - b.y).map((x) => x.t).join(' ')), y = Y.map((x) => +x.t);
    if (it.kind === 'ask' || it.kind === 'letters' || it.kind === 'tf') { if (y.length !== 4 || y.some((v, i) => i && v <= y[i - 1])) return '?'; if (/sist/.test(q)) return h(3); if (/født\?/.test(q)) return S(y[0]); if (/begynner/.test(q)) return S(y[1]); const m = /Hva skjer i (\d+)/.exec(q); if (m) return h(y.indexOf(+m[1]));
      const d = /fra (\d+) til (\d+)/.exec(q); if (d && it.kind === 'letters') return d[2] - d[1] + ' år'; const g = /Hvor gammel .* i (\d+)/.exec(q); if (g) return g[1] - y[0] + ' år'; if (it.kind === 'tf') { const a = /er (\d+) år i (\d+)/.exec(q), b = /går (\d+) år fra (\d+) til (\d+)/.exec(q); return (a ? +a[2] - y[0] === +a[1] : +b[3] - +b[2] === +b[1]) ? 'sant' : 'usant'; } } }
  if (id === 'G2-833' && !/Tenk/.test(it.h)) {
    const P = ruter(big.rutekart); if (Object.keys(P).length !== 5) return 'the map does not show five places'; if (it.kind === 'letters') return 'ABCDE'[P[q][0]] + (P[q][1] + 1);
    if (it.kind === 'ask') { const from = P[/Fra (\S+?):/.exec(q)[1]], n = (c) => (q.match(new RegExp(c, 'g')) || []).length, w = (d) => { const m = new RegExp('(én|to|tre|fire) ruter? mot ' + d).exec(q); return m ? TALL[m[1]] : 0; }, x = from[0] + n('→') - n('←') + w('øst') - w('vest'), y = from[1] + n('↓') - n('↑') + w('sør') - w('nord'), e = Object.keys(P).find((k) => P[k][0] === x && P[k][1] === y); return e || 'nowhere'; }
    if (it.kind === 'cell') { const r = p.items.filter((z) => z.kind === 'cell').indexOf(it), rr = t0.rows[r >> 1], a = P[rr[0]], b = P[rr[1]]; return r % 2 ? `${Math.abs(b[1] - a[1])} ${b[1] > a[1] ? 'sør' : 'nord'}` : `${Math.abs(b[0] - a[0])} ${b[0] > a[0] ? 'øst' : 'vest'}`; } }
  if (id === 'G2-588' && it.kind === 'ask' && /Hvor er (fjellet|stranda)/.test(q)) { const m = /fjellet/.test(q) ? /I (\S+) er det et høyt fjell/.exec(p.child) : /til havet i (\S+?)\./.exec(p.child); if (!m && /Fjellet står midt på øya/.test(p.child)) return 'midt på øya'; return m ? 'i ' + m[1] : '?'; }
  if (id === 'G2-676' && it.kind === 'tf') { const m = +/har (\d+) kr/.exec(it.h)[1], pr = +/(\d+) kr/.exec(q)[1]; return pr <= m ? it.opts[0].w : it.opts[1].w; }
  if (id === 'G2-676' && it.kind === 'cell') { const r = t0.rows.find((x) => x[0] === q.split(' – ')[0]); return num(r[1]) - +/(\d+) kr/.exec(r[0])[1] + ' kr'; }
  if (id === 'G2-676' && it.kind === 'letters') { const u = +/får (\d+) kr i uka/.exec(p.child)[1], pr = +/Prisen er (\d+) kr/.exec(p.child)[1]; if (pr % u) return 'not whole weeks'; if (+/Isen koster (\d+)/.exec(p.child)[1] !== u) return 'the ice cream is not one week'; return pr / u + (/i alt/.test(q) ? 1 : 0) + ' uker'; }
  if (id === 'G2-835' && it.kind === 'cell') { const r = t0.rows.find((x) => x[0] === q.split(' – ')[0]); return num(r[1]) * +/koster (\d+) kr/.exec(it.h)[1] + ' kr'; }
  if (id === 'G2-835' && it.kind === 'letters') return +/boller for (\d+) kr/.exec(p.child)[1] - +/koster (\d+) kr/.exec(p.child)[1] + ' kr';
  if (id === 'G2-885' && it.kind === 'cell') { const v = (s) => { const m = /^(\d+) (små|store?) flask/.exec(s); return m ? +m[1] * (m[2] === 'små' ? 2 : 3) : 0; }, n = q.split(' – ')[0]; return (/alle/.test(n) ? t0.rows.reduce((a, r) => a + v(r[0]), 0) : v(n)) + ' kr'; }
  if (id === 'G2-885' && it.kind === 'letters') { const n = p.child.match(/\d+ poser/g).map(num); return S(n[0] - n[1]); }
  return undefined;
}
/** the order that numbers on the page give themselves: a price, a year, a date */
const MND = ['august', 'september', 'oktober', 'november', 'desember', 'januar', 'februar'];
const tallOrd = { 'G2-676': (s) => +/(\d+) kr/.exec(s)[1], 'G3-736': (s) => +/(\d{4})/.exec(s)[1], 'G2-912': (s) => +/(\d{4})/.exec(s)[1], 'G2-620': (s) => { const m = /(\d+)\. (\S+)/.exec(s); if (/oktober eller november/.test(s)) return 2 * 40; if (/omkring 1\. desember/.test(s)) return 4 * 40 + 1; return MND.indexOf(m[2]) * 40 + +m[1]; } };

/** wordings that the author's own reading and the sister batches' reviews took out */
const RETIRE = [/\bpung/i, /\bhanda\b/, /Nålene stikker når/, /regulering som gnager/, /bjørnegrep/, /Liv blir født/, /Slipp frøet fra en stol/, /satt noe fast i halsen/, /prestekrage[^.]{0,20}annen farge/, /plastpose[^.]{0,30}om og om/, /Siddharta/, /Røde Kors/, /\bsigøyner/i, /\blapp(er|ene) i nord/, /når sola har gått ned/];
/* the line under the title names every kind of thing the page asks for */
const ORD = { match: /[Tt]rekk/, draw: /[Tt]egn|[Ll]ag|[Ff]argelegg/, tf: /[Kk]ryss/, ask: /[Kk]ryss/, sort: /[Kk]ryss/, pick: /[Kk]ryss/, ark: /[Kk]ryss/, tick: /[Kk]ryss/, write: /[Ss]kriv|[Ff]ortell|[Ll]ag|[Ff]orklar|[Hh]va liker/, fill: /[Ss]kriv|[Rr]egn/, gap: /[Ss]kriv/, letters: /[Ss]kriv|[Rr]egn|[Ff]inn rutene/, order: /[Ss]kriv 1 til|rekkefølge/, steps: /[Ss]kriv 1 til|rekkefølge/, cell: /[Rr]egn|[Ss]kriv/ };
const DELER = [['[Tt]rekk strek', ['match']], ['1 til \\d', ['order', 'steps']], ['rekkefølge', ['order', 'steps']], ['[Kk]ryss av', ['tf', 'ask', 'sort', 'pick', 'ark', 'tick']], ['Tegn\\b', ['draw', 'art', 'table']], ['[Rr]egn ut', ['letters', 'fill', 'cell']], ['[Ss]kriv bokstaven', ['letters']]];
const linje = (ins, kinds) => [...new Set(kinds)].filter((k) => ORD[k] && !ORD[k].test(ins)).map((k) => 'no word for ' + k).concat(DELER.filter(([r, L]) => new RegExp(r).test(ins) && !kinds.some((k) => L.includes(k))).map(([r]) => 'no part for ' + r));
const KRLE = new Set(['G2-751', 'G2-142', 'G2-752', 'G2-143', 'G2-620', 'G2-144', 'G1-025', 'G1-024', 'G2-032', 'G2-750']);
const STOP = new Set(['dans', 'eller', 'ikke', 'alle', 'barn', 'barnet', 'skolen', 'noen', 'over', 'under', 'etter', 'være', 'blir']);
const gros = (s) => (low(s).replace(/#.*/, '').match(/[a-zæøåé]{4,}/g) || []).filter((w) => !STOP.has(w)).map((w) => w.replace(/(ene|en|et|er|a|e)$/, ''));

function faults(html, extra) {
  const p = read(html, extra), f = new Set(), bad = (m) => f.add(m), id = p.id, all = p.child + ' ¶ ' + p.teacher, facit = p.T.Fasit || '', flat = norm(facit), T = FACTS[id] || {};
  if (!REG[id] || !p.lv) { bad('no page'); return { f: [...f], p }; }
  const hole = /undefined|NaN|\[object|»»|««|\s,|\.\.(?!\.)|\$\{| \.(?!\.)/; if (hole.test(all)) bad('the text has a hole: ' + all.match(new RegExp('.{0,20}(' + hole.source + ').{0,20}'))[0]);
  { const m = /(^|\s)([a-zæøå]{2,}) \2(?=[\s.,])/i.exec(['Slik gjør dere', 'Godt å vite', 'Husk'].map((l) => p.T[l] || '').join(' ¶ ')); if (m) bad('a word twice: ' + m[0]); }
  /* the writing line beside a sentence holds the word in a child's hand */
  for (const m of html.matchAll(/data-c3-item="w\d+" data-c3-key="([^"]*)"><div[^>]*><svg[^>]* width="(\d+)"/g)) if (+m[2] < (FRI.test(m[1]) ? 190 : Math.max(90, m[1].length * 13 + 20))) bad(`the writing line is too short: ${m[1]} (${m[2]} px)`);
  if (/[\u{1F000}-\u{1FFFF}\u2705\u274C]/u.test(all)) bad('an emoji'); if (/www\.|https?:|\.com\b/.test(all)) bad('a web address');
  const sv = /.{0,12}([äöÄÖ]|\b(och|inte|är|Facit|sig|efter|uge|mælk|hvad|noget|ikkje|eg|kva|ein|ho)\b).{0,12}/i.exec(all); if (sv) bad('a Swedish, Danish or nynorsk word: ' + sv[0]);
  for (const re of RETIRE) if (re.test(all)) bad('a wording that was taken out: ' + all.match(re)[0]);
  if (KRLE.has(id) && /\bvi tror\b/i.test(all)) bad('we believe, on a page about religion');
  if (/samisk|\bsame(r|ne|ne?s)\b|\blavvo\b|\bjoik/i.test(p.child)) bad('Sami content that a Sami reader has not read');
  for (const l of ['Slik gjør dere', 'Godt å vite']) if (!(p.T[l] || '').trim()) bad('the page for the teacher is not whole: ' + l);
  linje(REG[id].ins[p.lv - 1], p.parts.map((x) => x.kind).concat(p.items.map((x) => x.kind))).forEach((x) => bad('the line under the title: ' + x));
  const keyed = p.items.filter((it) => !FRI.test(it.key)); if (keyed.length && !facit) bad('no key');
  if (/[.!?][:,;](?!\))|[.] –/.test(facit)) bad('two marks beside each other in the key: ' + facit.match(/.{0,20}([.!?][:,;]|[.] –)/)[0]);
  /* no answer in a caption of an order, over a column, or in the label of a line */
  const caps = p.items.filter((x) => ['order', 'steps'].includes(x.kind)).map((x) => x.t), holds = (cap, s) => { const g = gros(s), c = gros(cap); return g.length ? g.every((w) => c.includes(w)) : false; };
  for (const it of p.items) if (it.kind === 'ask' && !it.multi) for (const cap of caps) if (holds(cap, it.key) && !it.opts.some((o) => !o.right && holds(cap, o.w)) && gros(it.t).filter((w) => gros(cap).includes(w)).length) bad(`the answer stands in a step: ${it.t} – ${cap}`);
  p.parts.forEach((x, i) => { if (x.kind === 'sort') p.items.filter((it) => it.part === i && it.pic && x.heads.includes(it.pic)).forEach((it) => bad('the picture over the column lies in a row: ' + it.q)); });
  const nums = {}, inKey = (w) => { if (w && !low(flat).includes(bare(w))) bad('the key does not name ' + w); };
  for (const it of p.items) {
    const R = it.opts.filter((o) => o.right).map((o) => o.w), F1 = T[it.kind + '|' + it.h] || {};
    if (new Set(it.opts.map((o) => o.w)).size !== it.opts.length) bad('an answer twice: ' + (it.q || it.h));
    if (it.multi) { it.opts.forEach((o, i) => { if ((it.key[i] === '1') !== o.right) bad('the marks and the boxes differ: ' + o.w); const t = F1[o.q]; if (t === undefined) bad('no fact for: ' + it.h + ' ' + o.q); else if ((t === 'ja') !== o.right) bad(`wrong: ${o.q} is ${t}`); }); const n = { to: 2, tre: 3, fire: 4 }[(/av (to|tre|fire) ting/.exec(it.h) || [])[1]]; if (n && R.length !== n) bad(`${R.length} right, the heading asks for ${n}`); continue; }
    if (it.opts.length) { if (R.length !== 1) bad(`${R.length} right answers: ${it.q}`); else if (it.key !== R[0]) bad(`the stamp says ${it.key}, the box ${R[0]}: ${it.q}`); }
    if (['order', 'steps'].includes(it.kind)) { (nums[it.part] = nums[it.part] || []).push([Number(it.key), it.q, it.t]); continue; }
    if (PLACE[id] && (/^[A-F]$/.test(it.key) || (it.kind === 'fill' && /^[A-F]$/.test(it.t)))) {
      const L = it.kind === 'fill' ? it.t : it.key, nom = it.kind === 'fill' ? it.key : it.t, xy = PLACE[id].at[nom], c = texts(p.big[PLACE[id].big]).filter((x) => x.t === L);
      if (!xy) bad('no place known for: ' + nom); else if (c.length !== 1) bad(`the letter ${L} stands ${c.length} times in the picture`); else if (Math.hypot(c[0].x - xy[0], c[0].y - xy[1]) > 4) bad(`${nom} is not at ${L}`); if (!new RegExp('(^|[ .:])' + L + '\\b').test(flat)) bad('the key does not give the letter of ' + nom); continue; }
    if (FRI.test(it.key)) continue;
    if (it.kind === 'match') { const r = p.parts[it.part].right, l = gros(it.t).filter((w) => gros(it.key).includes(w)); if (l.length && r.some((x) => x.t) && !/^bilde/.test(it.key)) bad(`the label holds the answer: ${it.t} – ${it.key}`); if (r.some((x) => x.t) && !r.some((x) => low(x.t).includes(bare(it.key)))  && !F1[it.q]) bad(`the partner of ${it.t} is not on the right: ${it.key}`); if (id !== 'G2-686' && it.pic && !it.t && r.every((x) => !x.t)) bad('a line between two pictures without a word'); }
    const c = calcul(p, it);
    if (c !== undefined) { if (c !== it.key) bad(`the page itself says ${c}: ${it.h} ${it.q} ${it.key}`); if (it.kind !== 'tf') inKey(it.key); continue; }
    const fact = F1[it.q]; if (fact === undefined) { bad(`no fact for: ${it.kind} ${it.h} ${it.q}`); continue; }
    const [a, w = ''] = fact.split('~'), W = w.split('/').map(norm), A = a.split('|'); if (!A.includes(it.key)) bad(`wrong: ${it.q} is ${a}, not ${it.key}`);
    if (it.kind === 'ask') { it.opts.forEach((o) => { if (!A.includes(o.w) && !W.includes(norm(o.w)) && !w.includes(o.w)) bad(`an answer nobody has read: ${it.q} ${o.w}`); }); if (it.opts.filter((o) => A.includes(o.w)).length > 1) bad('two right answers: ' + it.q); }
    if (['ask', 'fill', 'letters', 'gap', 'cell'].includes(it.kind)) inKey(it.key);
  }
  for (const n of Object.values(nums)) { const s = n.slice().sort((x, y) => x[0] - y[0]); if (s.some((x, i) => x[0] !== i + 1)) bad('the numbers are not 1 to ' + s.length);
    const tall = tallOrd[id] ? s.map((x) => tallOrd[id](x[1])) : null, good = tall ? tall.every((v, i) => v >= 0 && (!i || v > tall[i - 1])) : (SEQ[id] || []).some((S) => { const at = s.map((x) => S.indexOf(x[1])); return at.every((x, i) => x >= 0 && (!i || x > at[i - 1])); });
    if (!good) bad('the steps are out of order: ' + s.map((x) => x[1]).join(' > ')); if (n.every((x, i) => x[0] === i + 1)) bad('the steps already stand in the right order'); s.forEach((x) => { if (!new RegExp('(^|[·.,: ] ?)' + x[0] + ' \\S').test(flat)) bad('the key does not name number ' + x[0]); }); }
  return { f: [...f], p };
}
/** the order of the two answers of every task with two choices and three rows or more */
const orden = (p) => p.parts.map((x, i) => p.items.filter((it) => it.part === i && !it.multi && it.opts.length === 2 && !['ask', 'tick'].includes(it.kind)).map((it) => it.opts.findIndex((o) => o.right)).join('')).filter((s) => s.length > 2);
/** five copies: five orders of the two answers */
function ordenFeil(L) { const f = []; L.forEach((five, l) => { for (let k = 0; k < five[0].length; k++) { const o = five.map((x) => x[k]); if (new Set(o).size !== o.length) f.push(`level ${l + 1}: two copies with the same order of the two answers: ${o.join(' ')}`); } }); return f; }
/** a type whose right option is the longest more than half the time */
const forLang = (L) => L.length > 3 && 2 * L.filter(Boolean).length > L.length;
const places = (p) => p.items.map((it) => (it.multi ? it.key : it.opts.length ? it.opts.findIndex((o) => o.right) : ['order', 'steps', 'letters'].includes(it.kind) ? it.key : it.q)).join('|');

(async () => {
  const t0 = Date.now(), types = {}, no = require(path.join(WG, 'i18n/strings.no.json')), titles = {};
  for (const x of Object.values(no.types || no)) if (x && x.title) titles[x.title] = (titles[x.title] || 0) + 1;
  for (const id of IDS) {
    let t; try { t = loadType(id); } catch (e) { ok(false, `${id} does not load: ${e.message}`); continue; } types[id] = t; const g = REG[id];
    ok(g.title.length <= 70 && !/\|/.test(g.title), `${id} title: ${g.title}`); ok(new Set(g.ins).size === 3 && g.ins.every((x) => x.length <= 80), `${id} level instructions`); ok(g.but.length >= 30 && g.but.length <= 95, `${id} skill sentence ${g.but.length}`);
    const S = resolveStrings(id, 'no', t), ins = [1, 2, 3].map((l) => withLevelInstruction(S, id, l, 'no')); ok(norm(S.title) === norm(K.ty(g.title)), `${id} title in the strings: ${S.title}`); ok(titles[S.title] === 1, `${id} title used ${titles[S.title]} times`); ok(ins.map((x) => norm(x.instruction)).join() === g.ins.map((x) => norm(K.ty(x))).join(), `${id} level instructions in the strings`);
    if (NEW[id]) { let threw = false; try { t.build({ difficulty: 1, locale: 'de' }, { rng: makeRng('1') }); } catch (e) { threw = true; } ok(threw && t.onlyLocales.includes('no'), `${id} prints another language`); }
  }
  /* the longest answer is not the right one more often than chance allows */
  { let n = 0, L = 0; for (const G of Object.values(FACTS)) for (const [k, T] of Object.entries(G)) if (/^ask/.test(k)) for (const v of Object.values(T)) { const [a, w = ''] = v.split('~'); if (a.includes('|') || !w) continue; n++; if (a.length > Math.max(...w.split('/').map((x) => x.length)) + 4) L++; } ok(L / n < 0.42, `the right answer is clearly the longest in ${L} of ${n} questions`); }
  let pages = 0; const clean = {}, langt = { n: 0, L: 0 };
  for (const id of IDS) { const to2 = [], sett = new Set(), tre = [], spm = []; for (const lv of [1, 2, 3]) {
    if (!types[id]) continue; const seen = {}, pos = {}, sigs = [], at = []; let yes = 0, tfs = 0;
    for (let s = 1; s <= SEEDS; s++) {
      let b; try { b = build(types[id], lv, s); } catch (e) { seen['throws: ' + e.message] = s; continue; }
      if (s < 6) { const w = build(types[id], lv, s, s + 5 * lv); if (w.bodyHtml !== b.bodyHtml || w.extraPages[0].bodyHtml !== b.extraPages[0].bodyHtml) seen['the wave numbers its copies through the levels and gets another page'] = s; }
      pages++; const { f, p } = faults(b.bodyHtml, b.extraPages[0].bodyHtml); f.forEach((x) => { seen[x] = seen[x] || s; }); if (s === 1) clean[id + '|' + lv] = b;
      if (lv < 3 && s < 26) TE.lukket(p).forEach((x) => sett.add(x)); if (s < 6) { if (lv === 3) tre.push(p); p.items.forEach((it) => { if (it.kind === 'ask' && !it.multi && it.opts.length > 2) spm.push(TE.longest(it)); }); TE.tells(p).forEach((x) => { seen['a tell: ' + x] = s; }); sigs.push(norm(p.child + p.teacher)); at.push(places(p)); (to2[lv - 1] = to2[lv - 1] || []).push(orden(p)); }
      p.items.forEach((it) => { if (it.multi || !it.opts.length || ['sort', 'tick'].includes(it.kind)) return; const k = it.opts.length, i = it.opts.findIndex((o) => o.right); if (it.kind === 'tf') { tfs++; if (i === 0) yes++; } else (pos[k] = pos[k] || Array(k).fill(0))[i]++; });
    }
    ok(!Object.keys(seen).length, `${id} level ${lv}: ` + Object.entries(seen).slice(0, 4).map(([k, s]) => `${k} (seed ${s})`).join('; '));
    ok(new Set(sigs).size === sigs.length, `${id} level ${lv}: copies 1 to 5 repeat a text`); if (at[0]) { ok(at[0] !== at[1], `${id} level ${lv}: copies 1 and 2 have the same answer places`); ok(at[2] !== at[3], `${id} level ${lv}: copies 3 and 4 have the same answer places`); }
    if (SEEDS >= 200) { for (const [k, a] of Object.entries(pos)) { const n = a.reduce((x, y) => x + y, 0); if (n >= 200) ok(a.every((x) => Math.abs(x / n - 1 / k) < 0.11), `${id} level ${lv}: the right answer sits ${a.map((x) => Math.round(100 * x / n)).join('/')} %`); } if (tfs >= 200) ok(Math.abs(yes / tfs - 0.5) < 0.11, `${id} level ${lv}: ${Math.round(100 * yes / tfs)} % yes`); }
  }
    /* native review 2026-12-22: the longest of three options is the right one in 28 to 38 % of the batch and in half of a type at most; level 3 asks at least half of its closed items new */
    { const L = spm.filter(Boolean).length; langt.n += spm.length; langt.L += L; ok(!forLang(spm), `${id}: the right option is the longest in ${L} of ${spm.length}`); } tre.forEach((p, i) => { const [a, b] = TE.nyTre(p, sett); ok(2 * a >= b, `${id} level 3 copy ${i + 1}: only ${a} of ${b} closed items are new`); });
    if (SEEDS >= 5 && to2.length) { const o = ordenFeil(to2.filter((x) => x && x.length === 5)); ok(!o.length, `${id}: ${o.slice(0, 3).join('; ')}`); } }
  if (IDS.length === Object.keys(REG).length) ok(langt.L / langt.n >= 0.28 && langt.L / langt.n <= 0.38, `the right option is the longest in ${langt.L} of ${langt.n} questions of the batch`);
  /* render */
  let shots = 0; if (!args.includes('--no-render')) {
    const puppeteer = require('puppeteer'), fs = require('fs'), { renderInstance } = require(path.join(WG, 'render', 'render-instance.js')), OUT = fs.mkdtempSync(path.join(require('os').tmpdir(), 'now2-')), browser = await puppeteer.launch({ headless: 'new' }), page = await browser.newPage();
    try { for (const id of IDS) for (const lv of [1, 2, 3]) for (let s = 1; s <= SWEEP; s++) { const g = REG[id], ti = K.ty(g.title), pt = K.brk(g.title); try {
      const r = await renderInstance({ type: types[id], theme: null, difficulty: lv, locale: 'no', strings: { title: ti, instruction: K.ty(g.ins[lv - 1]), ...(pt !== ti ? { printTitle: pt } : {}), source: 'locale' }, variant: s, page, outDir: OUT, baseName: 'x' }); shots++;
      const bad = [].concat(r.qa.lints || [], r.qa.verify || []); ok(!bad.length, `${id} level ${lv} copy ${s}: ${JSON.stringify(bad).slice(0, 220)}`); } catch (e) { ok(false, `${id} level ${lv} copy ${s}: ${e.message.slice(0, 220)}`); } } } finally { await browser.close(); fs.rmSync(OUT, { recursive: true, force: true }); }
  }
  /* poison */
  let poisons = 0; if (!args.includes('--no-poison') && !ONLY.length) {
    const first = (id, lv, fn, want, extraFn) => { if (!IDS.includes(id)) return; const b = clean[id + '|' + lv]; if (!b) return ok(false, `poison ${id}: no page`); const e = b.extraPages[0].bodyHtml, c = faults(b.bodyHtml, e).f, h = fn ? fn(b.bodyHtml) : b.bodyHtml, x = extraFn ? extraFn(e) : e, d = faults(h, x).f; poisons++; ok(!c.length, `poison ${id}: the page is not clean before: ${c[0]}`); ok(d.some((m) => want.test(m)), `poison ${id} level ${lv} ${want}: ${h === b.bodyHtml && x === e ? 'NOTHING CHANGED' : d.slice(0, 2).join('; ') || 'not found'}`); };
    const part = (kind, fn, k0 = kind) => (h) => { const i = h.indexOf(`data-w1-part="${k0}"`); if (i < 0) return h; const j = h.indexOf('data-w1-part="', i + 20); return h.slice(0, i) + fn(j < 0 ? h.slice(i) : h.slice(i, j)) + (j < 0 ? '' : h.slice(j)); };
    const KEYS = /data-c3-item="[^"]*" data-c3-key="([^"]+)"/g, set = (x, w) => x.replace(/data-c3-key="[^"]*"/, `data-c3-key="${w}"`);
    const swap = (h) => { const k = [...h.matchAll(KEYS)], b = k.find((x) => x[1] !== k[0][1]); return k.length > 1 && b ? h.replace(k[0][0], '\u0001').replace(b[0], set(b[0], k[0][1])).replace('\u0001', set(k[0][0], b[1])) : h; };
    const KEY = (k, k0) => part(k, swap, k0);
    /** the first question of a part: another box is the right one, in the stamp and in the marks */
    const TURN = (k) => part(k, (h) => { const m = h.match(/data-c3-item="[^"]*" data-c3-key="([^"]+)"[\s\S]*?(?=data-c3-item="|$)/); if (!m) return h; const o = [...m[0].matchAll(/data-c3-opt="([^"]+)"/g)].map((x) => x[1]).find((w) => w !== m[1]); return h.replace(m[0], m[0].replace(`data-c3-key="${m[1]}"`, `data-c3-key="${o}"`).replace(/data-c3-right="1"/, 'data-c3-right="0"').replace(new RegExp(`(data-c3-opt="${esc(o || '')}"[^>]*?)data-c3-right="0"`), '$1data-c3-right="1"')); });
    const plus = (s) => (h) => h.replace(/<\/div>/, ' ' + s + '</div>'), key = (fn) => (e) => { const i = e.indexOf('>Fasit<'); return i < 0 ? e : e.slice(0, i + 7) + fn(e.slice(i + 7)); };
    const lvOf = (id, re) => [1, 2, 3].find((l) => clean[id + '|' + l] && re.test(clean[id + '|' + l].bodyHtml));
    for (const id of IDS) {
      for (const k of ['order', 'steps']) { const lv = lvOf(id, new RegExp(`data-w1-part="${k}"`)); if (lv) first(id, lv, KEY(k), /out of order/); }
      for (const k of ['tf', 'ask', 'sort']) { const lv = lvOf(id, new RegExp(`data-w1-part="${k}"`)); if (lv) first(id, lv, TURN(k), /wrong:|the page itself says/); }
      for (const k of ['match', 'letters']) { const lv = [1, 2, 3].find((l) => clean[id + '|' + l] && [...part(k, (h) => { clean.x = h; return h; })(((clean.x = ''), clean[id + '|' + l].bodyHtml)) && clean.x.matchAll(KEYS)].map((m) => m[1]).filter((x, i, L) => L.indexOf(x) === i).length > 1); if (lv) first(id, lv, KEY(k), /wrong:|the page itself says|is not at/); }
      { const lv = lvOf(id, /data-no2-gap/); if (lv) first(id, lv, KEY('gap', 'fill'), /wrong:|the page itself says/); }
      { const lv = [1, 2, 3].find((l) => clean[id + '|' + l] && (clean[id + '|' + l].bodyHtml.match(/data-c3-item="c\d+" data-c3-key="[^"]+"/g) || []).length > 1); if (lv) first(id, lv, KEY('cell', 'table'), /wrong:|the page itself says/); }
      if (PLACE[id]) { const lv = lvOf(id, /data-w1-part="letters"/); first(id, lv, (h) => { const L = [...h.matchAll(/>([A-F])<\/text>/g)]; return h.replace(L[0][0], '>\u0002</text>').replace(L[1][0], L[0][0]).replace('>\u0002</text>', L[1][0]); }, /is not at/); }
    }
    first('G2-744', 1, (h) => h.replace(/(width="64" height=")([\d.]+)/, (z, a, y) => a + (+y - 20)), /page itself says/); first('G2-747', 1, (h) => h.replace(/<path d="M236[^>]*>/, ''), /page itself says/); first('G2-137', 3, (h) => h.replace(/(data-c3-item="w1"[^>]*><div[^>]*><svg[^>]* width=")\d+/, (z, a) => a + '60'), /writing line is too short/);
    first('G2-833', 1, (h) => h.replace('#C9A3D4', '#F2D27A').replace('#F2D27A', '#C9A3D4'), /page itself says|five places/); first('G2-625', 1, part('pick', (h) => h.replace('data-c3-right="1"', 'data-c3-right="0"')), /marks and the boxes/);
    first('G2-600', 2, part('ask', (h) => h.replace(/data-c3-opt="([^"]+)" data-c3-right="0"/, 'data-c3-opt="å telle til tusen" data-c3-right="0"')), /nobody has read/); first('G2-600', 2, part('ask', (h) => { const o = [...h.matchAll(/data-c3-opt="([^"]+)"/g)].map((m) => m[1]); return h.replace(`data-c3-opt="${o[1]}"`, `data-c3-opt="${o[0]}"`); }), /an answer twice/);
    first('G2-751', 1, plus('Vi tror at'), /we believe/); first('G2-600', 1, null, /a word twice/, (e) => e.replace(/(>Slik gjør dere<\/div><div[^>]*>)/, '$1Barna barna løper. ')); for (const [s, re] of [['en undefined ting', /hole/], ['ord , mer', /hole/], ['\u{1F600}', /emoji/], ['www.skole.no', /web address/], ['Jag är inte', /Swedish/], ['Hvad gør vi', /Swedish/], ['ikkje', /Swedish/], ['Samene bor i lavvo.', /Sami/], ['en pung', /taken out/], ['handa mi', /taken out/], ['regulering som gnager', /taken out/], ['Liv blir født', /taken out/], ['sigøynere', /taken out/]]) if (re) first(IDS.includes('G2-600') ? 'G2-600' : IDS[0], 1, plus(s), re);
    const z = IDS.includes('G2-600') ? 'G2-600' : IDS[0]; first(z, 1, null, /not whole/, (e) => e.replace(/(>Slik gjør dere<\/div><div[^>]*>)[^<]*</, '$1<')); first(z, 1, null, /no key|does not name/, key((e) => e.replace(/>[^<]+</, '><'))); first(z, 1, null, /two marks/, key((e) => e.replace(/1\. /, '1. slutt., ')));
    first('G2-600', 2, null, /does not name/, key((e) => e.replace(/>[^<]+</, '>1. 2<'))); first('G2-601', 1, null, /key does not name number/, key((e) => e.replace(/([ >·])(\d) (?=\S)/g, '$1')));
    first('G2-601', 1, part('order', (h) => { let i = 0; return h.replace(/data-c3-key="\d"/g, () => `data-c3-key="${++i}"`); }), /already stand|out of order/);
    { const it = (t, key, W, x = {}) => ({ kind: 'ask', part: 0, t, h: 'x', key, opts: [{ w: key, right: true }, ...W.map((w) => ({ w, right: false }))], ...x }), P = (...items) => ({ id: 'X', items });
      poisons += 5; ok(TE.longest(it('Hva?', 'en veldig lang og full forklaring', ['kort', 'nei'])) && !TE.longest(it('Hva?', 'kort', ['lengre svar', 'nei'])) && forLang([true, true, true, false]) && !forLang([true, true, false, false]), 'poison: a type with the longest right option is not found');
      ok(TE.tells(P(it('Barna får aldri tid til å leke. Hvilken rettighet?', 'å leke', ['å hvile', 'å lære']))).length === 1 && !TE.tells(P(it('Ballen ligger urørt. Hvilken rettighet?', 'å leke', ['å hvile', 'å lære']))).length, 'poison: an answer in its own item is not found');
      ok(TE.tells(P(it('Hvor mange lys brenner fjerde søndag?', 'fire', ['ett', 'åtte']), it('Adventskransen har fire lys, ett nytt hver søndag.', 'sant', ['usant'], { kind: 'tf', part: 1 }))).length === 1, 'poison: a task that answers another is not found');
      const gml = new Set(TE.lukket(P(it('Hva er fred?', 'a', ['b', 'c']), it('Hva er krig?', 'a', ['b', 'c'])))), n3 = (p) => { const [a, b] = TE.nyTre(p, gml); return 2 * a >= b; }; ok(!n3(P(it('Hva er fred?', 'a', ['b', 'c']))) && n3(P(it('Hva er fred?', 'a', ['b', 'c']), it('Hvorfor?', 'a', ['b', 'c']))), 'poison: a level 3 that repeats level 2 is not found'); }
    { poisons += 4; ok(ordenFeil([[['1001'], ['0110'], ['1001'], ['0110'], ['1001']]]).length > 0 && !ordenFeil([[['1001'], ['0110'], ['1000'], ['0111'], ['0011']]]).length, 'poison: two orders on five copies are not found'); ok(linje('Trekk strek.', ['match', 'draw']).length && linje('Trekk strek. Tegn. Kryss av.', ['match', 'draw']).length && !linje('Trekk strek. Tegn.', ['match', 'draw']).length, 'poison: a line that forgets a part is not found'); }
  }
  /* no word tells the answer in the rows of statements (qa/_vf-words.js, 23 December 2026); the order in a row of four belongs to the kit, so no rule of rhythm here */
  if (PN === 1 || ONLY.length) { const v = require('./_vf-words.js').gate('wave-yqk-no', { only: ONLY, rhythm: false, poison: !args.includes('--no-poison') }); ok(true); v.faults.forEach((x) => ok(false, x)); v.poisons.forEach(([name, found]) => { poisons++; ok(found, 'poison: not found: ' + name); }); }
  console.log(`verify-no-world-2: ${pass} passed, ${fails.length} failed | ${IDS.length} types, ${pages} pages read, ${shots} rendered, ${poisons} poisons | ${Math.round((Date.now() - t0) / 1000)} s`);
  fails.slice(0, Number(opt('show', 60))).forEach((f) => console.log('  FAIL ' + f.slice(0, 420))); process.exit(fails.length ? 1 : 0);
})();
