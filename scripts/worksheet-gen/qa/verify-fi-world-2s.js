#!/usr/bin/env node
/**
 * verify-fi-world-2s.js: the gate of batch fi-world-2s (Finnish 2. luokka: ympäristöoppi; Daily Teaching System, 2026-12-25): the 68 native pages
 * of types/_shared/native/fi.world-2s.js and the new types G2-045, G2-046 and G2-047. Made from verify-no-world-2.js.
 *
 *   node qa/verify-fi-world-2s.js [--seeds=400] [--sweep=5] [--no-render] [--no-poison] [--only=G2-600,...] [--part=1/4]
 *
 *   1  registry  every type loads and prints Finnish; the new ones refuse other languages; title at most 70 characters, used once, capital only on the
 *                first word; three different level instructions, each naming what the page asks for
 *   2  pages     SEEDS seeds a level, read from the finished page and its page for the teacher: every answer is judged by qa/_fi-world-2s-facts.js (read one
 *                by one, apart from the banks) or worked out from the copy itself (tables, water in a glass, the map, times, deposits); order numbers follow
 *                SEQ; letters stand where the thing is (PLACE); the key names the answers; the text is whole and Finnish; copies 1 to 5 differ
 *   3  tells     every place holds the right answer in its share; the longest of three options is the right one in 28 to 38 % of the batch and in half of a
 *                type at most; level 3 asks at least half of its closed items new; no task answers another; the two answers of a task stand in another order
 *                on every copy of a level
 *   4  render    SWEEP copies of every level through the type's own print check (behind the render slot)
 *   5  poison    each check must fail on a page made wrong for it, and be quiet on the same page untouched
 */
'use strict';
const path = require('path'), WG = path.join(__dirname, '..');
const { makeRng, instanceSeed } = require(path.join(WG, 'lib', 'rng.js')), { loadType } = require(path.join(WG, 'lib', 'load-types.js'));
const { resolveStrings, withLevelInstruction } = require(path.join(WG, 'i18n', 'strings.js'));
const { ALL: REG, NEW } = require(path.join(WG, 'types/_shared/native/_fi-world-2s-pages.js')), K = require(path.join(WG, 'types/_shared/native/_fi-world-2s-kit.js'));
const { read, norm, low, bare, texts } = require('./_fi-world-2s-read.js'), { FACTS, SEQ, PLACE, LIIKA } = require('./_fi-world-2s-facts.js');
const TE = require('./_fi-world-2s-tells.js'), VF = require('./_fi-world-2s-vf.js'), ark = [];
const args = process.argv.slice(2), opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const SEEDS = Number(opt('seeds', 400)), SWEEP = Number(opt('sweep', 5)), ONLY = opt('only', '').split(',').filter(Boolean), [PN, PT] = opt('part', '1/1').split('/').map(Number), IDS = Object.keys(REG).filter((x) => !ONLY.length || ONLY.includes(x)).filter((_, i) => i % PT === PN - 1);
let pass = 0; const fails = [], ok = (c, m) => { if (c) pass++; else fails.push(m); return c; };
const build = (t, lv, s, variant = s) => t.build({ theme: null, difficulty: lv, locale: 'fi' }, { rng: makeRng(instanceSeed({ typeId: t.id, theme: null, difficulty: lv, seedEpoch: 1, variant: s })), variant, seedVariant: s });
/** what the child finds out or writes about itself: no answer in the key */
const FRI = /^(oma vastaus|)$/, num = (s) => { const m = /-?\d+(?:[.,]\d+)?/.exec(String(s).replace('−', '-')); return m ? Number(m[0].replace(',', '.')) : NaN; };
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/* ---------------------------------------------------------------- the answers that depend on the copy */
const KETJUT = [['mustikka', 'metsämyyrä', 'kettu'], ['koivun lehti', 'toukka', 'talitiainen'], ['kuusen siemen', 'orava', 'haukka'], ['heinä', 'jänis', 'ilves'], ['heinän siemen', 'hiiri', 'pöllö']], NOT_ALIVE = ['kivi', 'aurinko', 'tuuli', 'lumi', 'sadevesi'];
const RAINBOW = { itään: 'länteen', länteen: 'itään' };
const at = (p, L, xy) => { const A = Array.isArray(xy[0]) ? xy : [xy], c = texts(p.art).filter((x) => x.t === L); return c.length === A.length && A.every((a) => c.some((x) => Math.hypot(x.x - a[0], x.y - a[1]) < 4)); };
/** the answer worked out from the page; undefined = the facts decide */
function calcul(p, it) {
  const { id, tables: T } = p, q = it.t || '', t0 = T[0] || { rows: [], heads: [] }, row = (re, c = 1, t = t0) => { const r = t.rows.find((x) => re.test(x[0])); return r ? num(r[c]) : NaN; }, S = String, kl = (s) => { const m = /(\d+)\.(\d\d)/.exec(s); return m ? 60 * m[1] + +m[2] : NaN; };
  if (id === 'G2-698' && it.kind === 'gap') { const L = p.items.filter((x) => x.kind === 'gap').map((x) => x.key), k = KETJUT.find((x) => x.includes(it.key)), i = /^Kasvi on|ensimmäinen eliö/.test(q) ? 0 : /^Kasvin syö|^Kasvinsyöjä on/.test(q) ? 1 : 2; if (p.lv === 3 && !NOT_ALIVE.some((x) => p.child.includes(' ' + x + ' '))) return 'the word too many is alive'; return k && k.every((x) => L.includes(x)) ? k[i] : '?'; }
  if (id === 'G2-602' && it.kind === 'letters') { if (/eri lajia/.test(q)) return S(t0.rows.length); if (/enemmän kuin valkoapilaa/.test(q)) return S(row(/^voikuk/) - row(/^valkoapil/)); if (/yhteensä/.test(q)) return S(row(/^muurah/) + row(/^kastem/)); if (/aidan vieressä/.test(q)) return S(row(/aidan/) - row(/nurmikko/)); return S(row(new RegExp('^' + q + '$'))); }
  if (id === 'G2-134' && it.kind === 'letters') { const m = /^(\S+) \((\S+)\)$/.exec(q), r = m && t0.rows.find((x) => x[0] === m[1]); return r && r[1] === num(r[1]) + ' ' + m[2] ? S(num(r[1])) : '?'; }
  if (id === 'G2-134' && it.kind === 'cell') { const v = t0.rows.find((x) => x[0] === q.split(' – ')[0])[1]; return v.replace(/\d+/, (n) => S(2 * n)); }
  if (id === 'G2-744' && it.kind === 'letters' && p.lv === 1) { const svg = p.art, TX = texts(svg), i = ['1. päivä', 'viikon päästä', '2 viikon päästä'].indexOf(q), names = TX.filter((x) => /päiv|viikon/.test(x.t)).map((x) => x.t).join(), cap = TX.find((x) => x.t === q); if (!cap || names !== '1. päivä,viikon päästä,2 viikon päästä') return '?'; const r = VESI(svg)[i]; return r === undefined ? '?' : S(r); }
  if (id === 'G2-744' && it.kind === 'letters') return /ensimmäisen viikon/.test(q) ? S(row(/^ensimmäinen/) - row(/^viikon/)) : S(row(/^ensimmäinen/) - row(/^kahden/));
  if (id === 'G2-902' && p.lv === 3 && ['fill', 'letters'].includes(it.kind)) { const v = t0.rows[0].map(num), M = Math.max(...v), m = Math.min(...v); if (it.kind === 'letters') return S(/pakkasta/.test(q) ? v.filter((x) => x < 0).length : M - m); const w = /Lämpimin/.test(q) ? M : m; return v.filter((x) => x === w).length === 1 ? t0.heads[v.indexOf(w)] : 'two days alike'; }
  if (id === 'G2-585' && it.kind === 'letters') return /ei päässyt/.test(q) ? S(10 - row(/paksu villa/)) : S(row(/puuvilla/) - row(/paksu villa/));
  if (id === 'G2-701' && it.kind === 'letters') return (/viimeinen/.test(q) ? num(t0.rows[2][1]) : num(t0.rows[1][1])) - num(t0.rows[0][1]) + ' cm';
  if (id === 'G2-700' && it.kind === 'letters') { const g = (n) => num(t0.rows[n - 1][1]), m = /(matalampi|korkeampi) ryhmän (\d) torni on kuin ryhmän (\d)/.exec(q), d = g(m[3]) - g(m[2]); return (m[1] === 'matalampi' ? d : -d) + ' cm'; }
  if (id === 'G2-693' && it.kind === 'letters') return /yhteensä/.test(q) ? S(t0.rows.reduce((a, r) => a + num(r[1]), 0)) : S(row(/muovi/, 1) - row(/muovi/, 2));
  if (id === 'G2-680' && it.kind === 'letters') { const a = kl(t0.rows[0][1]), b = kl(t0.rows[t0.rows.length - 1][1]); return (/matka kestää/.test(q) ? b - a : kl(q) - b) + ' min'; }
  if (id === 'G2-885' && it.kind === 'cell') { const pr = { tölkki: num(/tölkki (\d+) sent/.exec(p.child)[1]), lasi: num(/lasipullo (\d+) sent/.exec(p.child)[1]) }, v = (s) => num(s) * (/tölk/.test(s) ? pr.tölkki : /lasipul/.test(s) ? pr.lasi : NaN), n = q.split(' – ')[0]; return S(/yhteensä/.test(n) ? t0.rows.slice(0, -1).reduce((a, r) => a + v(r[0]), 0) : v(n)); }
  if (id === 'G2-885' && it.kind === 'letters') { const n = p.child.match(/\d+ (?=lelua)/g).map(num); return S(n[0] - n[1]); }
  if (id === 'G2-063' && it.kind === 'cell') { const r = t0.rows.find((x) => x[0] === q.split(' – ')[0]); return num(r[2]) - num(r[1]) + ' cm'; }
  if (id === 'G2-810' && /Miksi riita alkoi/.test(q)) return { majan: 'He halusivat erilaisen majan.', pelata: 'He halusivat pelata eri pelejä.', taivaan: 'Leo väritti taivaan kysymättä.' }[(/He halusivat erilaisen|majaa|majan/.test(p.child) ? 'majan' : /väritt/.test(p.child) ? 'taivaan' : /koripalloa/.test(p.child) ? 'pelata' : '')] || undefined;
  if (id === 'G2-686' && /^Mitä on tapahtunut/.test(q) && it.kind === 'ask') return (/”Mummo kaatui/.test(p.child) ? 'Mummo' : /”Ukki kaatui/.test(p.child) ? 'Ukki' : '?') + ' on kaatunut eikä vastaa.';
  if (id === 'G3-026' && /^Silloin aurinko ei siellä/.test(q)) return /Kesällä pohjoinen kallistuu/.test(p.child) ? 'laske' : /Talvella pohjoinen kallistuu/.test(p.child) ? 'nouse' : '?';
  if (id === 'G2-588' && it.kind === 'ask' && /tekstissä/.test(it.h)) { if (/Montako mökkiä/.test(q)) return (/Rannalla on (\S+) mökkiä/.exec(p.child) || [])[1]; if (/Missä hiekkaranta/.test(q)) return (/Hiekkaranta on (\S+)\./.exec(p.child) || [])[1]; if (/Missä mäki/.test(q)) { const m = /Saaren (\S+)päässä on korkea mäki/.exec(p.child); return m && { pohjois: 'pohjoisessa', etelä: 'etelässä', itä: 'idässä', länsi: 'lännessä' }[m[1]]; } }
  if (id === 'G2-833' && /^Missä rasti/.test(q)) { const c = texts(p.art).filter((x) => x.t === /\d/.exec(q)[0]), P = Object.entries(PLACE[id].at).filter(([, a]) => c.length === 1 && Math.hypot(c[0].x - a[0], c[0].y - a[1]) < 4); return P.length === 1 ? P[0][0] : '?'; }
  if (id === 'G2-833' && /^Kuljet rastilta/.test(q)) { const n = q.match(/\d/g), X = n.map((k) => texts(p.art).filter((x) => x.t === k)); if (X.some((x) => x.length !== 1)) return '?'; const dx = X[1][0].x - X[0][0].x, dy = X[1][0].y - X[0][0].y; if (Math.max(Math.abs(dx), Math.abs(dy)) < 1.9 * Math.min(Math.abs(dx), Math.abs(dy))) return 'the direction is not clear'; return Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'itään' : 'länteen') : dy > 0 ? 'etelään' : 'pohjoiseen'; }
  return undefined;
}
/** how high the water stands in the three glasses, read from the drawing: 11.4 px a centimetre */
function VESI(svg) { return [...svg.matchAll(/<rect x="[\d.]+" y="[\d.]+" width="64" height="([\d.]+)"/g)].map((m) => Math.round(+m[1] / 11.4 * 100) / 100); }
/** the order that numbers on the page give themselves: a price, a year, a date */
const tallOrd = {};

/** wordings that the author's own reading and the sister batches' reviews took out */
const RETIRE = [/mitata reilusti/i, /laske(a|taan)? ylöspäin/i, /mikä aika päivästä/i, /ihonväri/i, /vasen puoleinen|oikea puoleinen/i, /yhtä \S+ kun\b/i, /enemmän kun\b/i, /\bMummolta kannattaa\b/, /pue(taan)? kypärä/i, /kertotaul/i, /\baiti\b|\bisa\b/i, /rakennus-aineita/, /tarvii|täytyy tarvita/i, / - /];
/* the line under the title names every kind of thing the page asks for */
const ORD = { ring: /[Yy]mpyröi/, ov: /O \(oikein\) tai V \(väärin\)/, match: /[Yy]hdistä/, draw: /[Pp]iirrä|[Vv]äritä|[Rr]akenna|[Ss]uunnittele/, tf: /[Rr]astita|[Oo]ikein vai|[Vv]astaa/, ask: /[Rr]astita|[Vv]astaa/, sort: /[Rr]astita|[Ll]ajittele/, pick: /[Rr]astita/, ark: /[Rr]astita/, tick: /[Rr]astita/, write: /[Kk]irjoita|[Kk]erro|[Ss]uunnittele|[Vv]astaa|[Aa]seta/, fill: /[Kk]irjoita|[Tt]äydennä|[Ll]aske/, gap: /[Kk]irjoita|[Tt]äydennä/, letters: /[Kk]irjoita|[Ll]aske|[Nn]imeä|[Ee]tsi|[Ll]ue/, order: /[Nn]umeroi|[Kk]irjoita 1|[Jj]ärjestyks/, steps: /[Nn]umeroi|[Kk]irjoita 1|[Jj]ärjestyks/, cell: /[Ll]aske|[Kk]irjoita|[Tt]äydennä/ };
const DELER = [['O \\(oikein\\)', ['ov']], ['[Yy]hdistä', ['match']], ['[Nn]umeroi', ['order', 'steps']], ['[Pp]iirrä', ['draw', 'art', 'table', 'read', 'write']], ['[Rr]astita', ['tf', 'ask', 'sort', 'pick', 'ark', 'tick']], ['[Yy]mpyröi', ['ring']]];
/** kyllä and ei are circled, never ticked; and a ring stands only for them */
const kyllaEi = (it) => it.opts.map((o) => low(o.w)).sort().join() === 'ei,kyllä';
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
  const keyed = p.items.filter((it) => !FRI.test(it.key)); if (keyed.length && !facit) bad('no key');
  if (/[.!?][:,;](?!\))|[.] –/.test(facit)) bad('two marks beside each other in the key: ' + facit.match(/.{0,20}([.!?][:,;]|[.] –)/)[0]);
  for (const it of p.items) { if (kyllaEi(it) !== !!it.ring) bad('kyllä or ei is ticked, not circled: ' + it.q); if (it.ring && !/ Ympyröi kyllä tai ei\.$/.test(it.h)) bad('the heading does not say that kyllä or ei is circled: ' + it.h); }
  /* the numbered sentences with one that does not belong: it is the one without a number, the heading and the key name it */
  p.parts.forEach((x, i) => { const L = (p.liika || []).filter((y) => y.part === i), says = /Yksi ei kuulu joukkoon/.test(x.h); if (says !== (L.length === 1) || L.length > 1) { if (says || L.length) bad('the heading and the sentence that does not belong differ: ' + x.h); return; } if (!L.length) return; if (!(LIIKA[id] || []).includes(L[0].t)) bad('the wrong sentence is left over: ' + L[0].t); if (!flat.includes('yli viivataan: ' + bare(L[0].t).replace(/^./, (c) => c)) && !low(flat).includes('yli viivataan: ' + bare(L[0].t))) bad('the key does not name the sentence that does not belong'); });
  if (id === 'G2-025' && p.lv < 3) { const TE2 = p.child, of = (s) => ({ 'kastaa päänsä': 'kastaa päänsä', 'kastamalla päänsä': 'kastaa päänsä', 'puhaltaa kuplia': 'puhaltaa kuplia', 'puhaltamalla kuplia': 'puhaltaa kuplia', kellumista: 'kelluu selällään', liukumista: 'liukuu seinästä' }[s] || s), a = /Ensin \S+ ([^.]+)\. Sitten hän ([^.]+)\. Sen jälkeen hän ([^.]+)\. Lopuksi hän ([^.]+)\./.exec(TE2), b = /Lopuksi \S+ ([^.]+)\. Hän aloittaa ([^.]+)\. Ennen (\S+) hän ([^.]+)\./.exec(TE2), S4 = a ? a.slice(1, 5) : b ? [b[2], b[4], b[3], b[1]] : [], now = p.items.filter((x) => x.kind === 'order').sort((x, y) => x.key - y.key).map((x) => x.t); if ((p.lv === 1) !== !!a || S4.map(of).join() !== now.join()) bad('the text tells another order than the numbers: ' + S4.map(of).join() + ' / ' + now.join()); }
  /* no answer in a caption of an order, over a column, or in the label of a line */
  const caps = p.items.filter((x) => ['order', 'steps'].includes(x.kind)).map((x) => x.t), holds = (cap, s) => { const g = gros(s), c = gros(cap); return g.length ? g.every((w) => c.includes(w)) : false; };
  for (const it of p.items) if (it.kind === 'ask' && !it.multi) for (const cap of caps) if (holds(cap, it.key) && !it.opts.some((o) => !o.right && holds(cap, o.w)) && gros(it.t).filter((w) => gros(cap).includes(w)).length) bad(`the answer stands in a step: ${it.t} – ${cap}`);
  p.parts.forEach((x, i) => { if (x.kind === 'sort') p.items.filter((it) => it.part === i && it.pic && x.heads.includes(it.pic)).forEach((it) => bad('the picture over the column lies in a row: ' + it.q)); });
  const nums = {}, inKey = (w) => { if (w && !low(flat).includes(bare(w))) bad('the key does not name ' + w); };
  for (const it of p.items) {
    const R = it.opts.filter((o) => o.right).map((o) => o.w), F1 = T[it.kind + '|' + it.h] || {};
    if (new Set(it.opts.map((o) => o.w)).size !== it.opts.length) bad('an answer twice: ' + (it.q || it.h));
    if (it.multi) { it.opts.forEach((o, i) => { if ((it.key[i] === '1') !== o.right) bad('the marks and the boxes differ: ' + o.w); const t = F1[o.q]; if (t === undefined) bad('no fact for: ' + it.h + ' ' + o.q); else if ((t === 'kyllä') !== o.right) bad(`wrong: ${o.q} is ${t}`); }); const n = { kaksi: 2, kolme: 3, neljä: 4 }[(/[Rr]astita (kaksi|kolme|neljä)/.exec(it.h) || [])[1]]; if (n && R.length !== n) bad(`${R.length} right, the heading asks for ${n}`); continue; }
    if (it.opts.length) { if (R.length !== 1) bad(`${R.length} right answers: ${it.q}`); else if (it.key !== R[0]) bad(`the stamp says ${it.key}, the box ${R[0]}: ${it.q}`); }
    if (['order', 'steps'].includes(it.kind)) { (nums[it.part] = nums[it.part] || []).push([Number(it.key), it.q, it.t]); continue; }
    if (PLACE[id] && (/^([A-Fa-f]|\d)$/.test(it.key) && it.kind === 'letters' || (it.kind === 'fill' && /^[A-F]:$/.test(it.t)))) {
      const L = it.kind === 'fill' ? it.t[0] : it.key, nom = it.kind === 'fill' ? it.key : it.t, xy = PLACE[id].at[nom];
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
/** what the child writes, draws or finds out: never the same in all five copies of a level (lesson 26) */
const tyhja = (t) => t.rows.some((r) => r.slice(1).includes('')); // a table the child fills in, not one it reads
const avoin = (p) => p.parts.filter((x) => ['write', 'draw', 'ark'].includes(x.kind)).map((x) => x.h).join('|') + '|' + p.tables.filter(tyhja).map((t) => t.h + ':' + t.rows.map((r) => r[0]).join()).join('|') + (p.$ ? norm(p.$('#c [data-w1-part="text"]').text()) : '');
const avoinFeil = (L) => { const A = L.map(avoin).filter((x) => x.startsWith('|') ? x.split('|')[1] : x); return A.length === 5 && new Set(A).size < 3; };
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
    if (!types[id]) continue; const seen = {}, pos = {}, sigs = [], at = []; let yes = 0, tfs = 0;
    for (let s = 1; s <= SEEDS; s++) {
      let b; try { b = build(types[id], lv, s); } catch (e) { seen['throws: ' + e.message] = s; continue; }
      if (s < 6) { const w = build(types[id], lv, s, s + 5 * lv); if (w.bodyHtml !== b.bodyHtml || w.extraPages[0].bodyHtml !== b.extraPages[0].bodyHtml) seen['the wave numbers its copies through the levels and gets another page'] = s; }
      pages++; const { f, p } = faults(b.bodyHtml, b.extraPages[0].bodyHtml); f.forEach((x) => { seen[x] = seen[x] || s; }); if (s === 1) clean[id + '|' + lv] = b;
      if (lv < 3 && s < 26) TE.lukket(p).forEach((x) => sett.add(x)); if (s < 6) { ark.push(...VF.rowsOf(p, { id, lv, s })); if (lv === 3) tre.push(p); p.items.forEach((it) => { if (it.kind === 'ask' && !it.multi && it.opts.length > 2) spm.push(TE.longest(it)); }); TE.tells(p).forEach((x) => { seen['a tell: ' + x] = s; }); sigs.push(norm(p.child + p.teacher)); at.push(places(p)); (to2[lv - 1] = to2[lv - 1] || []).push(orden(p)); }
      p.items.forEach((it) => { if (it.multi || !it.opts.length || ['sort', 'tick'].includes(it.kind)) return; const k = it.opts.length, i = it.opts.findIndex((o) => o.right); if (it.kind === 'tf') { tfs++; if (i === 0) yes++; } else (pos[k] = pos[k] || Array(k).fill(0))[i]++; });
    }
    ok(!Object.keys(seen).length, `${id} level ${lv}: ` + Object.entries(seen).slice(0, 4).map(([k, s]) => `${k} (seed ${s})`).join('; '));
    ok(new Set(sigs).size === sigs.length, `${id} level ${lv}: copies 1 to 5 repeat a text`); if (lv === 3) ok(!avoinFeil(tre), `${id}: the open tasks of level 3 are the same in the five copies: ${tre[0] ? avoin(tre[0]) : ''}`); if (at[0]) { ok(at[0] !== at[1], `${id} level ${lv}: copies 1 and 2 have the same answer places`); ok(at[2] !== at[3], `${id} level ${lv}: copies 3 and 4 have the same answer places`); }
    if (SEEDS >= 200) { for (const [k, a] of Object.entries(pos)) { const n = a.reduce((x, y) => x + y, 0); if (n >= 200) ok(a.every((x) => Math.abs(x / n - 1 / k) < 0.11), `${id} level ${lv}: the right answer sits ${a.map((x) => Math.round(100 * x / n)).join('/')} %`); } if (tfs >= 200) ok(Math.abs(yes / tfs - 0.5) < 0.11, `${id} level ${lv}: ${Math.round(100 * yes / tfs)} % yes`); }
  }
    /* native review 2026-12-22: the longest of three options is the right one in 28 to 38 % of the batch and in half of a type at most; level 3 asks at least half of its closed items new */
    { const L = spm.filter(Boolean).length; langt.n += spm.length; langt.L += L; ok(!forLang(spm), `${id}: the right option is the longest in ${L} of ${spm.length}`); } tre.forEach((p, i) => { const [a, b] = TE.nyTre(p, sett); ok(2 * a >= b, `${id} level 3 copy ${i + 1}: only ${a} of ${b} closed items are new`); });
    if (SEEDS >= 5 && to2.length) { const o = ordenFeil(to2.filter((x) => x && x.length === 5)); ok(!o.length, `${id}: ${o.slice(0, 3).join('; ')}`); } }
  if (IDS.length === Object.keys(REG).length) ok(langt.L / langt.n >= 0.28 && langt.L / langt.n <= 0.38, `the right option is the longest in ${langt.L} of ${langt.n} questions of the batch`);
  /* render */
  let shots = 0; if (!args.includes('--no-render')) {
    const puppeteer = require('puppeteer'), fs = require('fs'), { renderInstance } = require(path.join(WG, 'render', 'render-instance.js')), OUT = fs.mkdtempSync(path.join(require('os').tmpdir(), 'fiw2s-')), browser = await puppeteer.launch({ headless: 'new' }), page = await browser.newPage();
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
      { const lv = lvOf(id, /data-fi2s-gap/); if (lv) first(id, lv, KEY('gap', 'fill'), /wrong:|the page itself says/); }
      { const lv = [1, 2, 3].find((l) => clean[id + '|' + l] && (clean[id + '|' + l].bodyHtml.match(/data-c3-item="c\d+" data-c3-key="[^"]+"/g) || []).length > 1); if (lv) first(id, lv, KEY('cell', 'table'), /wrong:|the page itself says/); }
      if (PLACE[id]) { const lv = lvOf(id, /data-w1-part="letters"/); first(id, lv, (h) => { const L = [...h.matchAll(/>([A-Fa-f]|\d)<\/text>/g)], b = L.find((x) => x[0] !== L[0][0]); return h.replace(L[0][0], '>\u0002</text>').replace(b[0], L[0][0]).replace('>\u0002</text>', b[0]); }, /is not at/); }
    }
    /* kyllä and ei: ticked again, a heading that asks for a tick; the sentence that does not belong; the training told in another order */
    for (const id of IDS) { const lv = lvOf(id, /data-fi2s-ring="1"/); if (!lv) continue; first(id, lv, (h) => h.replace(/ data-fi2s-ring="1"/, ''), /ticked, not circled/); }
    { const id = IDS.find((x) => lvOf(x, /data-fi2s-ring="1"/)); if (id) first(id, lvOf(id, /data-fi2s-ring="1"/), (h) => h.replace(/Ympyröi kyllä tai ei\./, 'Rastita.'), /heading does not say that kyllä/); }
    for (const id of IDS) { const lv = lvOf(id, /data-fi2s-liika/); if (!lv) continue; first(id, lv, part('steps', (h) => h.replace(/data-fi2s-liika="1"/, 'data-c3-item="n9" data-c3-key="3"').replace(/data-c3-item="n[1-8]" data-c3-key="3"/, 'data-fi2s-liika="1"')), /wrong sentence is left over/); first(id, lv, part('steps', (h) => h.replace(/data-fi2s-liika="1"/, '')), /sentence that does not belong differ/); first(id, lv, null, /key does not name the sentence/, (e) => e.replace('yli viivataan', 'jäljelle jää')); }
    first('G2-025', 1, (h) => h.replace('Sitten hän', 'Lopuksi hän').replace(/Lopuksi hän(?![\s\S]*Lopuksi hän)/, 'Sitten hän'), /tells another order/); first('G2-025', 2, (h) => h.replace(/Ennen (kellumista|liukumista)/, (x, w) => 'Ennen ' + (w === 'kellumista' ? 'liukumista' : 'kellumista')), /tells another order/);
    first('G2-885', 2, (h) => h.replace(/lasipullo(.)10(?=.sent)/, 'lasipullo$120'), /page itself says/); first('G2-602', 1, (h) => h.replace(/data-c3-key="3"(?![\s\S]*data-c3-key="3")/, 'data-c3-key="9"'), /page itself says/);
    first('G2-744', 1, (h) => h.replace(/(width="64" height=")([\d.]+)/, (z, a, y) => a + (+y - 20)), /page itself says/);
    const G = 'G2-600', z = IDS.includes(G) ? G : IDS[0];
    first(G, 2, part('ask', (h) => h.replace(/data-c3-opt="([^"]+)" data-c3-right="0"/, 'data-c3-opt="laskea tuhanteen" data-c3-right="0"')), /nobody has read/); first(G, 2, part('ask', (h) => { const o = [...h.matchAll(/data-c3-opt="([^"]+)"/g)].map((m) => m[1]); return h.replace(`data-c3-opt="${o[1]}"`, `data-c3-opt="${o[0]}"`); }), /an answer twice/);
    first(z, 1, null, /a word twice/, (e) => e.replace(/(>Näin teette<\/div><div[^>]*>)/, '$1Lapset lapset juoksevat. '));
    for (const [w, re] of [['yksi undefined asia', /hole/], ['sana , toinen', /hole/], ['\u{1F600}', /emoji/], ['www.koulu.fi', /web address/], ['Jag är inte', /another language/], ['Hvad gør vi', /another language/], ['the end', /another language/], ['Saamelaiset asuvat kodassa.', /Sami/], ['Hän sanoi "moi"', /quotation/], ['yksi—kaksi', /long dash/], ['yksi - kaksi', /taken out/], ['Mitataan reilusti? mitata reilusti', /taken out/], ['Laske ylöspäin', /taken out/], ['pue kypärä', /taken out/], ['kertotaulu', /taken out/], ['oikea puoleinen', /taken out/], ['enemmän kun', /taken out/]]) first(z, 1, plus(w), re);
    first(z, 1, null, /not whole/, (e) => e.replace(/(>Näin teette<\/div><div[^>]*>)[^<]*</, '$1<')); first(z, 1, null, /no key|does not name/, key((e) => e.replace(/>[^<]+</, '><'))); first(z, 1, null, /two marks/, key((e) => e.replace(/(\d\. )/, '$1loppu., ')));
    first(G, 2, null, /does not name/, key((e) => e.replace(/>[^<]+</, '>1. 2<'))); first('G2-601', 1, null, /key does not name number/, key((e) => e.replace(/([ >·])(\d) (?=\S)/g, '$1')));
    first('G2-601', 1, part('order', (h) => { let i = 0; return h.replace(/data-c3-key="\d"/g, () => `data-c3-key="${++i}"`); }), /already stand|out of order/);
    first('G2-698', 3, (h) => h.replace(/(kivi|aurinko|tuuli|lumi|sadevesi)/g, 'hirvi'), /too many is alive/); first('G2-018', 3, (h) => h.replace(/(data-c3-item="w1"[^>]*><div[^>]*><svg[^>]* width=")\d+/, (y, a) => a + '60'), /writing line is too short/);
    { const it = (t, key, W, x = {}) => ({ kind: 'ask', part: 0, t, h: 'x', key, opts: [{ w: key, right: true }, ...W.map((w) => ({ w, right: false }))], ...x }), P = (...items) => ({ id: 'X', items });
      poisons += 4; ok(TE.longest(it('Mitä?', 'hyvin pitkä ja täydellinen selitys', ['lyhyt', 'ei'])) && !TE.longest(it('Mitä?', 'lyhyt', ['pidempi vastaus', 'ei'])) && forLang([true, true, true, false]) && !forLang([true, true, false, false]), 'poison: a type with the longest right option is not found');
      ok(TE.tells(P(it('Lapsella ei ole koskaan aikaa leikkiä. Mikä oikeus?', 'leikkiä', ['levätä', 'oppia']))).length === 1 && !TE.tells(P(it('Pallo jää kaappiin. Mikä oikeus?', 'leikkiä', ['levätä', 'oppia']))).length, 'poison: an answer in its own item is not found');
      const old = new Set(TE.lukket(P(it('Mitä on tuuli?', 'a', ['b', 'c'])))), n3 = (p) => { const [a, b] = TE.nyTre(p, old); return 2 * a >= b; }; ok(!n3(P(it('Mitä on tuuli?', 'a', ['b', 'c']))) && n3(P(it('Mitä on tuuli?', 'a', ['b', 'c']), it('Miksi?', 'a', ['b', 'c']))), 'poison: a level 3 that repeats level 2 is not found');
      ok(ordenFeil([[['1001'], ['0110'], ['1001'], ['0110'], ['1001']]]).length > 0 && !ordenFeil([[['1001'], ['0110'], ['1000'], ['0111'], ['0011']]]).length, 'poison: two orders on five copies are not found'); }
    { poisons += 5; ok(linje('Mieti ja rastita.', ['ask', 'ring']).length && linje('Yhdistä. Ympyröi.', ['match']).length && !linje('Yhdistä. Ympyröi.', ['match', 'ring']).length, 'poison: a line that forgets the circles is not found'); { const o = (h) => ({ parts: [{ kind: 'write', h }], tables: [] }), five = ['a', 'b', 'c', 'd', 'e']; ok(avoinFeil(five.map(() => o('Mitä opit?'))) && avoinFeil(['a', 'a', 'a', 'a', 'b'].map(o)) && !avoinFeil(five.map(o)), 'poison: the same open task in five copies is not found'); } ok(linje('Yhdistä.', ['match', 'draw']).length && linje('Yhdistä. Piirrä. Rastita.', ['match', 'draw']).length && !linje('Yhdistä. Piirrä.', ['match', 'draw']).length, 'poison: a line that forgets a part is not found'); }
  }
  /* no word tells the answer in the rows of statements (the rules of qa/_vf-words.js, for Finnish) */
  { const f = VF.vfOrd(ark).filter((x) => IDS.length === Object.keys(REG).length || !/^(the batch|true):/.test(x)); ok(true); f.forEach((x) => ok(false, x)); if (!args.includes('--no-poison')) VF.poisons().forEach(([name, found]) => { poisons++; ok(found, 'poison: not found: ' + name); }); }
  console.log(`verify-fi-world-2s: ${pass} passed, ${fails.length} failed | ${IDS.length} types, ${pages} pages read, ${shots} rendered, ${poisons} poisons | ${Math.round((Date.now() - t0) / 1000)} s`);
  fails.slice(0, Number(opt('show', 60))).forEach((f) => console.log('  FAIL ' + f.slice(0, 420))); process.exit(fails.length ? 1 : 0);
})();
