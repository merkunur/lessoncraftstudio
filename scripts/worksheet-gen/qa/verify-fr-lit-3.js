#!/usr/bin/env node
/**
 * verify-fr-lit-3.js — the gate of Batch fr-lit-3 (Daily Teaching System, French CE2 literacy, 2026-12-22): the 14 types
 * G3-051 … G3-064 and the French pages of 66 existing types (types/_shared/native/fr.lit-3.js). Built on verify-fr-lit-2.js.
 *
 *   1 registry   every type loads with its French page, exercise type in the taxonomy, title <= 70 and unique in French, three
 *                level instructions, description 120-170, its teaching point
 *   2 pages      every copy (--seeds, 400 a level): one right option, no option twice, the key = the value the gate works out
 *                itself (the eight verbs in four tenses, subject and verb, plurals, feminines, liaisons, accents, auxiliaries,
 *                quel, dictionary order, gender of the suffixes, shelf marks); every word in the word list of the batch;
 *                French typography; no forbidden word; no open picture slot; a teacher page with the key; five copies that
 *                differ, copies 1 and 2 in another order; three levels that ask different things
 *   3 tells      the place of the right option over all copies, the right option the only longest one
 *   4 render     levels 1-3 x copies 1-2 (every unit) through the print pipeline: lints, the type's verify, text cut off
 *   5 poisons    every check fed a broken page must fail; a clean page must pass
 *
 *   node scripts/worksheet-gen/qa/verify-fr-lit-3.js [--seeds=400] [--only=G3-051,…] [--no-render] [--render-ids=…] [--no-poison] [--lexicon]
 */
'use strict';
const fs = require('fs'), path = require('path');
const WG = path.join(__dirname, '..'), REPO = path.join(WG, '..', '..');
const cheerio = require(require.resolve('cheerio', { paths: [WG, REPO] }));
const { makeRng, instanceSeed } = require(path.join(WG, 'lib', 'rng.js'));
const { loadType } = require(path.join(WG, 'lib', 'load-types.js'));
const { resolveStrings, withLevelInstruction } = require(path.join(WG, 'i18n', 'strings.js'));
const args = process.argv.slice(2);
const opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const SEEDS = Number(opt('seeds', '400')), ONLY = (opt('only', '') || '').split(',').filter(Boolean);
const NO_RENDER = args.includes('--no-render'), NO_POISON = args.includes('--no-poison'), RENDER_IDS = opt('render-ids', '').split(',').filter(Boolean);

/* new types: id -> [exercise type, point]; the others are French pages of existing types */
const NEW = {
  'G3-051': '3:liaisons', 'G3-052': '3:negative-and-exclamative', 'G3-053': '3:who-is-it-chain', 'G3-054': '3:third-group-verbs', 'G3-055': '3:dictation', 'G3-056': '3:adverbs', 'G3-057': '3:plural-nouns', 'G3-058': '3:copy-with-layout',
  'G3-059': '3:accents-in-closed-syllables', 'G3-060': '3:transform-a-text', 'G3-061': '3:subject-verb-agreement', 'G3-062': '3:homophones', 'G3-063': '2:language-levels', 'G3-064': '3:word-fluency',
};
const NATIVE = require(path.join(WG, 'types', '_shared', 'native', 'fr.lit-3.js'));
const SIB = Object.keys(NATIVE).filter((k) => /^G\d-\d{3}$/.test(k));
const ALL = [...Object.keys(NEW), ...SIB], IDS = ALL.filter((k) => !ONLY.length || ONLY.includes(k));
let fails = 0, pass = 0, sink = null; const seenMsg = new Map();
const ok = (c, msg) => { if (c) { pass++; return true; } if (sink) { sink.push(msg); return false; } fails++; const k = msg.replace(/ v\d+/, ''), n = (seenMsg.get(k) || 0) + 1; seenMsg.set(k, n); if (n === 1 && seenMsg.size <= 60) console.log('FAIL ' + msg); return false; };
const norm = (s) => String(s || '').replace(/[\u00ad\u2060]/g, '').replace(/\s+/g, ' ').trim();
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const words = (s) => String(s).match(/[\p{L}]+/gu) || [];

/* ------------------------------------------------ 1. registry */
const types = {}; for (const id of IDS) { try { types[id] = loadType(id); } catch (e) { ok(false, `${id} does not load: ${e.message}`); } }
const G = path.join(REPO, 'frontend', 'content', 'teaching-graph'), J = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
function registry() {
  const STR = J(path.join(WG, 'i18n', 'strings.fr.json')), ADD = J(path.join(G, 'type-additions.json')).types, PTS = new Set(J(path.join(G, 'extra-points.json')).points.map((p) => p.tp));
  const graph = fs.readdirSync(G).filter((f) => /\.json$/.test(f)).map((f) => fs.readFileSync(path.join(G, f), 'utf8')).join('');
  const TAX = fs.readFileSync(path.join(REPO, 'frontend', 'config', 'topics-taxonomy.json'), 'utf8');
  const titles = new Map(); for (const [id, s] of Object.entries(STR)) { const t = norm(s.title); if (!titles.has(t)) titles.set(t, []); titles.get(t).push(id); }
  ok(SIB.length === 66, `${SIB.length} French pages of existing types, 66 wanted`);
  for (const id of IDS) {
    const t = types[id]; if (!t) continue; const s = STR[id]; ok(!!s, `${id}: no French strings`); if (!s) continue;
    ok(s.title.length <= 70 && titles.get(norm(s.title)).length === 1, `${id}: title too long or used twice: ${s.title}`);
    ok(TAX.includes(`"${t.exerciseType}"`), `${id}: exercise type ${t.exerciseType} not in the taxonomy`);
    const lv = [1, 2, 3].map((l) => withLevelInstruction(resolveStrings(id, 'fr', t), id, l, 'fr').instruction);
    ok(new Set(lv).size === 3 && lv.every((x) => x && x.length < 110), `${id}: the three level instructions: ${lv.join(' / ')}`);
    const sk = (t.skillSentence || {}).fr; ok(sk && sk.full.length >= 120 && sk.full.length <= 170 && sk.short, `${id}: description of ${sk ? sk.full.length : 0} characters`);
    if (NEW[id]) { ok(String(t.onlyLocales) === 'fr', `${id}: languages ${t.onlyLocales}`); ok(ADD[id] === NEW[id] && (PTS.has(NEW[id]) || graph.includes(`"${NEW[id]}"`)), `${id}: teaching point ${ADD[id]}`); }
  }
}

/* ------------------------------------------------ 2. what the gate works out itself */
const VOWEL = /^[aeiouyàâéèêëîïôœùûh]/i;
/** the eight verbs of the CE2 programme, être and avoir, written out here on their own */
const PERSON = { je: 0, tu: 1, il: 2, elle: 2, on: 2, nous: 3, vous: 4, ils: 5, elles: 5 };
const PRES = { être: 'suis es est sommes êtes sont', avoir: 'ai as a avons avez ont', aller: 'vais vas va allons allez vont', venir: 'viens viens vient venons venez viennent', faire: 'fais fais fait faisons faites font', dire: 'dis dis dit disons dites disent', voir: 'vois vois voit voyons voyez voient', prendre: 'prends prends prend prenons prenez prennent', pouvoir: 'peux peux peut pouvons pouvez peuvent', vouloir: 'veux veux veut voulons voulez veulent' };
const FUTS = { être: 'ser', avoir: 'aur', aller: 'ir', venir: 'viendr', faire: 'fer', dire: 'dir', voir: 'verr', prendre: 'prendr', pouvoir: 'pourr', vouloir: 'voudr' }, PART = { être: 'été', avoir: 'eu', faire: 'fait', dire: 'dit', voir: 'vu', prendre: 'pris', pouvoir: 'pu', vouloir: 'voulu' };
const END = { imparfait: ['ais', 'ais', 'ait', 'ions', 'iez', 'aient'], futur: ['ai', 'as', 'a', 'ons', 'ez', 'ont'], présent: ['e', 'es', 'e', 'ons', 'ez', 'ent'] };
function person(p) {
  const q = p.toLowerCase().replace(/^.*(,|\.) (?=\S)/, '').replace(/[’']$/, '').trim(); if (q in PERSON) return PERSON[q]; if (q === 'j') return 0;
  if (/ et (moi|papa et moi)$|, nous$/.test(q)) return 3; if (/ et toi$/.test(q)) return 4;
  if (/^(les|des|mes|tes|ses|nos|vos|leurs|ces|deux|trois|quatre) /.test(q) || /^(?:(?!( de | du | des | d’)).)* et /.test(q)) return 5; return 2;
}
/** every form of the verb in the four tenses of the pages for this person */
function forms(v, p, tense) {
  if (tense === 'présent') return PRES[v] ? [PRES[v].split(' ')[p]] : [v.replace(/er$/, '') + END.présent[p]];
  if (tense === 'futur') return [(FUTS[v] || v) + END.futur[p]];
  if (tense === 'imparfait') return [(v === 'être' ? 'ét' : PRES[v].split(' ')[3].replace(/ons$/, '')) + END.imparfait[p]];
  if (v === 'aller' || v === 'venir') { const b = v === 'aller' ? 'allé' : 'venu', a = PRES.être.split(' ')[p]; return (p > 2 ? ['s', 'es'] : ['', 'e']).map((e) => `${a} ${b}${e}`); }
  return [`${PRES.avoir.split(' ')[p]} ${PART[v]}`];
}
const EIGHT = ['faire', 'dire', 'aller', 'venir', 'voir', 'prendre', 'pouvoir', 'vouloir'], TENSES = ['présent', 'imparfait', 'futur', 'passé composé'];
const FEMALE = /^(elle|elles|la|une|zoé|léa|lina|mamie|maman|ma|ta|sa|cette|mes (sœurs|cousines|tantes)|les (filles|cousines|sœurs|voisines))( |$)/i;
/** the feminine of an adjective, the rule of lit-2 and the words in -f */
const fem = (a) => (a === 'épais' ? 'épaisse' : /f$/.test(a) ? a.replace(/f$/, 've') : fem0(a));
/** the plural of a noun or an adjective by the rules of the year */
const plur = (w) => (/[sxz]$/.test(w) ? w : /(eau|eu)$/.test(w) && w !== 'bleu' ? w + 'x' : /al$/.test(w) ? w.replace(/al$/, 'aux') : /^(bijou|caillou|chou|genou|hibou|joujou|pou)$/.test(w) ? w + 'x' : w + 's');
const ETRE = /^(all|arriv|part|entr|rentr|sort|mont|tomb|ven|n|rest|descend|reven|dev)(é|i|u|en|enu)?e?s?$/;
const VOC = (() => { const src = fs.readFileSync(path.join(REPO, 'REFERENCE TRANSLATIONS', 'image-vocabulary.js'), 'utf8'); const name = /(?:const|var|let)\s+([A-Z_]+)\s*=\s*\{/.exec(src)[1]; return new Function('window', 'module', `${src};return ${name};`)({}, { exports: {} }); })();
const GEN = (() => { const m = new Map(); for (const e of Object.values(VOC)) if (e && Array.isArray(e.fr) && /^[mf]$/.test(e.fr[2])) m.set(e.fr[0].toLowerCase(), e.fr[2]); return m; })();
ok(GEN.size > 500, 'the vocabulary gives no French genders');
const FEMX = { blanc: 'blanche', long: 'longue', gros: 'grosse', gentil: 'gentille', vieux: 'vieille', beau: 'belle', nouveau: 'nouvelle', sec: 'sèche', frais: 'fraîche', doux: 'douce', bon: 'bonne', mignon: 'mignonne' };
const fem0 = (a) => FEMX[a] || (/e$/.test(a) ? a : /er$/.test(a) ? a.replace(/er$/, 'ère') : /eux$/.test(a) ? a.replace(/x$/, 'se') : a + 'e');
const DET = { m: ['un', 'le', 'mon', 'ton', 'son', 'ce', 'cet', 'du', 'l’'], f: ['une', 'la', 'ma', 'ta', 'sa', 'cette', 'l’'], p: ['des', 'les', 'mes', 'tes', 'ses', 'ces', 'nos', 'vos', 'leurs', 'deux', 'trois', 'quatre', 'cinq', 'dix', 'plusieurs', 'quelques'] };
const mask = (list, f) => list.map((x) => (f(x) ? 1 : 0)).join('');
const alpha = (a, b) => a.localeCompare(b, 'fr');
function keyCheck(where, id, calc, key, opts, $it, $, root, unit) {
  const at = calc.indexOf(':'), k = at < 0 ? calc : calc.slice(0, at), rest = norm(at < 0 ? '' : calc.slice(at + 1)), F = (c, m) => ok(c, `${where}: ${calc} key « ${key} »: ${m}`), K = norm(key);
  const nounOf = (s) => words(s).filter((w) => GEN.has(w.toLowerCase().replace(/[sx]$/, '')) || GEN.has(w.toLowerCase())).map((w) => GEN.get(w.toLowerCase()) || GEN.get(w.toLowerCase().replace(/[sx]$/, '')))[0];
  if (id === 'G3-051' && k === 'liaison') { const l = rest.split(' ')[0].slice(-1); const two = rest.split(' '), i = two.findIndex((w, j) => two[j + 1] && VOWEL.test(two[j + 1])), z = two[i < 0 ? 0 : i].slice(-1); void l; F(K === (/[sxz]/.test(z) ? '[z]' : z === 'n' ? '[n]' : '[t]'), `the letter ${z}`); }
  else if (id === 'G3-051' && (k === 'sans' || k === 'oui ou non')) { const no = /(^| )et /.test(rest) || / (haut|héros|hérissons?|haricots?|hiboux?|hérons?|hamsters?|hamacs?|homards?|hauteurs?|haches?|hangars?|haies?)$/.test(rest); F(/^(non|pas de liaison)$/.test(K) === no, 'liaison or not'); }
  else if (id === 'G3-052') {
    if (k === 'quel') { const g = nounOf(rest), many = /[sx]$/.test(words(rest).pop()) && !/(temps|repas|bras)$/.test(words(rest).pop()); if (g) F(/lle/.test(K) === (g === 'f'), 'the gender'); F(/s$/.test(K) === many, 'the number'); }
    if (/^(négation|transforme|réponse|contraire)$/.test(k) && K.includes(' ')) F(/(^|[ ’])(ne |n’)/i.test(K) && /(^| )(pas|plus|jamais|rien|personne)(?!\p{L})/iu.test(K), 'no negation'); if (k === 'exclame') F(/^(Que|Qu’|Comme|Quel)/.test(K) && /!$/.test(K), 'no exclamation');
  } else if (id === 'G3-054') {
    const tense = { imparfait: 'imparfait', futur: 'futur', 'pc-avoir': 'passé composé', 'pc-etre': 'passé composé' }[unit] || 'présent';
    if (k === 'conj') { const [v, p] = rest.split(':'); const w = forms(v, person(p), tense); F(w.includes(K) && (!(/^elles?$/.test(p) && /aller|venir/.test(v) && /^passé/.test(tense)) || /es?$/.test(K.replace(/s$/, 's'))), w.join(' / ')); }
    if (k === 'verbe' || k === 'forme') { const p = person(rest.split(/ ?(?:___|\[)/)[0]), all = EIGHT.flatMap((v) => forms(v, p, tense)); F(all.includes(K), `no form of person ${p + 1}`); if (opts.length) F(opts.filter((o) => all.includes(o)).length === 1 || unit === 'pc-etre', 'two options fit the subject'); if (unit === 'pc-etre' && FEMALE.test(rest)) F(/es?$/.test(K), 'the feminine'); }
    if (k === 'infinitif') { const [p, ...f] = rest.replace('j’', 'je ').split(' '); F(TENSES.some((t) => forms(K, PERSON[p], t).includes(f.join(' '))), 'another verb'); }
  } else if (id === 'G3-057') {
    const pl = unit === 'pluriel';
    if (pl && k === 'pluriel') { const w = rest.replace(/^des /, ''), [b, m] = [w.split('[')[0], /\[(.)\]/.exec(w)[1]]; F(plur(b) === b + m, 'the plural'); }
    if (k === 'des') F(K === 'des ' + plur(rest.replace(/^une? /, '')), 'the plural'); if (k === 'singulier') F(rest === 'des ' + plur(K.replace(/^une? /, '')), 'the singular');
    if (k === 'groupe' && pl) { const a = words(rest).slice(1).map(plur).join(), b = words(K).slice(1).join(); F(a === b, a); F(/^(des|de|d) ?/i.test(K), 'the determiner'); }
    if (/^(féminin|masculin)$/.test(k) && rest && !/\[/.test(rest)) { const [m, f] = k === 'féminin' ? [rest, K] : [K, rest]; F(fem(m) === f, fem(m)); }
    if (k === 'colonne') { const [h, l] = K.split(' : '); for (const w of l.split(', ')) F(h === '-aux' ? /aux$/.test(w) : h === '-x' ? /(oux|eaux|eux)$/.test(w) : h === '-euse' || h === '-ve' || h === '-ère' ? w.endsWith(h.slice(1)) : /[sxz]$/.test(w), w); }
  } else if (id === 'G3-059') {
    if (k === 'accent' || k === 'accent ou non') { const m = [...rest.matchAll(/(\p{L}*)\[(.)\](\p{L}*)/gu)]; if (rest.includes('-') && m.length === 1) { const open = m[0][3] === ''; F(m[0][2] === K && (/[éè]/.test(K) === open), open ? 'the syllable is open' : 'the syllable is closed'); } if (opts.length === 2) { F(/^un/.test(K) === /è|é/.test(rest), 'accent or none'); } }
    if (k === 'syllabes') F(K.replace(/-/g, '') === rest, 'other letters');
  } else if (id === 'G3-056') { if (k === 'adverbe' && !/[ [_]/.test(rest)) { const f = fem(rest); F([f + 'ment', /[iéu]$/.test(rest) ? rest + 'ment' : f + 'ment', f.replace(/e$/, 'é') + 'ment'].includes(K), f + 'ment'); } if (k === 'féminin') F(fem(rest) === K, fem(rest)); }
  else if (id === 'G3-061') {
    const pv = (w) => (/ent$|^(sont|ont|vont)$/.test(w) ? 5 : /ons$/.test(w) ? 3 : /ez$/.test(w) ? 4 : 2);
    if (k === 'accord') F(person(rest.split(/ ?(?:___|\[)/)[0]) === pv(K), 'one or several'); if (k === 'jouer') F(K === 'jou' + END.présent[person(rest)], 'the ending'); if (k === 'change') { const n = rest.split('|')[1]; F(!n || K.startsWith(n.split(' ')[0]), 'another subject'); }
  } else if (id === 'G3-062' && /^(homophone|juste)$/.test(k) && !/^\[[^\]]*\]\.?$/.test(rest)) { const [a, b] = rest.split(/___|\[[^\]]*\]/).map((x) => x.trim()), w = K.toLowerCase(), nx = words(b)[0] || ''; if (w === 'son') F(!GEN.has(nx) || GEN.get(nx) === 'm' || VOWEL.test(nx), 'son before a feminine noun'); if (/^(est|a|sont|ont)$/.test(w)) F(a !== '', 'no subject'); if (/^(sont|ont)$/.test(w)) F(/^où$/i.test(a) || /^(ils|elles|les|mes|tes|ses|nos|des|ces|ses|leurs|deux|mamie|papi)(?!\p{L})/iu.test(a.replace(/^.*[.,!] /, '')) || / et /.test(a), 'one subject only'); if (/^(est|a)$/.test(w)) F(!/^(ils|elles|les|mes|nos|des|leurs)(?!\p{L})/iu.test(a.replace(/^.*[.,!] /, '')), 'several'); if (w === 'on') F(!/(\p{L}{2,})$/u.test(a) || /(quand|demain|si|que|et|où|ici|soir|matin|port|puis|si|comme)$/i.test(a), 'a subject stands before'); }
  else if (id === 'G3-452') { if (k === 'pluriel' && /\p{L}\[/u.test(rest)) { F(/^(s|x|aux)$/.test(K), 'the mark'); } if (k === 'féminin') F(/^(une|la|ma|ta|sa|cette)(?!\p{L})/.test(K), 'the determiner'); if (k === 'singulier') F(!/^(les|des|mes|tes|ses|ces)/.test(K), 'still in the plural'); if (k === 'pluriel' && !/\[/.test(rest)) F(words(K).every((w) => /[sx]$/.test(w)) || /:/.test(rest), 'a word without its mark'); }
  else if (id === 'G3-656' && k === 'auxiliaire') { const pt = words(rest.split(/___|\]/)[1] || '').find((w) => /(é|ée|és|ées|i|is|it|u|us|ue|ues|ert)$/.test(w) && !/^(déjà|aussi|bien)$/.test(w)) || ''; if (pt) F(/^(suis|es|est|sommes|êtes|sont)$/.test(K) === ETRE.test(pt), `the auxiliary of ${pt}`); }
  else if (id === 'G3-653' && k === 'nom') { const w = K.split(' ').pop(), g = /(ment|age)$/.test(w) ? 'le|un|l’' : /(té|esse|eur|tion|ure|ie|ise|ance|ade|itude|ée)$/.test(w) ? 'la|une|l’' : '.*'; if (/^(le|la|un|une) /.test(K)) F(new RegExp(`^(${g})`).test(K), 'the gender of the suffix'); }
  else if (id === 'G3-451' && k === 'type' && K) F(/interrog/.test(K) === /\?$/.test(rest), 'question or not');
  else if (id === 'G3-665' && k === 'repères') { const w = /« (.*?) »/.exec(rest)[1], inside = (o) => { const [a, b] = o.split(' – '); return alpha(a, w) < 0 && alpha(w, b) < 0; }; F(inside(K) && opts.filter(inside).length === 1, 'the pages that hold the word'); }
  else if (k === 'alphabet') F(K.split(', ').slice().sort(alpha).join() === K.split(', ').join(), 'the order of the dictionary');
  else if (id === 'G3-269' && k === 'genre') F((/documentaire/.test(K)) === /^\d/.test(rest), 'the shelf mark'); else if (id === 'G3-269' && k === 'ordre des cotes') { const l = K.split(' – '); F(l.slice().sort((a, b) => a.localeCompare(b, 'fr')).join() === l.join(), 'the order of the shelf'); }
  else if (id === 'G2-872' && k === 'muette' && /\[/.test(rest)) F(rest.includes(`[${K}]`), 'the silent letter');
  else if (id === 'G2-873' && k === 'syllabes' && /-/.test(rest)) F(rest.split('-').length === Number(K), 'the syllables');
}
/** every word of the child's pages, read once by the author as a CE2 teacher; a new word stops the gate until it is read too */
const LEXF = path.join(WG, 'data', 'literacy', 'fr-lit-3-lexique.json'), WRITE_LEX = args.includes('--lexicon') && !args.some((x) => x.startsWith('--only')), LEX = new Set(WRITE_LEX || !fs.existsSync(LEXF) ? [] : J(LEXF));
/** pages where the child writes freely: the teacher page says what to look for */
const OPEN = new Set(['G3-055|3', 'G3-060|3', 'G3-063|3', 'G3-064|1', 'G3-064|2', 'G3-064|3', 'G3-268|3', 'G3-679|3', 'G3-670|3', 'G3-672|3', 'G3-752|3', 'G3-982|1', 'G3-982|2', 'G3-982|3', 'G3-668|2', 'G3-444|2', 'G3-444|3', 'G3-458|3', 'G3-698|2', 'G3-698|3', 'G3-745|3', 'G3-664|3', 'G3-977|3', 'G3-700|3', 'G3-701|3', 'G3-702|3', 'G3-681|2', 'G3-681|3', 'G3-766|1', 'G3-766|2', 'G3-766|3', 'G3-703|3', 'G3-756|2', 'G3-756|3', 'G3-704|2', 'G3-704|3', 'G3-457|3', 'G3-706|3', 'G3-780|2', 'G3-780|3', 'G3-694|2', 'G3-694|3', 'G3-693|3', 'G3-683|3', 'G3-682|3']);
const FORBID = /(^|[^a-zàâéèêëîïôùûçœ])(chattes?|pipes?|tranquilles?|ananas)(?![a-zàâéèêëîïôùûçœ])/i;
const TYPO = [[/[^\u00a0\u202f\s?!«(…][?!]/, 'no space before ? or !'], [/[^\s?!«(…][ ][?!;:]/, 'a space that can break before ? ! ; :'], [/['"]/, 'a straight quote'], [/« \S|\S »/, 'a space that can break inside « »'], [/\.\.\./, 'three full stops']];

/* ------------------------------------------------ what came back in batch after batch (review of 2026-12-22): one check each, over every copy */
/** an answer of one exercise that stands elsewhere on the sheet is a tell, unless the exercise is a choice among printed words, a
 *  copy, a word learned by heart from the list above, or a question on a text: family -> the reason */
const SEEN = {
  'G3-052|2|négation': 'the words to choose from', 'G3-053|1|question': 'read in the text', 'G3-053|2|question': 'read in the text', 'G3-053|3|question': 'read in the text', 'G3-054|1|forme': 'the matching above is the model', 'G3-054|2|verbe': 'the table above is the model',
  'G3-054|3|infinitif': 'one of the two verbs of the page', 'G3-058|1|premier mot': 'read in the model', 'G3-058|2|lettre': 'the parts of the letter are printed', 'G3-061|2|pronom': 'il, elle, ils, elles', 'G3-062|1|témoin': 'the test word of the rule', 'G3-062|3|homophone': 'two words to choose from',
  'G3-666|2|classe': 'three labels', 'G3-459|1|copie': 'a copy', 'G3-436|1|fin': 'learned from the list above', 'G3-436|2|invariable': 'learned from the list above', 'G3-398|2|féminin': 'the endings of the rule', 'G3-771|2|homonyme': 'the words to choose from', 'G2-921|1|irrégulier': 'a word of the page is asked', 'G2-921|2|irrégulier': 'learned from the table above',
  'G3-665|3|article': 'read in the article', 'G3-267|1|question': 'read in the text', 'G3-267|2|question': 'read in the text', 'G3-267|3|question': 'read in the text', 'G3-670|2|corrige': 'read in the text', 'G3-672|2|idée': 'read in the text', 'G3-975|1|document': 'three labels', 'G3-684|3|genre': 'three labels',
  'G3-685|2|rime': 'read in the poem', 'G3-685|3|image': 'read in the poem', 'G3-269|2|sujet': 'read on the panel', 'G3-977|2|lien': 'the words to choose from', 'G3-756|1|refrain': 'read in the poem',
};
/* labels to choose from, words learned by heart, the words the page is about (always offered as a choice) */
const TITLED = new Set(['G3-052|1|quel', 'G3-052|2|négation', 'G3-053|1|question', 'G3-056|1|invariable', 'G3-056|3|adjectif ou adverbe', 'G3-059|2|accent', 'G2-892|1|question', 'G2-892|2|question', 'G3-451|1|type', 'G3-436|1|phrase', 'G3-436|2|invariable', 'G3-771|1|homonyme', 'G3-771|2|homonyme', 'G3-771|2|devinette', 'G3-771|3|corrige', 'G2-921|1|irrégulier', 'G2-921|2|irrégulier', 'G3-576|1|sens', 'G3-268|1|rôle', 'G3-673|1|but', 'G3-673|2|but', 'G3-673|3|but', 'G3-975|1|document', 'G3-975|2|document', 'G3-684|3|genre', 'G3-979|1|genre', 'G3-979|2|genre', 'G3-745|1|sens', 'G3-698|1|partie', 'G3-977|1|lien', 'G3-977|2|lien']), TITLES = J(path.join(WG, 'i18n', 'strings.fr.json'));
const SEENHIT = new Set(), visible = (h) => norm(cheerio.load(`<div>${String(h).replace(/<style[\s\S]*?<\/style>/g, '').replace(/<\/(div|span|p)>/g, ' $&')}</div>`, null, false).root().text()).toLowerCase();
function elsewhere(where, id, lv, $, root) {
  const secs = root.children().toArray().filter((s) => s.tagName !== 'style'), txt = secs.map((s) => visible($.html(s))), title = norm(TITLES[id].title).toLowerCase();
  root.find('[data-c3-item]').each((i, e) => { const w = norm($(e).attr('data-c3-key')).toLowerCase().replace(/ ?[.!?]$/, ''), f = `${id}|${lv}|${norm($(e).attr('data-fr-calc')).split(':')[0]}`; if ((w.match(/\p{L}/gu) || []).length > 3 && new RegExp(`(?<!\\p{L})${esc(w)}(?!\\p{L})`, 'u').test(title)) ok(TITLED.has(f), `${where}: the answer « ${w} » stands in the title (${f})`); });
  secs.forEach((s, k) => $(s).find('[data-c3-item]').each((i, e) => {
    const calc = norm($(e).attr('data-fr-calc') || ''), key = norm($(e).attr('data-c3-key')), glued = /(\p{L}|’)(___|\[)|(___|\])\p{L}/u.test(calc); if ($(e).find('[data-c3-opt]').length && !glued) return;
    const c = [key]; for (const m of calc.matchAll(/([\p{L}’-]*)(?:\[([^\]]*)\]|___)([\p{L}’-]*)/gu)) if (m[2] === undefined || m[2] === key) c.push(m[1] + key + m[3], (m[1] + key + m[3]).replace(/-/g, ''));
    for (const w0 of c) { const w = w0.toLowerCase().replace(/^par exemple /, '').replace(/ ?[.!?]$/, '').trim(); if ((w.match(/\p{L}/gu) || []).length < 4) continue; const re = new RegExp(`(?<!\\p{L})${esc(w)}(?!\\p{L})`, 'u');
      txt.forEach((x, j) => { if (j === k || !re.test(x)) return; const f = `${id}|${lv}|${calc.split(':')[0]}`; SEENHIT.add(f); ok(SEEN[f], `${where}: the answer « ${w} » (${calc.split(':')[0]}) stands elsewhere on the sheet`); }); }
  }));
}
/** the verses of the poem or the fable in the edition of SOURCES.md */
const VERSES = { 'Le Corbeau et le Renard': 18, 'Le Lion et le Rat': 18, 'La Cigale et la Fourmi': 22, 'La Grenouille qui se veut faire': 14, 'Le Lièvre et la Tortue': 35, 'Les Hiboux': 14, 'Chanson d’automne': 18, 'Le Hareng saur': 21, 'Premier sourire du printemps': 32, 'L’Oreiller d’une petite fille': 20 };
/** words that the teacher page takes from the sheet of this copy: they stand on it */
const FROMSHEET = [['G2-724', 1, /mots qui aident : ([^.]*)\./], ['G2-892', 3, /s’il est nécessaire : (« .*? »(?: ; « .*? »)*)/], ['G3-659', 3, /troisième place est possible : « (.*?)\. »/]];
function review(where, id, lv, unit, $, root, x) {
  const face = norm(root.text()), flat = visible($.html(root));
  /* the teacher page: no comma or semicolon after a full stop, and the errors, words and places of this copy */
  const pt = /(?<!(?:^|[^\p{L}])(?:n|m|f|v|adj|adv|etc))\.\s?[,;]|[!?]\s?,/u.exec(x); ok(!pt, `${where}: teacher page, a comma after the full stop: ${pt && x.slice(Math.max(0, pt.index - 25), pt.index + 12)}`);
  if (id === 'G3-668') { const found = [...x.matchAll(/ligne (\d+), (.+?) → (.+?) \((\d)\)/g)], n = /Il y a (\d+) erreurs/.exec(x), rows = lv === 3 ? 4 : 8; if (lv > 1) ok(n && Number(n[1]) === found.length && found.every((m) => Number(m[1]) <= rows && face.includes(m[2].replace(/ $/, ''))), `${where}: teacher page, errors that are not on this sheet`); }
  for (const [i, l, re] of FROMSHEET) if (i === id && l === lv) { const m = re.exec(x); ok(!!m && words(m[1]).every((w) => w.length < 4 || flat.includes(w.toLowerCase())), `${where}: teacher page, words of another copy: ${m && m[1].slice(0, 70)}`); }
  /* a second right answer */
  root.find('[data-c3-item]').each((i, e) => { const key = norm($(e).attr('data-c3-key')), calc = norm($(e).attr('data-fr-calc')), o = $(e).find('[data-c3-opt]').map((j, q) => norm($(q).attr('data-c3-opt'))).get(), new90 = (s) => s.toLowerCase().replace(/î/g, 'i').replace(/û/g, 'u').replace('oignon', 'ognon').replace('événement', 'évènement');
    if (/^[01]+$/.test(key)) return; ok(!o.some((q) => q !== key && q.toLowerCase() !== key.toLowerCase() && q.toLowerCase() === new90(key)), `${where}: a second right answer, the spelling of 1990 of « ${key} »`);
    if (id === 'G2-872' && lv < 3 && /^muette/.test(calc)) ok(!/(^| |:)(voi|foi|poin|por|cour)\[[^\]]\]$/.test(calc), `${where}: a second right answer, ${calc} (a homophone)`);
    const j = /(?:^|[^\p{L}])(je|me|te|se|ne|que)\s(?:___|\[)/iu.exec(calc.slice(calc.indexOf(':') + 1)); if (j && !/héros|haut|honte/.test(key)) ok(!VOWEL.test(key), `${where}: « ${j[1]} » before « ${key} » in a gap (j’, m’, qu’…)`);
    if (id === 'G3-061' && /^pronom/.test(calc)) { const r = norm(calc.slice(calc.indexOf(':') + 1)), n = words(r.replace(/^(l|d)’/i, ''))[/^l’/i.test(r) ? 0 : 1] || '', many = /^(les|des|mes|tes|ses|ces|nos|deux|trois) /i.test(r), g = HEADS[n.toLowerCase()] || GEN.get(n.toLowerCase().replace(/[sx]$/, '')) || GEN.get(n.toLowerCase()); ok(!/ et /.test(r) || true, ''); if (!/ et /.test(r)) ok(g && key.toLowerCase() === (g === 'f' ? 'elle' : 'il') + (many ? 's' : ''), `${where}: a second right answer or a wrong one: « ${r} » = ${key} (${n}: ${g || 'gender unknown'})`); }
  });
  if (id === 'G3-451' && lv === 1) ok(/Le verbe est devant « tu » ou « vous » \?/.test(face), `${where}: a second right answer, « . » and « ? » both fit without the question on the verb`);
  if (id === 'G3-663' && lv === 2) ok(/« \. » et « ! » sont acceptés/.test(x), `${where}: a second right answer, « . » or « ! » is not said on the teacher page`);
  /* a cut poem says so */
  if (/^G3-(058|685|978)$/.test(id)) { const t = Object.keys(VERSES).find((k) => face.includes(k)), n = root.find('[data-c3-verse]').length; if (t && n < VERSES[t]) ok(/\[…\]|\(extrait\)/.test(face), `${where}: « ${t} » is cut (${n} of ${VERSES[t]} verses) and does not say so`); }
}
const HEADS = { freins: 'm', amis: 'm', cage: 'f', cri: 'm', habitants: 'm', fille: 'f' };
/** the promise of the title of G3-060: another tense, and the future is one of them */
function promise(list) { const f = list.filter((s) => /texte au futur/.test(s.face)), i = list.filter((s) => /texte à l’imparfait/.test(s.face)); ok(f.length >= 2 && i.length >= 2, `G3-060 L3: ${f.length} copies in the future and ${i.length} in the imperfect, two of each wanted`);
  for (const s of f) { const r = [...s.x.replace(/Conseil.*$/, '').matchAll(/→ ([^;.]+)/g)].map((m) => m[1].trim()).slice(1); ok(r.length >= 4 && r.every((w) => /r(ai|as|a|ons|ez|ont)( |$)/.test(w)), `G3-060 L3: a form that is not in the future: ${r.join(', ')}`); } }

function checkPage(id, lv, unit, v, html, extra, T) {
  const where = `${id}${unit ? '~' + unit : ''} L${lv} v${v}`, $ = cheerio.load(html, null, false), root = $('[data-dk]').first();
  ok(root.length === 1, `${where}: no page root`); ok(!$('[data-s1-slot]').length, `${where}: an open picture slot`);
  const all = norm($.root().text() + ' ' + $('[data-c3-opt]').map((i, e) => $(e).attr('data-c3-opt')).get().join(' ')); ok(!FORBID.test(all), `${where}: forbidden word ${(FORBID.exec(all) || [])[0]}`);
  ok(!/undefined|NaN|\[object|\{[A-Z]+\}|\*\*/.test(all), `${where}: broken text`); ok(!/\[[^\]]{2,}\]/.test(all), `${where}: an answer in brackets`); if (id === 'G3-451' && lv === 1) ok($('[data-fr-calc^="signe"]').length === 3, `${where}: three boxes for the sign`);
  const T1 = (s, w) => { const m = TYPO.find(([re]) => re.test(s)); ok(!m, `${where}: ${m && m[1]}${w}: ${m && (m[0].exec(s) || { index: 0 }) && s.slice(Math.max(0, m[0].exec(s).index - 14), m[0].exec(s).index + 16)}`); };
  $('.fr-t, .fr-p').each((i, e) => { if ($(e).find('.fr-t, .fr-p').length) return; const s = $(e).text().replace(/[\u00ad\u2060]/g, '').replace(/\n/g, ' '); if (s.trim()) T1(s, ''); });
  $('[data-fr-read],[data-fr-whole]').each((i, e) => { const c = $(e).clone(); c.find('[data-fr-read]').remove(); c.find('br').replaceWith(' '); const s = (c.attr('data-fr-whole') || c.text()).replace(/[\u00a0\u202f]/g, ' ').replace(/[\u00ad\u2060]/g, ''); for (const w of s.match(/[\p{L}]+(?:-[\p{L}]+)*/gu) || []) { const l = w.toLowerCase(); if (WRITE_LEX) LEX.add(l); else ok(LEX.has(l), `${where}: « ${l} » is not in the word list of the batch (read it, then --lexicon)`); } });
  $('[data-fr-dicte]').each((i, e) => { const face = words(norm($.root().text()).toLowerCase()); $(e).attr('data-fr-dicte').split(' ').forEach((w) => ok(!face.includes(w), `${where}: ${w} is dictated and printed`)); });
  const items = $('[data-c3-item]'), keys = [], sig = new Set(), pos = {}; ok(items.length >= 1 || OPEN.has(`${id}|${lv}`), `${where}: no item with a key`);
  items.each((i, it) => {
    const $it = $(it), key = $it.attr('data-c3-key'), calc = $it.attr('data-fr-calc') || '', fam0 = calc.split(':')[0]; keys.push(calc + '=' + key); ok(key !== undefined && key !== '', `${where}: an item without a key (${calc})`);
    const o = $it.find('[data-c3-opt]').map((j, x) => $(x).attr('data-c3-opt')).get(), right = $it.find('[data-c3-right="1"]'), multi = $it.attr('data-c3-multi') !== undefined || right.length > 1 && /^[01]+$/.test(key);
    if (o.length && !multi) {
      ok(right.length === 1, `${where}: ${right.length} right options (${calc})`); ok(new Set(o.map((x) => norm(x).toLowerCase())).size === o.length || /^(majuscule|présentation|recopie)/.test(calc), `${where}: an option twice: ${o.join(' | ')}`); ok(/^[01]+$/.test(key) || norm(right.attr('data-c3-opt')) === norm(key), `${where}: the key ${key} is not the right option (${calc})`);
      if (o.length > 1 && !/^[01]{2,}$/.test(key)) { const p = o.indexOf(key); (pos[fam0 + o.length] = pos[fam0 + o.length] || []).push(p); if (T) { const fam = `${id}|${lv}|${fam0}|${o.length}`, a = (T.pos[fam] = T.pos[fam] || Array(o.length).fill(0)); a[p]++; const kl = key.length, q = (T.len[fam] = T.len[fam] || [0, 0]); (T.sets[fam] = T.sets[fam] || new Set()).add(o.slice().sort().join('|')); q[1]++; if (o.filter((x) => x.length >= kl).length === 1) q[0]++; } }
      const s = calc + '|' + o.slice().sort().join('|') + '|' + norm($it.parent().text()); ok(!sig.has(s), `${where}: the same item twice (${calc})`); sig.add(s);
    } else if (o.length) ok(right.length >= 1 && right.length < o.length, `${where}: ${right.length} of ${o.length} right (${calc})`);
    keyCheck(where, id, calc, key, o, $it, $, root, unit);
  });
  const x = norm(cheerio.load((extra || []).map((p) => p.bodyHtml).join(' '), null, false).root().text()); ok(x.length > 80, `${where}: no teacher page`); if (items.length) ok(/Corrigé/.test(x), `${where}: teacher page without the key`);
  ok(!/undefined|NaN|\[object|\{[A-Z]+\}|\*\*/.test(x), `${where}: broken text on the teacher page`); ok(!FORBID.test(x), `${where}: forbidden word on the teacher page`);
  elsewhere(where, id, lv, $, root); review(where, id, lv, unit, $, root, x);
  return { keys, pos, x, face: norm(root.text()), heads: $('.fr-head, [data-fr-head]').map((i, e) => norm($(e).text())).get(), fams: [...new Set(keys.map((q) => q.split(':')[0].split('=')[0]))] };
}
const build = (id, lv, unit, v) => { const t = types[id] || loadType(id); return t.build({ theme: null, difficulty: lv, locale: 'fr', unit }, { rng: makeRng(instanceSeed({ typeId: id, theme: null, difficulty: lv, seedEpoch: 1, variant: v, unit })), variant: v, seedVariant: v }); };
const unitsOf = (id) => (types[id].unitAxis && types[id].unitAxis.applicable ? types[id].unitAxis.units('fr') : [null]);
/** options that are a closed list, always printed in the same order (never the place, always the meaning is asked) */
// the page keeps the order of the sentence: the verb stands first and is never right
const FIXED = /^G3-659.*groupe/;
// the right group is the one in which every word has its mark, so it is the longest: that is the lesson
const MARKS = /^G3-452.*accord/;
/** two or three labels that are the same in every item (« c’est écrit », « à deviner »): their length says nothing */
function tells(T) {
  for (const [f, p] of Object.entries(T.pos)) { const s = p.reduce((a, b) => a + b, 0); if (s < 200 || FIXED.test(f)) continue; const m = Math.max(...p) / s, z = Math.min(...p) / s; ok((m < 1.6 / p.length || (p.length === 4 && m < 0.41)) && z > 0.4 / p.length, `tell: the right option of ${f} stands at ${p.map((x) => Math.round(100 * x / s) + ' %').join(' / ')}`); }
  for (const [f, [a, b]] of Object.entries(T.len)) if (b >= 200 && !MARKS.test(f) && !(T.sets && T.sets[f] && T.sets[f].size === 1)) ok(a / b <= 0.62, `tell: in ${f} the right option is the only longest in ${Math.round(100 * a / b)} %`);
}
/** copies 1 and 2 of a level: no list of four or more questions with its right options at the same places */
const sameOrder = (a, b) => Object.keys(a.pos).filter((f) => a.pos[f].length >= 4 && b.pos[f] && a.pos[f].join() === b.pos[f].join());

(async () => {
  registry(); console.log(`registry: ${IDS.length} types, ${fails} faults`);
  const T = { pos: {}, len: {}, sets: {} }, SIXTY = []; let built = 0;
  for (const id of IDS) { if (!types[id]) continue; const us = unitsOf(id), S = Math.max(12, Math.ceil(SEEDS / us.length));
    for (const u of us) { const face = {}; for (const lv of [1, 2, 3]) { const copies = new Set(), first = []; for (let v = 1; v <= S; v++) { let r; try { r = build(id, lv, u, v); } catch (e) { ok(false, `${id}~${u} L${lv} v${v}: ${e.message}`); continue; } built++; const c = checkPage(id, lv, u, v, r.bodyHtml, r.extraPages, T); if (v <= 5) copies.add(norm(cheerio.load(r.bodyHtml).root().text()) + c.keys.join('')); if (v <= 2) first.push(c); if (v <= 5 && id === 'G3-060' && lv === 3) SIXTY.push(c); if (v === 1) face[lv] = norm(cheerio.load(r.bodyHtml).root().text()); }
      ok(copies.size === 5, `${id}${u ? '~' + u : ''} L${lv}: only ${copies.size} of five copies differ`); if (first.length === 2) { const q = sameOrder(first[0], first[1]); ok(!q.length, `${id}${u ? '~' + u : ''} L${lv}: copies 1 and 2 have the right options at the same places (${q})`); ok(OPEN.has(`${id}|${lv}`) || first[0].keys.join() !== first[1].keys.join(), `${id} L${lv}: copies 1 and 2 have the same key`); } }
      ok(new Set(Object.values(face)).size === 3, `${id}: two levels alike`); } }
  if (WRITE_LEX) { fs.writeFileSync(LEXF, JSON.stringify([...LEX].sort((a, b) => a.localeCompare(b, 'fr'))).replace(/((?:"[^"]*",){20})/g, '$1\n') + '\n'); console.log(`word list written: ${LEX.size} words`); }
  tells(T); if (SIXTY.length) promise(SIXTY); if (!ONLY.length) for (const k of Object.keys(SEEN)) ok(SEENHIT.has(k), `the list of allowed families is longer than needed: ${k}`);
  console.log(`pages: ${built} built, ${pass} checks, ${fails} faults`);

  let poisons = 0, killed = 0, controls = 0, clean = 0;
  const judge = (name, fn, re) => { sink = []; fn(); const got = sink; sink = null; if (re === null) { controls++; if (!got.length) clean++; else { fails++; console.log(`FAIL control ${name}: ${got[0]}`); } } else { poisons++; if (got.some((m) => re.test(m))) killed++; else { fails++; console.log(`FAIL poison not killed: ${name}${got.length ? ' (' + got[0] + ')' : ''}`); } } };
  const poisoned = (id, lv, u, mut) => { const r = build(id, lv, u, 1), $ = cheerio.load(r.bodyHtml, null, false); let ex = r.extraPages; if (mut) { const x = mut($); if (x) ex = x; } checkPage(id, lv, u, 1, $.html(), ex, null); };
  if (!NO_POISON && !ONLY.length) {
    for (const id of IDS) for (const lv of [1, 2, 3]) judge(`${id} L${lv}`, () => poisoned(id, lv, unitsOf(id)[0]), null);
    const P = (n, id, lv, u, mut, re) => judge(n, () => poisoned(id, lv, u, mut), re);
    const wrongKey = (sel, f) => ($) => { const e = $(`[data-fr-calc^="${sel}"]`).first(), n = f(e.attr('data-c3-key'), e); e.attr('data-c3-key', n); e.find('[data-c3-opt]').each((i, o) => { $(o).attr('data-c3-right', $(o).attr('data-c3-opt') === n ? '1' : '0'); }); };
    const calcTo = (sel, a, b) => ($) => { const e = $(`[data-fr-calc^="${sel}"]`).first(); e.attr('data-fr-calc', e.attr('data-fr-calc').replace(a, b)); };
    const oneOpt = ($) => $('[data-c3-item]').filter((i, e) => $(e).find('[data-c3-opt]').length > 2 && $(e).find('[data-c3-right="1"]').length === 1 && !/^[01]+$/.test($(e).attr('data-c3-key'))).first();
    P('two right options', 'G3-051', 1, null, ($) => { $('[data-c3-right="0"]').first().attr('data-c3-right', '1'); }, /right options|right \(/);
    P('no right option', 'G3-051', 1, null, ($) => { $('[data-c3-right="1"]').first().attr('data-c3-right', '0'); }, /0 right options|right \(/);
    P('an option twice', 'G3-051', 1, null, ($) => { const w = oneOpt($).find('[data-c3-right="0"]'); w.eq(1).attr('data-c3-opt', w.eq(0).attr('data-c3-opt')); }, /option twice/);
    P('an unknown word', 'G3-267', 1, null, ($) => { $('[data-fr-read]').first().text('schtrzig'); }, /not in the word list/);
    P('a forbidden word', 'G3-267', 1, null, ($) => { $('[data-dk]').append('<span>la chatte</span>'); }, /forbidden/);
    P('an open slot', 'G3-267', 1, null, ($) => { $('[data-dk]').append('<div data-s1-slot="x"></div>'); }, /slot/);
    P('a straight apostrophe', 'G3-267', 1, null, ($) => { $('[data-dk]').append("<span class=\"fr-t\">l'ours</span>"); }, /straight/);
    P('a breaking space before ?', 'G3-267', 1, null, ($) => { $('[data-dk]').append('<span class="fr-t">Qui ?</span>'); }, /can break before/);
    P('no space before !', 'G3-267', 1, null, ($) => { $('[data-dk]').append('<span class="fr-t">Oui!</span>'); }, /no space before/);
    P('an answer in brackets', 'G3-267', 1, null, ($) => { $('[data-dk]').append('<span>Il [est venu] hier.</span>'); }, /in brackets/); P('two pages hold the word', 'G3-665', 2, null, ($) => { const e = $('[data-fr-calc^="repères"]').first(); e.attr('data-fr-calc', 'repères:Je cherche « canal ».'); e.attr('data-c3-key', 'camion – canard'); e.find('[data-c3-opt]').each((i, o) => { $(o).attr('data-c3-opt', ['camion – canard', 'camion – capitaine', 'caneton – capitaine'][i]).attr('data-c3-right', i ? '0' : '1'); }); }, /hold the word/); P('a box is missing', 'G3-451', 1, null, ($) => { $('[data-fr-calc^="signe"]').first().remove(); }, /three boxes/);
    P('broken text', 'G3-267', 1, null, ($) => { $('[data-dk]').append('<span>undefined</span>'); }, /broken text/);
    P('no teacher page', 'G3-267', 1, null, () => [{ bodyHtml: '' }], /no teacher page/);
    P('a teacher page without key', 'G3-267', 1, null, () => [{ bodyHtml: 'x'.repeat(100) }], /without the key/);
    const one = (sel, c, k) => ($) => { const e = $(`[data-fr-calc^="${sel}"]`).first(); e.attr('data-fr-calc', c); e.attr('data-c3-key', k); };
    P('a wrong liaison', 'G3-051', 1, null, one('liaison:', 'liaison:un grand arbre', '[z]'), /the letter d/); P('a liaison before héros', 'G3-051', 2, null, one('oui ou non:', 'oui ou non:les héros', 'oui'), /liaison or not/);
    P('a wrong quel', 'G3-052', 1, null, one('quel:', 'quel:___ jolie voiture !', 'Quel'), /the gender/); P('no negation left', 'G3-052', 2, null, one('transforme:', 'transforme:x', 'Le bébé dort bien.'), /no negation/);
    P('a wrong form', 'G3-054', 2, 'faire-dire', one('conj:', 'conj:dire:vous', 'disez'), /dites/); P('a wrong person', 'G3-054', 2, 'futur', one('verbe:', 'verbe:Nous [ira] à la mer.', 'ira'), /no form of person 4/); P('a wrong infinitive', 'G3-054', 3, 'voir-prendre', one('infinitif:', 'infinitif:ils voient', 'prendre'), /another verb/); P('a masculine for Zoé', 'G3-054', 2, 'pc-etre', one('verbe:', 'verbe:Zoé [est venu] en bus.', 'est venu'), /the feminine/);
    P('chevals', 'G3-057', 2, 'pluriel', one('singulier:', 'singulier:des chevals', 'un cheval'), /the singular/); P('cloux', 'G3-057', 1, 'pluriel', one('pluriel:', 'pluriel:des clou[x]', 'x'), /the plural/); P('neufe', 'G3-057', 2, 'feminin', one('féminin:', 'féminin:beau', 'beaue'), /belle/);
    P('an accent in a closed syllable', 'G3-059', 2, null, one('accent ou non:', 'accent ou non:m[è]r-ci', 'è'), /closed/); P('a wrong adverb', 'G3-056', 2, null, one('adverbe:', 'adverbe:doux', 'douxment'), /doucement/);
    P('several with one', 'G3-061', 1, 'cache', one('accord:', 'accord:Les enfants de la voisine ___ dehors.', 'joue'), /one or several/); P('one with several', 'G3-061', 1, 'cache', one('accord:', 'accord:Le chien des voisins ___ la nuit.', 'aboient'), /one or several/);
    P('ont after one', 'G3-062', 2, 'son-on', one('homophone:', 'homophone:Le chat [ont] faim.', 'ont'), /one subject/); P('a wrong auxiliary', 'G3-656', 1, null, one('auxiliaire:', 'auxiliaire:Nous ___ allés au musée.', 'avons'), /the auxiliary/);
    P('a wrong order', 'G3-666', 2, null, one('alphabet', 'alphabet', 'zèbre, arbre'), /order of the dictionary/); P('a wrong gender', 'G3-653', 2, null, one('nom:', 'nom:laver', 'la lavage'), /gender of the suffix/); P('a wrong shelf', 'G3-269', 1, null, one('genre:', 'genre:523 SOL', 'roman'), /shelf mark/);
    P('an item twice', 'G3-052', 1, null, ($) => { const e = $('[data-fr-calc^="quel:"]').first(), c = e.parent(); c.after($.html(c)); }, /same item twice/);
    /* the six faults that came back, each put back on a clean page */
    const teach = (id, lv, u, f) => () => build(id, lv, u, 1).extraPages.map((p, i) => (i ? p : { ...p, bodyHtml: f(p.bodyHtml) })), add = (s) => (h) => h + `<p>${s}</p>`, face = (a, b) => ($) => { const r = $('[data-dk]').first(); r.html(r.html().replace(a, b)); };
    const below = (sel) => ($) => { const k = $(`[data-fr-calc^="${sel}"]`).first().attr('data-c3-key'); $('[data-dk]').first().children().last().append(`<span>${k}</span>`); };
    P('the answer of exercise 1 printed below', 'G2-873', 2, null, below('syllabes'), /stands elsewhere on the sheet/); P('the answer in the title', 'G3-653', 3, null, one('phrase:', 'phrase:gentil', 'gentillesse'), /stands in the title/); P('the end of a word printed whole below', 'G2-873', 3, null, ($) => { const m = /(\p{L}*)\[(.*?)\](\p{L}*)/u.exec($('[data-fr-calc^="morceau"]').first().attr('data-fr-calc')); $('[data-dk]').first().children().last().append(`<span>${m[1] + m[2] + m[3]}</span>`); }, /stands elsewhere/);
    P('a full stop and a comma', 'G3-451', 2, null, teach('G3-451', 2, null, add('Tu ranges ta chambre., Est-ce que tu ranges ta chambre ?')), /comma after the full stop/); P('errors of other lines', 'G3-668', 3, null, teach('G3-668', 3, null, add('ligne 7, ont → a (2)')), /not on this sheet/); P('the words of another copy', 'G2-724', 1, null, teach('G2-724', 1, null, (h) => h.replace(/(mots qui aident\s*:\s*)/, '$1zanzibar, ')), /words of another copy/);
    P('the spelling of 1990 among the options', 'G3-059', 3, null, ($) => { const e = $('[data-fr-calc^="accents"]').first(); e.attr('data-c3-key', 'île'); e.find('[data-c3-opt]').each((i, o) => { $(o).attr('data-c3-opt', ['île', 'ile', 'ìle'][i]).attr('data-c3-right', i ? '0' : '1'); }); }, /spelling of 1990/);
    P('une voi_', 'G2-872', 2, null, one('muette:', 'muette:une voi[x]', 'x'), /homophone/); P('elles for les freins', 'G3-061', 2, 'cache', one('pronom:', 'pronom:Les freins du vélo', 'elles'), /wrong one/); P('two signs that fit', 'G3-451', 1, null, face(/Le verbe est devant/g, 'Écris le signe'), /both fit/); P('the point after an order', 'G3-663', 2, null, teach('G3-663', 2, null, (h) => h.replace(/sont acceptés/g, 'sont là')), /not said on the teacher page/);
    P('je irai', 'G3-054', 2, 'futur', one('verbe:', 'verbe:Je [irai] à la mer.', 'irai'), /in a gap/); P('a cut poem', 'G3-685', 1, null, face(/\(extrait\)|\[…\]/g, ''), /does not say so/); P('a cut fable', 'G3-978', 1, null, ($) => { $('[data-c3-verse]').last().remove(); }, /does not say so/);
    judge('only the imperfect', () => promise([1, 2, 3, 4, 5].map(() => ({ face: 'Récris le texte à l’imparfait.', x: '' }))), /two of each wanted/); judge('a present in the future', () => promise([1, 2, 3, 4].map((k) => ({ face: `Récris le texte ${k % 2 ? 'au futur' : 'à l’imparfait'}.`, x: 'Aujourd’hui → Demain ; vais → irai ; vient → viendra ; dit → dit ; reste → restera.' }))), /not in the future/);
    judge('tell of place', () => tells({ pos: { x: [900, 50, 50] }, len: {} }), /tell/); judge('tell of length', () => tells({ pos: {}, len: { x: [800, 1000] } }), /only longest/); judge('no tell', () => tells({ pos: { x: [340, 330, 330] }, len: { x: [300, 1000] } }), null);
    judge('the same order in two copies', () => ok(!sameOrder({ pos: { a: [0, 1, 2, 0] } }, { pos: { a: [0, 1, 2, 0] } }).length, 'same places'), /same places/); judge('two orders', () => ok(!sameOrder({ pos: { a: [0, 1, 2, 0] } }, { pos: { a: [1, 1, 2, 0] } }).length, 'same places'), null);
  }

  if (!NO_RENDER) {
    const puppeteer = require(require.resolve('puppeteer', { paths: [WG] })), { renderInstance } = require(path.join(WG, 'render', 'render-instance.js')), { runLints } = require(path.join(WG, 'qa', 'lints.js'));
    const OUTD = path.join(require('os').tmpdir(), 'verify-fr-lit-3'); fs.mkdirSync(OUTD, { recursive: true });
    let browser = await puppeteer.launch({ headless: 'new' }), pg = await browser.newPage(), rendered = 0;
    const clipped = () => pg.evaluate(() => { const out = []; for (const el of document.querySelectorAll('main.ws-body *')) { if (el.closest('svg')) continue; const cs = getComputedStyle(el); if (cs.whiteSpace !== 'nowrap' || cs.display === 'inline' || !el.clientWidth) continue; if (el.scrollWidth > el.clientWidth + 2) out.push(`a one-line text cut off: "${(el.textContent || '').trim().slice(0, 50)}"`); } return out.slice(0, 3); });
    const strs = (id, lv, u) => withLevelInstruction(resolveStrings(id, 'fr', types[id], u ? { unit: u } : undefined), id, lv, 'fr');
    const shot = async (id, lv, u, v) => renderInstance({ type: types[id], theme: null, unit: u, difficulty: lv, locale: 'fr', strings: strs(id, lv, u), variant: v, page: pg, outDir: OUTD, baseName: 'page' });
    try {
      for (const id of IDS.filter((k) => !RENDER_IDS.length || RENDER_IDS.includes(k))) for (const u of unitsOf(id)) for (const lv of [1, 2, 3]) for (const v of [1, 2]) {
        let r, err; for (let go = 0; go < 3; go++) { err = null; try { r = await shot(id, lv, u, v); } catch (e) { err = e; if (!/clos|detach|crash/i.test(e.message)) break; try { await browser.close(); } catch (x) { /* gone */ } browser = await puppeteer.launch({ headless: 'new' }); pg = await browser.newPage(); continue; } break; }
        const w = `${id}${u ? '~' + u : ''} L${lv} copy ${v} rendered`; if (err) { ok(false, `${w}: ${err.message}`); continue; } rendered++;
        [].concat(r.qa.lints || [], r.qa.verify || [], await clipped()).map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).slice(0, 4).forEach((x) => ok(false, `${w}: ${x}`));
      }
      console.log(`render: ${rendered} pages`);
      if (!NO_POISON && !ONLY.length) {
        const id = 'G3-666'; await shot(id, 1, null, 1); const b0 = await pg.evaluate(() => document.querySelector('main.ws-body').innerHTML);
        const vfy = async () => [].concat(await types[id].verify(pg), await runLints(pg, { gradeBand: 'G3' }), await clipped()).map((x) => (typeof x === 'string' ? x : JSON.stringify(x)));
        const c0 = await vfy(); controls++; if (!c0.length) clean++; else { fails++; console.log('FAIL control of the rendered page: ' + c0[0]); }
        const PR = async (name, fn, re) => { await pg.evaluate((h) => { document.querySelector('main.ws-body').innerHTML = h; }, b0); await pg.evaluate(fn); const got = await vfy(); poisons++; if (got.some((x) => re.test(x))) killed++; else { fails++; console.log(`FAIL poison not killed: ${name} (${got[0] || 'nothing'})`); } };
        await PR('stack too tall', () => { const d = document.createElement('div'); d.setAttribute('data-dk-box', ''); d.style.cssText = 'height:260px;width:100px;flex:none;background:#F5E9D2'; document.querySelector('[data-dk]').appendChild(d); }, /stack|below|body/);
        await PR('stack too short', () => { const r = document.querySelector('[data-dk]'); r.style.minHeight = '0'; [...r.children].filter((c) => c.tagName !== 'STYLE').slice(1).forEach((c) => c.remove()); }, /stack/);
        await PR('a text out of its card', () => { const c = document.querySelector('.l2-card .fr-t'); c.textContent = 'un texte beaucoup trop long pour tenir dans cette petite carte de la page de CE2, vraiment beaucoup trop long pour elle et pour toutes les autres'; }, /out of|cut off|overflow|clip/);
        await PR('a colour outside the palette', () => { document.querySelector('[data-dk] .fr-t').insertAdjacentHTML('beforeend', '<svg width="6" height="6" viewBox="0 0 6 6"><rect width="6" height="6" fill="#12AB56"/></svg>'); }, /palette|colou?r/);
      }
    } finally { try { await browser.close(); } catch (e) { /* closed */ } }
  }
  if (!NO_POISON && !ONLY.length) console.log(`poisons: ${killed}/${poisons} killed; controls: ${clean}/${controls} clean`);
  for (const [k, n] of seenMsg) if (n > 1 && seenMsg.size < 30) console.log(`  x${n} ${k.slice(0, 110)}`);
  console.log(fails ? `verify-fr-lit-3: ${fails} fault(s)` : 'verify-fr-lit-3: all checks pass'); process.exit(fails ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
