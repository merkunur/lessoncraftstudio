#!/usr/bin/env node
/**
 * verify-fi-lit-1.js: the gate of Batch fi-lit-1 (Daily Teaching System, Finnish äidinkieli ja kirjallisuus, 1. luokka, 2026-12-24):
 * the Finnish pages of 67 existing types (types/_shared/native/fi.lit-1.js) and eight new types G1-001 … G1-008.
 *
 *   1 registry   every type loads with its Finnish page, title <= 70 and unique in Finnish, a title half <= 29 characters, level
 *                instructions, description 120-170 and 40-80, class 6-8, its teaching point; every open lesson of the list has a page
 *   2 weeks      the stage (vaihe) of a lesson follows from the order of frontend/content/units/lists/fi-literacy-1.json: letters
 *                taught by then for the autumn, the ladder of the spring units after that; no page is built for a later stage than its
 *                lesson; every word a child reads or writes alone is parsed by the parser of the Finnish readers (gate.fi.js)
 *   3 pages      every copy: one right option, no option twice, key = what the gate finds itself (vowel, length, syllables, boxes,
 *                rhyme, number of words and letters, order, capital and full stop); a word cut in syllables as gate.fi.js cuts it;
 *                a teacher page with keys; five copies differ, copies 1 and 2 have another answer order
 *   4 language   no tick or cross, no English or Norwegian left, no «lause» for virke, Finnish quotation marks, no nominative after
 *                «Pidän», no word that stands apart from its ending
 *                (review, 25 December) a comma before «ennen kuin», the question mark inside ”…”, no «.,» in a list of solutions, a small
 *                letter in a loose word cut in syllables, Finnish names of the pictures, phrases a native reader struck out; no task of one
 *                copy again in another, no answer in the same place in all five copies, four rows never 1-2-2-1
 *   5 tells      place of the right option; of the three-choice questions with one longest option it is the longest one in 28-38 % of the
 *                batch and in at most 50 % of a type;
 *                yes / no rows never the same pattern in all copies; no answer in the title
 *   6 render     levels 1-3 x copies 1-5 through the print pipeline: lints, the type's verify (page body 620-740 px)
 *   7 poisons    every rule fed a broken page must fail; a clean page must pass
 *
 *   node scripts/worksheet-gen/qa/verify-fi-lit-1.js [--seeds=400] [--only=G1-001,…] [--no-render] [--render-ids=…] [--no-poison]
 */
'use strict';
const fs = require('fs'), path = require('path');
const WG = path.join(__dirname, '..'), REPO = path.join(WG, '..', '..');
const cheerio = require(require.resolve('cheerio', { paths: [WG, REPO] }));
const { makeRng, instanceSeed } = require(path.join(WG, 'lib', 'rng.js'));
const { loadType } = require(path.join(WG, 'lib', 'load-types.js'));
const { resolveStrings, withLevelInstruction } = require(path.join(WG, 'i18n', 'strings.js'));
const RG = require(path.join(REPO, 'scripts', 'readers', 'gate.fi.js'));
const TV = require(path.join(WG, 'data', 'literacy', 'fi-lit-1-tavut.js'));
const NATIVE = require(path.join(WG, 'types', '_shared', 'native', 'fi.lit-1.js'));
const args = process.argv.slice(2);
const opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const SEEDS = Number(opt('seeds', '400')), ONLY = opt('only', '').split(',').filter(Boolean);
const NO_RENDER = args.includes('--no-render'), NO_POISON = args.includes('--no-poison'), RENDER_IDS = opt('render-ids', '').split(',').filter(Boolean);
const NEW = { 'G1-001': ['1:front-or-back-vowel', 'fi-literacy-1'], 'G1-002': ['1:counting-out-rhymes', 'fi-literacy-2'], 'G1-003': ['1:riddles', 'fi-literacy-3'], 'G1-004': ['1:reading-bingo', 'fi-literacy-4'], 'G1-005': ['1:tuli-tuuli-tulli', 'fi-literacy-5'], 'G1-006': ['1:greeting-card', 'fi-literacy-6'], 'G1-007': ['1:spring-party-programme', 'fi-literacy-7'], 'G1-008': ['1:vowels-in-two-syllables', 'fi-literacy-8'] };
/** a Finnish page that existed: title and instruction stay as they are, one line for all levels is allowed */
const OLD = new Set(['G1-495', 'G1-519', 'G1-552', 'G1-510']);
const SIB = Object.keys(NATIVE).filter((k) => NATIVE[k].build), ALL = [...SIB, ...Object.keys(NEW)], IDS = ALL.filter((k) => !ONLY.length || ONLY.includes(k));
let fails = 0, pass = 0, sink = null; const seenMsg = new Map();
const ok = (c, msg) => { if (c) { pass++; return true; } if (sink) { sink.push(msg); return false; } fails++; const k = msg.replace(/copy \d+/, 'copy *'), n = (seenMsg.get(k) || 0) + 1; seenMsg.set(k, n); if (n === 1 && seenMsg.size < 60) console.log('FAIL ' + msg); return false; };
const J = (f) => JSON.parse(fs.readFileSync(f, 'utf8')), low = (s) => String(s || '').toLocaleLowerCase('fi').trim();

/* ------------------------------------------------ 1. registry */
const types = {}; for (const id of IDS) { try { types[id] = loadType(id); } catch (e) { ok(false, `${id} does not load: ${e.message}`); } }
const G = path.join(REPO, 'frontend', 'content', 'teaching-graph');
const STR = J(path.join(WG, 'i18n', 'strings.fi.json')), ADD = J(path.join(G, 'type-additions.json')).types, PTS = new Set(J(path.join(G, 'extra-points.json')).points.map((p) => p.tp));
const TAX = J(path.join(REPO, 'frontend', 'config', 'topics-taxonomy.json')).axes['exercise-type'];
const UNITS = J(path.join(REPO, 'frontend', 'content', 'units', 'lists', 'fi-literacy-1.json')).units;
const LESSONS = UNITS.flatMap((u) => u.points.map((p) => ({ ...p, unit: u.id })));
const pagesOf = (p) => [...(p.types || []), ...Object.keys(NEW).filter((k) => p.needs === NEW[k][1])];
/** made with the reading series, not in this batch */
const OTHER = new Set(['K-629', 'K-631']);
const longHalf = (t) => String(t || '').split(' ').filter((x) => x.replace(/\u00a0/g, ' ').length > 29);
function registry() {
  const titles = new Map(); for (const [id, s] of Object.entries(STR)) { const t = low(s.title); if (!titles.has(t)) titles.set(t, []); titles.get(t).push(id); }
  for (const id of IDS) {
    const t = types[id]; if (!t) continue; const s = STR[id]; if (!ok(!!s, `${id}: no Finnish strings`)) continue;
    ok(s.title.length <= 70 && titles.get(low(s.title)).length === 1, `${id}: title too long or used twice: ${s.title} (${titles.get(low(s.title))})`);
    ok(!s.printTitle || !longHalf(s.printTitle).length, `${id}: a title half too long for its line: ${longHalf(s.printTitle)[0]}`);
    ok(!s.printTitle || s.printTitle.replace(/\u00a0/g, ' ') === s.title, `${id}: the printed title is another one`);
    ok(!!TAX[t.exerciseType] && !!TAX[t.exerciseType].name.fi, `${id}: exercise type ${t.exerciseType} has no Finnish name in the taxonomy`);
    const lv = [1, 2, 3].map((l) => withLevelInstruction(resolveStrings(id, 'fi', t), id, l, 'fi').instruction);
    ok((OLD.has(id) || new Set(lv).size === 3) && lv.every((x) => x && x.length < 160), `${id}: the three level instructions: ${lv.join(' / ')}`);
    const sk = (t.skillSentence || {}).fi; ok(sk && sk.full.length >= 120 && sk.full.length <= 170 && sk.short.length >= 40 && sk.short.length <= 80, `${id}: description of ${sk ? sk.full.length + ' and ' + sk.short.length : 0} characters`);
    ok((t.ageRangeByLocale || {}).fi === '6-8', `${id}: class ${(t.ageRangeByLocale || {}).fi}`);
    ok(!t.onlyLocales || t.onlyLocales.includes('fi'), `${id}: Finnish not among its languages`);
    if (NEW[id]) { ok(ADD[id] === NEW[id][0], `${id}: teaching point in type-additions`); ok(PTS.has(NEW[id][0]), `${id}: ${NEW[id][0]} not in extra-points`); ok(!!J(path.join(WG, 'i18n', 'strings.en.json'))[id], `${id}: no English strings`); }
  }
  if (!ONLY.length) {
    for (const p of LESSONS) { ok(!p.needs || pagesOf(p).length > 0, `lesson «${p.title}»: ${p.needs} has no page`); for (const id of pagesOf(p)) { let prints; try { const t = loadType(id); prints = !t.onlyLocales || t.onlyLocales.includes('fi'); } catch (e) { prints = false; } ok(prints || OTHER.has(id), `lesson «${p.title}» (${p.unit}): ${id} has no Finnish page`); } }
    for (const id of ALL) ok(LESSONS.some((p) => pagesOf(p).includes(id)), `${id} stands in no lesson of the list`);
  }
}

/* ------------------------------------------------ 2. weeks */
/** the letters a letter lesson brings: scope.fi.js, vaiheet 1 to 8 */
const LETTERS = { 'G1-710': 1, 'G1-711': 2, 'G1-714': 3, 'G1-716': 4, 'G1-719': 5, 'G1-720': 6, 'G1-724': 7, 'G1-725': 8 };
/** after the last letter lesson the units climb with the syllable kinds of the readers: 9 ll mm, 10 kk pp tt, 11 three syllables, 12 lu-ke-a … */
const LADDER = { 'fi1-ai-tavut': 8, 'fi1-ai-lorut': 8, 'fi1-ai-pitkat-aanteet': 11, 'fi1-ai-sanat': 14, 'fi1-ai-lauseet': 14 };
function stageOf(id, lessons = LESSONS) {
  let s = 1; const at = lessons.findIndex((p) => pagesOf(p).includes(id)); if (at < 0) return 16;
  for (const p of lessons.slice(0, at + 1)) for (const x of pagesOf(p)) if (LETTERS[x]) s = Math.max(s, LETTERS[x]);
  if (s >= 8) { const u = lessons[at].unit, units = [...new Set(lessons.map((p) => p.unit))]; if (LADDER[u]) return LADDER[u]; if (units.indexOf(u) > units.indexOf('fi1-ai-lauseet')) return 16; }
  return s;
}
const FREE = { kolme: /./, nk: /n[kg]/ }, stages = new Map();
/** the vaihe at which gate.fi.js reads a word; a word it refuses (a name, a foreign letter) counts by its letters in the batch's own rule */
const stageWord = (w) => { const k = low(w); if (!stages.has(k)) { let r = null; try { r = RG.parse(k); } catch (e) { r = null; } stages.set(k, r && !r.refuse ? r.stage : TV.vaihe(k)); } return stages.get(k); };
/** single letters and pairs of consonants (nk, tt) count by the letters themselves */
const LETTER = Object.fromEntries(['aius', 'ole', 'nm', 'tr', 'äk', 'pv', 'hj', 'yöd'].flatMap((l, i) => [...l].map((c) => [c, i + 1]))), letterAt = (c) => LETTER[low(c)] || 15;
const readable = (w, st, known) => TV.osaa(w, st, known) || ((w.length === 1 || !/[aeiouyäö]/i.test(w)) && [...w].every((c) => letterAt(c) <= st));

/* ------------------------------------------------ 3. pages */
const build = (id, lv, v) => types[id].build({ theme: null, difficulty: lv, locale: 'fi', unit: null }, { rng: makeRng(instanceSeed({ typeId: id, theme: null, difficulty: lv, seedEpoch: 1, variant: v, unit: null })), variant: v, seedVariant: v });
const VOW = 'aeiouyäöå', words = (s) => String(s).match(/[\p{L}]+/gu) || [], firstV = (w) => /[aeiouyäö]+/.exec(low(w))[0];
const syl = (w) => { let r = null; try { r = RG.parse(low(w)); } catch (e) { r = null; } return r && !r.refuse && r.syl ? low(r.syl) : null; };
const rhyme = (a, b) => { const x = low(a), y = low(b); return x !== y && x.slice(-3) === y.slice(-3) || (Math.min(x.length, y.length) <= 3 && x.slice(-2) === y.slice(-2)); };
const KEYB = ['QWERTYUIOPÅ', 'ASDFGHJKLÖÄ', 'ZXCVBNM'];
/** what the gate works out by itself, item kind by item kind: (argument, key, options, marks) → null or what it finds */
const CALC = {
  kuulen: (a, key, o) => (o.every((w) => (low(w).includes(a[0]) ? '1' : '0') === key[o.indexOf(w)]) ? null : 'another marking'),
  etsi: (a, key, o) => { const s = [...key].every((c, i) => (c === '1') === (low(o[i]) === low(a[0]))); return s ? null : 'another marking'; },
  paikka: (a, key) => ((low(a[0])[0] === a[1]) === (key === 'alussa') ? null : 'the other place'),
  alkutavu: (a, key) => { const s = syl(a[0]); return !s || s.split('-')[0] === low(key) ? null : s; },
  tavuja: (a, key) => { const s = syl(a[0]); return !s || String(s.split('-').length) === String(key).charAt(0) ? null : s; },
  tavunpituus: (a, key) => { const s = syl(a[0]); return !s || String(s.split('-')[0].length) === String(key) ? null : s; },
  viivat: (a, key) => { const s = syl(a[0]); return !s || s === low(key).split(' (')[0] ? null : s; },
  tavut: (a, key) => { const s = syl(a[0]); return !s || s === low(key) ? null : s; },
  vokaali: (a, key) => (key === 'pitkä' || key === 'lyhyt' ? ((firstV(a[0]).length === 2) === (key === 'pitkä') ? null : 'the other length') : low(a[0]).includes(low(key)) ? null : 'no such vowel'),
  pitkät: (a, key, o) => ([...key].every((c, i) => { const v = firstV(o[i]); return (c === '1') === (v.length === 2 && v[0] === v[1]); }) ? null : 'another marking'),
  tupla: (a, k0) => { const key = k0.split(' ')[0]; return low(a[0]).includes(key) && key[0] === key[1] ? null : 'no such pair'; },
  dift: (a, key) => (low(a[0]).includes(key) ? null : 'not in the word'),
  /* G1-685: «kuu» is a word and a syllable, «u» a letter and a syllable, «he» a syllable and a word: no such second name may be offered */
  nimi: (a, key, o) => { if (!['kirjain', 'tavu', 'sana', 'virke'].includes(key)) return null; const t = a.join(':'), l = low(t), one = !/[ .]/.test(t), sy = one ? syl(l) : null, single = one && (l.length === 1 ? VOW.includes(l) : !!sy && !sy.includes('-') && l.length < 4);
    const also = o.filter((x) => x !== key && ((x === 'tavu' && single && key !== 'tavu') || (x === 'kirjain' && l.length === 1) || (x === 'sana' && key === 'tavu' && ['me', 'he', 'koi', 'vau', 'se', 'te', 'ne', 'on', 'ei', 'en', 'ja', 'jo'].includes(l)))); return also.length ? `«${t}» is also ${also.join(', ')}` : null; },
  sanoja: (a, key) => (String(words(a.join(':')).length) === String(key) ? null : String(words(a.join(':')).length)),
  kirjaimia: (a, key) => (String([...a[0]].length) === String(key) ? null : String([...a[0]].length)),
  laske: null,
  riimi: (a, key) => (rhyme(a[0], key) ? null : 'no rhyme'),
  eiriimi: (a, key) => (a[0].split('-').some((w) => rhyme(w, key)) ? 'a rhyme' : null),
  'iso ja piste': (a, key) => (key[0] === '1' && key[key.length - 1] === '1' && !/1/.test(key.slice(1, -1)) ? null : 'another marking'),
  merkki: (a, key) => (/\?$/.test(a.join(':')) === (key === 'kysymysmerkki') ? null : 'the other mark'),
  yhteen: (a, key) => (/ /.test(key) ? 'written apart' : null),
  iso: (a, key) => (key === a[0].toLocaleUpperCase('fi') ? null : 'another capital'),
  alku: (a, key) => (low(a[0])[0] === low(key) ? null : 'another first letter'),
  vieras: (a, key) => ([...key].every((c, i) => (c === '1') === /[cqwxzåCQWXZÅ]/.test(a[0][i])) ? null : 'another marking'),
  oikealla: (a, key) => { const r = KEYB.find((x) => x.includes(a[0].toLocaleUpperCase('fi'))), i = r.indexOf(a[0].toLocaleUpperCase('fi')); return r[i + 1] === key ? null : r[i + 1]; },
  pidan: (a, key) => (/st[aä]$/.test(key) ? null : 'a nominative after Pidän'),
  kesto: (a, key) => (key === a[0] ? null : a[0]), oikein: (a, key) => (key === a.join(':') || a.length > 1 || !/^\p{L}+$/u.test(a[0]) || a[0] === key ? null : a[0]), sanakuva: (a, key) => (key === a[0] ? null : a[0]), kuva: (a, key, o) => (o.length && o.includes(a[0]) && key !== a[0] ? a[0] : null), puuttuva: (a, key) => (key === a[0] ? null : a[0]),
  arvoitus: (a, key) => (key === a[0] ? null : a[0]), vastaus: null, sanelu: (a, key) => (key === a[0] ? null : a[0]),
};
/** a row of boxes with printed letters: the child writes only the letters that are missing */
const missing = ($, e) => { const l = [...String($(e).attr('data-no-write'))], b = $(e).find('[data-no-box]'); return l.filter((c, i) => !b.eq(i).attr('data-no-given')); };
const FORBID = /\b(undefined|NaN|null|CVC|sight word|lause|lauseen|lauseet|lauseita|heijastinta)\b|\[object|[✓✔✗✘☑]|["“„«»]|\s,|\s\.(?=\s|$)|,,/;
/* ---- the rules of the native review: [name, pattern]; every one has its poison below */
const REVIEW = [
  ['no comma before «ennen kuin»', /(?<!^|[Mm]utta|[Jj]a|[Vv]ähän|[Jj]uuri)(?<=[\p{L}\d”]) ennen ku[iu]?n?\b/u],
  ['a question without its question mark inside ”…”', /”(?:(?:Kuka|Mikä|Mitä|Missä|Mihin|Mistä|Miksi|Milloin|Kenen|Kumpi|Montako|Mitkä)(?!\p{L})|\p{L}{2,}(?<!kuk|pak|ark)k[oö](?!\p{L}))[^”?!…]*”/u],
  ['two punctuation marks together', /[.!?][,:;]|\?\.|!\.|(?<!\.)\.\.(?!\.)|:\./],
  ['pictures do not rhyme, words do', /kuva(t|a)? rimm|kuvista rimm|rimmaa[a-zä]* kuv/],
  ['a turn that is not Finnish', /seiso[a-zö]+ perusviiva|kun se on niin|Leikkikää ensin keholla|[Tt]alven siili|sana lopettaa rivin|yli veden|sanoo: muu\b|minuun ei/],
  ['a Sámi greeting without a Sámi reader', /\b(bures|tiõrv)\b/i],
];
const NAMES = /^(Ella|Noora|Ali|Leo|Aino|Samu|Sami|Mila|Omar|Vilma|Eetu|Oona|Aada|Iida|Väinö|Nella|Onni|Lina|Veera|Kiki|Suome)/;
/** tasks that stand again on another copy, each with its reason */
const AGAIN = { 'G1-683|2|1': 'four words can be made of a i u s', 'G1-683|3|1': 'four words can be made of a i u s', 'G1-713|1|1': 'five picture words can be made of a i u s o l e', 'G1-710|2|2': 'few picture words begin with a syllable of a i u s', 'G1-710|3|2': 'four words can be made of a i u s',
  'G1-007|1|1': 'the order of a party is one order; tasks 2 and 3 change', 'G1-007|2|1': 'the order of a party is one order; tasks 2 and 3 change', 'G1-166|1|1': 'two pictures have nk in their name; one and many change', 'G1-731|1|1': 'the four letters of the lesson; the place changes', 'G1-964|1|1': 'the one way to sit and to hold the pencil', 'G1-964|3|1': 'the one way to sit and to hold the pencil',
  'G1-726|3|3': 'counts the letters of the sentences of task 1, which change',
  'G1-803|1|1': 'four steps make four triples', 'G1-803|2|1': 'the four steps of the library', 'G1-803|3|1': 'the four steps of the library' };
/** the tasks of a page: what they ask and where the right option stands */
function tasks($) {
  return $('.no-sec').get().map((s) => { const it = $(s).find('[data-c3-item]').get();
    return { sig: it.length > 1 ? it.map((e) => { const c = $(e).closest('.l2-card'), k = c.length ? c : $(e).parent(); return `${$(e).attr('data-no-calc') || ''}>${$(e).attr('data-c3-key')}>${$(e).find('[data-c3-opt]').get().map((o) => $(o).attr('data-c3-opt')).sort().join('/')}>${k.find('img').get().map((i) => $(i).attr('data-c3-pic')).sort().join('/')}>${k.text().replace(/[\s\d_]+/g, ' ').split(' ').sort().join(' ')}`; }).sort().join('|') : null,
      pos: it.map((e) => { const o = $(e).find('[data-c3-opt]'); return !o.length || $(e).attr('data-c3-multi') ? null : [o.length, o.get().findIndex((x) => $(x).attr('data-c3-right') === '1')]; }) }; });
}
/** five copies side by side */
function fiveCopies(id, lv, five) {
  const n = Math.max(...five.map((q) => q.length));
  for (let s = 0; s < n; s++) {
    const S = five.map((q) => q[s]).filter(Boolean), w = `${id} L${lv} task ${s + 1}`; if (S.length < five.length) continue;
    if (!AGAIN[`${id}|${lv}|${s + 1}`]) for (let a = 0; a < S.length; a++) for (let b = a + 1; b < S.length; b++) ok(!S[a].sig || S[a].sig !== S[b].sig, `${w}: copy ${a + 1} and another copy have the same task`);
    const m = S[0].pos.length; if (S.every((q) => q.pos.length === m)) for (let i = 0; i < m; i++) { const P = S.map((q) => q.pos[i]); if (P.every(Boolean)) ok(new Set(P.map((p) => p[1])).size > 1, `${w}: row ${i + 1} has its answer in the same place in all copies`); }
    S.forEach((q, c) => { const p = q.pos.filter(Boolean); if (p.length === 4 && p.every((x) => x[0] === 2)) ok(!['0110', '1001'].includes(p.map((x) => x[1]).join('')), `${w}: copy ${c + 1}: four rows run 1-2-2-1`); });
  }
}
const YESNO = new Set(['kyllä', 'ei']);
const plainText = ($) => $('[data-no-stage]').clone().find('style, svg, script').remove().end().text();
function checkPage(id, lv, v, html, extra, T, st = null) {
  const w = `${id} L${lv} copy ${v}`, $ = cheerio.load(html, null, false), order = [], yn = [], stage = Number($('[data-no-stage]').attr('data-no-stage')), known = ($('[data-no-known]').attr('data-no-known') || '').split(',').filter(Boolean);
  const M = st === null ? stageOf(id) : st; ok(stage <= M, `${w}: built for vaihe ${stage}, its lesson stands at vaihe ${M}`);
  $('style').remove(); const txt = $('[data-no-stage]').find('*').contents().filter((i, n) => n.type === 'text').map((i, n) => $(n).text()).get().join(' | ');
  const bad = FORBID.exec(txt.replace(/_+/g, '_').replace(/ \| /g, '¦')); ok(!bad, `${w}: a forbidden sign or word «${bad && bad[0]}»`);
  ok(!$('[data-s1-slot]').length, `${w}: an open picture slot`);
  const lisa = LISA[id] || [], nk = lisa.includes('nk'), tog = new Set($('[data-no-together]').map((i, e) => low($(e).attr('data-no-together'))).get());
  const can = (x) => tog.has(low(x)) || readable(x, stage, lisa) || known.includes(low(x)) || (nk && /^(ng|nk|g)$/.test(x));
  $('[data-no-read]').each((i, e) => { for (const x of words($(e).text().replace(/(\p{L})-(?=\p{L})/gu, '$1'))) ok(can(x), `${w}: the child reads «${x}», vaihe ${stageWord(x)}, at vaihe ${stage}`); });
  ok(!/<path d="M 70 44 C [^"]*? 96\.00 [^"]*"/.test(html) && !/<path d="M 56 44 C [^"]*? 96\.00 [^"]*"/.test(html), `${w}: a tail (y, j) that hardly leaves the line`);
  /* the letter model of the national form: every stroke drawn, with as many numbers as strokes (I, J, l and y have their Finnish form) */
  $('[data-no-strokes]').each((i, e) => { const x = $(e).attr('data-no-strokes'), v = $(e).find('svg'), n = +v.attr('data-no-guides'), form = { I: 1, J: 1, l: 1, y: 2, z: 4, Z: 4 }[x]; ok(n >= 1 && v.find('path').length === n && v.find('text').length === (n > 1 ? n : 0) && v.find('polyline').length >= (/[iIjJäöåÄÖÅ]/.test(x) ? 1 : n - 1), `${w}: the letter model of «${x}» is not whole`); ok(!form || n === form, `${w}: the letter model of «${x}» has ${n} strokes, the Finnish form ${form}`); });
  $('[data-no-write], [data-no-lane]').each((i, e) => { for (const x of ($(e).find('[data-no-given]').length ? missing($, e) : words($(e).attr('data-no-write') || $(e).attr('data-no-lane') || ''))) ok(can(x), `${w}: the child writes «${x}», vaihe ${stageWord(x)}, at vaihe ${stage}`); });
  $('[data-no-read]').each((i, e) => { for (const m of $(e).text().matchAll(/\p{L}+(?:-\p{L}+)+/gu)) { const s = syl(m[0].replace(/-/g, '')); ok(!s || s === low(m[0]) || TV.SAUMA[low(m[0].replace(/-/g, ''))] || low(TV.viivat(m[0].replace(/-/g, ''))) === low(m[0]), `${w}: «${m[0]}» is divided ${s}`); } });
  $('[data-c3-item]').each((i, e) => {
    const $e = $(e), key = String($e.attr('data-c3-key')), c = $e.attr('data-no-calc'), o = $e.find('[data-c3-opt]'), names = o.map((j, x) => $(x).attr('data-c3-opt')).get(), at = `${w} item ${$e.attr('data-c3-item')}`;
    ok(key && !/undefined|NaN/.test(key), `${at}: empty key`);
    if (o.length && !$e.attr('data-c3-multi')) {
      const r = o.filter((j, x) => $(x).attr('data-c3-right') === '1').get(); ok(r.length === 1, `${at}: ${r.length} right options`); ok(new Set(names.map((x) => x)).size === names.length, `${at}: an option twice: ${names.join(' | ')}`); if (r.length !== 1) return;
      ok($(r[0]).attr('data-c3-opt') === key, `${at}: key ${key} is not the right option`); const p = o.index(r[0]); order.push(p); if (names.every((x) => YESNO.has(x))) yn.push(key);
      if (T) { const g = `${id}|${lv}|${(c || '').split(':')[0]}|${o.length}`; (T.pos[g] = T.pos[g] || Array(o.length).fill(0))[p]++; if (o.length === 3 && names.every((x) => /\p{L}{2}/u.test(x)) && !$e.find('img, svg').length) { const L = names.map((x) => x.length), mx = Math.max(...L), q = T.len[id] = T.len[id] || [0, 0]; if (L.filter((x) => x === mx).length === 1) { q[1]++; if (L[p] === mx) q[0]++; } } }
    } else if (o.length) { ok(/1/.test(key) && key.length === names.length, `${at}: marks ${key}`); order.push(key); }
    if (c !== undefined) { const a = c.split(':'), k = a.shift(), f = CALC[k]; if (f && a.length + 1) { let r; try { r = f(a, key, names); } catch (x) { r = x.message; } ok(r === null, `${at}: ${c}: key ${key}, the gate finds ${r}`); }
      const box = $e.find('[data-no-box]'); if (k === 'lyder' || k === 'kirjaimet') ok(box.length === [...key].length, `${at}: ${key}: ${[...key].length} letters, ${box.length} boxes`); }
    const lead = $e.parent().text(); if (/^\S*\s*Pidän _+/.test(lead.trim()) && o.length) ok(/st[aä]$/.test(key), `${at}: a nominative after Pidän: ${key}`);
  });
  if (T && yn.length > 1) (T.yn[`${id}|${lv}|${yn.length}`] = T.yn[`${id}|${lv}|${yn.length}`] || new Set()).add(yn.join(' '));
  if (yn.length > 2) ok(new Set(yn).size > 1, `${w}: every answer is ${yn[0]}`);
  for (const l of txt.split(' | ')) for (const [name, re] of REVIEW) { const m = re.exec(l); ok(!m, `${w}: ${name}: ${m && l.slice(Math.max(0, m.index - 30), m.index + 40)}`); }
  $('[data-no-together]').each((i, e) => { const x = $(e).attr('data-no-together'); ok(!/^\p{Lu}/u.test(x) || NAMES.test(x), `${w}: a loose word with a capital: ${x}`); });
  { const E = cheerio.load((extra || []).map((p) => p.bodyHtml).join(' '), null, false); E('style').remove(); const L = E.root().find('*').contents().filter((i, n) => n.type === 'text').map((i, n) => n.data).get();
    for (const l of L.flatMap((x) => x.split('\n'))) { for (const [name, re] of REVIEW) { const m = re.exec(l); ok(!m, `${w}: teacher page: ${name}: ${m && l.slice(Math.max(0, m.index - 30), m.index + 40)}`); } ok(!/\p{L}[/_]\p{L}/u.test(l), `${w}: teacher page: the file name of a picture: ${l.slice(0, 60)}`); ok(!/\bnull\b/.test(l), `${w}: broken text on the teacher page: ${l.slice(0, 60)}`); } }
  const ex = (extra || []).map((p) => p.bodyHtml).join(' '), et = cheerio.load(ex, null, false).root().text();
  ok(/Mitä oppilas oppii\?/.test(et) && ex.length > 250, `${w}: no teacher page`); ok(!/undefined|NaN|\[object/.test(et), `${w}: broken text on the teacher page`); if ($('[data-c3-item]').length) ok(/Ratkaisut/.test(et), `${w}: no key on the teacher page`);
  const tk = FORBID.exec(et.replace(/\s+/g, ' ')); ok(!tk || !/\p{L}/u.test(tk[0]), `${w}: a forbidden word on the teacher page «${tk && tk[0]}»`);
  return order.join(' ');
}
const LISA = {}; for (const f of ['a', 'b', 'c', 'd', 'e', 'f', 'g']) { const P = require(path.join(WG, 'types', '_shared', 'native', '_fi-lit-1-sivut-' + f + '.js')).PAGES; for (const id of Object.keys(P)) LISA[id] = P[id].lisa || []; }
function tells(T) {
  for (const [k, l] of Object.entries(T.pos)) { const n = l.reduce((a, b) => a + b, 0); if (n >= 200) ok(Math.max(...l) / n < (/^G1-725\|2\|paikka/.test(k) ? 0.82 /* hardly any picture word begins with y, ö or d */ : l.length === 2 ? 0.66 : 1 / l.length + 0.22), `tell of place: ${k}: ${l.join('/')}`); }
  let a = 0, n = 0; for (const [k, [x, y]] of Object.entries(T.len)) { a += x; n += y; if (y >= 200) ok(x / y <= 0.5, `the right option is the only longest one in ${Math.round(100 * x / y)} % of ${k} (at most 50)`); }
  if (n >= 500) { console.log(`longest option right: ${(100 * a / n).toFixed(1)} % of ${n} three-choice questions with one longest option`); ok(a / n >= 0.28 && a / n <= 0.38, `the right option is the only longest one in ${(100 * a / n).toFixed(1)} % of the batch (28-38)`); }
  for (const [k, s] of Object.entries(T.yn)) ok(s.size > 1, `yes and no stand in the same places in every copy: ${k}: ${[...s][0]}`);
}
/** an answer that stands in the title or the instruction of its page */
function inTitle(id, lv, r) { const s = withLevelInstruction(resolveStrings(id, 'fi', types[id]), id, lv, 'fi'), t = low(s.title); const $ = cheerio.load(r.bodyHtml, null, false), here = (k) => new RegExp(`(^|[^\\p{L}])${k.replace(/[^\p{L} ]/gu, '.')}([^\\p{L}]|$)`, 'u').test(t); $('[data-c3-item]').each((i, e) => { const k = low($(e).attr('data-c3-key')); if ($(e).find('[data-c3-right="0"]').toArray().some((x) => here(low($(x).attr('data-c3-opt'))))) return; if ($(e).find('[data-c3-opt]').length && k.length > 4 && !$(e).attr('data-c3-multi') && !OKTITLE.test(k)) ok(!here(k), `${id} L${lv}: the answer «${k}» stands in the title`); }); }
const OKTITLE = /^(tulli|tuuli|kukka|pallo|kissa|kaksi|tavut|kuvateksti|otsikko|tietoteksti|tarina|kirjain|virke|kuvakirja|äänikirja|elokuva|kortti|kissa)$/;

(async () => {
  registry(); const T = { pos: {}, len: {}, yn: {} }; let built = 0;
  for (const id of IDS) for (const lv of [1, 2, 3]) {
    if (!types[id]) continue; const copies = new Set(), ord = [], five = [];
    for (let v = 1; v <= SEEDS; v++) { let r; try { r = build(id, lv, v); } catch (e) { ok(false, `${id} L${lv} copy ${v}: ${e.message}`); continue; } built++; const o = checkPage(id, lv, v, r.bodyHtml, r.extraPages, T); if (v <= 5) { copies.add(r.bodyHtml); inTitle(id, lv, r); const $ = cheerio.load(r.bodyHtml, null, false); $('style').remove(); five.push(tasks($)); } if (v <= 2) ord.push(o); }
    if (SEEDS >= 5) fiveCopies(id, lv, five); if (SEEDS >= 5) ok(copies.size === 5, `${id} L${lv}: only ${copies.size} of five copies differ`);
    if (ord.length === 2 && ord[0].split(' ').length >= 3) ok(ord[0] !== ord[1], `${id} L${lv}: copies 1 and 2 share the answer order ${ord[0]}`);
  }
  if (SEEDS >= 50) tells(T); console.log(`pages: ${built} built, ${pass} checks, ${fails} faults`);

  let poisons = 0, killed = 0, controls = 0, clean = 0;
  const judge = (name, fn, re) => { sink = []; try { fn(); } catch (e) { sink.push('threw ' + e.message); } const got = sink; sink = null; if (re === null) { controls++; if (!got.length) clean++; else { fails++; console.log(`FAIL control ${name}: ${got[0]}`); } } else { poisons++; if (got.some((m) => re.test(m))) killed++; else { fails++; console.log(`FAIL poison not killed: ${name} (${got[0] || 'nothing'})`); } } };
  const poisoned = (id, lv, mut, st = null) => { const r = build(id, lv, 1), $ = cheerio.load(r.bodyHtml, null, false); let ex = r.extraPages; if (mut) { const x = mut($); if (x) ex = x; } checkPage(id, lv, 1, $.html(), ex, null, st); };
  if (!NO_POISON && !ONLY.length) {
    for (const id of IDS) for (const lv of [1, 2, 3]) judge(`${id} L${lv}`, () => poisoned(id, lv), null);
    const P = (n, id, lv, mut, re) => judge(n, () => poisoned(id, lv, mut), re), add = (h) => ($) => { $('[data-no-stage]').append(h); }, c1 = ($, p) => { const e = $(`[data-no-calc^="${p}:"]`).first(); if (!e.length) throw new Error('poison finds no ' + p); return e; }, flip = (e, k) => { e.attr('data-c3-key', k); };
    const swap = (e) => { const x = e.find('[data-c3-right="0"]').first(); e.find('[data-c3-right="1"]').attr('data-c3-right', '0'); x.attr('data-c3-right', '1'); flip(e, x.attr('data-c3-opt')); };
    const inv = (e) => flip(e, e.attr('data-c3-key').replace(/[01]/g, (x) => (x === '1' ? '0' : '1')));
    P('two right options', 'G1-582', 1, ($) => { c1($, 'tunne').find('[data-c3-right="0"]').first().attr('data-c3-right', '1'); }, /2 right options/);
    P('no right option', 'G1-582', 1, ($) => { c1($, 'tunne').find('[data-c3-right="1"]').attr('data-c3-right', '0'); }, /0 right options/);
    P('an option twice', 'G1-582', 1, ($) => { const q = c1($, 'tunne').find('[data-c3-opt]'); q.eq(1).attr('data-c3-opt', q.eq(0).attr('data-c3-opt')); }, /option twice/);
    P('a letter of a later lesson', 'G1-710', 1, add('<p data-no-read="1">omena</p>'), /reads «omena»/);
    P('ä before its lesson', 'G1-716', 2, add('<p data-no-read="1">käsi</p>'), /reads «käsi»/);
    P('a double consonant before its lesson', 'G1-163', 2, add('<p data-no-read="1">kukka</p>'), /reads «kukka»/);
    P('b f g before their lesson', 'G1-884', 2, add('<p data-no-read="1">bussi</p>'), /reads «bussi»/);
    P('two consonants at the start before their stage', 'G1-685', 1, add('<p data-no-read="1">traktori</p>'), /reads «traktori»/);
    P('a word written too early', 'G1-714', 3, add('<div data-no-write="kynä"></div>'), /writes «kynä»/);
    judge('a page before its letters', () => { const l = [...LESSONS.filter((p) => pagesOf(p).includes('G1-884')), ...LESSONS.filter((p) => !pagesOf(p).includes('G1-884'))]; poisoned('G1-884', 1, null, stageOf('G1-884', l)); }, /its lesson stands at vaihe 1/);
    judge('a spring page in the unit of syllables', () => { poisoned('G1-745', 1, null, 8); }, /its lesson stands at vaihe 8/);
    P('a wrong division', 'G1-739', 1, ($) => { $('[data-no-read]').first().text('om-e-na'); }, /«om-e-na» is divided o-me-na/);
    P('a wrong number of syllables', 'G1-008', 2, ($) => { const e = c1($, 'tavuja'); flip(e, '7'); }, /the gate finds/);
    P('a syllable line in a diphthong', 'G1-008', 2, ($) => { const e = c1($, 'viivat'); e.attr('data-no-calc', 'viivat:koira'); flip(e, 'ko-i-ra'); }, /the gate finds koi-ra/);
    P('a wrong length', 'G1-495', 1, ($) => { swap(c1($, 'vokaali')); }, /the other length/);
    P('long vowels marked wrong', 'G1-495', 1, ($) => { inv($('[data-no-calc="pitkät"]')); }, /another marking/);
    P('a wrong word for the picture', 'G1-005', 1, ($) => { swap(c1($, 'kesto')); }, /the gate finds/);
    P('a word spelled wrong is right', 'G1-552', 1, ($) => { swap(c1($, 'oikein')); }, /the gate finds/);
    P('a wrong sound place', 'G1-711', 2, ($) => { swap(c1($, 'paikka')); }, /the other place/);
    P('a wrong sound', 'G1-714', 1, ($) => { inv(c1($, 'kuulen')); }, /another marking/);
    P('a wrong rhyme', 'G1-736', 1, ($) => { c1($, 'riimi').attr('data-no-calc', 'riimi:lamppu'); }, /no rhyme/);
    P('a wrong number of words', 'G1-730', 1, ($) => { const e = c1($, 'sanoja'); flip(e, String(Number(e.attr('data-c3-key')) + 1)); }, /the gate finds/);
    P('a one-syllable word beside «tavu»', 'G1-685', 1, ($) => { const e = $('[data-no-calc^="nimi:"]').filter((i, x) => $(x).attr('data-c3-key') === 'sana').first(); e.attr('data-no-calc', 'nimi:kuu').find('[data-c3-right="0"]').first().attr('data-c3-opt', 'tavu'); }, /is also tavu/);
    P('a wrong number of letters', 'G1-685', 3, ($) => { const e = c1($, 'kirjaimia'); flip(e, '9'); }, /the gate finds/);
    P('a box too few', 'G1-806', 3, ($) => { c1($, 'kirjaimet').find('[data-no-box]').first().remove(); }, /letters, \d+ boxes/);
    P('a wrong end mark', 'G1-718', 2, ($) => { swap(c1($, 'merkki')); }, /the other mark/);
    P('a compound written apart', 'G1-730', 3, ($) => { swap(c1($, 'yhteen')); }, /written apart/);
    P('a wrong key on the keyboard', 'G1-743', 3, ($) => { flip(c1($, 'oikealla'), 'Q'); }, /the gate finds/);
    P('a nominative after Pidän', 'G1-740', 2, ($) => { swap(c1($, 'pidan')); }, /nominative after Pidän/);
    P('a tick', 'G1-745', 1, add('<span>✓</span>'), /forbidden/); P('a cross', 'G1-745', 1, add('<span>✗</span>'), /forbidden/);
    P('«lause» for virke', 'G1-718', 1, add('<span>Lue lause.</span>'), /forbidden/);
    P('foreign quotation marks', 'G1-888', 1, add('<span>«Hei»</span>'), /forbidden/);
    P('broken text', 'G1-741', 1, add('<span>undefined</span>'), /forbidden/);
    P('an open slot', 'G1-737', 1, add('<div data-s1-slot="x"></div>'), /slot/);
    P('no teacher page', 'G1-741', 1, () => [{ bodyHtml: '' }], /no teacher page/);
    P('all answers are yes', 'G1-745', 3, ($) => { $('[data-no-calc^="oikein:"]').each((i, e) => { $(e).attr('data-c3-key', 'kyllä').find('[data-c3-opt]').each((j, o) => { $(o).attr('data-c3-right', $(o).attr('data-c3-opt') === 'kyllä' ? '1' : '0'); }); }); }, /every answer is kyllä/);
    const tp = (html) => () => [{ bodyHtml: '<p>Mitä oppilas oppii?</p><p>Ratkaisut</p>' + '<p>Teksti opettajalle.</p>'.repeat(12) + `<p>${html}</p>` }];
    P('no comma before «ennen kuin»', 'G1-739', 1, add('<span>Lue teksti ennen kuin vastaat.</span>'), /no comma before/); P('no comma before «ennen kuin» on the teacher page', 'G1-739', 1, tp('Sano sana ennen kuin oppilas kirjoittaa.'), /teacher page: no comma before/);
    judge('«Mutta ennen kuin» needs no comma', () => poisoned('G1-739', 1, add('<span>Mutta ennen kuin satu alkoi, karhu nukkui.</span>')), null);
    P('a question without its mark', 'G1-739', 1, tp('”Kuka vei nenän”, ihmetteli koira.'), /without its question mark/); P('a question with -ko without its mark', 'G1-739', 1, tp('”Kuuletko sinäkin sen”, hän kuiskasi.'), /without its question mark/);
    P('a comma after a full stop in the solutions', 'G1-739', 1, tp('Kissa nukkuu., Orava hyppii oksalla.'), /two punctuation marks/); P('a full stop after a question mark', 'G1-739', 1, tp('Kuka asuu ladossa?.'), /two punctuation marks/);
    P('a j with a short tail', 'G1-724', 1, ($) => { $('[data-no-stage]').append('<svg><path d="M 56 44 C 56.00 45.50 40.80 96.00 39.57 95.85"/></svg>'); }, /a tail \(y, j\)/);
    P('a letter model without strokes', 'G1-724', 1, ($) => { const v = $('[data-no-strokes="J"] svg').first(); if (!v.length) throw new Error('no J'); v.empty().attr('data-no-guides', '0'); }, /letter model of «J» is not whole/);
    P('a J with a bar on top', 'G1-724', 1, ($) => { const v = $('[data-no-strokes="J"] svg').first(); v.append('<path d="M 1 1 L 9 1"/><polyline points="1,1 9,1"/><text>1</text><text>2</text>').attr('data-no-guides', '2'); }, /letter model of «J» has 2 strokes/);
    P('a capital in a loose word', 'G1-739', 1, add('<span data-no-together="Kilpikonna">Kil-pi-kon-na</span>'), /a loose word with a capital/); judge('a name keeps its capital', () => poisoned('G1-739', 1, add('<span data-no-together="Nooran">Noo-ran</span>')), null);
    P('a file name on the teacher page', 'G1-739', 1, tp('tonttu, hospital/bandage, aurinko'), /file name of a picture/); P('null on the teacher page', 'G1-739', 1, tp('1a null'), /broken text on the teacher page/);
    P('a picture that rhymes', 'G1-736', 1, add('<span>Mikä kuva rimmaa ensimmäisen kuvan kanssa?</span>'), /pictures do not rhyme/); P('a letter that stands', 'G1-731', 1, add('<span>Mikä kirjain seisoo perusviivalla?</span>'), /not Finnish/); P('the winter\u2019s hedgehog', 'G1-745', 1, add('<span>Talven siili nukkuu.</span>'), /not Finnish/); P('a Sámi greeting', 'G1-680', 1, add('<span>Bures</span>'), /Sámi greeting/);
    const row = (p, sig = 'x' + p.join()) => [{ sig, pos: p.map((x) => [2, x]) }];
    judge('the same task on two copies', () => fiveCopies('G1-739', 1, [row([0, 1, 1], 'a'), row([1, 0, 1], 'b'), row([1, 1, 0], 'c'), row([0, 0, 1], 'a'), row([0, 1, 0], 'e')]), /have the same task/);
    judge('the answer in the same place on all copies', () => fiveCopies('G1-739', 1, [[0, 1], [0, 0], [0, 1], [0, 0], [0, 1]].map((p, i) => row(p, 's' + i))), /same place in all copies/);
    judge('four rows 1-2-2-1', () => fiveCopies('G1-739', 1, [[0, 1, 1, 0], [1, 0, 1, 1], [0, 0, 1, 0], [1, 1, 0, 1], [0, 1, 0, 0]].map((p, i) => row(p, 's' + i))), /four rows run 1-2-2-1/);
    judge('five good copies', () => fiveCopies('G1-739', 1, [[1, 0, 1, 1], [0, 1, 0, 0], [1, 1, 0, 1], [0, 0, 1, 0], [1, 0, 0, 0]].map((p, i) => row(p, 's' + i))), null);
    judge('a page before its letters: G1-001 before Y Ö D', () => { const l = [...LESSONS.filter((p) => !pagesOf(p).includes('G1-725'))], at = l.findIndex((p) => pagesOf(p).includes('G1-001')); poisoned('G1-001', 1, null, stageOf('G1-001', l.slice(0, at + 1))); }, /its lesson stands at vaihe/);
    judge('a title half too long', () => ok(!longHalf('Kevät: suunnittelemme\u00a0yhdessä\u00a0hienon\u00a0esityksen').length, 'too long'), /too long/);
    judge('tell of place', () => tells({ pos: { 'x|1|a|3': [900, 50, 50] }, len: {}, yn: {} }), /tell of place/);
    judge('tell of length in a type', () => tells({ pos: {}, len: { x: [260, 499] }, yn: {} }), /at most 50/);
    judge('tell of length in the batch, high', () => tells({ pos: {}, len: { x: [450, 1000] }, yn: {} }), /28-38/); judge('tell of length in the batch, low', () => tells({ pos: {}, len: { x: [200, 1000] }, yn: {} }), /28-38/);
    judge('the same yes and no in every copy', () => tells({ pos: {}, len: {}, yn: { 'x|1|3': new Set(['kyllä ei kyllä']) } }), /same places/);
    judge('no tell', () => tells({ pos: { 'x|1|a|3': [340, 330, 330] }, len: { x: [330, 1000] }, yn: { 'x|1|3': new Set(['a', 'b']) } }), null);
    judge('the answer in the title', () => { const r = build('G1-739', 1, 1); r.bodyHtml = r.bodyHtml.replace(/data-c3-key="[^"]*"/, 'data-c3-key="vastaus"'); inTitle('G1-739', 1, r); }, /stands in the title/);
  }

  if (!NO_RENDER) {
    const puppeteer = require(require.resolve('puppeteer', { paths: [WG] })), { renderInstance } = require(path.join(WG, 'render', 'render-instance.js')), { runLints } = require(path.join(WG, 'qa', 'lints.js'));
    const OUTD = path.join(require('os').tmpdir(), 'verify-fi-lit-1'); fs.mkdirSync(OUTD, { recursive: true });
    let browser = await puppeteer.launch({ headless: 'new' }), pg = await browser.newPage(), rendered = 0;
    const shot = async (id, lv, v) => renderInstance({ type: types[id], theme: null, unit: null, difficulty: lv, locale: 'fi', strings: withLevelInstruction(resolveStrings(id, 'fi', types[id]), id, lv, 'fi'), variant: v, page: pg, outDir: OUTD, baseName: 'page' });
    try {
      for (const id of IDS.filter((k) => !RENDER_IDS.length || RENDER_IDS.includes(k))) for (const lv of [1, 2, 3]) for (const v of [1, 2, 3, 4, 5]) {
        let r, err; for (let go = 0; go < 3; go++) { err = null; try { r = await shot(id, lv, v); } catch (e) { err = e; if (!/clos|detach|crash/i.test(e.message)) break; try { await browser.close(); } catch (x) { /* gone */ } browser = await puppeteer.launch({ headless: 'new' }); pg = await browser.newPage(); continue; } break; }
        const w = `${id} L${lv} copy ${v} rendered`; if (err) { ok(false, `${w}: ${err.message}`); continue; } rendered++;
        [].concat(r.qa.lints || [], r.qa.verify || []).map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).slice(0, 4).forEach((x) => ok(false, `${w}: ${x}`));
      }
      console.log(`render: ${rendered} pages`);
      if (!NO_POISON && !ONLY.length) {
        const id = 'G1-582'; await shot(id, 1, 1); const b0 = await pg.evaluate(() => document.querySelector('main.ws-body').innerHTML);
        const vfy = async () => [].concat(await types[id].verify(pg), await runLints(pg, { gradeBand: 'G1' })).map((x) => (typeof x === 'string' ? x : JSON.stringify(x)));
        const c0 = await vfy(); controls++; if (!c0.length) clean++; else { fails++; console.log('FAIL control of the rendered page: ' + c0[0]); }
        const PR = async (name, fn, re) => { await pg.evaluate((h) => { document.querySelector('main.ws-body').innerHTML = h; }, b0); await pg.evaluate(fn); const got = await vfy(); poisons++; if (got.some((x) => re.test(x))) killed++; else { fails++; console.log(`FAIL poison not killed: ${name} (${got[0] || 'nothing'})`); } };
        await PR('stack too tall', () => { const d = document.createElement('div'); d.setAttribute('data-dk-box', ''); d.style.cssText = 'height:260px;width:100px;flex:none;background:#F5E9D2'; document.querySelector('[data-dk]').appendChild(d); }, /stack|below|body/);
        await PR('stack too short', () => { const r = document.querySelector('[data-dk]'); r.style.minHeight = '0'; const d = [...r.children].filter((c) => c.tagName !== 'STYLE'); d.slice(1).forEach((c) => c.remove()); }, /stack/);
        await PR('a text out of its card', () => { const c = document.querySelector('.l2-card .no-t, .l2-card .no-chip'); c.textContent = 'hyvin pitkä teksti, joka ei millään mahdu tähän pieneen korttiin, vaan jatkuu ja jatkuu yli sivun reunan asti'; }, /out of|cut off|overflow|clip/);
        await PR('a title that breaks inside a word', () => { document.querySelector('.ws-title').textContent = 'Virkkeetttttttttttttttttttttttttttttttttttttttttttttttttttttttttt'; }, /title breaks inside a word/);
        await PR('a colour outside the palette', () => { document.querySelector('[data-dk] .no-t, [data-dk] .no-chip').insertAdjacentHTML('beforeend', '<svg width="6" height="6" viewBox="0 0 6 6"><rect width="6" height="6" fill="#12AB56"/></svg>'); }, /palette|colou?r/);
      }
    } finally { try { await browser.close(); } catch (e) { /* closed */ } }
  }
  if (!NO_POISON && !ONLY.length) console.log(`poisons: ${killed}/${poisons} killed; controls: ${clean}/${controls} clean`);
  for (const [k, n] of seenMsg) if (n > 1 && seenMsg.size < 30) console.log(`  x${n} ${k.slice(0, 110)}`);
  console.log(fails ? `verify-fi-lit-1: ${fails} fault(s)` : 'verify-fi-lit-1: all checks pass'); process.exit(fails ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
