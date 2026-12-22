/**
 * G2-249 — Telling time to 5 minutes: read the clock, circle the digital time.
 * Class-6 exemplar: arbitrary times, hour-hand proportional offset legible.
 */
'use strict';
const { cardGrid } = require('../../templates/layouts/card-grid.js');
const clock = require('../../primitives/clock.js');
const { makeClockType, levelsFor, withFrTimes } = require('../_shared/clock-tasks.js');
// Level Set 2026-10-14: every Level Set page (and every screen / key) is built by the shared telling-time factory; the
// published level-2 page keeps this file's own builder untouched below
const LS = makeClockType({ id: 'G2-249', slug: 'telling-time-5-minutes', mode: 'read-circle', gradeBand: 'G23', i18n: {} });

const fmt = (h, m) => `${h}:${String(m).padStart(2, '0')}`;

module.exports = {
  id: 'G2-249',
  slug: 'telling-time-5-minutes',
  gradeBand: 'G23',
  assetClass: 'clocks',
  exerciseType: 'telling-time',
  themeAxis: { applicable: false },
  difficulty: levelsFor('G2-249', { stepM: 5, cards: 4 }, { 1: { stepM: 30, cards: 4 }, 3: { stepM: 5, cards: 6 } }),
  interactive: LS.interactive,
  levelSetWords: LS.levelSetWords,
  i18n: {
    en: {
      title: 'What Time Is It?',
      instruction: 'Read each clock. Circle the matching time.',
    },
  },

  build(o, ctx) {
    const { difficulty } = o;
    const d = this.difficulty[difficulty];
    if (d.ls || (ctx && (ctx.interactive || ctx.answerKey))) return LS.build.call(this, o, ctx);
    const rng = ctx.rng;
    const cards = [];
    const times = [];   // Level Set: what makes a copy different (meta only, never printed)
    const used = new Set();
    for (let i = 0; i < d.cards; i++) {
      let h, m;
      let guard = 0;
      do {
        h = rng.int(1, 12);
        m = d.stepM * rng.int(0, Math.floor(59 / d.stepM));
        guard++;
      } while (used.has(h + ':' + m) && guard < 50);
      used.add(h + ':' + m);
      times.push(fmt(h, m));
      const face = clock({ h, m, size: d.cards > 4 ? 150 : 180 });
      // distractors: hands swapped reading + ±5min/±1h confusions
      const opts = new Set([fmt(h, m)]);
      const wrongs = [
        fmt(m === 0 ? 12 : Math.max(1, Math.min(12, Math.round(m / 5))), (h % 12) * 5),  // swapped hands
        fmt(h, (m + d.stepM) % 60),
        fmt((h % 12) + 1, m),
      ];
      for (const w of wrongs) { if (opts.size < 3 && w !== fmt(h, m)) opts.add(w); }
      const choices = rng.shuffle([...opts]).map((v) =>
        `<span class="ws-chip" style="width:auto;min-width:84px;height:48px;font-size:22px;padding:0 14px;border-radius:24px" ` +
        `data-lcs-choice="${v}"${v === fmt(h, m) ? ' data-lcs-correct="1"' : ''}>${v}</span>`).join('');
      cards.push(
        `<div class="ws-card-stage" style="flex-direction:column;gap:14px">` +
        face.svg + `<div class="ws-choices">${choices}</div></div>`
      );
    }
    return { bodyHtml: cardGrid({ cards, cols: 2, rows: Math.ceil(d.cards / 2) }), meta: { times } };
  },

  /**
   * THE ITEM BANK of the unit checks (Part 7.6), 2026-11-19 (review en-1119-math of g2-measurement-time-money, part 5:
   * "A card 2 is 12:30, a Grade 1 half hour … for 2:50 offer 3:50 as a foil"). The page's clocks, every one off the
   * o'clock and the half hour, and wrong times that are the lesson's two errors instead of the page's "five minutes later":
   * the number the minute hand points at read as the minutes (9:10 read 9:02), and after the half hour the next hour read
   * from the hour hand (2:50 read 3:50); the third option is the clock read with its hands swapped. No wrong time is five
   * minutes from the right one, so form B's wrong times are not form A's right ones five minutes on. Check only.
   */
  checkPage(o, ctx) {
    const { checkGrid } = require('../../lib/check-page.js');
    const rng = ctx.rng, cards = [], used = new Set();
    const pad = (n) => String(n).padStart(2, '0');
    for (let i = 0; i < 8; i++) {
      let h, m, guard = 0;
      do {
        h = rng.int(1, 12);
        m = i % 2 ? 5 * rng.int(7, 11) : 5 * rng.int(1, 5);    // after the half hour (:35-:55) and before it (:05-:25)
        guard++;
      } while (used.has(h + ':' + m) && guard < 60);
      used.add(h + ':' + m);
      const right = fmt(h, m);
      const asNumber = `${h}:${pad(m / 5)}`;                                                     // the minute hand's number as minutes
      const swapped = fmt(Math.max(1, Math.min(12, Math.round(m / 5))), (h % 12) * 5);
      const wrongs = m > 30 ? [fmt((h % 12) + 1, m), asNumber] : [asNumber, swapped];
      const opts = [right, ...wrongs.filter((w, k) => w !== right && wrongs.indexOf(w) === k)];
      if (opts.length < 3) opts.push(swapped !== right && !opts.includes(swapped) ? swapped : `${h}:${pad(m / 5 + 1)}`);
      const choices = rng.shuffle(opts).map((v) =>
        `<span class="ws-chip" style="width:auto;min-width:84px;height:48px;font-size:22px;padding:0 14px;border-radius:24px" ` +
        `data-lcs-choice="${v}"${v === right ? ' data-lcs-correct="1"' : ''}>${v}</span>`).join('');
      cards.push(`<div class="ws-card-stage" style="flex-direction:column;gap:14px">` + clock({ h, m, size: 150 }).svg + `<div class="ws-choices">${choices}</div></div>`);
    }
    return { bodyHtml: checkGrid(cards, { cols: 2 }), meta: {} };
  },

  async verify(page) {
    const ls = await LS.verify(page);
    if (ls.length) return ls;
    return page.evaluate(() => {
      const fails = [];
      document.querySelectorAll('[data-lcs-card]').forEach((card, i) => {
        const svg = card.querySelector('[data-lcs-prim="clock"]');
        const h = parseInt(svg.dataset.lcsH, 10), m = parseInt(svg.dataset.lcsM, 10);
        // hand-angle ground truth re-derived from the rendered attributes
        const hourA = parseFloat(svg.querySelector('[data-lcs-hourhand]').dataset.lcsHourhand);
        const minA = parseFloat(svg.querySelector('[data-lcs-minutehand]').dataset.lcsMinutehand);
        const wantH = (((h % 12) + m / 60) / 12) * 360;
        const wantM = (m / 60) * 360;
        if (Math.abs(hourA - wantH) > 0.6) fails.push(`card ${i + 1}: hour hand ${hourA} != ${wantH.toFixed(1)}`);
        if (Math.abs(minA - wantM) > 0.6) fails.push(`card ${i + 1}: minute hand ${minA} != ${wantM.toFixed(1)}`);
        const want = `${h}:${String(m).padStart(2, '0')}`;
        const correct = [...card.querySelectorAll('[data-lcs-correct]')];
        if (correct.length !== 1 || correct[0].dataset.lcsChoice !== want) fails.push(`card ${i + 1}: correct chip != ${want}`);
        const chips = [...card.querySelectorAll('[data-lcs-choice]')].map((c) => c.dataset.lcsChoice);
        if (new Set(chips).size !== chips.length) fails.push(`card ${i + 1}: duplicate time options`);
        if (chips.length < 3) fails.push(`card ${i + 1}: only ${chips.length} options`);
      });
      return fails;
    });
  },
};

withFrTimes(module.exports); // French prints 8 h 30, not 8:30
