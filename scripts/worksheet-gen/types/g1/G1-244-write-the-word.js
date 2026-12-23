/**
 * G1-244 — Write the Word (nt20-B; `write-the-word`, G1, L.1.2.d — the
 * French "dictée muette" / de "Bild beschriften"). Eight landscape cards:
 * picture on the left, a school-line ruling on the right; the child writes
 * the picture's name.
 *   d1 — a word bank on top (alphabetical, so position never leaks) and the
 *        first letter printed on the ruling as a starter.
 *   d2 — NO bank: one dashed letter box per letter under the picture (the
 *        dictée muette proper).
 *   d3 — plain ruling, nothing else.
 * The word never appears on its own card (verify).
 */
'use strict';
const { cardGrid } = require('../../templates/layouts/card-grid.js');
const { writingRow, strokeWordLane } = require('../../primitives/trace-path.js');
const { wordBank, letterBoxes } = require('../../templates/components-b2.js');
const { entriesFor, displayWord, distinctByWord, fileUri } = require('../../lib/b2-common.js');
const { compare } = require('../../data/b2/collation.js');
const LS = require('../../data/tracing/letter-strokes.js');   // the starter's advance on the maker's key
// Level Set 2026-10-03: new pages name only reviewed pictures and words (shared with Word Tracing)
const { freshKeep, PAGE_SWAP } = require('../../lib/picture-word-review.js');
const slot = require('../../lib/slot.js');
const { nameRisky } = require('../../lib/picture-name-risk.js');

module.exports = {
  id: 'G1-244',
  slug: 'write-the-word',
  gradeBand: 'G1',
  assetClass: 'icon-placement',
  exerciseType: 'write-the-word',
  themeAxis: { applicable: true, minNouns: 8, excludeBw: true, levelSetBw: true },   // Level Set: a B&W theme is its own all-line-art page
  difficulty: {
    1: { cards: 6, cols: 2, rows: 3, bank: true, starter: true, boxes: false, pic: 104, glyphH: 36, rulingW: 190, maxLetters: 6 },
    2: { cards: 8, cols: 2, rows: 4, bank: false, starter: false, boxes: true, pic: 80, glyphH: 30, rulingW: 214, maxLetters: 12 },
    3: { cards: 8, cols: 2, rows: 4, bank: false, starter: false, boxes: false, pic: 80, glyphH: 30, rulingW: 214, minLetters: 5, maxLetters: 12 },
  },
  i18n: {
    en: {
      title: 'Write the Word',
      instruction: 'Say the name of each picture. Write the word on the line.',
    },
  },

  build({ theme, difficulty, locale }, ctx) {
    const rng = ctx.rng;
    const loc = (locale || 'en').slice(0, 2);
    const fresh = !(Number(difficulty) === 2 && ((ctx && ctx.variant) || 1) === 1);
    let d = this.difficulty[difficulty];
    // NEW pages (the review 2026-10-03): with no word bank, a grade-1 child writes words of at most 9 letters
    if (fresh && !d.bank && d.maxLetters > 9) d = { ...d, maxLetters: 9 };
    const poolFor = (maxLetters) => {
      let pool = entriesFor(theme, loc).filter((e) => !fresh || freshKeep(theme, e, loc))
        // one box per letter cannot hold a hyphen or an apostrophe (pt estrela-do-mar)
        .filter((e) => !fresh || !d.boxes || !/[-'’]/.test(displayWord(e.singular, loc))).map((e) => ({ ...e, word: displayWord(e.singular, loc) }))
        .filter((e) => /^[\p{L}][\p{L}' ’-]*$/u.test(e.word))
        .filter((e) => [...e.word.replace(/[ '’-]/g, '')].length <= maxLetters && [...e.word].length >= (d.minLetters || 2));
      pool = distinctByWord(pool, (e) => e.word);
      if (d.starter) {
        // no two words sharing their first two letters (the starter must not be ambiguous)
        const out = [];
        for (const e of rng.shuffle(pool)) if (!out.some((o) => o.word.slice(0, 2).toLowerCase() === e.word.slice(0, 2).toLowerCase())) out.push(e);
        pool = out;
      }
      return pool;
    };
    let pool = poolFor(d.maxLetters);
    // 2026-10-18 (es-MX): a NEW page whose pinned theme cannot fill the page at the level's letter limit (the Mexican names
    // run longer — tartaleta — and pastel / paleta / pay share a start) allows one, then two letters more, never more.
    // A page that fills at the limit draws exactly as before: this loop never runs, so its rng is untouched.
    for (let extra = 1; fresh && pool.length < d.cards && extra <= 2; extra++) pool = poolFor(d.maxLetters + extra);
    if (pool.length < d.cards) throw new Error(`G1-244: theme ${theme}/${loc} has ${pool.length} eligible nouns < ${d.cards}`);
    // a picture a child names otherwise: on the PUBLISHED page the reviewed swaps (or a brand, lib/picture-word-review.js
    // PAGE_SWAP); on a page with no word bank and no printed first letter (plain lines or letter boxes) the native reviews' name risks too (lib/picture-name-risk.js — a jaguar
    // beside a leopard, a husky-like wolf: the word cannot decide, 2026-11-04). Swapped after the draw for the next clean
    // word, so a page without one is byte-identical; the teacher's picker offers only the clean pictures.
    const nlJobs = loc === 'nl' && theme === 'occupations' && Number(difficulty) === 3 && !d.bank && !d.starter ? new Set(['cook', 'farmer', 'barber', 'pilot', 'doctor', 'baker', 'hairdresser', 'nurse', 'teacher']) : null;   // (2026-12-23, nl-defects) the jobs a Dutch child names with one word
    const risky = (e) => (nlJobs ? !nlJobs.has(e.vocabKey) : false) || (!nlJobs && !fresh && PAGE_SWAP.has(e.vocabKey)) || (!nlJobs && !d.bank && !d.starter && nameRisky(loc, e.vocabKey));   // a printed first letter decides too; the letter boxes do not (Wolf/Hund, Geier/Adler, Jaguaari/Leopardi have the same length — native review 2026-11-04)
    // a NEW page whose theme has fewer clean pictures than cards, even two letters longer (2026-11-15: en birds — the macaw is
    // the parrot's double; fi occupations, three clean of seventeen), shows FEWER, LARGER cards, all of them clean: six (2 x 3,
    // the level-1 card size) or four (2 x 2). Only such a page takes this path — any other page draws as before.
    if ((fresh || nlJobs) && !d.bank && !d.starter) {
      const clean = poolFor(d.maxLetters + 2).filter((e) => !risky(e));
      if (clean.length < d.cards && clean.length >= 4) {
        const n = clean.length >= 6 ? 6 : 4;
        // four cards stand the picture ABOVE a full-width line (a 2 x 2 card is tall: a picture beside the line left it empty)
        d = n === 6 ? { ...d, cards: 6, rows: 3, pic: 104, rulingW: 190 } : { ...d, cards: 4, rows: 2, pic: 150, rulingW: 260, stackCard: true };
        pool = clean;
      }
    }
    const drawn = rng.sample(pool, d.cards);
    for (let i = 0; i < drawn.length; i++) {
      if (!risky(drawn[i])) continue;
      let alt = pool.find((e) => !risky(e) && !drawn.includes(e));
      // a NEW page whose theme has no clean word left at the level's limit looks one, then two letters longer, as the pool
      // itself may (2026-11-15: fi bakery «bageli», birds «ara», occupations «muusikko» — the page failed outright)
      for (let extra = 1; fresh && !alt && extra <= 2; extra++) {
        alt = poolFor(d.maxLetters + extra).find((e) => !risky(e) && !drawn.some((x) => x.word === e.word)
          && (!d.starter || !drawn.some((x, j) => j !== i && x.word.slice(0, 2).toLowerCase() === e.word.slice(0, 2).toLowerCase())));
      }
      if (!alt) throw new Error(`G1-244: no clean word to replace "${drawn[i].word}" (${loc} ${theme})`);
      drawn[i] = alt;
    }
    const picks = slot.pictures(ctx, drawn, pool.filter((e) => !risky(e)), theme);   // a teacher's picture choice (maker), else as drawn
    const sorted = picks.slice().sort((a, b) => compare(a.word, b.word, loc));
    // card order must not equal the bank order nor its reverse
    let order = picks.slice(), guard = 0;
    const same = (a, b) => a.map((x) => x.word).join('|') === b.map((x) => x.word).join('|');
    while ((same(order, sorted) || same(order, sorted.slice().reverse())) && guard++ < 50) order = rng.shuffle(order);
    // the maker's answer key and type-the-word screen (2026-11-02): the word the child writes ON THE LINE, as an empty
    // answer box over the ruling (level 1: after the printed first letter, so the key reads as the whole word). The box is
    // an empty span in EVERY build (it draws nothing); key and screen builds only add its data-lcs-answer mark, so the
    // screen differs from the printed page by marks alone
    const mark = !!(ctx && (ctx.answerKey || ctx.screen));
    // where the printed starter's INK ends: its stroke coordinates at the 40 px starter lane's scale (a wide w / m is
    // shrunk to fit the lane: glyphH / 70 per unit, or what 26 px of lane allow)
    const starterEnd = (ch) => {
      const g = LS.textGlyphs(ch), it = g.items[0];
      const xs = it.strokes.flatMap((st) => (st.d.match(/-?[\d.]+/g) || []).map(Number).filter((_, i) => i % 2 === 0));
      const sc = Math.min(d.glyphH / 70, (40 - 6 - 8) / g.width);
      return Math.round(6 + (it.x + Math.max(...xs)) * sc + 5);
    };
    const answerOn = (ans, left) => `<span${mark ? ` data-lcs-answer="${ans}"` : ''} style="position:absolute;left:${left}px;right:4px;top:4px;bottom:${Math.round(64 * 0.22)}px;display:flex;align-items:flex-end;font-family:'Baloo 2',cursive;font-weight:700;font-size:${Math.round(d.glyphH * 0.95)}px;line-height:1;white-space:nowrap"></span>`;
    // d.gap / d.rowPad (2026-12-04, the makers' collision gate): a level whose card is too short to hold its picture below
    // the card's number badge moves the row in (G1-304 level 3); unset everywhere else, those pages are byte-identical
    const cards = order.map((e) => {
      let right;
      if (d.starter) {
        const first = strokeWordLane({ text: [...e.word][0], w: 40, h: 64, glyphH: d.glyphH, reps: 1, stack: true, padLeft: 6 });
        right = `<div style="position:relative;width:${d.rulingW}px" data-lcs-hint="${[...e.word][0]}">${writingRow({ w: d.rulingW, h: 64, glyphH: d.glyphH, xHeight: true }).svg}` +
          `<div style="position:absolute;left:0;top:0">${first.svg}</div>${answerOn([...e.word].slice(1).join(''), starterEnd([...e.word][0]))}</div>`;
      } else {
        right = `<div style="position:relative;width:${d.rulingW}px">${writingRow({ w: d.rulingW, h: 64, glyphH: d.glyphH, xHeight: true }).svg}${answerOn(e.word, 8)}</div>`;
      }
      const boxes = d.boxes ? `<div style="display:flex;justify-content:center;padding-top:2px">${letterBoxes({ n: [...e.word.replace(/[ ]/g, '')].length, box: Math.min(24, Math.floor(280 / [...e.word].length) - 4) })}</div>` : '';
      return `<div class="ws-card-stage" style="flex-direction:column;gap:4px;padding:6px 6px 2px" data-lcs-word="${e.word}" data-lcs-vocab="${e.vocabKey}"${slot.attr(ctx, 'pic', picks.indexOf(e))}>` +
        `<div style="display:flex;${d.stackCard ? 'flex-direction:column;' : ''}align-items:center;gap:${d.gap != null ? d.gap : 12}px;width:100%;justify-content:center${d.rowPad ? `;padding-left:${d.rowPad}px;box-sizing:border-box` : ''}">` +
        `<img class="ws-icon" src="${fileUri(theme, e.noun)}" alt="" style="width:${d.pic}px;height:${d.pic}px;flex:0 0 auto">${right}</div>${boxes}</div>`;
    });
    const bank = d.bank ? wordBank({ words: sorted.map((e) => ({ word: e.word, vocabKey: e.vocabKey })), wordPx: 17 }) : '';
    return {
      bodyHtml: `<div style="flex:1;display:flex;flex-direction:column;min-height:0" data-lcs-bankmode="${d.bank ? 1 : 0}" data-lcs-boxes="${d.boxes ? 1 : 0}">${bank}${cardGrid({ cards, cols: d.cols, rows: d.rows })}</div>`,
      meta: { words: order.map((e) => e.word) },
    };
  },

  async verify(page) {
    return page.evaluate(() => {
      const fails = [];
      const root = document.querySelector('[data-lcs-bankmode]');
      const bankMode = root.dataset.lcsBankmode === '1', boxesMode = root.dataset.lcsBoxes === '1';
      const cards = [...document.querySelectorAll('[data-lcs-word]')];
      if (cards.length < 4) fails.push(`only ${cards.length} cards`);   // Level Set level 1: 4 big cards
      const words = cards.map((c) => c.dataset.lcsWord);
      if (new Set(words).size !== words.length) fails.push('duplicate words');
      cards.forEach((c, i) => {
        const w = c.dataset.lcsWord;
        const txt = [...c.querySelectorAll('*')].filter((n) => n.children.length === 0 && n.tagName !== 'IMG').map((n) => n.textContent.trim()).filter(Boolean).join(' ');
        if (txt) fails.push(`card ${i + 1}: visible text "${txt}"`);
        // the word must not be traced/printed on its card (only the starter letter is allowed)
        const lanes = c.querySelectorAll('[data-lcs-prim="trace-word"]');
        const hintEl = c.querySelector('[data-lcs-hint]'); if (hintEl) {
          if (lanes.length !== 1 || lanes[0].dataset.lcsText !== [...w][0]) fails.push(`card ${i + 1}: starter is not the first letter`);
        } else if (lanes.length) fails.push(`card ${i + 1}: word traced on its own card`);
        if (!c.querySelector('[data-lcs-prim="writing-row"]')) fails.push(`card ${i + 1}: no ruling`);
        const lb = c.querySelector('[data-lcs-letterboxes]');
        if (boxesMode) {
          if (!lb) fails.push(`card ${i + 1}: no letter boxes`);
          else if (+lb.dataset.lcsLetterboxes !== [...w.replace(/ /g, '')].length) fails.push(`card ${i + 1}: ${lb.dataset.lcsLetterboxes} boxes for "${w}"`);
        } else if (lb) fails.push(`card ${i + 1}: unexpected letter boxes`);
        const img = c.querySelector('img');
        if (!img || !img.complete || img.naturalWidth === 0) fails.push(`card ${i + 1}: picture broken`);
      });
      const bank = [...document.querySelectorAll('[data-lcs-bank-word]')].map((b) => b.dataset.lcsBankWord);
      if (bankMode) {
        if (bank.slice().sort().join('|') !== words.slice().sort().join('|')) fails.push('bank set != card set');
        if (bank.join('|') === words.join('|') || bank.join('|') === words.slice().reverse().join('|')) fails.push('bank order equals card order (position leak)');
      } else if (bank.length) fails.push('bank present outside d1');
      return fails;
    });
  },
};
