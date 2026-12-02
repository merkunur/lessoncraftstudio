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
 *   (round 10b, REVIEW-13 and the coordinator's rulings) the drawings that changed word: winter/hat is the bobble cap — the key
 *      beanie (de «Mütze», fi «Pipo»); music/singer is a woman — the key female-singer (de «Sängerin», fr «Chanteuse», pt «Cantora»,
 *      nl «Zangeres»); pt camping/log «Tronco». An entry tied to one of the renamed DRAWINGS is read under the drawing's key, never
 *      under the key it once copied («singer»): occupations/singer, a man, keeps «Sänger» (the must-pass poison P12).
 * Every check is poisoned both ways (a planted old entry must fail; the sleigh «släde» control and the man's «Sänger» must pass).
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
  us: ['es'], santa: ['da', 'no'], 'santa-claus': ['da', 'no'], 'mail-truck': ['fr'],
  // (round 10b) REVIEW-13
  'female-singer': ['de', 'fr', 'pt', 'nl', 'sv'], beanie: ['de', 'fi'], log: ['pt'],
  // (round 10b) REVIEW-14's confirmed words
  stapler: ['de'], doughnut: ['pt'], donut: ['pt'], basketball: ['sv'], 'stovetop-kettle': ['de', 'nl', 'sv', 'da', 'no', 'fi'] };
// the mini-tools copies (W3) keep the round 7 / 8 words; the round-10b drawings are W4's (a sweep of its own: see W4)
const CHANGED_MT = Object.fromEntries(Object.entries(CHANGED).filter(([k]) => !['female-singer', 'beanie', 'log', 'stapler', 'doughnut', 'donut', 'basketball', 'stovetop-kettle'].includes(k)));
// W4 (round 10b) the mini-tools copies of the three re-worded DRAWINGS not yet swept — file|drawing|language[|word]; a ratchet: the
// list may only shrink (the sweep removes its lines), and a copy that is not on it fails. Measured 2026-12-02 (r10/gate-wf10b-mt.js).
const W4_DRAWINGS = { 'music/singer': ['female-singer', ['de', 'fr', 'pt', 'nl', 'es', 'it', 'sv']], 'winter/hat': ['beanie', ['en', 'de', 'fr', 'es', 'pt', 'it', 'nl', 'sv', 'da', 'no', 'fi']], 'camping/log': ['log', ['pt']],
  // (round 10b, REVIEW-14)
  'classroom/stapler': ['stapler', ['de']], 'bakery/doughnut': ['doughnut', ['pt']], 'at the supermarket/donut': ['donut', ['pt']], 'breakfast/donut': ['donut', ['pt']], 'desserts and sweets/donut': ['donut', ['pt']], 'activities/basketball': ['basketball', ['sv']], 'camping/kettle': ['stovetop-kettle', ['de', 'nl', 'sv', 'da', 'no', 'fi']] };
const PENDING_MT_10B = new Set(["pictures/activities.json|activities/basketball|sv","pictures/at-the-supermarket.json|at the supermarket/donut|pt","pictures/bakery.json|bakery/doughnut|pt","pictures/breakfast.json|breakfast/donut|pt","pictures/camping.json|camping/kettle|de","pictures/camping.json|camping/kettle|nl","pictures/camping.json|camping/kettle|sv","pictures/camping.json|camping/kettle|da","pictures/camping.json|camping/kettle|no","pictures/camping.json|camping/kettle|fi","pictures/camping.json|camping/log|pt","pictures/classroom.json|classroom/stapler|de","pictures/desserts-and-sweets.json|desserts and sweets/donut|pt","pictures/music.json|music/singer|de","pictures/music.json|music/singer|fr","pictures/music.json|music/singer|es","pictures/music.json|music/singer|pt","pictures/music.json|music/singer|it","pictures/music.json|music/singer|nl","pictures/music.json|music/singer|sv","pictures/winter.json|winter/hat|en","pictures/winter.json|winter/hat|de","pictures/winter.json|winter/hat|fr","pictures/winter.json|winter/hat|es","pictures/winter.json|winter/hat|pt","pictures/winter.json|winter/hat|it","pictures/winter.json|winter/hat|nl","pictures/winter.json|winter/hat|sv","pictures/winter.json|winter/hat|da","pictures/winter.json|winter/hat|no","pictures/winter.json|winter/hat|fi","pww-index-en.json|winter/hat|en","pww-index-de.json|camping/kettle|de","pww-index-de.json|classroom/stapler|de","pww-index-de.json|music/singer|de","pww-index-de.json|winter/hat|de","pww-index-fr.json|music/singer|fr","pww-index-fr.json|winter/hat|fr","pww-index-es.json|winter/hat|es","pww-index-pt.json|bakery/doughnut|pt","pww-index-pt.json|breakfast/donut|pt","pww-index-pt.json|camping/log|pt","pww-index-pt.json|music/singer|pt","pww-index-pt.json|winter/hat|pt","pww-index-it.json|winter/hat|it","pww-index-nl.json|camping/kettle|nl","pww-index-nl.json|music/singer|nl","pww-index-nl.json|winter/hat|nl","pww-index-sv.json|activities/basketball|sv","pww-index-sv.json|camping/kettle|sv","pww-index-sv.json|music/singer|sv","pww-index-sv.json|winter/hat|sv","pww-index-da.json|camping/kettle|da","pww-index-da.json|winter/hat|da","pww-index-no.json|camping/kettle|no","pww-index-no.json|winter/hat|no","pww-index-fi.json|camping/kettle|fi","pww-index-fi.json|winter/hat|fi","otto-pins-core.js|camping/log|pt","picture-story-core.js|winter/hat|en","picture-story-core.js|winter/hat|de","picture-story-core.js|winter/hat|fr","picture-story-core.js|winter/hat|es","picture-story-core.js|winter/hat|pt","picture-story-core.js|winter/hat|it","picture-story-core.js|winter/hat|nl","picture-story-core.js|winter/hat|sv","picture-story-core.js|winter/hat|da","picture-story-core.js|winter/hat|no","picture-story-core.js|winter/hat|fi","mirror-chart-index.js|classroom/stapler|de|hefter","mirror-chart-index.js|music/singer|de|sänger","mirror-chart-index.js|music/singer|fr|chanteur","mirror-chart-index.js|music/singer|fr|chanteurs","mirror-chart-index.js|at the supermarket/donut|pt|rosquinha","mirror-chart-index.js|at the supermarket/donut|pt|rosquinhas","mirror-chart-index.js|music/singer|pt|cantor","mirror-chart-index.js|music/singer|pt|cantores","mirror-chart-index.js|camping/log|pt|tora","mirror-chart-index.js|camping/log|pt|toras","mirror-chart-index.js|music/singer|nl|zanger","mirror-chart-index.js|music/singer|nl|zangers","mirror-chart-index.js|music/singer|sv|sångare"]);
// the drawings that took another key (image-cache/resolve.js RENAMED_PICTURES): an entry tied to one is read under the DRAWING's key
const RENAMED_SRC = { 'post office/truck': 'mail-truck', 'winter/hat': 'beanie', 'music/singer': 'female-singer', 'camping/kettle': 'stovetop-kettle' };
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
  P14: ['MT:otto-pins-core.js', (s) => s.replace('var LABELS = {', 'var LABELS = {"music/singer":{"nl":"zanger"},'), /^W4 /],
  P5: ['data/b3/letter-of-the-week-levelset.json', (s) => s.replace('"sv": {', '"sv": {\n "_poison": [{ "src": "post office/truck", "word": "lastbil" }],'), /^W1 /],
  // (round 10b) the woman's old word back in the de letter-week bank; the pt log's old word back; the sound-pools decoy; the bobble cap
  // tied by its OLD key and word
  P9: ['data/b3/letter-of-the-week-levelset.json', (s) => s.replace('"word": "Sängerin"', '"word": "Sänger"'), /^W1 .*Sänger/],
  P10: ['data/b3/letter-of-the-week-levelset.json', (s) => s.replace('"word": "tronco"', '"word": "tora"'), /^W1 .*tora/],
  P11: ['data/hmx/sound-pools.json', (s) => s.replace('"word": "Sängerin"', '"word": "Sänger"'), /^W1 .*Sänger/],
  P13: ['data/b3/letter-of-the-week-levelset.json', (s) => s.replace('"de": {', '"de": {\n "_poison": [{ "theme": "winter", "noun": "hat", "key": "hat", "word": "Hut" }],'), /^W1 .*Hut/],
  // (must PASS: the man of occupations/singer keeps «Sänger» — the rename reaches the woman only)
  P12: ['data/b3/letter-of-the-week-levelset.json', (s) => s.replace('"de": {', '"de": {\n "_poison": [{ "theme": "occupations", "noun": "singer", "key": "singer", "word": "Sänger" }],'), /^W1 /, 'pass'],
};
let W4_PENDING = null;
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
        const src = o.src || (o.pic && o.pic.theme ? o.pic.theme + '/' + o.pic.noun : (o.theme && o.noun ? o.theme + '/' + o.noun : null));
        const renamed = src ? RENAMED_SRC[String(src).toLowerCase()] : null;
        const key = renamed || ((o.key || o.vocabKey) ? String(o.key || o.vocabKey).toLowerCase() : o.src ? keyOfSrc(o.src) : o.pic && o.pic.theme ? keyOfPic(o.pic.theme, o.pic.noun) : (o.theme && o.noun) ? keyOfPic(o.theme, o.noun) : null);
        const L = loc;
        if (key === 'sleigh' && L === 'sv' && lc(o.word, 'sv') === 'släde') sleighSeen++;
        const isVan = renamed === 'mail-truck';
        if (L && key && ((CHANGED[key] && CHANGED[key].includes(L)) || isVan)) {
          tied++;
          seen.add(rel + '|' + L + '|' + key);
          const k2 = key;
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
    'data/b3/locales/compound-words.fi.json|fi|earmuffs', 'data/b3/locales/syllable-reading.de.json|de|evergreen', 'i18n/.draft-b3-fi.json|fi|earmuffs',
    // (round 10b) the woman singer, the pt log
    'data/b3/letter-of-the-week-levelset.json|de|female-singer', 'data/b5/digraphs-levelset.json|de|female-singer', 'data/hmx/sound-pools.json|de|female-singer', 'data/b3/letter-of-the-week-levelset.json|pt|log',
    // (round 10b, REVIEW-14) the woman singer's sv word
    'data/b3/locales/spelling-rules.sv.json|sv|female-singer', 'data/hmx/sound-pools.json|sv|female-singer'];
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
        for (const L of CHANGED_MT[e.key] || []) { w3++; const lab = e.labels && e.labels[L]; if (!lab || !want(e.key, L).includes(lc(lab[0], L))) f.push(`W3 mini tools/pictures/${fl} ${n} ${L}: ${JSON.stringify(lab)}`); }
      }
    }
    for (const L of ALL) {
      const fl = 'pww-index-' + L + '.json';
      if (!fs.existsSync(path.join(MT, fl))) continue;
      for (const t of JSON.parse(readMT(fl)).themes || []) for (const c of t.c || []) if (CHANGED_MT[c.k] && CHANGED_MT[c.k].includes(L)) { w3++; if (!want(c.k, L).includes(lc(c.s, L))) f.push(`W3 mini tools/${fl} ${t.k}/${c.f}: «${c.s}»`); }
    }
    {
      const s = readMT('mirror-chart-index.js');
      const I = (new Function('module', s + '\nreturn module.exports;'))({ exports: {} });
      for (const [L, map] of Object.entries(I.words)) for (const [w, [idx]] of Object.entries(map)) {
        const p = I.nouns[idx]; const k = keyOfMT[p] || keyOfMT[String(p).toLowerCase().replace(/ /g, '-')];
        if (k && CHANGED_MT[k] && CHANGED_MT[k].includes(L)) { w3++; if (!want(k, L).includes(lc(w, L))) f.push(`W3 mini tools/mirror-chart-index.js ${L} «${w}» → ${p}`); }
      }
    }
    for (const fl of fs.readdirSync(MT).filter((x) => /-core\.js$/.test(x))) {
      const m = /var LABELS = (\{.*?\});\n/s.exec(readMT(fl));
      if (!m) continue;
      let Lb; try { Lb = JSON.parse(m[1]); } catch (e) { continue; }
      for (const [p, byL] of Object.entries(Lb)) {
        const i = p.lastIndexOf('/'), k = keyOfPic(p.slice(0, i), p.slice(i + 1));
        for (const L of CHANGED_MT[k] || []) if (byL[L] != null) { w3++; if (!want(k, L).includes(lc(byL[L], L))) f.push(`W3 mini tools/${fl} LABELS ${p} ${L}: «${byL[L]}»`); }
      }
    }
    if (w3 < 1) f.push('W3 no activity copy of a changed word was read (vacuous)');
  }
  // W4 — the round-10b debt in the activities (see PENDING_MT_10B): every copy of the three drawings, by DRAWING
  {
    const same = (a, b) => lc(a, 'en') === lc(b, 'en');
    const found = new Set();
    const wantOf = (p, L) => { const d = W4_DRAWINGS[p]; return d && d[1].includes(L) ? V[d[0]][L] : null; };
    for (const fl of fs.readdirSync(path.join(MT, 'pictures')).filter((x) => x.endsWith('.json') && !x.startsWith('_'))) {
      const P = JSON.parse(readMT('pictures/' + fl)); const dir = P.dir || fl.replace(/\.json$/, '');
      for (const [n, e] of Object.entries(P.nouns || {})) { const p = (dir + '/' + n).toLowerCase(); for (const L of ALL) { const w = wantOf(p, L); if (!w) continue; const lab = e.labels && e.labels[L]; if (!lab || !same(lab[0], w[0]) || (lab[2] || '') !== (w[2] || '')) found.add('pictures/' + fl + '|' + p + '|' + L); } }
    }
    for (const L of ALL) { const fl = 'pww-index-' + L + '.json'; if (!fs.existsSync(path.join(MT, fl))) continue; for (const t of JSON.parse(readMT(fl)).themes || []) for (const c of t.c || []) { const p = (t.k + '/' + c.f).toLowerCase(); const w = wantOf(p, L); if (w && !same(c.s, w[0])) found.add(fl + '|' + p + '|' + L); } }
    for (const fl of fs.readdirSync(MT).filter((x) => /-core\.js$/.test(x))) { const m = /var LABELS = (\{.*?\});\n/s.exec(readMT(fl)); if (!m) continue; let Lb; try { Lb = JSON.parse(m[1]); } catch (e) { continue; } for (const [p0, byL] of Object.entries(Lb)) { const p = p0.toLowerCase(); for (const L of ALL) { const w = wantOf(p, L); if (w && byL[L] != null && !same(byL[L], w[0]) && !same(byL[L], w[1])) found.add(fl + '|' + p + '|' + L); } } }
    { const I = (new Function('module', readMT('mirror-chart-index.js') + '\nreturn module.exports;'))({ exports: {} }); for (const [L, map] of Object.entries(I.words)) for (const [w0, [idx]] of Object.entries(map)) { const p = String(I.nouns[idx]).toLowerCase(); const w = wantOf(p, L); if (w && !same(w0, w[0]) && !same(w0, w[1])) found.add('mirror-chart-index.js|' + p + '|' + L + '|' + w0); } }
    for (const x of found) if (!PENDING_MT_10B.has(x)) f.push('W4 a new activity copy of a round-10b drawing with the old word: ' + x);
    if (!found.size && PENDING_MT_10B.size) f.push('W4 the walk found none of the ' + PENDING_MT_10B.size + ' pending copies (vacuous — or the sweep is done: empty PENDING_MT_10B)');
    W4_PENDING = [found.size, PENDING_MT_10B.size];
  }
  return f;
}
if (poisonArg) {
  const fails = checks();
  const want = POISONS[poisonArg][2];
  const hit = fails.filter((x) => want.test(x));
  // (a 'pass' poison is caught when it finds NOTHING: exit 1 tells the runner the control held)
  if (POISONS[poisonArg][3] === 'pass') { console.log(`poison ${poisonArg} (must pass): ${hit.length ? 'WRONGLY FLAGGED — ' + hit[0].slice(0, 140) : 'PASSES'}`); process.exit(hit.length ? 0 : 1); }
  console.log(`poison ${poisonArg}: ${hit.length ? 'CAUGHT' : 'NOT CAUGHT'} (${hit.length} / ${fails.length})${hit.length ? ' — ' + hit[0].slice(0, 140) : ''}`);
  process.exit(hit.length ? 1 : 0);
}
const fails = checks();
for (const x of fails) console.log('FAIL', x);
if (W4_PENDING) console.log(`W4 the round-10b drawings in the activities: ${W4_PENDING[0]} copies pending (frozen list ${W4_PENDING[1]}) — the mini-tools sweep`);
let pOk = 0;
for (const p of Object.keys(POISONS)) {
  let code = 0, out = '';
  try { out = execFileSync(process.execPath, [__filename, '--poison=' + p], { stdio: ['ignore', 'pipe', 'pipe'] }).toString(); } catch (e) { code = e.status; out = String(e.stdout || ''); }
  if (code === 1) pOk++; else console.log('POISON NOT CAUGHT', p, out.trim().slice(0, 160));
}
console.log(`verify-bank-word-forms: ${fails.length ? 'FAIL' : 'PASS'} (${fails.length} findings) · poisons caught ${pOk}/${Object.keys(POISONS).length}`);
process.exit(fails.length || pOk !== Object.keys(POISONS).length ? 1 : 0);
