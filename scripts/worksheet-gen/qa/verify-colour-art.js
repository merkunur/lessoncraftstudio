#!/usr/bin/env node
/**
 * verify-colour-art.js — the gate of the round-10 overlay (lib/colour-art.js, tools/colour-art.js; design:
 * livefix-1130/r10/INTEGRATION.md). It never writes a review into data/art/colour-art.json: every reviewed case runs in a child
 * process on a TEMPORARY fixture (LCS_COLOUR_ART_FILE), deleted afterwards.
 *
 * Part A — the installed overlay, NON-VACUITY FIRST: the list has entries (redraws AND new drawings), each overlay render is on
 *   disk at both sizes with the SHA-1 it was installed with, each drawing still matches its lock (docs/makers/art-lock-<set>.json),
 *   each review is well formed (a language of the 11, roles of the read sheets or "*").
 * Part B — what the overlay does, in "worlds" (child processes): `none` (no colour art at all), `real` (the installed list, as
 *   it stands), `read` (a fixture: the real list + passed reviews on chosen drawings), and poisons — worlds where the rule
 *   under test is broken on purpose (by data, or by replacing one function of the module the rule calls).
 *   Every check has a world where it must PASS and a poisoned world where it must FAIL; a check that cannot fail, or that does
 *   not pass, fails the gate. Checks: with no passed read the rules answer exactly as without colour art (askPics / namedPic
 *   hashes over every drawing × 11 languages); a redraw keeps its library file name and points at the overlay render in Node; a
 *   picture refusal (named otherwise, asked-name, article picture reason, picture-refusals, the B2 plum fault, a retired
 *   picture) is lifted ONLY in the language — and the role — whose read passed; a WORD refusal (two regional names, a mass noun
 *   on an article page) never is; a new drawing appears only after its read, only in that language and role; the OLD drawings
 *   of a lifted B2 key stay refused.
 *
 *   node scripts/worksheet-gen/qa/verify-colour-art.js
 */
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const crypto = require('crypto');
const { spawnSync } = require('child_process');

const WG = path.join(__dirname, '..');
const REPO = path.join(WG, '..', '..');
const DATA = path.join(WG, 'data', 'art', 'colour-art.json');
const L = ['en', 'de', 'fr', 'es', 'pt', 'it', 'nl', 'sv', 'da', 'no', 'fi'];
const ROLES = new Set(['*', 'printed under its word', 'article page', 'letter', 'sound', 'rhyme', 'digraph', 'spelling']);
const sha1 = (b) => crypto.createHash('sha1').update(b).digest('hex');

// ── the child: one world, every probe ───────────────────────────────────────────────────────────────────────────────────
function probe(poison) {
  const CA = require('../lib/colour-art.js');
  const R4 = require('../lib/picture-rules-r4.js');
  if (poison === 'wordoff') CA.wordWhy = () => false;               // a lift that forgets the word reasons
  if (poison === 'liftall') CA.redrawn = () => true;                // a lift that ignores language and role
  if (poison === 'bunkey') R4.ASK_KEYS.de.delete('bun');            // the regional-name refusal gone
  const R = require('../image-cache/resolve.js');
  const PR = require('../lib/picture-refusals.js');
  const B2 = require('../lib/b2-common.js');
  const M = R.manifest();
  const raw = JSON.parse(fs.readFileSync(path.join(WG, 'cache', 'manifest.json'), 'utf8')).themes;
  const vk = (t, n) => (M.themes[t] && M.themes[t].nouns[n] && M.themes[t].nouns[n].vocabKey) || null;
  const out = {};
  const p = (name, fn) => { try { out[name] = fn(); } catch (e) { out[name] = 'THROW ' + String(e.message).slice(0, 120); } };
  p('on', () => CA.on());
  p('ask_hash', () => sha1(JSON.stringify(L.map((l) => Object.entries(R4.askPics(l)).sort()))));
  p('named_hash', () => {
    const h = crypto.createHash('sha1');
    for (const t of Object.keys(raw).sort()) for (const n of Object.keys(raw[t].nouns).sort()) for (const l of L) h.update(R4.namedPic(t, n, l, raw[t].nouns[n].vocabKey) ? '1' : '0');
    return h.digest('hex');
  });
  p('fileuri_overlay', () => /[\\/]cache[\\/]overlay[\\/]/.test(decodeURIComponent(B2.fileUri('accessories', 'barrette'))));
  p('fileuri_lib', () => /[\\/]cache[\\/]overlay[\\/]/.test(decodeURIComponent(B2.fileUri('animals', 'bat'))));
  p('names_kept', () => {
    let ok = 0;
    for (const [k, e] of Object.entries(CA.entries())) {
      const j = k.indexOf('/'), t = k.slice(0, j), n = k.slice(j + 1);
      if (e.kind === 'redraw') { if (!raw[t] || !raw[t].nouns[n] || raw[t].nouns[n].files[0] !== e.file) return false; ok++; }
      else if (raw[t] && raw[t].nouns[n]) return false;
    }
    return ok > 0;
  });
  p('barrette_fr_named', () => R4.namedPic('accessories', 'barrette', 'fr', vk('accessories', 'barrette')));
  p('barrette_de_named', () => R4.namedPic('accessories', 'barrette', 'de', vk('accessories', 'barrette')));
  p('fig_en_ask', () => !!R4.askPics('en')['fruits/fig']);
  p('bun_de_ask', () => !!R4.askPics('de')['bakery/bun']);
  p('domino_article', () => R4.articlePic('toys', 'domino', 'en', false, 1));
  p('juice_article', () => R4.articlePic('breakfast', 'juice', 'en', false, 1));
  p('rain_refused_de', () => PR.refusedPicture('spring', 'rain', 'de'));
  // (labelSafeNouns asks it while a page builds: the page's language decides)
  p('picnic_retired', () => CA.withPage('K-324', 'en', () => R.retiredPicture('activities', 'picnic')));
  p('picnic_retired_de', () => CA.withPage('K-324', 'de', () => R.retiredPicture('activities', 'picnic')));
  p('picnic_safe_en', () => CA.withPage('K-324', 'en', () => R.labelSafeNouns('activities').some((x) => x.noun === 'picnic')));
  p('louse_manifest', () => !!M.themes['insects and bugs'].nouns.louse);
  p('louse_unread_no_rhyme', () => CA.withPage('G1-343', 'no', () => CA.unread('insects and bugs', 'louse', 'no')));
  p('louse_unread_no_letter', () => CA.withPage('K-317', 'no', () => CA.unread('insects and bugs', 'louse', 'no')));
  p('louse_unread_de_rhyme', () => CA.withPage('G1-343', 'de', () => CA.unread('insects and bugs', 'louse', 'de')));
  p('plum_excluded_de', () => B2.excluded('plum', 'de'));
  p('plum_tree_refused_de', () => B2.excluded('plum', 'de') || B2.picExcluded('tree', 'plum', 'de'));
  return out;
}
if (process.argv[2] === '--probe') { process.stdout.write(JSON.stringify(probe(process.argv[3] || '')) + '\n'); return; }

// ── part A ───────────────────────────────────────────────────────────────────────────────────────────────────────────────
function partA(d, overlayRoot, locks) {
  const f = [];
  const E = Object.entries((d && d.entries) || {});
  if (E.length < 250) f.push(`A1 only ${E.length} overlay entries (expected the 283 round-10 drawings)`);
  const kinds = new Set(E.map(([, e]) => e.kind));
  if (!kinds.has('redraw') || !kinds.has('new')) f.push('A2 the list lacks redraws or new drawings: ' + [...kinds].join(','));
  for (const [k, e] of E) {
    const j = k.indexOf('/'), t = k.slice(0, j);
    for (const [dir, key] of [['themes', '3x'], ['themes-512', '512']]) {
      const p = path.join(overlayRoot, dir, t, e.file || '');
      if (!e.file || !fs.existsSync(p)) { f.push(`A3 ${k}: overlay ${dir} render missing`); continue; }
      if (!e.render || sha1(fs.readFileSync(p)) !== e.render[key]) f.push(`A3 ${k}: overlay ${dir} render differs from the one installed`);
    }
    const lock = locks[e.set];
    if (!lock || lock.files[k] !== e.svgSha1) f.push(`A4 ${k}: not the drawing its ${e.set} lock holds`);
    if (!e.derived || !Array.isArray(e.derived.extent) || !e.derived.ink) f.push(`A5 ${k}: no measured extent / ink box`);
    for (const [lang, roles] of Object.entries(e.review || {})) {
      if (!L.includes(lang) || !Array.isArray(roles) || roles.some((r) => !ROLES.has(r))) f.push(`A6 ${k}: a malformed review ${lang}: ${JSON.stringify(roles)}`);
    }
  }
  return f;
}
const real = JSON.parse(fs.readFileSync(DATA, 'utf8'));
const OVERLAY = path.join(WG, 'cache', 'overlay');
const locks = Object.fromEntries(['colour', 'bw'].map((s) => [s, JSON.parse(fs.readFileSync(path.join(REPO, 'docs', 'makers', `art-lock-${s}.json`), 'utf8'))]));
let fails = 0;
const report = (ok, msg) => { console.log((ok ? 'ok   ' : 'FAIL ') + msg); if (!ok) fails++; };
const a = partA(real, OVERLAY, locks);
report(a.length === 0, `A non-vacuity: ${Object.keys(real.entries).length} overlay entries, renders + locks + reviews checked` + (a.length ? '\n     ' + a.slice(0, 8).join('\n     ') : ''));
// part A poisons: each must make part A fail
const clone = (x) => JSON.parse(JSON.stringify(x));
const someKey = Object.keys(real.entries)[0];
const aPoisons = {
  'an empty list': () => ({ entries: {} }),
  'a render that changed': () => { const d = clone(real); d.entries[someKey].render['512'] = '0'.repeat(40); return d; },
  'a drawing not its lock': () => { const d = clone(real); d.entries[someKey].svgSha1 = '0'.repeat(40); return d; },
  'a malformed review': () => { const d = clone(real); d.entries[someKey].review = { xx: ['everything'] }; return d; },
  'no measured ink box': () => { const d = clone(real); delete d.entries[someKey].derived; return d; },
};
for (const [name, mk] of Object.entries(aPoisons)) report(partA(mk(), OVERLAY, locks).length > 0, `A poison caught: ${name}`);

// ── part B: worlds ───────────────────────────────────────────────────────────────────────────────────────────────────────
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'verify-colour-art-'));
const fixture = (name, edit) => { const d = clone(real); edit(d.entries); const f = path.join(TMP, name + '.json'); fs.writeFileSync(f, JSON.stringify(d)); return f; };
const must = (E, k) => { if (!E[k]) throw new Error('the fixture needs ' + k + ' in colour-art.json'); return E[k]; };
const READ = (E) => {
  must(E, 'accessories/barrette').review = { fr: ['*'] };
  must(E, 'fruits/fig').review = { en: ['*'] };
  must(E, 'bakery/bun').review = { de: ['*'] };
  must(E, 'toys/domino').review = { en: ['article page'] };
  must(E, 'breakfast/juice').review = { en: ['article page'] };
  must(E, 'spring/rain').review = { de: ['*'] };
  must(E, 'insects and bugs/louse').review = { no: ['rhyme'] };
  must(E, 'activities/picnic').review = { en: ['*'] };
  must(E, 'fruits/plum').review = { de: ['*'] };
};
const WORLDS = {
  none: { file: path.join(TMP, 'absent.json') },
  real: { file: DATA },
  // the real list with every review cleared: the world before any native read (the real file carries passed reads since 2026-12-06)
  empty: { file: fixture('empty', (E) => { for (const e of Object.values(E)) if (e && typeof e === 'object') e.review = {}; }) },
  read: { file: fixture('read', READ) },
  // poisons
  wordoff: { file: fixture('read2', READ), poison: 'wordoff' },
  liftall: { file: fixture('read3', READ), poison: 'liftall' },
  bunkey: { file: fixture('read4', READ), poison: 'bunkey' },
  louseall: { file: fixture('louseall', (E) => { READ(E); E['insects and bugs/louse'].review = { no: ['rhyme', 'letter'], de: ['rhyme'] }; }) },
  treeplum: { file: fixture('treeplum', (E) => { READ(E); E['tree/plum'] = { ...clone(E['fruits/plum']), review: { de: ['*'] } }; }) },
  renamed: { file: fixture('renamed', (E) => { must(E, 'accessories/barrette').file = 'renamed@3x.webp'; E['animals/bat'] = { ...clone(E['accessories/barrette']), file: 'bat@3x.webp' }; }) },
};
const res = {};
for (const [w, cfg] of Object.entries(WORLDS)) {
  const r = spawnSync(process.execPath, [__filename, '--probe', cfg.poison || ''], { env: { ...process.env, LCS_COLOUR_ART_FILE: cfg.file }, encoding: 'utf8', maxBuffer: 1 << 26 });
  const line = (r.stdout || '').trim().split('\n').pop();
  try { res[w] = JSON.parse(line); } catch (e) { report(false, `world ${w}: the probe did not run (${(r.stderr || '').trim().split('\n').slice(-2).join(' | ')})`); res[w] = {}; }
}
fs.rmSync(TMP, { recursive: true, force: true });
const val = (w, p) => res[w][p];
// [check, probe, pass world → expected, poison world (must NOT give the expected value)]; `eq` = compare with another world
const CHECKS = [
  ['no passed read: on() is false', 'on', 'empty', false, 'read'],
  ['no passed read: askPics answers as with no colour art', 'ask_hash', 'empty', { eq: 'none' }, 'read'],
  ['no passed read: namedPic answers as with no colour art (every drawing × 11)', 'named_hash', 'empty', { eq: 'none' }, 'read'],
  ['a redraw points at its overlay render (Node)', 'fileuri_overlay', 'real', true, 'none'],
  ['a drawing with no redraw keeps the library file', 'fileuri_lib', 'real', false, 'renamed'],
  ['a redraw keeps the library file name; a new noun is new', 'names_kept', 'real', true, 'renamed'],
  ['named otherwise: lifted where the read passed (fr)', 'barrette_fr_named', 'read', false, 'empty'],
  ['named otherwise: kept in a language whose read did not pass (de)', 'barrette_de_named', 'read', true, 'liftall'],
  ['asked name, picture reason: lifted (en fig)', 'fig_en_ask', 'read', false, 'empty'],
  ['asked name, WORD reason (two regional names): never lifted (de bun)', 'bun_de_ask', 'read', true, 'bunkey'],
  ['article page, picture reason: lifted in its role (en domino)', 'domino_article', 'read', false, 'empty'],
  ['article page, WORD reason (mass noun): never lifted (en juice)', 'juice_article', 'read', true, 'wordoff'],
  ['picture refusal: lifted where the read passed (de rain)', 'rain_refused_de', 'read', false, 'empty'],
  ['a retired picture stays off until its read (picnic, en page)', 'picnic_retired', 'empty', true, 'read'],
  ['a retired picture comes back where its read passed (en page)', 'picnic_retired', 'read', false, 'empty'],
  ['... and only there (de page)', 'picnic_retired_de', 'read', true, 'liftall'],
  ['... so an en page may pick it (labelSafeNouns)', 'picnic_safe_en', 'read', true, 'empty'],
  ['a new drawing is absent until read (louse)', 'louse_manifest', 'empty', false, 'read'],
  ['a new drawing appears in the role its read passed (no rhyme)', 'louse_unread_no_rhyme', 'read', false, 'empty'],
  ['a new drawing stays out of another role (no letter)', 'louse_unread_no_letter', 'read', true, 'louseall'],
  ['a new drawing stays out of another language (de rhyme)', 'louse_unread_de_rhyme', 'read', true, 'louseall'],
  ['the B2 picture fault (plum) is lifted where its redraw passed', 'plum_excluded_de', 'read', false, 'empty'],
  ['the OLD drawings of a lifted B2 key stay refused (tree/plum)', 'plum_tree_refused_de', 'read', true, 'treeplum'],
];
for (const [name, p, pw, exp, poisonW] of CHECKS) {
  const want = exp && exp.eq ? val(exp.eq, p) : exp;
  const got = val(pw, p);
  const vacuous = got === undefined || want === undefined || String(got).startsWith('THROW') || String(want).startsWith('THROW');
  report(!vacuous && got === want, `${name} [${pw}: ${JSON.stringify(got)}]`);
  const pg = val(poisonW, p);
  report(pg !== undefined && pg !== want, `   poison caught (${poisonW}: ${JSON.stringify(pg)})`);
}
console.log(fails ? `\nverify-colour-art: ${fails} FAILED` : `\nverify-colour-art: all ${CHECKS.length * 2 + 1 + Object.keys(aPoisons).length} assertions passed (each poisoned)`);
process.exitCode = fails ? 1 : 0;
