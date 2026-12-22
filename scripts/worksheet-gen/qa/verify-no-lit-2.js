#!/usr/bin/env node
/**
 * verify-no-lit-2.js: the gate of Batch no-lit-2 (Daily Teaching System, Norwegian 2. trinn literacy, 2026-12-22): the eight types
 * G2-176 … G2-183 and the Norwegian pages of 58 existing types (types/_shared/native/no.lit-2.js).
 *
 *   1 registry   every type loads with its Norwegian page, exercise type in the taxonomy, title <= 70 and unique in Norwegian, three
 *                level instructions, description 120-170, its teaching point; every open lesson of the list has a page
 *   2 steg       the words a child reads alone (data-no-read) go through the parser of the Norwegian readers (scripts/readers/
 *                gate.no.js); what the list has not taught by then stands in the frame «Les disse sammen først»
 *   3 pages      every copy (--seeds a level): one right option, no option twice, the key = the value the gate computes itself (length
 *                of a vowel, spelling, word forms, order, page numbers, rhyme, date) or finds in the bank under the question; no open
 *                slot, a teacher page with the key; copies 1-5 differ, copies 1 and 2 share no answer order
 *   4 tells      the place of the right option over all copies, the right option the only longest one, all answers of one kind,
 *                «ei» as an article in bokmål (the nynorsk text excepted), two forms of one word (gard and gård, golv and gulv),
 *                an adjective without its ending after den/det/de, «kommer etter», the small word i with a capital inside a sentence
 *   5 texts      dates and weekdays of the invitations, rhyme pairs, line counts, the 60 words of the nynorsk texts, the place names
 *   6 render     levels 1-3 x copies 1-5 through the print pipeline: lints, the type's verify, text cut off
 *   7 poisons    every check fed a broken page must fail; a clean page must pass
 *
 *   node scripts/worksheet-gen/qa/verify-no-lit-2.js [--seeds=400] [--only=G2-176,…] [--no-render] [--render-ids=…] [--no-poison]
 */
'use strict';
const fs = require('fs'), path = require('path');
const WG = path.join(__dirname, '..'), REPO = path.join(WG, '..', '..');
const cheerio = require(require.resolve('cheerio', { paths: [WG, REPO] }));
const { makeRng, instanceSeed } = require(path.join(WG, 'lib', 'rng.js'));
const { loadType } = require(path.join(WG, 'lib', 'load-types.js'));
const { resolveStrings, withLevelInstruction } = require(path.join(WG, 'i18n', 'strings.js'));
const RG = require(path.join(REPO, 'scripts', 'readers', 'gate.no.js')), LEX = RG.buildLexicon();
const Dt = (f) => require(path.join(WG, 'data', 'literacy', 'no-lit-2-' + f + '.js'));
const LE = Dt('lese'), BO = Dt('bok'), OR = Dt('ord'), SK = Dt('skrive'), SN = Dt('snakk'), LY = Dt('lyd'), FA = Dt('fakta'), NYEORD = Dt('nyeord');
const NATIVE = require(path.join(WG, 'types', '_shared', 'native', 'no.lit-2.js'));
const args = process.argv.slice(2);
const opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const SEEDS = Number(opt('seeds', '400')), ONLY = opt('only', '').split(',').filter(Boolean);
const NO_RENDER = args.includes('--no-render'), NO_POISON = args.includes('--no-poison'), RENDER_IDS = opt('render-ids', '').split(',').filter(Boolean);
const NEW = { 'G2-176': ['2:hv-words', 'no-literacy-8'], 'G2-177': ['2:silent-t-and-g', 'no-literacy-9'], 'G2-178': ['2:ei-sound-eg-egn', 'no-literacy-10'], 'G2-179': ['2:short-o-for-aa', 'no-literacy-11'], 'G2-180': ['2:sentence-dictation', 'no-literacy-12'], 'G2-181': ['2:words-do-something', 'no-literacy-13'], 'G2-182': ['2:dialects-ikke', 'no-literacy-14'], 'G2-183': ['2:read-nynorsk-text', 'no-literacy-15'] };
const SIB = Object.keys(NATIVE).filter((k) => NATIVE[k].build), ALL = [...SIB, ...Object.keys(NEW)], IDS = ALL.filter((k) => !ONLY.length || ONLY.includes(k));
let fails = 0, pass = 0, sink = null; const seenMsg = new Map();
const ok = (c, msg) => { if (c) { pass++; return true; } if (sink) { sink.push(msg); return false; } fails++; const k = msg.replace(/copy \d+/, 'copy *'), n = (seenMsg.get(k) || 0) + 1; seenMsg.set(k, n); if (n === 1) console.log('FAIL ' + msg); return false; };
const J = (f) => JSON.parse(fs.readFileSync(f, 'utf8')), norm = (s) => String(s === undefined || s === null ? '' : s).toLowerCase().trim();

/* ------------------------------------------------ 1. registry */
const types = {}; for (const id of IDS) { try { types[id] = loadType(id); } catch (e) { ok(false, `${id} does not load: ${e.message}`); } }
const G = path.join(REPO, 'frontend', 'content', 'teaching-graph');
const STR = J(path.join(WG, 'i18n', 'strings.no.json')), STREN = J(path.join(WG, 'i18n', 'strings.en.json')), ADD = J(path.join(G, 'type-additions.json')).types, PTS = new Set(J(path.join(G, 'extra-points.json')).points.map((p) => p.tp));
const TAX = J(path.join(REPO, 'frontend', 'config', 'topics-taxonomy.json')).axes['exercise-type'];
const LESSONS = J(path.join(REPO, 'frontend', 'content', 'units', 'lists', 'no-literacy-2.json')).units.flatMap((u) => u.points.map((p) => ({ ...p, unit: u.id })));
const pagesOf = (p) => [...(p.types || []), ...Object.keys(NEW).filter((k) => p.needs === NEW[k][1])];
/** a title as printed: a half line of more than 29 characters does not fit; the page itself is measured in the render */
const longHalf = (s) => String(s || '').split(' ').filter((h) => h.length > 29);
function registry() {
  const titles = new Map(); for (const [id, s] of Object.entries(STR)) { const t = norm(s.title); if (!titles.has(t)) titles.set(t, []); titles.get(t).push(id); }
  for (const id of IDS) {
    const t = types[id]; if (!t) continue; const s = STR[id]; if (!ok(!!s, `${id}: no Norwegian strings`)) continue;
    ok(s.title.length <= 70 && titles.get(norm(s.title)).length === 1, `${id}: title too long or used twice: ${s.title}`);
    ok(!longHalf(s.printTitle).length, `${id}: a title half too long for its line: ${longHalf(s.printTitle)[0]}`);
    ok(!!TAX[t.exerciseType], `${id}: exercise type ${t.exerciseType} not in the taxonomy`);
    const lv = [1, 2, 3].map((l) => withLevelInstruction(resolveStrings(id, 'no', t), id, l, 'no').instruction);
    ok(new Set(lv).size === 3 && lv.every((x) => x && x.length < 111), `${id}: the three level instructions: ${lv.join(' / ')}`);
    const sk = (t.skillSentence || {}).no; ok(sk && sk.full.length >= 120 && sk.full.length <= 170 && sk.short && sk.short.length <= 60, `${id}: description of ${sk ? sk.full.length : 0} characters`);
    ok(!t.onlyLocales || t.onlyLocales.includes('no'), `${id}: Norwegian not among its languages`);
    if (NEW[id]) { ok(ADD[id] === NEW[id][0], `${id}: teaching point in type-additions`); ok(PTS.has(NEW[id][0]), `${id}: ${NEW[id][0]} not in extra-points`); ok(!!STREN[id], `${id}: no English strings`); }
  }
  if (ONLY.length) return;
  for (const id of ['G1-522', 'G2-486']) { const k = (loadType(id).skillSentence || {}).no; ok(k && k.full.length >= 120 && k.full.length <= 170, `${id}: Norwegian description`); }
  for (const p of LESSONS) for (const id of pagesOf(p)) { let prints = true; try { const t = loadType(id); prints = !t.onlyLocales || t.onlyLocales.includes('no'); } catch (e) { prints = false; } ok(prints, `lesson «${p.title}» (${p.unit}): ${id} has no Norwegian page`); }
  for (const p of LESSONS.filter((x) => x.needs)) ok(pagesOf(p).length > 0, `lesson «${p.title}»: ${p.needs} has no page`);
  for (const id of ALL) ok(LESSONS.some((p) => pagesOf(p).includes(id)), `${id} stands in no lesson of the list`);
}

/* ------------------------------------------------ 2. steg of a lesson, from the order of the list */
const OPENS = { 'G2-719': 14, 'G2-720': 14, 'G2-721': 15, 'G2-722': 16, 'G2-176': 16, 'G2-872': 17 }, OWN = { 'G2-719': 16 };
function stegOf(id, lessons = LESSONS) { let n = 13; for (const p of lessons) { const l = pagesOf(p); l.forEach((q) => { if (OPENS[q]) n = Math.max(n, OPENS[q]); }); if (l.includes(id)) return Math.max(n, OWN[id] || 0); } return 0; }
const lv = (w) => Number(/ L(\d) /.exec(w)[1]);
const steg = (w) => { const q = w.toLowerCase(); const h = RG.heartStage.get(q); if (h) return h; if (LEX[q]) return LEX[q].stage; const p = RG.parse(q); if (p && p.parse) return RG.stageOfParse(p.parse); return LEX[w] ? LEX[w].stage : 99; };
/** words of 1. trinn the class has met as whole words, and the small words of the instructions (nyeord.js of the batch) */
const KNOWN = new Set('hvorfor hvordan hver hvert hvis hvilken hvilket hvilke ved ned under fordi igjen hjem hjemme hjelpe hjelper hjelp gikk midt rundt alltid én hverandre noen god godt glad sant setning setningen svaret ordet sju tjue begynner begynne begynte bort land regn barnet gjør gjorde gjort vet huset'.split(' '));
/** a word of the frame stands for its near forms: fjord for fjorden */
const family = (q, set) => [...set].some((a) => a === q || (q.startsWith(a) && q.length - a.length < 4) || (a.startsWith(q) && a.length - q.length < 4));
const wordsIn = (s) => String(s).replace(/[«».,!?:;…–()"/_]/g, ' ').split(/\s+/).filter((w) => /[a-zæøå]/i.test(w));

/* ------------------------------------------------ 3. what the gate knows by itself */
const build = (id, lv, v) => types[id].build({ theme: null, difficulty: lv, locale: 'no', unit: null }, { rng: makeRng(instanceSeed({ typeId: id, theme: null, difficulty: lv, seedEpoch: 1, variant: v, unit: null })), variant: v, seedVariant: v });
/** the comparison of the words that children mix up, written out by hand */
const IRR = { mye: ['mer', 'mest'], mange: ['flere', 'flest'], lang: ['lengre', 'lengst'], ung: ['yngre', 'yngst'], tung: ['tyngre', 'tyngst'], stor: ['større', 'størst'], liten: ['mindre', 'minst'], god: ['bedre', 'best'], gammel: ['eldre', 'eldst'], få: ['færre', 'færrest'], ille: ['verre', 'verst'], vond: ['verre', 'verst'], dårlig: ['dårligere', 'dårligst'] };
const inflection = () => { for (const x of [...SN.GRAD, ...SN.UREG]) if (IRR[x[0]]) ok(x[1] === IRR[x[0]][0] && x[2] === IRR[x[0]][1], `the forms of «${x[0]}»: ${x[1]}, ${x[2]}`); };
const wrongForm = (t) => (/(?:^|[^\p{L}])(lengre (?:borte|unna|vekk|nede?|oppe?|fram|framme|inne?|bak|sør|nord|øst|vest)|lenger (?:hår|hale|hals|bein|tau|vei|arm\p{L}*|navn)|(?:mye|mer) (?:epler|barn|folk som|biler|bøker|venner|egg|dyr som|biter|ord som|kroner|ganger|dager)|flere (?:vann|melk|snø|mat|saft|tid)|like mye (?:epler|barn))(?!\p{L})/iu.exec(t) || [])[1];
/** the words that tell somebody what to do on the pages, and the order words that never stand right before them */
const BYD = [...new Set([...FA.GJOR.flatMap((g) => [...g.v, ...g.st.map((s) => s.split(' ')[0])]), ...FA.BYDE.map((x) => x[1])].map((x) => x.toLowerCase()))];
const ORDERWORD = new RegExp(`(?:^|[^\\p{L}])(først|så|etterpå|deretter|til slutt) (${BYD.join('|')})(?!\\p{L})`, 'iu');
/** a vowel before two consonants is short, before one it is long; the words with one m and the small words are the exceptions */
const SHORT1 = new Set(['kam', 'lam', 'rom', 'fem', 'klem', 'tom', 'kom', 'om', 'drøm', 'dum', 'svøm']);
const isShort = (w) => { const q = w.split(' ')[0]; if (SHORT1.has(q)) return true; const m = /^[^aeiouyæøå]*([aeiouyæøå]+)([^aeiouyæøå]*)/.exec(q); return m[2].length > 1; };
const tail = (w) => norm(w).replace(/[.,!?»«:]/g, '').replace(/^[^aeiouyæøå]*/, '');
/** every spelling the pages count as right: the first word of the pairs in the banks, the words of the lists and the readers' lexicon */
const FEIL = new Set([...OR.DOBBEL, ...OR.ENKEL, ...OR.KK, ...OR.K1, ...OR.ULIKE, ...OR.LIKE].map((x) => x[1]).concat(OR.MFEIL.map((x) => x[0]), LY.SJFEIL.map((x) => x[0]), LY.KJFEIL.map((x) => x[0]), Object.values(SK.JFEIL), SK.JRETT.map((x) => x[0]), SK.DVALG.map((x) => x[1]), SK.UTEND.map((x) => x[1]), Object.values(SK.HVFEIL), SK.STUMRETT.map((x) => x[0]), Object.values(SK.OFEIL), SK.ORETT.map((x) => x[0]), OR.FEILDOBBEL.map((x) => norm(x[1]))));
FEIL.delete('bake'); // a word of its own; beside «bakke» the picture shows the hill
const fylt = (a, key) => a.replace('_', key);
/** question → right answer (the second member of a tuple in a bank) */
const BANK = (() => { const m = new Map(), put = (q, a) => { const k = norm(q); if (!m.has(k)) m.set(k, new Set()); m.get(k).add(norm(a)); }; const go = (x) => { if (Array.isArray(x)) { if (typeof x[0] === 'string') { const y = x[1]; if (['string', 'number', 'boolean'].includes(typeof y)) put(x[0], y); else if (Array.isArray(y) && typeof y[0] === 'string') put(x[0], y[0]); } x.forEach(go); } else if (x && typeof x === 'object') Object.values(x).forEach(go); }; [LE, BO, OR, SK, SN, LY, FA].forEach(go); return m; })();
/** sentence with a gap → the word: both sentences of a pair */
const GAP = (() => { const m = new Map(), put = (s, a) => { const k = norm(s); if (!m.has(k)) m.set(k, new Set()); m.get(k).add(norm(a)); }; for (const p of [...OR.PAR, ...OR.M, ...LY.SKPAR]) { put(p[2], p[0]); put(p[3], p[1]); } for (const x of [...OR.KSETN, ...SK.JSETN, ...SK.DSETN, ...SK.STUMSETN, ...SK.OSETN, ...LY.NYSETN, ...LY.SJSETN, ...LY.KJSETN, ...SK.HVSP, ...SK.HVUT]) put(x[0], x[1]); for (const x of SK.IG) put(x[2], x[1]); for (const x of SK.HUSK) put(x[2], x[0]); for (const x of SN.GSETN) put(x[0], x[1]); for (const x of OR.BIND) put(`${x[0]}, _ ${x[1]}.`, x[2]); return m; })();
const ALLTEXT = JSON.stringify([LE, BO, OR, SK, SN, LY, FA]).toLowerCase();
const EGN = (w) => (/egn/i.test(w) ? 'egn' : /eg/i.test(w) ? 'eg' : 'ei');
const KJSJ = (w) => (/^(kj|tj|k[iy])/i.test(w) ? 'kj' : 'sj');
const START = (w) => (/^(skj|sj|kj|tj|gj|hj)/i.exec(w) || /^sk(?=[iy])/i.exec(w) || /^[kgj]/i.exec(w) || [''])[0].toLowerCase();
const NYLYD = (w) => /^(k|g|sk)(i|y|ei|øy)/i.test(w);
const PLUR = (w) => SN.FORM[w];
const POEM = (t) => [...LY.KLANG].find((x) => x.t === t);
const SPM = /^(hva|hvem|hvor|hvorfor|hvordan|hvilk\S+|når|er|har|kan|vil|skal|får|liker|vet|kommer|må|heter|leser|ser|sover|blir|tør|bor|spiser|snør|regner|lager)\b/i;
/** checks one item; key = what the page stamps. Returns true when the calc has a rule of its own */
function calc(id, c, key, $e, w, ctx) {
  const i = c.indexOf(':'), k = i < 0 ? c : c.slice(0, i), a = i < 0 ? '' : c.slice(i + 1), opts = $e.find('[data-c3-opt]').map((j, x) => ctx.$(x).attr('data-c3-opt')).get();
  const is = (v) => { ok(norm(v) === norm(key), `${w}: ${c}: key ${key}, the gate finds ${v}`); return true; }, yes = (b, why) => { ok(b, `${w}: ${c}: key ${key}: ${why}`); return true; };
  const bank = (m = BANK, q = a) => { const r = m.get(norm(q)); return yes(!!r && r.has(norm(key)), `the bank says ${r ? [...r].slice(0, 3).join('/') : 'nothing'}`); };
  const spell = (word) => yes(!FEIL.has(norm(word)) && (steg(word) < 99 || ALLTEXT.includes(`"${norm(word)}"`)), `«${word}» is not a right spelling`);
  const oneSpelling = () => { spell(key); return yes(opts.filter((o) => norm(o) !== norm(key)).every((o) => FEIL.has(norm(o)) || !LEX[norm(o)] || $e.find('img, svg').length > 0), `«${opts.join(' | ')}»: the other spelling is a word too, and there is no picture`); };
  const perm = (n) => { ctx.perm[k] = ctx.perm[k] || []; ctx.perm[k].push(key); ctx.permN[k] = n; return true; };
  switch (k) {
    case 'lengde': return is(isShort(a) ? 'kort' : 'lang');
    case 'lkles': return is(`${a}: ${isShort(a) ? 'prikk' : 'strek'}`);
    case 'ikkelik': { const l = a.split('-'); yes(new Set(l.map(isShort)).size === 1, 'the others are not alike'); return yes(isShort(key) !== isShort(l[0]), 'the same length as the others'); }
    case 'skrives': case 'staves': is(a); return oneSpelling();
    case 'skriv': case 'rett': case 'diktat': is(a); return id === 'G2-182' ? true : spell(key);
    case 'bokst': { const wd = fylt(a, key); spell(wd); const alt = /^(.)\1$/.test(key) ? key[0] : /^[bdfgklmnprst]$/.test(key) && !a.startsWith('_') ? key + key : null; return !alt || yes(!LEX[norm(fylt(a, alt))] || $e.closest('.l2-card, [data-c3-item]').find('img, svg').length > 0 || ctx.dictated, `«${fylt(a, alt)}» is a word too`); }
    case 'farge': { const [wd, l] = key.split(': '); yes(norm(wd) === norm(a) && norm(a).includes(l), 'the letters are not in the word'); if (id === 'G2-705') return yes(new RegExp(`[aeiouyæøå]${l}`).test(a) && l.length === 2, 'not the two consonants after the vowel'); if (id === 'G2-719') return yes(new RegExp(`^(k|g|sk)${l}`).test(a), 'not the letter after k, g or sk'); return true; }
    case 'konspar': { const [wd, l] = key.split(': '); return yes(new RegExp(`[aeiouyæøå]${l}`).test(wd) && l.length === 2, 'not the two consonants'); }
    case 'par': if (id === 'G2-768') return yes(tail(key.split(' – ')[0]) === tail(key.split(' – ')[1]) || RHYME.has(key), 'does not rhyme'); // falls through
    case 'kset': case 'emm': case 'jset': case 'dset': case 'skpar': case 'ig': case 'oset': case 'nysetn': case 'lydsetn': case 'stum': case 'hvsp': case 'hvut': case 'husk': case 'bind': return bank(GAP);
    case 'grad': return GAP.has(norm(a)) ? bank(GAP) : yes(/ enn /.test(a) ? /re$/.test(key) : /st$|ste$/.test(key), 'not the form the sentence asks for');
    case 'bgrad': { const [g, n] = a.split(':'), r = [...SN.GRAD, ...SN.UREG].find((x) => x[0] === g); return is(r[n]); }
    case 'abc': return yes(/^[ABC]$/.test(key), 'no such thing');
    case 'tegn': if (/^[.?!]$/.test(key)) key = { '.': 'punktum', '?': 'spørsmålstegn', '!': 'utropstegn' }[key]; return is(SPM.test(a) ? 'spørsmålstegn' : ctx.bang(a) ? 'utropstegn' : 'punktum');
    case 'tegnsetn': case 'rettsetn': case 'storsetn': case 'binds': case 'og': case 'diktats': case 'setn': case 'rettekst': case 'flytt': return yes(/^[A-ZÆØÅ].*[.!?]$/.test(key.trim()) && !/ I /.test(key) && !/\s,|,,/.test(key), 'not a sentence written right');
    case 'navn': case 'storset': return opts.every((x, j) => { const cap = new RegExp(`(^|[^a-zæøå])${x[0].toUpperCase()}${x.slice(1)}(?![a-zæøå])`).test(PLAIN); return ok((key[j] === '1') === (NAMES.has(x) || (k === 'storset' && j === 0)), `${w}: ${k}: ${x} is marked ${key[j]}${cap ? '' : ''}`); }) || true;
    case 'storord': return yes(NAMES.has(norm(key)) && /^[A-ZÆØÅ]/.test(key), 'not a name');
    case 'storliten': return yes(NAMES.has(norm(key)) === /^[A-ZÆØÅ]/.test(key), 'capital wrong');
    case 'nylyd': return is(NYLYD(a) ? opts.find(NYLYD) : opts.find((o) => !NYLYD(o)));
    case 'regel': return yes(['i', 'y', 'ei', 'øy'].includes(key), 'not a letter of the rule');
    case 'lydst': return is(START(a));
    case 'sjkj': return is(KJSJ(a));
    case 'alfabet': { ctx.abc = ctx.abc || []; ctx.abc.push([a.split(' ').pop(), Number(key), a]); return true; }
    case 'tre': case 'steg': return perm(k === 'tre' ? 3 : 4);
    case 'linjenr': return is(a);
    case 'art': return is(PLUR(a).gen === 'n' ? 'et' : 'en');
    case 'bform': return is(PLUR(a).b);
    case 'form0': return is(`${PLUR(a).gen === 'n' ? 'et' : 'en'} ${a}`);
    case 'form1': return is(PLUR(a).b); case 'form2': return is(PLUR(a).fl); case 'form3': return is(PLUR(a).bf);
    case 'sett': { is(a); return yes(SN.SETTSAM.some((x) => x[2] === key && x[2].startsWith(x[0]) && x[2].endsWith(x[1])), 'not put together right'); }
    case 'sset': return yes(!/ /.test(key) && opts.length === 2 && opts[0].replace(/ /g, '') === opts[1].replace(/ /g, ''), 'not one word');
    case 'skilt': return yes(SN.SKILT.some((x) => x[1] === key && !x[0].toLowerCase().includes(norm(key))), 'not the word of the note');
    case 'dfam': if (lv(w) === 3) { return yes(norm(key) === norm(a) && SK.DFAM.some((x) => x[1] === key), 'not a word of the family'); } return yes(a.startsWith(key) && a.length > key.length && /d$/.test(key), 'not the short word');
    case 'hord': return is(SK.HORD.includes(a) ? 'ja' : 'nei');
    case 'bilde': return is(a);
    case 'ei': { const [wd, l] = key.split(': '); return yes(norm(wd) === norm(a) && l === EGN(wd), `the word has ${EGN(wd)}`); }
    case 'eig': return is(EGN(a)); case 'eiskriv': return is(a);
    case 'setnhull': return yes(new RegExp(`(^|\\s)${key}[.?! ]`, 'i').test(a), 'not in the sentence');
    case 'rim': { const t = new Set(opts.filter((o) => tail(o) === tail(a) || RHYME.has(`${a} – ${o}`))); return yes(tail(key) === tail(a) || RHYME.has(`${a} – ${key}`), 'does not rhyme') && (opts.length === 0 || yes(t.size === 1, `${t.size} options rhyme`)); }
    case 'ref': return yes(POEM(a).ref === key, 'not the line that comes back'); case 'ganger': return is(ctx.text.split(POEM(a).ref).length - 2); case 'reflinje': { const [t, n] = a.split(':'), P = POEM(t), L = P.v.flatMap((x) => [...x, P.ref]); return is(L.map((x, j) => (x === P.ref ? j + 1 : 0)).filter(Boolean)[Number(n)]); }
    case 'antall': return ctx.poem ? is(a === 'vers' ? ctx.poem.v.length : ctx.poem.v[0].length) : true;
    case 'sisteord': return is(a.split(' ').pop().replace(/[^a-zæøå]/gi, ''));
    case 'tale': return is((LY.SIER.find((x) => x[0] === a) || [])[1]); case 'talesetn': return is((LY.SIERSETN.find((x) => x[0] === a) || [])[1]);
    case 'ikkeord': return is((LY.IKKE.find((x) => x[0] === a) || [])[2]);
    case 'tvilling': return is((LY.TVILLING.find((x) => x.includes(a)) || []).find((x) => x !== a));
    case 'side': return is((FA.BOK.find((x) => x.k === a || { krabber: 'Krabber', 'fugler ved sjøen': 'Måker', 'et dyr med fem armer': 'Sjøstjerner' }[a] === x.k) || {}).s); case 'register': return is((FA.REG.find((x) => x[0] === a) || [])[1]);
    case 'byde': { bank(); return yes(!/r$/.test(key) || /^Rør$/.test(key), 'not the form that tells you what to do'); }
    case 'mangler': if (id === 'G2-740') { const g = FA.GJOR.find((x) => x.id === a); return yes(g.st.includes(key), 'not a step'); } return is({ stor: 'stor bokstav', tegn: 'punktum', dobbel: 'to like bokstaver' }[(SK.SJEKK.flatMap((x) => x.s).find((x) => x[0] === a) || [])[2]]);
    case 'stegnr': return yes(/^[1-4]$/.test(key), 'no such step');
    case 'invmangler': { const L = FA.INVIT.find((x) => x.hva === a), body = ctx.text; const has = { når: norm(body).includes(norm(L.a[2])), hvor: norm(body).includes(norm(L.a[3])), 'svar innen': body.includes('Svar innen') }; return yes(!has[key] && Object.entries(has).filter(([, x]) => !x).length === 1, `missing on the page: ${Object.keys(has).filter((x) => !has[x])}`); }
    case 'inv': { const ix = ['Hva?', 'Hvem er invitert?', 'Når?', 'Hvor?', 'Svar innen?'].indexOf(a); return yes(ix >= 0 && FA.INVIT.some((x) => x.a[ix] === key), 'not in the invitation'); }
    case 'konv': return is(Number(a) + 1); case 'adr': return is(a);
    case 'plakat': return is({ overskrift: 1, navnelapp: 2, stikkord: 3 }[a]);
    case 'overskrift': return is(FA.PLAKAT.find((x) => x.w === a).o);
    case 'bok': return yes(FA.FORF.some((x) => x[{ Forfatter: 'a', Illustratør: 'i', Tittel: 't' }[a]] === key && ctx.text.includes(x.t)), 'not on the cover');
    case 'jobb': return is(FA.JOBB.find((x) => x[0] === a)[1] ? 'illustratøren' : 'forfatteren');
    case 'avskrift': return is(a) && yes([...FA.AV2, ...FA.AV3, ...FA.AVS].includes(a), 'not in the bank');
    case 'linje': { const q = LE.REPORTER.flatMap((x) => [...x.linja, ...x.mellom]).find((x) => x[0] === a); return is(String(q[q.length - 1]).split(' (')[0]); }
    case 'hvorsvar': { const r = LE.REPORTER; return yes(r.some((x) => (x.linja || []).some((q) => q[0] === a)) === (key === 'på linja'), 'the wrong kind of question'); }
    case 'spm': case 'svar': case 'brev': return a === '0' ? yes(LE.REPORTER.some((x) => x.mellom.some((q) => q[1] === key)), 'not in the bank') : a === 'Hvilken side begynner det på?' || /om boka\?$/.test(a) || id === 'G2-673' ? true : bank2(a, key.replace(/ \(egne ord\)$/, ''), w);
    case 'tone': return is((SN.TONER.find((x) => x[0] === a) || [])[1] ? 'lei seg' : 'glad');
    case 'figur': return is((SK.FOLK.find((x) => x[0] === a) || [])[1] === 'u' ? 'ser ut' : 'er');
    case 'kort': return is(SN.KORT4[(SN.DYR.flatMap((x) => x.s).find((x) => x[0] === a) || [])[1]]);
    case 'versjon': { const U = BO.EVENTYR.flatMap((e) => e.ulikt); return is(U.find((x) => x[1] === a) ? 'Ruth' : U.find((x) => x[2] === a) ? 'Mons' : ''); } case 'replikk': return is(HVEM[(BO.ROLLE.find((x) => x.s === a) || {}).h]); case 'del': case 'slutt': case 'plan': case 'starte': case 'tror': case 'best': case 'nytt': case 'nettdel': case 'trykk': case 'nettord': case 'tekst': case 'sbet': return yes(!opts.length || ALLTEXT.includes(norm(key).replace(/ \/ /g, '|').slice(0, 40).replace(/"/g, '\\"')) || k === 'nettdel' || k === 'del', 'not in a bank');
    case 'be': return yes(SN.BE.some((x) => x[1] === key && x[0] === a), 'not the friendly one');
    case 'beskjed': case 'tilbake': case 'bygg': case 'hylle': case 'leter': case 'trekk': case 'betyr': case 'betyr2': case 'tobet': case 'felt': case 'scene': return k === 'hylle' ? is(BO.BOKER.find((x) => x[0] === a)[2]) : k === 'tilbake' ? is(a) && yes(SN.TALE.some((t) => ctx.text.includes(t.l[0]) && t.k.some((x) => x[0] === key)), 'not a comment on this talk') : bank2(a, key, w);
    case 'avsnitt': return is((FA.DYR.flatMap((x) => x.a).find((x) => x[1].includes(a)) || [])[0]);
    case 'tohull': return is(a);
    case 'plass2': return yes(ALLTEXT.includes(norm(key)), 'not in a sentence');
    default: return undefined;
  }
}
/** the answer stands beside its question somewhere in the banks (any tuple, right answer anywhere before the wrong ones) */
const NEAR = (() => { const m = new Map(); const go = (x) => { if (Array.isArray(x)) { if (typeof x[0] === 'string') { const l = m.get(norm(x[0])) || []; l.push(norm([].concat(x[1])[0])); m.set(norm(x[0]), l); } for (let i = 0; i + 1 < x.length; i++) if (typeof x[i] === 'string' && /\?$/.test(x[i]) && typeof x[i + 1] === 'string') m.set(norm(x[i]), (m.get(norm(x[i])) || []).concat(norm(x[i + 1]))); else if (typeof x[i] === 'string' && Array.isArray(x[i + 1]) && typeof x[i + 1][0] === 'string') m.set(norm(x[i]), (m.get(norm(x[i])) || []).concat(norm(x[i + 1][0]))); x.forEach(go); } else if (x && typeof x === 'object') Object.values(x).forEach(go); }; [LE, BO, OR, SK, SN, LY, FA].forEach(go); return m; })();
const bank2 = (q, key, w) => { const r = NEAR.get(norm(q)); ok(!!r && r.includes(norm(key)), `${w}: «${q}»: key ${key}, the bank says ${r ? r.slice(0, 3).join(' / ') : 'nothing'}`); return true; };
/** pairs that rhyme for the ear and are written a little differently */
const RHYME = new Set([].concat(...LY.KLANG.map((x) => x.rim || []), ...LY.VERS.map((x) => x.rim || [])).map((p) => (Array.isArray(p) ? `${p[0]} – ${p[1]}` : p)));
const HVEM = { troll: 'trollet', mus: 'musa', rev: 'reven', bjørn: 'bjørnen', due: 'dua', katt: 'katten', geit: 'geita', Askeladden: 'Askeladden' };
const PLAIN = '';
const NAMES = new Set(OR.NAVN.filter((x) => x[1]).map((x) => norm(x[0])).concat(OR.STOR.flatMap((x) => x[1].filter((y) => !norm(x[0]).startsWith(norm(y) + ' ')).map(norm)), OR.STOR.filter((x) => /^(ida|omar|selma|balder|dagros|mormor)/.test(x[0]) && !/^mormor/.test(x[0])).map((x) => x[0].split(' ')[0])));

/* ------------------------------------------------ 5. the texts themselves */
const DAG = ['søndag', 'mandag', 'tirsdag', 'onsdag', 'torsdag', 'fredag', 'lørdag'], MND = ['januar', 'februar', 'mars', 'april', 'mai', 'juni', 'juli', 'august', 'september', 'oktober', 'november', 'desember'];
function dates(txt, year) { const out = []; for (const m of txt.matchAll(/(\p{L}+dag) (\d+)\. (\p{L}+)/gu)) { const mi = MND.indexOf(m[3]); if (mi < 0 || !DAG.includes(m[1])) continue; const d = new Date(Date.UTC(year, mi, Number(m[2]))); if (DAG[d.getUTCDay()] !== m[1]) out.push(m[0]); } return out; }
function texts() {
  for (const L of FA.INVIT) { const t = L.l.join(' '); ok(!dates(t, 2027).length, `invitation ${L.hva}: ${dates(t, 2027)[0]} is another weekday in 2027`); const [ev, an] = [...t.matchAll(/(\d+)\. (\p{L}+)/gu)].filter((m) => MND.includes(m[2])).map((m) => MND.indexOf(m[2]) * 40 + Number(m[1])); ok(an < ev, `invitation ${L.hva}: the answer day is not before the day`); }
  for (const P of LY.VERS) ok(P.v.length === 2 && P.v.every((x) => x.length === 4), `${P.t}: not two verses of four lines`);
  for (const P of LY.KLANG) { ok(P.ref && P.v.length === 3, `${P.t}: the line that comes back`); }
  for (const P of LY.UTENAT) ok(P.l.length === 6, `${P.t}: ${P.l.length} lines`);
  for (const F of LY.FJORA) { const t = F.d.flatMap((x) => x[1]).join(' '), n = wordsIn(t).length; ok(n >= 55 && n <= 70, `the nynorsk text of ${F.hvem}: ${n} words`); ok(!/(^|[^\p{L}])(jeg|ikke|hva|hun|fra|en|hjem|sier|noe|mye|bare|være|vi er i fjæra)(?!\p{L})/iu.test(t), `the nynorsk text of ${F.hvem}: a bokmål word in it: ${(/(^|[^\p{L}])(jeg|ikke|hva|hun|fra|en|hjem|sier|noe|mye|bare|være)(?!\p{L})/iu.exec(t) || [])[2]}`); for (const [nn] of LY.TVILLING) void nn; }
  const S = [LE, BO, OR, SK, SN, FA].map((x) => JSON.stringify(x)).join(' ');
  for (const [a, b] of [['gard', 'gård'], ['garden', 'gården'], ['golvet', 'gulvet'], ['brua', 'broen'], ['boka', 'boken'], ['snø', 'sne'], ['fram', 'frem'], ['hjem', 'heim'], ['jenta', 'jenten'], ['hytta', 'hytten'], ['sola', 'solen'], ['syv', 'sju'], ['tyve', 'tjue'], ['nå', 'nu'], ['etter', 'efter'], ['bru', 'bro']]) { const h = (x) => new RegExp(`[^\\p{L}]${x}(?!\\p{L})`, 'iu').test(S); ok(!(h(a) && h(b)), `two forms of one word in the banks: ${a} and ${b}`); }
}
/** an adjective of the page without its -e after den, det or de («den modig musa») */
const ADJ = /(?:^|[^\p{L}])(?:den|det|de) (\p{L}+(?:ig|som|full|løs)|stor|rød|grønn|svart|hvit|gul|lang|kort|gammel|ny|snill|tynn|varm|kald|myk|glad) (\p{L}+(?:en|a|et|ene))(?!\p{L})/iu;
const nakedAdj = (t) => { const m = ADJ.exec(t); return m && !/^(meg|en|et|ei|deg|men|etter|igjen|siden|noen)$/.test(m[2]) ? m[0].trim() : null; };

const BAD = /undefined|NaN|\[object|null|�/;
/** Sámi life, method names and brands have no place on these pages */
const FORBID = /(?<!\p{L})(kilt\w*|snø-?(?:hule|tunnel|grotte)\p{L}*|(?:grave?r?|krype?r?|krøp) (?:seg )?(?:inn |ned )?(?:i|under) snø\p{L}*)|\b(lappisk|sameland|salto|zeppelin|ordriket|fabel 8|lego|disney|langsom(?=\s*,\s*sakte))\b/iu;
const NYNORSK = new Set(['G2-183', 'G2-182']);
/** a two-way task whose answers are all of one kind can be done without reading */
const KIND = { lengde: (k) => k, sjkj: (k) => k, hord: (k) => k, tone: (k) => k, figur: (k) => k, art: (k) => k, hvorsvar: (k) => k, jobb: (k) => k, nylyd: (k) => k };
function checkPage(id, lv, v, html, extra, T) {
  const w = `${id} L${lv} copy ${v}`, $ = cheerio.load(html, null, false), root = $('[data-no-stage]').first(), lessonSteg = stegOf(id), pageSteg = Number(root.attr('data-no-stage'));
  ok(root.length === 1, `${w}: no root`); ok(pageSteg <= lessonSteg, `${w}: the page counts on steg ${pageSteg}, the list gives ${lessonSteg}`);
  const together = new Set($('[data-no-together]').map((i, e) => norm($(e).attr('data-no-together'))).get());
  if (pageSteg < 17) $('[data-no-read="1"]').each((i, e) => wordsIn($(e).text()).filter((q) => q.length > 1).forEach((q) => { const n = steg(q); ok(n <= lessonSteg || KNOWN.has(norm(q)) || family(norm(q), together), `${w}: the child reads «${q}» (steg ${n}, the lesson is at ${lessonSteg}) outside the frame «sammen først»`); }));
  ok($('[data-s1-slot]').length === 0, `${w}: an open slot`);
  const $c = cheerio.load(html.replace(/</g, ' <'), null, false); $c('style, script').remove(); const txt = $c.root().text().replace(/\s+/g, ' '); ok(!BAD.test(txt), `${w}: broken text`); ok(!FORBID.test(txt), `${w}: a forbidden word`);
  const tips = cheerio.load((extra || []).map((p) => p.bodyHtml.replace(/</g, ' <')).join(' '), null, false).root().text().replace(/\s+/g, ' ');
  if (!NYNORSK.has(id)) for (const [where, s] of [['the page', txt], ['the teacher page', tips]]) { const m = /(?:^|[^\p{L}«])ei (?!og |er |eller |som |i |sies |høres |står |med |eg |først |egn |uttales |\d)([\p{Ll}]{2,})/u.exec(s); ok(!m, `${w}: «ei ${m && m[1]}» on ${where}: the pack writes «en» in the indefinite form`); }
  if (!NYNORSK.has(id)) { const h = nakedAdj(txt); ok(!h, `${w}: «${h}»: the adjective has no ending`); }
  ok(!/kommer etter (?!at |dere |skolen)/.test(tips), `${w}: «kommer etter»: everyone later in the story fits; say «rett etter»`);
  $c('*').contents().each((i, e) => { if (e.type === 'text') ok(!/[a-zæøå] I [a-zA-ZÆØÅæøå]/.test(e.data.replace(/boka I fjæra/g, '')), `${w}: the small word i with a capital inside a sentence`); });
  const ctx = { $, text: txt, perm: {}, permN: {}, dictated: id === 'G2-709', bang: (a) => (OR.TEGN.find((x) => x[0] === a) || OR.SAMTALE.flat().find((x) => x[0] === a) || [])[1] === '!', poem: id === 'G2-674' ? LY.VERS.find((x) => txt.includes(x.v[0][0].slice(0, 25)) || txt.includes(x.t)) : null };
  const inst = withLevelInstruction(resolveStrings(id, 'no', types[id]), id, lv, 'no');
  for (const [where, s] of [['the page', `${txt} ${inst.instruction}`], ['the teacher page', tips]]) { ok(!/[.!?…][,;](?!\d)/.test(s), `${w}: «.,» on ${where}: ${(/.{0,25}[.!?…][,;](?!\d).{0,10}/.exec(s) || [])[0]}`); const m = ORDERWORD.exec(s); ok(!m, `${w}: an order word before a command on ${where}: «${m && m[0].trim()}»`); const f = wrongForm(s); ok(!f, `${w}: a wrong form on ${where}: «${f}»`); }
  $('[style*="#C2161C"]').each((i, e) => ok(/text-decoration:\s*underline|border/.test($(e).attr('style')), `${w}: red letters without a line under them: ${$(e).text()}`));
  leaks(id, lv, w, $, inst); if (T && v <= 5) T.same(id, lv, v, $);
  const kinds = {}, order = [];
  $('[data-c3-item]').each((i, e) => {
    const $e = $(e), key = $e.attr('data-c3-key'), o = $e.find('[data-c3-opt]'), r = o.filter((j, x) => $(x).attr('data-c3-right') === '1'), names = o.map((j, x) => $(x).attr('data-c3-opt')).get(), c = $e.attr('data-no-calc');
    if (o.length && !$e.attr('data-c3-multi')) {
      ok(r.length === 1, `${w}: ${r.length} right options (${key})`); ok(new Set(names).size === names.length, `${w}: an option twice: ${names.join(' | ')}`); ok(r.length !== 1 || norm($(r[0]).attr('data-c3-opt')) === norm(key), `${w}: key ${key} is not the right option`);
      const at = o.index(r[0]); order.push(at);
      if (T) { const g = `${id}|${lv}|${(c || '').split(':')[0]}|${o.length}`; (T.pos[g] = T.pos[g] || Array(o.length).fill(0))[at]++; if (o.length > 1 && names.every((x) => /[a-zæøå]{2}/i.test(x)) && !!KIND[(c || '').split(':')[0]] && $e.find('img, svg').length < 2) { const L = names.map((x) => x.length), mx = Math.max(...L); const q = T.len[g] = T.len[g] || [0, 0]; q[1]++; if (L[at] === mx && L.filter((x) => x === mx).length === 1) q[0]++; } }
    } else if (o.length) ok(/1/.test(key) && names.every((x, j) => (key[j] === '1') === ($(o[j]).attr('data-c3-right') === '1')), `${w}: marks ${key}`);
    ok(key !== undefined && key !== '', `${w}: an item without a key`);
    if (c) { const own = calc(id, c, key, $e, w, ctx), ck = c.split(':')[0]; if (T) (own ? T.own : T.free).add(ck); if (KIND[ck]) (kinds[ck] = kinds[ck] || []).push(String(KIND[ck](key))); }
  });
  for (const [k, l] of Object.entries(kinds)) if (l.length > 3) ok(new Set(l).size > 1, `${w}: ${k}: all ${l.length} answers are of one kind (${l[0]})`);
  for (const [k, l] of Object.entries(ctx.perm)) ok(l.slice().sort().join('') === Array.from({ length: ctx.permN[k] }, (x, j) => j + 1).join('').slice(0, l.length) || l.length < ctx.permN[k], `${w}: ${k}: the numbers ${l.join(' ')}`);
  if (ctx.abc) { const s = ctx.abc.slice().sort((x, y) => x[0].localeCompare(y[0], 'no')); s.forEach((x, j) => ok(x[1] === j + 1, `${w}: ${x[2]} is number ${j + 1} by surname, the key says ${x[1]}`)); }
  if (id === 'G2-672') ok(!dates(txt, 2027).length, `${w}: ${dates(txt, 2027)[0]} is another weekday in 2027`);
  const ex = (extra || []).map((p) => p.bodyHtml).join(' '); ok(/Hva lærer eleven\?/.test(tips) && ex.length > 250, `${w}: no teacher page`);
  ok(!FORBID.test(tips), `${w}: a forbidden word on the teacher page`); ok(!BAD.test(tips), `${w}: broken text on the teacher page`);
  return order.join(' ');
}
/* ------------------------------------------------ 4. the answer is read nowhere else on the sheet */
const LEAK = { skrives: 1, staves: 1, bokst: 1, lydst: 1, tale: 1, talesetn: 1, rett: 1, diktat: 1, overskrift: 1, tobet: 1, byde: 1, eig: 1, kset: 1, dset: 1, betyr: 0 /* the text of the page explains the word: finding it there is the task */, skilt: 1, replikk: 0, sset: 1, form1: 1, form2: 1, form3: 1, bform: 1, bgrad: 1, stum: 1, mangler: 1, steg: 0, sisteord: 0 };
const LEAK_OK = { 'G2-737|1|mangler': 'three fixed answers in every row', 'G2-707|3|kset': 'the words to choose from stand under the sentences' };
function leaks(id, lv, w, $, inst) {
  { /* the doubled letters the child has to find must not stand in another word (title, next sentence) */
    const pg = $.root().clone(); pg.find('style, script').remove(); const tx = norm(pg.html().replace(/<[^>]*>/g, ' ')).replace(/&[a-z]+;/g, ' ');
    $('[data-no-calc^="rettsetn"]').each((i, e) => norm($(e).attr('data-c3-key')).split(/[^\p{L}]+/u).filter((x) => x.length > 3).forEach((x) => { const d = /^(.*?([^aeiouyæøå])\2)/.exec(x); if (d && !new RegExp(`(^|[^\\p{L}])${x}(?!\\p{L})`, 'u').test(tx)) ok(!tx.includes(d[1]), `${w}: «${d[1]}» of the answer «${x}» can be read elsewhere on the sheet`); }));
  }
  $('[data-c3-item][data-no-calc]').each((i, e) => {
    const c = $(e).attr('data-no-calc'), k = c.split(':')[0], a = c.slice(k.length + 1); if (!LEAK[k] || LEAK_OK[`${id}|${lv}|${k}`]) return;
    const key = $(e).attr('data-c3-key'); let q = ['bokst', 'lydst', 'eig'].includes(k) ? (k === 'lydst' || k === 'eig' ? a : a.includes('_') ? a.replace('_', key) : '') : key; q = norm(q).replace(/[.!?]$/, ''); if (q.length < 3) return;
    const own = $(e).closest('.l2-card'), rest = $.root().clone(); rest.find('style, script').remove();
    rest.find('[data-c3-item]').each((j, x) => { if (j === i) $(x).attr('data-out', '1'); }); const me = rest.find('[data-out]'); (me.closest('.l2-card').length ? me.closest('.l2-card') : me).remove(); void own;
    const t = norm(`${rest.html().replace(/<[^>]*>/g, ' ')} | ${inst.title || ''} | ${inst.instruction || ''}`).replace(/&[a-z]+;/g, ' ').replace(/\s+/g, ' ');
    ok(!new RegExp(`(^|[^\\p{L}])${q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?!\\p{L})`, 'u').test(t), `${w}: the answer «${q}» (${k}) can be read elsewhere on the sheet`);
  });
  $('[data-c3-item]').each((i, e) => { const o = $(e).find('[data-c3-opt]'), r = o.filter((j, x) => $(x).attr('data-c3-right') === '1'), f = o.not(r); if (r.length !== 1 || !f.length) return; const st = (x) => String($(x).attr('style') || '').replace(/(min-)?width:[^;]*;?|\s/g, '') + '|' + ($(x).attr('class') || ''); ok(f.toArray().some((x) => st(x) === st(r[0])), `${w}: the right option looks different from the others`); });
}
/** what two copies after each other share: the questions of the items */
function sameness() { const m = {}; const f = (id, lv, v, $) => { (m[`${id} L${lv}`] = m[`${id} L${lv}`] || {})[v] = new Set($('[data-c3-item][data-no-calc]').map((i, e) => $(e).attr('data-no-calc')).get().filter((c) => !FAST.has(c.split(':')[0]))); }; f.m = m; return f; }
const FAST = new Set(['regel', 'antall', 'plakat', 'nettdel', 'nettord', 'inv', 'konv', 'steg', 'stegnr', 'tre', 'del', 'bok', 'jobb', 'side', 'alfabet', 'mangler', 'abc', 'linjenr', 'felt']);
/** pages on a sound that few pictures have: how much two copies may share there */
const FEW = { 'G2-719': 0.45, 'G2-707': 0.4, 'G2-872': 0.4, 'G2-720': 0.4, 'G2-721': 0.67, 'G2-176': 0.6, 'G2-182': 0.67, 'G2-183': 0.4 };
function sameCheck(m) { for (const [k, c] of Object.entries(m)) for (const v of [1, 2, 3, 4]) { const a = c[v], b = c[v + 1]; if (!a || !b || a.size < 3) continue; const s = [...a].filter((x) => b.has(x)).length / Math.min(a.size, b.size); ok(s <= (FEW[k.split(' ')[0]] || 0.34), `${k}: copies ${v} and ${v + 1} share ${Math.round(s * 100)} % of the questions`); } }
function tells(T) {
  for (const [k, l] of Object.entries(T.pos)) { const n = l.reduce((a, b) => a + b, 0); if (n >= 200) ok(Math.max(...l) / n < (l.length === 2 ? 0.66 : 1 / l.length + 0.22), `tell of place: ${k}: ${l.join('/')}`); }
  for (const [k, [a, n]] of Object.entries(T.len)) if (n >= 200 && !/ikkeord/.test(k) /* the options are the words of the bubble itself */) ok(a / n < 0.72, `the right option is the only longest one: ${k}: ${a} of ${n}`);
}

(async () => {
  registry(); texts(); inflection(); const T = { same: sameness(), pos: {}, len: {}, own: new Set(), free: new Set() }; let built = 0;
  for (const id of IDS) for (const lv of [1, 2, 3]) {
    if (!types[id]) continue; const copies = new Set(), ord = [];
    for (let v = 1; v <= SEEDS; v++) { let r; try { r = build(id, lv, v); } catch (e) { ok(false, `${id} L${lv} copy ${v}: ${e.message}`); continue; } built++; let o = ''; try { o = checkPage(id, lv, v, r.bodyHtml, r.extraPages, T); } catch (e) { ok(false, `${id} L${lv} copy ${v}: the gate stops: ${e.message}`); } if (v <= 5) copies.add(r.bodyHtml); if (v <= 2) ord.push(o); }
    if (SEEDS >= 5) ok(copies.size === 5, `${id} L${lv}: only ${copies.size} of five copies differ`);
    if (ord.length === 2 && ord[0].split(' ').length >= 3) ok(ord[0] !== ord[1], `${id} L${lv}: copies 1 and 2 share the answer order ${ord[0]}`);
  }
  if (SEEDS >= 5) sameCheck(T.same.m); if (SEEDS >= 100) tells(T); console.log(`pages: ${built} built, ${pass} checks, ${fails} faults; ${T.own.size} kinds of items checked by a rule${T.free.size ? ', by the option check only: ' + [...T.free].join(' ') : ''}`);

  let poisons = 0, killed = 0, controls = 0, clean = 0;
  const judge = (name, fn, re) => { sink = []; fn(); const got = sink; sink = null; if (re === null) { controls++; if (!got.length) clean++; else { fails++; console.log(`FAIL control ${name}: ${got[0]}`); } } else { poisons++; if (got.some((m) => re.test(m))) killed++; else { fails++; console.log(`FAIL poison not killed: ${name}${got.length ? ' (' + got[0] + ')' : ''}`); } } };
  const poisoned = (id, lv, mut) => { const r = build(id, lv, 1), $ = cheerio.load(r.bodyHtml, null, false); let ex = r.extraPages; if (mut) { const x = mut($); if (x) ex = x; } checkPage(id, lv, 1, $.html(), ex, null); };
  if (!NO_POISON && !ONLY.length) {
    for (const id of IDS) for (const lv of [1, 2, 3]) judge(`${id} L${lv}`, () => poisoned(id, lv), null);
    const P = (n, id, lv, mut, re) => judge(n, () => poisoned(id, lv, mut), re), flip = (e, k) => { e.attr('data-c3-key', k); }, c1 = ($, p) => { const e = $(`[data-no-calc^="${p}"]`).first(); if (!e.length) throw new Error('poison finds no ' + p); return e; };
    const swap = (e) => { const x = e.find('[data-c3-right="0"]').first(); e.find('[data-c3-right="1"]').attr('data-c3-right', '0'); x.attr('data-c3-right', '1'); flip(e, x.attr('data-c3-opt')); };
    const SW = (n, id, lv, p, re = /the gate finds|the bank says|: key /) => P(n, id, lv, ($) => { swap(c1($, p)); }, re), KEY = (n, id, lv, p, k, re = /the gate finds|the bank says|: key /) => P(n, id, lv, ($) => { const e = c1($, p); flip(e, typeof k === 'function' ? k(e.attr('data-c3-key')) : k); }, re);
    P('two right options', 'G2-703', 1, ($) => { c1($, 'lengde').find('[data-c3-right="0"]').attr('data-c3-right', '1'); }, /right options/);
    P('no right option', 'G2-703', 1, ($) => { c1($, 'lengde').find('[data-c3-right="1"]').attr('data-c3-right', '0'); }, /0 right options/);
    P('an option twice', 'G2-725', 1, ($) => { const it = c1($, 'tegn').find('[data-c3-right="0"]'); it.eq(1).attr('data-c3-opt', it.eq(0).attr('data-c3-opt')); }, /option twice/);
    P('a word before its steg', 'G2-714', 1, ($) => { $('[data-no-read="1"]').first().text('Gjesten kjøper skjegg.'); }, /reads «(Gjesten|kjøper|skjegg)»/);
    P('an open slot', 'G2-727', 1, ($) => { $('[data-no-stage]').append('<div data-s1-slot="x"></div>'); }, /slot/);
    P('a forbidden word', 'G2-727', 1, ($) => { $('[data-no-stage]').append('<span> Salto </span>'); }, /forbidden/);
    P('broken text', 'G2-727', 1, ($) => { $('[data-no-stage]').append('<span>undefined</span>'); }, /broken text/);
    P('no teacher page', 'G2-727', 1, () => [{ bodyHtml: '' }], /no teacher page/);
    P('«ei» in bokmål', 'G2-727', 1, ($) => { $('[data-no-stage]').append('<span>Jeg har ei bok.</span>'); }, /«ei bok»/);
    P('an adjective without its ending', 'G2-177', 1, ($) => { $('[data-no-stage]').append('<span>Den modig musa løper.</span>'); }, /the adjective has no ending/);
    P('a capital i inside a sentence', 'G2-726', 1, ($) => { $('[data-no-stage]').append('<span>Hun er I Danmark.</span>'); $('[data-no-stage]').append('<span>hun er I byen</span>'); }, /with a capital/);
    P('everyone comes after', 'G2-715', 1, () => [{ bodyHtml: '<p>Hva lærer eleven?</p><p>Hvem kommer etter musa?</p>' + 'x'.repeat(260) }], /rett etter/);
    P('an item without a key', 'G2-703', 1, ($) => { c1($, 'lengde').attr('data-c3-key', ''); }, /without a key/);
    P('all answers of one kind', 'G2-703', 1, ($) => { $('[data-no-calc^="lengde:"]').each((i, e) => { if ($(e).attr('data-c3-key') === 'kort') $(e).remove(); }); }, /lengde: all \d+ answers are of one kind/);
    SW('a wrong length', 'G2-703', 1, 'lengde'); KEY('a wrong dot', 'G2-703', 3, 'lkles', (k) => (/strek/.test(k) ? k.replace('strek', 'prikk') : k.replace('prikk', 'strek')));
    KEY('a wrong odd word', 'G2-703', 3, 'ikkelik', 'sur', /same length|not right|: key /); SW('a wrong spelling', 'G2-704', 1, 'skrives'); SW('a wrong word of the pair', 'G2-706', 1, 'par'); SW('a wrong k word', 'G2-707', 2, 'kset'); SW('a wrong m word', 'G2-708', 1, 'emm');
    KEY('a wrong letter', 'G2-704', 2, 'bokst', (k) => (k.length === 2 ? k[0] : k + k), /not a right spelling|a word too/); SW('a wrong full stop', 'G2-725', 1, 'tegn'); KEY('a month with a capital', 'G2-726', 2, 'storliten', 'Juli', /capital wrong/);
    P('a weekday marked as a name', 'G2-726', 1, ($) => { const e = c1($, 'navn'); flip(e, e.attr('data-c3-key').replace(/[01]/g, (x) => (x === '1' ? '0' : '1'))); }, /marks|is marked/);
    KEY('a sentence without its full stop', 'G2-726', 3, 'storsetn', (k) => k.slice(0, -1), /not a sentence written right/); SW('a wrong binding word', 'G1-594', 1, 'bind');
    SW('a wrong new sound', 'G2-719', 1, 'nylyd'); SW('a wrong sj spelling', 'G2-720', 1, 'lydst'); SW('a wrong kj spelling', 'G2-721', 1, 'lydst'); SW('sj for kj', 'G2-723', 1, 'sjkj'); SW('skinn for kinn', 'G2-723', 1, 'skpar');
    KEY('a wrong order of surnames', 'G2-663', 2, 'alfabet', (k) => String((Number(k) % 4) + 1), /by surname/); SW('a wrong shelf', 'G2-663', 1, 'hylle'); KEY('a wrong number in the story', 'G2-715', 1, 'tre', (k) => String((Number(k) % 3) + 1), /the numbers/);
    SW('a wrong answer to the text', 'G2-714', 1, 'spm'); KEY('a wrong line', 'G2-714', 1, 'linje', '9'); SW('on the line or between', 'G2-714', 2, 'hvorsvar'); SW('a wrong trait', 'G2-734', 2, 'trekk'); SW('looks for is', 'G2-734', 1, 'figur');
    SW('a wrong j spelling', 'G2-722', 1, 'staves'); SW('a silent d heard', 'G2-872', 1, 'hord'); KEY('a wrong short word', 'G2-872', 2, 'dfam', 'mat', /not the short word/); SW('hv for v', 'G2-176', 1, 'staves'); KEY('a wrong question word', 'G2-176', 2, 'hvsp', 'Hvemt'); SW('a silent t left out', 'G2-177', 1, 'staves'); SW('a wrong word with -ig', 'G2-177', 1, 'ig');
    SW('ei for eg', 'G2-178', 2, 'eig'); SW('å for o', 'G2-179', 1, 'staves'); KEY('a word not in the sentence', 'G2-180', 1, 'setnhull', 'elg', /not in the sentence/); SW('a wrong small word', 'G2-921', 1, 'husk'); SW('the unkind sentence', 'G2-659', 1, 'be'); SW('glad for sad', 'G2-181', 1, 'tone'); SW('the unkind message', 'G2-181', 2, 'beskjed'); SW('a wrong card', 'G2-730', 1, 'kort');
    SW('en for et', 'G2-717', 1, 'art'); SW('a wrong definite form', 'G2-717', 1, 'bform'); KEY('a wrong plural', 'G2-717', 3, 'form2', 'hunden'); SW('størst for større', 'G2-718', 2, 'grad'); KEY('a wrong comparison', 'G2-718', 3, 'bgrad', 'godere'); SW('a word taken apart', 'G2-001', 2, 'sset', /not one word|: key /); KEY('a wrong word put together', 'G2-001', 1, 'sett', 'ball fot'); SW('the other meaning', 'G2-724', 1, 'tobet');
    P('two rhymes', 'G2-674', 1, ($) => { const e = c1($, 'rim'); e.find('[data-c3-right="0"]').first().attr('data-c3-opt', 'x' + tail(e.attr('data-no-calc').slice(4))); }, /options rhyme/); SW('no rhyme', 'G2-674', 1, 'rim', /does not rhyme/); KEY('a wrong number of verses', 'G2-674', 1, 'antall', '5'); KEY('a wrong count of the line', 'G2-768', 2, 'ganger', '2'); SW('a wrong last word', 'G2-675', 1, 'sisteord');
    SW('talk for writing', 'G2-729', 1, 'tale'); SW('a wrong word for not', 'G2-182', 1, 'ikkeord'); SW('a wrong twin', 'G2-183', 1, 'tvilling'); SW('a wrong picture in the nynorsk text', 'G2-183', 1, 'spm');
    KEY('a wrong page', 'G2-738', 1, 'side', '99'); KEY('a wrong page in the register', 'G2-738', 3, 'register', '99'); SW('a wrong heading', 'G2-739', 1, 'avsnitt'); KEY('a wrong step', 'G2-740', 1, 'steg', (k) => String((Number(k) % 4) + 1), /the numbers/); SW('rører for rør', 'G2-741', 1, 'byde');
    SW('a wrong fact of the invitation', 'G2-672', 1, 'inv', /not in the invitation|: key /); SW('the wrong thing missing', 'G2-672', 3, 'invmangler', /missing on the page/); KEY('a wrong line on the envelope', 'G2-673', 1, 'konv', '9'); KEY('a wrong part of the poster', 'G2-661', 1, 'plakat', '7'); SW('a wrong heading of the poster', 'G2-661', 1, 'overskrift'); SW('author for illustrator', 'G2-716', 1, 'bok'); SW('a wrong job', 'G2-716', 1, 'jobb'); KEY('a wrong copy', 'G2-642', 1, 'avskrift', 'et runt bor');
    const add = (s) => ($) => { $('[data-no-stage]').append(`<span>${s}</span>`); };
    P('the answer in a caption', 'G2-704', 1, ($) => { add(c1($, 'skrives').attr('data-c3-key'))($); }, /can be read elsewhere/); P('the doubled letters in the title', 'G2-737', 1, ($) => { const x = norm(c1($, 'rettsetn').attr('data-c3-key')).split(/[^\p{L}]+/u).concat(norm($('[data-no-calc^="rettsetn"]').eq(1).attr('data-c3-key')).split(/[^\p{L}]+/u)).find((y) => ['hatt', 'sokk', 'hytta', 'bussen', 'sopp'].includes(y)); add(x + 'turen')($); }, /of the answer/); P('the answer in the box of another task', 'G2-722', 1, ($) => { add('Fargelegg ' + c1($, 'staves').attr('data-c3-key') + '.')($); }, /can be read elsewhere/); P('the heading of the poster read above', 'G2-661', 1, ($) => { add(c1($, 'overskrift').attr('data-c3-key'))($); }, /can be read elsewhere/);
    P('the right option in another colour', 'G2-703', 1, ($) => { const e = c1($, 'lengde').find('[data-c3-right="1"]'); e.attr('style', (e.attr('style') || '') + ';color:#C2161C;text-decoration:underline'); }, /looks different/);
    P('red letters without a line', 'G2-703', 1, ($) => { $('[data-no-stage]').append('<span style="color:#C2161C">kk</span>'); }, /without a line under them/);
    P('a full stop and a comma', 'G2-727', 1, add('Vi leser., og vi skriver.'), /«\.,»/); P('a full stop and a comma in the key', 'G2-727', 1, () => [{ bodyHtml: '<p>Hva lærer eleven?</p><p>1a: Hun ler., Han gråter.</p>' + 'x'.repeat(260) }], /«\.,» on the teacher page/);
    P('an order word before a command', 'G2-741', 1, add('Først hell litt saft i et glass.'), /order word before a command/); P('mer for flere', 'G2-718', 1, add('Jeg har mer epler enn deg.'), /a wrong form/); P('lengre for lenger', 'G2-718', 1, add('Han bor lengre borte.'), /a wrong form/); P('lenger for lengre', 'G2-718', 1, add('Hun har lenger hår.'), /a wrong form/); P('mye for mange', 'G2-718', 1, add('Vi har mye bøker.'), /a wrong form/);
    P('a snow cave', 'G2-733', 1, add('De bygde en snøhule.'), /forbidden/); P('a snow tunnel', 'G2-728', 1, add('Mia krøp inn i snøen.'), /forbidden/); P('kilt', 'G2-723', 1, add('en kilt'), /forbidden/);
    judge('right forms', () => ['Først: Hell litt saft.', 'Hell først litt saft.', 'Hun har lengre hår.', 'Han bor lenger borte.', 'Så legger vi osten på.'].forEach((s) => { ok(!wrongForm(s) && !ORDERWORD.exec(s), 'form ' + s); }), null);
    judge('forms of mye', () => { const x = SN.UREG.find((y) => IRR[y[0]]), old = x[1]; x[1] = 'xx'; inflection(); x[1] = old; }, /the forms of/);
    judge('copies alike', () => sameCheck({ 'G2-703 L1': { 1: new Set(['a', 'b', 'c']), 2: new Set(['a', 'b', 'd']) } }), /share 67 %/); judge('copies not alike', () => sameCheck({ 'G2-703 L1': { 1: new Set(['a', 'b', 'c']), 2: new Set(['a', 'e', 'd']) } }), null);
    judge('tell of length, two options', () => tells({ pos: {}, len: { 'x|1|a|2': [800, 1000] } }), /only longest/);
    judge('a wrong weekday', () => dates('lørdag 6. juni', 2027).forEach((d) => ok(false, 'weekday ' + d)), /weekday/); judge('a right weekday', () => dates('lørdag 5. juni', 2027).forEach((d) => ok(false, 'weekday ' + d)), null);
    judge('a title half too long', () => ok(!longHalf('K og g: to\u00a0lyder\u00a0som\u00a0hører\u00a0sammen\u00a0med\u00a0alle').length, 'too long'), /too long/);
    judge('a page before its lesson', () => { const l = [...LESSONS.filter((p) => pagesOf(p).includes('G2-872')), ...LESSONS]; ok(stegOf('G2-872', l) === 17 && stegOf('G2-721', [...LESSONS].reverse()) < 15, 'moved'); }, /moved/);
    judge('tell of place', () => tells({ pos: { 'x|1|a|3': [900, 50, 50] }, len: {} }), /tell/); judge('tell of length', () => tells({ pos: {}, len: { 'x|1|a|3': [800, 1000] } }), /only longest/); judge('no tell', () => tells({ pos: { 'x|1|a|3': [340, 330, 330] }, len: { 'x|1|a|3': [300, 1000] } }), null);
  }

  if (!NO_RENDER) {
    const puppeteer = require(require.resolve('puppeteer', { paths: [WG] })), { renderInstance } = require(path.join(WG, 'render', 'render-instance.js')), { runLints } = require(path.join(WG, 'qa', 'lints.js'));
    const OUTD = path.join(require('os').tmpdir(), 'verify-no-lit-2'); fs.mkdirSync(OUTD, { recursive: true });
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
        const id = 'G2-703'; await shot(id, 1, 1); const b0 = await pg.evaluate(() => document.querySelector('main.ws-body').innerHTML);
        const vfy = async () => [].concat(await types[id].verify(pg), await runLints(pg, { gradeBand: 'G2' }), await clipped()).map((x) => (typeof x === 'string' ? x : JSON.stringify(x)));
        const c0 = await vfy(); controls++; if (!c0.length) clean++; else { fails++; console.log('FAIL control of the rendered page: ' + c0[0]); }
        const PR = async (name, fn, re) => { await pg.evaluate((h) => { document.querySelector('main.ws-body').innerHTML = h; }, b0); await pg.evaluate(fn); const got = await vfy(); poisons++; if (got.some((x) => re.test(x))) killed++; else { fails++; console.log(`FAIL poison not killed: ${name} (${got[0] || 'nothing'})`); } };
        await PR('stack too tall', () => { const d = document.createElement('div'); d.setAttribute('data-dk-box', ''); d.style.cssText = 'height:260px;width:100px;flex:none;background:#F5E9D2'; document.querySelector('[data-dk]').appendChild(d); }, /stack|below|body/);
        await PR('stack too short', () => { const r = document.querySelector('[data-dk]'); r.style.minHeight = '0'; const d = [...r.children].filter((c) => c.tagName !== 'STYLE'); d.slice(1).forEach((c) => c.remove()); }, /stack/);
        await PR('a title that breaks inside a word', () => { document.querySelector('.ws-title').textContent = 'Setningeneeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee'; }, /title breaks inside a word/);
        await PR('a colour outside the palette', () => { document.querySelector('[data-dk] .no-t').insertAdjacentHTML('beforeend', '<svg width="6" height="6" viewBox="0 0 6 6"><rect width="6" height="6" fill="#12AB56"/></svg>'); }, /palette|colou?r/);
      }
    } finally { try { await browser.close(); } catch (e) { /* closed */ } }
  }
  if (!NO_POISON && !ONLY.length) console.log(`poisons: ${killed}/${poisons} killed; controls: ${clean}/${controls} clean`);
  for (const [k, n] of seenMsg) if (n > 1 && seenMsg.size < 30) console.log(`  x${n} ${k.slice(0, 110)}`);
  console.log(fails ? `verify-no-lit-2: ${fails} fault(s)` : 'verify-no-lit-2: all checks pass'); process.exit(fails ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
