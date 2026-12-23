#!/usr/bin/env node
/**
 * verify-no-lit-3.js: the gate of Batch no-lit-3 (Daily Teaching System, Norwegian language of 3. trinn, 2026-12-22): the twelve types
 * G3-151 … G3-163 and the Norwegian pages of 83 existing types (types/_shared/native/no.lit-3.js).
 *
 *   1 registry   every type loads with its Norwegian page, exercise type in the taxonomy, title <= 70 and unique in Norwegian, three level
 *                instructions, description 120-170, its teaching point; every lesson of the list has a page, except the held Sámi lesson
 *   2 pages      every copy (--seeds a level): one right option, no option twice, the key = the marked option, no open slot, a teacher page
 *                with the key; copies 1-5 differ, neighbours share at most a third of their questions, copies 1 and 2 no answer order
 *   3 answers    worked out by the gate: the forms of nouns, adjectives and verbs from Bokmålsordboka (data/literacy/no-lit-3-ordbok.js),
 *                alphabetical order, counted commas, tenses, capitals, hv/kv, the number of differences between bokmål and nynorsk; every
 *                other closed question must have the same answer on every page it stands on
 *   4 tells      the place of the right option over all copies, the right option the only longest one, a right option that looks different,
 *                the answer readable elsewhere on the sheet
 *   5 language   «en» with a feminine noun of the pack and «ei» with a masculine one, an adjective without its ending, «.,», lengre/lenger,
 *                mye/mange, og/å, da/når, «men» without its comma, a comma before the last «og» of a list, forbidden words
 *   6 poisons    every check fed a broken page must fail; the clean pages must pass
 *   7 --heights  the printed height of EVERY copy of the wave (620-740 px), with two poisons
 *
 *   node scripts/worksheet-gen/qa/verify-no-lit-3.js [--seeds=400] [--only=G3-151,…] [--no-poison]      |      --heights [--only=…]
 */
'use strict';
const fs = require('fs'), path = require('path');
const WG = path.join(__dirname, '..'), REPO = path.join(WG, '..', '..');
const cheerio = require(require.resolve('cheerio', { paths: [WG, REPO] }));
const { makeRng, instanceSeed } = require(path.join(WG, 'lib', 'rng.js'));
const { loadType } = require(path.join(WG, 'lib', 'load-types.js'));
const { resolveStrings, withLevelInstruction } = require(path.join(WG, 'i18n', 'strings.js'));
const OB = require(path.join(WG, 'data', 'literacy', 'no-lit-3-ordbok.js'));
const NATIVE = require(path.join(WG, 'types', '_shared', 'native', 'no.lit-3.js')), OWN = require(path.join(WG, 'types', '_shared', 'no-lit-3-new.js')).IDS;
const args = process.argv.slice(2), opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const SEEDS = Number(opt('seeds', '400')), ONLY = opt('only', '').split(',').filter(Boolean), NO_POISON = args.includes('--no-poison');
const POINT = { 'G3-151': 'noun-four-forms', 'G3-152': 'past-tense-endings', 'G3-163': 'verb-table', 'G3-153': 'e-or-ae', 'G3-154': 'double-consonant-before-ending', 'G3-155': 'da-or-naar', 'G3-156': 'comma-before-men', 'G3-157': 'wordplay', 'G3-158': 'song-lyrics', 'G3-159': 'bokmaal-nynorsk-words', 'G3-160': 'bokmaal-nynorsk-sentences', 'G3-161': 'read-nynorsk', 'G3-162': 'nordic-neighbours' };
const ALL = [...Object.keys(NATIVE), ...OWN], IDS = ALL.filter((k) => !ONLY.length || ONLY.includes(k));
let fails = 0, pass = 0, sink = null, ruled = 0; const seenMsg = new Map();
const ok = (c, msg) => { if (c) { pass++; return true; } if (sink) { sink.push(msg); return false; } fails++; const k = msg.replace(/copy \d+/, 'copy *'), n = (seenMsg.get(k) || 0) + 1; seenMsg.set(k, n); if (n === 1) console.log('FAIL ' + msg); return false; };
const J = (f) => JSON.parse(fs.readFileSync(f, 'utf8')), norm = (s) => String(s === undefined || s === null ? '' : s).replace(/[\u00ad\u2060]/g, '').replace(/\s+/g, ' ').toLowerCase().trim();

/* ------------------------------------------------ 1. registry */
const types = {}; for (const id of IDS) { try { types[id] = loadType(id); } catch (e) { ok(false, `${id} does not load: ${e.message}`); } }
const G = path.join(REPO, 'frontend', 'content', 'teaching-graph');
const STR = J(path.join(WG, 'i18n', 'strings.no.json')), STREN = J(path.join(WG, 'i18n', 'strings.en.json')), ADD = J(path.join(G, 'type-additions.json')).types, PTS = new Set(J(path.join(G, 'extra-points.json')).points.map((p) => p.tp));
const TAX = J(path.join(REPO, 'frontend', 'config', 'topics-taxonomy.json')).axes['exercise-type'];
const LESSONS = J(path.join(REPO, 'frontend', 'content', 'units', 'lists', 'no-literacy-3.json')).units.flatMap((u) => u.points.map((p) => ({ ...p, unit: u.id })));
/** the lesson on place names in three languages waits for a Sámi reader */
const HELD = new Set(['no-literacy-28']);
/** the maker's verb table (G2-485) refuses Norwegian: every person has one form; the lesson takes the table with the four forms */
const INSTEAD = { 'G2-485': 'G3-163' };
const pagesOf = (p) => { const m = /^no-literacy-(\d+)$/.exec(p.needs || ''); return [...(p.types || []).map((x) => INSTEAD[x] || x), ...(m && !HELD.has(p.needs) ? ['G3-' + (135 + Number(m[1]))] : [])]; };
function registry() {
  const titles = new Map(); for (const [id, s] of Object.entries(STR)) { const t = norm(s.title); titles.set(t, [...(titles.get(t) || []), id]); }
  for (const id of IDS) {
    const t = types[id]; if (!t) continue; const s = STR[id]; if (!ok(!!s, `${id}: no Norwegian strings`)) continue;
    ok(s.title.length <= 70 && titles.get(norm(s.title)).length === 1, `${id}: title too long or used twice: ${s.title}`);
    ok(!/^å/i.test(s.title) && !/(^|\s)-\p{L}/u.test(s.title), `${id}: a title that starts with å or holds «-er»: ${s.title}`);
    ok(!!TAX[t.exerciseType], `${id}: exercise type ${t.exerciseType} not in the taxonomy`);
    const lv = [1, 2, 3].map((l) => withLevelInstruction(resolveStrings(id, 'no', t), id, l, 'no').instruction);
    ok(new Set(lv).size === 3 && lv.every((x) => x && x.length < 111), `${id}: the three level instructions: ${lv.join(' / ')}`);
    const sk = (t.skillSentence || {}).no; ok(sk && sk.full.length >= 120 && sk.full.length <= 170 && sk.short && sk.short.length <= 60 && norm(sk.short) !== norm(s.title), `${id}: description of ${sk ? sk.full.length : 0} characters`);
    ok(!t.onlyLocales || t.onlyLocales.includes('no'), `${id}: Norwegian not among its languages`); ok((t.ageRangeByLocale || {}).no === '8-10', `${id}: the age of the Norwegian page`);
    language(`${id} strings`, [s.title, ...lv, sk ? sk.full + ' ' + sk.short : ''].join(' '), id);
    if (POINT[id]) { ok(ADD[id] === '3:' + POINT[id], `${id}: teaching point in type-additions`); ok(PTS.has('3:' + POINT[id]), `${id}: 3:${POINT[id]} not in extra-points`); ok(!!STREN[id], `${id}: no English strings`); }
  }
  if (ONLY.length) return;
  for (const p of LESSONS) { if (HELD.has(p.needs)) continue; const l = pagesOf(p); ok(l.length > 0, `lesson «${p.title}» has no page`); for (const id of l) { let prints = false; try { const t = loadType(id); prints = !t.onlyLocales || t.onlyLocales.includes('no'); } catch (e) { /* no type */ } ok(prints, `lesson «${p.title}» (${p.unit}): ${id} has no Norwegian page`); } }
  for (const id of ALL) ok(LESSONS.some((p) => pagesOf(p).includes(id)), `${id} stands in no lesson of the list`);
}

/* ------------------------------------------------ 2. the language of the text */
/** Sámi life, method names, brands, unsafe play; «pung» is no word for a purse here */
const FORBID = /(?<!\p{L})(kilt\w*|snø-?(?:hule|tunnel|grotte)\p{L}*|(?:grave?r?|krype?r?|krøp) (?:seg )?(?:inn |ned )?(?:i|under) snø\p{L}*|pung\p{L}*|lappisk|sameland|same(?:r|ne)?|samisk\p{L}*|joik\p{L}*|salto|zeppelin|ordriket|fabel 8|lego|disney|tiktok|snapchat|youtube|roblox|minecraft|indianer\p{L}*|eskimo\p{L}*|neger\p{L}*)(?!\p{L})/iu;
const BAD = /undefined|NaN|\[object|\uFFFD/u;
const FEM = 'bok|barnebok|jakke|lue|lampe|seng|kake|eplekake|klokke|flaske|mus|måke|saks|geit|gås|hytte|strand|natt|stund|ugle|uke|hule|trapp|tann|gulrot|eske|gruve|bølge|jente|øy|høne|hånd|rot|and|klo|tå|datter|ku|bjelle|kiste|gryte|lommelykt|elv|bru|dør';
/** the pages with other languages or talk written down, and the pages whose task is the fault itself */
const OTHER = new Set(['G3-159', 'G3-160', 'G3-161', 'G3-162', 'G3-262', 'G3-986', 'G3-158']);
/* a question for a chapter and the index words that would answer it as well */
const SLEKT = [/drøm/, /geit/, /potet/, /sild/, /hval|spekkhogger/, /tog|lokomotiv|kull/, /i stua|lyspære/, /å fly|propell/, /mel(?!k)|korn/, /hjertet banker|puls/, /blåse|orkan|vindmølle/, /hvordan snø|snøkrystall/, /rydde|plast(?!er)/, /strand/, /energi|sult/, /farger|briller/, /helt alene|sensor/, /tordner|torden/];
const FAULTS = { oga: new Set(['G3-759']), men: new Set(['G3-156']), ramse: new Set(['G3-768']), naar: new Set(['G3-155', 'G3-781']), adj: new Set(['G3-452', 'G3-984']), mer: new Set(['G3-657']) };
const ADJ = /(?:^|[^\p{L}])(?:den|det|de) (\p{L}+(?:ig|som|full|løs)|stor|rød|grønn|svart|hvit|gul|lang|kort|gammel|ny|snill|tynn|varm|kald|myk|glad) (\p{L}+(?:en|a|et|ene))(?!\p{L})/iu;
function language(w, s, id) {
  const hit = (re, why, not) => { const m = re.exec(s); ok(!m || (not && not.test(s.slice(Math.max(0, m.index - 12), m.index + m[0].length))), `${w}: ${why}: «${m && s.slice(Math.max(0, m.index - 12), m.index + m[0].length + 12).trim()}»`); };
  hit(FORBID, 'a forbidden word'); hit(BAD, 'broken text'); hit(/[.!?…][,;](?!\d)/, '«.,»');
  if (OTHER.has(id)) return;
  hit(new RegExp(`(?<![\\p{L}«])en (?:\\p{L}+e?t?r? )?(?:${FEM})(?!\\p{L})`, 'iu'), '«en» with a feminine noun of the pack', /en (og|eller|i|på|om|som|til|med|av|for|der|du|jeg|vi|kan|er|har|får|når|bak|under|over|ved|fra|men|så|hver|et|en|ei|natt til) /i);
  const e = [...s.matchAll(/(?<![\p{L}«])ei (?:(\p{Ll}+) )?(\p{Ll}+)(?!\p{L})/gu)].find((m) => { const n = [m[1], m[2]].find((x) => x && (OB.G[x] || /bok$/.test(x)) && !/^(lita|gammel|ny|rød|grå|stor|god|kald|øde|låst|fattig|listig|tom|smal|høy|lang|svart|felles|ekte|egen|hel|ung)$/.test(x)); return n && !/bok$/.test(n) && !OB.G[n].includes('F'); }); ok(!e, `${w}: «ei» with a noun that is never feminine: «${e && e[0]}»`);
  if (!FAULTS.adj.has(id)) hit(ADJ, 'an adjective without its ending', /(meg|en|et|ei|deg|men|etter|igjen|siden|noen|sett|satt|gjort|hva)$/i);
  hit(/(?:^|[^\p{L}])(lengre (?:borte|unna|vekk|nede?|oppe?|fram|framme|inne?|bak|sør|nord|øst|vest|enn (?:jeg|vi) kan)|lenger (?:hår|hale|hals|bein|tau|vei|arm\p{L}*|navn|tekst|liste)|mye (?:epler|barn|folk som|biler|bøker|venner|dyr|biter|ord)|noe (?:barn|biler|bøker|venner))(?!\p{L})/iu, 'a wrong form');
  if (!FAULTS.oga.has(id)) hit(/(?<!\p{L})(liker|prøver|prøvde|husk|begynte|begynner|glemte|gøy|vanskelig|lurt|lett|slutt|øv på|flink til|lyst til|klarte|klarer|orker|slipper) og (?!\p{L}+(?:r|t|te|de|en|a)(?!\p{L}))(\p{L}+e)(?!\p{L})/iu, '«og» where «å» belongs');
  if (!FAULTS.men.has(id)) hit(/[\p{L}»] men (?!–|e |er |i )/u, '«men» without its comma', /(fordi|derfor|bare|ord\p{L}*|om|med|bruke?|setter|ordet|skriver|likevel|foran|etter|fordi|eller|sier) men /i);
  if (!FAULTS.ramse.has(id)) hit(/\p{L}+, \p{L}+, og \p{L}+[.]/u, 'a comma before the last «og» of a list', /, (så|men|vi|han|hun|det|de|jeg) |, og (vi|han|hun|det|de|jeg|så) /i);
  if (!FAULTS.naar.has(id)) hit(/(?:^|[.!?] )Når (?:jeg|hun|han|vi) (?:var liten|var små|ble født|våknet i natt)/u, '«når» about one time in the past');
  if (!FAULTS.mer.has(id)) hit(/(?<!\p{L})mer (?:snill|stor|fin|glad|kald|varm|høy|rask|gammel|god|søt|rar|sint|tung)(?!\p{L})/iu, '«mer» where the word takes -ere');
}

/* ------------------------------------------------ 3. what the gate knows by itself */
const build = (id, lv, v) => types[id].build({ theme: null, difficulty: lv, locale: 'no', unit: null }, { rng: makeRng(instanceSeed({ typeId: id, theme: null, difficulty: lv, seedEpoch: 1, variant: v, unit: null })), variant: v, seedVariant: v });
const forms = (k, w, tag) => { const o = OB[k][w] || {}; return tag ? Object.entries(o).filter(([t]) => t !== 'g' && tag.test(t)).flatMap((x) => x[1]) : Object.entries(o).filter(([t]) => t !== 'g').flatMap((x) => x[1]); };
const known = (w) => ['N', 'A', 'V'].some((k) => OB[k][w] || Object.keys(OB[k]).some((b) => forms(k, b).includes(w)));
const alts = (key) => norm(key).split(' / ').map((x) => x.replace(/^to (?=\p{L}+$)/u, ''));
/** «boker» and «ander» are plurals of other words with the same spelling */
const HOMO = new Set(['boker', 'bokene']);
const cmp = (a, b) => a.localeCompare(b, 'no'), inPar = (a) => (/\(([^)]+)\)\s*$/.exec(a) || [])[1];
const need = (frase) => (/(^|\s)(et) _/.test(frase) ? /Pos\.Neuter/ : /(^|\s)(den|det|de) _/.test(frase) ? /Pos\.(Def|Plur)/ : /(^|\s)(to|tre|fire|fem|mange|noen|alle|seks) _/.test(frase) ? /Pos\.Plur/ : /Pos\.Masc/);
const plainKey = (k) => /^for eksempel|^eleven |^det finnes flere/i.test(k);
/** the form of the verb a sentence asks for, by its time word or the word before the gap */
const tense = (s) => (/(?<!\p{L})har (du )?_/iu.test(s) ? /^<PerfPart>$/ : /(?<!\p{L})(skal|kan du|å) _/iu.test(s) ? /^Inf$/ : /(?<!\p{L})(i går|i fjor|siden)(?!\p{L})/iu.test(s) ? /^Past$/ : /(?<!\p{L})nå(?!\p{L})/iu.test(s) ? /^Pres$/ : /^$/);
/** a rule returns true/false (the key is right or not) or undefined (no rule); x: other options, S: the page */
const RULE = {
  flertall: (a, k, x) => { const n = /^(?:en|ei|et) (\S+),/.exec(a)[1], p = forms('N', n, /^Plur\.Ind/); return p.includes(k) && x.every((o) => HOMO.has(o) || !p.includes(o)); },
  flskriv: (a, k) => alts(k).every((q) => forms('N', a, /^Plur\.Ind/).includes(q)), flende: (a, k) => alts(k).every((q) => forms('N', a, /^Plur\.Ind/).includes(q)),
  flsetn: (a, k) => { const p = forms('N', inPar(a), /^Plur/); return alts(k).every((q) => p.includes(q)); }, esetn: (a, k) => forms('N', inPar(a), /^Plur\.Ind/).includes(k) && forms('N', inPar(a), /^Plur\.Ind/).length === 1,
  ende: (a, k) => { const p = forms('N', a, /^Plur\.Ind/); return p.length === 1 && a + (/^-/.test(k) ? k.slice(1) : '') === p[0]; },
  form: (a, k) => { const [w, i] = a.split(':'), t = [/^Sing\.Ind/, /^Sing\.Def/, /^Plur\.Ind/, /^Plur\.Def/][Number(i)], b = norm(k).split(' '); if (Number(i) === 0 && !{ en: 'Masc', ei: 'Fem', et: 'Neuter' }[b[0]]) return false; return (Number(i) || OB.N[w].g.includes({ en: 'Masc', ei: 'Fem', et: 'Neuter' }[b[0]])) && forms('N', w, t).includes(b[b.length - 1]); },
  adj: (a, k, x) => { const [f, b] = a.split(':'), p = forms('A', b, need(f)); return p.includes(k) && x.every((o) => !p.includes(o)); }, adjskriv: (a, k) => forms('A', inPar(a), need(a)).includes(k),
  adjform: (a, k) => forms('A', a, /Pos\.(Neuter|Plur)/).includes(k),
  grad: (a, k, x) => { const [b, i] = a.split(':'), p = forms('A', b, Number(i) === 1 ? /^Cmp/ : /^Sup/), m = (Number(i) === 1 ? 'mer ' : 'mest ') + b; return (p.length ? p.includes(k) : k === m) && x.every((o) => !p.includes(o)); },
  gsetn: (a, k) => { const b = inPar(a), p = forms('A', b, / enn /.test(a) ? /^Cmp/ : /^Sup/); return p.length ? p.includes(k) : k === (/ enn /.test(a) ? 'mer ' : 'mest ') + b; },
  iglig: (a, k, x) => known(k) && x.every((o) => !known(o)), igkort: (a, k) => known(k), igsett: (a, k) => known(k), igfrase: (a, k, x) => /^et _/.test(a) && forms('A', k, /Pos\.Neuter/).includes(k) && x.every((o) => !known(o)),
  pret: (a, k) => { const f = a.split(' – ')[1]; return k === (/dde$/.test(f) ? '-dde' : /te$/.test(f) ? '-te' : /de$/.test(f) ? '-de' : '-et') && forms('V', a.split(' – ')[0], /^Past/).includes(f); },
  vtab: (a, k) => { const [w, j] = a.split(':'), p = forms('V', w, [/^Inf$/, /^Pres$/, /^Past$/, /^<PerfPart>$/][Number(j)]); return p.includes(k) && new Set(p).size === 1; },
  vsetn: (a, k, x) => { const t = tense(a), w = Object.keys(OB.V).find((q) => forms('V', q, t).includes(k)); return !!w && x.every((o) => !forms('V', w, t).includes(o)); },
  vskriv: (a, k) => forms('V', inPar(a), tense(a)).includes(k), vfeil: (a, k) => Object.keys(OB.V).some((q) => forms('V', q).includes(k)),
  pretskriv: (a, k) => { const p = forms('V', a, /^Past/); return alts(k).every((q) => p.includes(q)); },
  dobb: (a, k, x) => known(k) && x.every((o) => !known(o)), dobbsetn: (a, k) => known(k), dobbform: (a, k) => known(k) && !/([bdfgklmnprst])\1(?=[^aeiouyæøå])/.test(k),
  abc: (a, k) => { const i = a.indexOf(':'), w = a.slice(0, i), l = a.slice(i + 1).split('/'); return String(l.slice().sort(cmp).indexOf(w) + 1) === k; },
  side: (a, k) => { const [g, w] = a.split(':'); if (!w || !g.includes('/')) return undefined; const [p, q] = g.split('/'); return (cmp(p, w) <= 0 && cmp(w, q) <= 0 ? 'ja' : 'nei') === k; },
  forst: (a, k) => a.split('/').slice().sort(cmp)[0] === k, rekke: (a, k) => { const [w, l] = a.split(':'); return String(l.split('/').slice().sort(cmp).indexOf(w) + 1) === k; },
  komma: (a, k) => String((a.match(/,/g) || []).length) === k,
  tid: (a, k) => ({ før: 'fortid', senere: 'framtid' }[k] || k) === (/(?<!\p{L})(skal|vil|kommer til å)(?!\p{L})/iu.test(a) ? 'framtid' : /^\S+(?: \S+)? (?:\p{L}+(?:te|de|et)|vant|sang|løp|gikk|sto|skrev|så|dro|fikk|var|sov|satt|lå|kom|falt)(?!\p{L})/u.test(a) ? 'fortid' : 'nå'),
  stor: (a, k) => { const L = /^(kari|bergen|italia|mohammed|galdhøpiggen|finnmark|glomma|storgata|hansen|norge|\p{Lu})/iu; const name = NAVN.has(a); void L; return (k === k.toUpperCase() && k !== k.toLowerCase()) === name; },
  kv: (a, k) => a.replace(/^hv/, 'kv') === k && a !== 'hvete' && a !== 'hver',
  ulike: (a, k, x, S) => { const m = S.text.replace(/\s+/g, ' '), i = m.indexOf('bokmål: ' + a), n = /nynorsk: ([^.!?]+)/.exec(m.slice(i)), p = (s) => norm(s).replace(/[.!?]/g, '').split(' '); if (i < 0 || !n) return false; const b = p(a), q = p(n[1]); return b.length === q.length && String(b.filter((w, j) => w !== q[j]).length) === k; },
  replikker: (a, k, x, S) => String(S.$('[data-no-text="1"]').text().split(a.toUpperCase()).length - 1) === k,
  treff: (a, k) => /^[1-4]$/.test(k), hylle: (a, k) => /^[1-9]$/.test(k),
  sersk: (a, k) => k.replace(/ /g, '') === k && k.length > 5, imellom: (a, k) => k.replace(/^[^:]*: /, '').split(', ').every((w) => !/ /.test(w)),
  replikk: (a, k) => /^«[^»]+[,?!]?»,? \p{Ll}+ /u.test(k) && !/[.,]»,? /.test(k),
  oga: (a, k) => { const n = / _+ (\p{L}+)/u.exec(a)[1]; return k === 'å' ? !/(?:[^d]r|te|dde|sa)$/.test(n) || /^(være|gjøre|bytte|vente)$/.test(n) : true; },
};
const NAVN = new Set('kari hansen bergen italia mohammed galdhøpiggen finnmark glomma storgata norge anna ola oslo tromsø danmark sverige knut trondheim hellas mjøsa fatima ida sofie lars emma jon tusenfryd torgata eva anders berit helge dahl akerselva stavanger spania'.split(' '));
/** question → answer over all pages: a closed question has one answer wherever it stands; kinds whose question lies in the text of the page */
const SAMEQ = new Map();
const CTX = new Set(['orden', 'del', 'sjekk', 'horte', 'nokkel', 'hoved', 'linja', 'melding', 'ramse', 'rfeil', 'fordi', 'replikk', 'bind', 'men', 'kommamen', 'kommaram', 'lyd', 'koble', 'tenker', 'skriv', 'bokmal', 'norsk', 'rett', 'apne', 'stikkord', 'detalj', 'nokfri', 'hovedfri', 'grein', 'faktafri', 'nyrim', 'omskriv', 'tydelig', 'vennlig', 'sint', 'oyeblikk', 'rute', 'boble', 'kropp', 'innspill', 'apning', 'hjelper', 'forklarer', 'hvilken', 'avsender', 'passer', 'avsnitt', 'sjanger', 'til', 'velgrep', 'folelse']);
function answer(id, lv, w, c, k, others, S) {
  const i = c.indexOf(':'), kind = i < 0 ? c : c.slice(0, i), a = i < 0 ? '' : c.slice(i + 1);
  if (RULE[kind]) { let r; try { r = RULE[kind](a, kind === 'stor' || kind === 'forst' ? k : norm(k) === k.toLowerCase() ? k.toLowerCase().trim() : norm(k), others.map(norm), S); } catch (e) { r = false; } if (kind === 'forst') r = RULE.forst(a, k); if (r !== undefined) { ruled++; return ok(r, `${w}: ${c}: the gate finds that «${k}» is not right`); } }
  if (CTX.has(kind) || plainKey(k) || !a) return true;
  const q = `${id}|${norm(c)}|${S.passage}|${/^\w+:\d+$/.test(c) ? S.near : ''}|${kind === 'vei' ? S.map : ''}`, e = SAMEQ.get(q); const kk = S.multi || (/^[^:,]{1,24}: /.exec(norm(k)) || [''])[0] + norm(k).replace(/^[^:,]{1,24}: /, '').split(', ').sort().join(', '); /* a box label («høre: …») is no part of the first word */ if (!e) { SAMEQ.set(q, kk); return true; } return ok(e === kk, `${w}: ${c}: «${k}» here, «${e}» on another page`);
}

/* ------------------------------------------------ 3b. the classes of faults of the native review (2026-12-22, 138 rows): each with its poison */
/** wordings that are no Norwegian, no true key or no fair question; the last field is the sentence the poison puts on the sheet */
const WORDINGS = [
  [/brøt (?:arm|bein|hånd|finger|fot)\p{L}* (?:sin|sitt|hennes|hans|da)/iu, 'a bone is «brukket»', 'Lise brøt armen hennes.'], [/rister på hodet (?:sitt|_)/iu, '«rister på hodet» takes no «sitt»', 'Hesten rister på hodet sitt.'],
  [/hvilte til/iu, '«hvilte til i morgen»', 'Trompeten hvilte til i morgen.'], [/gange[rt]? seg/iu, 'animals do not «gange seg»', 'Kaninen ganger seg fort.'], [/(?<!\p{L})lamme? lår/iu, 'a joke about a paralysed body', 'Tegn lamme lår.'], [/sengelak/iu, '«sengelak» is no word', 'Under varme sengelak.'],
  [/best[ae]? delen (?:var|er)/iu, '«den beste delen»', 'Den beste delen var kakaoen.'], [/hold ut hånd/iu, '«hold ut hånda»', 'Hold ut hånda.'], [/(?<!sett? |sett så )(?<!\p{L})ring rundt/iu, '«ring rundt» without «sett»', 'Les teksten, og ring rundt nøkkelordene.'],
  [/med hjelp av/iu, '«ved hjelp av»', 'Fortell med hjelp av stikkordene.'], [/framtiden/iu, 'the pack writes «framtida»', 'Skriv om framtiden.'], [/(?:min|din|mine) (?:nabo|onkel|tante|bror|søster|venn) (?=\p{Ll})/iu, 'the owner stands after the noun: «naboen min»', 'Dette er min nabo fra Bergen.'],
  [/inn i et (?:skip|loft)/iu, 'om bord i et skip, opp på et loft', 'Du kommer inn i et skip.'], [/Et kroppsspråk/u, '«kroppsspråk» is not counted', 'Et kroppsspråk kan bety mye.'], [/ei \p{L}* ?liten(?!\p{L})/iu, '«ei» takes «lita»', 'Vi så ei grå liten mus.'], [/som ren fakta/iu, '«bare fakta»', 'Skriv det som ren fakta.'], [/ord tykt/iu, '«fet skrift»', 'Gjør et ord tykt.'],
  [/å ____ ?= ?verb/iu, 'the test «å ____» says no to verbs in the present', 'Prøv: å ____ = verb.'], [/[ÅæøåÆØ], [æøåÆØÅ] og [øåæØÅÆ] kommer sist/u, 'æ, ø, å in the wrong order', 'Å, æ og ø kommer sist.', (m) => !/^æ, ø og å/i.test(m)], [/» · og da/u, 'a dot inside a sentence', 'De står inne i «…» · og da er det slutt.'], [/\? For eksempel/u, 'a question in the key', 'Hva sier den ikke? For eksempel hvor lenge skoene varer.'],
  [/oftest i teksten/iu, 'the text does not say «oftest»', 'Hvilken farge har det oftest i teksten?'], [/hvorfor flyttet (?:du|dere)/iu, 'a question that can hurt', 'Hvorfor flyttet du?'], [/[Hh]vor kommer \p{Lu}\p{L}+ fra/u, 'where a new child comes from', 'Hvor kommer Mina fra?'], [/til foreldrene!/iu, 'not every child lives with parents', 'Til foreldrene!'], [/maten du hater/iu, '«maten du hater»', 'Skriv om maten du hater.'], [/alle bør gå/iu, 'not every child can walk', 'Alle bør gå til skolen.'], [/alle liker ikke/iu, 'unclear «alle … ikke»', 'Alle liker ikke det.'], [/(?<!\p{L})pub(?!\p{L})/iu, 'no pub on a sheet for children', 'Sebra pub har åpent.'],
  [/kuren virket/iu, 'a word the child cannot know', 'Kuren virket gått.'], [/tusenfryd/iu, 'a name with its own spelling', 'Vi skal til tusenfryd.'], [/et eple – eple/iu, '«eple» has one plural', 'Noen har to former: et eple – eple eller epler.'], [/ei kvern(?!\p{L})/iu, '«en kvern … kvernen»', 'Han fikk ei kvern.'], [/har hast/iu, '«et møte som har hast» is no «hastig møte»', 'Et møte som har hast.'], [/(?<![»«]|sier )kutt ut/iu, 'a message that hurts and not', 'Kutt ut maset!'], [/noe jeg har skrevet/iu, 'a heading no child takes', 'Noe jeg har skrevet'], [/begge dager passer/iu, 'nobody named two days', 'Begge dager passer fint for meg.'],
  [/de to første rutene/iu, 'there are only two boxes', 'Skriv i de to første rutene.'], [/(?:begge|alle) .{0,30}som om den lever/iu, 'not true of both poems', 'Begge snakker om en ting som om den lever.'], [/vakkert på mørk/iu, 'not in the text', 'Nordlyset er vakkert på mørk himmel.'], [/plutselig rant/iu, '«plutselig» on the wrong event', 'Plutselig rant hatten ned.'], [/(?<!«)(?<!\p{L})Øff, sa/u, 'a line without its marks', 'Øff, sa grisen.'],
];
const NUM = { to: 2, tre: 3, fire: 4, fem: 5, seks: 6, sju: 7, åtte: 8 }, sentences = (s) => (String(s).replace(/^for eksempel:? /i, '').match(/[.!?](?=»?(?: |$|\)))/g) || []).length;
const PAIRED = /(?<!\p{L})(kl|b|h|t|tr|v|m)__r(?!\p{L})(?! ?\()/u;
/** the first letters of the words of «Ett ord på mange språk», from the table printed on the sheet */
const LANGS = ['engelsk', 'tysk', 'spansk', 'polsk', 'tyrkisk', 'somali'];
function classes(id, lv, w, $, txt, tips) {
  for (const [re, why, , not] of WORDINGS) for (const [s, wh] of [[txt, w], [tips, `${w}, teacher page`]]) { const m = re.exec(s); ok(!m || (not && !not(m[0])), `${wh}: a class of the review: ${why}: «${m && m[0]}»`); }
  ok(!/_{7,}/.test(txt), `${w}: a long line in the sentence and lines beside it: two places to write`);
  ok(!/eleven (velger|samler)[^·.]{0,12}(?:·|,) (?:[a-h]\) )?eleven \1/i.test(tips), `${w}: the same words again and again in the key`);
  for (const q of (tips.split(/ Merk /)[0].match(/Oppgave \d+:(?:(?!Oppgave \d+:).)*/g) || [])) { const l = [...q.matchAll(/(?:^|· |: )([a-h])\) /g)].map((m) => m[1]); ok(l.every((x, i) => i === 0 || x > l[i - 1]), `${w}: a letter comes twice in the key: ${l.join('')}`); }
  /* the task and its key: whole sentences, and as many as the task asks for */
  let head = ''; $('.no-sec, [data-c3-item]').each((_, e) => { const $e = $(e); if ($e.hasClass('no-sec')) { head = $e.text().slice(0, 170); return; } const key = $e.attr('data-c3-key') || '', kind = ($e.attr('data-no-calc') || '').split(':')[0];
    if (/svar(?:ene)? (?:med|i) hele setninger/i.test(head) && !$e.find('[data-c3-opt]').length) ok(/^(?:for eksempel: )?[«\p{Lu}].*[.!?»)]$/u.test(key) && key.split(' ').length > 2, `${w}: the task asks for whole sentences, the key says «${key}»`);
    const n = /(?:i|skriv) (to|tre|fire) setninger/i.exec(head); if (n && !plainKey(key.replace(/^for eksempel:? /i, '')) && !$e.find('[data-c3-opt]').length && !/^(del|tall|finn)$/.test(kind)) ok(sentences(key) >= NUM[n[1].toLowerCase()], `${w}: the task asks for ${n[1]} sentences, the key has ${sentences(key)}: ${key.slice(0, 80)}`); });
  const items = (k) => $(`[data-no-calc^="${k}:"]`).toArray().map((e) => ({ e: $(e), a: $(e).attr('data-no-calc').slice(k.length + 1), key: $(e).attr('data-c3-key') || '', o: $(e).find('[data-c3-opt]').map((i, x) => $(x).attr('data-c3-opt')).get() }));
  if (id === 'G3-153') ok(!PAIRED.test(txt), `${w}: e and æ both give a word, and no hint stands beside it`);
  if (id === 'G3-156') { const m = /mangler (\p{L}+) komma/u.exec(txt); if (m) ok(NUM[m[1]] === items('kommamen').concat(items('kommaram')).reduce((a, q) => a + Number(q.key), 0), `${w}: ${m[1]} commas are missing by the task, not by the key`); }
  if (id === 'G3-163' && lv === 1) { const v = {}; items('vtab').forEach((q) => { const [n] = q.a.split(':'); (v[n] = v[n] || []).push(q.key); }); for (const f of Object.values(v)) ok(!norm(txt).includes(f.join(' ')), `${w}: the forms stand in the right order: ${f.join(' ')}`); }
  if (id === 'G3-746') items('tidsord').forEach((q) => ok(q.key !== 'Imens' || !q.o.includes('Dagen etter'), `${w}: «Dagen etter» fits where «Imens» is the key`));
  if (id === 'G3-676' && lv === 2) ok(!(/Sporet bak brygga/.test(txt) && /Pengene i pianoet/.test(txt)), `${w}: two crime books on one sheet: two right answers`);
  if (id === 'G3-738' && lv === 2) { const p = norm($('[data-no-text]').first().text()).replace(/[«».,!?]/g, ''), fri = new Map(items('fri').map((q) => [q.a, norm(q.key).replace(/[.]/g, '')])); items('hvor').forEach((q) => { const s = fri.get(q.a); const last = s.split(' ').pop(), stem = last.slice(0, Math.max(3, Math.min(5, last.length))); ok((q.key === 'på linja' ? p.includes(stem) : p.includes(s)) === (q.key === 'på linja'), `${w}: «${q.a}»: «${s}» ${q.key === 'på linja' ? 'does not stand' : 'stands'} on the line`); }); }
  if (id === 'G3-765' && lv === 3) ok($('[data-lc-akse]').length > 0, `${w}: the diagram has no numbers`);
  if (id === 'G3-775') ok(/#C8BFAE/i.test($.html()), `${w}: the streets are white on white`);
  if (id === 'G3-766' && lv < 3) ok(/Her er fakta om \p{L}+ i stikkord/u.test(txt), `${w}: the sheet does not name the animal`);
  if (id === 'G3-776') items('stikkord').forEach((q) => { const s = norm(q.a), k = norm(q.key).replace('for eksempel: ', '').split(/[ ,:]+/).filter((x) => x.length > 3); ok(k.every((x) => s.includes(x.slice(0, Math.max(4, x.length - 2)))), `${w}: a key word that is not in the sentence: ${q.key}`); });
  if (id === 'G3-783' && lv === 1) { const f = $('.no-sec').toArray().map((e) => $(e).text()).find((s) => /Les fakta/.test(s)) || ''; ok(!/(?:kryss\.|[.!?])\s?(?:Den|Det(?! er laget)|De|Han|Hun|Slik|Da|Der) (?=\p{Ll})/u.test(f), `${w}: a fact that cannot stand alone`); }
  if (id === 'G3-986') items('bokstav').forEach((q) => { const m = new RegExp(`norsk: ${q.a} ${LANGS.map((l) => l + ' (\\S+)').join(' ')}`, 'u').exec(txt); ok(!!m && LANGS.map((_, i) => (m[i + 1][0].toLowerCase() === q.a[0] ? '1' : '0')).join('') === q.key, `${w}: the first letters of «${q.a}» are not as the key says`); });
  if (id === 'G3-005' && lv > 1) ok(items('rute').flatMap((q) => q.key.split(': ')[1].match(/[A-F]/g) || []).sort().join('') === 'ABCDEF', `${w}: the letters A to F do not all stand in the key once`);
  if (id === 'G3-971') { const men = items('bind').concat(items('bindskriv')).some((q) => q.key === 'men'); if (men) ok(/komma foran «men»/.test(txt), `${w}: «men» without the task of its comma`); }
  if (id === 'G3-780') items('del').concat(items('anmeldelse')).forEach((q) => ok(!q.o.includes('om boka'), `${w}: «om boka» is true of every sentence`));
  if (id === 'G3-761') { const reg = norm($('.no-sec').first().text()).split('register')[1] || ''; if (reg) items('hvor').filter((q) => q.key === 'innhold').forEach((q) => { for (const r of SLEKT) if (r.test(norm(q.a))) ok(!r.test(reg), `${w}: «${q.a}» can be looked up in the register too`); });
    const inn = norm($('.no-sec').first().text()).split('register')[0]; items('hvor').forEach((q) => { const m = /«([^»]+)»/.exec(q.a); if (m && q.key === 'register') ok(!new RegExp(`(?<!\\p{L})${norm(m[1])}`, 'u').test(inn), `${w}: «${m[1]}» stands in a chapter title too`); }); }
  /* a picture says what the text says: no hill for a fjord with water, no river for the yellow boat (drawings asked for) */
  if (/Hvordan ble fjordene til\?|Den gule robåten/.test($('[data-no-text]').first().text())) ok($('[data-no-text]').first().find('img, image').length === 0, `${w}: a picture that does not show the text`);
}
/** one poison for each class above */
function CLASS_POISONS(P, it, judge, add) {
  for (const [, why, s] of WORDINGS) P(`review: ${why}`, 'G3-678', 1, add(' ' + s + ' '), /a class of the review/);
  P('review: two places to write', 'G3-770', 2, add('Kan du gi m________ genseren?'), /two places to write/);
  P('review: the same key words', 'G3-753', 1, () => [{ bodyHtml: '<p>Hva lærer eleven? Fasit Oppgave 1: eleven velger · eleven velger · eleven velger</p>' + ' x'.repeat(120) }], /again and again/);
  P('review: a letter twice in the key', 'G3-768', 1, () => [{ bodyHtml: '<p>Hva lærer eleven? Fasit Oppgave 1: a) 2 · b) 1 · a) Med komma: Suppa er god.</p>' + ' x'.repeat(120) }], /comes twice in the key/);
  P('review: a key that is no whole sentence', 'G3-760', 3, ($) => { it($, 'svar:').attr('data-c3-key', 'en stolpe'); }, /asks for whole sentences/); P('review: too few sentences in the key', 'G3-774', 3, ($) => { it($, 'gjenfortell').attr('data-c3-key', 'for eksempel: Farfar satte en potet.'); }, /asks for tre sentences/);
  P('review: klær or kler', 'G3-153', 1, add('kl__r'), /both give a word/); P('review: seven commas', 'G3-156', 3, ($) => { it($, 'kommamen').attr('data-c3-key', '5'); }, /commas are missing/); P('review: forms in the right order', 'G3-163', 1, ($) => { const l = $('[data-no-calc^="vtab:"]').slice(0, 4).map((i, e) => $(e).attr('data-c3-key')).get(); add(l.join(' '))($); }, /in the right order/);
  P('review: Dagen etter beside Imens', 'G3-746', 1, ($) => { $('[data-no-calc^="tidsord:"]').filter((i, e) => $(e).attr('data-c3-key') === 'Imens').first().find('[data-c3-right="0"]').first().attr('data-c3-opt', 'Dagen etter'); }, /fits where «Imens»/); P('review: two crime books', 'G3-676', 2, add('Sporet bak brygga Pengene i pianoet'), /two crime books/);
  P('review: an answer on the line', 'G3-738', 2, ($) => { const e = $('[data-no-calc^="hvor:"]').filter((i, q) => $(q).attr('data-c3-key') === 'på linja').first(); const x = e.find('[data-c3-right="0"]'); e.find('[data-c3-right="1"]').attr('data-c3-right', '0'); x.attr('data-c3-right', '1'); e.attr('data-c3-key', 'mellom linjene'); }, /stands on the line/);
  P('review: a diagram without numbers', 'G3-765', 3, ($) => { $('[data-lc-akse]').removeAttr('data-lc-akse'); }, /no numbers/); P('review: white streets', 'G3-775', 1, ($) => { const h = $('[data-dk]').html().replace(/#C8BFAE/gi, '#FFFFFF'); $('[data-dk]').html(h); }, /white on white/); P('review: an animal without a name', 'G3-766', 1, ($) => { const h = $('[data-dk]').html().replace(/Her er fakta om/, 'Her er fakta'); $('[data-dk]').html(h); }, /does not name the animal/);
  P('review: a key word from another sentence', 'G3-776', 1, ($) => { it($, 'stikkord').attr('data-c3-key', 'for eksempel: snekker, tykke'); }, /not in the sentence/); P('review: a fact that cannot stand alone', 'G3-783', 1, ($) => { $('.no-sec').filter((i, e) => /Les fakta/.test($(e).text())).first().append('<span>. Den tar tynne fliser av treet.</span>'); }, /cannot stand alone/);
  P('review: the first letter', 'G3-986', 1, ($) => { const e = it($, 'bokstav'), k = e.attr('data-c3-key').split(''); k[2] = k[2] === '1' ? '0' : '1'; e.attr('data-c3-key', k.join('')); }, /first letters/); P('review: a letter in two boxes', 'G3-005', 2, ($) => { it($, 'rute').attr('data-c3-key', 'spør: A og B'); }, /A to F/); P('review: men without a comma task', 'G3-971', 1, ($) => { const h = $('[data-dk]').html().replace(/komma foran «men»/g, 'ring'); $('[data-dk]').html(h); }, /task of its comma/);
  P('review: the index answers the question for a chapter', 'G3-761', 2, ($) => { const e = $('[data-no-calc^="hvor:"]').filter((i, q) => $(q).attr('data-c3-key') === 'innhold').first(); e.attr('data-no-calc', 'hvor:Hvorfor vi drømmer'); $('.no-sec').first().append('<span> drøm 40</span>'); }, /in the register too/);
  P('review: a chapter and the register', 'G3-761', 2, ($) => { const e = $('[data-no-calc^="hvor:"]').filter((i, q) => $(q).attr('data-c3-key') === 'register').first(); e.attr('data-no-calc', 'hvor:noe om «hagl»'); $('.no-sec').first().prepend('<span>hagl og snø </span>'); }, /chapter title too/); P('review: a hill for the fjord', 'G3-671', 1, ($) => { $('[data-no-text]').first().html('<span>Hvordan ble fjordene til?</span><img src="x">'); }, /does not show the text/);
  judge('review: good wordings', () => WORDINGS.forEach(([re, why, , not]) => ['Lise brakk armen sin.', 'Hesten løfter hodet sitt.', 'Sett ring rundt ordet.', 'Strekk ut hånda.', 'Naboen min heter Lise.', 'Æ, ø og å kommer sist.', 'Vi så ei grå lita mus.', 'En kvern som maler alt.', 'Fortell ved hjelp av stikkordene.', '«Øff», sa grisen.'].forEach((s) => { const m = re.exec(s); ok(!m || (not && !not(m[0])), `good wording refused: ${why}: ${s}`); })), null);
}

/* ------------------------------------------------ 4. one page */
/** answers a child writes or picks by spelling: they must not stand elsewhere on the sheet */
const LEAK = new Set(['flskriv', 'flertall', 'flende', 'adjskriv', 'grad', 'gsetn', 'grfeil', 'iglig', 'igkort', 'igsett', 'pretskriv', 'dobb', 'dobbform', 'dobbsetn', 'eaesetn', 'likskriv', 'likfeil', 'sms', 'smsskriv', 'sersk', 'flfeil', 'esetn', 'flsetn', 'kv', 'gate', 'forskjell', 'lydord']);
const LEAK_OK = new Map(Object.entries({ 'G3-159|3|kv': 'the hv words are said again in the sentence', 'G3-758|1|lydord': 'the sound words stand in the box above', 'G3-984|1|igkort': 'the child takes a word of task 1', 'G3-533|1|flskriv': 'task 1 is covered', 'G3-533|1|flertall': 'the children write two of the words again in task 2', 'G3-532|1|flende': 'words without an ending', 'G3-532|3|flende': 'words without an ending', 'G3-153|2|eaesetn': 'the words stand in the box', 'G3-441|1|sms': 'the words are sorted again in task 2', 'G3-771|2|likskriv': 'both spellings stand behind the sentence' }));
function leaks(id, lv, w, $, inst) {
  const items = $('[data-c3-item][data-no-calc]'); if (!items.length) return;
  items.each((i, e) => {
    const kind = $(e).attr('data-no-calc').split(':')[0]; if (!LEAK.has(kind) || LEAK_OK.has(`${id}|${lv}|${kind}`)) return;
    for (const q of alts($(e).attr('data-c3-key'))) {
      const z = q.replace(/[.!?]$/, ''); if (z.length < 3) continue;
      const rest = $.root().clone(); rest.find('style, script').remove(); const me = rest.find('[data-c3-item][data-no-calc]').eq(i), card = me.closest('.l2-card'); (card.length && card.find('[data-c3-item]').length === 1 ? card : me).remove(); rest.find('[data-no-box="1"]').remove();
      const t = norm(`${rest.html().replace(/<[^>]*>/g, ' ')} | ${inst.title || ''} | ${inst.instruction || ''}`).replace(/&[a-z]+;/g, ' ').replace(/\s+/g, ' ');
      ok(!new RegExp(`(^|[^\\p{L}])${z.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?!\\p{L})`, 'u').test(t), `${w}: the answer «${z}» (${kind}) can be read elsewhere on the sheet`);
    }
  });
}
/** the text, the plan or the table a question is about: the first card, the heading, the boxes with reading text */
const passage = ($) => norm($('[data-no-text]').first().text()).slice(0, 60) + '|' + norm($('.no-sec').first().text()).slice(0, 90);
function checkPage(id, lv, v, html, extra, T) {
  const w = `${id} L${lv} copy ${v}`, $ = cheerio.load(html, null, false); ok($('[data-dk]').length === 1, `${w}: no root`); ok($('[data-s1-slot]').length === 0, `${w}: an open slot`);
  /* a side of a joining task is a word or a sentence, never one letter (a string read as a list, found by eye 2026-12-22); the dialect word «i» for «jeg» is one */
  if (id !== 'G3-262') $('[data-no-txt]').each((_, e) => ok(String($(e).attr('data-no-txt')).trim().length > 1, `${w}: a joining side of one letter`));
  if (id !== 'G3-262') $('[data-no-calc^="koble:"]').each((_, e) => ok(/^koble:.{2,}=>.{2,}$/.test($(e).attr('data-no-calc')), `${w}: a joining side of one letter`));
  const plain = (h) => { const c = cheerio.load(h.replace(/</g, ' <'), null, false); c('style, script').remove(); return c.root().text().replace(/\s+/g, ' '); };
  const txt = plain(html), tips = plain((extra || []).map((p) => p.bodyHtml).join(' ')), inst = withLevelInstruction(resolveStrings(id, 'no', types[id]), id, lv, 'no');
  language(w, txt, id); language(`${w}, teacher page`, tips, id);
  /* the letters of the key are the letters of the sheet: a) stands first (they were one place behind, found by eye 2026-12-22); after «Derfor» comes the verb */
  ok(!/Oppgave \d+: (?!a\))[^·/)]*· a\)/.test(tips), `${w}: the letters of the key are behind`);
  /* a reply the child reads aloud stands in the text above it (the text was cut before it, found by eye 2026-12-22) */
  const bare = (t) => norm(t).replace(/[^\p{L}]/gu, ''); $('[data-no-calc^="tone:"]').each((_, e) => { const q = bare($(e).attr('data-no-calc').slice(5)), all = bare(txt); ok(q.length > 3 && all.indexOf(q) >= 0 && all.indexOf(q) !== all.lastIndexOf(q), `${w}: the reply is not in the text`); });
  $('[data-no-calc="derfor"]').each((_, e) => ok(!/^(i|på|laks|andre|vannet|isen|ungene|lunden) |\. ./i.test($(e).attr('data-c3-key') || ''), `${w}: after «Derfor» comes the verb`));
  ok(/Hva lærer eleven\?/.test(tips) && (/Fasit/.test(tips) || !$('[data-c3-item]').filter((i, e) => !plainKey($(e).attr('data-c3-key') || '')).length) && tips.length > 150, `${w}: no teacher page with a key`);
  $('[style*="#C2161C"]').each((i, e) => ok(/text-decoration:\s*underline|border/.test($(e).attr('style')), `${w}: red letters without a line under them`));
  classes(id, lv, w, $, txt, tips);
  const S = { $, text: txt, passage: passage($) }, order = [];
  $('[data-c3-item]').each((i, e) => {
    const $e = $(e), key = $e.attr('data-c3-key'), o = $e.find('[data-c3-opt]'), r = o.filter((j, x) => $(x).attr('data-c3-right') === '1'), names = o.map((j, x) => $(x).attr('data-c3-opt')).get(), c = $e.attr('data-no-calc');
    if (!ok(key !== undefined && key !== '', `${w}: an item without a key`)) return; ok(!/[.!?…][,;](?!\d)/.test(key), `${w}: «.,» in the key ${key}`);
    if (o.length && !$e.attr('data-c3-multi')) {
      ok(r.length === 1, `${w}: ${r.length} right options (${key})`); ok(new Set(names.map(norm)).size === names.length || (new Set(names).size === names.length && /^(stor|tegn)/.test(c || '')) || /^ulik/.test(c || ''), `${w}: an option twice: ${names.join(' | ')}`); ok(r.length !== 1 || norm($(r[0]).attr('data-c3-opt')) === norm(key), `${w}: key ${key} is not the right option`);
      const at = o.index(r[0]); order.push(at); const kind = (c || '').split(':')[0];
      if (T) { const g = `${id}|${lv}|${kind}|${o.length}`; (T.pos[g] = T.pos[g] || Array(o.length).fill(0))[at]++; const g5 = `${id}|${lv}|${kind}`; const L = names.map((x) => x.length), mx = Math.max(...L); if (o.length > 2 && names.every((x) => /\p{L}{2}/u.test(x)) && !FIXED.has(kind)) { const q = T.len[g] = T.len[g] || [0, 0]; q[1]++; const vis = L[at] === mx && L.every((x, i) => i === at || x * 1.1 < mx); if (vis) q[0]++; if (v <= 5) { const f = T.len5[g5] = T.len5[g5] || [0, 0]; f[1]++; if (vis) f[0]++; } /* a difference a child can see: more than a tenth */ } }
      const st = (x) => String($(x).attr('style') || '').replace(/(min-)?width:[^;]*;?|\s/g, '') + '|' + ($(x).attr('class') || ''); if (r.length === 1 && o.length > 1) ok(o.not(r).toArray().some((x) => st(x) === st(r[0])), `${w}: the right option looks different from the others`);
    } else if (o.length) ok(/1/.test(key) && /0/.test(key) && names.every((x, j) => (key[j] === '1') === ($(o[j]).attr('data-c3-right') === '1')), `${w}: marks ${key}`);
    S.multi = $e.attr('data-c3-multi') ? names.filter((x, j) => key[j] === '1').map(norm).sort().join('+') : null;
    S.near = norm($e.parent().text()).slice(0, 140); S.map = /^vei:/.test(c || '') ? require('crypto').createHash('sha1').update($.html().split('data-no-calc="vei:')[0]).digest('hex') : '';
    if (c) answer(id, lv, w, c, key, names.filter((x) => norm(x) !== norm(key)), S);
  });
  if (v <= 40 || !T) leaks(id, lv, w, $, inst);
  if (T && v <= 5) (T.same[`${id} L${lv}`] = T.same[`${id} L${lv}`] || {})[v] = new Set($('[data-c3-item][data-no-calc]').map((i, e) => { const c = $(e).attr('data-no-calc'); return SMALL.has(c.split(':')[0]) ? '' : `${c}|${norm($(e).attr('data-c3-key') || '')}`; }).get().filter(Boolean));
  return order.join(' ');
}
/** kinds with fixed answers in every row; and kinds whose question is only a number */
const FIXED = new Set(['klasse', 'sans', 'boble', 'til', 'innlegg', 'anmeldelse', 'melding', 'tid', 'frase', 'verktoy', 'sjanger', 'gud', 'tone', 'slag', 'fm', 'land', 'ulik', 'likhet', 'forfatter', 'ende', 'pret', 'stor', 'tegn', 'finnsub']);
const SMALL = new Set(['orden', 'svar', 'rute', 'samle', 'samle2', 'plan', 'emne', 'form', 'valg', 'kjennetegn', 'regel', 'grunner', 'gjenfortell', 'stegnr', 'penger', 'koble', 'gud', 'kropp', 'boble', 'gammelt', 'avsnitt']);
function sameCheck(m) { for (const [k, c] of Object.entries(m)) for (const v of [1, 2, 3, 4]) { const a = c[v], b = c[v + 1]; if (!a || !b || a.size < 3 || b.size < 3) continue; const s = [...a].filter((x) => b.has(x)).length / Math.min(a.size, b.size); ok(s <= 0.4, `${k}: copies ${v} and ${v + 1} share ${Math.round(s * 100)} % of the questions`); } }
function tells(T) {
  for (const [k, l] of Object.entries(T.pos)) { const n = l.reduce((a, b) => a + b, 0); if (n >= 200) ok(Math.max(...l) / n < (l.length === 2 ? 0.66 : 1 / l.length + 0.22), `tell of place: ${k}: ${l.join('/')}`); }
  for (const [k, [a, n]] of Object.entries(T.len5 || {})) if (n >= 5) ok(a / n <= 0.5, `the right option is the longest on the five sheets the teacher sees: ${k}: ${a} of ${n}`);
  for (const [k, [a, n]] of Object.entries(T.len)) if (n >= 200) ok(a / n < 0.67, `the right option is the only longest one: ${k}: ${a} of ${n}`);
}

/* ------------------------------------------------ 7. the height of every copy */
async function heights() {
  const puppeteer = require(require.resolve('puppeteer', { paths: [WG] })), { buildPage } = require(path.join(WG, 'page', 'shell.js')), WV = J(path.join(WG, 'waves', 'wave-ykd-no.json'));
  const F = path.join(require('os').tmpdir(), `heights-no-lit-3-${process.pid}.html`), url = require('url').pathToFileURL(F).href, browser = await puppeteer.launch({ headless: 'new' }), pg = await browser.newPage(); let n = 0, low = 999, high = 0;
  await pg.setViewport({ width: 703, height: 945, deviceScaleFactor: 1 });
  const look = async (id, lv, q) => { const r = build(id, lv, q.seedVariant), s = withLevelInstruction(resolveStrings(id, 'no', types[id]), id, lv, 'no'); fs.writeFileSync(F, buildPage({ title: s.printTitle || s.title, instruction: s.instruction, bodyHtml: r.bodyHtml, locale: 'no', pageSize: 'a4', extraPages: r.extraPages })); await pg.goto(url, { waitUntil: 'load' }); await pg.evaluate(() => document.fonts.ready); };
  const stack = () => pg.evaluate(() => { const R = document.querySelector('[data-dk]'), top = R.getBoundingClientRect().top; return Math.round(Math.max(...[...R.querySelectorAll('[data-dk-box], svg, img')].map((e) => e.getBoundingClientRect()).filter((r) => r.width > 1 && r.height > 1).map((r) => r.bottom)) - top); });
  try {
    const list = WV.types.filter((k) => IDS.includes(k));
    for (const id of list) for (const lv of [1, 2, 3]) for (const q of WV.levels[id][lv]) { await look(id, lv, q); const h = await stack(); n++; low = Math.min(low, h); high = Math.max(high, h); const f = await types[id].verify(pg); if (!(h >= 620 && h <= 740) && !f.some((x) => /stack/.test(x))) f.push(`the stack is ${h} px (620-740)`); ok(!f.length, `${id} L${lv} copy ${q.copy}: ${f.slice(0, 3).join(' | ')}`); }
    const P = async (name, fn) => { await look(list[0], 1, WV.levels[list[0]][1][0]); const c = await types[list[0]].verify(pg); await pg.evaluate(fn); const f = await types[list[0]].verify(pg), hit = !c.length && f.some((x) => /the stack is/.test(x)); ok(hit, `poison not killed: ${name}`); return hit; };
    const k = [await P('a page too tall', () => { const d = document.createElement('div'); d.setAttribute('data-dk-box', ''); d.style.cssText = 'height:200px;width:90px;flex:none'; document.querySelector('[data-dk]').appendChild(d); }), await P('a page too short', () => { const r = document.querySelector('[data-dk]'); r.style.minHeight = '0'; [...r.children].filter((c) => c.tagName !== 'STYLE').slice(1).forEach((c) => c.remove()); })];
    console.log(`heights: ${n} pages measured, ${low}-${high} px; poisons ${k.filter(Boolean).length}/2 killed`);
  } finally { await browser.close(); fs.rmSync(F, { force: true }); }
  console.log(fails ? `verify-no-lit-3 --heights: ${fails} fault(s)` : 'verify-no-lit-3 --heights: all pages fit'); process.exit(fails ? 1 : 0);
}

(async () => {
  if (args.includes('--heights')) return heights();
  registry(); console.log(`registry: ${IDS.length} types, ${fails} faults`); const T = { pos: {}, len: {}, len5: {}, same: {} }; let built = 0;
  for (const id of IDS) for (const lv of [1, 2, 3]) {
    if (!types[id]) continue; const copies = new Set(), ord = [];
    for (let v = 1; v <= SEEDS; v++) { let r; try { r = build(id, lv, v); } catch (e) { ok(false, `${id} L${lv} copy ${v}: ${e.message}`); continue; } built++; let o = ''; try { o = checkPage(id, lv, v, r.bodyHtml, r.extraPages, T); } catch (e) { ok(false, `${id} L${lv} copy ${v}: the gate stops: ${e.message}`); } if (v <= 5) copies.add(r.bodyHtml); if (v <= 2) ord.push(o); }
    if (SEEDS >= 5) ok(copies.size === 5, `${id} L${lv}: only ${copies.size} of five copies differ`);
    if (ord.length === 2 && ord[0].split(' ').length >= 3) ok(ord[0] !== ord[1], `${id} L${lv}: copies 1 and 2 share the answer order ${ord[0]}`);
  }
  if (SEEDS >= 5) sameCheck(T.same); if (SEEDS >= 100) tells(T);
  console.log(`pages: ${built} built, ${pass} checks, ${ruled} answers worked out by the gate, ${SAMEQ.size} questions with one answer each, ${fails} faults`);

  let poisons = 0, killed = 0, controls = 0, clean = 0;
  const judge = (name, fn, re) => { sink = []; try { fn(); } catch (e) { sink.push('threw ' + e.message); } const got = sink; sink = null; if (re === null) { controls++; if (!got.length) clean++; else { fails++; console.log(`FAIL control ${name}: ${got[0]}`); } } else { poisons++; if (got.some((m) => re.test(m))) killed++; else { fails++; console.log(`FAIL poison not killed: ${name}${got.length ? ' (' + got[0] + ')' : ''}`); } } };
  const poisoned = (id, lv, mut) => { const r = build(id, lv, 1), $ = cheerio.load(r.bodyHtml, null, false); let ex = r.extraPages; if (mut) { const x = mut($); if (x) ex = x; } checkPage(id, lv, 1, $.html(), ex, null); };
  if (!NO_POISON && !ONLY.length) {
    for (const id of IDS) for (const lv of [1, 2, 3]) judge(`${id} L${lv}`, () => poisoned(id, lv), null);
    const P = (n, id, lv, mut, re) => judge(n, () => poisoned(id, lv, mut), re), it = ($, k) => { const e = $(`[data-no-calc^="${k}"]`).first(); if (!e.length) throw new Error('no item ' + k); return e; };
    const lvOf = (id, k, sel = '') => [1, 2, 3].find((lv) => cheerio.load(build(id, lv, 1).bodyHtml)(`[data-no-calc^="${k}:"]${sel}`).length);
    const turn = (e) => { const x = e.find('[data-c3-right="0"]').first(); if (!x.length) throw new Error('nothing to turn'); e.find('[data-c3-right="1"]').attr('data-c3-right', '0'); x.attr('data-c3-right', '1'); e.attr('data-c3-key', x.attr('data-c3-opt')); };
    const add = (s) => ($) => { $('[data-dk]').append(`<span>${s}</span>`); };
    /* a wrong option made the right one, the key goes with it: first the rules (memory empty), then every other kind with the memory of the clean pages */
    const mem = new Map(SAMEQ); SAMEQ.clear();
    for (const [id, l] of Object.entries({ 'G3-533': ['flertall'], 'G3-532': ['ende'], 'G3-452': ['adj'], 'G3-657': ['grad'], 'G3-984': ['iglig', 'igfrase'], 'G3-742': ['tid'], 'G3-152': ['pret'], 'G3-163': ['vsetn'], 'G3-154': ['dobb'], 'G3-769': ['stor'], 'G3-269': ['forst'], 'G3-772': ['side'] })) for (const k of l) { SAMEQ.clear(); P(`rule ${id} ${k}: a wrong answer made right`, id, lvOf(id, k), ($) => turn(it($, k + ':')), /the gate finds/); }
    for (const [id, k, x] of [['G3-533', 'flskriv', 'hånder'], ['G3-533', 'flsetn', 'ander'], ['G3-532', 'flende', 'hunde'], ['G3-532', 'esetn', 'linjale'], ['G3-151', 'form', 'bilet'], ['G3-452', 'adjskriv', 'hvit'], ['G3-452', 'adjform', 'runde'], ['G3-657', 'gsetn', 'korteste'], ['G3-984', 'igkort', 'iverlig'], ['G3-152', 'pretskriv', 'danste'], ['G3-163', 'vtab', 'drikket'], ['G3-163', 'vskriv', 'finnet'], ['G3-163', 'vfeil', 'gådde'], ['G3-154', 'dobbsetn', 'snillt'], ['G3-154', 'dobbform', 'gaffler'], ['G3-772', 'abc', '9'], ['G3-269', 'rekke', '9'], ['G3-768', 'komma', '7'], ['G3-159', 'kv', 'hvit'], ['G3-160', 'ulike', '9'], ['G3-689', 'replikker', '11'], ['G3-441', 'sersk', 'smør brød'], ['G3-747', 'replikk', '«Hvor er isen min.» Spurte Pia.'], ['G3-759', 'oga', 'å']]) { SAMEQ.clear(); P(`rule ${id} ${k}: a wrong key`, id, lvOf(id, k), ($) => { const e = k === 'oga' ? $('[data-no-calc^="oga:"]').filter((i, q) => $(q).attr('data-c3-key') === 'og').first() : it($, k + ':'); if (k === 'oga') turn(e); else e.attr('data-c3-key', x); }, /the gate finds/); }
    for (const [q, x] of mem) SAMEQ.set(q, x); let kinds = 0;
    for (const id of IDS) for (const lv of [1, 2, 3]) { const $ = cheerio.load(build(id, lv, 1).bodyHtml), done = new Set(); $('[data-c3-item][data-no-calc]:not([data-c3-multi])').each((i, e) => { const c = $(e).attr('data-no-calc'), k = c.split(':')[0]; if (!$(e).find('[data-c3-opt]').length || done.has(k) || CTX.has(k) || RULE[k] || !/:./.test(c)) return; done.add(k); kinds++; P(`${id} L${lv} ${k}: a wrong answer made right`, id, lv, ($$) => turn($$('[data-c3-item][data-no-calc]:not([data-c3-multi])').eq(i)), /on another page/); }); }
    console.log(`kinds turned: ${kinds}`);
    P('a joining side of one letter', 'G3-778', 1, ($) => { $('[data-no-txt]').first().attr('data-no-txt', 'l'); }, /joining side of one letter/);
    P('letters of the key behind', 'G3-155', 1, () => [{ bodyHtml: '<p>Hva lærer eleven? Fasit Oppgave 1: snilt · a) grønt · b) kjente</p>' + ' x'.repeat(120) }], /letters of the key are behind/);
    P('a reply that is not in the text', 'G3-687', 1, ($) => { it($, 'tone').attr('data-no-calc', 'tone:«Hvem spiste grøten min?»'); }, /reply is not in the text/); P('a word the hv-rule does not give', 'G3-159', 3, ($) => { it($, 'kv').attr('data-no-calc', 'kv:hvete').attr('data-c3-key', 'kveite'); }, /kv/);
    P('no verb after Derfor', 'G3-501', 2, ($) => { it($, 'derfor').attr('data-c3-key', 'i vannet fjorden er salt.'); }, /comes the verb/);
    P('two right options', 'G3-155', 1, ($) => { it($, 'danar').find('[data-c3-right="0"]').attr('data-c3-right', '1'); }, /2 right options/); P('no right option', 'G3-155', 1, ($) => { it($, 'danar').find('[data-c3-right="1"]').attr('data-c3-right', '0'); }, /0 right options/);
    P('an option twice', 'G3-657', 1, ($) => { const o = it($, 'grad').find('[data-c3-opt]'); o.eq(0).attr('data-c3-opt', o.eq(1).attr('data-c3-opt')); }, /option twice/); P('a key that is not the marked option', 'G3-155', 1, ($) => { it($, 'danar').attr('data-c3-key', 'hvis'); }, /is not the right option/);
    P('an item without a key', 'G3-155', 1, ($) => { it($, 'danar').attr('data-c3-key', ''); }, /without a key/); P('an open slot', 'G3-155', 1, ($) => { $('[data-dk]').append('<div data-s1-slot="x"></div>'); }, /slot/); P('no teacher page', 'G3-155', 1, () => [{ bodyHtml: '' }], /no teacher page/);
    P('all marks right', 'G3-154', lvOfAny('G3-154', 'under') || 2, ($) => { $('[data-c3-multi]').first().attr('data-c3-key', '1111'); if (!$('[data-c3-multi]').length) $('[data-dk]').append('<div data-c3-item="1" data-c3-multi="1" data-c3-key="11"><span data-c3-opt="a" data-c3-right="1"></span></div>'); }, /marks/);
    P('the right option in another colour', 'G3-155', 1, ($) => { const e = it($, 'danar').find('[data-c3-right="1"]'); e.attr('style', (e.attr('style') || '') + ';color:#C2161C;text-decoration:underline'); }, /looks different/); P('red letters without a line', 'G3-155', 1, ($) => { $('[data-dk]').append('<span style="color:#C2161C">kk</span>'); }, /without a line/);
    P('the answer on the sheet', 'G3-452', lvOf('G3-452', 'adjskriv'), ($) => { add(it($, 'adjskriv').attr('data-c3-key'))($); }, /can be read elsewhere/); P('the answer in another task', 'G3-154', 1, ($) => { add('To ' + it($, 'dobb').attr('data-c3-key') + ' ting')($); }, /can be read elsewhere/);
    for (const [n, s, re] of [['a forbidden word', 'Hun hadde penger i pungen.', /forbidden/], ['a Sámi word', 'Det er en samisk fortelling.', /forbidden/], ['a snow cave', 'De bygde en snøhule.', /forbidden/], ['a brand', 'Vi så det på TikTok i går.', /forbidden/], ['broken text', 'undefined', /broken text/], ['a full stop and a comma', 'Vi leser., og vi ler.', /«\.,»/], ['«en» with bok', 'Jeg leser en bok.', /feminine noun/], ['«en» with an adjective', 'Vi så en gammel hytte.', /feminine noun/], ['«ei» with a masculine noun', 'Hun drakk ei kald brus.', /never feminine/], ['a bare adjective', 'Den modig musa løper.', /without its ending/], ['lengre for lenger', 'Han bor lengre borte.', /wrong form/], ['lenger for lengre', 'Hun har lenger hår.', /wrong form/], ['mye for mange', 'Vi har mye bøker.', /wrong form/], ['og for å', 'Jeg liker og bake.', /where «å» belongs/], ['men without a comma', 'Vi lette men fant den ikke.', /without its comma/], ['a comma before og', 'Vi kjøpte melk, brød, og ost.', /comma before the last/], ['når for da', 'Det gikk bra. Når jeg var liten, bodde vi der.', /«når»/], ['mer snill', 'Hun er mer snill enn før.', /takes -ere/]]) P(n, 'G3-678', 1, add(' ' + s + ' '), re);
    P('a forbidden word for the teacher', 'G3-678', 1, () => [{ bodyHtml: '<p>Hva lærer eleven? Fasit: a) pung</p>' + 'x'.repeat(260) }], /teacher page: a forbidden word/);
    judge('good sentences', () => ['Jeg leser ei bok.', 'Den modige musa løper.', 'Hun har lengre hår.', 'Han bor lenger borte.', 'Jeg liker å bake.', 'Vi lette, men fant den ikke.', 'Vi kjøpte melk, brød og ost.', 'Da jeg var liten, bodde vi der.', 'Hun er snillere enn før.', 'Han satt og leste.'].forEach((s) => language('x', s, 'G3-678')), null);
    judge('copies alike', () => sameCheck({ x: { 1: new Set(['a', 'b', 'c']), 2: new Set(['a', 'b', 'd']) } }), /share 67 %/); judge('copies not alike', () => sameCheck({ x: { 1: new Set(['a', 'b', 'c']), 2: new Set(['a', 'e', 'd']) } }), null);
    judge('tell of place', () => tells({ pos: { 'x|1|a|3': [900, 50, 50] }, len: {} }), /tell of place/); judge('tell of length', () => tells({ pos: {}, len: { 'x|1|a|3': [800, 1000] } }), /only longest/); judge('no tell', () => tells({ pos: { 'x|1|a|3': [340, 330, 330] }, len: { 'x|1|a|3': [300, 1000] } }), null);
    CLASS_POISONS(P, it, judge, add);
    judge('tell of length on five sheets', () => tells({ pos: {}, len: {}, len5: { 'x|1|a': [4, 5] } }), /five sheets/); judge('no tell on five sheets', () => tells({ pos: {}, len: {}, len5: { 'x|1|a': [2, 5] } }), null);
    const lesson = LESSONS[0], old = lesson.types; judge('a lesson without a page', () => { lesson.types = []; const n = lesson.needs; delete lesson.needs; ok(pagesOf(lesson).length > 0, 'lesson has no page'); lesson.types = old; if (n) lesson.needs = n; }, /has no page/);
    console.log(`poisons: ${killed}/${poisons} killed; controls: ${clean}/${controls} clean`);
  }
  function lvOfAny(id, k) { return [1, 2, 3].find((lv) => cheerio.load(build(id, lv, 1).bodyHtml)(`[data-no-calc^="${k}"]`).length); }
  for (const [k, n] of seenMsg) if (n > 1 && seenMsg.size < 30) console.log(`  x${n} ${k.slice(0, 110)}`);
  console.log('NOT measured here: the page height (run --heights before the batch is handed over)');
  console.log(fails ? `verify-no-lit-3: ${fails} fault(s)` : 'verify-no-lit-3: all checks pass'); process.exit(fails ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
