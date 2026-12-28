#!/usr/bin/env node
/**
 * verify-da-lit-1.js: the gate of Batch da-lit-1 (Daily Teaching System, Danish 1. klasse literacy, 2026-12-28): the Danish pages of
 * 68 existing types (types/_shared/native/da.lit-1.js) and the new types G1-183 (the soft d) and G1-184 (one letter, two sounds).
 *
 *   1 registry   every type loads with its Danish page, exercise type in the taxonomy, title <= 70 and unique, three level instructions,
 *                description 120-170, teaching point; every lesson of the list that is this batch's has its page
 *   2 weeks      the trin of a lesson comes from the order of the list; every word a child reads or writes alone is readable then
 *                (the readers' own word list), or stands in the frame "Læs disse sammen først"
 *   3 pages      every copy: one right option, no option twice, key = the value the gate finds itself (sounds, first letters, length,
 *                syllables, order, keyboard …) or finds in the bank under the question; a teacher page; five copies differ
 *   4 tells      the place of the right option, the right option the only longest one, one slot with the same answer in all five copies,
 *                all answers of a page of one kind, the same answer order in copies 1 and 2, mirrored or alternating rows
 *   5 language   no comma fault of the simplest kind (missing comma before at/fordi/når/hvis … ; startkomma), quotes »…«, long dash,
 *                double punctuation, "Sæt kryds ved ja/nej", Norwegian words, lower-case names
 *   6 render     levels 1-3 x copies 1-5 through the print pipeline (--render; behind render-slot)
 *   7 poisons    every check fed a broken page must fail; clean pages must pass
 *
 *   node scripts/worksheet-gen/qa/verify-da-lit-1.js [--seeds=400] [--only=G1-803,…] [--render] [--no-poison]
 */
'use strict';
const fs = require('fs'), path = require('path');
const WG = path.join(__dirname, '..'), REPO = path.join(WG, '..', '..');
const cheerio = require(require.resolve('cheerio', { paths: [WG, REPO] }));
const { makeRng, instanceSeed } = require(path.join(WG, 'lib', 'rng.js'));
const J = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
const Dt = (f) => { const p = path.join(WG, 'data', 'literacy', 'da-lit-1-' + f + '.js'); return fs.existsSync(p) ? require(p) : {}; };
const { ORD, HJERTE, NAVNE } = Dt('ord'), PIC = Dt('billeder'), LYDE = Dt('lyde');
const args = process.argv.slice(2), opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const SEEDS = Number(opt('seeds', '400')), ONLY = opt('only', '').split(',').filter(Boolean), RENDER = args.includes('--render'), NO_POISON = args.includes('--no-poison');

/* the pages, straight from the modules */
const N = {}, NEW = { 'G1-183': 'da-literacy-2', 'G1-184': 'da-literacy-1' }, NDIR = path.join(WG, 'types', '_shared', 'native');
const LET = require(path.join(NDIR, '_da-lit-1-bogstaver.js')); ['G1-710', 'G1-711', 'G1-714', 'G1-716', 'G1-719', 'G1-724', 'G1-720', 'G1-725', 'G1-727', 'G1-706'].forEach((id, i) => { N[id] = (a, c) => LET.build(i + 1, a, c); });
for (const f of ['a', 'b', 'c', 'd', 'e', 'f', 'g']) { const p = path.join(NDIR, `_da-lit-1-sider-${f}.js`); if (fs.existsSync(p)) { const M = require(p); for (const id of Object.keys(M.PAGES)) N[id] = (a, c) => M.build(id, a, c); } }
const ALL = Object.keys(N), IDS = ALL.filter((k) => !ONLY.length || ONLY.includes(k));
let fails = 0, pass = 0, sink = null; const seenMsg = new Map();
const ok = (c, msg) => { if (c) { pass++; return true; } if (sink) { sink.push(msg); return false; } fails++; const k = msg.replace(/copy \d+/, 'copy *'), n = (seenMsg.get(k) || 0) + 1; seenMsg.set(k, n); if (n === 1 && seenMsg.size < 80) console.log('FAIL ' + msg.slice(0, 260)); return false; };
const norm = (s) => String(s || '').toLowerCase().trim();

/* ------------------------------------------------ weeks */
const LESSONS = J(path.join(REPO, 'frontend', 'content', 'units', 'lists', 'da-literacy-1.json')).units.flatMap((u) => u.points.map((p) => ({ ...p, unit: u.id })));
const pagesOf = (p) => [...(p.types || []), ...Object.keys(NEW).filter((k) => p.needs === NEW[k])];
const LETTERS = { 'G1-710': 1, 'G1-711': 2, 'G1-714': 3, 'G1-716': 4, 'G1-719': 5, 'G1-724': 5, 'G1-720': 6, 'G1-725': 6, 'G1-715': 7, 'G1-170': 8, 'G1-729': 9, 'G1-184': 11, 'G1-806': 11, 'G1-183': 12, 'G1-706': 13, 'G1-718': 14 };
/** the letter lesson in which each letter is taught (k d before g p, j ø before y æ) */
const LETTER = new Map([['s o l i', 'G1-710'], ['m r e a', 'G1-711'], ['n t å b', 'G1-714'], ['v u f h', 'G1-716'], ['k d', 'G1-719'], ['g p', 'G1-724'], ['j ø', 'G1-720'], ['y æ', 'G1-725']].flatMap(([l, id]) => l.split(' ').map((x) => [x, id])));
const lessonAt = (id) => LESSONS.findIndex((p) => pagesOf(p).includes(id));
function trinOf(id) { const at = lessonAt(id); let n = 1; LESSONS.slice(0, at + 1).forEach((p) => pagesOf(p).forEach((q) => { if (LETTERS[q]) n = Math.max(n, LETTERS[q]); })); return n; }
/** the frequent words whose lesson has been */
const HJL = Dt('hyppige'), HJ_LESSON = ['G1-712', 'G1-717', 'G1-721', 'G1-728'], NAME = new Set([...NAVNE].map(norm));
const heartsKnown = (at) => new Set(HJ_LESSON.flatMap((l, i) => (lessonAt(l) <= at ? Object.keys(HJL[i].ord) : [])));
/** the talk unit comes in the first weeks: the teacher reads every task aloud, the child points, draws or circles pictures */
const ORAL = new Set(['G1-732', 'G1-737', 'G1-738', 'G1-680', 'G1-795', 'G2-668']);
const trin = (w) => { const q = norm(w); if (q.length === 1) return 1; return Math.min(HJERTE[q] || 99, ORD[q] ? ORD[q][1] : 99); };
const wordsIn = (s) => String(s).split(/[^\p{L}é]+/u).filter(Boolean);
const units = (w) => { const P = PIC[norm(w)], O = ORD[norm(w)], s = (O && O[0]) || (P && P.g); return s ? s.replace(/ˈ/g, '').split(' ').filter((x) => x !== '+').map((x) => x.split(':')) : null; };
const isV = (s) => /^[aeiouyæøåə]/.test(s);
const SOUND = (g) => ({ c: ['s', 'k'], q: ['k'], w: ['v'], x: ['ks'], z: ['s'], nk: ['ngk'] }[g] || [g]);
const has = (w, g) => { const u = units(w); return u ? u.some(([sp, so]) => SOUND(g).includes(so) || (sp === g && so === g)) : null; };
const syll = (w) => { const u = units(w); return u ? u.filter(([sp, so]) => isV(so)).length : null; };
/** short: two consonant letters after the vowel, a word-final single consonant that the readers list as short, or the word list below */
const SHORT1 = new Set(['bus', 'kat', 'hat', 'kop', 'sok', 'net', 'raket', 'hus'].filter((w) => w !== 'hus').concat(['ven', 'nem', 'fem', 'kam', 'lam', 'top', 'pap', 'kan', 'han', 'pas'])), LONGCC = new Set([]);
const isShort = (w) => { if (SHORT1.has(w)) return true; if (LONGCC.has(w)) return false; const m = /[aeiouyæøå]([^aeiouyæøå]*)/.exec(w.replace(/^hv/, 'v')); return m[1].length > 1; };
const KB = ['qwertyuiopå', 'asdfghjklæø', 'zxcvbnm'];
/** question -> right answers, from every tuple [question, right, …] of the banks of texts */
const BANK = (() => { const m = new Map(), put = (q, a) => { const k = norm(q); if (!m.has(k)) m.set(k, new Set()); m.get(k).add(norm(String(a))); }; const go = (x) => { if (Array.isArray(x)) { if (typeof x[0] === 'string' && x.length > 1 && /^(string|number|boolean)$/.test(typeof x[1])) put(x[0], x[1]); x.forEach(go); } else if (x && typeof x === 'object') Object.values(x).forEach(go); }; for (const f of ['hyppige', 'muntlig', 'tekster', 'skrive', 'leg']) go(Dt(f)); return m; })();
const MU = Dt('muntlig'), TX = Dt('tekster'), SK = Dt('skrive'), LG = Dt('leg');
const jn = (v) => (v === 'true' ? 'ja' : v === 'false' ? 'nej' : v);
/** a word whose vowel letter says another sound than its name */
const other = (w, c) => { const u = units(w); if (!u) return null; const x = u.find(([sp]) => sp[0] === c); return x ? x[1] !== c : null; };
const soft = (w) => { const q = norm(w); if (/^(med|ved|ned|hvad)$/.test(q)) return true; if (HJERTE[q]) return false; const u = units(q); return u ? u.some(([, so]) => so === 'ð') : null; };

/** the sounds from the vowel that carries the word on: two words rhyme when these are the same and what stands before is not */
const tail = (w) => { const u = units(w); if (!u) return null; const j = u.findIndex(([, so]) => isV(so)); return [u.slice(j).map((x) => x[1]).join(' '), u.slice(0, j).map((x) => x[1]).join(' ')]; };
const rhyme = (x, y) => { const a = tail(x), b = tail(y); return !a || !b ? null : a[0] === b[0] && a[1] !== b[1]; };
/** the teacher page of the page that is being checked */
let EXT = '', PAGE = null;
const inText = (s) => { const k = String(s).replace(/\s+/g, ' '); return EXT.replace(/\s+/g, ' ').includes(k); };

/** checks one item; c = the page's own name of the question, key = what the page stamps */
function calc(c, key, $e, w, $) {
  const i = c.indexOf(':'), k = i < 0 ? c : c.slice(0, i), a = i < 0 ? '' : c.slice(i + 1), opts = $e.find('[data-c3-opt]').map((j, x) => $(x).attr('data-c3-opt')).get();
  const is = (v) => ok(norm(v) === norm(key), `${w}: ${c}: key ${key}, the gate finds ${v}`), each = (f, what) => opts.every((x, j) => { const v = f(x); return v === null || ok(v === (key[j] === '1'), `${w}: ${what || c}: ${x} is marked ${key[j]}`); });
  const bank = (q) => { const r = BANK.get(norm(q)); return ok(!!r && (r.has(norm(key)) || [...r].map(jn).includes(norm(key))), `${w}: ${c}: key ${key}, the bank says ${r ? [...r].join('/') : 'nothing'}`); };
  switch (k) {
    case 'hoer': return each((x) => has(x, a));
    case 'find': case 'findord': return each((x) => norm(x) === norm(a));
    case 'plads': { const [wd, s] = a.split(':'), u = units(wd); if (!u) return; const f = SOUND(s).includes(u[0][1]), l = SOUND(s).includes(u[u.length - 1][1]); return ok(f !== l, `${w}: ${s} in ${wd}: both ends or none`) && is(f ? 'først' : 'sidst'); }
    case 'lyder': case 'traek': case 'bogstaver': case 'dplads': case 'saml': { const wd = a.split(':')[0], n = $e.find('[data-no-box]').length, u = units(wd); ok(norm(key) === norm(wd), `${w}: ${c}: key ${key}`); return ok((k === 'saml' || k === 'traek' || n > 0) && (!n || n === wd.length || (u && n === u.length && k !== 'bogstaver')), `${w}: ${wd}: ${n} boxes`); }
    case 'lyd': { const u = units(a); if (!u) return; ok(opts.filter((o) => (o.length > 1 || isV(o) ? has(a, o) : SOUND(o).includes(u[0][1]))).length === 1, `${w}: ${a}: not exactly one of ${opts.join('/')} fits`); return ok(has(a, key), `${w}: ${a} has no ${key}`); }
    case 'billede': case 'ordbillede': case 'skift': { const wd = a.split(':').pop(); if (k === 'skift') { const [x, y] = a.split(':'); ok(dist(x, y) === 1, `${w}: ${x} and ${y} are not one sound apart`); ok(trin(y) < 99, `${w}: ${y} is no word of the list`); } return is(wd); }
    case 'start': return ok(a.startsWith(key) && opts.filter((o) => a.startsWith(o)).length === 1, `${w}: ${a} does not begin with ${key}`);
    case 'start1': return is(a[0]);
    case 'toforst': case 'ret': case 'bdp': return is(a.split(':')[0]);
    case 'taelbdp': return ok(['b', 'd', 'p'].map((x) => { const n = (a.toLowerCase().match(new RegExp(x, 'g')) || []).length; return n ? `${n} ${x}` : ''; }).filter(Boolean).join(', ') === key, `${w}: ${a}: ${key}`);
    case 'medlyd': return each((x) => has(x, a));
    case 'navn': return ok({ ku: 'q', se: 'c', 'dobbelt-v': 'w', eks: 'x', 'zæt': 'z', zet: 'z' }[a] === key, `${w}: ${c}: ${key}`);
    case 'sjaelden': return ok(a.includes(key) && opts.filter((o) => a.includes(o)).length === 1, `${w}: ${a}: ${key}`);
    case 'streg': return is(`${a}: ${(a.toLowerCase().match(/[cqwxz]/g) || []).join(', ')}`);
    case 'huskes': { const h = HJL.map((g) => g.ord[a]).find(Boolean).h, runs = h.reduce((l, i, k) => { if (k && h[k - 1] === i - 1 && !(a === 'ikke' && i === 1)) l[l.length - 1] += a[i]; else l.push(a[i]); return l; }, []); return is(`${a}: ${runs.join(' og ')}`); }
    case 'laengde': return is(isShort(a) ? 'kort' : 'lang');
    case 'kortest': { const [x, y] = a.split('-'); ok(isShort(x) !== isShort(y), `${w}: ${a}: not one long and one short`); return is(isShort(x) ? 'det første' : 'det andet'); }
    case 'nylyd': { const [x, y] = a.split(':'); let j = 0; while (x[j] === y[j]) j++; ok(dist(x, y) === 1, `${w}: ${a}`); return is([...y].map((_, q) => (q === j ? 1 : 0)).join('')); }
    case 'tilvaek': { const [x, y] = a.split(':'); ok(dist(x, y) === 1, `${w}: ${a}`); return is(y.length > x.length ? 'kommet til' : 'taget væk'); }
    case 'stavelse': return ok(a.endsWith(key) && opts.filter((o) => ORD[a.slice(0, a.length - key.length) + o]).length === 1, `${w}: ${a}: ${opts.join('/')} give another word`);
    case 'stavelser': return is(syll(a));
    case 'dobbelt': return ok((/([bdfgklmnprst])\1/.exec(a) || [])[0] === key.slice(0, 2), `${w}: ${a}: ${key}`);
    case 'dobbelte': return each((x) => /([bdfgklmnprst])\1/i.test(x));
    case 'hus': { const [wd, l] = a.split(':'), o = other(wd, l); return ok(o !== null, `${w}: ${wd} has no ${l}`) && is(o ? 'siger en anden lyd' : 'siger sit navn'); }
    case 'andenlyd': return each((x) => { const q = norm(x); if (HJERTE[q] || /^(ali|ida|mia|bo)$/.test(q)) return false; const u = units(q), v = u && u.find(([sp]) => /^[aeiouyæøå]/.test(sp)); return v ? v[1] !== v[0][0] : null; });
    case 'd': return is(soft(a) ? 'blødt d' : 'hårdt d');
    case 'dstreg': return is(`${a}: ${soft(a) ? 'blødt d' : 'hårdt d'}`);
    case 'bloedt': return each((x) => soft(x.replace(/[^\p{L}]/gu, '')));
    case 'antal': return is(wordsIn(a).length);
    case 'hoejre': { const r = KB.find((x) => x.includes(a.toLowerCase())); return is(r[r.indexOf(a.toLowerCase()) + 1]); }
    case 'trin': return is(a);
    case 'tekst': if (LG.PROGRAM.some((p) => PAGE('[data-no-text]').text().includes(p[4][0] + p[4][1])) && /kl\. |Hvornår er der|lige efter/.test(a)) { const pr = PAGE('[data-no-text]').first().text().replace(/^.*?(?=kl\.)/, '').split(/(?=kl\. )/).map((x) => /^(kl\. [\d.]*\d)\s*(.*)$/.exec(x.trim()).slice(1)), lo = (x) => x.toLowerCase(); let m; if ((m = /^Hvad sker der (.+)\?$/.exec(a))) return is(lo(pr.find((x) => x[0] === m[1])[1])); if ((m = /^Hvornår er der (.+)\?$/.exec(a))) return is(pr.find((x) => lo(x[1]) === m[1])[0]); m = /^Hvad kommer lige efter (.+)\?$/.exec(a); return is(lo(pr[pr.findIndex((x) => m[1].startsWith(lo(x[1]))) + 1][1])); } return bank(a);
    case 'spm': case 'fakta': case 'stemmer': case 'foelelse': case 'rolle': case 'laere': case 'hvem': case 'skilt': return bank(a);
    case 'seddel': { const m = SK.SEDDEL.filter((x) => PAGE('[data-no-text], [data-no-read]').text().includes(x.l[1]) && x.q.some((q) => q[0] === a && q[1] === key)); return ok(m.length > 0, `${w}: ${c}: key ${key}, the gate finds no such note on the page`); }
    case 'rom': return ok(/^[A-ZÆØÅ].*[.!]$/.test(a), `${w}: ${a}`) && is(a);
    case 'sammensat': return ok(SK.SAMMENSAT.some((x) => x[1] === a) || SK.TOORD.some((x) => x[0] === a), `${w}: ${a} is no pair of the bank`) && is(a);
    case 'saetning': { const g = SK.GOER.find((x) => x[0] === a); return ok(!!g && key === g[2], `${w}: ${c}: key ${key}, the gate finds ${g && g[2]}`); }
    case 'pakke': return each((x) => (SK.PAKKE.includes(x) ? true : SK.IKKE.includes(x) ? false : !ok(false, `${w}: ${x} is in no list`)));
    case 'til': return is(SK.SEDDEL.find((x) => x.fra === a).til);
    case 'slag': return is(SK.PAR.some((x) => x.f.t === a) ? 'historie' : 'fagtekst');
    case 'slags': return is({ f: 'historie', s: 'fagtekst' }[SK.SLAGS.find((x) => x[0] === a)[1]]);
    case 'billedtekst': { const x = SK.SIDE.find((q) => q.p === a || q.over === a); return is((/^for eksempel/.test(key) ? 'for eksempel: ' : '') + x.bt); }
    case 'overskrift': return ok(SK.SIDE.some((x) => x.over === a), `${w}: ${a}`) && is((/^for eksempel/.test(key) ? 'for eksempel: ' : '') + a);
    case 'fejl': { const x = SK.FEJL.find((q) => q[0] === a); return ok(x[2] !== x[1], `${w}: ${a}`) && is(x[2]); }
    case 'trick': return is({ lyd: 'lyd for lyd', igen: 'læs igen', vokal: 'anden vokallyd', spoerg: 'spørg nogen' }[SK.TRICKS.find((x) => x[0] === a)[1]]);
    case 'dyr': { const [n, f] = a.split(':'); return is(SK.DYR.find((x) => x.n === n)[f][0]); }
    case 'teksttrin': { const o = SK.OPSKRIFT.find((x) => x.l.includes(a)); return is(o.l.indexOf(a) + 1); }
    case 'klap': return is(LG.REMSE.find((x) => x.t === a).l.slice(-1)[0].split('*').length - 1);
    case 'klapialt': return is(LG.REMSE.find((x) => x.t === a).l.join('').split('*').length - 1);
    case 'rundkreds': { const [b, n] = a.split(':').map(Number), pics = $e.find('[data-pic]').map((j, x) => $(x).attr('data-pic')).get(); if (!pics.length) return ok(b > n, `${w}: ${c}: the rhyme is shorter than the ring`); return ok(pics.length === n, `${w}: ${pics.length} animals`) && is(pics[(b - 1) % n]); }
    case 'gaade': { const g = LG.GAADE.find((x) => x.k === a); return ok(!!g && opts.every((o) => o === g.v || g.w.includes(o)), `${w}: ${a}: an option the bank does not know`) && is(g.v); }
    case 'gaadesvar': return ok(LG.GAADE.some((x) => x.v === a && PAGE('[data-no-read]').text().includes(x.r)), `${w}: the riddle of ${a} is not on the page`) && is(a);
    case 'digt': { const g = LG.DIGT.find((x) => x.t === a), tx = wordsIn(g.l.join(' ').toLowerCase()); return each((x) => tx.some((q) => q === x || q === x + 'en' || q === x + 'n' || (q.startsWith(x) && q.length - x.length < 3 && g.k.includes(x)))); }
    case 'linjeslut': { const all = LG.DIGT.flatMap((x) => x.l), l = all.find((x) => x.startsWith(a.replace(/ …$/, ' '))); return ok(!!l, `${w}: ${a} begins no line`) && is(l.replace(/[,.!?«»]+$/, '').split(' ').pop()); }
    case 'digtlinje': return is(LG.DIGT.find((x) => x.l.includes(a)).l.indexOf(a) + 1);
    case 'kort': return is(LG.HILSEN.find((x) => x[1] === a)[0]);
    case 'anledning': return is(LG.HILSEN.find((x) => x[2] === a)[0]);
    case 'hvordan': case 'mangler': case 'evspm': case 'svar': case 'ligner': case 'medie': return k === 'mangler' && !a.includes('_') ? undefined : bank(a);
    case 'bygg': return ok(MU.BYGG.some((x) => x[1] === a), `${w}: «${a}» does not build on what was said`) && ok(inText(`${key}: »${a}«`), `${w}: ${c}: number ${key} is not this answer on the teacher page`);
    case 'grund': return ok(/, fordi /.test(a), `${w}: «${a}» gives no reason`) && ok(inText(`${key}: »${a}«`), `${w}: ${c}: number ${key} is not this answer on the teacher page`);
    case 'svartype': { const x = MU.BYGG.find((q) => q[0] === a), said = x && [1, 2].filter((j) => inText(`${a} En anden svarer: »${x[j]}«`)); return ok(!!said && said.length === 1, `${w}: ${c}: the answer is not read aloud once`) && is(said[0] === 2 ? 'taler om noget andet' : /\?/.test(x[1]) ? 'spørger om mere' : 'lægger noget til'); }
    case 'hvad': case 'hvorfra': { const x = MU.VIS.find((q) => q[0] === a), pl = { skov: 'skoven', strand: 'stranden', hus: 'hjemme' }; const v = k === 'hvad' ? x[2] : pl[x[4]]; ok(x[1].includes(v), `${w}: ${a} never says ${v}`); if (k === 'hvad') x[3].forEach((q) => ok(!new RegExp(`(^|[^\\p{L}])${q}($|[^\\p{L}])`, 'u').test(x[1]), `${w}: ${a} names ${q} too`)); else Object.values(pl).forEach((q) => ok(q === v || !x[1].includes(q), `${w}: ${a} names ${q} too`)); return is(v); }
    case 'glemt': return is(!/fordi/.test(a) ? 'hvorfor barnet valgte det' : /^(Det her|Her) er/.test(a) ? 'hvor det er fra' : 'hvad det er');
    case 'goer': return is(a);
    case 'sprog': { const x = MU.SNAKKER.find((q) => q[0] === a), n = x[3].split(', '); ok(n.every((l) => x[1].includes(l.replace('dansk tegnsprog', 'tegnsprog'))), `${w}: ${a}: a language is not in the text`); return is(n.length); }
    case 'uklart': return is({ igen: 'Kan du sige det en gang til?', betyder: 'Hvad betyder det?', hvem: 'Hvem mener du?' }[(MU.UKLART.find((q) => q[0] === a) || [])[1]]);
    case 'hvornaar': return is({ f: 'før læsningen', u: 'under læsningen', e: 'efter læsningen' }[(MU.BOKSPM.find((q) => q[0] === a) || [])[1]]);
    case 'rim': return ok(rhyme(a, key) === true, `${w}: ${a} and ${key} do not rhyme`) && opts.every((o) => o === key || ok(!rhyme(a, o), `${w}: ${a}: ${o} rhymes too`));
    case 'rimpar': { const q = key.split(', ').map((x) => x.split(' – ')); return q.every(([x, y], n) => ok(rhyme(x, y) === true, `${w}: ${x} and ${y} do not rhyme`) && q.every(([, z], m) => m === n || ok(!rhyme(x, z), `${w}: ${x} rhymes with ${z} too`))); }
    case 'urim': { const [x, y] = a.split('-'); return ok(rhyme(x, y) === true, `${w}: ${x} and ${y} do not rhyme`) && ok(!rhyme(x, key) && !rhyme(y, key) && key !== x && key !== y, `${w}: ${key} rhymes with ${x} and ${y}`); }
    case 'med': { const f = MU.FIGUR.find((q) => q.t === a); return each((x) => f.dyr.includes(x)) && f.ikke.every((x) => ok(!wordsIn(f.s.toLowerCase()).some((q) => q === x || q === x + 'en' || q === x + 'n' || q === x + 'et'), `${w}: ${x} is in the story`)); }
    case 'dato': { const [x, n] = a.split('+').map(Number); return each((o) => Number(o) === x + n); }
    case 'ev': case 'bibl': case 'sett': return is(a);
    case 'fabel': return /^\d$/.test(a) ? is(a) : bank(a);
    case 'laer': return is(TX.FABEL.find((q) => q.t === a).laer[0]);
    case 'sted': return is(TX.SPILL.find((q) => q.t === a).sted);
    case 'storpunkt': return ok(/^[A-ZÆØÅ].*\.$/.test(a), `${w}: ${a}`) && is(`${a[0]} og punktummet`);
    case 'rigtigt': return ok(/^[A-ZÆØÅ].*\.$/.test(a), `${w}: ${a}`) && ok(key === a, `${w}: ${c}: key ${key}, the gate finds ${a}`);
    case 'uten': return ok(a.split('|').every((x) => /^[A-ZÆØÅ].*\.$/.test(x)), `${w}: ${a}`) && is(a.replace('|', ' '));
    case 'blink': return each((x) => TX.BLINK.includes(norm(x).replace(/[,.?]/g, '')));
    case 'tegn': return ok(PAGE('[data-no-text]').text().split(a).length - 1 === Number(key), `${w}: ${c}: key ${key}, the text has ${PAGE('[data-no-text]').text().split(a).length - 1}`);
    case 'faelles': return a.split('-').every((x) => ok(SK.FAELLES[key].includes(x), `${w}: ${x} does not belong to ${key}`)) && opts.every((o) => o === key || ok(!a.split('-').every((x) => (SK.FAELLES[o] || []).includes(x)), `${w}: ${o} fits too`));
    case 'goeg': { const [g, l] = a.split(':'); return ok(!SK.FAELLES[g].includes(key), `${w}: ${key} belongs to ${g}`) && l.split('-').every((x) => ok(SK.FAELLES[g].includes(x), `${w}: ${x} does not belong to ${g}`)); }
    default: return undefined;
  }
}
/** one letter changed, added or taken away */
const dist = (a, b) => { if (a.length === b.length) return [...a].filter((x, i) => x !== b[i]).length; const [s, l] = a.length < b.length ? [a, b] : [b, a]; return l.length === s.length + 1 && [...l].some((_, i) => l.slice(0, i) + l.slice(i + 1) === s) ? 1 : 9; };

const BAD = /undefined|NaN|\[object|\bnull\b|�/, FORBID = /\b(lego|disney|netflix|youtube|gyldendal|alinea|dansklærerforeningen|hop om dansk|den første læsning|grønlænder\w*|eskimo\w*)\b/i;
const NORSK = /(?:^|[^\p{L}])(ikkje|også\s+så|noen|hvordan\s+gjør|barnet\s+ditt|bokstav\w*|setning\w*|tegning\s+av\s+ditt|spill\s+nå|etter|gjør|mye|sju|tretti|uke|boka|skole\s+veska|blyant\s+en|flink\s+til|lese|skrive\s+av\s+ordet\s+igjen|bilde|bilder|bildet|riktig|galt|spørsmål\s+til\s+dere|elev\s+en|sett\s+ring|svar\s+på\s+spørsmålene|jente|jenta|gutt\w*|bein|melk|egg|bjørnen\s+min\s+er\s+brun|kjole\s+min)(?![\p{L}])/iu;
/** a subordinate clause with no comma before it */
const KOMMA = /[\p{L}»)] (?:fordi|hvis|selvom|så snart|mens) /u, KOMMA_OK = /(?:,|og|men|eller|bare|kun|også|især|sig|lige|måske|det er|netop|derfor|–|: »?|når|ordet|ordene) (?:»)?(?:fordi|hvis|selvom|så snart|mens) /u;
function language(w, where, s) {
  const t = String(s).replace(/\s+/g, ' ');
  ok(!/["“”„]/.test(t), `${w}: ${where}: a quotation mark that is not »…«: ${(/.{20}["“”„].{20}/.exec(t) || [''])[0]}`);
  ok(!/—/.test(t), `${w}: ${where}: a long dash`);
  const dp = /(?:[?!]\.|\.\.(?!\.)|\.,|\?,|,,|\?:|\.:|;\.)/.exec(t.replace(/\.\.\./g, '…')); ok(!dp, `${w}: ${where}: double punctuation «${dp && t.slice(Math.max(0, dp.index - 25), dp.index + 6)}»`);
  ok(!/kryds ved (?:ja|nej)/i.test(t), `${w}: ${where}: a cross for yes or no`);
  const n = NORSK.exec(t); ok(!n, `${w}: ${where}: Norwegian «${n && n[1]}»`);
  for (const m of t.matchAll(/[^\s]+ [^\s]+ (?:fordi|hvis|selvom|mens) /g)) ok(!KOMMA.test(m[0]) || KOMMA_OK.test(' ' + m[0]), `${w}: ${where}: no comma: «${m[0]}»`);
  ok(!FORBID.test(t), `${w}: ${where}: a forbidden word ${(FORBID.exec(t) || [])[0]}`);
}
const KIND = { ret: null, sammensat: (k) => / /.test(k), stemmer: (k) => k, ligner: (k) => k, slag: (k) => k, slags: (k) => k, trick: (k) => k, fejl: (k) => k, kort: (k) => k, anledning: (k) => k, skilt: (k) => k, svartype: (k) => k, uklart: (k) => k, glemt: (k) => k, hvornaar: (k) => k, bygg: (k) => k, grund: (k) => k, fakta: (k) => k, slag: (k) => k, rigtigt: (k) => k, d: (k) => k, hus: (k) => k, laengde: (k) => k, kortest: (k) => k, tilvaek: (k) => k, stavelser: (k) => k, foelelse: (k) => k, plads: (k) => k };
const PRON = new Set(['han', 'hun', 'de', 'vi', 'jeg', 'du', 'den', 'det']);
/** the picture is named by the teacher first; a word whose picture has two names or whose sound is unclear only never decides a sound */
const SOUNDTASK = new Set(['hoer', 'plads', 'lyd', 'hus']);
/** the fix round of 28 December 2026: words whose o or ø is said as another sound never stand in a sound item and are never spelled by ear */
const FALSK = new Set(['kakao', 'robot', 'løg']), LYDOPG = new Set(['hoer', 'plads', 'lyd', 'lyder', 'bogstaver', 'traek']);
/** what the ear hears: p t k after the first sound as b d g, e after r as æ */
const oere = (w) => { const u = units(w); return u ? u.map(([, so], i) => (i ? ({ p: 'b', t: 'd', k: 'g' }[so] || so) : so)).filter((x) => x !== '-').join('').replace(/re/g, 'ræ') : norm(w); };
/** wordings the review took out, with what is right */
const ORDLYD = [[/ en gang[.»]/, 'engang is one word', 'Jeg fandt en bold en gang.'], [/sammenhængende (?:grund)?skrift/, 'sammenbunden skrift', 'Den sammenhængende grundskrift kommer.'], [/(?:^|[^\p{L}])for en har/u, 'for nogen har', 'Flaget er ude, for en har fødselsdag.'], [/Hvad gør den\?/, 'den about a person', 'Hvem er det? Hvad gør den?'], [/Alle holder ikke/, 'ikke alle', 'Alle holder ikke de samme fester.'], [/(?:^|[^\p{L}])en kniv(?![\p{L}])/u, 'a knife for a child', 'brød, smør, en kniv'], [/halen bliver væk/, 'the tail forsvinder', 'Så får de ben, og halen bliver væk.'], [/k-er(?![\p{L}])/u, "k'er", 'ikke skrives med to k-er'], [/\d\. (?:tre|træ)(?=\s|$)(?! \()/, 'tre and træ dictated alone', '1. tre   2. sti'], [/\d\. lime(?=\s|$)/, 'lime has two sounds', '1. lime   2. pose'], [/Når de er røde, kan vi/, 'ripe, not red', 'Når de er røde, kan vi plukke dem.']];
const VOKSEN = /(?:^|[^\p{L}])(?:mor|far|lærer(?:en)?|voksen|mormor|morfar|farmor|farfar|bedste|pædagog\p{L}*)(?![\p{L}])/iu, VAND = /(?:^|[^\p{L}])(?:han|hun|vi|jeg|klassen|børnene|Maja|Ida|Bo|Mia|Leo|Nora)(?![\p{L}])[^.!?]{0,45}(?:søen|havet|i vandet|til en ø)(?![\p{L}])/iu;
/** the child's page as a bag of what stands on it: two copies with the same bag differ only in order */
const pose = (html) => { const $ = cheerio.load(html.replace(/<(?=\/?(?:div|p|span))/g, ' <'), null, false); $('style').remove(); const s = new Set($.root().text().toLowerCase().split(/\s+/)); $('img').each((i, e) => s.add($(e).attr('src'))); $('[data-no-stroke],[data-no-lane],[data-no-write],[data-c3-opt],[data-c3-key],[data-no-calc]').each((i, e) => ['data-no-stroke', 'data-no-lane', 'data-no-write', 'data-c3-opt', 'data-c3-key', 'data-no-calc'].forEach((a) => { const q = $(e).attr(a); if (q && !/^[01]+$/.test(q)) s.add(q); })); return [...s].sort().join('|'); };
const enslig = (w, l) => { const seen = new Map(); l.forEach((h, i) => { const k = pose(h); ok(!seen.has(k), `${w}: copies ${seen.get(k)} and ${i + 1} differ only in the order`); seen.set(k, i + 1); }); };
/** a title never names the answer of one of its questions */
const STOP = new Set(['den', 'det', 'der', 'ikke', 'med', 'hvem', 'til', 'fra', 'har', 'i', 'på', 'ved', 'en', 'et', 'de']);
function titel(t, qs) { const tw = wordsIn(t.toLowerCase()).filter((x) => x.length > 2 && !STOP.has(x)); const i = (x) => tw.some((y) => y.startsWith(x)); for (const [q, r, ...ws] of qs) for (const x of wordsIn(String(r).toLowerCase()).filter((y) => y.length > 2 && !STOP.has(y))) ok(!i(x) || ws.flat().some((z) => wordsIn(String(z).toLowerCase()).some(i)), `the title «${t}» gives the answer ${r} of «${q}»`); }
function banker() {
  for (const F of MU.MINNER) titel(F.t, F.q); for (const F of SK.FAKTA) titel(F.t, F.q);
  for (const F of MU.FIGUR) titel(F.t, F.hvem.concat(F.siger, F.ord)); for (const E of MU.EVENTYR) titel(E.t, E.spm);
  for (const F of TX.FLYT.concat(TX.FORT)) titel(F.t, F.q); for (const F of TX.TRE) titel(F.t, F.q); for (const F of TX.FABEL) titel(F.t, F.q); for (const F of TX.SPILL) titel(F.t, F.q.concat([['Hvor er de?', F.sted]])); for (const F of SK.OPSKRIFT) titel(F.t, F.q);
  for (const x of MU.BYGG) bygg(x); for (const x of MU.LAESE) laese(x); for (const g of HJL) for (const x of g.gap) hul(x);
}
const bygg = (x) => ok(!/\?$/.test(x[2]), `BYGG: «${x[2]}» is a question and can be said to ask for more`), laese = ([s, k]) => ok(k !== 'lydbog' || /ingen billeder|høretelefoner/.test(s), `LAESE: «${s}» is true of a book read aloud too`), hul = ([s, r, ws]) => ok(!/^\p{L}+ _ en /u.test(s) || !ws.some((x) => ['med', 'på'].includes(x)), `gap: «${s}»: ${ws.join('/')} gives a phrase that fits a picture`);
function checkPage(id, lv, v, html, extra, T) {
  const w = `${id} L${lv} copy ${v}`, $ = cheerio.load(html, null, false), root = $('[data-no-stage]').first(), lt = trinOf(id), pageTrin = Number(root.attr('data-no-stage'));
  ok(root.length === 1, `${w}: no root`); ok(pageTrin <= lt || ORAL.has(id), `${w}: the page counts on trin ${pageTrin}, the list gives ${lt}`);
  const together = new Set($('[data-no-together]').map((i, e) => norm($(e).attr('data-no-together'))).get()), max = Math.max(lt, 1), at = lessonAt(id), own = heartsKnown(at);
  ok(together.size <= 6, `${w}: ${together.size} words in the frame: the text is too hard`);
  const readable = (q, how, boxes) => { if (norm(q) === 'kl' || (id === 'G1-730' && how === 'writes' && SK.SAMMENSAT.some((x) => x[1] === norm(q)))) return; const n = own.has(norm(q)) || boxes && trin(q) === 7 ? 0 : trin(q); if (/([bdfgklmnprst])\1/i.test(q) && !HJERTE[norm(q)] && !together.has(norm(q)) && !NAME.has(norm(q))) ok(lessonAt('G1-806') <= at, `${w}: the child ${how} «${q}»: double consonants come later`); ok(n <= max || together.has(norm(q)), `${w}: the child ${how} «${q}» (trin ${n}, the lesson is at ${max})`); if (at >= 0 && !together.has(norm(q)) && !HJERTE[norm(q)]) for (const c of new Set(norm(q))) { const l = LETTER.get(c); ok(!l || lessonAt(l) <= at || id === 'G1-727', `${w}: the child ${how} «${q}»: ${c} is taught later`); } };
  if (!ORAL.has(id)) $('[data-no-read="1"]').each((i, e) => wordsIn($(e).text()).filter((q) => q.length > 1).forEach((q) => readable(q, 'reads')));
  $('[data-no-write]').filter((i, e) => $(e).find('[data-no-given]').length === 0).each((i, e) => wordsIn($(e).attr('data-no-write')).filter((q) => q.length > 1).forEach((q) => readable(q, 'writes', $(e).find('[data-no-box]').length > 0)));
  ok($('[data-s1-slot]').length === 0, `${w}: an open slot`);
  const $c = cheerio.load(html.replace(/<(?=\/?(?:div|p|span|li|td))/g, ' <'), null, false); $c('style, script').remove(); const txt = $c.root().text(); ok(!BAD.test(txt), `${w}: broken text`);
  $('[data-no-read="1"],.no-p,.no-small,[data-c3-opt]').each((i, e) => { const q = $(e).attr('data-c3-opt') || $(e).text(); if (/\p{L}/u.test(q)) language(w, 'the page', q); });
  const exT = cheerio.load((extra || []).map((p) => p.bodyHtml.replace(/<(?=\/?(?:div|p|li|h\d|td|br))/g, '\n<')).join('\n').replace(/<style[\s\S]*?<\/style>/g, ''), null, false).root().text(); exT.split('\n').filter((x) => x.trim()).forEach((l) => language(w, 'the teacher page', l));
  ok(/Hvad lærer eleven\?/.test(exT) && exT.length > 200, `${w}: no teacher page`); ok(!BAD.test(exT), `${w}: broken text on the teacher page`);
  for (const [re, why] of ORDLYD) { const s = (txt + '\n' + exT).replace(/[ \t]+/g, ' '), m = re.exec(s); ok(!m, `${w}: wording: ${why}: «${m && s.slice(Math.max(0, m.index - 20), m.index + 30).trim()}»`); }
  for (const q of [$c('.no-t, .no-p').map((i, e) => $c(e).text()).get(), exT.split(/(?<=[.!?])\s|\n/)]) { const l = q.filter((s) => s.trim()); l.forEach((s, i) => ok(!VAND.test(s) || /med mange mennesker/.test(s) || VOKSEN.test(l.slice(Math.max(0, i - 2), i + 3).join(' ')), `${w}: a child alone at the water: «${s.trim().slice(0, 80)}»`)); }
  if ($('[data-no-together]').length) { const $t = cheerio.load(html.replace(/<(?=\/?(?:div|p|span))/g, ' <'), null, false); $t('style').remove(); $t('[data-no-together]').remove(); const on = new Set(wordsIn($t.root().text().toLowerCase()).concat($('[data-no-write],[data-no-lane],[aria-label],[data-no-calc^="rom:"]').map((i, e) => wordsIn(`${($(e).attr('data-no-calc') || '').replace(/^(?!rom:).*|^rom:/, '')} ${$(e).attr('data-no-write') || ''} ${$(e).attr('data-no-lane') || ''} ${$(e).attr('aria-label') || ''}`.toLowerCase())).get())); together.forEach((q) => ok(on.has(q), `${w}: «${q}» is read together but stands nowhere on the page`)); }
  const spelt = $('[data-no-box]').parent('[data-no-write]').map((i, e) => { const wd = $(e).attr('data-no-write'), u = units(wd) || [], b = $(e).find('[data-no-box]').map((j, x) => $(x).attr('data-no-given') === '1').get(), one = u.length === b.length ? u.map((x) => x[0]) : [...wd]; return one.map((x, j) => (b[j] ? '.' : x)).join(''); }).get().concat([...exT.matchAll(/\d\. (\p{L}+)(?= {2,}|\s*\n|\s*$|   )/gu)].map((m) => m[1])); if (spelt.some((x) => /s[kp]/.test(x))) ok(/Efter s lyder k næsten som g|sko lyder næsten som »sgo«/.test(exT), `${w}: a word with sk or sp is spelled by ear and the teacher page says nothing`);
  if ($('[data-no-heart="ikke"]').length) ok(/»egge«; i lyder som e/.test(exT), `${w}: ikke is said »egge«`);
  if (id === 'G1-716') { const inne = $('[data-no-write],[data-c3-opt]').map((i, e) => $(e).attr('data-no-write') || $(e).attr('data-c3-opt')).get().concat($('[data-no-read="1"]').map((i, e) => wordsIn($(e).text())).get()).some((x) => /\p{L}v[aeiouyæøå]/iu.test(x)); ok(!exT.includes('¤') && (!inne || /V er først eller inde i ordet her/.test(exT)), `${w}: the note on v does not fit the words of the page`); }
  if (id === 'G1-170') { const re = $('[data-no-read="1"],[data-c3-opt]').map((i, e) => wordsIn($(e).attr('aria-label') || $(e).attr('data-c3-opt') || $(e).text())).get().find((x) => /^[a-zæøå]*[aeiouyæøå]re$/.test(x)); if (re) ok(/smelter r og e sammen/.test(exT) && exT.includes(re), `${w}: «${re}»: the teacher page says nothing about -re`); }
  EXT = exT; PAGE = $; const order = [], kinds = {}, slots = {};
  $('[data-c3-item]').each((i, e) => {
    const $e = $(e), key = $e.attr('data-c3-key'), o = $e.find('[data-c3-opt]'), r = o.filter((j, x) => $(x).attr('data-c3-right') === '1'), names = o.map((j, x) => $(x).attr('data-c3-opt')).get(), c = $e.attr('data-no-calc'), ck = String(c || '').split(':')[0];
    if (o.length && !$e.attr('data-c3-multi')) {
      ok(r.length === 1, `${w}: ${r.length} right options (${key})`); ok(new Set(ck === 'rigtigt' ? names : names.map(norm)).size === names.length, `${w}: an option twice: ${names.join(' | ')}`); ok(r.length !== 1 || norm($(r[0]).attr('data-c3-opt')) === norm(key), `${w}: key ${key} is not the right option`);
      const p = o.index(r[0]); order.push(p);
      if (T) { const g = `${id}|${lv}|${ck}|${o.length}`; (T.pos[g] = T.pos[g] || Array(o.length).fill(0))[p]++; if (o.length > 2 && names.every((x) => /[a-zæøå]{2}/i.test(x)) && !$e.find('img, svg').length) { const L = names.map((x) => x.length), mx = Math.max(...L), q = T.len[g] = T.len[g] || [0, 0]; q[1]++; if (L[p] === mx && L.filter((x) => x === mx).length === 1) q[0]++; } }
      if (T && v <= 5) { const s = `${id} L${lv} ${$e.attr('data-c3-item')} (${ck})`; (T.slot[s] = T.slot[s] || []).push([p, norm(key), names.length]); }
      if (names.length > 2 && ck === 'mangler' && PRON.has(norm(key))) { const q = names.map(norm).filter((x) => PRON.has(x) && x !== norm(key)); ok(!(/^(han|hun)$/.test(norm(key)) && q.some((x) => /^(han|hun|vi|jeg)$/.test(x))), `${w}: ${key}: ${q.join('/')} fits too`); }
    } else if (o.length) ok(/1/.test(key) && (/0/.test(key) || o.length < 3) && names.every((x, j) => (key[j] === '1') === ($(o[j]).attr('data-c3-right') === '1')), `${w}: marks ${key} (${c})`);
    ok(String(key).trim() !== '', `${w}: an empty key`);
    if (c !== undefined) calc(c, key, $e, w, $);
    if (LYDOPG.has(ck)) for (const x of names.concat(ck === 'hoer' ? [] : [String(c).split(':')[1]])) ok(!FALSK.has(norm(x)), `${w}: ${c}: «${x}» is not said as it is spelled`);
    if (ck === 'lyt') names.forEach((x, a) => names.forEach((y, b) => { if (a < b) ok(oere(x) !== oere(y), `${w}: ${x} and ${y} sound alike`); }));
    if (ck === 'nylyd' || ck === 'skift') { const [x, y] = c.split(':').slice(1); ok(oere(x) !== oere(y), `${w}: ${x} and ${y} sound alike`); }
    if (ck === 'hus') { const [x, l] = c.split(':').slice(1); ok(!(l === 'e' && /re/.test(x)), `${w}: ${c}: e after r is said as æ`); }
    if (SOUNDTASK.has(ck)) { const x = c.split(':')[1]; if (x && PIC[x] && !(ck === 'hus' && lv === 3)) ok(!PIC[x].x, `${w}: ${c}: the bank says «${x}» never decides a sound`); }
    if (KIND[ck]) (kinds[ck] = kinds[ck] || []).push([String(KIND[ck](key)), $e]);
  });
  for (const [k, l] of Object.entries(kinds)) if (l.length > 2) { const q = l.map((x) => x[0]), s = q.join(''); ok(new Set(q).size > 1, `${w}: ${k}: all ${l.length} answers are of one kind (${q[0]})`); if (q.length > 3 && new Set(q).size === 2) { const b = q.map((x) => (x === q[0] ? 'A' : 'B')).join(''); ok(!/^(AB)+A?$/.test(b), `${w}: ${k}: the answers alternate ${b}`); void s; } }
  return order.join(' ');
}
function tells(T) {
  for (const [k, l] of Object.entries(T.pos)) { const n = l.reduce((a, b) => a + b, 0); if (n >= 200) ok(Math.max(...l) / n < (l.length === 2 ? 0.66 : 1 / l.length + 0.22), `tell of place: ${k}: ${l.join('/')}`); }
  for (const [k, [a, n]] of Object.entries(T.len)) if (n >= 200) ok(a / n < 0.6, `the right option is the only longest one: ${k}: ${a} of ${n}`);
  for (const [k, l] of Object.entries(T.slot)) if (l.length === 5 && !/\((hold|linje)\)$/.test(k)) { ok(new Set(l.map((x) => x[0])).size > 1, `the same slot: ${k}: the right option stands in place ${l[0][0] + 1} in all five copies`); ok(new Set(l.map((x) => x[1])).size > 1, `the same answer: ${k}: ${l[0][1]} in all five copies`); }
}
const build = (id, lv, v) => N[id]({ theme: null, difficulty: lv, locale: 'da', unit: null }, { rng: makeRng(instanceSeed({ typeId: id, theme: null, difficulty: lv, seedEpoch: 1, variant: v, unit: null })), variant: v, seedVariant: v });

/* ------------------------------------------------ registry (as soon as the native file stands) */
let types = {};
function registry() {
  const nf = path.join(NDIR, 'da.lit-1.js'); if (!fs.existsSync(nf) || !Object.keys(require(nf)).length) { console.log('registry: da.lit-1.js is empty: skipped'); return; }
  const { loadType } = require(path.join(WG, 'lib', 'load-types.js')), { resolveStrings, withLevelInstruction } = require(path.join(WG, 'i18n', 'strings.js'));
  const NATIVE = require(nf), STR = J(path.join(WG, 'i18n', 'strings.da.json')), TAX = J(path.join(REPO, 'frontend', 'config', 'topics-taxonomy.json')).axes['exercise-type'];
  const G = path.join(REPO, 'frontend', 'content', 'teaching-graph'), ADD = J(path.join(G, 'type-additions.json')).types, PTS = new Set(J(path.join(G, 'extra-points.json')).points.map((p) => p.tp));
  const titles = new Map(); for (const s of Object.values(STR)) { const t = norm(s.title); titles.set(t, (titles.get(t) || 0) + 1); }
  for (const id of IDS) {
    let t; try { t = types[id] = loadType(id); } catch (e) { ok(false, `${id} does not load: ${e.message}`); continue; } const s = STR[id]; if (!ok(!!s, `${id}: no Danish strings`)) continue;
    ok(NEW[id] || NATIVE[id] && NATIVE[id].build, `${id}: no entry in da.lit-1.js`); ok(s.title.length <= 70 && titles.get(norm(s.title)) === 1, `${id}: title too long or used twice: ${s.title}`); ok(!!TAX[t.exerciseType], `${id}: exercise type ${t.exerciseType} not in the taxonomy`);
    const lv = [1, 2, 3].map((l) => withLevelInstruction(resolveStrings(id, 'da', t), id, l, 'da').instruction); ok(new Set(lv).size === 3 && lv.every((x) => x && x.length < 120), `${id}: the three level instructions: ${lv.join(' / ')}`); lv.concat(s.title).forEach((x) => language(id, 'the strings', x));
    const sk = (t.skillSentence || {}).da; ok(sk && sk.full.length >= 120 && sk.full.length <= 170 && sk.short, `${id}: description of ${sk ? sk.full.length : 0} characters`); if (sk) language(id, 'the description', sk.full);
    ok(!t.onlyLocales || t.onlyLocales.includes('da'), `${id}: Danish not among its languages`); if (NEW[id]) ok((ADD[id] || []).length > 0 && [].concat(ADD[id]).every((p) => PTS.has(p)), `${id}: teaching point`);
  }
  if (!ONLY.length) for (const p of LESSONS) for (const id of pagesOf(p)) { let prints = true; try { const t = types[id] || loadType(id); prints = !t.onlyLocales || t.onlyLocales.includes('da'); } catch (e) { prints = false; } ok(prints, `lesson «${p.title}» (${p.unit}): ${id} has no Danish page`); }
}

(async () => {
  registry(); banker(); const T = { pos: {}, len: {}, slot: {} }; let built = 0;
  for (const id of IDS) for (const lv of [1, 2, 3]) {
    const copies = new Set(), ord = [], fem = [];
    for (let v = 1; v <= SEEDS; v++) { let r; try { r = build(id, lv, v); } catch (e) { ok(false, `${id} L${lv} copy ${v}: ${e.message}`); continue; } built++; const o = checkPage(id, lv, v, r.bodyHtml, r.extraPages, T); if (v <= 5) { copies.add(r.bodyHtml); fem.push(r.bodyHtml); } if (v <= 2) ord.push(o); }
    if (SEEDS >= 5) enslig(`${id} L${lv}`, fem);
    if (SEEDS >= 5) ok(copies.size === 5, `${id} L${lv}: only ${copies.size} of five copies differ`);
    if (ord.length === 2 && ord[0].split(' ').length >= 4) ok(ord[0] !== ord[1], `${id} L${lv}: copies 1 and 2 share the answer order ${ord[0]}`);
  }
  tells(T); console.log(`pages: ${built} built, ${pass} checks, ${fails} faults`);

  let poisons = 0, killed = 0, controls = 0, clean = 0;
  const judge = (name, fn, re) => { sink = []; try { fn(); } catch (e) { sink.push('THROWS ' + e.message); } const got = sink; sink = null; if (re === null) { controls++; if (!got.length) clean++; else { fails++; console.log(`FAIL control ${name}: ${got[0]}`); } } else { poisons++; if (got.some((m) => re.test(m))) killed++; else { fails++; console.log(`FAIL poison not killed: ${name}${got.length ? ' (' + got[0] + ')' : ''}`); } } };
  const poisoned = (id, lv, mut) => { const r = build(id, lv, 1), $ = cheerio.load(r.bodyHtml, null, false); let ex = r.extraPages; if (mut) { const x = mut($); if (x) ex = x; } checkPage(id, lv, 1, $.html(), ex, null); };
  if (!NO_POISON && !ONLY.length) {
    for (const id of IDS) for (const lv of [1, 2, 3]) judge(`${id} L${lv}`, () => poisoned(id, lv), null);
    const P = (n, id, lv, mut, re) => { if (N[id]) judge(n, () => poisoned(id, lv, mut), re); }, c1 = ($, p) => { const e = $(`[data-no-calc^="${p}"]`).first(); if (!e.length) throw new Error('poison finds no ' + p); return e; };
    const swap = (e, $) => { const x = e.find('[data-c3-right="0"]').first(); e.find('[data-c3-right="1"]').attr('data-c3-right', '0'); x.attr('data-c3-right', '1'); e.attr('data-c3-key', x.attr('data-c3-opt')); void $; };
    const inv = (e, $) => { const k = e.attr('data-c3-key').replace(/[01]/g, (x) => (x === '1' ? '0' : '1')); e.attr('data-c3-key', k); e.find('[data-c3-opt]').each((j, o) => { $(o).attr('data-c3-right', k[j]); }); }, add = ($, h) => $('[data-no-stage]').append(h), tp = (s) => [{ bodyHtml: '<p>Hvad lærer eleven?</p><p>' + s + '</p>' + 'x'.repeat(260) }];
    P('two right options', 'G1-713', 1, ($) => { c1($, 'ordbillede').find('[data-c3-right="0"]').first().attr('data-c3-right', '1'); }, /right options/);
    P('no right option', 'G1-713', 1, ($) => { c1($, 'ordbillede').find('[data-c3-right="1"]').attr('data-c3-right', '0'); }, /0 right options/);
    P('an option twice', 'G1-713', 1, ($) => { const q = c1($, 'ordbillede').find('[data-c3-right="0"]'); q.eq(1).attr('data-c3-opt', q.eq(0).attr('data-c3-opt')); }, /option twice/);
    P('a letter not yet taught', 'G1-711', 1, ($) => { add($, '<b data-no-read="1">hus</b>'); }, /reads «hus»/);
    P('a letter taught two weeks later', 'G1-719', 1, ($) => { add($, '<b data-no-read="1">pose</b>'); }, /reads «pose»/);
    P('a silent letter', 'G1-710', 3, ($) => { add($, '<b data-no-read="1">bordet</b>'); }, /reads «bordet»/);
    P('a word written too early', 'G1-714', 3, ($) => { add($, '<b data-no-write="hest"></b>'); }, /writes «hest»/);
    P('an open slot', 'G1-713', 1, ($) => { add($, '<b data-s1-slot="x"></b>'); }, /slot/);
    P('a brand', 'G1-713', 1, ($) => { add($, '<b class="no-p">Lego</b>'); }, /forbidden/);
    P('a wrong sound', 'G1-710', 1, ($) => { inv(c1($, 'hoer'), $); }, /is marked/);
    P('a wrong place of a sound', 'G1-711', 2, ($) => { swap(c1($, 'plads'), $); }, /the gate finds/);
    P('a wrong length', 'G1-729', 1, ($) => { swap(c1($, 'laengde'), $); }, /the gate finds/);
    P('a wrong pair of lengths', 'G1-729', 2, ($) => { swap(c1($, 'kortest'), $); }, /the gate finds/);
    P('two sounds changed', 'G1-882', 1, ($) => { c1($, 'skift').attr('data-no-calc', 'skift:hus:sol'); }, /one sound apart/);
    P('a sound added that was taken away', 'G1-882', 2, ($) => { swap(c1($, 'tilvaek'), $); }, /the gate finds/);
    P('a wrong number of syllables', 'G1-170', 3, ($) => { swap(c1($, 'stavelser'), $); }, /the gate finds/);
    P('two syllables make a word', 'G1-170', 2, ($) => { const e = c1($, 'stavelse:'); e.attr('data-no-calc', 'stavelse:hane').attr('data-c3-key', 'ne'); e.find('[data-c3-opt]').each((j, o) => { $(o).attr('data-c3-opt', ['ne', 're', 'xx'][j]); }); }, /give another word/);
    P('a wrong double letter', 'G1-806', 2, ($) => { inv(c1($, 'dobbelte'), $); }, /is marked/);
    P('a box too few', 'G1-806', 3, ($) => { c1($, 'bogstaver').find('[data-no-box]').first().remove(); }, /boxes/);
    P('a wrong house', 'G1-184', 1, ($) => { swap(c1($, 'hus'), $); }, /the gate finds/);
    P('a wrong word with another sound', 'G1-184', 3, ($) => { inv(c1($, 'andenlyd'), $); }, /is marked/);
    P('a wrong d', 'G1-183', 1, ($) => { swap(c1($, 'd:'), $); }, /the gate finds/);
    P('a soft d missed', 'G1-183', 3, ($) => { inv(c1($, 'bloedt'), $); }, /is marked/);
    P('all answers of one kind', 'G1-183', 1, ($) => { $('[data-no-calc^="d:"]').attr('data-c3-key', 'blødt d'); }, /of one kind/);
    P('answers alternate', 'G1-184', 1, ($) => { $('[data-no-calc^="hus:"]').each((i, e) => { $(e).attr('data-c3-key', i % 2 ? 'siger sit navn' : 'siger en anden lyd'); }); }, /alternate/);
    P('a picture that never decides a sound', 'G1-710', 1, ($) => { c1($, 'hoer'); add($, `<b data-c3-item="z" data-c3-key="arm" data-no-calc="hoer:${Object.keys(PIC).find((x) => PIC[x].x)}"></b>`); }, /never decides/);
    for (const [id, lv, q] of [['G1-732', 1, 'bygg'], ['G1-732', 3, 'svartype'], ['G1-737', 1, 'hvad'], ['G1-737', 1, 'hvorfra'], ['G1-737', 3, 'glemt'], ['G1-795', 2, 'uklart'], ['G2-668', 1, 'grund'], ['G1-736', 1, 'rim'], ['G1-736', 3, 'urim'], ['G1-733', 2, 'hvornaar'], ['G1-734', 1, 'hvem'], ['G1-735', 1, 'evspm'], ['G1-735', 3, 'stemmer'], ['G1-966', 1, 'medie'], ['G1-886', 1, 'svar'], ['G1-886', 2, 'ligner'], ['G1-718', 2, 'rigtigt'], ['G1-722', 1, 'tekst'], ['G1-967', 2, 'mangler'], ['G1-786', 3, 'hvordan'], ['G1-581', 1, 'fabel'], ['G1-581', 1, 'laer'], ['G1-582', 1, 'foelelse'], ['G1-888', 2, 'rolle'], ['G1-888', 2, 'sted']]) P(`a wrong answer: ${q}`, id, lv, ($) => { swap(c1($, q + ':'), $); }, /the gate finds|the bank says|teacher page|do not rhyme|rhymes with/);
    P('a wrong person of the story', 'G1-734', 2, ($) => { inv(c1($, 'med:'), $); }, /is marked/); P('a wrong date', 'G1-803', 3, ($) => { const e = c1($, 'dato:'), k = e.attr('data-c3-key'), q = k.slice(1) + k[0]; e.attr('data-c3-key', q); e.find('[data-c3-opt]').each((j, o) => { $(o).attr('data-c3-right', q[j]); }); }, /is marked/);
    P('a wrong word of the frequent words', 'G1-967', 3, ($) => { inv(c1($, 'blink'), $); }, /is marked/); P('a wrong count of signs', 'G1-786', 1, ($) => { c1($, 'tegn:').attr('data-c3-key', '9'); }, /the text has/); P('pairs that do not rhyme', 'G1-736', 2, ($) => { c1($, 'rimpar').attr('data-c3-key', 'sol – hat, kat – stol'); }, /do not rhyme/); P('a wrong number of languages', 'G1-680', 2, ($) => { c1($, 'sprog:').attr('data-c3-key', '5'); }, /the gate finds/);
    for (const [id, lv, q] of [['G1-730', 1, 'antal'], ['G1-730', 1, 'rom'], ['G1-730', 3, 'sammensat'], ['G1-708', 1, 'saetning'], ['G1-741', 1, 'til'], ['G1-741', 2, 'seddel'], ['G1-743', 3, 'hoejre'], ['G1-744', 1, 'slag'], ['G1-744', 2, 'slags'], ['G1-745', 2, 'tekst'], ['G1-745', 3, 'fakta'], ['G1-746', 1, 'billedtekst'], ['G1-746', 2, 'overskrift'], ['G1-747', 1, 'fejl'], ['G1-747', 2, 'trick'], ['G1-748', 1, 'dyr'], ['G1-749', 2, 'trin'], ['G1-749', 2, 'teksttrin'], ['G1-970', 1, 'skilt'], ['G2-651', 1, 'goeg'], ['G2-651', 1, 'faelles'], ['G1-002', 1, 'klap'], ['G1-002', 3, 'klapialt'], ['G1-003', 1, 'gaade'], ['G1-003', 3, 'gaadesvar'], ['G1-692', 2, 'linjeslut'], ['G1-692', 3, 'digtlinje'], ['G1-006', 1, 'kort'], ['G1-006', 2, 'anledning'], ['G1-007', 1, 'tekst'], ['G1-007', 2, 'tekst']]) P(`a wrong answer: ${q}`, id, lv, ($) => { const e = c1($, q + ':'); if (e.find('[data-c3-opt]').length) swap(e, $); else e.attr('data-c3-key', '99'); }, /the gate finds|the bank says|does not belong|belongs to|boxes|key 99/);
    P('a thing that stays at home is packed', 'G1-741', 1, ($) => { inv(c1($, 'pakke'), $); }, /is marked/); P('a picture that is not in the poem', 'G1-692', 1, ($) => { inv(c1($, 'digt:'), $); }, /is marked/);
    for (const [re, why, s] of ORDLYD) { P('wording: ' + why, 'G1-713', 1, () => tp(s), /wording/); void re; }
    P('kakao in a sound row', 'G1-710', 1, ($) => { c1($, 'hoer').find('[data-c3-opt]').first().attr('data-c3-opt', 'kakao'); }, /not said as it is spelled/); P('robot spelled by ear', 'G1-714', 3, ($) => { c1($, 'lyder').attr('data-no-calc', 'lyder:robot:'); }, /not said as it is spelled/); P('løg in a sound row', 'G1-714', 1, ($) => { c1($, 'hoer').find('[data-c3-opt]').first().attr('data-c3-opt', 'løg'); }, /not said as it is spelled/);
    P('tre and træ by ear', 'G1-715', 2, ($) => { const o = c1($, 'lyt').find('[data-c3-opt]'); o.eq(0).attr('data-c3-opt', 'tre'); o.eq(1).attr('data-c3-opt', 'træ'); }, /sound alike/); P('tre becomes træ', 'G1-882', 1, ($) => { c1($, 'nylyd').attr('data-no-calc', 'nylyd:tre:træ'); }, /sound alike/); P('the e of tre', 'G1-184', 3, ($) => { c1($, 'hus').attr('data-no-calc', 'hus:tre:e'); }, /e after r/);
    P('ikke said igge', 'G1-717', 1, () => tp('ikke lyder næsten som »igge«.'), /said »egge«/); P('what to remember in ikke', 'G1-717', 3, ($) => { c1($, 'huskes').attr('data-no-calc', 'huskes:ikke').attr('data-c3-key', 'ikke: ikk'); }, /the gate finds ikke: i og kk/);
    P('a word read together that is not there', 'G1-722', 1, ($) => { add($, '<b data-no-together="gård">gård</b>'); }, /stands nowhere/); P('sk with no word to the teacher', 'G1-719', 3, () => tp('Sig ordet langsomt.'), /sk or sp is spelled/); P('sp dictated with no word to the teacher', 'G1-713', 1, () => [{ bodyHtml: '<p>Hvad lærer eleven?</p><p>1. spise</p>' + 'x'.repeat(260) }], /sk or sp is spelled/);
    P('v inside the word', 'G1-716', 3, ($) => { add($, '<b data-no-read="1">løve</b>'); return tp('V er først i ordet her.'); }, /note on v/); P('-re with no word to the teacher', 'G1-170', 1, ($) => { add($, '<b data-no-read="1">hare</b>'); return tp('E er svagt.'); }, /about -re/);
    P('a child alone at the water', 'G1-748', 1, ($) => { add($, '<p class="no-p">Maja ror til en ø.</p>'); }, /alone at the water/); judge('a class at the lake with its teacher', () => ok(!VAND.test('Når klassen løber hen til søen') || VOKSEN.test('med vores lærer'), 'x'), null);
    judge('copies in another order', () => enslig('x', ['<p>a b</p>', '<p>b a</p>']), /only in the order/); judge('copies that differ', () => enslig('x', ['<p>a b</p>', '<p>b c</p>']), null);
    judge('a title with the thing asked for', () => titel('Cykelturen', [['Hvad har Storm fået?', 'cykel', ['bil', 'bus']]]), /gives the answer/);
    judge('a title that gives the answer', () => titel('Gåsen, der ikke turde', [['Hvem tør ikke?', 'gås']]), /gives the answer/); judge('a title on the roof', () => titel('Katten på taget', [['Hvor er katten?', 'på et tag']]), /gives the answer/); judge('a title that tells nothing', () => titel('Den smalle bro', [['Hvem tør ikke?', 'gås']]), null);
    judge('a wrong answer that asks', () => bygg(['x', 'y', 'Hvornår skal vi spise?']), /is a question/); judge('a riddle of two media', () => laese(['Du kan høre en stemme læse.', 'lydbog']), /read aloud too/); judge('a gap with med', () => hul(['Bo _ en bil.', 'har', ['til', 'med']]), /fits a picture/);
    P('broken text', 'G1-713', 1, ($) => { add($, '<b>undefined</b>'); }, /broken text/);
    P('no teacher page', 'G1-713', 1, () => [{ bodyHtml: '' }], /no teacher page/);
    P('a German quotation mark', 'G1-713', 1, () => tp('Sig „sol“ langsomt.'), /quotation/); P('a long dash', 'G1-713', 1, () => tp('Sig sol — langsomt.'), /long dash/); P('double punctuation', 'G1-713', 1, () => tp('Kan du læse det?. Prøv.'), /double punctuation/);
    P('no comma', 'G1-713', 1, () => tp('Eleven gætter fordi billedet hjælper.'), /no comma/); P('Norwegian', 'G1-713', 1, () => tp('Se på bildet først.'), /Norwegian/); P('a cross for yes', 'G1-713', 1, () => tp('Sæt kryds ved ja.'), /cross for yes/);
    judge('tell of place', () => tells({ pos: { 'x|1|a|3': [900, 50, 50] }, len: {}, slot: {} }), /tell/); judge('tell of length', () => tells({ pos: {}, len: { 'x|1|a|3': [800, 1000] }, slot: {} }), /only longest/);
    judge('the same slot', () => tells({ pos: {}, len: {}, slot: { x: [1, 1, 1, 1, 1].map((p, i) => [p, 'k' + i, 3]) } }), /same slot/); judge('the same answer', () => tells({ pos: {}, len: {}, slot: { x: [0, 1, 2, 0, 1].map((p) => [p, 'ja', 2]) } }), /same answer/);
    judge('no tell', () => tells({ pos: { 'x|1|a|3': [340, 330, 330] }, len: { 'x|1|a|3': [300, 1000] }, slot: { x: [0, 1, 2, 0, 1].map((p) => [p, 'k' + p, 3]) } }), null);
    judge('a page before its letters', () => { ok(trinOf('G1-710') >= 14, 'moved: trin ' + trinOf('G1-710')); }, /moved: trin 1$/);
    console.log(`poisons: ${killed}/${poisons} killed; controls: ${clean}/${controls} clean`);
  }
  if (RENDER) {
    const puppeteer = require(require.resolve('puppeteer', { paths: [WG] })), { renderInstance } = require(path.join(WG, 'render', 'render-instance.js')), { resolveStrings, withLevelInstruction } = require(path.join(WG, 'i18n', 'strings.js')), { loadType } = require(path.join(WG, 'lib', 'load-types.js'));
    const OUTD = path.join(require('os').tmpdir(), 'verify-da-lit-1'); fs.mkdirSync(OUTD, { recursive: true }); const browser = await puppeteer.launch({ headless: 'new' }), pg = await browser.newPage(); let rendered = 0;
    const clipped = () => pg.evaluate(() => { const out = []; for (const el of document.querySelectorAll('main.ws-body *')) { if (el.closest('svg')) continue; const cs = getComputedStyle(el); if (cs.whiteSpace !== 'nowrap' || cs.display === 'inline' || !el.clientWidth) continue; if (el.scrollWidth > el.clientWidth + 2) out.push(`a one-line text cut off: "${(el.textContent || '').trim().slice(0, 50)}"`); } return out.slice(0, 3); });
    for (const id of IDS) for (const lv of [1, 2, 3]) for (const v of [1, 2, 3, 4, 5]) { const t = types[id] || loadType(id), w = `${id} L${lv} copy ${v} rendered`; try { const r = await renderInstance({ type: t, theme: null, unit: null, difficulty: lv, locale: 'da', strings: withLevelInstruction(resolveStrings(id, 'da', t), id, lv, 'da'), variant: v, page: pg, outDir: OUTD, baseName: 'page' }); rendered++; [].concat(r.qa.lints || [], r.qa.verify || [], await clipped()).map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).slice(0, 4).forEach((x) => ok(false, `${w}: ${x}`)); } catch (e) { ok(false, `${w}: ${e.message}`); } }
    await browser.close(); fs.rmSync(OUTD, { recursive: true, force: true }); console.log(`render: ${rendered} pages`);
  }
  for (const [k, n] of seenMsg) if (n > 1 && seenMsg.size < 30) console.log(`  x${n} ${k.slice(0, 110)}`);
  console.log(fails ? `verify-da-lit-1: ${fails} fault(s)` : 'verify-da-lit-1: all checks pass'); process.exit(fails ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
void NAVNE; void MU; void TX; void LG;
