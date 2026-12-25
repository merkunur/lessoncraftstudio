#!/usr/bin/env node
/**
 * verify-fi-world-3s.js: the gate of batch fi-world-3s (Finnish 3. luokka: ympäristöoppi; Daily Teaching System, 2026-12-25): the 82 native pages
 * of types/_shared/native/fi.world-3s.js and the new types G3-048, 049, 050, 082, 164, 165 and 166. Made from verify-fi-world-2s.js.
 *
 *   node qa/verify-fi-world-3s.js [--seeds=400] [--sweep=5] [--no-render] [--no-poison] [--only=G3-598,...] [--part=1/4]
 *
 *   1  registry  every type loads and prints Finnish; the new ones refuse other languages; title at most 70 characters, used once; three different level
 *                instructions, each naming what the page asks for
 *   2  pages     SEEDS seeds a level, read from the finished page and its page for the teacher: every answer is judged by qa/_fi-world-3s-facts.js (read one
 *                by one, apart from the banks) or worked out from the copy itself (charts, tables, scales, thermometers, food chains, seesaws, the walk with the
 *                compass: qa/_fi-world-3s-laske.js); order numbers follow SEQ; letters stand where the thing is (PLACE); the key names the answers; the text is
 *                whole and Finnish; copies 1 to 5 differ
 *                and the patterns of the native review of 2026-12-25 (qa/_fi-world-3s-kierros.js): kyllä / ei circled, commas, a chart is asked about, the
 *                star line promises only what a task asks, a date has one reading, no task is the same on five copies, level 3 repeats no question
 *   3  tells     every place holds the right answer in its share; the longest option is the right one in 28 to 38 % of the batch and in half of a type at
 *                most; level 3 asks at least half of its closed items new; no task answers another; two answers stand in another order on every copy
 *   4  render    SWEEP copies of every level through the type's own print check (behind the render slot)
 *   5  poison    each check must fail on a page made wrong for it, and be quiet on the same page untouched
 */
'use strict';
const path = require('path'), WG = path.join(__dirname, '..');
const { makeRng, instanceSeed } = require(path.join(WG, 'lib', 'rng.js')), { loadType } = require(path.join(WG, 'lib', 'load-types.js'));
const { resolveStrings, withLevelInstruction } = require(path.join(WG, 'i18n', 'strings.js'));
const { ALL: REG, NEW } = require(path.join(WG, 'types/_shared/native/_fi-world-3s-pages.js')), K = require(path.join(WG, 'types/_shared/native/_fi-world-3s-kit.js'));
const { read, norm, low, bare, texts } = require('./_fi-world-3s-read.js'), { FACTS, SEQ, PLACE } = require('./_fi-world-3s-facts.js');
const { laske, lauta } = require('./_fi-world-3s-laske.js'), TE = require('./_fi-world-3s-tells.js'), VF = require('./_fi-world-3s-vf.js'), KI = require('./_fi-world-3s-kierros.js'), ark = [];
const args = process.argv.slice(2), opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const SEEDS = Number(opt('seeds', 400)), SWEEP = Number(opt('sweep', 5)), ONLY = opt('only', '').split(',').filter(Boolean), [PN, PT] = opt('part', '1/1').split('/').map(Number), IDS = Object.keys(REG).filter((x) => !ONLY.length || ONLY.includes(x)).filter((_, i) => i % PT === PN - 1);
let pass = 0; const fails = [], ok = (c, m) => { if (c) pass++; else fails.push(m); return c; };
const build = (t, lv, s, variant = s) => t.build({ theme: null, difficulty: lv, locale: 'fi' }, { rng: makeRng(instanceSeed({ typeId: t.id, theme: null, difficulty: lv, seedEpoch: 1, variant: s })), variant, seedVariant: s });
/** what the child finds out or writes about itself: no answer in the key */
const FRI = /^(oma .*|oppilaan .*|luokan .*|)$/;
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** the place of a letter in a drawing: PLACE[id][drawing][thing] = every place where it may stand */
const paikka = (p, it) => { const P = PLACE[p.id]; if (!P || !/^([A-H]|\d{1,2})$/.test(it.key)) return null; for (const [big, O] of Object.entries(P)) { if (!O[it.t] || !p.big[big]) continue; const c = texts(p.big[big]).filter((x) => x.t === it.key); return { ok: c.length === 1 && O[it.t].some((z) => { const [a, b] = z.split(',').map(Number); return Math.hypot(c[0].x - a, c[0].y - b) < 6; }) }; } return null; };
/** the order that numbers on the page give themselves: a price, a year, a date */
const tallOrd = { 'G3-220': (t) => (/^\d{4}:/.test(t) ? +t.slice(0, 4) : -1) };

/** wordings that the author's own reading and the sister batches' reviews took out */
const RETIRE = [/mitata reilusti/i, /laske(a|taan)? ylöspäin/i, /mikä aika päivästä/i, /ihonväri/i, /vasen puoleinen|oikea puoleinen/i, /yhtä \S+ kun\b/i, /enemmän kun\b/i, /\bMummolta kannattaa\b/, /pue(taan)? kypärä/i, /kertotaul/i, /\baiti\b|\bisa\b/i, /rakennus-aineita/, /tarvii|täytyy tarvita/i, / - /];
/* the line under the title names every kind of thing the page asks for */
const ORD = { match: /[Yy]hdistä/, draw: /[Pp]iirrä|[Vv]äritä|[Rr]akenna|[Ss]uunnittele/, tf: /[Rr]astita|[Oo]ikein vai|[Vv]astaa/, ask: /[Rr]astita|[Vv]astaa/, sort: /[Rr]astita|[Ll]ajittele|[Yy]mpyröi/, pick: /[Rr]astita/, ark: /[Rr]astita/, tick: /[Rr]astita/, write: /[Kk]irjoita|[Kk]orjaa|[Kk]erro|[Ss]uunnittele|[Vv]astaa|[Aa]seta|[Ss]elitä|[Pp]erustele|[Kk]uvaa/, fill: /[Kk]irjoita|[Tt]äydennä|[Ll]aske/, gap: /[Kk]irjoita|[Tt]äydennä/, letters: /[Kk]irjoita|[Ll]aske|[Nn]imeä|[Ee]tsi|[Ll]ue/, order: /[Nn]umeroi|[Kk]irjoita 1|[Jj]ärjestyks/, steps: /[Nn]umeroi|[Kk]irjoita 1|[Jj]ärjestyks/, cell: /[Ll]aske|[Kk]irjoita|[Tt]äydennä|[Vv]astaa|[Nn]umeroi/ };
const DELER = [['[Yy]hdistä', ['match']], ['[Nn]umeroi', ['order', 'steps', 'cell']], ['[Pp]iirrä', ['draw', 'art', 'table', 'read', 'write']], ['[Rr]astita', ['tf', 'ask', 'sort', 'pick', 'ark', 'tick']]];
const linje = (ins, kinds) => [...new Set(kinds)].filter((k) => ORD[k] && !ORD[k].test(ins)).map((k) => 'no word for ' + k).concat(DELER.filter(([r, L]) => new RegExp(r).test(ins) && !kinds.some((k) => L.includes(k))).map(([r]) => 'no part for ' + r));
const STOP = new Set(['myös', 'kanssa', 'mutta', 'sitten', 'ensin', 'joka', 'kaikki', 'lapsi', 'kuva', 'olla', 'onko', 'sinä', 'minä']);
const gros = (s) => (low(s).replace(/#.*/, '').match(/[a-zåäöéšž]{4,}/g) || []).filter((w) => !STOP.has(w)).map((w) => w.replace(/(ssa|ssä|sta|stä|lla|llä|lta|ltä|lle|ksi|n|a|ä|t)$/, ''));

function faults(html, extra) {
  const p = read(html, extra), f = new Set(), bad = (m) => f.add(m), id = p.id, all = p.child + ' ¶ ' + p.teacher, facit = p.T.Ratkaisut || '', flat = norm(facit), T = FACTS[id] || {};
  if (!REG[id] || !p.lv) { bad('no page'); return { f: [...f], p }; }
  /* a list to number from 1: the kit prints it with the boxes of the letters */
  p.items.forEach((it) => { if (it.kind === 'letters' && /^\d$/.test(it.key) && /[Nn]umeroi/.test(it.h)) { it.kind = 'order'; p.parts[it.part].kind = 'order'; } });
  const hole = /undefined|NaN|\[object|»»|««|\s,|\.\.(?!\.)|\$\{| \.(?!\.)/; if (hole.test(all)) bad('the text has a hole: ' + all.match(new RegExp('.{0,20}(' + hole.source + ').{0,20}'))[0]);
  { const m = /(^|\s)([a-zåäö]{2,}) \2(?=[\s.,])/i.exec(['Näin teette', 'Hyvä tietää', 'Muista'].map((l) => p.T[l] || '').join(' ¶ ')); if (m) bad('a word twice: ' + m[0]); }
  /* the writing line beside a sentence holds the word in a child's hand */
  for (const m of html.matchAll(/data-c3-item="w\d+" data-c3-key="([^"]*)"><div[^>]*><svg[^>]* width="(\d+)"/g)) if (+m[2] < (FRI.test(m[1]) ? 190 : Math.max(90, m[1].length * 13 + 20))) bad(`the writing line is too short: ${m[1]} (${m[2]} px)`);
  if (/[\u{1F000}-\u{1FFFF}\u2705\u274C]/u.test(all)) bad('an emoji'); if (/www\.|https?:|\.com\b/.test(all)) bad('a web address');
  const sv = /.{0,12}([æøÆØ]|(?<![\p{L}:])(och|inte|är|det|ikke|med|the|and|child|dat|het|een|der|die|und)(?![\p{L}])).{0,12}/iu.exec(all); if (sv) bad('a word of another language: ' + sv[0]);
  if (/"|“|‘/.test(all)) bad('quotation marks that are not Finnish: ' + all.match(/.{0,15}["“‘].{0,15}/)[0]); if (/\d—|—/.test(all)) bad('a long dash');
  for (const re of RETIRE) if (re.test(all)) bad('a wording that was taken out: ' + all.match(re)[0]);
  if (/saamelai|\bkota\b|\bjoiku|poronhoitaja(?!lle)/i.test(p.child)) bad('Sami content that a Sami reader has not read');
  for (const l of ['Näin teette', 'Hyvä tietää']) if (!(p.T[l] || '').trim()) bad('the page for the teacher is not whole: ' + l);
  linje(REG[id].ins[p.lv - 1], p.parts.map((x) => x.kind).concat(p.items.map((x) => x.kind))).forEach((x) => bad('the line under the title: ' + x));
  const keyed = p.items.filter((it) => !FRI.test(it.key)); if (keyed.length && !facit) bad('no key');
  if (/[.!?][:,;](?!\))|[.] –/.test(facit)) bad('two marks beside each other in the key: ' + facit.match(/.{0,20}([.!?][:,;]|[.] –)/)[0]);
  /* no answer in a caption of an order, over a column, or in the label of a line */
  const caps = p.items.filter((x) => ['order', 'steps'].includes(x.kind)).map((x) => x.t), holds = (cap, s) => { const g = gros(s), c = gros(cap); return g.length ? g.every((w) => c.includes(w)) : false; };
  for (const it of p.items) if (it.kind === 'ask' && !it.multi) for (const cap of caps) if (holds(cap, it.key) && !it.opts.some((o) => !o.right && holds(cap, o.w)) && gros(it.t).filter((w) => gros(cap).includes(w)).length) bad(`the answer stands in a step: ${it.t} – ${cap}`);
  p.parts.forEach((x, i) => { if (x.kind === 'sort') p.items.filter((it) => it.part === i && it.pic && x.heads.includes(it.pic)).forEach((it) => bad('the picture over the column lies in a row: ' + it.q)); });
  const nums = {}, inKey = (w) => { if (w && !low(flat).includes(bare(w))) bad('the key does not name ' + w); };
  for (const it of p.items) {
    const R = it.opts.filter((o) => o.right).map((o) => o.w), F1 = T[it.kind === 'ask' && !it.multi ? 'ask' : (it.multi ? 'pick' : it.kind) + '|' + it.h] || {};
    if (new Set(it.opts.map((o) => o.w)).size !== it.opts.length) bad('an answer twice: ' + (it.q || it.h));
    if (it.multi) { it.opts.forEach((o, i) => { if ((it.key[i] === '1') !== o.right) bad('the marks and the boxes differ: ' + o.w); if (id === 'G3-422' && /keinulauda/.test(it.h)) { if (o.w.endsWith(lauta(p, it)) !== o.right) bad('the page itself says ' + lauta(p, it) + ': ' + it.h); return; } const t = F1[o.q]; if (t === undefined) bad('no fact for: ' + it.h + ' ' + o.q); else if (!t.split('|').includes(o.right ? 'x' : '-')) bad(`wrong: ${o.q} is ${t}`); }); const n = { kaksi: 2, kolme: 3, neljä: 4 }[(/[Rr]astita (kaksi|kolme|neljä)/.exec(it.h) || [])[1]]; if (n && R.length !== n) bad(`${R.length} right, the heading asks for ${n}`); continue; }
    if (it.kind === 'tick' && /kaksi merkkiä/.test(it.h)) { if (R.length !== 2 || it.key !== R.join(',')) bad(`two marks are asked, the page has ${R.join(',')}: ${it.q}`); } else if (it.opts.length) { if (R.length !== 1) bad(`${R.length} right answers: ${it.q}`); else if (it.key !== R[0]) bad(`the stamp says ${it.key}, the box ${R[0]}: ${it.q}`); }
    if (['order', 'steps'].includes(it.kind)) { (nums[it.part] = nums[it.part] || []).push([Number(it.key), it.q, it.t]); continue; }
    { const pk = paikka(p, it); if (pk) { if (!pk.ok) bad(`${it.t} is not at ${it.key}`); if (!new RegExp('(^|[ .:–])' + it.key + '(?![a-zåäö0-9])').test(flat)) bad('the key does not give the letter of ' + it.t); continue; } }
    if (FRI.test(it.key)) continue;
    if (it.kind === 'match') { const r = p.parts[it.part].right, l = gros(it.t).filter((w) => gros(it.key).includes(w)); if (l.length && r.some((x) => x.t) && !/^kuva/.test(it.key)) bad(`the label holds the answer: ${it.t} – ${it.key}`); if (r.some((x) => x.t) && !r.some((x) => low(x.t).includes(bare(it.key)))  && !F1[it.q]) bad(`the partner of ${it.t} is not on the right: ${it.key}`); if (it.pic && !it.t && r.every((x) => !x.t)) bad('a line between two pictures without a word'); }
    const c = laske(p, it);
    if (c !== undefined) { if (c !== it.key) bad(`the page itself says ${c}: ${it.h} ${it.q} ${it.key}`); if (it.kind !== 'tf') inKey(it.key); continue; }
    const fact = F1[it.q || it.h]; if (fact === undefined) { bad(`no fact for: ${it.kind} ${it.h} ${it.q}`); continue; }
    const [a, w = ''] = fact.split('~'), W = w.split('/').map(norm), A = a.split('|'); if (!A.includes(it.key)) bad(`wrong: ${it.q} is ${a}, not ${it.key}`);
    if (it.kind === 'ask') { it.opts.forEach((o) => { if (!A.includes(o.w) && !W.includes(norm(o.w)) && !w.includes(o.w)) bad(`an answer nobody has read: ${it.q} ${o.w}`); }); if (it.opts.filter((o) => A.includes(o.w)).length > 1) bad('two right answers: ' + it.q); }
    if (['ask', 'fill', 'letters', 'gap', 'cell'].includes(it.kind)) inKey(it.key);
  }
  for (const n of Object.values(nums)) { const s = n.slice().sort((x, y) => x[0] - y[0]); if (s.some((x, i) => x[0] !== i + 1)) bad('the numbers are not 1 to ' + s.length);
    const tall = tallOrd[id] ? s.map((x) => tallOrd[id](x[1])) : null, good = tall ? tall.every((v, i) => v >= 0 && (!i || v > tall[i - 1])) : (SEQ[id] || []).some((S) => { const at = s.map((x) => S.indexOf(x[1])); return at.every((x, i) => x >= 0 && (!i || x > at[i - 1])); });
    if (!good) bad('the steps are out of order: ' + s.map((x) => x[1]).join(' > ')); if (n.every((x, i) => x[0] === i + 1)) bad('the steps already stand in the right order'); s.forEach((x) => { if (!new RegExp('(^|[·.,: ] ?)' + x[0] + ' \\S').test(flat)) bad('the key does not name number ' + x[0]); }); }
  const rows = {}; for (const it of p.items) if (/^\d$/.test(it.key || '') && /umeroi/.test(it.h)) (rows[it.kind + it.part] = rows[it.kind + it.part] || []).push(+it.key);
  for (const a of Object.values(rows)) if (a.length > 2 && a.slice().sort().every((x, i) => x === i + 1) && (a.every((x, i) => !i || x === a[i - 1] + 1) || a.every((x, i) => !i || x === a[i - 1] - 1))) bad('the numbers stand straight or exactly backwards: ' + a.join(' '));
  return { f: [...f], p };
}
/** the order of the two answers of every task with two choices and three rows or more */
const orden = (p) => p.parts.map((x, i) => p.items.filter((it) => it.part === i && !it.multi && it.opts.length === 2 && !['ask', 'tick'].includes(it.kind)).map((it) => it.opts.findIndex((o) => o.right)).join('')).filter((s) => s.length > 2);
/** five copies: five orders of the two answers */
function ordenFeil(L) { const f = []; L.forEach((five, l) => { for (let k = 0; k < five[0].length; k++) { const o = five.map((x) => x[k]); if (new Set(o).size !== o.length) f.push(`level ${l + 1}: two copies with the same order of the two answers: ${o.join(' ')}`); } }); return f; }
/** a type whose right option is the longest more than half the time */
const forLang = (L) => L.length > 3 && 2 * L.filter(Boolean).length > L.length;
const places = (p) => p.items.map((it) => (it.multi ? it.key : it.opts.length ? it.opts.findIndex((o) => o.right) : ['order', 'steps', 'letters'].includes(it.kind) ? it.key : it.q + '=' + it.key)).join('|');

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
  for (const id of IDS) { const viisi = {}, to2 = [], sett = new Set(), tre = [], spm = []; for (const lv of [1, 2, 3]) {
    if (!types[id]) continue; const seen = {}, pos = {}, sigs = [], at = []; let yes = 0, tfs = 0;
    for (let s = 1; s <= SEEDS; s++) {
      let b; try { b = build(types[id], lv, s); } catch (e) { seen['throws: ' + e.message] = s; continue; }
      if (s < 6) { const w = build(types[id], lv, s, s + 5 * lv); if (w.bodyHtml !== b.bodyHtml || w.extraPages[0].bodyHtml !== b.extraPages[0].bodyHtml) seen['the wave numbers its copies through the levels and gets another page'] = s; }
      pages++; const { f, p } = faults(b.bodyHtml, b.extraPages[0].bodyHtml); f.forEach((x) => { seen[x] = seen[x] || s; }); if (s === 1) clean[id + '|' + lv] = b;
      if (lv < 3 && s < 26) TE.lukket(p).forEach((x) => sett.add(x)); if (s < 6) { KI.sivu(p, REG[id].ins[lv - 1]).forEach((x) => { seen[x] = s; }); (viisi[lv] = viisi[lv] || []).push(p); ark.push(...VF.rowsOf(p, { id, lv, s })); if (lv === 3) tre.push(p); p.items.forEach((it) => { if (it.kind === 'ask' && !it.multi && it.opts.length > 2) spm.push(TE.longest(it)); }); TE.tells(p).forEach((x) => { seen['a tell: ' + x] = s; }); sigs.push(norm(p.child + p.teacher)); at.push(places(p)); (to2[lv - 1] = to2[lv - 1] || []).push(orden(p)); }
      p.items.forEach((it) => { if (it.multi || !it.opts.length || ['sort', 'tick'].includes(it.kind)) return; const k = it.opts.length, i = it.opts.findIndex((o) => o.right); if (it.kind === 'tf') { tfs++; if (i === 0) yes++; } else (pos[k] = pos[k] || Array(k).fill(0))[i]++; });
    }
    ok(!Object.keys(seen).length, `${id} level ${lv}: ` + Object.entries(seen).slice(0, 4).map(([k, s]) => `${k} (seed ${s})`).join('; '));
    ok(new Set(sigs).size === sigs.length, `${id} level ${lv}: copies 1 to 5 repeat a text`); if (at[0]) { ok(at[0] !== at[1], `${id} level ${lv}: copies 1 and 2 have the same answer places`); ok(at[2] !== at[3], `${id} level ${lv}: copies 3 and 4 have the same answer places`); }
    if (SEEDS >= 200) { for (const [k, a] of Object.entries(pos)) { const n = a.reduce((x, y) => x + y, 0); if (n >= 200) ok(a.every((x) => Math.abs(x / n - 1 / k) < 0.11), `${id} level ${lv}: the right answer sits ${a.map((x) => Math.round(100 * x / n)).join('/')} %`); } if (tfs >= 200) ok(Math.abs(yes / tfs - 0.5) < 0.11 || (lv === 2 && /korjaa/i.test(REG[id].ins[1]) && yes / tfs > 0.3 && yes / tfs < 0.5), `${id} level ${lv}: ${Math.round(100 * yes / tfs)} % yes`); }
  }
    { const k = SEEDS >= 5 && types[id] ? KI.tyyppi(id, viisi) : []; ok(!k.length, `${id}: ${k.slice(0, 3).join('; ')}`); }
    /* native review 2026-12-22: the longest of three options is the right one in 28 to 38 % of the batch and in half of a type at most; level 3 asks at least half of its closed items new */
    { const L = spm.filter(Boolean).length; langt.n += spm.length; langt.L += L; ok(!forLang(spm), `${id}: the right option is the longest in ${L} of ${spm.length}`); } tre.forEach((p, i) => { const [a, b] = TE.nyTre(p, sett); ok(2 * a >= b, `${id} level 3 copy ${i + 1}: only ${a} of ${b} closed items are new`); });
    if (SEEDS >= 5 && to2.length) { const o = ordenFeil(to2.filter((x) => x && x.length === 5)); ok(!o.length, `${id}: ${o.slice(0, 3).join('; ')}`); } }
  if (IDS.length === Object.keys(REG).length) ok(langt.L / langt.n >= 0.28 && langt.L / langt.n <= 0.38, `the right option is the longest in ${langt.L} of ${langt.n} questions of the batch`);
  /* render */
  let shots = 0; if (!args.includes('--no-render')) {
    const puppeteer = require('puppeteer'), fs = require('fs'), { renderInstance } = require(path.join(WG, 'render', 'render-instance.js')), OUT = fs.mkdtempSync(path.join(require('os').tmpdir(), 'fiw3s-')), browser = await puppeteer.launch({ headless: 'new' }), page = await browser.newPage();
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
    const TURN = (k) => part(k, (h) => { const m = h.match(/data-c3-item="[^"]*" data-c3-key="([^"]+)"[\s\S]*?(?=data-c3-item="|$)/); if (!m) return h; const o = [...m[0].matchAll(/data-c3-opt="([^"]+)"/g)].map((x) => x[1]).find((w) => w !== m[1]); return h.replace(m[0], m[0].replace(`data-c3-key="${m[1]}"`, `data-c3-key="${o}"`).replace(/data-c3-right="1"/, 'data-c3-right="0"').replace(new RegExp(`(data-c3-opt="${esc(o || '')}"[^>]*?)data-c3-right="0"`), '$1data-c3-right="1"')); });
    const plus = (s) => (h) => h.replace(/<\/div>/, ' ' + s + '</div>'), key = (fn) => (e) => { const i = e.indexOf('>Ratkaisut<'); return i < 0 ? e : e.slice(0, i + 11) + fn(e.slice(i + 11)); };
    const lvOf = (id, re) => [1, 2, 3].find((l) => clean[id + '|' + l] && re.test(clean[id + '|' + l].bodyHtml));
    for (const id of IDS) {
      for (const k of ['order', 'steps']) { const lv = lvOf(id, new RegExp(`data-w1-part="${k}"`)); if (lv) first(id, lv, KEY(k), /out of order/); }
      for (const k of ['tf', 'ask', 'sort']) { const lv = lvOf(id, new RegExp(`data-w1-part="${k}"`)); if (lv) first(id, lv, TURN(k), /wrong:|the page itself says/); }
      for (const k of ['match', 'letters']) { const lv = [1, 2, 3].find((l) => clean[id + '|' + l] && [...part(k, (h) => { clean.x = h; return h; })(((clean.x = ''), clean[id + '|' + l].bodyHtml)) && clean.x.matchAll(KEYS)].map((m) => m[1]).filter((x, i, L) => L.indexOf(x) === i).length > 1); if (lv) first(id, lv, KEY(k), /wrong:|the page itself says|is not at|out of order/); }
      { const lv = lvOf(id, /data-fi3s-gap/); if (lv) first(id, lv, KEY('gap', 'fill'), /wrong:|the page itself says|no fact for: gap/); }
      { const CE = /data-c3-item="c\d+" data-c3-key="([^"]+)"/g, of = (l) => [...clean[id + '|' + l].bodyHtml.matchAll(CE)].filter((m) => !FRI.test(m[1])), lv = [1, 2, 3].find((l) => clean[id + '|' + l] && new Set(of(l).map((m) => m[1])).size > 1); if (lv) first(id, lv, (h) => { const k = of(lv), b = k.find((x) => x[1] !== k[0][1]); return h.replace(k[0][0], '\u0001').replace(b[0], set(b[0], k[0][1])).replace('\u0001', set(k[0][0], b[1])); }, /wrong:|the page itself says|is not at/); }
      if (PLACE[id]) { const lv = [1, 2, 3].find((l) => clean[id + '|' + l] && /data-w1-part="letters"/.test(clean[id + '|' + l].bodyHtml) && new Set([...clean[id + '|' + l].bodyHtml.matchAll(/>([A-Fa-f]|\d)<\/text>/g)].map((x) => x[1])).size > 1); if (lv) first(id, lv, (h) => { const L = [...h.matchAll(/>([A-Fa-f]|\d)<\/text>/g)], b = L.find((x) => x[0] !== L[0][0]); return h.replace(L[0][0], '>\u0002</text>').replace(b[0], L[0][0]).replace('>\u0002</text>', b[0]); }, /is not at/); }
    }
    const G = 'G3-872', z = IDS.includes(G) ? G : IDS[0];
    first(G, 2, part('ask', (h) => h.replace(/data-c3-opt="([^"]+)" data-c3-right="0"/, 'data-c3-opt="laskea tuhanteen" data-c3-right="0"')), /nobody has read/); first(G, 2, part('ask', (h) => { const o = [...h.matchAll(/data-c3-opt="([^"]+)"/g)].map((m) => m[1]); return h.replace(`data-c3-opt="${o[1]}"`, `data-c3-opt="${o[0]}"`); }), /an answer twice/);
    first(z, 1, null, /a word twice/, (e) => e.replace(/(>Näin teette<\/div><div[^>]*>)/, '$1Lapset lapset juoksevat. '));
    for (const [w, re] of [['yksi undefined asia', /hole/], ['sana , toinen', /hole/], ['\u{1F600}', /emoji/], ['www.koulu.fi', /web address/], ['Jag är inte', /another language/], ['Hvad gør vi', /another language/], ['the end', /another language/], ['Saamelaiset asuvat kodassa.', /Sami/], ['Hän sanoi "moi"', /quotation/], ['yksi—kaksi', /long dash/], ['yksi - kaksi', /taken out/], ['Mitataan reilusti? mitata reilusti', /taken out/], ['Laske ylöspäin', /taken out/], ['pue kypärä', /taken out/], ['kertotaulu', /taken out/], ['oikea puoleinen', /taken out/], ['enemmän kun', /taken out/]]) first(z, 1, plus(w), re);
    first(z, 1, null, /not whole/, (e) => e.replace(/(>Näin teette<\/div><div[^>]*>)[^<]*</, '$1<')); first(z, 1, null, /no key|does not name/, key((e) => e.replace(/>[^<]+</, '><'))); first(z, 1, null, /two marks/, key((e) => e.replace(/1\. /, '1. loppu., ')));
    first(G, 2, null, /does not name/, key((e) => e.replace(/>[^<]+</, '>1. 2<'))); first(G, 2, null, /key does not name number/, key((e) => e.replace(/([ >·])(\d) (?=\S)/g, '$1')));
    first(G, 2, part('letters', (h) => { let i = (h.match(/data-c3-key="\d"/g) || []).length + 1; return h.replace(/data-c3-key="\d"/g, () => `data-c3-key="${--i}"`); }), /exactly backwards/);
    first(G, 2, part('letters', (h) => { let i = 0; return h.replace(/data-c3-key="\d"/g, () => `data-c3-key="${++i}"`); }), /already stand|out of order/);
    first('G3-432', 2, (h) => h.replace(/Kulje[\s\u00a0]+(\d)[\s\u00a0]+(ruutua?)[\s\u00a0]+(pohjoiseen|etelään)/, (z, n, r2, d) => `Kulje ${n} ${r2} ${d === 'etelään' ? 'pohjoiseen' : 'etelään'}`), /page itself says/);
    { const re = /(data-c3-item="w\d+" data-c3-key="[^"]+"><div[^>]*><svg[^>]* width=")\d+/, w = IDS.flatMap((id) => [1, 2, 3].map((l) => [id, l])).find(([id, l]) => clean[id + '|' + l] && re.test(clean[id + '|' + l].bodyHtml)); if (w) first(w[0], w[1], (h) => h.replace(re, (y, a) => a + '60'), /writing line is too short/); }
    { const it = (t, key, W, x = {}) => ({ kind: 'ask', part: 0, t, h: 'x', key, opts: [{ w: key, right: true }, ...W.map((w) => ({ w, right: false }))], ...x }), P = (...items) => ({ id: 'X', items });
      poisons += 4; ok(TE.longest(it('Mitä?', 'hyvin pitkä ja täydellinen selitys', ['lyhyt', 'ei'])) && !TE.longest(it('Mitä?', 'lyhyt', ['pidempi vastaus', 'ei'])) && forLang([true, true, true, false]) && !forLang([true, true, false, false]), 'poison: a type with the longest right option is not found');
      ok(TE.tells(P(it('Lapsella ei ole koskaan aikaa leikkiä. Mikä oikeus?', 'leikkiä', ['levätä', 'oppia']))).length === 1 && !TE.tells(P(it('Pallo jää kaappiin. Mikä oikeus?', 'leikkiä', ['levätä', 'oppia']))).length, 'poison: an answer in its own item is not found');
      const old = new Set(TE.lukket(P(it('Mitä on tuuli?', 'a', ['b', 'c'])))), n3 = (p) => { const [a, b] = TE.nyTre(p, old); return 2 * a >= b; }; ok(!n3(P(it('Mitä on tuuli?', 'a', ['b', 'c']))) && n3(P(it('Mitä on tuuli?', 'a', ['b', 'c']), it('Miksi?', 'a', ['b', 'c']))), 'poison: a level 3 that repeats level 2 is not found');
      ok(ordenFeil([[['1001'], ['0110'], ['1001'], ['0110'], ['1001']]]).length > 0 && !ordenFeil([[['1001'], ['0110'], ['1000'], ['0111'], ['0011']]]).length, 'poison: two orders on five copies are not found'); }
    { poisons += 2; ok(linje('Yhdistä.', ['match', 'draw']).length && linje('Yhdistä. Piirrä. Rastita.', ['match', 'draw']).length && !linje('Yhdistä. Piirrä.', ['match', 'draw']).length, 'poison: a line that forgets a part is not found'); }
  }
  /* the patterns of the native review, each on a page made wrong for it */
  if (!args.includes('--no-poison') && !ONLY.length) {
    const lue = (id, lv, fn = (h) => h) => { const b = clean[id + '|' + lv], p = read(fn(b.bodyHtml), b.extraPages[0].bodyHtml); p.id = id; return p; }, sivut = IDS.flatMap((id) => [1, 2, 3].map((l) => [id, l])).filter(([id, l]) => clean[id + '|' + l]), etsi = (re) => sivut.find(([id, l]) => re.test(clean[id + '|' + l].bodyHtml));
    const ki = (w, fn, ins, re, muuta = (p) => p) => { if (!w) return; const I = REG[w[0]].ins[w[1] - 1]; poisons++; ok(!KI.sivu(lue(...w), I).length, `poison ${w}: the page is not clean before`); const d = KI.sivu(muuta(lue(w[0], w[1], fn)), ins ? ins(I) : I); ok(d.some((x) => re.test(x)), `poison ${w} ${re}: ${d[0] || 'not found'}`); };
    const oma = (s) => (h) => h.replace(/(class="s1-sent"[^>]*>)/, `$1${s} `), same = (h) => h, R0 = etsi(/data-fi3s-ring/), C0 = etsi(/data-w1-big="staaf"/), S0 = etsi(/class="s1-sent"/), M0 = sivut.find(([id, l]) => !/data-w1-part="match"/.test(clean[id + '|' + l].bodyHtml)), M1 = etsi(/data-w1-part="match"/);
    ki(R0, (h) => h.replace(/ data-fi3s-ring="1"/g, ''), null, /has a box to tick/); ki(R0, same, (i) => i.replace(/[Yy]mpyröi/g, 'Merkitse'), /does not say that kyllä/);
    ki(S0, oma('Lautanen pyörii ja ruoka lämpenee.'), null, /no comma/); ki(S0, oma('Pesen kädet ennen kuin syön.'), null, /no comma/);
    ki(C0, same, null, /nobody asks about the chart/, (p) => { p.items = []; p.parts = p.parts.filter((x) => x.kind === 'art').map((x) => ({ ...x, h: '' })); return p; });
    ki(M0, same, (i) => i + ' Yhdistä.', /promises what no task asks/); if (IDS.includes('G3-868')) ki(['G3-868', 3], (h) => h.replace(/15\.5\./g, '1.9.'), null, /may be past or to come/);
    ki(etsi(/Korjaa yksi väärä/), same, null, /no wrong statement/, (p) => { p.items.forEach((x) => { if (x.key === 'väärin') x.key = 'oikein'; }); return p; });
    if (M1) { const p = lue(...M1); poisons++; ok(KI.tyyppi('X', { [M1[1]]: [p, p, p, p, p] }).some((x) => /the same match/.test(x)), 'poison: the same match on five copies is not found'); }
    { const w = sivut.find(([id, l]) => l === 2 && lue(id, 2).items.some((x) => x.kind === 'ask' && !x.multi)); if (w) { poisons++; ok(KI.tyyppi('X', { 2: [lue(...w)], 3: [lue(...w)] }).some((x) => /asks a question of level 2 again/.test(x)), 'poison: a level 3 question of level 2 is not found'); } }
  }
  /* no word tells the answer in the rows of statements (the rules of qa/_vf-words.js, for Finnish) */
  { const f = VF.vfOrd(ark).filter((x) => IDS.length === Object.keys(REG).length || !/^(the batch|true):/.test(x)); ok(true); f.forEach((x) => ok(false, x)); if (!args.includes('--no-poison')) VF.poisons().forEach(([name, found]) => { poisons++; ok(found, 'poison: not found: ' + name); }); }
  console.log(`verify-fi-world-3s: ${pass} passed, ${fails.length} failed | ${IDS.length} types, ${pages} pages read, ${shots} rendered, ${poisons} poisons | ${Math.round((Date.now() - t0) / 1000)} s`);
  fails.slice(0, Number(opt('show', 60))).forEach((f) => console.log('  FAIL ' + f.slice(0, 420))); process.exit(fails.length ? 1 : 0);
})();
