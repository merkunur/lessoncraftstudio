#!/usr/bin/env node
/**
 * Live fix round 10a (2026-12-01, the pages no drawing rescues): one gate for the source fixes, every check poisoned (each poison
 * must FAIL on its own check; the real source must PASS).
 *
 *   C52 the letter pages' own bank words (data/literacy/in-place-grid.json `bankAdd`, types/k/K-317 withBankAdd): each listed page
 *       builds and shows its added word(s)
 *   C53 a listed page's dropped drawing (`drop`, lib/b2-common.js picExcluded): refused by every shared pool WHILE that page builds,
 *       and only then; the two sound-box pages that drop a drawing still refuse (they wait on a redraw) and never show it
 *   C54 the rhyme pages' own near-miss foils (`rhymeAdd`, types/g1/G1-309 withRhymeAdd): each listed page builds, every added word
 *       stands as a FOIL (never a row's target or partner) and rhymes with no class of the page by sound (lib/rhyme-sound.js)
 *   C55 the capitals face: a page that drew more names than capitals rows builds (the name gives its row to an unused word of the
 *       same letter count), no name stands on a lower-case row
 *   C56 every page NOT listed builds byte-identically to the source without the round-10a code (the four changes reverted in
 *       memory): a sample of 600 pages of the same types, languages and units; and the listed pages did refuse there
 *
 * Live fix round 10b (2026-12-02, REVIEW-13 and the coordinator's rulings):
 *   C57 Giraffe and Affe rhyme (lib/rhyme-sound.js) and never stand in opposite roles (one a target, the other a foil) on a German
 *       rhyme page (G1-309, G1-343, G1-345, K-352 at every level, copies 1-8)
 *   C59 the sled / sleigh look-alike group (lib/picture-rules-r4.js) holds exactly the languages whose vocabulary names both drawings
 *       with ONE word (recomputed here); where each has its own word both may share a sheet
 *   C60 the pair rule (lib/picture-refusals.js): a PAIR drawing is kept where the language's word is plural-only (the vocabulary's
 *       singular slot = its plural), refused where it is not, refused for a caller that names no language; no other refusal moves
 *   C61 REVIEW-13's musts in exactly their languages (asked: lib/picture-rules-r7-data.js; the antelope named everywhere), the
 *       vocabulary corrections (winter/hat the beanie: de «Mütze», fi «Pipo»; music/singer female-singer: de «Sängerin», pt
 *       «Cantora»; pt log «Tronco»)
 * Usage: node qa/verify-livefix-r10.js [--check=C5x] [--no-poisons]   (exit 0 = pass)
 */
'use strict';
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const Module = require('module');
const { execFileSync } = require('child_process');
const WG = path.join(__dirname, '..');
const F = (p) => path.join(WG, p);
// the listed pages (build keys) and what each must show
const BANK = {
  'K-327|da||1|d|13|1': ['dør'],
  'K-327|fr||1|i|20|1': ['huile', 'tapis'],
  'K-327|fr||1|e|16|1': ['crabe', 'tigre', 'chien', 'pomme'],   // (round 10b, REVIEW-14: «tigre», «chien», «pomme» take the rows of the fawn «cerf», «sel» and «vert»)
  'K-327|fr||3|e|32|1': ['bretzel'],
  // (round 10b) REVIEW-13 refuses the birdhouse «nichoir» (a child says «maison»): the n block takes «nuage»
  'K-317|fr||3|n|48|1': ['nuage'], 'K-317|fr||2|n|14|1': ['nuage'], 'K-317|fr||1|n|32|1': ['nuage'], 'K-325|fr||3|n|47|1': ['nuage'], 'K-328|fr||2|m|11|1': ['nuage'],
};
const DROP = { 'G1-313|it|At the Supermarket|1||4|': ['At the Supermarket', 'peach'], 'G1-313|pt|bakery|3||5|': ['bakery', 'bun'] };
// (the rhyme pages' added near-miss foils by vocabulary key: it aquila, corvo, colibrì, camicia; fr canoë, maïs)
// (round 10b, REVIEW-13: «canoë» rhymes with the -é row, a child calls the hummingbird «uccello»; «maïs» never on a page with an -is
// class) — canard, tracteur, camper in their place; RULED_OUT never stands on these pages
const RHYME = { 'G1-309|it||3||12|1': ['eagle', 'crow', 'camper', 'shirt'], 'G1-309|fr||3||12|1': ['panda', 'tractor'] };   // (REVIEW-14: «canard» is a duckling, «poussin» rhymes with -in: «panda» in its place)
const RULED_OUT = { 'G1-309|it||3||12|1': ['hummingbird'], 'G1-309|fr||3||12|1': ['canoe', 'corn', 'duck'] };
const CAPS = ['K-327|it||1|t|23|1', 'K-327|nl||1|d|14|1'];
// the round-10a code, reverted in memory (C56's baseline)
const LEGACY = {
  'types/k/K-317-letter-of-the-week.js': [
    ['askBank(withBankAdd(published ? pubBank : mergedBank(loc)), loc)', 'askBank(published ? pubBank : mergedBank(loc), loc)'],
    [/    if \(j === undefined\) \{\n[\s\S]*?      continue;\n    \}\n/, "    if (j === undefined) throw new Error(`K-317: letter ${L}: more names than capitals rows (refuse)`);\n"],
  ],
  'types/g1/G1-309-rhyming-words.js': [
    ['askBank(withRhymeAdd(loadBank(BANK, loc)), loc)', 'askBank(loadBank(BANK, loc), loc)'],
    ['askBank(withRhymeAdd(mergedBank(loc)), loc)', 'askBank(mergedBank(loc), loc)'],
  ],
  'lib/b2-common.js': [["  if (require('./in-place-grid.js').dropped(theme, noun)) return true;\n", '']],
};
const POISONS = {
  P1: ['types/k/K-317-letter-of-the-week.js', [['  if (!a) return bank;', '  return bank;']], /^C52 /],
  P2: ['types/k/K-317-letter-of-the-week.js', [["  const a = ip && ip.bankAdd;", "  const a = (ip && ip.bankAdd) || { L: 'e', items: [{ theme: 'beach', noun: 'crab', key: 'crab', word: 'crabe', graphemes: ['c', 'r', 'a', 'b', 'e'], pos: 4, split: ['crabe'] }] };"]], /^C56 /],
  P3: ['lib/in-place-grid.js', [['const dropped = (theme, noun) => !!(', 'const dropped = (theme, noun) => false && !!(']], /^C53 /],
  P4: ['types/g1/G1-309-rhyming-words.js', [['  if (!a || !a.length) return bank;', '  return bank;']], /^C54 /],
  P5: ['types/k/K-317-letter-of-the-week.js', [['      const sub = ip && ip.capsSwap ?', '      const sub = false ?']], /^C55 /],
  // (the other direction: the swap on every page changes pages a guard redrew after this refusal)
  P8: ['types/k/K-317-letter-of-the-week.js', [['      const sub = ip && ip.capsSwap ?', '      const sub = true ?']], /^C56 /],
  // (a page's own near-miss foils leaking to every page of the language: the it «ana» and fr «in» rows take them too)
  P6: ['types/g1/G1-309-rhyming-words.js', [["  const a = ip && ip.rhymeAdd;", "  const a = (ip && ip.rhymeAdd) || [{ id: 'ana', nearMiss: [{ vocabKey: 'shirt', word: 'camicia', pic: { theme: 'clothing', noun: 'shirt' } }] }, { id: 'in', nearMiss: [{ vocabKey: 'corn', word: 'maïs', pic: { theme: 'At the Supermarket', noun: 'corn' } }] }];"]], /^C56 /],
  // (the other direction: a drop that leaks to every page refuses drawings on pages that never listed it)
  // (round 10b: the drop leaks to a theme the checks always build — every pt bakery sample page refuses since REVIEW-14 took the
  // «rosquinha» boxes out, so a bakery leak measured nothing: «At the Supermarket» is the seam's own theme and the it DROP page's)
  P7: ['lib/in-place-grid.js', [['const dropped = (theme, noun) => !!(_cur && _cur.drop &&', "const dropped = (theme, noun) => String(theme) === 'At the Supermarket' || !!(_cur && _cur.drop &&"]], /^C56 |^C53 /],
  // (round 10b) Giraffe and Affe no longer rhyme by sound — the word test lets one be a foil against the other
  P9: ['lib/rhyme-sound.js', [['function clash(', "function clash(ra, rb, loc) { if (/affe/.test(String(ra)) && /affe/.test(String(rb)) && loc === 'de') return null; return clash0(ra, rb, loc); }\nfunction clash0("]], /^C57 /],
  // (the sled group in a language where each drawing has its own word; or out of one where one word names both)
  P10: ['lib/picture-rules-r4.js', [["SHEET_GROUPS.find((g) => g.id === 'sled').locales = ['de', 'es', 'it', 'pt', 'nl'];", "SHEET_GROUPS.find((g) => g.id === 'sled').locales = ['de', 'es', 'it', 'pt', 'nl', 'sv'];"]], /^C59 /],
  P11: ['lib/picture-rules-r4.js', [["SHEET_GROUPS.find((g) => g.id === 'sled').locales = ['de', 'es', 'it', 'pt', 'nl'];", "SHEET_GROUPS.find((g) => g.id === 'sled').locales = ['de', 'es', 'it', 'pt'];"]], /^C59 /],
  // (the pair exemption for every refusal, not only the pairs; and the exemption off)
  P12: ['lib/picture-refusals.js', [["!(loc && PAIR_PICS.has(theme + '|' + noun) && pluralOnly(theme, noun, loc))", "!(loc && pluralOnly(theme, noun, loc))"]], /^C60 /],
  P13: ['lib/picture-refusals.js', [["  return !!(w && w[0] && w[0] === w[1]);", '  return false;']], /^C60 /],
  // (a REVIEW-13 must lost; a must carried into a language whose reader passed the drawing)
  P14: ['lib/picture-rules-r4.js', [['const askR7 = (theme, noun, loc) => { const a', "const askR7 = (theme, noun, loc) => { if (String(noun) === 'lemur') return false; const a"]], /^C61 /],
  P15: ['lib/picture-rules-r4.js', [['const askR7 = (theme, noun, loc) => { const a', "const askR7 = (theme, noun, loc) => { if (String(noun) === 'gardener' && loc === 'pt') return true; const a"]], /^C61 /],
};
const arg = (k) => (process.argv.find((a) => a.startsWith('--' + k + '=')) || '').slice(k.length + 3) || null;
// ---- the in-memory source: a poison, or the legacy baseline
function install(edits) {
  const js0 = Module._extensions['.js'];
  const abs = Object.fromEntries(Object.keys(edits).map((f) => [path.resolve(F(f)).toLowerCase(), f]));
  Module._extensions['.js'] = function (m, filename) {
    const f = abs[path.resolve(filename).toLowerCase()];
    if (!f) return js0(m, filename);
    let s = fs.readFileSync(filename, 'utf8').replace(/\r\n/g, '\n');
    for (const [a, b] of edits[f]) { const t = s.replace(a, () => b); if (t === s) throw new Error('verify-livefix-r10: needle gone in ' + f + ': ' + String(a).slice(0, 60)); s = t; }
    m._compile(s, filename);
  };
}
const poisonArg = arg('poison');
if (poisonArg) install({ [POISONS[poisonArg][0]]: POISONS[poisonArg][1] });
if (process.argv.includes('--legacy')) install(LEGACY);
const { loadType } = require(F('lib/load-types.js'));
const { makeRng, instanceSeed } = require(F('lib/rng.js'));
const IPG = require(F('lib/in-place-grid.js'));
const RS = require(F('lib/rhyme-sound.js'));
const parse = (k) => { const [id, loc, theme, d, unit, variant, sv] = k.split('|'); return { id, loc, theme: theme || null, d: +d, unit: unit || null, variant: +variant || 1, sv: sv ? +sv : null }; };
async function build(k) {
  const x = parse(k);
  const ctx = { rng: makeRng(instanceSeed({ typeId: x.id, theme: x.theme, difficulty: x.d, seedEpoch: 1, variant: x.sv || x.variant, unit: x.unit })), variant: x.variant, ...(x.sv ? { seedVariant: x.sv } : {}) };
  try { return await loadType(x.id).build({ theme: x.theme, difficulty: x.d, locale: x.loc, unit: x.unit }, ctx); } catch (e) { return { err: String(e.message || e) }; }
}
const html = (b) => (b.bodyHtml || '') + (b.extraPages || []).map((p) => p.bodyHtml || '').join('');
const text = (h) => h.replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').toLowerCase();
// the sample for C56: the same types, languages and units at other copies and levels, never a listed key
function sample() {
  const listed = new Set(Object.keys(IPG.map()));
  const out = [];
  const seeds = [...Object.keys(BANK), ...Object.keys(DROP), ...Object.keys(RHYME), ...CAPS];
  for (const k of seeds) {
    const x = parse(k);
    for (let d = 1; d <= 3; d++) for (let v = 1; v <= 20; v++) {
      const key = [x.id, x.loc, x.theme || '', d, x.unit || '', v, x.sv ? v : ''].join('|');
      if (listed.has(key) || out.includes(key)) continue;
      out.push(key);
    }
  }
  return out;   // (every seed: its own type, language and unit at levels 1-3, copies 1-20)
}
async function hashes() {
  const o = {};
  for (const k of sample()) { const b = await build(k); o[k] = b.err ? 'ERR ' + b.err.slice(0, 80) : crypto.createHash('sha1').update(html(b)).digest('hex'); }
  for (const k of [...Object.keys(BANK), ...Object.keys(RHYME), ...CAPS]) { const b = await build(k); o['LISTED ' + k] = b.err ? 'ERR' : 'OK'; }
  return o;
}
async function checks() {
  const f = [];
  const want = poisonArg ? String(POISONS[poisonArg][2]).match(/C\d+/)[0] : arg('check');
  const on = (c) => !want || want === c || (poisonArg && POISONS[poisonArg][2].test(c + ' '));
  if (on('C52')) {
    for (const [k, words] of Object.entries(BANK)) {
      // (round 10b: «nuage» is not yet read in the letter role — the page waits for rsheet-11, so it is measured without the
      // convergence set, as it will build once read)
      const unread = words.includes('nuage');
      if (unread) process.env.WSG_NO_CONVERGE = '1';
      const b = await build(k);
      if (unread) delete process.env.WSG_NO_CONVERGE;
      if (b.err) { f.push(`C52 ${k}: does not build (${b.err.slice(0, 90)})`); continue; }
      const ws = ((b.meta && b.meta.words) || []).map((x) => String(x).toLowerCase());
      // (a hunt page keeps no word list for its pictures: «nuage» is on the page when its drawing is — beach/cloud)
      for (const w of words) if (!ws.includes(w) && !(w === 'nuage' && /beach\/cloud@/.test(html(b)))) f.push(`C52 ${k}: its own bank word «${w}» is not on the page`);
    }
  }
  if (on('C53')) {
    // the seam itself: a stand-in type, listed with a drop, sees the drawing refused while it builds — and not after
    const B2 = require(F('lib/b2-common.js'));
    const spec = IPG.wrap({ id: 'R10-DROP', difficulty: { 1: {} }, build() { return { bodyHtml: String(B2.picExcluded('At the Supermarket', 'peach', 'it')) }; } });
    const key = 'R10-DROP|it||1||1|';
    IPG.map()[key] = { drop: ['At the Supermarket/peach'] };
    const inside = spec.build({ locale: 'it', theme: null, difficulty: 1, unit: null }, { variant: 1 }).bodyHtml;
    delete IPG.map()[key];
    const outside = String(B2.picExcluded('At the Supermarket', 'peach', 'it'));
    if (inside !== 'true') f.push('C53 a listed page that drops At the Supermarket/peach still draws it (picExcluded false while it builds)');
    if (outside !== 'false') f.push('C53 the drop reaches beyond its page (picExcluded true outside a listed build)');
    for (const [k, [t, n]] of Object.entries(DROP)) {
      const b = await build(k);
      if (!b.err && new RegExp(`${t.replace(/ /g, '(?:%20| )')}/${n}@`).test(html(b))) f.push(`C53 ${k}: shows the dropped ${t}/${n}`);
      // (round 10b: a page whose redraw passed its read has «pending» lifted from its entry and must BUILD; while «pending» stands it must not)
      const pend = !!(IPG.map()[k] && IPG.map()[k].pending);
      if (pend && !b.err) f.push(`C53 ${k}: builds before its pending redraw — the entry's «pending» no longer holds (check the page)`);
      if (!pend && b.err) f.push(`C53 ${k}: its «pending» was lifted but the page still refuses (${String(b.err).slice(0, 120)})`);
    }
  }
  if (on('C54')) {
    for (const [k, words] of Object.entries(RHYME)) {
      const b = await build(k);
      if (b.err) { f.push(`C54 ${k}: does not build (${b.err.slice(0, 90)})`); continue; }
      const m = b.meta || {}, loc = parse(k).loc;
      const rows = m.rows || [];
      const targets = new Set(rows.flatMap((r) => [r.anchor, r.partner].filter(Boolean).map((x) => String(x))));
      const foils = new Set(rows.flatMap((r) => (r.distractors || []).filter((x) => x.foil).map((x) => String(x.key))));
      const bank = loadType('G1-309').mergedBank(loc);
      const sounds = (m.classes || []).map((c) => { const x = bank.classes.find((y) => y.id === c); return x ? x.sound : c; });
      const V = require(F('lib/b2-common.js')).vocab();
      let used = 0;
      for (const vk of words) {
        const w = String(V[vk][loc][0]).toLowerCase();
        if (targets.has(vk)) f.push(`C54 ${k}: «${w}» stands as a rhyme target`);
        const r = RS.rimeOfWord(w, loc);
        for (const s of sounds) if (s && RS.clash(s, r, loc) === 'rhyme') f.push(`C54 ${k}: «${w}» rhymes with the page's class ${s}`);
        if (foils.has(vk)) used++;
      }
      if (!used) f.push(`C54 ${k}: none of its own near-miss foils is used (the entry measures nothing)`);
      const onPage = new Set(rows.flatMap((r) => [r.anchor, r.partner, ...(r.distractors || []).map((x) => x.key)].filter(Boolean).map((x) => String(x && x.key ? x.key : x))));
      for (const vk of RULED_OUT[k] || []) if (onPage.has(vk)) f.push(`C54 ${k}: «${vk}» stands on the page (REVIEW-13 ruled it out)`);
      if (loc === 'fr' && (m.classes || []).includes('is') && onPage.has('corn')) f.push(`C54 ${k}: «maïs» on a page with an -is class`);
    }
  }
  if (on('C55')) {
    const { properCase } = require(F('lib/proper-nouns.js'));
    for (const k of CAPS) {
      const b = await build(k);
      if (b.err) { f.push(`C55 ${k}: does not build (${b.err.slice(0, 90)})`); continue; }
      const loc = parse(k).loc;
      // a name on the page stands in block capitals (its capitals row), never lower-case
      const words = (b.meta && b.meta.words) || [];
      if (words.length < 6) f.push(`C55 ${k}: only ${words.length} words on the page`);
      const t = html(b);
      for (const w of words) {
        const p = properCase(w, loc);
        if (p !== null && p !== String(w).toLocaleLowerCase(loc) && !t.includes(String(w).toLocaleUpperCase(loc))) f.push(`C55 ${k}: the name «${w}» stands on a lower-case row`);
      }
    }
  }
  if (on('C57')) {
    const g = RS.rimeOfWord('Giraffe', 'de'), a = RS.rimeOfWord('Affe', 'de');
    if (RS.clash(g, a, 'de') !== 'rhyme') f.push('C57 Giraffe / Affe: the sound test does not hear them rhyme');
    const role = (m, kk) => {
      const eq = (x) => String(x && typeof x === 'object' ? x.key : x || '').toLowerCase() === kk;
      if (m.mode === 'judge' && Array.isArray(m.cards)) { const c = m.cards.filter((x) => eq(x.a) || eq(x.b)); return !c.length ? null : c.some((x) => x.rhyme) ? 'target' : 'foil'; }
      if (Array.isArray(m.rows) && m.rows.length && m.rows[0].anchor !== undefined) { if (m.rows.some((r) => eq(r.anchor) || eq(r.partner))) return 'target'; return m.rows.some((r) => (r.distractors || []).some(eq)) ? 'foil' : null; }
      if (m.mode === 'string' && Array.isArray(m.anchors)) { if (m.anchors.some((x) => eq(x.anchor) || (x.answers || []).some(eq))) return 'target'; return (m.foils || []).some(eq) ? 'foil' : null; }
      return null;
    };
    let both = 0, built = 0;
    for (const id of ['G1-309', 'G1-343', 'G1-345', 'K-352']) for (let d = 1; d <= 3; d++) for (let v = 1; v <= 8; v++) {
      const b = await build([id, 'de', '', d, '', v, ''].join('|'));
      if (b.err || !b.meta) continue;
      built++;
      const rg = role(b.meta, 'giraffe'), ra = role(b.meta, 'monkey');
      if (rg && ra) { both++; if (rg !== ra) f.push(`C57 ${id} de d${d} v${v}: Giraffe ${rg}, Affe ${ra}`); }
    }
    if (built < 40) f.push(`C57 only ${built} German rhyme pages built (the check measures too little)`);
  }
  if (on('C59')) {
    const R4 = require(F('lib/picture-rules-r4.js')); const V = require(F('lib/b2-common.js')).vocab();
    const ALLL = ['en', 'de', 'fr', 'es', 'pt', 'it', 'nl', 'sv', 'da', 'no', 'fi'];
    const one = ALLL.filter((L) => String(V.sled[L][0]).toLowerCase() === String(V.sleigh[L][0]).toLowerCase());
    const gs = R4.SHEET_GROUPS.filter((g) => g.keys.includes('sled') && g.keys.includes('sleigh'));
    if (gs.length !== 1) f.push(`C59 ${gs.length} look-alike groups hold the sled and the sleigh (one expected)`);
    for (const L of ALLL) { const clash = !!R4.sheetClash(['sled', 'sleigh'], L); if (clash !== one.includes(L)) f.push(`C59 ${L}: sled + sleigh ${clash ? 'clash' : 'may share a sheet'} — the vocabulary says ${one.includes(L) ? 'one word for both' : 'two words'} («${V.sled[L][0]}» / «${V.sleigh[L][0]}»)`); }
    if (!one.length) f.push('C59 no language names both with one word (the check measures nothing)');
  }
  if (on('C60')) {
    const P = require(F('lib/picture-refusals.js')); const V = require(F('lib/b2-common.js')).vocab(); const M = require(F('image-cache/resolve.js')).manifest();
    const ALLL = ['en', 'de', 'fr', 'es', 'pt', 'it', 'nl', 'sv', 'da', 'no', 'fi'];
    let kept = 0, still = 0;
    for (const e of P.PICTURE_REFUSALS) {
      const [t, n] = e.split('|'); const th = M.themes[t]; const vk = th && th.nouns[n] && th.nouns[n].vocabKey;
      if (!P.refusedPicture(t, n)) f.push(`C60 ${e}: not refused for a caller that names no language`);
      for (const L of ALLL) {
        const w = vk && V[vk] && V[vk][L]; const pl = !!(w && w[0] && w[0] === w[1]);
        const want = !(P.PAIR_PICS.has(e) && pl);
        if (P.refusedPicture(t, n, L) !== want) f.push(`C60 ${e} ${L}: ${want ? 'kept, but only a pair of a plural-only word may be' : 'refused, but its word «' + w[0] + '» is plural-only'}`);
        if (!want) kept++; else if (P.PAIR_PICS.has(e) || pl) still++;
      }
    }
    for (const e of P.PAIR_PICS) if (!P.PICTURE_REFUSALS.has(e)) f.push(`C60 ${e}: a PAIR entry not on the refusal list`);
    if (!kept || !still) f.push(`C60 kept ${kept}, still refused ${still} (the check measures nothing in one direction)`);
  }
  if (on('C61')) {
    const R4 = require(F('lib/picture-rules-r4.js')); const V = require(F('lib/b2-common.js')).vocab(); const M = require(F('image-cache/resolve.js')).manifest();
    const ALLL = ['en', 'de', 'fr', 'es', 'pt', 'it', 'nl', 'sv', 'da', 'no', 'fi'];
    R4.setShouldFallback(true);
    const MUST = { 'farm animals/donkey': ['de', 'fr', 'es', 'nl', 'sv', 'da', 'no'], 'zoo animals/lemur': ALLL, 'occupations/gardener': ['en', 'de', 'fr', 'it', 'nl', 'sv', 'da', 'no', 'fi'],
      'animals/sheep': ['de', 'nl'], 'beach/chair': ['de', 'fr', 'it', 'nl', 'sv', 'da', 'no', 'fi'], 'emotions/angry': ['en'], 'At the Supermarket/basket': ['de', 'no'], 'spring/birdhouse': ['fr'],
      'furniture/sofa': ['fr'], 'ocean life/ray': ['es'], 'Things That Fly/parrot': ['es'], 'winter/icicle': ['pt'], 'around the house/carpet': ['nl'], 'around the house/fridge': ['sv'],
      'emotions/happy': ['no'], 'pets/goldfish': ['no'], 'At the Supermarket/can': ['fi'], 'around the house/blender': ['fi'], 'zoo animals/antelope': ALLL, 'animals/antelope': ALLL,
      // (REVIEW-14)
      'around the house/sofa': ['en', 'es', 'fr'], 'post office/package': ['en', 'es', 'nl'], 'clothing/slippers': ['en', 'de', 'fr', 'es', 'pt', 'da', 'no', 'fi'], 'clothing/beanie': ['pt'], 'accessories/beanie': ['pt'], 'winter/hat': ['pt'],
      'vehicles/bulldozer': ['en', 'de', 'es', 'pt', 'it', 'sv', 'da', 'no', 'fi'], 'music/cymbals': ALLL,
      // (REVIEW-14 ruling 3: the vocabulary keeps «donitsi»; every doughnut drawing stays out of fi pages where count or sounds decide)
      'bakery/doughnut': ['fi'], 'At the Supermarket/donut': ['fi'], 'breakfast/donut': ['fi'], 'desserts and sweets/donut': ['fi'] };
    for (const L of ALLL) { const A = R4.askPics(L); for (const [p, ls] of Object.entries(MUST)) { const want = ls.includes(L); if (!!A[p] !== want) f.push(`C61 ${L} ${p}: ${want ? 'not refused where its name is asked (REVIEW-13 must)' : 'refused, but this language\'s reader passed it (no must here)'}`); } }
    R4.setShouldFallback(false);
    for (const L of ALLL) for (const p of ['zoo animals/antelope', 'animals/antelope']) { const i = p.lastIndexOf('/'); if (!R4.namedPic(p.slice(0, i), p.slice(i + 1), L)) f.push(`C61 ${L} ${p}: not named otherwise where printed`); }
    const key = (p) => { const i = p.lastIndexOf('/'); return M.themes[p.slice(0, i)].nouns[p.slice(i + 1)].vocabKey; };
    const want = [['winter/hat', 'de', 'Mütze', 'f'], ['winter/hat', 'fi', 'Pipo'], ['music/singer', 'de', 'Sängerin', 'f'], ['music/singer', 'pt', 'Cantora', 'f'], ['music/singer', 'fr', 'Chanteuse', 'f'], ['camping/log', 'pt', 'Tronco', 'm'], ['occupations/singer', 'de', 'Sänger', 'm'],
      // (REVIEW-14, confirmed)
      ['classroom/stapler', 'de', 'Tacker', 'm'], ['bakery/doughnut', 'pt', 'Donut', 'm'], ['music/singer', 'sv', 'Sångerska'], ['camping/kettle', 'de', 'Wasserkessel', 'm'], ['camping/kettle', 'fi', 'Pannu'], ['activities/basketball', 'sv', 'Basketboll'], ['around the house/kettle', 'de', 'Wasserkocher', 'm']];
    for (const [p, L, w, g] of want) { const e = V[key(p)] && V[key(p)][L]; if (!e || e[0] !== w || (g && e[2] !== g)) f.push(`C61 ${p} ${L}: «${e ? e.join('/') : '?'}», not «${w}»${g ? ' (' + g + ')' : ''}`); }
  }
  if (on('C56')) {
    const run = (extra) => JSON.parse(execFileSync(process.execPath, [__filename, '--hashes', ...extra], { maxBuffer: 1 << 26, env: process.env }).toString());
    const now = await hashes();
    const old = run(['--legacy']);
    let same = 0, cmp = 0;
    for (const [k, v] of Object.entries(old)) {
      if (k.startsWith('LISTED ')) { if (v !== 'ERR') f.push(`C56 ${k.slice(7)}: built without the round-10a code too (the listed page measures nothing)`); continue; }
      if (/^ERR/.test(v)) continue;
      cmp++;
      if (now[k] !== v) f.push(`C56 ${k}: not byte-identical to the source without the round-10a code`); else same++;
    }
    // (measured 2026-12-01: of the 600 sample keys 123 build on the source without the round-10a code; the floor is two thirds of that)
    if (cmp < 80) f.push(`C56 only ${cmp} sample pages built (the check measures too little)`);
  }
  return f;
}
(async () => {
  if (process.argv.includes('--hashes')) { process.stdout.write(JSON.stringify(await hashes())); return; }
  const fails = await checks();
  if (poisonArg) {
    const hit = fails.filter((x) => POISONS[poisonArg][2].test(x));
    console.log(`poison ${poisonArg}: ${hit.length ? 'CAUGHT' : 'NOT CAUGHT'} (${hit.length} / ${fails.length})${hit.length ? ' — ' + hit[0].slice(0, 140) : ''}`);
    process.exit(hit.length ? 1 : 0);
  }
  for (const x of fails) console.log('FAIL', x);
  if (process.argv.includes('--no-poisons')) { console.log(`verify-livefix-r10 (no poisons): ${fails.length ? 'FAIL' : 'PASS'} (${fails.length} findings)`); process.exit(fails.length ? 1 : 0); }
  let ok = 0;
  for (const p of Object.keys(POISONS)) {
    let code = 0, out = '';
    try { out = execFileSync(process.execPath, [__filename, '--poison=' + p], { stdio: ['ignore', 'pipe', 'pipe'], env: process.env, maxBuffer: 1 << 26 }).toString(); } catch (e) { code = e.status; out = String(e.stdout || ''); }
    if (code === 1) ok++; else console.log('POISON NOT CAUGHT', p, out.trim().slice(0, 160));
  }
  console.log(`verify-livefix-r10: ${fails.length ? 'FAIL' : 'PASS'} (${fails.length} findings) · poisons caught ${ok}/${Object.keys(POISONS).length}`);
  process.exit(fails.length || ok !== Object.keys(POISONS).length ? 1 : 0);
})();
