#!/usr/bin/env node
/**
 * verify-fr-lit-1.js — the gate of Batch fr-lit-1 (Daily Teaching System, French CP literacy, 2026-12-21): the 14 types
 * G1-051 … G1-064 and the French pages of 23 existing types (types/_shared/native/fr.lit-1.js).
 *
 *   1 registry   every type loads with its French page, exercise type in the taxonomy, title <= 70 and unique in French, three
 *                level instructions, description 120-170, its teaching point, every sound lesson of the list has its unit
 *   2 sounds     no lesson teaches a correspondance before the étape of the French readers (scripts/readers/scope.fr.js);
 *                every parse of the lexicon spells its word and is the parse of the readers (scripts/readers/gate.fr.js)
 *   3 pages      every copy (--seeds, 400 a level): every word the child reads alone is readable in the week of the page; one
 *                right option, no option twice, the key = the value the gate computes itself (sounds, letters, genders, plurals,
 *                être and avoir, c g s, order, words of a sentence); b and d apart until « b ou d ? »; no word of the
 *                forbidden list; no open picture slot; a teacher page with the key; five copies that differ
 *   4 tells      the place of the right option over all copies, the right option the only longest one
 *   5 render     levels 1-3 x copies 1-2 (every unit) through the print pipeline: lints, the type's verify, text cut off
 *   6 poisons    every check fed a broken page must fail; a clean page must pass
 *
 *   node scripts/worksheet-gen/qa/verify-fr-lit-1.js [--seeds=400] [--only=G1-051,…] [--no-render] [--render-ids=G1-739,…] [--no-poison]
 */
'use strict';
const fs = require('fs'), path = require('path');
const WG = path.join(__dirname, '..'), REPO = path.join(WG, '..', '..');
const cheerio = require(require.resolve('cheerio', { paths: [WG, REPO] }));
const { makeRng, instanceSeed } = require(path.join(WG, 'lib', 'rng.js'));
const { loadType } = require(path.join(WG, 'lib', 'load-types.js'));
const { resolveStrings, withLevelInstruction } = require(path.join(WG, 'i18n', 'strings.js'));
const RG = require(path.join(REPO, 'scripts', 'readers', 'gate.fr.js')), RS = require(path.join(REPO, 'scripts', 'readers', 'scope.fr.js'));
const SC = require(path.join(WG, 'data', 'literacy', 'fr-lit-1-scope.js'));
const SON = require(path.join(WG, 'data', 'literacy', 'fr-lit-1-son.js'));
const I = require(path.join(WG, 'data', 'literacy', 'fr-lit-1-imagier.js'));
const LEX = require(path.join(WG, 'data', 'literacy', 'fr-lit-1-lexique.json'));
const args = process.argv.slice(2);
const opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const SEEDS = Number(opt('seeds', '400')), ONLY = (opt('only', '') || '').split(',').filter(Boolean);
const NO_RENDER = args.includes('--no-render'), NO_POISON = args.includes('--no-poison'), RENDER_IDS = opt('render-ids', '').split(',').filter(Boolean);

/* ------------------------------------------------ the batch: id -> [mode, exercise type, point, the sound lesson reached] */
const REG = {
  'G1-051': ['fiche', 'letter-of-the-week', '1:letter-sound-intro', 0], 'G1-052': ['lire', 'syllable-reading', '1:letter-sound-intro', 0],
  'G1-053': ['dictee', 'write-the-word', '1:dictation', 32], 'G1-054': ['copie', 'cursive-writing', '1:copy-words-and-sentences', 13], 'G1-055': ['ponct', 'capitals-punctuation', '1:read-with-punctuation', 19],
  'G1-056': ['lettres', 'spelling-rules', '1:letters-that-change-sound', 26], 'G1-057': ['accord', 'singular-plural', '1:agreement-chain', 19], 'G1-058': ['muette', 'spelling-rules', '1:silent-final-letters', 19],
  'G1-059': ['accents', 'spelling-rules', '1:accents', 26], 'G1-060': ['tuvous', 'feelings', '1:tu-or-vous', 26], 'G1-061': ['verbe', 'verb-forms', '1:who-does-the-action', 32], 'G1-062': ['etre', 'verb-forms', '1:to-be-and-to-have', 32],
  'G1-063': ['negative', 'sentence-building', '1:negative-sentences', 32], 'G1-064': ['facon', 'word-building', '1:write-in-the-style-of', 32],
  'G1-679': ['', '', '', 0], 'G1-685': ['', '', '', 0], 'G1-687': ['', '', '', 0], 'G1-730': ['', '', '', 13], 'G2-638': ['', '', '', 19], 'G1-734': ['', '', '', 26], 'G1-887': ['', '', '', 26], 'G1-739': ['', '', '', 26],
  'G1-747': ['', '', '', 26], 'G1-886': ['', '', '', 26], 'G2-651': ['', '', '', 26], 'G2-652': ['', '', '', 26], 'G1-786': ['', '', '', 32], 'G1-708': ['', '', '', 32], 'G1-740': ['', '', '', 32], 'G1-741': ['', '', '', 32],
  'G1-750': ['', '', '', 32], 'G1-742': ['', '', '', 32], 'G1-692': ['', '', '', 32], 'G1-737': ['', '', '', 32], 'G2-731': ['', '', '', 32], 'G2-663': ['', '', '', 32], 'G2-665': ['', '', '', 32],
};
const NEW = Object.keys(REG).filter((k) => REG[k][0]);
const IDS = Object.keys(REG).filter((k) => !ONLY.length || ONLY.includes(k));
let fails = 0, pass = 0; const seenMsg = new Map(); let sink = null;
const ok = (c, msg) => { if (c) { pass++; return true; } if (sink) { sink.push(msg); return false; } fails++; const k = msg.replace(/ v\d+/, ''); const n = (seenMsg.get(k) || 0) + 1; seenMsg.set(k, n); if (n === 1 && seenMsg.size <= 60) console.log('FAIL ' + msg); return false; };
const norm = (s) => String(s || '').replace(/[\u00ad\u2060]/g, '').replace(/\s+/g, ' ').trim();

/* ------------------------------------------------ 1. registry */
const types = {}; for (const id of IDS) { try { types[id] = loadType(id); } catch (e) { ok(false, `${id} does not load: ${e.message}`); } }
const G = path.join(REPO, 'frontend', 'content', 'teaching-graph');
const J = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
const STR = J(path.join(WG, 'i18n', 'strings.fr.json')), ADD = J(path.join(G, 'type-additions.json')).types, PTS = new Set(J(path.join(G, 'extra-points.json')).points.map((p) => p.tp));
const TAX = fs.readFileSync(path.join(REPO, 'frontend', 'config', 'topics-taxonomy.json'), 'utf8');
const LIST = J(path.join(REPO, 'frontend', 'content', 'units', 'lists', 'fr-literacy-1.json'));
function registry() {
  const titles = new Map(); for (const [id, s] of Object.entries(STR)) { const t = norm(s.title); if (!titles.has(t)) titles.set(t, []); titles.get(t).push(id); }
  for (const id of IDS) {
    const t = types[id]; if (!t) continue; const s = STR[id];
    ok(!!s, `${id}: no French strings`); if (!s) continue;
    ok(s.title.length <= 70 && titles.get(norm(s.title)).length === 1, `${id}: title too long or used twice: ${s.title}`);
    ok(TAX.includes(`"${t.exerciseType}"`), `${id}: exercise type ${t.exerciseType} not in the taxonomy`);
    const lv = [1, 2, 3].map((l) => withLevelInstruction(resolveStrings(id, 'fr', t), id, l, 'fr').instruction);
    ok(new Set(lv).size === 3 && lv.every((x) => x && x.length < 110), `${id}: the three level instructions: ${lv.join(' / ')}`);
    const sk = (t.skillSentence || {}).fr; ok(sk && sk.full.length >= 120 && sk.full.length <= 170 && sk.short, `${id}: description of ${sk ? sk.full.length : 0} characters`);
    if (REG[id][0]) { const [, ex, tp] = REG[id]; ok(t.exerciseType === ex && String(t.onlyLocales) === 'fr', `${id}: exercise type or languages`); ok(ADD[id] === tp && PTS.has(tp), `${id}: teaching point ${ADD[id]}`); }
  }
  const units = types['G1-051'] ? types['G1-051'].unitAxis.units('fr') : []; const want = new Set(LIST.units.flatMap((u) => u.points).filter((p) => /^fr-literacy-1[67]$/.test(p.needs || '')).map((p) => p.unit).filter(Boolean));
  if (types['G1-051']) ok(units.length === 33 && want.size >= 31, `the sound lessons: ${units.length} units, ${want.size} in the list`);
}

/* ------------------------------------------------ 2. sounds and lexicon */
const stageOf = new Map(); for (const s of RS.stages) for (const g of s.gpc) if (!stageOf.has(g)) stageOf.set(g, s.n);
function soundOrder(lessons = SC.LESSONS) {
  lessons.forEach((l) => l.gpc.forEach((g) => { const st = stageOf.get(g); if (st) ok(l.stage >= st, `lesson ${l.id} (étape ${l.stage}) teaches ${g}, étape ${st} of the readers`); }));
  const at = (g) => (lessons.find((l) => l.gpc.includes(g)) || {}).n; ok(at('b:b') > at('d:d') + 1, 'b and d in lessons side by side');
  for (let i = 1; i < lessons.length; i++) ok(lessons[i].n > lessons[i - 1].n && lessons[i].stage >= lessons[i - 1].stage, `order of lesson ${lessons[i].id}`);
}
const OWNPARSE = new Set([...Object.keys(SON.PARSES), ...SON.ENT]);
function lexicon(lex = LEX) {
  for (const [w, p] of Object.entries(lex)) {
    const g = p.split(' '); ok(g.map((x) => x.split(':')[0]).join('') === w.replace(/’/g, '').toLowerCase(), `parse of ${w} does not spell it: ${p}`);
    if (OWNPARSE.has(w)) continue; const r = RG.read(w); if (r.parse) ok(r.parse === p, `${w}: ${p}, the readers read ${r.parse}`);
  }
}
/** the lesson from which a child reads the word: letters taught, or a word learned as a whole */
const EL = { 'l’': 'l:l', 'd’': 'd:d', 'j’': 'j:j', 'm’': 'm:m', 't’': 't:t', 's’': 's:s', 'n’': 'n:n', 'qu’': 'qu:k' };
function lessonOf(tok) { const k = tok.toLowerCase(); if (EL[k]) return SC.lessonOfCode.get(EL[k]); const h = SC.lessonOfHeart.get(k) || 99, p = LEX[k] || RG.read(k).parse; return Math.min(h, p ? SC.lessonOfParse(p) : 99); }
/** read as a whole or not a word of the page's text: « est-ce que » (its question form is taught as a block), signs, numbers */
const FREE = new Set(['ce']);

/* ------------------------------------------------ 3. what the gate works out itself */
const snds = (w) => I[w].g.split(' ').map((x) => x.split(':')[1]);
const CONJ = { être: { je: 'suis', tu: 'es', il: 'est', elle: 'est', on: 'est', nous: 'sommes', vous: 'êtes', ils: 'sont', elles: 'sont' }, avoir: { je: 'ai', j: 'ai', tu: 'as', il: 'a', elle: 'a', on: 'a', nous: 'avons', vous: 'avez', ils: 'ont', elles: 'ont' } };
const VOC = (() => { const box = { window: {}, module: { exports: {} } }; const src = fs.readFileSync(path.join(REPO, 'REFERENCE TRANSLATIONS', 'image-vocabulary.js'), 'utf8'); const name = /(?:const|var|let)\s+([A-Z_]+)\s*=\s*\{/.exec(src)[1]; return require('vm').runInNewContext(src + `\n;${name}`, box); })();
const GEN = (() => { const m = new Map(); for (const e of Object.values(VOC)) if (e && Array.isArray(e.fr) && /^[mf]$/.test(e.fr[2])) m.set(e.fr[0].toLowerCase(), e.fr[2]); return m; })();
ok(GEN.size > 500, 'the vocabulary gives no French genders');
const FEM = { petit: 'petite', grand: 'grande', joli: 'jolie' };
const base = (a) => Object.keys(FEM).find((k) => [k, FEM[k], k + 's', FEM[k] + 's'].includes(a));
const has = (w, s) => snds(w).some((x) => x === s || (s === 'oo' && x === 'o') || (s === 'è' && x === 'èy') || (s === 'oi' && x === 'oiy') || (s === 'u' && x === 'uiy') || (s === 'yy' && /y/.test(x)) || (s === 'x' && x === 'ks'));
const wc = (s) => s.replace(/[.,;:!?«»…]/g, ' ').trim().split(/[\s]+/).filter(Boolean).reduce((n, w) => n + w.split(/[’'-]/).filter(Boolean).length, 0);
/** the syllables one hears: vowel sounds, less a glide (pi-ano, li-on, cui-sine); after a group like « bl » the i is a beat of its own */
const heardSyl = (g) => { const P = g.split(' ').map((x) => x.split(':')).filter((x) => x[1] !== '_').map((x) => (x[0] === 'w' ? ['w', 'w'] : x)); return P.filter(([, s], i) => (SC.VOWELS.includes(s) || s === 'iy') && !(/^(i|u|ou)$/.test(s) && P[i + 1] && (SC.VOWELS.includes(P[i + 1][1]) || P[i + 1][1] === 'iy') && !(s === 'i' && i > 1 && /^[lr]$/.test(P[i - 1][1]) && /^[bcdfgkptv]$/.test(P[i - 2][1])))).length; };
const SAYS = { ien: 'ien', oin: 'oin', in: 'in', on: 'on' };
const words = (s) => s.match(/[\p{L}]+/gu) || [];
/** the schools cut « nu-age », the dictionary « nua-ge »: never asked on a page (sounds: syllableOf) */
const TWOWAYS = new Set(['nuage']);
function imagier(bank = I) { for (const [w, x] of Object.entries(bank)) ok(TWOWAYS.has(w) || x.s.replace(/[-­]/g, '') === w.replace(/[-­]/g, '') && x.s.split('-').length === heardSyl(x.g), `syllables of ${w}: ${x.s}, heard ${heardSyl(x.g)}`); }
/** signs of the phonetic alphabet, never letters in brackets ([ch], [on], [é]) */
const IPA = /^[aeiouyøœəɛɔɑʃʒɲʁjwɥkgsztdbpfvlmn\u0303]+$/, NOIPA = new Set(['ou', 'on', 'an', 'in', 'un', 'oi', 'eu', 'ien', 'oin', 'gn', 'ail', 'eil', 'euil', 'ill']);
const FIRST = new RegExp(`(^|[^\\p{L}])(${[...SON.NAMES, 'Léo', 'Tom', 'Inès', 'Adam', 'Jade', 'Hugo', 'Rosa', 'Moka'].filter((x) => x !== 'Minou' && x !== 'Mimi').map((x) => x.toLowerCase()).join('|')})(?![\\p{L}])`, 'u');
function keyCheck(where, id, calc, key, opts, $item, $) {
  const [k, ...r] = calc.split(':'), a = r[0], rest = r.join(':');
  const bad = (m) => ok(false, `${where}: ${k} « ${rest} » key « ${key} »: ${m}`);
  if (k === 'souligne') { const by = rest[0] === '=' ? rest.slice(1) : null, t = words($item.text()).filter((w) => (by ? (LEX[w.toLowerCase()] || RG.read(w.toLowerCase()).parse || '').split(' ').some((g) => g.split(':')[1] === by) : rest.split('/').some((g) => w.toLowerCase().includes(g)))); ok(t.join(', ') === key, `${where}: to underline: ${t.join(', ')}; key ${key}`); return; }
  if (id === 'G1-051') {
    if (k === 'dit' && a) { const p = LEX[a] || RG.read(a).parse || '', q = p.split(' ').map((g) => g.split(':')[1]); const heard = (o) => q.includes(SAYS[o]) || (o === 'ien' && /i:i en:in/.test(p)); ok(heard(key) && opts.filter((o) => o !== key).every((o) => !heard(o) || (key === 'ien' && o === 'in')), `${where}: ${a} (${p}) is not said with ${key} alone`); }
    if (k === 'intrus') { const s = a; if (opts.length) { ok(!has(key, s), `${where}: the odd one out ${key} has [${s}]`); opts.filter((o) => o !== key).forEach((o) => ok(has(o, s), `${where}: ${o} has no [${s}] but is no odd one`)); } }
    else if (k === 'son') { const S = snds(a); if (!S.includes(key) && I[a]) { const g = SON.NAMES; void g; } if (opts.length) opts.filter((o) => o !== key).forEach((o) => { if (S.includes(o)) bad(`${o} is heard too`); }); }
    else if (k === 'syllabe') { const [w, s0] = r, ph = { x: ['ks'], oo: ['o'], yy: ['y', 'oiy', 'èy', 'uiy'] }[s0] || [s0], s = s0, syl = I[w].s.split('-'); const n = Number(/\d+/.exec(key)[0]); ok(n >= 1 && n <= syl.length, `${where}: ${w} has no syllable ${n}`); let at = 0; const own = []; syl.forEach((y, i) => { let L = ''; const from = I[w].g.split(' ').slice(at); let c = 0; for (const g of from) { if (L.length >= y.length) break; L += g.split(':')[0]; c++; if (ph.includes(g.split(':')[1])) { const nx = I[w].g.split(' ')[at + c], open = s0 === 'yy' && nx && !/:_$/.test(nx); own.push(open && L.length >= y.length ? i + 2 : i + 1); } } at += c; }); ok(own.length === 1 && own[0] === n, `${where}: [${s}] in ${w} is in syllable ${own.join(',')}, key ${n}`); }
    else if (k === 'debut') { ok(I[a] && a.startsWith(key) && opts.filter((x) => a.startsWith(x) && !(/o$/.test(x) && /^(u|n|m[bp]|i)/.test(a.slice(x.length)) && x !== key)).length === 1, `${where}: ${a} does not begin with ${key}, or with another option too`); const nx = I[a].g.split(' '); ok(!(SC.VOWELS.includes((nx[1] || ':').split(':')[1]) && SC.VOWELS.includes((nx[2] || ':').split(':')[1])), `${where}: ${a} begins with a glide`); }
    else if (k === 'voyelles') ok(I[a] && I[a].g.split(' ').filter((g) => SC.VOWELS.includes(g.split(':')[1])).map((g) => g.split(':')[0]).join(' ') === key, `${where}: vowels of ${a} are not ${key}`);
    else if (k === 'trou') ok(I[a] && a.includes(key) && r[1].split('/').filter((x) => x !== key).every((x) => !I[a.replace(key, x)]), `${where}: gap of ${a}, ${key} of ${r[1]}`);
    else if (k === 'lettres') { const g = a.toLowerCase(); $item.find('[data-c3-opt]').each((i, e) => { const t = String($(e).attr('data-c3-opt')).replace(' (cursive)', '').toLowerCase(); ok((t === g) === ($(e).attr('data-c3-right') === '1'), `${where}: letter ${t} beside ${g}`); }); }
  } else if (id === 'G1-053' && k === 'mots') ok(Number(key) === wc(rest), `${where}: « ${rest} » has ${wc(rest)} words, key ${key}`);
  else if ((id === 'G1-685' || id === 'G1-730') && k === 'mots') ok(Number(key) === wc(rest), `${where}: « ${rest} » has ${wc(rest)} words, key ${key}`);
  else if (id === 'G1-685' && k === 'lettres') ok(Number(key) === a.length, `${where}: ${a} has ${a.length} letters, key ${key}`);
  else if (id === 'G1-056' && k === 'bruit') { const w = a.toLowerCase(), l = { 'k': 'c', 's': /c/.test(w) && !/s/.test(w) ? 'c' : 's', 'g': 'g', 'j': 'g', 'z': 's' }[key]; const soft = /[eéèêiîy]/; let want = null;
    if (/^(k|s)$/.test(key) && l === 'c') { const n = w[w.indexOf('c') + 1] || ''; want = soft.test(n) ? 's' : 'k'; if (/ç/.test(w)) want = 's'; }
    else if (l === 'g') { const n = w[w.indexOf('g') + 1] || ''; want = soft.test(n) ? 'j' : 'g'; }
    else if (/s/.test(w)) { const i = w.search(/s/); want = w[i + 1] === 's' ? 's' : /[aeiouéèêy]/.test(w[i - 1] || '') && /[aeiouéèêy]/.test(w[i + 1] || '') ? 'z' : 's'; }
    if (/c/.test(w) && /s/.test(w) && key !== 'k') want = null; if (want) ok(want === key, `${where}: ${w} says ${want}, key ${key}`); }
  else if (id === 'G1-056' && k === 'mbp') { const n = a.split('_')[1] || ''; ok(/m$/.test(key) === /^[mbp]/.test(n), `${where}: ${a} with ${key}`); }
  else if (id === 'G1-057') { const g = GEN.get(a);
    if (k === 'genre') ok(g ? key === (g === 'f' ? 'une' : 'un') : true, `${where}: ${a} is ${g}, key ${key}`);
    if (k === 'accord') ok(g ? (key === FEM[base(key)]) === (g === 'f') : true, `${where}: ${a} is ${g}, key ${key}`);
    if (k === 'groupe') { const many = r[1] === '1', [d, adj, n] = key.split(' '); ok(d === (many ? 'les' : g === 'f' ? 'une' : 'un') && (adj.replace(/s$/, '') === (g === 'f' ? FEM[base(adj)] : base(adj))) && /s$/.test(adj) === many && n === a + (many ? 's' : ''), `${where}: ${key}`); } }
  else if (id === 'G1-058') { if (k === 'muette') ok(/^0+1$/.test(key) && key.length === a.length, `${where}: silent letter of ${a}: ${key}`); if (k === 'choix') ok(a.endsWith(key), `${where}: ${a} does not end in ${key}`); if (k === 'finale') ok(a.endsWith(key) && r[1].startsWith(a.slice(0, -1)) && r[1].includes(key), `${where}: ${r[1]} does not show ${key}`); }
  else if (id === 'G1-059') { const N = { é: 'aigu', è: 'grave', ê: 'circonflexe' }; if (k === 'nom') { const c = /[éèê]/.exec(a); ok(c && N[c[0]] === key && !new RegExp('[éèê]').test(a.replace(c[0], '')), `${where}: accent of ${a}: ${key}`); } if (k === 'accent') ok(a.includes(key), `${where}: ${a} has no ${key}`); }
  else if (id === 'G1-062' && (k === 'forme' || k === 'être' || k === 'avoir' || k === 'texte')) { let pr = a.toLowerCase().replace(/^non, /, '').replace(/, .*$/, '').replace(/’$/, ''); if (!CONJ.avoir[pr]) pr = / et moi$/.test(pr) ? 'nous' : /^(les|des|mes|tes|ses|nos|deux|trois) | et /.test(pr) ? 'ils' : /^(le|la|l’|un|une|mon|ma|ton|ta|son|sa|notre|papa|mamie|papi|maman)|^[a-zéèïëô]+$/.test(pr) ? 'il' : '?'; const forms = [CONJ.être[pr], CONJ.avoir[pr]]; ok(k === 'être' || k === 'avoir' ? CONJ[k][pr] === key : forms.includes(key), `${where}: ${a} + ${key}`); }
  else if (id === 'G1-055' && k === 'fin') { const q = /^(où|qui|quand|comment|pourquoi|combien|est-ce|as-tu|veux-tu|es-tu)/i.test(rest); if (q) ok(key === '?', `${where}: « ${rest} » takes ?`); }
  else if (id === 'G2-663' && k === 'alphabet') { const o = a.split(',').sort((x, y) => x.localeCompare(y, 'fr')); const n = norm($item.closest('.l2-card').find('.fr-t').first().text()); if (o.includes(n)) ok(String(o.indexOf(n) + 1) === key, `${where}: ${n} in ${o}`); }
}
const FORBID = /(^|[^a-zàâéèêëîïôùûçœ])(chattes?|pipes?|tranquilles?|ananas)(?![a-zàâéèêëîïôùûçœ])/i;
const BD_LATER = 18.5;
function checkPage(id, lv, unit, v, html, extra, T) {
  const where = `${id}${unit ? '~' + unit : ''} L${lv} v${v}`; const $ = cheerio.load(html, null, false);
  const root = $('[data-dk]').first(); ok(root.length && /^c3-frcp-/.test(root.attr('data-dk')), `${where}: no French page root`);
  const son = unit && SC.byId[unit], n = son ? son.n : unit === 'syllabes' ? 7 : REG[id][3]; unit = son ? unit : null;
  ok(!$('[data-s1-slot]').length, `${where}: an open picture slot`);
  const all = norm($.root().text() + ' ' + $('[data-c3-opt]').map((i, e) => $(e).attr('data-c3-opt')).get().join(' ')); ok(!FORBID.test(all), `${where}: forbidden word ${(FORBID.exec(all) || [])[0]}`);
  ok(!/undefined|NaN|\[object|\{[A-Z]+\}/.test(all), `${where}: broken text`);
  if (n) $('[data-fr-read]').each((i, e) => { const c = $(e).clone(); c.find('[data-fr-read]').remove(); const s = c.text().replace(/[\u00a0\u202f]/g, ' '); if ($(e).closest('[data-fr-glued]').length || (id === 'G1-730' && !/\s/.test(s.trim()) && s.length > 9)) return; for (const k of RG.tokens(s)) { if (/^[\d+·=]+$/.test(k) || FREE.has(k.toLowerCase())) continue; const l = lessonOf(k); ok(l <= n, `${where}: « ${k} » is readable from lesson ${l}, the page stands at ${n}`); } });
  const vis = $.root().clone(); vis.find('style').remove(); const face = norm(vis.text());
  ok(!/[[\]]/.test(face), `${where}: brackets on the child's page`); { const f1 = $.root().clone(); f1.find('[data-fr-calc]').filter((i, e) => /copie/.test($(e).attr('data-fr-calc'))).find('[data-c3-right="0"]').remove(); f1.find('[data-dk] *').append(' '); const m = FIRST.exec(id === 'G1-054' ? norm(f1.text()) : face); ok(!m || id === 'G1-742' || id === 'G1-730' || id === 'G1-055', `${where}: a first name without its capital: ${m && m[2]}`); }
  $('[data-dk-box], .dk-part, div').filter((i, e) => /^\d?\s*Repasse/.test(norm($(e).text())) && $(e).next().is('[data-fr-seyes]')).each((i, e) => ok($(e).next().find('[data-lcs-role="trace"]').length > 0, `${where}: « Repasse » without a grey model`));
  $('[data-fr-dicte]').each((i, e) => $(e).attr('data-fr-dicte').split(' ').forEach((w) => ok(!words(face.toLowerCase()).includes(w), `${where}: ${w} is dictated and printed`)));
  const items = $('[data-c3-item]'); const keys = [], sig = new Set();
  items.each((i, it) => {
    const $it = $(it), key = $it.attr('data-c3-key'), calc = $it.attr('data-fr-calc') || ''; keys.push(calc + '=' + key);
    const o = $it.find('[data-c3-opt]').map((j, x) => $(x).attr('data-c3-opt')).get(), right = $it.find('[data-c3-right="1"]');
    ok(key !== undefined && key !== '', `${where}: an item without a key (${calc})`);
    if (o.length && !$it.attr('data-c3-multi')) {
      ok(right.length === 1, `${where}: ${right.length} right options (${calc})`); ok(new Set(o).size === o.length, `${where}: an option twice: ${o.join(' | ')}`); ok(right.attr('data-c3-opt') === key, `${where}: the key ${key} is not the right option`);
      if (T && o.length > 1) { const fam = `${id}|${lv}|${calc.split(':')[0]}|${o.length}`; const p = (T.pos[fam] = T.pos[fam] || Array(o.length).fill(0)); p[o.indexOf(key)]++; const L = o.map((x) => x.length), kl = key.length; const q = (T.len[fam] = T.len[fam] || [0, 0]); q[1]++; if (L.filter((x) => x >= kl).length === 1) q[0]++; }
      const s = calc + '|' + o.slice().sort().join('|') + '|' + norm($it.parent().text()); ok(!sig.has(s), `${where}: the same item twice (${calc})`); sig.add(s);
      if (unit && n < BD_LATER) { const st = new Set(o.map((x) => x.replace(' (cursive)', '').toLowerCase())); ok(!(st.has('b') && st.has('d')), `${where}: b beside d`); }
    } else if ($it.attr('data-c3-multi')) { ok(right.length >= 1 && right.length < o.length, `${where}: ${right.length} of ${o.length} right (${calc})`); if (unit && n < BD_LATER) { const st = new Set(o.map((x) => x.replace(' (cursive)', '').toLowerCase())); ok(!(st.has('b') && st.has('d')), `${where}: b beside d`); } }
    if (calc) keyCheck(where, id, calc, key, o, $it, $);
  });
  if (id === 'G1-051' && lv === 3) { const k = items.filter((i, e) => /^son:/.test($(e).attr('data-fr-calc') || '')).map((i, e) => $(e).attr('data-c3-key')).get(); if (k.length) ok(k.length >= (unit === 'y-x-w-tion' ? 5 : 6) && new Set(k).size >= 2 && k.every((q) => k.filter((z) => z === q).length <= 4), `${where}: the two sounds stand ${k.join(' ')}`); }
  const x = norm(cheerio.load((extra || []).map((p) => p.bodyHtml).join(' '), null, false).root().text()); ok(x.length > 80, `${where}: no teacher page`); if (items.length) ok(/Corrigé/.test(x), `${where}: teacher page without the key`);
  { const lines = (extra || []).map((p) => p.bodyHtml).join('\n').replace(/<[^>]+>/g, '\n').split('\n').map(norm), key1 = !/^G1-058/.test(where); for (const q of lines) { const m = /^Exercice \d+ : (.*)$/.exec(q); if (!m) continue; const e = m[1].split(' · '); ok(!(key1 && e.findIndex((z) => /^rond : /.test(z)) > 0), `${where}: the signs of the rows slip in the key: ${q.slice(0, 70)}`); } }
  (x.match(/\[[^\]]*\]/g) || []).forEach((q) => { const z = q.slice(1, -1); ok(IPA.test(z) && !NOIPA.has(z), `${where}: ${q} is no sign of the phonetic alphabet`); }); { const m = FIRST.exec(x.replace(/\S+( \| \S+)+/g, '')); ok(!m || id === 'G1-742' || id === 'G1-055', `${where}: a first name without its capital on the teacher page: ${m && m[2]}`); }
  ok(!/undefined|NaN|\[object|calc|\{[A-Z]+\}/.test(x), `${where}: broken text on the teacher page`); ok(!FORBID.test(x), `${where}: forbidden word on the teacher page`);
  return keys;
}
function build(id, lv, unit, v) { const t = types[id] || loadType(id); return t.build({ theme: null, difficulty: lv, locale: 'fr', unit }, { rng: makeRng(instanceSeed({ typeId: id, theme: null, difficulty: lv, seedEpoch: 1, variant: v, unit })), variant: v, seedVariant: v }); }
const unitsOf = (id) => (types[id].unitAxis && types[id].unitAxis.applicable ? types[id].unitAxis.units('fr') : [null]);
/** the options are a closed list printed in one order (d p s t; the three groups of a sentence, where the last one never acts): the place says nothing the letter does not */
const FIXED = new Set(['G1-058|3|choix|4', 'G1-061|1|qui|3']);
function tells(T) {
  for (const [f, p] of Object.entries(T.pos)) { const s = p.reduce((a, b) => a + b, 0); if (s < 200) continue; const m = Math.max(...p) / s, z = Math.min(...p) / s; if (FIXED.has(f)) continue; ok(m < 1.6 / p.length && z > 0.4 / p.length, `tell: the right option of ${f} stands at ${p.map((x) => Math.round(100 * x / s) + ' %').join(' / ')}`); }
  for (const [f, [a, b]] of Object.entries(T.len)) if (b >= 200) ok(a / b <= 0.62, `tell: in ${f} the right option is the only longest in ${Math.round(100 * a / b)} %`);
}

(async () => {
  registry(); soundOrder(); lexicon(); imagier(); console.log(`registry, sounds, lexicon: ${Object.keys(LEX).length} words, ${fails} faults`);
  const T = { pos: {}, len: {} }; let built = 0;
  for (const id of IDS) { if (!types[id]) continue; const us = unitsOf(id), S = Math.max(12, Math.ceil(SEEDS / us.length));
    for (const u of us) for (const lv of [1, 2, 3]) { const copies = new Set(); for (let v = 1; v <= S; v++) { let r; try { r = build(id, lv, u, v); } catch (e) { ok(false, `${id}~${u} L${lv} v${v}: ${e.message}`); continue; } built++; checkPage(id, lv, u, v, r.bodyHtml, r.extraPages, T); if (v <= 5) copies.add(norm(cheerio.load(r.bodyHtml).root().text()) + (r.bodyHtml.match(/data-c3-key="[^"]*"/g) || []).join('') + (r.bodyHtml.match(/src="[^"]{0,140}/g) || []).join('')); }
      ok(copies.size === 5, `${id}${u ? '~' + u : ''} L${lv}: only ${copies.size} of five copies differ`); } }
  tells(T); console.log(`pages: ${built} built, ${pass} checks, ${fails} faults`);

  /* 6. poisons, on built pages */
  let poisons = 0, killed = 0, controls = 0, clean = 0;
  const judge = (name, fn, re) => { sink = []; fn(); const got = sink; sink = null; if (re === null) { controls++; if (!got.length) clean++; else { fails++; console.log(`FAIL control ${name}: ${got[0]}`); } } else { poisons++; if (got.some((m) => re.test(m))) killed++; else { fails++; console.log(`FAIL poison not killed: ${name}${got.length ? ' (' + got[0] + ')' : ''}`); } } };
  const poisoned = (id, lv, u, mut) => { const r = build(id, lv, u, 1), $ = cheerio.load(r.bodyHtml, null, false); let ex = r.extraPages; if (mut) { const x = mut($); if (x) ex = x; } checkPage(id, lv, u, 1, $.html(), ex, null); };
  if (!NO_POISON && !ONLY.length) {
    for (const id of IDS) for (const lv of [1, 2, 3]) judge(`${id} L${lv}`, () => poisoned(id, lv, unitsOf(id)[0]), null);
    const P = (n, id, lv, u, mut, re) => judge(n, () => poisoned(id, lv, u, mut), re);
    P('two right options', 'G1-063', 1, null, ($) => { $('[data-c3-right="0"]').first().attr('data-c3-right', '1'); }, /right options|right \(/);
    P('no right option', 'G1-063', 1, null, ($) => { $('[data-c3-right="1"]').first().attr('data-c3-right', '0'); }, /0 right options|right \(/);
    P('an option twice', 'G1-739', 1, null, ($) => { const it = $('[data-c3-item]').filter((i, e) => $(e).find('[data-c3-opt]').length > 2).first().find('[data-c3-right="0"]'); it.eq(1).attr('data-c3-opt', it.eq(0).attr('data-c3-opt')); }, /option twice/);
    P('a word not yet taught', 'G1-052', 2, 't', ($) => { $('[data-fr-read]').first().text('chien'); }, /readable from lesson/);
    P('an unknown word', 'G1-054', 1, 'mots', ($) => { $('[data-fr-read]').first().text('xylothèque'); }, /readable from lesson/);
    P('b beside d too early', 'G1-051', 1, 'd', ($) => { $('[data-fr-calc^="lettres:"] [data-c3-right="0"]').first().attr('data-c3-opt', 'b'); }, /b beside d/);
    P('a forbidden word', 'G1-064', 1, null, ($) => { $('[data-dk]').append('<span>la chatte</span>'); }, /forbidden/);
    P('an open slot', 'G1-061', 1, null, ($) => { $('[data-dk]').append('<div data-s1-slot="x"></div>'); }, /slot/);
    P('a wrong gender', 'G1-057', 1, null, ($) => { const e = $('[data-fr-calc^="genre:"]').first(), k = e.attr('data-c3-key'), n = k === 'un' ? 'une' : 'un'; e.attr('data-c3-key', n); e.find('[data-c3-opt]').each((i, o) => { $(o).attr('data-c3-right', $(o).attr('data-c3-opt') === n ? '1' : '0'); }); }, / is [fm], key/);
    P('a wrong form of être', 'G1-062', 2, 'être', ($) => { const e = $('[data-fr-calc^="être:"]').first(); e.attr('data-fr-calc', e.attr('data-fr-calc').replace(/^être:[^:]+/, 'être:Nous')); }, /Nous \+/);
    P('a wrong number of words', 'G1-685', 3, null, ($) => { const e = $('[data-fr-calc^="mots:"]').first(); e.attr('data-c3-key', String(Number(e.attr('data-c3-key')) + 1)); }, /has \d+ words/);
    P('a wrong sound of c', 'G1-056', 1, null, ($) => { const e = $('[data-fr-calc^="bruit:"]').first(); e.attr('data-fr-calc', e.attr('data-c3-key') === 'k' ? 'bruit:citron' : 'bruit:carotte'); }, / says [a-z],/);
    P('a wrong silent letter', 'G1-058', 3, null, ($) => { const e = $('[data-fr-calc^="choix:"]').first(); e.attr('data-fr-calc', 'choix:loup'); }, /does not end in/);
    P('a wrong syllable', 'G1-051', 2, 'ch-ou', ($) => { const e = $('[data-fr-calc^="syllabe:"]').first(); e.attr('data-c3-key', e.attr('data-c3-key') === 'syllabe 1' ? 'syllabe 2' : 'syllabe 1'); }, /in syllable|no syllable/);
    P('a word to underline forgotten', 'G1-052', 2, 't', ($) => { const e = $('[data-fr-calc^="souligne:"]').first(); e.attr('data-c3-key', 'rien'); }, /to underline/);
    P('letters in brackets on the page', 'G1-051', 1, 't', ($) => { $('[data-dk]').append('<span>[ch]</span>'); }, /brackets/);
    P('letters in brackets for the teacher', 'G1-051', 1, 't', () => [{ bodyHtml: 'x'.repeat(90) + ' Corrigé [ch]' }], /phonetic/);
    P('nothing to trace', 'G1-051', 1, 't', ($) => { $('[data-lcs-role="trace"]').remove(); }, /grey model/);
    P('a first name without its capital', 'G1-052', 2, 't', ($) => { $('[data-dk]').append('<span>avec malo</span>'); }, /capital/);
    P('a dictated word on the sheet', 'G1-056', 3, null, ($) => { $('[data-dk]').append(`<span> ${$('[data-fr-dicte]').attr('data-fr-dicte').split(' ')[0]} </span>`); }, /dictated and printed/);
    P('the wrong sound said', 'G1-051', 1, 'ien-oin-ph', ($) => { const e = $('[data-fr-calc^="dit:"]').first(); e.attr('data-fr-calc', 'dit:chat'); }, /is not said with/);
    judge('a wrong cut into syllables', () => imagier({ coude: { s: 'cou-de', g: 'c:k ou:ou d:d e:_' } }), /syllables of/);
    P('broken text', 'G1-740', 1, null, ($) => { $('[data-dk]').append('<span>undefined</span>'); }, /broken text/);
    P('no teacher page', 'G1-740', 1, null, () => [{ bodyHtml: '' }], /no teacher page/);
    P('an item twice', 'G1-063', 1, null, ($) => { const c = $('[data-c3-item]').filter((i, e) => $(e).find('[data-c3-opt]').length > 1).first().parent(); c.after(cheerio.load('', null, false).html() + $.html(c)); }, /same item twice/);
    judge('a parse that does not spell its word', () => lexicon({ chat: 'ch:ch a:a' }), /does not spell/); judge('a parse against the readers', () => lexicon({ moto: 'm:m o:o t:t o:on' }), /the readers read/);
    judge('a lesson before its étape', () => soundOrder(SC.LESSONS.map((l) => (l.id === 'b' ? { ...l, stage: 2 } : l))), /étape/); judge('b right after d', () => soundOrder(SC.LESSONS.map((l) => (l.id === 'b' ? { ...l, n: 10.5 } : l))), /side by side/);
    judge('sounds clean', () => soundOrder(), null); judge('tell of place', () => tells({ pos: { x: [900, 50, 50] }, len: {} }), /tell/); judge('tell of length', () => tells({ pos: {}, len: { x: [800, 1000] } }), /only longest/); judge('no tell', () => tells({ pos: { x: [340, 330, 330] }, len: { x: [300, 1000] } }), null);
  }

  /* 5. render */
  if (!NO_RENDER) {
    const puppeteer = require(require.resolve('puppeteer', { paths: [WG] })), { renderInstance } = require(path.join(WG, 'render', 'render-instance.js')), { runLints } = require(path.join(WG, 'qa', 'lints.js'));
    const OUTD = path.join(require('os').tmpdir(), 'verify-fr-lit-1'); fs.mkdirSync(OUTD, { recursive: true });
    let browser = await puppeteer.launch({ headless: 'new' }), pg = await browser.newPage(), rendered = 0;
    const clipped = () => pg.evaluate(() => { const out = []; for (const el of document.querySelectorAll('main.ws-body *')) { if (el.closest('svg')) continue; const cs = getComputedStyle(el); if (cs.whiteSpace !== 'nowrap' || cs.display === 'inline' || !el.clientWidth) continue; if (el.scrollWidth > el.clientWidth + 2) out.push(`a one-line text cut off: "${(el.textContent || '').trim().slice(0, 50)}"`); } return out.slice(0, 3); });
    const strs = (id, lv, u) => { const t = types[id]; return withLevelInstruction(resolveStrings(id, 'fr', t, u ? { unit: u } : undefined), id, lv, 'fr'); };
    const shot = async (id, lv, u, v) => renderInstance({ type: types[id], theme: null, unit: u, difficulty: lv, locale: 'fr', strings: strs(id, lv, u), variant: v, page: pg, outDir: OUTD, baseName: 'page' });
    try {
      for (const id of IDS.filter((k) => !RENDER_IDS.length || RENDER_IDS.includes(k))) for (const u of unitsOf(id)) for (const lv of [1, 2, 3]) for (const v of unitsOf(id).length > 3 ? [1] : [1, 2]) {
        let r, err; for (let go = 0; go < 3; go++) { err = null; try { r = await shot(id, lv, u, v); } catch (e) { err = e; if (!/clos|detach|crash/i.test(e.message)) break; try { await browser.close(); } catch (x) { /* gone */ } browser = await puppeteer.launch({ headless: 'new' }); pg = await browser.newPage(); continue; } break; }
        const w = `${id}${u ? '~' + u : ''} L${lv} copy ${v} rendered`; if (err) { ok(false, `${w}: ${err.message}`); continue; } rendered++;
        [].concat(r.qa.lints || [], r.qa.verify || [], await clipped()).map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).slice(0, 4).forEach((x) => ok(false, `${w}: ${x}`));
      }
      console.log(`render: ${rendered} pages`);
      if (!NO_POISON && !ONLY.length) {
        const id = 'G1-063'; await shot(id, 1, null, 1); const b0 = await pg.evaluate(() => document.querySelector('main.ws-body').innerHTML);
        const vfy = async () => [].concat(await types[id].verify(pg), await runLints(pg, { gradeBand: 'G1' }), await clipped()).map((x) => (typeof x === 'string' ? x : JSON.stringify(x)));
        const c0 = await vfy(); controls++; if (!c0.length) clean++; else { fails++; console.log('FAIL control of the rendered page: ' + c0[0]); }
        const PR = async (name, fn, re) => { await pg.evaluate((h) => { document.querySelector('main.ws-body').innerHTML = h; }, b0); await pg.evaluate(fn); const got = await vfy(); poisons++; if (got.some((x) => re.test(x))) killed++; else { fails++; console.log(`FAIL poison not killed: ${name} (${got[0] || 'nothing'})`); } };
        await PR('stack too tall', () => { const d = document.createElement('div'); d.setAttribute('data-dk-box', ''); d.style.cssText = 'height:260px;width:100px;flex:none;background:#F5E9D2'; document.querySelector('[data-dk]').appendChild(d); }, /stack|below|body/);
        await PR('stack too short', () => { const r = document.querySelector('[data-dk]'); r.style.minHeight = '0'; const d = [...r.children].filter((c) => c.tagName !== 'STYLE'); d.slice(2).forEach((c) => c.remove()); }, /stack/);
        await PR('a text out of its card', () => { const c = document.querySelector('.l2-card .fr-t'); c.textContent = 'un texte beaucoup trop long pour tenir dans cette petite carte de la page de CP, vraiment beaucoup trop long'; }, /out of|cut off|overflow|clip/);
        await PR('a colour outside the palette', () => { document.querySelector('[data-dk] .fr-t').insertAdjacentHTML('beforeend', '<svg width="6" height="6" viewBox="0 0 6 6"><rect width="6" height="6" fill="#12AB56"/></svg>'); }, /palette|colou?r/);
      }
    } finally { try { await browser.close(); } catch (e) { /* closed */ } }
  }
  if (!NO_POISON && !ONLY.length) console.log(`poisons: ${killed}/${poisons} killed; controls: ${clean}/${controls} clean`);
  for (const [k, n] of seenMsg) if (n > 1 && seenMsg.size < 30) console.log(`  x${n} ${k.slice(0, 110)}`);
  console.log(fails ? `verify-fr-lit-1: ${fails} fault(s)` : 'verify-fr-lit-1: all checks pass'); process.exit(fails ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
