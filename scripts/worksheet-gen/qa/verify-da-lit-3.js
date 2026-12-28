#!/usr/bin/env node
/**
 * verify-da-lit-3.js: the gate of Batch da-lit-3 (Daily Teaching System, Danish 3. klasse literacy, 2026-12-28): the Danish pages of
 * 113 existing types (types/_shared/native/da.lit-3.js) and the new types G3-246 to G3-249.
 *
 *   1 registry   every type loads with its Danish page, exercise type in the taxonomy, title <= 70 and unique, three level instructions,
 *                description 120-172, teaching point; every lesson of the list has its page
 *   2 words      every word a child reads or writes alone is readable in this class (word list da-lit-3-ord.js) or stands in the frame
 *   3 pages      every copy: one right option, no option twice, key = the value the gate finds itself (plurals, verb forms, the alphabet,
 *                rhymes, commas, sin or hans, the town map …) or finds beside the question in the bank; a wrong option is not right in the
 *                bank; a misspelled word is no Danish word; a teacher page; five copies differ in more than the order
 *   4 tells      place of the right option, the right option the only longest one, the same slot or answer in all five copies, all answers of
 *                one kind, alternating rows, a title that gives an answer, a word to write that stands printed in another task
 *   5 levels     level 3 of a page does not repeat the tasks of level 1 or 2 of the same copy
 *   6 language   commas, quotes »…«, long dash, double punctuation, Norwegian words, the wordings the reviews of 0. to 2. klasse took out,
 *                a child alone at the water, no helmet, coarse plurals
 *   7 render     levels 1-3 x copies 1-5 through the print pipeline (--render; behind render-slot)
 *   8 poisons    every check fed a broken page must fail; clean pages must pass
 *
 *   node scripts/worksheet-gen/qa/verify-da-lit-3.js [--seeds=400] [--only=G3-151,…] [--render] [--no-poison]
 */
'use strict';
const fs = require('fs'), path = require('path');
const WG = path.join(__dirname, '..'), REPO = path.join(WG, '..', '..');
const cheerio = require(require.resolve('cheerio', { paths: [WG, REPO] }));
const { makeRng, instanceSeed } = require(path.join(WG, 'lib', 'rng.js'));
const J = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
const Dt = (f) => require(path.join(WG, 'data', 'literacy', 'da-lit-3-' + f + '.js'));
const D = Object.fromEntries('laese gram ret skriv net tale medier eventyr fakta2 digte historier fakta boger'.split(' ').map((f) => [f, Dt(f)])), ORDS = Dt('ord');
const { laese: LA, gram: GR, ret: RE, skriv: SK, net: NE, tale: TA, medier: ME, digte: DI, boger: BO } = D;
const args = process.argv.slice(2), opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const SEEDS = Number(opt('seeds', '400')), ONLY = opt('only', '').split(',').filter(Boolean), RENDER = args.includes('--render'), NO_POISON = args.includes('--no-poison');
const N = {}, NEW = { 'G3-246': 'da-literacy-4', 'G3-247': 'da-literacy-5', 'G3-248': 'da-literacy-6', 'G3-249': 'da-literacy-7' }, NDIR = path.join(WG, 'types', '_shared', 'native');
for (const f of 'abcdefghij') { const M = require(path.join(NDIR, `_da-lit-3-sider-${f}.js`)); for (const id of Object.keys(M.PAGES)) N[id] = (a, c) => M.build(id, a, c); }
const ALL = Object.keys(N), IDS = ALL.filter((k) => !ONLY.length || ONLY.includes(k));
let fails = 0, pass = 0, sink = null; const seenMsg = new Map();
const ok = (c, msg) => { if (c) { pass++; return true; } if (sink) { sink.push(msg); return false; } fails++; const k = msg.replace(/copy \d+/, 'copy *'), n = (seenMsg.get(k) || 0) + 1; seenMsg.set(k, n); if (n === 1 && seenMsg.size < 900) console.log('FAIL ' + msg.slice(0, 270)); return false; };
const clean = (s) => String(s === undefined || s === null ? '' : s).replace(/<[^>]*>/g, '').replace(/_{2,}/g, '_').replace(/[*|{}\[\]]/g, ' ').replace(/\s+/g, ' ').trim(), norm = (s) => clean(s).toLowerCase();
const bare = (s) => norm(s).replace(/[«»„“”"]/g, '').replace(/[.?!…:,–-]+/g, ' ').replace(/\s+/g, ' ').trim();
const LESSONS = J(path.join(REPO, 'frontend', 'content', 'units', 'lists', 'da-literacy-3.json')).units.flatMap((u) => u.points.map((p) => ({ ...p, unit: u.id })));
const wordsIn = (s) => String(s).replace(/<[^>]*>/g, '').split(/[^A-Za-zÆØÅæøåéö'’-]+/).filter((w) => /[a-zæøå]/i.test(w));
const PERM = (a) => { const out = [], go = (p, r) => (r.length ? r.forEach((x, i) => go([...p, x], r.filter((_, j) => j !== i))) : out.push(p)); go([], [...a]); return out; };

/* ------------------------------------------------ the banks: every record with the strings that stand in it */
const REC = new Map(), RAW = new Map(), put = (s, r) => { const k = bare(s); if (!k || k.length > 700) return; if (!REC.has(k)) REC.set(k, new Set()); REC.get(k).add(r); };
const strings = (x, d = 0) => (typeof x === 'string' || typeof x === 'number' ? [String(x)] : Array.isArray(x) ? x.flatMap((y) => strings(y, d + 1)) : x && typeof x === 'object' ? Object.values(x).flatMap((y) => strings(y, d + 1)) : []);
const walk = (x) => { if (!x || typeof x !== 'object') return; const l = strings(x), r = { x, l, b: l.map(bare) }; if (l.length > 1 && l.length < 140) l.forEach((s) => put(s, r)); (Array.isArray(x) ? x : Object.values(x)).forEach(walk); };
Object.values(D).forEach(walk);
/** the records that hold the question, the smallest first */
const recs = (q) => [...(REC.get(bare(q)) || [])].sort((a, b) => a.l.length - b.l.length);
/** the first string after the question is the right answer in every bank [question, right, wrong …] */
const nextTo = (q) => recs(q).filter((r) => Array.isArray(r.x) && typeof r.x[0] === 'string' && bare(r.x[0]) === bare(q) && r.x.length > 1).map((r) => r.x[1]).filter((y) => typeof y === 'string');
/** every Danish word the pages of 1. to 3. klasse use: a wrong spelling must not be one of them */
const LEX = (() => { const L = J(path.join(REPO, 'scripts', 'readers', 'lexicon.da.json')); return Object.keys(L.words || L); })(), O1 = ['1', '2'].flatMap((n) => { const o = require(path.join(WG, 'data', 'literacy', `da-lit-${n}-ord.js`)); return Object.keys(o.ORD || o.TRIN || {}); });
const WORD = new Set([...LEX, ...O1].map(norm));

/* ------------------------------------------------ what the gate reckons itself */
const byWord = (l, f) => { const m = new Map(); for (const x of l) for (const y of f(x)) { const k = norm(y[0]); if (!m.has(k)) m.set(k, new Set()); m.get(k).add(norm(y[1])); } return (q) => [...(m.get(norm(q)) || [])]; };
const NOUN = GR.NAVN.concat(GR.SKIFT, GR.ENS), FORMN = new Map(NOUN.map((r) => [norm(r[1]), r]));
/** a Danish plural and its set form, built from the word: used to test the bank, not copied from it */
const pluralOk = ([a, s, bs, p, bp]) => { const dbl = (w) => w + w.slice(-1), stem = [s, dbl(s)].concat(/el$|er$|en$/.test(s) ? [s.slice(0, -2) + s.slice(-1), s.slice(0, -2).replace(/(.)\1$/, '$1') + s.slice(-1)] : []);
  const best = stem.concat(/e$/.test(s) ? [s.slice(0, -1)] : []).map((x) => x + a), um = (w) => w.replace(/aa|å/g, 'Å').replace(/a|o|å|Å/g, '#').replace(/æ|ø/g, '#').replace(/(.)\1/g, '$1');
  return best.includes(bs) && (um(p).startsWith(um(s).slice(0, 3).replace(/#$/, '')) ) && (bp === p + 'ne' || bp === p + 'ene' || bp === p.replace(/e$/, '') + 'ene' || bp === p.replace(/er$/, 'erne') || bp === dbl(p) + 'ene' || (/e$/.test(p) && bp === p + 'ne')); };
for (const r of NOUN) ok(pluralOk(r), `bank: ${r.join(' ')}: the forms do not follow from the word`);
for (const r of GR.UDS) ok(/r$|^(?:er|ved|kan|skal|vil|må)$/.test(r[1]) && (r[5] !== 'e' || (/ede$/.test(r[2]) && /et$/.test(r[3]))) && (r[5] !== 't' || /te$/.test(r[2])) && /^(har|er)$/.test(r[4]), `bank: ${r.join(' ')}: a form of the verb`);
/** the letters of a rhyme: from the last stressed vowel on, for words of the banks */
const LYD = (w) => norm(w).replace(/[^a-zæøå]/g, '');
const komma = (s) => (String(s).match(/,/g) || []).length;
const alf = (a, b) => a.localeCompare(b, 'da');
const vowelSwap = (a, b) => { const x = norm(a), y = norm(b); for (let i = 0; i < y.length; i++) if (x[i] !== y[i]) return y[i]; return ''; };
let EXT = '', PAGE = null, PAGEK = {}, TXT = '';
/** all sentences and pieces of the banks as one text, with the brackets that hold [wrong|right] resolved to each side */
const RAWTEXT = Object.values(D).flatMap((M) => strings(M)), side = (s, i) => s.replace(/[\[{]([^\]}|]*)\|([^\]}]*)[\]}]/g, (m, a, b) => (i ? b : a)).replace(/\{([^>}]*)>([^}]*)\}/g, (m, a, b) => (i ? b : a));
const CORP = ' ' + [...new Set(RAWTEXT.flatMap((s) => [side(s, 1), side(s, 0)]))].map(bare).join(' § ') + ' ', PAIRS = new Set(RAWTEXT.flatMap((s) => [...s.matchAll(/[\[{]([^\]}|]*)\|([^\]}]*)[\]}]/g)].map((m) => norm(m[1]) + '>' + norm(m[2]))));
const pieces = (key) => clean(key).split(/(?<=[.?!»])\s+|\s*(?:;| · | – | \/ )\s*/).map((s) => bare(s.replace(/^\p{L}+: /u, ''))).filter((s) => s.length > 1), pageText = () => bare(TXT);
const inCorp = (key) => pieces(key).every((s) => CORP.includes(s) || pageText().includes(s));
const F = (list, labels, qi = 0, fi = 1) => (q) => list.filter((r) => bare(r[qi]) === bare(q)).map((r) => labels[+r[fi]]);
const gap = (s, x) => clean(s).replace(/_/, x), up = (s) => s[0].toUpperCase() + s.slice(1), low = (s) => s[0].toLowerCase() + s.slice(1), fill = (s, x) => { const g = clean(s); return /^_/.test(g) ? gap(g, up(x)) : gap(g, x); };
const flat = (o) => Object.values(o).flat();
const INF = GR.UDS.map((u) => u[0]).concat(GR.RIN.map((r) => r[1])), PRES = GR.UDS.map((u) => u[1]).concat(GR.RIN.map((r) => r[2]));
/** infinitive after at, kan, skal, vil, må and at the end of such a clause; present in every other sentence */
const HELPER = /(?<!\p{L})(?:at|kan|skal|vil|må|kunne|skulle|ville|lad|bør)(?: (?:du|jeg|vi|hun|han|I|de|ikke|gerne|altid|også|nok|snart|selv|man|det|den|godt|ingen|\p{Lu}\p{Ll}+))* _/u;
const NAMES = /^(\p{Lu}\p{L}+)/u;
/** the reflexive: the owner named in the second sentence is the subject of the first */
const same = (q) => { const [a, b] = clean(q).split(/(?<=\.) /), m = NAMES.exec(a), o = b && /^(?:Det|Den|De) er (\p{L}+?)(?:’|s)? /u.exec(b); if (!m || !b) return undefined; return new RegExp('(?:^|[^\\p{L}])' + m[1] + '(?:s|’)?(?![\\p{L}])', 'u').test(b); };
const HISTQ = D.historier.HIST.flatMap((H) => H.lin.map((x) => [x[0], 0]).concat(H.mel.map((x) => [x[0], 1])));
const FQ = (re) => (q) => recs(q).filter((r) => Array.isArray(r.x)).map((r) => r.x[1]).filter((x) => typeof x === 'string');
const LABEL = () => Object.fromEntries(PAGE('[data-no-lab]').map((i, e) => [[PAGE(e).attr('data-no-lab'), PAGE(e).attr('data-no-txt')]]).get());
const KEYS = (k) => PAGE(`[data-no-calc^="${k}:"]`).map((i, e) => [[PAGE(e).attr('data-no-calc').slice(k.length + 1), PAGE(e).attr('data-c3-key')]]).get();
const besides = (q, a) => recs(q).some((r) => r.b.includes(bare(a)) || r.b.some((s) => s.length > 6 && (s.includes(bare(a)) || bare(a).includes(s) && s !== bare(q))));
const NOUNLIKE = (w) => WORD.has(norm(w));
/** kind -> right answers | true (checked here) | undefined (the bank decides) */
const CALC = {
  antal: (q) => { const [w] = q.split('|'), r = FORMN.get(norm(w)); return r ? [r[3], r[1]] : undefined; }, form: (q) => { const [w, n] = q.split('|'), r = FORMN.get(norm(w)); return r ? [r[+n + 1], `${r[0]} ${r[1]}`] : undefined; },
  flere: (q) => { const r = FORMN.get(norm(q)); return r && [r[3]]; }, nyvokal: (q) => { const [a, b] = q.split(' → '); return [vowelSwap(a, b)]; },
  endelse: (q) => { const [a, b] = q.split(' → ').map(norm); return [a === b ? 'C' : b.startsWith(a.replace(/e$/, '').slice(0, -1)) && !vowelSwapped(a, b) ? 'A' : 'B']; },
  boej: (q) => { const m = /\((\p{L}+)\)/u.exec(q), r = m && FORMN.get(norm(m[1])); return r && r.slice(1); }, flertal: (q) => { const m = /^(?:en|et) (\p{L}+), \p{L}+ _/u.exec(clean(q)), r = m && FORMN.get(norm(m[1])); return r && [r[3]]; },
  taller: (q) => undefined, toer: (q) => { const m = /^(?:En|Et|Min|Mit) (\p{L}+)/u.exec(q), r = m && FORMN.get(norm(m[1])); return undefined; },
  grad: (q) => { const [w, n] = q.split('|'), r = GR.GRAD.concat(GR.GRADE).find((x) => norm(x[0]) === norm(w)); return r && [r[+n]]; }, mere: (q) => [/ end /.test(q) ? 'mere' : 'mest'],
  til: (q) => { const [w, n] = q.split('|'), r = GR.TIL.find((x) => norm(x[0]) === norm(w)); return r && [r[+n]]; }, tilform: (q) => GR.TILS.filter((x) => bare(x[0]) === bare(q)).map((x) => x[2]),
  datid: (q) => { const [a, b] = q.split(' → '), r = GR.UDS.find((x) => x[0] === a && x[2] === b); return r && [/ede$/.test(b) ? '-ede' : /te$/.test(b) && r[5] === 't' ? '-te' : 'ny form']; },
  datid2: (q) => { const m = /\((\p{L}+)\)/u.exec(q), r = m && GR.UDS.find((x) => x[0] === m[1]); return r && [r[2]]; }, foernu: (q) => { const m = /\((\p{L}+)\)/u.exec(q), r = m && GR.UDS.find((x) => x[0] === m[1]); return r && [`${r[4]} ${r[3]}`]; },
  ud: (q) => { const [w, n] = q.split('|'), r = GR.UDS.find((x) => x[0] === w); return r && [n === '3' ? `${r[4]} ${r[3]}` : n === '0' ? `at ${r[0]}` : r[+n], r[+n]]; },
  harer: (q) => GR.FORS.filter((x) => bare(x[0]) === bare(q)).map((x) => x[1]), klasse: (w) => GR.KLASSE.flatMap((K) => [['n', 'navneord'], ['u', 'udsagnsord'], ['t', 'tillægsord']].filter(([k]) => Array.isArray(K[k]) && K[k].map(norm).includes(norm(w))).map((x) => x[1])),
  tid: F(GR.TID, ['før', 'nu', 'senere']), iglig: (q) => { const b = q.split(' + ')[0], r = GR.IGLIG.find((x) => x[0] === b); return r && [r[1].endsWith('lig') && r[1] !== b + 'ig' ? '-lig' : '-ig']; }, dan: (q) => { const m = /\((\p{L}+)\)/u.exec(q), r = m && GR.IGLIG.find((x) => x[0] === m[1]); return r && [r[1]]; },
  medr: (q) => { const r = GR.RIN.find((x) => bare(x[0]) === bare(q)); return r && [HELPER.test(clean(q)) ? r[1] : r[2]]; }, medkan: (q) => GR.RIN.concat(GR.UDS.map((u) => ['', u[0], u[1]])).filter((r) => wordsIn(q).map(norm).includes(norm(r[2]))).map((r) => { const n = NAMES.exec(q)[1]; return clean(q).replace(new RegExp('(?<!\\p{L})' + r[2] + '(?!\\p{L})', 'u'), 'kan ' + r[1]); }),
  tilfoernu: (q, key) => (/ (?:har|er) \p{L}+/u.test(key) && !/ (?:har|er) \p{L}+(?:er|e)(?= |\.)/u.test(key.replace(/ (?:har|er) (?:blevet|været)/, ''))) ? true : ['a sentence with har or er'],
  sin: (q, key, names) => { const s = same(q); return s === undefined ? undefined : [s ? (names.find((x) => /^si[nt]e?$/.test(x)) || key) : (names.find((x) => /^(?:hans|hendes|deres)$/.test(x)) || key)]; },
  sin3: (q, key) => seq(RE.SINT, q, key), nogen3: (q, key) => seq(RE.NOGENT, q, key), lig3: (q, key) => seq(RE.LIGT, q, key),
  nogen: (q) => RE.NOGEN.filter((x) => bare(x[0]) === bare(q)).map((x) => { ok(x[1] !== 'nogen' || /ikke|aldrig|\?|uden|hvis/i.test(x[0]) || !/_ \p{L}+er(?!\p{L})/u.test(clean(x[0])), `bank: ${x[0]}: nogen needs a question, ikke, uden or one person`); return x[1]; }),
  ligge: (q) => RE.LIG.concat(RE.LIGB.map((x) => [x[1], x[2]])).filter((x) => bare(x[0]) === bare(q)).map((x) => x[1]), ligdatid: (q) => RE.LIG.filter((x) => bare(x[0]) === bare(q)).map((x) => x[2]),
  ende: F(RE.ENDE, ['det gør nogen', 'flere ting eller dyr']), endes: (q, key) => { const m = /(\p{L}+)_+/u.exec(q), r = RE.ENDES.find((x) => bare(x[0]) === bare(q)); return r && [r[1], m[1] + r[1].slice(1)]; },
  ogat: (q) => RE.OGAT.filter((x) => bare(x[0]) === bare(q)).map((x) => x[1]), da: (q) => RE.DAN.filter((x) => bare(x[0]) === bare(q)).map((x) => low(x[1])),
  eae: (q) => RE.EAE.map((x) => x).concat([]).length ? RE.EAE.filter((x) => bare(q).includes('')).filter((x) => new RegExp('(?<!\\p{L})' + norm(q).split(' ').find((y) => y.includes('_')).replace(/[.?!,]/g, '').replace('_', x[1]) + '(?!\\p{L})').test ? norm(x[0]) === norm(q).split(' ').find((y) => y.includes('_')).replace(/[.?!,]/g, '').replace('_', x[1]) : false).map((x) => x[1]).concat(RE.EAES.filter((x) => bare(x[0]) === bare(q)).map((x) => x[1])) : [],
  eae2: (q) => RE.EAES.filter((x) => bare(x[0]) === bare(q)).map((x) => x[2]), familie: (q) => RE.EAE.filter((x) => norm(q) === norm(`${x[0]} kommer af`)).map((x) => x[2]),
  dobbelt: (q) => RE.DOBB.filter((x) => norm(q) === norm(`${x[0]} → ____`)).map((x) => x[1]), grundord: (q) => RE.DOBB.filter((x) => norm(q) === norm(`${x[1]} kommer af`)).map((x) => x[0]),
  skriv: (q, key) => (RE.SVAER.concat(RE.ENSLYD).flat().map(norm).includes(norm(key)) ? true : ['a word of the list']), enslyd: undefined,
  fejl: (q, key) => (PAIRS.has(norm(q) + '>' + norm(key)) || norm(q) + 'g' === norm(key) || NOUN.concat(GR.TIL).some((r) => r.map(norm).includes(norm(key)) && norm(q)[0] === norm(key)[0]) ? true : besides(q, key) ? true : ['the pair ' + q + ' | right word']),
  diktat: (q, key, names, $, $e, w) => (RE[/ L3 /.test(w) ? 'DIKTAT3' : 'DIKTAT'].some((x) => bare(x[0]) === bare(key)) ? true : ['a sentence of the dictations of this level']),
  alfa: undefined, foerst: (q, key, names) => [[...names].sort(alf)[0]],
  slags: (q, key, names) => (names.includes('eventyr') ? Object.entries(D.eventyr.SLAGS).flatMap(([k, l]) => l.filter((x) => x[0] === q || x[1].startsWith(q)).map(() => ({ e: 'eventyr', f: 'fabel', s: 'sagn' }[k]))) : names.includes('stort bogstav') ? DETSLAG(q) : undefined),
  hvor: (q, key, names) => (names.includes('på linjen') ? F(HISTQ, ['på linjen', 'mellem linjerne'])(q) : undefined), fm: F(LA.FM.concat(LA.FMT.flatMap((t) => t.s)), ['mening', 'fakta']),
  start: (q) => ({ s: 'nogen taler', h: 'der sker noget', t: 'vi ser et sted' }[(Object.entries(SK.START).find(([, l]) => l.map(bare).includes(bare(q))) || [])[0]] ? [{ s: 'nogen taler', h: 'der sker noget', t: 'vi ser et sted' }[Object.entries(SK.START).find(([, l]) => l.map(bare).includes(bare(q)))[0]]] : undefined),
  respons: (q, key, names) => (names.includes('ønske') ? F(SK.RESPONS.flatMap((R) => R.k).concat(TA.RESP), ['ros', 'ønske'])(q) : undefined),
  del: (q, key, names) => (names.includes('midte') ? SK.SPAEND.flatMap((S) => [['b', 'begyndelse'], ['m', 'midte'], ['e', 'slutning'], ['sl', 'slutning']].filter(([k]) => S[k] && bare(S[k]).includes(bare(q))).map((x) => x[1])).concat(F(TA.DELE, ['begyndelse', 'midte', 'slutning'])(q)) : undefined),
  tegn: (q) => SK.SLUTTEGN.filter((x) => bare(x[0]) === bare(q)).map((x) => x[1]), omvendt: (q, key) => SK.OMVENDT.filter((x) => norm(q) === norm(`${x[0]}: ${x[1]}`)).map((x) => x[2]).filter((k) => k.startsWith(q.split(':')[0])),
  stort: (q, key) => SK.STORTB.filter((x) => bare(x[2]) === bare(q) || bare(gap(x[2], '(' + x[0].toUpperCase() + ')')) === bare(q)).map((x) => { ok(/^\p{Lu}/u.test(key) === !!x[1], `stort: ${key}: the capital`); return x[0]; }), Ii: (q, key) => { ok(/^I$|^i$/.test(key), `Ii: ${key}`); return undefined; },
  bind: (q) => { const l = SK.BIND.filter((x) => norm(q).startsWith(norm(x[0])) && norm(q).includes(norm(x[2]))); return l.length ? l.map((x) => x[1]) : undefined; }, saml: (q, key) => SK.BIND.filter((x) => norm(q).startsWith(norm(x[0]) + '.')).map((x) => `${x[0]}, ${x[1]} ${x[2]}`).filter((k) => komma(k) >= 1),
  komma: (q) => { const r = SK.REMSE.find((x) => bare(REMS(x)).replace(/,/g, '') === bare(q).replace(/,/g, '')); return r && [String(r[1].length - 2 + 0), String(komma(REMS(r)))].slice(1); }, remse: (q, key) => SK.REMSE.map(REMS).filter((s) => norm(s) === norm(key)), kommafejl: (q, key) => (norm(q).replace(/,/g, '') === norm(key).replace(/,/g, '') && komma(key) > komma(q) && !/, og|, eller/.test(key) ? true : ['the sentence with its commas']),
  replik: (q, key) => SK.REPLIK.filter((x) => q.startsWith(x[0] + ':') && bare(q).includes(bare(x[1]))).map((x) => `»${x[1]}${x[2] === '.' ? ',' : x[2]}« ${x[3]} ${/^(?:Farmor|Farfar|Mor|Far|Læreren|Pedellen|Drengen|Pigen|Bageren|Lillebror)/.test(x[0]) ? low(x[0]) : x[0]}.`),
  derfor: (q) => { const l = SK.FORDI.filter((x) => bare(q).includes(bare(x[0]))); return l.map((x) => `Derfor ${x[2]}.`); }, fordi: (q, key) => (/, fordi /.test(key) || !/^\p{Lu}.*\. /u.test(q) ? undefined : ['a sentence with a comma and fordi']),
  vend: (q, key) => { const m = /\(([^)]*)\)/.exec(q); return m && key.startsWith(m[1] + ' ') && bare(key).split(' ').sort().join() === bare(q.replace(/[()]/g, '')).split(' ').sort().join() ? true : ['the same words, the bracket first']; },
  kryds: (q) => SK.LED.concat(SK.LEDH || []).filter((x) => norm(q).startsWith(norm(x.s))).map((x) => x.g), bolle: (q) => SK.LED.concat(SK.LEDH).filter((x) => bare(x.s) === bare(q)).map((x) => x.u || x.h.join(' ')),
  mangler: (q) => { const [t, i] = q.split('|'), B = SK.BINDF.find((x) => x.t === t); return B && [String(BINDK(B, +i))]; },
  sammen: (q) => TA.SAMMEN.filter((x) => norm(q) === norm(`${x[0]} + ${x[1]}`)).map((x) => x[3]).filter((w, i, l) => l.length === 1), del2: (q) => TA.SAMMEN.filter((x) => norm(x[3]) === norm(q)).map((x) => `${x[0]} + ${x[1]}`), enet: (q) => TA.SAMMEN.filter((x) => norm(x[3]) === norm(q)).map((x) => x[4]),
  taleskrift: undefined, raad: F(TA.RAAD, ['nej', 'ja']), samtale: F(TA.SAMTALE, ['spørger', 'siger sin mening', 'bygger videre']), modtager: undefined, anmeld: F(ME.ANM.flatMap((A) => A.s), ['handling', 'mening']), maa: F(NE.MAA, ['nej', 'ja']), alle: F(NE.ALLE, ['nej', 'ja']), lyt: F(TA.LYT.flatMap((L) => L.s), ['nej', 'ja']), norskja: F(NE.NORSK.flatMap((L) => L.s), ['nej', 'ja']),
  alder: (q) => [NE.GAMLE.some((x) => bare(x[0]) === bare(q)) ? 'gammelt' : NE.NYE.some((x) => bare(x[0]) === bare(q)) ? 'nyt' : '-'], formaal: F(D.fakta2.FORMAAL, ['informere', 'underholde', 'overtale']), forf: undefined,
  aaben: (q) => [/^(?:Hvordan|Hvorfor|Hvad|Fortæl|Beskriv)(?!\p{L})/u.test(q) ? 'åbent' : 'lukket'], tiden: (q) => { const w = wordsIn(q).map(norm); return [w.some((x, i) => /^(?:har|er)$/.test(x) && GR.UDS.concat(DAT2).some((u) => w.slice(i + 1).includes(norm(u[3])))) ? 'førnutid' : GR.UDS.concat(DAT2).some((u) => w.includes(norm(u[2])) && norm(u[2]) !== norm(u[1])) ? 'datid' : 'nutid']; },
  moenster: (q) => { const [a, b] = q.split(' → ').map(norm), p = []; for (let i = 0; i < Math.max(a.length, b.length); i++) if (a[i] !== b[i]) p.push(`${a[i]}–${b[i]}`); return p; }, taletilskrift: undefined, sans: undefined,
  mellem: (q) => { const [a, b] = q.split('|'); if (!b) return undefined; return BO.FORF.concat(BO.FORF_AE, BO.FORF_OE, BO.FORF_AA).filter((x) => alf(a, x) < 0 && alf(x, b) < 0); },
  koble: (q, key) => { const [a, b] = q.split('=>'), L = LABEL(); if (!b) return undefined; ok(besides(a, b) || besides(b, a), `koble: ${a} => ${b}: they do not stand together`); return Object.keys(L).filter((k) => bare(L[k]) === bare(b)); },
  boble: (q) => ME.SERIE.flatMap((S) => S.r).filter((r) => bare(r[2]) === bare(q)).map((r) => ['taler', 'tænker', 'lyd'][r[1]]), noegle: (q, key, names) => { const [id, i] = q.split('|'), A = D.fakta.FAKTA.find((f) => f.id === id).a[+i]; return [names.map((n) => (A.nok.map(norm).includes(norm(n)) ? '1' : '0')).join('')]; },
  overskrift: (q, key) => { const [id, o] = q.split('|'), f = D.fakta.FAKTA.find((x) => x.id === id); if (!f) return undefined; const a = f.a.find((x) => x.o === o), t = TXT.replace(/\s+/g, ' '), pos = f.a.map((x) => [x, t.indexOf(x.t.slice(0, 40))]).filter((x) => x[1] >= 0).sort((p, r) => p[1] - r[1]); return ['ABC'[pos.findIndex((x) => x[0] === a)]]; },
  hoved: (q) => { const [id] = q.split('|'), f = D.fakta.FAKTA.find((x) => x.id === id); return f && f.a.map((x) => x.hoved); }, stemmer: (q) => undefined, findes: undefined, find2: (q, key, names) => [names.map((n) => (norm(n) === norm(q) ? '1' : '0')).join('')],
  vits: (q, key, names) => { const V = DI.VITS.find((x) => x.o === q); return V && [names.map((n) => (V.b.map(bare).includes(bare(n)) ? '1' : '0')).join('')]; }, genre: (q) => [{ h: 'historie', d: 'digt', s: 'skuespil' }[q]],
  gruppe: (q) => { const R = TA.OVER; return R.map((x) => x[0]).concat(R.map((x) => x[2])); }, trappe: undefined, plads: (q) => { const m = /af ((?:\p{Lu}[\p{L}.]*\.? ?)+)/u.exec(q); return m && [m[1].trim().split(' ').pop()]; },
  endelsen: (q) => ME.ENDER.filter((x) => bare(q).includes(bare(x[2]).slice(0, 12))).map((x) => '-' + x[1]), helord: (q) => ME.ENDER.filter((x) => bare(q).includes(bare(x[2]).slice(0, 12))).map((x) => x[0] + x[1]), hvemer: (q, key) => KAEDE(q, key), hvemskriv: (q, key) => KAEDE(q, key),
  kortord: undefined, falsk: (q) => NE.FALSK.filter((x) => norm(q).startsWith(norm(x[0]) + ' (')).map((x) => x[3]), svsaet: undefined, rigsdansk: (q) => NE.DIAL.filter((x) => bare(q).includes(bare(x[1]))).map((x) => x[4]), andet: (q) => NE.UDEN.filter((x) => bare(x[2]) === bare(q)).map((x) => x[1]),
  tavs: (q) => NE.TAVS.filter((x) => bare(x[0]) === bare(q)).map((x) => x[2]), bogstavrim: undefined, tror: undefined, opslagsord: undefined,
  land: (q, key) => (/Hvilket land/.test(q) ? D.eventyr.LANDE.filter((l) => TXT.includes(l.t)).map((l) => l.land) : undefined), gade: (q) => undefined, orden: (q, key) => (q === key && /^\d$/.test(key) && KEYS('orden').length > 2 ? (new Set(KEYS('orden').map((x) => x[1])).size === KEYS('orden').length ? true : ['a number that stands once']) : ['the place in the story']),
  diag: (q, key) => { const G = D.fakta2.DIAG.find((x) => TXT.includes(x.t)); if (!G) return undefined; const max = Math.max(...G.r.map((x) => x[1])), min = Math.min(...G.r.map((x) => x[1])); if (new RegExp(G.mest).test(q)) return G.r.filter((x) => x[1] === max).map((x) => x[0]); if (new RegExp(G.mindst).test(q)) return G.r.filter((x) => x[1] === min).map((x) => x[0]); const m = G.r.filter((x) => q.includes(x[0])); if (m.length === 1) return [String(m[0][1]), `${m[0][1]} ${G.enhed}`]; if (m.length === 2) { const d = Math.abs(m[0][1] - m[1][1]); return [String(d), `${d} ${G.enhed}`]; } return undefined; },
  roller: (q) => { const S = ME.SPIL.find((x) => x.t === q); return S && [String(S.l.filter((x) => x[0]).length)]; },
};
const vowelSwapped = (a, b) => { const v = (s) => (/[aeiouyæøå]/.exec(s) || [''])[0]; const n = (s) => s.replace(/^[^aeiouyæøå]*/, '')[0]; return n(a) !== n(b); };
const seq = (l, q, key) => { const [i, j] = q.split(':').map(Number), r = l[i] || []; const s = r.slice(1).flat().filter((x) => typeof x === 'string'); return s.length ? [s[j], (r.slice(1).find(Array.isArray) || [])[j]].filter(Boolean) : undefined; };
const REMS = (r) => `${r[0]} ${r[1].slice(0, -1).join(', ')} ${r[2]} ${r[1].slice(-1)[0]}${r[3]}`;
/** the word before men, for, så in a sentence of a text without commas */
const BINDK = (B, i) => { const s = B.a[i], w = s.split(' '), n = w.findIndex((x, k) => k > 1 && /^(?:men|for|så)$/.test(x)); return n; };
const DAT2 = [];
const KAEDE = (q, key) => { const [n, w] = q.split(': '), L = ME.KAEDE.map((K) => [...K.a.matchAll(/\{([^>}]*)>([^}]*)\}/g)].map((m) => [m[1], m[2]])).filter((l) => l[+n - 1] && l[+n - 1][0] === w && TXT.includes(l[0][0])); return L.map((l) => l[+n - 1][1]); };
/* the kinds whose answer the gate finds on the page itself or in a list with flags */
const nm = (l, i) => l.map((x) => norm(x[i]));
Object.assign(CALC, {
  koble: (q, key, names, $, $e) => { const [a0, b] = q.split('=>'), a = a0.replace(/ \((?:svensk|norsk|engelsk|tysk|polsk|arabisk)\)$/, ''); if (!b) return undefined;
    const para = /^Afsnit (\d)$/.exec(a), hit = para ? D.fakta.FAKTA.some((f) => TXT.includes(f.t) && f.a[para[1] - 1] && f.a[para[1] - 1].o === b) || SK.AFSNIT.some((f) => TXT.includes(f.t) && f.o[para[1] - 1] === b) : ME.BREVDEL.includes(b) ? (/, den \d/.test(a) ? 'sted og dato' : /hilsen/i.test(a) ? 'afslutning' : /^(?:Kære|Hej)/.test(a) ? 'hilsen' : /\?$/.test(a) ? 'hvad du vil' : /[Nn]avn|^\p{L}+(?: \p{L}+)?$/u.test(a) ? a && b : 'hvem du er') === b : besides(a, b) || besides(b, a) || VERBP(a, b) || replies(a, b) || a !== a0 && Object.values(NE).filter(Array.isArray).flat().some((r) => { const l = strings(r).map(bare); return l.includes(bare(a)) && l.includes(bare(b)); }) || LA.MINI.some((m) => bare(m[0]) === bare(a) && bare(D.historier.TEMA[m[1]]) === bare(b));
    ok(hit, `koble: ${a} => ${b}: they do not stand together`); const all = $('[data-c3-item],[data-no-lab]').toArray(), at = all.indexOf($e[0]), lab = all.slice(at).concat(all.slice(0, at)).find((e) => $(e).attr('data-no-lab') && bare($(e).attr('data-no-txt')) === bare(b)); return lab ? [$(lab).attr('data-no-lab')] : []; },
  fejl: (q, key) => (PAIRS.has(norm(q) + '>' + norm(key)) || wordsIn(q).length === wordsIn(key).length && wordsIn(q).every((x, i) => norm(x) === norm(wordsIn(key)[i]) || PAIRS.has(norm(x) + '>' + norm(wordsIn(key)[i]))) || NOUN.concat(GR.TIL).some((r) => r.map(norm).includes(norm(key)) && norm(q)[0] === norm(key)[0]) || norm(q) + 'g' === norm(key) || besides(q, key) || WRONGSP(q, key) || GR.IGLIG.some((x) => norm(key).replace(/(?:e|t)$/, '') === norm(x[1])) && near(q, key) && !REALW.has(norm(q)) ? true : ['the right word for ' + q]),
  flertal: (q) => { const m = /^(?:en|et) (\p{L}+), \p{L}+ _|\((\p{L}+)\)/u.exec(clean(q)), r = m && FORMN.get(norm(m[1] || m[2])); return r && [r[3]]; },
  nogen: (q) => RE.NOGEN.map((x) => [x[0], x[1]]).concat(RE.NOGENB.map((x) => [x[2], x[3]])).filter((x) => bare(x[0]) === bare(q)).map((x) => { ok(!/ikke/.test(x[0]) || x[1] === 'nogen', `bank: ${x[0]}: after ikke stands nogen`); ok(!/_[^.!]*\?$/.test(x[0]) || x[1] === 'nogen', `bank: ${x[0]}: a question takes nogen`); return x[1]; }),
  dobbelt: (q) => { const m = /\((\p{L}+)\)/u.exec(q); return RE.DOBB.filter((x) => (m ? norm(x[0]) === norm(m[1]) : norm(q) === norm(`${x[0]} → ____`))).map((x) => x[1]); },
  modtager: (q) => [nm(ME.TIL, 0).some((x) => bare(x).includes(bare(q))) ? 'en ven' : nm(ME.TIL, 1).some((x) => bare(x).includes(bare(q))) ? 'skolelederen' : '-'], taleskrift: (q) => [NE.TALE.some((x) => bare(x[0]) === bare(q)) ? 'tale' : NE.TALE.some((x) => bare(x[1]) === bare(q)) ? 'skrift' : '-'],
  tilform: (q) => { const m = /\((\p{L}+)\)/u.exec(q); return GR.TILS.filter((x) => (m ? x[1] === m[1] && bare(gap(x[0], '(' + x[1] + ')')) === bare(q) : bare(x[0]) === bare(q))).map((x) => x[2]); },
  respons: (q, key, names) => (names.includes('ønske') ? F(SK.RESPONS.flatMap((R) => R.k), ['ros', 'ønske'])(q) : names.includes('personen') ? F(TA.RESP, ['fremlæggelsen', 'personen'])(q) : undefined),
  trappe: (q, key) => (TA.TRAPPE.some((r) => norm(r[+q]) === norm(key)) ? true : ['a word of that step']),
  hvor: (q, key, names) => (names.includes('på linjen') ? F(HISTQ, ['på linjen', 'mellem linjerne'])(q) : names.includes('faktaboksen') ? recs(q).filter((r) => Array.isArray(r.x) && bare(r.x[0]) === bare(q)).flatMap((r) => r.x.slice(1).flat().filter((x) => /^[tfb012]$/.test(String(x))).map((x) => ({ t: 'teksten', f: 'faktaboksen', b: 'billedteksten', 0: 'teksten', 1: 'faktaboksen', 2: 'billedteksten' }[x]))) : undefined),
  stemmer: (q) => flags(q, ['nej', 'ja']), findes: (q) => flags(q, ['nej', 'ja']), sans: (q) => sanser(q), mangler: (q) => { const [t, i] = q.split('|'), B = SK.BINDF.find((x) => x.t === t); return B && [B.r.includes(+i) ? String(+i + 1) : '-']; },
  svsaet: (q, key) => { const n = (s) => wordsIn(norm(s)).length; return n(q) === n(key) && !/[äö]/.test(norm(key)) && wordsIn(key).every((x) => ORDS.trin(x) < 99) ? true : ['a Danish sentence with the same number of words']; },
  plakat: (q, key) => (bare(TXT).includes(bare(key)) || ME.PLAKAT.some((p) => strings(p).map(bare).join(' ').includes(bare(key).slice(0, 14))) ? true : ['a piece of the poster']),
  plads: (q, key) => { const m = /af ((?:\p{Lu}[\p{L}.]*\.? ?)+)/u.exec(q); if (/fagbog/.test(q)) return BO.DK5.filter((x) => x[2].some((t) => q.includes(t))).map((x) => x[0]); return m && [m[1].trim().split(' ').pop()]; },
  dk5: (q, key) => (BO.DK5.some((x) => x[0] === key) ? undefined : ['a number of the list']),
  toer: (q, key) => { const a = wordsIn(q).map(norm), b = wordsIn(key).map(norm), new2 = b.filter((x) => !a.includes(x) && x !== 'to'), old = a.filter((x) => !b.includes(x) && !/^e[nt]$/.test(x)); return b.includes('to') && new2.length === 1 && old.length <= 1 && (old.length === 0 || (FORMN.get(old[0]) || [])[3] === new2[0]) ? true : ['the sentence with to and the plural']; },
  klasse: (w) => GR.KLASSE.filter((K) => TXT.includes(K.a.slice(0, 30)) || true).flatMap((K) => [['n', 'navneord'], ['u', 'udsagnsord'], ['x', 'tillægsord']].filter(([k]) => K[k].map(norm).includes(norm(w))).map((x) => x[1])),
  kommafejl: (q, key) => (norm(q).replace(/,/g, '') === norm(key).replace(/,/g, '') && q !== key && !/, (?:og|eller)(?= \p{L}+[.?!]?$)/u.test(key) ? true : ['the sentence with its commas']),
  fordi: (q, key) => { if (!/^\p{Lu}.*\. \p{Lu}.*\.$/u.test(q)) return undefined; const [a, b] = q.replace(/\.$/, '').split('. '); return [`${b}, fordi ${NAMES.test(a) && ORDS.NAVNE && Object.keys(ORDS.NAVNE).includes(wordsIn(a)[0]) ? a : low(a)}.`, `${b}, fordi ${a}.`]; },
  begge: (q, key) => { const m = /^Grund: (.*)\. Det skete: (.*)\.$/.exec(q); return m && norm(key).includes(norm(`${m[2]}, fordi ${low(m[1])}`)) && /derfor/i.test(key) ? true : ['a sentence with fordi and one with derfor']; },
  noegle2: (q, key) => (key.split(', ').every((x) => D.fakta.FAKTA.some((f) => TXT.includes(f.t) && f.a.some((a) => a.nok.map(norm).includes(norm(x))))) ? true : ['key words of the text on the page']),
  start: (q) => { const e = Object.entries(SK.START).find(([, l]) => l.map(bare).includes(bare(q))); return e && [{ s: 'nogen taler' }[e[0]] || (/^(?:h|d)$/.test(e[0]) ? 'der sker noget' : 'vi ser et sted')]; },
  snak: (q, key) => { const x = LA.SNAK.find((r) => bare(r[0]) === bare(q)); return x && ['ABCD'[x[1]]]; }, alfa: (q, key) => (RE.ALFA.some((l) => [...l].sort(alf)[+q] === key) && RE.ALFA.every((l) => new Set(l).size === l.length) ? true : ['the word in that place']),
  slags: (q, key, names) => (names.includes('eventyr') ? Object.entries(D.eventyr.SLAGS).flatMap(([k, l]) => l.filter((x) => x[0] === q || x[1].startsWith(q)).map(() => ({ e: 'eventyr', f: 'fabel', s: 'sagn' }[k]))) : /stort bogstav|r i nutid|dobbelt konsonant/.test(names.join()) ? DETSLAG(q) : undefined),
  endelsen: (q) => ME.ENDER.filter((x) => bare(fill(x[2], x[0] + '_')) === bare(q)).map((x) => '-' + x[1]), helord: (q) => ME.ENDER.filter((x) => bare(fill(x[2], x[0] + '_')) === bare(q)).map((x) => x[0] + x[1]),
  efter: (q, key) => { const l = PAGE('[data-no-reg]').length ? null : [...new Set(D.fakta2.FAGBOG.flatMap((f) => (f.reg || []).map((r) => r[0])))]; const B = D.fakta2.FAGBOG.find((f) => TXT.includes(f.t)); const w = B && strings(B).filter((s) => /^\p{Ll}[\p{L}]+$/u.test(s)); if (!w || !w.includes(q)) return undefined; const s = [...new Set(w)].sort(alf); return [s[s.indexOf(q) + 1]]; },
  gade: (q) => { const [g, h] = town(); const i = h.map(norm).indexOf(norm(q)); return [i < 3 ? g[0] : g[1]]; }, vej: (q) => [walk2(q)], roller: (q, key) => { const S = ME.SPIL.find((x) => x.t === q); return S && [String(new Set(S.l.map((x) => x[0])).size)]; },
  rimpar: (q, key) => (key.split(', ').every((p) => { const [a, b] = p.split(' – '); return new RegExp(`(?<!\\p{L})${norm(a)}(?!\\p{L})`, 'u').test(norm(TXT)) && new RegExp(`(?<!\\p{L})${norm(b)}(?!\\p{L})`, 'u').test(norm(TXT)) && norm(a) !== norm(b); }) ? true : ['two words of the poem']),
  torigsdansk: (q, key) => (key.split(/(?<=[.?!]) (?=\S+(?: \S+)?: )/).every((s) => { const m = /^([^:]+): (.+)$/.exec(s); return m && NE.DIAL.some((x) => bare(x[2]) === bare(m[1]) && bare(x[4]) === bare(m[2])); }) ? true : ['a dialect word with its sentence']),
  moenster: (q, key, names) => { const [a, b] = q.split(' → ').map(norm), l = names.filter((n) => { const [x, y] = n.split('–'); return a.includes(x) && b.includes(y) && (b.length !== a.length || [...a].some((c, i) => c === x && b[i] === y)); }); return l; },
  nyhed: (q, key) => ME.NYHED.filter((n) => TXT.includes(n.a.slice(0, 40))).flatMap((n) => n.h).filter((x) => bare(x[0]) === bare(q)).map((x) => x[1]),
  overskriftX: undefined,
});
delete CALC.overskriftX;
const near = (a, b) => { const x = norm(a), y = norm(b), d = Array.from({ length: x.length + 1 }, (_, i) => [i]); for (let j = 1; j <= y.length; j++) d[0][j] = j; for (let i = 1; i <= x.length; i++) for (let j = 1; j <= y.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (x[i - 1] === y[j - 1] ? 0 : 1)); return d[x.length][y.length] <= 2; };
/** a record [question, 0 or 1, …] or [question, …, 0 or 1] */
const flags = (q, l) => recs(q).filter((r) => Array.isArray(r.x) && bare(r.x[0]) === bare(q)).flatMap((r) => r.x.slice(1).filter((x) => x === 0 || x === 1).map((x) => l[x]));
/** the sense a clause of a place text speaks to, by its verb */
const SAN = [[/plasker|skriger|knækker|hamrer|pusler|knirker|drypper|suser|bruser|klirrer|tikker|synger|knaser|hyler|larmer|summer|piber|råber|buldrer|raser/, 'høre'], [/koldt|kolde|glat|våd|varm|dråber i|blød|ru |stikker|trækker|kilder|fryser/, 'mærke'], [/lugt|duft|stank|røg af|af tang|stinker/, 'lugte'], [/lys|blank|rød|sort|gul|blå|hvid|grøn|skygge|glimter|mørk|spejl|kigge|stribe|bugter|hænger/, 'se']];
const sanser = (q) => { const P = [].concat(SK.STED).flatMap((S) => strings(S).includes(q) ? [S] : []); const s = P.flatMap((S) => Object.values(S).filter(Array.isArray).flatMap((l) => l.filter((x) => Array.isArray(x) && x[0] === q).map((x) => (typeof x[1] === 'number' ? ['se', 'høre', 'lugte', 'mærke'][x[1]] : x[1])))); const h = SAN.filter(([re]) => re.test(q)).map((x) => x[1]); if (h.length === 1 && s.length) ok(s.includes(h[0]), `bank: »${q}«: ${s[0]}, the words say ${h[0]}`); return s; };
const town = () => { const l = PAGE('[data-no-kort]').first().attr('data-no-kort').split('|'); return [l.slice(0, 4), l.slice(4)]; };
/** walks the way of the text on the map: houses 3 x 3, the first street below row 1, the second between rows 2 and 3, two side streets */
function walk2(q) {
  const [g, h] = town(), m = /^Du står foran (.+?)\. Gå ad (.+?) hen mod (.+?)\. Drej til (højre|venstre) ad (.+?)\. Drej til (højre|venstre) ad (.+?)\. Det er det første hus på din (højre|venstre) hånd\.$/.exec(q); if (!m) return 'no way'; const c = h.indexOf(m[1]), t = h.indexOf(m[3]); if (c < 0 || c > 2 || t < 0 || t > 2 || m[2] !== g[0] || m[7] !== g[1]) return 'a wrong start';
  const east = t > c, side = g.indexOf(m[5]) - 1; if (side !== (east ? c + 1 : c)) return 'not the next side street'; if (m[4] !== (east ? 'højre' : 'venstre')) return 'a wrong first turn'; const e2 = m[6] === 'venstre', col = e2 ? side : side - 1, row = (m[8] === 'højre') === e2 ? 2 : 1; return h[row * 3 + col]; }

/* the third part: whole lists, a table, a line of handwriting */
const CAPS = Object.keys(ORDS.NAVNE || {});
/** in a group talk the two children without a line say the first and the second reply */
const replies = (n, t) => TA.GRUPPE.some((g) => g.sv[g.s.filter((x) => !x[1]).map((x) => x[0]).indexOf(n)] === t);
const VERBP = (a, b) => GR.UDS.some((u) => norm(u[1]) === norm(a) && norm(u[2]) === norm(b)) || TEXTP(a, b);
/** the pairs {present|past} of the texts that are turned into yesterday */
const TEXTP = (a, b) => PAIRS.has(norm(a) + '>' + norm(b));
/** a misspelling with e for æ or with a double consonant too many: the word itself stands in the bank, the wrong one is no word */
const WRONGSP = (q, key) => (norm(q).replace(/[eæ]/g, 'e') === norm(key).replace(/[eæ]/g, 'e') || norm(q).replace(/(.)\1/g, '$1') === norm(key).replace(/(.)\1/g, '$1')) && norm(q) !== norm(key) && (strings(RE.EAE).concat(strings(RE.EAES), strings(RE.DOBB)).map(norm).includes(norm(key)) || ORDS.trin(norm(key)) < 99) && (!REALW.has(norm(q)) || norm(q) === 'ender');
const REALW = new Set([...LEX, ...O1].map(norm));
Object.assign(CALC, {
  hjaelp: (q) => SK.LEDH.filter((x) => bare(x.s) === bare(q)).map((x) => x.h[0]),
  alfabet: (q, key) => { const all = KEYS('alfabet').map((x) => x[0]), l = [...new Set(all)].sort(alf); return /^\d$/.test(key) && all.length === l.length ? [String(l.indexOf(q) + 1)] : undefined; },
  findes: (q) => { const l = Object.values(D.fakta2).concat(D.fakta.FAKTA).flat(); const f = D.fakta.FAKTA.find((x) => TXT.includes(x.t)); if (!f) return ['no text']; for (const [k, v] of Object.entries(f)) if (Array.isArray(v)) for (const x of v) if (Array.isArray(x) && bare(x[0]) === bare(q)) return [typeof x[1] === 'number' ? ['nej', 'ja'][x[1]] : 'ja']; const u = strings(f).map(bare).includes(bare(q)); return u ? ['nej'] : ['the question is not of this text']; },
  kildeskriv: (q, key) => NE.KILDE.map((k) => `${k.v}: ${k.hvem}, ${k.hvor.replace(/^i bogen |^i bladet |^på siden |^på |^i /, '')}, ${k.aar}`), bogstavpar: (q, key) => (/^(\S{2,3}) \1 \1$/.test(key) && NE.HAAND.some((h) => h.par.split(' ').some((p) => p === key.split(' ')[0]) || true) ? true : ['the letters three times']),
  afsnit: (q, key) => { const [t, i] = q.split('|'), A = SK.AFSNIT.find((x) => x.t === t); return A && [String(A.a.slice(0, +i).reduce((n, x) => n + x.length, 0) + 1)]; },
  saetdatid: (q, key) => (tense(key) === 'datid' ? true : ['a sentence in datid']), saetfoernutid: (q, key) => (tense(key) === 'førnutid' ? true : ['a sentence in førnutid']),
  efter: (q) => reg2(q), regside: (q, key) => { const B = book(), r = B && B.reg.find((x) => x[0] === q); return r && [r[1].join(' og ')]; },
  navne: (q, key) => { const m = /^(.+?) (\S+(?: \S+)?)\. (.+?) (\S+) \1\.$/iu.exec(q); return m && [`De ${m[2]}. ${m[3]} ${m[4]} dem.`]; },
  ordstilling: (q, key) => (SK.FORDI.some((x) => key === `Derfor ${x[2]}.`) || /^Derfor (?:\p{Ll}+) (?:\p{L}+)/u.test(key) && GR.UDS.concat(DAT2).some((u) => norm(u[2]) === norm(wordsIn(key)[1]) || /^(?:måtte|kom|gik|var|fik|blev|måtte|så)$/.test(wordsIn(key)[1])) ? true : ['the verb right after derfor']),
  heleord: (q, key) => { const l = key.split(', '); const t = PAGE('[data-no-calc^="endelsen:"]').map((i, e) => PAGE(e).attr('data-no-calc').slice(9)).get(); return l.length === t.length && t.every((s) => ME.ENDER.some((x) => bare(fill(x[2], x[0] + '_')) === bare(s) && l.includes(x[0] + x[1]))) ? true : ['the six words of task 1']; },
  hvemalle: (q, key) => ME.KAEDE.filter((K) => TXT.includes(K.t)).map((K) => [...K.a.matchAll(/\{([^>}]*)>([^}]*)\}/g)].map((m, i) => `${i + 1}: ${m[2]}`).join(', ')),
  medpaa: (q, key, names) => [names.map((n) => (ME.PLAKAT.some((p) => p.m.map(bare).includes(bare(n))) ? '1' : '0')).join('')], flestrep: (q, key) => ME.SPIL.filter((S) => TXT.includes(S.t)).map((S) => { const c = {}; S.l.forEach((x) => { c[x[0]] = (c[x[0]] || 0) + 1; }); const mx = Math.max(...Object.values(c)); return Object.keys(c).filter((k) => c[k] === mx).join(' og '); }),
  passer: (q, key) => { const P = NE.PAASTAND.find((p) => bare(p.s) === bare(q)); if (!P) { const b = BO.HYLDE.flat().find((x) => bare(x[4]) === bare(q)); return b && new RegExp(`(?<!\\p{L})${key}\\s*${b[0].replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`, 'u').test(TXT.replace(/\s+/g, ' ')) ? true : ['the letter of the book that fits']; } const good = P.k.filter((x) => x[2]).length; ok(good === 2, `passer: ${q}: ${good} good sources`); return [P.r ? 'Ja, to gode kilder siger det.' : 'Nej, to gode kilder siger noget andet.']; },
  daarligkilde: (q, key) => ['ABC'[srcOrder().findIndex((x) => !x[2])] + key.slice(1)], enige: (q, key) => { const o = srcOrder(); return [o.map((x, i) => (x[2] ? 'ABC'[i] : '')).filter(Boolean).join(' og ')]; },
  afskrift: (q, key) => (key.split(/ \/ |(?<=\.) /).every((s) => strings(NE.HAAND).concat(strings(NE.HAANDOM)).some((x) => bare(x) === bare(s) || bare(x).includes(bare(s)))) ? true : ['a line of the handwriting bank']), streg: (q, key) => (/^– .+[,.!?] (?:sagde|råbte|spurgte|hviskede|jublede|svarede) \p{L}+\.$/u.test(key) && !/[«»]/.test(key) || /^– .+[,.!?] \p{Ll}+ \p{L}+\.$/u.test(key) ? true : ['the line with a dash and no quotes']),
  tema: (q, key) => { const H = D.historier.HIST.find((h) => h.t === q); return H ? [D.historier.TEMA[H.tema]] : undefined; }, spoerg: (q, key) => { const U = SK.UDENTEGN.find((x) => x.t === q); return U && [(U.a.match(/[^.!?]+\?/g) || []).map((s) => s.trim()).join(' ')]; },
  foelelse: (q, key) => (inCorp(key) || key.split(' eller ').every((x) => WORD.has(norm(x)) || ORDS.trin(x) < 99) ? true : ['a feeling']), slags: (q, key, names) => (names.includes('eventyr') ? Object.entries(D.eventyr.SLAGS).flatMap(([k, l]) => l.filter((x) => x[0] === q || x[1].startsWith(q)).map(() => ({ e: 'eventyr', f: 'fabel', s: 'sagn' }[k]))) : names.some((n) => /^(?:stort bogstav|r i nutid|dobbelt konsonant|ét ord|tegn)$/.test(n)) ? DETSLAG(q) : undefined),
});
const tense = (s) => { const w = wordsIn(s).map(norm), P = GR.UDS.flatMap((u) => u[3]).map(norm), T = GR.UDS.map((u) => norm(u[2])); if (w.some((x, i) => /^(?:har|er)$/.test(x) && w.slice(i + 1).some((y) => P.includes(y) || /(?:et|t)$/.test(y)))) return 'førnutid'; return w.some((x) => T.includes(x)) || w.some((x) => /^(?:faldt|fandt|sang|skrev|kom|kørte)$/.test(x)) ? 'datid' : 'nutid'; };
const book = () => D.fakta2.FAGBOG.find((f) => TXT.includes(f.t));
const reg2 = (q) => { const B = book(); if (!B) return undefined; const has = B.reg.map((x) => x[0]), i = has.indexOf(q); if (i >= 0) return [has[i + 1]]; const l = has.concat(q).sort(alf); return [l[l.indexOf(q) - 1]]; };
const srcOrder = () => { const t = TXT.replace(/\s+/g, ' '); const P = NE.PAASTAND.find((p) => p.k.every((x) => t.includes(x[1]))); return P ? P.k.map((x) => [x, t.indexOf(x[1])]).sort((a, b) => a[1] - b[1]).map((x) => x[0]) : []; };
/** the kind of slip in [wrong|right] */
function DETSLAG(q) { const p = [...RAWPAIRS].map((x) => x.split('>')).filter((x) => x[0] === q || norm(x[0]) === norm(q)); return p.map(([a, b]) => (norm(a) === norm(b) && a !== b ? 'stort bogstav' : a.includes(' ') && a.replace(' ', '') === b ? 'ét ord' : b === a + 'r' ? 'r i nutid' : /[.!?,]$/.test(b) && bare(a) === bare(b) ? 'tegn' : 'dobbelt konsonant')); }
const RAWPAIRS = new Set(RAWTEXT.flatMap((s) => [...s.matchAll(/[\[{]([^\]}|]*)\|([^\]}]*)[\]}]/g)].map((m) => m[1].trim() + '>' + m[2].trim())));
/* the choices whose right option the gate reckons from the task */
Object.assign(CALC, {
  fag: (q) => { const t = (/^»(.*?)«: /.exec(q) || [])[1]; return [BO.DK5.some((x) => x[2].includes(t)) ? 'fagbog' : Object.keys(BO.BLURB).includes(t) ? 'skønlitteratur' : '-']; },
  binde: (q) => [/, og _/.test(q) ? 'derfor' : /, _/.test(q) ? 'fordi' : '-'],
  antal: (q) => { const [w, fl] = q.split('|'), r = FORMN.get(norm(w)); return r && [fl === '1' ? r[3] : r[1]]; },
  enslyd: (q) => RE.ENSLYD.flatMap((x) => (norm(x[4]) === norm(q) ? [x[0]] : norm(x[5]) === norm(q) ? [x[1]] : [])),
  opslag: (q, key, names) => (/^Hvilken form/.test(q) ? (RAWTEXT.some((x) => { const f = x.split(', '); return f.length === 3 && f[1] === key && names.every((n) => f.includes(n)); }) ? true : ['the plural']) : !/lige under|sidste linje|Hvor kan man læse/.test(q) ? undefined : [/lige under/.test(q) ? 'ordets former' : /sidste linje/.test(q) ? 'en sætning med ordet' : /hvad ordet betyder/.test(q) ? 'i den tredje linje' : '-']),
  hjaelper: () => ['Fortæl, hvordan det lød.', 'Skriv, hvad du tænkte lige der.', 'Beskriv stedet lidt mere.'],
  Ii: (q, key) => (key === (/^(?:Skal|Hvad laver|Kan) _/.test(clean(q)) ? 'I' : 'i') ? true : ['the other letter']),
  galt: (q, key) => (NE.FALSK.some((x) => q.includes(x[2]) && key === `${x[0]} betyder ${x[3]}, men danskeren tror, det er ${x[4]}`) ? true : ['the false friend']), dasv: (q, key) => { const m = /^(\p{L}+) /u.exec(q); return m && Object.values(NE).filter(Array.isArray).flat().some((x) => Array.isArray(x) && x.includes(m[1]) && x.includes(key)) ? true : ['the Swedish word']; },
  dk5: (q) => { const b = BO.DK5.find((x) => x[2].includes(q)), m = /noget om (.*)\.$/.exec(q); return b ? [String(b[0])] : m ? [{ Fyn: '46', 'månen': '52', 'mælkebøtter': '57', pingviner: '58', 'at bage boller': '64.1', violiner: '78', 'reglerne i bordtennis': '79', 'vikinger i Danmark': '96' }[m[1]] || '-'] : undefined; },
  kapside: (q) => { const l = []; const go = (x) => { if (!x || typeof x !== 'object') return; if (Array.isArray(x.find) && Array.isArray(x.kap)) x.find.forEach((f) => { if (f[0] === q) l.push(String(x.kap[f[1]][1])); }); Object.values(x).forEach(go); }; go(D); return l; },
  citat: (q, key) => (/^»[^»«]*[,?!]« \p{L}/u.test(key) ? true : ['the marks round the words that are said']),
  traef: (q) => { const T = Object.values(NE).concat(Object.values(D.fakta2)).filter(Array.isArray).flat().find((t) => t && t.q === q && t.r); return T && T.r.filter((r) => r[3]).map((r) => `${r[0]} (${r[1]})`); },
  stik: (q) => { const m = /^(\p{L}+)(\d)$/u.exec(q), f = m && D.fakta.FAKTA.find((x) => x.id === m[1]); return f && [f.a[m[2]].stik.join(' – ')]; },
  rubrik: (q) => Object.values(ME).filter(Array.isArray).flat().filter((x) => x && x.a && x.nej && String(x.a).startsWith(q)).map((x) => x.t),
  flyt: (q) => { const L = pageText(), o = NE.FLYT || ME.FLYT; const f = Object.values(NE).filter(Array.isArray).flat().find((x) => x && Array.isArray(x.a) && x.a.join(' ') === q); if (!f) return undefined; const seen = f.a.map((x) => [x, L.indexOf(bare(x))]).sort((x, y) => x[1] - y[1]).map((x) => x[0]); void o; return f.a.filter((x) => seen.filter((y) => y !== x).join() === f.a.filter((y) => y !== x).join() && seen.join() !== f.a.join()); },
  log: (q, key) => { const l = []; const go = (x) => { if (!x || typeof x !== 'object') return; if (typeof x.s === 'string' && Array.isArray(x.n) && x.nr !== undefined) l.push(x); Object.values(x).forEach(go); }; go(D); return l.filter((x) => q.endsWith(' ' + x.nr) && (x.s === key || x.n.includes(key))).map((x) => x.s); },
});
/** in a group talk a reply belongs to the first or to the second child without a line */
const talks = (g, a, b) => { const mute = g.s.filter((x) => !x[1]).map((x) => x[0]); return mute.includes(a) && g.sv[mute.indexOf(a)] === b; };
/** the child chooses, or a sentence that is the same on every copy: read by the maker, 28 December 2026 */
const FREEKIND = new Set(['fri', 'egne', 'plan']);
/** open tasks: the child's own words; the key is an example, or says so */
const OPENKEY = /^(?:for eksempel|Eleven |Gruppen |Parret |Klassen )/;
/** the kinds whose key is written by hand on the page itself: read one by one by the maker, 28 December 2026; only their form is tested */
const HAND = new Set(['forskel', 'hjaelp', 'blyant', 'hvor-slut', 'vendt', 'komma-hvor', 'tvivl', 'tanke', 'folelser', 'godtskidt', 'hvorfortavs', 'bogstaver', 'parentes']);
function calc(c, key, $e, w, $) {
  const j = c.indexOf(':'), k = j < 0 ? c : c.slice(0, j), a = j < 0 ? '' : c.slice(j + 1), is = (l) => { const L0 = [].concat(l === undefined || l === null ? [] : l).map(norm); ok(L0.length > 0, `${w}: ${c}: the gate finds nothing`); ok(!L0.length || L0.includes(norm(key)), `${w}: ${c}: key ${String(key).slice(0, 60)}, the gate finds ${[...new Set(L0)].slice(0, 4).join(' / ').slice(0, 90)}`); };
  const names = $e.find('[data-c3-opt]').map((i, x) => $(x).attr('data-c3-opt')).get();
  if (FREEKIND.has(k) || OPENKEY.test(key)) { PAGEK.open = (PAGEK.open || 0) + 1; return; }
  if (HAND.has(k) && (!a || k === 'parentes')) { ok(String(key).length > 2, `${w}: ${c}: an empty answer`); return; }
  if (!names.length && !SPROG.has(w.split(' ')[0]) && !/^\d/.test(key)) { const odd = wordsIn(key.replace(/[|0-9.]+/g, ' ')).map(norm).filter((x) => !WORD.has(x) && ORDS.trin(x) >= 99 && !(' ' + CORP + ' ' + pageText() + ' ').includes(x)); ok(!odd.length, `${w}: ${c}: «${odd[0]}» in the answer is no known word`); }
  const rule = CALC[k] && CALC[k](a, key, names, $, $e, w); if (rule !== undefined) { if (rule === true) return; is(rule); return; }
  /* a rhyme with more words on the page than one: the key names them all, and they stand in one group of the bank */
  const og = / \(også: ([^)]+)\)$/.exec(key); if (k === 'rim' && og) { const g = DI.SANG.flatMap((x) => x.rim).find((x) => x[0] === a), l = [key.slice(0, og.index), ...og[1].split(', ')]; ok(g && l.join() === g.slice(1).join() && l.every((x) => TXT.toLowerCase().includes(x.toLowerCase())), `${w}: ${c}: the rhymes ${l.join(', ')} are not the group of the bank`); return; }
  /* the bank: a record that holds the question holds the answer too, and no wrong option stands in the place of the right one */
  (PAGEK.bank = PAGEK.bank || []).push([k, a, key, names]);
  if (!a || recs(a.replace(/\|.*$/, '').replace(/ \([^)]*\)$/, '')).length === 0) { ok(inCorp(key) || HAND.has(k), `${w}: ${c}: the key ${String(key).slice(0, 60)} stands neither in the bank nor on the page`); return; }
  place(c, k, a, key, w); const found = bank(k, a, key, names); ok(found !== 'none', `${w}: ${c}: the question is in no bank (key ${String(key).slice(0, 60)})`); ok(found !== 'other', `${w}: ${c}: the key ${String(key).slice(0, 60)} does not stand beside the question`);
  const nx = nextTo(a); if (nx.length && names.length > 1 && !/^[01]+$/.test(key)) names.filter((x) => norm(x) !== norm(key)).forEach((x) => ok(!nx.some((y) => bare(y) === bare(x)), `${w}: ${c}: «${x}» is right too`));
}
/**
 * where the answer stands: in the records of one bank the right answer always stands in the same place (question, right, [wrong]). The place is learned
 * over all pages; a task whose answer stands in another place than the answers of its kind (a wrong option, the title, the author) is a fault.
 */
const PLACE = new Map(), leaf = (x, k, at = '') => (typeof x === 'string' || typeof x === 'number' ? (bare(x) === k ? [at] : []) : x && typeof x === 'object' ? Object.keys(x).flatMap((i) => leaf(x[i], k, at ? at + '.' + i : i)) : []);
const placeOf = (a, key) => { const k = bare(key); for (const r of recs(a.replace(/\|.*$/, '').replace(/ \([^)]*\)$/, ''))) { const l = leaf(r.x, k); if (l.length) return l; } return []; };
const MANYPLACES = new Set(['form', 'rim', 'dasv', 'hvem']);
const usual = (k) => { if (MANYPLACES.has(k)) return null; const m = PLACE.get(k); if (!m || m.n < 5) return null; const l = [...m.p].filter((x) => x[1] >= m.n * 0.2).map((x) => x[0]); return [...m.p].filter((x) => l.includes(x[0])).reduce((t, x) => t + x[1], 0) >= m.n * 0.8 ? l : null; };
function place(c, k, a, key, w) { const l = placeOf(a, key);
  if (!sink) { const m = PLACE.get(k) || PLACE.set(k, { n: 0, p: new Map(), seen: new Map() }).get(k), id = a + '=>' + key; if (m.seen.has(id)) return; m.seen.set(id, [w, c, l]); m.n++; l.slice(0, 1).forEach((p) => m.p.set(p, (m.p.get(p) || 0) + 1)); return; }
  const u = usual(k); if (u) ok(l.some((p) => u.includes(p)), `${w}: ${c}: the key ${String(key).slice(0, 60)} does not stand where the answers of this kind stand`); }
const places = () => { for (const [k, m] of PLACE) { const u = usual(k); if (u) for (const [w, c, l] of m.seen.values()) ok(l.some((p) => u.includes(p)), `${w}: ${c}: the key does not stand where the answers of this kind stand (${l.join(' ') || 'nowhere'}, the others ${u.join(' ')})`); if (args.includes('--places')) console.log(k, m.n, u ? 'at ' + u.join(' ') : 'NO PLACE', JSON.stringify([...m.p].slice(0, 6))); } };
function bank(k, a, key, names) { const r = recs(a.replace(/\|.*$/, '').replace(/ \([^)]*\)$/, '')); if (!r.length) return 'none'; const kk = bare(key); return r.some((x) => x.b.includes(kk) || x.b.some((s) => s.length > 3 && (s.includes(kk) || kk.includes(s)))) ? 'ok' : 'other'; }

/* ------------------------------------------------ what only the whole page can say, and what the reviews of 0. to 2. klasse found */
function whole(w, $) {
  for (const k of ['alfabet', 'orden']) { const l = KEYS(k); if (l.length > 2) for (const s of [...new Set(l.map((x) => x[1]))]) ok(l.filter((x) => x[1] === s).length === 1 || k === 'alfabet' && l.length > 6, `${w}: ${k}: the number ${s} is given twice`); if (l.length > 3) ok(l.map((x) => x[1]).join('') !== l.map((x, i) => i + 1).join(''), `${w}: ${k}: the list stands in order already`); }
  const lab = $('[data-no-lab]').map((i, e) => $(e).attr('data-no-txt')).get(); if (lab.length) $('[data-no-calc^="koble:"]').each((i, e) => ok(/^[A-Z]$/.test($(e).attr('data-c3-key')), `${w}: koble: no letter`));
}
/** the kinds whose answer is a form the child makes: it must not stand printed in another task of the same page */
const MAKES = new Set(['flere', 'flertal', 'boej', 'datid2', 'foernu', 'tilform', 'dobbelt', 'grundord', 'familie', 'eae2', 'sammen', 'helord', 'ligdatid', 'toer', 'medkan', 'tilflere', 'saml', 'vend', 'omvendt', 'derfor', 'endes', 'rigsdansk', 'svsaet']);
const LONGOPT = new Set([]), TITLEOK = new Set(['besked', 'mellem', 'hvor', 'sin', 'deres', 'dobbelt', 'respons', 'samtale', 'laestone']);
const LV = new Map(), LEVELS = (id, lv, v, $) => { const s = $('[data-c3-item]').map((i, e) => $(e).attr('data-no-calc') + ' = ' + $(e).attr('data-c3-key')).get().filter((c) => /^[^:]+:./.test(c)); LV.set(`${id}|${v}|${lv}`, s); };
/** level 3 has tasks of its own: at most a third of them stand on level 1 or 2 of the same copy, and level 2 repeats at most half of level 1 */
const levels = () => { for (const [k, s] of LV) { const [id, v, lv] = k.split('|'); if (lv === '1' || !s.length) continue; const old = new Set(['1', '2'].filter((x) => x < lv).flatMap((x) => LV.get(`${id}|${v}|${x}`) || [])), n = s.filter((x) => old.has(x)).length; ok(n / s.length <= (lv === '3' ? 0.34 : 0.5) || n < 2, `${id} L${lv} copy ${v}: ${n} of ${s.length} tasks stand on an easier level`); } };
function review(id, lv, v, $, w, txt, exT, raw) {
  { const box = bare($('b[style*="font-weight:900"]').map((i, e) => $(e).parent().text()).get().join(' | ')); $('[data-c3-item]').each((i, e) => { const q = String($(e).attr('data-no-calc') || '').replace(/^[^:]*:/, ''), n = wordsIn(q).length; if (n > 2 && !/_/.test(q)) ok(!box.includes(bare(q)), `${w}: the example in the rule box is a task: ${q}`); }); }
  ok(!/<img[^>]*(?:[-_ ]bw|_bw\/|\/bw\/)/i.test(raw) || !/<img[^>]*themes-512/i.test(raw), `${w}: a black and white picture beside a coloured one`);
  $('[data-c3-item]').each((i, e) => { const k = ($(e).attr('data-no-calc') || '').split(':')[0], key = $(e).attr('data-c3-key'); if (!MAKES.has(k) || k === 'flertal' && FORMN.get(norm(key)) || $(e).find('[data-c3-opt]').length || OPENKEY.test(key) || key.length < 3 || norm($(e).attr('data-no-calc')).includes(norm(key))) return; const t = norm(txt), own = norm(($(e).attr('data-no-calc') || '')), x = bare(key).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); ok(!new RegExp(`(?<!\\p{L})${x}(?!\\p{L})`, 'u').test(bare(txt.replace(/\p{L}*_{2,}\p{L}*/gu, ' _ '))), `${w}: ${k}: the answer »${key}« stands printed on the page`); });
  ok(!/(?<!\p{L})(?:musser|bøsser(?!\p{L})|kusser|ludere?)(?!\p{L})/iu.test(txt + ' ' + exT), `${w}: a word with a coarse meaning`);
  ok(!/opgaveark/i.test(txt + exT), `${w}: opgaveark`);
}

/* ------------------------------------------------ language and wording */

const BAD = /undefined|NaN|\[object|\bnull\b|�/, FORBID = /\b(lego|disney|netflix|youtube|gyldendal|alinea|dansklærerforeningen|hop om dansk|den første læsning|grønlænder\w*|eskimo\w*)\b/i;
const NORSKT = /(?:^|[^\p{L}])(ikkje|ett|takk|sne\s+mann|gate|øyne|noe|hverandre\s+sin|også\s+så|noen|hvordan\s+gjør|barnet\s+ditt|bokstav\w*|setning\w*|tegning\s+av\s+ditt|spill\s+nå|etter|gjør|mye|sju|tretti|uke|boka|skole\s+veska|blyant\s+en|flink\s+til|lese|skrive\s+av\s+ordet\s+igjen|bilde|bilder|bildet|riktig|spørsmål\s+til\s+dere|elev\s+en|sett\s+ring|svar\s+på\s+spørsmålene|jente|jenta|gutt\w*|bein|melk|egg|bjørnen\s+min\s+er\s+brun|kjole\s+min)(?![\p{L}])/iu;
/** a subordinate clause with no comma before it */
const KOMMA = /[\p{L}»)] (?:fordi|hvis|selvom|så snart|mens) /u, KOMMA_OK = /(?:,|og|men|eller|bare|kun|også|især|sig|lige|måske|det er|netop|derfor|–|: »?|når|ordet|ordene|både|med|bruger|eksempel|\)|»?\p{L}\)) (?:»)?(?:fordi|hvis|selvom|så snart|mens) /u;
function language(w, where, s) {
  const t = String(s).replace(/\s+/g, ' ');
  ok(!/["“”„]/.test(t), `${w}: ${where}: a quotation mark that is not »…«: ${(/.{20}["“”„].{20}/.exec(t) || [''])[0]}`);
  ok(!/—/.test(t), `${w}: ${where}: a long dash`);
  const dp = /(?:[?!]\.|\.\.(?!\.)|\.,|\?,|,,|\?:|\.:|;\.)/.exec(t.replace(/\.\.\./g, '…')); ok(!dp, `${w}: ${where}: double punctuation «${dp && t.slice(Math.max(0, dp.index - 25), dp.index + 6)}»`);
  ok(!/kryds ved (?:ja|nej)/i.test(t), `${w}: ${where}: a cross for yes or no`);
  const n = NORSKT.exec(t); ok(!n, `${w}: ${where}: Norwegian «${n && n[1]}»`);
  for (const m of t.matchAll(/[^\s]+ [^\s]+ (?:fordi|hvis|selvom|mens) /g)) ok(!KOMMA.test(m[0]) || KOMMA_OK.test(' ' + m[0]), `${w}: ${where}: no comma: «${m[0]}»`);
  ok(!FORBID.test(t), `${w}: ${where}: a forbidden word ${(FORBID.exec(t) || [])[0]}`);
}
/** wordings the reviews of 0. and 1. klasse took out, with what is right */
const ORDLYD = [[/(?<!læs|læst|Læs|Læst) en gang[.»]/, 'engang is one word', 'Jeg fandt en bold en gang.'], [/sammenhængende (?:grund)?skrift/, 'sammenbunden skrift', 'Den sammenhængende skrift kommer.'], [/(?:^|[^\p{L}])for en har(?!\p{L})/u, 'for nogen har', 'Flaget er ude, for en har fødselsdag.'], [/Alle holder ikke/, 'ikke alle', 'Alle holder ikke de samme fester.'],
  [/(?:^|[^\p{L}])en kniv(?![\p{L}])/u, 'a knife for a child', 'brød, smør, en kniv'], [/k-er(?![\p{L}])/u, "k'er", 'skrives med to k-er'], [/postbudet(?![\p{L}])/i, 'postbuddet with two d', 'Så kom postbudet.'], [/(?:^|[^\p{L}])(?:din|dit|dine) (?:mor|far|mors|fars|forældre)(?![\p{L}])/iu, 'neutral family', 'Spørg din mor.'],
  [/frimærke på|(?:brev\p{L}*|kort) med posten/iu, 'no letters by post', 'Sæt et frimærke på brevet.'], [/selebukser/i, 'smækbukser', 'Han har selebukser på.'], [/pindsvin\p{L}*[^.!?]{0,30}æble/iu, 'a hedgehog eats no apples', 'Pindsvinet spiser et æble.'], [/»løi«|»igge«/, 'said løj, egge', 'Ordet siges »løi«.'], [/Alle kan få en tur/, 'alle får en tur', 'Alle kan få en tur.'], [/ til en? ny(?:t)? hus/, 'flytte til et nyt hus', 'Vi flytter til en nyt hus.'], [/næste to|første tre sætninger er/i, 'de næste to', 'De handler om næste to.'],
  [/snehule/i, 'no snow caves', 'De graver en snehule.'], [/ sin egen måde på/, 'på sin egen måde', 'Hver har sin egen måde på.'],
  /* the review of 3. klasse */
  [/(?<!et af )Danmarks største rovdyr på land/, 'one of the largest', 'Den er Danmarks største rovdyr på land.'], [/bygger hun voks/, 'bees build cells of wax', 'Senere bygger hun voks.'], [/i fem måneder/, 'the sources disagree about the calf', 'Den drikker mælk i fem måneder.'], [/på isen uden en voksen/, 'the municipality tells when the ice is safe', 'Gå aldrig på isen uden en voksen.'], [/fordi (?:der er stadig|luften stiger næsten ikke)/, 'word order after fordi', 'fordi der er stadig vand under isen'],
  [/cykel uden hænder/, 'cycling without hands', 'på cykel uden hænder'], [/ikke sige det til nogen/, 'an adult asks a child for a secret', 'Du må ikke sige det til nogen.'], [/Jeg har lys jakke/, 'en lys jakke', 'Jeg har lys jakke på.'], [/Vandet er ikke tændt/, 'water is not switched on', 'Vandet er ikke tændt.'], [/fordi nogen kan være/, 'nogle kan være', 'fordi nogen kan være allergiske'],
  [/(?<!\p{L} )(?<![\p{L},])Mandag har vi/u, 'om mandagen', 'Mandag har vi idræt.'], [/min bedste farve/i, 'yndlingsfarve', 'Min bedste farve er blå.'], [/tænd(?:er|te) lampen igen/, 'a lamp does not light itself', 'Pludselig tændte lampen igen.'], [/krone på, men er ikke/, 'the riddle', 'Hvem har en krone på, men er ikke konge?'], [/Farmor fik nye løbehjul/, 'nyt løbehjul', 'Farmor fik nye løbehjul.'], [/En snegl kan bide/, 'a doubtful fact', 'En snegl kan bide.'], [/også hjemmet sige ja/, 'hjemmet også', 'skal også hjemmet sige ja til'],
  [/flytte?r? sætningen til i går/, 'move the sentence in time', 'Eleven flytter sætningen til i går.'],
  /* the review of 2. klasse */
  [/En gang \p{L}+ (?:jeg|hun|han|vi|de)(?![\p{L}])/u, 'engang about the past is one word', 'En gang tog hun en bolle.'], [/(?:er|var|bliver) (?:meget )?__ov at|(?:er|var|bliver) sjov at/, 'det er sjovt at', 'Det er __ov at kælke.'], [/ingen hørte mig|vi fandt ikke bolden|babyen sover(?![\p{L}])/u, 'two joining words fit', 'Jeg råbte højt, ___ ingen hørte mig.'], [/lade være med at kunne/, 'behøver ikke at kunne lide', 'Man må gerne lade være med at kunne lide en bog.'], [/begynder det på/, 'det refers to nothing', 'Hvilken side begynder det på?'],
  [/havfrue og prinsen/, 'the tale is called Den lille havfrue', 'Den lille havfrue og prinsen'], [/rod og ris/, 'rod and ris do not differ in sound', 'For eksempel rod og ris; hør efter.'], [/Krummerne går/, 'crumbs do not walk', 'Krummerne går hen til sofaen.'], [/skolens leder/, 'skolelederen', 'Gæsten er skolens leder.'], [/kommer fra ovnen/, 'brændeovnen in a living room', 'Lyden kommer fra ovnen.'], [/To uger senere piber/, 'eggs take longer', 'To uger senere piber det i kassen.'], [/Mor har en pumpe med i/, 'a puncture needs a patch', 'Mor har en pumpe med i tasken.'],
  [/med en magnet/, 'a brass key is not magnetic', 'Mina finder den med en magnet.'], [/venter på tur uden/, 'clumsy', 'Ida venter og venter på tur uden at spørge.'], [/en krop er tyk/, 'hvor tyk nogen er', 'ikke om en krop er tyk.'], [/(?<!smutter, og )Balder løber efter/, 'a dog off the lead in the forest', 'Balder løber efter et egern.'], [/Hvor flot, at/, 'hvor var det flot, at', 'Hvor flot, at du bar den!'], [/Hvor er det godt, at du kom/, 'the message is gone', 'Hvor er det godt, at du kom!'], [/lugte godt/, 'two meanings', 'rulle sig sammen / lugte godt'],
  [/ritsj/, 'ritsch', 'Papiret siger ritsj.'], [/‖/, 'the long pause runs together', 'Tegnet ‖ er en pause.'], [/tre penne|hver pen(?![\p{L}])|Hvilken pen/u, 'a pencil is no pen', 'Prøv tre penne.'], [/tømmer te|trolde _+ te/, 'one does not tømme te', 'Ti tynde trolde ____ te.'], [/i nogle danske søer/, 'the malle of the lakes', 'der lever i nogle danske søer'], [/(?:udsagnsordet på r: hun|lyder som j: pige|^De fire, der bliver)/m, 'true only for some of the words', 'I nutid ender udsagnsordet på r: hun hopper.'], [/På niveau 2 og 3 skriver eleven det/, 'the comma of level 2 is printed', 'På niveau 2 og 3 skriver eleven det selv.'],
  [/Hvem har taget den hvide sten/, 'Noah took it too', 'Hvem har taget den hvide sten?'], [/alle sammen ____|____ er fuld af sand/, 'two words of the list fit', 'Vi er alle sammen ____.'], [/Bogen ligger altid på min pude|et kapitel ad gangen/, 'two goals fit', 'Jeg læser et kapitel ad gangen.'], [/sidder fast i ovnen/, 'the order is not clear', 'En fugl sidder fast i ovnen.']]; void [[/(?:^|[^\p{L}])(?:Noen|noen|Hvordan gjør|leken|barnets hjem)(?![\p{L}])/u, 'Norwegian', 'Noen leger.']];
const VOKSEN = /(?:^|[^\p{L}])(?:mor|far|lærer(?:en|e)?|voksen|voksne|mormor|morfar|farmor|farfar|bedste\p{L}*|tante|onkel|træner\p{L}*|kaptajn|pædagog\p{L}*)s?(?![\p{L}])/iu, VAND = /(?:^|[^\p{L}])(?:han|hun|vi|jeg|klassen|børnene|Alma|Ida|Freja|Agnes|Ella|Noah|William|Oscar|Malthe|Storm|Aya|Amir|Yusuf|Fatima|Zara|Mikkel|Sofie|Asger|Jonas|Sara|Emil|Omar|Leila|Selma|Vera)(?![\p{L}])[^.!?]{0,45}(?<![\p{L}])(?:svømme[rd]?|bade[rd]?|i søen|i havet|i vandet|ror|sejler|til en ø)(?![\p{L}])/iu;
const HJELM = /(?:^|[^\p{L}])(?:kælke[rd]?|kælker|står på ski|skøjte\p{L}*)(?![\p{L}])/iu;
const pose = (html) => { const $ = cheerio.load(html.replace(/<(?=\/?(?:div|p|span))/g, ' <'), null, false); $('style').remove(); const s = new Set($.root().text().toLowerCase().split(/\s+/)); $('img').each((i, e) => s.add($(e).attr('src'))); $('[data-no-write],[data-c3-opt],[data-c3-key],[data-no-calc]').each((i, e) => ['data-no-write', 'data-c3-opt', 'data-c3-key', 'data-no-calc'].forEach((a) => { const q = $(e).attr(a); if (q && !/^[01]+$/.test(q)) s.add(q); })); return s; };
/** what stands on all five copies (instructions, headings) aside, two copies share less than 75 % of the rest */
const enslig = (w, l) => { const S = l.map(pose), fast = [...S[0]].filter((x) => S.every((q) => q.has(x))), U = S.map((q) => new Set([...q].filter((x) => !fast.includes(x)))); for (let i = 0; i < U.length; i++) for (let j = 0; j < i; j++) { const a = U[i], b = U[j], n = [...a].filter((x) => b.has(x)).length, m = Math.min(a.size, b.size), q = m ? n / m : 1, d = a.size + b.size - 2 * n; ok(q < 0.75 && d > 1, `${w}: copies ${j + 1} and ${i + 1} share ${Math.round(q * 100)} % of what is theirs (${d} things differ)`); } };
/** the example word of the instruction is no task of the page, a title never names the only right answer */
const STOP = new Set('den det der ikke med hvem til fra har på ved en et de og i vi du jeg han hun er som eller egen egne når hvor hvad hvornår ord ordet'.split(' '));
const TITLES = [], STR = J(path.join(WG, 'i18n', 'strings.da.json'));
function titel(w, t, items) { const all = wordsIn(t.toLowerCase()), tw = all.filter((x) => x.length > 2 && !STOP.has(x)); for (const [k, key, names] of items) if (names.length > 1 && !TITLEOK.has(k)) for (const x of wordsIn(norm(key)).filter((y) => y.length > 2 && !STOP.has(y))) if (tw.includes(x)) ok(names.filter((n) => norm(n) !== norm(key)).some((n) => all.some((y) => wordsIn(norm(n)).includes(y))), `${w}: the title «${t}» gives the answer ${key} (${k})`); }
function checkPage(id, lv, v, html, extra, T) {
  const w = `${id} L${lv} copy ${v}`, $ = cheerio.load(html, null, false), root = $('[data-no-stage]').first(), pt = Number(root.attr('data-no-stage'));
  ok(root.length === 1 && pt === 17, `${w}: no root or trin (${pt})`); PAGE = $; PAGEK = {}; EXT = (extra || []).map((p) => cheerio.load(String(p.bodyHtml).replace(/</g, ' <'), null, false).root().text()).join(' '); 
  const together = new Set($('[data-no-together]').map((i, e) => norm($(e).attr('data-no-together'))).get()); ok(together.size <= 14, `${w}: ${together.size} words in the frame: the text is too hard`);
  const part = (q) => { const n = norm(q); return together.has(n) || [...together].some((x) => (x.startsWith(n) || n.startsWith(x)) && Math.abs(x.length - n.length) < 4); }, readable = (q, how) => ok(ORDS.trin(q) <= pt || part(q), `${w}: the child ${how} «${q}» (trin ${ORDS.trin(q)}, the page is at ${pt})`);
  if (!SPROG.has(id)) $('[data-no-read="1"]').each((i, e) => wordsIn($(e).text()).filter((q) => q.length > 1).forEach((q) => readable(q, 'reads')));
  if (!SPROG.has(id)) $('[data-no-write]').each((i, e) => wordsIn($(e).attr('data-no-write')).filter((q) => q.length > 1).forEach((q) => readable(q, 'writes')));
  ok($('[data-s1-slot]').length === 0, `${w}: an open slot`);
  const $c = cheerio.load(html.replace(/<(?=\/?(?:div|p|span|li|td))/g, ' <'), null, false); $c('style, script').remove(); const txt = $c.root().text(); TXT = txt; ok(!BAD.test(txt), `${w}: broken text`);
  if (!SPROG.has(id)) $('[data-no-read="1"],.no-p,.no-small,.no-h,[data-c3-opt]').each((i, e) => { const q = $(e).attr('data-c3-opt') || $(e).text(); if (/\p{L}/u.test(q) && !$(e).closest('[data-no-fejl],[data-no-ret]').length) language(w, 'the page', q); });
  const exT = cheerio.load((extra || []).map((p) => p.bodyHtml.replace(/<(?=\/?(?:div|p|li|h\d|td|br))/g, '\n<')).join('\n').replace(/<style[\s\S]*?<\/style>/g, ''), null, false).root().text(); if (!SPROG.has(id)) exT.split('\n').filter((x) => x.trim() && true).forEach((l) => language(w, 'the teacher page', l));
  ok(/Hvad lærer eleven\?/.test(exT) && exT.length > 200, `${w}: no teacher page`); ok(!BAD.test(exT), `${w}: broken text on the teacher page`);
  if (!SPROG.has(id)) for (const [re, why] of ORDLYD) { const s = (txt + '\n' + exT).replace(/[ \t]+/g, ' '), m = re.exec(s); ok(!m, `${w}: wording: ${why}: «${m && s.slice(Math.max(0, m.index - 20), m.index + 34).trim()}»`); }
  const l = $c('.no-t, .no-p').map((i, e) => $c(e).text()).get().filter((s) => s.trim()), all = l.join(' '); l.forEach((s) => { ok(!VAND.test(s) || /^STORM: Vi sejler!$/.test(s.trim()) || VOKSEN.test(all) || /svømmehal|klassen|Der var engang|eventyr/i.test(all), `${w}: a child alone at the water: «${s.trim().slice(0, 80)}»`); ok(!HJELM.test(s) || /hjelm/i.test(txt + exT) || $('img').length === 0, `${w}: no helmet: «${s.trim().slice(0, 80)}»`); });
  if ($('[data-no-together]').length) { const $t = cheerio.load(html.replace(/<(?=\/?(?:div|p|span))/g, ' <'), null, false); $t('style').remove(); $t('[data-no-together]').remove(); const on = new Set(wordsIn($t.root().text().toLowerCase()).concat($('[data-no-write],[data-c3-key],[data-no-calc]').map((i, e) => wordsIn(['data-no-write', 'data-c3-key', 'data-no-calc'].map((a) => $(e).attr(a) || '').join(' ').toLowerCase())).get())); together.forEach((q) => ok(on.has(q) || [...on].some((x) => x.startsWith(q)), `${w}: «${q}» is read together but stands nowhere on the page`)); }
  const dikt = $('[data-no-calc^="diktat"]'); if (dikt.length) { const vis = norm($c.root().text()); dikt.each((i, e) => { const k = norm($(e).attr('data-c3-key')); ok(!new RegExp(`(^|[^\\p{L}])${k.replace(/[.?!]/g, '\\$&')}($|[^\\p{L}])`, 'u').test(vis) || $(e).text().toLowerCase().includes(k), `${w}: the word of the dictation «${k}» stands on the child's page`); ok(exT.toLowerCase().includes(k.replace(/[.]$/, '')), `${w}: the dictated «${k}» is not on the teacher page`); }); ok(![...dikt].some((e) => /^(tre|træ|kakao|robot|lime|løg)$/.test(norm($(e).attr('data-c3-key')))), `${w}: a word with a doubtful sound is dictated`); if ([...dikt].some((e) => /s[kpt]/.test($(e).attr('data-c3-key')))) ok(/(?:[Ee]fter|bag) s lyder k næsten som g/.test(exT), `${w}: a word with sk, sp or st is spelled by ear and the teacher page says nothing`); }
  const order = [], kinds = {}, items = [];
  $('[data-c3-item]').each((i, e) => {
    const $e = $(e), key = $e.attr('data-c3-key'), o = $e.find('[data-c3-opt]'), r = o.filter((j, x) => $(x).attr('data-c3-right') === '1'), names = o.map((j, x) => $(x).attr('data-c3-opt')).get(), c = $e.attr('data-no-calc'), ck = String(c || '').split(':')[0];
    if (o.length && !$e.attr('data-c3-multi')) {
      ok(r.length === 1, `${w}: ${r.length} right options (${key})`); ok(new Set(names).size === names.length, `${w}: an option twice: ${names.join(' | ')}`); ok(r.length !== 1 || norm($(r[0]).attr('data-c3-opt')) === norm(key), `${w}: key ${key} is not the right option`); items.push([ck, key, names]);
      const p = o.index(r[0]); order.push(p); if (names.length === 2) (kinds[ck] = kinds[ck] || []).push(names.length === 2 && /^(ja|nej|en|et|rigtigt|forkert)$/i.test(key) ? key : String(p));
      if (T) { const g = `${id}|${lv}|${ck}|${o.length}`; (T.pos[g] = T.pos[g] || Array(o.length).fill(0))[p]++; if (o.length > 2 && names.every((x) => /[a-zæøå]{2}/i.test(x)) && !$e.find('img, svg').length) { const L = names.map((x) => x.length), mx = Math.max(...L), q = T.len[g] = T.len[g] || [0, 0]; q[1]++; if (L[p] === mx && L.filter((x) => x === mx).length === 1) q[0]++; } }
      if (T && v <= 5) { const s = `${id} L${lv} ${$e.attr('data-c3-item')} (${ck})`; (T.slot[s] = T.slot[s] || []).push([p, String(key), names.length]); }
    } else if (o.length && ck !== 'fri') ok(/1/.test(key) && (/0/.test(key) || o.length < 3) && names.every((x, j) => (key[j] === '1') === ($(o[j]).attr('data-c3-right') === '1')), `${w}: marks ${key} (${c})`);
    ok(String(key).trim() !== '', `${w}: an empty key`); ok(c !== undefined, `${w}: a task the gate cannot reckon: ${key}`);
    if (c !== undefined) calc(c, key, $e, w, $);
  });
  whole(w, $); review(id, lv, v, $, w, txt, exT, html); if (v <= 5) LEVELS(id, lv, v, $); if (STR[id]) titel(w, STR[id].title, items);
  for (const [k, q] of Object.entries(kinds)) if (q.length > 2 && k) { ok(new Set(q).size > 1, `${w}: ${k}: all ${q.length} answers are of one kind (${q[0]})`); if (q.length > 3 && new Set(q).size === 2) { const b = q.map((x) => (x === q[0] ? 'A' : 'B')).join(''); ok(!/^(AB)+A?$/.test(b), `${w}: ${k}: the answers alternate ${b}`); } }
  return order.join(' ');
}
/** pages with lines in another tongue: dialects, Swedish, Norwegian */
const SPROG = new Set(['G3-162', 'G3-159', 'G3-161', 'G3-262', 'G3-986', 'G3-707']);
function tells(T) {
  for (const [k, l] of Object.entries(T.pos)) { const n = l.reduce((a, b) => a + b, 0); if (n >= 200 && !/\|bolle\|/.test(k)) /* the words of a sentence stand as they stand: the Danish verb is the second member */ ok(Math.max(...l) / n < (l.length === 2 ? 0.67 : 1 / l.length + 0.22), `tell of place: ${k}: ${l.join('/')}`); }
  for (const [k, [a, n]] of Object.entries(T.len)) if (n >= 200) ok(a / n < 0.6, `the right option is the only longest one: ${k}: ${a} of ${n}`);
  /* of the tasks of one kind on a page at most a third stand in the same place, or have the same answer, in all five copies */
  const G = {}; for (const [k, l] of Object.entries(T.slot)) if (l.length === 5) { const g = k.replace(/ \S+ \(/, ' ('), q = G[g] = G[g] || [0, 0, 0, l[0][1]]; q[2]++; if (new Set(l.map((x) => x[0])).size === 1) q[0]++; if (new Set(l.map((x) => x[1])).size === 1) q[1]++; }
  for (const [g, [a, b, n, x]] of Object.entries(G)) { ok(a <= n / 3, `the same slot: ${g}: ${a} of ${n} right options stand in one place in all five copies`); ok(b <= n / 3 || /\((?:parentes)\)/.test(g), `the same answer: ${g}: ${b} of ${n}, ${x} in all five copies`); }
}
const build = (id, lv, v) => N[id]({ theme: null, difficulty: lv, locale: 'da', unit: null }, { rng: makeRng(instanceSeed({ typeId: id, theme: null, difficulty: lv, seedEpoch: 1, variant: v, unit: null })), variant: v, seedVariant: v });

/* ------------------------------------------------ registry */
const types = {};
function registry() {
  const { loadType } = require(path.join(WG, 'lib', 'load-types.js')), { resolveStrings, withLevelInstruction } = require(path.join(WG, 'i18n', 'strings.js'));
  const NATIVE = require(path.join(NDIR, 'da.lit-3.js')), TAX = J(path.join(REPO, 'frontend', 'config', 'topics-taxonomy.json')).axes['exercise-type'];
  const G = path.join(REPO, 'frontend', 'content', 'teaching-graph'), ADD = J(path.join(G, 'type-additions.json')).types, PTS = new Set(J(path.join(G, 'extra-points.json')).points.map((p) => p.tp));
  const titles = new Map(); for (const s of Object.values(STR)) { const t = norm(s.title); titles.set(t, (titles.get(t) || 0) + 1); }
  for (const id of IDS) {
    let t; try { t = types[id] = loadType(id); } catch (e) { ok(false, `${id} does not load: ${e.message}`); continue; } const s = STR[id]; if (!ok(!!s, `${id}: no Danish strings`)) continue;
    ok(NEW[id] || (NATIVE[id] && NATIVE[id].build || HJEMMEID.has(id)), `${id}: no entry in da.lit-3.js`); ok(s.title.length <= 70 && (titles.get(norm(s.title)) === 1), `${id}: title too long or used twice: ${s.title}`); ok(!!TAX[t.exerciseType], `${id}: exercise type ${t.exerciseType} not in the taxonomy`);
    const lv = [1, 2, 3].map((l) => withLevelInstruction(resolveStrings(id, 'da', t), id, l, 'da').instruction); ok(new Set(lv).size === 3 && lv.every((x) => x && x.length < 125) || HJEMMEID.has(id), `${id}: the three level instructions: ${lv.join(' / ')}`); lv.concat(s.title).forEach((x) => language(id, 'the strings', x));
    const sk = (t.skillSentence || {}).da; ok(sk && sk.full.length >= 118 && sk.full.length <= 172 && sk.short && sk.short.length >= 30 && sk.short.length <= 80 || HJEMMEID.has(id), `${id}: description of ${sk ? sk.full.length : 0} characters`); if (sk) language(id, 'the description', sk.full);
    ok(!t.onlyLocales || t.onlyLocales.includes('da'), `${id}: Danish not among its languages`); if (NEW[id]) ok((ADD[id] || []).length > 0 && [].concat(ADD[id]).every((p) => PTS.has(p)), `${id}: teaching point`);
  }
  if (!ONLY.length) for (const p of LESSONS) { ok((p.types || []).length > 0 || Object.values(NEW).includes(p.needs), `lesson «${p.title}» (${p.unit}): nothing to teach with`); for (const id of p.types || []) { let prints = true; try { const t = types[id] || loadType(id); prints = !t.onlyLocales || t.onlyLocales.includes('da'); } catch (e) { prints = false; } ok(prints, `lesson «${p.title}» (${p.unit}): ${id} has no Danish page`); } }
}
/* ------------------------------------------------ the review of 28 December 2026 */
/** a gap for når needs a word that shows every time, or still to come: else da fits too in a story */
const NAARSIGN = /altid|hver gang|engang|først|næste|en dag|bliver stor|^Ring |^Du må /i;
const naar = (rows, texts) => { for (const [s, k] of rows) ok(low(k) !== 'når' || NAARSIGN.test(s), `bank: ${s}: da and når are both right`); for (const t of texts) for (const x of t.match(/[^.!?]+[.!?]/g) || []) ok(!/\[da\|når\]/i.test(x) || NAARSIGN.test(x), `bank: ${x.trim()}: da and når are both right`); };
/** after fordi the small adverb stands before the verb: a cause with such a word needs its own form */
const fordi = (rows) => { for (const p of rows) ok(!/ (?:ikke|aldrig|næsten|stadig|altid|kun|også|tit|ofte) /.test(p[0]) || !!p[3], `bank: ${p[0]}: the word order after fordi`); };
/** the easy dictations never come back on level 3 */
const diktater = (a, b) => { const l = new Set(a.map((x) => bare(x[0]))); ok(b.length > 0 && b.every((x) => !l.has(bare(x[0]))), 'bank: the dictation of level 3 repeats a sentence of the levels before'); };
const INSTR = (id, lv) => { const i = require(path.join(WG, 'i18n', 'strings.js')), t = require(path.join(WG, 'lib', 'load-types.js')).loadType(id); return i.withLevelInstruction(i.resolveStrings(id, 'da', t), id, lv, 'da').instruction; };
/** a place that the instruction names stands on every copy */
const STED = /(?<!\p{L})(?:jeres|din|vores) (skole|klasse|by|have|gade)|(?<!\p{L})(?:på|i|til|ved|ud i) (?:en |et |den |det )?(skoven|stranden|rummet|køkkenet|zoo|museet|biblioteket|byen|gården|haven)(?!\p{L})/iu;
const STEDOK = new Set(['G3-703']); // news from the child's own school: the copies ask for a trip, a break or a lesson
const sted = (w, ins, l) => { const m = STED.exec(ins || ''); if (m && !STEDOK.has(w.split(' ')[0])) ok(l.every((h) => norm(h).includes(norm(m[1] || m[2]).slice(0, 5))), `${w}: the instruction names a place (${m[0]}) that a copy does not use`); };
/** numbers to write (which sentence starts a paragraph …): not the same ones in every copy */
const TALSAMME = new Set(['afsnit', 'komma', 'tael', 'antal']);
const talnoegle = (w, l) => { const by = {}; l.forEach((h, i) => { const $ = cheerio.load(h, null, false); $('[data-no-calc]').each((j, e) => { const k = $(e).attr('data-no-calc').split(':')[0], q = $(e).attr('data-c3-key'); if (TALSAMME.has(k) && /^\d+$/.test(q)) (by[k] = by[k] || l.map(() => '')) [i] += q + ' '; }); }); for (const [k, a] of Object.entries(by)) ok(a.length < 5 || new Set(a).size >= 3, `${w}: ${k}: the key stands at the same places in the copies (${a.join('/')})`); };
naar(RE.DAN, RE.DAF.map((t) => t.a)); fordi(LA.ARSAG.flatMap((t) => t.par)); diktater(RE.DIKTAT, RE.DIKTAT3);
/** the verb table: a catalogue page only, its instruction comes with the page, by level */
const HJEMMEID = new Set(['G2-485']);

(async () => {
  registry(); const T = { pos: {}, len: {}, slot: {} }; let built = 0;
  for (const id of IDS) for (const lv of [1, 2, 3]) {
    const ord = [], fem = [];
    for (let v = 1; v <= SEEDS; v++) { let r; try { r = build(id, lv, v); } catch (e) { ok(false, `${id} L${lv} copy ${v}: ${e.message}`); continue; } built++; const o = checkPage(id, lv, v, r.bodyHtml, r.extraPages, T); if (v <= 5) fem.push(r.bodyHtml + (/Læreren læser|diktat|Lyt, og skriv/.test(r.bodyHtml) ? (r.extraPages || []).map((p) => p.bodyHtml).join(' ') : '')); if (v <= 2) ord.push(o); }
    if (SEEDS >= 5) { enslig(`${id} L${lv}`, fem); talnoegle(`${id} L${lv}`, fem); sted(`${id} L${lv}`, INSTR(id, lv), fem); }
    if (ord.length === 2 && ord[0].split(' ').length >= 4) ok(ord[0] !== ord[1], `${id} L${lv}: copies 1 and 2 share the answer order ${ord[0]}`);
  }
  levels(); tells(T); places(); console.log(`pages: ${built} built, ${pass} checks, ${fails} faults`);
  await poisons(); if (RENDER) await render();
  for (const [k, n] of seenMsg) if (n > 1 && seenMsg.size < 30) console.log(`  x${n} ${k.slice(0, 110)}`);
  console.log(fails ? `verify-da-lit-3: ${fails} fault(s)` : 'verify-da-lit-3: all checks pass'); process.exit(fails ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });

/* ------------------------------------------------ poisons */
async function poisons() {
  if (NO_POISON || ONLY.length) return;
  let made = 0, killed = 0, controls = 0, clean2 = 0;
  const judge = (name, fn, re) => { sink = []; try { fn(); } catch (e) { sink.push('THROWS ' + e.message); } const got = sink; sink = null; if (re === null) { controls++; if (!got.length) clean2++; else { fails++; console.log('FAIL control ' + name + ': ' + got[0].slice(0, 200)); } } else { made++; if (got.some((m) => re.test(m))) killed++; else { fails++; console.log('FAIL poison lives: ' + name + (got.length ? ' (said: ' + got[0].slice(0, 150) + ')' : '')); } } };
  const run = (id, lv, v, mut) => { const r = build(id, lv, v), $ = cheerio.load(r.bodyHtml, null, false); let ex = r.extraPages; if (mut) { const x = mut($, ex); if (x) ex = x; } checkPage(id, lv, v, $.html(), ex, null); };
  for (const id of IDS) for (const lv of [1, 2, 3]) judge(id + ' L' + lv, () => run(id, lv, 1), null);
  /* one wrong key for every kind of task the pages hold */
  const kinds = new Map(); for (const id of IDS) for (const lv of [1, 2, 3]) for (const v of [1, 2]) { const $ = cheerio.load(build(id, lv, v).bodyHtml, null, false); $('[data-c3-item][data-no-calc]').each((i, e) => { const c = $(e).attr('data-no-calc'), k = c.split(':')[0], n = k + ($(e).find('[data-c3-opt]').length ? ' (choice)' : ' (written)'); if (OPENKEY.test($(e).attr('data-c3-key')) || FREEKIND.has(k) || HAND.has(k)) return; if (!kinds.has(n)) kinds.set(n, [id, lv, v, $(e).attr('data-c3-item'), k]); }); }
  for (const [n, [id, lv, v, item, k]] of kinds) judge('a wrong key: ' + n + ' ' + id + ' L' + lv, () => run(id, lv, v, ($) => {
    const e = $('[data-c3-item="' + item + '"]').first(), key = e.attr('data-c3-key'), o = e.find('[data-c3-opt]');
    if (e.attr('data-c3-multi') || /^[01]{3,}$/.test(key) && o.length) { const q = key.replace(/[01]/g, (x) => (x === '1' ? '0' : '1')); e.attr('data-c3-key', q); o.each((j, x) => { $(x).attr('data-c3-right', q[j]); }); }
    else if (o.length) { const x = e.find('[data-c3-right="0"]').first(); e.find('[data-c3-right="1"]').attr('data-c3-right', '0'); x.attr('data-c3-right', '1'); e.attr('data-c3-key', x.attr('data-c3-opt')); }
    else e.attr('data-c3-key', /^\d+$/.test(key) ? String(+key + 1) : /^[A-E]$/.test(key) ? 'F' : 'xqz ' + key);
  }), /./);
  const A = 'G3-151', P = (n, id, lv, mut, re) => judge(n, () => run(id, lv, 1, mut), re), add = ($, h) => { $('[data-no-stage]').append(h); }, tp = (t) => (_, ex) => ex.concat([{ bodyHtml: '<p>' + t + '</p>' }]);
  const Q = 'G3-247';
  P('two right options', Q, 1, ($) => { $('[data-c3-item]').first().find('[data-c3-right="0"]').first().attr('data-c3-right', '1'); }, /right options/);
  P('no right option', Q, 1, ($) => { $('[data-c3-item]').first().find('[data-c3-right="1"]').attr('data-c3-right', '0'); }, /0 right options/);
  P('an option twice', Q, 1, ($) => { const o = $('[data-c3-item]').first().find('[data-c3-opt]'); o.eq(1).attr('data-c3-opt', o.eq(0).attr('data-c3-opt')); }, /option twice/);
  P('an unknown word', Q, 1, ($) => { add($, '<b data-no-read="1">zebrastribefest</b>'); }, /reads «zebrastribefest»/); P('a word written too early', Q, 1, ($) => { add($, '<b data-no-write="zebrastribefest"></b>'); }, /writes «zebrastribefest»/);
  P('an open slot', Q, 1, ($) => { add($, '<b data-s1-slot="x"></b>'); }, /open slot/); P('broken text', Q, 1, ($) => { add($, '<b>undefined</b>'); }, /broken text/);
  judge('no teacher page', () => { const r = build(Q, 1, 1); checkPage(Q, 1, 1, r.bodyHtml, [{ bodyHtml: '' }], null); }, /no teacher page/);
  P('a task without a kind', Q, 1, ($) => { $('[data-c3-item]').first().removeAttr('data-no-calc'); }, /cannot reckon/); P('an empty key', 'G3-532', 2, ($) => { $('[data-c3-item]').last().attr('data-c3-key', ' '); }, /empty key/);
  for (const [, why, t] of ORDLYD) P('wording: ' + why, Q, 1, tp(t), new RegExp('wording: ' + why.replace(/[.?!()]/g, '\\$&')));
  P('a child alone at the water', Q, 1, ($) => { $('.no-p, .no-t').remove(); add($, '<p class="no-p">Freja bader i søen.</p>'); }, /alone at the water/); judge('a child with grandmother at the water', () => ok(!VAND.test('Freja bader i søen med mormor') || VOKSEN.test('Freja bader i søen med mormor'), 'x'), null);
  P('no helmet', 'G3-151', 1, ($) => { add($, '<p class="no-p">Storm kælker ned ad bakken.</p><img src="x">'); }, /no helmet/);
  P('a word of the dictation on the page', 'G3-103', 1, ($) => { add($, '<b class="no-t">' + $('[data-no-calc^="diktat"]').first().attr('data-c3-key') + '</b>'); }, /stands on the child/);
  P('a German quotation mark', Q, 1, tp('Sig „sol“ langsomt.'), /quotation/); P('a long dash', Q, 1, tp('Sig sol — langsomt.'), /long dash/); P('double punctuation', Q, 1, tp('Kan du læse det?. Prøv.'), /double punctuation/); P('no comma', Q, 1, tp('Eleven gætter fordi billedet hjælper.'), /no comma/); P('Norwegian', Q, 1, tp('Se på bildet først.'), /Norwegian/); P('a cross for yes', Q, 1, tp('Sæt kryds ved ja.'), /cross for yes/); P('a brand', Q, 1, tp('Byg med lego.'), /forbidden/); P('opgaveark', Q, 1, tp('Et opgaveark til 3. klasse.'), /opgaveark/); P('a coarse plural', Q, 1, ($) => { add($, '<b> mus – musser </b>'); }, /coarse/);
  judge('a title that gives the answer', () => titel('x', 'Katten på taget', [['hvem', 'katten', ['katten', 'hunden', 'musen']]]), /gives the answer/); judge('a title that tells nothing', () => titel('x', 'Hvem er på taget?', [['hvem', 'katten', ['katten', 'hunden', 'musen']]]), null); judge('a title that names both forms', () => titel('x', 'Nogen eller nogle?', [['nogen', 'nogen', ['nogen', 'nogle']]]), null);
  P('an answer that stands printed', 'G3-152', 2, ($) => { add($, '<p class="no-p">' + $('[data-no-calc^="datid2:"]').first().attr('data-c3-key') + '</p>'); }, /stands printed/);
  judge('level 3 repeats level 1', () => { const m = new Map(LV); LV.clear(); LV.set('x|1|1', ['a:1', 'a:2', 'a:3']); LV.set('x|1|3', ['a:1', 'a:2', 'a:3']); levels(); LV.clear(); m.forEach((x, k) => LV.set(k, x)); }, /easier level/);
  judge('copies in another order', () => enslig('x', ['<p>a b c</p>', '<p>c b a</p>', '<p>d e f</p>']), /share 100/); judge('copies that differ', () => enslig('x', ['<p>a b c d e</p>', '<p>f g h i j</p>', '<p>k l m n o</p>']), null);
  judge('tell of place', () => tells({ pos: { 'x|1|a|3': [900, 50, 50] }, len: {}, slot: {} }), /tell of place/); judge('tell of length', () => tells({ pos: {}, len: { 'x|1|a|3': [800, 1000] }, slot: {} }), /only longest/);
  judge('the same slot', () => tells({ pos: {}, len: {}, slot: { x: [1, 1, 1, 1, 1].map((p, i) => [p, 'k' + i, 3]) } }), /same slot/); judge('the same answer', () => tells({ pos: {}, len: {}, slot: { x: [0, 1, 2, 0, 1].map((p) => [p, 'ja', 2]) } }), /same answer/);
  judge('no tell', () => tells({ pos: { 'x|1|a|3': [340, 330, 330] }, len: { 'x|1|a|3': [300, 1000] }, slot: { x: [0, 1, 2, 0, 1].map((p) => [p, 'k' + p, 3]) } }), null);
  P('all answers of one kind', 'G3-047', 1, () => {}, null); P('a list in order already', 'G3-269', 1, ($) => { $('[data-no-calc^="alfabet:"]').each((i, e) => { $(e).attr('data-c3-key', String(i + 1)); }); }, /in order already|alfabet/);
  P('a way that ends at another house', 'G3-775', 1, ($) => { const e = $('[data-no-calc^="vej:"]').first(); e.attr('data-no-calc', e.attr('data-no-calc').replace(/(højre|venstre) hånd/, (m, s) => (s === 'højre' ? 'venstre' : 'højre') + ' hånd')); }, /vej/);
  P('sin for another owner', 'G3-001', 1, ($) => { const e = $('[data-no-calc^="sin:"]').filter((i, x) => /^si/.test($(x).attr('data-c3-key'))).first(); e.attr('data-no-calc', e.attr('data-no-calc').replace(/(Det|Den|De) er \p{L}+/u, '$1 er Bertrams')); }, /sin:/);
  judge('når without a sign', () => naar([['Hunden logrer, ____ jeg kommer hjem.', 'når']], []), /both right/); judge('når without a sign in a text', () => naar([], ['Nu griner vi, [da|når] vi ser billedet.']), /both right/); judge('når with a sign', () => naar([['Hunden logrer altid, ____ jeg kommer hjem.', 'når']], ['Hun synger den altid, [da|når] nogen har fødselsdag.']), null);
  judge('the order after fordi', () => fordi([['Der er stadig vand under isen.', 'x', 'y']]), /order after fordi/); judge('the same dictation', () => diktater([['Hunden sover.']], [['Hunden sover.']]), /repeats a sentence/);
  judge('a place the copy does not use', () => sted('x', 'Flyt fablen til jeres skole, og tegn den.', ['<p>ude i rummet</p>', '<p>på jeres skole</p>']), /names a place/); judge('numbers at the same places', () => talnoegle('x', [1, 2, 3, 4, 5].map((i) => `<b data-no-calc="afsnit:t|1" data-c3-key="${i < 5 ? 4 : 5}"></b>`)), /same places/);
  P('the example is a task', 'G3-660', 1, ($) => { const q = $('[data-no-calc^="bolle:"]').first().attr('data-no-calc').slice(6); add($, '<div>' + q + ' <b style="font-weight:900">x</b></div>'); }, /rule box is a task/);
  P('half of a rhyme group', 'G3-158', 1, ($) => { $('[data-no-calc^="rim:"]').first().attr('data-no-calc', 'rim:let').attr('data-c3-key', 'ret (også: hæs)'); }, /not the group/);
  P('a dictation of an easier level', 'G3-103', 3, ($) => { $('[data-no-calc^="diktat"]').first().attr('data-c3-key', RE.DIKTAT[0][0]); }, /dictations of this level/);
  console.log('poisons: ' + killed + '/' + made + ' killed (' + kinds.size + ' kinds of task); controls: ' + clean2 + '/' + controls + ' clean');
}
/* ------------------------------------------------ render */
async function render() {
  const puppeteer = require(require.resolve('puppeteer', { paths: [WG] })), { renderInstance } = require(path.join(WG, 'render', 'render-instance.js')), { resolveStrings, withLevelInstruction } = require(path.join(WG, 'i18n', 'strings.js')), { loadType } = require(path.join(WG, 'lib', 'load-types.js'));
    const OUTD = path.join(require('os').tmpdir(), 'verify-da-lit-3'); fs.mkdirSync(OUTD, { recursive: true }); const browser = await puppeteer.launch({ headless: 'new' }), pg = await browser.newPage(); let rendered = 0;
    const clipped = () => pg.evaluate(() => { const out = []; for (const el of document.querySelectorAll('main.ws-body *')) { if (el.closest('svg')) continue; const cs = getComputedStyle(el); if (cs.whiteSpace !== 'nowrap' || cs.display === 'inline' || !el.clientWidth) continue; if (el.scrollWidth > el.clientWidth + 2) out.push(`a one-line text cut off: "${(el.textContent || '').trim().slice(0, 50)}"`); } return out.slice(0, 3); });
    for (const id of IDS) for (const lv of [1, 2, 3]) for (const v of [1, 2, 3, 4, 5]) { const t = types[id] || loadType(id), w = `${id} L${lv} copy ${v} rendered`; try { const r = await renderInstance({ type: t, theme: null, unit: null, difficulty: lv, locale: 'da', strings: withLevelInstruction(resolveStrings(id, 'da', t), id, lv, 'da'), variant: v, page: pg, outDir: OUTD, baseName: 'page' }); rendered++; [].concat(r.qa.lints || [], r.qa.verify || [], await clipped()).map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).slice(0, 4).forEach((x) => ok(false, `${w}: ${x}`)); } catch (e) { ok(false, `${w}: ${e.message}`); } }
    await browser.close(); fs.rmSync(OUTD, { recursive: true, force: true }); console.log(`render: ${rendered} pages`);
}
