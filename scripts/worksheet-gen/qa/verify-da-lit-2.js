#!/usr/bin/env node
/**
 * verify-da-lit-2.js: the gate of Batch da-lit-2 (Daily Teaching System, Danish 2. klasse literacy, 2026-12-28): the Danish pages of
 * 86 existing types (types/_shared/native/da.lit-2.js) and the new type G2-202 (nutids-r).
 *
 *   1 registry   every type loads with its Danish page, exercise type in the taxonomy, title <= 70 and unique, three level instructions,
 *                description 120-170, teaching point; every lesson of the list has its page
 *   2 words      every word a child reads or writes alone is readable on that page's trin (word list, words.da.js) or stands in the frame
 *   3 pages      every copy: one right option, no option twice, key = the value the gate finds itself (spelling, line numbers, plurals,
 *                keyboard, letters, order …) or finds in the bank under the question; a wrong option of a spelling task is no Danish word;
 *                a teacher page; five copies differ in more than the order
 *   4 tells      place of the right option, the right option the only longest one, the same slot or answer in all five copies, all answers of
 *                one kind, alternating rows, a title that gives an answer, a number repeated on the page
 *   5 language   commas, quotes »…«, long dash, double punctuation, Norwegian words, the wordings the reviews of 0. and 1. klasse took out,
 *                a child alone at the water, no helmet
 *   6 render     levels 1-3 x copies 1-5 through the print pipeline (--render; behind render-slot)
 *   7 poisons    every check fed a broken page must fail; clean pages must pass
 *
 *   node scripts/worksheet-gen/qa/verify-da-lit-2.js [--seeds=400] [--only=G2-710,…] [--render] [--no-poison]
 */
'use strict';
const fs = require('fs'), path = require('path');
const WG = path.join(__dirname, '..'), REPO = path.join(WG, '..', '..');
const cheerio = require(require.resolve('cheerio', { paths: [WG, REPO] }));
const { makeRng, instanceSeed } = require(path.join(WG, 'lib', 'rng.js'));
const J = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
const Dt = (f) => require(path.join(WG, 'data', 'literacy', 'da-lit-2-' + f + '.js'));
const [LA, BO, ST, SR, SN, LY, FA, EG, ME, HJ] = ['laese', 'bog', 'stave', 'skrive', 'snak', 'lyd', 'fakta', 'egne', 'mere', 'hjem'].map(Dt), ORDS = Dt('ord');
const args = process.argv.slice(2), opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const SEEDS = Number(opt('seeds', '400')), ONLY = opt('only', '').split(',').filter(Boolean), RENDER = args.includes('--render'), NO_POISON = args.includes('--no-poison');
const N = {}, NEW = { 'G2-202': 'da-literacy-3' }, NDIR = path.join(WG, 'types', '_shared', 'native');
for (const f of 'abcdefghi') { const M = require(path.join(NDIR, `_da-lit-2-sider-${f}.js`)); for (const id of Object.keys(M.PAGES)) N[id] = (a, c) => M.build(id, a, c); }
const ALL = Object.keys(N), IDS = ALL.filter((k) => !ONLY.length || ONLY.includes(k));
let fails = 0, pass = 0, sink = null; const seenMsg = new Map();
const ok = (c, msg) => { if (c) { pass++; return true; } if (sink) { sink.push(msg); return false; } fails++; const k = msg.replace(/copy \d+/, 'copy *'), n = (seenMsg.get(k) || 0) + 1; seenMsg.set(k, n); if (n === 1 && seenMsg.size < 900) console.log('FAIL ' + msg.slice(0, 270)); return false; };
const norm = (s) => String(s || '').toLowerCase().trim();
const LESSONS = J(path.join(REPO, 'frontend', 'content', 'units', 'lists', 'da-literacy-2.json')).units.flatMap((u) => u.points.map((p) => ({ ...p, unit: u.id })));
const wordsIn = (s) => String(s).replace(/<[^>]*>/g, '').split(/[^A-Za-zÆØÅæøåéö'’-]+/).filter((w) => /[a-zæøå]/i.test(w));

/* ------------------------------------------------ the banks as question -> right answers, wrong answers */
const BANK = new Map(), put = (q, a, ws) => { const k = norm(q); if (!BANK.has(k)) BANK.set(k, { r: new Set(), w: new Set() }); BANK.get(k).r.add(norm(a)); ws.forEach((x) => BANK.get(k).w.add(norm(x))); };
const go = (x) => { if (Array.isArray(x)) { if (typeof x[0] === 'string' && typeof x[1] === 'string') put(x[0], x[1], x.slice(2).flat().filter((y) => typeof y === 'string')); x.forEach(go); } else if (x && typeof x === 'object') Object.values(x).forEach(go); };
[LA, BO, ST, SR, SN, LY, FA, EG, ME, HJ].forEach(go);
LY.VERS.forEach((F) => { put(F.sp[0], F.sp[1][0], F.sp[1].slice(1)); put(F.sp[2], F.sp[3], []); put(F.sp[4], F.sp[5], []); });
const SSET = new Map([['Der er _ i suppen.', 'hvidløg'], ['Jonas sparker til en _.', 'fodbold'], ['Lillebror leger med en rød _.', 'legebil'], ['Far spiser _ med rejer.', 'smørrebrød'], ['Vi har _ på pizzaen.', 'ananasringe'], ['Bland mel og æg i en stor _.', 'røreskål'], ['Hun lærer os at læse. Hun er vores _.', 'dansklærer']]);
const by = (l, k, r) => (q) => l.filter((x) => norm(k(x)) === norm(q)).map(r).flat(), set = (l) => new Set(l.flat(3).map(norm));
const flat = (o) => Object.values(o).flat();
/** every Danish word the pages of this class use, and those of 1. klasse: a wrong spelling in a choice must not be one of them */
const O1 = require(path.join(WG, 'data', 'literacy', 'da-lit-1-ord.js')).ORD || {}, LEX = (() => { const L = J(path.join(REPO, 'scripts', 'readers', 'lexicon.da.json')); return Object.keys(L.words || L); })(), WORD = new Set([...Object.keys(ORDS.TRIN), ...Object.keys(O1), ...LEX]);
/** the misspellings the pages print on purpose are no words */
const PR = (o) => (Array.isArray(o) ? o : Object.entries(o)), WRONG = set([PR(ST.DOBBEL).map((x) => x[1]), PR(ST.ENKEL).map((x) => x[1]), PR(ST.FEILDOBBEL).map((x) => x[1]), PR(ST.ULIKE).map((x) => x[1]), PR(ST.LIKE).map((x) => x[1]), PR(ST.MFEIL).map((x) => x[0]), PR(SR.JFEIL).map((x) => x[1]), PR(SR.JRETT).map((x) => x[0]), PR(SR.DVALG).map((x) => x[1]), PR(SR.UTEND).map((x) => x[1]), PR(SR.HVFEIL).map((x) => x[1]), PR(SR.GORD).map((x) => x[1]), PR(SR.GRETT).map((x) => x[0]), PR(SR.OFEIL).map((x) => x[1]), PR(SR.ORETT).map((x) => x[0]), PR(LY.SJCHFEJL).map((x) => x[0]), PR(ME.RIGTIG).map((x) => x.slice(1)), PR(ME.FEJL).map((x) => x[1])]); const REAL = new Set([...LEX, ...Object.keys(O1)]); for (const x of WRONG) if (!REAL.has(x)) WORD.delete(x);
const LANGE = set([ST.LANG, ST.LESLANG]), KORTE = set([ST.KORT, ST.LESKORT, 'top']);
/** long or short from the letters: one consonant and a vowel after it = long; two or more consonants = short; one last consonant = the list */
const laengde = (w) => { const x = norm(w); if (LANGE.has(x)) return 'lang'; if (KORTE.has(x)) return 'kort'; const m = /^[^aeiouyæøå]*[aeiouyæøå]([^aeiouyæøå]*)([aeiouyæøå]?)/.exec(x); return !m ? '' : m[1].length === 1 && m[2] || !m[1] ? 'lang' : 'kort'; };
const TWO = (w) => { const m = /[aeiouyæøå]([^aeiouyæøå]{2})/.exec(norm(w)); return m ? m[1] : (/[aeiouyæøå]([^aeiouyæøå])$/.exec(norm(w)) || [])[1]; };
const NAVNET = new Map(ST.NAVN.map(([w, c]) => [norm(w), c])), cap = (s) => s[0].toUpperCase() + s.slice(1), TEGNET = { '.': 'punktum', '?': 'spørgsmålstegn', '!': 'udråbstegn' };
const KB = ['qwertyuiopå', 'asdfghjklæø', 'zxcvbnm'], HAAND = (c) => (/[qwertasdfgzxcvb]/.test(c) ? 'venstre' : 'højre');
const KONJ = new Set(['at', 'en', 'et', 'den', 'det', 'de']), VER = (n) => BO.EVENTYR.flatMap((E) => E.ulikt.map((u) => u[n === 'a' ? 1 : 2]));
const GRAD = SN.GRAD.concat(SN.UREG), MERK = Object.entries(EG.MAERKE), KLAD = (F, i) => F.s.map((s) => s.map((p) => (Array.isArray(p) ? p[i] : p)).join(''));
const pairs = (l, i) => { const m = {}; for (const x of l) for (let k = i; k + 1 < x.length; k += 2) m[norm(x[k])] = x[k + 1]; return (q) => m[norm(q)]; };
const F1 = (x) => x.replace(/ /g, ''), strip = (s) => s.replace(/_/g, '').replace(/ ?\|\|? ?/g, ' ').trim();
const FORMER = new Map(Object.entries(HJ.FORM)), EN = new Map(HJ.NAVNEORD.concat(ME.FLERE, HJ.SER, [['bjerg', 'et']]).map((x) => [norm(x[0]), x[1]])); for (const [w, a] of Object.entries(SN.ORD)) EN.set(norm(w), a[0]);
const PL = new Map(HJ.NAVNEORD.concat(ME.FLERE).map((x) => [norm(x[0]), x[2]]));
/** kind -> the answers the gate finds for the argument (undefined = open answer, nothing to compare) */
const CALC = {
  del: (q) => LA.BUER.filter((F) => F.t === q).map((F) => F.del[0]).concat(SR.DELER.flatMap((F) => F.d.map((x, i) => [x, ['begyndelse', 'midte', 'slutning'][i]])).concat(EG.DEL).filter((x) => norm(x[0]) === norm(q)).map((x) => x[1])).concat(/^\d$/.test(q) ? [FA.DELNR ? FA.DELNR[q] : PAGEDEL(q)] : []), tror: by(LA.SPAA, (F) => F.t, (F) => F.tror[0]), bedst: by(LA.KORT, (F) => F.t, (F) => F.best[0]), tre: (a) => a,
  linje: (q) => LA.REPORTER.flatMap((F) => F.linja.concat(F.mellom)).filter((x) => norm(x[0]) === norm(q)).map((x) => [String(x[4]), String(x[5] || x[4])]).flat().concat(HJ.PASSER.flatMap((F) => F.ja.concat(F.nej)).filter((x) => norm(x[0]) === norm(q)).map((x) => String(x[1]))),
  hvorsvar: (q) => LA.REPORTER.flatMap((F) => F.linja.map((x) => [x[0], 'på linjen']).concat(F.mellom.map((x) => [x[0], 'mellem linjerne']))).filter((x) => norm(x[0]) === norm(q)).map((x) => x[1]),
  replik: by(BO.ROLLE, (r) => r.s, (r) => [r.h, r.h + 'en', r.h + 'n', r.h + 'et', r.h + r.h.slice(-1) + 'en'].concat(/e$/.test(r.h) ? [r.h + 'n'] : [])), hylde: by(BO.BOKER, (b) => b[0], (b) => b[2]),
  lengde: laengde, lkles: (w) => `${w}: ${laengde(w) === 'lang' ? 'streg' : 'prik'}`, skrives: (w) => w, skriv: (w) => w, diktat: (w) => w, staves: (w) => w, billede: (w) => w, ejskriv: (w) => w, avskrift: (w) => w, sett: (w) => w, tohull: (w) => w, linjenr: (w) => w, adr: (w) => w, nettord: (w) => w, kode: (w) => w, bedre: (w) => w, stavet: (w) => w, vokal: (w) => { const b = ME.VOKAL.concat(ME.SOM).find((x) => x[0] === norm(w)); return b ? [b[0], b[1]] : w; },
  tilbake: (w) => (SN.TALE.some((T) => T.k.some((k) => norm(k[0]) === norm(w))) ? w : 'not a good answer to the speaker'),
  bokst: (g) => (!/_/.test(g) ? [/^ch/.test(g) ? 'ch' : 'sj'] : [...WORD].filter((w) => { const [a, b] = norm(g).split('_'); return w.startsWith(a) && w.endsWith(b) && w.length > a.length + b.length && /^[a-zæøå]{1,3}$/.test(w.slice(a.length, w.length - b.length)); }).map((w) => { const [a, b] = norm(g).split('_'); return w.slice(a.length, w.length - b.length); })),
  par: (q) => { for (const [a, b, s, t] of ST.PAR) { if (norm(s) === norm(q)) return a; if (norm(t) === norm(q)) return b; } }, endelse: (q) => { for (const [a, b, s, t] of ST.M) { if (norm(s) === norm(q)) return a; if (norm(t) === norm(q)) return b; } },
  farge: (w) => { const x = norm(w), p = PAGE ? PAGEFARGE : ''; return `${w}: ${p === 'j' ? (/^hj/.test(x) ? 'hj' : 'j') : p === 'hv' ? (/^hv/.test(x) ? 'hv' : 'v') : p === 'd' ? (/[nlr]d/.test(x) ? 'd' : '-') : p === 'g' ? 'g' : TWO(x)}`; }, tegn: (q) => { const l = ST.TEGN.concat(ST.SAMTALE.flat()).filter((x) => norm(x[0]) === norm(q)).map((x) => x[1]); return l.concat(l.map((c) => TEGNET[c])); },
  bind: (q) => ST.BIND.filter((b) => norm(q) === norm(`${b[0]}, _ ${b[1]}.`)).map((b) => b[2]), bit: (q) => Object.entries(ST.BITER).filter(([, l]) => set([l]).has(norm(q))).map((x) => x[0]),
  slutt: by(SR.DELER, (F) => F.t, (F) => F.slutt[0]), figur: (q) => SR.FOLK.filter((x) => norm(x[0]) === norm(q)).map((x) => (x[1] === 'u' ? 'ser ud' : 'er')),
  plan: (q) => SR.PLAN.flatMap((P) => [['Hvem?', 'hvem'], ['Hvor?', 'hvor'], ['Problem', 'prob'], ['Løsning', 'los']].filter(([k]) => norm(q).startsWith(norm(k)) && norm(q).endsWith(norm(P.p))).map(([, k]) => P[k][0])),
  starte: (q) => SR.STARTORD.flatMap((S) => S.s).filter((x) => norm(x[1]) === norm(q)).map((x) => x[0]), mangler: (q) => { if (set([HJ.UDENGOER]).has(norm(q))) return ['hvad de gør', 'hvad hun gør', 'hvad han gør', 'hvad der sker']; if (set([HJ.UDENHVEM]).has(norm(q))) return ['hvem', 'hvem der gør det']; const b = BANK.get(norm(q)), s = SR.SJEKK.flatMap((F) => F.s).filter((x) => norm(x[0]) === norm(q)).map((x) => ({ stor: 'stort bogstav', dobbel: 'to ens bogstaver', tegn: 'punktum' }[x[2]])); return s.length ? s : b && [...b.r]; },
  gj: pairs(SR.JGJ, 0), hord: (w) => (set([SR.HORD]).has(norm(w)) ? 'ja' : 'nej'), dfam: (w) => SR.DFAM.filter((x) => norm(x[1]) === norm(w) || norm(x[0]) === norm(w)).flatMap((x) => (norm(x[1]) === norm(w) ? [x[0], x[1]] : [x[1]])), ig: (q) => SR.IG.filter((x) => norm(x[1]) === norm(q)).map((x) => x[0]), stum: (q) => { const l = SR.IG.filter((x) => norm(x[1]) === norm(q)).map((x) => x[0]); return l.length ? l : [...(BANK.get(norm(q)) || { r: [] }).r]; },
  ej: (w) => `${w}: ${EIEND(w)}`, ejg: (w) => EIEND(w), husk: (q) => SR.HUSK.filter((x) => norm(x[2]) === norm(q)).map((x) => x[0]), nytt: (q) => { const F = SN.NYTT.find((x) => norm(q.slice(1)) === norm(x.t)); return F && F.sv[+q[0]][0]; },
  kort: (q) => SN.DYR.flatMap((A) => A.s).filter((x) => norm(x[0]) === norm(q)).map((x) => [['ser ud'], ['bor', 'lever'], ['spiser'], ['kan']][x[1]]).flat(), tone: (q) => SN.TONER.filter((x) => norm(x[0]) === norm(q)).map((x) => (x[1] ? 'ked af det' : 'glad')),
  art: (w) => EN.get(norm(w)), bform: (w) => BFORM(w), ubest: (w) => `${(SN.ORD[w] || [])[0]} ${w}`, best: (w) => cap(String((SN.ORD[w] || [])[1])), bgrad: (q) => { const [w, k] = q.split(':'); return GRAD.filter((g) => g[0] === w).map((g) => g[+k]); }, grad: (q) => GRADQ(q),
  sbet: (w) => SN.SAERSKR.flatMap((x) => [[x[0], x[2]], [x[1], x[3]]]).filter((x) => norm(x[0]) === norm(w)).map((x) => x[1]),
  ref: by(LY.KLANG, (F) => F.t, (F) => F.ref), sisteord: (l) => wordsIn(l).pop(), dial: (q) => LY.DIALEKT.filter((x) => norm(x[1]) === norm(q)).map((x) => x[3]), dialord: (q) => LY.DIALEKT.filter((x) => norm(x[1]) === norm(q)).map((x) => x[2]), dialskriv: (q) => LY.DIALEKT.filter((x) => norm(x[2] + x[0]) === norm(q)).map((x) => x[3]), dialsetn: (q) => LY.DIALEKT.filter((x) => norm(x[1]) === norm(q)).map((x) => x[5]),
  tvilling: (w) => LY.TVILLING.flatMap((x) => [[x[0], x[1]], [x[1], x[0]]]).filter((x) => norm(x[0]) === norm(w)).map((x) => x[1]), side: (k) => { const l = FA.BOK.filter((b) => norm(b.k) === norm(k)).map((b) => String(b.s)); return l.length ? l : FA.SLAA.flat().filter((x) => norm(x[0]) === norm(k)).map((x) => String(x[1])); }, register: (w) => FA.REG.filter((x) => norm(x[0]) === norm(w)).map((x) => String(x[1])),
  trykk: (q) => FA.NETT.map((x) => x.f).concat([...(BANK.get(norm(q)) || { r: [] }).r]), avsnitt: (s) => FA.DYR.flatMap((A) => A.a).filter((a) => a[1].concat(a[2]).some((x) => norm(x) === norm(s))).map((a) => a[0]), steg: (q) => (/^[a-z]+\d$/.test(q) ? String(+q.slice(-1) + 1) : FA.GJOR.map((G) => G.st.findIndex((x) => norm(x) === norm(q)) + 1).filter(Boolean).map(String)), inv: (q) => { const l = FA.INVIT.map((I) => I.a[/^hvad/i.test(q) ? 0 : /^hvem/i.test(q) ? 1 : /^hvornår/i.test(q) ? 2 : /^hvor/i.test(q) ? 3 : 4]); return l; },
  konv: (i) => String(+i + 1), overskrift: by(FA.PLAKAT, (P) => P.w, (P) => P.o), bok: (q) => FA.FORF.map((F) => (/^for/i.test(q) ? F.a : /^ill/i.test(q) ? F.i : F.t)), jobb: (q) => FA.JOBB.filter((x) => norm(x[0]) === norm(q)).map((x) => (x[1] ? 'illustratoren' : 'forfatteren')),
  maerke: null, fra: (q) => EG.HVOR.filter((x) => norm(x[0]) === norm(q)).map((x) => (x[1] ? 'et eventyr' : 'en fagbog')), foerste: by(EG.EVENTYR, (F) => F.t, (F) => F.l[0]), antal: (q) => String(wordsIn(q.slice(2)).filter((x) => norm(x)[0] === q[0]).length),
  vigtigt: (q) => EG.LANG.flatMap((x) => x[1]).filter((x) => norm(x[0]) === norm(q)).map((x) => (x[1] ? 'ja' : 'nej')), tomme: (a) => PERM(a), hoejre: (k) => { const r = KB.find((x) => x.includes(norm(k))); return r[r.indexOf(norm(k)) + 1]; }, haand: (w) => { const s = new Set([...norm(w)].map(HAAND)); return s.size === 1 ? [...s][0] + ' hånd' : 'both hands'; }, tast: (w) => (w === 'store' ? 'skift' : undefined),
  lyd: (q) => EG.LYD.flatMap((F) => F.f).filter((x) => norm(x[1]) === norm(q)).map((x) => x[2]), sans: (q) => EG.SANS.filter((x) => norm(x[0]) === norm(q)).map((x) => 'jeg ' + x[1]), styrke: (q) => { const L = ME.TEGNTEKST.flatMap((F) => F.l).filter((x) => norm(strip(x[1])).replace(/ +/g, ' ') === norm(q)); return L.length ? L.map((x) => (x[0] === 'h' ? 'højt' : 'stille')) : undefined; },
  maade: null, passer: (q) => ME.NORSK.concat(LY.SVENSK).flatMap((F) => F.ja || []).filter((x) => norm(x[0]) === norm(q)).map((x) => (x[1] ? 'ja' : 'nej')), rim: (w) => LY.KLANG.concat(LY.VERS).flatMap((F) => F.rim).concat((LY.RIM || []), []).filter((x) => x.map(norm).includes(norm(w))).map((x) => x.find((y) => norm(y) !== norm(w))).concat(RIMP(w)),
  flertal: (w) => [PL.get(norm(w)), 'to ' + PL.get(norm(w))], nuat: (q) => ME.NUAT.filter((x) => norm(x[1]) === norm(q)).map((x) => (x[3] ? NUT(x[2]) : x[2])), nutid: (q) => ME.NUTID.filter((x) => norm(x[0]) === norm(q)).map((x) => x[2]), dag: (q) => ME.DAG.flatMap((D) => D[1]).filter((x) => norm(x[0]) === norm(q)).map((x) => (x[2] ? NUT(x[1]) : x[1])),
  hel: (q) => (set([HJ.HEL]).has(norm(q)) ? 'ja' : 'nej'), taenk: (t) => { const F = HJ.LAES.find((x) => x.t === t); return F && F.c[1]; }, rf: (q) => HJ.PASSER.flatMap((F) => F.ja.map((x) => [x[0], 'rigtigt']).concat(F.nej.map((x) => [x[0], 'forkert']))).filter((x) => norm(x[0]) === norm(q)).map((x) => x[1]),
  rfi: (q) => HJ.PASSER.flatMap((F) => F.ja.map((x) => [x[0], 'rigtigt']).concat(F.nej.map((x) => [x[0], 'forkert']), F.ikke.map((x) => [x, 'står der ikke']))).filter((x) => norm(x[0]) === norm(q)).map((x) => x[1]), ental: (w) => { const e = [...PL].find(([, p]) => p === norm(w)), x = e ? e[0] : norm(w); return [`${EN.get(x)} ${x}`, EN.get(x)]; }, form: (q) => { const [a, w] = q.split(' '); return [...FORMER.values()].map((f) => f[a === 'et' ? 1 : 0]).concat(`${a} ${w}`); },
  enet: (q) => HJ.ENET.filter((x) => norm(x[0].replace('_', '___')) === norm(q)).map((x) => x[1]), boej: (q) => HJ.SKRIV.concat(HJ.FLERTAL).filter((x) => norm(x[0]) === norm(q)).map((x) => FORMER.get(x[1])[x[2]]), stor: (w) => (EN.get(norm(w)) === 'et' ? `et stort ${w}` : `en stor ${w}`),
};
CALC.skriv = (q) => (/_/.test(q) ? HJ.SKRIV.concat(HJ.FLERTAL).filter((x) => norm(x[0]) === norm(q)).map((x) => FORMER.get(x[1])[x[2]]) : q);
const EIEND = (w) => { const x = norm(w); if (/^(jeg|regn\w*|steg\w*|leg\w*|tegn\w*|neglene?|negl|vej\w*egl)$/.test(x)) return /^vej/.test(x) ? 'ej' : 'eg'; const m = /(ej|aj|eg|ig|øj|øg)/.exec(x); return m && m[1]; };
/** the rhymes of the pages with v and g: read by a person, 28 December 2026 */
const RIMP = (w) => { const L = [['høj', 'støj'], ['sjov', 'tov'], ['løg', 'røg'], ['havn', 'navn'], ['skov', 'sov'], ['bog', 'krog'], ['skov', 'plov'], ['øje', 'høje']]; return L.filter((x) => x.includes(norm(w))).map((x) => x.find((y) => y !== norm(w))); };
const PERM = (a) => { const l = [...a], out = []; const go = (p, r) => (r.length ? r.forEach((x, i) => go([...p, x], r.filter((_, j) => j !== i))) : out.push(p.join(', '))); go([], l); return out; };
const PAGEDEL = (q) => null;
/** the two words differ in at most three letters */
const near = (a, b) => { const x = norm(a), y = norm(b), d = Array.from({ length: x.length + 1 }, (_, i) => [i]); for (let j = 1; j <= y.length; j++) d[0][j] = j; for (let i = 1; i <= x.length; i++) for (let j = 1; j <= y.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (x[i - 1] === y[j - 1] ? 0 : 1)); return d[x.length][y.length] <= 3; };
/** the word with its ending: double the last consonant after a short vowel */
const BFORM = (w) => { const x = norm(w), a = EN.get(x) || 'en'; return SN.ORD[x] ? SN.ORD[x][1] : /e$/.test(x) ? x + a.slice(1) : x + (KORTE.has(x) ? x.slice(-1) : '') + a; };
const NUT = (inf) => ({ er: 'er' }[inf] || (/[aeiouyæøå]$/.test(inf) && !/e$/.test(inf) ? inf + 'r' : inf + 'r'));
const PLQ = (w) => ME.FLERE.filter((x) => norm(x[0]) === norm(w)).map((x) => x[2]);
/** which form a sentence with a gap asks for: … end = the middle form, … af alle = the last */
const GRADQ = (q) => { const b = BANK.get(norm(q)); return b ? [...b.r] : / af alle/.test(q) ? ['højest', 'længst', 'størst'] : / er _ end /.test(q) ? ['lavere', 'kortere', 'mindre'] : []; };
/** kinds that are open or belong to the whole page: checked below by a rule of their own, or shown to the teacher as an example */
const OPEN = new Set(['buer', 'ledd', 'pauser', 'tydelig', 'pen', 'hjaelpeord', 'ombe', 'omskriv', 'utvid', 'dset3']);
const SPELL = new Set(['skrives', 'staves', 'rett', 'stavet']), GODE = new Set('julekugle jordklode julemand jaguar ventilator citron ubåd'.split(' '));
const setOf = { stemme: () => set([['lys', 'mørk'], ['høj', 'lav'], ['hurtig', 'langsom'], 'højt', 'stille', 'lavt', 'hviskende']), skilt: () => set([SN.SKILT.map((x) => x[1]), SN.SKILT3.map((x) => x[1])]), setn: () => set([ME.PENSETN, SR.SETN.map((l) => l.map((x) => x[0])), SR.SETN.map((l) => l.map((x) => x[0]))]), diktats: () => set([ST.DIKTAT.map((D) => D.setn)]), og: () => set([ST.OG.map(([a, b]) => `${a}, og ${b}.`)]), };
function calc(c, key, $e, w, $) {
  if (/^svar:/.test(c)) key = String(key).replace(' (egne ord)', '');
  const j = c.indexOf(':'), k = j < 0 ? c : c.slice(0, j), a = j < 0 ? '' : c.slice(j + 1), is = (l, what = 'the gate finds') => { const L = [].concat(l === undefined || l === null ? [] : l).map(norm); ok(L.length > 0, `${w}: ${c}: ${what} nothing`); ok(!L.length || L.includes(norm(key)), `${w}: ${c}: key ${String(key).slice(0, 60)}, ${what} ${[...new Set(L)].slice(0, 4).join(' / ').slice(0, 90)}`); };
  const names = $e.find('[data-c3-opt]').map((i, x) => $(x).attr('data-c3-opt')).get();
  if (SPELL.has(k)) { ok(WORD.has(norm(key)) || GODE.has(norm(key)) || wordsIn(key).every((x) => ORDS.trin(x) < 99), `${w}: ${c}: «${key}» is not in the word list`); if (!$e.find('img').length && !$e.parent().find('img').length && $('img').length < 3) names.filter((x) => norm(x) !== norm(key)).forEach((x) => ok(!WORD.has(norm(x)), `${w}: ${c}: the wrong spelling «${x}» is a word`)); }
  if (k === 'bokst') names.filter((x) => norm(x) !== norm(key)).forEach((x) => ok(!WORD.has(norm(a.replace(/_+/, x))), `${w}: ${c}: ${x} gives a word too: ${a.replace(/_+/, x)}`));
  if (k === 'rett') { const l = norm(a) === norm(key) ? [] : [...(BANK.get(norm(a)) || { r: [] }).r]; if (l.length && !l.includes(norm(key))) ok(false, `${w}: ${c}: key ${key}, the bank says ${l.join(' / ')}`); ok(WORD.has(norm(key)) || l.length > 0 || wordsIn(key).length > 1, `${w}: ${c}: «${key}» is no word of the list`); return; }
  if (k === 'forklar') { key.split(' · ').forEach((x) => { const m = /^([^:]+): »(.+)«$/.exec(x); ok(m && LA.ORD.some((F) => F.ord.some((o) => o[0] === m[1]) && F.l.join(' ').includes(m[2].replace(/[.]$/, ''))), `${w}: forklar: «${x}» does not stand in the text`); }); return; }
  if (k === 'malord') { ok(LA.MAL.some((F) => key.split(', ').every((x) => F.ord.includes(x) && norm(F.l.join(' ')).includes(norm(x)))), `${w}: malord: ${key}`); return; }
  if (k === 'udgave') { const v = VER('a').some((x) => norm(x) === norm(a)) ? 'a' : VER('b').some((x) => norm(x) === norm(a)) ? 'b' : ''; ok(!!v, `${w}: ${c}: a sentence of neither tale`); (PAGEK.udgave = PAGEK.udgave || []).push([v, key]); return; }
  if (k === 'forskel') { const q = wordsIn(key).pop(); void q; ok(set(BO.EVENTYR.map((E) => E.ulikt.map((u) => [u[3], u[4]]))).has(norm(key)), `${w}: forskel: ${key} stands in neither tale`); return; }
  if (k === 'ens') { names.forEach((s, i) => ok((key[i] === '1') === BO.EVENTYR.some((E) => set([E.ens]).has(norm(s))), `${w}: ens: «${s}» is marked ${key[i]}`)); return; }
  if (k === 'stemme') { if (a) is([...(BANK.get(norm(a)) || { r: [] }).r]); else ok(setOf.stemme().has(norm(key)), `${w}: stemme: ${key}`); return; }
  if (setOf[k]) { ok(setOf[k]().has(norm(key)), `${w}: ${k}: «${key}» is not in the bank`); return; }
  if (k === 'alfabet') { (PAGEK.alfabet = PAGEK.alfabet || []).push([a, key]); return; }
  if (k === 'ikkelik') { const l = a.split('-').map(laengde); ok(new Set(l).size === 1 && laengde(key) !== l[0], `${w}: ${c}: ${key} does not stand out: ${l.join(' ')} / ${laengde(key)}`); return; }
  if (k === 'lytt') { ok(names.every((x) => WORD.has(norm(x))) && EXT.toLowerCase().split(/[^a-zæøå]+/).filter((x) => names.map(norm).includes(x) && x !== norm(key)).length < EXT.toLowerCase().split(/[^a-zæøå]+/).filter((x) => x === norm(key)).length, `${w}: lytt: ${key} is not the word the teacher reads`); return; }
  if (k === 'rim') (PAGEK.rim = PAGEK.rim || []).push([a, key]);
  if (k === 'konspar') { const [x, y] = key.split(': '); ok(TWO(x) === y && WORD.has(norm(x)), `${w}: konspar: ${key}`); return; }
  if (k === 'embytt') { ok(ST.M.some((x) => [norm(x[0]), norm(x[1])].includes(norm(key))), `${w}: embytt: ${key}`); return; }
  if (k === 'tegnsetn') { ok(ST.SAMTALE.some((S) => S.map((x) => x[0] + x[1]).join(' ').includes(key)), `${w}: tegnsetn: ${key}`); return; }
  if (k === 'navn') { names.forEach((x, i) => ok(NAVNET.get(norm(x)) === (key[i] === '1'), `${w}: navn: ${x} is marked ${key[i]}`)); return; }
  if (k === 'storord' || k === 'storliten') { const t = NAVNET.get(norm(key)); ok(t !== undefined && (t ? /^[A-ZÆØÅ]/.test(key) : !/^[A-ZÆØÅ]/.test(key)), `${w}: ${k}: ${key}`); return; }
  if (k === 'storset') { const S = ST.STOR.find((s) => norm(wordsIn(s[0]).join(' ')) === norm(names.map((x) => x.replace(/[.,?!]/g, '')).join(' '))); ok(!!S, `${w}: storset: no such sentence: ${names.join(' ')}`); if (S) names.forEach((x, i) => ok((key[i] === '1') === (norm(x) === 'i' ? i === 0 : set([S[1]]).has(norm(x.replace(/[.,?!]/g, '')))), `${w}: storset: ${x} is marked ${key[i]}`)); return; }
  if (k === 'storsetn') { const S = ST.STOR.find((s) => norm(s[0]) === norm(key)); ok(!!S && wordsIn(key).every((x, i) => /^[A-ZÆØÅ]/.test(x) === (norm(x) === 'i' ? i === 0 : S[1].includes(cap(norm(x))))), `${w}: storsetn: ${key}`); return; }
  if (k === 'binds') { ok(ST.BIND.some((b) => key === `${b[0]}, ${b[2]} ${b[1]}.`) || ST.OG.some(([x, y]) => key === `${x}, og ${y}.`) || BINDS(key), `${w}: binds: ${key}`); return; }
  if (k === 'utvid') { ok(ST.UTVID.some((U) => key.startsWith(U.s.replace('.', '')) && key.includes(U.hvor) && key.includes(U.naar)), `${w}: utvid: ${key}`); return; }
  if (k === 'plass2') { ok(ST.UTVID.some((U) => U.v === key), `${w}: plass2: ${key}`); return; }
  if (k === 'flytt') { ok(ST.UTVID.some((U) => { const l = [U.naar, U.hvor, U.hvordan].map((x) => cap(x)); return l.some((x) => key.startsWith(`${x} ${U.v} `)); }), `${w}: flytt: the verb does not follow: ${key}`); return; }
  if (k === 'rettsetn' || k === 'rettekst') { const l = SR.SJEKK.map((F) => F.s.map((x) => x[1] || x[0])); ok(l.some((s) => (k === 'rettekst' ? s.join(' ') === key : s.includes(key))), `${w}: ${k}: ${key}`); return; }
  if (k === 'gjemt') { ok(key.split(' ').every((x) => SR.HUSK.some((h) => norm(h[0]) === norm(x))), `${w}: gjemt: ${key}`); return; }
  if (k === 'abc') { ok(/^[ABC]$/.test(key), `${w}: abc: ${key}`); (PAGEK.abc = PAGEK.abc || []).push([a, key]); return; }
  if (k === 'sset') { is(SSET.get(a)); return; }
  if (k === 'ganger') { const F = LY.KLANG.find((x) => x.t === a), t = (PAGE('[data-no-stage]').text().split(F.ref).length - 1); ok(t - 1 === Number(key), `${w}: ${c}: ${key}, the poem has it ${t - 1} times`); return; }
  if (k === 'reflinje') { is([3, 6, 9][+a.slice(-1)] + ''); return; }
  if (k === 'antall') { ok(/^[2-4]$/.test(key), `${w}: ${c}: ${key}`); return; }
  if (k === 'nettdel' || k === 'plakat' || k === 'stegnr') { (PAGEK[k] = PAGEK[k] || []).push([a, key]); if (k === 'stegnr') { const t = PAGE('[data-no-stage]').text(), G = FA.GJOR.find((x) => x.id === a), l = G.st.map((x, i) => [i + 1, t.includes(x)]).filter((x) => !x[1]); is(l.map((x) => String(x[0]))); return; } if (k === 'nettdel') { const t = PAGE('[data-no-stage]').text(), S = FA.NETT.find((x) => t.includes(x.l[0])), what = S && { overskrift: S.o, link: S.k[1], billedtekst: S.bt, film: S.f, søgefelt: 'Søg' }[a]; is([1, 2, 3, 4, 5].map(String).filter((n) => what && t.includes(n + what))); return; } ok(/^[1-3]$/.test(key), `${w}: ${c}: ${key}`); return; }
  if (k === 'invmangler') { const t = PAGE('[data-no-stage]').text(), I = FA.INVIT.find((x) => x.hva === a); const missing = { hvornår: !/kl\./.test(t), hvor: !new RegExp(I.a[3].split(' ').pop()).test(t), 'svar senest': !/[Ss]var senest \p{L}/u.test(t) }; ok(missing[key], `${w}: ${c}: ${key} stands on the page`); return; }
  if (k === 'maerke') { const pt = PAGE('[data-no-stage]').text(), E = EG.EVENTYR.find((x) => x.l.filter((l) => pt.includes(l)).length > 2 || pt.includes(x.t)); const m = MERK.find(([, x]) => norm([].concat(x)[1]) === norm(a) || norm([].concat(x)[0]) === norm(a) || norm(x) === norm(a)); if (E && EG.EVENTYR.some((x) => x.t === a)) { const q = E.j.map((m) => norm(EG.MAERKE[m]).replace(/\.$/, '')).join('; '); is(q); return; } ok(!!E && !!m && (E.j.includes(m[0]) || E.n.includes(m[0])), `${w}: ${c}: no such mark of the tale`); if (E && m) ok((key === 'ja') === E.j.includes(m[0]), `${w}: ${c}: key ${key}, the gate finds ${E.j.includes(m[0]) ? 'ja' : 'nej'}`); return; }
  if (k === 'eventyr') { const t = PAGE('[data-no-stage]').text(), P = EG.PAR.find((x) => x[0] === a); is(t.indexOf(P[1].slice(0, 25)) < t.indexOf(P[2].slice(0, 25)) ? 'A' : 'B'); return; }
  if (k === 'ret' && HJ.FEJL.some((x) => x[0] === a)) { is(HJ.FEJL.filter((x) => x[0] === a).map((x) => x[2])); return; }
  if (k === 'ret' && ME.FLERFEJL.some((x) => x[1] === a)) { is(ME.FLERFEJL.filter((x) => x[1] === a).map((x) => x[2])); return; }
  if (k === 'ret' && WRONG.has(norm(a))) { ok(WORD.has(norm(key)) && !WORD.has(norm(a)) && near(a, key), `${w}: ${c}: key ${key} is not the word that is misspelled`); return; }
  if (k === 'ret' && !['stå på linjen', 'samme størrelse', 'større mellemrum'].includes(key)) { ok(ME.KLADDE.flatMap((F) => F.s.flat()).filter(Array.isArray).some((p) => p[0] === a && p[1] === key) || ME.FEJL.some((x) => x[1] === a && x[2] === key) || ME.RIGTIG.some((x) => x[0] === key && x.slice(1).includes(a)), `${w}: ${c}: ${key}`); return; }
  if (k === 'ret') { ok(['stå på linjen', 'samme størrelse', 'større mellemrum'].includes(key), `${w}: ${c}: ${key}`); return; }
  if (k === 'med') { ok((key === 'nej') === /streg over|kladden|pletter/.test(a), `${w}: ${c}: ${key}, the gate finds the other`); return; }
  if (k === 'renskrift') { const F = ME.KLADDE.find((x) => x.t === a); ok(!!F && F.t === key.split(' / ')[0] && KLAD(F, 1).join(' ') === key.split(' / ').slice(1).join(' '), `${w}: ${c}: ${key}`); return; }
  if (k === 'fire') { const F = ME.KLADDE.find((x) => x.t === a); ok(!!F && key.startsWith('stort bogstav først, punktum til sidst, ') && key.split(', ').slice(2).every((x) => F.s.flat().some((p) => Array.isArray(p) && p[1] === x)) && key.split(', ').length === 4, `${w}: ${c}: ${key}`); return; }
  if (k === 'maade') { const i = ME.MAAL.findIndex((m) => m.slice(1).some((x) => norm(x) === norm(a))); ok(i >= 0, `${w}: ${c}: a sentence of no goal`); (PAGEK.maade = PAGEK.maade || []).push([i, key]); const t = PAGE('[data-no-stage]').text(), l = ME.MAAL.map((q, j) => [j, Math.max(t.indexOf(q[0]), t.indexOf(cap(q[0])))]).filter((x) => x[1] >= 0).sort((p, q) => p[1] - q[1]); if (i >= 0) is(String(l.findIndex((x) => x[0] === i) + 1)); return; }
  if (k === 'rer') { ok(key.split(', ').every((x) => ME.NUTID.some((n) => n[2] === x) && /rer$/.test(x)) && key.split(', ').length === 2, `${w}: rer: ${key}`); return; }
  if (k === 'halv') { const L = HJ.HALV.concat(HJ.NAAR).flat().filter((x) => norm(x[1]) === norm(a)); ok(L.length > 0, `${w}: ${c}: half of no sentence`); (PAGEK.halv = PAGEK.halv || []).push([a, key]); return; }
  if (OPEN.has(k)) return;
  if (k === 'form') { const [x, n] = a.split(' '), f = FORMER.get(key) || [...FORMER.values()].find((y) => y.includes(key)); ok(!!f && EN.get(norm(n)) === x && f[x === 'et' ? 1 : 0] === key, `${w}: ${c}: key ${key}, the gate finds another form`); return; }
  if (k === 'replik' && EG.REPLIK.some((x) => x.map(norm).includes(norm(key)))) { is(EG.REPLIK.filter((x) => x.map(norm).includes(norm(a))).map((x) => x[0])); return; }
  if (k === 'mangler' && FA.GJOR.some((G) => G.id === a)) { ok(FA.GJOR.find((G) => G.id === a).st.includes(key), `${w}: ${c}: ${key}`); return; }
  if (k === 'del' && /^\d$/.test(a)) { ok(['overskrift', 'billedtekst', 'sidetal', 'billede'].includes(key), `${w}: ${c}: ${key}`); return; }
  if (k === 'antal' && /^\d:/.test(a)) { const [n, x] = a.split(':'); is(`${['', 'en', 'to', 'tre', 'fire', 'fem'][n]} ${PL.get(norm(x))}`); return; }
  if (k === 'tegn' && ME.MAAL.some((m) => m.slice(1).includes(a))) { const m = ME.MAAL.find((q) => q.slice(1).includes(a)); const t = PAGE('[data-no-stage]').text(), l = ME.MAAL.map((q) => [q[0], Math.max(t.indexOf(q[0]), t.indexOf(cap(q[0])))]).filter((x) => x[1] >= 0).sort((p, q) => p[1] - q[1]); is(String(l.findIndex((x) => x[0] === m[0]) + 1)); return; }
  if (CALC[k]) { const v = CALC[k](a); if (k === 'bokst') { const l = [].concat(v); ok(l.map(norm).includes(norm(key)) || ST.DIKTAT.length && GODE.has(norm(a.replace(/_+/, key))), `${w}: ${c}: ${key} gives no word`); return; } if (v === undefined && !BANK.get(norm(a))) { ok(['tast', 'styrke'].includes(k), `${w}: ${c}: the gate finds nothing`); return; } is(v === undefined || [].concat(v).length === 0 ? [...(BANK.get(norm(a)) || { r: [] }).r] : v); return; }
  if (k === 'mangler' && FA.GJOR.some((G) => G.id === a)) { ok(FA.GJOR.find((G) => G.id === a).st.includes(key), `${w}: ${c}: ${key}`); return; }
  if (k === 'replik') { is(EG.REPLIK.filter((x) => norm(x[1]) === norm(a) || norm(x[0]) === norm(a)).map((x) => x[0])); return; }
  if (k === 'spm' && /^Hvad synes \p{L}+ om bogen/u.test(a)) { const D = BO.DAGBOK.find((x) => a.includes(x.n)); ok(!!D && ({ 0: /kan lide den|kunne lide|god|elsker|sjov|bedste/, 90: /midt imellem/, 180: /ikke lide/ }[D.k]).test(key), `${w}: ${c}: ${key} does not go with the face ${D && D.k}`); return; } if (k === 'spm' && /side/.test(a) && PAGE('[data-no-stage]').text().includes('3.') + 1) { const D = BO.DAGBOK.find((x) => PAGE('[data-no-stage]').text().includes(x.b)); if (D) { is(String(/begynder|start/i.test(a) ? D.f : D.t)); return; } }
  if (k === 'brev') { const F = FA.BREV.find((x) => PAGE('[data-no-stage]').text().includes(x.l[0])); if (/^Hvem/.test(a)) { is(F && F.navn[/skrevet/.test(a) ? 0 : 1]); return; } }
  const b = BANK.get(norm(a)) || BANK.get(norm(a.replace(/___/g, '_'))); ok(!!b, `${w}: ${c}: the question is in no bank`); if (b) { ok(b.r.has(norm(key)), `${w}: ${c}: key ${String(key).slice(0, 50)}, the bank says ${[...b.r].join(' / ').slice(0, 80)}`); if (b.r.size === 1) names.forEach((x) => ok(norm(x) === norm(key) || !b.r.has(norm(x)), `${w}: ${c}: «${x}» is right too`)); }
}
const BINDS = (key) => (ST.SLUTT || []).some(([a, j]) => key.startsWith(a) && key.includes(` ${j} `));
let EXT = '', PAGE = null, PAGEK = {}, PAGEFARGE = '';
/** what only the whole page can say: names in the order of the alphabet, one teller per tale, one number per part */
function whole(w, $) {
  const K = PAGEK, last = (n) => norm(n).split(' ').pop();
  /* rhymes are heard: øj = øg and ov = og, so two such pairs on one page give every word two answers */
  if (K.rim) { const lyd = (x) => norm(x).replace(/ø[jg]e?$/, 'Q').replace(/[ao]?o[vg]$/, 'W').slice(-3).replace(/^.*([QW])$/, '$1'), l = K.rim.map((x) => lyd(x[1])); ok(new Set(l).size === l.length, `${w}: rhymes that sound alike: ${K.rim.map((x) => x.join('/')).join(' ')}`); }
  if (K.alfabet) { const s = K.alfabet.map((x) => last(x[0])).sort((a, b) => a.localeCompare(b, 'da')); K.alfabet.forEach(([n, k]) => ok(String(s.indexOf(last(n)) + 1) === k, `${w}: alfabet: ${n} is number ${s.indexOf(last(n)) + 1}, not ${k}`)); }
  if (K.udgave) { const m = {}; K.udgave.forEach(([v, k]) => { ok(!m[v] || m[v] === k, `${w}: udgave: one tale has two tellers`); m[v] = k; }); ok(m.a !== m.b, `${w}: udgave: both tales have one teller`); }
  for (const k of ['nettdel', 'plakat', 'halv', 'maade', 'abc']) if (K[k] && k !== 'maade') ok(new Set(K[k].map((x) => x[1])).size === K[k].length, `${w}: ${k}: a number is given twice: ${K[k].map((x) => x[1]).join(' ')}`);
  if (K.maade) { const m = {}; K.maade.forEach(([i, k]) => { ok(!m[k] || m[k] === i + 1, `${w}: maade: goal ${k} twice`); m[k] = i + 1; }); }
  if (K.halv) { const L = HJ.HALV.concat(HJ.NAAR), S = $('[data-no-stage]').text(); K.halv.forEach(([b, k]) => { const s = L.find((l) => l.some((x) => norm(x[1]) === norm(b) && S.includes(x[0]))); if (!ok(!!s, `${w}: halv: «${b}»: no first half`)) return; const firsts = s.map((x) => [x[0], S.indexOf(x[0])]).filter((x) => x[1] >= 0).sort((p, q) => p[1] - q[1]).map((x) => x[0]), f = s.find((x) => norm(x[1]) === norm(b))[0]; ok(firsts.indexOf(f) + 1 === Number(k), `${w}: halv: «${b}» goes with ${firsts.indexOf(f) + 1}, not ${k}`); }); }
}

/* ------------------------------------------------ what the review of 2. klasse found, page by page */
/** dialect words with a source in SOURCES.md */
const DIAL = new Set(['bette', 'a', 'æ', 'æ hund', 'æ bord', 'katti', 'hunni', 'horra', 'pibel', 'jâ']);
/** a letter nobody hears: h before v and j, d after n, l and r, and the words below */
const STUMT = (x) => (/^h[vj]/.test(x) ? 'h' : (/[nlr]d/.test(x) && x !== 'færdig') || x === 'rødt' ? 'd' : /^(dag|uglen)$|(?<!^[mds])ig$/.test(x) ? 'g' : '');
function review(id, lv, v, $, w, txt, exT, raw) {
  ok(!/Find rækken/.test(exT) || /data-no-sign/.test(raw), `${w}: signs in the key, none on the page`);
  ok(!/body.?parts\/heart|breakfast\/pancake/.test(raw), `${w}: a picture a Danish child does not know: ${(/body.?parts\/heart|breakfast\/pancake/.exec(raw) || [])[0]}`);
  $('[data-c3-opt]').each((i, e) => ok(!/^(?:midt på|ved siden af|i nærheden af)$/.test(norm($(e).attr('data-c3-opt'))), `${w}: an option that is a fragment: ${$(e).attr('data-c3-opt')}`));
  if (id === 'G2-722') ok(!/(?<!\p{L})h?job(?!\p{L})/iu.test(txt + exT + $('[data-no-write]').map((i, e) => $(e).attr('data-no-write')).get().join(' ')), `${w}: job is said djob`);
  if (id === 'G2-706' && lv === 3) { const q = $('[data-no-calc^="par:"]').map((i, e) => $(e).attr('data-c3-key')).get(), m = /Vælg mellem: ([^.]*)/.exec(txt) || ['', '']; ok(q.length === 4 && q.every((x) => m[1].split(/[\s,]+/).includes(x)), `${w}: the words to choose from are not printed`); }
  if (id === 'G1-702' && lv === 2) { const R = $('[data-no-calc^="rim:"]').map((i, e) => [$(e).attr('data-no-calc').slice(4), $(e).attr('data-c3-key')]).get(); $('[data-no-calc^="glid:"]').each((i, e) => { const g = $(e).attr('data-no-calc').slice(5); ok(!R.some((x) => g.startsWith(x)), `${w}: task 2 prints the answer ${g}`); }); }
  if (id === 'G2-180' && lv === 1) for (const [t] of SR.SETN[(v - 1) % 5].slice(0, 4)) for (const x of wordsIn(t)) { const s = STUMT(norm(x)); if (s) ok(exT.includes(`${x} (${s})`), `${w}: the silent ${s} of ${x} is not in the key`); }
  if (id === 'G2-729' && lv === 1) $('[data-no-calc^="tale:"]').each((i, e) => { const a = $(e).attr('data-no-calc').slice(5), t = $(e).parent().find('[data-no-sagt]').text(); ok(wordsIn(t).length > 2 && norm(t).includes(a), `${w}: »${a}« is not said in a sentence`); });
  if (id === 'G2-675') $('[data-no-calc^="sisteord:"]').each((i, e) => { const t = $(e).closest('.l2-card').find('.no-t').first().text(), k = $(e).attr('data-c3-key'); ok(/__/.test(t) && !norm(t).split(/[^\p{L}’]+/u).includes(norm(k)), `${w}: no gap for ${k}: ${t}`); });
  if (id === 'G2-663' && lv === 2) ok(!/^(?:1 2 3 4|4 3 2 1)$/.test($('[data-no-calc^="alfabet:"]').map((i, e) => $(e).attr('data-c3-key')).get().join(' ')), `${w}: the books stand in order already`);
  if (id === 'G2-872' && lv === 3) ok(!/(?<!\p{L})(?:hund|and) \+/u.test(txt), `${w}: the e between the words is not shown`);
  if (id === 'G2-013') $('[data-c3-key="jeg hører"]').each((i, e) => ok(!/fløjte|tromme|klaver|guitar/.test(String($(e).attr('data-no-calc'))), `${w}: an instrument is seen too`));
  if (id === 'G2-738') $('[data-no-calc]').each((i, e) => ok(!/ (?:den|de|de fleste|det)\?$/.test($(e).attr('data-no-calc')), `${w}: the question names no animal: ${$(e).attr('data-no-calc')}`));
  if (id === 'G2-673') { const N1 = new Set(FA.BREV.map((B) => norm(B.navn[0]))); $('[data-no-calc]').each((i, e) => { const c = $(e).attr('data-no-calc'); if (/\?$/.test(c) && !/Hvem/.test(c)) ok(!wordsIn(c).some((x) => N1.has(norm(x))), `${w}: the question names the writer: ${c}`); }); }
  if (id === 'G2-182') $('[data-no-calc^="dial"]').each((i, e) => { const c = $(e).attr('data-no-calc').replace(/^\w+:/, ''), D = LY.DIALEKT.find((x) => x[1] === c || x[2] + x[0] === c); ok(D && DIAL.has(norm(D[2])) && !/e’t|ky’er/.test(txt), `${w}: a dialect word without a source: ${c}`); });
}
/** the five printed copies of G2-736 level 1 do not share one row of answers */
const starter = (w, l) => { const q = l.map((h) => { const $ = cheerio.load(h, null, false); return $('[data-no-calc^="starte:"]').map((i, e) => $(e).attr('data-c3-key')).get().join(' · '); }); ok(new Set(q).size >= 4, `${w}: ${new Set(q).size} rows of answers in five copies`); };

/* ------------------------------------------------ language and wording */

const BAD = /undefined|NaN|\[object|\bnull\b|�/, FORBID = /\b(lego|disney|netflix|youtube|gyldendal|alinea|dansklærerforeningen|hop om dansk|den første læsning|grønlænder\w*|eskimo\w*)\b/i;
const NORSK = /(?:^|[^\p{L}])(ikkje|ett|takk|sne\s+mann|gate|øyne|noe|hverandre\s+sin|også\s+så|noen|hvordan\s+gjør|barnet\s+ditt|bokstav\w*|setning\w*|tegning\s+av\s+ditt|spill\s+nå|etter|gjør|mye|sju|tretti|uke|boka|skole\s+veska|blyant\s+en|flink\s+til|lese|skrive\s+av\s+ordet\s+igjen|bilde|bilder|bildet|riktig|spørsmål\s+til\s+dere|elev\s+en|sett\s+ring|svar\s+på\s+spørsmålene|jente|jenta|gutt\w*|bein|melk|egg|bjørnen\s+min\s+er\s+brun|kjole\s+min)(?![\p{L}])/iu;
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
/** wordings the reviews of 0. and 1. klasse took out, with what is right */
const ORDLYD = [[/(?<!læs|læst|Læs|Læst) en gang[.»]/, 'engang is one word', 'Jeg fandt en bold en gang.'], [/sammenhængende (?:grund)?skrift/, 'sammenbunden skrift', 'Den sammenhængende skrift kommer.'], [/(?:^|[^\p{L}])for en har/u, 'for nogen har', 'Flaget er ude, for en har fødselsdag.'], [/Alle holder ikke/, 'ikke alle', 'Alle holder ikke de samme fester.'],
  [/(?:^|[^\p{L}])en kniv(?![\p{L}])/u, 'a knife for a child', 'brød, smør, en kniv'], [/k-er(?![\p{L}])/u, "k'er", 'skrives med to k-er'], [/postbudet(?![\p{L}])/i, 'postbuddet with two d', 'Så kom postbudet.'], [/(?:^|[^\p{L}])(?:din|dit|dine) (?:mor|far|mors|fars|forældre)(?![\p{L}])/iu, 'neutral family', 'Spørg din mor.'],
  [/frimærke|(?:brev\p{L}*|kort) med posten/iu, 'no letters by post', 'Sæt et frimærke på brevet.'], [/selebukser/i, 'smækbukser', 'Han har selebukser på.'], [/pindsvin\p{L}*[^.!?]{0,30}æble/iu, 'a hedgehog eats no apples', 'Pindsvinet spiser et æble.'], [/»løi«|»igge«/, 'said løj, egge', 'Ordet siges »løi«.'], [/Alle kan få en tur/, 'alle får en tur', 'Alle kan få en tur.'], [/ til en? ny(?:t)? hus/, 'flytte til et nyt hus', 'Vi flytter til en nyt hus.'], [/næste to|første tre sætninger er/i, 'de næste to', 'De handler om næste to.'],
  [/snehule/i, 'no snow caves', 'De graver en snehule.'], [/ sin egen måde på/, 'på sin egen måde', 'Hver har sin egen måde på.'],
  /* the review of 2. klasse */
  [/En gang \p{L}+ (?:jeg|hun|han|vi|de)(?![\p{L}])/u, 'engang about the past is one word', 'En gang tog hun en bolle.'], [/(?:er|var|bliver) (?:meget )?__ov at|(?:er|var|bliver) sjov at/, 'det er sjovt at', 'Det er __ov at kælke.'], [/ingen hørte mig|vi fandt ikke bolden|babyen sover(?![\p{L}])/u, 'two joining words fit', 'Jeg råbte højt, ___ ingen hørte mig.'], [/lade være med at kunne/, 'behøver ikke at kunne lide', 'Man må gerne lade være med at kunne lide en bog.'], [/begynder det på/, 'det refers to nothing', 'Hvilken side begynder det på?'],
  [/havfrue og prinsen/, 'the tale is called Den lille havfrue', 'Den lille havfrue og prinsen'], [/rod og ris/, 'rod and ris do not differ in sound', 'For eksempel rod og ris; hør efter.'], [/Krummerne går/, 'crumbs do not walk', 'Krummerne går hen til sofaen.'], [/skolens leder/, 'skolelederen', 'Gæsten er skolens leder.'], [/kommer fra ovnen/, 'brændeovnen in a living room', 'Lyden kommer fra ovnen.'], [/To uger senere piber/, 'eggs take longer', 'To uger senere piber det i kassen.'], [/Mor har en pumpe med i/, 'a puncture needs a patch', 'Mor har en pumpe med i tasken.'],
  [/med en magnet/, 'a brass key is not magnetic', 'Mina finder den med en magnet.'], [/venter på tur uden/, 'clumsy', 'Ida venter og venter på tur uden at spørge.'], [/en krop er tyk/, 'hvor tyk nogen er', 'ikke om en krop er tyk.'], [/(?<!smutter, og )Balder løber efter/, 'a dog off the lead in the forest', 'Balder løber efter et egern.'], [/Hvor flot, at/, 'hvor var det flot, at', 'Hvor flot, at du bar den!'], [/Hvor er det godt, at du kom/, 'the message is gone', 'Hvor er det godt, at du kom!'], [/lugte godt/, 'two meanings', 'rulle sig sammen / lugte godt'],
  [/ritsj/, 'ritsch', 'Papiret siger ritsj.'], [/‖/, 'the long pause runs together', 'Tegnet ‖ er en pause.'], [/tre penne|hver pen(?![\p{L}])|Hvilken pen/u, 'a pencil is no pen', 'Prøv tre penne.'], [/tømmer te|trolde _+ te/, 'one does not tømme te', 'Ti tynde trolde ____ te.'], [/i nogle danske søer/, 'the malle of the lakes', 'der lever i nogle danske søer'], [/(?:udsagnsordet på r: hun|lyder som j: pige|^De fire, der bliver)/m, 'true only for some of the words', 'I nutid ender udsagnsordet på r: hun hopper.'], [/På niveau 2 og 3 skriver eleven det/, 'the comma of level 2 is printed', 'På niveau 2 og 3 skriver eleven det selv.'],
  [/Hvem har taget den hvide sten/, 'Noah took it too', 'Hvem har taget den hvide sten?'], [/alle sammen ____|____ er fuld af sand/, 'two words of the list fit', 'Vi er alle sammen ____.'], [/Bogen ligger altid på min pude|et kapitel ad gangen/, 'two goals fit', 'Jeg læser et kapitel ad gangen.'], [/fast i ovnen/, 'the order is not clear', 'En fugl sidder fast i ovnen.']]; void [[/(?:^|[^\p{L}])(?:Noen|noen|Hvordan gjør|leken|barnets hjem)(?![\p{L}])/u, 'Norwegian', 'Noen leger.']];
const VOKSEN = /(?:^|[^\p{L}])(?:mor|far|lærer(?:en|e)?|voksen|voksne|mormor|morfar|farmor|farfar|bedste\p{L}*|tante|onkel|træner\p{L}*|kaptajn|pædagog\p{L}*)s?(?![\p{L}])/iu, VAND = /(?:^|[^\p{L}])(?:han|hun|vi|jeg|klassen|børnene|Alma|Ida|Freja|Agnes|Ella|Noah|William|Oscar|Malthe|Storm|Aya|Amir|Yusuf|Fatima|Zara|Mikkel|Sofie|Asger|Jonas|Sara|Emil|Omar|Leila|Selma|Vera)(?![\p{L}])[^.!?]{0,45}(?<![\p{L}])(?:svømme[rd]?|bade[rd]?|i søen|i havet|i vandet|ror|sejler|til en ø)(?![\p{L}])/iu;
const HJELM = /(?:^|[^\p{L}])(?:kælke[rd]?|kælker|står på ski|skøjte\p{L}*)(?![\p{L}])/iu;
const pose = (html) => { const $ = cheerio.load(html.replace(/<(?=\/?(?:div|p|span))/g, ' <'), null, false); $('style').remove(); const s = new Set($.root().text().toLowerCase().split(/\s+/)); $('img').each((i, e) => s.add($(e).attr('src'))); $('[data-no-write],[data-c3-opt],[data-c3-key],[data-no-calc]').each((i, e) => ['data-no-write', 'data-c3-opt', 'data-c3-key', 'data-no-calc'].forEach((a) => { const q = $(e).attr(a); if (q && !/^[01]+$/.test(q)) s.add(q); })); return s; };
/** what stands on all five copies (instructions, headings) aside, two copies share less than 75 % of the rest */
const enslig = (w, l) => { const S = l.map(pose), fast = [...S[0]].filter((x) => S.every((q) => q.has(x))), U = S.map((q) => new Set([...q].filter((x) => !fast.includes(x)))); for (let i = 0; i < U.length; i++) for (let j = 0; j < i; j++) { const a = U[i], b = U[j], n = [...a].filter((x) => b.has(x)).length, m = Math.min(a.size, b.size), q = m ? n / m : 1, d = a.size + b.size - 2 * n; ok(q < 0.75 && d > 1, `${w}: copies ${j + 1} and ${i + 1} share ${Math.round(q * 100)} % of what is theirs (${d} things differ)`); } };
/** the example word of the instruction is no task of the page, a title never names the only right answer */
const STOP = new Set('den det der ikke med hvem til fra har på ved en et de og i vi du jeg han hun er som eller når hvor hvad hvornår ord ordet'.split(' '));
const TITLES = [], STR = J(path.join(WG, 'i18n', 'strings.da.json'));
function titel(w, t, items) { const all = wordsIn(t.toLowerCase()), tw = all.filter((x) => x.length > 2 && !STOP.has(x)); for (const [k, key, names] of items) if (names.length > 2 && !['stemme', 'tale'].includes(k)) for (const x of wordsIn(norm(key)).filter((y) => y.length > 2 && !STOP.has(y))) if (tw.includes(x)) ok(names.filter((n) => norm(n) !== norm(key)).some((n) => all.some((y) => wordsIn(norm(n)).includes(y))), `${w}: the title «${t}» gives the answer ${key} (${k})`); }
function checkPage(id, lv, v, html, extra, T) {
  const w = `${id} L${lv} copy ${v}`, $ = cheerio.load(html, null, false), root = $('[data-no-stage]').first(), pt = Number(root.attr('data-no-stage'));
  ok(root.length === 1 && pt >= 14 && pt <= 17, `${w}: no root or trin (${pt})`); PAGE = $; PAGEK = {}; EXT = (extra || []).map((p) => cheerio.load(String(p.bodyHtml).replace(/</g, ' <'), null, false).root().text()).join(' '); PAGEFARGE = { 'G2-722': 'j', 'G2-176': 'hv', 'G2-872': 'd', 'G2-177': 'g' }[id] || '';
  const together = new Set($('[data-no-together]').map((i, e) => norm($(e).attr('data-no-together'))).get()); ok(together.size <= 14, `${w}: ${together.size} words in the frame: the text is too hard`);
  const part = (q) => { const n = norm(q); return together.has(n) || [...together].some((x) => (x.startsWith(n) || n.startsWith(x)) && Math.abs(x.length - n.length) < 4); }, readable = (q, how) => ok(ORDS.trin(q) <= pt || part(q), `${w}: the child ${how} «${q}» (trin ${ORDS.trin(q)}, the page is at ${pt})`);
  if (!SPROG.has(id)) $('[data-no-read="1"]').each((i, e) => wordsIn($(e).text()).filter((q) => q.length > 1).forEach((q) => readable(q, 'reads')));
  if (!SPROG.has(id)) $('[data-no-write]').each((i, e) => wordsIn($(e).attr('data-no-write')).filter((q) => q.length > 1).forEach((q) => readable(q, 'writes')));
  ok($('[data-s1-slot]').length === 0, `${w}: an open slot`);
  const $c = cheerio.load(html.replace(/<(?=\/?(?:div|p|span|li|td))/g, ' <'), null, false); $c('style, script').remove(); const txt = $c.root().text(); ok(!BAD.test(txt), `${w}: broken text`);
  if (!SPROG.has(id)) $('[data-no-read="1"],.no-p,.no-small,.no-h,[data-c3-opt]').each((i, e) => { const q = $(e).attr('data-c3-opt') || $(e).text(); if (/\p{L}/u.test(q) && !WRONG.has(norm(q))) language(w, 'the page', q); });
  const exT = cheerio.load((extra || []).map((p) => p.bodyHtml.replace(/<(?=\/?(?:div|p|li|h\d|td|br))/g, '\n<')).join('\n').replace(/<style[\s\S]*?<\/style>/g, ''), null, false).root().text(); if (!SPROG.has(id)) exT.split('\n').filter((x) => x.trim() && !(id === 'G2-921' && /^[^.!?]*fordi[^.!?]*$/.test(x))).forEach((l) => language(w, 'the teacher page', l));
  ok(/Hvad lærer eleven\?/.test(exT) && exT.length > 200, `${w}: no teacher page`); ok(!BAD.test(exT), `${w}: broken text on the teacher page`);
  if (!SPROG.has(id)) for (const [re, why] of ORDLYD) { const s = (txt + '\n' + exT).replace(/[ \t]+/g, ' '), m = re.exec(s); ok(!m, `${w}: wording: ${why}: «${m && s.slice(Math.max(0, m.index - 20), m.index + 34).trim()}»`); }
  const l = $c('.no-t, .no-p').map((i, e) => $c(e).text()).get().filter((s) => s.trim()), all = l.join(' '); l.forEach((s) => { ok(!VAND.test(s) || VOKSEN.test(all) || /svømmehal|Der var engang|eventyr/i.test(all), `${w}: a child alone at the water: «${s.trim().slice(0, 80)}»`); ok(!HJELM.test(s) || /hjelm/i.test(txt + exT) || $('img').length === 0, `${w}: no helmet: «${s.trim().slice(0, 80)}»`); });
  if ($('[data-no-together]').length) { const $t = cheerio.load(html.replace(/<(?=\/?(?:div|p|span))/g, ' <'), null, false); $t('style').remove(); $t('[data-no-together]').remove(); const on = new Set(wordsIn($t.root().text().toLowerCase()).concat($('[data-no-write],[data-c3-key],[data-no-calc]').map((i, e) => wordsIn(['data-no-write', 'data-c3-key', 'data-no-calc'].map((a) => $(e).attr(a) || '').join(' ').toLowerCase())).get())); together.forEach((q) => ok(on.has(q) || [...on].some((x) => x.startsWith(q)), `${w}: «${q}» is read together but stands nowhere on the page`)); }
  const dikt = $('[data-no-calc^="diktat"]'); if (dikt.length) { const vis = norm($c.root().text()); dikt.each((i, e) => { const k = norm($(e).attr('data-c3-key')); ok(!new RegExp(`(^|[^\\p{L}])${k.replace(/[.?!]/g, '\\$&')}($|[^\\p{L}])`, 'u').test(vis) || $(e).text().toLowerCase().includes(k), `${w}: the word of the dictation «${k}» stands on the child's page`); ok(exT.toLowerCase().includes(k.replace(/[.]$/, '')), `${w}: the dictated «${k}» is not on the teacher page`); }); ok(![...dikt].some((e) => /^(tre|træ|kakao|robot|lime|løg)$/.test(norm($(e).attr('data-c3-key')))), `${w}: a word with a doubtful sound is dictated`); if ([...dikt].some((e) => /s[kpt]/.test($(e).attr('data-c3-key')))) ok(/(?:[Ee]fter|bag) s lyder k næsten som g/.test(exT), `${w}: a word with sk, sp or st is spelled by ear and the teacher page says nothing`); }
  const order = [], kinds = {}, items = [];
  $('[data-c3-item]').each((i, e) => {
    const $e = $(e), key = $e.attr('data-c3-key'), o = $e.find('[data-c3-opt]'), r = o.filter((j, x) => $(x).attr('data-c3-right') === '1'), names = o.map((j, x) => $(x).attr('data-c3-opt')).get(), c = $e.attr('data-no-calc'), ck = String(c || '').split(':')[0];
    if (o.length && !$e.attr('data-c3-multi')) {
      ok(r.length === 1, `${w}: ${r.length} right options (${key})`); ok(new Set(names).size === names.length, `${w}: an option twice: ${names.join(' | ')}`); ok(r.length !== 1 || norm($(r[0]).attr('data-c3-opt')) === norm(key), `${w}: key ${key} is not the right option`); items.push([ck, key, names]);
      const p = o.index(r[0]); order.push(p); if (names.length === 2) (kinds[ck] = kinds[ck] || []).push(names.length === 2 && /^(ja|nej|en|et|rigtigt|forkert)$/i.test(key) ? key : String(p));
      if (T) { const g = `${id}|${lv}|${ck}|${o.length}`; (T.pos[g] = T.pos[g] || Array(o.length).fill(0))[p]++; if (o.length > 2 && names.every((x) => /[a-zæøå]{2}/i.test(x)) && !$e.find('img, svg').length) { const L = names.map((x) => x.length), mx = Math.max(...L), q = T.len[g] = T.len[g] || [0, 0]; q[1]++; if (L[p] === mx && L.filter((x) => x === mx).length === 1) q[0]++; } }
      if (T && v <= 5) { const s = `${id} L${lv} ${$e.attr('data-c3-item')} (${ck})`; (T.slot[s] = T.slot[s] || []).push([p, norm(key), names.length]); }
    } else if (o.length) ok(/1/.test(key) && (/0/.test(key) || o.length < 3) && names.every((x, j) => (key[j] === '1') === ($(o[j]).attr('data-c3-right') === '1')), `${w}: marks ${key} (${c})`);
    ok(String(key).trim() !== '', `${w}: an empty key`); ok(c !== undefined || id === 'G2-642', `${w}: a task the gate cannot reckon: ${key}`);
    if (c !== undefined) calc(c, key, $e, w, $);
  });
  whole(w, $); review(id, lv, v, $, w, txt, exT, html); if (STR[id]) titel(w, STR[id].title, items);
  for (const [k, q] of Object.entries(kinds)) if (q.length > 2 && k) { ok(new Set(q).size > 1, `${w}: ${k}: all ${q.length} answers are of one kind (${q[0]})`); if (q.length > 3 && new Set(q).size === 2) { const b = q.map((x) => (x === q[0] ? 'A' : 'B')).join(''); ok(!/^(AB)+A?$/.test(b), `${w}: ${k}: the answers alternate ${b}`); } }
  return order.join(' ');
}
/** pages with lines in another tongue: dialects, Swedish, Norwegian */
const SPROG = new Set(['G2-182', 'G2-183', 'G1-805']);
function tells(T) {
  for (const [k, l] of Object.entries(T.pos)) { const n = l.reduce((a, b) => a + b, 0); if (n >= 200) ok(Math.max(...l) / n < (l.length === 2 ? 0.67 : 1 / l.length + 0.22), `tell of place: ${k}: ${l.join('/')}`); }
  for (const [k, [a, n]] of Object.entries(T.len)) if (n >= 200) ok(a / n < 0.6, `the right option is the only longest one: ${k}: ${a} of ${n}`);
  for (const [k, l] of Object.entries(T.slot)) if (l.length === 5) { ok(new Set(l.map((x) => x[0])).size > 1, `the same slot: ${k}: the right option stands in place ${l[0][0] + 1} in all five copies`); ok(new Set(l.map((x) => x[1])).size > 1 || /\((?:starte)\)$/.test(k), `the same answer: ${k}: ${l[0][1]} in all five copies`); }
}
const build = (id, lv, v) => N[id]({ theme: null, difficulty: lv, locale: 'da', unit: null }, { rng: makeRng(instanceSeed({ typeId: id, theme: null, difficulty: lv, seedEpoch: 1, variant: v, unit: null })), variant: v, seedVariant: v });

/* ------------------------------------------------ registry */
const types = {};
function registry() {
  const { loadType } = require(path.join(WG, 'lib', 'load-types.js')), { resolveStrings, withLevelInstruction } = require(path.join(WG, 'i18n', 'strings.js'));
  const NATIVE = require(path.join(NDIR, 'da.lit-2.js')), TAX = J(path.join(REPO, 'frontend', 'config', 'topics-taxonomy.json')).axes['exercise-type'];
  const G = path.join(REPO, 'frontend', 'content', 'teaching-graph'), ADD = J(path.join(G, 'type-additions.json')).types, PTS = new Set(J(path.join(G, 'extra-points.json')).points.map((p) => p.tp));
  const titles = new Map(); for (const s of Object.values(STR)) { const t = norm(s.title); titles.set(t, (titles.get(t) || 0) + 1); }
  for (const id of IDS) {
    let t; try { t = types[id] = loadType(id); } catch (e) { ok(false, `${id} does not load: ${e.message}`); continue; } const s = STR[id]; if (!ok(!!s, `${id}: no Danish strings`)) continue;
    ok(NEW[id] || (NATIVE[id] && NATIVE[id].build || HJEMMEID.has(id)), `${id}: no entry in da.lit-2.js`); ok(s.title.length <= 70 && (titles.get(norm(s.title)) === 1 || id === 'G1-504'), `${id}: title too long or used twice: ${s.title}`); ok(!!TAX[t.exerciseType], `${id}: exercise type ${t.exerciseType} not in the taxonomy`);
    const lv = [1, 2, 3].map((l) => withLevelInstruction(resolveStrings(id, 'da', t), id, l, 'da').instruction); ok(new Set(lv).size === 3 && lv.every((x) => x && x.length < 125) || HJEMMEID.has(id), `${id}: the three level instructions: ${lv.join(' / ')}`); lv.concat(s.title).forEach((x) => language(id, 'the strings', x));
    const sk = (t.skillSentence || {}).da; ok(sk && sk.full.length >= 120 && sk.full.length <= 170 && sk.short && sk.short.length >= 40 && sk.short.length <= 80 || HJEMMEID.has(id), `${id}: description of ${sk ? sk.full.length : 0} characters`); if (sk) language(id, 'the description', sk.full);
    ok(!t.onlyLocales || t.onlyLocales.includes('da'), `${id}: Danish not among its languages`); if (NEW[id]) ok((ADD[id] || []).length > 0 && [].concat(ADD[id]).every((p) => PTS.has(p)), `${id}: teaching point`);
  }
  if (!ONLY.length) for (const p of LESSONS) { ok((p.types || []).length > 0 || Object.values(NEW).includes(p.needs), `lesson «${p.title}» (${p.unit}): nothing to teach with`); for (const id of p.types || []) { let prints = true; try { const t = types[id] || loadType(id); prints = !t.onlyLocales || t.onlyLocales.includes('da'); } catch (e) { prints = false; } ok(prints, `lesson «${p.title}» (${p.unit}): ${id} has no Danish page`); } }
}
/** the six workshop types: their instruction comes with the page, by level */
const HJEMMEID = new Set(['G1-501', 'G1-502', 'G1-504', 'G1-505', 'G1-522', 'G2-486']);

(async () => {
  registry(); const T = { pos: {}, len: {}, slot: {} }; let built = 0;
  for (const id of IDS) for (const lv of [1, 2, 3]) {
    const ord = [], fem = [];
    for (let v = 1; v <= SEEDS; v++) { let r; try { r = build(id, lv, v); } catch (e) { ok(false, `${id} L${lv} copy ${v}: ${e.message}`); continue; } built++; const o = checkPage(id, lv, v, r.bodyHtml, r.extraPages, T); if (v <= 5) fem.push(r.bodyHtml + (/Læreren læser|diktat|Lyt, og skriv/.test(r.bodyHtml) ? (r.extraPages || []).map((p) => p.bodyHtml).join(' ') : '')); if (v <= 2) ord.push(o); }
    if (SEEDS >= 5) { enslig(`${id} L${lv}`, fem); if (id === 'G2-736' && lv === 1) starter(`${id} L1`, fem); }
    if (ord.length === 2 && ord[0].split(' ').length >= 4) ok(ord[0] !== ord[1], `${id} L${lv}: copies 1 and 2 share the answer order ${ord[0]}`);
  }
  tells(T); console.log(`pages: ${built} built, ${pass} checks, ${fails} faults`);
  await poisons(); if (RENDER) await render();
  for (const [k, n] of seenMsg) if (n > 1 && seenMsg.size < 30) console.log(`  x${n} ${k.slice(0, 110)}`);
  console.log(fails ? `verify-da-lit-2: ${fails} fault(s)` : 'verify-da-lit-2: all checks pass'); process.exit(fails ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });

/* ------------------------------------------------ poisons */
async function poisons() {
  if (NO_POISON || ONLY.length) return;
  let made = 0, killed = 0, controls = 0, clean = 0;
  const judge = (name, fn, re) => { sink = []; try { fn(); } catch (e) { sink.push('THROWS ' + e.message); } const got = sink; sink = null; if (re === null) { controls++; if (!got.length) clean++; else { fails++; console.log('FAIL control ' + name + ': ' + got[0].slice(0, 200)); } } else { made++; if (got.some((m) => re.test(m))) killed++; else { fails++; console.log('FAIL poison lives: ' + name + (got.length ? ' (said: ' + got[0].slice(0, 150) + ')' : '')); } } };
  const run = (id, lv, v, mut) => { const r = build(id, lv, v), $ = cheerio.load(r.bodyHtml, null, false); let ex = r.extraPages; if (mut) { const x = mut($, ex); if (x) ex = x; } checkPage(id, lv, v, $.html(), ex, null); };
  for (const id of IDS) for (const lv of [1, 2, 3]) judge(id + ' L' + lv, () => run(id, lv, 1), null);
  /* one wrong key for every kind of task the pages hold */
  const kinds = new Map(); for (const id of IDS) for (const lv of [1, 2, 3]) for (const v of [1, 2]) { const $ = cheerio.load(build(id, lv, v).bodyHtml, null, false); $('[data-c3-item][data-no-calc]').each((i, e) => { const c = $(e).attr('data-no-calc'), k = c.split(':')[0], n = k + ($(e).find('[data-c3-opt]').length ? ' (choice)' : ' (written)') + (/^\d/.test(c.slice(k.length + 1)) ? ' n' : ''); if (!kinds.has(n)) kinds.set(n, [id, lv, v, $(e).attr('data-c3-item'), k]); }); }
  const FREE = new Set(['buer', 'ledd', 'pauser', 'tydelig', 'pen', 'hjaelpeord', 'ombe', 'omskriv', 'antall', 'ret (choice)']);
  for (const [n, [id, lv, v, item, k]] of kinds) { if (FREE.has(k) || FREE.has(n)) continue; judge('a wrong key: ' + n + ' ' + id + ' L' + lv, () => run(id, lv, v, ($) => {
    const e = $('[data-c3-item="' + item + '"]').first(), key = e.attr('data-c3-key'), o = e.find('[data-c3-opt]');
    if (e.attr('data-c3-multi') || /^[01]{3,}$/.test(key) && o.length) { const q = key.replace(/[01]/g, (x) => (x === '1' ? '0' : '1')); e.attr('data-c3-key', q); o.each((j, x) => { $(x).attr('data-c3-right', q[j]); }); }
    else if (o.length) { const x = e.find('[data-c3-right="0"]').first(); e.find('[data-c3-right="1"]').attr('data-c3-right', '0'); x.attr('data-c3-right', '1'); e.attr('data-c3-key', x.attr('data-c3-opt')); }
    else e.attr('data-c3-key', /^\d+$/.test(key) ? String(+key + 1) : k === 'abc' ? 'D' : 'xqz ' + key);
  }), /./); }
  const P = (n, id, lv, mut, re) => judge(n, () => run(id, lv, 1, mut), re), add = ($, h) => { $('[data-no-stage]').append(h); }, tp = (t) => (_, ex) => ex.concat([{ bodyHtml: '<p>' + t + '</p>' }]);
  P('two right options', 'G2-710', 1, ($) => { $('[data-c3-item]').first().find('[data-c3-right="0"]').first().attr('data-c3-right', '1'); }, /right options/);
  P('no right option', 'G2-710', 1, ($) => { $('[data-c3-item]').first().find('[data-c3-right="1"]').attr('data-c3-right', '0'); }, /0 right options/);
  P('an option twice', 'G2-710', 1, ($) => { const o = $('[data-c3-item]').first().find('[data-c3-opt]'); o.eq(1).attr('data-c3-opt', o.eq(0).attr('data-c3-opt')); }, /option twice/);
  P('an unknown word', 'G2-710', 1, ($) => { add($, '<b data-no-read="1">zebrastribefest</b>'); }, /reads «zebrastribefest»/);
  P('a word written too early', 'G2-703', 1, ($) => { add($, '<b data-no-write="akvarium"></b>'); }, /writes «akvarium»/);
  P('a word read together that is not there', 'G2-712', 1, ($) => { add($, '<b data-no-together="giraf">giraf</b>'); }, /stands nowhere/);
  P('a frame that is too full', 'G2-710', 1, ($) => { for (const x of 'a b c d e f g h i j k l m n o'.split(' ')) add($, '<b data-no-together="ord' + x + '"></b>'); }, /too hard/);
  P('an open slot', 'G2-710', 1, ($) => { add($, '<b data-s1-slot="x"></b>'); }, /open slot/); P('broken text', 'G2-710', 1, ($) => { add($, '<b>undefined</b>'); }, /broken text/);
  judge('no teacher page', () => { const r = build('G2-710', 1, 1); checkPage('G2-710', 1, 1, r.bodyHtml, [{ bodyHtml: '' }], null); }, /no teacher page/);
  P('a task without a kind', 'G2-710', 1, ($) => { $('[data-c3-item]').first().removeAttr('data-no-calc'); }, /cannot reckon/); P('an empty key', 'G2-714', 1, ($) => { $('[data-c3-item]').last().attr('data-c3-key', ' '); }, /empty key/);
  for (const [, why, t] of ORDLYD) P('wording: ' + why, 'G2-710', 1, tp(t), new RegExp('wording: ' + why.replace(/[.?!()]/g, '\\$&')));
  P('a child alone at the water', 'G2-660' in N ? 'G2-660' : 'G2-716', 1, ($) => { $('.no-p, .no-t').remove(); add($, '<p class="no-p">Freja bader i søen.</p>'); }, /alone at the water/); judge('a child with grandmother at the water', () => ok(!VAND.test('Freja bader i søen med mormor') || VOKSEN.test('Freja bader i søen med mormor'), 'x'), null);
  P('no helmet', 'G2-716', 1, ($) => { add($, '<p class="no-p">Storm kælker ned ad bakken.</p>'); }, /no helmet/);
  P('a word of the dictation on the page', 'G2-709', 2, ($) => { add($, '<b class="no-t">' + $('[data-no-calc^="diktat:"]').first().attr('data-c3-key') + '</b>'); }, /stands on the child/);
  P('no word on s and k', 'G2-709', 2, (_, ex) => ex.map((p) => ({ bodyHtml: p.bodyHtml.replace(/Efter s lyder k næsten som g/, '') })), /spelled by ear/); P('tre dictated', 'G2-709', 2, ($) => { $('[data-no-calc^="diktat:"]').first().attr('data-c3-key', 'tre').attr('data-no-calc', 'diktat:tre'); }, /doubtful sound/);
  P('a German quotation mark', 'G2-710', 1, tp('Sig „sol“ langsomt.'), /quotation/); P('a long dash', 'G2-710', 1, tp('Sig sol — langsomt.'), /long dash/); P('double punctuation', 'G2-710', 1, tp('Kan du læse det?. Prøv.'), /double punctuation/); P('no comma', 'G2-710', 1, tp('Eleven gætter fordi billedet hjælper.'), /no comma/); P('Norwegian', 'G2-710', 1, tp('Se på bildet først.'), /Norwegian/); P('a cross for yes', 'G2-710', 1, tp('Sæt kryds ved ja.'), /cross for yes/); P('a brand', 'G2-710', 1, tp('Byg med lego.'), /forbidden/);
  judge('a title that gives the answer', () => titel('x', 'Katten på taget', [['hvem', 'katten', ['katten', 'hunden', 'musen']]]), /gives the answer/); judge('a title that tells nothing', () => titel('x', 'Hvem er på taget?', [['hvem', 'katten', ['katten', 'hunden', 'musen']]]), null);
  judge('copies in another order', () => enslig('x', ['<p>a b c</p>', '<p>c b a</p>', '<p>d e f</p>']), /share 100/); judge('copies that differ', () => enslig('x', ['<p>a b c d e</p>', '<p>f g h i j</p>', '<p>k l m n o</p>']), null);
  P('a wrong spelling that is a word', 'G2-709', 1, ($) => { add($, '<div data-c3-item="9z" data-c3-key="hest" data-no-calc="staves:hest"><b data-c3-opt="hest" data-c3-right="1"></b><b data-c3-opt="kat" data-c3-right="0"></b></div>'); }, /is a word/);
  judge('tell of place', () => tells({ pos: { 'x|1|a|3': [900, 50, 50] }, len: {}, slot: {} }), /tell of place/); judge('tell of length', () => tells({ pos: {}, len: { 'x|1|a|3': [800, 1000] }, slot: {} }), /only longest/);
  judge('the same slot', () => tells({ pos: {}, len: {}, slot: { x: [1, 1, 1, 1, 1].map((p, i) => [p, 'k' + i, 3]) } }), /same slot/); judge('the same answer', () => tells({ pos: {}, len: {}, slot: { x: [0, 1, 2, 0, 1].map((p) => [p, 'ja', 2]) } }), /same answer/);
  judge('no tell', () => tells({ pos: { 'x|1|a|3': [340, 330, 330] }, len: { 'x|1|a|3': [300, 1000] }, slot: { x: [0, 1, 2, 0, 1].map((p) => [p, 'k' + p, 3]) } }), null);
  P('two rhyme pairs that sound alike', 'G1-702', 2, ($) => { const e = $('[data-no-calc^="rim:"]'); e.eq(0).attr('data-no-calc', 'rim:høj').attr('data-c3-key', 'støj'); e.eq(1).attr('data-no-calc', 'rim:løg').attr('data-c3-key', 'røg'); }, /sound alike/);
  P('signs in the key', 'G2-010', 1, tp('Find rækken: Hver række har et tegn.'), /signs in the key/); P('the organ', 'G2-722', 1, ($) => { add($, '<img src="/themes-512/body parts/heart@3x.webp">'); }, /does not know/); P('a fragment', 'G2-732', 1, ($) => { $('[data-c3-opt]').first().attr('data-c3-opt', 'midt på'); }, /fragment/); P('job', 'G2-722', 1, ($) => { add($, '<b> job </b>'); }, /djob/);
  P('no words to choose from', 'G2-706', 3, ($) => { $('.no-small').remove(); }, /choose from/); P('a printed answer', 'G1-702', 2, ($) => { const g = $('[data-no-calc^="glid:"]').first().attr('data-no-calc').slice(5); $('[data-no-calc^="rim:"]').first().attr('data-c3-key', g); }, /prints the answer/); judge('a silent g', () => { const r = build('G2-180', 1, 2); checkPage('G2-180', 1, 2, r.bodyHtml, r.extraPages.map((p) => ({ bodyHtml: p.bodyHtml.replace(' · dag (g)', '') })), null); }, /silent g of dag/);
  P('a word said alone', 'G2-729', 1, ($) => { $('[data-no-sagt]').each((i, e) => { $(e).text('»' + $(e).attr('data-no-sagt') + '«'); }); }, /in a sentence/); P('no gap', 'G2-675', 2, ($) => { const e = $('[data-no-calc^="sisteord:"]').first(); e.closest('.l2-card').find('.no-t').first().text('en dag kan ingen ' + e.attr('data-c3-key') + '.'); }, /no gap/); P('books in order', 'G2-663', 2, ($) => { $('[data-no-calc^="alfabet:"]').each((i, e) => { $(e).attr('data-c3-key', String(4 - i)); }); }, /in order already/);
  P('hund + hus', 'G2-872', 3, ($) => { add($, '<b class="no-t"> hund + hus </b>'); }, /e between/); P('a flute', 'G2-013', 1, ($) => { $('[data-c3-key="jeg hører"]').first().attr('data-no-calc', 'sans:fløjten'); }, /seen too/); P('no animal', 'G2-738', 1, ($) => { $('[data-no-calc]').first().attr('data-no-calc', 'spm:Hvor hviler den?'); }, /names no animal/); P('the writer', 'G2-673', 1, ($) => { $('[data-no-calc]').first().attr('data-no-calc', 'spm:Hvad takker Asger for?'); }, /names the writer/);
  P('a dialect without a source', 'G2-182', 1, ($) => { $('[data-no-calc^="dial:"]').first().attr('data-no-calc', 'dial:Det ved a e’t.'); }, /without a source/); judge('one row of answers', () => starter('x', [1, 2, 3, 4, 5].map(() => '<b data-no-calc="starte:x" data-c3-key="En dag"></b>')), /rows of answers/);
  P('all answers of one kind', 'G1-501', 1, ($) => { $('[data-no-calc^="hel:"]').attr('data-c3-key', 'ja'); }, /of one kind/); P('answers alternate', 'G1-501', 1, ($) => { $('[data-no-calc^="hel:"]').each((i, e) => { const k = i % 2 ? 'ja' : 'nej'; $(e).attr('data-c3-key', k); $(e).find('[data-c3-opt]').each((j, x) => { $(x).attr('data-c3-right', $(x).attr('data-c3-opt') === k ? '1' : '0'); }); }); }, /alternate/);
  console.log('poisons: ' + killed + '/' + made + ' killed (' + kinds.size + ' kinds of task); controls: ' + clean + '/' + controls + ' clean');
}
/* ------------------------------------------------ render */
async function render() {
  const puppeteer = require(require.resolve('puppeteer', { paths: [WG] })), { renderInstance } = require(path.join(WG, 'render', 'render-instance.js')), { resolveStrings, withLevelInstruction } = require(path.join(WG, 'i18n', 'strings.js')), { loadType } = require(path.join(WG, 'lib', 'load-types.js'));
    const OUTD = path.join(require('os').tmpdir(), 'verify-da-lit-2'); fs.mkdirSync(OUTD, { recursive: true }); const browser = await puppeteer.launch({ headless: 'new' }), pg = await browser.newPage(); let rendered = 0;
    const clipped = () => pg.evaluate(() => { const out = []; for (const el of document.querySelectorAll('main.ws-body *')) { if (el.closest('svg')) continue; const cs = getComputedStyle(el); if (cs.whiteSpace !== 'nowrap' || cs.display === 'inline' || !el.clientWidth) continue; if (el.scrollWidth > el.clientWidth + 2) out.push(`a one-line text cut off: "${(el.textContent || '').trim().slice(0, 50)}"`); } return out.slice(0, 3); });
    for (const id of IDS) for (const lv of [1, 2, 3]) for (const v of [1, 2, 3, 4, 5]) { const t = types[id] || loadType(id), w = `${id} L${lv} copy ${v} rendered`; try { const r = await renderInstance({ type: t, theme: null, unit: null, difficulty: lv, locale: 'da', strings: withLevelInstruction(resolveStrings(id, 'da', t), id, lv, 'da'), variant: v, page: pg, outDir: OUTD, baseName: 'page' }); rendered++; [].concat(r.qa.lints || [], r.qa.verify || [], await clipped()).map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).slice(0, 4).forEach((x) => ok(false, `${w}: ${x}`)); } catch (e) { ok(false, `${w}: ${e.message}`); } }
    await browser.close(); fs.rmSync(OUTD, { recursive: true, force: true }); console.log(`render: ${rendered} pages`);
}
