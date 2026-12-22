#!/usr/bin/env node
/**
 * verify-nl-lit-3.js: the gate of Batch nl-lit-3 (Daily Teaching System, Dutch groep 5 literacy, 2026-12-22): the 17 spelling and
 * grammar types G3-101 … G3-117 and the Dutch pages of 91 existing types (types/_shared/native/nl.lit-3.js).
 *
 *   1 registry   every type loads with its Dutch page, exercise type in the taxonomy, title <= 70 and unique in Dutch, three level
 *                instructions, description 120-170, teaching point; every sibling and needs lesson of the list has a page
 *   2 words      every word a child or the teacher reads, and every key, is in data/literacy/nl-lit-3-lexicon.json: `words` stand in
 *                the OpenTaal word list, `own` are names, sound words and compounds read one by one, `fout` are the deliberate
 *                mistakes and word parts, each allowed on its own types only
 *   3 pages      every copy (--seeds, 400 a level): one right option, no option twice, the key = the value the gate works out itself
 *                from the rule (stem, stem + t, past tense, plural, diminutive, sound group, order of the alphabet, quotation marks,
 *                inversion …), one question never has two answers, the teacher page has a key, a dictated word is never printed;
 *                copies 1-5 differ; copies 1 and 2 share no answer order
 *   3b classes  (native review, 2026-12-22) an answer readable elsewhere on the sheet or in the rule box; the levels or the copies with
 *                the same sentences; key punctuation; wij, zij, mij, jou without stress; de and het before a noun of the banks
 *   4 tells      the place of the right option over all copies, the right option the only longest or only shortest one
 *   5 render     levels 1-3 x copies 1-5 through the print pipeline: lints, the type's verify, text cut off
 *   6 poisons    every check fed a broken page must fail; a clean page must pass
 *
 *   node scripts/worksheet-gen/qa/verify-nl-lit-3.js [--seeds=400] [--only=G3-101,…] [--no-render] [--render-ids=…] [--no-poison] [--words=<file>]
 *   node scripts/daily/render-slot.js -- node scripts/worksheet-gen/qa/verify-nl-lit-3.js --heights [--only=…]   only the page height: every page of the wave file,
 *   built with the wave's own copies, measured in the browser (620-740 px). Run it after EVERY change of a text or a layout.
 */
'use strict';
const fs = require('fs'), path = require('path');
const WG = path.join(__dirname, '..'), REPO = path.join(WG, '..', '..');
const cheerio = require(require.resolve('cheerio', { paths: [WG, REPO] }));
const { loadType } = require(path.join(WG, 'lib', 'load-types.js')), { makeRng, instanceSeed } = require(path.join(WG, 'lib', 'rng.js'));
const { resolveStrings, withLevelInstruction } = require(path.join(WG, 'i18n', 'strings.js'));
const NATIVE = require(path.join(WG, 'types', '_shared', 'native', 'nl.lit-3.js'));
const args = process.argv.slice(2), opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const SEEDS = Number(opt('seeds', '400')), ONLY = (opt('only', '') || '').split(',').filter(Boolean), WORDS = opt('words', '');
const NO_RENDER = args.includes('--no-render'), NO_POISON = args.includes('--no-poison'), RENDER_IDS = opt('render-ids', '').split(',').filter(Boolean);
const TP = ['sound-groups-in-longer-words', 'f-to-v-s-to-z', 'sentence-dictation', 'verb-stem', 'stem-plus-t', 'no-t-before-jij', 'stem-on-d', 'past-tense-te-de', 'diminutives-etje-pje-kje', 'elen-enen-eren', 'finite-verb', 'adjective-with-or-without-e', 'old-and-new-words', 'i-that-sounds-like-ie', 'c-as-s-or-k', 'words-on-tie', 'apostrophe-s'];
const NEW = Object.fromEntries(TP.map((t, i) => ['G3-' + (101 + i), '3:' + t]));
const SIB = Object.keys(NATIVE).filter((k) => NATIVE[k].build), ALL = [...Object.keys(NEW), ...SIB], IDS = ALL.filter((k) => !ONLY.length || ONLY.includes(k));
let fails = 0, pass = 0; const seenMsg = new Map(); let sink = null;
const ok = (c, msg) => { if (c) { pass++; return true; } if (sink) { sink.push(msg); return false; } fails++; const k = msg.replace(/ v\d+/, ''), n = (seenMsg.get(k) || 0) + 1; seenMsg.set(k, n); if (n === 1 && seenMsg.size <= Number(opt('show', '60'))) console.log('FAIL ' + msg); return false; };
const norm = (s) => String(s || '').replace(/[\u00ad\u2060]/g, '').replace(/\s+/g, ' ').trim(), J = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));

/* ------------------------------------------------ 1. registry */
const types = {}; for (const id of IDS) { try { types[id] = loadType(id); } catch (e) { ok(false, `${id} does not load: ${e.message}`); } }
const G = path.join(REPO, 'frontend', 'content', 'teaching-graph'), STR = J(path.join(WG, 'i18n', 'strings.nl.json')), ADD = J(path.join(G, 'type-additions.json')).types, PTS = new Set(J(path.join(G, 'extra-points.json')).points.map((p) => p.tp));
const TAX = fs.readFileSync(path.join(REPO, 'frontend', 'config', 'topics-taxonomy.json'), 'utf8');
const LESSONS = J(path.join(REPO, 'frontend', 'content', 'units', 'lists', 'nl-literacy-3.json')).units.flatMap((u) => u.points);
const pageOf = (p) => { const m = /^nl-literacy-(\d+)$/.exec(p.needs || ''); return m ? 'G3-' + (64 + Number(m[1])) : (p.types || [])[0]; };
function registry() {
  const titles = new Map(); for (const [id, s] of Object.entries(STR)) { const t = norm(s.title); if (!titles.has(t)) titles.set(t, []); titles.get(t).push(id); }
  for (const id of IDS) {
    const t = types[id]; if (!t) continue; const s = STR[id]; ok(!!s, `${id}: no Dutch strings`); if (!s) continue;
    ok(s.title.length <= 70 && titles.get(norm(s.title)).length === 1, `${id}: title too long or used twice: ${s.title}`);
    ok(TAX.includes(`"${t.exerciseType}"`), `${id}: exercise type ${t.exerciseType} not in the taxonomy`);
    const lv = [1, 2, 3].map((l) => withLevelInstruction(resolveStrings(id, 'nl', t), id, l, 'nl').instruction);
    ok(new Set(lv).size === 3 && lv.every((x) => x && x.length < 112), `${id}: the three level instructions: ${lv.join(' / ')}`);
    const sk = (t.skillSentence || {}).nl; ok(sk && sk.full.length >= 120 && sk.full.length <= 170 && sk.short, `${id}: description of ${sk ? sk.full.length : 0} characters`);
    if (NEW[id]) { ok(String(t.onlyLocales) === 'nl', `${id}: languages`); ok(ADD[id] === NEW[id] && PTS.has(NEW[id]), `${id}: teaching point ${ADD[id]}`); }
    if (!sink) lexicon(id + ' strings', [s.title, ...lv, sk ? sk.full + ' ' + sk.short : ''], id);
  }
  if (!ONLY.length) { const mine = new Set(); for (const p of LESSONS) if (p.kind !== 'existing') { const id = pageOf(p); mine.add(id); ok(ALL.includes(id), `lesson ${p.point}: no Dutch page (${id})`); } ALL.forEach((id) => ok(mine.has(id), `${id}: no lesson of the list uses it`)); }
}

/* ------------------------------------------------ 2. words */
const LEXF = path.join(WG, 'data', 'literacy', 'nl-lit-3-lexicon.json'), LX = fs.existsSync(LEXF) ? J(LEXF) : { words: [], own: [], fout: {} }, LEX = new Set(LX.words.concat(LX.own)), USED = new Map();
const wordsOf = (s) => norm(s).replace(/www\.[a-z.]+/g, ' ').replace(/_+/g, ' ').split(/[^\p{L}’'…-]+/u).map((w) => w.replace(/^[-'’…]+(?!s$|n$)|[-'’…]+$/g, '')).filter((w) => w.length > 1 || /^[u]$/i.test(w));
const low = (w) => w[0].toLowerCase() + w.slice(1), inLex = (w) => LEX.has(w) || LEX.has(low(w)) || LEX.has(w.toLowerCase());
const wrongAt = (w, id) => (LX.fout[w] || LX.fout[low(w)] || []).includes(id);
function lexicon(where, texts, id) { for (const s of texts) for (const w of wordsOf(s)) { if (WORDS) { if (!USED.has(w)) USED.set(w, new Set()); USED.get(w).add(id); continue; } if (inLex(w) || wrongAt(w, id)) pass++; else ok(false, `${where}: « ${w} » is not in the lexicon`); } }

/* ------------------------------------------------ 3. what the gate works out itself */
const TWO = /(aa|ee|oo|uu|oe|ui|eu|ei|ij|ie|au|ou)[a-z]+$/;
const LAST = (s) => (/v$/.test(s) ? s.slice(0, -1) + 'f' : /z$/.test(s) ? s.slice(0, -1) + 's' : s);
/** the ik-form of a verb on -en, from the spelling rule alone; the stress of -elen, -enen, -eren words keeps the last group as it is */
function stem(v) {
  if (/^(gaan|staan|slaan|doen|zien)$/.test(v)) return { gaan: 'ga', staan: 'sta', slaan: 'sla', doen: 'doe', zien: 'zie' }[v];
  let s = v.replace(/en$/, ''); if (/([bcdfgklmnprst])\1$/.test(s)) return s.slice(0, -1);
  if (/[aeou][bdfghklmnprstvz]$/.test(s) && !TWO.test(s) && !/^(?=.*[aeiouy].*[^aeiouy]e[lnr]$)/.test(s)) s = s.slice(0, -1) + s.slice(-2, -1) + s.slice(-1);
  return LAST(s);
}
const past = (v, pl) => { const ik = stem(v), last = v.replace(/en$/, '').slice(-1), t = /(ch|[kfspt])$/.test(v.replace(/en$/, '')) && !/[vz]/.test(last); return ik + (t ? 'te' : 'de') + (pl ? 'n' : ''); };
const joined = (s) => s.replace(/ - /g, ''), bag = (s) => s.toLowerCase().replace(/(\p{L})’(\p{L})/gu, '$1$2').replace(/[^\p{L} ]/gu, '').split(' ').filter(Boolean).sort().join(' ');
const CAT = (w) => { const c = [...w.matchAll(/[aeiouy]+/g)], g = c[0], after = w.slice(g.index + g[0].length, c[1] ? c[1].index : w.length); return after.length < 2 || /^ch$/.test(after) ? 'lange klank' : after[0] === after[1] ? 'korte klank' : 'medeklinker'; };
const SAMEQ = new Map();
/** questions whose answer depends on the text, the card or the shelf above them: the same words may have another answer on another copy */
const CTX = new Set(['G3-103 gat', 'G3-112 gat', 'G3-443 effect', 'G3-829 tekstvraag', 'G3-934 voorzetsels', 'G3-454 onzin', 'G3-442 trapeigen', 'G3-781 typfout', 'G3-671 alinea', 'G3-671 sleutel', 'G3-672 kopje', 'G3-676 genre', 'G3-676 pastbij', 'G3-679 gevoel', 'G3-941 hoofdpersoon', 'G3-941 figuur', 'G3-697 boog', 'G3-685 vergelijking', 'G3-688 gevoel', 'G3-674 bron', 'G3-469 zoekwoorden', 'G3-469 pagina', 'G3-468 geloof', 'G3-758 strip', 'G3-439 turf', 'G3-439 enquete', 'G3-439 reken', 'G3-692 ik', 'G3-263 bedoeld', 'G3-700 controle', 'G3-703 verbind', 'G3-457 brief', 'G3-694 burger', 'G3-694 sterkst', 'G3-705 voorwerp', 'G3-705 beschrijf', 'G3-705 raad', 'G3-705 bericht', 'G3-705 verbeter']);
let ruled = 0;
function keyCheck(where, id, calc, key, o, $it, $) {
  key = key.replace(/^(Vraag|Bevel)(:|, (?=bijvoorbeeld)) ?/, '');
  const i0 = calc.indexOf(':'), k = i0 < 0 ? calc : calc.slice(0, i0), a = i0 < 0 ? '' : calc.slice(i0 + 1), others = o.filter((x) => x !== key), bad = (m) => ok(false, `${where}: ${k} « ${a} » key « ${key} »: ${m}`);
  const is = (want) => { ruled++; return want === undefined || want === null || Number.isNaN(want) ? bad('the gate finds nothing') : String(want) === String(key) ? pass++ : bad(`the gate finds ${want}`); };
  if (k !== 'kolom' && !CTX.has(id + ' ' + k)) { const q = id + '|' + calc; if (!SAMEQ.has(q)) { if (!sink) SAMEQ.set(q, key); } else ok(SAMEQ.get(q) === key, `${where}: ${k} « ${a} » has two answers: ${SAMEQ.get(q)} / ${key}: the gate finds the first`); }
  const g = id.slice(3) + ' ' + k;
  switch (g) {
    case '101 klankgroep': is(CAT(a)); break;
    case '101 splits': is(joined(key) === a ? key : a); break;
    case '102 ikvorm': case '104 ikvorm': if (!/^Ik /.test(a)) is(stem(a.replace(/ →.*$/, ''))); else is(key.length > 2 && !/(en|([a-z])\2|[vz])$/.test(key.replace(/^(teken|open|oefen|reken|regen)$/, 'x')) ? key : 'no ik-form'); break;
    case '104 heel': { const w = a.replace(/^ik | →.*$/g, ''); is(stem(key) === w ? key : 'no verb with the ik-form ' + w); break; }
    case '105 schema': case '107 schema': { const [v, p] = a.split('|'), s = stem(v), d = v === 'rijden' || /[^d]d$/.test(v.replace(/en$/, '')) ? v.replace(/en$/, '').replace(/^(.*[^aeiou])([aeou])d$/, '$1$2$2d') : s; is(p === 'ik' ? d : /wij/.test(p) ? v : d + (/t$/.test(d) ? '' : 't')); break; }
    case '105 tt': case '107 tt': { ruled++; const one = others[0], [s, t] = [key, one].sort((x, y) => x.length - y.length); const ik = /(^|\W)ik(\W|$)/i.test(a.replace(/^.*?(?=…)|/, '')) || /^Ik …|… ik\b/.test(a), pl = /^(Wij|Jullie|Mijn (ouders|zussen|broers|vrienden)|De (kinderen|honden|vogels|buren))|\ben [A-Z]\w+ …/.test(a), st = /… (jij|je)\b/.test(a); ok(/en$/.test(key) || pl ? /en$/.test(key) : ik || st ? key === s : key === t, `${where}: ${k} « ${a} » key « ${key} »: the gate finds ${ik || st ? s : t}`); break; }
    case '106 jij': { const [s, t] = [key, others[0]].sort((x, y) => x.length - y.length), jij = /… (jij\b|je(?! (hond|broer|zus|vader|moeder|oom|tante|opa|oma|juf|vriend|buurman|buurvrouw|meester|neef|nicht|kat|poes|trainer|buurjongen|buurmeisje)))/.test(a); is(jij ? s : t); break; }
    case '106 draai': { ruled++; const w = a.replace(/\.$/, '').split(' '); is([up(w[1].replace(/t$/, '') === LASTT(w[1]) ? w[1].replace(/t$/, '') : w[1].replace(/t$/, '')), 'jij', ...w.slice(2)].join(' ') + '?'); break; }
    case '106 proef': is(/^\S+ (jij|je) (konijn|broer|zus|vader|moeder|oom|tante|opa|oma|juf|vriend|vriendin|buurman|buurvrouw|meester|neef|nicht|hond|kat|poes|trainer|buurjongen|buurmeisje)\b/.test(a) ? 'jouw' : 'jij'); break;
    case '108 vt1': is(past(a.replace(/ →.*$/, ''), false)); break;
    case '108 vt2': is(past(a.replace(/ →.*$/, ''), true)); break;
    case '654 vroeger': case '654 nu': is(k === 'nu' ? stem(a) : past(a, false)); break;
    case '102 meervoud': case '448 meervoud': { const w = k && id === 'G3-448' ? a : a.replace(/f$/, 'v').replace(/s$/, 'z'), root = w.replace(/([aeou])\1([a-z]?)$/, '$1$2'); is([root, w, a].some((x) => key.startsWith(x)) && /en$/.test(key) ? key : root + 'en'); break; }
    case '117 meervoud': is(/[^aeiou][aiouy]$/.test(a) ? a + '’s' : a + 's'); break;
    case '109 klein': is(/^(bezem)$/.test(a) ? a + 'pje' : /^(ring|tekening|wandeling|leerling|slang|tong|ding|gang)$/.test(a) ? a + 'etje' : /[^aeiou][aeou](l|n|r|m|ng)$/.test(a) || /^[aeou](l|n|r|m|ng)$/.test(a) ? (/ng$/.test(a) ? a + 'etje' : a + a.slice(-1) + 'etje') : /m$/.test(a) ? a + 'pje' : /ing$/.test(a) ? a.slice(0, -1) + 'kje' : key); break;
    case '110 elen': { const [b, e] = a.split('…'); ruled++; ok(key.startsWith(b) && key.endsWith(e) && /(el|en|er)en$/.test(key), `${where}: elen « ${a} » key « ${key} »: the gate finds nothing`); break; }
    case '110 klemtoon': is(/[^aeiou]e[lnr]en$/.test(a) ? 'vooraan' : 'in het midden'); break;
    case '111 vraagzin': case '443 vraagzin': ruled++; ok(/\?$/.test(key) && bag(key).replace(/t\b/g, '') === bag(a).replace(/t\b/g, ''), `${where}: ${k} « ${a} » key « ${key} »: the gate finds other words`); break;
    case '443 bevel': ruled++; ok(/\.$/.test(key) && !/\bjij\b/i.test(key), `${where}: bevel: the gate finds jij in « ${key} »`); break;
    case '443 zinsoort': { const may = { '?': ['vraag'], '!': ['uitroep', 'bevel'], '.': [/^(Pak|Doe|Zet|Ga|Kom|Leg|Geef|Ruim|Was|Hang|Stop|Eet|Loop|Wacht|Sluit|Luister|Kijk|Blijf|Maak|Veeg|Neem|Lees|Bel|Schrijf|Help|Vul|Trek|Poets)\b/.test(a) ? 'bevel' : 'mededeling'] }[a.slice(-1)] || []; is(may.includes(key) ? key : may.join(' or ')); break; }
    case '443 teken': is(/^(Wie|Wat|Waar|Wanneer|Waarom|Hoe|Welke?|Mag|Kun|Kom je|Ga je|Heb|Ben|Wil|Is|Zullen|Doe je|Zie je|Loop|Speel je)\b/.test(a) && !/^(Wat een|Wat ben jij ge)/.test(a) ? '?' : key === '?' ? '.' : key); break;
    case '114 iofie': case '115 c': if (k === 'c') is(/^[^c]*c[eiy]/.test(a) ? 's' : 'k'); else if (/\p{L}…r( |\.|$)/u.test(a) || /iek/.test(key)) is(key); break;
    case '657 groter': is(/r$/.test(a) ? a + 'der' : cmp(a)); break;
    case '657 grootst': is(/s$/.test(a) ? a + 't' : a + 'st'); break;
    case '657 danals': is(/\b(even|net zo)\b/.test(a) ? 'als' : /er …|er \S+ …|er \S+ \S+ …|anders …/.test(a) ? 'dan' : undefined); break;
    case '663 aanhaling': case '664 aanhaling2': ruled++; ok(bag(key) === bag(a) && /(: ‘\p{Lu}[^’]*[.!?]’$)|(^‘\p{Lu}[^’]*([!?]’|’,) .*\.$)/u.test(key), `${where}: ${k}: the gate finds ${a}`); others.forEach((x) => ok(bag(x) === bag(key), `${where}: another sentence, not another place of the marks: ${x}`)); break;
    case '663 wie': ruled++; ok(norm(a).toLowerCase().startsWith(key.toLowerCase()) && !others.some((x) => a.toLowerCase().startsWith(x.toLowerCase())), `${where}: wie « ${a} »: the gate finds another speaker than ${key}`); break;
    case '664 achteraan': ruled++; ok(bag(key) === bag(a) && /^‘.*[?!]’ |’, /.test(key) && /\.$/.test(key), `${where}: achteraan « ${key} »: the gate finds other words`); break;
    case '662 komma': ruled++; ok(key === a && !/, en\b/.test(key) && others.every((x) => bag(x) === bag(key)), `${where}: komma « ${key} »: the gate finds a comma before en`); break;
    case '662 kommawoord': is(a.replace(/\.$/, '').split(' ').map((w) => (/,$/.test(w) ? 1 : 0)).join('')); break;
    case '111 pv': { ruled++; ok((key.match(/1/g) || []).length === 1, `${where}: pv « ${a} »: the gate finds more than one verb`); break; }
    case '661 onderwerp': ruled++; ok(/^0*1+0*$/.test(key), `${where}: onderwerp « ${a} »: the gate finds a subject in pieces`); break;
    case '659 strepen': is(key.replace(/ \/ /g, ' ') === a.replace(/\.$/, '') && key.split(' / ').length > 2 ? key : a); break;
    case '665 alfabet': { const [l, w] = a.split('|'); is(l.split('>').sort((x, y) => x.localeCompare(y, 'nl')).indexOf(w) + 1); break; }
    case '442 trap': { const [l, w] = a.split('|'); is(l.split('>').indexOf(w) + 1); break; }
    case '449 plak': { const [x, y] = a.split(' + '), z = y.replace(/^(de|het) /, ''); is(new RegExp('^' + y.split(' ')[0] + ' ' + x).test(key) && key.endsWith(z) ? key : y.split(' ')[0] + ' ' + x + z); break; }
    case '449 knip': { const [x, y] = key.split(' + '); is(a.replace(/^(de|het) /, '').startsWith(x) && a.endsWith(y) ? key : 'another cut'); break; }
    case '450 on': is('on' + a); break;
    case '450 voor': is(a.startsWith(key) && /^(ver|be|on|ont|ge|her)$/.test(key) ? key : 'no such beginning'); break;
    case '450 achter': case '450 stam': is(a.includes(key) && (k === 'stam' || a.endsWith(key)) ? key : 'no such part'); break;
    case '653 grondwoord': ruled++; ok(a.startsWith(key.replace(/en$/, '').slice(0, 3)) && !/(heid|ing)$/.test(key), `${where}: grondwoord « ${a} »: the gate finds no root in ${key}`); break;
    case '653 ingheid': ruled++; ok(/heid$/.test(key) !== /en$/.test(a) && /(heid|ing)$/.test(key), `${where}: ingheid « ${a} »: the gate finds the other ending`); break;
    case '685 rijm': ruled++; ok(key.slice(-2) === a.slice(-2) && !others.some((x) => x.slice(-2) === a.slice(-2)), `${where}: rijm « ${a} »: the gate finds no rhyme with ${key}`); break;
    case '696 jeuzin': case '696 jeu': is(/baas|oude|juf|meester|mevrouw|meneer|agent|dokter|conducteur|directeur|buschauffeur|onbekende|burgemeester|bakker|verkoper|verkoopster|rechter|bezoeker/i.test(a) && !/dokter Bibber/.test(a) && !/kleine meisje|je juf/.test(a) ? (/is dit …|zijn dit …|Is dat …/i.test(a) ? 'uw' : 'u') : /is dit …|zijn dit …|Is dat …/i.test(a) ? 'jouw' : 'je'); break;
    case '696 uvorm': ruled++; ok(/\bu(w)?\b/.test(key) && !/\b(je|jij|jouw)\b/.test(key), `${where}: uvorm: the gate finds je in « ${key} »`); break;
    case '439 turf': { const n = [...$('[data-nl-calc="turf:' + a + '"]')].length; ruled++; ok(n >= 1 && /^\d+$/.test(key), `${where}: turf: the gate finds nothing`); break; }
    case '439 reken': { const T = {}; $('[data-nl-calc^="turf:"]').each((i, e) => { T[$(e).attr('data-nl-calc').slice(5)] = Number($(e).attr('data-c3-key')); }); const m = /^hoeveel meer (.+) dan (.+)\?$/.exec(a), all = Object.values(T); if (all.length > 3) is(/deden mee/.test(a) ? all.reduce((x, y) => x + y, 0) : m && T[m[1]] !== undefined ? T[m[1]] - T[m[2]] : undefined); break; }
    default:
  }
  if (k === 'spelling' || k === 'langer') { if (k === 'spelling' && !WORDS) { ok(inLex(key), `${where}: the gate finds « ${key} » nowhere in the lexicon`); others.filter((x) => x !== 'briefen').forEach((x) => ok(!inLex(x) || wrongAt(x, id) && !LX.words.includes(x), `${where}: the wrong spelling « ${x} » is a real word`)); } }
}
const up = (s) => s.charAt(0).toUpperCase() + s.slice(1), LASTT = (s) => s.replace(/t$/, ''), cmp = (w) => { const d = /[^aeiou][aeiou][bdfgklmnprst]$/.test(w) ? w + w.slice(-1) : /(aa|ee|oo|uu)[^i]$/.test(w) ? w.slice(0, -2) + w.slice(-1) : w; return d.replace(/([^s]|^)s$/, (x) => (/(aa|ee|oo|ie|ij|ei|oe|eu|ui|ou|au)s$/.test(w) ? x.slice(0, -1) + 'z' : x)).replace(/f$/, (x) => (/(aa|ee|oo|ie|ij|ei|oe|eu|ui|ou|au)f$/.test(w) ? 'v' : x)) + 'er'; };
const FORBID = /\b(coca-cola|lego|disney|youtube|tiktok|playmobil|pokémon|nintendo|hema|albert heijn|kut|verdomme|god)\b/i;
/** each question once more in other words, or the same question about the two halves of a page */
const TWICE = /^(waarom|zin|kolom|onzin|soort|gat|alinea|bewijs|vorm|controle|verschil|toptip|verbeter|gevoel|uitleg|sleutel)/;
/** (a) kinds whose answer may stand on the sheet: a label from the rule or the title, a word looked up in the text, the schedule or the bank
 *  above, the given word itself. Every other answer, written or chosen, may stand in its own card only */
const SEEN = { ...Object.fromEntries('101 klankgroep;105 schema;106 proef;107 schema;110 klemtoon;113 oudnieuw;113 verbind;444 kaart;444 soort;668 fout;443 zinsoort;971 verbind;829 signaal;829 signaalwoord;829 tekstvraag;829 kolom;654 tijd;654 gat;112 gat;659 zinsdeel;661 vervang;536 past;984 iglijk;450 voor;450 achter;530 woordsoort;530 soort;657 danals;934 voorzetsel;934 waarwanneer;658 gevoel;658 lidwoord;658 gevoelzin;658 gat;454 onzinvraag;454 onzinwaarom;449 dehet;665 opzoeken;665 opzoekvorm;986 fries;986 engels;262 waarhoor;262 klopt;707 praatschrijf;977 tijdwoord;664 hoe;439 enquete;439 tip'.split(';').map((k) => ['G3-' + k, 1])) };
const READING = new Set('781 459 670 671 973 672 465 676 981 780 502 678 679 941 697 574 980 978 979 685 983 686 684 688 689 674 469 763 468 673 975 758 266 976 696 693 691 692 698 700 701 704 703 457 694 683 681 682 705 974 675 677 690 695 699 702 263 458 982'.split(' ').map((n) => 'G3-' + n));
const rx = (w) => new RegExp('(?<![\\p{L}])' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![\\p{L}])', 'iu');
function leak(where, id, $) {
  if (READING.has(id)) return; const title = norm((STR[id] || {}).title);
  $('[data-c3-item]').each((i, e) => {
    const kind = ($(e).attr('data-nl-calc') || '').split(':')[0], key = norm($(e).attr('data-c3-key')).replace(/^(de|het|een|ik) /, ''); if (SEEN[id + ' ' + kind] || key.length < 3 || /^[\d m]+$/.test(key) || /^bijvoorbeeld/.test(key)) return;
    const c = $.root().clone(); c.find('style').remove(); const me = c.find('[data-c3-item]').eq(i), card = me.closest('.l2-card'); (card.length ? card : me.parent()).replaceWith(' '); c.find('[data-c3-opt]').remove(); c.find('*').append(' ');
    ok(!rx(key).test(title + ' ' + norm(c.text())), `${where}: the answer « ${key} » (${kind}) is readable elsewhere on the sheet`);
  });
}
/** the letter in front of an answer = the letter in front of the item on the sheet; an exercise begins at a) and leaves no letter out */
function letters(where, x) { const m = /Antwoorden (.*)$/.exec(x); if (!m) return; for (const s of m[1].split(/Opdracht \d+: /).slice(1)) { const l = [...s.split(/ Let op | Tip /)[0].matchAll(/(?:^| · )([a-l])\) /g)].map((q) => q[1]); if (/ · [b-l]\) |^[a-l]\) /.test(s)) ok(/^a\) /.test(s) && l.every((c, i) => c === 'abcdefghijkl'[i]), `${where}: the answers do not begin at a) or leave a letter out: ${s.slice(0, 60)}`); } }
function rowLetters(where, $, keys) {
  const isNum = (e) => /^[a-l]$/.test($(e).text()) && /width:14px/.test($(e).attr('style') || ''), page = {}; let cur = '', sec = null;
  for (const e of $('.n3-sec *').toArray()) { const s = $(e).closest('.n3-sec')[0]; if (s !== sec) { sec = s; cur = ''; } if (isNum(e)) cur = $(e).text(); const l = $(e).attr('data-c3-item'); if (l !== undefined) { const n = $(e).find('span').toArray().find(isNum); page[l] = n ? $(n).text() : cur; } }
  for (const [l, k, r] of keys || []) ok(!page[l] || page[l] === String(r || '').replace(/[^a-l]/g, ''), `${where}: the key says ${r || 'no letter'}, the sheet ${page[l]}: ${k.slice(0, 40)}`);
}
/** (f) wij, zij, mij, jou are for contrast and rows of verb forms; everywhere else we, ze, me, je */
/** 105-108 rows of verb forms, 661 the pronouns themselves, 696 je and u */
const STRESS = [/^G3-(105|106|107|108|661|696)$/], FREE = [/(ik|jij|jullie|gisteren\)|…|→|·|\/|,|of|en|dan|als|maar|zeggen|zo staan|die|nu|is|Kies|zeggen:|proef:) ?(wij|zij|mij|jou)\b/i, /\b(voor|met|tegen|op|van|bij|naar|aan|in|om|over) (mij|jou)\b/i, /\b(wij|zij) (\(|en|of|\/|·|→|,)/i, /zeggen wij nu/, /help ik jou/, /wij s staat/, /Mij helpen/];
function stressed(where, id, t) { if (STRESS[0].test(id)) return; for (const m of t.matchAll(/.{0,16}(?<![\p{L}])([WwZz]ij|[Mm]ij|[Jj]ou)(?![\p{L}]).{0,9}/gu)) ok(FREE.some((r) => r.test(m[0])), `${where}: stressed without a reason: « ${m[0]} »`); }
/** (g) nouns with their article, from the banks of this batch */
const LIDW = (() => { const T = require(path.join(WG, 'data', 'literacy', 'nl-lit-3-taal.js')), S = require(path.join(WG, 'data', 'literacy', 'nl-lit-3-spel.js')), m = new Map(); for (const [a, n] of [...S.BIJV.woord, ...T.GEVOEL.w, ...T.WOORDENBOEK.blz.flat().map(([w, a]) => [a, w]), ['de', 'letter'], ['het', 'woord'], ['de', 'zin'], ['het', 'verhaal'], ['de', 'tekst'], ['het', 'werkwoord'], ['het', 'kind'], ['het', 'gedicht'], ['de', 'vraag'], ['het', 'antwoord'], ['het', 'boek'], ['de', 'brief'], ['het', 'kopje'], ['de', 'alinea'], ['het', 'schema'], ['de', 'kaart'], ['het', 'weiland'], ['de', 'sloot'], ['het', 'wad'], ['de', 'molen'], ['het', 'kasteel']]) if (a === 'de' || a === 'het') { if (m.has(n) && m.get(n) !== a) m.set(n, ''); else m.set(n, a); } return m; })();
function article(where, t) { t = t.replace(/het spijt/gi, ''); for (const m of t.matchAll(/(?<![\p{L}])(de|het|dit|dat|deze|die|welk|welke|elk|elke|ieder|iedere|ons|onze) (\p{Ll}{3,})(?![\p{L}])/giu)) { const a = LIDW.get(m[2]), w = m[1].toLowerCase(), h = /^(het|dit|dat|welk|elk|ieder|ons)$/.test(w); if (a) ok(h === (a === 'het') || /^(dat|die|het)$/.test(w) && STACK.test(m[2]), `${where}: article « ${m[0]} »`); } }
const STACK = /^(raad|slot|bank|bloem|slang)$/;
/** (d) what the page asks, for the comparison of levels and copies: the question with its text and its options */
const asks = ($) => new Set($('[data-c3-item]').map((i, e) => `${$(e).attr('data-nl-calc')}|${norm($(e).text())}|${$(e).attr('data-c3-key') || ''}`).get());
const share = (a, b) => (a.size < 4 || b.size < 4 ? 0 : [...a].filter((x) => b.has(x)).length / Math.min(a.size, b.size));
/** labels and fixed lists: the same question about another text */
const LEVELOK = new Set(['G3-671', 'G3-439', 'G3-700', 'G3-673', 'G3-574', 'G3-694', 'G3-695']), COPYOK = new Set(['G3-671', 'G3-439', 'G3-459', 'G3-684', 'G3-829', 'G3-701', 'G3-704', 'G3-457', 'G3-694', 'G3-705', 'G3-266']);
function sameLevels(id, A) { for (let v = 1; v <= 5; v++) for (const [a, b] of [[1, 2], [2, 3], [1, 3]]) if (A[a + '/' + v] && A[b + '/' + v] && !LEVELOK.has(id)) ok(share(A[a + '/' + v], A[b + '/' + v]) <= 0.5, `${id} v${v}: levels ${a} and ${b} ask the same`); for (const l of [1, 2, 3]) for (let v = 1; v < 5; v++) for (let w = v + 1; w <= 5; w++) if (A[l + '/' + v] && A[l + '/' + w] && !COPYOK.has(id)) ok(share(A[l + '/' + v], A[l + '/' + w]) <= (w === 2 ? 0.5 : 0.85), `${id} L${l}: copies ${v} and ${w} ask the same`); }
/** (c) on the five copies a class gets: the right option the only longest one in at most six of ten */
function longest(L) { for (const [k, [a, n]] of Object.entries(L)) if (n >= 5) ok(a / n <= 0.6, `${k}: the right option is the only longest one in ${a} of ${n} on the five copies`); }
function checkPage(id, lv, v, html, extra, T, metaKeys) {
  const where = `${id} L${lv} v${v}`, $ = cheerio.load(html, null, false), root = $('[data-dk]').first(); ok(root.length && /-g5-/.test(root.attr('data-dk')), `${where}: no Dutch page root`);
  ok(!$('[data-s1-slot]').length, `${where}: an open picture slot`);
  const vis = $.root().clone(); vis.find('style').remove(); vis.find('*').append(' '); const face = norm(vis.text());
  ok(!/undefined|NaN|\[object|\{[A-Za-z]+[=}]|\*\*|__/.test(face), `${where}: broken text`); ok(!FORBID.test(face), `${where}: forbidden word`); ok(!/[“”„"]|(^| )'/.test(face), `${where}: another kind of quotation mark`);
  lexicon(where, $('[data-nl-read]').map((i, e) => { const c = $(e).clone(); c.find('[data-c3-item]').replaceWith(' … '); c.find('.n3-gat').replaceWith('…'); return c.text(); }).get(), id);
  $('[data-nl-write]').each((i, e) => lexicon(where, [$(e).attr('data-nl-write')], id));
  $('[data-nl-whole]').each((i, e) => lexicon(where, [$(e).attr('data-nl-whole')], id));
  const keys = [], sig = new Set(), order = [];
  $('[data-c3-item]').each((i, it) => {
    const $it = $(it), key = $it.attr('data-c3-key'), calc = $it.attr('data-nl-calc') || ''; keys.push(calc + '=' + key);
    const o = $it.find('[data-c3-opt]').map((j, x) => $(x).attr('data-c3-opt')).get(), right = $it.find('[data-c3-right="1"]');
    ok(key !== undefined && key !== '', `${where}: an item without a key (${calc})`); if (!ok(calc !== '', `${where}: an item without its question`)) return;
    lexicon(where + ' key', [key], id); lexicon(where + ' option', o, id);
    if (o.length && !$it.attr('data-c3-multi')) {
      ok(right.length === 1, `${where}: ${right.length} right options (${calc})`); ok(new Set(o.map((x) => x.toLowerCase())).size === o.length || /hoofdletter|aanhaling|foutloos/.test(calc), `${where}: an option twice: ${o.join(' | ')}`); ok(right.attr('data-c3-opt') === key || key.startsWith(right.attr('data-c3-opt')), `${where}: the key ${key} is not the right option`);
      order.push(o.indexOf(right.attr('data-c3-opt')));
      if (T && o.length > 1) { const f = `${id}|${lv}|${calc.split(':')[0]}|${o.length}`, r = right.attr('data-c3-opt') || '', p = (T.pos[f] = T.pos[f] || Array(o.length).fill(0)); p[o.indexOf(r)]++; const q = (T.len[f] = T.len[f] || [0, 0, 0]); if (v <= 5 && T.vijf) { const y = (T.vijf[f] = T.vijf[f] || [0, 0]); y[1]++; if (o.every((x) => x === r || x.length < r.length - 2)) y[0]++; } q[1]++; if (o.every((x) => x === r || x.length < r.length - 2)) q[0]++; if (o.every((x) => x === r || x.length > r.length + 2)) q[2]++; }
    } else if ($it.attr('data-c3-multi')) { ok(right.length >= 1 && right.length < o.length, `${where}: ${right.length} of ${o.length} right (${calc})`); order.push('m' + key); } else if (/^\S{1,2}$/.test(key)) order.push(key);
    const s = calc + '|' + o.slice().sort().join('|'); ok(!sig.has(s) || TWICE.test(calc), `${where}: the same item twice (${calc})`); sig.add(s);
    keyCheck(where, id, calc, key, o, $it, $);
    if (id === 'G3-110' && lv === 3 && /^spelling:/.test(calc)) ok((String(key).match(/ei|ij|ui|ou|au|ie|aa|ee|oo|uu|eu|oe|[aeiouy]/g) || []).length >= 3, `${where}: « ${key} » has no three sound groups, the stress rule of the box does not fit it`);
  });
  const xt = (extra || []).map((p) => p.bodyHtml).join('\n'), $x = cheerio.load(xt, null, false); $x('style').remove(); $x('*').append(' '); const x = norm($x.root().text()); ok(x.length > 80, `${where}: no teacher page`);
  letters(where, x); rowLetters(where, $, metaKeys); leak(where, id, $); stressed(where, id, face); stressed(where + ' teacher', id, x); article(where, face); article(where + ' teacher', x);
  ok(!/(?<!\p{L})Ij\p{L}/u.test(face + x), `${where}: Ij must be IJ: ${(/Ij\p{L}+/u.exec(face + x) || [''])[0]}`);
  ok(!/[\p{L}\d][.?!][.,;:](?=\s|$)/u.test(x.replace(/\.\.\./g, '')), `${where}: two marks after each other in the key: ${(/.{0,24}[\p{L}\d][.?!][.,;:](?=\s|$)/u.exec(x) || [''])[0]}`); ok(!/[\p{L}\d][.?!][.,;:](?=\s|$)/u.test(face), `${where}: two marks after each other on the sheet`);
  if (keys.length) ok(/Antwoorden/.test(x), `${where}: teacher page without the key`);
  ok(!/undefined|NaN|\[object|\{[A-Za-z]+[=}]|\*\*|__/.test(x), `${where}: broken text on the teacher page`); ok(!FORBID.test(x), `${where}: forbidden word on the teacher page`);
  lexicon(where + ' teacher', [x], id);
  const dict = /(?:Dictee|Woorddictee|Zinnendictee)[^:]*: (.*?)(?: Antwoorden| Let op| Tip|$)/.exec(x); if (dict && /^G3-(101|110|114|116)$/.test(id)) { const l = $('[data-nl-calc^="dictee:"]').map((i, e) => $(e).attr('data-c3-key')).get(), fw = new Set(face.toLowerCase().split(/[^a-zéëï’]+/)); l.forEach((w) => ok(!fw.has(w.toLowerCase()), `${where}: ${w} is dictated and printed`)); }
  if (id === 'G3-103') $('[data-nl-calc^="dicteezin:"]').each((i, e) => { const w = $(e).attr('data-c3-key'); ok(x.includes(norm(w)), `${where}: the dictated sentence is not on the teacher page: ${w}`); ok(!face.includes(norm(w)), `${where}: ${w} is dictated and printed`); });
  return { keys, order };
}
const build = (id, lv, v) => types[id].build({ theme: null, difficulty: lv, locale: 'nl', unit: null }, { rng: makeRng(instanceSeed({ typeId: id, theme: null, difficulty: lv, seedEpoch: 1, variant: v, unit: null })), variant: v, seedVariant: v });
/** closed lists printed in one order (ja nee, waar niet waar, letters …): the place says nothing the word does not; LEN: the longest or
 *  shortest word is the answer because of the rule itself (stem + t, de past of a double consonant, one m …), read by hand */
const FIXED = /\|(reden|tweec|boeksoort|allebei|verteller|strip|controle)\|/, LENOK = /x^/;
function tells(T) {
  for (const [f, p] of Object.entries(T.pos)) { const s = p.reduce((a, b) => a + b, 0); if (s < 120 || FIXED.test(f)) continue; const m = Math.max(...p) / s; ok(m < 1 / p.length + 0.15, `tell of place: ${f}: ${p.join(' ')}`); }
  for (const [f, [a, n, z]] of Object.entries(T.len)) { const k = Number(f.split('|')[3]), top = k === 2 ? 0.75 : 0.62; if (n >= 120 && !FIXED.test(f) && !LENOK.test(f)) { ok(a / n < top, `the right option is the only longest one in ${Math.round((a / n) * 100)} % (${f})`); ok(z / n < top, `the right option is the only shortest one in ${Math.round((z / n) * 100)} % (${f})`); } }
}

/** the height of every page the wave makes (all types, levels and copies), with the page check of the generator itself; two poisons */
async function heights() {
  const puppeteer = require(require.resolve('puppeteer', { paths: [WG] })), { buildPage } = require(path.join(WG, 'page', 'shell.js')), W = J(path.join(WG, 'waves', 'wave-yjd-nl.json'));
  const F = path.join(require('os').tmpdir(), `heights-nl-lit-3-${process.pid}.html`), url = require('url').pathToFileURL(F).href, browser = await puppeteer.launch({ headless: 'new' }), pg = await browser.newPage(); let n = 0, low = 999, high = 0;
  await pg.setViewport({ width: 703, height: 945, deviceScaleFactor: 2 });
  const look = async (id, lv, q) => { const t = types[id], r = t.build({ theme: null, difficulty: lv, locale: 'nl', unit: null }, { rng: makeRng(instanceSeed({ typeId: id, theme: null, difficulty: lv, seedEpoch: W.seedEpoch, variant: q.seedVariant, unit: null })), variant: q.copy, seedVariant: q.seedVariant }), s = withLevelInstruction(resolveStrings(id, 'nl', t), id, lv, 'nl'); fs.writeFileSync(F, buildPage({ title: s.printTitle || s.title, instruction: s.instruction, bodyHtml: r.bodyHtml, locale: 'nl', pageSize: 'a4', ...(r.extraPages ? { extraPages: r.extraPages } : {}) })); await pg.goto(url, { waitUntil: 'load' }); await pg.evaluate(() => document.fonts.ready); };
  const stack = () => pg.evaluate(() => { const R = document.querySelector('[data-dk]'), top = R.getBoundingClientRect().top; return Math.round(Math.max(...[...R.querySelectorAll('[data-dk-box], svg, img')].map((e) => e.getBoundingClientRect()).filter((r) => r.width > 1 && r.height > 1).map((r) => r.bottom)) - top); });
  try {
    for (const id of W.types.filter((k) => IDS.includes(k))) for (const lv of [1, 2, 3]) for (const q of W.levels[id][lv]) { await look(id, lv, q); const h = await stack(); n++; low = Math.min(low, h); high = Math.max(high, h); const f = await types[id].verify(pg); if (!(h >= 620 && h <= 740) && !f.some((x) => /stack/.test(x))) f.push(`the stack is ${h} px (620-740)`); ok(!f.length, `${id} L${lv} copy ${q.copy}: ${f.slice(0, 3).join('; ')}`); }
    const id = W.types.filter((k) => IDS.includes(k))[0], q = W.levels[id][1][0], P = async (name, fn) => { await look(id, 1, q); const c = await types[id].verify(pg); await pg.evaluate(fn); const f = await types[id].verify(pg); const hit = !c.length && f.some((x) => /the stack is/.test(x)); ok(hit, `poison not killed: ${name}`); return hit; };
    const k = [await P('a page too tall', () => { const d = document.createElement('div'); d.setAttribute('data-dk-box', ''); d.style.cssText = 'height:200px;width:90px;flex:none'; document.querySelector('[data-dk]').appendChild(d); }), await P('a page too short', () => { const r = document.querySelector('[data-dk]'); r.style.minHeight = '0'; [...r.children].filter((c) => c.tagName !== 'STYLE').slice(1).forEach((c) => c.remove()); })];
    console.log(`heights: ${n} pages measured, ${low}-${high} px; poisons ${k.filter(Boolean).length}/2 killed`);
  } finally { await browser.close(); fs.rmSync(F, { force: true }); }
  console.log(fails ? `verify-nl-lit-3 --heights: ${fails} fault(s)` : 'verify-nl-lit-3 --heights: all pages fit'); process.exit(fails ? 1 : 0);
}
(async () => {
  if (args.includes('--heights')) return heights();
  registry(); console.log(`registry: ${IDS.length} types, ${fails} faults`);
  for (const id of IDS) if (STR[id] && types[id]) { const s = STR[id]; stressed(id + ' strings', id, [s.title, ...[1, 2, 3].map((l) => withLevelInstruction(resolveStrings(id, 'nl', types[id]), id, l, 'nl').instruction), (types[id].skillSentence || {}).nl.full].join(' ')); }
  const T = { pos: {}, len: {}, vijf: {} }; let built = 0, A = {}, last = '';
  for (const id of IDS) if (types[id]) for (const lv of [1, 2, 3]) {
    if (last !== id) { if (last) sameLevels(last, A); A = {}; last = id; }
    const copies = new Set(), ord = [];
    for (let v = 1; v <= SEEDS; v++) { let r; try { r = build(id, lv, v); } catch (e) { ok(false, `${id} L${lv} v${v}: ${e.message}`); continue; } built++; const c = checkPage(id, lv, v, r.bodyHtml, r.extraPages, T, r.meta.keys); if (v <= 5) A[lv + '/' + v] = asks(cheerio.load(r.bodyHtml, null, false)); if (v <= 5) copies.add(r.bodyHtml.replace(/<style>[^]*?<\/style>/, '')); if (v <= 2) ord.push(c.order.join(' ')); }
    if (SEEDS >= 5) ok(copies.size === 5, `${id} L${lv}: only ${copies.size} of five copies differ`);
    if (ord.length === 2 && new Set(ord[0].split(' ')).size > 1 && ord[0].split(' ').length >= 3) ok(ord[0] !== ord[1], `${id} L${lv}: copies 1 and 2 share the answer order ${ord[0]}`);
  }
  if (last) sameLevels(last, A); if (SEEDS >= 5) longest(T.vijf);
  tells(T); console.log(`pages: ${built} built, ${pass} checks, ${ruled} answers worked out by the gate, ${SAMEQ.size} questions with one answer each, ${fails} faults`);
  if (WORDS) { fs.writeFileSync(WORDS, JSON.stringify([...USED].sort((a, b) => a[0].localeCompare(b[0], 'nl')).map(([w, s]) => [w, [...s]]))); console.log(`${USED.size} words written`); }

  let poisons = 0, killed = 0, controls = 0, clean = 0;
  const judge = (name, fn, re) => { sink = []; try { fn(); } catch (e) { sink.push('threw ' + e.message); } const got = sink; sink = null; if (re === null) { controls++; if (!got.length) clean++; else { fails++; console.log(`FAIL control ${name}: ${got[0]}`); } } else { poisons++; if (got.some((m) => re.test(m))) killed++; else { fails++; console.log(`FAIL poison not killed: ${name}${got.length ? ' (' + got[0] + ')' : ''}`); } } };
  const poisoned = (id, lv, mut) => { const r = build(id, lv, 1), $ = cheerio.load(r.bodyHtml, null, false); let ex = r.extraPages; if (mut) { const x = mut($); if (x) ex = x; } checkPage(id, lv, 1, $.html(), ex, null); };
  if (!NO_POISON && !ONLY.length) {
    for (const id of IDS) for (const lv of [1, 2, 3]) judge(`${id} L${lv}`, () => poisoned(id, lv), null);
    const Pz = (n, id, lv, mut, re) => judge(n, () => poisoned(id, lv, mut), re), it = ($, k, i = 0) => { const e = $(`[data-nl-calc^="${k}:"]`).eq(i); if (!e.length) throw new Error('no item ' + k); return e; };
    /** a wrong option made the right one, the key goes with it: only the gate's own answer can see it. First with an empty memory (the rules), for every other kind with the memory of the clean pages */
    const turn = (e) => { const w = e.find('[data-c3-right="0"]').first(); if (!w.length) throw new Error('nothing to turn'); e.find('[data-c3-right="1"]').attr('data-c3-right', '0'); w.attr('data-c3-right', '1'); e.attr('data-c3-key', w.attr('data-c3-opt')); };
    const lvOf = (id, sel) => [1, 2, 3].find((lv) => cheerio.load(build(id, lv, 1).bodyHtml)(sel).length);
    const RULE = { 'G3-101': ['klankgroep', 'spelling'], 'G3-102': ['spelling'], 'G3-105': ['tt'], 'G3-106': ['jij', 'proef'], 'G3-107': ['tt'], 'G3-108': [], 'G3-109': ['klein'], 'G3-110': ['spelling', 'klemtoon'], 'G3-114': ['spelling'], 'G3-115': ['c'], 'G3-116': ['spelling'], 'G3-117': ['spelling'], 'G3-443': ['zinsoort'], 'G3-653': ['ingheid'], 'G3-657': ['danals'], 'G3-662': ['komma'], 'G3-663': ['wie', 'aanhaling'], 'G3-685': ['rijm'], 'G3-696': ['jeu', 'jeuzin'] };
    const mem = new Map(SAMEQ); for (const [id, l] of Object.entries(RULE)) for (const k of l) { SAMEQ.clear(); const lv = lvOf(id, `[data-nl-calc^="${k}:"]`); Pz(`rule ${id} ${k}: a wrong answer made right`, id, lv, ($) => turn(it($, k)), /the gate finds|real word|nowhere/); } for (const [q, x] of mem) SAMEQ.set(q, x);
    let kinds = 0; for (const id of IDS) for (const lv of [1, 2, 3]) { const $ = cheerio.load(build(id, lv, 1).bodyHtml), done = new Set(); $('[data-c3-item]:not([data-c3-multi])').each((i, e) => { const k = $(e).attr('data-nl-calc').split(':')[0]; if (!$(e).find('[data-c3-opt]').length || done.has(k) || CTX.has(id + ' ' + k)) return; done.add(k); kinds++; const n = $(`[data-c3-item]`).index(e); Pz(`${id} L${lv} ${k}: a wrong answer made right`, id, lv, (q) => turn(q('[data-c3-item]').eq(n)), /the gate finds|two answers/); }); } console.log(`${kinds} kinds of question turned round`);
    const KEY = [['G3-104', 'ikvorm', 'xen'], ['G3-104', 'heel', 'xxen'], ['G3-105', 'schema', 'wer'], ['G3-107', 'schema', 'wor'], ['G3-108', 'vt1', 'beltte'], ['G3-108', 'vt2', 'beltten'], ['G3-102', 'meervoud', 'neussen'], ['G3-117', 'meervoud', 'taxis'], ['G3-101', 'splits', 'schom - me'], ['G3-110', 'elen', 'tekennen'], ['G3-106', 'draai', 'Helpt jij je broer?'], ['G3-111', 'vraagzin', 'Kookt papa soep?'], ['G3-111', 'pv', '1100'], ['G3-443', 'bevel', 'Jij belt oma op.'], ['G3-443', 'teken', ';'], ['G3-657', 'groter', 'warmmer'], ['G3-657', 'grootst', 'warmest'], ['G3-664', 'achteraan', '‘Het eten is klaar’ roept.'], ['G3-662', 'kommawoord', '1000000'], ['G3-661', 'onderwerp', '10100'], ['G3-659', 'strepen', 'De / kat'], ['G3-665', 'alfabet', '9'], ['G3-442', 'trap', '9'], ['G3-449', 'plak', 'het boomappel'], ['G3-449', 'knip', 'x + y'], ['G3-450', 'on', 'on'], ['G3-450', 'voor', 'x'], ['G3-450', 'achter', 'x'], ['G3-653', 'grondwoord', 'x'], ['G3-696', 'uvorm', 'Is dit jouw tas?'], ['G3-439', 'reken', '99'], ['G3-654', 'nu', 'danst']];
    for (const [id, k, x] of KEY) { SAMEQ.clear(); const lv = lvOf(id, `[data-nl-calc^="${k}:"]`); Pz(`rule ${id} ${k}: a wrong key`, id, lv, ($) => { it($, k).attr('data-c3-key', x); }, /the gate finds/); } for (const [q, x] of mem) SAMEQ.set(q, x);
    Pz('another place of the marks with other words', 'G3-663', lvOf('G3-663', '[data-nl-calc^="aanhaling:"]'), ($) => { it($, 'aanhaling').find('[data-c3-right="0"]').first().attr('data-c3-opt', 'Oma slaapt.'); }, /another sentence/);
    const F = 'G3-262'; Pz('two right options', F, 1, ($) => { $('[data-c3-right="0"]').first().attr('data-c3-right', '1'); }, /right options/); Pz('no right option', F, 1, ($) => { $('[data-c3-right="1"]').first().attr('data-c3-right', '0'); }, /0 right options/);
    Pz('an option twice', 'G3-468', 1, ($) => { const w = $('[data-c3-item]').filter((i, e) => $(e).find('[data-c3-right="0"]').length > 1).first().find('[data-c3-right="0"]'); if (w.length < 2) throw new Error('no three options'); w.eq(1).attr('data-c3-opt', w.eq(0).attr('data-c3-opt')); }, /option twice/);
    Pz('a misspelled word', F, 1, ($) => { $('[data-nl-read]').first().text('de schrijfer'); }, /not in the lexicon/); Pz('a deliberate mistake on another type', F, 1, ($) => { $('[data-nl-read]').first().text('twee huisen'); }, /not in the lexicon/); Pz('a misspelled key', F, 1, ($) => { $('[data-c3-item]').first().attr('data-c3-key', 'waarr'); }, /key: .*not in the lexicon/);
    Pz('a misspelled word on the teacher page', F, 1, () => [{ bodyHtml: build(F, 1, 1).extraPages.map((p) => p.bodyHtml).join('').replace('Antwoorden', 'Antwoorden tekennaar') }], /teacher.*not in the lexicon/); Pz('a wrong spelling that is a real word', 'G3-101', lvOf('G3-101', '[data-nl-calc^="spelling:"]'), ($) => { it($, 'spelling').find('[data-c3-right="0"]').attr('data-c3-opt', 'huis'); }, /real word/);
    Pz('a dictated word on the sheet', 'G3-110', lvOf('G3-110', '[data-nl-calc^="dictee:"]'), ($) => { const w = it($, 'dictee').attr('data-c3-key'); $('[data-dk]').append(`<span> ${w} </span>`); }, /dictated and printed/); Pz('a dictated sentence on the sheet', 'G3-103', lvOf('G3-103', '[data-nl-calc^="dicteezin:"]'), ($) => { const w = it($, 'dicteezin').attr('data-c3-key'); $('[data-dk]').append(`<span> ${w} </span>`); }, /dictated and printed/);
    Pz('broken text', F, 1, ($) => { $('[data-dk]').append('<span>undefined</span>'); }, /broken text/); Pz('a forbidden word', F, 1, ($) => { $('[data-dk]').append('<span> lego </span>'); }, /forbidden/); Pz('low opening quotation marks', F, 1, ($) => { $('[data-dk]').append('<span> „Ja” </span>'); }, /quotation mark/); Pz('an item twice', 'G3-104', lvOf('G3-104', '[data-nl-calc^="ikvorm:"]'), ($) => { it($, 'ikvorm', 1).attr('data-nl-calc', it($, 'ikvorm').attr('data-nl-calc')); }, /same item twice/); Pz('an item without a question', F, 1, ($) => { $('[data-c3-item]').first().removeAttr('data-nl-calc'); }, /without its question/); Pz('an item without a key', F, 1, ($) => { $('[data-c3-item]').first().attr('data-c3-key', ''); }, /without a key/);
    Pz('no teacher page', F, 1, () => [{ bodyHtml: '' }], /no teacher page/); Pz('a teacher page without key', F, 1, () => [{ bodyHtml: '<p>' + 'Het kind schrijft een tekst. '.repeat(5) + '</p>' }], /without the key/); Pz('an open slot', F, 1, ($) => { $('[data-dk]').append('<div data-s1-slot="x"></div>'); }, /slot/);
    const put = (t) => ($) => { $('[data-dk]').append('<span> ' + t + ' </span>'); };
    Pz('an answer in another box', 'G3-104', 1, ($) => put(it($, 'ikvorm').attr('data-c3-key'))($), /readable elsewhere/); Pz('a tested word in the rule box', 'G3-117', lvOf('G3-117', '[data-nl-calc^="meervoud:"]'), ($) => { $('[data-dk]').children().not('style').first().append('<span> ' + it($, 'meervoud').attr('data-c3-key') + ' </span>'); }, /readable elsewhere/);
    Pz('wij without stress', F, 1, put('Morgen gaan wij zwemmen.'), /stressed/); Pz('mij without stress', F, 1, put('Oma gaf mij een appel.'), /stressed/); Pz('zij without stress', F, 1, put('Gisteren had zij koorts.'), /stressed/); Pz('de woord', F, 1, put('Schrijf de woord op.'), /article/); Pz('welk zin', F, 1, put('Uit welk zin komt het?'), /article/);
    Pz('Ij with one capital', F, 1, () => [{ bodyHtml: build(F, 1, 1).extraPages.map((p) => p.bodyHtml).join('') + '<p>Ijsbaan</p>' }], /Ij must be IJ/);
    Pz('a word of two sound groups under the stress rule', 'G3-110', 3, ($) => { const i = it($, 'spelling'); i.attr('data-c3-key', 'vallen'); i.find('[data-c3-right="1"]').attr('data-c3-opt', 'vallen').attr('data-c3-right', '1'); }, /no three sound groups/);
    Pz('two marks in a key', F, 1, () => [{ bodyHtml: build(F, 1, 1).extraPages.map((p) => p.bodyHtml).join('') + '<p>a) De kat slaapt., b) ja</p>' }], /two marks/); Pz('a question mark and a comma', F, 1, () => [{ bodyHtml: build(F, 1, 1).extraPages.map((p) => p.bodyHtml).join('') + '<p>a) Wie komt er?, b) ja</p>' }], /two marks/);
    Pz('answer letters one place off', 'G3-104', 1, () => build('G3-104', 1, 1).extraPages.map((p) => ({ bodyHtml: p.bodyHtml.replace('a) ', '') })), /do not begin at a/);
    judge('a key with the letter of the next row', () => { const r = build('G3-695', 2, 1), $ = cheerio.load(r.bodyHtml, null, false); rowLetters('x', $, r.meta.keys.map(([l, k, c]) => [l, k, c && String.fromCharCode(c.charCodeAt(0) + 1)])); }, /the key says b/);
    const vier = new Set(['a', 'b', 'c', 'd']), vijf = new Set(['e', 'f', 'g', 'h']); judge('two levels with the same sentences', () => sameLevels('x', { '1/1': vier, '2/1': vier }), /levels 1 and 2/); judge('two copies with the same sentences', () => sameLevels('x', { '1/1': vier, '1/2': vier }), /copies 1 and 2/); judge('other sentences', () => sameLevels('x', { '1/1': vier, '2/1': vijf, '1/2': vijf }), null);
    judge('the right option always the longest', () => longest({ x: [4, 5] }), /only longest one in 4 of 5/); judge('the right option not the longest', () => longest({ x: [3, 5] }), null);
    judge('tell of place', () => tells({ pos: { 'x|1|a|3': [900, 50, 50] }, len: {} }), /tell of place/); judge('tell of length', () => tells({ pos: {}, len: { 'x|1|a|3': [800, 1000, 0] } }), /only longest/); judge('tell of shortness', () => tells({ pos: {}, len: { 'x|1|a|3': [0, 1000, 800] } }), /only shortest/); judge('no tell', () => tells({ pos: { 'x|1|a|3': [340, 330, 330] }, len: { 'x|1|a|3': [300, 1000, 300] } }), null);
  }

  if (!NO_RENDER) {
    const puppeteer = require(require.resolve('puppeteer', { paths: [WG] })), { renderInstance } = require(path.join(WG, 'render', 'render-instance.js')), { runLints } = require(path.join(WG, 'qa', 'lints.js'));
    const OUTD = path.join(require('os').tmpdir(), 'verify-nl-lit-3-' + process.pid); fs.mkdirSync(OUTD, { recursive: true });
    let browser = await puppeteer.launch({ headless: 'new' }), pg = await browser.newPage(), rendered = 0;
    const clipped = () => pg.evaluate(() => { const out = []; for (const el of document.querySelectorAll('main.ws-body *')) { if (el.closest('svg')) continue; const cs = getComputedStyle(el); if (cs.whiteSpace !== 'nowrap' || cs.display === 'inline' || !el.clientWidth) continue; if (el.scrollWidth > el.clientWidth + 2) out.push(`a one-line text cut off: "${(el.textContent || '').trim().slice(0, 50)}"`); } return out.slice(0, 3); });
    const shot = async (id, lv, v) => renderInstance({ type: types[id], theme: null, unit: null, difficulty: lv, locale: 'nl', strings: withLevelInstruction(resolveStrings(id, 'nl', types[id]), id, lv, 'nl'), variant: v, seedVariant: v, page: pg, outDir: OUTD, baseName: 'page' });
    try {
      for (const id of IDS.filter((k) => !RENDER_IDS.length || RENDER_IDS.includes(k))) for (const lv of [1, 2, 3]) for (const v of [1, 2, 3, 4, 5]) {
        let r, err; for (let go = 0; go < 3; go++) { err = null; try { r = await shot(id, lv, v); } catch (e) { err = e; if (!/clos|detach|crash/i.test(e.message)) break; try { await browser.close(); } catch (x) { /* gone */ } browser = await puppeteer.launch({ headless: 'new' }); pg = await browser.newPage(); continue; } break; }
        const w = `${id} L${lv} copy ${v} rendered`; if (err) { ok(false, `${w}: ${err.message}`); continue; } rendered++;
        [].concat(r.qa.lints || [], r.qa.verify || [], await clipped()).map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).slice(0, 4).forEach((x) => ok(false, `${w}: ${x}`));
      }
      console.log(`render: ${rendered} pages`);
      if (!NO_POISON && !ONLY.length) {
        const id = 'G3-262'; await shot(id, 1, 1); const b0 = await pg.evaluate(() => document.querySelector('main.ws-body').innerHTML);
        const vfy = async () => [].concat(await types[id].verify(pg), await runLints(pg, { gradeBand: 'G3' }), await clipped()).map((x) => (typeof x === 'string' ? x : JSON.stringify(x)));
        const c0 = await vfy(); controls++; if (!c0.length) clean++; else { fails++; console.log('FAIL control of the rendered page: ' + c0[0]); }
        const PR = async (name, fn, re) => { await pg.evaluate((h) => { document.querySelector('main.ws-body').innerHTML = h; }, b0); await pg.evaluate(fn); const got = await vfy(); poisons++; if (got.some((x) => re.test(x))) killed++; else { fails++; console.log(`FAIL poison not killed: ${name} (${got[0] || 'nothing'})`); } };
        await PR('stack too tall', () => { const d = document.createElement('div'); d.setAttribute('data-dk-box', ''); d.style.cssText = 'height:260px;width:100px;flex:none;background:#F5E9D2'; document.querySelector('[data-dk]').appendChild(d); }, /stack|below|body/);
        await PR('stack too short', () => { const r = document.querySelector('[data-dk]'); r.style.minHeight = '0'; const d = [...r.children].filter((c) => c.tagName !== 'STYLE'); d.slice(1).forEach((c) => c.remove()); }, /stack/);
        await PR('a text out of its card', () => { const c = document.querySelector('.l2-card .nl-chip'); c.textContent = 'een heel lange tekst die nooit in dit kleine kaartje van groep 5 past, echt veel en veel te lang'; }, /out of|cut off|overflow|clip/);
        await PR('a colour outside the palette', () => { document.querySelector('[data-dk] .nl-chip').insertAdjacentHTML('beforeend', '<svg width="6" height="6" viewBox="0 0 6 6"><rect width="6" height="6" fill="#12AB56"/></svg>'); }, /palette|colou?r/);
      }
    } finally { try { await browser.close(); } catch (e) { /* closed */ } fs.rmSync(OUTD, { recursive: true, force: true }); }
  }
  if (!NO_POISON && !ONLY.length) console.log(`poisons: ${killed}/${poisons} killed; controls: ${clean}/${controls} clean`);
  for (const [k, n] of seenMsg) if (n > 1 && seenMsg.size < 30) console.log(`  x${n} ${k.slice(0, 110)}`);
  if (NO_RENDER) console.log('NOT measured: the page height (run --heights before the batch is handed over)');
  console.log(fails ? `verify-nl-lit-3: ${fails} fault(s)` : 'verify-nl-lit-3: all checks pass'); process.exit(fails ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
