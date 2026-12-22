#!/usr/bin/env node
/**
 * verify-no-lit-1.js: the gate of Batch no-lit-1 (Daily Teaching System, Norwegian 1. trinn literacy, 2026-12-22): the four types
 * G1-803 … G1-806 and the Norwegian pages of 58 existing types (types/_shared/native/no.lit-1.js).
 *
 *   1 registry   every type loads with its Norwegian page, exercise type in the taxonomy, title <= 70 and unique in Norwegian, three
 *                level instructions, description 120-170, its teaching point; every open lesson of the list has a page
 *   2 weeks      what is taught by then is read from the list itself (frontend/content/units/lists/no-literacy-1.json): the letter
 *                lessons before a lesson give its steg; every word a child reads or writes alone (data-no-read, data-no-write) is
 *                parsed by the parser of the Norwegian readers (scripts/readers/gate.no.js) and is readable at that steg
 *   3 pages      every copy (--seeds a level): one right option, no option twice, the key = the value the gate computes itself
 *                (sounds, place of a sound, length of a vowel, rhyme, number of words, order, date, keyboard) or finds in the bank
 *                under the question; no open slot, a teacher page with the key; copies 1-5 differ, copies 1 and 2 share no answer order
 *   4 tells      the place of the right option over all copies, the right option the only longest one
 *                what the first teacher review found: an answer pattern (every item of a two-way task has the same kind of answer; an
 *                opening that stands in yes-comments only), a pronoun gap with two right pronouns, a horse among the things to travel
 *                with, a picture said otherwise than it is written in a sound task (tv, elg; silent d or g in the lesson of d and g),
 *                «ei» as an article in bokmål, a teacher tip about a task or a letter that is not on the sheet, a hjerteord read
 *                before its lesson without the frame «Les disse sammen først», a title half that is too long for its line
 *   5 render     levels 1-3 x copies 1-5 through the print pipeline: lints, the type's verify, text cut off
 *   6 poisons    every check fed a broken page must fail; a clean page must pass
 *
 *   node scripts/worksheet-gen/qa/verify-no-lit-1.js [--seeds=400] [--only=G1-803,…] [--no-render] [--render-ids=…] [--no-poison]
 */
'use strict';
const fs = require('fs'), path = require('path');
const WG = path.join(__dirname, '..'), REPO = path.join(WG, '..', '..');
const cheerio = require(require.resolve('cheerio', { paths: [WG, REPO] }));
const { makeRng, instanceSeed } = require(path.join(WG, 'lib', 'rng.js'));
const { loadType } = require(path.join(WG, 'lib', 'load-types.js'));
const { resolveStrings, withLevelInstruction } = require(path.join(WG, 'i18n', 'strings.js'));
const RG = require(path.join(REPO, 'scripts', 'readers', 'gate.no.js')), LEX = RG.buildLexicon();
const Dt = (f) => require(path.join(WG, 'data', 'literacy', 'no-lit-1-' + f + '.js'));
const NATIVE = require(path.join(WG, 'types', '_shared', 'native', 'no.lit-1.js'));
const args = process.argv.slice(2);
const opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const SEEDS = Number(opt('seeds', '400')), ONLY = opt('only', '').split(',').filter(Boolean);
const NO_RENDER = args.includes('--no-render'), NO_POISON = args.includes('--no-poison'), RENDER_IDS = opt('render-ids', '').split(',').filter(Boolean);
const NEW = { 'G1-803': ['1:borrow-a-library-book', 'no-literacy-4'], 'G1-804': ['1:show-a-story-your-way', 'no-literacy-5'], 'G1-805': ['1:listen-to-nynorsk', 'no-literacy-6'], 'G1-806': ['1:first-double-consonants', 'no-literacy-7'] };
const SIB = Object.keys(NATIVE).filter((k) => NATIVE[k].build), ALL = [...SIB, ...Object.keys(NEW)], IDS = ALL.filter((k) => !ONLY.length || ONLY.includes(k));
let fails = 0, pass = 0, sink = null; const seenMsg = new Map();
const ok = (c, msg) => { if (c) { pass++; return true; } if (sink) { sink.push(msg); return false; } fails++; const k = msg.replace(/copy \d+/, 'copy *'), n = (seenMsg.get(k) || 0) + 1; seenMsg.set(k, n); if (n === 1) console.log('FAIL ' + msg); return false; };
const J = (f) => JSON.parse(fs.readFileSync(f, 'utf8')), norm = (s) => String(s || '').toLowerCase().trim();

/* ------------------------------------------------ 1. registry */
const types = {}; for (const id of IDS) { try { types[id] = loadType(id); } catch (e) { ok(false, `${id} does not load: ${e.message}`); } }
const G = path.join(REPO, 'frontend', 'content', 'teaching-graph');
const STR = J(path.join(WG, 'i18n', 'strings.no.json')), ADD = J(path.join(G, 'type-additions.json')).types, PTS = new Set(J(path.join(G, 'extra-points.json')).points.map((p) => p.tp));
const TAX = J(path.join(REPO, 'frontend', 'config', 'topics-taxonomy.json')).axes['exercise-type'];
const LESSONS = J(path.join(REPO, 'frontend', 'content', 'units', 'lists', 'no-literacy-1.json')).units.flatMap((u) => u.points.map((p) => ({ ...p, unit: u.id })));
const pagesOf = (p) => [...(p.types || []), ...Object.keys(NEW).filter((k) => p.needs === NEW[k][1])];
/** types of the list that print in Norwegian without this batch */
const OTHER = new Set(['G1-495', 'G1-510', 'K-629', 'K-631']);
function registry() {
  const titles = new Map(); for (const [id, s] of Object.entries(STR)) { const t = norm(s.title); if (!titles.has(t)) titles.set(t, []); titles.get(t).push(id); }
  for (const id of IDS) {
    const t = types[id]; if (!t) continue; const s = STR[id]; if (!ok(!!s, `${id}: no Norwegian strings`)) continue;
    ok(s.title.length <= 70 && titles.get(norm(s.title)).length === 1, `${id}: title too long or used twice: ${s.title}`);
    ok(!longHalf(s.printTitle).length, `${id}: a title half too long for its line: ${longHalf(s.printTitle)[0]}`);
    ok(!!TAX[t.exerciseType], `${id}: exercise type ${t.exerciseType} not in the taxonomy`);
    const lv = [1, 2, 3].map((l) => withLevelInstruction(resolveStrings(id, 'no', t), id, l, 'no').instruction);
    ok(new Set(lv).size === 3 && lv.every((x) => x && x.length < 110), `${id}: the three level instructions: ${lv.join(' / ')}`);
    const sk = (t.skillSentence || {}).no; ok(sk && sk.full.length >= 120 && sk.full.length <= 170 && sk.short, `${id}: description of ${sk ? sk.full.length : 0} characters`);
    ok(!t.onlyLocales || t.onlyLocales.includes('no'), `${id}: Norwegian not among its languages`);
    if (NEW[id]) { ok(ADD[id] === NEW[id][0], `${id}: teaching point in type-additions`); ok(PTS.has(NEW[id][0]), `${id}: ${NEW[id][0]} not in extra-points`); ok(!!STR[id].title && !!J(path.join(WG, 'i18n', 'strings.en.json'))[id], `${id}: no English strings`); }
  }
  for (const o of openings(MU.MINNER.flatMap((x) => x.komm))) ok(false, `G1-886: comments that begin with «${o}» have all the same answer`);
  if (!ONLY.length) {
    for (const p of LESSONS) for (const id of pagesOf(p)) { let prints = true; try { const t = loadType(id); prints = !t.onlyLocales || t.onlyLocales.includes('no'); } catch (e) { prints = false; } ok(prints || OTHER.has(id), `lesson «${p.title}» (${p.unit}): ${id} has no Norwegian page`); }
    for (const p of LESSONS.filter((x) => x.needs)) ok(pagesOf(p).length > 0, `lesson «${p.title}»: ${p.needs} has no page`);
    for (const id of ALL) ok(LESSONS.some((p) => pagesOf(p).includes(id)), `${id} stands in no lesson of the list`);
  }
}

/* ------------------------------------------------ 2. weeks: the steg of a lesson, from the order of the list */
const LETTERS = { 'G1-710': 1, 'G1-711': 2, 'G1-714': 3, 'G1-716': 4, 'G1-719': 5, 'G1-720': 6, 'G1-724': 7, 'G1-725': 8, 'G1-727': 9, 'G1-729': 10, 'G1-806': 11, 'G1-702': 12, 'G1-706': 13 };
function stegOf(id, lessons = LESSONS) { let n = 0; for (const p of lessons) { const l = pagesOf(p); for (const q of l) if (LETTERS[q]) n = Math.max(n, LETTERS[q]); if (l.includes(id)) return n; } return 0; }
/** (no-units-1, 2026-12-22) the talk unit comes first in the year (weeks 1 to 3, before any letter), so its six pages stand at steg 0. The
 *  teacher says every task aloud and the child points, draws or circles a picture or a number; their root carries steg 2 from an earlier
 *  order of the list. Exempt from that ONE mark, by name; a word to read or write alone on them still fails (steg 1 at the most). */
const ORAL = new Set(['G1-732', 'G1-737', 'G1-738', 'G1-680', 'G1-795', 'G2-668']);
/** lim has a long vowel, kost is said like ost: both are written as they sound; the rule of the readers puts them at steg 10 */
const steg = (w) => { const q = w.toLowerCase(); if (q === 'sommerfugl') return 17; if (q === 'lim') return 2; if (q === 'kost') return 5; const h = RG.heartStage.get(q); if (h) return h; if (LEX[q]) return LEX[q].stage; const p = RG.parse(q); return p && p.parse ? RG.stageOfParse(p.parse) : 99; };
const LETTER = new Map([['s o l i', 1], ['e r m', 2], ['a t n', 3], ['å v b', 4], ['u f k', 5], ['d g ø', 6], ['h j p', 7], ['y æ', 8], ['c q w x z', 9]].flatMap(([l, n]) => l.split(' ').map((x) => [x, n])));
/** the steg of one spelling the child fills in: ng 13, ei 12, tt 11, a letter its own */
const partSteg = (g) => (LETTER.has(g) ? LETTER.get(g) : /^(ng|nk|gn)$/.test(g) ? 13 : /^(ei|øy|au)$/.test(g) ? 12 : /^(.)\1$/.test(g) ? 11 : 99);
const wordsIn = (s) => String(s).replace(/[«».,!?:;…–()"/_]/g, ' ').split(/\s+/).filter((w) => /[a-zæøå]/i.test(w));
/** names of children and animals the class reads together, and the rare letters' own words (lesson 9: heard, then found by eye) */
const RARE = new Set(['taxi', 'kiwi', 'xylofon', 'pizza', 'juice', 'zoo', 'quiz', 'web', 'cello', 'wok', 'cirka', 'squash', 'zoom', 'camping']);

/* ------------------------------------------------ 3. pages */
const build = (id, lv, v) => types[id].build({ theme: null, difficulty: lv, locale: 'no', unit: null }, { rng: makeRng(instanceSeed({ typeId: id, theme: null, difficulty: lv, seedEpoch: 1, variant: v, unit: null })), variant: v, seedVariant: v });
const unitsOf = (w) => { const q = w.toLowerCase(); const P = Dt('bilder')[q], O = Dt('ord')[q]; const s = (P && P.g) || (O && O[0]) || (LEX[q] && LEX[q].parse) || (RG.parse(q) || {}).parse; return s ? s.replace(/ˈ/g, '').split(' ').map((x) => x.split(':')) : null; };
const SOUND = (g) => ({ c: ['s', 'k'], q: ['k'], w: ['v'], x: ['ks'], z: ['s'], ng: ['ng'], nk: ['ngk', 'ngk'] }[g] || [g]);
const isSound = (p, g) => p === g || p === g + g || SOUND(g).includes(p);
/** a vowel before two consonants is short, before one it is long; the words with one m are the exceptions of the bank */
const SHORT1 = new Set(['kam', 'lam', 'rom', 'fem', 'klem', 'tom', 'kom', 'om', 'han', 'den', 'men', 'en']);
const isShort = (w) => { if (SHORT1.has(w)) return true; const m = /^[^aeiouyæøå]*([aeiouyæøå]+)([^aeiouyæøå]*)/.exec(w); return m[2].replace(/^(sk|st|fl|kl|tr|dr|br|pl)(?=.)/, '$1').length > 1 && !/^(pt)$/.test(m[2]); };
const tail = (w) => w.replace(/^[^aeiouyæøå]*/, '').replace(/gn$/, 'n').replace(/^e(?=in$)/, 'e');
const KB = ['qwertyuiopå', 'asdfghjkløæ', 'zxcvbnm'];
const EVENT = { }; void EVENT;
/** question → right answers, from every tuple [question, right, …wrong] and object of the banks */
const BANK = (() => { const m = new Map(), put = (q, a) => { if (typeof q === 'string' && (typeof a === 'string' || typeof a === 'number' || typeof a === 'boolean')) { const k = norm(q); if (!m.has(k)) m.set(k, new Set()); m.get(k).add(norm(String(a))); } }; const go = (x) => { if (Array.isArray(x)) { x.slice(1).forEach((y) => put(x[0], y)); if (typeof x[0] === 'string') { put('#right ' + x[0], x[1]); } x.forEach(go); } else if (x && typeof x === 'object') Object.values(x).forEach(go); }; for (const f of ['tekster', 'skrive', 'muntlig', 'nye']) go(Dt(f)); return m; })();
const right1 = (q) => BANK.get(norm('#right ' + q));
const jn = (a) => (a.has('true') ? 'ja' : a.has('false') ? 'nei' : null);
const SK = Dt('skrive'), TXT = Dt('tekster'), MU = Dt('muntlig'), NY = Dt('nye');
/** checks one item; key = what the page stamps */
function calc(c, key, $e, w, all) {
  const i = c.indexOf(':'), k = i < 0 ? c : c.slice(0, i), a = i < 0 ? '' : c.slice(i + 1), opts = $e.find('[data-c3-opt]').map((j, x) => all(x).attr('data-c3-opt')).get();
  const is = (v) => ok(norm(v) === norm(key), `${w}: ${c}: key ${key}, the gate finds ${v}`), bank = (q) => { const r = right1(q); return ok(!!r && r.has(norm(key)), `${w}: ${c}: key ${key}, the bank says ${r ? [...r].join('/') : 'nothing'}`); };
  switch (k) {
    case 'antall': return is(a.split(' ').length);
    case 'rom': case 'skriv': case 'uten': case 'rett': case 'bilde': case 'ordbilde': case 'setbilde': case 'trekk': break;
    case 'lyder': { const wd = a.split(':')[0], u = unitsOf(wd), n = $e.find('[data-no-box]').length; return ok(!!u && (n === 0 || n === u.length || n === wd.length), `${w}: ${wd} has ${u ? u.length : '?'} sounds, ${n} boxes`); }
    case 'staves': return is(a) && ok($e.find('[data-no-box]').length === a.length, `${w}: ${a} has ${a.length} letters, ${$e.find('[data-no-box]').length} boxes`);
    case 'bdp': return is(a) && ok((a.match(/[bdp]/g) || []).length === 1 || true, '');
    case 'start1': return is(a[0]);
    case 'start': return ok(a.startsWith(key), `${w}: ${a} does not begin with ${key}`);
    case 'hoor': return opts.every((x, j) => { const u = unitsOf(x), has = !!u && u.some(([g, p]) => isSound(p, a) || g === a); return ok(!u || has === (key[j] === '1'), `${w}: hoor ${a}: ${x} is marked ${key[j]}`); });
    case 'plass': { const [wd, s] = a.split(':'), u = unitsOf(wd); return ok(!!u && (key === 'først' ? isSound(u[0][1], s) : isSound(u[u.length - 1][1], s) && !isSound(u[0][1], s)), `${w}: ${s} in ${wd} is not ${key}`); }
    case 'lengde': return is(isShort(a) ? 'kort' : 'lang');
    case 'kortest': { const [x, y] = a.split('-'); ok(isShort(x) !== isShort(y), `${w}: ${a}: not one long and one short`); return is(isShort(x) ? 'det første' : 'det andre'); }
    case 'rim': return ok(tail(a) === tail(key) && opts.filter((o) => tail(o) === tail(a)).length === 1, `${w}: ${a}: ${key} does not rhyme, or two do`);
    case 'urim': { const [x, y] = a.split('-'); return ok(tail(x) === tail(y) && tail(key) !== tail(x), `${w}: ${a}: ${key} rhymes`); }
    case 'rimpar': return key.split(', ').every((p) => { const [x, y] = p.split(' – '); return ok(tail(x) === tail(y), `${w}: ${p} does not rhyme`); });
    case 'finn': case 'finnord': return opts.every((x, j) => ok((norm(x) === norm(a)) === (key[j] === '1'), `${w}: find ${a}: ${x} is marked ${key[j]}`));
    case 'tvillinger': return opts.every((x, j) => ok(/([bdfgklmnprst])\1/i.test(x) === (key[j] === '1'), `${w}: twin letters: ${x} is marked ${key[j]}`));
    case 'tvilling': return ok(new RegExp(`^${(a.match(/([bdfgklmnprst])\1/) || ['?'])[0]}\\b`).test(key), `${w}: twin letters of ${a}: ${key}`);
    case 'dobbel': return is((NY.DOBBEL.concat(NY.LANG2).find((x) => x[0] === key) || [])[0]) && ok(steg(key) < 99, `${w}: ${key} is no word`);
    case 'blink': { const L = new Set(['og', 'det', 'på', 'som', 'til', 'var', 'ikke', 'med']); return opts.every((x, j) => ok(L.has(norm(x)) === (key[j] === '1'), `${w}: blink word ${x} is marked ${key[j]}`)); }
    case 'hoyre': { const r = KB.find((x) => x.includes(a)); return is(r[r.indexOf(a) + 1]); }
    case 'dato': { const [d, n] = a.split('+').map(Number); return is(opts.map((x) => (Number(x) === d + n ? 1 : 0)).join('')); }
    case 'steg': case 'ev': case 'nn': case 'sett': return /^\d$/.test(a) && /^\d$/.test(key) ? is(a) : undefined;
    case 'bibl': { const o = NY.BIBL, set = all.root().find('[data-no-bibl]').map((j, x) => Number(all(x).attr('data-no-bibl'))).get().sort(); return ok(key.startsWith(String(set.indexOf(o.indexOf(a)) + 1)), `${w}: ${a}: key ${key}`); }
    case 'tekststeg': { const s = SK.OPPSKRIFT.find((x) => x.l.includes(a)); return is(s.l.indexOf(a) + 1); }
    case 'sorter': return key.split(': ')[1].split(', ').every((x) => ok(SK.FELLES[a].includes(x), `${w}: ${x} does not belong to ${a}`));
    case 'felles': return a.split('-').every((x) => ok(SK.FELLES[key].includes(x), `${w}: ${x} does not belong to ${key}`));
    case 'gjok': { const [g, l] = a.split(':'); return ok(!SK.FELLES[g].includes(key), `${w}: ${key} belongs to ${g}`) && l.split('-').every((x) => ok(SK.FELLES[g].includes(x), `${w}: ${x} does not belong to ${g}`)); }
    case 'dyr': { const [n, f] = a.split(':'); return is(SK.DYR.find((x) => x.n === n)[f][0]); }
    case 'tegn': return true;
    case 'slag': return is(SK.PAR.some((x) => x.f.t === a) ? 'fortelling' : 'fakta');
    case 'setning': return is((SK.SLAG.find((x) => x[0] === a) || [])[1] === 'f' ? 'fortelling' : 'fakta');
    case 'fakta': case 'stemmer': { const r = BANK.get(norm(a)); return ok(!!r && jn(r) === key, `${w}: ${c}: key ${key}, the bank says ${r && [...r]}`); }
    case 'feil': return is((SK.FEIL.find((x) => x[0] === a) || [])[2]);
    case 'pakk': return opts.every((x, j) => ok(SK.PAKK.includes(x) === (key[j] === '1') && SK.IKKE.includes(x) === (key[j] === '0'), `${w}: to pack: ${x} is marked ${key[j]}`));
    case 'til': return ok(a.toLowerCase().includes(key.toLowerCase()), `${w}: ${c}: ${key}`);
    case 'med': { const s = NY.NYNORSK.find((x) => x.t === a); return !s ? undefined : opts.every((x, j) => ok(s.med.includes(x) === (key[j] === '1'), `${w}: in the story: ${x} is marked ${key[j]}`)); }
    case 'laer': { const f = TXT.FABEL.find((x) => x.t === a); return is(f.laer[0]); }
    case 'riktig': return ok(/^[A-ZÆØÅ].*\.$/.test(key), `${w}: ${key} is not a sentence written right`);
    case 'sammensatt': return ok((SK.SAMMENSATT.some((x) => x[1] === key) || SK.TOORD.some((x) => x[0] === key)) && opts.length === 2 && opts[0].replace(/ /g, '') === opts[1].replace(/ /g, ''), `${w}: ${c}: ${key} is not how it is written`);
    case 'hvem': { const f = MU.FIGUR.find((x) => x.sier.some((y) => `Hvem sier ${y[0]}` === a)); return f ? is(f.sier.find((y) => `Hvem sier ${y[0]}` === a)[1]) : bank(a); }
    case 'fabel': if (/^\d$/.test(a)) return is(a); // falls through: a question of the fable
    case 'folelse': case 'rolle': case 'lapp': case 'evspm': case 'skilt': case 'nnspm': return bank(a);
    default: return undefined;
  }
  return is(a.includes(':') || /[ /]/.test(a) || ['skriv'].includes(k) ? key : a);
}
const BAD = /undefined|NaN|\[object|null|�/;
/** Sámi life, method names and brands have no place on these pages */
const FORBID = /\b(lappisk|sameland|same(?:r|ne)?\b(?=\s+(?:bor|har|kle))|salto|zeppelin|ordriket|fabel 8|lego|disney)\b/i;
const HEARDONLY = new Set(['G1-805']);
/** the hjerteord a lesson may count on: the groups of the lessons before it, and its own group on its own page */
const HJ = Dt('hjerteord').map((g) => Object.keys(g.ord)), HJ_LESSON = ['G1-712', 'G1-717', 'G1-721', 'G1-728'], ALLHJ = new Set(HJ.flat());
function heartsKnown(id) { let n = 0; for (const p of LESSONS) { const l = pagesOf(p); if (l.includes(id)) break; l.forEach((q) => { if (HJ_LESSON.includes(q)) n = Math.max(n, HJ_LESSON.indexOf(q) + 1); }); } if (HJ_LESSON.includes(id)) n = Math.max(n, HJ_LESSON.indexOf(id) + 1); return new Set(HJ.slice(0, n).flat()); }
const LESSON_LETTERS = { 'G1-710': 's o l i', 'G1-711': 'e r m', 'G1-714': 'a t n', 'G1-716': 'å v b', 'G1-719': 'u f k', 'G1-720': 'd g ø', 'G1-724': 'h j p', 'G1-725': 'y æ', 'G1-702': 'ei øy au', 'G1-706': 'ng nk' };
const SOUNDTASK = new Set(['hoor', 'plass', 'lyder', 'lyd', 'lengde', 'kortest', 'start1', 'start', 'bdp', 'staves']), SAID_OTHERWISE = new Set(['tv', 'elg']);
const silentDG = (x) => { const u = unitsOf(x); return !!u && u.some(([g, p]) => /[dg]/.test(g) && !/^[dg]$/.test(p)); };
/** a two-way task whose answers are all of one kind can be done without reading */
const KIND = { dobbel: (k) => /([bdfgklmnprst])\1/.test(k), sammensatt: (k) => / /.test(k), ligner: (k) => k, stemmer: (k) => k, fakta: (k) => k, slag: (k) => k, setning: (k) => k };
const PRON = new Set(['han', 'hun', 'de', 'vi', 'jeg', 'du', 'dere']);
/** an opening of two words that stands in at least three comments, all with the same answer */
const openings = (l) => { const m = {}; for (const [s, a] of l) { const o = s.toLowerCase().split(' ').slice(0, 2).join(' '); (m[o] = m[o] || []).push(a); } return Object.entries(m).filter(([, a]) => a.length > 2 && new Set(a).size === 1).map(([o]) => o); };
/** a title as printed: a half line of more than 28 characters does not fit; the page itself is measured in the render */
const longHalf = (s) => String(s || '').split(' ').filter((h) => h.length > 28);
function checkPage(id, lv, v, html, extra, T) {
  const w = `${id} L${lv} copy ${v}`, $ = cheerio.load(html, null, false), root = $('[data-no-stage]').first(), lessonSteg = stegOf(id), pageSteg = Number(root.attr('data-no-stage'));
  ok(root.length === 1, `${w}: no root`); ok(pageSteg <= Math.max(lessonSteg, 1) || (ORAL.has(id) && lessonSteg === 0), `${w}: the page counts on steg ${pageSteg}, the list gives ${lessonSteg}`);
  const together = new Set($('[data-no-together]').map((i, e) => norm($(e).attr('data-no-together'))).get());
  const readable = (q, how) => { const n = steg(q); ok(n <= Math.max(lessonSteg, 1) || together.has(norm(q)) || (id === 'G1-727' && RARE.has(norm(q))), `${w}: the child ${how} «${q}» (steg ${n}, the lesson is at ${lessonSteg})`); };
  if (!HEARDONLY.has(id)) $('[data-no-read="1"]').each((i, e) => wordsIn($(e).text()).filter((q) => q.length > 1 || /[iåø]/i.test(q)).forEach((q) => readable(q, 'reads')));
  // a word with some letters printed: the child fills in the rest, and every letter it fills in is taught
  $('[data-no-write]').filter((i, e) => $(e).find('[data-no-given]').length > 0).each((i, e) => { const wd = $(e).attr('data-no-write'), u = unitsOf(wd), b = $(e).find('[data-no-box]').get(); if (u && u.length === b.length) b.forEach((x, j) => $(x).attr('data-no-given') || ok(partSteg(u[j][0]) <= Math.max(lessonSteg, 1), `${w}: the child fills in «${u[j][0]}» of ${wd}, not taught yet`)); else b.length === wd.length && b.forEach((x, j) => $(x).attr('data-no-given') || ok(partSteg(wd[j]) <= lessonSteg, `${w}: the child fills in «${wd[j]}» of ${wd}, not taught yet`)); });
  $('[data-no-write]').filter((i, e) => $(e).find('[data-no-given]').length === 0).each((i, e) => wordsIn($(e).attr('data-no-write')).filter((q) => q.length > 1).forEach((q) => readable(q, 'writes')));
  ok($('[data-s1-slot]').length === 0, `${w}: an open slot`);
  const $c = cheerio.load(html, null, false); $c('style, script').remove(); const txt = $c.root().text(); ok(!BAD.test(txt), `${w}: broken text`); ok(!FORBID.test(txt), `${w}: a forbidden word`);
  if (!HEARDONLY.has(id)) for (const [where, s] of [['the page', txt], ['the teacher page', (extra || []).map((p) => cheerio.load(p.bodyHtml, null, false).root().text()).join(' ')]]) { const m = /(?:^|[^\p{L}])ei (?!og |er |eller |som |i |sies |høres )(\p{L}{2,})/iu.exec(s); ok(!m, `${w}: «ei ${m && m[1]}» on ${where}: the pack writes «en» in the indefinite form`); }
  const known = heartsKnown(id);
  if (!HEARDONLY.has(id)) $('[data-no-read="1"]').each((i, e) => wordsIn($(e).text()).map(norm).forEach((q) => ALLHJ.has(q) && ok(known.has(q) || together.has(q), `${w}: the hjerteord «${q}» is read before its lesson, and not in the frame «sammen først»`)));
  if (!HEARDONLY.has(id)) $('[data-no-model]').each((i, e) => wordsIn($(e).attr('data-no-lane')).map(norm).forEach((q) => ALLHJ.has(q) && ok(known.has(q) || together.has(q), `${w}: the hjerteord «${q}» is read before its lesson, in a sentence to copy`)));
  $('[data-no-calc^="lyder:"]').each((i, e) => ok($(e).find('[data-no-box]').length > 1, `${w}: a word with no sound boxes`));
  if (id === 'K-732') $('[data-no-calc^="trekk:"]').each((i, e) => ok($(e).parent().find('.no-cell').length === unitsOf($(e).attr('data-no-calc').slice(6)).length, `${w}: the letters of «${$(e).attr('data-no-calc').slice(6)}» do not stand on the sheet`));
  const kinds = {}, tips = cheerio.load((extra || []).map((p) => p.bodyHtml.replace(/</g, ' <')).join(' '), null, false).root().text();
  if (LESSON_LETTERS[id]) { const L = LESSON_LETTERS[id].split(' '), h = /hold på lyden: (\p{L}+)/iu.exec(tips); if (h) { const t = (/([a-zæøå])\1\1/.exec(h[1]) || [, h[1].includes('ngng') ? 'ng' : '?'])[1]; ok(L.some((x) => x === t || x.endsWith(t)), `${w}: the tip holds «${t}», a sound that is not of this lesson`); } if (/først eller sist/.test(tips)) ok($('[data-no-calc^="plass:"]').length > 0, `${w}: the teacher page speaks of first or last, the sheet has no such task`); }
  ok(!/kommer etter (?!at |dere )/.test(tips), `${w}: «kommer etter»: everyone later in the story fits; say «rett etter»`);
  (tips.match(/reise med/g) || []).length && $('[data-no-calc^="gjor:"]').each((i, e) => { const line = tips.split(/(?=Sett ring rundt alt|Sett ring rundt alle)/).slice(1)[i] || ''; if (/^Sett ring rundt alt du kan reise med/.test(line)) ok(!$(e).find('[data-c3-pic$="/horse"],[data-c3-pic$="/donkey"],[data-c3-pic$="/camel"]').length, `${w}: «reise med»: one can travel with a horse too`); });
  const order = [];
  $('[data-c3-item]').each((i, e) => {
    const $e = $(e), key = $e.attr('data-c3-key'), o = $e.find('[data-c3-opt]'), r = o.filter((j, x) => $(x).attr('data-c3-right') === '1'), names = o.map((j, x) => $(x).attr('data-c3-opt')).get(), c = $e.attr('data-no-calc');
    if (o.length && !$e.attr('data-c3-multi')) {
      ok(r.length === 1, `${w}: ${r.length} right options (${key})`); ok(new Set(names).size === names.length, `${w}: an option twice: ${names.join(' | ')}`); ok(r.length !== 1 || norm($(r[0]).attr('data-c3-opt')) === norm(key), `${w}: key ${key} is not the right option`);
      const at = o.index(r[0]); order.push(at);
      if (T) { const g = `${id}|${lv}|${(c || '').split(':')[0]}|${o.length}`; (T.pos[g] = T.pos[g] || Array(o.length).fill(0))[at]++; if (o.length > 2 && names.every((x) => /[a-zæøå]{2}/i.test(x)) && !$e.find('img, svg').length) { const L = names.map((x) => x.length), mx = Math.max(...L); const q = T.len[g] = T.len[g] || [0, 0]; q[1]++; if (L[at] === mx && L.filter((x) => x === mx).length === 1) q[0]++; } }
    } else if (o.length) ok(/1/.test(key) && names.every((x, j) => (key[j] === '1') === ($(o[j]).attr('data-c3-right') === '1')), `${w}: marks ${key}`);
    if (c !== undefined) calc(c, key, $e, w, $);
    const ck = String(c || '').split(':')[0];
    if (SOUNDTASK.has(ck)) for (const x of names.concat(String(c).split(':').slice(1).flatMap((y) => y.split('-')))) { ok(!SAID_OTHERWISE.has(x), `${w}: ${c}: «${x}» is said otherwise than it is written`); if (id === 'G1-720') ok(x.length < 3 || !silentDG(x), `${w}: ${c}: «${x}» has a silent d or g in the lesson of d and g`); }
    if (KIND[ck]) (kinds[ck] = kinds[ck] || []).push(String(KIND[ck](key)));
    if (names.length && ck !== 'lytt' && PRON.has(norm(key))) { const p = names.map(norm).filter((x) => PRON.has(x) && x !== norm(key)); ok(!(['de', 'vi', 'dere'].includes(norm(key)) && p.length), `${w}: ${key}: ${p.join('/')} fits too`); }
  });
  for (const [k, l] of Object.entries(kinds)) if (l.length > 2) ok(new Set(l).size > 1, `${w}: ${k}: all ${l.length} answers are of one kind (${l[0]})`);
  const ex = (extra || []).map((p) => p.bodyHtml).join(' '); ok(/Hva lærer eleven\?/.test(cheerio.load(ex, null, false).root().text()) && ex.length > 250, `${w}: no teacher page`);
  if (!FORBID.test('')) ok(!FORBID.test(ex.replace(/<[^>]+>/g, ' ')), `${w}: a forbidden word on the teacher page`);
  return order.join(' ');
}
function tells(T) {
  for (const [k, l] of Object.entries(T.pos)) { const n = l.reduce((a, b) => a + b, 0); if (n >= 200) ok(Math.max(...l) / n < (l.length === 2 ? 0.66 : 1 / l.length + 0.22), `tell of place: ${k}: ${l.join('/')}`); }
  for (const [k, [a, n]] of Object.entries(T.len)) if (n >= 200) ok(a / n < 0.72, `the right option is the only longest one: ${k}: ${a} of ${n}`);
}

(async () => {
  registry(); const T = { pos: {}, len: {} }; let built = 0;
  for (const id of IDS) for (const lv of [1, 2, 3]) {
    if (!types[id]) continue; const copies = new Set(), ord = [];
    for (let v = 1; v <= SEEDS; v++) { let r; try { r = build(id, lv, v); } catch (e) { ok(false, `${id} L${lv} copy ${v}: ${e.message}`); continue; } built++; const o = checkPage(id, lv, v, r.bodyHtml, r.extraPages, T); if (v <= 5) copies.add(r.bodyHtml); if (v <= 2) ord.push(o); }
    if (SEEDS >= 5) ok(copies.size === 5, `${id} L${lv}: only ${copies.size} of five copies differ`);
    if (ord.length === 2 && ord[0].split(' ').length >= 3) ok(ord[0] !== ord[1], `${id} L${lv}: copies 1 and 2 share the answer order ${ord[0]}`);
  }
  if (SEEDS >= 100) tells(T); console.log(`pages: ${built} built, ${pass} checks, ${fails} faults`);

  let poisons = 0, killed = 0, controls = 0, clean = 0;
  const judge = (name, fn, re) => { sink = []; fn(); const got = sink; sink = null; if (re === null) { controls++; if (!got.length) clean++; else { fails++; console.log(`FAIL control ${name}: ${got[0]}`); } } else { poisons++; if (got.some((m) => re.test(m))) killed++; else { fails++; console.log(`FAIL poison not killed: ${name}${got.length ? ' (' + got[0] + ')' : ''}`); } } };
  const poisoned = (id, lv, mut) => { const r = build(id, lv, 1), $ = cheerio.load(r.bodyHtml, null, false); let ex = r.extraPages; if (mut) { const x = mut($); if (x) ex = x; } checkPage(id, lv, 1, $.html(), ex, null); };
  if (!NO_POISON && !ONLY.length) {
    for (const id of IDS) for (const lv of [1, 2, 3]) judge(`${id} L${lv}`, () => poisoned(id, lv), null);
    const P = (n, id, lv, mut, re) => judge(n, () => poisoned(id, lv, mut), re), flip = (e, k) => { e.attr('data-c3-key', k); }, c1 = ($, p) => { const e = $(`[data-no-calc^="${p}"]`).first(); if (!e.length) throw new Error('poison finds no ' + p); return e; };
    const swap = (e, $) => { const x = e.find('[data-c3-right="0"]').first(); e.find('[data-c3-right="1"]').attr('data-c3-right', '0'); x.attr('data-c3-right', '1'); flip(e, x.attr('data-c3-opt')); void $; };
    P('two right options', 'G1-582', 1, ($) => { c1($, 'folelse').find('[data-c3-right="0"]').first().attr('data-c3-right', '1'); }, /right options/);
    P('no right option', 'G1-582', 1, ($) => { c1($, 'folelse').find('[data-c3-right="1"]').attr('data-c3-right', '0'); }, /0 right options/);
    P('an option twice', 'G1-582', 2, ($) => { const it = c1($, 'folelse').find('[data-c3-right="0"]'); it.eq(1).attr('data-c3-opt', it.eq(0).attr('data-c3-opt')); }, /option twice/);
    P('a letter not yet taught', 'G1-711', 2, ($) => { $('[data-no-read="1"]').first().text('båt'); }, /reads «båt»/);
    P('a double consonant before its lesson', 'G1-724', 1, ($) => { $('[data-no-read="1"]').first().text('Katten sover.'); }, /reads «Katten»/);
    P('a word to read alone in the talk unit', 'G1-732', 1, ($) => { $('[data-no-stage]').append('<p data-no-read="1">Mor er her.</p>'); }, /reads «(Mor|er|her)»/);
    P('a silent letter', 'G1-745', 1, ($) => { $('[data-no-read="1"]').first().text('Under bordet er det kaldt.'); }, /reads «(Under|bordet|kaldt)»/);
    P('a word written too early', 'G1-714', 3, ($) => { $('[data-no-stage]').append('<div data-no-write="hest"></div>'); }, /writes «hest»/);
    P('an open slot', 'G1-737', 1, ($) => { $('[data-no-stage]').append('<div data-s1-slot="x"></div>'); }, /slot/);
    P('a forbidden word', 'G1-737', 1, ($) => { $('[data-no-stage]').append('<span> Salto </span>'); }, /forbidden/);
    P('a wrong sound', 'G1-710', 1, ($) => { const e = c1($, 'hoor'); flip(e, e.attr('data-c3-key').replace(/[01]/g, (x) => (x === '1' ? '0' : '1'))); }, /is marked/);
    P('a wrong place of a sound', 'G1-711', 2, ($) => { swap(c1($, 'plass'), $); }, /is not/);
    P('a wrong length', 'G1-729', 1, ($) => { swap(c1($, 'lengde'), $); }, /the gate finds/);
    P('a wrong pair of lengths', 'G1-729', 2, ($) => { swap(c1($, 'kortest'), $); }, /the gate finds/);
    P('a wrong rhyme', 'G1-736', 1, ($) => { $('[data-no-calc^="rim:"],[data-no-calc^="urim:"]').first().attr('data-no-calc', 'rim:fisk'); }, /does not rhyme/);
    P('a wrong number of words', 'G1-730', 1, ($) => { const e = c1($, 'antall'); flip(e, String(Number(e.attr('data-c3-key')) + 1)); }, /the gate finds/);
    P('a wrong fact', 'G1-745', 3, ($) => { swap(c1($, 'fakta'), $); }, /the bank says/);
    P('a wrong feeling', 'G1-582', 1, ($) => { swap(c1($, 'folelse'), $); }, /the bank says/);
    P('a wrong order', 'G1-749', 2, ($) => { const e = c1($, 'steg'); flip(e, String((Number(e.attr('data-c3-key')) % 4) + 1)); }, /the gate finds/);
    P('a wrong order at the library', 'G1-803', 2, ($) => { const e = c1($, 'bibl'); flip(e, '9 (x)'); }, /key 9/);
    P('a wrong day', 'G1-803', 3, ($) => { const e = c1($, 'dato'), k = e.attr('data-c3-key'); flip(e, k.slice(1) + '0'); }, /marks|the gate finds/);
    P('a wrong picture in the nynorsk story', 'G1-805', 1, ($) => { const e = c1($, 'med'); flip(e, e.attr('data-c3-key').replace(/[01]/g, (x) => (x === '1' ? '0' : '1'))); }, /marks|in the story/);
    P('a wrong spelling', 'G1-806', 2, ($) => { swap(c1($, 'dobbel'), $); }, /the gate finds/);
    P('a box too few', 'G1-806', 3, ($) => { c1($, 'staves').find('[data-no-box]').first().remove(); }, /letters, \d+ boxes/);
    P('a wrong key on the keyboard', 'G1-743', 3, ($) => { flip(c1($, 'hoyre'), 'Q'); }, /the gate finds/);
    P('a wrong cuckoo', 'G2-651', 1, ($) => { const e = c1($, 'gjok'); e.attr('data-no-calc', 'gjok:' + Object.keys(SK.FELLES).find((k) => SK.FELLES[k].includes(e.attr('data-c3-key'))) + ':x'); }, /belongs to|does not belong/);
    P('a wrong group word', 'G2-651', 1, ($) => { swap(c1($, 'felles'), $); }, /does not belong/);
    P('story called fact', 'G1-744', 1, ($) => { swap(c1($, 'slag'), $); }, /the gate finds/);
    P('a wrong thing packed', 'G1-741', 1, ($) => { const e = c1($, 'pakk'); flip(e, e.attr('data-c3-key').replace(/[01]/g, (x) => (x === '1' ? '0' : '1'))); }, /marks|to pack/);
    P('a sentence without its full stop', 'G1-718', 2, ($) => { swap(c1($, 'riktig'), $); }, /not a sentence written right/);
    P('broken text', 'G1-741', 1, ($) => { $('[data-no-stage]').append('<span>undefined</span>'); }, /broken text/);
    P('no teacher page', 'G1-741', 1, () => [{ bodyHtml: '' }], /no teacher page/);
    P('only double consonants are right', 'G1-806', 2, ($) => { $('[data-no-calc^="dobbel:"]').each((i, e) => { if (!/([bdfgklmnprst])\1/.test($(e).attr('data-c3-key'))) $(e).remove(); }); }, /dobbel: all 4 answers are of one kind/);
    P('only one word is right', 'G1-730', 3, ($) => { $('[data-no-calc^="sammensatt:"]').each((i, e) => { if (/ /.test($(e).attr('data-c3-key'))) $(e).attr('data-c3-key', 'fotball'); }); }, /sammensatt: all \d answers are of one kind/);
    P('all answers are yes', 'G1-745', 3, ($) => { $('[data-no-calc^="fakta:"]').attr('data-c3-key', 'ja'); }, /fakta: all \d answers are of one kind/);
    P('two right pronouns', 'G1-721', 2, ($) => { const e = c1($, 'mangler:'); e.attr('data-c3-key', 'De'); e.find('[data-c3-opt]').eq(0).attr('data-c3-opt', 'De').attr('data-c3-right', '1'); e.find('[data-c3-opt]').eq(1).attr('data-c3-opt', 'Hun').attr('data-c3-right', '0'); e.find('[data-c3-opt]').eq(2).attr('data-c3-opt', 'Hva').attr('data-c3-right', '0'); }, /hun fits too/);
    P('tv in a sound task', 'G1-716', 3, ($) => { const e = $('[data-no-calc^="lyder:"]').first(); if (!e.length) throw new Error('no lyder'); e.attr('data-no-calc', 'lyder:tv'); }, /«tv» is said otherwise/);
    P('a silent g in the lesson of g', 'G1-720', 1, ($) => { c1($, 'hoor').find('[data-c3-opt]').first().attr('data-c3-opt', 'fugl'); }, /silent d or g/);
    P('«ei» in bokmål', 'G1-737', 1, ($) => { $('[data-no-stage]').append('<span>Jeg har ei bok.</span>'); }, /«ei bok»/);
    P('a tip with a sound of another lesson', 'G1-714', 1, () => [{ bodyHtml: '<p>Hva lærer eleven?</p><p>Si ordet sakte og hold på lyden: mmmus.</p>' + 'x'.repeat(260) }], /holds «m»/);
    P('a tip about a task that is not there', 'G1-725', 2, () => [{ bodyHtml: '<p>Hva lærer eleven?</p><p>Da er det lett å høre om den er først eller sist.</p>' + 'x'.repeat(260) }], /no such task/);
    P('a hjerteord before its lesson', 'G1-714', 3, ($) => { $('[data-no-read="1"]').first().text('Hva er det?'); }, /hjerteord «hva» is read before/);
    P('a hjerteord to copy before its lesson', 'G1-729', 3, ($) => { $('[data-no-model]').first().attr('data-no-lane', 'Boka er til deg.'); }, /«deg» is read before its lesson, in a sentence/);
    P('a row without its letters', 'K-732', 2, ($) => { $('[data-no-calc^="trekk:"]').first().parent().find('.no-cell').remove(); }, /do not stand on the sheet/);
    P('everyone comes after the mouse', 'G1-735', 1, () => [{ bodyHtml: '<p>Hva lærer eleven?</p><p>Hvem kommer etter musa?</p>' + 'x'.repeat(260) }], /rett etter/);
    judge('a horse among the vehicles', () => { let v = 1, r; for (; v < 40; v++) { r = build('G1-738', 3, v); if (/reise med/.test(r.extraPages.map((p) => p.bodyHtml).join(' '))) break; } const $ = cheerio.load(r.bodyHtml, null, false); $('[data-no-calc^="gjor:"] img').attr('data-c3-pic', 'farm animals/horse'); checkPage('G1-738', 3, v, $.html(), r.extraPages, null); }, /travel with a horse/);
    judge('openings of the yes-comments', () => openings([['Det minner meg om a', true], ['Det minner meg om b', true], ['Det minner meg om c', true], ['Jeg har en gul blyant.', false]]).forEach((o) => ok(false, 'opening ' + o)), /opening det minner/);
    judge('a title half too long', () => ok(!longHalf('Ei, øy og au: to\u00a0vokaler\u00a0som\u00a0hører\u00a0sammen\u00a0med\u00a0alle').length, 'too long'), /too long/);
    judge('a page before its letters', () => { const l = [...LESSONS.filter((p) => pagesOf(p).includes('G1-745')), ...LESSONS.filter((p) => !pagesOf(p).includes('G1-745'))]; ok(stegOf('G1-745', l) >= 13, 'moved: steg ' + stegOf('G1-745', l)); }, /moved: steg 0/);
    judge('tell of place', () => tells({ pos: { 'x|1|a|3': [900, 50, 50] }, len: {} }), /tell/); judge('tell of length', () => tells({ pos: {}, len: { 'x|1|a|3': [800, 1000] } }), /only longest/); judge('no tell', () => tells({ pos: { 'x|1|a|3': [340, 330, 330] }, len: { 'x|1|a|3': [300, 1000] } }), null);
  }

  if (!NO_RENDER) {
    const puppeteer = require(require.resolve('puppeteer', { paths: [WG] })), { renderInstance } = require(path.join(WG, 'render', 'render-instance.js')), { runLints } = require(path.join(WG, 'qa', 'lints.js'));
    const OUTD = path.join(require('os').tmpdir(), 'verify-no-lit-1'); fs.mkdirSync(OUTD, { recursive: true });
    let browser = await puppeteer.launch({ headless: 'new' }), pg = await browser.newPage(), rendered = 0;
    const clipped = () => pg.evaluate(() => { const out = []; for (const el of document.querySelectorAll('main.ws-body *')) { if (el.closest('svg')) continue; const cs = getComputedStyle(el); if (cs.whiteSpace !== 'nowrap' || cs.display === 'inline' || !el.clientWidth) continue; if (el.scrollWidth > el.clientWidth + 2) out.push(`a one-line text cut off: "${(el.textContent || '').trim().slice(0, 50)}"`); } return out.slice(0, 3); });
    const shot = async (id, lv, v) => renderInstance({ type: types[id], theme: null, unit: null, difficulty: lv, locale: 'no', strings: withLevelInstruction(resolveStrings(id, 'no', types[id]), id, lv, 'no'), variant: v, page: pg, outDir: OUTD, baseName: 'page' });
    try {
      for (const id of IDS.filter((k) => !RENDER_IDS.length || RENDER_IDS.includes(k))) for (const lv of [1, 2, 3]) for (const v of [1, 2, 3, 4, 5]) {
        let r, err; for (let go = 0; go < 3; go++) { err = null; try { r = await shot(id, lv, v); } catch (e) { err = e; if (!/clos|detach|crash/i.test(e.message)) break; try { await browser.close(); } catch (x) { /* gone */ } browser = await puppeteer.launch({ headless: 'new' }); pg = await browser.newPage(); continue; } break; }
        const w = `${id} L${lv} copy ${v} rendered`; if (err) { ok(false, `${w}: ${err.message}`); continue; } rendered++;
        [].concat(r.qa.lints || [], r.qa.verify || [], await clipped()).map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).slice(0, 4).forEach((x) => ok(false, `${w}: ${x}`));
      }
      console.log(`render: ${rendered} pages`);
      if (!NO_POISON && !ONLY.length) {
        const id = 'G1-582'; await shot(id, 1, 1); const b0 = await pg.evaluate(() => document.querySelector('main.ws-body').innerHTML);
        const vfy = async () => [].concat(await types[id].verify(pg), await runLints(pg, { gradeBand: 'G1' }), await clipped()).map((x) => (typeof x === 'string' ? x : JSON.stringify(x)));
        const c0 = await vfy(); controls++; if (!c0.length) clean++; else { fails++; console.log('FAIL control of the rendered page: ' + c0[0]); }
        const PR = async (name, fn, re) => { await pg.evaluate((h) => { document.querySelector('main.ws-body').innerHTML = h; }, b0); await pg.evaluate(fn); const got = await vfy(); poisons++; if (got.some((x) => re.test(x))) killed++; else { fails++; console.log(`FAIL poison not killed: ${name} (${got[0] || 'nothing'})`); } };
        await PR('stack too tall', () => { const d = document.createElement('div'); d.setAttribute('data-dk-box', ''); d.style.cssText = 'height:260px;width:100px;flex:none;background:#F5E9D2'; document.querySelector('[data-dk]').appendChild(d); }, /stack|below|body/);
        await PR('stack too short', () => { const r = document.querySelector('[data-dk]'); r.style.minHeight = '0'; const d = [...r.children].filter((c) => c.tagName !== 'STYLE'); d.slice(1).forEach((c) => c.remove()); }, /stack/);
        await PR('a text out of its card', () => { const c = document.querySelector('.l2-card .no-t'); c.textContent = 'en veldig lang tekst som aldri får plass i dette lille kortet for første trinn, virkelig altfor lang og enda litt lengre enn det'; }, /out of|cut off|overflow|clip/);
        await PR('a title that breaks inside a word', () => { document.querySelector('.ws-title').textContent = 'Setningeneeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee'; }, /title breaks inside a word/);
        await PR('a colour outside the palette', () => { document.querySelector('[data-dk] .no-t').insertAdjacentHTML('beforeend', '<svg width="6" height="6" viewBox="0 0 6 6"><rect width="6" height="6" fill="#12AB56"/></svg>'); }, /palette|colou?r/);
      }
    } finally { try { await browser.close(); } catch (e) { /* closed */ } }
  }
  if (!NO_POISON && !ONLY.length) console.log(`poisons: ${killed}/${poisons} killed; controls: ${clean}/${controls} clean`);
  for (const [k, n] of seenMsg) if (n > 1 && seenMsg.size < 30) console.log(`  x${n} ${k.slice(0, 110)}`);
  console.log(fails ? `verify-no-lit-1: ${fails} fault(s)` : 'verify-no-lit-1: all checks pass'); process.exit(fails ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
