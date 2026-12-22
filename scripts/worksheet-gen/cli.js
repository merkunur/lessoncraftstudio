#!/usr/bin/env node
/**
 * cli.js — generate a wave of printable deck ZIPs ready for publish-wave.js.
 *
 *   node scripts/worksheet-gen/cli.js generate --wave waves/wave-001.json [--dry-run] [--force] [--limit N] [--types=K-238,K-239]
 *
 * Per instance: skip-if-ZIP-exists (idempotent resume) → renderInstance
 * (persistent browser page) → QA gate (lints + per-type verify must be empty;
 * failures recorded, NO zip) → preview/thumbnail assets → manifest →
 * deck.html → ZIP into out/staging/<waveId>/.
 *
 * Writes out/staging/<waveId>/_state.json (per-instance status) and
 * _summary.txt. --dry-run prints the enumeration only.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { enumerate, eligibleThemes, deckIdFor } = require('./enumerate.js');
const { loadType } = require('./lib/load-types.js');
const { resolveStrings, withLevelInstruction } = require('./i18n/strings.js');
const { renderInstance } = require('./render/render-instance.js');
const { buildManifest, scrapeImagesUsed } = require('./emit/manifest.js');
const { buildDeckHtml } = require('./emit/deck-html.js');
const localeHead = require('./lib/locale-head.js');
const { buildPreviewJpeg, buildThumbnail } = require('./emit/assets.js');
const { writeDeckZip } = require('./emit/zip.js');
const { resolveUnitTokens } = require('./lib/unit-axis.js');
const cacheManifest = require('./image-cache/resolve.js').manifest();
const INTERACTIVE_STRINGS = require('./i18n/interactive-instructions.json');
const publishI18n = require('../publish-cli/i18n.js');

/** The native on-screen instruction for an interactive type (throws when a locale lacks it — never English on a non-EN page). */
function interactiveInstruction(spec, locale, difficulty) {
  const fam = INTERACTIVE_STRINGS[spec.exerciseType];
  // a spec may name a different screen instruction per level (Rhyming Words: sort level 3 adds a "fits none" cross)
  const key = typeof spec.interactive.instructionKey === 'function' ? spec.interactive.instructionKey(difficulty, spec) : spec.interactive.instructionKey;
  const s = fam && fam[key] && fam[key][locale];
  if (!s) throw new Error('cli: no interactive instruction ' + spec.exerciseType + '.' + key + ' for ' + locale);
  return s;
}

function parseArgs(argv) {
  const args = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--dry-run') args.dryRun = true;
    else if (a === '--list-all') args.listAll = true;   // --dry-run prints every deck id (tools that check an enumeration)
    else if (a === '--force') args.force = true;
    else if (a === '--wave') args.wave = argv[++i];
    else if (a === '--limit') args.limit = Number(argv[++i]);
    else if (a.startsWith('--types=')) args.types = a.slice(8).split(',').map((t) => t.trim()).filter(Boolean);
    // --ids=<file>: render only these deck ids (one a line) of the enumeration; every id, slot and theme stays what the
    // whole wave gives it (tools/guessfix-regen.js --only-live: a repair renders the live pages, not the whole wave)
    else if (a.startsWith('--ids=')) args.ids = new Set(fs.readFileSync(a.slice(6), 'utf8').split(/\r?\n/).map((x) => x.trim()).filter(Boolean));
    else args._.push(a);
  }
  return args;
}

async function generate(args) {
  if (!args.wave) throw new Error('cli: --wave waves/wave-NNN.json is required');
  const plan = JSON.parse(fs.readFileSync(path.resolve(__dirname, args.wave), 'utf8'));
  const { instances, skipped } = enumerate(plan);
  // --types narrows a wave to a subset WITHOUT changing the wave id. deckId is
  // `wsg-<waveShort>-<variant>-<theme>-d<n>-<locale>` (enumerate.js), so
  // regenerating a few types under a NEW wave file would mint new deckIds —
  // new decks, not replacements — while re-running the whole original wave
  // would churn every unrelated type in it. This is how a fix reaches exactly
  // the decks it is meant to.
  let selected = instances;
  if (args.types) {
    const want = new Set(args.types);
    selected = instances.filter((it) => want.has(it.typeId));
    const missing = args.types.filter((t) => !instances.some((it) => it.typeId === t));
    if (missing.length) throw new Error('cli: --types not in this wave: ' + missing.join(', '));
    if (!selected.length) throw new Error('cli: --types matched no instances');
  }
  const list = args.limit ? selected.slice(0, args.limit) : selected;

  console.log('[wave ' + plan.id + '] ' + instances.length + ' instances enumerated' +
    (args.types ? ' -> ' + selected.length + ' after --types=' + args.types.join(',') : '') +
    (args.limit ? ' (limit ' + args.limit + ')' : '') +
    (skipped.length ? '; ' + skipped.length + ' types skipped' : ''));
  skipped.forEach((s) => console.log('  SKIP-TYPE ' + s.typeId + ': ' + s.reason));

  if (args.dryRun) {
    const shown = args.listAll ? list : list.slice(0, 30);
    shown.forEach((it) => console.log('  ' + it.deckId));
    if (list.length > shown.length) console.log('  … +' + (list.length - shown.length) + ' more');
    return;
  }

  const stagingDir = path.join(__dirname, 'out', 'staging', plan.id);
  const workDir = path.join(__dirname, 'out', 'render', plan.id);
  fs.mkdirSync(stagingDir, { recursive: true });
  fs.mkdirSync(workDir, { recursive: true });

  const puppeteer = require('puppeteer');
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();

  const state = { wave: plan.id, startedAt: new Date().toISOString(), done: [], failed: [], skippedExisting: 0, retriedThemes: [] };
  const t0 = Date.now();

  // Themes already assigned per (type, difficulty, locale) — the alternate-theme
  // retry must never duplicate a sibling slot's theme (same variant_id + theme +
  // mode would collide on slug).
  const assigned = new Map();
  const slotKey = (it) => it.typeId + '|d' + it.difficulty + '|' + it.locale + '|v' + (it.variant || 1) + '|u' + (it.unit || '');
  list.forEach((it) => {
    if (!it.cacheTheme) return;
    if (!assigned.has(slotKey(it))) assigned.set(slotKey(it), new Set());
    assigned.get(slotKey(it)).add(it.cacheTheme);
  });

  async function produce(spec, strings, it, deckId, cacheTheme) {
    const r = await renderInstance({
      type: spec, theme: cacheTheme, difficulty: it.difficulty, locale: it.locale,
      variant: it.variant, seedVariant: it.seedVariant || null, buildExtra: it.buildExtra || null, unit: it.unit || null, page, outDir: workDir, baseName: deckId, seedEpoch: plan.seedEpoch || 1, strings,
      // wave "interactive": true (Level Set) + a type that declares `interactive` → screen version + answer key
      interactive: !!(plan.interactive && spec.interactive),
      interactiveInstruction: plan.interactive && spec.interactive ? (strings.screenInstruction || interactiveInstruction(spec, it.locale, it.difficulty)) : null,
      answerKeySuffix: plan.interactive && spec.interactive ? publishI18n.resolve(it.locale, 'topicPage.deckCard.answerKeyLink', 'Answer Key').value : null,
    });
    const fails = [].concat(r.qa.lints || [], r.qa.verify || [], (r.interactive && r.interactive.lints) || []);
    if (fails.length) return { qaFails: fails };
    const preview = await buildPreviewJpeg(r.pngPath);
    const thumbnailBuf = await buildThumbnail(r.pngPath);
    const imagesUsed = scrapeImagesUsed(r.html, cacheManifest);
    const manifest = buildManifest({
      spec, cacheTheme: cacheTheme, difficulty: it.difficulty, locale: it.locale,
      variant: it.variant, unit: it.unit || null, deckId: deckId, generatedAt: new Date().toISOString(), strings: r.strings || strings, imagesUsed,
      unitInSlug: plan.unitInSlug !== false,   // wave JSON "unitInSlug": false (nt2-G: one unit per face per locale, the landing's deck slug is <family>-<id>)
      indexable: plan.indexable !== false,   // wave JSON "indexable": false → visible to teachers, never indexed
      interactive: r.interactive ? { kind: r.interactive.kind } : null,
    });
    const interactive = r.interactive
      ? { kind: r.interactive.kind, items: r.interactive.items, marks: r.interactive.marks, instruction: (r.strings && r.strings.screenInstruction) || (strings.screenInstruction) || interactiveInstruction(spec, it.locale, it.difficulty), preview: await buildPreviewJpeg(r.interactive.pngPath),
        // the robot gate's oracle needs the page's theme + level (it recomputes the answers from the vocabulary)
        ctx: { theme: cacheTheme, difficulty: it.difficulty, level3: !!(spec.difficulty[it.difficulty] && spec.difficulty[it.difficulty].level3), ...(spec.interactive.ranksFromAnswers ? { ranksFromAnswers: true } : {}), ...(spec.interactive.countGroups ? { countGroups: true } : {}), ...(typeof spec.interactive.maxDigits === 'function' ? { maxDigits: spec.interactive.maxDigits(spec.difficulty[it.difficulty]) } : {}), ...(typeof spec.interactive.wordPad === 'function' ? spec.interactive.wordPad(spec.difficulty[it.difficulty], it.locale) : {}), ...(r.interactive.paint ? { paint: r.interactive.paint, design: r.meta && r.meta.design } : {}), ...(r.interactive.trace ? { trace: r.interactive.trace } : {}), ...(r.interactive.clock ? { clock: r.interactive.clock } : {}), ...(r.interactive.grid ? { grid: r.interactive.grid } : {}), ...(r.interactive.book ? { book: r.interactive.book, ui: r.interactive.ui } : {}), ...(r.interactive.picks ? { picks: r.interactive.picks } : {}), ...(typeof spec.interactive.screenCtx === 'function' ? spec.interactive.screenCtx(r.interactive.items) : {}) } }
      : null;
    const deckHtml = buildDeckHtml({ manifest, spec, strings: r.strings || strings, locale: it.locale, preview, interactive, keyed: !!interactive || localeHead.hasKey(it.locale, r.html) });
    writeDeckZip({ stagingDir, deckId: deckId, manifest, deckHtml, pdfPath: r.pdfPath, thumbnailBuf, answerKeyPath: r.interactive ? r.interactive.keyPdfPath : null });
    return { ok: true };
  }

  try {
    for (let i = 0; i < list.length; i++) {
      const it = list[i];
      if (args.ids && !args.ids.has(it.deckId)) continue;
      const zipPath = path.join(stagingDir, it.deckId + '.zip');
      if (!args.force && fs.existsSync(zipPath)) { state.skippedExisting++; continue; }

      const spec = loadType(it.typeId);
      const s0 = withLevelInstruction(resolveStrings(it.typeId, it.locale, spec), it.typeId, it.difficulty, it.locale);
      // a type may title each copy itself (Level Set: a cursive group page names its letters)
      const s1 = spec.copyStrings ? spec.copyStrings(s0, { locale: it.locale, difficulty: it.difficulty, unit: it.unit || null, variant: it.variant, seedVariant: it.seedVariant || null }) : s0;
      const strings = resolveUnitTokens(s1, spec, it.unit || null, it.locale);
      try {
        let res = await produce(spec, strings, it, it.deckId, it.cacheTheme);
        // a type may offer ALTERNATIVE build knobs to try when a NEW (level-set) page fails its checks
        // (Cursive: the letters one step larger / smaller) — the first variant that passes every check ships
        if (res.qaFails && typeof spec.qaRetries === 'function') {
          for (const extra of spec.qaRetries(it) || []) {
            let r2;
            try { r2 = await produce(spec, strings, { ...it, buildExtra: extra }, it.deckId, it.cacheTheme); } catch (e) { continue; }
            if (!r2.qaFails) { console.log('  QA-RETRY ' + it.deckId + ' passed with ' + JSON.stringify(extra)); res = r2; break; }
          }
        }
        if (res.qaFails) {
          state.failed.push({ deckId: it.deckId, qa: res.qaFails });
          console.error('  QA-FAIL ' + it.deckId + ': ' + JSON.stringify(res.qaFails).slice(0, 200));
          continue;
        }
        state.done.push(it.deckId);
      } catch (e) {
        // A render throw on a THEMED instance usually signals theme-type
        // incompatibility beyond the minNouns gate (no flat nouns, too few
        // asymmetric shapes, no mass rank, …) — retry the slot with the
        // remaining eligible themes before declaring failure.
        let recovered = false;
        // ⚠ NEVER substitute a PINNED theme. themeOverrides names the theme the
        // slug, title, instruction and landing page were all written against, so
        // a substitution here ships a deck whose picture contradicts every one of
        // them — K-310 shipped animals under a fruits pin exactly this way, and
        // the THEME-RETRY line that recorded it was lost in a 1,100-deck log.
        // Recovery stays correct for a round-robin theme, which was arbitrary.
        if (it.themePinned) {
          state.failed.push({ deckId: it.deckId, error: 'PINNED THEME FAILED: ' + e.message });
          console.error('  ERROR ' + it.deckId + ': pinned theme "' + it.cacheTheme +
            '" cannot render and MUST NOT be substituted — ' + e.message);
          continue;
        }
        if (it.cacheTheme) {
          const tried = new Set([it.cacheTheme]);
          const taken = assigned.get(slotKey(it)) || new Set();
          const candidates = eligibleThemes(spec, plan.themes || [])
            .filter((t) => !tried.has(t) && !taken.has(t));
          for (const altTheme of candidates) {
            const altDeckId = deckIdFor(plan.id, spec, altTheme, it.difficulty, it.locale, it.variant, it.unit || null);
            if (!args.force && fs.existsSync(path.join(stagingDir, altDeckId + '.zip'))) continue;
            try {
              const res = await produce(spec, strings, it, altDeckId, altTheme);
              if (res.qaFails) continue;
              taken.add(altTheme);
              assigned.set(slotKey(it), taken);
              state.done.push(altDeckId);
              state.retriedThemes.push({ from: it.deckId, to: altDeckId, reason: e.message });
              console.log('  THEME-RETRY ' + it.deckId + ' → ' + altDeckId + ' (' + e.message.slice(0, 80) + ')');
              recovered = true;
              break;
            } catch (e2) { /* try next theme */ }
          }
        }
        if (!recovered) {
          state.failed.push({ deckId: it.deckId, error: e.message });
          console.error('  ERROR ' + it.deckId + ': ' + e.message);
        }
      }
      if ((i + 1) % 25 === 0) {
        const rate = (Date.now() - t0) / (i + 1);
        console.log('  ' + (i + 1) + '/' + list.length + ' (' + Math.round(rate) + 'ms/instance, ETA ' +
          Math.round((list.length - i - 1) * rate / 60000) + 'min)');
        fs.writeFileSync(path.join(stagingDir, '_state.json'), JSON.stringify(state, null, 2));
      }
    }
  } finally {
    await browser.close();
  }

  state.finishedAt = new Date().toISOString();
  fs.writeFileSync(path.join(stagingDir, '_state.json'), JSON.stringify(state, null, 2));
  const summary = [
    'wave: ' + plan.id,
    'enumerated: ' + instances.length + (args.limit ? ' (limit ' + args.limit + ')' : ''),
    'zipped: ' + state.done.length,
    'already-existed (resume skips): ' + state.skippedExisting,
    'failed: ' + state.failed.length,
    'types skipped at enumeration: ' + skipped.length,
    '',
  ].concat(state.failed.map((f) => 'FAIL ' + f.deckId + ': ' + (f.error || JSON.stringify(f.qa).slice(0, 160)))).join('\n');
  fs.writeFileSync(path.join(stagingDir, '_summary.txt'), summary + '\n');
  console.log('\n' + summary);
}

(async () => {
  const args = parseArgs(process.argv.slice(2));
  const cmd = args._[0];
  if (cmd !== 'generate') {
    console.error('usage: node cli.js generate --wave waves/wave-NNN.json [--dry-run] [--force] [--limit N]');
    process.exit(2);
  }
  try { await generate(args); }
  catch (e) { console.error(e); process.exit(1); }
})();
