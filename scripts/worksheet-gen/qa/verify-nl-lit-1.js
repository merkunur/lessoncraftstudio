#!/usr/bin/env node
/**
 * verify-nl-lit-1.js: the gate of Batch nl-lit-1 (Daily Teaching System, Dutch groep 3 literacy, 2026-12-22): the 13 types
 * G1-163 … G1-175 and the Dutch pages of 48 existing types (types/_shared/native/nl.lit-1.js).
 *
 *   1 registry   every type loads with its Dutch page, exercise type in the taxonomy, title <= 70 and unique in Dutch, three
 *                level instructions, description 120-170, its teaching point; every sibling and needs lesson of the list has a page
 *   2 weeks      what is taught by then is read from the list itself (frontend/content/units/lists/nl-literacy-1.json): the letters of
 *                the lessons before and the groups of letters; every word a child reads or writes alone (data-nl-read, data-nl-write)
 *                is parsed by the parser of the Dutch readers (scripts/readers/gate.nl.js) and uses only what is taught
 *   3 pages      every copy (--seeds, 400 a level): one right option, no option twice, the key = the value the gate computes itself
 *                (klanken, place of a klank, rhyme, number of words, order, facts, groups), a dictated word is never printed on the
 *                sheet, no open picture slot, a teacher page with the key; copies 1-5 differ; copies 1 and 2 share no answer order
 *   4 tells      the place of the right option over all copies, the right option the only longest one
 *   5 render     levels 1-3 x copies 1-2 through the print pipeline: lints, the type's verify, text cut off
 *   6 poisons    every check fed a broken page must fail; a clean page must pass
 *
 *   node scripts/worksheet-gen/qa/verify-nl-lit-1.js [--seeds=400] [--only=G1-163,…] [--no-render] [--render-ids=…] [--no-poison]
 */
'use strict';
const fs = require('fs'), path = require('path');
const WG = path.join(__dirname, '..'), REPO = path.join(WG, '..', '..');
const cheerio = require(require.resolve('cheerio', { paths: [WG, REPO] }));
const { makeRng, instanceSeed } = require(path.join(WG, 'lib', 'rng.js'));
const { loadType } = require(path.join(WG, 'lib', 'load-types.js'));
const { resolveStrings, withLevelInstruction } = require(path.join(WG, 'i18n', 'strings.js'));
const RG = require(path.join(REPO, 'scripts', 'readers', 'gate.nl.js')), RW = require(path.join(REPO, 'scripts', 'readers', 'words.nl.js'));
const D = (f) => require(path.join(WG, 'data', 'literacy', f));
const TX = D('nl-lit-1-teksten.js'), SP = D('nl-lit-1-spel.js');
const NATIVE = require(path.join(WG, 'types', '_shared', 'native', 'nl.lit-1.js')), NW = require(path.join(WG, 'types', '_shared', 'nl-lit-1-new.js'));
const args = process.argv.slice(2);
const opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const SEEDS = Number(opt('seeds', '400')), ONLY = (opt('only', '') || '').split(',').filter(Boolean);
const NO_RENDER = args.includes('--no-render'), NO_POISON = args.includes('--no-poison'), RENDER_IDS = opt('render-ids', '').split(',').filter(Boolean);

const NEW = { 'G1-163': ['sound-boxes', '1:sound-dictation'], 'G1-164': ['spelling-rules', '1:melk-arm-words'], 'G1-165': ['word-building', '1:sch-words'], 'G1-166': ['spelling-rules', '1:ng-and-nk'], 'G1-167': ['spelling-rules', '1:aai-ooi-oei'], 'G1-168': ['spelling-rules', '1:eer-oor-eur'], 'G1-169': ['spelling-rules', '1:eeuw-ieuw-uw'], 'G1-170': ['syllable-reading', '1:two-syllable-words-soft-e'], 'G1-171': ['spelling-rules', '1:ch-words'], 'G1-172': ['spelling-rules', '1:final-d-words'], 'G1-173': ['spelling-rules', '1:final-b-words'], 'G1-174': ['spelling-rules', '1:auw-ouw-words'], 'G1-175': ['word-building', '1:be-ge-ver-je-ig-lijk'] };
const SIB = Object.keys(NATIVE).filter((k) => NATIVE[k].build);
const ALL = [...SIB, ...Object.keys(NEW)], IDS = ALL.filter((k) => !ONLY.length || ONLY.includes(k));
let fails = 0, pass = 0; const seenMsg = new Map(); let sink = null;
const ok = (c, msg) => { if (c) { pass++; return true; } if (sink) { sink.push(msg); return false; } fails++; const k = msg.replace(/ v\d+/, ''); const n = (seenMsg.get(k) || 0) + 1; seenMsg.set(k, n); if (n === 1 && seenMsg.size <= Number(opt("show", "60"))) console.log('FAIL ' + msg); return false; };
const norm = (s) => String(s || '').replace(/[\u00ad\u2060]/g, '').replace(/\s+/g, ' ').trim();
const J = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));

/* ------------------------------------------------ 1. registry */
const types = {}; for (const id of IDS) { try { types[id] = loadType(id); } catch (e) { ok(false, `${id} does not load: ${e.message}`); } }
const G = path.join(REPO, 'frontend', 'content', 'teaching-graph');
const STR = J(path.join(WG, 'i18n', 'strings.nl.json')), ADD = J(path.join(G, 'type-additions.json')).types, PTS = new Set(J(path.join(G, 'extra-points.json')).points.map((p) => p.tp));
const TAX = fs.readFileSync(path.join(REPO, 'frontend', 'config', 'topics-taxonomy.json'), 'utf8');
const LIST = J(path.join(REPO, 'frontend', 'content', 'units', 'lists', 'nl-literacy-1.json'));
const LESSONS = LIST.units.flatMap((u) => u.points);
const idsIn = (x) => JSON.stringify(x).match(/\b(?:G1|G2|K)-\d{3}\b/g) || [];
const NEEDS = { 15: 'G1-163', 16: 'G1-164', 17: 'G1-165', 18: 'G1-166', 19: 'G1-167', 20: 'G1-168', 21: 'G1-169', 22: 'G1-170', 54: 'G1-171', 55: 'G1-172', 56: 'G1-173', 57: 'G1-174', 58: 'G1-175' };
const pageOf = (p) => { const m = /^nl-literacy-(\d+)$/.exec(p.needs || ''); return m ? NEEDS[m[1]] : idsIn(p)[0]; };
function registry() {
  const titles = new Map(); for (const [id, s] of Object.entries(STR)) { const t = norm(s.title); if (!titles.has(t)) titles.set(t, []); titles.get(t).push(id); }
  for (const id of IDS) {
    const t = types[id]; if (!t) continue; const s = STR[id]; ok(!!s, `${id}: no Dutch strings`); if (!s) continue;
    ok(s.title.length <= 70 && titles.get(norm(s.title)).length === 1, `${id}: title too long or used twice: ${s.title}`);
    ok(TAX.includes(`"${t.exerciseType}"`), `${id}: exercise type ${t.exerciseType} not in the taxonomy`);
    const lv = [1, 2, 3].map((l) => withLevelInstruction(resolveStrings(id, 'nl', t), id, l, 'nl').instruction);
    ok(new Set(lv).size === 3 && lv.every((x) => x && x.length < 110), `${id}: the three level instructions: ${lv.join(' / ')}`);
    const sk = (t.skillSentence || {}).nl; ok(sk && sk.full.length >= 120 && sk.full.length <= 170 && sk.short, `${id}: description of ${sk ? sk.full.length : 0} characters`);
    if (NEW[id]) { const [ex, tp] = NEW[id]; ok(t.exerciseType === ex && String(t.onlyLocales) === 'nl', `${id}: exercise type or languages`); ok(ADD[id] === tp && PTS.has(tp), `${id}: teaching point ${ADD[id]}`); }
  }
  if (!ONLY.length) for (const p of LESSONS) if (p.sibling || p.needs) { const id = pageOf(p); ok(id && (ALL.includes(id) || NATIVE[id] || STR[id]), `lesson ${p.tp || p.id}: no Dutch page (${id})`); }
}

/* ------------------------------------------------ 2. what is taught by then, from the list */
const LT = { 'G1-681': ['i', 'k'], 'G1-682': ['m', 'aa'], 'G1-684': ['s', 'v'], 'G1-686': ['e', 'r'], 'G1-688': ['oo', 'n'], 'G1-690': ['p', 't'], 'G1-691': ['ee', 'b'], 'G1-693': ['oe', 'a'], 'G1-694': ['d', 'z'], 'G1-695': ['ie', 'h'], 'G1-697': ['o', 'l'], 'G1-698': ['w', 'ij'], 'G1-701': ['u', 'j'], 'G1-702': ['g', 'ui'], 'G1-703': ['uu', 'f', 'ou'], 'G1-705': ['eu', 'ei', 'au'] };
const LETTERS = Object.keys(LT), STAP_OF = Object.fromEntries(LETTERS.map((id, i) => [id, i < 14 ? Math.floor(i / 2) + 1 : i === 14 ? 8 : 9]));
const GROUPS = { 'G1-165': ['sch'], 'G1-166': ['ng', 'nk'], 'G1-167': ['aai', 'ooi', 'oei'], 'G1-168': ['eer', 'oor', 'eur'], 'G1-169': ['eeuw', 'ieuw', 'uw'], 'G1-174': ['auw', 'ouw'] };
/** what a child has no lesson for yet: the ch, a d or a b at the end (you hear t and p), the pieces be- ge- ver- -je -ig -lijk */
const APART = [['G1-171', (g) => g.includes('ch'), 'ch'], ['G1-172', (g, s) => s[s.length - 1] === 't' && /^dt?$/.test(g[g.length - 1]), 'a d at the end'], ['G1-173', (g, s) => s[s.length - 1] === 'p' && g[g.length - 1] === 'b', 'a b at the end'], ['G1-174', (g) => g.includes('auw') || g.includes('ouw'), 'auw and ouw']];
/** position of a page in the list -> what is taught when the page is used (its own letters included) */
function weekOf(id, lessons = LESSONS) {
  const known = new Set(), done = new Set(); let stap = 0, at = -1; const order = lessons.map(pageOf);
  at = order.lastIndexOf(id) === -1 ? -1 : order.indexOf(id); if (at < 0) return null;
  for (let i = 0; i <= at; i++) { const p = order[i]; if (LT[p]) { LT[p].forEach((x) => known.add(x)); done.add(p); const j = LETTERS.findIndex((x) => !done.has(x)); stap = j === -1 ? 9 : j ? STAP_OF[LETTERS[j]] - 1 : 0; } if (GROUPS[p]) GROUPS[p].forEach((x) => known.add(x)); }
  const passed = (x) => order.indexOf(x) >= 0 && order.indexOf(x) <= at;
  if (passed('G1-705')) stap = order[at] === 'G1-705' ? 9 : 10;
  if (passed('G1-166')) stap = 12; const later = APART.filter(([p]) => !passed(p)); if (passed('G1-168')) stap = 13; if (passed('G1-169')) stap = 14; if (passed('G1-170')) stap = 16; if (passed('G1-175')) stap = 17;
  return { known, stap, at, later, caps: passed('G1-718'), letters: new Set([...known].join('')) };
}
const UNITS = ['sch', 'ng', 'nk', 'aai', 'ooi', 'oei', 'eer', 'oor', 'eur', 'eeuw', 'ieuw', 'uuw', 'uw', 'auw', 'ouw'];
const NAMES = new Set(RW.NAMES.concat(['Kim', 'Pip', 'Prik', 'Noes', 'Trui', 'Wit', 'Kwak', 'Nederland', 'Els', 'Omar', 'Kikker', 'Egel', 'Muis', 'Mus', 'Vlieg', 'Spin', 'Zwaan', 'Uil', 'Eend']));
const REST = { sch: 's:s', aai: 'aa:aa', ooi: 'oo:oo', oei: 'oe:oe', eer: 'ee:ee', oor: 'oo:oo', eur: 'eu:eu', eeuw: 'ee:ee', ieuw: 'ie:ie', uuw: 'uu:uu', uw: 'uu:uu', auw: 'au:ou', ouw: 'ou:ou' };
/** the lesson on compound words: from there a word of two readable pieces is readable */
const JOIN = { at: LESSONS.map(pageOf).indexOf('G1-602') };
const cache = new Map();
/** what a word asks for: the stap of the readers and the groups of letters in it */
function needOf(w0) {
  const w = w0.replace(/^[‘“„(]+|[.,!?:;’”)…]+$/g, ''); if (cache.has(w)) return cache.get(w);
  let r; if (!w || /^[\d+=·→|_-]+$/.test(w) || w === 'één') r = { stap: 0, units: [] }; else if (NAMES.has(w)) r = { stap: 0, units: [], name: true };
  else { const l = w.toLowerCase(), h = RG.heartStage.get(l) || 99, p = RG.parse(l), n = p.parse ? RG.stageOfParse(p.parse) : 99; r = h <= n ? { stap: h, units: [], heart: true } : { stap: n, units: p.parse.split(/[ |]+/).map((x) => x.split(':')[0]).filter((x) => UNITS.includes(x)), g: p.parse.split(/[ |]+/).map((x) => x.split(':')[0]), s: p.parse.split(/[ |]+/).map((x) => x.split(':')[1]) }; if (n === 99 && h === 99) r.why = p.refuse; }
  cache.set(w, r); return r;
}
/** words of the page that the class reads together first (printed in « Eerst samen lezen ») are free */
function readable(w, week, free) {
  if (free.has(w.toLowerCase().replace(/[.,!?:;…]/g, ''))) return null; if (w === 'ch' && !(week.later || []).some((x) => x[0] === 'G1-171')) return null; const n = needOf(w); if (n.stap <= 0) return null;
  if (!n.heart && n.g && week.stap >= 10) { const a = (week.later || []).find((x) => x[1](n.g, n.s)); if (a) return `${a[2]} not taught yet`; }
  if (n.units.some((u) => !week.known.has(u) && !(u === 'uuw' && week.known.has('uw')))) return `${n.units.join(', ')} not taught yet`;
  if (!n.heart && n.units.length) { const m = RG.stageOfParse(RG.parse(w.replace(/[^A-Za-zé]/g, '').toLowerCase()).parse.split(/([ |]+)/).map((x) => (UNITS.includes(x.split(':')[0]) ? REST[x.split(':')[0]] || 'n:n' : x)).join('')); if (m <= week.stap) return null; }
  if (week.at >= JOIN.at) { const l = w.toLowerCase().replace(/[^a-zé]/g, ''), s = TX.SAMEN.find((x) => x[0] === l && x[2]); if (s && !readable(s[1], week, free) && !readable(s[2], week, free)) return null; }
  if (!n.heart && week.stap < 10 && n.g && n.g.every((x) => week.known.has(x)) && n.stap <= 10) return null;
  return n.stap <= week.stap ? null : `stap ${n.stap}${n.why ? ' (' + n.why + ')' : ''}, the lesson stands at stap ${week.stap}`;
}

/* ------------------------------------------------ 3. what the gate works out itself */
const VOW = ['aa', 'ee', 'oo', 'uu', 'ie', 'oe', 'eu', 'ui', 'ei', 'ij', 'au', 'ou', 'a', 'e', 'i', 'o', 'u', 'aai', 'ooi', 'oei', 'eer', 'oor', 'eur', 'eeuw', 'ieuw', 'uw', 'auw', 'ouw'];
const EXTRA = { schrift: 'sch r i f t', zebra: 'z ee b r aa' };
const cut = (w) => { if (EXTRA[w]) return EXTRA[w].split(' '); const p = RG.parse(w).parse; return p ? p.split(/[ |]+/).filter(Boolean).map((x) => x.split(':')[0]) : null; };
/** the klanken of a word as the child hears them: ij = ei, auw = ou, a final d = t, the a of ta-fel = aa */
const hear = (w) => { if (EXTRA[w]) return EXTRA[w].split(' '); const p = RG.parse(w).parse; return p ? p.split(/[ |]+/).filter(Boolean).map((x) => x.split(':')[1]).flatMap((x) => (x === 'aai' ? ['aai'] : [x])) : null; };
const snd = (x) => ({ ij: 'ei', au: 'ou', auw: 'ou', ouw: 'ou', ch: 'g' }[x] || x);
const rhyme = (w) => { const p = cut(w); if (!p) return null; const i = p.findIndex((x) => VOW.includes(x)); return p.slice(i).map((x, j, l) => (j === l.length - 1 && x === 'd' ? 't' : j === l.length - 1 && x === 'b' ? 'p' : snd(x))).join(' '); };
const quizData = [].concat(TX.VERHAAL.flatMap((s) => s.v), TX.VLOT.flatMap((s) => s.v), TX.WEETJES.flatMap((s) => s.v), TX.VERHAALWEET.flatMap((s) => s.q.concat(s.qv)), NW.TEKST.flatMap((s) => s.q));
const proof = [].concat(...['VERHAAL', 'WEETJES'].map((k) => TX[k].flatMap((s) => s.v.map((q) => ({ q: q[0], n: q[4], z: s.z })))));
const SPEL = Object.assign({}, ...Object.values(SP).flatMap((o) => Object.entries(o).map(([g, ws]) => Object.fromEntries(Object.entries(ws).map(([w, x]) => [w, { ...x, group: g }])))));
const ZELFDE = (w) => [w, ...D('nl-lit-1-letters.js').ZELFDE.filter((l) => l.includes(w)).flat()];
const RISE = ['romp', 'stok', 'staart'], SHAPE = { b: 'stok', d: 'stok', f: 'stok', h: 'stok', k: 'stok', l: 'stok', t: 'stok', g: 'staart', j: 'staart', p: 'staart', q: 'staart', y: 'staart' };
const POS = ['vooraan', 'midden', 'achteraan'];
function keyCheck(where, id, calc, key, o, $it, $) {
  const [k, ...r] = calc.split(':'), a = r[0], rest = r.join(':'), bad = (m) => ok(false, `${where}: ${k} « ${rest} » key « ${key} »: ${m}`);
  const is = (want) => (want === null || want === undefined ? null : want === key ? pass++ : bad(`the gate finds ${want}`));
  const others = o.filter((x) => x !== key), bits = (f) => is(o.map((x) => (f(x) ? 1 : 0)).join(''));
  if (k === 'klank' || k === 'begin' || k === 'eind' || k === 'groep') {
    if (id === 'G1-731') return is(SHAPE[a] || 'romp');
    if (SPEL[a] && k === 'groep') return is(SPEL[a].group); const p = cut(a); if (!p) return; const h = hear(a), con = k === 'klank' && !VOW.includes(key);
    if (k === 'begin') { is(p[0]); return; } if (k === 'eind') { is(p.slice(-2).join('')); return; }
    if (con) { ok(p[0] === key, `${where}: ${a} does not begin with ${key}; no ${key} in ${a}`); return; }
    ok(h.includes(snd(key)), `${where}: no ${key} in ${a}`); others.forEach((x) => ok(!h.includes(snd(x)), `${where}: ${x} is heard in ${a} too`));
  } else if (k === 'plaats') { const p = cut(a); if (p) { const at = p.map(snd).indexOf(snd(r[1])); is(at === 0 ? 'vooraan' : at === p.length - 1 ? 'achteraan' : 'midden'); } }
  else if (k === 'doe' && r.length === 2) { const D3 = { dier: 'haas uil kat hond eend koe muis vos', kleren: 'muts sjaal jas trui sok broek rok', eten: 'kaas peer taart soep worst appel' }[a].split(' '), l = r[1].split(','); is(`rondje om ${l.filter((x) => D3.includes(x)).join(', ')}; kruis op ${l[4]}`); if (a === 'eten') l.forEach((x) => ok(!['haas', 'eend', 'koe', 'kip', 'vis'].includes(x), `${where}: you can eat ${x} too`)); }
  else if (k === 'plek') { const h = (hear(a) || []).map(snd), at = Number(r[1]); is(POS[at]); ok(h.length === 3 && h.filter((x) => x === h[at]).length === 1, `${where}: ${h[at]} stands more than once in ${a}`); }
  else if (k === 'stukje') { const n = [...key].filter((c) => c === '1').length, hit = o[[...key].indexOf('1')]; ok(n === 1 && o.join('') === a, `${where}: pieces of ${a}: ${o.join('-')}`); ok(id === 'G1-171' ? hit === 'ch' : id === 'G1-172' || id === 'G1-173' ? hit === a.slice(-1) && key.endsWith('1') : id === 'G1-174' ? /^(auw|ouw)$/.test(hit) : /^(be|ge|ver)$/.test(hit) ? a.startsWith(hit) : /^(je|ig|lijk)$/.test(hit) && a.endsWith(hit), `${where}: the asked piece of ${a}: ${hit}`); }
  else if (k === 'plaat') { is(a); others.forEach((x) => ok(!ZELFDE(a).includes(x), `${where}: the picture ${x} fits « ${a} » too`)); }
  else if (k === 'zelfde') { const p = cut(r[1]), at = (w) => { const q = cut(w); if (!q) return null; if (a === 'first') return snd(q[0]); if (a === 'last') return /^[db]$/.test(q[q.length - 1]) ? { d: 't', b: 'p' }[q[q.length - 1]] : snd(q[q.length - 1]); return q.filter((x) => VOW.includes(x)).map(snd)[0]; }; if (p) { ok(at(key) === at(r[1]), `${where}: ${key} and ${r[1]} do not share the ${a} klank`); others.forEach((x) => ok(at(x) === null || at(x) !== at(r[1]), `${where}: ${x} fits ${r[1]} too`)); } }
  else if (k === 'zoek') bits((x) => x === a); else if (k === 'flits') bits((x) => x === a); else if (k === 'sch') bits((x) => /^sch/.test(x)); else if (k === 'streep') { const m = o.map((x, i) => (x === 'u' && i === o.length - 2 ? 1 : 0)); is(m.join('')); ok(o.filter((x, i) => !m[i]).join('') === a, `${where}: letters of ${a}: ${o.join('')}`); }
  else if (k === 'woord') bits((x) => x.length > 1 && !(cut(x) && cut(x).length === 1)); else if (k === 'hoor') { const s = o.map((x) => { const p = hear(x); return p ? p.includes(snd(a)) : null; }); [...key].forEach((c, i) => ok(s[i] === null || s[i] === (c === '1'), `${where}: ${a} in ${o[i]}: key ${c}`)); }
  else if (k === 'klanken' || k === 'dictee' || k === 'prent' || k === 'spel' || k === 'maakzin') { is(a === undefined ? null : k === 'maakzin' ? rest : a); if (k === 'klanken' || k === 'dictee') { const p = cut(a), n = $it.find('[data-nl-box]').length; if (p) ok(n === p.length, `${where}: ${a} has ${p.length} klanken, ${n} boxes`); } if (k === 'spel' && SPEL[a]) others.forEach((x) => { ok(!SPEL[a].c || SPEL[a].f.includes(x), `${where}: ${x} was not chosen by hand as a wrong word for « ${SPEL[a].c} »`); ok(!(SPEL[a].ook || []).includes(x), `${where}: ${x} fits the picture or the sentence of ${a} too`); }); if (k === 'klanken' && PR[a] && PR[a].x && /^c3-nl1-letters$/.test($it.closest('[data-dk]').attr('data-dk')) && $it.closest('.l2-card').find('img,svg').length) ok($it.find('[data-nl-given]').length, `${where}: ${a}: a child may use another word for this picture, and no letter is printed`); if (k === 'klanken' && ['G1-495', 'G1-699', 'G1-591', 'K-664'].includes(id)) ok(!PR[a] || !PR[a].x, `${where}: ${a}: a child may use another word for this picture`); if (k === 'spel') others.forEach((x) => ok(!cut(x) || !cut(a) || cut(x).map(snd).join() !== cut(a).map(snd).join(), `${where}: ${x} sounds like ${a}`)); }
  else if (k === 'soort') { if (id === 'G1-685') { is(/ /.test(a) ? 'zin' : a.length === 1 ? 'letter' : 'woord'); ok(a.length > 1 || !/[^a-z]/.test(a), `${where}: ${a}`); } else { const g = Object.values(TX.SOORT).filter((x) => x.m.includes(a)).map((x) => x.n); ok(g.includes(key) && others.every((x) => !g.includes(x)), `${where}: ${a} belongs to ${g.join(', ')}`); } }
  else if (k === 'soortweg') { const m = TX.SOORT[a].m; ok(!m.includes(key) && others.every((x) => m.includes(x)), `${where}: ${key} is a ${a}, or another one is not`); }
  else if (k === 'woorden') is(String(rest.trim().split(/\s+/).length)); else if (k === 'knip') ok(key.replace(/ \| /g, ' ') === rest, `${where}: words of « ${rest} »: ${key}`); else if (k === 'ruimte') ok(/ /.test(key) && others.every((x) => x !== key && x.replace(/ /g, '') === key.replace(/ /g, '')), `${where}: spaces: ${o.join(' / ')}`);
  else if (k === 'rijm') { const R0 = rhyme(a); if (R0) { ok(rhyme(key) === null || rhyme(key) === R0, `${where}: ${key} does not rhyme with ${a}`); others.forEach((x) => ok(rhyme(x) !== R0, `${where}: ${x} rhymes with ${a} too`)); } }
  else if (k === 'verander' || k === 'maak' || k === 'nieuw') { const p = cut(a), q = cut(k === 'nieuw' ? key : r[1]); if (p && q) { const d = Math.max(p.length, q.length) - p.filter((x, i) => x === q[i]).length; ok(p.length === q.length && d === 1, `${where}: ${a} to ${q.join('')} changes ${d} klanken`); if (k === 'verander') is(POS[p.findIndex((x, i) => x !== q[i]) === 0 ? 0 : p.findIndex((x, i) => x !== q[i]) === p.length - 1 ? 2 : 1]); if (k === 'maak') { is(r[1]); const o0 = p[p.findIndex((x, i) => x !== q[i])]; ok(p.filter((x) => x === o0).length === 1, `${where}: ${o0} stands twice in ${a}: two answers`); } if (k === 'nieuw') others.forEach((x) => { const y = cut(x); ok(!y || y.length !== p.length || y.filter((c, i) => c !== p[i]).length !== 1, `${where}: ${x} is one klank from ${a} too`); }); } }
  else if (k === 'som') is(rest.replace('+', '')); else if (k === 'deel') { is(null); ok(key.replace('-', '') === a, `${where}: ${key}`); } else if (k === 'boog') { ok(key.replace(/-/g, '') === a && key.split('-').length === cut(a).filter((x) => VOW.includes(x) || /^(ge|be|ver)$/.test(x)).length, `${where}: lettergrepen of ${a}: ${key}`); } else if (k === 'zachte') { const l = [...key]; ok(l.length === 2 && l[1] === '1' && /e[rlnm]$/.test(a), `${where}: soft e of ${a}: ${key}`); }
  else if (k === 'zin') { if (/^\d+$/.test(a)) { const q = norm($it.closest('.l2-card').find('.nl-t').not('[style*="14px"]').first().text()), p = proof.find((x) => x.q === q); ok(p && String(p.n) === key, `${where}: « ${q} » stands in sentence ${p && p.n}, key ${key}`); } else is(a); }
  else if (['verhaal', 'weetjes', 'vlot', 'tekst'].includes(k)) { const q = norm($it.closest('.l2-card').find('.nl-t').filter((i, e) => /\?$/.test(norm($(e).text()))).first().text()), m = quizData.filter((x) => x[0] === q && x[1] === key); ok(m.some((y) => others.every((x) => y.slice(2, 4).includes(x))), `${where}: « ${q} » key ${key}`); if (m[0] && m[0][4]) { const on = norm($('[data-nl-text]').text()), all = [].concat(TX.VERHAAL, TX.VLOT, TX.WEETJES, NW.TEKST); ok(m.some((y) => { const src = all.find((s) => s.z && (s.v || s.q || []).includes(y)), line = src && src.z[y[4] - 1]; return line && on.includes(norm(line)); }), `${where}: the line that answers « ${q} » is not on the sheet`); } }
  else if (k === 'klopt') { const z = TX.WEETJES.some((s) => s.z.includes(rest)), f = TX.WEETJES.some((s) => s.f.some((y) => y[0] === rest)); is(z ? 'ja' : f ? 'nee' : 'unknown'); } else if (k === 'echt') is(TX.ECHT.some((s) => s.z.includes(rest)) ? 'ja' : TX.ECHT.some((s) => s.n.includes(rest)) ? 'nee' : 'unknown');
  else if (k === 'mening') is(/^omdat /.test(rest) ? 'reden' : /^Ik vind /.test(rest) ? 'mening' : 'unknown'); else if (k === 'reden') { const m = TX.VIND.find((x) => x[1] === key); ok(m && others.every((x) => x === m[2]) && norm($it.closest('.l2-card').text()).includes(m[0]), `${where}: reason ${key}`); }
  else if (k === 'soorttekst') is(a === 'v' ? 'verhaal' : 'weetjes'); else if (k === 'soortzin') is(TX.VERHAALWEET.some((s) => s.v.includes(rest)) ? 'verhaal' : TX.VERHAALWEET.some((s) => s.w.includes(rest)) ? 'weetjes' : 'unknown');
  else if (k === 'kenmerk') { const m = TX.KENMERK.find((x) => x[0] === a); is(m[3]); others.forEach((x) => ok([m[4], m[5]].includes(x), `${where}: ${x}`)); } else if (k === 'volgorde') { const L = [].concat(TX.STAPPEN.map((s) => s.z), TX.WIEWAAR.map((s) => s.e), TX.ECHT.map((s) => s.z)).find((z) => z.includes(rest)); is(L ? String(L.indexOf(rest) + 1) : 'unknown'); }
  else if (k === 'daarna') { const S = TX.STAPPEN.find((s) => s.z.includes(key)); ok(S && S.z.indexOf(key) === Number(a) + 1, `${where}: next step ${key}`); } else if (k === 'nodig') { const S = TX.STAPPEN.find((s) => o.includes(s.wk)); if (S) { bits((x) => S.k.includes(x)); ok(norm($it.closest('.nl-sec').text()).includes(S.doel), `${where}: the question does not say what for`); } } else if (k === 'kaart') is(TX.KAART[a][r[1]]);
  else if (k === 'past') { const m = TX.PLAAT.find((x) => x.p.join('+') === a); is(m.z); others.forEach((x) => ok(x === m.x, `${where}: ${x}`)); } else if (k === 'zinprent') { ok(ZELFDE(key).some((x) => new RegExp(`(^|[^a-z])${x}([^a-z]|$)`).test(rest)), `${where}: ${key} is not in the sentence`); others.forEach((x) => ok(!new RegExp(`(^|[^a-z])${x}([^a-z]|$)`).test(rest), `${where}: ${x} is in the sentence too`)); }
  else if (k === 'anders') { const w = rest.split(':')[1] || rest, p = cut(a), q = cut(w); if (p && q && p.length === q.length) is(q.map((x, i) => (x !== p[i] ? 1 : 0)).join('')); } else if (k === 'duur') is((cut(a) || []).some((x) => ['aa', 'ee', 'oo', 'uu'].includes(x)) ? 'lang' : 'kort'); else if (k === 'klinker') is((cut(a) || []).find((x) => /^(a|e|o|aa|ee|oo)$/.test(x))); else if (k === 'verwijs') is(/^(Rik|Daan)$/.test(a) ? 'Hij' : 'Ze'); else if (k === 'hoofdletter') { ok(/^[A-Z].*\.$/.test(key) && others.every((x) => !/^[A-Z].*\.$/.test(x)), `${where}: ${o.join(' / ')}`); }
}
const PR = D('nl-lit-1-prent.js');
/** wrong pictures for wie, waar, wanneer; a flash word that fits; a word of « Kies uit » that fits another sentence */
function oneAnswer(where, id, $) {
  $('[data-nl-calc^="vraagwoord:"]').each((i, e) => { const w = $(e).attr('data-nl-calc').split(':')[1], ok3 = { wie: 'juf', waar: 'huis', wanneer: 'klok' }; ok(ok3[w] === $(e).attr('data-c3-key'), `${where}: « ${w} » fits more than one picture`); });
  const F = require(path.join(WG, 'types', '_shared', 'native', '_nl-lit-1-pages-b.js')).FZIN, box = {};
  $('[data-nl-calc^="flitszin:"]').each((i, e) => { const z = F.find((x) => 'flitszin:' + x[0] === $(e).attr('data-nl-calc') && x[1] === $(e).attr('data-c3-key')); if (!ok(!!z, `${where}: no such sentence`)) return; const o = $(e).find('[data-c3-opt]').map((j, x) => $(x).attr('data-c3-opt')).get(); if (o.length) o.filter((x) => x !== z[1]).forEach((x) => ok(!z[4].includes(x), `${where}: ${x} fits « ${z[0]} … ${z[2]} » too`)); else (box.l = box.l || []).push(z); });
  (box.l || []).forEach((a) => box.l.forEach((b) => a !== b && ok(!a[4].includes(b[1]) && a[1] !== b[1], `${where}: ${b[1]} fits « ${a[0]} … ${a[2]} » too`)));
  const Z = $('[data-nl-calc^="zin:"]').map((i, e) => $(e).attr('data-nl-calc').slice(4)).get().filter((w) => SPEL[w] && SPEL[w].c);
  Z.forEach((a) => Z.forEach((b) => a !== b && ok(!SPEL[a].ook.includes(b), `${where}: ${b} fits « ${SPEL[a].c} » too`)));
  $('[data-nl-sort]').each((i, e) => { const [c, l] = $(e).attr('data-nl-sort').split(':'); l.split(',').forEach((w) => ok(w.endsWith(c) && !w.endsWith('dt'), `${where}: ${w} does not end in ${c}`)); });
  if (/^c3-nl1-letters$/.test($('[data-dk]').attr('data-dk'))) $('[data-nl-calc^="zinprent:"]').each((i, e) => { if (/dak/.test($(e).attr('data-nl-calc'))) ok(!$(e).find('[data-c3-opt="huis"]').length, `${where}: a house fits a roof too`); });
}
/** the ear cannot choose between ei and ij, au and ou: no such word is dictated once both are taught */
function byEar(where, id, x, week) {
  if (!week || id === 'G1-163' || !week.known.has('ei')) return; const m = /(?:Dictee|Voorlezen|Zeg het woord één keer)(?! \()\s*(.*?)(?:Antwoorden|De woorden|Let op|Tip|$)/.exec(x); if (!m) return;
  for (const w of m[1].replace(/(rondje|vierkant|driehoek|ster|ruit|maan|druppel|pijl|hart|plus):/g, ' ').split(/[^a-zé]+/).filter((q) => q.length > 2)) { const g = (needOf(w).g || []); ok(!g.some((q) => ['ei', 'ij', 'au', 'ou', 'auw', 'ouw'].includes(q)), `${where}: « ${w} » is dictated: the ear cannot choose its letters`); }
}
const FORBID = /(^|[^a-z])(piet|zwarte|allochtoon|allochtone|neger|dik kind|undefined|nan)(?![a-z])/i;
function checkPage(id, lv, v, html, extra, T) {
  const where = `${id} L${lv} v${v}`, $ = cheerio.load(html, null, false), root = $('[data-dk]').first(); ok(root.length && /^c3-nl1-/.test(root.attr('data-dk')), `${where}: no Dutch page root`);
  ok(!$('[data-s1-slot]').length, `${where}: an open picture slot`);
  const vis = $.root().clone(); vis.find('style').remove(); vis.find('*').append(' '); const face = norm(vis.text());
  ok(!/undefined|NaN|\[object|\{[A-Z]+\}/.test(face), `${where}: broken text`); ok(!FORBID.test(face), `${where}: forbidden word`);
  const week = weekOf(id), free = new Set($('[data-nl-together]').map((i, e) => $(e).attr('data-nl-together').toLowerCase().split(/\s+/)).get());
  if (week) {
    $('[data-nl-read]').each((i, e) => { const c = $(e).clone(); c.find('[data-nl-read]').remove(); const s = c.text(); if ((id === 'G1-903' && !/\s/.test(s.trim()) && s.trim().length > 8)) return; for (const w of s.replace(/_+/g, ' ').split(/\s+/)) { if (!w || /^[a-z]$/i.test(w) || /^[·–]$/.test(w)) continue; const m = readable(w, week, free); ok(!m, `${where}: « ${w} » is not readable: ${m}`); if (!week.caps) ok(!/^[A-Z]/.test(w), `${where}: a capital before its lesson: ${w}`); } });
    if (week.stap < 10) $('[data-nl-lane],[data-nl-write]').each((i, e) => { const s = $(e).attr('data-nl-lane') || $(e).attr('data-nl-write'), g = $(e).find('[data-nl-given]').length; if (g) return; const no = [...s.replace(/[^a-z]/g, '')].filter((c) => !week.letters.has(c)); ok(!no.length, `${where}: the child writes ${no.join(' ')} in « ${s} »: letter not taught yet`); });
    $('[data-nl-write]').each((i, e) => { const boxes = $(e).find('[data-nl-box]'); if (boxes.filter('[data-nl-given]').length) { const p = cut($(e).attr('data-nl-write')); if (p) boxes.each((j, b) => ok($(b).attr('data-nl-given') || week.known.has(p[j]) || week.stap >= 10, `${where}: the child writes ${p[j]} in ${p.join('')}: not taught yet`)); return; } for (const w of $(e).attr('data-nl-write').split(/\s+/)) { if (!w || /^[a-z]$/i.test(w)) continue; const m = readable(w, week, free); ok(!m, `${where}: the child writes « ${w} »: ${m}`); } });
  }
  const items = $('[data-c3-item]'), keys = [], sig = new Set(), order = [];
  items.each((i, it) => {
    const $it = $(it), key = $it.attr('data-c3-key'), calc = $it.attr('data-nl-calc') || ''; keys.push(calc + '=' + key);
    const o = $it.find('[data-c3-opt]').map((j, x) => $(x).attr('data-c3-opt')).get(), right = $it.find('[data-c3-right="1"]');
    ok(key !== undefined && key !== '', `${where}: an item without a key (${calc})`);
    if (o.length && !$it.attr('data-c3-multi')) {
      ok(right.length === 1, `${where}: ${right.length} right options (${calc})`); ok(new Set(o).size === o.length, `${where}: an option twice: ${o.join(' | ')}`); ok(right.attr('data-c3-opt') === key, `${where}: the key ${key} is not the right option`);
      if (o.length > 1) { order.push(o.indexOf(key)); if (T) { const f = `${id}|${lv}|${calc.split(':')[0]}|${o.length}`, p = (T.pos[f] = T.pos[f] || Array(o.length).fill(0)); p[o.indexOf(key)]++; const L = o.map((x) => x.length), kl = key.length, q = (T.len[f] = T.len[f] || [0, 0]); if (calc.startsWith('vertel') || calc.startsWith('soortweg')) return; q[1]++; if (L.filter((x) => x >= kl).length === 1) q[0]++; } }
      const s = calc + '|' + o.slice().sort().join('|') + '|' + norm($it.parent().text()) + ($it.parent().find('img').attr('src') || '').slice(-80); ok(calc === '' || !sig.has(s) || /^(luister|snap|houding|vertel)$/.test(calc), `${where}: the same item twice (${calc} ${key})`); sig.add(s);
    } else if ($it.attr('data-c3-multi')) { ok(right.length >= 1 && right.length < o.length, `${where}: ${right.length} of ${o.length} right (${calc})`); order.push('m' + key); }
    if (calc) keyCheck(where, id, calc, key, o, $it, $);
  });
  const xt = (extra || []).map((p) => p.bodyHtml).join('\n'), x = norm(cheerio.load(xt, null, false).root().text()); ok(x.length > 80, `${where}: no teacher page`);
  const nb = /eerst samen\.([\s\S]*?)<\/(?:p|div)>/.exec(xt); if (nb) [...nb[1].matchAll(/Opdracht (\d+): ?([^<\n]*)/g)].forEach(([, q, l]) => { const sec = $('.nl-sec').eq(q - 1), src = sec.html(), PRENT = D('nl-lit-1-prent.js').P || D('nl-lit-1-prent.js'); const ws = l.split(', ').map((s) => s.trim()).filter(Boolean); ok(ws.length, `${where}: exercise ${q} has no picture names on the teacher page`); ws.forEach((w) => { if (PRENT[w] && PRENT[w].p && !PRENT[w].p.includes(':')) ok(src.includes('/' + PRENT[w].p.split('/').pop()), `${where}: the teacher page names ${w} at exercise ${q}, where it is not`); }); }); if (items.length) ok(/Antwoorden/.test(x), `${where}: teacher page without the key`);
  ok(!/undefined|NaN|\[object|\{[A-Z]+\}/.test(x), `${where}: broken text on the teacher page`); ok(!FORBID.test(x), `${where}: forbidden word on the teacher page`);
  oneAnswer(where, id, $); byEar(where, id, x, week);
  ok(!/(^|[^a-z])bom([^a-z]|$)/.test(face + ' ' + x), `${where}: the word bom`);
  const dict = /(?:Dictee|laat het schrijven)\s*((?:1\.\s).*?)(?:Antwoorden|Zeg de zin|De woorden van)/.exec(x); if (dict && id !== 'G1-681') for (const m of dict[1].matchAll(/\d+\. ([a-zé]+)/g)) ok(!face.toLowerCase().split(/[^a-zé]+/).includes(m[1]), `${where}: ${m[1]} is dictated and printed`);
  return { keys, order };
}
const build = (id, lv, v) => types[id].build({ theme: null, difficulty: lv, locale: 'nl', unit: null }, { rng: makeRng(instanceSeed({ typeId: id, theme: null, difficulty: lv, seedEpoch: 1, variant: v, unit: null })), variant: v, seedVariant: ((v - 1) % 5) + 1 === v ? v : v });
/** closed lists printed in one order (ja nee, vooraan midden achteraan …): the place says nothing the word does not */
const FIXED = /\|(regel|soort|groep|plaats|plek|verander|klopt|echt|mening|soorttekst|soortzin|vergeten|mist|snap|duur|klinker|wie)\|/;
function tells(T) {
  for (const [f, p] of Object.entries(T.pos)) { const s = p.reduce((a, b) => a + b, 0); if (s < 200) continue; const m = Math.max(...p) / s, fair = 1 / p.length; if (!FIXED.test(f)) ok(m < fair + 0.13, `tell of place: ${f}: ${p.join(' ')}`); }
  for (const [f, [a, n]] of Object.entries(T.len)) { const k = Number(f.split('|')[3]) || 3; if (n >= 200 && !FIXED.test(f)) ok(a / n < (k === 2 ? 0.72 : 0.62), `the right option is the only longest one in ${Math.round((a / n) * 100)} % (${f})`); }
}

(async () => {
  registry(); console.log(`registry: ${IDS.length} types, ${fails} faults`);
  for (const id of IDS) ok(weekOf(id), `${id}: not in the list of lessons`);
  const T = { pos: {}, len: {} }; let built = 0;
  for (const id of IDS) if (types[id]) for (const lv of [1, 2, 3]) {
    const copies = new Set(), ord = [];
    for (let v = 1; v <= SEEDS; v++) { let r; try { r = build(id, lv, v); } catch (e) { ok(false, `${id} L${lv} v${v}: ${e.message}`); continue; } built++; const c = checkPage(id, lv, v, r.bodyHtml, r.extraPages, T); if (v <= 5) copies.add(norm(cheerio.load(r.bodyHtml).root().text()) + c.keys.join('') + r.bodyHtml.replace(/<style>[^]*?<\/style>/, '')); if (v <= 2) ord.push([c.order.join(' '), c.keys.join('|')]); }
    if (SEEDS >= 5) ok(copies.size === 5, `${id} L${lv}: only ${copies.size} of five copies differ`);
    if (ord.length === 2 && ord[0][0].split(' ').length >= 3) ok(ord[0][0] !== ord[1][0], `${id} L${lv}: copies 1 and 2 share the answer order ${ord[0][0]}`);
  }
  tells(T); console.log(`pages: ${built} built, ${pass} checks, ${fails} faults`);

  let poisons = 0, killed = 0, controls = 0, clean = 0;
  const judge = (name, fn, re) => { sink = []; fn(); const got = sink; sink = null; if (re === null) { controls++; if (!got.length) clean++; else { fails++; console.log(`FAIL control ${name}: ${got[0]}`); } } else { poisons++; if (got.some((m) => re.test(m))) killed++; else { fails++; console.log(`FAIL poison not killed: ${name}${got.length ? ' (' + got[0] + ')' : ''}`); } } };
  const poisoned = (id, lv, mut) => { const r = build(id, lv, 1), $ = cheerio.load(r.bodyHtml, null, false); let ex = r.extraPages; if (mut) { const x = mut($); if (x) ex = x; } checkPage(id, lv, 1, $.html(), ex, null); };
  if (!NO_POISON && !ONLY.length) {
    for (const id of IDS) for (const lv of [1, 2, 3]) judge(`${id} L${lv}`, () => poisoned(id, lv), null);
    const P = (n, id, lv, mut, re) => judge(n, () => poisoned(id, lv, mut), re);
    const flip = (e, k) => { e.attr('data-c3-key', k); };
    P('two right options', 'G1-591', 1, ($) => { $('[data-c3-right="0"]').first().attr('data-c3-right', '1'); }, /right options/);
    P('no right option', 'G1-591', 1, ($) => { $('[data-c3-right="1"]').first().attr('data-c3-right', '0'); }, /0 right options/);
    P('an option twice', 'G1-170', 1, ($) => { const it = $('[data-nl-calc^="spel:"]').first().find('[data-c3-right="0"]'); it.eq(1).attr('data-c3-opt', it.eq(0).attr('data-c3-opt')); }, /option twice/);
    P('a letter not yet taught', 'G1-682', 2, ($) => { $('[data-nl-read]').first().text('boek'); }, /not readable/);
    P('sch before its lesson', 'G1-591', 1, ($) => { $('[data-nl-read]').first().text('school'); }, /not taught yet/);
    P('an unknown word', 'G1-579', 1, ($) => { $('[data-nl-read]').first().text('xylofoon'); }, /not readable/);
    P('a capital too early', 'G1-684', 2, ($) => { $('[data-nl-read]').first().text('Vis'); }, /capital before/);
    P('a capital in the lesson on ch', 'G1-171', 2, ($) => { $('[data-nl-read]').first().text('Dicht'); }, /capital before/);
    P('ch before its lesson', 'G1-165', 2, ($) => { $('[data-nl-read]').first().text('nacht'); }, /ch not taught/);
    P('a final d before its lesson', 'G1-171', 2, ($) => { $('[data-nl-read]').first().text('strand'); }, /a d at the end not taught/);
    P('a final b before its lesson', 'G1-172', 2, ($) => { $('[data-nl-read]').first().text('krab'); }, /a b at the end not taught/);
    P('ouw before its lesson', 'G1-169', 2, ($) => { $('[data-nl-read]').first().text('vrouw'); }, /not taught yet/);
    P('a letter written before its lesson', 'G1-731', 3, ($) => { $('[data-nl-lane]').first().attr('data-nl-lane', 'de kip is nat.'); }, /letter not taught yet/);
    P('a klank twice in the word', 'G1-624', 2, ($) => { $('[data-nl-calc^="plek:"]').first().attr('data-nl-calc', 'plek:kok:2').attr('data-c3-key', 'achteraan'); }, /more than once/);
    P('a letter twice in the word to change', 'G1-882', 2, ($) => { $('[data-nl-calc^="maak:"]').first().attr('data-nl-calc', 'maak:pop:top'); }, /two answers/);
    P('a wrong word nobody chose', 'G1-169', 2, ($) => { const e = $('[data-nl-calc^="spel:"]').filter((i, x) => SPEL[$(x).attr('data-nl-calc').slice(5)].c).first(), w = e.find('[data-c3-right="0"]').first(); w.attr('data-c3-opt', 'boom'); }, /not chosen by hand/);
    P('a word that fits another sentence', 'G1-166', 3, ($) => { const e = $('[data-nl-calc^="zin:"]'); e.eq(0).attr('data-nl-calc', 'zin:bang').attr('data-c3-key', 'bang'); e.eq(1).attr('data-nl-calc', 'zin:jong').attr('data-c3-key', 'jong'); }, /» too/);
    P('a flash word that fits twice', 'G1-967', 3, ($) => { const e = $('[data-nl-calc^="flitszin:"]'); e.eq(0).attr('data-nl-calc', 'flitszin:Ik wil').attr('data-c3-key', 'niet'); e.eq(1).attr('data-nl-calc', 'flitszin:Ik wil').attr('data-c3-key', 'ook'); }, /» too/);
    P('what fits two pictures', 'G1-795', 2, ($) => { $('[data-nl-calc^="vraagwoord:"]').first().attr('data-nl-calc', 'vraagwoord:wat'); }, /more than one picture/);
    P('ei dictated', 'G1-705', 3, () => [{ bodyHtml: build('G1-705', 3, 1).extraPages.map((p) => p.bodyHtml).join('').replace(/1\. [a-z]+/, '1. zeil') }], /ear cannot choose/);
    P('another name for a picture', 'G1-691', 3, ($) => { const e = $('[data-nl-calc^="klanken:"]').first(); e.attr('data-nl-calc', 'klanken:teen:').attr('data-c3-key', 'teen'); e.find('[data-nl-given]').removeAttr('data-nl-given'); }, /another word for this picture/);
    P('an answer that is not on the sheet', 'G1-786', 1, ($) => { $('[data-nl-text]').text('de bal'); }, /not on the sheet/);
    P('a question without its purpose', 'G1-749', 2, ($) => { const s = $('[data-nl-calc="nodig"]').closest('.nl-sec').children().first(); s.text('Wat heb je nodig?'); }, /what for/);
    P('a t among the words with d', 'G1-172', 2, ($) => { const e = $('[data-nl-sort^="d:"]'); e.attr('data-nl-sort', 'd:hond,kat'); }, /does not end in/);
    P('the wrong piece of a word', 'G1-175', 1, ($) => { $('[data-nl-calc^="stukje:"]').first().attr('data-c3-key', '11'); }, /pieces of/);
    P('the word bom', 'G1-882', 1, ($) => { $('[data-dk]').append('<span> bom </span>'); }, /the word bom/);
    P('a word written too early', 'G1-686', 3, ($) => { $('[data-dk]').append('<div data-nl-write="fout"></div>'); }, /the child writes/);
    P('an open slot', 'G1-616', 1, ($) => { $('[data-dk]').append('<div data-s1-slot="x"></div>'); }, /slot/);
    P('a forbidden word', 'G1-616', 1, ($) => { $('[data-dk]').append('<span> Zwarte Piet </span>'); }, /forbidden/);
    P('a wrong klank', 'G1-702', 2, ($) => { const e = $('[data-nl-calc^="klank:"]').first(); e.attr('data-nl-calc', 'klank:boom'); }, / in boom/);
    P('a wrong place of a klank', 'G1-697', 2, ($) => { const e = $('[data-nl-calc^="plaats:"]').first(); if (e.length) flip(e, e.attr('data-c3-key') === 'vooraan' ? 'achteraan' : 'vooraan'); else { const q = $('[data-nl-calc^="klanken:"]').first(); q.find('[data-nl-box]').first().remove(); } }, /the gate finds|boxes/);
    P('an animal you can eat', 'G1-738', 3, ($) => { const e = $('[data-nl-calc^="doe:eten:"]').first(); e.attr('data-nl-calc', 'doe:eten:' + e.attr('data-nl-calc').split(':')[2].replace(/uil|kat|hond|muis|vos|muts|sjaal|jas|trui|sok|broek|rok|lamp|stoel|ladder|klok|trommel|boek/, 'eend')); }, /you can eat/);
    P('a wrong group', 'G1-167', 1, ($) => { const e = $('[data-nl-calc^="groep:"]').first(), k = e.attr('data-c3-key'); e.attr('data-nl-calc', k === 'aai' ? 'groep:hooi' : 'groep:haai'); }, /the gate finds/);
    P('a wrong number of words', 'G1-903', 1, ($) => { const e = $('[data-nl-calc^="woorden:"]').first(); flip(e, String(Number(e.attr('data-c3-key')) + 1)); }, /the gate finds/);
    P('a box too few', 'G1-167', 2, ($) => { $('[data-nl-calc^="klanken:"]').first().find('[data-nl-box]').first().remove(); }, /klanken, \d+ boxes/);
    P('a wrong rhyme', 'G1-692', 2, ($) => { const e = $('[data-nl-calc^="rijm:"]').first(); e.attr('data-nl-calc', 'rijm:vis'); }, /does not rhyme/);
    P('two klanken changed', 'G1-882', 2, ($) => { const e = $('[data-nl-calc^="maak:"]').first(); e.attr('data-nl-calc', 'maak:kat:bom'); }, /changes \d klanken/);
    P('a wrong fact', 'G1-575', 3, ($) => { const e = $('[data-nl-calc^="klopt:"]').first(); e.attr('data-c3-key', e.attr('data-c3-key') === 'ja' ? 'nee' : 'ja'); }, /the gate finds/);
    P('a wrong order', 'G1-749', 2, ($) => { const e = $('[data-nl-calc^="volgorde:"]').first(); flip(e, String((Number(e.attr('data-c3-key')) % 5) + 1)); }, /the gate finds/);
    P('a wrong line of the story', 'G1-579', 2, ($) => { const e = $('[data-nl-calc^="zin:"]').first(); flip(e, String((Number(e.attr('data-c3-key')) % 7) + 1)); }, /stands in sentence/);
    P('a wrong answer to a question', 'G1-579', 1, ($) => { const e = $('[data-nl-calc^="verhaal:"]').first(), w = e.find('[data-c3-right="0"]').first(); e.find('[data-c3-right="1"]').attr('data-c3-right', '0'); w.attr('data-c3-right', '1'); flip(e, w.attr('data-c3-opt')); }, /» key/);
    P('a wrong group of things', 'G1-608', 1, ($) => { const e = $('[data-nl-calc^="soort:"]').first(); const k = e.attr('data-c3-key'); const o = e.find('[data-c3-right="0"]').attr('data-c3-opt'); void k; e.find('[data-c3-right="1"]').attr('data-c3-right', '0'); e.find(`[data-c3-opt="${o}"]`).attr('data-c3-right', '1'); flip(e, o); }, /belongs to/);
    P('the wrong letter struck', 'G1-164', 1, ($) => { const e = $('[data-nl-calc^="streep:"]').first(); flip(e, '10000'); }, /the gate finds/);
    P('a wrong cut into lettergrepen', 'G1-170', 1, ($) => { const e = $('[data-nl-calc^="boog:"]').first(); flip(e, e.attr('data-c3-key').replace('-', '')); }, /lettergrepen of/);
    P('a dictated word on the sheet', 'G1-163', 1, ($) => { const w = $('[data-nl-calc^="dictee:"]').first().attr('data-c3-key'); $('[data-dk]').append(`<span> ${w} </span>`); }, /dictated and printed/);
    P('broken text', 'G1-741', 1, ($) => { $('[data-dk]').append('<span>undefined</span>'); }, /broken text/);
    P('a picture named at the wrong exercise', 'G1-495', 1, () => [{ bodyHtml: build('G1-495', 1, 1).extraPages.map((p) => p.bodyHtml).join('').replace('Opdracht 1: ', 'Opdracht 1: zon, ') }], /where it is not/);
    P('no teacher page', 'G1-741', 1, () => [{ bodyHtml: '' }], /no teacher page/);
    judge('a lesson moved before its letters', () => { const l = LESSONS.slice().sort((a, b) => (pageOf(b) === 'G1-698' ? 1 : 0) - (pageOf(a) === 'G1-698' ? 1 : 0)); const w = weekOf('G1-698', l), $ = cheerio.load(build('G1-698', 3, 1).bodyHtml, null, false); $('[data-nl-read]').each((i, e) => $(e).text().split(/\s+/).filter((q) => q.length > 1).forEach((q) => { const m = readable(q, w, new Set()); ok(!m, `« ${q} » is not readable: ${m}`); })); }, /not readable/);
    judge('tell of place', () => tells({ pos: { 'x|1|a|3': [900, 50, 50] }, len: {} }), /tell/); judge('tell of length', () => tells({ pos: {}, len: { 'x|1|a|3': [800, 1000] } }), /only longest/); judge('no tell', () => tells({ pos: { 'x|1|a|3': [340, 330, 330] }, len: { 'x|1|a|3': [300, 1000] } }), null);
  }

  if (!NO_RENDER) {
    const puppeteer = require(require.resolve('puppeteer', { paths: [WG] })), { renderInstance } = require(path.join(WG, 'render', 'render-instance.js')), { runLints } = require(path.join(WG, 'qa', 'lints.js'));
    const OUTD = path.join(require('os').tmpdir(), 'verify-nl-lit-1'); fs.mkdirSync(OUTD, { recursive: true });
    let browser = await puppeteer.launch({ headless: 'new' }), pg = await browser.newPage(), rendered = 0;
    const clipped = () => pg.evaluate(() => { const out = []; for (const el of document.querySelectorAll('main.ws-body *')) { if (el.closest('svg')) continue; const cs = getComputedStyle(el); if (cs.whiteSpace !== 'nowrap' || cs.display === 'inline' || !el.clientWidth) continue; if (el.scrollWidth > el.clientWidth + 2) out.push(`a one-line text cut off: "${(el.textContent || '').trim().slice(0, 50)}"`); } return out.slice(0, 3); });
    const shot = async (id, lv, v) => renderInstance({ type: types[id], theme: null, unit: null, difficulty: lv, locale: 'nl', strings: withLevelInstruction(resolveStrings(id, 'nl', types[id]), id, lv, 'nl'), variant: v, page: pg, outDir: OUTD, baseName: 'page' });
    try {
      for (const id of IDS.filter((k) => !RENDER_IDS.length || RENDER_IDS.includes(k))) for (const lv of [1, 2, 3]) for (const v of [1, 2, 3, 4, 5]) {
        let r, err; for (let go = 0; go < 3; go++) { err = null; try { r = await shot(id, lv, v); } catch (e) { err = e; if (!/clos|detach|crash/i.test(e.message)) break; try { await browser.close(); } catch (x) { /* gone */ } browser = await puppeteer.launch({ headless: 'new' }); pg = await browser.newPage(); continue; } break; }
        const w = `${id} L${lv} copy ${v} rendered`; if (err) { ok(false, `${w}: ${err.message}`); continue; } rendered++;
        [].concat(r.qa.lints || [], r.qa.verify || [], await clipped()).map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).slice(0, 4).forEach((x) => ok(false, `${w}: ${x}`));
      }
      console.log(`render: ${rendered} pages`);
      if (!NO_POISON && !ONLY.length) {
        const id = 'G1-591'; await shot(id, 1, 1); const b0 = await pg.evaluate(() => document.querySelector('main.ws-body').innerHTML);
        const vfy = async () => [].concat(await types[id].verify(pg), await runLints(pg, { gradeBand: 'G1' }), await clipped()).map((x) => (typeof x === 'string' ? x : JSON.stringify(x)));
        const c0 = await vfy(); controls++; if (!c0.length) clean++; else { fails++; console.log('FAIL control of the rendered page: ' + c0[0]); }
        const PR = async (name, fn, re) => { await pg.evaluate((h) => { document.querySelector('main.ws-body').innerHTML = h; }, b0); await pg.evaluate(fn); const got = await vfy(); poisons++; if (got.some((x) => re.test(x))) killed++; else { fails++; console.log(`FAIL poison not killed: ${name} (${got[0] || 'nothing'})`); } };
        await PR('stack too tall', () => { const d = document.createElement('div'); d.setAttribute('data-dk-box', ''); d.style.cssText = 'height:260px;width:100px;flex:none;background:#F5E9D2'; document.querySelector('[data-dk]').appendChild(d); }, /stack|below|body/);
        await PR('stack too short', () => { const r = document.querySelector('[data-dk]'); r.style.minHeight = '0'; const d = [...r.children].filter((c) => c.tagName !== 'STYLE'); d.slice(1).forEach((c) => c.remove()); }, /stack/);
        await PR('a text out of its card', () => { const c = document.querySelector('.l2-card .nl-chip'); c.textContent = 'een heel lange tekst die nooit in dit kleine kaartje van groep 3 past, echt veel en veel te lang'; }, /out of|cut off|overflow|clip/);
        await PR('a colour outside the palette', () => { document.querySelector('[data-dk] .nl-chip').insertAdjacentHTML('beforeend', '<svg width="6" height="6" viewBox="0 0 6 6"><rect width="6" height="6" fill="#12AB56"/></svg>'); }, /palette|colou?r/);
      }
    } finally { try { await browser.close(); } catch (e) { /* closed */ } }
  }
  if (!NO_POISON && !ONLY.length) console.log(`poisons: ${killed}/${poisons} killed; controls: ${clean}/${controls} clean`);
  for (const [k, n] of seenMsg) if (n > 1 && seenMsg.size < 30) console.log(`  x${n} ${k.slice(0, 110)}`);
  console.log(fails ? `verify-nl-lit-1: ${fails} fault(s)` : 'verify-nl-lit-1: all checks pass'); process.exit(fails ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
