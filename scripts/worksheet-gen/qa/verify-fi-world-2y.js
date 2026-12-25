#!/usr/bin/env node
/**
 * verify-fi-world-2y.js: the gate of batch fi-world-2y (Finnish 2. luokka: ympäristöoppi; Daily Teaching System, 2026-12-25): the 68 native pages
 * of types/_shared/native/fi.world-2y.js and the new types G2-124 to G2-127. Made from verify-fi-world-2s.js.
 *
 *   node qa/verify-fi-world-2y.js [--seeds=400] [--sweep=5] [--no-render] [--no-poison] [--only=G2-618,...] [--part=1/4]
 *
 *   1  registry  every type loads and prints Finnish; the new ones refuse other languages; title at most 70 characters, used once, capital only on the
 *                first word; three different level instructions, each naming what the page asks for
 *   2  pages     SEEDS seeds a level, read from the finished page and its page for the teacher: every answer is judged by qa/_fi-world-2y-facts.js (read one
 *                by one, apart from the banks) or worked out from the copy itself (tables, water in a glass, the map, times, deposits); order numbers follow
 *                SEQ; letters stand where the thing is (PLACE); the key names the answers; the text is whole and Finnish; copies 1 to 5 differ
 *   3  tells     every place holds the right answer in its share; the longest of three options is the right one in 28 to 38 % of the batch and in half of a
 *                type at most; level 3 asks at least half of its closed items new; no task answers another; the two answers of a task stand in another order
 *                on every copy of a level
 *   4  render    SWEEP copies of every level through the type's own print check (behind the render slot)
 *   4b patterns  what the review of 2026-12-25 found, through every type (qa/_fi-world-2y-patterns.js)
 *   5  poison    each check must fail on a page made wrong for it, and be quiet on the same page untouched
 */
'use strict';
const path = require('path'), WG = path.join(__dirname, '..');
const { makeRng, instanceSeed } = require(path.join(WG, 'lib', 'rng.js')), { loadType } = require(path.join(WG, 'lib', 'load-types.js'));
const { resolveStrings, withLevelInstruction } = require(path.join(WG, 'i18n', 'strings.js'));
const { ALL: REG, NEW } = require(path.join(WG, 'types/_shared/native/_fi-world-2y-pages.js')), K = require(path.join(WG, 'types/_shared/native/_fi-world-2y-kit.js'));
const { read, norm, low, bare, texts } = require('./_fi-world-2y-read.js'), { FACTS, SEQ, PLACE } = require('./_fi-world-2y-facts.js');
const TE = require('./_fi-world-2y-tells.js'), VF = require('./_fi-world-2y-vf.js'), PA = require('./_fi-world-2y-patterns.js'), ark = [];
const args = process.argv.slice(2), opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const SEEDS = Number(opt('seeds', 400)), SWEEP = Number(opt('sweep', 5)), ONLY = opt('only', '').split(',').filter(Boolean), [PN, PT] = opt('part', '1/1').split('/').map(Number), IDS = Object.keys(REG).filter((x) => !ONLY.length || ONLY.includes(x)).filter((_, i) => i % PT === PN - 1);
let pass = 0; const fails = [], ok = (c, m) => { if (c) pass++; else fails.push(m); return c; };
const build = (t, lv, s, variant = s) => t.build({ theme: null, difficulty: lv, locale: 'fi' }, { rng: makeRng(instanceSeed({ typeId: t.id, theme: null, difficulty: lv, seedEpoch: 1, variant: s })), variant, seedVariant: s });
/** what the child finds out or writes about itself: no answer in the key */
const FRI = /^(oma vastaus|)$/, num = (s) => { const m = /-?\d+(?:[.,]\d+)?/.exec(String(s).replace('−', '-')); return m ? Number(m[0].replace(',', '.')) : NaN; };
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/* ---------------------------------------------------------------- the answers that depend on the copy */
const DAYS = { maanantai: 'maanantaina', tiistai: 'tiistaina', keskiviikko: 'keskiviikkona', torstai: 'torstaina', perjantai: 'perjantaina' };
const RUOTSI = { kissa: 'katt', kiitos: 'tack', koulu: 'skola', kirja: 'bok', aurinko: 'sol', koira: 'hund', maito: 'mjölk', kala: 'fisk', hei: 'hej', talo: 'hus' };
const LUVUT = { kaksi: 2, kolme: 3, neljä: 4, viisi: 5 }, TARJOUS = { kengät: /kengät/, pallo: /pallo/, murot: /murot|muro/, reppu: /reppu/, peli: /peli/ };
const at = (p, L, xy) => { const A = Array.isArray(xy[0]) ? xy : [xy], c = texts(p.art).filter((x) => x.t === L); return c.length > 0 && c.length % A.length === 0 && c.every((x) => A.some((a) => Math.hypot(x.x - a[0], x.y - a[1]) < 4)); };
/** the strokes of the tally on the board, counted in the drawing: one row every 58 px */
const TALLY = (svg) => { const n = texts(svg).map((x) => x.t), one = svg.slice(0, svg.indexOf('</svg>') + 6), c = [0, 0, 0]; for (const m of one.matchAll(/<path d="M[\d.]+,([\d.]+) L[^"]*"[^>]*stroke-width="3.4"/g)) c[Math.floor((+m[1] - 20) / 58)]++; return Object.fromEntries(n.slice(0, 3).map((w, i) => [w, c[i]])); };
/** the answer worked out from the page; undefined = the facts decide */
function calcul(p, it) {
  const { id, tables: T } = p, q = it.t || '', t0 = T[0] || { rows: [], heads: [] }, S = String, C = p.child;
  if (id === 'G2-747' && it.kind === 'ask' && /^Onko voittajalla/.test(q)) { const v = Object.values(TALLY(p.art)); return 2 * Math.max(...v) > v[0] + v[1] + v[2] ? 'Kyllä, yli puolet valitsi sen.' : 'Ei, muut saivat yhteensä enemmän ääniä.'; }
  if (id === 'G2-747' && it.kind === 'letters') { const V = TALLY(p.art), v = Object.values(V).sort((a, b) => b - a), who = (n) => { const w = Object.keys(V).filter((x) => V[x] === n); return w.length === 1 ? w[0] : 'two alike'; }, all = v[0] + v[1] + v[2], m = /^Montako ääntä sai (\S+)\?$/.exec(q); if (m) return S(V[m[1]]); if (/eniten/.test(q)) return who(v[0]); if (/vähiten/.test(q)) return who(v[2]); if (/oppilasta äänesti|ääntä annettiin\?/.test(q)) return S(all); if (/enemmän voittaja/.test(q)) return S(v[0] - v[1]); if (/muille kuin/.test(q)) return S(all - v[0]); if (/enemmistö/.test(q)) return 2 * v[0] > all ? 'kyllä' : 'ei'; }
  if (id === 'G2-757' && it.kind === 'letters' && p.lv === 2) { const h = (r) => num(r[2]); if (/viimeisenä/.test(q)) { const M = Math.max(...t0.rows.map(h)), r = t0.rows.filter((x) => h(x) === M); return r.length === 1 ? r[0][0] : 'two are last'; } const r = t0.rows.filter((x) => 'Kuka ' + x[1] + '?' === q); return r.length === 1 ? r[0][0] : '?'; }
  if (id === 'G2-757' && it.kind === 'letters') { const n = q.match(/\d+/g).map(Number); return S(/ryhmään/.test(q) ? n[0] / n[1] : n[0] - n[1]); }
  if (id === 'G2-912') { const L = texts(p.art).sort((a, b) => a.x - b.x || a.y - b.y), Y = L.filter((x) => /^\d{4}$/.test(x.t)), ev = Y.map((y) => [+y.t, norm(L.filter((x) => Math.abs(x.x - y.x) < 3 && x !== y).map((x) => x.t).join(' '))]).sort((a, b) => a[0] - b[0]), yr = (re) => { const e = ev.filter((x) => re.test(x[1])); return e.length === 1 ? e[0][0] : NaN; }, is = (w) => new RegExp('^' + esc(w.replace(/[.?]$/, '')).slice(0, 12), 'i');
    if (p.lv === 1 && it.kind === 'letters') return S(yr(is(q))); if (p.lv === 1 && it.kind === 'ask') { const g = /viimeisenä/.test(q) ? ev[ev.length - 1] : /ennen viimeistä/.test(q) ? ev[ev.length - 2] : /koulun alkamisen jälkeen/.test(q) ? ev[ev.findIndex((x) => /^Koulu/.test(x[1])) + 1] : null; return g ? g[1] : undefined; }
    const at2 = (w) => yr(new RegExp('^' + esc(w.charAt(0).toUpperCase() + w.slice(1, 14)))), vali = (t) => { const m = /^(.+) → (.+)$/.exec(t); return m ? at2(m[2]) - at2(m[1]) : NaN; };
    if (p.lv === 2 && it.kind === 'letters') return S(/→/.test(q) ? vali(q) : yr(is(q)) - yr(/^Hän syntyy/));
    if (p.lv === 2 && /^Kumpi väli/.test(q)) { const [a, b] = p.items.filter((x) => / → /.test(x.t)).map((x) => vali(x.t)); return a > b ? 'ensimmäinen' : b > a ? 'toinen' : 'Ne ovat yhtä pitkät.'; }
    if (p.lv === 3 && it.kind === 'letters') { const b = +/syntyi vuonna (\d{4})/.exec(C)[1], d = +/koulun (\d+) vuotta myöhemmin/.exec(C)[1], y = +/(\d{4})\?$/.exec(q)[1]; return S(/koulun alkamisesta/.test(q) ? y - b - d : y - b); } }
  if (id === 'G2-618' && it.kind === 'letters') { const k = p.kyla.indexOf(/vanhin/.test(q) ? 'fi2y-sm-kyla1' : 'fi2y-sm-kyla3'); return 'ABC'[k] || '?'; }
  if (id === 'G2-754' && it.kind === 'letters') { const n = q.match(/\d+/g).map(Number); if (n.length === 2) { p.kurs = n[0]; return S(n[0] * n[1]); } return S(n[0] / p.kurs); }
  if (id === 'G2-676' && it.kind === 'letters' && p.lv === 1) { const n = q.match(/\d+/g).map(Number); return n[0] - n[1] + ' €'; }
  if (id === 'G2-676' && it.kind === 'cell' && p.lv === 2) { const r = t0.rows.filter((x) => x[0] === q.split(' – ')[0]); if (r.length !== 1) return '?'; const d = num(r[0][0]) - num(r[0][2]); return d >= 0 ? 'jää ' + d + ' €' : 'puuttuu ' + -d + ' €'; }
  if (id === 'G2-676' && p.lv === 3 && it.kind !== 'ask') { const a = num(/on jo (\d+)/.exec(C)[1]), w = num(/säästöön (\d+)/.exec(C)[1]), h = num(/hinta on (\d+)/.exec(C)[1]), n = Math.ceil((h - a) / w); if (it.kind === 'cell') return a + w * num(/viikko (\d)/.exec(q)[1]) + ' €'; return /viikkoa/.test(q) ? S(n) : a + w * n - h + ' €'; }
  if (id === 'G2-835' && it.kind === 'letters') { const a = num(/(\d+) euro(?:a|lla)/.exec(C)[1]), n = num(/(?:myyvät|myy|myydään) (\d+)/.exec(C)[1]); return (/yhteensä/.test(q) ? n : /aineet/.test(q) ? a : n - a) + ' €'; }
  if (id === 'G2-677' && it.kind === 'letters') { if (/hinta/.test(q)) return num(/Hinta (?:on )?(\d+) €/.exec(C)[1]) + ' €'; const w = Object.keys(TARJOUS).filter((x) => TARJOUS[x].test(low(/Lue mainos: ([^.]+)\./.exec(C)[1]))); return w.length === 1 ? w[0] : '?'; }
  if (id === 'G2-906' && it.kind === 'cell') { const r = t0.rows.find((x) => x[0] === q.split(' – ')[0]); return num(r[1]) * num(r[2]) + ' €'; }
  if (id === 'G2-413' && it.kind === 'letters') { const dur = (x) => { const m = /(\d+)–(\d+)/.exec(x); return m ? m[2] - m[1] : 0; }, [a, k] = t0.rows, m = /on ([^?]+)\?$/.exec(q) || [q, q]; if (/koko viikon/.test(q)) return S(k.reduce((x, y) => x + dur(y), 0)); const f = a.map((x, i) => [x, i]).filter(([x]) => (m[1] === 'lepoa' ? /^lepoa/.test(x) : x === m[1])); if (f.length !== 1) return '?'; return /^Milloin/.test(q) ? DAYS[t0.heads[f[0][1]]] : S(dur(k[f[0][1]])); }
  if (id === 'G2-413' && /enemmän ohjelmaa/.test(q)) { const n = t0.rows.map((r) => [r[0], r.slice(1).filter((x) => !/^(kotona|pihalla)$/.test(x)).length]); return n[0][1] === n[1][1] ? 'molemmilla yhtä paljon' : n[0][1] > n[1][1] ? n[0][0] : n[1][0]; }
  if (id === 'G2-413' && /toistuu/.test(q)) { const w = /toistuu (\S+)n viikossa/.exec(q)[1], r = t0.rows.find((x) => x[0] === w).slice(1), c = r.map((x) => r.filter((y) => y === x).length), M = Math.max(...c), F = [...new Set(r.filter((x, i) => c[i] === M))]; return F.length === 1 ? F[0] : 'two alike'; }
  if (id === 'G2-777' && it.kind === 'cell') { const [w, h] = q.split(' – '), t = C.slice(C.indexOf(w + ' menee')), s = t.slice(0, 200); return /kouluun/.test(h) ? /menee kouluun (.+?)\./.exec(s)[1] : /harrastuksensa on (.+?)\./.exec(s)[1]; }
  if (id === 'G2-127' && it.kind === 'letters') { const f = Object.keys(RUOTSI).find((x) => RUOTSI[x] === q); return f || '?'; }
  return undefined;
}
/** the order that numbers on the page give themselves: a price, a year, a date */
const tallOrd = {};

/** wordings that the author's own reading and the sister batches' reviews took out */
const RETIRE = [/mitata reilusti/i, /laske(a|taan)? ylöspäin/i, /mikä aika päivästä/i, /ihonväri/i, /vasen puoleinen|oikea puoleinen/i, /yhtä \S+ kun\b/i, /enemmän kun\b/i, /\bMummolta kannattaa\b/, /pue(taan)? kypärä/i, /kertotaul/i, /\baiti\b|\bisa\b/i, /rakennus-aineita/, /tarvii|täytyy tarvita/i, / - /];
/* the line under the title names every kind of thing the page asks for */
const ORD = { ring: /[Yy]mpyröi/, ov: /O \(oikein\) tai V \(väärin\)/, match: /[Yy]hdistä/, vieri: /[Kk]irjoita|[Kk]atso/, draw: /[Pp]iirrä|[Vv]äritä|[Rr]akenna|[Ss]uunnittele/, tf: /[Rr]astita|[Oo]ikein vai|[Vv]astaa/, ask: /[Rr]astita|[Vv]astaa/, sort: /[Rr]astita|[Ll]ajittele/, pick: /[Rr]astita/, ark: /[Rr]astita/, tick: /[Rr]astita/, write: /[Kk]irjoita|[Kk]erro|[Ss]uunnittele|[Vv]astaa|[Aa]seta/, fill: /[Kk]irjoita|[Tt]äydennä|[Ll]aske/, gap: /[Kk]irjoita|[Tt]äydennä/, letters: /[Kk]irjoita|[Ll]aske|[Nn]imeä|[Ee]tsi|[Ll]ue/, order: /[Nn]umeroi|[Kk]irjoita 1|[Jj]ärjestyks/, steps: /[Nn]umeroi|[Kk]irjoita 1|[Jj]ärjestyks/, cell: /[Ll]aske|[Kk]irjoita|[Tt]äydennä/ };
const DELER = [['[Yy]mpyröi', ['ring']], ['O \\(oikein\\)', ['ov']], ['[Yy]hdistä', ['match']], ['[Nn]umeroi', ['order', 'steps']], ['[Pp]iirrä', ['draw', 'art', 'table', 'read', 'write']], ['[Rr]astita', ['tf', 'ask', 'sort', 'pick', 'ark', 'tick']]];
const linje = (ins, kinds) => [...new Set(kinds)].filter((k) => ORD[k] && !ORD[k].test(ins)).map((k) => 'no word for ' + k).concat(DELER.filter(([r, L]) => new RegExp(r).test(ins) && !kinds.some((k) => L.includes(k))).map(([r]) => 'no part for ' + r));
const STOP = new Set(['myös', 'kanssa', 'mutta', 'sitten', 'ensin', 'joka', 'kaikki', 'lapsi', 'kuva', 'olla', 'onko', 'sinä', 'minä']);
const gros = (s) => (low(s).replace(/#.*/, '').match(/[a-zåäöéšž]{4,}/g) || []).filter((w) => !STOP.has(w)).map((w) => w.replace(/(ssa|ssä|sta|stä|lla|llä|lta|ltä|lle|ksi|n|a|ä|t)$/, ''));

function faults(html, extra) {
  const p = read(html, extra), f = new Set(), bad = (m) => f.add(m), id = p.id, all = p.child + ' ¶ ' + p.teacher, facit = p.T.Ratkaisut || '', flat = norm(facit), T = FACTS[id] || {};
  if (!REG[id] || !p.lv) { bad('no page'); return { f: [...f], p }; }
  const hole = /undefined|NaN|\[object|»»|««|\s,|\.\.(?!\.)|\$\{| \.(?!\.)/; if (hole.test(all)) bad('the text has a hole: ' + all.match(new RegExp('.{0,20}(' + hole.source + ').{0,20}'))[0]);
  { const m = /(^|\s)([a-zåäö]{2,}) \2(?=[\s.,])/i.exec(['Näin teette', 'Hyvä tietää', 'Muista'].map((l) => p.T[l] || '').join(' ¶ ')); if (m) bad('a word twice: ' + m[0]); }
  /* the writing line beside a sentence holds the word in a child's hand */
  for (const m of html.matchAll(/data-c3-item="w\d+" data-c3-key="([^"]*)"><div[^>]*><svg[^>]* width="(\d+)"/g)) if (+m[2] < (FRI.test(m[1]) ? 190 : Math.max(90, m[1].length * 13 + 20))) bad(`the writing line is too short: ${m[1]} (${m[2]} px)`);
  if (/[\u{1F000}-\u{1FFFF}\u2705\u274C]/u.test(all)) bad('an emoji'); if (/www\.|https?:|\.com\b/.test(all)) bad('a web address');
  const sv = /.{0,12}([æøÆØ]|(?<![\p{L}])(och|inte|är|det|ikke|med|the|and|child|dat|het|een|der|die|und)(?![\p{L}])).{0,12}/iu.exec(all); if (sv) bad('a word of another language: ' + sv[0]);
  if (/"|“|‘/.test(all)) bad('quotation marks that are not Finnish: ' + all.match(/.{0,15}["“‘].{0,15}/)[0]); if (/\d—|—/.test(all)) bad('a long dash');
  for (const re of RETIRE) if (re.test(all)) bad('a wording that was taken out: ' + all.match(re)[0]);
  if (/saamelai|\bkota\b|\bjoiku|poronhoitaja(?!lle)/i.test(p.child)) bad('Sami content that a Sami reader has not read');
  for (const l of ['Näin teette', 'Hyvä tietää']) if (!(p.T[l] || '').trim()) bad('the page for the teacher is not whole: ' + l);
  linje(REG[id].ins[p.lv - 1], [...new Set(p.parts.map((x, i) => (p.items.some((y) => y.part === i && y.ov) ? 'ov' : p.items.some((y) => y.part === i && y.ring) ? 'ring' : x.kind)).concat(p.items.map((x) => (x.ov ? 'ov' : x.ring ? 'ring' : x.kind))))]).forEach((x) => bad('the line under the title: ' + x));
  for (const it of p.items) { const ke = it.opts.length === 2 && it.opts.some((o) => o.w === 'kyllä') && it.opts.some((o) => o.w === 'ei'); if (ke && !it.ring) bad('kyllä or ei is ticked, not circled: ' + it.q); if (it.ring && !/Ympyröi kyllä tai ei\.$/.test(it.h)) bad('the heading does not say circle: ' + it.h); if (!it.ring && /Ympyröi/.test(it.h)) bad('nothing to circle under: ' + it.h); }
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
    if (it.multi) { it.opts.forEach((o, i) => { if ((it.key[i] === '1') !== o.right) bad('the marks and the boxes differ: ' + o.w); const t = F1[o.q]; if (t === undefined) bad('no fact for: ' + it.h + ' ' + o.q); else if ((t === 'kyllä') !== o.right) bad(`wrong: ${o.q} is ${t}`); }); const n = { kaksi: 2, kolme: 3, neljä: 4 }[(/[Rr]astita (kaksi|kolme|neljä)/.exec(it.h) || [])[1]]; if (n && R.length !== n) bad(`${R.length} right, the heading asks for ${n}`); continue; }
    if (it.opts.length && it.kind !== 'tick') { if (R.length !== 1) bad(`${R.length} right answers: ${it.q}`); else if (it.key !== R[0]) bad(`the stamp says ${it.key}, the box ${R[0]}: ${it.q}`); }
    if (['order', 'steps'].includes(it.kind)) { (nums[it.part] = nums[it.part] || []).push([Number(it.key), it.q, it.t]); continue; }
    if (PLACE[id] && (/^[A-Fa-h]$/.test(it.key) && ['letters', 'vieri'].includes(it.kind) || (['letters', 'vieri'].includes(it.kind) && /^[A-H]( on)?$/.test(it.t)))) {
      const turned = /^[A-H]( on)?$/.test(it.t), L = turned ? it.t[0] : it.key, nom = turned ? it.key : it.t, xy = PLACE[id].at[nom];
      if (!xy) bad('no place known for: ' + nom); else if (!at(p, L, xy)) bad(`${nom} is not at ${L}`); if (!new RegExp('(^|[ .:–])' + L + '(?![a-zåäö0-9])').test(flat)) bad('the key does not give the letter of ' + nom); continue; }
    if (FRI.test(it.key)) continue;
    if (it.kind === 'match') { const r = p.parts[it.part].right, l = gros(it.t).filter((w) => gros(it.key).includes(w)); if (l.length && r.some((x) => x.t) && !/^kuva/.test(it.key)) bad(`the label holds the answer: ${it.t} – ${it.key}`); if (r.some((x) => x.t) && !r.some((x) => low(x.t).includes(bare(it.key)))  && !F1[it.q]) bad(`the partner of ${it.t} is not on the right: ${it.key}`); if (it.pic && !it.t && r.every((x) => !x.t)) bad('a line between two pictures without a word'); }
    if (it.kind === 'tf' && /oikein|väärin/i.test(it.opts.map((o) => o.w).join()) && !it.ov) bad('true or false is ticked, not written O or V: ' + it.q);
    if (it.ov) { if (it.h !== 'Kirjoita O (oikein) tai V (väärin).') bad('the heading does not say what O and V mean: ' + it.h); const i = p.items.filter((x) => x.part === it.part).indexOf(it); if (!new RegExp(`(^|[ .])${it.pic ? i + 1 : 'abcdefgh'[i]} ${it.ov}(?![a-zåäö])`).test(flat)) bad(`the key does not say ${it.ov} for: ${it.q}`); }
    const c = calcul(p, it);
    if (c !== undefined) { if (c !== it.key) bad(`the page itself says ${c}: ${it.h} ${it.q} ${it.key}`); if (it.kind !== 'tf') inKey(it.key); continue; }
    const fact = F1[it.q]; if (fact === undefined) { bad(`no fact for: ${it.kind} ${it.h} ${it.q}`); continue; }
    const [a, w = ''] = fact.split('~'), W = w.split('/').map(norm), A = a.split('|'); if (!A.includes(it.key)) bad(`wrong: ${it.q} is ${a}, not ${it.key}`);
    if (it.kind === 'ask') { it.opts.forEach((o) => { if (!A.includes(o.w) && !W.includes(norm(o.w)) && !w.includes(o.w)) bad(`an answer nobody has read: ${it.q} ${o.w}`); }); if (it.opts.filter((o) => A.includes(o.w)).length > 1) bad('two right answers: ' + it.q); }
    if (['ask', 'fill', 'letters', 'vieri', 'gap', 'cell'].includes(it.kind)) inKey(it.key);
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
  const t0 = Date.now(), types = {}, no = require(path.join(WG, 'i18n/strings.fi.json')), titles = {};
  for (const x of Object.values(no.types || no)) if (x && x.title) titles[x.title] = (titles[x.title] || 0) + 1;
  for (const id of IDS) {
    let t; try { t = loadType(id); } catch (e) { ok(false, `${id} does not load: ${e.message}`); continue; } types[id] = t; const g = REG[id];
    ok(g.title.length <= 70 && !/\|/.test(g.title), `${id} title: ${g.title}`); ok(new Set(g.ins).size === 3 && g.ins.every((x) => x.length <= 80), `${id} level instructions`); ok(g.but.length >= 30 && g.but.length <= 95, `${id} skill sentence ${g.but.length}`);
    const S = resolveStrings(id, 'fi', t), ins = [1, 2, 3].map((l) => withLevelInstruction(S, id, l, 'fi')); ok(/^[^A-ZÅÄÖ]*[A-ZÅÄÖ0-9]/.test(g.title), `${id} title capital`); ok(norm(S.title) === norm(K.ty(g.title)), `${id} title in the strings: ${S.title}`); ok(titles[S.title] === 1, `${id} title used ${titles[S.title]} times`); ok(ins.map((x) => norm(x.instruction)).join() === g.ins.map((x) => norm(K.ty(x))).join(), `${id} level instructions in the strings`);
    if (NEW[id]) { let threw = false; try { t.build({ difficulty: 1, locale: 'de' }, { rng: makeRng('1') }); } catch (e) { threw = true; } ok(threw && t.onlyLocales.includes('fi'), `${id} prints another language`); }
  }
  /* the longest answer is not the right one more often than chance allows */
  { let n = 0, L = 0; for (const G of Object.values(FACTS)) for (const [k, T] of Object.entries(G)) if (/^ask/.test(k)) for (const v of Object.values(T)) { const [a, w = ''] = v.split('~'); if (a.includes('|') || !w) continue; n++; if (a.length > Math.max(...w.split('/').map((x) => x.length)) + 4) L++; } ok(L / n < 0.42, `the right answer is clearly the longest in ${L} of ${n} questions`); }
  let pages = 0; const clean = {}, langt = { n: 0, L: 0 };
  for (const id of IDS) { const to2 = [], sett = new Set(), tre = [], spm = []; for (const lv of [1, 2, 3]) {
    if (!types[id]) continue; const seen = {}, pos = {}, sigs = [], at = [], viisi = []; let yes = 0, tfs = 0;
    for (let s = 1; s <= SEEDS; s++) {
      let b; try { b = build(types[id], lv, s); } catch (e) { seen['throws: ' + e.message] = s; continue; }
      if (s < 6) { const w = build(types[id], lv, s, s + 5 * lv); if (w.bodyHtml !== b.bodyHtml || w.extraPages[0].bodyHtml !== b.extraPages[0].bodyHtml) seen['the wave numbers its copies through the levels and gets another page'] = s; }
      pages++; const { f, p } = faults(b.bodyHtml, b.extraPages[0].bodyHtml); f.forEach((x) => { seen[x] = seen[x] || s; }); if (s === 1) clean[id + '|' + lv] = b;
      if (lv < 3 && s < 26) TE.lukket(p).forEach((x) => sett.add(x)); if (s < 41) PA.page(p).forEach((x) => { seen[x] = seen[x] || s; }); if (s < 6) { viisi.push(p); ark.push(...VF.rowsOf(p, { id, lv, s })); if (lv === 3) tre.push(p); p.items.forEach((it) => { if (it.kind === 'ask' && !it.multi && it.opts.length > 2) spm.push(TE.longest(it)); }); TE.tells(p).forEach((x) => { seen['a tell: ' + x] = s; }); sigs.push(norm(p.child + p.teacher + p.art)); at.push(places(p)); (to2[lv - 1] = to2[lv - 1] || []).push(orden(p)); }
      p.items.forEach((it) => { if (it.multi || !it.opts.length || ['sort', 'tick'].includes(it.kind)) return; const k = it.opts.length, i = it.opts.findIndex((o) => o.right); if (it.kind === 'tf') { tfs++; if (i === 0) yes++; } else (pos[k] = pos[k] || Array(k).fill(0))[i]++; });
    }
    if (viisi.length === 5) PA.level(viisi).forEach((x) => { seen[x] = 5; });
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
    const puppeteer = require('puppeteer'), fs = require('fs'), { renderInstance } = require(path.join(WG, 'render', 'render-instance.js')), OUT = fs.mkdtempSync(path.join(require('os').tmpdir(), 'fiw2y-')), browser = await puppeteer.launch({ headless: 'new' }), page = await browser.newPage();
    try { for (const id of IDS) for (const lv of [1, 2, 3]) for (let s = 1; s <= SWEEP; s++) { const g = REG[id], ti = K.ty(g.title), pt = K.brk(g.title); try {
      const r = await renderInstance({ type: types[id], theme: null, difficulty: lv, locale: 'fi', strings: { title: ti, instruction: K.ty(g.ins[lv - 1]), ...(pt !== ti ? { printTitle: pt } : {}), source: 'locale' }, variant: s, page, outDir: OUT, baseName: 'x' }); shots++;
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
    const TURN = (k) => part(k, (h) => { const m = h.match(/data-c3-item="[^"]*" data-c3-key="([^"]+)"[\s\S]*?(?=data-c3-item="|$)/); if (!m) return h; if (/^[OV]$/.test(m[1])) return h.replace(m[0], m[0].replace(`data-c3-key="${m[1]}"`, `data-c3-key="${m[1] === 'O' ? 'V' : 'O'}"`)); const o = [...m[0].matchAll(/data-c3-opt="([^"]+)"/g)].map((x) => x[1]).find((w) => w !== m[1]); return h.replace(m[0], m[0].replace(`data-c3-key="${m[1]}"`, `data-c3-key="${o}"`).replace(/data-c3-right="1"/, 'data-c3-right="0"').replace(new RegExp(`(data-c3-opt="${esc(o || '')}"[^>]*?)data-c3-right="0"`), '$1data-c3-right="1"')); });
    const plus = (s) => (h) => h.replace(/<\/div>/, ' ' + s + '</div>'), key = (fn) => (e) => { const i = e.indexOf('>Ratkaisut<'); return i < 0 ? e : e.slice(0, i + 11) + fn(e.slice(i + 11)); };
    const lvOf = (id, re) => [1, 2, 3].find((l) => clean[id + '|' + l] && re.test(clean[id + '|' + l].bodyHtml));
    for (const id of IDS) {
      for (const k of ['order', 'steps']) { const lv = lvOf(id, new RegExp(`data-w1-part="${k}"`)); if (lv) first(id, lv, KEY(k), /out of order/); }
      for (const k of ['tf', 'ask', 'sort']) { const lv = lvOf(id, new RegExp(`data-w1-part="${k}"`)); if (lv) first(id, lv, TURN(k), /wrong:|the page itself says/); }
      for (const k of ['match', 'letters']) { const lv = [1, 2, 3].find((l) => clean[id + '|' + l] && [...part(k, (h) => { clean.x = h; return h; })(((clean.x = ''), clean[id + '|' + l].bodyHtml)) && clean.x.matchAll(KEYS)].map((m) => m[1]).filter((x, i, L) => L.indexOf(x) === i).length > 1); if (lv) first(id, lv, KEY(k), /wrong:|the page itself says|is not at/); }
      { const lv = lvOf(id, /data-fi2y-gap/); if (lv) first(id, lv, KEY('gap', 'fill'), /wrong:|the page itself says/); }
      { const lv = [1, 2, 3].find((l) => clean[id + '|' + l] && (clean[id + '|' + l].bodyHtml.match(/data-c3-item="c\d+" data-c3-key="[^"]+"/g) || []).length > 1); if (lv) first(id, lv, (h) => { const K2 = [...h.matchAll(/data-c3-item="c\d+" data-c3-key="([^"]+)"/g)], b = K2.find((x) => x[1] !== K2[0][1]); return b ? h.replace(K2[0][0], '\u0001').replace(b[0], set(b[0], K2[0][1])).replace('\u0001', set(K2[0][0], b[1])) : h; }, /wrong:|the page itself says/); }
      if (PLACE[id]) { const lv = lvOf(id, /data-w1-part="(letters|vieri)"[\s\S]*>([A-Ha-h])<\/text>|>([A-Ha-h])<\/text>[\s\S]*data-w1-part="(letters|vieri)"/); first(id, lv, (h) => { const L = [...h.matchAll(/>([A-Ha-h])<\/text>/g)], b = L.find((x) => x[0] !== L[0][0]); return h.replace(L[0][0], '>\u0002</text>').replace(b[0], L[0][0]).replace('>\u0002</text>', b[0]); }, /is not at/); }
    }
    first('G2-747', 1, (h) => h.replace(/<path d="M[\d.]+,28 L[^>]*\/>/, ''), /page itself says/); first('G2-676', 2, (h) => h.replace(/>(\d+)[\s\u00a0]€</, (z, a) => `>${+a + 1} €<`), /page itself says/); first('G2-618', 1, (h) => h.replace('fi2y-sm-kyla1', '\u0001').replace('fi2y-sm-kyla3', 'fi2y-sm-kyla1').replace('\u0001', 'fi2y-sm-kyla3'), /page itself says/);
    const G = 'G2-618', z = IDS.includes(G) ? G : IDS[0];
    first(G, 2, part('ask', (h) => h.replace(/data-c3-opt="([^"]+)" data-c3-right="0"/, 'data-c3-opt="laskea tuhanteen" data-c3-right="0"')), /nobody has read/); first(G, 2, part('ask', (h) => { const o = [...h.matchAll(/data-c3-opt="([^"]+)"/g)].map((m) => m[1]); return h.replace(`data-c3-opt="${o[1]}"`, `data-c3-opt="${o[0]}"`); }), /an answer twice/);
    first(z, 1, null, /a word twice/, (e) => e.replace(/(>Näin teette<\/div><div[^>]*>)/, '$1Lapset lapset juoksevat. '));
    for (const [w, re] of [['yksi undefined asia', /hole/], ['sana , toinen', /hole/], ['\u{1F600}', /emoji/], ['www.koulu.fi', /web address/], ['Jag är inte', /another language/], ['Hvad gør vi', /another language/], ['the end', /another language/], ['Saamelaiset asuvat kodassa.', /Sami/], ['Hän sanoi "moi"', /quotation/], ['yksi—kaksi', /long dash/], ['yksi - kaksi', /taken out/], ['Mitataan reilusti? mitata reilusti', /taken out/], ['Laske ylöspäin', /taken out/], ['pue kypärä', /taken out/], ['kertotaulu', /taken out/], ['oikea puoleinen', /taken out/], ['enemmän kun', /taken out/]]) first(z, 1, plus(w), re);
    first(z, 1, null, /not whole/, (e) => e.replace(/(>Näin teette<\/div><div[^>]*>)[^<]*</, '$1<')); first(z, 1, null, /no key|does not name/, key((e) => e.replace(/>[^<]+</, '><'))); first(z, 1, null, /two marks/, key((e) => e.replace(/(\d\. )/, '$1loppu., ')));
    first(G, 2, null, /does not name/, key((e) => e.replace(/>[^<]+</, '>1. 2<'))); first('G2-144', 1, null, /key does not name number/, key((e) => e.replace(/([ >·])(\d) (?=\S)/g, '$1')));
    first('G2-144', 1, part('order', (h) => { let i = 0; return h.replace(/data-c3-key="\d"/g, () => `data-c3-key="${++i}"`); }), /already stand|out of order/);

    { const it = (t, key, W, x = {}) => ({ kind: 'ask', part: 0, t, h: 'x', key, opts: [{ w: key, right: true }, ...W.map((w) => ({ w, right: false }))], ...x }), P = (...items) => ({ id: 'X', items });
      poisons += 4; ok(TE.longest(it('Mitä?', 'hyvin pitkä ja täydellinen selitys', ['lyhyt', 'ei'])) && !TE.longest(it('Mitä?', 'lyhyt', ['pidempi vastaus', 'ei'])) && forLang([true, true, true, false]) && !forLang([true, true, false, false]), 'poison: a type with the longest right option is not found');
      ok(TE.tells(P(it('Lapsella ei ole koskaan aikaa leikkiä. Mikä oikeus?', 'leikkiä', ['levätä', 'oppia']))).length === 1 && !TE.tells(P(it('Pallo jää kaappiin. Mikä oikeus?', 'leikkiä', ['levätä', 'oppia']))).length, 'poison: an answer in its own item is not found');
      const old = new Set(TE.lukket(P(it('Mitä on tuuli?', 'a', ['b', 'c'])))), n3 = (p) => { const [a, b] = TE.nyTre(p, old); return 2 * a >= b; }; ok(!n3(P(it('Mitä on tuuli?', 'a', ['b', 'c']))) && n3(P(it('Mitä on tuuli?', 'a', ['b', 'c']), it('Miksi?', 'a', ['b', 'c']))), 'poison: a level 3 that repeats level 2 is not found');
      ok(ordenFeil([[['1001'], ['0110'], ['1001'], ['0110'], ['1001']]]).length > 0 && !ordenFeil([[['1001'], ['0110'], ['1000'], ['0111'], ['0011']]]).length, 'poison: two orders on five copies are not found'); }
    { poisons += 2; ok(linje('Yhdistä.', ['match', 'draw']).length && linje('Yhdistä. Piirrä. Rastita.', ['match', 'draw']).length && !linje('Yhdistä. Piirrä.', ['match', 'draw']).length, 'poison: a line that forgets a part is not found'); }
  }
  /* no word tells the answer in the rows of statements (the rules of qa/_vf-words.js, for Finnish) */
  { const f = VF.vfOrd(ark).filter((x) => IDS.length === Object.keys(REG).length || !/^(the batch|true):/.test(x)); ok(true); f.forEach((x) => ok(false, x)); if (!args.includes('--no-poison')) VF.poisons().concat(PA.poisons()).forEach(([name, found]) => { poisons++; ok(found, 'poison: not found: ' + name); }); }
  console.log(`verify-fi-world-2y: ${pass} passed, ${fails.length} failed | ${IDS.length} types, ${pages} pages read, ${shots} rendered, ${poisons} poisons | ${Math.round((Date.now() - t0) / 1000)} s`);
  fails.slice(0, Number(opt('show', 60))).forEach((f) => console.log('  FAIL ' + f.slice(0, 420))); process.exit(fails.length ? 1 : 0);
})();
