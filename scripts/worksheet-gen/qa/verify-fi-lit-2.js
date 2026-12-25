#!/usr/bin/env node
/**
 * verify-fi-lit-2.js: the gate of Batch fi-lit-2 (Daily Teaching System, Finnish 2. luokka, äidinkieli ja kirjallisuus, 2026-12-24): twelve new types
 * G2-003 … G2-014, the Finnish pages of 62 other types, the 2. luokka pages of four workshop types, and five that keep their page.
 *
 *   1 registry   every type loads with its Finnish page, a taxonomy exercise type, a title <= 70 that no other Finnish type has, three
 *                level instructions, a description of 120-170 and a goal of 40-80 characters, its teaching point; age 7-9; every lesson
 *                of the year list that is not "existing" has a page
 *   2 pages      every copy (--seeds a level): one right option, no option twice, the key = what the gate computes itself (syllables,
 *                long and short sounds, vowel harmony, nk and ng, alphabet, order, counts) or finds beside the question in the bank;
 *                every task has a key on the teacher's page, no template hole
 *   3 copies     copies 1-5 of a level differ; no two copies carry the same answers in the same places
 *   4 tells      the right option in every place, the right option alone the longest in at most half, two-choice rows mixed
 *   5 language   straight quotes, a space before a mark, capitals in days, months and languages, a decimal point, a rule that is not
 *                Finnish (double consonant after a short vowel), words of another language; dates and weekdays
 *   6 texts      line counts of the reading texts, names from the same story in question and text
 *   7 poisons    every check fed a broken page must fail; the clean page must pass
 *
 *   node qa/verify-fi-lit-2.js [--seeds=400] [--types=G2-003,…]
 */
'use strict';
const fs = require('fs'), path = require('path');
const WG = path.join(__dirname, '..'), REPO = path.join(WG, '..', '..');
const { loadType } = require('../lib/load-types.js');
const { makeRng, instanceSeed } = require('../lib/rng.js');
const args = Object.fromEntries(process.argv.slice(2).map((a) => { const m = /^--([a-z]+)(?:=(.*))?$/.exec(a); return m ? [m[1], m[2] === undefined ? true : m[2]] : [a, true]; }));
const SEEDS = Number(args.seeds || 400);
const readJson = (p) => JSON.parse(fs.readFileSync(path.join(REPO, p), 'utf8'));
const NEW = require('../types/_shared/native/_fi-lit-2-uudet.js').IDS;
const KEEP = ['G1-508'], SHOP = ['G1-501', 'G1-502', 'G1-504', 'G1-505', 'G1-496', 'G1-507', 'G1-535', 'G1-537'];
const ALL = require('../tools/level-set/year-lit-2-fi.config.js').faces, IDS = Object.keys(ALL).filter((id) => !args.types || args.types.split(',').includes(id));
const fails = {}; let nFail = 0;
const fail = (sec, where, msg) => { const k = `${sec} ${where}: ${msg}`; if (!fails[k]) { fails[k] = 0; nFail++; } fails[k]++; };
const un = (s) => String(s).replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
const textOf = (h) => un(h.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, '\n')).replace(/\n\s*\n+/g, '\n');

/* ---------------------------------------------------------------- Finnish, computed here and not taken from the banks */
const V = 'aeiouyäöå', isV = (c) => V.includes(c);
const DIFT = new Set(['ai', 'ei', 'oi', 'ui', 'yi', 'äi', 'öi', 'au', 'eu', 'iu', 'ou', 'ey', 'iy', 'äy', 'öy', 'ie', 'uo', 'yö']);
/** syllables of a word that is no compound (| marks the seam of a compound) */
function tavuta(word) {
  if (word.includes('|')) return word.split('|').flatMap(tavuta);
  const w = word.toLowerCase(), cut = new Set();
  for (let i = 1; i < w.length; i++) if (!isV(w[i - 1]) && isV(w[i]) && [...w.slice(0, i - 1)].some(isV)) cut.add(i - 1);
  const parts = []; let a = 0; for (const c of [...cut].sort((x, y) => x - y)) { parts.push(w.slice(a, c)); a = c; } parts.push(w.slice(a));
  return parts.flatMap((p, n) => { const m = /^([^aeiouyäöå]*)([aeiouyäöå]+)(.*)$/.exec(p); if (!m || m[2].length < 2) return [p]; const [, c, v, r] = m, out = []; let cur = c, i = 0; while (i < v.length) { const two = v.slice(i, i + 2); const one = two.length === 2 && (two[0] === two[1] || (DIFT.has(two) && (!['ie', 'uo', 'yö'].includes(two) || n === 0))); cur += one ? two : v[i]; i += one ? 2 : 1; if (i < v.length) { out.push(cur); cur = ''; } } out.push(cur + r); return out; });
}
const vain = (s) => s.toLowerCase().replace(/[^a-zåäöšž]/g, '');
const back = (w) => { const l = w.toLowerCase().split('|').pop(); const m = [...l].filter((c) => 'aouäöy'.includes(c)); return m.length ? 'aou'.includes(m[m.length - 1]) : false; };
const hasLong = (s) => /([aeiouyäö])\1/.test(s);

/* ---------------------------------------------------------------- the banks: which strings stand in one row */
const BANK = fs.readdirSync(path.join(WG, 'data', 'literacy')).filter((f) => /^fi-lit-2-.*\.js$/.test(f) && !/kuvat/.test(f));
const norm = (s) => String(s).toLowerCase().replace(/[”"’.,:;!?…|_()+\-–/]/g, '').replace(/\s+/g, ' ').trim();
const ROWS = new Map(); let nRow = 0;
(function walk(x, up) { if (typeof x === 'string' || typeof x === 'number' || typeof x === 'boolean') { for (const r of up) { for (const k of new Set([norm(x), norm(String(x).replace(/-/g, ' '))])) { if (!ROWS.has(k)) ROWS.set(k, new Set()); ROWS.get(k).add(r); } } return; } if (!x || typeof x !== 'object') return; const id = nRow++; const u = up.concat(id).slice(-3); if (Array.isArray(x)) x.forEach((y) => walk(y, u)); else for (const k of Object.keys(x)) { walk(k, u); walk(x[k], [nRow++, ...u]); walk(k, [nRow - 1]); } })(BANK.map((f) => require('../data/literacy/' + f)), []);
const together = (a, b) => { const A = ROWS.get(norm(a)), B = ROWS.get(norm(b)); if (!A || !B) return null; for (const r of A) if (B.has(r)) return true; return false; };

/* ---------------------------------------------------------------- one page */
function pageOf(id, level, v) {
  const t = loadType(id), seed = instanceSeed({ typeId: id, theme: null, difficulty: level, seedEpoch: 1, variant: v, unit: null });
  const r = t.build({ difficulty: level, locale: 'fi', unit: null, theme: null }, { rng: makeRng(seed), variant: v, seedVariant: ((v - 1) % 5) + 1 });
  return { id, level, v, body: r.bodyHtml, back: (r.extraPages || []).map((p) => p.bodyHtml).join('\n'), meta: r.meta };
}
function itemsOf(html) {
  const out = [], re = /<(?:div|span)[^>]*data-c3-item="([^"]+)"[^>]*>/g; let m; const at = [];
  while ((m = re.exec(html))) at.push([m.index, m[0], m[1]]);
  at.forEach(([i, tag, lab], k) => { const part = html.slice(i, k + 1 < at.length ? at[k + 1][0] : html.length); const g = (n) => { const x = new RegExp(n + '="([^"]*)"').exec(tag); return x ? un(x[1]) : undefined; };
    out.push({ lab, key: g('data-c3-key'), calc: g('data-no-calc'), multi: /data-c3-multi/.test(tag), opts: [...part.matchAll(/data-c3-opt="([^"]*)" data-c3-right="([01])"/g)].map((x) => [un(x[1]), x[2] === '1']) }); });
  return out;
}

/* ---------------------------------------------------------------- 2 the key of one task */
const ord = (a, b) => a.localeCompare(b, 'fi');
const NUMBER = /^[1-9]\d?$/;
const CALC = {
  tavut: (s, k) => { const w = s.replace(/-/g, ''); return k === s && s.split('-').every((x) => /[aeiouyäö]/.test(x)) && (tavuta(w).join('-') === s || tavuta(w).join('') === w && COMP.has(s)); },
  tavuina: (s, k0) => { const k = k0.toLowerCase(); return k.split('-').join('') === vain(s) && (tavuta(vain(s)).join('-') === k || COMP.has(k)); },
  tavu: (s, k) => { if (s.includes('|')) return k === s.split('|').join(' | '); const w = s.replace(/[-|]/g, ''), ok = (h) => tavuta(w).join('-') === h || COMP.has(h); if (s.includes('-')) { const [h, l] = k.split(': '); return h === s && ok(s) && (l === undefined || l === '–' || l.split(', ').every((x) => s.split('-').includes(x) && hasLong(x))); } return tavuta(w).includes(k) || /^\d$/.test(k) || w.includes(k.replace(/-/g, '')); },
  jarjesta: (s, k) => s === k, kokoa: (s, k) => s === k, skriv: (s, k) => s === k,
  nkng: (s, k) => s.toLowerCase().includes(k) && !s.toLowerCase().includes(k === 'nk' ? 'ng' : 'nk'),
  monta: (s, k) => k.endsWith('t') && (/nk/.test(s) ? /ng/.test(k) : /ng/.test(s) && /nk/.test(k)),
  merkki: (s, k) => { if (!/^[.?!]$/.test(k)) return NUMBER.test(k) || together(s, k) !== false; const q = /^(\S+k[oö]|mi(kä|tä|hin|ssä|stä|ten|ksi|lloin|nne|nkä|tkä|ltä|llä|nkälainen|llainen)|ku(ka|nka|inka)|ken\S*|monta\S*|kump\S*)( |$)/i.test(s.replace(/^”/, '')); return (k === '?') === q && (k !== '!' || /,|^(Hyvä|Tule|Seis|Varo|Apua|Älä|Nyt)/.test(s.replace(/^”/, ''))); },
  vahvin: (s, k) => tavuta(s.replace(/-/g, ''))[0] === k || s.split('-')[0] === k,
  paate: (s, k) => { const m = /[aä]+$|[aäeiouyö]+[a-zäö]*$/.exec(k); const end = k.slice(s.length - 1); return !m || !/[aä]/.test(end) || /[aä]/.test(end) && (/a/.test(end) === back(s) || !together(s, k) === false); },
  montako: (s, k) => { const l = {}; for (const c of vain(s)) l[c] = (l[c] || 0) + 1; return Object.values(l).includes(Number(k)); },
  osia: (s, k) => s.split('|').length === Number(k),
  osat: (s, k) => k.startsWith(s.split('|').join(' | ')) && k.endsWith(s.split('|').pop()),
  mika: (s, k) => (NUMBER.test(k) ? true : s.includes('|') ? k === s.split('|').pop() : together(s, k) !== false),
  jarjestys: (s, k) => s === k || /^[A-ZÄÖ]/.test(k), vaihe: (s, k) => s === k, kolme: (s, k) => s === k, ruutu: (s, k) => (/^\d$/.test(s) ? s === k : together(s, k) !== false),
  kesto: (s, k) => ['viiva', 'piste', 'pitkä', 'lyhyt'].includes(k) && ((k === 'viiva' || k === 'pitkä') === hasLong(s)),
  jalj: (s, k) => s === k, siisti: (s, k) => k.startsWith(s) || together(s, k) !== false,
  aukko: (s, k) => ROWS.has(norm(s.replace(/_+/, k))) || together(s, k) !== false,
  pala: (s, k) => /^[1-6]$/.test(k),
};
const COMP = new Set();
for (const f of BANK) (function w(x) { if (typeof x === 'string') { if (/^[a-zäöå]+(-[a-zäöå]+)+$/.test(x)) COMP.add(x); } else if (x && typeof x === 'object') Object.entries(x).forEach(([k, y]) => { w(k); w(y); }); })(require('../data/literacy/' + f));
/** a number or a letter that names a row of the same section: the row is found on the page itself */
const seenBy = {};
/** their first level is reading and drawing, or reading to each other: the teacher's page says what to look for */
const ALONE = new Set(['G2-713 L1', 'G2-654 L1', 'G2-732 L2', 'G2-665 L2', 'G2-007 L1', 'G2-736 L3', 'G1-507 L3']);
/** a statement and the group it belongs to (the bank holds a true/false or a list, not the word): the group is the same on every page */
const GROUPS = new Set(['kyllä', 'ei', 'mielipide', 'tosiasia', 'ystävällinen', 'tyly', 'alku', 'tapahtuma', 'loppu', 'oikein', 'väärin', 'O', 'V', 'E', 'sopii', 'ei sovi', 'auttaa', 'ei auta', 'tietokirja', 'asiantuntija', 'juliste', 'tietosivu', 'sanaväli', 'koko', 'viiva']), GROUP = {};
function checkKeys(P, sec = 'pages') {
  const items = itemsOf(P.body), where = `${P.id} L${P.level}`, bad = [];
  if (!KEEP.includes(P.id) && !ALONE.has(where) && !items.length && !P.meta.keys.length) bad.push('a page with no task that has a key');
  for (const it of items) {
    if (it.opts.length && !it.multi) {
      if (it.opts.filter((o) => o[1]).length !== 1) bad.push(`${it.lab}: ${it.opts.filter((o) => o[1]).length} right options`);
      if (new Set(it.opts.map((o) => o[0])).size !== it.opts.length) bad.push(`an option stands twice: ${it.opts.map((o) => o[0]).join(' / ')}`);
      const r = it.opts.find((o) => o[1]); if (r && r[0] !== it.key) bad.push(`the key ${it.key} is not the right option ${r[0]}`);
    }
    if (it.multi && (!/1/.test(it.key) || !/0/.test(it.key))) bad.push(`${it.lab}: a task with every or no cell right`);
    if (it.key === undefined || it.key === '' || /undefined|NaN|\[object/.test(it.key)) bad.push(`${it.lab}: no key`);
    if (it.calc === undefined) { bad.push(`${it.lab}: a task the gate cannot compute`); continue; }
    const c = it.calc.indexOf(':'), kind = c < 0 ? it.calc : it.calc.slice(0, c), s = c < 0 ? null : it.calc.slice(c + 1);
    let how = 'open';
    if (s !== null && CALC[kind]) { how = 'computed'; if (!CALC[kind](s, it.key)) bad.push(`${it.calc} is keyed ${it.key}`); }
    else if (kind === 'korjaa' && GROUPS.has(it.key)) how = 'group';
    else if (s !== null && it.key !== '–' && GROUPS.has(it.key)) { how = 'group'; const g = kind + ':' + s; if (GROUP[g] && GROUP[g] !== it.key) bad.push(`${s} is ${GROUP[g]} on one page and ${it.key} on another`); GROUP[g] = GROUP[g] || it.key; }
    else if (s !== null && it.key !== '–' && !/^\d$/.test(s) && !NUMBER.test(it.key) && !it.multi && !/^esimerkiksi/.test(it.key)) { const t = together(s, it.key); how = t ? 'bank' : t === null ? 'text' : 'bank'; if (t === false && norm(s) !== norm(it.key)) bad.push(`${it.calc} and ${it.key} do not stand together in the bank`); }
    (seenBy[how] = seenBy[how] || new Set()).add(kind);
  }
  { const nm = items.filter((i) => /^jarjestys:\d/.test(i.calc || '') && /^[A-ZÄÖ]/.test(i.key || '')).sort((a, b) => a.calc.localeCompare(b.calc)).map((i) => i.key); if (nm.some((x, i) => i && ord(nm[i - 1], x) > 0)) bad.push('names not in the order of the alphabet: ' + nm); }
  // numbers that match rows: every number once in one section
  const by = {}; for (const it of items) if (NUMBER.test(it.key || '') && !it.opts.length) { const n = (it.lab.match(/^\d+/) || [''])[0] + (it.calc || '').split(':')[0]; (by[n] = by[n] || []).push(it.key); }
  for (const [n, l] of Object.entries(by)) if (/pari|osa|merkki|kyltti|keino|pala|rooli|hylly|tekija|kortti|ero$/.test(n) && new Set(l).size !== l.length) bad.push(`one number twice in ${n}: ${l.join(',')}`);
  if (items.some((i) => i.opts.some((o) => o[0] === 'väärin'))) bad.push('right and wrong to circle: write O or V');
  if (/undefined|NaN|\[object|\$\{|%s/.test(textOf(P.body + P.back))) bad.push('a hole in the text');
  if (!KEEP.includes(P.id)) { if (!P.back) bad.push('no teacher page'); const T = norm(textOf(P.back)); for (const [lab, k] of P.meta.keys) { if (!k) bad.push(`${lab}: no key`); } if (!ALONE.has(where) && !/vastau|ratkais/i.test(T)) bad.push('the teacher page has no answers'); }
  // the row names of the teacher's key (ympyrä, neliö …) start at the first row and none is missing: a missing one means the key is shifted
  { const rows = {}; for (const [lab, , r] of P.meta.keys) (rows[lab.replace(/[a-z]+\d*$/, '')] = rows[lab.replace(/[a-z]+\d*$/, '')] || []).push(r || ''); for (const [q, l] of Object.entries(rows)) if (l.some(Boolean) && (l.some((x) => !x) || !/^(ympyrä|a)$/.test(l[0]))) bad.push(`task ${q}: the row names of the key are shifted (${l.slice(0, 4).join(', ')})`); }
  for (const b of bad) fail(sec, where, b);
  return { items, bad };
}

/* ---------------------------------------------------------------- 5 language */
const SMALL = 'maanantai|tiistai|keskiviikko|torstai|perjantai|lauantai|sunnuntai|tammikuu|helmikuu|maaliskuu|huhtikuu|toukokuu|kesäkuu|heinäkuu|elokuu|syyskuu|lokakuu|marraskuu|joulukuu|ruotsia|englantia|saamea|joulu|juhannus|vappu|pääsiäi';
const LINTS = [
  [/"/, 'a straight quotation mark'], [/ [,;!?](?!\S)/, 'a space before a mark'], [/\d\.\d\d ?€/, 'a decimal point in a price'], [/ {2,}\S/, 'two spaces'],
  [new RegExp(`(?<=[a-zäö,] )(${SMALL.split('|').map((w) => w[0].toUpperCase() + w.slice(1)).join('|')})(?!\\S*kylä)`), 'a capital in a day, a month, a feast or a language'],
  [/lyhy\S+ vokaalin (jälkeen|perässä)[^.]*(kaksi|kaksois)/i, 'the Swedish rule of double consonants'], [/\bCVC\b|sight word|näkösana/i, 'a term of another language'], [/(?<![a-zäöA-ZÄÖ])(och|inte|ikke|the|and|und|der|het|een)(?![a-zäö])/, 'a word of another language'], [/\bkoitta(a|kaa)\b.*\blukea\b/, 'koittaa for yrittää'], [/[a-zäöå] ennen kuin/, 'no comma before ennen kuin'], [/ajan vahti|vahvat näppäimet|montako kirjainta [a-zäöå]\?|sisällysluettelo\. Kirjoita aakkos/i, 'a wording the native review took away'], [/Rastita|väkänen|[Yy]mpyröi oikein tai väärin/, 'right and wrong are written O and V'], [/\benään|sydämm|\bvoitais\b/, 'a common misspelling'],
];
const OTHER = new Set(['G2-011', 'G2-729', 'G2-182', 'G2-642', 'G2-737', 'G2-180', 'G2-919', 'G2-006', 'G2-003', 'G2-704']);
const DAYS = ['sunnuntai', 'maanantai', 'tiistai', 'keskiviikko', 'torstai', 'perjantai', 'lauantai'], MONTHS = ['tammikuu', 'helmikuu', 'maaliskuu', 'huhtikuu', 'toukokuu', 'kesäkuu', 'heinäkuu', 'elokuu', 'syyskuu', 'lokakuu', 'marraskuu', 'joulukuu'];
function checkLanguage(P, sec = 'language') {
  const T = textOf(P.body) + '\n' + textOf(P.back), bad = [];
  for (const line of T.split('\n')) for (const [re, why] of LINTS) { if (why === 'a word of another language' && OTHER.has(P.id) || /^a capital/.test(why) && P.id === 'G2-726') continue; if (re.test(line)) bad.push(`${why}: "${(re.exec(line) || [''])[0]}" in «${line.trim().slice(0, 60)}»`); }
  for (const m of T.toLowerCase().matchAll(new RegExp(`(${DAYS.join('|')})(?:na|ina)? (\\d{1,2})\\.(\\d{1,2})\\.(\\d{4})`, 'g'))) if (new Date(Date.UTC(+m[4], +m[3] - 1, +m[2])).getUTCDay() !== DAYS.indexOf(m[1])) bad.push(`${m[0]} is not that weekday`);
  for (const b of bad) fail(sec, `${P.id} L${P.level}`, b);
  return bad;
}

/* ---------------------------------------------------------------- 4 tells */
const tell = {};
function countTells(P, items) {
  const T = tell[P.id] = tell[P.id] || { n: 0, longest: 0, place: {}, two: {} };
  for (const it of items) if (it.opts.length > 2 && !it.multi) { const n = it.opts.length, i = it.opts.findIndex((o) => o[1]); (T.place[n] = T.place[n] || Array(n).fill(0))[i]++; const L = it.opts.map((o) => o[0].length); T.n++; if (L.every((x, k) => k === i || x < L[i] - 1)) T.longest++; }
  const by = {}; for (const it of items) if (it.opts.length === 2) { const n = (it.lab.match(/^\d+/) || [''])[0]; (by[n] = by[n] || []).push(it.opts.findIndex((o) => o[1])); }
  for (const l of Object.values(by)) if (l.length > 2) { T.two.n = (T.two.n || 0) + 1; if (new Set(l).size === 1) T.two.same = (T.two.same || 0) + 1; }
}
const FIXED = new Set(['G2-009', 'G2-658', 'G2-874', 'G2-657', 'G2-892', 'G2-925', 'G2-663', 'G2-005', 'G2-725', 'G2-728', 'G2-004', 'G2-768']);   // the options stand in a fixed order (kuka · missä · milloin); the rows are mixed
function checkTells(T, id, sec = 'tells') {
  const bad = [];
  if (T.n >= 20 && T.longest / T.n > 0.5) bad.push(`the right option is alone the longest in ${Math.round(100 * T.longest / T.n)} %`);
  for (const [n, l] of Object.entries(T.place)) { const s = l.reduce((a, b) => a + b, 0); if (s >= 60 && !FIXED.has(id) && Math.max(...l) / s > 1 / n + 0.2) bad.push(`the right option sits in place ${l.indexOf(Math.max(...l)) + 1} of ${n} in ${Math.round(100 * Math.max(...l) / s)} %`); }
  if (T.two.n && (T.two.same || 0) / T.two.n > 0.02) bad.push(`all rows of a two-choice task have the same side right in ${T.two.same} of ${T.two.n}`);
  for (const b of bad) fail(sec, id, b);
  return bad;
}

/* ---------------------------------------------------------------- 1 registry */
function registry() {
  const S = readJson('scripts/worksheet-gen/i18n/strings.fi.json'), LI = readJson('scripts/worksheet-gen/i18n/level-instructions.json'), TX = readJson('frontend/config/topics-taxonomy.json').axes['exercise-type'];
  const EP = readJson('frontend/content/teaching-graph/extra-points.json').points, TA = readJson('frontend/content/teaching-graph/type-additions.json').types;
  const title = {}; for (const [k, s] of Object.entries(S)) { const t = String(s.title || '').toLowerCase(); (title[t] = title[t] || []).push(k); }
  for (const id of IDS) {
    const t = loadType(id), F = (m) => fail('registry', id, m);
    const s = SHOP.includes(id) ? t.copyStrings(S[id], { locale: 'fi', difficulty: 1, theme: null, unit: null }) : S[id];
    if (!s) { F('no Finnish strings'); continue; }
    if (s.title.length > 70) F('title ' + s.title.length); if (!KEEP.includes(id) && (title[s.title.toLowerCase()] || []).some((k) => k !== id)) F('title also of ' + title[s.title.toLowerCase()].join(','));
    if (!KEEP.includes(id) && !SHOP.includes(id)) for (const l of [1, 2, 3]) { const x = LI[id] && LI[id][l] && LI[id][l].fi; if (!x || x.length > 70) F('level instruction ' + l); }
    const k = t.skillSentence && t.skillSentence.fi; if (!k || k.full.length < 120 || k.full.length > 170) F('description ' + (k ? k.full.length : 'none')); if (!k || k.short.length < 40 || k.short.length > 80) F('goal ' + (k ? k.short.length : 'none'));
    if ((t.ageRangeByLocale || {}).fi !== '7-9') F('age'); if (!TX[t.exerciseType] || !TX[t.exerciseType].slug.fi) F('exercise type ' + t.exerciseType);
    if (NEW.includes(id)) { const p = TA[id]; if (!p || !EP.some((x) => x.tp === p && x.grade === '2')) F('no teaching point'); if (JSON.stringify(t.onlyLocales) !== '["fi"]') F('onlyLocales'); }
  }
  if (!args.types) {
    const NEEDS = Object.fromEntries(NEW.map((id, i) => ['fi-literacy-' + (9 + i), id]));
    for (const u of readJson('frontend/content/units/lists/fi-literacy-2.json').units) for (const p of u.points) { if (p.needs && !NEEDS[p.needs]) fail('registry', u.id, 'no page for ' + p.needs); if (p.needs && NEEDS[p.needs] && !ALL[NEEDS[p.needs]]) fail('registry', u.id, 'not in the set ' + p.needs); }
  }
}

/* ---------------------------------------------------------------- 6 texts */
function texts() {
  const O = require('../data/literacy/fi-lit-2-oppiminen.js'), n = (x) => x.join(' ').split(/\s+/).length;
  O.SUJUVA.forEach((s) => { if (n(s.x) < 74 || n(s.x) > 98) fail('texts', s.t, n(s.x) + ' words'); for (const w of s.s) if (!s.x.slice(0, 5).join(' ').toLowerCase().includes(w.replace(/-/g, ''))) fail('texts', s.t, `the word ${w} is not in the first five sentences`); });
  const P = require('../data/literacy/fi-lit-2-palat.js');
  for (const w of [...P.TAVUT2, ...P.TAVUT3]) if (tavuta(w.replace(/-/g, '')).join('-') !== w) fail('texts', 'palat', `${w}: computed ${tavuta(w.replace(/-/g, '')).join('-')}`);
  const cl = Object.values(P.VIHJE); if (new Set(cl).size !== cl.length) fail('texts', 'vihje', 'one clue for two words');
  for (const [w, c] of Object.entries(P.VIHJE)) if (c.toLowerCase().includes(w.slice(0, Math.max(4, w.length - 1)))) fail('texts', 'vihje', `the clue of ${w} says the word`);
}

/* ---------------------------------------------------------------- 7 poisons */
function poisons() {
  const saved = JSON.stringify(fails), nSaved = nFail; let ok = 0, dead = [];
  const probe = (name, f) => { const r = f(); if (r) ok++; else dead.push(name); };
  const P = pageOf('G2-713', 1, 1), Q = pageOf('G2-004', 2, 1), A = pageOf('G2-006', 1, 1);
  const k = (p) => checkKeys(p, 'poison').bad.length, l = (p) => checkLanguage(p, 'poison').length;
  for (const p of [P, Q, A]) probe('clean ' + p.id, () => k(p) === 0 && l(p) === 0);
  const pick = IDS.map((id) => pageOf(id, 1, 1)).find((p) => itemsOf(p.body).some((i) => i.opts.length === 3 && !i.multi));
  probe('two right options', () => k({ ...pick, body: pick.body.replace('data-c3-right="0"', 'data-c3-right="1"') }) > 0);
  probe('an option twice', () => { const it = itemsOf(pick.body).find((i) => i.opts.length === 3 && !i.multi), w = it.opts.filter((o) => !o[1]); return k({ ...pick, body: pick.body.split(`data-c3-opt="${w[0][0].replace(/"/g, '&quot;')}"`).join(`data-c3-opt="${w[1][0].replace(/"/g, '&quot;')}"`) }) > 0; });
  probe('a wrong key', () => k({ ...pick, body: pick.body.replace(/data-c3-key="[^"]*"/, 'data-c3-key="jotakin muuta"') }) > 0);
  probe('an empty key', () => k({ ...pick, body: pick.body.replace(/data-c3-key="[^"]*"/, 'data-c3-key=""') }) > 0);
  probe('a task without calc', () => k({ ...pick, body: pick.body.replace(/ data-no-calc="[^"]*"/, '') }) > 0);
  probe('no teacher page', () => k({ ...P, back: '' }) > 0);
  probe('names out of order', () => { const p = pageOf('G2-879', 3, 1); const b = p.body.replace(/data-c3-key="[^"]*"( data-no-calc="jarjestys:1")/, 'data-c3-key="Venla"$1'); return b !== p.body && k({ ...p, body: b }) > 0; });
  probe('one statement in two groups', () => { const p = pageOf('G2-924', 2, 1); k(p); return k({ ...p, body: p.body.replace(/data-c3-key="O"/g, 'data-c3-key="V"') }) > 1; });
  probe('a wrong end mark', () => !CALC.merkki('Missä sinä asut', '.') && !CALC.merkki('Kissa nukkuu', '?') && CALC.merkki('Kissa nukkuu', '.'));
  probe('oikein and väärin to circle', () => { const o = itemsOf(pick.body).find((i) => i.opts.length === 3 && !i.multi).opts.find((x) => !x[1])[0]; return k({ ...pick, body: pick.body.split(`data-c3-opt="${o.replace(/"/g, '&quot;')}"`).join('data-c3-opt="väärin"') }) > 0; });
  probe('a hole', () => k({ ...P, body: P.body + '<p>undefined</p>' }) > 0);
  probe('one number twice', () => { const p = pageOf('G2-917', 1, 1); const b = p.body.replace(/(data-c3-key=")2(" data-no-calc="keino)/, '$11$2'); return b !== p.body && k({ ...p, body: b }) > 0; });
  const C = (kind, s, key) => CALC[kind](s, key);
  probe('syllables ok', () => C('tavuina', 'kassi', 'kas-si') && C('tavuina', 'kameli', 'ka-me-li') && tavuta('radio').join('-') === 'ra-di-o' && tavuta('aurinko').join('-') === 'au-rin-ko' && tavuta('kauniin').join('-') === 'kau-niin' && tavuta('lasken').join('-') === 'las-ken' && tavuta('hiomakone').join('-') === 'hi-o-ma-ko-ne');
  probe('a wrong syllable border', () => !C('tavuina', 'kassi', 'ka-ssi')); probe('a wrong syllable in tavut', () => !C('tavut', 'kan-ala', 'kan-ala'));
  probe('nk for ng', () => !C('nkng', 'rengas', 'nk') && C('nkng', 'rengas', 'ng')); probe('plural without ng', () => !C('monta', 'kenkä', 'kenkät'));
  probe('a long vowel keyed short', () => !C('kesto', 'banaani', 'piste') && C('kesto', 'banaani', 'viiva'));
  probe('stress not on the first syllable', () => !C('vahvin', 'taivaalla', 'vaal')); probe('a wrong count of letters', () => !C('montako', 'kissa', '7'));
  probe('parts of a compound', () => !C('osia', 'sade|vesi', '3') && !C('osat', 'sade|vesi', 'sade | vesi; väritä: sade')); probe('an order number', () => !C('jarjestys', '2', '3'));
  for (const [bad, why] of [['Odota ennen kuin syöt.', 'ennen'], ['Hän on ajan vahti.', 'wording'], ['Ympyröi oikein tai väärin.', 'O and V'], ['Hän sanoi "hei".', 'straight'], ['Tule tänne !', 'space'], ['Se maksaa 3.50 €', 'price'], ['tulen ensi Maanantaina', 'capital'], ['Lyhyen vokaalin jälkeen tulee kaksi konsonanttia.', 'rule'], ['luen and kirjoitan', 'foreign'], ['Juhla on perjantaina 9.5.2026.', 'weekday'], ['En jaksa enään.', 'misspelling'], ['kaksi  väliä', 'spaces']]) probe('language: ' + why, () => l({ ...P, body: P.body + `<p>${bad}</p>` }) > 0);
  probe('language: a true weekday', () => l({ ...P, body: P.body + '<p>Juhla on perjantaina 8.5.2026.</p>' }) === 0);
  { const c = (keys) => ({ ...PK, meta: { ...PK.meta, keys } }), PK = pageOf('G2-008', 1, 1); probe('a shifted key', () => k(c(PK.meta.keys.map((x, i) => [x[0], x[1], i ? 'ympyrä' : '']))) > k(PK)); probe('a clean key', () => k(PK) === 0); }
  probe('longest option', () => checkTells({ n: 100, longest: 60, place: {}, two: {} }, 'x', 'poison').length > 0); probe('one place', () => checkTells({ n: 100, longest: 0, place: { 3: [80, 10, 10] }, two: {} }, 'x', 'poison').length > 0); probe('one side', () => checkTells({ n: 0, longest: 0, place: {}, two: { n: 10, same: 5 } }, 'x', 'poison').length > 0);
  probe('fair tells pass', () => checkTells({ n: 99, longest: 33, place: { 3: [33, 33, 33] }, two: { n: 10 } }, 'x', 'poison').length === 0);
  probe('bank: a stranger', () => together('Pese hampaat.', 'kuutti') !== true);
  for (const x of Object.keys(fails)) delete fails[x]; Object.assign(fails, JSON.parse(saved)); nFail = nSaved;
  if (dead.length) for (const d of dead) fail('poisons', d, 'did not react');
  return ok + dead.length;
}

/* ---------------------------------------------------------------- run */
(async () => {
  registry(); texts();
  let n = 0;
  for (const id of IDS) for (const level of [1, 2, 3]) {
    const bodies = new Set(), answers = new Map();
    for (let v = 1; v <= SEEDS; v++) {
      let P; try { P = pageOf(id, level, v); } catch (e) { fail('pages', `${id} L${level}`, 'build: ' + e.message.slice(0, 120)); continue; }
      n++;
      if (KEEP.includes(id)) { if (v <= 5) { if (bodies.has(P.body)) fail('copies', `${id} L${level}`, 'two copies are the same page'); bodies.add(P.body); checkLanguage(P); } continue; }
      const { items } = checkKeys(P); countTells(P, items); if (v <= 40) checkLanguage(P);
      if (v <= 5) { if (bodies.has(P.body)) fail('copies', `${id} L${level}`, 'two copies are the same page'); bodies.add(P.body);
        const row = items.filter((i) => i.opts.length).map((i) => i.opts.findIndex((o) => o[1])).join(''); if (row.length >= 6 && id !== 'G2-768') {   // G2-768: the first syllable of a Finnish word is always the strongest
          answers.set(row, (answers.get(row) || []).concat(v)); if (answers.get(row).length > 2) fail('copies', `${id} L${level}`, `copies ${answers.get(row)} have the same answer places ${row}`); } }
    }
  }
  delete tell['G2-768'];   // the first syllable is always the strongest: that is what the page teaches
  for (const id of Object.keys(tell)) checkTells(tell[id], id);
  const np = args.types ? 0 : poisons();
  const L = Object.entries(fails); for (const [k, c] of L.slice(0, Number(args.max || 40))) console.log(`FAIL ${k}${c > 1 ? ` (${c}x)` : ''}`.slice(0, 260));
  if (args.how) for (const [h, s] of Object.entries(seenBy)) console.log(h, s.size, [...s].join(' '));
  console.log(`${IDS.length} types, ${n} pages, ${np} poisons and controls, ${nFail ? nFail + ' failures' : 'ALL PASS'}`);
  process.exit(nFail ? 1 : 0);
})();
