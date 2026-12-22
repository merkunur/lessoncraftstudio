#!/usr/bin/env node
/**
 * verify-nl-lit-2.js: the gate of Batch nl-lit-2 (Daily Teaching System, Dutch groep 4 literacy, 2026-12-22): the 14 spelling types
 * G2-101 … G2-114 and the Dutch pages of 43 existing types (types/_shared/native/nl.lit-2.js).
 *
 *   1 registry   every type loads with its Dutch page, exercise type in the taxonomy, title <= 70 and unique in Dutch, three level
 *                instructions, description 120-170, teaching point; every sibling and needs lesson of the list has a page
 *   2 words      every word a child or the teacher reads is in data/literacy/nl-lit-2-lexicon.json: `words` stand in the OpenTaal
 *                word list, `own` are names, sound words and compounds read one by one; a deliberate mistake is never marked as text
 *   3 pages      every copy (--seeds, 400 a level): one right option, no option twice, the key = the value the gate works out itself
 *                (spelling rule, klankgroep, plural, sentence mark, order, line of the story, fact, shelf …), a dictated word is
 *                never printed on the sheet, the teacher page has a key; copies 1-5 differ; copies 1 and 2 share no answer order
 *   4 tells      the place of the right option over all copies, the right option the only longest one
 *   5 render     levels 1-3 x copies 1-5 through the print pipeline: lints, the type's verify, text cut off
 *   6 poisons    every check fed a broken page must fail; a clean page must pass
 *
 *   node scripts/worksheet-gen/qa/verify-nl-lit-2.js [--seeds=400] [--only=G2-101,…] [--no-render] [--render-ids=…] [--no-poison] [--words=<file>]
 */
'use strict';
const fs = require('fs'), path = require('path');
const WG = path.join(__dirname, '..'), REPO = path.join(WG, '..', '..');
const cheerio = require(require.resolve('cheerio', { paths: [WG, REPO] }));
const { loadType } = require(path.join(WG, 'lib', 'load-types.js')), { makeRng, instanceSeed } = require(path.join(WG, 'lib', 'rng.js'));
const { resolveStrings, withLevelInstruction } = require(path.join(WG, 'i18n', 'strings.js'));
const D = (f) => require(path.join(WG, 'data', 'literacy', f));
const S = D('nl-lit-2-spel.js'), Q = D('nl-lit-2-praten.js'), B = D('nl-lit-2-teksten.js'), P = D('nl-lit-2-prent.js');
const NATIVE = require(path.join(WG, 'types', '_shared', 'native', 'nl.lit-2.js'));
const args = process.argv.slice(2), opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const SEEDS = Number(opt('seeds', '400')), ONLY = (opt('only', '') || '').split(',').filter(Boolean), WORDS = opt('words', '');
const NO_RENDER = args.includes('--no-render'), NO_POISON = args.includes('--no-poison'), RENDER_IDS = opt('render-ids', '').split(',').filter(Boolean);
const TP = ['v-f-z-s-at-the-start', 'three-consonants', 'write-aai-eeuw-words', 'cht-words', 'long-vowel-at-the-end', 'end-of-the-sound-group', 'open-syllable-one-vowel', 'double-consonant-after-short-vowel', 'open-or-closed', 'dictation-sound-groups', 'au-or-ou', 'prefixes-ge-be-ver-ont', 'diminutives-je-tje', 'plural-en-or-s'];
const NEW = Object.fromEntries(TP.map((t, i) => ['G2-' + (101 + i), '2:' + t]));
const SIB = Object.keys(NATIVE).filter((k) => NATIVE[k].build), ALL = [...Object.keys(NEW), ...SIB], IDS = ALL.filter((k) => !ONLY.length || ONLY.includes(k));
let fails = 0, pass = 0; const seenMsg = new Map(); let sink = null;
const ok = (c, msg) => { if (c) { pass++; return true; } if (sink) { sink.push(msg); return false; } fails++; const k = msg.replace(/ v\d+/, ''), n = (seenMsg.get(k) || 0) + 1; seenMsg.set(k, n); if (n === 1 && seenMsg.size <= Number(opt('show', '60'))) console.log('FAIL ' + msg); return false; };
const norm = (s) => String(s || '').replace(/[\u00ad\u2060]/g, '').replace(/\s+/g, ' ').trim(), J = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));

/* ------------------------------------------------ 1. registry */
const types = {}; for (const id of IDS) { try { types[id] = loadType(id); } catch (e) { ok(false, `${id} does not load: ${e.message}`); } }
const G = path.join(REPO, 'frontend', 'content', 'teaching-graph'), STR = J(path.join(WG, 'i18n', 'strings.nl.json')), ADD = J(path.join(G, 'type-additions.json')).types, PTS = new Set(J(path.join(G, 'extra-points.json')).points.map((p) => p.tp));
const TAX = fs.readFileSync(path.join(REPO, 'frontend', 'config', 'topics-taxonomy.json'), 'utf8');
const LESSONS = J(path.join(REPO, 'frontend', 'content', 'units', 'lists', 'nl-literacy-2.json')).units.flatMap((u) => u.points);
const pageOf = (p) => { const m = /^nl-literacy-(\d+)$/.exec(p.needs || ''); return m ? 'G2-' + (78 + Number(m[1])) : (p.types || [])[0]; };
function registry() {
  const titles = new Map(); for (const [id, s] of Object.entries(STR)) { const t = norm(s.title); if (!titles.has(t)) titles.set(t, []); titles.get(t).push(id); }
  for (const id of IDS) {
    const t = types[id]; if (!t) continue; const s = STR[id]; ok(!!s, `${id}: no Dutch strings`); if (!s) continue;
    ok(s.title.length <= 70 && titles.get(norm(s.title)).length === 1, `${id}: title too long or used twice: ${s.title}`);
    ok(TAX.includes(`"${t.exerciseType}"`), `${id}: exercise type ${t.exerciseType} not in the taxonomy`);
    const lv = [1, 2, 3].map((l) => withLevelInstruction(resolveStrings(id, 'nl', t), id, l, 'nl').instruction);
    ok(new Set(lv).size === 3 && lv.every((x) => x && x.length < 112), `${id}: the three level instructions: ${lv.join(' / ')}`);
    const sk = (t.skillSentence || {}).nl; ok(sk && sk.full.length >= 120 && sk.full.length <= 170 && sk.short, `${id}: description of ${sk ? sk.full.length : 0} characters`);
    if (NEW[id]) { ok(t.exerciseType === 'spelling-rules' && String(t.onlyLocales) === 'nl', `${id}: exercise type or languages`); ok(ADD[id] === NEW[id] && PTS.has(NEW[id]), `${id}: teaching point ${ADD[id]}`); }
  }
  if (!ONLY.length) { const mine = new Set(); for (const p of LESSONS) if (p.kind !== 'existing') { const id = pageOf(p); mine.add(id); ok(ALL.includes(id), `lesson ${p.point}: no Dutch page (${id})`); } ALL.forEach((id) => ok(mine.has(id), `${id}: no lesson of the list uses it`)); }
}

/* ------------------------------------------------ 2. words */
const LEXF = path.join(WG, 'data', 'literacy', 'nl-lit-2-lexicon.json'), LX = fs.existsSync(LEXF) ? J(LEXF) : { words: [], own: [] }, LEX = new Set(LX.words.concat(LX.own)), USED = new Set();
const wordsOf = (s) => norm(s).replace(/_+/g, ' ').split(/[^\p{L}’'-]+/u).map((w) => w.replace(/^[-'’]+(?!s$|n$)|[-'’]+$/g, '')).filter((w) => w.length > 1 || /^[u]$/i.test(w));
const inLex = (w) => LEX.has(w) || LEX.has(w.toLowerCase());
function lexicon(where, texts) { for (const s of texts) for (const w of wordsOf(s)) { USED.add(w); if (!WORDS && !LEX.has(w)) { const l = w[0].toLowerCase() + w.slice(1); ok(LEX.has(l), `${where}: « ${w} » is not in the lexicon`); } else pass++; } }

/* a web address can be real or become real: none on a sheet or on a teacher page */
const WEB = /www\.|https?:|[a-z0-9]\.(nl|com|be|org|eu)(?![a-z])/i;
/** the letters in front of the answers of one exercise: a, b, c … from the first answer on, or none at all */
function letters(where, x) { const m = /Antwoorden (.*)$/.exec(x); if (!m) return; for (const s of m[1].split(/Opdracht \d+: /).slice(1)) { const l = [...s.split(/ Let op | Tip /)[0].matchAll(/(?:^| · )([a-l])\) /g)].map((q) => q[1]); if (/ · [b-l]\) |^[a-l]\) /.test(s)) ok(/^a\) /.test(s) && l.every((c, i) => c === 'abcdefghijkl'[i]), `${where}: the answers do not begin at a): ${s.slice(0, 60)}`); } }
/** the spelling sheets: a word that is asked for never stands in the title, in the rule or in the sentence of another item */
const ASK = /^(voor|groep|cht|eind|drie|voorstuk|slot|meer|meervoud|klein|langer):(.+)$/, SPEL = ['G2-101', 'G2-102', 'G2-103', 'G2-104', 'G2-105', 'G2-107', 'G2-108', 'G2-112', 'G2-113', 'G2-114', 'G2-643', 'G2-891'];
function told(where, id, $) {
  if (!SPEL.includes(id)) return; const asked = new Set($('[data-nl-write]').map((i, e) => $(e).attr('data-nl-write')).get().map((w) => w.replace(/^(het|de|een) /, '')).filter((w) => /^[a-zéëï]+$/.test(w)));
  $('[data-nl-calc]').each((i, e) => { const m = ASK.exec($(e).attr('data-nl-calc')); if (!m) return; const w = m[2]; asked.add(m[1] === 'meer' ? (PAIR[w] || '').replace('-', '') : m[1] === 'meervoud' || m[1] === 'klein' ? w + $(e).attr('data-c3-key') : w); });
  const c = $('[data-dk]').first().clone(); c.find('style,[data-nl-calc],[data-nl-together]').remove(); c.find('*').append(' '); const seen = new Set((norm(c.text()) + ' ' + ((STR[id] || {}).title || '')).toLowerCase().split(/[^a-zéëï]+/));
  for (const w of asked) if (!/^(ligt|legt|zegt)$/.test(w)) ok(!seen.has(w), `${where}: ${w} is asked for and printed`);
}

/* ------------------------------------------------ 3. what the gate works out itself */
const TWEE = /(oe|ui|eu|ei|ij|ie|au|ou)$/, CAT = (c) => { const [a, b] = c.split('-'); if (TWEE.test(a)) return 'twee letters, één klank'; if (/[aeiou]$/.test(a)) return 'lange klank'; return a.slice(-1) === b[0] ? 'korte klank' : 'medeklinker'; };
const bank = (o, g) => (o[g] || []).map((s) => s.split('|')[0]);
const PAIR = Object.fromEntries(S.lang.paar.concat(S.kort.paar).map((s) => s.split(' ')));
const DELEN = { luisteren: 'luister', klankgroep: 'klankgroep', 'langer maken': 'langer', onthouden: 'weet' };
const HULPS = { zin: 'de volgende zin', stukjes: 'het woord in stukjes', plaatje: 'het plaatje' };
const STOR = [...B.A, ...B.B]; const share = (a, z) => { const w = (s) => s.toLowerCase().split(/[^a-zéèëïöü’]+/).filter((x) => x.length > 2); const l = w(z); return w(a).some((x) => l.some((y) => y === x || (x.length > 4 && y.startsWith(x.slice(0, 4))))); };
const BZ = B.BOOG.map((t) => ({ t: t.t, z: t.z.map((s) => s.replace(/ ?\| ?/g, ' ').replace(/\s+/g, ' ').trim()) }));
function keyCheck(where, id, calc, key, o, $it, $) {
  const [k, ...r] = calc.split(':'), a = r[0], rest = r.join(':'), bad = (m) => ok(false, `${where}: ${k} « ${rest} » key « ${key} »: ${m}`), others = o.filter((x) => x !== key);
  const is = (want) => (want === undefined || want === null ? bad('the gate finds nothing') : String(want) === String(key) ? pass++ : bad(`the gate finds ${want}`));
  const row = (l, q, w) => { const x = l.find((y) => y[0] === q || y[q] !== undefined); void w; return x; }; void row;
  const chosen = (wr) => others.forEach((x) => ok(wr.includes(x), `${where}: « ${x} » was not chosen by hand as a wrong answer to « ${rest} »`));
  const bits = (f) => is(o.map((x) => (f(x) ? 1 : 0)).join(''));
  switch (k) {
    case 'voor': is(/^[vfzs]/.test(a) ? a[0] : undefined); ok(bank(S.vfzs, key).includes(a), `${where}: ${a} is not in the bank of ${key}`); chosen({ v: ['f'], f: ['v'], z: ['s'], s: ['z'] }[key] || []); break;
    case 'drie': { const v3 = /^(\w{3})[aeiouy]/.exec(a), e3 = /[aeiou]([^aeiou]{3,4})$/.exec(a); ok(/^[^aeiou]{3,4}$/.test(key), `${where}: ${key} are not all consonants`); ok((v3 && v3[1] === key) || (e3 && e3[1] === key), `${where}: ${key} is not the group of consonants of ${a}`); break; }
    case 'telvoor': is(/^[^aeiou]*/.exec(a)[0].length); break;
    case 'groep': ok(a.includes(key) && bank(S.groepje, key).includes(a), `${where}: no ${key} in ${a}`); others.forEach((x) => ok(!LEX.has(a.replace(key, x)) || P[a] || bank(S.groepje, key).length && S.groepje[key].some((s) => s.startsWith(a + '|')), `${where}: ${x} makes a word too: ${a.replace(key, x)}`)); break;
    case 'cht': is(/^(ligt|legt|zegt)$/.test(a) ? 'gt' : /[^aeiou][aeiou]cht$|^[aeiou]cht$/.test(a) ? 'cht' : undefined); break;
    case 'chtzin': is((S.chtZin.find((x) => x[0] === rest) || [])[1]); ok(key === 'cht' || /(li|le|ze)…/.test(rest), `${where}: gt after ${rest}`); break;
    case 'waarom': is(a === 'cht' ? 'korte klank' : 'liggen, leggen, zeggen'); break;
    case 'eind': is(/ee$/.test(a) ? 'ee' : /([aou])$/.test(a) && !/(aa|oo|uu)$/.test(a) ? a.slice(-1) : undefined); break;
    case 'klankgroep': is(CAT(a)); break;
    case 'meer': { const c = PAIR[a]; if (!c) { bad('no such pair'); break; } const [x, y] = c.split('-'); is(CAT(c) === 'lange klank' ? x.slice(-1) : x.slice(-1) + y[0]); ok(CAT(c) === 'lange klank' ? a.includes(key + key) : a.endsWith(key[0]), `${where}: ${a} – ${c}`); chosen([CAT(c) === 'lange klank' ? key + key : key[0]]); break; }
    case 'meervoud': ok((S.meer[key] || []).includes(`${a} ${a}${key}`), `${where}: ${a}${key} is not in the bank`); break;
    case 'klein': is(S.klein.je.includes(a) ? 'je' : S.klein.tje.includes(a) ? 'tje' : undefined); ok(key === 'tje' ? /([aeiouy]|[aeiou]{2}[lnr]|e[lr])$/.test(a) : /[^aeiou]$/.test(a) && !/(aa|oo|ee|uu|oe|ei|ui|ie|e)[lnr]$/.test(a), `${where}: ${a}${key} breaks the rule`); break;
    case 'lidklein': is(/je$/.test(a) || ['boek', 'nest', 'hert', 'ei'].includes(a) ? 'het' : 'de'); ok(/je$/.test(a) || S.klein.je.concat(S.klein.tje).includes(a), `${where}: ${a}`); break;
    case 'auou': ok(a.includes(key) && bank(S.auou, key).includes(a), `${where}: no ${key} in ${a}`); others.forEach((x) => ok(!a.includes(x), `${where}: ${x} in ${a}`)); break;
    case 'voorstuk': ok(a.startsWith(key) && bank(S.voor, key).includes(a), `${where}: ${a} does not begin with ${key}`); break;
    case 'zin': ok(rest.split(' ').some((w) => w.replace(/[.,!?]/g, '').startsWith(key)), `${where}: no word with ${key} in « ${rest} »`); break;
    case 'herstel': { const l = S.foutLang.concat(S.foutKort).map((x) => [x[1], x[2]]).concat(S.fout.flatMap((t) => t.z.flatMap((z) => [...z.matchAll(/\{([^=]+)=([^}]+)\}/g)].map((m) => [m[1], m[2]])))); is((l.find((x) => x[0] === rest) || [])[1]); break; }
    case 'paar': { const m = S.paren.find((x) => x[2] === rest || x[3] === rest); is(m && (m[2] === rest ? m[0] : m[1])); if (m) chosen(m.slice(0, 2)); break; }
    case 'plaatpaar': { const m = S.plaatparen.find((x) => x[2] === a); is(m && m[0]); if (m) chosen([m[1]]); break; }
    case 'snap': is((Q.SNAP.find((x) => x[0] === rest) || [])[1]); ok($('[data-nl-read]').text().includes(Q.VRAAGKAART[key - 1]), `${where}: card ${key} is not on the sheet`); break;
    case 'luister': { const t = B.LUISTER.find((x) => x.t === rest); bits((x) => t.foto.some((f) => f[0] === x && f[1])); break; }
    case 'luister2': { const t = B.LUISTER.find((x) => x.t === rest); is(t.keus[0]); chosen(t.keus.slice(1)); ok(share(key, t.s), `${where}: ${key} is not in the text`); break; }
    case 'rolzeg': is((Q.ROLZEG.find((x) => x[0] === rest) || [])[1]); break;
    case 'rolwie': is((Q.ROLWIE.find((x) => x[0] === rest) || [])[1]); break;
    case 'netjes': { const m = Q.VRAAGNET.find((x) => x[1] === rest); is(m && m[1]); ok(/\?$/.test(key) && others.every((x) => !/alsjeblieft|alstublieft/.test(x)), `${where}: ${key}`); break; }
    case 'alst': is(/(^|[^a-z])(u|uw)([^a-z]|$)/.test(rest) ? 'alstublieft' : /(^|[^a-z])(je|jij|jouw|jullie)([^a-z]|$)/i.test(rest) ? 'alsjeblieft' : (Q.ALST.find((x) => x[0] === rest) || [])[1]); break;
    case 'stap': { const L = Q.STAP3.map((x) => x[1]).concat(Q.STAP5.map((x) => x[2]), [['Lees het woord hardop.', 'Kijk daarna goed naar elke letter.', 'Dek het woord af.', 'Schrijf het woord uit je hoofd.', 'Kijk na: klopt elke letter?']]).find((l) => l.includes(rest)); is(L && L.indexOf(rest) + 1); break; }
    case 'kopie': is(r[0] === r.slice(1).join(':') ? 'goed' : 'nog niet'); break;
    case 'teken': is(['.', '?', '!'].find((m) => Q.ZINSOORT[m].includes(rest))); ok((key === '?') === /^(Wie|Wat|Waar|Wanneer|Hoe|Waarom|Welke?|Heb|Is|Mag|Kom|Wil|Ga|Kun|Ben|Zijn|Doe|Weet|Zullen|Slaapt|Houd|Hebben|Kan)(?= )/.test(rest) && !(key !== '?' && /^(Wie|Waarom|Waar|Wanneer) /.test(rest)) || (key === '!' && /^(Wat|Kom|Ga|Doe|Hoe) /.test(rest)), `${where}: « ${rest}${key} » does not look like its kind`); break;
    case 'voeg': { const m = Q.VOEG.find((x) => x[0] === rest); is(m && m[1]); if (m) chosen(m[3]); break; }
    case 'lid': { const m = P[a] ? P[a].a : Q.HET.includes(a) || Q.KLEIN.some((x) => x[1] === a) ? 'het' : 'de'; is(m); if (/je$/.test(a) && a !== 'je') is('het'); break; }
    case 'lidzin': is(r[0] === '1' ? 'een' : P[r[1]].a === 'het' ? 'Het' : 'De'); break;
    case 'pen': { const m = Q.PEN.find((x) => x[0] === rest); is(m && m[1]); if (m) chosen([m[2]]); break; }
    case 'schriftfout': is($it.closest('.l2-card').find('[data-nl-proef]').attr('data-nl-proef')); break;
    case 'langer': { const w = rest.slice(0, 0) + (Object.values(S.langer).flat().map((s) => s.split('|')[0].split(' ')).find((x) => x[1] === rest) || [])[0]; ok(!!w && w.endsWith(key) && (S.langer[key] || []).some((s) => s.startsWith(`${w} ${rest}`)) && /[dtbp]/.test(key), `${where}: ${w}, ${rest}`); ok(rest.includes(key), `${where}: you do not hear ${key} in ${rest}`); break; }
    case 'denk': is(Object.keys(DELEN).find((n) => S.strategie[DELEN[n]].includes(a))); ok($it.closest('.l2-card').find('[data-nl-punt]').length === 1, `${where}: no coloured letters in ${a}`); break;
    case 'weet': if (id === 'G2-920') { const m = S.weet.find((x) => x[0] === rest); is(m && m[0]); if (m) chosen(m.slice(1)); } else { const t = B.WEET.find((x) => x.vraag.some((q) => q[0] === rest)), q = t && t.vraag.find((x) => x[0] === rest); is(q && q[2]); if (q) { chosen(q.slice(3)); ok(share(key, t.k[q[1] - 1][1]), `${where}: the answer ${key} does not stand under its heading`); } } break;
    case 'slot': if (id === 'G2-891') { is(/(el|er|en)$/.test(a) ? a.slice(-2) : undefined); ok(bank(S.slot, key).includes(a), `${where}: ${a}`); break; } // falls through
    case 'begin': { const m = Q.BEGINSLOT.find((x) => x.m[0] === rest), l = m && m[k]; is(l && l[0]); if (l) chosen(l.slice(1)); break; }
    case 'soort': is((Q.VOORAF.find((x) => x.t === rest) || {}).s); break;
    case 'over': { const m = Q.VOORAF.find((x) => x.t === rest); is(m && m.over[0]); if (m) chosen(m.over.slice(1)); break; }
    case 'klopt': { const s = Q.VOORAF.find((x) => x.t === rest).s; is({ verhaal: 'Het verhaal is verzonnen.', weetjes: 'Je leert iets over de natuur.', stappenplan: 'Je leest wat je nodig hebt.' }[s]); break; }
    case 'gedicht': if (/^Hoeveel regels heeft een strofe/.test(rest)) is(4); else { const q = B.GEDICHT.flatMap((g) => g.vraag).find((x) => x[0] === rest); is(q && q[1]); if (q) chosen(q.slice(2)); } break;
    case 'boog': { const t = BZ.find((x) => x.t === r[0]); is(/[.!?”]$/.test(t.z[r[1]]) ? 'nee' : 'ja'); ok(Number(r[1]) < t.z.length - 1, `${where}: the last line`); break; }
    case 'help': case 'envelop': case 'omdat': ok(k !== 'omdat' || (/, omdat /.test(key) && others.every((x) => !/omdat|want/.test(x))), `${where}: ${key}`); break;
    case 'toon': { const z = B.KLANK.flatMap((t) => t.z).find((x) => x[0] === rest); is({ hard: 'hard', zacht: 'zacht', vraag: 'vragend' }[z && z[1]]); ok((key === 'vragend') === /\?/.test(rest), `${where}: ${rest}`); break; }
    case 'deel': { const t = B.WEET.find((x) => x.vraag.some((q) => q[0] === rest)), q = t.vraag.find((x) => x[0] === rest); is(q[1]); ok(share(q[2], t.k[q[1] - 1][1]) && $('[data-nl-text]').text().includes(t.k[q[1] - 1][1].slice(0, 25)), `${where}: the answer is not under heading ${key}`); break; }
    case 'kopje': { const t = B.WEET.find((x) => x.t === rest); is(t.leeg[0]); chosen(t.leeg.slice(1)); break; }
    case 'hulp': is(HULPS[Object.keys(Q.MOEILIJK).find((g) => Q.MOEILIJK[g].some((x) => x[0] === rest))]); break;
    case 'betekenis': { const m = Object.values(Q.MOEILIJK).flat().find((x) => x[0] === rest); is(m && m[2]); if (m) chosen(m.slice(3)); break; }
    case 'bron': { const m = Q.BRON.find((x) => x.q.some((q) => q[0] === rest)); is(m && m.q.find((q) => q[0] === rest)[1] + 1); break; }
    case 'stapzin': { const m = Q.GEBIED.find((x) => x[0] === rest); is(m && m[0]); if (m) chosen([m[1]]); break; }
    case 'spiek': { const t = Q.SPIEK.find((x) => x.d === r[0]); bits((x) => t.c[r[1]].includes(x)); ok(o.every((x) => t.c.filter((c) => c.includes(x)).length === 1), `${where}: a word fits two cards`); break; }
    case 'steek': { const m = Q.STEEK.find((x) => x[0] === rest); is(m && m[1]); if (m) chosen([m[2]]); break; }
    case 'erbij': { const m = Q.GROEP.find((x) => x[0] === rest); bits((x) => !m[1].includes(x)); ok(o.filter((x) => !m[1].includes(x)).every((x) => m[2].includes(x)), `${where}: a word nobody chose`); break; }
    case 'groepnaam': { const m = Q.GROEP.find((x) => rest.split(',').every((w) => x[1].includes(w))); is(m && m[0]); others.forEach((x) => ok(!rest.split(',').every((w) => Q.GROEP.find((y) => y[0] === x)[1].includes(w)), `${where}: ${x} fits too`)); break; }
    case 'uitleg': is(Q.TWEEUITLEG[rest] && Q.TWEEUITLEG[rest][0]); chosen(Q.TWEEUITLEG[rest].slice(1)); break;
    case 'twee': is(rest); ok($('.l2-cream').text().includes(key), `${where}: ${key} is not among the words`); break;
    case 'kast': { const m = Q.KASTVRAAG.find((x) => x[0] === r.slice(1).join(':')), l = $('[data-nl-kast]').map((i, e) => $(e).attr('data-nl-kast')).get(); is(m && l.indexOf(Q.KAST[m[1]]) + 1); break; }
    case 'bieb': { const m = Q.BIEBREGEL.find((x) => x[0] === rest); is(m && m[1]); if (m) chosen([m[2]]); break; }
    case 'kaft': is({ 'de titel': 1, 'de schrijver': 2, 'de tekenaar': 3 }[rest]); break;
    case 'boek': is((Q.KAFT.find((x) => x[0] === r[0]) || [])[1 + Number(r[1])]); break;
    case 'log': { const m = Q.LOG.find((x) => x[1] === r[0]), q = r.slice(1).join(':'); is(/welke dag/.test(q) ? m[0].split(' ')[0] : /begon/.test(q) ? m[2] : /verder/.test(q) ? m[3] + 1 : m[3] - m[2] + 1); break; }
    case 'sprookje': { const t = B.SPROOKJE.find((x) => x.t === r[0]), z = t.z; is(t.ken[r[1]] ? 'ja' : 'nee'); if (r[1] === '3') ok((key === 'ja') === /(^|[^a-z])(drie|derde)([^a-z]|$)/i.test(z), `${where}: the number three in ${r[0]}`); if (r[1] === '2') ok((key === 'ja') === /(koning|prins)/i.test(z), `${where}: a king in ${r[0]}`); break; }
    case 'rood': { const [x, y] = [r[0], r[1]].map((t) => B.ROOD.find((s) => s.t === t)), q = r.slice(2).join(':'); is(B.ROODSAMEN.includes(q) ? 'allebei' : x.pt.includes(q) && !y.pt.includes(q) ? 'verhaal 1' : y.pt.includes(q) && !x.pt.includes(q) ? 'verhaal 2' : undefined); break; }
    case 'wie': { const m = B.A.flatMap((t) => t.who).find((x) => x[0] === rest); is(m && { u: 'uiterlijk', k: 'karakter' }[m[1]]); break; }
    case 'bewijs': { const t = B.A.find((x) => x.who.some((w) => w[0] === rest)), m = t.who.find((w) => w[0] === rest); is(m[2]); ok(t.z[key - 1], `${where}: no line ${key}`); break; }
    case 'regel': { const t = B.B.find((x) => x.op.some((w) => w[0] === rest)), m = t.op.find((w) => w[0] === rest); is(m[2]); ok(share(m[1].replace('rood', 'rode'), t.z[key - 1]), `${where}: « ${m[1]} » does not stand in line ${key}`); break; }
    case 'tussen': { const t = B.B.find((x) => x.tussen.some((w) => w[0] === rest)), m = t.tussen.find((w) => w[0] === rest); is(m[1]); chosen(m.slice(3)); ok(!/ /.test(key) || !t.z.join(' ').includes(key), `${where}: the answer stands in the text`); break; }
    case 'soortvraag': is(B.B.some((t) => t.op.some((w) => w[0] === rest)) ? 'in de tekst' : B.B.some((t) => t.tussen.some((w) => w[0] === rest)) ? 'zelf nadenken' : undefined); break;
    case 'kern': { const t = B.B.find((x) => x.t === r[0]); is(t.kern[r[1]][0]); chosen(t.kern[r[1]].slice(1)); break; }
    case 'plan': { const t = Q.PLAN.find((x) => x[0] === r[0]), i = t.slice(1).findIndex((l) => l.includes(r.slice(1).join(':'))); is(['begin', 'midden', 'slot'][i]); break; }
    case 'miszin': case 'miswoord': { const t = Q.KLAD.find((x) => x.t === rest), i = t.mis[0] - 1, full = t.mis[2].split(' '), kaal = (w) => (w || '').replace(/[.,!]/g, ''), cut = t.z[i].split(' ').map(kaal), j = full.findIndex((w, q) => kaal(w) !== cut[q]); ok(full.length === cut.length + 1 && full.filter((w, q) => q !== j).map(kaal).join(' ') === cut.join(' '), `${where}: more than one word is missing`); is(k === 'miszin' ? i + 1 : full[j].replace(/[.,!]/g, '')); break; }
    case 'kladslot': { const t = Q.KLAD.find((x) => x.t === rest); is(t.slot[0]); chosen([t.slot[1]]); break; }
    case 'feest': { const t = Q.FEEST.find((x) => x[0] === r[0]); is({ 'Wat?': t[0], 'Wanneer?': t[2], 'Hoe laat?': t[3], 'Waar?': t[4], 'Van wie?': t[5] }[r[1]]); ok(others.every((x) => !$('[data-nl-text]').text().includes(x)), `${where}: ${others[0]} stands in the invitation`); break; }
    case 'feestmis': { const s = rest, no = [[/Kom je ook naar/, 'Wat?'], [/(maan|dins|woens|donder|vrij|zater|zon)dag \d/, 'Wanneer?'], [/\d uur/, 'Hoe laat?'], [/Plaats:/, 'Waar?']].filter((x) => !x[0].test(s)); ok(no.length === 1, `${where}: ${no.length} facts are missing`); is(no[0] && no[0][1]); break; }
    case 'briefdeel': is(['plaats en datum', 'aanhef', 'bericht', 'groet', 'naam'].indexOf(rest) + 1); break;
    default: ok(false, `${where}: the gate does not know « ${k} »`);
  }
}
const FORBID = /(^|[^a-z])(groot mens|grote mensen|piet|zwarte piet|allochtoon|allochtone|neger|dik kind|undefined|nan|bom|bommen|juf en de kinderen)(?![a-z])/i;
function checkPage(id, lv, v, html, extra, T) {
  const where = `${id} L${lv} v${v}`, $ = cheerio.load(html, null, false), root = $('[data-dk]').first(); ok(root.length && /g4-/.test(root.attr('data-dk')), `${where}: no Dutch page root`);
  ok(!$('[data-s1-slot]').length, `${where}: an open picture slot`);
  const vis = $.root().clone(); vis.find('style').remove(); vis.find('*').append(' '); const face = norm(vis.text());
  ok(!/undefined|NaN|\[object|\{[A-Za-z]+[=}]/.test(face), `${where}: broken text`); ok(!FORBID.test(face), `${where}: forbidden word`);
  lexicon(where, $('[data-nl-read]').map((i, e) => { const c = $(e).clone(); c.find('*').before(' ').after(' '); return $(e).find('u, span').length ? $(e).text() : c.text(); }).get());
  $('[data-nl-write]').each((i, e) => lexicon(where, [$(e).attr('data-nl-write')]));
  const keys = [], sig = new Set(), order = [];
  $('[data-c3-item]').each((i, it) => {
    const $it = $(it), key = $it.attr('data-c3-key'), calc = $it.attr('data-nl-calc') || ''; keys.push(calc + '=' + key);
    const o = $it.find('[data-c3-opt]').map((j, x) => $(x).attr('data-c3-opt')).get(), right = $it.find('[data-c3-right="1"]');
    ok(key !== undefined && key !== '', `${where}: an item without a key (${calc})`); if (!ok(calc !== '', `${where}: an item without its question`)) return;
    if (o.length && !$it.attr('data-c3-multi')) {
      ok(right.length === 1, `${where}: ${right.length} right options (${calc})`); ok(new Set(o).size === o.length, `${where}: an option twice: ${o.join(' | ')}`); ok(right.attr('data-c3-opt') === key, `${where}: the key ${key} is not the right option`);
      order.push(o.indexOf(key));
      if (T && o.length > 1) { const f = `${id}|${lv}|${calc.split(':')[0]}|${o.length}`, p = (T.pos[f] = T.pos[f] || Array(o.length).fill(0)); p[o.indexOf(key)]++; const q = (T.len[f] = T.len[f] || [0, 0]); q[1]++; if (o.filter((x) => x.length >= key.length).length === 1) q[0]++; }
    } else if ($it.attr('data-c3-multi')) { ok(right.length >= 1 && right.length < o.length, `${where}: ${right.length} of ${o.length} right (${calc})`); order.push('m' + key); } else order.push(key);
    const s = calc + '|' + o.slice().sort().join('|'); ok(!sig.has(s) || /^(zin|lidzin|waarom|schriftfout)/.test(calc), `${where}: the same item twice (${calc})`); sig.add(s);
    keyCheck(where, id, calc, key, o, $it, $);
  });
  $('[data-nl-sort]').each((i, e) => { const at = $(e).attr('data-nl-sort'), c = at.slice(0, at.indexOf(':')), l = at.slice(at.indexOf(':') + 1).split(',');
    const R = { v: (w) => w[0] === 'v', f: (w) => w[0] === 'f', z: (w) => w[0] === 'z', s: (w) => w[0] === 's', 'met cht': (w) => /cht$/.test(w), 'met gt': (w) => /^(ligt|legt|zegt)$/.test(w), 'woorden met au': (w) => /au/.test(w) && !/ou/.test(w), 'woorden met ou': (w) => /ou/.test(w) && !/au/.test(w), 'lange klank': (w) => S.lang.woord.concat(S.lang.paar, S.dictee.lang.map((s) => ' ' + s.split('|')[1])).some((x) => x.split(' ')[1].replace('-', '') === w), 'korte klank': (w) => S.kort.woord.concat(S.kort.paar, S.dictee.kort.map((s) => ' ' + s.split('|')[1])).some((x) => x.split(' ')[1].replace('-', '') === w), 'klein je': (w) => S.klein.je.some((x) => x + 'je' === w), 'klein tje': (w) => S.klein.tje.some((x) => x + 'tje' === w), 'met je': (w) => S.klein.je.includes(w), 'met tje': (w) => S.klein.tje.includes(w), luisteren: (w) => S.strategie.luister.includes(w), regel: (w) => S.strategie.klankgroep.includes(w), onthouden: (w) => S.strategie.weet.includes(w), lang: (w) => S.lang.woord.some((x) => x.startsWith(w + ' ')), kort: (w) => S.kort.woord.some((x) => x.startsWith(w + ' ')), dicht: (w) => S.dicht.some((x) => x.startsWith(w + ' ')), twee: (w) => S.twee.some((x) => x.startsWith(w + ' ')) }[c];
    if (!ok(!!R, `${where}: unknown box ${c}`)) return; l.filter((w) => w || v <= 15).forEach((w) => ok(R(w), `${where}: ${w} does not belong in the box « ${c} »`)); });
  const xt = (extra || []).map((p) => p.bodyHtml).join('\n'), $x = cheerio.load(xt, null, false); $x('*').append(' '); const x = norm($x.root().text()); ok(x.length > 80, `${where}: no teacher page`);
  if (keys.length) ok(/Antwoorden/.test(x), `${where}: teacher page without the key`);
  ok(!/undefined|NaN|\[object|\{[A-Za-z]+[=}]/.test(x), `${where}: broken text on the teacher page`); ok(!FORBID.test(x), `${where}: forbidden word on the teacher page`);
  ok(!WEB.test(face) && !WEB.test(x), `${where}: a web address`); letters(where, x); told(where, id, $);
  lexicon(where + ' teacher', [x.replace(/“[^”]*”/g, ' ').replace(/Antwoorden.*?(Let op|Tip)/, ' $1')]);
  const dict = /Dictee: zeg de zin, dan nog een keer het woord (.*?)(?: Antwoorden| Lees elke| Lees de zin voor)/.exec(x); if (dict) { const l = dict[1].split(/(?:^| )\d+\. /).filter(Boolean).map((s) => s.trim().split(/ /).pop().toLowerCase()); ok(l.length >= 4, `${where}: dictation of ${l.length} words`); const fw = new Set(face.toLowerCase().split(/[^a-zéëï]+/)); l.forEach((w) => ok(!fw.has(w), `${where}: ${w} is dictated and printed`)); }
  return { keys, order };
}
const build = (id, lv, v) => types[id].build({ theme: null, difficulty: lv, locale: 'nl', unit: null }, { rng: makeRng(instanceSeed({ typeId: id, theme: null, difficulty: lv, seedEpoch: 1, variant: v, unit: null })), variant: v, seedVariant: v });
/** closed lists printed in one order (ja nee, begin midden slot …): the place says nothing the word does not */
const FIXED = /\|(boog|sprookje|rood|wie|soortvraag|plan|toon)\|/, LENOK = /\|(omdat|netjes|meer|groep|meervoud|klein|eind|lidklein)\|/;
function tells(T) {
  for (const [f, p] of Object.entries(T.pos)) { const s = p.reduce((a, b) => a + b, 0); if (s < 200 || FIXED.test(f)) continue; const m = Math.max(...p) / s; ok(m < 1 / p.length + 0.13, `tell of place: ${f}: ${p.join(' ')}`); }
  for (const [f, [a, n]] of Object.entries(T.len)) { const k = Number(f.split('|')[3]); if (n >= 200 && !FIXED.test(f) && !LENOK.test(f)) ok(a / n < (k === 2 ? 0.75 : 0.62), `the right option is the only longest one in ${Math.round((a / n) * 100)} % (${f})`); }
}

(async () => {
  registry(); console.log(`registry: ${IDS.length} types, ${fails} faults`);
  const T = { pos: {}, len: {} }; let built = 0;
  for (const id of IDS) if (types[id]) for (const lv of [1, 2, 3]) {
    const copies = new Set(), ord = [];
    for (let v = 1; v <= SEEDS; v++) { let r; try { r = build(id, lv, v); } catch (e) { ok(false, `${id} L${lv} v${v}: ${e.message}`); continue; } built++; const c = checkPage(id, lv, v, r.bodyHtml, r.extraPages, T); if (v <= 5) copies.add(r.bodyHtml.replace(/<style>[^]*?<\/style>/, '')); if (v <= 2) ord.push(c.order.join(' ')); }
    if (SEEDS >= 5) ok(copies.size === 5, `${id} L${lv}: only ${copies.size} of five copies differ`);
    if (ord.length === 2 && new Set(ord[0].split(' ')).size > 1 && ord[0].split(' ').length >= 3) ok(ord[0] !== ord[1], `${id} L${lv}: copies 1 and 2 share the answer order ${ord[0]}`);
  }
  tells(T); console.log(`pages: ${built} built, ${pass} checks, ${fails} faults`);
  if (WORDS) { fs.writeFileSync(WORDS, JSON.stringify([...USED].sort((a, b) => a.localeCompare(b, 'nl')))); console.log(`${USED.size} words written`); }

  let poisons = 0, killed = 0, controls = 0, clean = 0;
  const judge = (name, fn, re) => { sink = []; try { fn(); } catch (e) { sink.push('threw ' + e.message); } const got = sink; sink = null; if (re === null) { controls++; if (!got.length) clean++; else { fails++; console.log(`FAIL control ${name}: ${got[0]}`); } } else { poisons++; if (got.some((m) => re.test(m))) killed++; else { fails++; console.log(`FAIL poison not killed: ${name}${got.length ? ' (' + got[0] + ')' : ''}`); } } };
  const poisoned = (id, lv, mut) => { const r = build(id, lv, 1), $ = cheerio.load(r.bodyHtml, null, false); let ex = r.extraPages; if (mut) { const x = mut($); if (x) ex = x; } checkPage(id, lv, 1, $.html(), ex, null); };
  if (!NO_POISON && !ONLY.length) {
    for (const id of IDS) for (const lv of [1, 2, 3]) judge(`${id} L${lv}`, () => poisoned(id, lv), null);
    const Pz = (n, id, lv, mut, re) => judge(n, () => poisoned(id, lv, mut), re), it = ($, k, i = 0) => $(`[data-nl-calc^="${k}:"]`).eq(i);
    /** the wrong option made the right one: the key goes with it, so only the gate's own answer can see it */
    const turn = (e) => { const w = e.find('[data-c3-right="0"]').first(); e.find('[data-c3-right="1"]').attr('data-c3-right', '0'); w.attr('data-c3-right', '1'); e.attr('data-c3-key', w.attr('data-c3-opt')); };
    const TURN = { voor: ['G2-101', 1], groep: ['G2-103', 1], eind: ['G2-105', 1], klankgroep: ['G2-106', 1], meer: ['G2-107', 1], plaatpaar: ['G2-109', 1], paar: ['G2-109', 2], auou: ['G2-111', 1], voorstuk: ['G2-112', 1], klein: ['G2-113', 1], meervoud: ['G2-114', 1], waarom: ['G2-104', 3], luister2: ['G2-656', 1], rolzeg: ['G2-657', 1], rolwie: ['G2-657', 3], netjes: ['G2-659', 1], alst: ['G2-659', 2], kopie: ['G2-642', 1], voeg: ['G1-594', 2], lid: ['G2-639', 1], pen: ['G2-929', 1], schriftfout: ['G2-929', 2], denk: ['G2-650', 2], weet: ['G2-920', 1], slot: ['G2-891', 1], soort: ['G2-922', 1], over: ['G2-922', 2], klopt: ['G2-922', 3], gedicht: ['G2-674', 2], boog: ['G2-653', 1], omdat: ['G2-668', 1], toon: ['G2-930', 2], kopje: ['G2-660', 3], hulp: ['G2-923', 2], betekenis: ['G2-923', 1], stapzin: ['G2-741', 1], steek: ['G2-662', 2], groepnaam: ['G2-651', 1], uitleg: ['G2-652', 1], bieb: ['G2-663', 2], boek: ['G2-664', 2], log: ['G2-665', 2], sprookje: ['G2-666', 2], rood: ['G2-889', 2], wie: ['G2-412', 1], tussen: ['G2-714', 1], soortvraag: ['G2-714', 2], kern: ['G2-715', 1], plan: ['G2-669', 1], begin: ['G2-888', 2], kladslot: ['G2-670', 1], feest: ['G2-672', 1], feestmis: ['G2-672', 3] };
    for (const [k, [id, lv]] of Object.entries(TURN)) Pz(`a wrong answer made right: ${k}`, id, lv, ($) => turn(it($, k)), /gate finds|not in the bank|does not begin|no \S+ in|chosen by hand|: no |« Ik|: Ik|: Het|:/);
    Pz('a wrong ending', 'G2-891', 2, ($) => { it($, 'slot').attr('data-c3-key', 'us'); }, /gate finds/); Pz('a wrong number of a card', 'G2-655', 1, ($) => { const e = it($, 'snap'); e.attr('data-c3-key', String((Number(e.attr('data-c3-key')) % 3) + 1)); }, /gate finds/);
    Pz('a wrong order', 'G2-927', 2, ($) => { const e = it($, 'stap'); e.attr('data-c3-key', String((Number(e.attr('data-c3-key')) % 5) + 1)); }, /gate finds/); Pz('a wrong mark', 'G2-638', 2, ($) => { const e = it($, 'teken'); e.attr('data-c3-key', e.attr('data-c3-key') === '?' ? '.' : '?'); }, /gate finds/);
    Pz('a wrong line', 'G2-412', 2, ($) => { const e = it($, 'bewijs'); e.attr('data-c3-key', String((Number(e.attr('data-c3-key')) % 5) + 1)); }, /gate finds/); Pz('a wrong heading', 'G2-660', 2, ($) => { const e = it($, 'deel'); e.attr('data-c3-key', String((Number(e.attr('data-c3-key')) % 4) + 1)); }, /gate finds/);
    Pz('a wrong shelf', 'G2-663', 1, ($) => { const e = it($, 'kast'); e.attr('data-c3-key', String((Number(e.attr('data-c3-key')) % 5) + 1)); }, /gate finds/); Pz('a wrong source', 'G2-925', 1, ($) => { const e = it($, 'bron'); e.attr('data-c3-key', String((Number(e.attr('data-c3-key')) % 4) + 1)); }, /gate finds/);
    Pz('a picture that was not in the story', 'G2-656', 1, ($) => { const e = it($, 'luister'); e.attr('data-c3-key', e.attr('data-c3-key').replace(/[01]/, (c) => (c === '1' ? '0' : '1'))); }, /gate finds/); Pz('the wrong word struck', 'G2-651', 1, ($) => { const e = it($, 'erbij'); e.attr('data-c3-key', '1111'); }, /gate finds/);
    Pz('a word that fits another card', 'G2-662', 1, ($) => { it($, 'spiek').attr('data-c3-key', '11111'); }, /gate finds/); Pz('a part of the letter', 'G2-673', 1, ($) => { it($, 'briefdeel').attr('data-c3-key', '9'); }, /gate finds/); Pz('the missing word', 'G2-670', 2, ($) => { it($, 'miswoord').attr('data-c3-key', 'heel'); }, /gate finds/);
    Pz('a wrong repair', 'G2-107', 2, ($) => { const e = it($, 'herstel'); e.attr('data-c3-key', 'zoomer'); }, /gate finds/); Pz('gt after a short vowel', 'G2-104', 2, ($) => { it($, 'cht').attr('data-nl-calc', 'cht:nacht').attr('data-c3-key', 'gt'); }, /gate finds/); Pz('a group with a vowel in it', 'G2-102', 2, ($) => { it($, 'drie').attr('data-c3-key', 'tri'); }, /consonants/);
    Pz('a wrong article in a sentence', 'G2-639', 3, ($) => { it($, 'lidzin:2').attr('data-c3-key', 'Een'); }, /gate finds/); Pz('a longer word that does not fit', 'G2-643', 1, ($) => { it($, 'langer').attr('data-c3-key', 'x'); }, /./); Pz('a word in the wrong box', 'G2-111', 2, ($) => { $('[data-nl-sort^="woorden met au"]').attr('data-nl-sort', 'woorden met au:touw'); }, /does not belong/);
    Pz('two right options', 'G2-657', 1, ($) => { $('[data-c3-right="0"]').first().attr('data-c3-right', '1'); }, /right options/); Pz('no right option', 'G2-657', 1, ($) => { $('[data-c3-right="1"]').first().attr('data-c3-right', '0'); }, /0 right options/);
    Pz('an option twice', 'G2-923', 1, ($) => { const w = it($, 'betekenis').find('[data-c3-right="0"]'); w.eq(1).attr('data-c3-opt', w.eq(0).attr('data-c3-opt')); }, /option twice/); Pz('a misspelled word', 'G2-664', 1, ($) => { $('[data-nl-read]').first().text('de schrijfer'); }, /not in the lexicon/); Pz('a misspelled word on the teacher page', 'G2-664', 1, () => [{ bodyHtml: build('G2-664', 1, 1).extraPages.map((p) => p.bodyHtml).join('').replace('Let op', 'Let op tekennaar') }], /teacher.*not in the lexicon/);
    Pz('a dictated word on the sheet', 'G2-101', 2, ($) => { const w = /Schrijf op: ([a-z]+)/.exec(cheerio.load(build('G2-101', 2, 1).extraPages.map((p) => p.bodyHtml).join('')).root().text()); $('[data-dk]').append(`<span> ${w[1]} </span>`); }, /dictated and printed/); Pz('broken text', 'G2-741', 1, ($) => { $('[data-dk]').append('<span>undefined</span>'); }, /broken text/); Pz('a forbidden word', 'G2-741', 1, ($) => { $('[data-dk]').append('<span> bommen </span>'); }, /forbidden/);
    Pz('a web address', 'G2-925', 1, ($) => { $('[data-dk]').append('<span> www.eenbieb.nl </span>'); }, /web address/); Pz('a dangerous word for a grown-up', 'G2-925', 1, ($) => { $('[data-dk]').append('<span> een groot mens </span>'); }, /forbidden/); Pz('answer letters one place off', 'G2-659', 1, () => build('G2-659', 1, 1).extraPages.map((p) => ({ bodyHtml: p.bodyHtml.replace('a) ', '') })), /do not begin at a/);
    Pz('an answer in the rule', 'G2-105', 2, ($) => { it($, 'eind').attr('data-nl-calc', 'eind:auto').attr('data-c3-key', 'o'); }, /asked for and printed/); Pz('de for a small word', 'G2-113', 2, ($) => { $('[data-nl-calc^="lidklein:"]').filter((i, e) => /je$/.test($(e).attr('data-nl-calc'))).first().attr('data-c3-key', 'de'); }, /gate finds/);
    Pz('no teacher page', 'G2-741', 1, () => [{ bodyHtml: '' }], /no teacher page/); Pz('a teacher page without key', 'G2-741', 1, () => [{ bodyHtml: '<p>' + 'Het kind schrijft een stappenplan. '.repeat(5) + '</p>' }], /without the key/); Pz('an open slot', 'G2-741', 1, ($) => { $('[data-dk]').append('<div data-s1-slot="x"></div>'); }, /slot/); Pz('an unknown question', 'G2-741', 1, ($) => { it($, 'stapzin').attr('data-nl-calc', 'raad:x'); }, /does not know/);
    judge('tell of place', () => tells({ pos: { 'x|1|a|3': [900, 50, 50] }, len: {} }), /tell/); judge('tell of length', () => tells({ pos: {}, len: { 'x|1|a|3': [800, 1000] } }), /only longest/); judge('no tell', () => tells({ pos: { 'x|1|a|3': [340, 330, 330] }, len: { 'x|1|a|3': [300, 1000] } }), null);
  }

  if (!NO_RENDER) {
    const puppeteer = require(require.resolve('puppeteer', { paths: [WG] })), { renderInstance } = require(path.join(WG, 'render', 'render-instance.js')), { runLints } = require(path.join(WG, 'qa', 'lints.js'));
    const OUTD = path.join(require('os').tmpdir(), 'verify-nl-lit-2-' + process.pid); fs.mkdirSync(OUTD, { recursive: true });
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
        const id = 'G2-657'; await shot(id, 1, 1); const b0 = await pg.evaluate(() => document.querySelector('main.ws-body').innerHTML);
        const vfy = async () => [].concat(await types[id].verify(pg), await runLints(pg, { gradeBand: 'G2' }), await clipped()).map((x) => (typeof x === 'string' ? x : JSON.stringify(x)));
        const c0 = await vfy(); controls++; if (!c0.length) clean++; else { fails++; console.log('FAIL control of the rendered page: ' + c0[0]); }
        const PR = async (name, fn, re) => { await pg.evaluate((h) => { document.querySelector('main.ws-body').innerHTML = h; }, b0); await pg.evaluate(fn); const got = await vfy(); poisons++; if (got.some((x) => re.test(x))) killed++; else { fails++; console.log(`FAIL poison not killed: ${name} (${got[0] || 'nothing'})`); } };
        await PR('stack too tall', () => { const d = document.createElement('div'); d.setAttribute('data-dk-box', ''); d.style.cssText = 'height:260px;width:100px;flex:none;background:#F5E9D2'; document.querySelector('[data-dk]').appendChild(d); }, /stack|below|body/);
        await PR('stack too short', () => { const r = document.querySelector('[data-dk]'); r.style.minHeight = '0'; const d = [...r.children].filter((c) => c.tagName !== 'STYLE'); d.slice(1).forEach((c) => c.remove()); }, /stack/);
        await PR('a text out of its card', () => { const c = document.querySelector('.l2-card .nl-chip'); c.textContent = 'een heel lange tekst die nooit in dit kleine kaartje van groep 4 past, echt veel en veel te lang'; }, /out of|cut off|overflow|clip/);
        await PR('a colour outside the palette', () => { document.querySelector('[data-dk] .nl-chip').insertAdjacentHTML('beforeend', '<svg width="6" height="6" viewBox="0 0 6 6"><rect width="6" height="6" fill="#12AB56"/></svg>'); }, /palette|colou?r/);
      }
    } finally { try { await browser.close(); } catch (e) { /* closed */ } fs.rmSync(OUTD, { recursive: true, force: true }); }
  }
  if (!NO_POISON && !ONLY.length) console.log(`poisons: ${killed}/${poisons} killed; controls: ${clean}/${controls} clean`);
  for (const [k, n] of seenMsg) if (n > 1 && seenMsg.size < 30) console.log(`  x${n} ${k.slice(0, 110)}`);
  console.log(fails ? `verify-nl-lit-2: ${fails} fault(s)` : 'verify-nl-lit-2: all checks pass'); process.exit(fails ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
