#!/usr/bin/env node
// audit-hero-h1-fit.js — does the homepage heading fit its box in every language? Added 2026-12-07 after longer
// headings ran under the picture frames (long compounds) or onto the wall rail (a 4th line) — no gate measured it.
// Run against production through an SSH tunnel:  ssh -N -L 8443:127.0.0.1:443 root@65.108.5.250  then
//   node scripts/audit-hero-h1-fit.js        (exit 1 when any language x width fails; 'hyph' tests hyphens:auto)
const puppeteer = require('puppeteer');
const HYPH = process.argv.includes('hyph');
// --locales=es,pt measures only these; --try='es:New heading' (repeatable) puts that heading into the live page before measuring
const ONLY = (process.argv.find((a) => a.startsWith('--locales=')) || '').slice(10).split(',').filter(Boolean);
const TRY = process.argv.filter((a) => a.startsWith('--try=')).map((a) => [a.slice(6, 8), a.slice(9)]);
const LOCS = ['en', 'de', 'es', 'fr', 'it', 'pt', 'nl', 'sv', 'da', 'no', 'fi'].filter((l) => !ONLY.length || ONLY.includes(l));
const WIDTHS = [320, 360, 412, 768, 1024, 1366];
(async () => {
  const b = await puppeteer.launch({ headless: 'new', args: ['--host-resolver-rules=MAP www.lessoncraftstudio.com 127.0.0.1:8443', '--ignore-certificate-errors'] });
  const p = await b.newPage();
  let bad = 0;
  for (const loc of LOCS) {
    for (const w of WIDTHS) {
      await p.setViewport({ width: w, height: 800 });
      await p.goto(`https://www.lessoncraftstudio.com/${loc}`, { waitUntil: 'networkidle2', timeout: 60000 });
      if (HYPH) await p.addStyleTag({ content: '.hv10-h1{hyphens:auto;-webkit-hyphens:auto}' });
      for (const [l, t] of TRY) if (l === loc) await p.evaluate((x) => { document.querySelector('.hv10-h1').textContent = x; }, t);
      await p.evaluate(() => document.fonts.ready);
      const r = await p.evaluate(() => {
        const h = document.querySelector('.hv10-h1');
        if (!h) return { err: 'no h1' };
        const box = h.getBoundingClientRect();
        const range = document.createRange(); range.selectNodeContents(h);
        const rects = [...range.getClientRects()].filter((x) => x.width > 2);
        const left = Math.min(...rects.map((x) => x.left)), right = Math.max(...rects.map((x) => x.right));
        // frames: anything framed hanging on the wall (art pieces), any element whose class contains "frame" or "piece"
        const frames = [...document.querySelectorAll('[class*="frame"],[class*="piece"]')].map((e) => e.getBoundingClientRect()).filter((f) => f.width > 10 && f.height > 10);
        let hit = 0;
        for (const t of rects) for (const f of frames) {
          const ox = Math.min(t.right, f.right) - Math.max(t.left, f.left), oy = Math.min(t.bottom, f.bottom) - Math.max(t.top, f.top);
          if (ox > 1 && oy > 1) hit = Math.max(hit, Math.round(ox));
        }
        const lines = new Set(rects.map((x) => Math.round(x.top))).size;
        return { over: Math.round(Math.max(box.left - left, right - box.right)), hit, lines, text: h.textContent };
      });
      const ok = !r.err && r.over <= 1 && r.hit === 0;
      if (!ok) bad++;
      console.log(`${ok ? 'ok  ' : 'BAD '} ${loc} ${w}  over=${r.over}px frameOverlap=${r.hit}px lines=${r.lines}  ${r.err || ''}`);
      if (!ok || (loc === 'de' && (w === 360 || w === 1024))) await p.screenshot({ path: `${require("os").tmpdir()}/hero-fit-${HYPH ? 'h-' : ''}${loc}-${w}.png`, clip: { x: 0, y: 0, width: w, height: Math.min(800, w * 0.6 + 180) } });
    }
  }
  process.exitCode = bad ? 1 : 0;
  console.log(`${bad} of ${LOCS.length * WIDTHS.length} bad${HYPH ? ' (with hyphens:auto)' : ''}`);
  await b.close();
})();
