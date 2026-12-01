#!/usr/bin/env node
/**
 * verify-bank-word-forms.js — live fix round 8 (2026-12-01, the coordinator's ruling 4 / REVIEW-10 #148): a vocabulary fix must
 * reach every bank that stores the word apart from the vocabulary. The sv sled became «Kälke» in the vocabulary, but the letter-week
 * hunt bank still said «släde» — so the sled stayed an s-hit on K-317-2-s and -37-s and its d was still asked on K-326-35-d.
 *
 *   W1 every bank entry (data/**, the i18n drafts the banks are applied from) that ties a word to a drawing whose word changed in
 *      rounds 7 and 8 — by key, vocabKey, src, pic or theme/noun, in that language — carries the CURRENT vocabulary word (singular or
 *      plural): sv / da sled, fi earmuffs, fi rock, de evergreen, it oatmeal, en biscuit, da / no purse, sv sledding, es US, da / no
 *      Santa, fr mail-truck «Camionnette» (the coordinator's ruling), and the post-office van (image-cache/resolve.js gives that drawing the key «mail-truck»); the definite forms by key
 *      (data/nouns-articles/definite-nordic.js) and the sink-or-float rock name follow too
 *   W2 a form that is wrong in ANY context is in no bank, draft, type or lib: «korvalapput», «åka släde», «EE.UU.» (RAE «EE. UU.»),
 *      «farina d'avena», the noun «Immergrün» — the one listed exception (G2-275's word-class ambiguity list, no drawing prints it)
 *      is named with its reason. «släde» of the SLEIGH, «pung» of a coin purse, «julemanden» in running Danish are right and never
 *      flagged: W1 reads what each entry is tied to, never the bare word.
 * Every check is poisoned both ways (a planted old entry must fail; the sleigh «släde» control must pass).
 *
 *   node scripts/worksheet-gen/qa/verify-bank-word-forms.js            (real + every poison)
 *   node scripts/worksheet-gen/qa/verify-bank-word-forms.js --poison=P1
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const WG = path.resolve(__dirname, '..');
const F = (p) => path.join(WG, p);
const ALL = ['en', 'de', 'fr', 'es', 'pt', 'it', 'nl', 'sv', 'da', 'no', 'fi'];
// the words that changed (rounds 7 and 8), by key and language — the gate's OWN list, never read off the vocabulary diff
const CHANGED = { sled: ['sv', 'da'], earmuffs: ['fi'], rock: ['fi'], evergreen: ['de'], oatmeal: ['it'], biscuit: ['en'], purse: ['da', 'no'], sledding: ['sv'],
  us: ['es'], santa: ['da', 'no'], 'santa-claus': ['da', 'no'], 'mail-truck': ['fr'] };
const OLD_EVERYWHERE = ['korvalapput', 'åka släde', 'ee.uu.', "farina d'avena", 'immergrün', 'camion postal', 'camions postaux'];
const EXEMPT = { 'types/g2/G2-275-word-classes.js|immergrün': "the word-class ambiguity list (an exclusion list; no drawing prints «Immergrün» now — harmless, kept as G2-275's own history)" };
// poisons: text planted into a file as the gate reads it
const POISONS = {
  P1: ['data/b3/letter-of-the-week-levelset.json', (s) => s.replace('"sv": {', '"sv": {\n "_poison": [{ "theme": "winter", "noun": "sled", "key": "sled", "word": "släde" }],'), /^W1 /],
  P2: ['data/hm/sound-pools.json', (s) => s.replace('"src": "beach/rock",\n    "word": "Kivi"', '"src": "beach/rock",\n    "word": "Kallio"'), /^W1 /],
  P3: ['data/b3/compound-words-text.json', (s) => s.replace('"korvalaput"', '"korvalapput"'), /^W2 /],
  P4: ['data/nouns-articles/definite-nordic.js', (s) => s.replace('"sled":["kälken"]', '"sled":["släden"]'), /^W1 /],
  P6: ['MT:otto-pins-core.js', (s) => s.replace('"sv":"kälke"', '"sv":"släde"'), /^W3 /],
  P7: ['MT:pww-index-fi.json', (s) => s.replace('"s":"Kivi"', '"s":"Kallio"'), /^W3 /],
  P8: ['MT:pww-index-fr.json', (s) => s.replace('"s":"Camionnette","p":"Camionnettes","g":"f"', '"s":"Camion postal","p":"Camions postaux","g":"m"'), /^W3 /],
  P5: ['data/b3/letter-of-the-week-levelset.json', (s) => s.replace('"sv": {', '"sv": {\n "_poison": [{ "src": "post office/truck", "word": "lastbil" }],'), /^W1 /],
};
const poisonArg = (process.argv.find((a) => a.startsWith('--poison=')) || '').slice(9) || null;
const read = (rel) => {
  let s = fs.readFileSync(F(rel), 'utf8');
  if (poisonArg && POISONS[poisonArg] && POISONS[poisonArg][0] === rel) { const t = POISONS[poisonArg][1](s.replace(/\r\n/g, '\n')); if (t === s.replace(/\r\n/g, '\n')) throw new Error('poison needle gone: ' + rel); s = t; }
  return s;
};
const V = require(F('lib/b2-common.js')).vocab();
const MT = path.resolve(WG, '..', '..', 'mini tools');
const readMT = (name) => { const s = fs.readFileSync(path.join(MT, name), 'utf8'); if (poisonArg && POISONS[poisonArg] && POISONS[poisonArg][0] === 'MT:' + name) { const t = POISONS[poisonArg][1](s); if (t === s) throw new Error('poison needle gone: ' + name); return t; } return s; };
const M = require(F('image-cache/resolve.js')).manifest();
const keyOfPic = (theme, noun) => { const T = Object.keys(M.themes).find((x) => x.toLowerCase() === String(theme).toLowerCase()); const e = T && M.themes[T].nouns[noun]; return e ? String(e.vocabKey || '').toLowerCase() : null; };
const keyOfSrc = (src) => { const i = String(src).lastIndexOf('/'); return i > 0 ? keyOfPic(src.slice(0, i), src.slice(i + 1)) : null; };
const lc = (w, L) => String(w).toLocaleLowerCase(L);
function walkFiles(dir, out) { for (const f of fs.readdirSync(F(dir))) { const rel = dir + '/' + f; const st = fs.statSync(F(rel)); if (st.isDirectory()) walkFiles(rel, out); else out.push(rel); } return out; }
const locOfFile = (rel) => { const m = /(?:\.|-|\/)(en|de|fr|es|pt|it|nl|sv|da|no|fi)\.(json|js)$/.exec(rel); return m ? m[1] : null; };
function checks() {
  const f = [];
  let tied = 0, sleighSeen = 0;
  const seen = new Set();
  // W1 — the JSON banks and drafts
  const files = [...walkFiles('data', []).filter((r) => r.endsWith('.json')), ...fs.readdirSync(F('i18n')).filter((x) => /^\.draft-.*\.json$/.test(x)).map((x) => 'i18n/' + x)];
  for (const rel of files) {
    if (fs.statSync(F(rel)).size > 60e6) continue;
    let j; try { j = JSON.parse(read(rel)); } catch (e) { continue; }
    const fileLoc = locOfFile(rel);
    const walk = (o, loc) => {
      if (Array.isArray(o)) { for (const x of o) walk(x, loc); return; }
      if (!o || typeof o !== 'object') return;
      if (typeof o.word === 'string') {
        const key = (o.key || o.vocabKey) ? String(o.key || o.vocabKey).toLowerCase() : o.src ? keyOfSrc(o.src) : o.pic && o.pic.theme ? keyOfPic(o.pic.theme, o.pic.noun) : (o.theme && o.noun) ? keyOfPic(o.theme, o.noun) : null;
        const src = o.src || (o.pic && o.pic.theme ? o.pic.theme + '/' + o.pic.noun : (o.theme && o.noun ? o.theme + '/' + o.noun : null));
        const L = loc;
        if (key === 'sleigh' && L === 'sv' && lc(o.word, 'sv') === 'släde') sleighSeen++;
        const isVan = src && String(src).toLowerCase() === 'post office/truck';
        if (L && key && ((CHANGED[key] && CHANGED[key].includes(L)) || isVan)) {
          tied++;
          seen.add(rel + '|' + L + '|' + key);
          const k2 = isVan ? 'mail-truck' : key;
          const e = V[k2] && V[k2][L];
          const ok = e && [e[0], e[1]].filter(Boolean).some((w) => lc(w, L) === lc(o.word, L));
          if (!ok) f.push(`W1 ${rel} ${L} ${src || key}: «${o.word}» — the vocabulary says «${e ? e[0] : '?'}»`);
        }
      }
      for (const [k, v] of Object.entries(o)) walk(v, ALL.includes(k) ? k : loc);
    };
    walk(j, fileLoc);
  }
  // W1 — the definite forms by key, the sink-or-float rock
  {
    const s = read('data/nouns-articles/definite-nordic.js');
    const D = (new Function('module', 'exports', s + '\nreturn module.exports;'))({ exports: {} }, {}).DEFINITE;
    const WANT = { sv: { sled: 'kälken' }, da: { sled: 'kælken', purse: 'håndtasken' } };
    for (const [L, m] of Object.entries(WANT)) for (const [k, w] of Object.entries(m)) { tied++; if (!D[L] || !D[L][k] || !D[L][k].includes(w)) f.push(`W1 definite-nordic ${L} ${k}: ${JSON.stringify(D[L] && D[L][k])}, not «${w}»`); }
    if (D.no && D.no.purse && !D.no.purse.includes('vesken')) f.push('W1 definite-nordic no purse: ' + JSON.stringify(D.no.purse) + ', not «vesken»');
    const so = read('data/b6/sink-or-float.js');
    tied++; if (!/rock: \{[^}]*fi: 'kivi'/.test(so)) f.push('W1 sink-or-float: the fi rock is not «kivi»');
  }
  // (non-vacuity: the walk reads the entries this round fixed — a lost bank or a broken key lookup fails here, never a count)
  const KNOWN = ['data/b3/letter-of-the-week-levelset.json|sv|sled', 'data/b3/letter-of-the-week-levelset.json|da|sled', 'data/b3/locales/letter-of-the-week.da.json|da|sled',
    'data/hm/sound-pools.json|fi|rock', 'data/hm/sound-pools.json|fi|earmuffs', 'data/hm/sound-pools.json|en|biscuit', 'data/hmx/sound-pools.json|sv|sled', 'data/hmx/sound-pools.json|da|sled',
    'data/b3/locales/compound-words.fi.json|fi|earmuffs', 'data/b3/locales/syllable-reading.de.json|de|evergreen', 'i18n/.draft-b3-fi.json|fi|earmuffs'];
  for (const k of KNOWN) if (!seen.has(k)) f.push('W1 the walk did not read ' + k + ' (vacuous)');
  if (!sleighSeen) f.push('W1 control: the sv sleigh «släde» entry was not read (the walk lost the letter-week bank)');
  // W2 — forms wrong in any context
  {
    const re = new RegExp('(?<![\\p{L}])(' + OLD_EVERYWHERE.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')(?![\\p{L}])', 'giu');
    const roots = ['data', 'types', 'lib', 'i18n'];
    let scanned = 0;
    for (const root of roots) for (const rel of walkFiles(root, [])) {
      if (!/\.(json|js)$/.test(rel) || /\/\.landing-/.test(rel) || /picture-rules-r(4|7-data)\.js$/.test(rel) || /proper-nouns\.js$/.test(rel)) continue;
      if (fs.statSync(F(rel)).size > 60e6) continue;
      scanned++;
      const s = read(rel);
      for (const m of s.matchAll(re)) { const t = m[1].toLowerCase(); if (EXEMPT[rel + '|' + t]) continue; f.push(`W2 ${rel}: «${m[1]}» (${s.slice(Math.max(0, m.index - 40), m.index + 40).replace(/\s+/g, ' ')})`); }
    }
    if (!scanned) f.push('W2 no file scanned (vacuous)');
  }
  // W3 — the activities' own copies (mini tools): the picture index and the word-wall indexes (both regenerated from the vocabulary
  // by their builders), the mirror-chart index, and every core's baked LABELS — a changed word in its language is the vocabulary's
  {
    const want = (k, L) => { const e = V[k] && V[k][L]; return e ? [e[0], e[1]].filter(Boolean).map((w) => lc(w, L)) : []; };
    let w3 = 0;
    const keyOfMT = {};
    for (const fl of fs.readdirSync(path.join(MT, 'pictures')).filter((x) => x.endsWith('.json') && !x.startsWith('_'))) {
      const P = JSON.parse(readMT('pictures/' + fl));
      for (const [n, e] of Object.entries(P.nouns || {})) {
        keyOfMT[String(P.dir || fl.replace(/\.json$/, '')) + '/' + n] = e.key;
        for (const L of CHANGED[e.key] || []) { w3++; const lab = e.labels && e.labels[L]; if (!lab || !want(e.key, L).includes(lc(lab[0], L))) f.push(`W3 mini tools/pictures/${fl} ${n} ${L}: ${JSON.stringify(lab)}`); }
      }
    }
    for (const L of ALL) {
      const fl = 'pww-index-' + L + '.json';
      if (!fs.existsSync(path.join(MT, fl))) continue;
      for (const t of JSON.parse(readMT(fl)).themes || []) for (const c of t.c || []) if (CHANGED[c.k] && CHANGED[c.k].includes(L)) { w3++; if (!want(c.k, L).includes(lc(c.s, L))) f.push(`W3 mini tools/${fl} ${t.k}/${c.f}: «${c.s}»`); }
    }
    {
      const s = readMT('mirror-chart-index.js');
      const I = (new Function('module', s + '\nreturn module.exports;'))({ exports: {} });
      for (const [L, map] of Object.entries(I.words)) for (const [w, [idx]] of Object.entries(map)) {
        const p = I.nouns[idx]; const k = keyOfMT[p] || keyOfMT[String(p).toLowerCase().replace(/ /g, '-')];
        if (k && CHANGED[k] && CHANGED[k].includes(L)) { w3++; if (!want(k, L).includes(lc(w, L))) f.push(`W3 mini tools/mirror-chart-index.js ${L} «${w}» → ${p}`); }
      }
    }
    for (const fl of fs.readdirSync(MT).filter((x) => /-core\.js$/.test(x))) {
      const m = /var LABELS = (\{.*?\});\n/s.exec(readMT(fl));
      if (!m) continue;
      let Lb; try { Lb = JSON.parse(m[1]); } catch (e) { continue; }
      for (const [p, byL] of Object.entries(Lb)) {
        const i = p.lastIndexOf('/'), k = keyOfPic(p.slice(0, i), p.slice(i + 1));
        for (const L of CHANGED[k] || []) if (byL[L] != null) { w3++; if (!want(k, L).includes(lc(byL[L], L))) f.push(`W3 mini tools/${fl} LABELS ${p} ${L}: «${byL[L]}»`); }
      }
    }
    if (w3 < 1) f.push('W3 no activity copy of a changed word was read (vacuous)');
  }
  return f;
}
if (poisonArg) {
  const fails = checks();
  const want = POISONS[poisonArg][2];
  const hit = fails.filter((x) => want.test(x));
  console.log(`poison ${poisonArg}: ${hit.length ? 'CAUGHT' : 'NOT CAUGHT'} (${hit.length} / ${fails.length})${hit.length ? ' — ' + hit[0].slice(0, 140) : ''}`);
  process.exit(hit.length ? 1 : 0);
}
const fails = checks();
for (const x of fails) console.log('FAIL', x);
let pOk = 0;
for (const p of Object.keys(POISONS)) {
  let code = 0, out = '';
  try { out = execFileSync(process.execPath, [__filename, '--poison=' + p], { stdio: ['ignore', 'pipe', 'pipe'] }).toString(); } catch (e) { code = e.status; out = String(e.stdout || ''); }
  if (code === 1) pOk++; else console.log('POISON NOT CAUGHT', p, out.trim().slice(0, 160));
}
console.log(`verify-bank-word-forms: ${fails.length ? 'FAIL' : 'PASS'} (${fails.length} findings) · poisons caught ${pOk}/${Object.keys(POISONS).length}`);
process.exit(fails.length || pOk !== Object.keys(POISONS).length ? 1 : 0);
