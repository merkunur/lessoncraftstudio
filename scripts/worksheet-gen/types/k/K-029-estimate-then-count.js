/**
 * K-029 — Estimate first! Dense scatter; circle the better estimate of two.
 * The wrong option is at least ~2× off so estimation (not counting) decides.
 * (2026-12-23) The two rows never have the same pair of numbers, and the better estimate is the smaller (first) number in
 * one row and the larger (second) one in the other: before, half the copies, the published ones too, had it first in both.
 */
'use strict';
const { cardGrid } = require('../../templates/layouts/card-grid.js');
const { labelSafeNouns } = require('../../image-cache/resolve.js');
const slot = require('../../lib/slot.js');
const { iconScatter, chipRow } = require('../../templates/components.js');

module.exports = {
  id: 'K-029',
  slug: 'estimate-how-many',
  gradeBand: 'K',
  assetClass: 'icon-placement',
  exerciseType: 'counting-pictures',
  themeAxis: { applicable: true, minNouns: 2 },
  difficulty: {
    1: { options: [[5, 15], [10, 20]], cards: 2 },
    2: { options: [[10, 20], [10, 25], [15, 30]], larger: [[5, 10], [5, 15]], cards: 2 },   // larger: a pair in which this count is the larger number
    3: { options: [[15, 30], [20, 40]], cards: 2 },
  },
  i18n: {
    en: {
      title: 'Take a Good Guess!',
      instruction: 'Do not count! Circle the better guess, then check by counting.',
    },
  },

  build({ theme, difficulty }, ctx) {
    const d = this.difficulty[difficulty];
    const rng = ctx.rng;
    const nouns = slot.pictures(ctx, rng.sample(labelSafeNouns(theme), d.cards), labelSafeNouns(theme), theme);
    const cards = [];
    const samePair = (a, b) => a[0] === b[0] && a[1] === b[1];
    let before = null;   // the row above: its pair, and whether its better estimate is the smaller number
    for (let i = 0; i < d.cards; i++) {
      let pair = rng.pick(d.options);
      // actual count lands near the LOWER option (±10%) or the HIGHER one
      let target = rng.next() < 0.5 ? pair[0] : pair[1];
      const near = rng.next();
      if (before) {
        const side = before.smaller ? 1 : 0;   // the other side than in the row above, with another pair; the count stays if it can
        const others = d.options.concat(d.larger || []).filter((p) => !samePair(p, before.pair));
        const kept = others.filter((p) => p[side] === target);
        const rest = d.options.filter((p) => !samePair(p, before.pair));
        pair = kept[0] || rest[Math.floor(near * rest.length)];
        target = pair[side];
      }
      const [optA, optB] = pair;
      before = { pair, smaller: target === optA };
      const n = Math.max(3, Math.round(target * (0.9 + near * 0.2)));
      const correct = Math.abs(n - optA) < Math.abs(n - optB) ? optA : optB;
      cards.push(
        `<div class="ws-card-stage" data-lcs-count="${n}">` +
        iconScatter({ theme, noun: nouns[i].noun, n, w: 600, h: 250, iconPx: 40, rng }) +
        `</div>` +
        chipRow({ choices: [optA, optB], correct, size: 56 })
      );
    }
    // tap-to-edit targets (maker only): item i shows picture i
    for (let i = 0; i < cards.length; i++) cards[i] = slot.stamp(ctx, 'pic', i, cards[i]);
    return { bodyHtml: cardGrid({ cards, cols: 1, rows: d.cards }), meta: {} };
  },

  async verify(page) {
    return page.evaluate(() => {
      const fails = [];
      document.querySelectorAll('[data-lcs-card]').forEach((card, i) => {
        const n = parseInt(card.querySelector('[data-lcs-count]').dataset.lcsCount, 10);
        const icons = card.querySelectorAll('.ws-icon').length;
        if (icons !== n) fails.push(`card ${i + 1}: ${icons} icons != ${n}`);
        const chips = [...card.querySelectorAll('[data-lcs-choice]')].map((c) => parseInt(c.dataset.lcsChoice, 10));
        const correct = card.querySelector('[data-lcs-correct]');
        if (!correct) { fails.push(`card ${i + 1}: no correct chip`); return; }
        const cv = parseInt(correct.dataset.lcsChoice, 10);
        const best = chips.reduce((a, b) => (Math.abs(n - a) <= Math.abs(n - b) ? a : b));
        if (cv !== best) fails.push(`card ${i + 1}: marked ${cv} is not the nearer estimate of ${n}`);
      });
      const marked = [...document.querySelectorAll('[data-lcs-card]')].map((card) => [...card.querySelectorAll('[data-lcs-choice]')].findIndex((c) => c.dataset.lcsCorrect));
      if (marked.length > 1 && new Set(marked).size === 1) fails.push('the better estimate stands on the same side in every row');
      return fails;
    });
  },
};
