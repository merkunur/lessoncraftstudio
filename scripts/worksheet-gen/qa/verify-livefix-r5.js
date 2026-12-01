#!/usr/bin/env node
/**
 * Live fix round 5 (2026-11-30, the coordinator's third pass): one gate for the source fixes, every check poisoned (each
 * poison must FAIL on its own check; the real source must PASS).
 *
 *   C12 the picnic drawing (a wine bottle and a wine glass) is retired from EVERY page: no theme offers it
 *       (image-cache/resolve.js labelSafeNouns), no picture-only page draws it (arrays, ordinals, counting, pre-writing,
 *       visual closure, shadows, picture sudoku), and the 30 live pages that showed it build without it
 *   C13 the cricket bat (sports bw/cricket, printed with the insect word) is refused wherever a word is printed or asked,
 *       in every language; the 9 live pages that printed it build without it
 *   C14 in place: the K-324 en hard birds sheet builds on its own slug and theme — 11 birds plus one borrowed common bird,
 *       no stork-pelican; a bird sheet with enough birds never borrows
 *   C15 in place: the 7 G2-278 scenes build on their own slug and theme, every word of the bank standing in the picture
 *   C16 DE-2a: the orange (G2-651, the Obst group) never stands without its word «Orange» under it
 *
 *   node scripts/worksheet-gen/qa/verify-livefix-r5.js             (real + every poison, each in its own process)
 *   node scripts/worksheet-gen/qa/verify-livefix-r5.js --poison=P1  (one poisoned run: exits 1 when the poison is caught)
 */
'use strict';
const fs = require('fs');
const path = require('path');
const Module = require('module');
const { execFileSync } = require('child_process');
const WG = path.resolve(__dirname, '..');
const F = (p) => path.join(WG, p);
const POISONS = {
  P1: [F('image-cache/resolve.js'), (s) => s.replace('.filter(([noun, v]) => v.vocabKey && !retiredPicture(theme, noun))', '.filter(([noun, v]) => v.vocabKey)'), /^C12 /],
  P2: [F('lib/picture-rules-r4.js'), (s) => s.replace("NAMED_PIC['sports bw/cricket'] = {", "NAMED_PIC['sports bw/cricket-off'] = {"), /^C13 /],
  P3: [F('types/k/K-324-picture-word-cards.js'), (s) => s.replace('if (BIRD_SIBLING[theme] && need6 >= 1 &&', 'if (false &&'), /^C14 /],   // (round 6: the borrow condition)
  P4: [F('types/g2/G2-278-write-about-the-picture.js'), (s) => s.replace('rep <= 0) throw e;', 'true) throw e;'), /^C15 /],
  P6: [F('types/k/K-324-picture-word-cards.js'), (s) => s.replace('if (pool.length + 1 === d.cards && SYLLABLE_SIBLING[theme]) {', 'if (false) {'), /^C14 /],
  P5: [F('types/_shared/lit-de-2a.js'), (s) => s.replace('hyphens:manual">${nm(x[0])}</span></div>`', 'hyphens:manual"></span></div>`'), /^C16 /],
};
const poisonArg = (process.argv.find((a) => a.startsWith('--poison=')) || '').slice(9) || null;
function installPatched(file, fn) {
  const src = fs.readFileSync(file, 'utf8');
  const out = fn(src);
  if (out === src) throw new Error('poison needle gone: ' + path.basename(file));
  const m = new Module(file, module); m.filename = file; m.paths = Module._nodeModulePaths(path.dirname(file));
  m._compile(out, file); m.loaded = true; require.cache[file] = m;
}
if (poisonArg && POISONS[poisonArg]) installPatched(POISONS[poisonArg][0], POISONS[poisonArg][1]);

const { loadType } = require(F('lib/load-types.js'));
const { makeRng, instanceSeed } = require(F('lib/rng.js'));
const { enumerate } = require(F('enumerate.js'));
const R4 = require(F('lib/picture-rules-r4.js'));
const RS = require(F('image-cache/resolve.js'));
const M = RS.manifest();
const picsOf = (html) => [...new Set([...String(html).matchAll(/themes-512\/([^"@]+)@/g)].map((m) => decodeURIComponent(m[1])))];
const allHtml = (b) => b.bodyHtml + (b.extraPages || []).map((x) => x.bodyHtml).join('');
const text = (h) => String(h).replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').toLowerCase();
async function tryBuild(id, o, c) { try { return await loadType(id).build(o, c); } catch (e) { return null; } }
const shortOf = (id) => String(id).replace(/[^a-z0-9]/gi, '').replace(/^wave0*/i, 'w');
/** a live deck rebuilt from its wave (deck id → the instance enumerate gives), as the publish path finds it */
async function liveBuild(deckId) {
  const ws = deckId.split('-')[1];
  for (const f of fs.readdirSync(F('waves')).filter((x) => x.endsWith('.json') && !x.startsWith('_'))) {
    let w; try { w = JSON.parse(fs.readFileSync(F('waves/' + f), 'utf8')); } catch (e) { continue; }
    if (shortOf(w.id) !== ws) continue;
    const it = enumerate(w).instances.find((x) => x.deckId === deckId);
    if (!it) continue;
    const seed = instanceSeed({ typeId: it.typeId, theme: it.cacheTheme, difficulty: it.difficulty, seedEpoch: w.seedEpoch || 1, variant: it.seedVariant || it.variant, unit: it.unit || null });
    try { return await loadType(it.typeId).build({ theme: it.cacheTheme, difficulty: it.difficulty, locale: it.locale, unit: it.unit || null }, { rng: makeRng(seed), variant: it.variant || 1 }); } catch (e) { return { err: e.message }; }
  }
  return { err: 'no wave' };
}
const PICNIC_LIVE = ['wsg-wysbde-g1158-activities-d2-de-v3', 'wsg-warren-g2209-activities-d3-en-v3', 'wsg-wpwren-k245-activities-d3-en-v3', 'wsg-worden-k336-activities-d3-en-v4', 'wsg-wordfr-g1317-activities-d3-fr-v3', 'wsg-wysbit-k069-activities-d3-it-v3', 'wsg-warrit-g2211-activities-d2-it-v57', 'wsg-wpwrno-k385-activities-d2-no-v4', 'wsg-warrda-g2217-activities-d1-da-v5', 'wsg-wordde-g1315-activities-d3-de', 'wsg-wpwren-k387-activities-d1-en-v3', 'wsg-worden-g1316-activities-d2-en-v5', 'wsg-wysben-k057-activities-d3-en-v3'];
const CRICKET_LIVE = ['wsg-wartes-k306-sports_bw-d2-es-v4', 'wsg-wpwcit-k324-sports_bw-d2-it-v173', 'wsg-wartpt-k306-sports_bw-d2-pt-v2', 'wsg-wpwcsv-k324-sports_bw-d2-sv-v173', 'wsg-wpwcde-k350-sports_bw-d2-de-v2-uen', 'wsg-wartes-k288-sports_bw-d1-es-v4', 'wsg-wpwcfr-k324-sports_bw-d2-fr-v172', 'wsg-wpwcfr-k350-sports_bw-d1-fr-v4-usv', 'wsg-wabcit-g1263-sports_bw-d2-it-v6'];
const SCENES_IN_PLACE = ['wsg-wpwpda-g2278-sports_bw-d2-da-v175', 'wsg-wpwpes-g2278-sports_bw-d2-es-v175', 'wsg-wpwpfi-g2278-sports_bw-d2-fi-v175', 'wsg-wpwpfr-g2278-sports_bw-d2-fr-v175', 'wsg-wpwpit-g2278-sports_bw-d2-it-v175', 'wsg-wpwpnl-g2278-vehicles-d3-nl-v289', 'wsg-wpwpnl-g2278-sports_bw-d2-nl-v175'];

async function checks() {
  const f = [];
  // C12
  {
    if (RS.labelSafeNouns('activities').some((n) => n.noun === 'picnic')) f.push('C12 the activities theme still offers the picnic drawing');
    if (!RS.labelSafeNouns('activities').length) f.push('C12 the activities theme offers nothing (over-refusal)');
    let pages = 0;
    for (const id of ['G2-211', 'G2-209', 'G2-217', 'K-320', 'K-336', 'G1-315', 'G1-317', 'K-057', 'K-069', 'G1-158', 'K-387', 'K-245', 'K-236']) for (const L of ['en', 'de', 'fr', 'sv']) for (const lv of [1, 2, 3]) for (let v = 1; v <= 3; v++) {
      const b = await tryBuild(id, { theme: 'activities', difficulty: lv, locale: L, unit: null }, { rng: makeRng(`c12|${id}|${L}|${lv}|${v}`), variant: v });
      if (!b) continue;
      pages++;
      if (picsOf(allHtml(b)).includes('activities/picnic')) f.push(`C12 ${id} ${L} activities L${lv} v${v}: the picnic (wine) drawn`);
    }
    if (pages < 150) f.push(`C12 only ${pages} activities pages built (vacuous)`);
    for (const id of PICNIC_LIVE) { const b = await liveBuild(id); if (b.err) f.push(`C12 ${id} does not build: ${b.err.slice(0, 90)}`); else if (picsOf(allHtml(b)).includes('activities/picnic')) f.push(`C12 ${id}: still shows the picnic (wine)`); }
  }
  // C13
  {
    for (const L of R4.ALL) if (!R4.namedPic('sports bw', 'cricket', L, 'cricket')) f.push(`C13 ${L}: the cricket bat is not refused`);
    if (R4.namedPic('insects and bugs', 'cricket', 'de', 'cricket')) f.push('C13 the insect drawing is refused too (over-refusal)');
    let pages = 0;
    for (const [id, lv] of [['K-324', 2], ['K-324', 3], ['K-306', 2], ['K-288', 1], ['K-288', 2], ['K-350', 2], ['G1-263', 2]]) for (const L of ['de', 'fr', 'it', 'nl', 'pt', 'es', 'sv']) for (let v = 1; v <= 4; v++) {
      const b = await tryBuild(id, { theme: 'sports bw', difficulty: lv, locale: L, unit: id === 'K-350' ? 'en' : null }, { rng: makeRng(`c13|${id}|${L}|${lv}|${v}`), variant: v });
      if (!b) continue;
      pages++;
      if (picsOf(allHtml(b)).includes('sports bw/cricket')) f.push(`C13 ${id} ${L} L${lv} v${v}: the cricket bat on a page that prints or asks its word`);
    }
    if (pages < 80) f.push(`C13 only ${pages} sports pages built (vacuous)`);
    for (const id of CRICKET_LIVE) { const b = await liveBuild(id); if (b.err) f.push(`C13 ${id} does not build: ${b.err.slice(0, 90)}`); else if (picsOf(allHtml(b)).includes('sports bw/cricket')) f.push(`C13 ${id}: still shows the cricket bat`); }
  }
  // C14
  {
    // (round 7, REVIEW-8: the en bird pools lost their look-alikes — eagle / falcon / hawk, swan / goose … — and the en hard birds
    // sheet of round 5 can no longer reach 12 cards with three borrowed birds; its live page shows no picture round 7 refuses, so it
    // stays live as it is, unlisted. The borrowing is measured on the hard birds sheet that still borrows: fr birds level 3.)
    const en = await liveBuild('wsg-wpwcen-k324-birds-d3-en-v217');
    if (!en.err) f.push('C14 the en hard birds sheet builds again: measure it here again (round 7 recorded it refused)');
    else if (!/only 1[01] eligible nouns, need 12/.test(en.err)) f.push('C14 the en hard birds sheet refuses for another reason: ' + en.err.slice(0, 100));
    let b; try { b = await loadType('K-324').build({ theme: 'birds', difficulty: 3, locale: 'fr', unit: null }, { rng: makeRng('c14|birds|fr|3'), variant: 1 }); } catch (e) { b = { err: String(e.message || e) }; }
    if (b.err) f.push('C14 the K-324 fr hard birds sheet does not build in place: ' + b.err.slice(0, 100));
    else {
      const p = picsOf(b.bodyHtml);
      if (p.length !== 12) f.push(`C14 the K-324 fr hard birds sheet has ${p.length} pictures, not 12`);
      // (round 6: the parrot and the macaw, the toucan and the hornbill never on one sheet — the sheet borrows the three it is short)
      const nb = p.filter((x) => x.startsWith('birds 2/')).length;
      if (nb < 1 || nb > 3) f.push('C14 the K-324 fr hard birds sheet borrows ' + nb + ' birds (one to three)');
      if (p.some((x) => /pelican/.test(x))) f.push('C14 the K-324 fr hard birds sheet shows the stork-pelican');
    }
    // a bird sheet with enough birds never borrows
    for (const [L, th, lv] of [['de', 'birds 2', 3], ['en', 'birds 2', 2], ['fr', 'birds', 1]]) for (let v = 1; v <= 3; v++) {
      const c = await tryBuild('K-324', { theme: th, difficulty: lv, locale: L, unit: null }, { rng: makeRng(`c14|${L}|${th}|${lv}|${v}`), variant: v });
      if (c && th === 'birds 2' && picsOf(c.bodyHtml).some((x) => !x.startsWith('birds 2/'))) f.push(`C14 K-324 ${L} birds 2 L${lv} v${v} borrowed from another theme`);
      if (c && th === 'birds' && picsOf(c.bodyHtml).some((x) => !x.startsWith('birds/'))) f.push(`C14 K-324 ${L} birds L${lv} v${v} (enough birds) borrowed`);
    }
  }
  // C14 (b): the no sport syllable sheet, in place — 7 words + one borrowed from its sibling black-and-white set
  {
    // (round 8: on held-8 — REVIEW-10 ruling 1 refuses the activity words under the sport drawings; 4 syllable nouns < 8: it must refuse)
    const b = await liveBuild('wsg-wpwcno-g1324-sports_bw-d1-no-v2');
    if (!b.err) f.push('C14 the no G1-324 sport syllable sheet builds, but held-8 holds it (4 syllable nouns after the round-8 card rule)');
    else if (false) {
      const p = picsOf(b.bodyHtml);
      if (p.length !== 8) f.push('C14 the no G1-324 sport syllable sheet has ' + p.length + ' pictures, not 8');
      if (p.filter((x) => !x.startsWith('sports bw/')).length !== 1) f.push('C14 the no G1-324 sport syllable sheet borrows ' + p.filter((x) => !x.startsWith('sports bw/')).length + ' words, not one');
      if (p.some((x) => /\/(rosette|dart|cricket)$/.test(x))) f.push('C14 the no G1-324 sport syllable sheet shows a refused drawing');
    }
    // (round 8: the borrow-one rule where it still acts — nl sports bw level 1 is one word short and borrows exactly one)
    for (let v = 1; v <= 3; v++) {
      const c = await tryBuild('G1-324', { theme: 'sports bw', difficulty: 1, locale: 'nl', unit: null }, { rng: makeRng('c14b|nl|' + v), variant: v });
      if (!c) { f.push('C14 G1-324 nl sports bw v' + v + ' does not build (one word short: it must borrow one)'); continue; }
      const bor = picsOf(c.bodyHtml).filter((x) => !x.startsWith('sports bw/'));
      if (bor.length !== 1) f.push('C14 G1-324 nl sports bw v' + v + ' borrows ' + bor.length + ' words, not one');
    }
    // a sheet with enough words (de: 12 for 8 cards) never borrows; a sheet short by more than one (da: 3) still refuses
    for (let v = 1; v <= 3; v++) {
      const c = await tryBuild('G1-324', { theme: 'sports bw', difficulty: 1, locale: 'de', unit: null }, { rng: makeRng('c14b|de|' + v), variant: v });
      if (!c) f.push('C14 G1-324 de sports bw v' + v + ' does not build');
      else if (picsOf(c.bodyHtml).some((x) => !x.startsWith('sports bw/'))) f.push('C14 G1-324 de sports bw v' + v + ' (enough words) borrowed');
      const da = await tryBuild('G1-324', { theme: 'sports bw', difficulty: 1, locale: 'da', unit: null }, { rng: makeRng('c14b|da|' + v), variant: v });
      if (da) f.push('C14 G1-324 da sports bw v' + v + ' (5 words short) built by borrowing — only one card may be borrowed');
    }
  }
  // C15
  for (const id of SCENES_IN_PLACE) {
    const b = await liveBuild(id);
    if (b.err) { f.push(`C15 ${id} does not build in place: ${b.err.slice(0, 90)}`); continue; }
    const bank = [...b.bodyHtml.matchAll(/data-lcs-bank="([^"]+)"/g)].map((m) => m[1]);
    const scene = new Set([...b.bodyHtml.matchAll(/data-lcs-noun="([^"]+)"/g)].map((m) => m[1]));
    // (round 8: the fi / nl sport scenes are republished in place at the level-1 grid of 4 words — their floor is that grid's)
    const IN_PLACE_4 = new Set(['wsg-wpwpfi-g2278-sports_bw-d2-fi-v175', 'wsg-wpwpnl-g2278-sports_bw-d2-nl-v175']);
    if (bank.length < (IN_PLACE_4.has(id) ? 4 : 6)) f.push(`C15 ${id}: the bank holds ${bank.length} words (vacuous)`);
    for (const k of bank) if (!scene.has(k)) f.push(`C15 ${id}: the bank word «${k}» is not in the picture`);
    if (picsOf(b.bodyHtml).some((p) => R4.namedPic(...p.split('/'), id.split('-')[5], null))) f.push(`C15 ${id}: a drawing named otherwise is in the scene`);
  }
  // C16
  {
    let shown = 0, pages = 0;
    const { unnamedAsk } = require(F('lib/ask-guard.js'));
    for (let v = 1; v <= 60; v++) {
      const b = await tryBuild('G2-651', { theme: null, difficulty: 1, locale: 'de', unit: null }, { rng: makeRng('c16|' + v), variant: v });
      if (!b) continue;
      pages++;
      if (!/fruits\/orange@/.test(b.bodyHtml)) continue;
      shown++;
      if (unnamedAsk(b, 'de').length) f.push(`C16 G2-651 L1 v${v}: the orange stands without «Orange» under it`);
    }
    if (shown < 5) f.push(`C16 only ${shown} of ${pages} G2-651 pages show the orange (vacuous)`);
  }
  return [...new Set(f)];
}

(async () => {
  const f = await checks();
  if (poisonArg) {
    const want = POISONS[poisonArg][2];
    const hit = f.find((x) => want.test(x));
    console.log(hit ? `${poisonArg}: killed (${hit.slice(0, 110)})` : `${poisonArg}: SURVIVED (${f.length} faults, none ${want})`);
    process.exit(hit ? 1 : 0);
  }
  console.log(`livefix r5: ${f.length} faults`);
  for (const x of f.slice(0, 40)) console.log('  FAIL ' + x);
  let survived = 0;
  for (const id of Object.keys(POISONS)) {
    let code = 0, out = '';
    try { out = execFileSync(process.execPath, [__filename, '--poison=' + id], { encoding: 'utf8', env: process.env, stdio: ['ignore', 'pipe', 'pipe'] }); } catch (e) { code = e.status; out = String(e.stdout || '') + String(e.stderr || ''); }
    const line = out.split('\n').find((l) => l.startsWith(id + ':')) || out.trim().split('\n').slice(-1)[0];
    if (code !== 1 || !/killed/.test(line)) { survived++; console.log('  POISON ' + (line || id + ' crashed')); } else console.log('  ' + line);
  }
  console.log(`poisons ${Object.keys(POISONS).length - survived}/${Object.keys(POISONS).length} killed`);
  console.log(f.length || survived ? 'FAIL' : 'PASS');
  process.exit(f.length || survived ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
