#!/usr/bin/env node
/**
 * verify-no-world-3.js: the gate of batch no-world-3 (Norwegian 3. trinn: naturfag, samfunnsfag, KRLE, mat og helse and
 * livsmestring; Daily Teaching System, 2026-12-23): the 99 native pages of types/_shared/native/no.world-3.js and the new
 * types G3-083 to G3-100.
 *
 *   node qa/verify-no-world-3.js [--seeds=400] [--sweep=5] [--no-render] [--no-poison] [--only=G3-083,...] [--part=1/4]
 *
 *   1  registry  every type loads and prints Norwegian; the new ones refuse other languages; title at most 70 characters, used
 *                once, without a bar; three different level instructions, each naming every kind of task and every drawing box
 *   2  pages     SEEDS seeds a level, read from the finished page and its page for the teacher: every answer is judged by
 *                qa/_no-world-3-facts.js (read one by one, apart from the banks) or worked out from the copy itself (charts,
 *                tables, tallies, thermometers, maps, time lines, runes, the text of a story: qa/_no-world-3-calcul.js); order
 *                numbers follow SEQ; letters stand where the thing is (PLACE); the key names the answers; the text is whole and
 *                Norwegian; copies 1 to 5 differ; two answers never repeat their order over the five copies
 *   3  tells     no task, true statement, heading or caption answers another task; no word and no form gives a partner away in a
 *                matching; a chart that is named is printed and used; the longest option is right in at most 38 % of the batch and
 *                in half of a type; at least half of the closed items of level 3 are new; a child counts two or three people at most
 *                sant / usant: signal words (alle, alltid, aldri, bare, må …) and careful words (noen, kan, ofte …) stand as often in true as in
 *                false statements, over the batch, in a type and on a sheet; no rhythm in a row (the limits of scripts/assessments/vf-pattern.js)
 *                a card to put in order answers nothing else; five copies have the same tasks and boxes; five stories have five model answers
 *   4  render    SWEEP copies of every level through the type's own print check (behind the render slot)
 *   5  poison    each check must fail on a page made wrong for it, and be quiet on the same page untouched
 */
'use strict';
const path = require('path'), WG = path.join(__dirname, '..');
const { makeRng, instanceSeed } = require(path.join(WG, 'lib', 'rng.js')), { loadType } = require(path.join(WG, 'lib', 'load-types.js'));
const { resolveStrings, withLevelInstruction } = require(path.join(WG, 'i18n', 'strings.js'));
const { ALL: REG, NEW } = require(path.join(WG, 'types/_shared/native/_no-world-3-pages.js')), K = require(path.join(WG, 'types/_shared/native/_no-world-3-kit.js'));
const { read, norm, low, bare, texts } = require('./_no-world-3-read.js'), { FACTS, SEQ, PLACE } = require('./_no-world-3-facts.js');
const TE = require('./_no-world-3-tells.js'), { calcul, krysser, aar } = require('./_no-world-3-calcul.js');
const args = process.argv.slice(2), opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const SEEDS = Number(opt('seeds', 400)), SWEEP = Number(opt('sweep', 5)), ONLY = opt('only', '').split(',').filter(Boolean), [PN, PT] = opt('part', '1/1').split('/').map(Number), IDS = Object.keys(REG).filter((x) => !ONLY.length || ONLY.includes(x)).filter((_, i) => i % PT === PN - 1);
let pass = 0; const fails = [], ok = (c, m) => { if (c) pass++; else fails.push(m); return c; };
const build = (t, lv, s, variant = s) => t.build({ theme: null, difficulty: lv, locale: 'no' }, { rng: makeRng(instanceSeed({ typeId: t.id, theme: null, difficulty: lv, seedEpoch: 1, variant: s })), variant, seedVariant: s });
/** what the child finds out or writes about itself: no answer in the key */
const FRI = /^(eget svar|)$/;
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** the order that numbers on the page give themselves: a year */
const tallOrd = { 'G3-232': aar };
/** a heading that ends with the list of words to choose from: the list lies in another order on every copy */
const hN = (h) => h.replace(/\b(Velg(?: blant)?): .*$/, '$1');

/** wordings that the author's own reading and the sister batches' reviews took out */
const RETIRE = [/Kr\.[a-zæøå]/, /\bpung/i, /\bhanda\b/, /\bei [a-zæøå]/i, /Siddharta/, /Røde Kors/, /\bsigøyner/i, /\blapp(er|ene) i nord/, /\bfuglematen/, /av seg selv oppover/, /Rop på en voksen\. /, /\b(fire|fem|seks|sju|åtte|ti) (voksne|personer|venner|mennesker) (du|som du|jeg)\b/i];
/* the line under the title names every kind of thing the page asks for */
const ORD = { match: /strek/i, draw: /[Tt]egn|[Ll]ag|[Ff]argelegg/, tf: /[Kk]ryss/, ask: /[Kk]ryss|[Vv]elg|[Ss]var/, sort: /[Kk]ryss|[Ss]orter/, pick: /[Kk]ryss|[Vv]elg/, tick: /[Kk]ryss/, write: /[Ss]kriv|[Ff]ortell|[Ll]ag|[Ff]orklar|[Ss]var|plan|[Tt]renger|[Ss]ammenlign|konklusjon|[Vv]elg|råd/i, order: /[Nn]ummer|rekkefølge/, steps: /[Nn]ummer|rekkefølge/, cell: /[Rr]egn|[Ss]kriv|[Ff]yll|[Ss]var|[Ff]ør|[Ss]ammenlign/, letters: /[Nn]ummer|rekkefølge|[Ss]kriv|bokstav|[Rr]egn|[Ss]var/, fill: /[Ss]kriv|[Rr]egn|[Ss]var|[Ff]yll/, gap: /[Ss]kriv|[Ff]yll/, art: /[Ss]kriv|[Tt]egn|[Ff]argelegg|[Nn]ummer|[Ff]inn/ };
const DELER = [['[Tt]rekk (en )?strek', ['match']], ['[Nn]ummerer', ['order', 'steps', 'art', 'letters']], ['[Kk]ryss av', ['tf', 'ask', 'sort', 'pick', 'ark', 'tick']], ['[Tt]egn ', ['draw', 'art', 'table', 'grand', 'tegning']]];
const linje = (ins, kinds) => [...new Set(kinds)].filter((k) => ORD[k] && !ORD[k].test(ins)).map((k) => 'no word for ' + k).concat(DELER.filter(([r, L]) => new RegExp(r).test(ins) && !kinds.some((k) => L.includes(k))).map(([r]) => 'no part for ' + r));
const KRLE = new Set(['G3-710', 'G3-143', 'G3-861', 'G3-207', 'G3-043', 'G2-031', 'G3-094', 'G3-095', 'G3-096', 'G3-097', 'G3-098']);
const STOP = new Set(['dans', 'eller', 'ikke', 'alle', 'barn', 'barnet', 'skolen', 'noen', 'over', 'under', 'etter', 'være', 'blir']);
const gros = (s) => (low(s).replace(/#.*/, '').match(/[a-zæøåé]{4,}/g) || []).filter((w) => !STOP.has(w)).map((w) => w.replace(/(ene|en|et|er|a|e)$/, ''));

function faults(html, extra) {
  const p = read(html, extra), f = new Set(), bad = (m) => f.add(m), id = p.id, all = p.child + ' ¶ ' + p.teacher, facit = p.T.Fasit || '', flat = norm(facit), T = FACTS[id] || {};
  if (!REG[id] || !p.lv) { bad('no page'); return { f: [...f], p }; }
  /* a list to number from 1: the kit prints it with the boxes of the letters */
  p.items.forEach((it) => { if (it.kind === 'letters' && /^\d$/.test(it.key) && /[Nn]ummerer/.test(it.h)) { it.kind = 'order'; p.parts[it.part].kind = 'order'; } });
  const hole = /undefined|NaN|\[object|»»|««|\s,|\.\.(?!\.)|\$\{| \.(?!\.)/; if (hole.test(all)) bad('the text has a hole: ' + all.match(new RegExp('.{0,20}(' + hole.source + ').{0,20}'))[0]);
  { const m = /(^|\s)([a-zæøå]{2,}) \2(?=[\s.,])/i.exec(['Slik gjør dere', 'Godt å vite', 'Husk'].map((l) => p.T[l] || '').join(' ¶ ')); if (m) bad('a word twice: ' + m[0]); }
  /* the writing line beside a sentence holds the word in a child's hand */
  for (const m of html.matchAll(/data-c3-item="w\d+" data-c3-key="([^"]*)"><div[^>]*><svg[^>]* width="(\d+)"/g)) if (+m[2] < (FRI.test(m[1]) ? 190 : Math.max(90, m[1].length * 13 + 20))) bad(`the writing line is too short: ${m[1]} (${m[2]} px)`);
  if (/[\u{1F000}-\u{1FFFF}\u2705\u274C]/u.test(all)) bad('an emoji'); if (/www\.|https?:|\.com\b/.test(all)) bad('a web address');
  const sv = /.{0,12}([äöÄÖ]|\b(och|inte|är|Facit|sig|efter|uge|mælk|hvad|noget|ikkje|eg|kva|ein|ho)\b).{0,12}/i.exec(all); if (sv) bad('a Swedish, Danish or nynorsk word: ' + sv[0]);
  facit.split(/\n/).forEach((r) => { const L = r.replace(/^\d+\. (?=\S)/, '').split(' · '); L.forEach((x) => { const m = /^(.+?)\s–\s(.+)$/.exec(x); if (m && (m[2].startsWith(m[1] + ':') || m[2].endsWith(': ' + m[1]))) bad('the key says a word twice: ' + x); }); const n = L.map((x) => (/^(\d+) \S/.exec(x) || [])[1]); if (n.length > 3 && n.every(Boolean) && n.some((x, i) => i && +x < +n[i - 1])) bad('the key is not in the order of the numbers'); });
  for (const re of RETIRE) if (re.test(all)) bad('a wording that was taken out: ' + all.match(re)[0]);
  if (KRLE.has(id) && /\bvi tror\b/i.test(all)) bad('we believe, on a page about religion');
  if (/samisk|\bsame(r|ne|ne?s)\b|\blavvo\b|\bjoik/i.test(p.child)) bad('Sami content that a Sami reader has not read');
  for (const l of ['Slik gjør dere', 'Godt å vite']) if (!(p.T[l] || '').trim()) bad('the page for the teacher is not whole: ' + l);
  linje(REG[id].ins[p.lv - 1], p.parts.map((x) => x.kind).map((k) => (k === 'art' ? 'tegning' : k)).concat(p.items.map((x) => x.kind))).forEach((x) => bad('the line under the title: ' + x));
  const keyed = p.items.filter((it) => !FRI.test(it.key)); if (keyed.length && !facit) bad('no key');
  if (/[.!?][:,;](?!\))|[.] –/.test(facit.replace(/Kr\.:/g, 'Kr:'))) bad('two marks beside each other in the key: ' + facit.match(/.{0,20}([.!?][:,;]|[.] –)/)[0]);
  /* no answer in a caption of an order, over a column, or in the label of a line */
  const caps = p.items.filter((x) => ['order', 'steps'].includes(x.kind)).map((x) => x.t), holds = (cap, s) => { const g = gros(s), c = gros(cap); return g.length ? g.every((w) => c.includes(w)) : false; };
  for (const it of p.items) if (it.kind === 'ask' && !it.multi) for (const cap of caps) if (holds(cap, it.key) && !it.opts.some((o) => !o.right && holds(cap, o.w)) && gros(it.t).filter((w) => gros(cap).includes(w)).length) bad(`the answer stands in a step: ${it.t} – ${cap}`);
  p.parts.forEach((x, i) => { if (x.kind === 'sort') p.items.filter((it) => it.part === i && it.pic && x.heads.includes(it.pic)).forEach((it) => bad('the picture over the column lies in a row: ' + it.q)); });
  const nums = {}, inKey = (w) => { if (w && !low(flat).includes(bare(w))) bad('the key does not name ' + w); };
  for (const it of p.items) {
    const R = it.opts.filter((o) => o.right).map((o) => o.w), F1 = T[it.kind + '|' + hN(it.h)] || {};
    if (new Set(it.opts.map((o) => o.w)).size !== it.opts.length) bad('an answer twice: ' + (it.q || it.h));
    if (it.multi) { const KR = krysser(p, it, p.items.filter((x) => x.multi).indexOf(it)); if (KR && KR.length === 0) bad('no right tick on this copy: ' + it.h); it.opts.forEach((o, i) => { if ((it.key[i] === '1') !== o.right) bad('the marks and the boxes differ: ' + o.w); if (KR) { if (KR.includes(o.w) !== o.right) bad(`the page itself says ${KR.join()}: ${it.h} ${o.w}`); return; } const t = F1[o.q]; if (t === undefined) bad('no fact for: ' + it.h + ' ' + o.q); else if ((t === 'ja') !== o.right) bad(`wrong: ${o.q} is ${t}`); }); const n = { to: 2, tre: 3, fire: 4 }[(/av (?:for )?(to|tre|fire) ting/.exec(it.h) || [])[1]]; if (n && R.length !== n) bad(`${R.length} right, the heading asks for ${n}`); continue; }
    if (it.opts.length) { if (R.length !== 1) bad(`${R.length} right answers: ${it.q}`); else if (it.key !== R[0]) bad(`the stamp says ${it.key}, the box ${R[0]}: ${it.q}`); }
    if (['order', 'steps'].includes(it.kind)) { (nums[it.part] = nums[it.part] || []).push([Number(it.key), it.q, it.t]); continue; }
    if (PLACE[id] && /^([A-F]|\d{1,2})$/.test(it.key) && ['letters', 'art', 'cell'].includes(it.kind) && !(id === 'G3-432' && p.lv > 1)) {
      const xy = PLACE[id].at[it.t], c = texts(p.big[PLACE[id].big]).filter((x) => x.t === it.key), at = (xy || []).map(([x, y], i) => (c.length === 1 && Math.hypot(c[0].x - x, c[0].y - y) < 4 ? i : -1)).filter((i) => i >= 0);
      if (!xy) bad('no place known for: ' + it.t); else if (c.length !== 1) bad(`${it.key} stands ${c.length} times in the picture`); else if (!at.length) bad(`${it.t} is not at ${it.key}`);
      if (!new RegExp('(^|[ .:])' + it.key + '\\b').test(flat)) bad('the key does not give the letter of ' + it.t); continue; }
    if (FRI.test(it.key)) continue;
    if (it.kind === 'match') { const r = p.parts[it.part].right, l = gros(it.t).filter((w) => gros(it.key).includes(w)); if (l.length && r.some((x) => x.t) && !/^bilde/.test(it.key)) bad(`the label holds the answer: ${it.t} – ${it.key}`); if (r.some((x) => x.t) && !r.some((x) => low(x.t).includes(bare(it.key)))  && !F1[it.q]) bad(`the partner of ${it.t} is not on the right: ${it.key}`); if (it.pic && !it.t && r.every((x) => !x.t)) bad('a line between two pictures without a word'); }
    const c = calcul(p, it);
    if (c !== undefined) { if (c !== it.key) bad(`the page itself says ${c}: ${it.h} ${it.q} ${it.key}`); if (it.kind !== 'tf') inKey(it.key); continue; }
    const fact = F1[it.q]; if (fact === undefined) { bad(`no fact for: ${it.kind} ${it.h} ${it.q}`); continue; }
    const [a, w = ''] = fact.split('~'), W = w.split('/').map(norm), A = a.split('|'); if (!A.includes(it.key)) bad(`wrong: ${it.q} is ${a}, not ${it.key}`);
    if (it.kind === 'ask') { it.opts.forEach((o) => { if (!A.includes(o.w) && !W.includes(norm(o.w)) && !w.includes(o.w)) bad(`an answer nobody has read: ${it.q} ${o.w}`); }); if (it.opts.filter((o) => A.includes(o.w)).length > 1) bad('two right answers: ' + it.q); }
    if (['ask', 'fill', 'letters', 'gap', 'cell'].includes(it.kind)) inKey(it.key);
  }
  for (const n of Object.values(nums)) { const s = n.slice().sort((x, y) => x[0] - y[0]); if (s.some((x, i) => x[0] !== i + 1)) bad('the numbers are not 1 to ' + s.length);
    const tall = tallOrd[id] ? s.map((x) => tallOrd[id](x[1])) : null, good = tall ? tall.every((v, i) => Number.isFinite(v) && (!i || v > tall[i - 1])) : (SEQ[id] || []).some((S) => { const at = s.map((x) => S.indexOf(x[1])); return at.every((x, i) => x >= 0 && (!i || x > at[i - 1])); });
    if (!good) bad('the steps are out of order: ' + s.map((x) => x[1]).join(' > ')); if (n.every((x, i) => x[0] === i + 1)) bad('the steps already stand in the right order'); s.forEach((x) => { if (!new RegExp('(^|[·.,: ] ?)' + x[0] + ' \\S').test(flat)) bad('the key does not name number ' + x[0]); }); }
  TE.rules(p, norm(REG[id].ins[p.lv - 1])).forEach((x) => bad('a tell: ' + x));
  return { f: [...f], p };
}
/** the order of the two answers of every task with two choices and three rows or more */
const orden = (p) => p.parts.map((x, i) => p.items.filter((it) => it.part === i && !it.multi && it.opts.length === 2 && !['ask', 'tick'].includes(it.kind)).map((it) => it.opts.findIndex((o) => o.right)).join('')).filter((s) => s.length > 2);
/** five copies: five orders of the two answers */
function ordenFeil(L) { const f = []; L.forEach((five, l) => { for (let k = 0; k < five[0].length; k++) { const o = five.map((x) => x[k]); if (new Set(o).size !== o.length) f.push(`level ${l + 1}: two copies with the same order of the two answers: ${o.join(' ')}`); } }); return f; }
/** a type whose right option is the longest more than half the time */
const forLang = (L) => L.length > 3 && 2 * L.filter(Boolean).length > L.length;
const places = (p) => p.items.map((it) => (it.multi ? it.key : it.opts.length ? it.opts.findIndex((o) => o.right) : ['order', 'steps', 'letters'].includes(it.kind) ? it.key : it.q + it.key)).join('|');

(async () => {
  const ARK = [];
  const t0 = Date.now(), types = {}, no = require(path.join(WG, 'i18n/strings.no.json')), titles = {};
  for (const x of Object.values(no.types || no)) if (x && x.title) titles[x.title] = (titles[x.title] || 0) + 1;
  for (const id of IDS) {
    let t; try { t = loadType(id); } catch (e) { ok(false, `${id} does not load: ${e.message}`); continue; } types[id] = t; const g = REG[id];
    ok(g.title.length <= 70 && !/\|/.test(g.title), `${id} title: ${g.title}`); ok(new Set(g.ins).size === 3 && g.ins.every((x) => x.length <= 80), `${id} level instructions`); ok(g.but.length >= 30 && g.but.length <= 95, `${id} skill sentence ${g.but.length}`);
    const S = resolveStrings(id, 'no', t), ins = [1, 2, 3].map((l) => withLevelInstruction(S, id, l, 'no')); ok(norm(S.title) === norm(K.ty(g.title)), `${id} title in the strings: ${S.title}`); ok(titles[S.title] === 1, `${id} title used ${titles[S.title]} times`); ok(ins.map((x) => norm(x.instruction)).join() === g.ins.map((x) => norm(K.ty(x))).join(), `${id} level instructions in the strings`);
    if (NEW[id]) { let threw = false; try { t.build({ difficulty: 1, locale: 'de' }, { rng: makeRng('1') }); } catch (e) { threw = true; } ok(threw && t.onlyLocales.join() === 'no', `${id} prints another language`); }
  }
  /* the longest answer is not the right one more often than chance allows */
  { let n = 0, L = 0; for (const G of Object.values(FACTS)) for (const [k, T] of Object.entries(G)) if (/^ask/.test(k)) for (const v of Object.values(T)) { const [a, w = ''] = v.split('~'); if (a.includes('|') || !w) continue; n++; if (a.length > Math.max(...w.split('/').map((x) => x.length)) + 4) L++; } ok(L / n < 0.42, `the right answer is clearly the longest in ${L} of ${n} questions`); }
  let pages = 0; const clean = {}, langt = { n: 0, L: 0 };
  for (const id of IDS) { const to2 = [], sett = new Set(), tre = [], spm = []; for (const lv of [1, 2, 3]) {
    if (!types[id]) continue; const seen = {}, pos = {}, sigs = [], at = []; let yes = 0, tfs = 0; const fem = [];
    for (let s = 1; s <= SEEDS; s++) {
      let b; try { b = build(types[id], lv, s); } catch (e) { seen['throws: ' + e.message] = s; continue; }
      if (s < 6) { const w = build(types[id], lv, s, s + 5 * lv); if (w.bodyHtml !== b.bodyHtml || w.extraPages[0].bodyHtml !== b.extraPages[0].bodyHtml) seen['the wave numbers its copies through the levels and gets another page'] = s; }
      pages++; const { f, p } = faults(b.bodyHtml, b.extraPages[0].bodyHtml); f.forEach((x) => { seen[x] = seen[x] || s; }); if (s === 1) clean[id + '|' + lv] = b;
      if (lv < 3 && s < 26) TE.lukket(p).forEach((x) => sett.add(x)); if (s < 6) { p.parts.forEach((q, k) => { const rows = p.items.filter((it) => it.kind === 'tf' && it.part === k).map((it) => ({ text: it.t, yes: it.key === 'sant' })); if (rows.length) ARK.push({ id, lv, s, part: k, rows }); }); if (lv === 3) tre.push(p); p.items.forEach((it) => { if (it.kind === 'ask' && !it.multi && it.opts.length > 2) spm.push(TE.longest(it)); }); fem.push(p); [...TE.tells(p), ...TE.kort(p)].forEach((x) => { seen['a tell: ' + x] = s; }); sigs.push(norm(p.child + p.teacher)); at.push(places(p)); (to2[lv - 1] = to2[lv - 1] || []).push(orden(p)); }
      p.items.forEach((it) => { if (it.multi || !it.opts.length || ['sort', 'tick'].includes(it.kind)) return; const k = it.opts.length, i = it.opts.findIndex((o) => o.right); if (it.kind === 'tf') { tfs++; if (i === 0) yes++; } else (pos[k] = pos[k] || Array(k).fill(0))[i]++; });
    }
    if (fem.length === 5) TE.like5(fem).forEach((x) => { seen[x] = 1; });
    ok(!Object.keys(seen).length, `${id} level ${lv}: ` + Object.entries(seen).slice(0, 4).map(([k, s]) => `${k} (seed ${s})`).join('; '));
    ok(new Set(sigs).size === sigs.length, `${id} level ${lv}: copies 1 to 5 repeat a text`); if (at[0]) { ok(at[0] !== at[1], `${id} level ${lv}: copies 1 and 2 have the same answer places`); ok(at[2] !== at[3], `${id} level ${lv}: copies 3 and 4 have the same answer places`); }
    if (SEEDS >= 200) { for (const [k, a] of Object.entries(pos)) { const n = a.reduce((x, y) => x + y, 0); if (n >= 200) ok(a.every((x) => Math.abs(x / n - 1 / k) < 0.11), `${id} level ${lv}: the right answer sits ${a.map((x) => Math.round(100 * x / n)).join('/')} %`); } if (tfs >= 200) ok(Math.abs(yes / tfs - 0.5) < 0.11, `${id} level ${lv}: ${Math.round(100 * yes / tfs)} % yes`); }
  }
    /* reviews of the sister batches: the longest of three options is the right one in 38 % of the batch at most and in half of a type at most; level 3 asks at least half of its closed items new */
    { const L = spm.filter(Boolean).length; langt.n += spm.length; langt.L += L; ok(!forLang(spm), `${id}: the right option is the longest in ${L} of ${spm.length}`); } tre.forEach((p, i) => { const [a, b] = TE.nyTre(p, sett); ok(2 * a >= b, `${id} level 3 copy ${i + 1}: only ${a} of ${b} closed items are new`); });
    if (SEEDS >= 5 && to2.length) { const o = ordenFeil(to2.filter((x) => x && x.length === 5)); ok(!o.length, `${id}: ${o.slice(0, 3).join('; ')}`); } }
  if (IDS.length === Object.keys(REG).length) ok(langt.L / langt.n >= 0.2 && langt.L / langt.n <= 0.38, `the right option is the longest in ${langt.L} of ${langt.n} questions of the batch`);
  /* sant eller usant: no signal word, no careful word and no rhythm tells the answer */
  if (SEEDS >= 5) TE.vfOrd(ARK).forEach((x) => ok(false, x)); ok(true);
  /* render */
  let shots = 0; if (!args.includes('--no-render')) {
    const puppeteer = require('puppeteer'), fs = require('fs'), { renderInstance } = require(path.join(WG, 'render', 'render-instance.js')), OUT = fs.mkdtempSync(path.join(require('os').tmpdir(), 'now3-')), browser = await puppeteer.launch({ headless: 'new' }), page = await browser.newPage();
    try { for (const id of IDS) for (const lv of [1, 2, 3]) for (let s = 1; s <= SWEEP; s++) { const g = REG[id], ti = K.ty(g.title), pt = K.brk(g.title); try {
      const r = await renderInstance({ type: types[id], theme: null, difficulty: lv, locale: 'no', strings: { title: ti, instruction: K.ty(g.ins[lv - 1]), ...(pt !== ti ? { printTitle: pt } : {}), source: 'locale' }, variant: s, page, outDir: OUT, baseName: 'x' }); shots++;
      const bad = [].concat(r.qa.lints || [], r.qa.verify || []); ok(!bad.length, `${id} level ${lv} copy ${s}: ${JSON.stringify(bad).slice(0, 220)}`); } catch (e) { ok(false, `${id} level ${lv} copy ${s}: ${e.message.slice(0, 220)}`); } } } finally { await browser.close(); fs.rmSync(OUT, { recursive: true, force: true }); }
  }
  /* poison */
  let poisons = 0; if (!args.includes('--no-poison') && !ONLY.length) {
    { const R = (y, n, w = '') => Array.from({ length: n }, (_, i) => ({ text: `${w}sak ${y ? 'a' : 'b'}${i}`, yes: y })), A = (id, s, rows) => ({ id, lv: 2, s, part: 0, rows }), T = (n, t = '', f = '') => Array.from({ length: n }, (_, i) => A('X' + (i % 5), i, [{ text: `${t}ting t${i}`, yes: true }, { text: `${f}ting f${i}`, yes: false }])), hit = (L, re) => TE.vfOrd(L).some((x) => re.test(x));
      poisons += 6; ok(!TE.vfOrd(T(12)).length && hit(T(12, '', 'Alle '), /batch: signal/) && hit(T(12, 'Alle '), /batch: signal/) && hit(T(12, 'Noen '), /batch: careful/), 'poison: words that tell the answer over the batch are not found'); ok(hit([A('X', 1, [...R(true, 4), ...R(false, 4, 'Alltid ')])], /^X: signal/) && !hit([A('X', 1, [...R(true, 4, 'Bare '), ...R(false, 4, 'Alltid ')])], /signal/), 'poison: words that tell the answer in a type are not found');
      ok(hit([A('X', 1, [...R(true, 3), ...R(false, 3, 'Må ')])], /copy 1: signal/) && hit([A('X', 1, [...R(true, 3, 'Kan '), ...R(false, 3)])], /copy 1: careful/), 'poison: three signal words on one side of a sheet are not found'); const rad = (k) => A('X', 1, [...k].map((c, i) => ({ text: 'ord ' + i, yes: c === '1' })));
      ok(hit([rad('1010')], /alternate/) && hit([rad('1100')], /two blocks/) && !TE.vfOrd([rad('1001')]).length, 'poison: a rhythm of four is not found'); ok(hit([rad('101'), rad('010')], /rows of three alternate/) && !TE.vfOrd([rad('101'), rad('110')]).length, 'poison: two alternating rows of three are not found');
      const ekte = ARK.map((x) => ({ ...x, rows: x.rows.map((y) => ({ ...y, text: y.yes ? y.text : 'Alle ' + y.text })) })); ok(hit(ekte, /the batch: signal/), 'poison: « alle » before every false statement of the real pages is not found'); }
    const first = (id, lv, fn, want, extraFn) => { if (!IDS.includes(id)) return; const b = clean[id + '|' + lv]; if (!b) return ok(false, `poison ${id}: no page`); const e = b.extraPages[0].bodyHtml, c = faults(b.bodyHtml, e).f, h = fn ? fn(b.bodyHtml) : b.bodyHtml, x = extraFn ? extraFn(e) : e, d = faults(h, x).f; poisons++; ok(!c.length, `poison ${id}: the page is not clean before: ${c[0]}`); ok(d.some((m) => want.test(m)), `poison ${id} level ${lv} ${want}: ${h === b.bodyHtml && x === e ? 'NOTHING CHANGED' : d.slice(0, 2).join('; ') || 'not found'}`); };
    const part = (kind, fn, k0 = kind) => (h) => { const i = h.indexOf(`data-w1-part="${k0}"`); if (i < 0) return h; const j = h.indexOf('data-w1-part="', i + 20); return h.slice(0, i) + fn(j < 0 ? h.slice(i) : h.slice(i, j)) + (j < 0 ? '' : h.slice(j)); };
    const KEYS = /data-c3-item="[^"]*" data-c3-key="([^"]+)"/g, set = (x, w) => x.replace(/data-c3-key="[^"]*"/, `data-c3-key="${w}"`);
    const swap = (h) => { const k = [...h.matchAll(KEYS)], b = k.find((x) => x[1] !== k[0][1]); return k.length > 1 && b ? h.replace(k[0][0], '\u0001').replace(b[0], set(b[0], k[0][1])).replace('\u0001', set(k[0][0], b[1])) : h; };
    const KEY = (k, k0) => part(k, swap, k0);
    /** the first question of a part: another box is the right one, in the stamp and in the marks */
    const TURN = (k) => part(k, (h) => { const m = h.match(/data-c3-item="[^"]*" data-c3-key="([^"]+)"[\s\S]*?(?=data-c3-item="|$)/); if (!m) return h; const o = [...m[0].matchAll(/data-c3-opt="([^"]+)"/g)].map((x) => x[1]).find((w) => w !== m[1]); return h.replace(m[0], m[0].replace(`data-c3-key="${m[1]}"`, `data-c3-key="${o}"`).replace(/data-c3-right="1"/, 'data-c3-right="0"').replace(new RegExp(`(data-c3-opt="${esc(o || '')}"[^>]*?)data-c3-right="0"`), '$1data-c3-right="1"')); });
    const plus = (s) => (h) => h.replace(/<\/div>/, ' ' + s + '</div>'), key = (fn) => (e) => { const i = e.indexOf('>Fasit<'); return i < 0 ? e : e.slice(0, i + 7) + fn(e.slice(i + 7)); };
    /** a part of kind k that is numbered from 1 */
    const NUM = (h, k) => { const i = h.indexOf(`data-w1-part="${k}"`); return i >= 0 && /ummerer/.test(h.slice(i, i + 2600).split('data-w1-part="')[1] || ''); };
    const lvOf = (id, re) => [1, 2, 3].find((l) => clean[id + '|' + l] && re.test(clean[id + '|' + l].bodyHtml));
    for (const id of IDS) {
      for (const k of ['order', 'steps', 'letters']) { const lv = [1, 2, 3].find((l) => clean[id + '|' + l] && NUM(clean[id + '|' + l].bodyHtml, k)); if (lv) first(id, lv, KEY(k), /out of order/); }
      for (const k of ['tf', 'ask', 'sort']) { const lv = lvOf(id, new RegExp(`data-w1-part="${k}"`)); if (lv) first(id, lv, TURN(k), /wrong:|the page itself says/); }
      for (const k of ['match', 'letters']) { if (k === 'letters' && [1, 2, 3].some((l) => clean[id + '|' + l] && NUM(clean[id + '|' + l].bodyHtml, k))) continue; const lv = [1, 2, 3].find((l) => clean[id + '|' + l] && [...part(k, (h) => { clean.x = h; return h; })(((clean.x = ''), clean[id + '|' + l].bodyHtml)) && clean.x.matchAll(KEYS)].map((m) => m[1]).filter((x, i, L) => L.indexOf(x) === i).length > 1); if (lv) first(id, lv, KEY(k), /wrong:|the page itself says|is not at/); }
      { const lv = lvOf(id, /data-no2-gap/); if (lv) first(id, lv, KEY('gap', 'fill'), /wrong:|the page itself says/); }
      { const CE = /data-c3-item="c\d+" data-c3-key="([^"]+)"/g, two = (h) => { const L = [...h.matchAll(CE)].filter((m) => !FRI.test(m[1])), b = L.find((m) => m[1] !== L[0][1]); return b ? [L[0], b] : null; }, lv = [1, 2, 3].find((l) => clean[id + '|' + l] && two(clean[id + '|' + l].bodyHtml)); if (lv) first(id, lv, (h) => { const [a, b] = two(h); return h.replace(a[0], '\u0001').replace(b[0], set(b[0], a[1])).replace('\u0001', set(a[0], b[1])); }, /wrong:|the page itself says/); }
      if (PLACE[id]) first(id, [1, 2, 3].find((l) => { const b = (clean[id + '|' + l] || { bodyHtml: '' }).bodyHtml; return [...new Set([...b.matchAll(/data-c3-key="([A-F]|\d{1,2})"/g)].map((m) => m[1]).filter((x) => b.includes(`>${x}</text>`)))].length > 1; }), (h) => { const L = [...h.matchAll(/>([A-F]|\d{1,2})<\/text>/g)].filter((m) => new RegExp(`data-c3-key="${m[1]}"`).test(h)); return h.replace(L[0][0], '>\u0002</text>').replace(L[1][0], L[0][0]).replace('>\u0002</text>', L[1][0]); }, /is not at/);
    }
    /* the drawings and tables that a copy is worked out from: one bar, one tally, one thermometer, one rune, one road, one row */
    const bar = (k) => (h) => { let i = 0; return h.replace(/(<rect x="[\d.]+" y=")([\d.]+)(" width="[\d.]+" height=")([\d.]+)("[^>]*fill="#5B9BD0")/g, (z, a, y, m, x, e) => (++i === k ? `${a}${+y + 30}${m}${+x - 30}${e}` : z)); }, says = /page itself says/;
    first('G3-219', 1, bar(3), says); first('G3-216', 3, bar(3), says); first('G3-228', 2, bar(1), says); first('G3-227', 1, (h) => [1, 2, 3, 4, 5].reduce((t, k) => bar(k)(t), h), says); first('G3-725', 3, bar(3), says);
    first('G3-709', 2, (h) => h.replace(/<path d="M[\d.]+,30 V70"[^>]*>/, ''), says); first('G3-864', 1, (h) => h.replace(/<rect x="46" y="([\d.]+)"/, (z, y) => `<rect x="46" y="${+y + 19}"`), says);
    first('G3-432', 2, (h) => h.replace(/mot (nord|sør)/, (z, x) => 'mot ' + (x === 'nord' ? 'sør' : 'nord')), says); first('G3-902', 2, (h) => h.replace(/data-c3-right="1"/, 'data-c3-right="0"'), /marks and the boxes/); first('G3-904', 1, part('pick', (h) => h.replace('data-c3-right="1"', 'data-c3-right="0"')), /marks and the boxes/);
    first('G3-232', 1, (h) => { const L = [...h.matchAll(/>([A-E])<\/text>/g)]; return h.replace(L[0][0], '>\u0002</text>').replace(L[1][0], L[0][0]).replace('>\u0002</text>', L[1][0]); }, says); first('G3-234', 1, (h) => { const g = [...h.matchAll(/translate\([\d.]+,19\)"><path d="([^"]+)"/g)]; const o = g.find((x) => x[1] !== g[0][1]); return h.replace(g[0][0], g[0][0].replace(g[0][1], o[1])); }, says);
    first('G3-071', 3, (h) => h.replace(/data-c3-key="Nordland"|data-c3-key="Rogaland, Telemark"/, 'data-c3-key="Troms"'), says); first('G3-585', 3, (h) => h.replace(/>nei</, '>ja<'), says);
    const z = IDS.includes('G3-083') ? 'G3-083' : IDS.find((x) => clean[x + '|1'] && clean[x + '|1'].bodyHtml.includes('data-w1-part="tf"')) || IDS[0], ask = IDS.map((x) => [x, [1, 2, 3].find((l) => clean[x + '|' + l] && [...clean[x + '|' + l].bodyHtml.matchAll(/data-c3-item="[^"]*" data-c3-key/g)].length && /data-w1-part="ask"/.test(clean[x + '|' + l].bodyHtml))]).find((x) => x[1]), kr = IDS.find((x) => KRLE.has(x)), ord = IDS.map((x) => [x, [1, 2, 3].find((l) => clean[x + '|' + l] && ['order', 'steps', 'letters'].some((k) => NUM(clean[x + '|' + l].bodyHtml, k)))]).find((x) => x[1] && !tallOrd[x[0]]);
    if (ask) { first(ask[0], ask[1], part('ask', (h) => h.replace(/data-c3-opt="([^"]+)" data-c3-right="0"/, 'data-c3-opt="å telle til tusen" data-c3-right="0"')), /nobody has read/); first(ask[0], ask[1], part('ask', (h) => { const o = [...h.matchAll(/data-c3-opt="([^"]+)"/g)].map((m) => m[1]); return h.replace(`data-c3-opt="${o[1]}"`, `data-c3-opt="${o[0]}"`); }), /an answer twice/); }
    if (kr) first(kr, 1, plus('Vi tror at'), /we believe/); first(z, 1, null, /a word twice/, (e) => e.replace(/(>Slik gjør dere<\/div><div[^>]*>)/, '$1Barna barna løper. '));
    for (const [t, re] of [['en undefined ting', /hole/], ['ord , mer', /hole/], ['\u{1F600}', /emoji/], ['www.skole.no', /web address/], ['Jag är inte', /Swedish/], ['Hvad gør vi', /Swedish/], ['ikkje', /Swedish/], ['Samene bor i lavvo.', /Sami/], ['en pung', /taken out/], ['handa mi', /taken out/], ['Siddharta', /taken out/], ['ei jente', /taken out/], ['fem voksne du stoler på', /taken out/], ['sigøynere', /taken out/], ['bevegelse til varme. Kr.oppen', /taken out/]]) first(z, 1, plus(t), re);
    first(z, 1, null, /not whole/, (e) => e.replace(/(>Slik gjør dere<\/div><div[^>]*>)[^<]*</, '$1<')); first(z, 1, null, /no key|does not name/, key((e) => e.replace(/>[^<]+</, '><'))); first(z, 1, null, /two marks/, key((e) => e.replace(/1\. /, '1. slutt., '))); first(z, 1, null, /says a word twice/, key((e) => e.replace(/>[^<]+</, '>1. naust – naust: hus til båten<'))); first(z, 1, null, /order of the numbers/, key((e) => e.replace(/>[^<]+</, '>1 a · 10 b · 2 c · 3 d<')));
    if (ask) first(ask[0], ask[1], null, /does not name/, key((e) => e.replace(/>[^<]+</, '>1. 2<')));
    if (ord) { first(ord[0], ord[1], null, /key does not name number/, key((e) => e.replace(/([ >·])(\d) (?=\S)/g, '$1'))); first(ord[0], ord[1], part(['order', 'steps', 'letters'].find((k) => NUM(clean[ord.join('|')].bodyHtml, k)), (h) => { let i = 0; return h.replace(/data-c3-key="\d"/g, () => `data-c3-key="${++i}"`); }), /already stand|out of order/); }
    /* the rules of the reviews of December 2026 on made-up pages: a statement that answers, a chart that is not there or not used, a word and a form that give away */
    { const cheerio = require('cheerio'), mk = (items, heads, big = {}) => { const $ = cheerio.load('<div id="c">' + heads.map((h) => `<div data-w1-part="x"><div class="l2-head">${h}</div></div>`).join('') + '</div>'); return { $, id: 'X', items, big, parts: [] }; }, i = (kind, part0, t, k, o = []) => ({ kind, part: part0, h: '', t, key: k, opts: [{ w: k, right: true }, ...o.map((w) => ({ w, right: false }))] }), has = (p, re) => TE.rules(p, '').some((x) => re.test(x));
      poisons += 5; ok(has(mk([i('tf', 0, 'Månen lyser fordi sola skinner på den.', 'sant', ['usant']), i('ask', 1, 'Hvorfor lyser månen?', 'sola skinner på den', ['den brenner', 'det er lamper der'])], ['Kryss av.', 'Svar.']), /a true statement answers/) && !has(mk([i('tf', 0, 'Månen er rund.', 'sant', ['usant']), i('ask', 1, 'Hvorfor lyser månen?', 'sola skinner på den', ['den brenner', 'det er lamper der'])], ['Kryss av.', 'Svar.']), /answers another/), 'poison: a true statement that answers another task is not found');
      ok(has(mk([], ['Les diagrammet.']), /a chart is named/) && has(mk([], ['Regn ut.'], { staaf: '<svg></svg>' }), /printed and not used/) && !has(mk([], ['Les diagrammet.'], { staaf: '<svg></svg>' }), /chart/), 'poison: a chart that is named and not printed is not found'); ok(has(mk([], ['Se på kartet.']), /a map is named/), 'poison: a map that is named and not printed is not found');
      ok(has(mk([i('match', 0, 'en saks til papir', 'klippe papir'), i('match', 0, 'en hammer', 'slå inn spiker'), i('match', 0, 'en kniv', 'skjære brød')], ['Trekk en strek.']), /a word gives the partner away/), 'poison: a word that gives the partner away is not found'); ok(has(mk([i('match', 0, 'saks', 'å klippe'), i('match', 0, 'hammer', 'skjærer brød'), i('match', 0, 'kniv', 'banker spiker')], ['Trekk en strek.']), /form of the verb/), 'poison: a form of the verb that gives the partner away is not found');
      poisons += 3; ok(has(mk([i('match', 0, 'fiskestang', 'fanger fisk'), i('match', 0, 'sag', 'deler tre')], ['Trekk en strek.']), /a part of a long word|a word gives/) && has(mk([i('match', 0, 'mursteinen', 'holder en mur'), i('match', 0, 'saga', 'deler plank')], ['Trekk en strek.']), /a part of a long word/), 'poison: a part of a long word that gives the partner away is not found');
      const srt = (n) => ({ ...mk([0, 1, 2].map((k) => ({ ...i('sort', 0, 'ting ' + k, 'a', ['b']), pic: k < n ? 'x' + k : '' })), ['Kryss av.']), parts: [{ kind: 'sort', h: 'Kryss av.' }] }); ok(has(srt(2), /a picture in 2 of 3 rows/) && !has(srt(3), /a picture in/) && !has(srt(0), /a picture in/), 'poison: a list with pictures in some rows is not found'); }
    { const it = (t, key, W, x = {}) => ({ kind: 'ask', part: 0, t, h: 'x', key, opts: [{ w: key, right: true }, ...W.map((w) => ({ w, right: false }))], ...x }), P = (...items) => ({ id: 'X', items });
      poisons += 5; ok(TE.longest(it('Hva?', 'en veldig lang og full forklaring', ['kort', 'nei'])) && !TE.longest(it('Hva?', 'kort', ['lengre svar', 'nei'])) && forLang([true, true, true, false]) && !forLang([true, true, false, false]), 'poison: a type with the longest right option is not found');
      ok(TE.tells(P(it('Barna får aldri tid til å leke. Hvilken rettighet?', 'å leke', ['å hvile', 'å lære']))).length === 1 && !TE.tells(P(it('Ballen ligger urørt. Hvilken rettighet?', 'å leke', ['å hvile', 'å lære']))).length, 'poison: an answer in its own item is not found');
      ok(TE.tells(P(it('Hvor mange lys brenner fjerde søndag?', 'fire', ['ett', 'åtte']), it('Adventskransen har fire lys, ett nytt hver søndag.', 'sant', ['usant'], { kind: 'tf', part: 1 }))).length === 1, 'poison: a task that answers another is not found');
      const gml = new Set(TE.lukket(P(it('Hva er fred?', 'a', ['b', 'c']), it('Hva er krig?', 'a', ['b', 'c'])))), n3 = (p) => { const [a, b] = TE.nyTre(p, gml); return 2 * a >= b; }; ok(!n3(P(it('Hva er fred?', 'a', ['b', 'c']))) && n3(P(it('Hva er fred?', 'a', ['b', 'c']), it('Hvorfor?', 'a', ['b', 'c']))), 'poison: a level 3 that repeats level 2 is not found'); }
    { const cheerio = require('cheerio'), C = (kind, part0, t, key) => ({ kind, part: part0, t, h: '', key, opts: [] }), O = (a) => ({ id: 'X', items: [C('letters', 0, 'Olav dør på Stiklestad i 1030.', '2'), a] }), F = (n, box, key, kinds = ['write']) => ({ id: 'X', parts: kinds.map((kind) => ({ kind })), T: { Fasit: '1. for eksempel: ' + key }, $: cheerio.load(`<div id="c"><div data-w1-part="text">Fortelling ${n}</div>${box ? '<div data-w1-part="rule">Ring 112.</div>' : ''}</div>`) }), five = (fn) => TE.like5([0, 1, 2, 3, 4].map(fn)).join();
      poisons += 5; ok(TE.kort(O(C('tf', 1, 'Olav døde på Stiklestad i 1030.', 'sant'))).length === 1 && !TE.kort(O(C('tf', 1, 'Nidaros er det gamle navnet på Trondheim.', 'sant'))).length, 'poison: a card that answers a statement is not found'); ok(TE.kort(O(C('ask', 1, 'Hvor døde Olav?', 'på Stiklestad'))).length === 1, 'poison: a card that answers a question is not found');
      ok(!five((i) => F(i, true, 'svar ' + i)) && /a box stands/.test(five((i) => F(i, i !== 2, 'svar ' + i))), 'poison: a box that is missing on one copy is not found'); ok(/one model answer/.test(five((i) => F(i, true, 'Begge har et ønske.'))), 'poison: one model answer for five stories is not found'); ok(/the same tasks/.test(five((i) => F(i, true, 'svar ' + i, i === 4 ? ['write', 'tf'] : ['write']))), 'poison: a copy with another task is not found'); }
    { poisons += 4; ok(ordenFeil([[['1001'], ['0110'], ['1001'], ['0110'], ['1001']]]).length > 0 && !ordenFeil([[['1001'], ['0110'], ['1000'], ['0111'], ['0011']]]).length, 'poison: two orders on five copies are not found'); ok(linje('Trekk en strek.', ['match', 'draw']).length && linje('Trekk en strek. Tegn huset. Kryss av.', ['match', 'draw']).length && !linje('Trekk en strek. Tegn huset.', ['match', 'draw']).length, 'poison: a line that forgets a part is not found'); }
  }
  console.log(`verify-no-world-3: ${pass} passed, ${fails.length} failed | ${IDS.length} types, ${pages} pages read, ${shots} rendered, ${poisons} poisons | ${Math.round((Date.now() - t0) / 1000)} s`);
  fails.slice(0, Number(opt('show', 60))).forEach((f) => console.log('  FAIL ' + f.slice(0, 420))); process.exit(fails.length ? 1 : 0);
})();
