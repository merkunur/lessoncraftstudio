#!/usr/bin/env node
/**
 * verify-va-font.js — the gate of the LCS VA school font (assets/fonts/cursive/lcs-schulschrift-va.woff2, built by
 * tools/patch-va-font.py from the Google Fonts build of Playwrite DE VA), 2026-11-30.
 *
 *   node qa/verify-va-font.js [--font=<woff2>] [--no-poison]
 *
 * Renders in Chromium (the browser every page and maker is printed with) and measures the ink:
 *   1  Querstrich  every t in every context — alone, word-initial before each lowercase letter, final after each
 *                  lowercase letter, medial between each lowercase letter and a, the tt/ttt chains — has a horizontal
 *                  bar in the band of the upper Mittelband line (x-height ± 0.08 em), at least 0.2 em long, crossing the
 *                  t's own stem: the stem has ink above and below the band inside the bar, and the bar reaches at least
 *                  0.05 em past the stem on both sides. A t is found by its character box (Range.getClientRects), so
 *                  a bar of a neighbouring letter never counts.
 *   2  start      every lowercase letter a-z ä ö ü ß, word-initial (alone, before a, before n) begins at the upper
 *                  Mittelband: no ink between the baseline and the Mittelband line to the left of the letter's box (a
 *                  lead-in from the baseline starts left of the box; a descender — f, j, p, z, ß — lies below the
 *                  baseline and does not count).
 *   3  one stroke  above the bar every t is ONE stroke (the up stroke and the down stroke of the VA t cover each
 *                  other; a join ends on the line): in the rows 0.06-0.18 em above the line, at most two rows show a
 *                  second stroke beside the stem or a stroke wider than 0.11 em (the stem is 0.087 em). Playwrite's
 *                  joins climb beside the stem to the t's top: 0.12-0.15 em of ink there (measured), an open loop that
 *                  reads as an l (review G2-640).
 *   4  foot        the t's foot is one round turn to the right and encloses nothing: in a box from 0.5 em left to
 *                  0.15 em right of the stem foot, 0.3 em above to 0.05 em below the baseline, no white counter (more
 *                  than 4 px) that is cut off from the box's edge. Playwrite curls round a small eye there. (A window by
 *                  position cannot tell the curl from the join that arrives from the letter before: both lie 0.11-0.45
 *                  em left of the stem, measured.) The stem line: the centre of the right-most stroke in the t's box
 *                  0.2 em above the line, followed down the font's slant (0.177).
 *   5  C, K, A, R  C, K, A and R join the next small letter wherever E does (the VA joins them; review G2-641 «C … Clara:
 *                  absetzen»): the capital is drawn alone in ink with the rest transparent, then the rest in ink with the
 *                  capital transparent; the word joins when the two inks touch. E is the control (it must join, too).
 *   6  t height    the VA t rises about half way into the Oberband: its stem's top lies 0.60-0.85 em above the baseline
 *                  (the ascender of l, h, k, d is at 0.99 em; the height is how a child tells t from l). The top: the
 *                  highest ink within 0.06 em of the t's stem line.
 *   7  umlauts     the dots of Ä, Ö, Ü stand over their capital, standalone and joined: the capital is drawn alone in ink
 *                  (the rest of the word transparent); the dots (the ink above the cap height) centre inside the
 *                  capital's ink, and a joined capital's dots stand where the standalone capital's do (0.03 em).
 *   poisons (each against the shipped font as its clean control):
 *     P1  the Google Fonts original (tools/font-src/playwrite-de-va.google.woff2) fails check 1 on EVERY t and check 2
 *         on b, f, h, k, l, s, t — and on no other letter; and it fails checks 3 and 4 on every t;
 *     P2  Playwrite DE LA (crossed t, LA lead-ins) passes check 1 and fails check 2: the two checks measure different
 *         things;
 *     P3  the shipped font with the bar painted over in white fails check 1 (the detector reads ink, not names);
 *     P4  the shipped font with a stroke drawn beside every stem above the line fails check 3 on every t;
 *     P5  the shipped font with a small ring drawn left of every foot fails check 4 on every t;
 *     P7  the shipped font with a second pair of dots drawn beside every umlaut fails check 7;
 *     P8  the Google original fails check 6 on every t (its t reaches the ascender);
 *     P6  the Google original joins no C word; its K leg touches only the baseline lead-ins of b f h k l s t (which the
 *         shipped font removes), never another letter; it joins the same E words as the shipped font.
 */
'use strict';
const path = require('path');
const fs = require('fs');
const WG = path.join(__dirname, '..');
const puppeteer = require(require.resolve('puppeteer', { paths: [WG] }));
const sharp = require(require.resolve('sharp', { paths: [WG, path.join(WG, '..', '..')] }));

const args = process.argv.slice(2);
const opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const SHIPPED = path.join(WG, 'assets', 'fonts', 'cursive', 'lcs-schulschrift-va.woff2');
const FONT = opt('font', SHIPPED);
const ORIGINAL = path.join(WG, 'tools', 'font-src', 'playwrite-de-va.google.woff2');
const DELA = path.join(WG, 'assets', 'fonts', 'cursive', 'playwrite-de-la.woff2');
const NO_POISON = args.includes('--no-poison');

const LOWER = [...'abcdefghijklmnopqrstuvwxyzäöüß'];
const T_WORDS = ['t', 'tt', 'ttt', 'att', 'tta', 'Otto', 'Bett', 'mit', 'nett', 'Anton']
  .concat(LOWER.map((c) => 't' + c), LOWER.map((c) => c + 't'), LOWER.map((c) => c + 'ta'));
const INI_WORDS = LOWER.flatMap((c) => [c, c + 'a', c + 'n']);
const E = 100;   // px per em

let pass = 0; const fails = [];
const ok = (c, msg) => { if (c) pass++; else fails.push(msg); };

/** render the words in one page with a font and measure them; returns per word { tBars: [bool per t], leadIn: px } */
async function measure(browser, fontFile, opts = {}) {
  const page = await browser.newPage();
  const words = T_WORDS.concat(INI_WORDS);
  const COLS = 6, CW = 520, CH = 230;
  const html = `<html><head><style>@font-face{font-family:VA;src:url(data:font/woff2;base64,${fs.readFileSync(fontFile).toString('base64')})}
    body{margin:0;background:#fff}.w{position:absolute;width:${CW - 40}px;height:${CH}px;padding-left:80px;font-family:VA;font-size:${E}px;line-height:${CH}px;white-space:nowrap;color:#000}
    .bl{display:inline-block;width:0;height:0}</style></head><body>${words.map((w, i) => `<div class="w" style="left:${(i % COLS) * CW}px;top:${Math.floor(i / COLS) * CH}px"><span class="tx">${w}</span><span class="bl"></span></div>`).join('')}</body></html>`;
  await page.setViewport({ width: COLS * CW, height: Math.ceil(words.length / COLS) * CH, deviceScaleFactor: 1 });
  await page.setContent(html);
  await page.evaluate(() => document.fonts.ready);
  const loaded = await page.evaluate(() => document.fonts.check('100px VA') && [...document.fonts].some((f) => f.family === 'VA' && f.status === 'loaded'));
  if (!loaded) throw new Error('the font did not load: ' + fontFile);
  const boxes = await page.evaluate(() => [...document.querySelectorAll('.w')].map((d) => {
    const node = d.querySelector('.tx').firstChild, txt = node.textContent, r = document.createRange();
    const chars = [...txt].map((c, i) => { r.setStart(node, i); r.setEnd(node, i + 1); const b = r.getBoundingClientRect(); return { c, l: b.left, r: b.right }; });
    return { txt, chars, base: d.querySelector('.bl').getBoundingClientRect().bottom, left: d.getBoundingClientRect().left };
  }));
  if (opts.addLoop || opts.addCurl) {
    // P4 / P5: ink where a loop's up stroke or a foot curl would be (positions from the measured stem of the clean font)
    await page.evaluate((E, stems, kind) => {
      const ws = [...document.querySelectorAll('.w')];
      stems.forEach(([wi, ci, x2, base, Y]) => {
        const m = document.createElement('div');
        if (kind === 'loop') { const y0 = Y - 0.3 * E, y1 = Y - 0.1 * E; const x = x2 - 0.177 * ((y0 + y1) / 2 - (Y - 0.2 * E)) - 0.1 * E; m.style.cssText = `position:absolute;left:${x - 0.03 * E}px;top:${y0}px;width:${0.06 * E}px;height:${y1 - y0}px;background:#000;border-radius:${0.03 * E}px`; }
        else { const y = base - 0.08 * E; const x = x2 - 0.177 * (y - (Y - 0.2 * E)) - 0.17 * E; m.style.cssText = `position:absolute;left:${x - 0.06 * E}px;top:${y - 0.06 * E}px;width:${0.12 * E}px;height:${0.12 * E}px;box-sizing:border-box;border:${0.035 * E}px solid #000;border-radius:50%`; }
        document.body.appendChild(m);
      });
    }, E, opts.stems, opts.addLoop ? 'loop' : 'curl');
  }
  if (opts.paintOverBars) {
    // P3: a white band over the Mittelband line of every t box (the stem stays, the bar goes)
    await page.evaluate((E) => {
      for (const d of document.querySelectorAll('.w')) {
        const node = d.querySelector('.tx').firstChild, txt = node.textContent, r = document.createRange(), base = d.querySelector('.bl').getBoundingClientRect().bottom;
        [...txt].forEach((c, i) => { if (c !== 't') return; r.setStart(node, i); r.setEnd(node, i + 1); const b = r.getBoundingClientRect();
          for (const [x0, x1] of [[b.left - 0.25 * E, b.left + 0.27 * E], [b.right - 0.18 * E, b.right + 0.25 * E]]) {
            const m = document.createElement('div'); m.style.cssText = `position:absolute;left:${x0}px;top:${base - 0.5 * E - 0.07 * E}px;width:${x1 - x0}px;height:${0.14 * E}px;background:#fff`; document.body.appendChild(m); } });
      }
    }, E);
  }
  const png = await page.screenshot({ fullPage: true });
  await page.close();
  const { data, info } = await sharp(png).greyscale().raw().toBuffer({ resolveWithObject: true });
  const ink = (x, y) => { x = Math.round(x); y = Math.round(y); if (x < 0 || y < 0 || x >= info.width || y >= info.height) return false; return data[y * info.width + x] < 140; };
  const runs = (y, x0, x1) => { const out = []; let s = null; for (let x = Math.floor(x0); x <= Math.ceil(x1); x++) { const k = ink(x, y); if (k && s === null) s = x; if (!k && s !== null) { out.push([s, x - 1]); s = null; } } if (s !== null) out.push([s, Math.ceil(x1)]); return out; };
  return boxes.map((b) => {
    const Y = b.base - 0.5 * E;   // the upper Mittelband line
    const tBars = [], tStems = [], tLoops = [], tFeet = [], tTops = [];
    b.chars.forEach((ch, i) => {
      if (ch.c !== 't') return;
      let found = false;
      for (let y = Math.round(Y - 0.08 * E); y <= Math.round(Y + 0.08 * E) && !found; y++) {
        for (const [a0, a1] of runs(y, ch.l - 0.2 * E, ch.r + 0.2 * E)) {
          if (a1 - a0 < 0.2 * E) continue;
          // the t's own stem: ink 0.14 em above and 0.14 em below the bar row inside the bar, centred inside the t's box
          const up = runs(y - 0.14 * E, a0, a1), down = runs(y + 0.14 * E, a0, a1);
          for (const [s0, s1] of up) {
            const c = (s0 + s1) / 2;
            if (c < ch.l || c > ch.r) continue;
            if (!(s0 >= a0 + 0.05 * E && s1 <= a1 - 0.05 * E)) continue;
            if (!down.some(([d0, d1]) => d1 >= s0 - 0.12 * E && d0 <= s1 + 0.04 * E)) continue;
            found = true; break;
          }
          if (found) break;
        }
      }
      tBars.push(found);
      // the stem line: the right-most stroke in the t's box 0.2 em above the line, down the font's slant
      const y2 = Math.round(Y - 0.2 * E);
      const inBox = runs(y2, ch.l, ch.r + 0.05 * E);
      const x2 = inBox.length ? (inBox[inBox.length - 1][0] + inBox[inBox.length - 1][1]) / 2 : null;
      const cAt = (y) => x2 - 0.177 * (y - y2);
      let loopRows = 0, foot = 0;
      if (x2 !== null) {
        for (let y = Math.round(Y - 0.18 * E); y <= Math.round(Y - 0.06 * E); y++) {
          const rs = runs(y, cAt(y) - 0.2 * E, cAt(y) + 0.08 * E);
          const own = rs.find(([r0, r1]) => r0 <= cAt(y) + 0.02 * E && r1 >= cAt(y) - 0.02 * E);
          if (rs.length >= 2 || (own && own[1] - own[0] + 1 > 0.11 * E)) loopRows++;
        }
        // the foot box: 0.5 em left to 0.15 em right of the stem foot, 0.3 em above to 0.05 em below the baseline;
        // white pixels that cannot reach the box's edge are an enclosed counter
        const fx = cAt(b.base), X0 = Math.round(fx - 0.5 * E), X1 = Math.round(fx + 0.15 * E), Y0 = Math.round(b.base - 0.3 * E), Y1 = Math.round(b.base + 0.05 * E);
        const bw = X1 - X0 + 1, bh = Y1 - Y0 + 1, seen = new Uint8Array(bw * bh), st = [];
        for (let x = 0; x < bw; x++) for (const y of [0, bh - 1]) st.push([x, y]);
        for (let y = 0; y < bh; y++) for (const x of [0, bw - 1]) st.push([x, y]);
        while (st.length) { const [x, y] = st.pop(); if (x < 0 || y < 0 || x >= bw || y >= bh) continue; const k = y * bw + x; if (seen[k] || ink(X0 + x, Y0 + y)) continue; seen[k] = 1; st.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]); }
        for (let y = 0; y < bh; y++) for (let x = 0; x < bw; x++) if (!seen[y * bw + x] && !ink(X0 + x, Y0 + y)) foot++;
      }
      let top = null;
      if (x2 !== null) for (let y = Math.round(b.base - 1.15 * E); y <= Math.round(Y - 0.1 * E) && top === null; y++) for (let x = Math.round(cAt(y) - 0.06 * E); x <= cAt(y) + 0.06 * E; x++) if (ink(x, y)) { top = (b.base - y) / E; break; }
      tTops.push(top);
      tStems.push(x2 === null ? null : [x2, b.base, Y]); tLoops.push(x2 !== null && loopRows <= 2); tFeet.push(x2 !== null && foot <= 4);
    });
    // a lead-in: ink between the baseline and the Mittelband, left of the first letter's box
    const first = b.chars[0];
    let lead = 0;
    for (let y = Math.round(Y); y <= Math.round(b.base - 0.03 * E); y++) for (let x = Math.round(b.left); x < first.l - 0.03 * E; x++) if (ink(x, y)) lead++;
    return { txt: b.txt, tBars, tStems, tLoops, tFeet, tTops, lead, chars: b.chars };
  });
}

/** for each word: does the first letter's ink touch the rest's ink? (two renders, one transparent half each) */
async function joins(browser, fontFile, words) {
  const page = await browser.newPage();
  const COLS = 6, CW = 520, CH = 230;
  const cell = (w, i, capInk) => `<div class="w" style="left:${(i % COLS) * CW}px;top:${Math.floor(i / COLS) * CH}px"><span style="color:${capInk ? '#000' : 'transparent'}">${w[0]}</span><span style="color:${capInk ? 'transparent' : '#000'}">${w.slice(1)}</span></div>`;
  const shot = async (capInk) => {
    await page.setContent(`<html><head><style>@font-face{font-family:VA;src:url(data:font/woff2;base64,${fs.readFileSync(fontFile).toString('base64')})}
      body{margin:0;background:#fff}.w{position:absolute;width:${CW - 40}px;height:${CH}px;padding-left:80px;font-family:VA;font-size:${E}px;line-height:${CH}px;white-space:nowrap}</style></head><body>${words.map((w, i) => cell(w, i, capInk)).join('')}</body></html>`);
    await page.evaluate(() => document.fonts.ready);
    const png = await page.screenshot({ fullPage: true });
    return sharp(png).greyscale().raw().toBuffer({ resolveWithObject: true });
  };
  await page.setViewport({ width: COLS * CW, height: Math.ceil(words.length / COLS) * CH, deviceScaleFactor: 1 });
  const A = await shot(true), B = await shot(false);
  await page.close();
  const W = A.info.width, H = A.info.height, ink = (img, x, y) => x >= 0 && y >= 0 && x < W && y < H && img.data[y * W + x] < 140;
  return words.map((w, i) => {
    const x0 = (i % COLS) * CW, y0 = Math.floor(i / COLS) * CH;
    for (let y = y0; y < y0 + CH; y++) for (let x = x0; x < x0 + CW; x++) {
      if (!ink(A, x, y)) continue;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if (ink(B, x + dx, y + dy)) return true;
    }
    return false;
  });
}
const JOIN_WORDS = ['C', 'K', 'A', 'R', 'E'].flatMap((c) => LOWER.map((l) => c + l + 'a'));
/** the umlaut capitals, standalone and in words (joined where the capital joins) */
const UML = [['Ä', ['Äste', 'Äpfel', 'Ärger', 'Äa']], ['Ö', ['Öl', 'Ötzi', 'Öa']], ['Ü', ['Übung', 'Üna', 'Üa']]];
/** for each word: the x of the dots' centre minus the capital's left ink edge, and whether the centre lies inside the
 *  capital's ink (px at E px/em); the capital in ink, the rest transparent */
async function umlauts(browser, fontFile, opts = {}) {
  const page = await browser.newPage();
  const words = UML.flatMap(([c, ws]) => [c].concat(ws));
  const COLS = 6, CW = 520, CH = 260;
  await page.setViewport({ width: COLS * CW, height: Math.ceil(words.length / COLS) * CH, deviceScaleFactor: 1 });
  await page.setContent(`<html><head><style>@font-face{font-family:VA;src:url(data:font/woff2;base64,${fs.readFileSync(fontFile).toString('base64')})}
    body{margin:0;background:#fff}.w{position:absolute;width:${CW - 40}px;height:${CH}px;padding-left:80px;font-family:VA;font-size:${E}px;line-height:${CH}px;white-space:nowrap}.bl{display:inline-block;width:0;height:0}</style></head><body>${words.map((w, i) => `<div class="w" style="left:${(i % COLS) * CW}px;top:${Math.floor(i / COLS) * CH}px"><span class="cap" style="color:#000">${w[0]}</span><span style="color:transparent">${w.slice(1)}</span><span class="bl"></span></div>`).join('')}</body></html>`);
  await page.evaluate(() => document.fonts.ready);
  const base = await page.evaluate(() => [...document.querySelectorAll('.w')].map((d) => ({ base: d.querySelector('.bl').getBoundingClientRect().bottom, left: d.getBoundingClientRect().left })));
  if (opts.extraDots) await page.evaluate((E, base) => { base.forEach((b) => { for (const dx of [0.75, 0.9]) { const m = document.createElement('div'); m.style.cssText = `position:absolute;left:${b.left + 80 + dx * E}px;top:${b.base - 1.1 * E}px;width:${0.08 * E}px;height:${0.08 * E}px;border-radius:50%;background:#000`; document.body.appendChild(m); } }); }, E, base);
  const png = await page.screenshot({ fullPage: true });
  await page.close();
  const { data, info } = await sharp(png).greyscale().raw().toBuffer({ resolveWithObject: true });
  const ink = (x, y) => data[y * info.width + x] < 140;
  return words.map((w, i) => {
    const x0 = (i % COLS) * CW, x1 = x0 + CW, { base: b } = base[i];
    let dx = 0, dn = 0, l = Infinity, r = -Infinity;
    for (let y = Math.max(0, Math.round(b - 1.4 * E)); y < Math.round(b + 0.3 * E); y++) for (let x = x0; x < x1; x++) {
      if (!ink(x, y)) continue;
      if (y < b - 1.0 * E) { dx += x; dn++; } else if (y < b - 0.5 * E) { l = Math.min(l, x); r = Math.max(r, x); }   // the capital's upper half (no join reaches there)
    }
    const c = dn ? dx / dn : null;
    return { w, off: c === null ? null : c - l, inside: c !== null && c > l && c < r };
  });
}

(async () => {
  const t0 = Date.now();
  const browser = await puppeteer.launch({ headless: 'new' });
  try {
    // the shipped font (or --font): every check passes
    const M = await measure(browser, FONT);
    let nT = 0;
    for (const w of M) {
      w.tBars.forEach((b, k) => { nT++; ok(b, `"${w.txt}": t #${k + 1} has no Querstrich crossing its stem on the upper Mittelband`); });
      w.tLoops.forEach((b, k) => ok(b, `"${w.txt}": t #${k + 1} is two strokes above the bar (an open loop: it reads as an l)`));
      w.tFeet.forEach((b, k) => ok(b, `"${w.txt}": t #${k + 1} curls round an eye at its foot (the VA t turns right in one round stroke)`));
      w.tTops.forEach((h, k) => ok(h !== null && h >= 0.6 && h <= 0.85, `"${w.txt}": t #${k + 1} is ${h === null ? '?' : h.toFixed(2)} em tall (the VA t: half way into the Oberband, 0.60-0.85)`));
    }
    const ini = M.filter((w) => INI_WORDS.includes(w.txt));
    for (const w of ini) ok(w.lead <= 3, `"${w.txt}": the first letter begins with a lead-in from the baseline (${w.lead} px of ink left of its box below the Mittelband)`);
    const U = await umlauts(browser, FONT);
    for (const [c, ws] of UML) {
      const st = U.find((u) => u.w === c);
      ok(st.inside, `«${c}» standalone: its dots do not stand over the capital`);
      for (const w of ws) { const u = U.find((x) => x.w === w); ok(u.inside && st.off !== null && u.off !== null && Math.abs(u.off - st.off) <= 0.03 * E, `«${w}»: the dots of ${c} stand ${u.off === null ? '?' : ((u.off - st.off) / E).toFixed(2)} em from where the standalone ${c} has them`); }
    }
    const J = await joins(browser, FONT, JOIN_WORDS);
    JOIN_WORDS.forEach((w, i) => { if (w[0] !== 'E') ok(J[i] || !J[JOIN_WORDS.indexOf('E' + w.slice(1))], `"${w}": ${w[0]} does not join the next letter (E does: «E${w.slice(1)}»)`); });
    const eJoin = JOIN_WORDS.filter((w, i) => w[0] === 'E' && J[i]).length;
    ok(eJoin >= 25, `only ${eJoin} E words join (the control)`);
    console.log(`${path.basename(FONT)}: ${nT} t measured in ${T_WORDS.length} words; ${INI_WORDS.length} word-initial letters measured`);
    if (!NO_POISON) {
      let killed = 0, poisons = 0;
      const judge = (name, cond) => { poisons++; if (cond) killed++; ok(cond, `POISON ${name} survived`); };
      // P1: the Google original fails every t and exactly the lead-in letters
      const O = await measure(browser, ORIGINAL);
      const oT = O.flatMap((w) => w.tBars);
      judge(`P1a the original font: ${oT.filter(Boolean).length} of ${oT.length} t pass the Querstrich check`, oT.length > 0 && oT.every((b) => !b));
      const LEAD = new Set([...'bfhklst']);
      const oLead = new Set(O.filter((w) => INI_WORDS.includes(w.txt) && w.lead > 3).map((w) => [...w.txt][0]));
      judge(`P1b the original font: the letters with a baseline lead-in are ${[...oLead].sort().join('')} (expected bfhklst)`, [...LEAD].every((c) => oLead.has(c)) && [...oLead].every((c) => LEAD.has(c)));
      const oLoop = O.flatMap((w) => w.tLoops), oFoot = O.flatMap((w) => w.tFeet);
      judge(`P1c the original font: ${oLoop.filter(Boolean).length} of ${oLoop.length} t pass the one-stroke check`, oLoop.length > 0 && oLoop.every((b) => !b));
      judge(`P1d the original font: ${oFoot.filter(Boolean).length} of ${oFoot.length} t pass the foot check`, oFoot.length > 0 && oFoot.every((b) => !b));
      // P7: a second pair of dots beside every umlaut
      const PU = await umlauts(browser, FONT, { extraDots: true });
      judge(`P7 extra dots beside every umlaut: ${PU.filter((u) => u.w.length > 1 && Math.abs(u.off - U.find((x) => x.w === u.w).off) <= 0.03 * E).length} words still pass`, PU.filter((u) => u.w.length > 1).every((u) => Math.abs(u.off - U.find((x) => x.w === u.w).off) > 0.03 * E));
      // P8: the original's t reaches the ascender
      const oTop = O.flatMap((w) => w.tTops);
      judge(`P8 the original font: ${oTop.filter((h) => h !== null && h >= 0.6 && h <= 0.85).length} of ${oTop.length} t pass the height check`, oTop.length > 0 && oTop.every((h) => h === null || h > 0.85));
      // P6: the original joins no C/K word, and the same E words
      const OJ = await joins(browser, ORIGINAL, JOIN_WORDS);
      judge(`P6a the original font joins ${JOIN_WORDS.filter((w, i) => w[0] === 'C' && OJ[i]).length} C words`, JOIN_WORDS.every((w, i) => w[0] !== 'C' || !OJ[i]));
      // the original's K leg only touches the baseline lead-in of b f h k l s t (which the shipped font removes), never a join
      const kTouch = JOIN_WORDS.filter((w, i) => w[0] === 'K' && OJ[i]).map((w) => w[1]).join('');
      judge(`P6b the original font: K touches only the lead-in letters (${kTouch}, expected bfhklst)`, kTouch === 'bfhklst');
      judge('P6 the original font joins the same E words as the shipped one', JOIN_WORDS.every((w, i) => w[0] !== 'E' || OJ[i] === J[i]));
      // P4 / P5: ink drawn where a loop or a curl would be, on the shipped font
      const stems = M.flatMap((w, wi) => w.tStems.map((st, k) => st && [wi, k, st[0], st[1], st[2]])).filter(Boolean);
      const P4 = await measure(browser, FONT, { addLoop: true, stems });
      const p4 = P4.flatMap((w) => w.tLoops);
      judge(`P4 a stroke beside every stem: ${p4.filter(Boolean).length} of ${p4.length} t still pass the one-stroke check`, p4.length === nT && p4.every((b) => !b));
      const P5 = await measure(browser, FONT, { addCurl: true, stems });
      const p5 = P5.flatMap((w) => w.tFeet);
      judge(`P5 a ring left of every foot: ${p5.filter(Boolean).length} of ${p5.length} t still pass the foot check`, p5.length === nT && p5.every((b) => !b));
      // P2: de-la has a crossed t and LA lead-ins
      const L = await measure(browser, DELA);
      const lT = L.flatMap((w) => w.tBars);
      judge(`P2a Playwrite DE LA: ${lT.filter((b) => !b).length} of ${lT.length} t fail the Querstrich check`, lT.every(Boolean));
      judge('P2b Playwrite DE LA: its LA letters begin with a lead-in from the baseline', L.some((w) => INI_WORDS.includes(w.txt) && w.lead > 3));
      // P3: the shipped font with its bars painted over
      const P = await measure(browser, FONT, { paintOverBars: true });
      const pT = P.flatMap((w) => w.tBars);
      judge(`P3 the shipped font with the bars painted over: ${pT.filter(Boolean).length} of ${pT.length} t still pass`, pT.every((b) => !b));
      console.log(`poisons: ${killed}/${poisons} killed`);
    }
  } finally { await browser.close(); }
  console.log(`\n${fails.length ? 'FAIL' : 'PASS'} — ${pass} assertions passed, ${fails.length} failed (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
  for (const x of fails.slice(0, Number(process.env.GATE_SHOW || 40))) console.log('  ✗ ' + x);
  process.exit(fails.length ? 1 : 0);
})();
