#!/usr/bin/env node
/**
 * Live fix round 3 (2026-11-30, a native Swedish teacher reading the förskoleklass and åk 1 notes): one gate for the
 * source fixes, every check poisoned (each poison must FAIL on its own check; the real source must PASS).
 *
 *   C1 K-331 «how would YOU feel» is an opinion: no screen, no key (interactive undefined), and its copies are listed
 *      printable-only in frontend/config/interactive-level-set-types.ts (feelings: k331)
 *   C2 the picture word cards (K-324 / K-347 / K-348 / K-349 / K-350): no antelope, never two of the spotted big cats
 *      (leopard, jaguar, cheetah) on one sheet — 6 locales × zoo animals / animals × levels 1-3 × copies 1-6
 *   C3 no face copy of the picture-word-cards or articles Level Set waves stands on Thanksgiving outside en / de
 *   C4 K-739: the telefon card is a drawn mobile phone; the rotary desk phone is on no level
 *   C5 the Swedish hjärteord pages: och / är / på hearted whole, till over ll, the hon note, and no «ett ord utan hjärta»
 *   C6 the moped drawings filed as scooter are refused in fr it pt nl sv da no fi (and still served in en de es)
 *   C7 the Swedish SV-A / SV-B pages: no dictation word, answer or reader's read-aloud text in the strip on the child's
 *      page (by its lead), each such line on the teacher's page, and a page with no such line has no teacher's page
 *   C8 the articles screen (K-288 / K-306 / K-307): MANY pictures stand side by side in one line (stacked they ran out of
 *      their 128 px row)
 * POISONS: P1 K-331 screen back · P2 the card draw without its redraw · P3 a Thanksgiving copy back in sv · P4 the rotary
 * phone back · P5 på unhearted · P6 the moped refusal off · P7 a dictation line without `off` · P8 the strip assembler
 * printing every line · P9 the MANY pictures stacked again.
 *
 *   node scripts/worksheet-gen/qa/verify-livefix-r3.js            (real + every poison, each in its own process)
 *   node scripts/worksheet-gen/qa/verify-livefix-r3.js --poison=P5 (one poisoned run: exits 1 when the poison is caught)
 */
'use strict';
const fs = require('fs');
const path = require('path');
const Module = require('module');
const { execFileSync } = require('child_process');
const WG = path.resolve(__dirname, '..');
const REPO = path.resolve(WG, '..', '..');
const F = (p) => path.join(WG, p);
const POISONS = {
  P1: [F('types/k/K-331-feelings-how-do-you-feel-circle-the-face.js'), (s) => s.replace('  interactive: undefined,', "  interactive: base.interactiveFor('scene'),"), /^C1 /],
  P2: [F('types/k/K-324-picture-word-cards.js'), (s) => s.replace('return badDraw(first, loc, false, twin) ? ', 'return false ? '), /^C2 /],
  P3: ['wave', null, /^C3 /],
  P4: [F('data/literacy/sv-b.js'), (s) => s.replace("kind: 'mobile', l1: true", "kind: 'pic', pic: 'telefon', l1: true"), /^C4 /],
  P5: [F('data/literacy/sv-a.js'), (s) => s.replace("'på': { boxes: ['p', 'å'], hearts: [0, 1]", "'på': { boxes: ['p', 'å'], hearts: []"), /^C5 /],
  P6: [F('lib/b2-common.js'), (s) => s.replace('  if (l && l.includes(loc)) return true;', ''), /^C6 /],
  P7: [F('types/_shared/lasa-sv.js'), (s) => s.replace("join(', ') + '.', off: true }];", "join(', ') + '.' }];"), /^C7 /],
  P8: [F('types/_shared/sv-b-kit.js'), (s) => s.replace('${sp.strip.length ? teacher(sp.strip) : \'\'}', '${r.teach && r.teach.length ? teacher(r.teach) : \'\'}'), /^C7 /],
  P10: [F('lib/b3-picture-index.js'), (s) => s.replace('.filter((x) => !(loc && picExcluded(x.theme, x.noun, loc)))', ''), /^C6 /],
  P11: [F('types/_shared/graph-tasks.js'), (s) => s.replace(' && !B2.picExcluded(theme, n.noun, L2)', ''), /^C6 /],
  P9: [F('types/k/K-288-articles.js'), (s) => s.replace("${count > 1 ? '<div style=\"display:flex;align-items:center;justify-content:center;gap:2px\">' : ''}", "${count > 1 ? '<div style=\"display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px\">' : ''}"), /^C8 /],
};
const poisonArg = (process.argv.find((a) => a.startsWith('--poison=')) || '').slice(9) || null;

/** a poisoned module: the transformed source compiled into require.cache under the file's own path */
function installPatched(file, fn) {
  const src = fs.readFileSync(file, 'utf8');
  const out = fn(src);
  if (out === src) throw new Error('poison needle gone: ' + path.basename(file));
  const m = new Module(file, module); m.filename = file; m.paths = Module._nodeModulePaths(path.dirname(file));
  m._compile(out, file); m.loaded = true; require.cache[file] = m;
}
if (poisonArg && POISONS[poisonArg] && POISONS[poisonArg][0] !== 'wave') installPatched(POISONS[poisonArg][0], POISONS[poisonArg][1]);

const { loadType } = require(F('lib/load-types.js'));
const { makeRng } = require(F('lib/rng.js'));
const picsOf = (html) => [...html.matchAll(/themes-512\/([^"]+)@3x\.webp/g)].map((m) => decodeURIComponent(m[1]));

async function checks() {
  const f = [];
  // C1
  {
    const t = loadType('K-331');
    if (t.interactive !== undefined) f.push('C1 K-331 declares a screen (an opinion page has no single right face)');
    const cfg = fs.readFileSync(path.join(REPO, 'frontend/config/interactive-level-set-types.ts'), 'utf8');
    const line = cfg.split('\n').find((l) => /^\s*feelings: \[/.test(l)) || '';
    if (!/'k331'/.test(line)) f.push('C1 k331 is not listed printable-only (LEVEL_SET_PRINT_ONLY_VARIATIONS.feelings)');
    for (const L of ['en', 'sv', 'de']) for (const lv of [1, 2, 3]) {
      const b = await t.build({ theme: null, difficulty: lv, locale: L, unit: null }, { rng: makeRng('c1' + L + lv), variant: 2, interactive: true, answerKey: true });
      if (/data-lcs-opt=|data-lcs-key>/.test(b.bodyHtml)) f.push(`C1 K-331 ${L} L${lv}: a screen or key still comes back`);
    }
  }
  // C2
  {
    let pages = 0;
    for (const id of ['K-324', 'K-347', 'K-348', 'K-349', 'K-350']) for (const L of ['en', 'sv', 'de', 'fi', 'fr', 'pt']) for (const th of ['zoo animals', 'animals'])
      for (const lv of [1, 2, 3]) for (let v = 1; v <= 6; v++) {
        let b; try { b = await loadType(id).build({ theme: th, difficulty: lv, locale: L, unit: id === 'K-350' ? 'en' : null }, { rng: makeRng(`c2|${id}|${L}|${th}|${lv}|${v}`), variant: v }); } catch (e) { continue; }
        pages++;
        const ps = new Set(picsOf(b.bodyHtml).map((p) => p.split('/')[1]));
        if (ps.has('antelope')) f.push(`C2 ${id} ${L} ${th} L${lv} v${v}: the antelope is on the sheet`);
        const cats = ['leopard', 'jaguar', 'cheetah'].filter((k) => ps.has(k));
        if (cats.length > 1) f.push(`C2 ${id} ${L} ${th} L${lv} v${v}: ${cats.join(' + ')} on one sheet`);
      }
    if (pages < 500) f.push(`C2 only ${pages} card sheets built (the check would be vacuous)`);
  }
  // C3
  {
    for (const fam of ['pwc', 'art']) for (const L of ['en', 'de', 'es', 'fr', 'it', 'pt', 'nl', 'sv', 'da', 'no', 'fi']) {
      const p = F(`waves/wave-${fam}-${L}.json`);
      if (!fs.existsSync(p)) continue;
      const w = JSON.parse(fs.readFileSync(p, 'utf8'));
      if (poisonArg === 'P3' && fam === 'pwc' && L === 'sv') w.levels['K-350']['3'][0].theme = 'thanksgivinng';
      if (['en', 'de'].includes(L)) continue;
      for (const [id, byLv] of Object.entries(w.levels)) for (const [lv, copies] of Object.entries(byLv)) {
        if (copies.length > 8) continue;   // the every-theme materials set (K-324 copies === 'all') is not a face copy
        for (const c of copies) if (c.theme === 'thanksgivinng') f.push(`C3 ${fam} ${L} ${id} L${lv} copy ${c.copy} stands on Thanksgiving`);
      }
    }
  }
  // C4
  {
    for (const lv of [1, 2, 3]) for (let s = 1; s <= 3; s++) {
      const b = await loadType('K-739').build({ theme: null, difficulty: lv, locale: 'sv', unit: null }, { rng: makeRng('c4' + lv + s), variant: 1 });
      if (picsOf(b.bodyHtml).some((p) => /telephone$/.test(p))) f.push(`C4 K-739 L${lv}: the rotary desk phone is on the page`);
      if (!/data-svb-drawn="mobiltelefon"/.test(b.bodyHtml)) f.push(`C4 K-739 L${lv}: no drawn mobile phone`);
    }
  }
  // C5
  {
    const SVA = require(F('data/literacy/sv-a.js'));
    const H = SVA.HEART_WORDS || {};
    const whole = (w) => H[w] && H[w].hearts.length === H[w].boxes.length;
    for (const w of ['och', 'är', 'på']) if (!whole(w)) f.push(`C5 ${w} is not hearted whole`);
    if (!H.till || JSON.stringify(H.till.hearts) !== '[2]') f.push('C5 till: no heart over ll');
    if (!H.hon || H.hon.why !== 'o är kort, som i ost, fast det bara står ett n efter') f.push('C5 hon: the note is not «o är kort, som i ost, fast det bara står ett n efter»');
    for (const p of ['i18n/strings.sv.json', 'i18n/level-instructions.json', 'i18n/strings.en.json']) {
      const s = fs.readFileSync(F(p), 'utf8');
      if (/utan hjärta lär du dig som helhet|A word without a heart is learned as a whole/.test(s)) f.push(`C5 ${p} still says a word without a heart is learned whole`);
    }
  }
  // C6
  {
    const { safeNouns } = require(F('lib/b2-common.js'));
    for (const th of ['vehicles', 'toys', 'sports bw', 'vehicles bw']) {
      for (const L of ['fr', 'it', 'pt', 'nl', 'sv', 'da', 'no', 'fi']) if (safeNouns(th, L).some((n) => n.noun === 'scooter')) f.push(`C6 ${L} ${th}: the moped drawing is still served as «scooter»`);
      // (re-measured 2026-12-01, live fix round 7, REVIEW-7 #35: es-MX calls the Vespa «motoneta» — new es draws avoid it (SHOULD);
      // en and de keep it)
      for (const L of ['en', 'de']) if (!safeNouns(th, L).some((n) => n.noun === 'scooter')) f.push(`C6 ${L} ${th}: the moped refused where its word names it (over-refusal)`);
      if (safeNouns(th, 'es').some((n) => n.noun === 'scooter')) f.push(`C6 es ${th}: the Vespa printed «scooter» is still served (es-MX «motoneta», round 7)`);
    }
    // the cross-theme picture index (themeless types) and the class survey (G1-481 prints the choices' words)
    const IDX = require(F('lib/b3-picture-index.js'));
    for (const L of ['fr', 'it', 'pt', 'nl', 'sv', 'da', 'no', 'fi']) if (IDX.candidates('scooter', L).length) f.push(`C6 ${L}: the cross-theme index still offers the moped for scooter`);
    if (!IDX.candidates('scooter', 'en').length) f.push('C6 en: the cross-theme index lost the moped (over-refusal)');
    for (const L of ['sv', 'fr', 'no']) for (const th of ['vehicles', 'toys']) for (let v = 1; v <= 8; v++) { let b; try { b = await loadType('G1-481').build({ theme: th, difficulty: 2, locale: L, unit: null }, { rng: makeRng(`c6|${L}|${th}|${v}`), variant: v }); } catch (e) { continue; } if (b.bodyHtml.includes('/scooter@3x')) f.push(`C6 G1-481 ${L} ${th} v${v}: the survey offers the moped`); }
  }
  // C7
  {
    const KEY = /^(Säg orden|Säg orden ett i taget|Diktamen|Meningen|Meningarna|Svaren|Svar på den öppna frågan|Facit|Ansiktena|Övningstexten|Ramsan|En berättelse i tre bilder|Läs en instruktion i taget|1 och 2|Guldlock och de tre björnarna)\b/;
    const ids = [];
    for (let n = 729; n <= 744; n++) ids.push('K-' + n);
    for (let n = 710; n <= 750; n++) ids.push('G1-' + n);
    let pages = 0, tpages = 0;
    for (const id of ids) {
      let t; try { t = loadType(id); } catch (e) { continue; }
      for (const lv of [1, 2, 3]) for (let s = 1; s <= 3; s++) {
        const b = await t.build({ theme: null, difficulty: lv, locale: 'sv', unit: null }, { rng: makeRng(`c7|${id}|${lv}|${s}`), variant: s });
        pages++;
        const strip = (b.bodyHtml.match(/<div class="sv-teach"[^>]*>([\s\S]*?)<\/div>/) || [])[1] || '';
        const leads = [...strip.matchAll(/<b>([^<]*)<\/b>/g)].map((m) => m[1]);
        const isReader = id.startsWith('G1-');
        for (const l of leads) {
          if (KEY.test(l) && !(l.startsWith('Guldlock') && lv < 3)) f.push(`C7 ${id} L${lv} #${s}: «${l}» is on the child's page`);
          if (isReader && /^Läs berättelsen/.test(l)) f.push(`C7 ${id} L${lv} #${s}: a story to listen to is on a reader's page`);
        }
        if (id === 'G1-743' && lv >= 2 && /Meningen: ”/.test(strip)) f.push(`C7 G1-743 L${lv} #${s}: the sentence the child types is on the child's page`);
        if (id === 'G1-749' && lv === 3 && /Instruktionen|saknas steg/.test(strip)) f.push(`C7 G1-749 L3 #${s}: the missing step is on the child's page`);
        if (id === 'G1-746' && lv === 2 && /till exempel ”/.test(strip)) f.push(`C7 G1-746 L2 #${s}: an example caption is on the child's page`);
        const tp = (b.extraPages || []).map((x) => x.bodyHtml).join('');
        if (tp) tpages++;
        for (const m of tp.matchAll(/<b[^>]*>([^<]*)<\/b>/g)) if (!m[1]) f.push(`C7 ${id} L${lv}: an empty lead on the teacher's page`);
        const mustTeacher = { 'G1-723': 'Säg orden', 'G1-739': 'Svaren', 'G1-744': 'Facit', 'G1-745': 'Svaren', 'G1-730': 'Meningarna' }[id];
        if (mustTeacher && !tp.includes(mustTeacher)) f.push(`C7 ${id} L${lv} #${s}: «${mustTeacher}» is not on the teacher's page`);
      }
    }
    if (pages < 400 || tpages < 100) f.push(`C7 only ${pages} pages / ${tpages} teacher's pages (vacuous)`);
  }
  // C8
  {
    let rows = 0;
    for (const id of ['K-307', 'K-288', 'K-306']) for (const L of ['fi', 'sv', 'de', 'en']) for (let v = 1; v <= 4; v++) {
      let b; try { b = await loadType(id).build({ theme: 'Things That Fly', difficulty: 2, locale: L, unit: null }, { rng: makeRng(`c8|${id}|${L}|${v}`), variant: v, interactive: true }); } catch (e) { continue; }
      for (const m of b.bodyHtml.matchAll(/data-lcs-count="(\d+)">(<div style="width:190px[^"]*">)(<div style="[^"]*">)?/g)) {
        if (+m[1] < 2) continue;
        rows++;
        if (!m[3] || /flex-direction:column/.test(m[3])) f.push(`C8 ${id} ${L} v${v}: ${m[1]} pictures stacked in a 128 px row`);
      }
    }
    if (rows < 10) f.push(`C8 only ${rows} MANY rows built (vacuous)`);
  }
  return f;
}

(async () => {
  const f = await checks();
  if (poisonArg) {
    const want = POISONS[poisonArg][2];
    const hit = f.find((x) => want.test(x));
    console.log(hit ? `${poisonArg}: killed (${hit.slice(0, 110)})` : `${poisonArg}: SURVIVED (${f.length} faults, none ${want})`);
    process.exit(hit ? 1 : 0);
  }
  console.log(`livefix r3: ${f.length} faults`);
  for (const x of f.slice(0, 30)) console.log('  FAIL ' + x);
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
