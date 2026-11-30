#!/usr/bin/env node
/**
 * K-381 Story Sequencing Cut and Paste: the order words under the frames are whole words (2026-11-30, live fix).
 *
 * A German teacher read «Zum Schlu» under the fourth frame of level 3: the build stripped the trailing punctuation of the
 * locale's four openers with the class [s,;:.] (a lost backslash), so every opener ending in s lost it — de «Zum Schluss»,
 * es «Después», fr «Puis», pt «Depois». The screen version (lib/story-sequencing-screen.js) had the right class.
 *
 * In 11 locales × levels 1-3 × copies 1..N, rendered (puppeteer, file:// fonts), print and answer key:
 *   W1 every tag under a frame is a WHOLE word sequence of the page's own printed instruction (which names the order
 *      words: "… über Zuerst, Dann, Danach und Zum Schluss") — the instruction is the native panel's text, never derived
 *      from the same code as the tags;
 *   W2 the tags read in order, one per frame, the level's count (3 / 3 / 4);
 *   W3 no tag is clipped: its text fits its box, the box lies inside its frame's column and inside the page.
 * POISONS (each must FAIL on its own rule; the real build must PASS):
 *   P1 the old class [s,;:.] back                    → W1 (de / es / fr / pt level 3)
 *   P2 the level-3 openers of de with a letter cut   → W1
 *   P3 a tag squeezed to 40 px (overflow hidden)      → W3
 *
 *   node scripts/worksheet-gen/qa/verify-k381-order-words.js [--copies=2]
 */
'use strict';
const fs = require('fs');
const path = require('path');
const os = require('os');
const Module = require('module');
const WG = path.resolve(__dirname, '..');
const { makeRng, instanceSeed } = require(path.join(WG, 'lib', 'rng.js'));
const { resolveStrings, withLevelInstruction } = require(path.join(WG, 'i18n', 'strings.js'));
const { buildPage } = require(path.join(WG, 'page', 'shell.js'));
const BASE = path.join(WG, 'types', 'k', 'K-379-story-sequencing.js');
const TYPE = path.join(WG, 'types', 'k', 'K-381-story-sequencing-cut-and-paste-first-next-last.js');
const LOCS = ['en', 'de', 'es', 'fr', 'it', 'pt', 'nl', 'sv', 'da', 'no', 'fi'];
const COPIES = Number((process.argv.find((a) => a.startsWith('--copies=')) || '--copies=2').slice(9));

function fresh(baseSrc) {
  for (const k of Object.keys(require.cache)) if (k === BASE || k === TYPE) delete require.cache[k];
  if (baseSrc) { const m = new Module(BASE, module); m.filename = BASE; m.paths = Module._nodeModulePaths(path.dirname(BASE)); m._compile(baseSrc, BASE); m.loaded = true; require.cache[BASE] = m; }
  return require(TYPE);
}

async function run(page, baseSrc, opts = {}) {
  const type = fresh(baseSrc);
  const f = [];
  let pages = 0;
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'k381w-'));
  for (const L of opts.locs || LOCS) for (const lv of opts.levels || [1, 2, 3]) for (let v = 1; v <= (opts.copies || COPIES); v++) for (const key of [false, true]) {
    const strings = withLevelInstruction(resolveStrings('K-381', L, type), 'K-381', lv, L);
    const rng = makeRng(instanceSeed({ typeId: 'K-381', theme: null, difficulty: lv, seedEpoch: 1, variant: v, unit: null }));
    let built = await type.build({ theme: null, difficulty: lv, locale: L, unit: null }, { rng, variant: v, ...(key ? { answerKey: true } : {}) });
    if (opts.mutateHtml) built = { ...built, bodyHtml: opts.mutateHtml(built.bodyHtml) };
    const html = buildPage({ title: strings.title, instruction: strings.instruction, bodyHtml: built.bodyHtml, locale: L, pageSize: L === 'en' ? 'letter' : 'a4' });
    const fp = path.join(tmp, 'p.html');
    fs.writeFileSync(fp, html);
    await page.goto(require('url').pathToFileURL(fp).href, { waitUntil: 'networkidle0' });
    await page.evaluate(() => document.fonts.ready);
    const got = await page.evaluate(() => {
      const pr = document.querySelector('[data-lcs-page]').getBoundingClientRect();
      const lines = [...document.querySelectorAll('[data-lcs-line]')].map((ln) => {
        const tags = [...ln.querySelectorAll('[data-lcs-word-k]')];
        return tags.map((t) => { const r = t.getBoundingClientRect(); const col = t.parentElement.getBoundingClientRect(); return { text: t.textContent, k: +t.dataset.lcsWordK, fits: t.scrollWidth <= t.clientWidth + 1, inCol: r.left >= col.left - 1 && r.right <= col.right + 1, inPage: r.left >= pr.left && r.right <= pr.right && r.bottom <= pr.bottom }; });
      });
      return { lines };
    });
    pages++;
    const need = lv === 3 ? 4 : 3;
    const instr = strings.instruction;
    const tag = `${L} L${lv} #${v}${key ? ' key' : ''}`;
    if (!got.lines.length) f.push(`W2 ${tag}: no line of frames`);
    got.lines.forEach((tags, li) => {
      if (tags.length !== need) f.push(`W2 ${tag} line ${li + 1}: ${tags.length} tags, the level has ${need} frames`);
      tags.forEach((t, k) => {
        if (t.k !== k) f.push(`W2 ${tag} line ${li + 1}: tag ${k + 1} is word ${t.k + 1}`);
        const esc = t.text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        if (!t.text.trim() || !new RegExp('(?<!\\p{L})' + esc + '(?!\\p{L})', 'u').test(instr)) f.push(`W1 ${tag} line ${li + 1}: the tag «${t.text}» is not a whole word of the instruction «${instr}»`);
        if (!t.fits || !t.inCol || !t.inPage) f.push(`W3 ${tag} line ${li + 1}: the tag «${t.text}» is clipped (fits ${t.fits}, in its column ${t.inCol}, on the page ${t.inPage})`);
      });
    });
  }
  fs.rmSync(tmp, { recursive: true, force: true });
  fresh(null);
  return { f, pages };
}

(async () => {
  const puppeteer = require('puppeteer');
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  await page.setViewport({ width: 703, height: 945 });
  const out = [];
  let bad = 0;
  try {
    const r0 = await run(page, null);
    bad += r0.f.length;
    out.push(`REAL BUILD: ${r0.f.length} failures over ${r0.pages} rendered pages`);
    r0.f.slice(0, 20).forEach((x) => out.push('  ' + x));
    const src = fs.readFileSync(BASE, 'utf8');
    const FIXED = '.replace(/[\\s,;:.]+$/u, \'\')) : block.words3';
    if (!src.includes(FIXED)) throw new Error('K-379: the order-word strip moved — update the poisons');
    const poisons = [
      ['P1', /^W1 (de|es|fr|pt) L3 .*«(Zum Schlu|Despué|Pui|Depoi)»/, { baseSrc: src.replace(FIXED, '.replace(/[s,;:.]+$/u, \'\')) : block.words3'), locs: ['de', 'es', 'fr', 'pt'], levels: [3], copies: 1 }],
      ['P2', /^W1 de L3 .*«Zum Schlus»/, { baseSrc: src.replace(FIXED, '.replace(/[\\s,;:.]+$/u, \'\').replace(/ss$/u, \'s\')) : block.words3'), locs: ['de'], levels: [3], copies: 1 }],
      ['P3', /^W3 de L1 /, { mutateHtml: (h) => h.replace('class="ss-word"', 'class="ss-word" data-poison="1"').replace(/(data-poison="1" [^>]*style=")/, '$1width:40px;overflow:hidden;'), locs: ['de'], levels: [1], copies: 1 }],
    ];
    for (const [id, want, o] of poisons) {
      const r = await run(page, o.baseSrc || null, o);
      const hit = r.f.find((x) => want.test(x));
      if (!r.f.length) { bad++; out.push(`${id}: SILENT`); } else if (!hit) { bad++; out.push(`${id}: WRONG REASON: ${r.f[0]}`); } else out.push(`${id}: killed (${hit.slice(0, 120)})`);
    }
  } finally { await browser.close(); }
  console.log(out.join('\n'));
  console.log(bad ? `FAIL (${bad})` : 'PASS');
  process.exit(bad ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
