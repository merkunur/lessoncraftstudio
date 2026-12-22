#!/usr/bin/env node
/**
 * verify-fr-lit-2.js — the gate of Batch fr-lit-2 (Daily Teaching System, French CE1 literacy, 2026-12-22): the 12 types
 * G2-051 … G2-062 and the French pages of 39 existing types (types/_shared/native/fr.lit-2.js).
 *
 *   1 registry   every type loads with its French page, exercise type in the taxonomy, title <= 70 and unique in French, three
 *                level instructions, description 120-170, its teaching point; every « needs » and « sibling » row of the CE1 list
 *                that this batch serves has a French page
 *   2 pages      every copy (--seeds, 400 a level): one right option, no option twice, the key = the value the gate works out
 *                itself (verb forms, stems, letters c/ç g/ge/gu, silent letters, genders, plurals, negation, dictionary order,
 *                words of a sentence, notes found in the text); every word readable and in the word list of the batch; French typography; no forbidden word; no open
 *                picture slot; a teacher page with the key; five copies that differ, copies 1 and 2 in another order; three
 *                levels that ask different things
 *   3 tells      the place of the right option over all copies, the right option the only longest one
 *   4 render     levels 1-3 x copies 1-2 (every unit) through the print pipeline: lints, the type's verify, text cut off
 *   5 poisons    every check fed a broken page must fail; a clean page must pass
 *
 *   node scripts/worksheet-gen/qa/verify-fr-lit-2.js [--seeds=400] [--only=G2-051,…] [--no-render] [--render-ids=…] [--no-poison] [--lexicon]
 */
'use strict';
const fs = require('fs'), path = require('path');
const WG = path.join(__dirname, '..'), REPO = path.join(WG, '..', '..');
const cheerio = require(require.resolve('cheerio', { paths: [WG, REPO] }));
const { makeRng, instanceSeed } = require(path.join(WG, 'lib', 'rng.js'));
const { loadType } = require(path.join(WG, 'lib', 'load-types.js'));
const { resolveStrings, withLevelInstruction } = require(path.join(WG, 'i18n', 'strings.js'));
const RG = require(path.join(REPO, 'scripts', 'readers', 'gate.fr.js'));
const args = process.argv.slice(2);
const opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const SEEDS = Number(opt('seeds', '400')), ONLY = (opt('only', '') || '').split(',').filter(Boolean);
const NO_RENDER = args.includes('--no-render'), NO_POISON = args.includes('--no-poison'), RENDER_IDS = opt('render-ids', '').split(',').filter(Boolean);

/* new types: id -> [exercise type, point]; the others are French pages of existing types */
const NEW = {
  'G2-051': '2:one-sound-several-spellings', 'G2-052': '2:spelling-rules', 'G2-053': '2:dictation', 'G2-054': '2:negative-exclamative', 'G2-055': '2:verb-stem-ending', 'G2-056': '3:subject-verb-agreement',
  'G2-057': '2:noun-group-agreement', 'G2-058': '2:rewrite-with-a-constraint', 'G2-059': '2:verb-tenses', 'G2-060': '2:change-the-tense', 'G2-061': '2:language-levels', 'G2-062': '2:sentence-types',
};
const NATIVE = require(path.join(WG, 'types', '_shared', 'native', 'fr.lit-2.js'));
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
  ok(SIB.length === 39, `${SIB.length} French pages of existing types, 39 wanted`);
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

/** the description a published copy carries (the head as cli.js writes it): at least 120 characters, or publishing refuses it */
function describe() {
  const { buildManifest } = require(path.join(WG, 'emit', 'manifest.js')), { buildDeckHtml } = require(path.join(WG, 'emit', 'deck-html.js')), { resolveUnitTokens } = require(path.join(WG, 'lib', 'unit-axis.js')); let n = 0;
  for (const id of IDS) if (types[id]) for (const u of (types[id].unitAxis && types[id].unitAxis.applicable ? types[id].unitAxis.units('fr') : [null])) for (const [d, v] of [[2, 1], [1, 6], [3, 11]]) {
    const s = resolveUnitTokens(withLevelInstruction(resolveStrings(id, 'fr', types[id]), id, d, 'fr'), types[id], u, 'fr'), m = buildManifest({ spec: types[id], cacheTheme: null, difficulty: d, locale: 'fr', variant: v, unit: u, deckId: 'x', generatedAt: 'x', strings: s, imagesUsed: [], indexable: false, interactive: null });
    const h = buildDeckHtml({ manifest: m, spec: types[id], strings: s, locale: 'fr', preview: { dataUri: 'data:,', width: 10, height: 10 } }), t = cheerio.load(h)('meta[name="description"]').attr('content') || ''; n++; descOk(`${id}${u ? '~' + u : ''} d${d}`, t);
  }
  return n;
}
const descOk = (w, t) => ok([...t].length >= 120 && [...t].length <= 170, `${w}: a description of ${[...t].length} characters`);

/* ------------------------------------------------ 2. what the gate works out itself */
const VOWEL = /^[aeiouyàâéèêëîïôœùûh]/i;
/** the forms of -er verbs, être and avoir, written out here on their own */
const ER = new Set(require(path.join(WG, 'data', 'literacy', 'fr-lit-2-langue.js')).ER);
const PERSON = { je: 0, tu: 1, il: 2, elle: 2, on: 2, nous: 3, vous: 4, ils: 5, elles: 5 };
const EA = {
  présent: { être: ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'], avoir: ['ai', 'as', 'a', 'avons', 'avez', 'ont'] },
  imparfait: { être: ['étais', 'étais', 'était', 'étions', 'étiez', 'étaient'], avoir: ['avais', 'avais', 'avait', 'avions', 'aviez', 'avaient'] },
  futur: { être: ['serai', 'seras', 'sera', 'serons', 'serez', 'seront'], avoir: ['aurai', 'auras', 'aura', 'aurons', 'aurez', 'auront'] },
};
const END = { présent: ['e', 'es', 'e', 'ons', 'ez', 'ent'], imparfait: ['ais', 'ais', 'ait', 'ions', 'iez', 'aient'], futur: ['ai', 'as', 'a', 'ons', 'ez', 'ont'] };
function person(p) {
  const q = p.toLowerCase().replace(/[’']$/, '').replace(/ ou .*$/, '').trim(); if (q in PERSON) return PERSON[q]; if (q === 'j') return 0;
  if (/ et moi$/.test(q)) return 3; if (/ et toi$/.test(q)) return 4;
  if (/ et /.test(q) || /^(les|des|mes|tes|ses|nos|vos|leurs|ces|deux|trois|quatre) /.test(q)) return 5; return 2;
}
function forms(verb, p, tense) {
  if (tense === 'passé composé') { const part = verb === 'être' ? ['été'] : verb === 'avoir' ? ['eu'] : [verb.replace(/er$/, 'é')]; return part.map((x) => `${EA.présent.avoir[p]} ${x}`); }
  if (EA[tense][verb]) return [EA[tense][verb][p]];
  if (tense === 'futur') return [verb + END.futur[p]];
  const stem = verb.replace(/er$/, ''), e = END[tense][p]; if (/^[ao]/.test(e)) return [(/g$/.test(stem) ? stem + 'e' : stem.replace(/c$/, 'ç')) + e]; return [stem + e];
}
const VOC = (() => { const src = fs.readFileSync(path.join(REPO, 'REFERENCE TRANSLATIONS', 'image-vocabulary.js'), 'utf8'); const name = /(?:const|var|let)\s+([A-Z_]+)\s*=\s*\{/.exec(src)[1]; return new Function('window', 'module', `${src};return ${name};`)({}, { exports: {} }); })();
const GEN = (() => { const m = new Map(); for (const e of Object.values(VOC)) if (e && Array.isArray(e.fr) && /^[mf]$/.test(e.fr[2])) m.set(e.fr[0].toLowerCase(), e.fr[2]); return m; })();
ok(GEN.size > 500, 'the vocabulary gives no French genders');
const FEMX = { blanc: 'blanche', long: 'longue', gros: 'grosse', gentil: 'gentille', vieux: 'vieille', beau: 'belle', nouveau: 'nouvelle', sec: 'sèche', frais: 'fraîche', doux: 'douce', bon: 'bonne', mignon: 'mignonne' };
const fem = (a) => FEMX[a] || (/e$/.test(a) ? a : /er$/.test(a) ? a.replace(/er$/, 'ère') : /eux$/.test(a) ? a.replace(/x$/, 'se') : a + 'e');
const DET = { m: ['un', 'le', 'mon', 'ton', 'son', 'ce', 'cet', 'du', 'l’'], f: ['une', 'la', 'ma', 'ta', 'sa', 'cette', 'l’'], p: ['des', 'les', 'mes', 'tes', 'ses', 'ces', 'nos', 'vos', 'leurs', 'deux', 'trois', 'quatre', 'cinq', 'dix', 'plusieurs', 'quelques'] };
const mask = (list, f) => list.map((x) => (f(x) ? 1 : 0)).join('');
const alpha = (a, b) => a.localeCompare(b, 'fr');
const FUT = /(^|[^\p{L}])(\p{L}+r(ai|as|a|ons|ez|ont))(?!\p{L})/u, PASSE = /(^|[^\p{L}])(\p{L}*(ais|ait|aient)|étions|étiez|avions|aviez|\p{L}+(ions|iez)|(ai|as|a|avons|avez|ont|suis|es|est|sommes|êtes|sont) (?:\p{L}+ )?\p{L}*(é|ée|és|ées|i|is|it|u|us|ert))(?!\p{L})/u;
const spell = (it) => it.replace(/[[\]]/g, '');
function keyCheck(where, id, calc, key, opts, $it, $, root) {
  const at = calc.indexOf(':'), k = at < 0 ? calc : calc.slice(0, at), rest = at < 0 ? '' : calc.slice(at + 1), F = (c, m) => ok(c, `${where}: ${calc} key « ${key} »: ${m}`);
  if ((id === 'G2-059' && k === 'conjugue' && rest.split('|').length === 3) || (id === 'G2-060' && k === 'temps' && rest.split('|').length === 3)) {
    let [p, verb, tense] = rest.split('|');
    if (id === 'G2-060') { const m = /^(.*?) ?___/.exec(verb), v2 = tense; p = (m ? m[1] : verb).trim(); verb = v2; const w = rest.split('|')[0]; tense = /^(Hier|Autrefois|Il y a|Quand il était|Avant)|derni(er|ère),/.test(w) ? ['imparfait', 'passé composé'] : /^(Demain|Bientôt|Plus tard)|prochain/.test(w) ? ['futur'] : ['présent']; }
    const want = [].concat(tense).flatMap((x) => forms(verb, person(p), x)); F(want.includes(key), `${p} + ${verb}: ${want.join(' / ')}`); if (opts.length) F(opts.filter((o) => want.includes(o)).length === 1, 'two options fit');
  } else if (id === 'G2-055') {
    if (k === 'radical') F(rest === key + 'er', `the stem of ${rest}`);
    if (k === 'terminaison') F(PERSON[rest.replace(/’$/, '')] === undefined && rest !== 'j’' ? true : key === END.présent[person(rest)], `the ending after ${rest}`);
    if (k === 'construis') { const [v, r] = rest.split(':'); F(forms(v, person(r.replace(/ ?\[.*$/, '')), 'présent').includes(key), `the form of ${v}`); }
    if (k === 'intrus') F(!ER.has(key) && !/^(rocher|clocher|goûter|boulanger|loger|plancher|bûcher|dîner|souper|toucher|baiser)$/.test(key) && rest.split('+').filter((x) => x !== key).every((x) => ER.has(x)), 'the odd one out looks like a verb');
  } else if (id === 'G2-056') {
    if (k === 'accord') { const m = /^(.*)\|(.*)$/.exec(rest); if (m) F(forms(m[2], person(m[1]), 'présent').includes(key), 'the ending'); else { const s = /^(.*?) ?(\p{L}+)\[(\p{L}+)\]/u.exec(rest); if (s) { const many = /^(les|des|mes|tes|ses|deux|trois|ces|nos) /i.test(rest) || / et .*\[/.test(rest); F(key === (many ? 'ent' : 'e'), 'one or several'); } } }
    if (k === 'nombre') F(/plusieurs/.test(key) === (/^(les|des|mes|tes|ses|deux|trois|ces|nos) /i.test(rest) || / et /.test(rest.split(/ (?=\p{L}+ent )/u)[0]) && /ent /.test(rest)), 'one or several');
    if (k === 'pluriel') F(/^(Les|Des|Mes|Ces|Ses|Tes) /.test(key) && /ent(?!\p{L})/u.test(key), 'not in the plural'); if (k === 'singulier') F(!/^(Les|Des|Mes|Ces|Ses|Tes) /.test(key) && !/\p{L}{3,}ent [a-zé]/u.test(key.replace(/vent /, '')), 'not in the singular');
  } else if (id === 'G2-057') {
    if (k === 'accord') { const m = /^(un|une) (?:(\p{L}+) )?___(?: (\p{L}+))?$/u.exec(rest); if (m) { const f = m[1] === 'une'; const all = opts; F(all.length === 2 && fem(all.find((x) => fem(x) !== x) || all[0]) === all.find((x) => x !== (all.find((y) => fem(y) !== y) || all[0])), 'the two forms'); F(f === (key === fem(all.find((x) => x !== key)) || fem(key) === key && key.length > all.find((x) => x !== key).length), 'the gender'); } }
    if (k === 'féminin' && /^mon /.test(rest) && !/\[/.test(rest)) F(key.startsWith('ma ') && words(rest).slice(1).every((w, i) => fem(w) === words(key)[i + 1] || /(ien|eur|on|ier|teur|en)$/.test(w)), 'the feminine');
    if (k === 'nombre') F((key === 'pluriel') === DET.p.includes(rest.split(' ')[0]), 'the number'); if (k === 'pluriel' && !/\[/.test(rest)) F(words(key).every((w) => /[sx]$/.test(w)), 'a word without its s');
    if (k === 'genre et nombre') { const d = rest.split(' ')[0]; F(/plur/.test(key) === DET.p.includes(d) && (DET.p.includes(d) || /fém/.test(key) === DET.f.includes(d)), 'gender and number'); }
  } else if (id === 'G2-052' && k === 'lettre') {
    const gap = (rest.split(' ').find((w) => /[[_]/.test(w)) || rest).replace(/^.*’(?=.*[[_])/, '').replace(/\[[^\]]*\]/, '_').replace(/[.!?,]/g, ''), n = (gap.split('_')[1] || '')[0] || '', soft = /[eéèêiîy]/.test(n), hard = /[aoâôu]/.test(n), c = /^[cç]$/.test(key), before = gap.split('_')[0];
    F(c ? (key === 'ç' ? hard : true) : key === 'ge' ? /[aoâô]/.test(n) : key === 'gu' ? soft : key === 'g' ? !!n : false, `« ${key} » before « ${n} »`);
    if (c && key === 'c' && hard && opts.includes('ç')) { const w = before + 'ç' + gap.split('_')[1]; F(!SAYS_S.has(w), `${w} says s`); }
  } else if (id === 'G2-054') {
    if (k === 'négation') { const w = $it.find('[data-c3-opt]').map((i, e) => $(e).attr('data-c3-opt')).get(); void w; const t = norm(rest).replace(/[.!?]/g, '').split(/ |(?<=[’'])/).filter(Boolean); const neg = (x) => /^(ne|n’|pas|plus|jamais|rien)$/i.test(x); if (/\[/.test(rest)) F(neg(key) && (rest.match(/\[[^\]]*\]/g) || []).every((x) => neg(spell(x))), 'the two words of the negation'); else { const w2 = $it.find('[data-c3-opt]').map((i, e) => norm($(e).attr('data-c3-opt')).replace(/#.*$/, '')).get(), l = w2.length === key.length ? w2 : t; F(l.length === key.length && mask(l, neg) === key, `the two words of the negation (${l.join('|')})`); } }
    if (k === 'quel') { const nn = words(rest.replace('___', '')).pop(), many = /s$/.test(nn), g = GEN.get(nn.replace(/s$/, '')); F((/s$/.test(key)) === ((many || /(aux|eux)$/.test(nn)) && !/^(bras|temps|repas)$/.test(nn)), 'the number'); if (g) F(/lle/.test(key) === (g === 'f'), 'the gender'); }
    if (k === 'négative') F(/(^| )(ne |n’)/i.test(key) && /(^| )(pas|plus|jamais)( |\.)/.test(key), 'no negation'); if (k === 'affirmative') F(!/(^| )(ne |n’|pas )/i.test(key), 'a negation is left');
    if (k === 'forme') F((/exclam/.test(key)) === /!$/.test(rest) && (/négative/.test(key)) === /(^| )(ne |n’)/i.test(rest), 'the form');
  } else if (id === 'G2-062' && k === 'question et ordre') { const m = /^(Est-ce que .+\?) (\p{L}+)(.*\.)$/u.exec(key), v0 = words(rest)[1].toLowerCase(); F(m && (/^tu /i.test(rest) ? v0.replace(/s$/, '') : v0) === m[2].toLowerCase(), 'the order: the verb without its « s » for one person'); }
  else if (id === 'G2-059' && k === 'intrus') { const is = (s) => (rest === 'futur' ? FUT.test(s) : rest === 'passé composé' ? /(^|[ ’])(ai|as|a|avons|avez|ont) (\p{L}*é|eu)(?!\p{L})/iu.test(s) : !FUT.test(s) && /(ais|ait|aient|ions|iez)(?!\p{L})/u.test(s)), all = $it.parent().parent().children().map((i, e) => norm($(e).text()).replace(/^[a-d] ?/, '')).get(); F(all.length === 4 && all.includes(norm(key)) && all.every((s) => is(s) === (s !== norm(key))), `the one that is not ${rest}: ${all.join(' | ')}`); }
  else if (id === 'G2-062' && k === 'type') { const q = /\?$/.test(rest.trim()); F(/(interrog|demande|question)/.test(key) === q, 'question or not'); if (!q) { const first = words(rest)[0].toLowerCase(), imp = /(ez|e|ons|is|s|a)$/.test(first) && !/^(il|elle|on|je|j|tu|nous|vous|ils|elles|le|la|les|l|un|une|des|mon|ma|mes|ton|ta|tes|son|sa|ses|ce|cette|ces|ici|dans|sous|papa|mamie|papi|maman|malo|léa|noé|awa|nina|demain|hier|karim|jeanne|inès|notre|nos|deux|trois|dehors|chaque|aujourd|après|cet)$/.test(first); F(/(impérat|ordonne|ordre|conseil)/.test(key) === imp, 'an order or not'); } }
  else if (id === 'G2-643') { if (k === 'muette' || k === 'féminin' || k === 'aide') { const w = spell(rest.split(' → ')[0]); if (k === 'muette' && !/→/.test(rest)) F(/\[/.test(rest) ? new RegExp(`\\[${key}\\]`).test(rest) : rest.endsWith(key) || rest.split(' ').pop().endsWith(key), 'the last letter'); if (k === 'féminin') F(fem(w) === key, 'the feminine'); } }
  else if (id === 'G2-639') {
    if (/^déterminant\d$/.test(k)) { const g = GEN.get(rest); F(g ? DET[g].includes(key) || DET.p.includes(key) : true, `${rest} is ${g}`); if (opts.length && g) F(opts.filter((o) => DET[g].includes(o) && (/’$/.test(o) ? VOWEL.test(rest) : !(VOWEL.test(rest) && /^(la|le|ma|ta|sa|ce|cette)$/.test(o) && o !== 'cette'))).length === 1, `two determiners fit: ${opts}`); }
    if (k === 'déterminants') { const t = norm(rest).replace(/[.!?,]/g, '').split(/ |(?<=[’'])/).filter(Boolean); F(key.length === t.length && mask(t, (x) => [...DET.m, ...DET.f, ...DET.p, 'notre', 'votre', 'leur', 'chaque', 'au', 'aux'].includes(x.toLowerCase())) === key, `the determiners: ${mask(t, (x) => [...DET.m, ...DET.f, ...DET.p].includes(x.toLowerCase()))}`); }
  } else if (id === 'G3-772') {
    if (k === 'ordre') { const [l, w] = rest.split(':'), nth = Number(/ L(\d) /.exec(where)[1]) - 1, z = l.split(','); F(new Set(z.map((x) => plain0(x[nth]))).size === 4 && new Set(z.map((x) => plain0(x.slice(0, nth)))).size === 1, `the letter number ${nth + 1} does not decide`); F([...l.split(',')].sort(alpha).indexOf(w) + 1 === Number(key), 'the order of the dictionary'); }
    if (k === 'après') F('abcdefghijklmnopqrstuvwxyz'['abcdefghijklmnopqrstuvwxyz'.indexOf(rest[0]) + 1] === key, 'the next letter');
    if (k === 'place') { const c = 'abcdefghijklmnopqrstuvwxyz'.indexOf(rest[0].normalize('NFD')[0]); F(/début/.test(key) ? c <= 8 : /fin/.test(key) ? c >= 17 : c >= 8 && c <= 18, 'the part of the dictionary'); }
    if (k === 'repères') { const [a, b] = rest.split('|'), w = $it.find('[data-c3-opt]').map((i, e) => $(e).attr('data-c3-opt')).get(); if (w.length) F([b, ...w].every((x) => plain0(x[0]) === plain0(a[0])), 'the first letter gives the answer'); if (w.length) F(mask(w, (x) => alpha(x, a) > 0 && alpha(x, b) < 0) === key, 'between the two guide words'); }
  } else if (id === 'G3-261' && k === 'temps') { const s = rest.replace(/ (ici|bien|déjà) /g, ' '), f = FUT.test(s) && !/(^| )(aura|sera)it/.test(s), p = PASSE.test(s); F(key === 'futur' ? f : key === 'passé' ? p && !f : !f && !/(^|[^\p{L}])(\p{L}{2,}(ais|ait|aient)|étions|avions)(?!\p{L})/u.test(s.replace(/(^| )(fait|sait|plait|lait|jamais|mais)(?= |\.|,)/gi, '')), 'the time of the verb'); }
  else if (id === 'G1-967' && k === 'éclair') { const w = $it.find('[data-c3-opt]').map((i, e) => $(e).attr('data-c3-opt')).get(); if (w.length) F(mask(w, (x) => x.replace(/#.*$/, '') === rest) === key, 'the same word'); }
  else if (id === 'G2-983' && k === 'ordre') F(rest.split(' · ').sort().join() === key.split(' ').sort().join(), 'other words');
  else if (id === 'G3-661' && (k === 'sujet') && !new RegExp(`(^|, )${esc(key)} \\p{L}`, 'iu').test(rest)) F(false, 'the subject does not stand before its verb');
  else if (id === 'G3-661' && (k === 'sujet')) F(new RegExp(`(^| )${esc(key)}(?!\\p{L})`, 'iu').test(rest.replace(/ /g, ' ')), 'not in the sentence');
  else if (id === 'G3-661' && k === 'pronom') { const p = /^(ils|elles)$/.test(key), v = words(rest); F(p === v.some((x) => /[^m]ent$/.test(x) && !/^(vent|souvent|lentement)$/.test(x)) || !p, 'one or several'); }
  else if ((id === 'G2-053' || id === 'G2-061') && /^(dictée|poli)$/.test(k) && /(^|[^\p{L}])(je suis|j’étais|tu es) (\p{L}+ )*\p{L}+(é|i|u|ent|and|ard)(?!\p{L})/iu.test(key)) F(false, 'a girl writes it in another way');
  else if (id === 'G2-726' && k === 'corrige') key.split(', ').forEach((n) => F(rest.toLowerCase().includes(n.toLowerCase()) && !new RegExp(`(^|[ ’])${esc(n)}(?!\\p{L})`, 'u').test(rest.slice(1)), `${n} has its capital already`));
  else if (id === 'G2-670' && k === 'ligne') F(Number(key) >= 1 && Number(key) <= 9, 'the line');
  else if (k === 'compte' && id === 'G2-674') { const v = root.find('[data-c3-verse]').length; if (rest === 'vers') F(Number(key) === v || v === 0, `${v} verses`); }
}
const plain0 = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const SAYS_S = new Set(['façade', 'garçon', 'leçon', 'reçu', 'balançoire', 'glaçon', 'français', 'déçu', 'maçon', 'hameçon']);
/** every word of the child's pages, read once by the author as a CE1 teacher; a new word stops the gate until it is read too */
const LEXF = path.join(WG, 'data', 'literacy', 'fr-lit-2-lexique.json'), WRITE_LEX = args.includes('--lexicon') && !args.some((x) => x.startsWith('--only')), LEX = new Set(WRITE_LEX || !fs.existsSync(LEXF) ? [] : J(LEXF));
const OWN = new Set('clown œufs aujourd’hui gens cerf eu et est accent accents pied pieds album scène ascenseur aiguille coccinelle ingrédients dring buuut vroum splash monsieur jeanne prudent patient patients prudents cliente clientes patiente patientes sem dem chem im conten sing ce2 1re 2e 3e vécurent envolèrent redescendit faisait étions les des mes tes ses ces'.split(' '));
const readable = (k) => { const w = k.toLowerCase().replace(/’$/, ''); if (OWN.has(k.toLowerCase()) || OWN.has(w) || /^[\d+·=→/]+$/.test(k) || /(ent|aient)j?$/.test(w)) return true; let r = {}; try { r = RG.read(k); } catch (e) { r = {}; } return !!(r.parse || /mot-outil/.test(r.refuse || '')); };
/** pages where the child writes freely: the teacher page says what to look for */
const OPEN = new Set(['G2-058|3', 'G2-657|3', 'G2-662|3', 'G2-978|3', 'G2-711|2', 'G2-711|3', 'G2-666|3', 'G2-674|3', 'G1-967|3', 'G2-930|3', 'G2-876|3', 'G2-920|2', 'G2-728|3', 'G2-740|3', 'G2-741|3', 'G2-673|3', 'G2-735|3', 'G2-736|3']);
const FORBID = /(^|[^a-zàâéèêëîïôùûçœ])(chattes?|pipes?|tranquilles?|ananas)(?![a-zàâéèêëîïôùûçœ])/i;
const TYPO = [[/[^\u00a0\u202f\s?!«(…][?!]/, 'no space before ? or !'], [/[^\s?!«(…][ ][?!;:]/, 'a space that can break before ? ! ; :'], [/['"]/, 'a straight quote'], [/« \S|\S »/, 'a space that can break inside « »'], [/\.\.\./, 'three full stops']];

function checkPage(id, lv, unit, v, html, extra, T, rows) {
  const where = `${id}${unit ? '~' + unit : ''} L${lv} v${v}`, $ = cheerio.load(html, null, false), root = $('[data-dk]').first();
  ok(root.length === 1, `${where}: no page root`); ok(!$('[data-s1-slot]').length, `${where}: an open picture slot`);
  const all = norm($.root().text() + ' ' + $('[data-c3-opt]').map((i, e) => $(e).attr('data-c3-opt')).get().join(' ')); ok(!FORBID.test(all), `${where}: forbidden word ${(FORBID.exec(all) || [])[0]}`);
  ok(!/undefined|NaN|\[object|\{[A-Z]+\}|\*\*/.test(all), `${where}: broken text`);
  const T1 = (s, w) => { const m = TYPO.find(([re]) => re.test(s)); ok(!m, `${where}: ${m && m[1]}${w}: ${m && (m[0].exec(s) || { index: 0 }) && s.slice(Math.max(0, m[0].exec(s).index - 14), m[0].exec(s).index + 16)}`); };
  $('.fr-t, .fr-p').each((i, e) => { if ($(e).find('.fr-t, .fr-p').length) return; const s = $(e).text().replace(/[\u00ad\u2060]/g, '').replace(/\n/g, ' '); if (s.trim()) T1(s, ''); });
  $('[data-fr-read],[data-fr-whole]').each((i, e) => { const c = $(e).clone(); c.find('[data-fr-read]').remove(); c.find('br').replaceWith(' '); const s = (c.attr('data-fr-whole') || c.text()).replace(/[\u00a0\u202f]/g, ' ').replace(/[\u00ad\u2060]/g, ''); for (const k of RG.tokens(s)) ok(readable(k) || /\d/.test(k), `${where}: « ${k} » is not a word the CE1 child reads`); for (const w of s.match(/[\p{L}]+(?:-[\p{L}]+)*/gu) || []) { const l = w.toLowerCase(); if (WRITE_LEX) LEX.add(l); else ok(LEX.has(l), `${where}: « ${l} » is not in the word list of the batch (read it, then --lexicon)`); } });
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
    keyCheck(where, id, calc, key, o, $it, $, root);
  });
  const x = norm(cheerio.load((extra || []).map((p) => p.bodyHtml).join(' '), null, false).root().text()); ok(x.length > 80, `${where}: no teacher page`); if (items.length) ok(/Corrigé/.test(x), `${where}: teacher page without the key`);
  ok(!/undefined|NaN|\[object|\{[A-Z]+\}|\*\*/.test(x), `${where}: broken text on the teacher page`); ok(!FORBID.test(x), `${where}: forbidden word on the teacher page`);
  // the letter of the row that the key names on the teacher's page = the letter printed in front of that row on the child's page
  const marks = [], isMark = (e) => $(e).is('span.fr-t') && /width:14px/.test($(e).attr('style') || '') && /^[a-l]$/.test(norm($(e).text())); let last = null, head = '';
  $('*').each((i, e) => { if (isMark(e)) last = norm($(e).text()); if ($(e).is('[data-c3-item]')) { const l = $(e).attr('data-c3-item'), q = l.replace(/[a-z]+$/, ''), inner = $(e).find('span.fr-t').filter((j, m) => isMark(m)).map((j, m) => norm($(m).text())).get(); if (q !== head) { head = q; } marks.push([l, inner.length > 1 ? inner.join('+') : inner[0] || last]); } });
  const rowOf = new Map(marks); for (const [l, k, r] of rows || []) if (r) ok(rowOf.get(l) === r, `${where}: the key « ${String(k).slice(0, 40)} » carries the letter ${r}, the page prints ${rowOf.get(l)}`);
  // the key text on the teacher's page itself
  if (id === 'G2-057' && lv === 3) ok(x.includes(`« J’écris ${unit === 'feminin' ? 'e' : 's'} parce`), `${where}: the advice names the mark of another agreement`);
  if (id === 'G2-059' && lv === 3) { const w = /^futur/.test(unit) ? '-ront' : /^passe/.test(unit) ? 'ont' : '-aient'; ok(x.includes(`« J’écris ${w} parce`) || x.includes(`J’écris ${w} parce`), `${where}: the advice names the ending of another tense`); const kd = $('[data-fr-calc^="intrus:"]'), lt = marks.find((m) => m[0] === kd.attr('data-c3-item')); ok(kd.length === 1 && x.includes(`${lt[1]}) ${norm(kd.attr('data-c3-key'))}`), `${where}: the teacher page names another row for the odd sentence`); }
  if (id === 'G2-740' || id === 'G2-741') for (const e of $('.fr-t, .fr-p, [data-fr-whole]').get()) { const s = norm($(e).attr('data-fr-whole') || $(e).text()); if (/^([a-h] )?(…|_+)?\s?(Couper|Éplucher|Faire (cuire|…)|.*(les pommes propres|épluchés en|épluchées en|au four|salées en deux))/.test(s) && s.length > 24 && s.length < 110) ok(/adulte/.test(s), `${where}: a dangerous step without an adult: ${s}`); }
  return { keys, pos, heads: $('.fr-head, [data-fr-head]').map((i, e) => norm($(e).text())).get(), fams: [...new Set(keys.map((q) => q.split(':')[0].split('=')[0]))] };
}
const build = (id, lv, unit, v) => { const t = types[id] || loadType(id); return t.build({ theme: null, difficulty: lv, locale: 'fr', unit }, { rng: makeRng(instanceSeed({ typeId: id, theme: null, difficulty: lv, seedEpoch: 1, variant: v, unit })), variant: v, seedVariant: v }); };
const unitsOf = (id) => (types[id].unitAxis && types[id].unitAxis.applicable ? types[id].unitAxis.units('fr') : [null]);
/** options that are a closed list, always printed in the same order (never the place, always the meaning is asked) */
const FIXED = /^$/;
/** two or three labels that are the same in every item (« c’est écrit », « à deviner »): their length says nothing */
function tells(T) {
  for (const [f, p] of Object.entries(T.pos)) { const s = p.reduce((a, b) => a + b, 0); if (s < 200 || FIXED.test(f)) continue; const m = Math.max(...p) / s, z = Math.min(...p) / s; ok(m < 1.6 / p.length && z > 0.4 / p.length, `tell: the right option of ${f} stands at ${p.map((x) => Math.round(100 * x / s) + ' %').join(' / ')}`); }
  for (const [f, [a, b]] of Object.entries(T.len)) if (b >= 200 && !(T.sets && T.sets[f] && T.sets[f].size === 1)) ok(a / b <= 0.62, `tell: in ${f} the right option is the only longest in ${Math.round(100 * a / b)} %`);
}
/** copies 1 and 2 of a level: no list of four or more questions with its right options at the same places */
const sameOrder = (a, b) => Object.keys(a.pos).filter((f) => a.pos[f].length >= 4 && b.pos[f] && a.pos[f].join() === b.pos[f].join());

(async () => {
  registry(); const nd = describe(); console.log(`registry: ${IDS.length} types, ${nd} descriptions, ${fails} faults`);
  const T = { pos: {}, len: {}, sets: {} }; let built = 0;
  for (const id of IDS) { if (!types[id]) continue; const us = unitsOf(id), S = Math.max(12, Math.ceil(SEEDS / us.length));
    for (const u of us) { const face = {}; for (const lv of [1, 2, 3]) { const copies = new Set(), first = []; for (let v = 1; v <= S; v++) { let r; try { r = build(id, lv, u, v); } catch (e) { ok(false, `${id}~${u} L${lv} v${v}: ${e.message}`); continue; } built++; const c = checkPage(id, lv, u, v, r.bodyHtml, r.extraPages, T, r.meta.keys); if (v <= 5) copies.add(norm(cheerio.load(r.bodyHtml).root().text()) + c.keys.join('')); if (v <= 2) first.push(c); if (v === 1) face[lv] = norm(cheerio.load(r.bodyHtml).root().text()); }
      ok(copies.size === 5, `${id}${u ? '~' + u : ''} L${lv}: only ${copies.size} of five copies differ`); if (first.length === 2) { const q = sameOrder(first[0], first[1]); ok(!q.length, `${id}${u ? '~' + u : ''} L${lv}: copies 1 and 2 have the right options at the same places (${q})`); ok(OPEN.has(`${id}|${lv}`) || first[0].keys.join() !== first[1].keys.join(), `${id} L${lv}: copies 1 and 2 have the same key`); } }
      ok(new Set(Object.values(face)).size === 3, `${id}: two levels alike`); } }
  if (WRITE_LEX) { fs.writeFileSync(LEXF, JSON.stringify([...LEX].sort((a, b) => a.localeCompare(b, 'fr'))).replace(/((?:"[^"]*",){20})/g, '$1\n') + '\n'); console.log(`word list written: ${LEX.size} words`); }
  tells(T); console.log(`pages: ${built} built, ${pass} checks, ${fails} faults`);

  let poisons = 0, killed = 0, controls = 0, clean = 0;
  const judge = (name, fn, re) => { sink = []; fn(); const got = sink; sink = null; if (re === null) { controls++; if (!got.length) clean++; else { fails++; console.log(`FAIL control ${name}: ${got[0]}`); } } else { poisons++; if (got.some((m) => re.test(m))) killed++; else { fails++; console.log(`FAIL poison not killed: ${name}${got.length ? ' (' + got[0] + ')' : ''}`); } } };
  const poisoned = (id, lv, u, mut) => { const r = build(id, lv, u, 1), $ = cheerio.load(r.bodyHtml, null, false); let ex = r.extraPages; if (mut) { const x = mut($, r); if (x) ex = x; } checkPage(id, lv, u, 1, $.html(), ex, null, r.meta.keys); };
  if (!NO_POISON && !ONLY.length) {
    for (const id of IDS) for (const lv of [1, 2, 3]) judge(`${id} L${lv}`, () => poisoned(id, lv, unitsOf(id)[0]), null);
    const P = (n, id, lv, u, mut, re) => judge(n, () => poisoned(id, lv, u, mut), re);
    const wrongKey = (sel, f) => ($) => { const e = $(`[data-fr-calc^="${sel}"]`).first(), n = f(e.attr('data-c3-key'), e); e.attr('data-c3-key', n); e.find('[data-c3-opt]').each((i, o) => { $(o).attr('data-c3-right', $(o).attr('data-c3-opt') === n ? '1' : '0'); }); };
    const calcTo = (sel, a, b) => ($) => { const e = $(`[data-fr-calc^="${sel}"]`).first(); e.attr('data-fr-calc', e.attr('data-fr-calc').replace(a, b)); };
    const oneOpt = ($) => $('[data-c3-item]').filter((i, e) => $(e).find('[data-c3-opt]').length > 2 && $(e).find('[data-c3-right="1"]').length === 1 && !/^[01]+$/.test($(e).attr('data-c3-key'))).first();
    P('two right options', 'G2-052', 1, null, ($) => { $('[data-c3-right="0"]').first().attr('data-c3-right', '1'); }, /right options|right \(/);
    P('no right option', 'G2-052', 1, null, ($) => { $('[data-c3-right="1"]').first().attr('data-c3-right', '0'); }, /0 right options|right \(/);
    P('an option twice', 'G2-712', 1, null, ($) => { const w = oneOpt($).find('[data-c3-right="0"]'); w.eq(1).attr('data-c3-opt', w.eq(0).attr('data-c3-opt')); }, /option twice/);
    P('an unknown word', 'G2-711', 1, null, ($) => { $('[data-fr-read]').first().text('schtrzig'); }, /not in the word list/);
    P('a forbidden word', 'G2-711', 1, null, ($) => { $('[data-dk]').append('<span>la chatte</span>'); }, /forbidden/);
    P('an open slot', 'G2-711', 1, null, ($) => { $('[data-dk]').append('<div data-s1-slot="x"></div>'); }, /slot/);
    P('a straight apostrophe', 'G2-711', 1, null, ($) => { $('[data-dk]').append("<span class=\"fr-t\">l'ours</span>"); }, /straight/);
    P('a breaking space before ?', 'G2-711', 1, null, ($) => { $('[data-dk]').append('<span class="fr-t">Qui ?</span>'); }, /can break before/);
    P('no space before !', 'G2-711', 1, null, ($) => { $('[data-dk]').append('<span class="fr-t">Oui!</span>'); }, /no space before/);
    P('broken text', 'G2-711', 1, null, ($) => { $('[data-dk]').append('<span>undefined</span>'); }, /broken text/);
    P('no teacher page', 'G2-711', 1, null, () => [{ bodyHtml: '' }], /no teacher page/);
    P('a teacher page without key', 'G2-711', 1, null, () => [{ bodyHtml: 'x'.repeat(100) }], /without the key/);
    P('a wrong verb form', 'G2-059', 2, 'futur-verbes-en-er', calcTo('conjugue:je', 'je|', 'nous|'), /nous \+/); P('a wrong tense', 'G2-059', 1, 'imparfait-etre-avoir', calcTo('conjugue:', '|imparfait', '|futur'), / \+ (être|avoir): /);
    P('a wrong stem', 'G2-055', 1, null, wrongKey('radical:', (k) => k + 'e'), /the stem/); P('a wrong ending', 'G2-055', 2, null, calcTo('terminaison:', /:.*$/, ':vous'), /the ending/);
    P('one for several', 'G2-056', 1, null, wrongKey('nombre:', (k) => (/plusieurs/.test(k) ? 'un seul' : 'plusieurs')), /one or several/);
    P('a wrong number', 'G2-057', 1, 'pluriel', wrongKey('nombre:', (k) => (k === 'pluriel' ? 'singulier' : 'pluriel')), /the number/);
    P('ç before e', 'G2-052', 1, null, ($) => { const e = $('[data-fr-calc^="lettre:"]').first(); e.attr('data-fr-calc', 'lettre:_erise'); e.attr('data-c3-key', 'ç'); }, /before « e »/); P('g before a for the soft sound', 'G2-052', 2, null, ($) => { const e = $('[data-fr-calc^="lettre:"]').first(); e.attr('data-fr-calc', 'lettre:_itare'); e.attr('data-c3-key', 'ge'); }, /before « i »/);
    P('a negation not underlined', 'G2-054', 1, null, wrongKey('négation:', (k) => k.replace('1', '0')), /two words of the negation/); P('a wrong quel', 'G2-054', 1, null, ($) => { const e = $('[data-fr-calc^="quel:"]').first(); e.attr('data-fr-calc', 'quel:___ jolie voiture !'); e.attr('data-c3-key', 'Quel'); }, /the gender/);
    P('a question called an order', 'G2-062', 2, null, ($) => { const e = $('[data-fr-calc^="type:"]').first(); e.attr('data-fr-calc', `type:Tu viens ?`); e.attr('data-c3-key', 'impérative'); }, /question or not/);
    P('a wrong silent letter', 'G2-643', 1, null, wrongKey('muette:', () => 'k'), /last letter/); P('a wrong gender', 'G2-639', 1, null, ($) => { const e = $('[data-fr-calc^="déterminant1:"]').first(); e.attr('data-fr-calc', 'déterminant1:' + (/^(un|le)$/.test(e.attr('data-c3-key')) ? 'pomme' : 'chapeau')); }, / is [mf]/);
    P('a wrong place in the dictionary', 'G3-772', 2, null, wrongKey('ordre:', (k) => String(Number(k) % 4 + 1)), /order of the dictionary/); P('a wrong next letter', 'G3-772', 1, null, calcTo('après:', /:.*$/, ':z'), /next letter/);
    P('a wrong time', 'G3-261', 1, null, calcTo('temps:', /:.*$/, ':Le chat dort.'), /time of the verb|^$/); P('a subject that is not there', 'G3-661', 1, null, calcTo('sujet:', /:.*$/, ':Papa chante.'), /not in the sentence|before its verb/);
    P('a wrong row letter', 'G2-920', 3, null, ($, r) => { r.meta.keys[0][2] = 'h'; }, /carries the letter/); P('the letter of the last row', 'G2-059', 3, 'futur-etre-avoir', ($, r) => { const k = r.meta.keys.find((q) => q[2] && /^3/.test(q[0])); k[2] = k[2] === 'd' ? 'a' : 'd'; }, /carries the letter/);
    P('the odd sentence on another row of the teacher page', 'G2-059', 3, 'futur-verbes-en-er', ($, r) => r.extraPages.map((p) => ({ ...p, bodyHtml: p.bodyHtml.replace(/Exercice 3 : [a-d]\)/, 'Exercice 3 : z)') })), /names another row/); P('the advice of another agreement', 'G2-057', 3, 'feminin', ($, r) => r.extraPages.map((p) => ({ ...p, bodyHtml: p.bodyHtml.replace(/J’écris(.)e parce/, 'J’écris$1s parce') })), /mark of another agreement/); P('the advice of another tense', 'G2-059', 3, 'futur-verbes-en-er', ($, r) => r.extraPages.map((p) => ({ ...p, bodyHtml: p.bodyHtml.replace('-ront', '-aient') })), /another tense/);
    P('an odd sentence that is not odd', 'G2-059', 3, 'imparfait-verbes-en-er', calcTo('intrus:', 'imparfait', 'futur'), /that is not futur/);
    P('a subject after its verb', 'G3-661', 2, null, ($) => { const e = $('[data-fr-calc^="sujet:"]').first(); e.attr('data-fr-calc', 'sujet:Sous le lit dort un gros chien.'); e.attr('data-c3-key', 'un gros chien'); }, /before its verb/);
    P('a letter that does not decide', 'G3-772', 3, null, calcTo('ordre:', /:.*:/, ':montagne,mordre,mouche,moulin:'), /does not decide/); P('guide words with two first letters', 'G3-772', 2, null, calcTo('repères:', /:.*$/, ':ami|zoo'), /first letter gives/); P('an order with its s', 'G2-062', 3, null, wrongKey('question et ordre:', (k) => k.replace(/ \p{L}+( [^?]*)$/u, ' Ranges$1')), /without its/);
    P('an odd one out that is a verb too', 'G2-055', 2, null, ($) => { const e = $('[data-fr-calc^="intrus:"]').first(); e.attr('data-fr-calc', 'intrus:marcher+clocher+aider'); e.attr('data-c3-key', 'clocher'); }, /looks like a verb/); P('a word a girl spells differently', 'G2-053', 3, 'mots', ($) => { $('[data-fr-calc^="dictée:"]').attr('data-c3-key', 'Je suis presque arrivé.'); }, /a girl writes/);
    P('a knife without an adult', 'G2-740', 1, null, ($) => { $('[data-dk]').append('<span class="fr-t">Couper les citrons propres en deux.</span>'); }, /without an adult/);
    P('an item twice', 'G2-054', 1, null, ($) => { const e = $('[data-fr-calc^="quel:"]').first(), c = e.parent(); c.after($.html(c)); }, /same item twice/);
    judge('a short description', () => descOk('x', 'Fiche.'), /a description of/); judge('tell of place', () => tells({ pos: { x: [900, 50, 50] }, len: {} }), /tell/); judge('tell of length', () => tells({ pos: {}, len: { x: [800, 1000] } }), /only longest/); judge('no tell', () => tells({ pos: { x: [340, 330, 330] }, len: { x: [300, 1000] } }), null);
    judge('the same order in two copies', () => ok(!sameOrder({ pos: { a: [0, 1, 2, 0] } }, { pos: { a: [0, 1, 2, 0] } }).length, 'same places'), /same places/); judge('two orders', () => ok(!sameOrder({ pos: { a: [0, 1, 2, 0] } }, { pos: { a: [1, 1, 2, 0] } }).length, 'same places'), null);
  }

  if (!NO_RENDER) {
    const puppeteer = require(require.resolve('puppeteer', { paths: [WG] })), { renderInstance } = require(path.join(WG, 'render', 'render-instance.js')), { runLints } = require(path.join(WG, 'qa', 'lints.js'));
    const OUTD = path.join(require('os').tmpdir(), 'verify-fr-lit-2'); fs.mkdirSync(OUTD, { recursive: true });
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
        const id = 'G2-712'; await shot(id, 1, null, 1); const b0 = await pg.evaluate(() => document.querySelector('main.ws-body').innerHTML);
        const vfy = async () => [].concat(await types[id].verify(pg), await runLints(pg, { gradeBand: 'G2' }), await clipped()).map((x) => (typeof x === 'string' ? x : JSON.stringify(x)));
        const c0 = await vfy(); controls++; if (!c0.length) clean++; else { fails++; console.log('FAIL control of the rendered page: ' + c0[0]); }
        const PR = async (name, fn, re) => { await pg.evaluate((h) => { document.querySelector('main.ws-body').innerHTML = h; }, b0); await pg.evaluate(fn); const got = await vfy(); poisons++; if (got.some((x) => re.test(x))) killed++; else { fails++; console.log(`FAIL poison not killed: ${name} (${got[0] || 'nothing'})`); } };
        await PR('stack too tall', () => { const d = document.createElement('div'); d.setAttribute('data-dk-box', ''); d.style.cssText = 'height:260px;width:100px;flex:none;background:#F5E9D2'; document.querySelector('[data-dk]').appendChild(d); }, /stack|below|body/);
        await PR('stack too short', () => { const r = document.querySelector('[data-dk]'); r.style.minHeight = '0'; [...r.children].filter((c) => c.tagName !== 'STYLE').slice(1).forEach((c) => c.remove()); }, /stack/);
        await PR('a text out of its card', () => { const c = document.querySelector('.l2-card .fr-t'); c.textContent = 'un texte beaucoup trop long pour tenir dans cette petite carte de la page de CE1, vraiment beaucoup trop long pour elle et pour toutes les autres'; }, /out of|cut off|overflow|clip/);
        await PR('a colour outside the palette', () => { document.querySelector('[data-dk] .fr-t').insertAdjacentHTML('beforeend', '<svg width="6" height="6" viewBox="0 0 6 6"><rect width="6" height="6" fill="#12AB56"/></svg>'); }, /palette|colou?r/);
      }
    } finally { try { await browser.close(); } catch (e) { /* closed */ } }
  }
  if (!NO_POISON && !ONLY.length) console.log(`poisons: ${killed}/${poisons} killed; controls: ${clean}/${controls} clean`);
  for (const [k, n] of seenMsg) if (n > 1 && seenMsg.size < 30) console.log(`  x${n} ${k.slice(0, 110)}`);
  console.log(fails ? `verify-fr-lit-2: ${fails} fault(s)` : 'verify-fr-lit-2: all checks pass'); process.exit(fails ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
