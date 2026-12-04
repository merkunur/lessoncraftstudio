/**
 * G1-245 — Alphabetical Order (nt20-B; `alphabetical-order`, G1, readiness).
 * An alphabet strip across the top — the locale's WHOLE alphabet (sv/fi å ä ö,
 * da/no æ ø å, es ñ in place). Below, six picture-word cards tossed at slight
 * angles, each with a dashed coral rank circle; the child numbers them 1-6,
 * then copies the words in order onto numbered rulings. Sorting uses the
 * locale collation table (data/b2/collation.js) — never ASCII.
 * d1: 6 cards, first letters ≥ 2 apart · d2: 6 cards, distinct first letters
 * (published) · d3: 6 cards incl. one same-first-letter pair (second-letter
 * decision). Level Set 2026-09-27: the instruction promises "1 to 6" (fixed
 * text ×11), so every level of THIS face keeps six cards; the faces carry
 * their own tables.
 *
 * INTERACTIVE (Level Set, first worksheet-gen type with a screen version):
 * `interactive` declares a tap-order task — render-instance renders the same
 * instance again with ctx.interactive (no writing lines: a child cannot write
 * on a screen) and captures each card + its rank circle; emit/interactive-
 * runtime.js lets the child tap the words in order and checks them.
 * ctx.answerKey renders the teacher's key: ranks in the circles, the words in
 * grey on the lines.
 */
'use strict';
const slot = require('../../lib/slot.js');
const { writingRow } = require('../../primitives/trace-path.js');
const { seatOnRow } = require('../../lib/key-on-row.js');
const { alphabetStrip } = require('../../templates/components-b2.js');
const { entriesFor, displayWord, distinctByWord, fileUri } = require('../../lib/b2-common.js');
const { COLLATION, compare, firstIndex, sortKey } = require('../../data/b2/collation.js');

/**
 * The word's first letter must be on the PRINTED alphabet strip, not merely in
 * the collation alphabet. Italian sorts with all 26 letters but prints only its
 * own 21 (no j k w x y), so `firstIndex` accepted "kiwi" and "jet" while
 * verify() then failed with "first letter not on the strip" — a child cannot
 * alphabetise against a letter the page does not show. Removes only words that
 * verify would reject anyway, so a locale whose strip is complete is unchanged.
 */
function onStrip(word, loc) {
  const i = firstIndex(word, loc);
  if (i < 0) return false;
  const col = COLLATION[loc];
  const letter = col.alphabet[i];
  return col.strip.some((c) => String(c).toLowerCase() === String(letter).toLowerCase());
}

module.exports = {
  id: 'G1-245',
  slug: 'alphabetical-order',
  gradeBand: 'G1',
  assetClass: 'icon-placement',
  exerciseType: 'alphabetical-order',
  // B&W allowed (Level Set 2026-09-27): the picture only illustrates the word.
  themeAxis: { applicable: true, minNouns: 10, excludeBw: false },
  // FOUR_CARDS / PAIRS are the geometry the faces spread from (G1-262/263 = four cards, G1-264 = pairs).
  FOUR_CARDS: { cards: 4, cols: 2, rows: 2, cardW: 200, cardH: 176, pic: 100, font: 20, gap: 3, pairs: 0, rulings: true },
  PAIRS: { cards: 6, cols: 3, rows: 2, cardW: 168, cardH: 148, pic: 76, font: 17, gap: 1, pairs: 2, rulings: true },
  difficulty: {
    1: { cards: 6, cols: 3, rows: 2, cardW: 168, cardH: 148, pic: 76, font: 17, gap: 2, pairs: 0, rulings: true },
    2: { cards: 6, cols: 3, rows: 2, cardW: 168, cardH: 148, pic: 76, font: 17, gap: 1, pairs: 0, rulings: true },
    3: { cards: 6, cols: 3, rows: 2, cardW: 168, cardH: 148, pic: 76, font: 17, gap: 1, pairs: 1, rulings: true },
  },
  interactive: {
    kind: 'tap-order', item: '[data-lcs-word]', slot: '[data-lcs-rank-slot]', answerAttr: 'data-lcs-rank', labelAttr: 'data-lcs-word', instructionKey: 'tap',
    // the robot-solve gate's INDEPENDENT truth: the tap order recomputed from the item labels
    // with the locale collation table — never read back from the page's own answer map
    oracle: (labels, loc) => labels.map((w, i) => ({ w, i })).sort((a, b) => compare(a.w, b.w, loc)).map((x) => x.i),
  },
  i18n: {
    en: {
      title: 'ABC Order',
      instruction: 'Use the alphabet strip. Number the picture words 1 to 6 in alphabetical order, then write them in order on the lines.',
    },
  },

  build({ theme, difficulty, locale }, ctx) {
    const screen = !!(ctx && ctx.interactive), isKey = !!(ctx && ctx.answerKey);
    // On screen the page is shrunk to the device width (a phone shows it at ~47%), so the
    // screen version uses TWO columns of bigger cards and bigger words. Layout only: the rng
    // draws are the same in number and order, so the words are the printed page's (asserted).
    const d0 = this.difficulty[difficulty];
    const d = screen ? { ...d0, cols: 2, rows: Math.ceil(d0.cards / 2), cardW: 300, cardH: d0.cards > 4 ? 150 : 190, pic: d0.cards > 4 ? 78 : 106, font: 26 } : d0;
    const rng = ctx.rng;
    const loc = (locale || 'en').slice(0, 2);
    const col = COLLATION[loc];
    if (!col) throw new Error(`G1-245: no collation for ${loc}`);
    let pool = distinctByWord(entriesFor(theme, loc).map((e) => ({ ...e, word: displayWord(e.singular, loc) }))
      .filter((e) => /^[\p{L}]+$/u.test(e.word) && [...e.word].length <= 12 && onStrip(e.word, loc)), (e) => e.word);
    // the first-letter rule of the level: distinct sort keys, d.pairs pairs that share a first letter (never three), the
    // others d.gap letters apart — or, with pairs, each pair decided at letter 2 at least pairGap apart (closePairs close)
    const fits = (cand) => {
      const firsts = cand.map((e) => firstIndex(e.word, loc));
      const keys = cand.map((e) => sortKey(e.word, loc).join('.'));
      if (new Set(keys).size !== cand.length) return false;
      const counts = {};
      firsts.forEach((f) => { counts[f] = (counts[f] || 0) + 1; });
      const pairs = Object.values(counts).filter((c) => c === 2).length;
      const tooMany = Object.values(counts).some((c) => c > 2);
      if (tooMany) return false;
      if (pairs !== d.pairs) return false;
      if (d.pairs === 0) {
        const s = firsts.slice().sort((a, b) => a - b);
        if (s.some((v, i) => i && v - s[i - 1] < d.gap)) return false;
      } else {
        // each pair resolves at letter 2 with ≥ pairGap (default 2) positions between;
        // a level may also ask for `closePairs` pairs whose second letters are at most
        // pairMax apart (a CLOSE second-letter decision)
        let ok = true, close = 0;
        const pg = d.pairGap || 2;
        for (const f of Object.keys(counts)) {
          if (counts[f] !== 2) continue;
          const two = cand.filter((e) => firstIndex(e.word, loc) === +f).map((e) => sortKey(e.word, loc));
          if (two[0].length < 2 || two[1].length < 2) { ok = false; continue; }
          const dd = Math.abs(two[0][1] - two[1][1]);
          if (dd < pg) ok = false;
          if (d.closePairs && dd <= d.pairMax) close++;
        }
        if (d.closePairs && close < d.closePairs) ok = false;
        if (!ok) return false;
      }
      return true;
    };
    // (2026-12-03) 3000 draws, was 300: a pool where a fitting set is rare (es «animals bw 5» at d3, ~0.14 % of draws) gave
    // up on two seeds in three and the maker refused 13 % of its copies after its retries. A seed that found its set within
    // 300 draws finds the same set now — every page that built is the same page.
    let picks = null, guard = 0;
    while (!picks && guard++ < 3000) {
      const cand = rng.sample(pool, Math.min(pool.length, d.cards));
      if (cand.length < d.cards) break;
      if (fits(cand)) picks = cand;
    }
    if (!picks) throw new Error(`G1-245: theme ${theme}/${loc} cannot satisfy the first-letter rule at d${difficulty}`);
    // a teacher's words (maker): word i swapped for a word of the page's pool — refused when the set no longer fits the rule
    {
      const chosen = slot.pictures(ctx, picks, pool, theme);
      if (chosen.some((e, i) => e !== picks[i])) {
        if (fits(chosen)) picks = chosen;
        else { slot.pictures(ctx && { ...ctx, overrides: null }, picks, pool, theme); slot.refuse(ctx, 'pic'); }
      }
      // the picker offers only the words the page's first-letter rule takes at each card (one card at a time; 2026-11-05)
      slot.fits(ctx, 'pic', picks, pool, (l) => fits(l));
    }
    const sorted = picks.slice().sort((a, b) => compare(a.word, b.word, loc));
    const rank = new Map(sorted.map((e, i) => [e.word, i + 1]));
    // visual order ≠ sorted / reversed
    let order = picks.slice(), g2 = 0;
    const key = (arr) => arr.map((e) => e.word).join('|');
    while ((key(order) === key(sorted) || key(order) === key(sorted.slice().reverse())) && g2++ < 50) order = rng.shuffle(order);
    const stageW = 660, cellW = stageW / d.cols, stageH = d.rows * (d.cardH + 38);
    const cellH = stageH / d.rows;
    const cards = order.map((e, i) => {
      const c = i % d.cols, r = Math.floor(i / d.cols);
      const jx = (rng.next() * 2 - 1) * 12, jy = (rng.next() * 2 - 1) * 10;
      const x = c * cellW + (cellW - d.cardW) / 2 + jx, y = r * cellH + (cellH - d.cardH) / 2 + jy;
      const rot = (rng.next() * 10 - 5).toFixed(1);
      const fs = [...e.word].length >= 11 ? (screen ? 23 : 15) : d.font;
      return `<div class="ws-card" style="position:absolute;left:${x.toFixed(1)}px;top:${y.toFixed(1)}px;width:${d.cardW}px;height:${d.cardH}px;transform:rotate(${rot}deg);align-items:center;justify-content:center;gap:6px;overflow:visible" ` +
        `data-lcs-word="${e.word}" data-lcs-vocab="${e.vocabKey}" data-lcs-rank="${rank.get(e.word)}" data-lcs-pos="${i}"${slot.attr(ctx, 'pic', picks.indexOf(e))}>` +
        `<img class="ws-icon" src="${fileUri(theme, e.noun)}" alt="" style="width:${d.pic}px;height:${d.pic}px">` +
        `<span style="font-family:'Nunito';font-weight:800;font-size:${fs}px;color:#3A3530;white-space:nowrap">${e.word}</span>` +
        `<svg width="36" height="36" viewBox="0 0 36 36" style="position:absolute;right:-8px;top:-8px" data-lcs-rank-slot><circle cx="18" cy="18" r="16" fill="#FFFFFF" stroke="#F2784B" stroke-width="2.5" stroke-dasharray="5 4"/>` +
        (isKey ? `<text x="18" y="24.5" text-anchor="middle" font-family="Baloo 2" font-weight="700" font-size="19" fill="#146B5E">${rank.get(e.word)}</text>` : '') +
        `</svg></div>`;
    });
    const stage = `<div style="position:relative;width:${stageW}px;height:${stageH}px" data-lcs-stage data-ws-content>${cards.join('')}</div>`;
    let rulings = '';
    if (d.rulings && !screen) {
      const rows = sorted.map((e, i) =>
        `<div style="display:flex;align-items:center;gap:8px${isKey ? ';position:relative' : ''}" data-lcs-answer-line="${i + 1}">` +
        `<span style="font-family:'Baloo 2';font-weight:700;font-size:18px;color:#146B5E;width:22px;text-align:right">${i + 1}</span>${isKey ? seatOnRow(writingRow({ w: 280, h: 50, glyphH: 26, xHeight: true }).svg, e.word, { fill: '#8A8580' }) : writingRow({ w: 280, h: 50, glyphH: 26, xHeight: true }).svg}` +   // the key word ON its row (key-on-row.js), not a guessed bottom offset
        `</div>`);
      rulings = `<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px 24px;justify-items:center">${rows.join('')}</div>`;
    }
    // on screen: the strip in TWO rows, each scaled to the page width, so its letters stay
    // readable on a phone (one 26-29 letter row shrinks to ~7 px there)
    const half = Math.ceil(col.strip.length / 2);
    const strip = screen
      ? [col.strip.slice(0, half), col.strip.slice(half)].map((h) =>
        `<div style="width:${Math.min(520, h.length * 40)}px">${alphabetStrip({ letters: h, w: h.length * 28, upper: col.stripCase === 'upper' }).replace('<svg ', '<svg style="width:100%;height:auto" ')}</div>`).join('')
      : alphabetStrip({ letters: col.strip, w: 660, upper: col.stripCase === 'upper' });
    return {
      // on screen the lines are gone, so the content sits at the top (render-instance crops below it)
      bodyHtml: `<div style="flex:1;display:flex;flex-direction:column;gap:${screen ? 28 : 12}px;justify-content:${screen ? 'flex-start;padding-top:18px' : 'space-evenly'};align-items:center" data-lcs-collation="${loc}">${strip}${stage}${rulings}</div>`,
      meta: { order: sorted.map((e) => e.word), words: picks.map((e) => e.word) },
    };
  },

  async verify(page) {
    const loc = await page.evaluate(() => document.querySelector('[data-lcs-collation]').dataset.lcsCollation);
    const table = COLLATION[loc];
    return page.evaluate((tbl) => {
      const fails = [];
      const idx = new Map(tbl.alphabet.map((ch, i) => [ch, i]));
      const key = (w) => { const k = []; for (const ch of w.toLowerCase()) { const f = tbl.fold[ch] != null ? tbl.fold[ch] : ch; for (const c of f) if (idx.has(c)) k.push(idx.get(c)); } return k; };
      const cmp = (a, b) => { const ka = key(a), kb = key(b); for (let i = 0; i < Math.min(ka.length, kb.length); i++) if (ka[i] !== kb[i]) return ka[i] - kb[i]; return ka.length - kb.length; };
      const cards = [...document.querySelectorAll('[data-lcs-word]')];
      if (cards.length < 4) fails.push(`only ${cards.length} cards`);
      const words = cards.map((c) => c.dataset.lcsWord);
      const sorted = words.slice().sort(cmp);
      cards.forEach((c, i) => {
        if (+c.dataset.lcsRank !== sorted.indexOf(c.dataset.lcsWord) + 1) fails.push(`card ${i + 1}: rank ${c.dataset.lcsRank} but sorted position ${sorted.indexOf(c.dataset.lcsWord) + 1}`);
        const slot = c.querySelector('[data-lcs-rank-slot]');
        if (!slot || slot.textContent.trim()) fails.push(`card ${i + 1}: rank slot missing or filled`);
      });
      const ranks = cards.map((c) => +c.dataset.lcsRank).sort((a, b) => a - b);
      if (ranks.join(',') !== ranks.map((_, i) => i + 1).join(',')) fails.push('ranks not a permutation');
      // visual order (data-lcs-pos) must not equal sorted or reversed
      const byPos = cards.slice().sort((a, b) => +a.dataset.lcsPos - +b.dataset.lcsPos).map((c) => c.dataset.lcsWord);
      if (byPos.join('|') === sorted.join('|') || byPos.join('|') === sorted.slice().reverse().join('|')) fails.push('card layout reveals the order');
      // strip letters == table strip; every first letter (folded) present
      const strip = document.querySelector('[data-lcs-alphabet]');
      if (!strip) fails.push('no alphabet strip');
      else if (strip.dataset.lcsAlphabet !== tbl.strip.join('')) fails.push('strip letters != collation strip');
      words.forEach((w) => { const k = key(w); if (!k.length || !tbl.strip.includes(tbl.alphabet[k[0]])) fails.push(`first letter of "${w}" not on the strip`); });
      const lines = document.querySelectorAll('[data-lcs-answer-line]');
      if (lines.length && lines.length !== cards.length) fails.push('answer lines != cards');
      lines.forEach((l) => { if (l.querySelector('[data-lcs-prim="writing-row"] text')) fails.push('answer line has text'); });
      return fails;
    }, table);
  },
};
